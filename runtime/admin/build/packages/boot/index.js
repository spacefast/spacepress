import '__i18n__';
var Qj=Object.create;var ox=Object.defineProperty;var ez=Object.getOwnPropertyDescriptor;var tz=Object.getOwnPropertyNames;var oz=Object.getPrototypeOf,nz=Object.prototype.hasOwnProperty;var c=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ze=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)ox(e,o,{get:t[o],enumerable:!0})},rz=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of tz(t))!nz.call(e,r)&&r!==o&&ox(e,r,{get:()=>t[r],enumerable:!(n=ez(t,r))||n.enumerable});return e};var a=(e,t,o)=>(o=e!=null?Qj(oz(e)):{},rz(t||!e||!e.__esModule?ox(o,"default",{value:e,enumerable:!0}):o,e));var er=Ze((Yte,aC)=>{"use strict";aC.exports=window.ReactDOM});var lC=Ze(nx=>{"use strict";var cC=er();nx.createRoot=cC.createRoot,nx.hydrateRoot=cC.hydrateRoot;var Kte});var _l=Ze((Zte,dC)=>{"use strict";dC.exports=window.wp.apiFetch});var Jt=Ze((Jte,pC)=>{"use strict";pC.exports=window.wp.coreData});var Fe=Ze((Qte,uC)=>{"use strict";uC.exports=window.wp.data});var rx=Ze((eoe,fC)=>{"use strict";fC.exports=window.wp.url});function cu(e){return e!=="attachment"&&!e.startsWith("wp_")}var ix=c(()=>{"use strict"});var I=Ze((roe,xC)=>{"use strict";xC.exports=window.React});var ka=Ze((ioe,yC)=>{"use strict";yC.exports=window.wp.theme});function wC(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=wC(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function iz(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=wC(e))&&(n&&(n+=" "),n+=t);return n}var G,we=c(()=>{"use strict";G=iz});var $e=Ze((aoe,vC)=>{"use strict";vC.exports=window.wp.i18n});function Ye(e,t){let o=SC.useRef(_C);return o.current===_C&&(o.current=e(t)),o}var SC,_C,so=c(()=>{"use strict";"use client";SC=a(I(),1),_C={}});function To(e,t,o,n){let r=Ye(CC).current;return sz(r,e,t,o,n)&&kC(r,[e,t,o,n]),r.callback}function RC(e){let t=Ye(CC).current;return az(t,e)&&kC(t,e),t.callback}function CC(){return{callback:null,cleanup:null,refs:[]}}function sz(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function az(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function kC(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var bs=c(()=>{"use strict";so()});function Ea(e){return cz>=e}var EC,cz,lu=c(()=>{"use strict";EC=a(I(),1),cz=parseInt(EC.version,10)});function sx(e){if(!TC.isValidElement(e))return null;let t=e,o=t.props;return(Ea(19)?o?.ref:t.ref)??null}var TC,PC=c(()=>{"use strict";TC=a(I(),1);lu()});function Sl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var ax=c(()=>{"use strict"});function Le(){}var rn,Ve,bt=c(()=>{"use strict";rn=Object.freeze([]),Ve=Object.freeze({})});function IC(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var AC=c(()=>{"use strict"});function NC(e,t){return typeof e=="function"?e(t):e}var MC=c(()=>{"use strict"});function OC(e,t){return typeof e=="function"?e(t):e}var DC=c(()=>{"use strict"});function ot(e,t,o,n,r){if(!o&&!n&&!r&&!e)return du(t);let i=du(e);return t&&(i=Rl(i,t)),o&&(i=Rl(i,o)),n&&(i=Rl(i,n)),r&&(i=Rl(i,r)),i}function VC(e){if(e.length===0)return LC;if(e.length===1)return du(e[0]);let t=du(e[0]);for(let o=1;o<e.length;o+=1)t=Rl(t,e[o]);return t}function du(e){return HC(e)?{...e(LC)}:lz(e)}function Rl(e,t){return HC(t)?t(e):dz(e,t)}function lz(e){let t={...e};for(let o in t){let n=t[o];FC(o,n)&&(t[o]=BC(n))}return t}function dz(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Sl(e.style,n);break}case"className":{e[o]=cx(e.className,n);break}default:FC(o,n)?e[o]=pz(e[o],n):e[o]=n}}return e}function FC(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function HC(e){return typeof e=="function"}function pz(e,t){return t?e?(...o)=>{let n=o[0];if(jC(n)){let i=n;Cl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:BC(t):e}function BC(e){return e&&((...t)=>{let o=t[0];return jC(o)&&Cl(o),e(...t)})}function Cl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function cx(e,t){return t?e?t+" "+e:t:e}function jC(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var LC,zC=c(()=>{"use strict";ax();LC={}});var wi=c(()=>{"use strict";zC()});function se(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=gz(n));let r=uz(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ve;return hz(e,n,r,i)}function uz(e,t,o){let{className:n,style:r}=e,{state:i=Ve,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?NC(n,i):void 0,u=p?OC(r,i):void 0,m=p?IC(i,d):Ve,g=p&&l?fz(l):void 0,b=p?Sl(m,g)??{}:Ve;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=RC([b.ref,sx(o),...s]):b.ref=To(b.ref,sx(o),s):To(null,null)),p?(f!==void 0&&(b.className=cx(b.className,f)),u!==void 0&&(b.style=Sl(b.style,u)),b):Ve}function fz(e){return Array.isArray(e)?VC(e):ot(void 0,e)}function gz(e){if(e?.$$typeof!==mz)return e;let t=vi.Children.toArray(e)[0];return vi.isValidElement(t)?t:e}function hz(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=ot(o,t.props);return r.ref=o.ref,vi.cloneElement(t,r)}return bz(e,o)}function bz(e,t){return e==="button"?(0,lx.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,lx.createElement)("img",{alt:"",...t,key:t.key}):vi.createElement(e,t)}var vi,lx,mz,Me=c(()=>{"use strict";vi=a(I(),1);bs();PC();ax();bt();AC();MC();DC();wi();lx=a(I(),1);mz=Symbol.for("react.lazy")});function xz(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var yz,je,Ft=c(()=>{"use strict";yz=xz("https://base-ui.com/production-error","Base UI"),je=yz});var S=Ze((Moe,UC)=>{"use strict";UC.exports=window.ReactJSXRuntime});var wz,kl,dx=c(()=>{"use strict";wz=a(I(),1),kl={...wz}});function q(e){let t=Ye(_z).current;return t.next=e,vz(t.effect),t.trampoline}function _z(){let e={next:void 0,callback:Sz,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Sz(){}var px,vz,Ge=c(()=>{"use strict";"use client";dx();so();px=kl.useInsertionEffect,vz=px&&px!==kl.useLayoutEffect?px:e=>e()});var WC,Rz,j,Ce=c(()=>{"use strict";"use client";WC=a(I(),1),Rz=()=>{},j=typeof document<"u"?WC.useLayoutEffect:Rz});function Ta(e){$C.useEffect(e,rn)}var $C,pu=c(()=>{"use strict";"use client";$C=a(I(),1);bt()});function yo(){let e=Ye(sn.create).current;return Ta(e.disposeEffect),e}var uu,Uoe,ux,fu,sn,tr=c(()=>{"use strict";"use client";so();pu();uu=null,Uoe=globalThis.requestAnimationFrame,ux=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},fu=new ux,sn=class e{static create(){return new e}static request(t){return fu.request(t)}static cancel(t){return fu.cancel(t)}currentId=uu;request(t){this.cancel(),this.currentId=fu.request(()=>{this.currentId=uu,t()})}cancel=()=>{this.currentId!==uu&&(fu.cancel(this.currentId),this.currentId=uu)};disposeEffect=()=>this.cancel}});function On(e){return e==null?e:"current"in e?e.current:e}var fx=c(()=>{"use strict"});function mx(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var GC=c(()=>{"use strict"});var Pe={};yt(Pe,{endingStyle:()=>El,startingStyle:()=>xs});var xs,El,mu=c(()=>{"use strict";xs="data-starting-style",El="data-ending-style"});function Cz(e){if(!gu){let t=[];gu=t,queueMicrotask(()=>{gu=null,gx.flushSync(()=>{for(let o of t)o()})})}gu.push(e)}function Pa(e,t=!1,o=!1){let n=yo();return q((r,i=null)=>{n.cancel();let s=On(e);if(s==null)return;let l=s,d=()=>{if(!o){gx.flushSync(r);return}Cz(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(mx(l).map(f=>f.finished.then(Le))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(mx(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=xs;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var gx,gu,hu=c(()=>{"use strict";"use client";gx=a(er(),1);tr();Ge();bt();fx();GC();mu();gu=null});function Po(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=q(i),l=Pa(n,o,r);qC.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var qC,_i=c(()=>{"use strict";"use client";qC=a(I(),1);Ge();hu()});var kz,Ez,Io,It=c(()=>{"use strict";mu();kz={[xs]:""},Ez={[El]:""},Io={transitionStatus(e){return e==="starting"?kz:e==="ending"?Ez:null}}});function or(e,t=!1,o=!1,n=!1){let[r,i]=hx.useState(e&&t?"idle":void 0),[s,l]=hx.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=sn.request(()=>{i("ending")});return()=>{sn.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=sn.request(()=>{i(void 0)});return()=>{sn.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=sn.request(()=>{i("idle")});return()=>{sn.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var hx,Ia=c(()=>{"use strict";"use client";hx=a(I(),1);Ce();tr()});var Aa=c(()=>{"use strict";bt()});function nt(){let e=Ye(wo.create).current;return Ta(e.disposeEffect),e}var Tl,wo,ao=c(()=>{"use strict";"use client";so();pu();Tl=0,wo=class e{static create(){return new e}currentId=Tl;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Tl,o()},t)}isStarted(){return this.currentId!==Tl}clear=()=>{this.currentId!==Tl&&(clearTimeout(this.currentId),this.currentId=Tl)};disposeEffect=()=>this.clear}});var YC=c(()=>{"use strict"});var une,fne,KC=c(()=>{"use strict";It();une=Pe.startingStyle,fne=Pe.endingStyle});var XC=c(()=>{"use strict";YC();KC()});var ye=Ze((gne,ZC)=>{"use strict";ZC.exports=window.wp.element});function xx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Az(document)),e.__wpStyleRuntime}function Iz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${bx}]`))if(o.getAttribute(bx)===t)return!0;return!1}function JC(e,t,o){if(!e.head)return;let n=xx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Iz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(bx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Az(e){let t=xx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)JC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Nz(e,t){let o=xx();o.styles.set(e,t);for(let n of o.documents.keys())JC(n,e,t)}var bx,co,Fr=c(()=>{"use strict";bx="data-wp-hash";typeof process>"u",Nz("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");co={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function wx(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Oz(document)),e.__wpStyleRuntime}function Mz(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${yx}]`))if(o.getAttribute(yx)===t)return!0;return!1}function QC(e,t,o){if(!e.head)return;let n=wx(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Mz(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yx,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Oz(e){let t=wx();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)QC(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Dz(e,t){let o=wx();o.styles.set(e,t);for(let n of o.documents.keys())QC(n,e,t)}var yx,Ht,nr=c(()=>{"use strict";yx="data-wp-hash";typeof process>"u",Dz("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');Ht={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function ws({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=ys.useRef(e!==void 0),[i,s]=ys.useState(()=>t),l=r&&e!==void 0?e:i,d=ys.useCallback(p=>{r||s(p)},[]);return[l,d]}var ys,bu=c(()=>{"use strict";"use client";ys=a(I(),1)});function ek(){return xu.useContext(vx)}var xu,vx,_x=c(()=>{"use strict";"use client";xu=a(I(),1),vx=xu.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function yu(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=q(r),[,s]=Hr.useState(0),l=Ye(Vz).current,d=Ye(Lz).current,p=Hr.useRef(0),f=Hr.useRef(!0),u=Hr.useRef(null),m=Hr.useRef(null),g=q(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=q((_,C)=>{d.set(_,C),g()}),x=q(_=>{d.delete(_),g()}),h=q(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{C.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,C});function y(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(T=>{if(!Bz(T))return;let P=null;for(let O of _)if(O.isConnected){if(P&&ok(P,O)>0){C.disconnect(),g();return}P=O}});m.current=C;let k=new Set;for(let T=1;T<_.length;T+=1){let P=Hz(_[T-1],_[T]);P&&k.add(P)}k.forEach(T=>C.observe(T,{childList:!0}))}let w=q(()=>{let[_,C]=Fz(d),k=h(_),T=u.current,P=!T||T.length!==_.length||_.some((O,A)=>{let U=T[A];return O.index!==U.index||O.element!==U.element||O.registration.index!==U.registration.index||O.registration.metadata!==U.registration.metadata});y(C),u.current=_,f.current=!1,P&&(l.forEach(O=>O(k)),i(k))});j(()=>(!f.current&&u.current&&h(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,h]),j(()=>{f.current&&w()}),j(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let R=q(_=>(l.add(_),()=>{l.delete(_)})),v=Hr.useMemo(()=>({register:b,unregister:x,subscribeMapChange:R,nextIndexRef:p}),[b,x,R,p]);return(0,tk.jsx)(vx.Provider,{value:v,children:t})}function Lz(){return new Map}function Vz(){return new Set}function Fz(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>ok(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function Hz(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function Bz(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function ok(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Hr,tk,Sx=c(()=>{"use strict";"use client";Hr=a(I(),1);so();Ge();Ce();_x();tk=a(S(),1)});function vu(){let[,e]=wu.useState({});return wu.useCallback(()=>{e({})},[])}var wu,Rx=c(()=>{"use strict";"use client";wu=a(I(),1)});function jz(e,t="mui"){let o=_u.useRef(void 0),n=vu(),r=e??o.current;return _u.useEffect(()=>{o.current==null&&(nk+=1,o.current=`${t}-${nk}`,e==null&&n())},[e,t,n]),r}function Si(e,t){if(rk!==void 0){let o=rk();return e??(t?`${t}-${o}`:o)}return jz(e,t)}var _u,nk,rk,Pl=c(()=>{"use strict";"use client";_u=a(I(),1);dx();Rx();nk=0;rk=kl.useId});function at(e){return Si(e,"base-ui")}var Ao=c(()=>{"use strict";"use client";Pl()});function ue(e,t,o,n){let r=!1,i=!1,s=n??Ve;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=c(()=>{"use strict";bt()});var te={};yt(te,{cancelOpen:()=>hU,chipRemovePress:()=>Zz,clearPress:()=>Xz,closePress:()=>Yz,closeWatcher:()=>cU,decrementPress:()=>eU,disabled:()=>xU,drag:()=>uU,escapeKey:()=>aU,focusOut:()=>sU,imperativeAction:()=>vU,incrementPress:()=>Qz,initial:()=>wU,inputBlur:()=>nU,inputChange:()=>tU,inputClear:()=>oU,inputPaste:()=>rU,inputPress:()=>iU,itemPress:()=>qz,keyboard:()=>dU,linkPress:()=>Kz,listNavigation:()=>lU,missing:()=>yU,none:()=>zz,outsidePress:()=>Gz,pointer:()=>pU,popupClose:()=>gU,scrub:()=>mU,siblingOpen:()=>bU,swipe:()=>_U,trackPress:()=>Jz,triggerFocus:()=>$z,triggerHover:()=>Wz,triggerPress:()=>Uz,wheel:()=>fU,windowResize:()=>SU});var zz,Uz,Wz,$z,Gz,qz,Yz,Kz,Xz,Zz,Jz,Qz,eU,tU,oU,nU,rU,iU,sU,aU,cU,lU,dU,pU,uU,fU,mU,gU,hU,bU,xU,yU,wU,vU,_U,SU,ik=c(()=>{"use strict";zz="none",Uz="trigger-press",Wz="trigger-hover",$z="trigger-focus",Gz="outside-press",qz="item-press",Yz="close-press",Kz="link-press",Xz="clear-press",Zz="chip-remove-press",Jz="track-press",Qz="increment-press",eU="decrement-press",tU="input-change",oU="input-clear",nU="input-blur",rU="input-paste",iU="input-press",sU="focus-out",aU="escape-key",cU="close-watcher",lU="list-navigation",dU="keyboard",pU="pointer",uU="drag",fU="wheel",mU="scrub",gU="popup-close",hU="cancel-open",bU="sibling-open",xU="disabled",yU="missing",wU="initial",vU="imperative-action",_U="swipe",SU="window-resize"});var ft=c(()=>{"use strict";ik()});function sk(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=ek(),f=vs.useRef(-1),[u,m]=vs.useState(i==null&&t?()=>{if(f.current===-1){let h=p.current;p.current+=1,f.current=h}return f.current}:-1),g=i??u,b=vs.useRef(null),x=vs.useCallback(h=>{let y=b.current;y&&l(y),b.current=h,h&&s(h,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(h=>{let y=b.current?h.get(b.current)?.index:null;y!=null&&m(y)})},[i,d]),{ref:x,index:g}}var vs,ak=c(()=>{"use strict";"use client";vs=a(I(),1);Ce();_x()});var Fne,Hne,ck=c(()=>{"use strict";It();Fne=Pe.startingStyle,Hne=Pe.endingStyle});var lk=c(()=>{"use strict"});var dk=c(()=>{"use strict"});function Su(){return typeof window<"u"}function At(e){return Ru(e)?(e.nodeName||"").toLowerCase():"#document"}function He(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function ir(e){var t;return(t=(Ru(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Ru(e){return Su()?e instanceof Node||e instanceof He(e).Node:!1}function Ee(e){return Su()?e instanceof Element||e instanceof He(e).Element:!1}function Oe(e){return Su()?e instanceof HTMLElement||e instanceof He(e).HTMLElement:!1}function Uo(e){return!Su()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof He(e).ShadowRoot}function Ss(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Bt(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function pk(e){return/^(table|td|th)$/.test(At(e))}function Il(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function Cu(e){let t=Ee(e)?Bt(e):e;return _s(t.transform)||_s(t.translate)||_s(t.scale)||_s(t.rotate)||_s(t.perspective)||!ku()&&(_s(t.backdropFilter)||_s(t.filter))||EU.test(t.willChange||"")||TU.test(t.contain||"")}function uk(e){let t=rr(e);for(;Oe(t)&&!sr(t);){if(Cu(t))return t;if(Il(t))return null;t=rr(t)}return null}function ku(){return Cx==null&&(Cx=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Cx}function sr(e){return/^(html|body|#document)$/.test(At(e))}function Bt(e){return He(e).getComputedStyle(e)}function Al(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function rr(e){if(At(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Uo(e)&&e.host||ir(e);return Uo(t)?t.host:t}function fk(e){let t=rr(e);return sr(t)?(e.ownerDocument||e).body:Oe(t)&&Ss(t)?t:fk(t)}function Ri(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=fk(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=He(r);if(i){let l=Eu(s);return t.concat(s,s.visualViewport||[],Ss(r)?r:[],l&&o?Ri(l):[])}else return t.concat(r,Ri(r,[],o))}function Eu(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var EU,TU,_s,Cx,ct=c(()=>{"use strict";EU=/transform|translate|scale|rotate|perspective|filter/,TU=/paint|layout|strict|content/,_s=e=>!!e&&e!=="none"});function mk(e=!1){let t=Tu.useContext(kx);if(t===void 0&&!e)throw new Error(je(16));return t}var Tu,kx,Ex=c(()=>{"use strict";"use client";Ft();Tu=a(I(),1),kx=Tu.createContext(void 0)});function hk(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:gk.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var gk,bk=c(()=>{"use strict";"use client";gk=a(I(),1)});function _e(e){return e?.ownerDocument||document}var jt=c(()=>{"use strict";ct()});function Na(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(He(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Tx=c(()=>{"use strict";jt()});function Wo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Ma.useRef(null),l=mk(!0),d=i??l!==void 0,{props:p}=hk({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=Ma.useCallback(()=>{let g=s.current;Px(g)&&d&&t&&p.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,p.disabled,d]);j(f,[f]);let u=Ma.useCallback((g={})=>{let{onClick:b,onMouseDown:x,onKeyUp:h,onKeyDown:y,onPointerDown:w,...R}=g;return ot({onClick(v){if(t){v.preventDefault();return}b?.(v)},onMouseDown(v){t||x?.(v)},onKeyDown(v){if(t||(Cl(v),y?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,C=v.currentTarget,k=Px(C),T=!r&&PU(C),P=_&&(r?k:!T),O=v.key==="Enter",A=v.key===" ",U=C.getAttribute("role"),M=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&A){if(v.defaultPrevented&&M)return;v.preventDefault(),(!r||k)&&(v.preventBaseUIHandler(),Na(C,v));return}if(!P||r||!A&&!O){_&&T&&A&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),O&&(v.preventBaseUIHandler(),Na(C,v)))},onKeyUp(v){if(!t){if(Cl(v),h?.(v),v.target===v.currentTarget&&r&&d&&Px(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Na(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}w?.(v)}},r?{type:"button"}:{role:"button"},p,R)},[t,p,d,r]),m=q(g=>{s.current=g,f()});return{getButtonProps:u,buttonRef:m}}function Px(e){return Oe(e)&&e.tagName==="BUTTON"}function PU(e){return Oe(e)&&e.tagName==="A"&&!!e.href}var Ma,Pu=c(()=>{"use strict";"use client";Ma=a(I(),1);ct();Ge();Ce();wi();Ex();bk();Tx()});var Nl=c(()=>{"use strict";Pu()});function Se(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var ar=c(()=>{"use strict"});function Je(e){let t=Ye(IU,e).current;return t.next=e,j(t.effect),t}function IU(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ci=c(()=>{"use strict";"use client";Ce();so()});var xk=c(()=>{"use strict"});var yk=c(()=>{"use strict"});var wk=c(()=>{"use strict"});var vk=c(()=>{"use strict"});var _k=c(()=>{"use strict"});var lre,dre,Sk=c(()=>{"use strict";It();lre=Pe.startingStyle,dre=Pe.endingStyle});var Rk=c(()=>{"use strict";yk();wk();dk();vk();_k();xk();Sk()});function VU(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var FU,HU,Ck,Rs,Cs,Iu=c(()=>{"use strict";({userAgent:FU,platform:HU,maxTouchPoints:Ck}=VU()),Rs=FU.toLowerCase(),Cs=HU.toLowerCase()});var Nx={};yt(Nx,{android:()=>Ek,apple:()=>Ax,ios:()=>Ix,linux:()=>jU,mac:()=>Tk,windows:()=>BU});var Ix,kk,Ek,Tk,BU,jU,Ax,Mx=c(()=>{"use strict";Iu();Ix=/^i(os$|p)/.test(Cs)||Cs==="macintel"&&Ck>1,kk="android",Ek=Cs===kk||Rs.includes(kk),Tk=!Ix&&Cs.startsWith("mac"),BU=Cs.startsWith("win"),jU=!Ek&&/^(linux|chrome os)/.test(Cs),Ax=Tk||Ix});var Dx={};yt(Dx,{blink:()=>UU,gecko:()=>zU,webkit:()=>Ox});var Ox,zU,UU,Pk=c(()=>{"use strict";Iu();Ox=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),zU=!Ox&&Rs.includes("firefox"),UU=!Ox&&Rs.includes("chrom")});var Lx={};yt(Lx,{voiceOver:()=>WU});var WU,Ik=c(()=>{"use strict";Mx();WU=Ax});var Vx={};yt(Vx,{jsdom:()=>$U});var $U,Ak=c(()=>{"use strict";Iu();$U=/jsdom|happydom/.test(Rs)});var Fx={};yt(Fx,{iOS:()=>GU});var GU,Nk=c(()=>{"use strict";GU="@supports (-webkit-touch-callout: none)"});var Qe={};yt(Qe,{engine:()=>Dx,env:()=>Vx,mediaQuery:()=>Fx,os:()=>Nx,screenReader:()=>Lx});var Mk=c(()=>{"use strict";Mx();Pk();Ik();Ak();Nk()});var an=c(()=>{"use strict";Mk()});function Au(e,t){return Ss(e)?e:t}function Vk(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Au(t,o)).overflowY)}function qU(e){if(typeof document>"u")return!1;let t=_e(e);return He(t).innerWidth-t.documentElement.clientWidth>0}function YU(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=_e(e),n=o.documentElement,r=o.body,i=Au(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function KU(e){let t=_e(e),o=t.documentElement,n=t.body,r=Au(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function XU(e){let t=_e(e),o=t.documentElement,n=t.body,r=He(o),i=0,s=0,l=!1,d=sn.create();if(Qe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let g=r.getComputedStyle(o),b=r.getComputedStyle(n),y=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,Ok={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Lk=o.style.scrollBehavior,Dk={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let w=o.scrollHeight>o.clientHeight,R=o.scrollWidth>o.clientWidth,v=g.overflowY==="scroll"||b.overflowY==="scroll",_=g.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),T=parseFloat(b.marginTop)+parseFloat(b.marginBottom),P=parseFloat(b.marginLeft)+parseFloat(b.marginRight),O=Au(o,n);if(l=YU(e),l){o.style.scrollbarGutter=y,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:y,overflowY:"hidden",overflowX:"hidden"}),(w||v)&&(o.style.overflowY="scroll"),(R||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:T||k?`calc(100dvh - ${T+k}px)`:"100dvh",width:P||C?`calc(100vw - ${P+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,Ok),Object.assign(n.style,Dk),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Lk)}function u(){f(),d.request(p)}p();let m=Se(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function Nu(e=!0,t=null){j(()=>{if(e)return ZU.acquire(t)},[e,t])}var Ok,Dk,Lk,Hx,ZU,Bx=c(()=>{"use strict";"use client";ct();ar();an();jt();Ce();ao();tr();Ok={},Dk={},Lk="";Hx=class{lockCount=0;restore=null;timeoutLock=wo.create();timeoutUnlock=wo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=_e(t),n=o.documentElement,r=o.body,i=He(n);if(Vk(i,n,r)){let l=new i.MutationObserver(()=>{Vk(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Qe.os.ios||!qU(t);this.restore=s?KU(t):XU(t)}},ZU=new Hx});function No(e){e.preventDefault(),e.stopPropagation()}function Fk(e){return"nativeEvent"in e}function cr(e){return e.pointerType===""&&e.isTrusted?!0:Qe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Oa(e){return Qe.env.jsdom?!1:!Qe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Qe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function $o(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function Hk(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var cn=c(()=>{"use strict";an()});function zt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Uo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Dn(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Uo(o)?o.host:null)}return null}function Ke(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Bk=c(()=>{"use strict";ct()});var Ml,jx,Ol,Dl,zx,Mu,Ou=c(()=>{"use strict";Ml="data-base-ui-focusable",jx="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Ol="ArrowLeft",Dl="ArrowRight",zx="ArrowUp",Mu="ArrowDown"});var E={};yt(E,{align:()=>tW,anchorHidden:()=>$x,closed:()=>Wx,endingStyle:()=>QU,open:()=>Ux,side:()=>eW,startingStyle:()=>JU});var Ux,Wx,JU,QU,$x,eW,tW,jk=c(()=>{"use strict";mu();Ux="data-open",Wx="data-closed",JU=xs,QU=El,$x="data-anchor-hidden",eW="data-side",tW="data-align"});var Ae={};yt(Ae,{popupOpen:()=>Du,pressed:()=>Gx});var Du,Gx,zk=c(()=>{"use strict";Du="data-popup-open",Gx="data-pressed"});var oW,nW,rW,iW,sW,Da,Uk,Ln,La,fe=c(()=>{"use strict";It();jk();zk();oW={[Du]:""},nW={[Du]:"",[Gx]:""},rW={[Ux]:""},iW={[Wx]:""},sW={[$x]:""},Da={open(e){return e?oW:null}},Uk={open(e){return e?nW:null}},Ln={open(e){return e?rW:iW},anchorHidden(e){return e?sW:null}},La={...Ln,...Io}});var Ore,Ll,Lu=c(()=>{"use strict";fe();Ore=Ae.popupOpen,Ll="data-trigger-disabled"});function ki(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Ll);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Ll);return!1}function Vu(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function Wk(e){return e.matches("html,body")}function Br(e){return Oe(e)&&e.matches(jx)}function Yx(e){return Dn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${jx}`)!=null}function Vl(e){return e?e.getAttribute("role")==="combobox"&&Br(e):!1}function $k(e){if(!e||Qe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function ks(e){return e?e.hasAttribute(Ml)?e:e.querySelector(`[${Ml}]`)||e:null}var vo=c(()=>{"use strict";ct();an();Bk();Ou();Lu()});function aW(e,t){return t!=null&&!$o(t)?0:typeof e=="function"?e():e}function Vn(e,t,o){let n=aW(e,o);return typeof n=="number"?n:n?.[t]}function Kx(e){return typeof e=="function"?e():e}function Fu(e,t){return t||e==="click"||e==="mousedown"}function Gk(e){return e?.includes("mouse")&&e!=="mousedown"}var Fl=c(()=>{"use strict";cn();vo()});function cW(e,t){e.current=t.current}function Xx(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=_o.useRef(o),i=_o.useRef(o),s=_o.useRef(null),l=_o.useRef(null),d=nt();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Vn(r.current,"open"),close:Vn(o,"close")}},[o,s,r,i]),(0,qk.jsx)(Yk.Provider,{value:_o.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Zx(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=_o.useContext(Yk),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[m,g]=_o.useState(!1),b=_o.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function x(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(g(!1),l){let h=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==h||x()}),()=>{(b.current||i.current!==h)&&u.clear()}}x()}},[o,n,i,s,l,d,p,u,e]),j(()=>{if(!o)return;let x=p.current,h=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=n,s.current={open:0,close:Vn(d.current,"close")},h!==null&&h!==n?(g(!0),x?.setIsInstantPhase(!0),x?.onOpenChange(!1,ue(te.none))):(g(!1),x?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,cW(s,d),u.clear()}},[p,i,s,n,d,u]),_o.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var _o,qk,Yk,Kk=c(()=>{"use strict";"use client";_o=a(I(),1);ao();Ce();Fl();ut();ft();qk=a(S(),1),Yk=_o.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new wo,currentIdRef:{current:null},currentContextRef:{current:null}})});function lo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Es=c(()=>{"use strict"});var Xk,Va,Hu,Bu=c(()=>{"use strict";Xk={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Va={...Xk,position:"fixed",margin:0,top:0,left:0},Hu={...Xk,position:"absolute"}});var ju,Zk,Fa,Jx=c(()=>{"use strict";"use client";ju=a(I(),1);Ce();an();Bu();Zk=a(S(),1),Fa=ju.forwardRef(function(t,o){let[n,r]=ju.useState();return j(()=>{Qe.screenReader.voiceOver&&Qe.engine.webkit&&r("button")},[]),(0,Zk.jsx)("span",{...t,ref:o,style:Va,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Uu(e,t,o){return Fn(e,Ei(t,o))}function dr(e,t){return typeof e=="function"?e(t):e}function Qt(e){return e.split("-")[0]}function Go(e){return e.split("-")[1]}function Wu(e){return e==="x"?"y":"x"}function jl(e){return e==="y"?"height":"width"}function Mo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function zl(e){return Wu(Mo(e))}function eE(e,t,o){o===void 0&&(o=!1);let n=Go(e),r=zl(e),i=jl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Hl(s)),[s,Hl(s)]}function tE(e){let t=Hl(e);return[zu(e),t,zu(t)]}function zu(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function uW(e,t,o){switch(e){case"top":case"bottom":return o?t?Qk:Jk:t?Jk:Qk;case"left":case"right":return t?dW:pW;default:return[]}}function oE(e,t,o,n){let r=Go(e),i=uW(Qt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(zu)))),i}function Hl(e){let t=Qt(e);return lW[t]+e.slice(t.length)}function fW(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function $u(e){return typeof e!="number"?fW(e):{top:e,right:e,bottom:e,left:e}}function jr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Ei,Fn,Ti,Bl,lr,lW,Jk,Qk,dW,pW,zr=c(()=>{"use strict";Ei=Math.min,Fn=Math.max,Ti=Math.round,Bl=Math.floor,lr=e=>({x:e,y:e}),lW={left:"right",right:"left",bottom:"top",top:"bottom"};Jk=["left","right"],Qk=["right","left"],dW=["top","bottom"],pW=["bottom","top"]});function Ur(e,t){return t<0||t>=e.length}function Ts(e,t){return Pi(e.current,{disabledIndices:t})}function Ha(e,t){return Pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function nE(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:Ur(e,f)?-1:f,wrapped:u}}function Pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&Wr(e,i,n));return i}function Wr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Ps(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function mW(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Ps(e,t=e?Bt(e):null){return!e||!e.isConnected||!t||mW(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Ba=c(()=>{"use strict";ct()});function hW(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Uo(o)?o.host:null}function ey(e){for(let t of Array.from(e.children))if(At(t)==="summary")return t;return null}function bW(e,t){let o=ey(t);return!!o&&(e===o||de(o,e))}function rE(e){let t=e?At(e):"";return e!=null&&e.matches(gW)&&(t!=="summary"||e.parentElement!=null&&At(e.parentElement)==="details"&&ey(e.parentElement)===e)&&(t!=="details"||ey(e)==null)&&(t!=="input"||e.type!=="hidden")}function iE(e){if(!rE(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=hW(t)){let o=t!==e,n=At(t)==="slot";if(t.hasAttribute("inert")||o&&At(t)==="details"&&!t.open&&!bW(e,t)||t.hasAttribute("hidden")||!n&&!xW(t,o))return!1}return!0}function xW(e,t){let o=Bt(e);return t?o.display!=="none":Ps(e,o)}function sE(e){let t=e.tabIndex;if(t<0){let o=At(e);if(o==="details"||o==="audio"||o==="video"||Oe(e)&&e.isContentEditable)return 0}return t}function Qx(e){if(At(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function yW(e,t){let o=Qx(e);if(!o)return!0;let n=t.find(r=>{let i=Qx(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Qx(r);return i?.name===o.name&&i.form===o.form})===o}function aE(e){if(Oe(e)&&At(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Oe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function cE(e,t){aE(e).forEach(o=>{rE(o)&&t.push(o),cE(o,t)})}function lE(e,t,o){aE(e).forEach(n=>{Oe(n)&&n.matches(t)&&o.push(n),lE(n,t,o)})}function Gu(e){return iE(e)&&sE(e)>=0}function ty(e){let t=[];return cE(e,t),t.filter(iE)}function Ul(e){let t=ty(e);return t.filter(o=>sE(o)>=0&&yW(o,t))}function dE(e,t){let o=Ul(e),n=o.length;if(n===0)return;let r=zt(_e(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function qu(e){return dE(_e(e).body,1)||e}function Yu(e){return dE(_e(e).body,-1)||e}function Is(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function pE(e){Ul(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function oy(e){let t=[];lE(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var gW,Ku=c(()=>{"use strict";ct();jt();vo();Ba();gW='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function ln(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...ln(e,r.id,o)])}function ny(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var ja=c(()=>{"use strict"});function pr(e){return`data-base-ui-${e}`}var Wl=c(()=>{"use strict"});function za(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Xu);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Le;let s=requestAnimationFrame(i);return Xu=s,()=>{Xu===s&&(cancelAnimationFrame(s),Xu=0)}}var Xu,ry=c(()=>{"use strict";bt();Xu=0});function hE(e){return e?Uo(e)?e.host:hE(e.parentNode):null}function wW(e,t,o,{mark:n=!0}){let r=fE(t,e),i=n?gE(t,mE(r),new Set(r)):[],s=[],l=[];if(o){let d=fE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);gE(t,mE(p),new Set(p)).forEach(u=>{let m=u.getAttribute("aria-hidden"),g=m!==null&&m!=="false",b=($l.get(u)||0)+1;$l.set(u,b),s.push(u),b===1&&g&&Zu.add(u),g||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(Gl.get(d)||0)+1;Gl.set(d,p),l.push(d),p===1&&d.setAttribute(uE,"")}),iy+=1,()=>{s.forEach(d=>{let p=($l.get(d)||0)-1;$l.set(d,p),p||(Zu.has(d)||d.removeAttribute("aria-hidden"),Zu.delete(d))}),n&&l.forEach(d=>{let p=(Gl.get(d)||0)-1;Gl.set(d,p),p||d.removeAttribute(uE)}),iy-=1,iy||($l=new WeakMap,Zu=new WeakSet,Gl=new WeakMap)}}function sy(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=_e(e[0]).body;return wW(e,r,o,{mark:n})}var uE,$l,Zu,Gl,iy,fE,mE,gE,bE=c(()=>{"use strict";ct();jt();uE="data-base-ui-inert",$l=new WeakMap,Zu=new WeakSet,Gl=new WeakMap,iy=0;fE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=hE(o);return e.contains(n)?n:null}).filter(o=>o!=null),mE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},gE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{At(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var xE,Ju,vW,_W,hie,bie,yE,wE,vE,As=c(()=>{"use strict";xE={style:{transition:"none"}},Ju="data-base-ui-click-trigger",vW="data-base-ui-swipe-ignore",_W="data-swipe-ignore",hie=`[${vW}]`,bie=`[${_W}]`,yE={fallbackAxisSide:"none"},wE={fallbackAxisSide:"end"},vE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Qu(e={}){let{ref:t,container:o,componentProps:n=Ve,elementProps:r}=e,i=Si(),l=cy()?.portalNode,[d,p]=mt.useState(null),[f,u]=mt.useState(null),m=q(h=>{h!==null&&u(h)}),g=mt.useRef(null);j(()=>{if(o===null){g.current&&(g.current=null,u(null),p(null));return}let h=(o&&(Ru(o)?o:o.current))??l??document.body;if(h==null){g.current&&(g.current=null,u(null),p(null));return}g.current!==h&&(g.current=h,u(null),p(h))},[o,l]);let b=se("div",n,{ref:[t,m],props:[{id:i,[SW]:""},r]}),x=d&&b?ay.createPortal(b,d):null;return{node:f,nodeId:mt.isValidElement(b)?b.props.id:void 0,subtree:x}}var mt,ay,Ns,_E,cy,SW,ql,ef=c(()=>{"use strict";"use client";mt=a(I(),1),ay=a(er(),1);ct();ar();Es();Pl();Ce();Ge();bt();Jx();Ku();ut();ft();Wl();Me();As();Ns=a(S(),1),_E=mt.createContext(null),cy=()=>mt.useContext(_E),SW=pr("portal");ql=mt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:m}=Qu({container:l,ref:o,componentProps:t,elementProps:p}),g=mt.useRef(null),b=mt.useRef(null),x=mt.useRef(null),h=mt.useRef(null),[y,w]=mt.useState(null),R=mt.useRef(!1),v=y?.modal,_=y?.open,C=!!y&&!y.modal&&y.open&&!!f;mt.useEffect(()=>{if(!f||v)return;function T(P){f&&P.relatedTarget&&Is(P)&&(P.type==="focusin"?R.current&&(oy(f),R.current=!1):(pE(f),R.current=!0))}return lo(Se(f,"focusin",T,!0),Se(f,"focusout",T,!0))},[f,v]),j(()=>{!f||_!==!0||!R.current||(oy(f),R.current=!1)},[_,f]);let k=mt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:b,beforeInsideRef:x,afterInsideRef:h,portalNode:f,setFocusManagerState:w}),[f]);return(0,Ns.jsxs)(mt.Fragment,{children:[m,(0,Ns.jsxs)(_E.Provider,{value:k,children:[C&&f&&(0,Ns.jsx)(Fa,{"data-type":"outside",ref:g,onFocus:T=>{if(Is(T,f))x.current?.focus();else{let P=y?y.domReference:null;Yu(P)?.focus()}}}),C&&f&&(0,Ns.jsx)("span",{role:d,"aria-owns":u,style:vE}),f&&ay.createPortal(s,f),C&&f&&(0,Ns.jsx)(Fa,{"data-type":"outside",ref:b,onFocus:T=>{if(Is(T,f))h.current?.focus();else{let P=y?y.domReference:null;qu(P)?.focus(),y?.closeOnFocusOut&&y?.onOpenChange(!1,ue(te.focusOut,T.nativeEvent))}}})]})]})})});function SE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var RE=c(()=>{"use strict"});var Ms,RW,CW,kW,Ii,dn,$r=c(()=>{"use strict";"use client";Ms=a(I(),1),RW=a(S(),1),CW=Ms.createContext(null),kW=Ms.createContext(null),Ii=()=>Ms.useContext(CW)?.id||null,dn=e=>{let t=Ms.useContext(kW);return e??t}});function EW(e,t){let o=He(Ke(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(cr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function ly(){Ai=Ai.filter(e=>e.deref()?.isConnected)}function kE(e){ly(),e&&At(e)!=="body"&&(Ai.push(new WeakRef(e)),Ai.length>CE&&(Ai=Ai.slice(-CE)))}function EE(){return ly(),Ai[Ai.length-1]?.deref()}function TW(e){return e?Gu(e)?e:Ul(e)[0]||e:null}function TE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=ty(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Gu(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Kl(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:b,getInsideElements:x}=e,h=t.useState("open"),y=t.useState("domReferenceElement"),w=t.useState("floatingElement"),{events:R,dataRef:v}=t.context,_=q(()=>v.current.floatingContext?.nodeId),C=r===!1,k=Vl(y)&&C,T=Je(r),P=Je(i),O=Je(s),A=Je(f),U=Je(h),M=dn(b),L=cy(),N=eo.useRef(!1),D=eo.useRef(!1),X=eo.useRef(!1),B=eo.useRef(null),V=eo.useRef(""),H=eo.useRef(""),Y=eo.useRef(null),$=eo.useRef(null),Q=To(Y,g,L?.beforeInsideRef),F=To($,L?.afterInsideRef),W=nt(),Z=nt(),K=yo(),me=L!=null,oe=ks(w),be=q((ee=oe)=>ee?Ul(ee):[]),ve=q(()=>x?.().filter(ee=>ee!=null)??[]);eo.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(oe,zt(_e(oe)))&&be().length===0&&!k&&No(ae)}let ge=_e(oe);return Se(ge,"keydown",ee)},[n,oe,d,k,be]),eo.useEffect(()=>{if(n||!h)return;let ee=_e(oe);function ge(){X.current=!1}function ae(Xe){let le=Ke(Xe),Ne=ve(),re=de(w,le)||de(y,le)||de(L?.portalNode,le)||Ne.some(Ie=>Ie===le||de(Ie,le));X.current=!re,H.current=Xe.pointerType||"keyboard",Dn(le,`[${Ju}]`)&&(D.current=!0,Z.start(0,()=>{D.current=!1}))}function Re(){H.current="keyboard"}return lo(Se(ee,"pointerdown",ae,!0),Se(ee,"pointerup",ge,!0),Se(ee,"pointercancel",ge,!0),Se(ee,"keydown",Re,!0),ge)},[n,w,y,oe,h,L,Z,ve]),eo.useEffect(()=>{if(n||!p)return;let ee=_e(oe);function ge(){D.current=!0,Z.start(0,()=>{D.current=!1})}function ae(Ne){let re=Ke(Ne);Gu(re)&&(B.current=re)}function Re(Ne){let re=Ne.relatedTarget,Ie=Ne.currentTarget,it=Ke(Ne);d&&re==null&&it!=null&&de(w,it)&&kE(it),queueMicrotask(()=>{let pt=_(),z=t.context.triggerElements,J=ve(),Te=re?.hasAttribute(pr("focus-guard"))&&[Y.current,$.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,On(m),On(u)].includes(re),ie=!(de(y,re)||de(w,re)||de(re,w)||de(L?.portalNode,re)||J.some(pe=>pe===re||de(pe,re))||z.hasMatchingElement(pe=>de(pe,re))||Te||M&&(ln(M.nodesRef.current,pt).find(pe=>de(pe.context?.elements.floating,re)||de(pe.context?.elements.domReference,re))||ny(M.nodesRef.current,pt).find(pe=>[pe.context?.elements.floating,ks(pe.context?.elements.floating)].includes(re)||pe.context?.elements.domReference===re)));if(Ie===y&&oe&&TE(oe),l&&Ie!==y&&!Ps(it)&&zt(ee)===ee.body){if(Oe(oe)&&(oe.focus(),l==="popup")){K.request(()=>{oe.focus()});return}let pe=be(),Pt=B.current,ht=(Pt&&pe.includes(Pt)?Pt:null)||pe[pe.length-1]||oe;Oe(ht)&&ht.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(k||!d)&&re&&ie&&!D.current&&(k||re!==EE())&&(N.current=!0,t.setOpen(!1,ue(te.focusOut,Ne)))})}function Xe(){X.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let le=Oe(y)?y:null;if(!(!w&&!le))return lo(le&&Se(le,"focusout",Re),le&&Se(le,"pointerdown",ge),w&&Se(w,"focusin",ae),w&&Se(w,"focusout",Re),w&&L&&Se(w,"focusout",Xe,!0))},[n,y,w,oe,d,M,L,t,p,l,be,k,_,v,W,Z,K,u,m,ve]),eo.useEffect(()=>{if(n||!w||!h)return;let ee=Array.from(L?.portalNode?.querySelectorAll(`[${pr("portal")}]`)||[]),ae=(M?ny(M.nodesRef.current,_()):[]).find(Ie=>Vl(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Xe=[...[w,...ee,Y.current,$.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...ve()],ae,On(m),On(u),k?y:null].filter(Ie=>Ie!=null),le=sy(Xe,{ariaHidden:d||k,mark:!1}),Ne=[w,...ee].filter(Ie=>Ie!=null),re=sy(Ne);return()=>{re(),le()}},[h,n,y,w,d,L,k,M,_,u,m,ve]),j(()=>{if(!h||n||!Oe(oe))return;V.current="",H.current="";let ee=_e(oe),ge=zt(ee);queueMicrotask(()=>{let ae=T.current,Re=typeof ae=="function"?ae(A.current||""):ae;if(Re===void 0||Re===!1||de(oe,ge))return;let le=null,Ne=()=>(le==null&&(le=be(oe)),le[0]||oe),re;Re===!0||Re===null?re=Ne():re=On(Re),re=re||Ne();let Ie=de(oe,zt(ee)),it=v.current.openEvent,pt=it?.type==="mousedown"&&cr(it);za(re,{sync:pt,preventScroll:re===oe,shouldFocus(){if(!U.current)return!1;if(Ie)return!0;let z=zt(ee);return!(z!==re&&de(oe,z))}})})},[n,h,oe,be,T,A,U,v]);let ce=eo.useRef(null);j(()=>{if(n||!oe){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=_e(oe),ge=zt(ee),ae=A.current==null;kE(ge);function Re(le){if(le.open||(V.current=EW(le.nativeEvent,H.current)),(le.reason===te.focusOut&&le.triggerElement?.hasAttribute(pr("focus-guard"))||le.reason===te.triggerHover&&le.nativeEvent.type==="mouseleave")&&(N.current=!0),le.reason===te.outsidePress)if(le.nested)N.current=!1;else if(cr(le.nativeEvent)||Oa(le.nativeEvent))N.current=!1;else{let Ne=!1;_e(oe).createElement("div").focus({get preventScroll(){return Ne=!0,!1}}),Ne?N.current=!1:N.current=!0}}R.on("openchange",Re);function Xe(le){let Ne=P.current,re=typeof Ne=="function"?Ne(le):Ne;if(re===void 0||re===!1)return null;re===null&&(re=!0);let Ie=y?.isConnected?y:null,it=ge?.isConnected&&At(ge)!=="body"?ge:null,pt=ae?it||Ie:Ie||it;return pt||(pt=EE()||null),typeof re=="boolean"?pt:On(re)||pt||null}return()=>{R.off("openchange",Re);let le=zt(ee),Ne=ve(),re=de(w,le)||Ne.some(J=>J===le||de(J,le))||M&&ln(M.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=P.current,it=V.current,pt=Xe(it),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let J=TW(pt),Te=O.current??typeof Ie!="boolean";if(!z.cancelled&&Ie&&!N.current&&Oe(J)&&(!(!Te&&J!==le&&le!==ee.body)||re)){let ie={preventScroll:!0};it==="keyboard"&&(ie.focusVisible=!0),J.focus(ie)}N.current=!1})}},[n,w,oe,P,O,A,R,M,y,_,ve]),j(()=>{if(!Qe.engine.webkit||h||!w)return;let ee=zt(_e(w));!Oe(ee)||!Br(ee)||de(w,ee)&&ee.blur()},[h,w]),j(()=>{if(!(n||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:p,open:h,onOpenChange:t.setOpen,domReference:y}),()=>{L.setFocusManagerState(null)}},[n,L,d,h,t,p,y]),j(()=>{if(!(n||!oe))return TE(oe),()=>{queueMicrotask(ly)}},[n,oe]);let xe=!n&&(d?!k:!0)&&(me||d);return(0,Yl.jsxs)(eo.Fragment,{children:[xe&&(0,Yl.jsx)(Fa,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=be();za(ge[ge.length-1])}else L?.portalNode&&(N.current=!1,Is(ee,L.portalNode)?qu(y)?.focus():On(m??L.beforeOutsideRef)?.focus())}}),o,xe&&(0,Yl.jsx)(Fa,{"data-type":"inside",ref:F,onFocus:ee=>{d?za(be()[0]):L?.portalNode&&(p&&(N.current=!0),Is(ee,L.portalNode)?Yu(y)?.focus():On(u??L.afterOutsideRef)?.focus())}})]})}var eo,Yl,CE,Ai,PE=c(()=>{"use strict";"use client";eo=a(I(),1);ct();ar();Es();bs();Ci();Ge();Ce();ao();an();tr();jt();Jx();vo();cn();Ku();ja();Ba();ut();ft();Wl();ry();bE();ef();$r();As();fx();Yl=a(S(),1);CE=20,Ai=[]});function Zl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=te.triggerPress}=t,p=e.context.dataRef,f=Xl.useRef(void 0),u=yo(),m=nt(),g=Xl.useMemo(()=>{function b(h,y,w,R){let v=ue(d,y,w);h&&R==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,v)}):e.setOpen(h,v)}function x(h,y,w){let R=p.current.openEvent,v=e.select("domReferenceElement")!==y;return h&&v||!h||!r?!0:R&&(typeof s=="function"?s():s)?!w(R.type):!1}return{onPointerDown(h){f.current=$o(h.pointerType,!0)&&Oa(h.nativeEvent)?"virtual":h.pointerType},onMouseDown(h){let y=f.current,w=h.nativeEvent,R=e.select("open");if(h.button!==0||n==="click"||$o(y,!0)&&i)return;let v=x(R,h.currentTarget,T=>T==="click"||T==="mousedown"),_=Ke(w),C=Br(_);if(C||y==="virtual"){b(v,w,C?_:h.currentTarget,y);return}let k=h.currentTarget;u.request(()=>{b(v,w,k,y)})},onClick(h){if(n==="mousedown-only")return;let y=f.current;if(n==="mousedown"&&y){f.current=void 0;return}if($o(y,!0)&&i)return;let w=e.select("open"),R=x(w,h.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");b(R,h.nativeEvent,h.currentTarget,y)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,m,l]);return Xl.useMemo(()=>o?{reference:g}:Ve,[o,g])}var Xl,IE=c(()=>{"use strict";"use client";Xl=a(I(),1);tr();ao();bt();vo();cn();ut();ft()});function PW(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,m-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:f,x:u,y:m,top:m,right:u+p,bottom:m+f,left:u}}}}function AE(e){return e!=null&&e.clientX!=null}function dy(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Oo.useRef(!1),p=Oo.useRef(null),[f,u]=Oo.useState(),[m,g]=Oo.useState([]),b=q(R=>{e.set("positionReference",R)}),x=q((R,v,_)=>{d.current||l.current.openEvent&&!AE(l.current.openEvent)||e.set("positionReference",PW(_??s,{x:R,y:v,axis:n,dataRef:l,pointerType:f}))}),h=q(R=>{r?p.current||(x(R.clientX,R.clientY,R.currentTarget),g([])):x(R.clientX,R.clientY,R.currentTarget)}),y=$o(f)?i:r;Oo.useEffect(()=>{if(!o){b(s);return}if(!y)return;function R(){p.current?.(),p.current=null}let v=He(i);function _(C){let k=Ke(C);de(i,k)?R():x(C.clientX,C.clientY)}return!l.current.openEvent||AE(l.current.openEvent)?p.current=Se(v,"mousemove",_):b(s),R},[y,o,i,l,s,e,x,b,m]),Oo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Oo.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Oo.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let w=Oo.useMemo(()=>{function R(v){u(v.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:h,onMouseEnter:h}},[h]);return Oo.useMemo(()=>o?{reference:w,trigger:w}:{},[o,w])}var Oo,NE=c(()=>{"use strict";"use client";Oo=a(I(),1);ar();Ge();ct();vo();cn()});function IW(){return!1}function AW(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Os(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=IW,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,g=dn(d),b=q(typeof r=="function"?r:()=>!1),x=typeof r=="function"?b:r,h=x!==!1,y=q(()=>i),{escapeKey:w,outsidePress:R}=AW(l),v=po.useRef(!1),_=po.useRef(!1),C=po.useRef(!1),k=po.useRef(!1),T=po.useRef(!1),P=po.useRef(""),O=po.useRef(null),A=nt(),U=nt(),M=nt(),L=q(()=>{U.clear(),u.current.insideReactTree=!1}),N=q(F=>{let W=u.current.floatingContext?.nodeId;return(g?ln(g.nodesRef.current,W):[]).some(K=>K.context?.open&&!K.context.dataRef.current[F])}),D=q(F=>Vu(F,e.select("floatingElement"))||Vu(F,e.select("domReferenceElement"))),X=q(F=>{s()&&e.setOpen(!1,ue(te.triggerPress,F.nativeEvent))}),B=q(F=>{if(!p||!o||!n||F.key!=="Escape")return;let W=Fk(F)?F.nativeEvent:F;if(T.current||W.isComposing||!w&&N("__escapeKeyBubbles"))return;let Z=ue(te.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||F.preventDefault(),!w&&!Z.isPropagationAllowed&&F.stopPropagation()}),V=q(()=>{u.current.insideReactTree=!0,U.start(0,L)}),H=q(F=>{if(!p||!o||F.button!==0)return;let W=Ke(F.nativeEvent);de(e.select("floatingElement"),W)&&(v.current||(v.current=!0,_.current=!1))}),Y=q(F=>{!p||!o||(F.defaultPrevented||F.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});po.useEffect(()=>{function F(W){W.open||(k.current=!1)}return m.on("openchange",F),()=>{m.off("openchange",F)}},[m]),po.useEffect(()=>L,[L]),po.useEffect(()=>{if(!p||!o)return p||(k.current=!1,T.current=!1,P.current="",O.current=null),L;u.current.__escapeKeyBubbles=w,u.current.__outsidePressBubbles=R;let F=new wo,W=_e(f);function Z(){M.clear(),T.current=!0}function K(){T.current=!0,M.start(Qe.engine.webkit?5:0,()=>{T.current=!1})}function me(){C.current=!0,F.start(0,()=>{C.current=!1})}function oe(){v.current=!1,_.current=!1}function be(){let z=P.current,J=z==="pen"||!z?"mouse":z,Te=y(),ie=typeof Te=="function"?Te():Te;return typeof ie=="string"?ie:ie[J]}function ve(z){let J=be();return J==="intentional"&&z.type!=="click"||J==="sloppy"&&z.type==="click"}function ce(z){let J=u.current.floatingContext?.nodeId,Te=g&&ln(g.nodesRef.current,J).some(ie=>Vu(z,ie.context?.elements.floating));return D(z)||Te}function xe(z){if(ve(z)){z.type!=="click"&&!D(z)&&(F.clear(),C.current=!1),L();return}if(u.current.insideReactTree){L();return}let J=Ke(z),Te=`[${pr("inert")}]`,ie=Ee(J)?J.getRootNode():null,pe=Array.from((Uo(ie)?ie:_e(e.select("floatingElement"))).querySelectorAll(Te)),Pt=e.context.triggerElements;if(J&&(Pt.hasElement(J)||Pt.hasMatchingElement(tt=>de(tt,J))))return;let ht=Ee(J)?J:null;for(;ht&&!sr(ht);){let tt=rr(ht);if(sr(tt)||!Ee(tt))break;ht=tt}if(!(pe.length&&Ee(J)&&!Wk(J)&&!de(J,e.select("floatingElement"))&&pe.every(tt=>!de(ht,tt)))){if(Oe(J)&&!("touches"in z)){let tt=sr(J),Vt=Bt(J),jo=/auto|scroll/,xi=tt||jo.test(Vt.overflowX),Vr=tt||jo.test(Vt.overflowY),zo=xi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,In=Vr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,on=Vt.direction==="rtl",An=In&&(on?z.offsetX<=J.offsetWidth-J.clientWidth:z.offsetX>J.clientWidth),Mt=zo&&z.offsetY>J.clientHeight;if(An||Mt)return}if(!ce(z)){if(be()==="intentional"){if(z.detail!==0&&!cr(z)&&!k.current)return;if(C.current){F.clear(),C.current=!1;return}}typeof x=="function"&&!x(z)||N("__outsidePressBubbles")||(e.setOpen(!1,ue(te.outsidePress,z)),L())}}}function ee(z){be()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||D(z)||xe(z)}function ge(z){if(be()!=="sloppy"||!e.select("open")||!o||D(z))return;let J=z.touches[0];J&&(O.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},A.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ae(z,J){let Te=Ke(z);if(!Te)return;let ie=Se(Te,z.type,()=>{J(z),ie()})}function Re(z){P.current="touch",ae(z,ge)}function Xe(z){A.clear(),z.type==="pointerdown"&&(z.button===0&&(k.current=!0),P.current=z.pointerType),!(z.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ae(z,J=>{J.type==="pointerdown"?ee(J):xe(J)})}function le(z){if(z.type==="pointercancel"&&(k.current=!1),!v.current)return;let J=_.current;if(oe(),be()==="intentional"){if(z.type==="pointercancel"){J&&me();return}if(!ce(z)){if(J){me();return}typeof x=="function"&&!x(z)||(F.clear(),C.current=!0,L())}}}function Ne(z){if(be()!=="sloppy"||!O.current||D(z))return;let J=z.touches[0];if(!J)return;let Te=Math.abs(J.clientX-O.current.startX),ie=Math.abs(J.clientY-O.current.startY),pe=Math.sqrt(Te*Te+ie*ie);pe>5&&(O.current.dismissOnTouchEnd=!0),pe>10&&(xe(z),A.clear(),O.current=null)}function re(z){ae(z,Ne)}function Ie(z){be()!=="sloppy"||!O.current||D(z)||(O.current.dismissOnTouchEnd&&xe(z),A.clear(),O.current=null)}function it(z){ae(z,Ie)}let pt=lo(n&&lo(Se(W,"keydown",B),Se(W,"compositionstart",Z),Se(W,"compositionend",K)),h&&lo(Se(W,"click",Xe,!0),Se(W,"pointerdown",Xe,!0),Se(W,"pointerup",le,!0),Se(W,"pointercancel",le,!0),Se(W,"mousedown",Xe,!0),Se(W,"mouseup",le,!0),Se(W,"touchstart",Re,{capture:!0,passive:!0}),Se(W,"touchmove",re,{capture:!0,passive:!0}),Se(W,"touchend",it,{capture:!0,passive:!0})));return()=>{pt(),F.clear(),oe(),C.current=!1}},[u,f,n,h,x,p,o,w,R,B,L,y,N,D,g,e,A,M]);let $=po.useMemo(()=>({onKeyDown:B,onPointerDown:X,onClick:X}),[B,X]),Q=po.useMemo(()=>({onKeyDown:B,onPointerDown:Y,onMouseDown:Y,onClickCapture:V,onMouseDownCapture(F){V(),H(F)},onPointerDownCapture(F){V(),H(F)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,H,Y]);return po.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var po,ME=c(()=>{"use strict";"use client";po=a(I(),1);ar();Es();jt();Ge();ao();ct();an();$r();ut();ft();Wl();vo();cn();ja()});var OE=c(()=>{"use strict"});var Ua,tf=c(()=>{"use strict";Ft();ut();ft();Ua=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(je(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(te.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(te.imperativeAction))}}});function DE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),j(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var LE=c(()=>{"use strict";"use client";Ce();ct()});function of(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=q(r),{mounted:d,setMounted:p,transitionStatus:f}=or(t,!1,!1,s),u=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let m=py.useRef(d),g=py.useRef(!1),b=vu(),x=()=>{m.current=!1,p(!1),i()};j(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&x())});let h=q(()=>{if(m.current){if(t){g.current=!0,b();return}x()}});return Po({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||h()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:h}}var py,uy=c(()=>{"use strict";"use client";py=a(I(),1);Ge();Ce();Rx();Ia();_i()});function HE(e){return t=>t==="touch"?e.current:!0}function nf(e,t=!1){let o=Si(),n=Ii()!=null,r=Ye(()=>e(o,n)).current;return DE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function rf({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function VE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function NW(e,t){let o=fy.useRef(null);return q(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),VE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),VE(t))})}function my(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function gy(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function BE(e,t,o,n={}){let r=o.reason,i=r===te.triggerHover,s=t&&r===te.triggerFocus,l=!t&&(r===te.triggerPress||r===te.escapeKey),d=gy(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=my(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?FE.flushSync(p):p()}function sf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=NW(e,o),s=q(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=q(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function af(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=fy.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)n.current=f,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[g,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,b]=m.value;p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ue(te.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function cf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=of({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ye(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function lf(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve})},[e])}function jE(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var fy,FE,Wa,hy=c(()=>{"use strict";"use client";fy=a(I(),1),FE=a(er(),1);bt();Pl();Ge();Ce();so();Ou();$r();LE();uy();ut();ft();Wa={tabIndex:-1,[Ml]:""}});var ur,zE=c(()=>{"use strict";ur=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var UE=c(()=>{"use strict"});function Jl(){return{s:DW,v:void 0,o:null,p:null}}function LW(e){return e instanceof $E?e.deref():e}function VW(e,t={}){let o=Jl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Jl(),l=0)}function m(){let g=o,{length:b}=arguments;for(let y=0,w=b;y<w;y++){let R=arguments[y];if(typeof R=="function"||typeof R=="object"&&R!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let _=v.get(R);_===void 0?(g=Jl(),v.set(R,g)):g=_}else{let v=g.p;v===null&&(g.p=v=new Map);let _=v.get(R);_===void 0?(g=Jl(),v.set(R,g),l++):g=_}}if(g.s===df)return g.v;if(s!==null){let y=s;for(let w=0,R=b;w<R;w++){let v=arguments[w],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let C=y.o;_=C!==null?C.get(v):void 0}else{let C=y.p;_=C!==null?C.get(v):void 0}if(_===void 0){y=null;break}y=_}if(y!==null&&y.s===df){let w=g;return w.s=df,w.v=y.v,u(),y.v}}let x=g,h=e.apply(null,arguments);if(p++,n){let y=LW(d);y!=null&&n(y,h)&&(h=y,p!==0&&p--),d=typeof h=="object"&&h!==null||typeof h=="function"?new $E(h):h}return x.s=df,x.v=h,i&&u(),h}return m.clearCache=()=>{o=Jl(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function FW(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function HW(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function BW(e){let t=Array.isArray(e[0])?e[0]:e;return HW(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function GE(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),FW(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:g=VW,argsMemoizeOptions:b=[]}=f,x=WE(m),h=WE(b),y=BW(r),w=u(function(){return i++,p.apply(null,arguments)},...x),R=!0,v=g(function(){s++;let{length:C}=y,k=new Array(C);for(let T=0;T<C;T++)k[T]=y[T].apply(null,arguments);return l=w.apply(null,k),l},...h);return Object.assign(v,{resultFunc:p,memoizedResultFunc:w,dependencies:y,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:g})};return Object.assign(n,{withTypes:()=>n}),n}function jW(e){let t;return{get(o){return t&&e(t.key,o)?t.value:by},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function zW(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return by}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let m=p[u];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function WW(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function xy(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=UW,maxSize:r=1,resultEqualityCheck:i}=o,s=WW(n),l=0,d=r<=1?jW(s):zW(r,s);function p(){let f=d.get(arguments);if(f===by){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var MW,OW,$E,DW,df,by,WE,UW,yy=c(()=>{"use strict";MW=class{constructor(e){this.value=e}deref(){return this.value}},OW=()=>typeof WeakRef>"u"?MW:WeakRef,$E=OW(),DW=0,df=1;by=Symbol("NOT_FOUND");WE=e=>Array.isArray(e)?e:[e];UW=(e,t)=>e===t});var qE=c(()=>{"use strict";yy()});var YE,$W,GW,yae,KE=c(()=>{"use strict";Ft();yy();qE();YE={maxSize:1,equalityCheck:Object.is},$W=GE({memoize:xy,memoizeOptions:YE}),GW=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...YE,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(je(2));return(u,m,g,b)=>{let x=u.__cacheKey__;x||(x={id:i},u.__cacheKey__=x,i+=1);let h=r.get(x);if(!h){let y=l,w=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{y=[...l.slice(0,-1),()=>w[0],s];break}case 2:{y=[...l.slice(0,-1),()=>w[0],()=>w[1],s];break}default:{y=[...l.slice(0,-1),()=>w[0],()=>w[1],()=>w[2],s];break}}o&&(y=[...y,o]),h=$W(...y),h.selectorArgs=w,r.set(x,h)}switch(p){case 3:h.selectorArgs[2]=b;case 2:h.selectorArgs[1]=g;case 1:h.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return h(u);case 1:return h(u,m);case 2:return h(u,m,g);default:return h(u,m,g,b)}}}},yae=GW()});var ZE=Ze(XE=>{"use strict";var $a=I();function qW(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var YW=typeof Object.is=="function"?Object.is:qW,KW=$a.useState,XW=$a.useEffect,ZW=$a.useLayoutEffect,JW=$a.useDebugValue;function QW(e,t){var o=t(),n=KW({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return ZW(function(){r.value=o,r.getSnapshot=t,wy(r)&&i({inst:r})},[e,o,t]),XW(function(){return wy(r)&&i({inst:r}),e(function(){wy(r)&&i({inst:r})})},[e]),JW(o),o}function wy(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!YW(e,o)}catch{return!0}}function e$(e,t){return t()}var t$=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?e$:QW;XE.useSyncExternalStore=$a.useSyncExternalStore!==void 0?$a.useSyncExternalStore:t$});var Ql=Ze((_ae,JE)=>{"use strict";JE.exports=ZE()});var e5=Ze(QE=>{"use strict";var pf=I(),o$=Ql();function n$(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var r$=typeof Object.is=="function"?Object.is:n$,i$=o$.useSyncExternalStore,s$=pf.useRef,a$=pf.useEffect,c$=pf.useMemo,l$=pf.useDebugValue;QE.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=s$(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=c$(function(){function d(g){if(!p){if(p=!0,f=g,g=n(g),r!==void 0&&s.hasValue){var b=s.value;if(r(b,g))return u=b}return u=g}if(b=u,r$(f,g))return b;var x=n(g);return r!==void 0&&r(b,x)?(f=g,b):(f=g,u=x)}var p=!1,f,u,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=i$(e,i[0],i[1]);return a$(function(){s.hasValue=!0,s.value=l},[l]),l$(l),l}});var o5=Ze((Rae,t5)=>{"use strict";t5.exports=e5()});function r5(){return _y}function i5(e){vy.push(e)}function ed(e){let t=(o,n)=>{let r=Ye(d$).current,i;try{_y=r;for(let s of vy)s.before(r);i=e(o,n);for(let s of vy)s.after(r);r.didInitialize=!0}finally{_y=void 0}return i};return t.displayName=e.displayName||e.name,t}function uf(e){return n5.forwardRef(ed(e))}function d$(){return{didInitialize:!1}}var n5,vy,_y,Ga=c(()=>{"use strict";n5=a(I(),1);so();vy=[]});function ff(e,t,o,n,r){return u$(e,t,o,n,r)}function f$(e,t,o,n,r){let i=s5.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,Sy.useSyncExternalStore)(e.subscribe,i,i)}function m$(e,t,o,n,r){let i=r5();if(!i)return f$(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function g$(e,t,o,n,r){return(0,a5.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var s5,Sy,a5,p$,u$,mf=c(()=>{"use strict";s5=a(I(),1),Sy=a(Ql(),1),a5=a(o5(),1);lu();Ga();p$=Ea(19),u$=p$?m$:g$;i5({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,Sy.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var gf,Ry=c(()=>{"use strict";mf();gf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return ff(this,t,o,n,r)}}});var Ds,pn,c5=c(()=>{"use strict";"use client";Ds=a(I(),1);Ry();mf();Ge();Ce();bt();pn=class extends gf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Ds.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Ds.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Ds.useDebugValue(t),ff(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Ds.useDebugValue(t);let n=q(o??Le);this.context[t]=n}useStateSetter(t){let o=Ds.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var hf,h$,b$,l5,d5=c(()=>{"use strict";"use client";hf=a(I(),1),h$=a(er(),1),b$=a(Ql(),1),l5=a(S(),1)});var qa=c(()=>{"use strict";UE();KE();mf();Ry();c5();d5()});var Gr=c(()=>{"use strict";vo();ja();cn();Ba();Ku()});var x$,Ya,Cy=c(()=>{"use strict";qa();RE();Gr();x$={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ya=class extends pn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:SE(),nested:n,triggerElements:i},x$),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&Hk(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function xf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ya({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ve,inactiveTriggerProps:Ve,popupProps:Ve}}function u5(e,t){return t!==void 0&&bf(e)&&td(e)===t}function y$(e,t){return u5(e,t)?!0:t!==void 0&&bf(e)&&td(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var td,bf,p5,yf,f5=c(()=>{"use strict";bt();Cy();td=e=>e.triggerIdProp??e.activeTriggerId,bf=e=>e.openProp??e.open,p5=e=>(e.popupElement?.id??e.floatingId)||void 0;yf={open:bf,mounted:e=>e.mounted,transitionStatus:e=>bf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:td,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:p5,isTriggerActive:(e,t)=>t!==void 0&&td(e)===t,isOpenedByTrigger:(e,t)=>u5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&td(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>y$(e,t)?p5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function wf(e){let t=ky.useCallback(n=>e===void 0?Le:e.subscribeStore(n),[e]),o=ky.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,m5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var ky,m5,g5=c(()=>{"use strict";"use client";ky=a(I(),1),m5=a(Ql(),1);bt()});var un=c(()=>{"use strict";OE();tf();hy();zE();f5();g5()});function Ey(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=Si(),i=Ii()!=null,s=Ye(()=>new Ya({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ur,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var h5=c(()=>{"use strict";"use client";ct();Pl();Ce();so();un();$r();Cy()});function Py(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=fr.useRef(!1),l=fr.useRef(null),d=fr.useRef(!0),p=nt();fr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let m=He(u);function g(){let h=e.select("domReferenceElement");!e.select("open")&&Oe(h)&&h===zt(_e(h))&&(s.current=!0,l.current=h)}function b(){d.current=!0}function x(){d.current=!1}return lo(Se(m,"blur",g),Ty&&Se(m,"keydown",b,!0),Ty&&Se(m,"pointerdown",x,!0))},[e,o]),fr.useEffect(()=>{if(!o)return;function u(m){if(m.reason===te.triggerPress||m.reason===te.escapeKey){let g=e.select("domReferenceElement");Ee(g)&&(l.current=g,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=fr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let g=m.currentTarget;if(s.current){if(l.current===g)return;u()}let b=Ke(m.nativeEvent);if(Ee(b)){if(Ty&&!m.relatedTarget){if(!d.current&&!Br(b))return}else if(!$k(b))return}let x=ki(m.relatedTarget,e.context.triggerElements),{nativeEvent:h,currentTarget:y}=m;if(e.select("open")&&x||!n){e.setOpen(!0,ue(te.triggerFocus,h,y));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(te.triggerFocus,h,y))})},onBlur(m){u();let g=m.relatedTarget,b=m.nativeEvent,x=Ee(g)&&g.hasAttribute(pr("focus-guard"))&&g.getAttribute("data-type")==="outside";p.start(0,()=>{let h=e.select("domReferenceElement"),y=zt(_e(h));!g&&y===h||de(i.current.floatingContext?.refs.floating.current,y)||de(h,y)||x||ki(g??y,e.context.triggerElements)||e.setOpen(!1,ue(te.triggerFocus,b))})}}},[i,n,e,p]);return fr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var fr,Ty,b5=c(()=>{"use strict";"use client";fr=a(I(),1);ar();an();Es();jt();ao();ct();Wl();vo();ut();ft();Ty=Qe.os.mac&&Qe.engine.webkit});function Ka(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&vf.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),vf.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function _f(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=vf.get(o);i&&i!==e&&Ka(i),Ka(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,vf.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Xa(e){let t=e.context.dataRef.current,o=Ye(()=>t.hoverInteractionState??Iy.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Ta(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Iy,vf,Sf=c(()=>{"use strict";"use client";pu();so();ao();Gr();Iy=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new wo;restTimeout=new wo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},vf=new WeakMap});function Ny(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=dn(),f=Ii(),u=Xa(e),m=nt(),g=q(()=>Fu(d.current.openEvent?.type,u.interactedInside)),b=q(()=>Gk(d.current.openEvent?.type)),x=q(()=>{Ka(u)});j(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,x())},[i,u,x]),Ay.useEffect(()=>x,[x]),j(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let h=l,y=s,w=_e(s),R=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;R&&(R.style.pointerEvents="");let v=u.pointerEventsScopeElement!==y?u.pointerEventsScopeElement:null,_=R!==y?R:null,C=u.handleCloseOptions?.getScope?.()??v??_??Dn(h,"[data-rootownerid]")??w.body;return _f(u,{scopeElement:C,referenceElement:h,floatingElement:y}),()=>{x()}}},[o,i,l,s,u,b,p,f,x]),Ay.useEffect(()=>{if(!o)return;function h(){return!!(p&&f&&ln(p.nodesRef.current,f).length>0)}function y(k){let T=Vn(n,"close",u.pointerType),P=()=>{e.setOpen(!1,ue(te.triggerHover,k)),p?.events.emit("floating.closed",k)};T?u.openChangeTimeout.start(T,P):(u.openChangeTimeout.clear(),P())}function w(k){let T=Ke(k);if(!Yx(T)){u.interactedInside=!1;return}u.interactedInside=Dn(T,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),x()}function v(k){if(h()&&p){p.events.on("floating.closed",_);return}if(ki(k.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,P=k.relatedTarget;if(!(p&&T&&Ee(P)&&ln(p.nodesRef.current,T,!1).some(A=>de(A.context?.elements.floating,P)))){if(u.handler){u.handler(k);return}x(),b()&&!g()&&y(k)}}function _(k){!p||!f||h()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(te.triggerHover,k)),p.events.emit("floating.closed",k)})}let C=s;return lo(C&&Se(C,"mouseenter",R),C&&Se(C,"mouseleave",v),C&&Se(C,"pointerdown",w,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,g,x,u,p,f,m])}var Ay,x5=c(()=>{"use strict";"use client";Ay=a(I(),1);ar();Es();Ce();jt();Ge();ao();ct();ut();ft();$r();vo();ja();Sf();Fl()});function My(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=w$,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:g,guardStaleOpen:b=!1}=t,{dataRef:x,events:h}=e.context,y=dn(p),w=Xa(e),R=Ni.useRef(!1),v=Je(r),_=Je(n),C=Je(s),k=Je(o),T=Je(g),P=Je(m),O=q(()=>Fu(x.current.openEvent?.type,w.interactedInside)),A=q(()=>T.current?.()!==!1),U=q((N,D,X)=>{let B=e.context.triggerElements;if(B.hasElement(D))return!N||!de(N,D);if(!Ee(X))return!1;let V=X;return B.hasMatchingElement(H=>de(H,V))&&(!N||!de(N,V))}),M=q(()=>{if(!w.handler)return;_e(e.select("domReferenceElement")).removeEventListener("mousemove",w.handler),w.handler=void 0}),L=q(()=>{Ka(w)});return f&&(w.handleCloseOptions=r?.__options),Ni.useEffect(()=>M,[M]),Ni.useEffect(()=>{if(!o)return;function N(D){D.open?R.current=!1:(R.current=D.reason===te.triggerHover,M(),w.openChangeTimeout.clear(),w.restTimeout.clear(),w.blockMouseMove=!0,w.restTimeoutPending=!1)}return h.on("openchange",N),()=>{h.off("openchange",N)}},[o,h,w,M]),Ni.useEffect(()=>{if(!o)return;function N(Y,$=!0){let Q=Vn(_.current,"close",w.pointerType);Q?w.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(te.triggerHover,Y)),y?.events.emit("floating.closed",Y)}):$&&(w.openChangeTimeout.clear(),e.setOpen(!1,ue(te.triggerHover,Y)),y?.events.emit("floating.closed",Y))}let D=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(D))return;function X(Y){if(w.openChangeTimeout.clear(),w.blockMouseMove=!1,i&&!$o(w.pointerType))return;let $=Kx(C.current),Q=Vn(_.current,"open",w.pointerType),F=Ke(Y),W=Y.currentTarget??null,Z=e.select("domReferenceElement"),K=W;if(Ee(F)&&!e.context.triggerElements.hasElement(F)){for(let ae of e.context.triggerElements.elements())if(de(ae,F)){K=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(K=Z);let me=K==null?!1:U(Z,K,F),oe=e.select("open"),be=P.current?.()??e.select("transitionStatus")==="ending",ve=!oe&&be&&R.current,ce=!me&&Ee(K)&&Ee(Z)&&de(Z,K)&&ve,xe=$>0&&!Q,ee=me&&(oe||ve)||ce,ge=!oe||me;if(ee){A()&&e.setOpen(!0,ue(te.triggerHover,Y,K));return}xe||(Q?w.openChangeTimeout.start(Q,()=>{ge&&A()&&e.setOpen(!0,ue(te.triggerHover,Y,K))}):ge&&A()&&e.setOpen(!0,ue(te.triggerHover,Y,K)))}function B(Y){if(O()){L();return}M();let $=e.select("domReferenceElement"),Q=_e($);w.restTimeout.clear(),w.restTimeoutPending=!1;let F=x.current.floatingContext??u?.();if(ki(Y.relatedTarget,e.context.triggerElements))return;if(v.current&&F){e.select("open")||w.openChangeTimeout.clear();let Z=d.current;w.handler=v.current({...F,tree:y,x:Y.clientX,y:Y.clientY,onClose(){L(),M(),k.current&&!O()&&Z===e.select("domReferenceElement")&&N(Y,!0)}}),Q.addEventListener("mousemove",w.handler),w.handler(Y);return}(w.pointerType==="touch"?!de(e.select("floatingElement"),Y.relatedTarget):!0)&&N(Y)}function V(Y){de(D,Y.relatedTarget)||(w.openChangeTimeout.clear(),w.restTimeout.clear(),w.restTimeoutPending=!1)}let H=b?Se(D,"mouseout",V):void 0;return l?lo(Se(D,"mousemove",X,{once:!0}),Se(D,"mouseenter",X),Se(D,"mouseleave",B),H):lo(Se(D,"mouseenter",X),Se(D,"mouseleave",B),H)},[M,L,x,_,e,o,v,w,f,U,O,i,l,C,d,y,k,u,P,A,b]),Ni.useMemo(()=>{if(!o)return;function N(D){w.pointerType=D.pointerType}return{onPointerDown:N,onPointerEnter:N,onMouseMove(D){let{nativeEvent:X}=D,B=D.currentTarget,V=e.select("domReferenceElement"),H=e.select("open"),Y=U(V,B,D.target);if(i&&!$o(w.pointerType))return;if(H&&Y&&w.handleCloseOptions?.blockPointerEvents){let F=e.select("floatingElement");if(F){let W=w.handleCloseOptions?.getScope?.()??B.ownerDocument.body;_f(w,{scopeElement:W,referenceElement:B,floatingElement:F})}}let $=Kx(C.current);if(H&&!Y||$===0||!Y&&w.restTimeoutPending&&D.movementX**2+D.movementY**2<2)return;w.restTimeout.clear();function Q(){if(w.restTimeoutPending=!1,O())return;let F=e.select("open");!w.blockMouseMove&&(!F||Y)&&A()&&e.setOpen(!0,ue(te.triggerHover,X,B))}w.pointerType==="touch"?y5.flushSync(()=>{Q()}):Y&&H?Q():(w.restTimeoutPending=!0,w.restTimeout.start($,Q))}}},[o,w,O,U,i,e,C,A])}var Ni,y5,w$,w5=c(()=>{"use strict";"use client";Ni=a(I(),1),y5=a(er(),1);ar();Es();jt();Ge();Ci();ct();ut();ft();$r();vo();cn();Sf();Fl();w$={current:null}});function v5(e){return Qe.engine.webkit&&e.movementX===0&&e.movementY===0}function Cf(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function Rf(e,t){return Cf(t,e===zx||e===Mu,e===Ol||e===Dl)}function Oy(e,t,o){return Cf(t,e===Mu,o?e===Ol:e===Dl)||e==="Enter"||e===" "||e===""}function v$(e,t,o){return Cf(t,o?e===Ol:e===Dl,e===Mu)}function _$(e,t,o,n){let r=o?e===Dl:e===Ol,i=e===zx;return t==="both"||t==="horizontal"&&n?e==="Escape":Cf(t,r,i)}function Dy(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:b=!0,disabledIndices:x=void 0,orientation:h="vertical",triggerOrientation:y=h,parentOrientation:w,id:R,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:C,grid:k}=t,T=k!=null,P=e.useState("open"),O=e.useState("floatingElement"),A=e.useState("domReferenceElement"),U=e.context.dataRef,M=ks(O),L=Vl(A),N=Je(M),D=Ii(),X=dn(_),B=to.useRef(m),V=to.useRef(s??-1),H=to.useRef(null),Y=to.useRef(!0),$=q(z=>{r(V.current===-1?null:V.current,z)}),Q=to.useRef(!!O),F=to.useRef(P),W=to.useRef(!1),Z=to.useRef(!1),K=to.useRef(null),me=Je(x),oe=Je(P),be=Je(s),ve=Je(v),ce=yo(),xe=yo(),ee=q(()=>{ce.cancel();function z(pe){u||(K.current=za(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[V.current],Te=Z.current;J&&z(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[V.current]||J;if(!pe)return;J||z(pe),Ne&&(Te||!Y.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=h},[U,h]),j(()=>{P||(H.current=null),(!P||m!=="auto")&&(B.current=m)},[P,m]),j(()=>{i&&(P&&O?(V.current=s??-1,B.current&&s!=null&&(Z.current=!0,$())):Q.current&&(V.current=-1,$()))},[i,P,O,s,$]),j(()=>{if(i){if(!P){W.current=!1;return}if(O)if(n==null){if(W.current=!1,be.current!=null)return;if(Q.current&&(V.current=-1,ee()),(!F.current||!Q.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let z=0,J=()=>{o.current[0]==null?(z<2&&(z?ie=>xe.request(ie):queueMicrotask)(J),z+=1):(V.current=H.current==null||Oy(H.current,y,f)||p?Ts(o):Ha(o),H.current=null,$())};J()}}else Ur(o.current,n)||(V.current=n,ee(),Z.current=!1)}},[i,P,O,n,be,p,o,y,f,$,ee,xe]),j(()=>{if(!i||O||!X||u||!Q.current)return;let z=X.nodesRef.current,J=z.find(pe=>pe.id===D)?.context?.elements.floating,Te=zt(_e(A??J??null)),ie=z.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!ie&&Y.current&&J.focus({preventScroll:!0})},[i,O,A,X,D,u]),j(()=>{F.current=P,Q.current=!!O});let ge=n!=null,ae=q(z=>{if(!oe.current)return;let J=o.current.indexOf(z.currentTarget);J!==-1&&(V.current!==J||n!==J)&&(V.current=J,$(z))}),Re=q(()=>w??X?.nodesRef.current.find(z=>z.id===D)?.context?.dataRef?.current.orientation),Xe=q(()=>Ts(o,me.current)),le=q(z=>{if(Y.current=!1,W.current=!0,z.which===229||!oe.current&&z.currentTarget===N.current)return;if(p&&_$(z.key,h,f,T)){Rf(z.key,Re())||No(z),e.setOpen(!1,ue(te.listNavigation,z.nativeEvent));let pe=C?.current??A;Oe(pe)&&pe.focus();return}n!=null&&n!==V.current&&!Ur(o.current,n)&&(V.current=n);let J=V.current,Te=Ts(o,x),ie=Ha(o,x);if(L||(z.key==="Home"&&(No(z),V.current=Te,$(z)),z.key==="End"&&(No(z),V.current=ie,$(z))),k!=null){let pe=k(z,V.current,o,h,d,f,x,Te,ie);if(pe!=null&&pe!==V.current&&(V.current=pe,$(z)),h==="both")return}if(Rf(z.key,h)){No(z);let pe=zt(z.currentTarget.ownerDocument);if(P&&!u&&de(z.currentTarget,pe)&&!o.current.some(tt=>tt!=null&&de(tt,pe))){V.current=Oy(z.key,h,f)?Te:ie,$(z),n===V.current&&ee();return}let{index:Pt,wrapped:ht}=nE(o.current,J,{decrement:!Oy(z.key,h,f),loopFocus:d,allowEscape:l,disabledIndices:x,minIndex:Te,maxIndex:ie});ht&&(W.current=!1),V.current=Pt,$(z)}}),Ne=to.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){v5(J)||(W.current=!0,Z.current=!1,g&&ae(J))},onPointerLeave(J){if(!oe.current||!Y.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!g||o.current.includes(Te))&&ve.current&&(K.current?.(),K.current=null,V.current=-1,$(J),!u)){let ie=N.current,pe=zt(_e(ie));ie&&de(ie,pe)&&ie.focus({preventScroll:!0})}}}),[ae,oe,N,g,o,$,ve,u]),re=to.useMemo(()=>u&&P&&ge&&{"aria-activedescendant":`${R}-${n}`},[u,P,ge,R,n]),Ie=to.useMemo(()=>({...L?{}:re,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&P&&!u){let J=Ke(z.nativeEvent);if(J&&!de(N.current,J))return;No(z);let Te=ue(te.focusOut,z.nativeEvent);e.setOpen(!1,Te);let ie=C?.current??A;!Te.isCanceled&&Oe(ie)&&ie.focus();return}le(z)},onPointerMove(z){v5(z)||(Y.current=!0)}}),[re,le,N,L,e,P,u,A,C]),it=to.useMemo(()=>{function z(ie){e.setOpen(!0,ue(te.listNavigation,ie.nativeEvent,ie.currentTarget))}function J(ie){m==="auto"&&cr(ie.nativeEvent)&&(B.current=!u)}function Te(ie){B.current=m,m==="auto"&&Oa(ie.nativeEvent)&&(B.current=!0)}return{onKeyDown(ie){let pe=e.select("open");Y.current=!1;let Pt=ie.key.startsWith("Arrow"),ht=v$(ie.key,Re(),f),tt=Rf(ie.key,pe?h:y),Vt=(p?ht:tt)||ie.key==="Enter"||ie.key.trim()==="";if(u&&pe&&(!p||Br(ie.currentTarget)))return le(ie);if(!(!pe&&!b&&Pt)){if(Vt){let jo=Rf(ie.key,Re());H.current=p&&jo?null:ie.key}if(p){ht&&(No(ie),pe?(V.current=Xe(),$(ie),u&&N.current?.focus()):z(ie));return}tt&&(be.current!=null&&(V.current=be.current),No(ie),!pe&&b?z(ie):le(ie),pe&&$(ie))}},onFocus(ie){ie.target===ie.currentTarget&&e.select("open")&&!u&&(V.current=-1,$(ie))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Xe,p,$,e,b,h,y,Re,f,be,u,N]),pt=to.useMemo(()=>({...re,...it}),[re,it]);return to.useMemo(()=>i?{reference:pt,floating:Ie,item:Ne,trigger:it}:{},[i,pt,Ie,it,Ne])}var to,_5=c(()=>{"use strict";"use client";to=a(I(),1);tr();Ce();jt();Ge();Ci();an();ct();ut();ft();$r();Ba();Ou();vo();ry();cn()});function Ly(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=q(l),m=e.useState("open"),g=nt(),b=Ls.useRef(""),x=Ls.useRef(f??r??-1),h=Ls.useRef(null),y=q(v=>{function _(L){return n?.current[L]}function C(L){let N=_(L);return N&&!Ps(N)||N?.matches(":disabled")?!1:s==null||!Wr(rn,L,s)}function k(L,N,D=0){if(L.length===0)return-1;let X=(D%L.length+L.length)%L.length,B=N.toLowerCase();for(let V=0;V<L.length;V+=1){let H=(X+V)%L.length;if(!(!L[H]?.toLowerCase().startsWith(B)||!C(H)))return H}return-1}let T=o.current;if(b.current.length>0&&v.key===" "&&(No(v),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(T,b.current)===-1&&v.key!==" "&&u?.(!1),T==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(No(v),u?.(!0));let P=b.current==="";P&&(x.current=f??r??-1),T.every((L,N)=>L&&C(N)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&b.current===v.key&&(b.current="",x.current=h.current),b.current+=v.key,g.start(p,()=>{b.current="",x.current=h.current,u?.(!1)});let U=((P?f??r??-1:x.current)??0)+1,M=k(T,b.current,U);M!==-1?(i?.(M,v),h.current=M):v.key!==" "&&(b.current="",u?.(!1))}),w=q(v=>{let _=v.relatedTarget,C=e.select("domReferenceElement"),k=e.select("floatingElement");de(C,_)||de(k,_)||(g.clear(),b.current="",x.current=h.current,u?.(!1))});j(()=>{!m&&f!==null||(g.clear(),h.current=null,b.current!==""&&(b.current="",u?.(!1)))},[m,f,g,u]);let R=Ls.useMemo(()=>({onKeyDown:y,onBlur:w}),[y,w]);return Ls.useMemo(()=>d?{reference:R,floating:R}:{},[d,R])}var Ls,S5=c(()=>{"use strict";"use client";Ls=a(I(),1);Ce();Ge();ao();bt();Ba();vo();cn()});function kf(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function Ef(e,t,o,n,r,i,s,l,d,p){let f=!1;return kf(e,t,o,n,r,i)&&(f=!f),kf(e,t,r,i,s,l)&&(f=!f),kf(e,t,s,l,d,p)&&(f=!f),kf(e,t,d,p,o,n)&&(f=!f),f}function R$(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function Tf(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Vy(e={}){let{blockPointerEvents:t=!1}=e,o=new wo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],m=!1,g=null,b=null,x=typeof performance<"u"?performance.now():0;function h(w,R){let v=performance.now(),_=v-x;if(g===null||b===null||_===0)return g=w,b=R,x=v,!1;let C=w-g,k=R-b,T=C*C+k*k,P=_*_*S$;return g=w,b=R,x=v,T<P}function y(){o.clear(),d()}return function(R){o.clear();let v=l.domReference,_=l.floating;if(!v||!_||u==null||r==null||i==null)return;let{clientX:C,clientY:k}=R,T=Ke(R),P=R.type==="mouseleave",O=de(_,T),A=de(v,T);if(O&&(m=!0,!P))return;if(A&&(m=!1,!P)){m=!0;return}if(P&&Ee(R.relatedTarget)&&de(_,R.relatedTarget))return;function U(){return!!(f&&ln(f.nodesRef.current,p).length>0)}function M(){U()||y()}if(U())return;let L=v.getBoundingClientRect(),N=_.getBoundingClientRect(),D=r>N.right-N.width/2,X=i>N.bottom-N.height/2,B=N.width>L.width,V=N.height>L.height,H=(B?L:N).left,Y=(B?L:N).right,$=(V?L:N).top,Q=(V?L:N).bottom;if(u==="top"&&i>=L.bottom-1||u==="bottom"&&i<=L.top+1||u==="left"&&r>=L.right-1||u==="right"&&r<=L.left+1){M();return}let F=!1;switch(u){case"top":F=Tf(C,k,H,L.top+1,Y,N.bottom-1);break;case"bottom":F=Tf(C,k,H,N.top+1,Y,L.bottom-1);break;case"left":F=Tf(C,k,N.right-1,Q,L.left+1,$);break;case"right":F=Tf(C,k,L.right-1,Q,N.left+1,$);break;default:}if(F)return;if(m&&!R$(C,k,L)){M();return}if(!P&&h(C,k)){M();return}let W=!1;switch(u){case"top":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i+st+1,be=D||B?N.bottom-st:N.top,ve=D?B?N.bottom-st:N.top:N.bottom-st;W=Ef(C,k,K,oe,me,oe,N.left,be,N.right,ve);break}case"bottom":{let Z=B?st/2:st*4,K=B||D?r+Z:r-Z,me=B?r-Z:D?r+Z:r-Z,oe=i-st,be=D||B?N.top+st:N.bottom,ve=D?B?N.top+st:N.bottom:N.top+st;W=Ef(C,k,K,oe,me,oe,N.left,be,N.right,ve);break}case"left":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r+st+1,be=X||V?N.right-st:N.left,ve=X?V?N.right-st:N.left:N.right-st;W=Ef(C,k,be,N.top,ve,N.bottom,oe,K,oe,me);break}case"right":{let Z=V?st/2:st*4,K=V||X?i+Z:i-Z,me=V?i-Z:X?i+Z:i-Z,oe=r-st,be=X||V?N.left+st:N.right,ve=X?V?N.left+st:N.right:N.left+st;W=Ef(C,k,oe,K,oe,me,be,N.top,ve,N.bottom);break}default:}W?m||o.start(40,M):M()}};return n.__options={...e,blockPointerEvents:t},n}var R5,S$,st,C5=c(()=>{"use strict";ct();ao();vo();ja();R5=.1,S$=R5*R5,st=.5});function k5(e,t,o){let{reference:n,floating:r}=e,i=Mo(t),s=zl(t),l=jl(s),d=Qt(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,g;switch(d){case"top":g={x:f,y:n.y-r.height};break;case"bottom":g={x:f,y:n.y+n.height};break;case"right":g={x:n.x+n.width,y:u};break;case"left":g={x:n.x-r.width,y:u};break;default:g={x:n.x,y:n.y}}let b=Go(t);return b&&(g[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),g}async function E5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:g=0}=dr(t,e),b=$u(g),h=l[m?u==="floating"?"reference":"floating":u],y=jr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(h)))==null||o?h:h.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),w=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),v=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},_=jr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:w,offsetParent:R,strategy:d}):w);return{top:(y.top-_.top+b.top)/v.y,bottom:(_.bottom-y.bottom+b.bottom)/v.y,left:(y.left-_.left+b.left)/v.x,right:(_.right-y.right+b.right)/v.x}}async function k$(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Qt(o),l=Go(o),d=Mo(o)==="y",p=I5.has(s)?-1:1,f=i&&d?-1:1,u=dr(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(g=l==="end"?b*-1:b),d?{x:g*f,y:m*p}:{x:m*p,y:g*f}}var C$,T5,P5,I5,A5,N5,M5,O5,D5=c(()=>{"use strict";zr();zr();C$=50,T5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:E5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=k5(p,n,d),m=n,g=0,b={};for(let x=0;x<i.length;x++){let h=i[x];if(!h)continue;let{name:y,fn:w}=h,{x:R,y:v,data:_,reset:C}=await w({x:f,y:u,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=R??f,u=v??u,b[y]={...b[y],..._},C&&g<C$&&(g++,typeof C=="object"&&(C.placement&&(m=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=k5(p,m,d)),x=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:b}},P5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:x=!0,...h}=dr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let y=Qt(r),w=Mo(l),R=Qt(l)===l,v=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(R||!x?[Hl(l)]:tE(l)),C=b!=="none";!m&&C&&_.push(...oE(l,x,b,v));let k=[l,..._],T=await d.detectOverflow(t,h),P=[],O=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&P.push(T[y]),u){let L=eE(r,s,v);P.push(T[L[0]],T[L[1]])}if(O=[...O,{placement:r,overflows:P}],!P.every(L=>L<=0)){var A,U;let L=(((A=i.flip)==null?void 0:A.index)||0)+1,N=k[L];if(N&&(!(u==="alignment"?w!==Mo(N):!1)||O.every(B=>Mo(B.placement)===w?B.overflows[0]>0:!0)))return{data:{index:L,overflows:O},reset:{placement:N}};let D=(U=O.filter(X=>X.overflows[0]<=0).sort((X,B)=>X.overflows[1]-B.overflows[1])[0])==null?void 0:U.placement;if(!D)switch(g){case"bestFit":{var M;let X=(M=O.filter(B=>{if(C){let V=Mo(B.placement);return V===w||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,H)=>V+H,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:M[0];X&&(D=X);break}case"initialPlacement":D=l;break}if(r!==D)return{reset:{placement:D}}}return{}}}},I5=new Set(["left","top"]);A5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await k$(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},N5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:w=>{let{x:R,y:v}=w;return{x:R,y:v}}},...p}=dr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),m=Mo(r),g=Wu(m),b=f[g],x=f[m],h=(w,R)=>Uu(R+u[w==="y"?"top":"left"],R,R-u[w==="y"?"bottom":"right"]);s&&(b=h(g,b)),l&&(x=h(m,x));let y=d.fn({...t,[g]:b,[m]:x});return{...y,data:{x:y.x-o,y:y.y-n,enabled:{[g]:s,[m]:l}}}}}},M5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=dr(e,t),m={x:r,y:i},g=Mo(s),b=Wu(g),x=m[b],h=m[g],y=dr(p,t),w=typeof y=="number"?{mainAxis:y,crossAxis:0}:{mainAxis:(o=y.mainAxis)!=null?o:0,crossAxis:(n=y.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+w.mainAxis,k=l.reference[b]+l.reference[_]-w.mainAxis;x<C?x=C:x>k&&(x=k)}if(u){var R,v;let _=b==="y"?"width":"height",C=I5.has(Qt(s)),k=l.reference[g]-l.floating[_]+(C&&((R=d.offset)==null?void 0:R[g])||0)+(C?0:w.crossAxis),T=l.reference[g]+l.reference[_]+(C?0:((v=d.offset)==null?void 0:v[g])||0)-(C?w.crossAxis:0);h<k?h=k:h>T&&(h=T)}return{[b]:x,[g]:h}}}},O5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=dr(e,t),d=await r.detectOverflow(t,l),p=Qt(o),f=Go(o),u=Mo(o)==="y",{width:m,height:g}=n.floating,b,x;p==="top"||p==="bottom"?(b=p,x=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(x=p,b=f==="end"?"top":"bottom");let h=g-d.top-d.bottom,y=m-d.left-d.right,w=Ei(g-d[b],h),R=Ei(m-d[x],y),v=t.middlewareData.shift,_=!v,C=w,k=R;v!=null&&v.enabled.x&&(k=y),v!=null&&v.enabled.y&&(C=h),_&&!f&&(u?k=m-2*Fn(d.left,d.right):C=g-2*Fn(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:C});let T=await r.getDimensions(i.floating);return m!==T.width||g!==T.height?{reset:{rects:!0}}:{}}}}});function F5(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ti(o)!==i||Ti(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Hy(e){return Ee(e)?e:e.contextElement}function Za(e){let t=Hy(e);if(!Oe(t))return lr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=F5(t),s=(i?Ti(o.width):o.width)/n,l=(i?Ti(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function H5(e){let t=He(e);return!ku()||!t.visualViewport?E$:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function T$(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===He(e)}function Vs(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Hy(e),s=lr(1);t&&(n?Ee(n)&&(s=Za(n)):s=Za(e));let l=T$(i,o,n)?H5(i):lr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let m=He(i),g=Ee(n)?He(n):n,b=m,x=Eu(b);for(;x&&g!==b;){let h=Za(x),y=x.getBoundingClientRect(),w=Bt(x),R=y.left+(x.clientLeft+parseFloat(w.paddingLeft))*h.x,v=y.top+(x.clientTop+parseFloat(w.paddingTop))*h.y;d*=h.x,p*=h.y,f*=h.x,u*=h.y,d+=R,p+=v,b=He(x),x=Eu(b)}}return jr({width:f,height:u,x:d,y:p})}function Pf(e,t){let o=Al(e).scrollLeft;return t?t.left+o:Vs(ir(e)).left+o}function B5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Pf(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function P$(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=ir(n),l=t?Il(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=lr(1),f=lr(0),u=Oe(n);if((u||!i)&&((At(n)!=="body"||Ss(s))&&(d=Al(n)),u)){let g=Vs(n);p=Za(n),f.x=g.x+n.clientLeft,f.y=g.y+n.clientTop}let m=s&&!u&&!i?B5(s,d):lr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+m.x,y:o.y*p.y-d.scrollTop*p.y+f.y+m.y}}function I$(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function A$(e){let t=Al(e),o=e.ownerDocument.body,n=Fn(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Fn(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Pf(e),s=-t.scrollTop;return Bt(o).direction==="rtl"&&(i+=Fn(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function M$(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=He(e),i=ir(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let m=!ku()||t==="fixed";n?m||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,f=s.offsetTop))}if(Pf(i)<=0){let m=i.ownerDocument,g=m.body,b=getComputedStyle(g),x=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,h=Math.abs(i.clientWidth-g.clientWidth-x),y=getComputedStyle(i).scrollbarGutter==="stable both-edges"?h/2:h;y<=N$&&(l-=y)}return{width:l,height:d,x:p,y:f}}function O$(e,t){let o=Vs(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=Za(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function L5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=M$(e,o,t);else if(t==="document")n=A$(ir(e));else if(Ee(t))n=O$(t,o);else{let r=H5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return jr(n)}function D$(e,t){let o=t.get(e);if(o)return o;let n=Ri(e,[],!1).filter(l=>Ee(l)&&At(l)!=="body"),r=null,i=Bt(e).position==="fixed",s=i?rr(e):e;for(;Ee(s)&&!sr(s);){let l=Bt(s),d=Cu(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=rr(s)}return t.set(e,n),n}function L$(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Il(t)?[]:D$(t,this._c):[].concat(o),n],l=L5(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let g=L5(t,s[m],r);d=Fn(g.top,d),p=Ei(g.right,p),f=Ei(g.bottom,f),u=Fn(g.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function V$(e){let{width:t,height:o}=F5(e);return{width:t,height:o}}function F$(e,t,o){let n=Oe(t),r=ir(t),i=o==="fixed",s=Vs(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=lr(0);if((n||!i)&&((At(t)!=="body"||Ss(r))&&(l=Al(t)),n)){let m=Vs(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=Pf(r));let p=r&&!n&&!i?B5(r,l):lr(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Fy(e){return Bt(e).position==="static"}function V5(e,t){if(!Oe(e)||Bt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return ir(e)===o&&(o=o.ownerDocument.body),o}function j5(e,t){let o=He(e);if(Il(e))return o;if(!Oe(e)){let r=rr(e);for(;r&&!sr(r);){if(Ee(r)&&!Fy(r))return r;r=rr(r)}return o}let n=V5(e,t);for(;n&&pk(n)&&Fy(n);)n=V5(n,t);return n&&sr(n)&&Fy(n)&&!Cu(n)?o:n||uk(e)||o}function B$(e){return Bt(e).direction==="rtl"}function z5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function j$(e,t,o){let n=null,r,i=ir(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:g,top:b,width:x,height:h}=m;if(f||t(),!x||!h)return;let y=Bl(b),w=Bl(i.clientWidth-(g+x)),R=Bl(i.clientHeight-(b+h)),v=Bl(g),C={rootMargin:-y+"px "+-w+"px "+-R+"px "+-v+"px",threshold:Fn(0,Ei(1,u))||1},k=!0;function T(P){let O=P[0].intersectionRatio;if(!z5(m,e.getBoundingClientRect()))return l();if(O!==u){if(!k)return l();O?l(!1,O):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(T,C)}n.observe(e)}let d=He(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function nd(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Hy(e),f=r||i?[...p?Ri(p):[],...t?Ri(t):[]]:[];f.forEach(y=>{r&&y.addEventListener("scroll",o),i&&y.addEventListener("resize",o)});let u=p&&l?j$(p,o,i):null,m=-1,g=null;s&&(g=new ResizeObserver(y=>{let[w]=y;w&&w.target===p&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=g)==null||R.observe(t)})),o()}),p&&!d&&g.observe(p),t&&g.observe(t));let b,x=d?Vs(e):null;d&&h();function h(){let y=Vs(e);x&&!z5(x,y)&&o(),x=y,b=requestAnimationFrame(h)}return o(),()=>{var y;f.forEach(w=>{r&&w.removeEventListener("scroll",o),i&&w.removeEventListener("resize",o)}),u?.(),(y=g)==null||y.disconnect(),g=null,d&&cancelAnimationFrame(b)}}var E$,N$,H$,od,U5,W5,$5,G5,q5,If,By=c(()=>{"use strict";D5();zr();ct();E$=lr(0);N$=25;H$=async function(e){let t=this.getOffsetParent||j5,o=this.getDimensions,n=await o(e.floating);return{reference:F$(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};od={convertOffsetParentRelativeRectToViewportRelativeRect:P$,getDocumentElement:ir,getClippingRect:L$,getOffsetParent:j5,getElementRects:H$,getClientRects:I$,getDimensions:V$,getScale:Za,isElement:Ee,isRTL:B$};U5=A5,W5=N5,$5=P5,G5=O5,q5=M5,If=(e,t,o)=>{let n=new Map,r=o??{},i={...od,...r.platform,_c:n};return T5(e,t,{...r,platform:i})}});function Nf(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Nf(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Nf(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Z5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Y5(e,t){let o=Z5(e);return Math.round(t*o)/o}function jy(e){let t=Ot.useRef(e);return Af(()=>{t.current=e}),t}function J5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Ot.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=Ot.useState(n);Nf(m,n)||g(n);let[b,x]=Ot.useState(null),[h,y]=Ot.useState(null),w=Ot.useCallback(B=>{B!==C.current&&(C.current=B,x(B))},[]),R=Ot.useCallback(B=>{B!==k.current&&(k.current=B,y(B))},[]),v=i||b,_=s||h,C=Ot.useRef(null),k=Ot.useRef(null),T=Ot.useRef(f),P=d!=null,O=jy(d),A=jy(r),U=jy(p),M=Ot.useCallback(()=>{if(!C.current||!k.current)return;let B={placement:t,strategy:o,middleware:m};A.current&&(B.platform=A.current),If(C.current,k.current,B).then(V=>{let H={...V,isPositioned:U.current!==!1};L.current&&!Nf(T.current,H)&&(T.current=H,X5.flushSync(()=>{u(H)}))})},[m,t,o,A,U]);Af(()=>{p===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[p]);let L=Ot.useRef(!1);Af(()=>(L.current=!0,()=>{L.current=!1}),[]),Af(()=>{if(v&&(C.current=v),_&&(k.current=_),v&&_){if(O.current)return O.current(v,_,M);M()}},[v,_,M,O,P]);let N=Ot.useMemo(()=>({reference:C,floating:k,setReference:w,setFloating:R}),[w,R]),D=Ot.useMemo(()=>({reference:v,floating:_}),[v,_]),X=Ot.useMemo(()=>{let B={position:o,left:0,top:0};if(!D.floating)return B;let V=Y5(D.floating,f.x),H=Y5(D.floating,f.y);return l?{...B,transform:"translate("+V+"px, "+H+"px)",...Z5(D.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:V,top:H}},[o,l,D.floating,f.x,f.y]);return Ot.useMemo(()=>({...f,update:M,refs:N,elements:D,floatingStyles:X}),[f,M,N,D,X])}var Ot,K5,X5,U$,W$,Af,zy,Uy,Wy,$y,Gy,qy=c(()=>{"use strict";By();By();Ot=a(I(),1),K5=a(I(),1),X5=a(er(),1),U$=typeof document<"u",W$=function(){},Af=U$?K5.useLayoutEffect:W$;zy=(e,t)=>{let o=U5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Uy=(e,t)=>{let o=W5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Wy=(e,t)=>({fn:q5(e).fn,options:[e,t]}),$y=(e,t)=>{let o=$5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Gy=(e,t)=>{let o=G5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var qo=c(()=>{"use strict";Kk();PE();ef();IE();NE();ME();h5();b5();x5();w5();_5();S5();C5();qy()});function Q5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=Yy.useState(0),[u,m]=Yy.useState(0),g=p===0,b=Os(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(x){if(!e.context.outsidePressEnabledRef.current||"button"in x&&x.button!==0)return!1;if("touches"in x){if(x.type==="touchend"){if(x.changedTouches.length!==1||x.touches.length!==0)return!1}else if(x.touches.length!==1)return!1}let h=Ke(x);if(g&&!i){if(s){let y=e.context.internalBackdropRef.current,w=e.context.backdropRef.current;return y||w?y===h||w===h||de(h,l)&&!h?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Nu(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(x,h)=>{!e.select("open")&&!e.select("mounted")||(f(x),m(h))}),j(()=>{!n&&!r&&(f(0),m(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),lf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var Yy,e2=c(()=>{"use strict";"use client";Yy=a(I(),1);Ce();Bx();qo();Gr();un()});function Gt(e){let t=Mf.useContext(Ky);if(!e&&t===void 0)throw new Error(je(27));return t}var Mf,Ky,mr=c(()=>{"use strict";"use client";Ft();Mf=a(I(),1),Ky=Mf.createContext(void 0)});var Ja,Xy=c(()=>{"use strict";qa();Ja=class extends pn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function o2(){let e=new ur;return new Ja(Object.freeze(n2(void 0,e)),Object.freeze(r2(e)),t2)}function n2(e,t,o,n=!1){return{...xf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function r2(e){return{popupRef:Of.createRef(),backdropRef:Of.createRef(),internalBackdropRef:Of.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Of,t2,Df,Zy=c(()=>{"use strict";Of=a(I(),1);qa();Xy();un();t2={...yf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Df=class extends pn{constructor(t,o,n){let r=new ur,i=n2(t,r,o,n);super(i,r2(r),t2)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(my(this.state,t,o.trigger)))}}});function s2(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:m=null}=t,g=e==="drawer",b=e==="alert-dialog",x=b?!0:d,h=b||l,y=b?"alertdialog":"dialog",w=Gt(!0),R=w!=null,v={modal:x,disablePointerDismissal:h,nested:R,role:y},_=nf((A,U)=>new Df({open:r,openProp:n,activeTriggerId:m,triggerIdProp:u,...v},A,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),k=_.useState("mounted"),T=_.useState("payload");jE(_,C),af(_);let{forceUnmount:P}=cf(C,_);i2.useImperativeHandle(p,()=>({unmount:P,close:()=>_.setOpen(!1,ue(te.imperativeAction))}),[P,_]);let O=C||k||f!=null;return(0,rd.jsxs)(Ky.Provider,{value:_,children:[f&&(0,rd.jsx)(rf,{handle:f,store:_}),O&&(0,rd.jsx)(Q5,{store:_,parentContext:w?.context,isDrawer:g}),typeof o=="function"?o({payload:T}):o]})}var i2,rd,a2=c(()=>{"use strict";"use client";i2=a(I(),1);e2();mr();Zy();ut();ft();un();rd=a(S(),1)});var c2,l2,d2=c(()=>{"use strict";"use client";c2=a(I(),1);mr();Me();fe();l2=c2.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Gt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return se("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:La,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var p2,u2,f2=c(()=>{"use strict";"use client";p2=a(I(),1);mr();Me();Nl();ut();ft();u2=p2.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Gt(),f=p.useState("open"),{getButtonProps:u,buttonRef:m}=Wo({disabled:s,native:l}),g={disabled:s};function b(x){f&&p.setOpen(!1,ue(te.closePress,x.nativeEvent))}return se("button",t,{state:g,ref:[o,m],props:[{onClick:b},d,u]})})});var m2,g2,h2=c(()=>{"use strict";"use client";m2=a(I(),1);mr();Me();Ao();g2=m2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),se("p",t,{ref:o,props:[{id:p},l]})})});function Vf(){let e=Lf.useContext(Jy);if(e===void 0)throw new Error(je(26));return e}var Lf,Jy,Ff=c(()=>{"use strict";"use client";Ft();Lf=a(I(),1),Jy=Lf.createContext(void 0)});function $$(e){return Oe(e)&&e.tagName==="INPUT"}function ew(e){return!!($$(e)&&e.selectionStart!=null||Oe(e)&&e.tagName==="TEXTAREA")}function tw(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=b2(e,t,"left"),p=Hf(e),f=Hf(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=b2(e,t,"top"),p=Hf(e),f=Hf(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function b2(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Hf(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Bf,jf,zf,Uf,Wf,$f,Qa,Qy,x2,id=c(()=>{"use strict";ct();Gr();Bf="ArrowUp",jf="ArrowDown",zf="ArrowLeft",Uf="ArrowRight",Wf="Home",$f="End",Qa=new Set([Bf,jf,zf,Uf,Wf,$f]),Qy="Shift",x2=[Qy,"Control","Alt","Meta"]});var y2,Gf=c(()=>{"use strict";y2="--nested-dialogs"});var mpe,gpe,hpe,bpe,w2,qf=c(()=>{"use strict";fe();mpe=E.open,gpe=E.closed,hpe=E.startingStyle,bpe=E.endingStyle,w2="data-nested-dialog-open"});var Yf,rw=c(()=>{"use strict";It();fe();qf();Yf={...Ln,...Io,nestedDialogOpen(e){return e?{[w2]:""}:null}}});var v2,_2,S2,R2=c(()=>{"use strict";"use client";v2=a(I(),1);qo();mr();Me();Ff();_i();id();un();Gf();rw();_2=a(S(),1),S2=v2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Gt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),g=p.useState("popupProps"),b=p.useState("modal"),x=p.useState("mounted"),h=p.useState("nested"),y=p.useState("nestedOpenDialogCount"),w=p.useState("open"),R=p.useState("openMethod"),v=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),k=m.useState("floatingId");Vf(),Po({open:w,ref:p.context.popupRef,onComplete(){w&&p.context.onOpenChangeComplete?.(!0)}});let T=l===void 0?HE(p.context.popupRef):l,P=y>0,O=p.useStateSetter("popupElement"),U=se("div",t,{state:{open:w,nested:h,transitionStatus:_,nestedDialogOpen:P},props:[g,{id:k,"aria-labelledby":v,"aria-describedby":f,role:C,...Wa,hidden:!x,onKeyDown(M){Qa.has(M.key)&&M.stopPropagation()},style:{[y2]:y}},d],ref:[o,p.context.popupRef,O],stateAttributesMapping:Yf});return(0,_2.jsx)(Kl,{context:m,openInteractionType:R,disabled:!x,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function ec(e){return Ea(19)?e:e?"true":void 0}var Kf=c(()=>{"use strict";lu()});var C2,k2,Xf,iw=c(()=>{"use strict";C2=a(I(),1),k2=a(S(),1),Xf=C2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,k2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var E2,sd,T2,P2=c(()=>{"use strict";"use client";E2=a(I(),1);Kf();qo();mr();Ff();iw();sd=a(S(),1),T2=E2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Gt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,sd.jsx)(Jy.Provider,{value:n,children:(0,sd.jsxs)(ql,{ref:o,...r,children:[s&&l===!0&&(0,sd.jsx)(Xf,{ref:i.context.internalBackdropRef,inert:ec(!d)}),t.children]})}):null})});var I2,A2,N2=c(()=>{"use strict";"use client";I2=a(I(),1);mr();Me();Ao();A2=I2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Gt(),p=at(s);return d.useSyncedValueWithCleanup("titleElementId",p),se("h2",t,{ref:o,props:[{id:p},l]})})});function M2(e){let t=ad.useRef(""),o=ad.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:ad.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var ad,O2=c(()=>{"use strict";"use client";ad=a(I(),1)});function gr(e,t){let o=D2.useRef(e),n=q(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var D2,tc=c(()=>{"use strict";"use client";D2=a(I(),1);Ce();Ge()});function sw(e,t){let o=q((i,s)=>{(typeof e=="function"?e():e)||t(s||(Qe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=M2(o);return cd.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function L2(e){let[t,o]=cd.useState(null),n=sw(e,o);return gr(e,r=>{r&&!e&&o(null)}),cd.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var cd,aw=c(()=>{"use strict";"use client";cd=a(I(),1);Ge();O2();an();tc()});var V2,F2,H2=c(()=>{"use strict";"use client";Ft();V2=a(I(),1);Ga();mr();Pu();Me();fe();As();un();Ao();qo();aw();F2=uf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,m=Gt(!0),b=wf(f)??m;if(!b)throw new Error(je(79));let x=at(d),h=b.useState("floatingRootContext"),y=b.useState("isOpenedByTrigger",x),w=b.useState("triggerPopupId",x),R=V2.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=sf(x,R,b,{payload:p}),{getButtonProps:C,buttonRef:k}=Wo({disabled:s,native:l}),T=Zl(h),P=sw(()=>b.select("open"),U=>{b.set("openMethod",U)}),O={disabled:s,open:y},A=b.useState("triggerProps",_);return se("button",t,{state:O,ref:[k,o,v,R],props:[T.reference,A,P,{[Ju]:"",id:x,"aria-haspopup":"dialog","aria-expanded":y,"aria-controls":w},u,C],stateAttributesMapping:Da})})});var B2,j2,z2=c(()=>{"use strict";"use client";B2=a(I(),1);Me();mr();Ff();rw();j2=B2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Vf(),p=Gt(),f=p.useState("open"),u=p.useState("nested"),m=p.useState("transitionStatus"),g=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),x=p.useStateSetter("viewportElement"),h=g>0;return se("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:h},ref:[o,x],stateAttributesMapping:Yf,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function U2(){return new ld}var ld,W2=c(()=>{"use strict";Zy();ut();ft();tf();ld=class extends Ua{constructor(){super(o2(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(te.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var $2=c(()=>{"use strict"});var vue,_ue,Sue,Rue,cw=c(()=>{"use strict";fe();vue=E.open,_ue=E.closed,Sue=E.startingStyle,Rue=E.endingStyle});var Zf=c(()=>{"use strict"});var kue,q2=c(()=>{"use strict";fe();kue=Ae.popupOpen});var Tue,Pue,Iue,Aue,dw=c(()=>{"use strict";fe();Tue=E.open,Pue=E.closed,Iue=E.startingStyle,Aue=E.endingStyle});var K2=c(()=>{"use strict";$2();cw();Zf();Gf();qf();q2();dw()});function Z2(e){let t=X2.useRef(!0);t.current&&(t.current=!1,e())}var X2,J2=c(()=>{"use strict";"use client";X2=a(I(),1)});function Q2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var eT=c(()=>{"use strict"});function qr(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function tT(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!Q2(e,t,(n,r)=>qr(n,r,o)):e!==t}function pw(e,t,o){return e?e.some(n=>n===void 0?!1:qr(t,n,o)):!1}function dd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:qr(n,t,o)):-1}function Y$(e,t){if(t!==uw)return n=>pw(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function fw(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(Y$(t,o)):dd(e,t,o);return r===-1?null:r}function oT(e,t,o,n,r,i){return pw(n,t,r)?i!=null&&e>i&&pw(n,o[i],r)?i:e:e===i?fw(o,n,r,!0):i}function nT(e,t,o){return e.filter(n=>!qr(t,n,o))}var uw,pd=c(()=>{"use strict";eT();uw=(e,t)=>Object.is(e,t)});function Jf(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var rT=c(()=>{"use strict"});function K$(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function aT(e){return K$(e?.[0])}function X$(e){return aT(e)?e.flatMap(t=>t.items):e}function cT(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(aT(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function mw(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Jf(e)}function Mi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Jf(e.value):Jf(e)}function gw(e,t,o){function n(){return mw(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=X$(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function lT(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,sT.jsx)(iT.Fragment,{children:gw(r,t,o)},i)),n),[])}var iT,sT,Qf=c(()=>{"use strict";"use client";iT=a(I(),1);rT();sT=a(S(),1)});var dT,pT,hw=c(()=>{"use strict";dT="data-valid",pT="data-invalid"});var Fs,Z$,fT,Dt,Yo=c(()=>{"use strict";hw();Fs={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},Z$={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},fT={disabled:!1,...Z$},Dt={valid(e){return e===null?null:e?{[dT]:""}:{[pT]:""}}}});function lt(e=!0){let t=em.useContext(bw);if(t.setValidityData===Le&&!e)throw new Error(je(28));return t}var em,J$,bw,So=c(()=>{"use strict";"use client";Ft();em=a(I(),1);bt();Aa();Yo();J$={invalid:void 0,name:void 0,validityData:{state:Fs,errors:[],error:"",value:"",initialValue:null},setValidityData:Le,disabled:void 0,setTouched:Le,setDirty:Le,setFilled:Le,setFocused:Le,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:fT,registerFieldControl:Le,validation:{getValidationProps:(e,t=Ve)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Le,getInputControl:()=>null,commit:async()=>{},change:Le}},bw=em.createContext(J$)});function Oi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=lt(),l=Ye(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var ud=c(()=>{"use strict";"use client";Ce();so();So()});function uo(){return tm.useContext(Q$)}var tm,Q$,Yr=c(()=>{"use strict";"use client";tm=a(I(),1);Aa();Q$=tm.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Le,validationMode:"onSubmit",submitCountRef:{current:0}})});function _t(){return om.useContext(xw)}var om,xw,fn=c(()=>{"use strict";"use client";om=a(I(),1);Aa();xw=om.createContext({controlId:void 0,registerControlId:Le,resetControlId:Le,labelId:void 0,setLabelId:Le,messageIds:[],setMessageIds:Le,getDescriptionProps:e=>e})});function Di(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=_t(),s=at(),l=Ye(()=>Symbol()),d=yw.useRef(!1),p=yw.useRef(!1),f=q(()=>{!d.current||r===Le||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Le){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),j(()=>f,[f]),(o?n:void 0)??t??s}var yw,fd=c(()=>{"use strict";"use client";yw=a(I(),1);Ce();Ge();so();Aa();Ao();fn()});function hr(){return nm.useContext(ww)?.direction??"ltr"}var nm,ww,oc=c(()=>{"use strict";"use client";nm=a(I(),1),ww=nm.createContext(void 0)});var lfe,dfe,vw=c(()=>{"use strict";fe();lfe=Ae.popupOpen,dfe=Ae.pressed});function nc(e,t,o){let{setFocused:n,focusOwnerRef:r}=lt(),i=q(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var rm=c(()=>{"use strict";"use client";Ce();Ge();So()});function gT(e,t){let o=eG(t);return e.clientX>=o.left-im&&e.clientX<=o.right+im&&e.clientY>=o.top-im&&e.clientY<=o.bottom+im}function eG(e){let t=e.getBoundingClientRect(),o=He(e);if(Qe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),m=f-t.width,g=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var im,hT=c(()=>{"use strict";jt();an();im=5});function bT(e){return e==null?void 0:`${e}-label`}function xT(e,t){return e??t}var _w=c(()=>{"use strict";"use client"});function yT(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=mn.useState(null),u=mn.useRef(null),m=dn(o),g=mn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=J5({...e,elements:{...g,...p&&{reference:p}}}),x=mn.useCallback(R=>{let v=Ee(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;f(v),b.refs.setReference(v)},[b.refs]),h=mn.useMemo(()=>({...b.refs,setPositionReference:x,domReference:u}),[b.refs,x]),y=mn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),w=mn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:h,elements:y,nodeId:t,rootStore:n}),[b,h,y,t,n,l,d]);return j(()=>{s&&(u.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=w;let R=m?.nodesRef.current.find(v=>v.id===t);R&&(R.context=w)}),mn.useMemo(()=>({...b,context:w,refs:h,elements:y,rootStore:n}),[b,h,y,w,n])}var mn,wT=c(()=>{"use strict";"use client";mn=a(I(),1);Ce();qy();ct();$r()});var tG,vT,_T=c(()=>{"use strict";zr();tG=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=dr(e,t)||{};if(p==null)return{};let u=$u(f),m={x:o,y:n},g=zl(r),b=jl(g),x=await s.getDimensions(p),h=g==="y",y=h?"top":"left",w=h?"bottom":"right",R=h?"clientHeight":"clientWidth",v=i.reference[b]+i.reference[g]-m[g]-i.floating[b],_=m[g]-i.reference[g],C=l.floating[R]||i.floating[b],k=v/2-_/2,T=C/2-x[b]/2-1,P=Math.min(u[y],T),O=Math.min(u[w],T),A=P,U=C-x[b]-O,M=C/2-x[b]/2+k,L=Uu(A,M,U),N=!d.arrow&&Go(r)!=null&&M!==L&&i.reference[b]/2-(M<A?P:O)-x[b]/2<0,D=N?M<A?M-A:M-U:0;return{[g]:m[g]+D,data:{[g]:L,centerOffset:M-L-D,...N&&{alignmentOffset:D}},reset:N}}}),vT=(e,t)=>{let{name:o,fn:n}=tG(e);return{name:o,fn:n,options:[e,t]}}});var ST,RT=c(()=>{"use strict";ST={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var rc,Sw=c(()=>{"use strict";rc={sideX:"left",sideY:"top"}});var sm,am,CT,kT,ET,TT,PT,Rw=c(()=>{"use strict";sm="--available-width",am="--available-height",CT="--anchor-width",kT="--anchor-height",ET="--transform-origin",TT="--positioner-width",PT="--positioner-height"});function DT(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function MT(e,t,o){let{rects:n,placement:r}=e;return{side:DT(t,Qt(r),o),align:Go(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function cm(e){return oG(e,yT)}function oG(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:g,keepMounted:b=!1,floatingRootContext:x,mounted:h,collisionAvoidance:y,shift:w,nodeId:R,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:C}=e,k=y.side||"flip",T=y.align||"flip",P=y.fallbackAxisSide||"end",O=w?.crossAxis??!1,A=w?.rootBoundary,U=typeof o=="function"?o:void 0,M=q(U),L=U?M:o,N=Je(o),D=Je(h),B=hr()==="rtl",[V,H]=Ko.useState(null);!h&&V!==null&&H(null);let Y=_==="placement",$=V?Qt(V):null,Q=V&&Y?Go(V)||"center":null,F=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],W=Q||s,Z=W==="center"?F:`${F}-${W}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,oe=r==="bottom"?me:0,be=r==="top"?me:0,ve=r==="right"?me:0,ce=r==="left"?me:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},ee=Ko.useRef(null),ge=Je(i),ae=Je(l),Re=typeof i!="function"?i:0,Xe=typeof l!="function"?l:0,le=[];g&&le.push(g),le.push(zy(We=>{let ro=MT(We,r,B),xo=typeof ge.current=="function"?ge.current(ro):ge.current,Zt=typeof ae.current=="function"?ae.current(ro):ae.current;return{mainAxis:xo,crossAxis:Zt,alignmentAxis:Zt}},[Re,Xe,B,r]));let Ne=T==="none"&&k!=="shift",re=!Ne&&(f||O||k==="shift"),Ie=k==="none"?null:$y({...xe,padding:{top:K.top+me+oe,right:K.right+me+ce,bottom:K.bottom+me+be,left:K.left+me+ve},mainAxis:!O&&k==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),it=Ne?null:Uy({...xe,rootBoundary:A,mainAxis:T!=="none",crossAxis:re,limiter:f||O?void 0:Wy(We=>{if(!ee.current)return{};let{width:ro,height:xo}=ee.current.getBoundingClientRect(),Zt=Mo(Qt(We.placement)),Qn=Zt==="y"?ro:xo,Eo=Zt==="y"?K.left+K.right:K.top+K.bottom;return{offset:Qn/2+Eo/2}})},[xe,f,O,A,K,T]);k==="shift"||T==="shift"||W==="center"?le.push(it,Ie):le.push(Ie,it),le.push(Gy({...xe,apply({elements:{floating:We},availableWidth:ro,availableHeight:xo,rects:Zt}){if(!D.current)return;let Qn=We.style;Qn.setProperty(AT,`${ro}px`),Qn.setProperty(NT,`${xo}px`);let Eo=He(We).devicePixelRatio||1,{x:Ra,y:Be,width:xt,height:io}=Zt.reference,Nn=(Math.round((Ra+xt)*Eo)-Math.round(Ra*Eo))/Eo,Mn=(Math.round((Be+io)*Eo)-Math.round(Be*Eo))/Eo;Qn.setProperty(CT,`${Nn}px`),Qn.setProperty(kT,`${Mn}px`)}}),vT(We=>({element:ee.current||_e(We.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn(We){let{elements:{floating:ro},middlewareData:xo,placement:Zt,platform:Qn,rects:Eo,y:Ra}=We,Be=Qt(Zt),xt=Go(Zt),io=Mo(Be)==="y",Nn=ee.current,Mn=typeof i=="function"?i(MT(We,r,B)):i,yi;if(!Nn&&xt&&Math.abs(io?xo.shift?.x||0:xo.shift?.y||0)<=1)yi=xt==="start"===(io&&Qn.isRTL?.(ro)===!0)?"100%":"0%";else{let vl=io?xo.arrow?.x||0:xo.arrow?.y||0,tx=io?Nn?.clientWidth||0:Nn?.clientHeight||0;yi=`${vl+tx/2}px`}let Ca=Be==="top"||Be==="left"?`calc(100% + ${Mn}px)`:`${-Mn}px`;return re&&io&&Math.abs(xo.shift?.y||0)>Mn&&(Ca=`${Eo.reference.y+Eo.reference.height/2-Ra}px`),ro.style.setProperty(ET,io?`${yi} ${Ca}`:`${Ca} ${yi}`),{}}},ST,v),j(()=>{!h&&x&&x.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[h,x]);let pt=Ko.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:z,elements:J,x:Te,y:ie,middlewareData:pe,update:Pt,placement:ht,context:tt,isPositioned:Vt,floatingStyles:jo}=t({rootContext:x,open:b?h:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...We)=>nd(...We,pt),nodeId:R,externalTree:C}),{sideX:xi,sideY:Vr}=pe.adaptiveOrigin||rc,zo=Vt?n:"fixed",In=Ko.useMemo(()=>{let We;return Vt?v?We={position:zo,[xi]:Te,[Vr]:ie}:We={...jo,position:zo}:We={position:zo,top:0,left:0},We[AT]="100vw",We[NT]="100vh",Vt||(We.opacity=0),We},[v,zo,xi,Te,Vr,ie,jo,Vt]),on=Ko.useRef(null);j(()=>{if(!h)return;let We=N.current,ro=typeof We=="function"?We():We,Zt=(OT(ro)?ro.current:ro)||null||null;Zt!==on.current&&(z.setPositionReference(Zt),on.current=Zt)},[h,z,L,N]),Ko.useEffect(()=>{if(!h)return;let We=N.current;typeof We!="function"&&OT(We)&&We.current!==on.current&&(z.setPositionReference(We.current),on.current=We.current)},[h,z,L,N]),Ko.useEffect(()=>{if(b&&h&&J.reference&&J.floating)return nd(J.reference,J.floating,Pt,pt)},[b,h,J,Pt,pt]);let An=Qt(ht),Mt=DT(r,An,B),nn=Go(ht)||"center",Zn=!!pe.hide?.referenceHidden;j(()=>{_&&h&&Vt&&(An!==F||Y&&nn!==W)&&H(ht)},[_,Y,h,Vt,ht,An,nn,F,W]);let Jn=Ko.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),hs=pe.arrow?.centerOffset!==0;return Ko.useMemo(()=>({positionerStyles:In,arrowStyles:Jn,arrowRef:ee,arrowUncentered:hs,side:Mt,align:nn,physicalSide:An,anchorHidden:Zn,refs:z,context:tt,isPositioned:Vt,update:Pt}),[In,Jn,ee,hs,Mt,nn,An,Zn,z,tt,Vt,Pt])}function OT(e){return e!=null&&"current"in e}var Ko,AT,NT,Cw=c(()=>{"use strict";"use client";Ko=a(I(),1);zr();jt();Ce();Ci();Ge();qo();wT();oc();_T();RT();Sw();Rw();AT=sm,NT=am});function ic(e){return e==="starting"?xE:Ve}var lm=c(()=>{"use strict";bt();As()});function dm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},ic(n),r],stateAttributesMapping:Ln})}var kw=c(()=>{"use strict";"use client";fe();Me();lm()});function VT(e,t,o,n){let[r,i]=LT.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=_e(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-nG)},[e,t,o]),Nu(e&&(!t||r),n)}var LT,nG,FT=c(()=>{"use strict";"use client";LT=a(I(),1);jt();Bx();Ce();nG=20});var HT,BT,jT=c(()=>{"use strict";"use client";HT=a(I(),1);Me();BT=HT.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return se("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var zT=c(()=>{"use strict"});var eme,tme,UT=c(()=>{"use strict";fe();eme=Ae.popupOpen,tme=Ae.pressed});var WT=c(()=>{"use strict"});var nme,rme,ime,Ew=c(()=>{"use strict";fe();nme=Ae.popupOpen,rme=E.startingStyle,ime=E.endingStyle});var $T=c(()=>{"use strict";Ew()});var cme,lme,dme,pme,Tw=c(()=>{"use strict";fe();cme=E.open,lme=E.closed,dme=E.startingStyle,pme=E.endingStyle});var Pw=c(()=>{"use strict"});var fme,mme,gme,hme,bme,Iw=c(()=>{"use strict";fe();fme=E.open,mme=E.closed,gme=E.anchorHidden,hme=E.side,bme=E.align});var yme,wme,vme,_me,Sme,Rme,Cme,Aw=c(()=>{"use strict";fe();yme=E.open,wme=E.closed,vme=E.startingStyle,_me=E.endingStyle,Sme=E.side,Rme=E.align,Cme=E.anchorHidden});var Eme,Tme,Pme,Ime,Nw=c(()=>{"use strict";fe();Eme=E.open,Tme=E.closed,Pme=E.side,Ime=E.align});var ZT=c(()=>{"use strict"});var JT=c(()=>{"use strict"});var Li=c(()=>{"use strict"});var QT=c(()=>{"use strict";zT();UT();vw();WT();$T();Tw();Pw();Iw();Aw();Nw();JT();Li()});var eP,Mw,tP=c(()=>{"use strict";"use client";eP=a(I(),1);Pu();Me();Mw=eP.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=Wo({disabled:i,focusableWhenDisabled:s,native:l});return se("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var oP=c(()=>{"use strict"});var Ow=c(()=>{"use strict";tP();oP()});var nP=c(()=>{"use strict"});function um(){return pm.useContext(Dw)}var pm,Dw,fm=c(()=>{"use strict";"use client";pm=a(I(),1),Dw=pm.createContext({disabled:!1})});function iP(e,t,o,n=!0,r,i){let[s,l]=rP.useState(),d=at(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return j(()=>{let m=e||t||p||!n?void 0:fG(o.current,d);s!==m&&l(m)}),u}function fG(e,t){let o=mG(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function mG(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var rP,sP=c(()=>{"use strict";"use client";rP=a(I(),1);Ce();Ao()});var aP=c(()=>{"use strict"});var zme,Ume,cP=c(()=>{"use strict";It();zme=Pe.startingStyle,Ume=Pe.endingStyle});var lP=c(()=>{"use strict";aP();nP();cP()});function Bs(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var mm=c(()=>{"use strict"});function Fw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function dP(e,t){let o=null;for(let n of e.keys())if(Fw(n,t)){if(!n.validity.valid)return n;o??=n}return o}function pP(e){return{...Fs,valid:!e,customError:e}}function Vw(e){return e&&e.validationMessage?[e.validationMessage]:[]}function uP(e){let{elementRef:t,formRef:o}=uo(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:b}=_t(),x=nt(),h=Kr.useRef(null),y=Ye(()=>new Map).current,w=Kr.useRef(0),R=Kr.useRef(null),v=Kr.useCallback((P,O)=>(y.set(P,O),()=>{y.delete(P)}),[y]),_=q(()=>{let P=dP(y,t.current);return P&&y.get(P)?.controlRef.current||null}),C=q(async(P,O=!1)=>{w.current+=1;let A=w.current;function U(F,W=l){let Z=m.current??g;if(Z==null)return;let K=o.current.fields.get(Z);if(!K)return;let me=Bs(F,W);o.current.fields.set(Z,{...K,validityData:me})}function M(F,W){let Z=F.valid===!1?W:[];return{value:P,state:F,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function L(F,W){let Z=F.validity.customError?F.validationMessage:"",K=W.replace(/\r\n?/g,`
`);F.setCustomValidity(K),R.current=[F,K,Z]}function N(){let F=R.current;R.current=null,F&&(!F[0].willValidate||F[0].validationMessage===F[1])&&F[0].setCustomValidity(F[2])}function D(F,W,Z){let K=M(F,W);U(K,Z),n(K)}function X(F){let W=Lw.reduce((K,me)=>(K[me]=F.validity[me],K),{}),Z=!1;for(let K of Lw)if(K!=="valid"){if(K==="valueMissing"&&W[K])Z=!0;else if(W[K])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function B(){return y.size>0?dP(y,t.current):h.current}let V=B();function H(){return V=B(),V?.willValidate?X(V):pP(!1)}if(O){if(p.valid!==!1||!V)return;if(!V.validity.valueMissing){N();let F=B(),W=F?.validity.customError?Vw(F):[];D(pP(W.length>0),W,!1);return}for(let F of Lw)if(F!=="valid"&&F!=="valueMissing"&&F!=="customError"&&V.validity[F])return}x.clear(),N();let Y=H(),$=Vw(V),Q=f();if($.length===0||Q){let F=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),W=r(P,F),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(Y.valid===!1?D(Y,$):(u==="onSubmit"||!i.state.customError)&&(Y.valid=null,D(Y,$)),Z=await W,A!==w.current)return;Y=H()}else Z=W;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(Y.valid=!1,Y.customError=!0,V?.willValidate&&L(V,$.join(`
`))):$=Vw(V)}D(Y,$)}),k=q((P,O=!1)=>{if(x.clear(),w.current+=1,O)return;let A=f();A&&P!==""&&s?x.start(s,()=>{C(P)}):C(P,!A)}),T=Kr.useCallback((P,O={})=>ot(b(O),p.valid===!1&&!p.disabled&&!P?{"aria-invalid":!0}:Ve),[b,p.disabled,p.valid]);return Kr.useMemo(()=>({getValidationProps:T,inputRef:h,registeredInputs:y,registerInput:v,getInputControl:_,commit:C,change:k}),[T,y,v,_,C,k])}var Kr,Lw,Hw=c(()=>{"use strict";"use client";Kr=a(I(),1);bt();ao();Ge();so();fn();wi();Yo();Yr();mm();Lw=Object.keys(Fs)});var fP=c(()=>{"use strict"});var mP=c(()=>{"use strict";fP()});var gP=c(()=>{"use strict"});var hP=c(()=>{"use strict"});var rge,ige,bP=c(()=>{"use strict";It();rge=Pe.startingStyle,ige=Pe.endingStyle});var xP=c(()=>{"use strict";hP();bP();lk();gP();ck()});function yP(e,t){let o=at(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var wP=c(()=>{"use strict";"use client";Ce();Ao()});function gm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=_t(),d=q(g=>{l(g),r?.(g)}),p=yP(t,d),f=s??o;function u(g){if(i){i(g,f);return}if(!f)return;let b=vG(g.currentTarget,f);Oe(b)&&_G(b)}function m(g){let b=Ke(g.nativeEvent);Dn(b,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!n&&u(g))}return n?{id:p,htmlFor:f,onMouseDown:m}:{id:p,onClick:m,onPointerDown(g){g.preventDefault()}}}function vG(e,t){let o=e.getRootNode();for(;Uo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return _e(e).getElementById(t)}function _G(e){e.focus({focusVisible:!0})}var Bw=c(()=>{"use strict";"use client";ct();jt();Ge();Gr();wP();fn()});var sc,vP,_P=c(()=>{"use strict";"use client";sc=a(I(),1);Ia();_i();Me();It();vP=sc.memo(sc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=sc.useRef(null),{transitionStatus:f,setMounted:u}=or(l),g=se("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Io});return Po({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),g}))});var SP=c(()=>{"use strict"});var RP=c(()=>{"use strict"});var Sge,Rge,CP=c(()=>{"use strict";fe();Sge=Ae.popupOpen,Rge=Ae.pressed});var kge,Ege,kP=c(()=>{"use strict";It();kge=Pe.startingStyle,Ege=Pe.endingStyle});var EP=c(()=>{"use strict";SP();vw();RP();CP();Tw();Pw();Iw();Aw();Nw();ZT();kP();Ew();Li()});var jw=c(()=>{"use strict"});function PP(e){let t=hm.useContext(EG);if(t===void 0&&!e)throw new Error(je(69));return t}var hm,EG,IP=c(()=>{"use strict";"use client";Ft();hm=a(I(),1),EG=hm.createContext(void 0)});function bm(e){let[t,o]=AP.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var AP,zw=c(()=>{"use strict";"use client";AP=a(I(),1)});function Uw(e){let t=Bt(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Oe(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ti(o)!==i||Ti(n)!==s)&&(o=i,n=s),{width:o,height:n}}var NP=c(()=>{"use strict";zr();ct()});var md,gd,Ww=c(()=>{"use strict";md="--popup-width",gd="--popup-height"});function DP(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Pa(t,!0),f=yo(),u=wm.useRef(null),m=q(i),g=q(s),b=wm.useMemo(()=>TG(l,d),[l,d]);j(()=>{if(!r){u.current=null;return}if(!t||!o)return;let x=OP(t,b);$w(t,"auto");let h=ym(t,"position","static"),y=ym(t,"transform","none"),w=ym(t,"scale","1"),R=OP(o,{[sm]:"max-content",[am]:"max-content"});function v(){h(),y(),R(),w()}if(m?.(),u.current===null){xm(o,"max-content");let T=Uw(t);return u.current=T,xm(o,T),v(),g?.(null,T),x}xm(o,"max-content");let _=u.current,C=Uw(t);u.current=C,$w(t,_),v(),g?.(_,C),xm(o,C);let k=new AbortController;return f.request(()=>{$w(t,C),p(()=>{t.style.setProperty(md,"auto"),t.style.setProperty(gd,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),x()}},[n,t,o,p,f,r,m,g,b])}function TG(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ve:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function ym(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function OP(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(ym(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Le}function $w(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(md,o),e.style.setProperty(gd,n)}function xm(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(TT,o),e.style.setProperty(PT,n)}var wm,LP=c(()=>{"use strict";"use client";wm=a(I(),1);tr();Ce();Ge();bt();hu();NP();Ww();Rw()});var VP,FP,vm,HP=c(()=>{"use strict";"use client";VP=a(I(),1);oc();FP=a(S(),1),vm=function(t){let{direction:o="ltr"}=t,n=VP.useMemo(()=>({direction:o}),[o]);return(0,FP.jsx)(ww.Provider,{value:n,children:t.children})}});var BP=c(()=>{"use strict";HP();oc()});var _m=c(()=>{"use strict";BP()});var jP,zP=c(()=>{"use strict";jt();zr();Sw();jP={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=He(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:rc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let w=_e(r);m={width:w.documentElement.clientWidth,height:w.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let g=Qt(l),b=t,x=o;g==="left"&&(b=m.width-(t+n.width)),g==="top"&&(x=m.height-(o+n.height));let h=g==="left"?"right":rc.sideX,y=g==="top"?"bottom":rc.sideY;return{x:b,y:x,data:{sideX:h,sideY:y}}}}});var UP,WP=c(()=>{"use strict";UP="data-activation-direction"});function YP(e){let{store:t,side:o,children:n}=e,r=hr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=bm(l?i:null),g=NG(s,d),b=oo.useRef(null),[x,h]=oo.useState(null),[y,w]=oo.useState(null),R=oo.useRef(null),v=oo.useRef(null),_=Pa(R,!0),C=yo(),k=oo.useRef(null),[T,P]=oo.useState(null),[O,A]=oo.useState(!1);j(()=>(t.set("adaptiveOrigin",jP),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=q(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),M=q(V=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),V&&P(V)}),L=q(()=>{k.current?.abort();let V=new AbortController;k.current=V,_(()=>{h(null),P(null),b.current=null},V.signal)}),N=oo.useRef(null);j(()=>{(!l||!p)&&(N.current=null)},[l,p]),j(()=>{if(l&&i&&m&&i!==m&&N.current!==i&&b.current){h(b.current),A(!0);let V=AG(m,i);w(V),N.current=i}},[l,i,m]),j(()=>{x!=null&&(k.current?.abort(),A(!0),C.request(()=>{GP.flushSync(()=>{A(!1)}),L()}))},[g,x,L,C]),j(()=>{let V=R.current;if(!V)return;let H=_e(V).createElement("div");for(let Y of Array.from(V.childNodes))H.appendChild(Y.cloneNode(!0));b.current=H});let D=x!=null,X;D?X=(0,ac.jsxs)(oo.Fragment,{children:[(0,ac.jsx)("div",{"data-previous":!0,inert:ec(!0),ref:v,style:{...T?{[md]:`${T.width}px`,[gd]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,ac.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":O?"":void 0,children:n},g)]}):X=(0,ac.jsx)("div",{"data-current":!0,ref:R,children:n},g),j(()=>{let V=v.current;!V||!x||V.replaceChildren(...Array.from(x.childNodes))},[x]),DP({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:M,side:o,direction:r});let B={activationDirection:IG(y),transitioning:D};return{children:X,state:B}}function IG(e){if(e)return`${$P(e.horizontal,5,"right","left")} ${$P(e.vertical,5,"down","up")}`}function $P(e,t,o,n){return e>t?o:e<-t?n:""}function AG(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function NG(e,t){let[o,n]=oo.useState(0),r=oo.useRef(e),i=oo.useRef(t),s=oo.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var oo,GP,ac,qP,KP=c(()=>{"use strict";"use client";oo=a(I(),1),GP=a(er(),1);Kf();tr();zw();Ce();Ge();jt();hu();LP();_m();zP();Ww();WP();ac=a(S(),1),qP={activationDirection:e=>e?{[UP]:e}:null}});function Sm(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Gw=c(()=>{"use strict"});var XP=c(()=>{"use strict"});var uhe,fhe,mhe,ghe,qw=c(()=>{"use strict";fe();uhe=E.open,fhe=E.closed,mhe=E.side,ghe=E.align});var bhe,xhe,yhe,whe,Yw=c(()=>{"use strict";fe();bhe=E.open,xhe=E.closed,yhe=E.startingStyle,whe=E.endingStyle});var _he,She,Kw=c(()=>{"use strict";It();_he=Pe.startingStyle,She=Pe.endingStyle});var Xw=c(()=>{"use strict"});var Zw=c(()=>{"use strict"});var Che,khe,Ehe,The,Phe,Ihe,Jw=c(()=>{"use strict";fe();Che=E.open,khe=E.closed,Ehe=E.startingStyle,The=E.endingStyle,Phe=E.side,Ihe=E.align});var Qw=c(()=>{"use strict"});var Nhe,Mhe,Ohe,Dhe,Lhe,ev=c(()=>{"use strict";fe();Nhe=E.open,Mhe=E.closed,Ohe=E.anchorHidden,Dhe=E.side,Lhe=E.align});var tv=c(()=>{"use strict"});var Fhe,Hhe,ov=c(()=>{"use strict";It();Fhe=Pe.startingStyle,Hhe=Pe.endingStyle});var jhe,zhe,aI=c(()=>{"use strict";fe();jhe=Ae.popupOpen,zhe=Ae.pressed});var cI=c(()=>{"use strict"});var lI=c(()=>{"use strict"});var Whe,nv=c(()=>{"use strict";fe();Whe=Ae.popupOpen});var pI=c(()=>{"use strict"});var uI=c(()=>{"use strict"});var fI=c(()=>{"use strict";XP();qw();Yw();jw();Kw();Xw();Zw();Jw();Qw();ev();tv();ov();aI();cI();lI();Li();nv();pI();uI()});var mI=c(()=>{"use strict"});var qhe,Yhe,gI=c(()=>{"use strict";fe();qhe=Ae.popupOpen,Yhe=Ae.pressed});var hI=c(()=>{"use strict";mI();gI();Yw();Qw();ev();Jw();qw();Xw();jw();Kw();Zw();tv();ov();nv();Li()});function bI(){return Rm.useContext(jG)??zG}var Rm,jG,zG,xI=c(()=>{"use strict";"use client";Rm=a(I(),1),jG=Rm.createContext(void 0),zG={disableStyleElements:!1}});var yI=c(()=>{"use strict"});var wI,vI=c(()=>{"use strict";"use client";Ga();a2();wI=ed(function(t){return s2("dialog",t)})});var fo={};yt(fo,{Backdrop:()=>l2,Close:()=>u2,Description:()=>g2,Handle:()=>ld,Popup:()=>S2,Portal:()=>T2,Root:()=>wI,Title:()=>A2,Trigger:()=>F2,Viewport:()=>j2,createHandle:()=>U2});var _I=c(()=>{"use strict";d2();f2();h2();R2();P2();vI();z2();N2();H2();W2()});var ube,rv=c(()=>{"use strict";fe();ube=Ae.popupOpen});var Vi=c(()=>{"use strict";_I();cw();Zf();Gf();qf();dw();rv()});var RI=c(()=>{"use strict"});var CI=c(()=>{"use strict"});var gbe,hbe,bbe,xbe,kI=c(()=>{"use strict";fe();gbe=E.open,hbe=E.closed,bbe=E.startingStyle,xbe=E.endingStyle});function js(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var iv=c(()=>{"use strict"});var vbe,_be,EI=c(()=>{"use strict";fe();vbe=E.open,_be=E.closed});var TI=c(()=>{"use strict"});var PI=c(()=>{"use strict"});var Rbe,Cbe,kbe,Ebe,II=c(()=>{"use strict";fe();Rbe=E.open,Cbe=E.closed,kbe=E.startingStyle,Ebe=E.endingStyle});var Pbe,Ibe,Abe,Nbe,AI=c(()=>{"use strict";fe();Pbe=E.open,Ibe=E.closed,Abe=E.startingStyle,Nbe=E.endingStyle});var NI=c(()=>{"use strict";PI();CI();II();RI();kI();EI();TI();AI();rv();Zf()});function km(e=!1){let t=Cm.useContext(ZG);if(!t&&!e)throw new Error(je(86));return t}var Cm,ZG,sv=c(()=>{"use strict";"use client";Ft();Cm=a(I(),1),ZG=Cm.createContext(void 0)});var Fi,MI,Em,OI=c(()=>{"use strict";"use client";Fi=a(I(),1);Ge();so();Ao();fn();MI=a(S(),1),Em=function(t){let o=at(),[n,r]=Fi.useState(o),[i,s]=Fi.useState(),[l,d]=Fi.useState([]),p=n===void 0?o:n,f=Ye(()=>new Map),{messageIds:u}=_t(),m=q((h,y)=>{let w=f.current;y===void 0?w.delete(h):w.set(h,y),r(R=>{if(w.size===0)return R;let v;for(let _ of w.values()){if(_===R)return R;v===void 0&&(v=_)}return v})}),g=q(()=>{f.current.size===0&&r(o)}),b=Fi.useCallback(h=>{let y=h["aria-describedby"]?h["aria-describedby"].split(" "):[];return y.push(...u,...l),{...h,"aria-describedby":Array.from(new Set(y)).join(" ")||void 0}},[u,l]),x=Fi.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,g,i,s,l,d,b]);return(0,MI.jsx)(xw.Provider,{value:x,children:t.children})}});var av=c(()=>{"use strict";OI()});function DI(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=uo(),u=Tm.useRef(null),m=Tm.useRef(null),g=Tm.useRef(!1),b=q(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function x(_){return _.value===void 0?b():_.value}let h=q(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(x(_))});function y(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Bs(p,n),validate:h})}function w(_=m.current?.id){_&&f.current.fields.delete(_)}function R(_){if(g.current)return;g.current=!0;let C=x(_);d(k=>k.initialValue===C?k:{...k,initialValue:C})}j(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:Bs(p,n),validate:h}))},[f,b,n,i,s,h,p]),j(()=>{let _=f.current.fields;return()=>{let C=m.current?.id;C&&_.delete(C)}},[f]);let v=q((_,C)=>{if(!C){u.current===_&&(u.current=null,t(void 0,!0),w(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,T=u.current;T&&T!==_&&t(void 0,!0),u.current=_,m.current=C,i||s(C.name),l.current=C.id,k&&k!==C.id&&w(k),R(C),y()});return[h,v]}var Tm,LI=c(()=>{"use strict";"use client";Tm=a(I(),1);Ce();Ge();mm();Yr()});var Ut,Pm,JG,VI,FI=c(()=>{"use strict";"use client";Ut=a(I(),1);Ce();Ge();So();Yo();sv();Yr();av();Me();Hw();LI();Pm=a(S(),1),JG=Ut.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=uo(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:m=!1,invalid:g,dirty:b,touched:x,actionsRef:h,style:y,...w}=t,R=km(!0)?.disabled,v=q(d||(()=>null)),_=R||m,[C,k]=Ut.useState(!1),[T,P]=Ut.useState(!1),[O,A]=Ut.useState(!1),[U,M]=Ut.useState(!1),L=Ut.useRef(void 0),N=b??T,D=x??C,X=Ut.useRef(N),B=Ut.useRef(void 0),[V,H]=Ut.useState(),Y=u??V;j(()=>{b!==void 0&&(X.current=b)},[b]);let $=q(Re=>{b===void 0&&(Re&&(X.current=!0),P(Re))}),Q=q(Re=>{x===void 0&&k(Re)}),F=q(()=>f==="onChange"||f==="onSubmit"&&i.current>0),W=Y&&Object.hasOwn(n,Y)?n[Y]:null,Z=!!(Array.isArray(W)?W.length:W),K=g===!0||Z,[me,oe]=Ut.useState({state:Fs,error:"",errors:[],value:null,initialValue:null}),be=!K&&(_?null:me.state.valid),ve=Ut.useMemo(()=>({disabled:_,touched:D,dirty:N,valid:be,filled:O,focused:U}),[_,D,N,be,O,U]),ce=uP({setValidityData:oe,validate:v,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:X,state:ve,shouldValidateOnChange:F,validationMode:f,registeredFieldIdRef:B}),[xe,ee]=DI({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:X,name:u,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:oe,validityData:me});Ut.useImperativeHandle(h,()=>({validate:xe}),[xe]);let ge=Ut.useMemo(()=>({invalid:K,name:Y,validityData:me,setValidityData:oe,disabled:_,setTouched:Q,setDirty:$,setFilled:A,setFocused:M,focusOwnerRef:L,validationMode:f,shouldValidateOnChange:F,state:ve,registerFieldControl:ee,validation:ce}),[K,Y,me,_,Q,$,A,M,f,F,ve,ee,ce]),ae=se("div",t,{ref:o,state:ve,props:w,stateAttributesMapping:Dt});return(0,Pm.jsx)(bw.Provider,{value:ge,children:ae})}),VI=Ut.forwardRef(function(t,o){return(0,Pm.jsx)(Em,{children:(0,Pm.jsx)(JG,{...t,ref:o})})})});var hd,HI,BI=c(()=>{"use strict";"use client";hd=a(I(),1);So();Yo();Me();fn();Bw();fm();HI=hd.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=lt(!1),f=um(),{labelId:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled},g=hd.useRef(null),b=gm({id:u??s,native:l});return se("label",t,{ref:[o,g],state:m,props:[b,d],stateAttributesMapping:Dt})})});var zs,cv,QG,jI,zI=c(()=>{"use strict";"use client";zs=a(I(),1);Ce();So();fn();Yo();Yr();Me();Ao();_i();It();Ia();cv=a(S(),1),QG={...Dt,...Io},jI=zs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=at(r),{validityData:f,state:u,name:m}=lt(!1),{setMessageIds:g}=_t(),{errors:b}=uo(),x=m&&Object.hasOwn(b,m)?b[m]:null,h=!!(Array.isArray(x)?x.length:x),y=typeof s=="string",w=!1;s===!0?w=!0:u.disabled?w=!1:y?w=!!f.state[s]:w=h||f.state.valid===!1;let{mounted:R,transitionStatus:v,setMounted:_}=or(w);j(()=>{if(!(!w||!p))return g(D=>D.concat(p)),()=>{g(D=>D.filter(X=>X!==p))}},[w,p,g]);let C=zs.useRef(null),[k,T]=zs.useState(null),[P,O]=zs.useState(null),A=f.error;!y&&h?A=x:f.errors.length>1&&(A=f.errors);let U=A;Array.isArray(A)&&(U=A.length>1?(0,cv.jsx)("ul",{children:A.map(D=>(0,cv.jsx)("li",{children:D},D))}):A[0]);let M=Array.isArray(A)?JSON.stringify(A):A;w&&M!==P&&(O(M),T(U)),Po({open:w,ref:C,onComplete(){w||_(!1)}});let L={...u,transitionStatus:v},N=se("div",t,{ref:[o,C],state:L,props:[{id:p,children:w?U:k},d],stateAttributesMapping:QG,enabled:R});return R?N:null})});var UI,WI,$I=c(()=>{"use strict";"use client";UI=a(I(),1);Ce();So();fn();Yo();Ao();Me();fm();WI=UI.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=at(r),p=lt(!1),f=um(),{setMessageIds:u}=_t(),m={...p.state,disabled:p.disabled||f.disabled};return j(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(x=>x!==d))}},[d,u]),se("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Dt})})});var Im,GI,qI=c(()=>{"use strict";"use client";Im=a(I(),1);Ce();Ge();ao();So();rm();ud();Yr();fn();fd();Yo();Me();tc();ut();ft();GI=Im.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:m,...g}=t,{state:b,name:x,disabled:h,setTouched:y,setDirty:w,validityData:R,setFilled:v,validationMode:_,validation:C}=lt(),{clearErrors:k,elementRef:T,submitCountRef:P}=uo(),O=h||d,A=x??s,U={...b,disabled:O},{labelId:M}=_t(),L=Di({id:i}),N=l!==void 0,D=l==null?void 0:String(l),X=q(()=>C.inputRef.current?.value);Oi(C.inputRef,L,D,X,!O,s),j(()=>{let $=D??C.inputRef.current?.value;$!==void 0&&v($!=="")},[D,f,C.inputRef,v]),gr(D,()=>{D!==void 0&&(k(A),w(D!==(R.initialValue??"")),C.change(D))});let B=Im.useRef(null),V=nc(O,B),H=nt();return se("input",t,{ref:[o,B],state:U,props:[{id:L,disabled:O,name:A,ref:C.inputRef,"aria-labelledby":M,autoFocus:u,...N?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,F=ue(te.none,$.nativeEvent);p?.(Q,F),!N&&(w(Q!==(R.initialValue??"")),v(Q!==""),!$.nativeEvent.defaultPrevented&&!F.isCanceled&&(k(A),C.change(Q)))},onFocus(){V(!0)},onBlur($){if(y(!0),V(!1),_==="onBlur"){let Q=$.currentTarget.value;C.commit(Q),N&&queueMicrotask(()=>{let F=C.inputRef.current?.value;F!==void 0&&F!==Q&&F!==(R.initialValue??"")&&C.commit(F)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){y(!0);let Q=$.currentTarget.value,F=$.currentTarget.form;if(F&&F===T.current&&!$.defaultPrevented){let W=$.currentTarget,Z=P.current;H.start(0,()=>{P.current===Z&&C.commit(W.value)})}else C.commit(Q)}}},g,$=>C.getValidationProps(O,$)],stateAttributesMapping:Dt})})});var bd,YI,KI,XI=c(()=>{"use strict";"use client";bd=a(I(),1);So();mm();Ia();YI=a(S(),1),KI=function(t){let{children:o}=t,{validityData:n,invalid:r}=lt(!1),i=bd.useMemo(()=>Bs(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=or(s),d=bd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,YI.jsx)(bd.Fragment,{children:o(d)})}});var Am,lv,ZI,JI=c(()=>{"use strict";"use client";Am=a(I(),1);So();Yo();Me();fm();av();lv=a(S(),1),ZI=Am.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=lt(!1),f=p||s,u={...d,disabled:f},m=Am.useMemo(()=>({disabled:f}),[f]),g=se("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Dt});return(0,lv.jsx)(Em,{children:(0,lv.jsx)(Dw.Provider,{value:m,children:g})})})});var St={};yt(St,{Control:()=>GI,Description:()=>WI,Error:()=>jI,Item:()=>ZI,Label:()=>HI,Root:()=>VI,Validity:()=>KI});var QI=c(()=>{"use strict";FI();BI();zI();$I();qI();XI();JI()});var e4=c(()=>{"use strict"});var t4=c(()=>{"use strict"});var dye,pye,o4=c(()=>{"use strict";It();dye=Pe.startingStyle,pye=Pe.endingStyle});var n4=c(()=>{"use strict"});var r4=c(()=>{"use strict"});var gn=c(()=>{"use strict";QI();e4();t4();o4();n4();hw();r4()});var i4=c(()=>{"use strict"});var s4=c(()=>{"use strict"});var a4=c(()=>{"use strict";i4();s4()});var c4=c(()=>{"use strict"});var l4,d4,xd,p4=c(()=>{"use strict";"use client";l4=a(I(),1);gn();d4=a(S(),1),xd=l4.forwardRef(function(t,o){return(0,d4.jsx)(St.Control,{ref:o,...t})})});var u4=c(()=>{"use strict"});var Nm=c(()=>{"use strict";p4();u4()});var dv,f4=c(()=>{"use strict";dv="data-composite-item-active"});function m4(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=rn}=e,[g,b]=Us.useState(0),x=n!=null,h=Us.useRef(null),y=To(h,d),w=Us.useRef([]),R=Us.useRef(!1),v=Us.useRef(null),_=s??g,C=q((A,U=!1)=>{if(v.current=w.current[A]??null,(l??b)(A),U){let M=w.current[A];tw(h.current,M,i,o)}}),k=q(A=>{if(A.size===0)return;if(R.current){let N=w.current,D=N.indexOf(v.current);if(D===-1){let X=N[_];!X||Wr(N,_,u)?C(cq(N,u)):v.current=X}else D!==_&&C(D);return}R.current=!0;let U=Array.from(A.keys()),M=U.find(N=>N?.hasAttribute(dv))??null,L=M?A.get(M)?.index??-1:-1;if(L!==-1)C(L);else if(Wr(U,_,u)){let N=Pi(U,{disabledIndices:u});Ur(U,N)||C(N)}tw(h.current,M,i,o)});j(()=>{if(u==null||s!=null||!R.current)return;let A=w.current;if(Wr(A,_,u)){let U=Pi(A,{disabledIndices:u});Ur(A,U)||C(U)}},[u,s,_,w,C]);let T=q((A,U,M)=>r?r(A,U,M,w):M),P=q(A=>{let U=A.key===Wf||A.key===$f;if(!Qa.has(A.key)||!p&&U||lq(A,m)||!h.current)return;let L=i==="rtl",N=L?zf:Uf,D=L?Uf:zf,X=o==="vertical"?jf:N,B=o==="vertical"?Bf:D,V=Ke(A.nativeEvent);if(V!=null&&ew(V)&&!Sm(V)){let W=V.selectionStart,Z=V.selectionEnd,K=V.value;if(W==null||A.shiftKey||W!==Z||A.key!==B&&W<K.length||A.key!==X&&W>0)return}let H=_,Y=Ts(w,u),$=Ha(w,u);n!=null&&(H=n({disabledIndices:u,elementsRef:w,event:A,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:Y,onLoop:T,orientation:o,rtl:L}));let Q=o!=="vertical"&&A.key===N||o!=="horizontal"&&A.key===jf,F=o!=="vertical"&&A.key===D||o!=="horizontal"&&A.key===Bf;p&&(A.key===Wf?H=Y:A.key===$f&&(H=$)),H===_&&(Q||F)&&(t&&H===$&&Q?(H=Y,r&&(H=r(A,_,H,w))):t&&H===Y&&F?(H=$,r&&(H=r(A,_,H,w))):H=Pi(w.current,{startingIndex:H,decrement:F,disabledIndices:u})),H!==_&&!Ur(w.current,H)&&(f&&A.stopPropagation(),(x||U||Q||F)&&A.preventDefault(),C(H,!0),queueMicrotask(()=>{w.current[H]?.focus()}))});return{props:{ref:y,onFocus(A){let U=h.current,M=Ke(A.nativeEvent);!U||M==null||!ew(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:P},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:w,onMapChange:k,relayKeyboardEvent:P}}function cq(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||Wr(e,n,t))){if(r.hasAttribute(dv))return n;o===-1&&(o=n)}}return Math.max(o,0)}function lq(e,t){for(let o of x2)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var Us,g4=c(()=>{"use strict";"use client";Us=a(I(),1);Gw();Ge();bs();Ce();bt();id();f4();Gr()});function b4(e){let{render:t,className:o,style:n,refs:r=rn,props:i=rn,state:s=Ve,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:m,onLoop:g,enableHomeAndEndKeys:b,onMapChange:x,stopEventPropagation:h=!0,rootRef:y,disabledIndices:w,modifierKeys:R,highlightItemOnHover:v=!1,tag:_="div",...C}=e,k=hr(),{props:T,highlightedIndex:P,onHighlightedIndexChange:O,elementsRef:A,onMapChange:U,relayKeyboardEvent:M}=m4({grid:u,loopFocus:m,onLoop:g,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:y,stopEventPropagation:h,enableHomeAndEndKeys:b,direction:k,disabledIndices:w,modifierKeys:R}),L=se(_,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:l}),N=h4.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:O,highlightItemOnHover:v,relayKeyboardEvent:M}),[P,O,v,M]);return(0,pv.jsx)(kx.Provider,{value:N,children:(0,pv.jsx)(yu,{elementsRef:A,onMapChange:D=>{x?.(D),U(D)},children:L})})}var h4,pv,x4=c(()=>{"use strict";"use client";h4=a(I(),1);bt();Sx();g4();Ex();Me();oc();pv=a(S(),1)});var y4=c(()=>{"use strict"});var w4=c(()=>{"use strict";y4()});var v4=c(()=>{"use strict"});var _4=c(()=>{"use strict";v4()});var S4=c(()=>{"use strict"});var R4=c(()=>{"use strict"});var Hye,Bye,jye,zye,C4=c(()=>{"use strict";fe();Hye=E.open,Bye=E.closed,jye=E.startingStyle,zye=E.endingStyle});var k4=c(()=>{"use strict"});var Wye,$ye,E4=c(()=>{"use strict";fe();Wye=Ae.popupOpen,$ye=Ae.pressed});var qye,Yye,Kye,Xye,Zye,T4=c(()=>{"use strict";fe();qye=E.open,Yye=E.closed,Kye=E.anchorHidden,Xye=E.side,Zye=E.align});var Qye,ewe,twe,owe,P4=c(()=>{"use strict";fe();Qye=E.open,ewe=E.closed,twe=E.startingStyle,owe=E.endingStyle});var rwe,iwe,swe,awe,cwe,lwe,dwe,I4=c(()=>{"use strict";fe();rwe=E.open,iwe=E.closed,swe=E.startingStyle,awe=E.endingStyle,cwe=E.anchorHidden,lwe=E.side,dwe=E.align});var uwe,fwe,mwe,gwe,A4=c(()=>{"use strict";fe();uwe=E.open,fwe=E.closed,mwe=E.side,gwe=E.align});var N4=c(()=>{"use strict"});var bwe,M4=c(()=>{"use strict";fe();bwe=Ae.popupOpen});var O4=c(()=>{"use strict";k4();C4();E4();S4();T4();P4();R4();I4();A4();N4();M4()});var D4=c(()=>{"use strict"});var L4=c(()=>{"use strict"});var V4=c(()=>{"use strict"});var F4=c(()=>{"use strict"});var H4=c(()=>{"use strict"});var B4=c(()=>{"use strict"});var j4=c(()=>{"use strict"});var z4=c(()=>{"use strict"});var U4=c(()=>{"use strict";D4();L4();V4();F4();H4();B4();j4();z4()});var W4=c(()=>{"use strict"});var $4=c(()=>{"use strict"});var G4=c(()=>{"use strict"});var q4=c(()=>{"use strict";W4();$4();G4();Li()});var Y4=c(()=>{"use strict"});var _we,Swe,K4=c(()=>{"use strict";fe();_we=Ae.popupOpen,Swe=Ae.pressed});var X4=c(()=>{"use strict"});var Cwe,kwe,Ewe,Twe,Pwe,Z4=c(()=>{"use strict";fe();Cwe=E.open,kwe=E.closed,Ewe=E.anchorHidden,Twe=E.side,Pwe=E.align});var J4=c(()=>{"use strict"});var Awe,Nwe,Mwe,Owe,Dwe,Lwe,Q4=c(()=>{"use strict";fe();Awe=E.open,Nwe=E.closed,Mwe=E.startingStyle,Owe=E.endingStyle,Dwe=E.side,Lwe=E.align});var Fwe,Hwe,Bwe,jwe,eA=c(()=>{"use strict";fe();Fwe=E.open,Hwe=E.closed,Bwe=E.side,jwe=E.align});var Uwe,Wwe,$we,Gwe,tA=c(()=>{"use strict";fe();Uwe=E.open,Wwe=E.closed,$we=E.startingStyle,Gwe=E.endingStyle});var oA=c(()=>{"use strict"});var nA=c(()=>{"use strict"});var rA=c(()=>{"use strict";Y4();K4();X4();Z4();J4();Q4();eA();tA();oA();nA()});var Mm,iA,sA,aA,cA=c(()=>{"use strict";"use client";Mm=a(I(),1),iA=a(er(),1);ef();sA=a(S(),1),aA=Mm.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Qu({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,sA.jsxs)(Mm.Fragment,{children:[f,p&&iA.createPortal(n,p)]})})});var lA=c(()=>{"use strict"});var Zwe,dA=c(()=>{"use strict";fe();Zwe=Ae.popupOpen});var pA=c(()=>{"use strict"});var Qwe,eve,tve,ove,nve,uA=c(()=>{"use strict";fe();Qwe=E.open,eve=E.closed,tve=E.anchorHidden,ove=E.side,nve=E.align});var ive,sve,ave,cve,lve,dve,fA=c(()=>{"use strict";fe();ive=E.open,sve=E.closed,ave=E.startingStyle,cve=E.endingStyle,lve=E.side,dve=E.align});var uve,fve,mve,gve,mA=c(()=>{"use strict";fe();uve=E.open,fve=E.closed,mve=E.side,gve=E.align});var bve,xve,yve,wve,gA=c(()=>{"use strict";fe();bve=E.open,xve=E.closed,yve=E.startingStyle,wve=E.endingStyle});var hA=c(()=>{"use strict"});var bA=c(()=>{"use strict"});var xA=c(()=>{"use strict";lA();dA();pA();uA();fA();mA();gA();hA();bA()});var yA=c(()=>{"use strict"});var wA=c(()=>{"use strict"});var vA=c(()=>{"use strict"});var _A=c(()=>{"use strict"});var SA=c(()=>{"use strict"});var RA=c(()=>{"use strict"});var CA=c(()=>{"use strict";wA();yA();vA();_A();SA();RA()});var kA=c(()=>{"use strict"});var uv,EA,TA=c(()=>{"use strict";"use client";uv=a(I(),1),EA=uv.createContext(void 0)});var PA=c(()=>{"use strict"});var Cve,kve,IA=c(()=>{"use strict";It();Cve=Pe.startingStyle,kve=Pe.endingStyle});var AA=c(()=>{"use strict";PA();kA();IA()});var Hn,fv,cY,mv,NA=c(()=>{"use strict";"use client";Hn=a(I(),1);bu();Ce();bs();Ge();Ao();Gr();id();x4();So();ud();Yo();Hw();sv();Yr();fn();tc();TA();fv=a(S(),1),cY=[Qy],mv=Hn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:m,inputRef:g,id:b,style:x,...h}=t,{setTouched:y,setFocused:w,validationMode:R,name:v,disabled:_,state:C,validation:k,setDirty:T,setFilled:P,validityData:O}=lt(),{labelId:A}=_t(),{clearErrors:U,elementRef:M}=uo(),L=km(!0),N=_||i,D=v??m,X=at(b),[B,V]=ws({controlled:p,default:f,name:"RadioGroup",state:"value"}),[H,Y]=Hn.useState(!1),$=q((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&V(ae)}),Q=k.getInputControl,F=Hn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Hn.useRef(null),Z=Hn.useRef(null),K=To(W,g),me=Hn.useRef(K),oe=q(ae=>{W.current===ae&&me.current===K||(me.current=K,K?.(ae))});j(()=>{oe(W.current)},[K,oe]);let be=q(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&oe(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&oe(null)}}}),ve=q(()=>{let ae=M.current;if(!ae)return B??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Fw(Re,ae))return B??null;return null});Oi(F,X,B??null,ve,!N,m),gr(B,()=>{U(D),T(B!==O.initialValue),P(B!=null),k.change(B);let ae=Z.current;B==null&&ae&&!ae.disabled&&oe(ae)});let ce=A??L?.legendId,xe={...C,disabled:N??!1,required:l??!1,readOnly:s??!1},ee=Hn.useMemo(()=>({checkedValue:B,disabled:N,form:u,validation:k,name:D,readOnly:s,registerInputRef:be,required:l,setCheckedValue:$,setTouched:Y,touched:H}),[B,N,u,k,D,s,be,l,$,Y,H]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":N||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(Y(!1),y(!0),w(!1),R==="onBlur"&&k.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&Y(!0)}};return(0,fv.jsx)(EA.Provider,{value:ee,children:(0,fv.jsx)(b4,{render:n,className:r,style:x,state:xe,props:[ge,h,ae=>k.getValidationProps(N??!1,ae)],refs:[o],stateAttributesMapping:Dt,enableHomeAndEndKeys:!1,modifierKeys:cY})})})});var MA=c(()=>{"use strict"});var gv=c(()=>{"use strict";NA();MA()});var OA,Om,yd,hv=c(()=>{"use strict";OA=a(S(),1),Om="base-ui-disable-scrollbar",yd={className:Om,getElement(e){return(0,OA.jsx)("style",{nonce:e,href:Om,precedence:"base-ui:low",children:`.${Om}{scrollbar-width:none}.${Om}::-webkit-scrollbar{display:none}`})}}});var DA=c(()=>{"use strict"});var LA=c(()=>{"use strict"});var VA=c(()=>{"use strict"});function cc(e,t){return Math.max(0,e-t)}function lc(e,t){if(t<=0)return 0;let o=js(e,0,t),n=o,r=t-o,i=n<=Xo,s=r<=Xo;return i&&s?n<=r?0:t:i?0:s?t:o}var Xo,Dm=c(()=>{"use strict";iv();Xo=1});var FA=c(()=>{"use strict"});var HA=c(()=>{"use strict"});var BA=c(()=>{"use strict"});var jA=c(()=>{"use strict"});var zA=c(()=>{"use strict"});var UA=c(()=>{"use strict"});var WA=c(()=>{"use strict";BA();LA();DA();FA();jA();HA();VA();zA();UA()});function dt(){let e=dc.useContext(bv);if(e===void 0)throw new Error(je(60));return e}function Lm(){let e=dc.useContext(xv);if(e===void 0)throw new Error(je(61));return e}var dc,bv,xv,Ro=c(()=>{"use strict";"use client";Ft();dc=a(I(),1),bv=dc.createContext(void 0),xv=dc.createContext(void 0)});var $A,GA=c(()=>{"use strict";pd();Qf();$A={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Mi(t,n)!==""},hasNullItemLabel:(e,t)=>t?cT(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>qr(t,r,o)):qr(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function qA(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:g=!1,modal:b=!0,actionsRef:x,inputRef:h,onOpenChangeComplete:y,items:w,multiple:R=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C=uw,highlightItemOnHover:k=!0,children:T}=e,{clearErrors:P}=uo(),{setDirty:O,setTouched:A,setFocused:U,validityData:M,setFilled:L,name:N,disabled:D,validation:X,validationMode:B}=lt(),V=Di({id:t}),H=D||u,Y=N??d,[$,Q]=ws({controlled:o,default:R?n??rn:n,name:"Select",state:"value"}),[F,W]=ws({controlled:i,default:s,name:"Select",state:"open"}),Z=gt.useRef([]),K=gt.useRef([]),me=gt.useRef(null),oe=gt.useRef(null),be=gt.useRef(0),ve=gt.useRef(null),ce=gt.useRef([]),xe=gt.useRef(!1),ee=gt.useRef(null),ge=gt.useRef(null),ae=gt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=gt.useRef(!1),Xe=gt.useRef($),{openMethod:le,triggerProps:Ne}=L2(F),re=Ye(()=>new pn({id:V,labelId:void 0,modal:b,multiple:R,disabled:H,readOnly:m,required:g,highlightItemOnHover:k,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,value:$,open:F,mounted:F,transitionStatus:void 0,items:w,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ve,triggerProps:Ve,itemRoot:{props:Ve,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Le,setOpen:Le,handleScrollArrowVisibility:Le,onOpenChangeComplete:Le,listRef:Z,popupRef:me,scrollHandlerRef:oe,scrollArrowsMountedCountRef:be,valueRef:ve,valuesRef:ce,labelsRef:K,typingRef:xe,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Xe},$A)).current,[Ie,it]=gt.useState(!1),{mounted:pt,transitionStatus:z,forceUnmount:J}=of({open:F,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:it,onUnmount(){re.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),y?.(!1)}}),Te=re.useState("activeIndex"),ie=re.useState("selectedIndex"),pe=re.useState("triggerElement"),Pt=re.useState("positionerElement"),ht=bm(le),tt=le??ht,Vt=gt.useMemo(()=>R?"":Mi($,_),[R,$,_]),jo=gt.useMemo(()=>R&&Array.isArray($)?$.map(Be=>Mi(Be,_)):Mi($,_),[R,$,_]),xi=Je(pe),Vr=q(()=>jo);Oi(xi,V,$,Vr,!H,d);let zo=R?Array.isArray($)&&$.length>0:$!=null&&Vt!=="";j(()=>{L(zo)},[zo,L]),j(function(){let xt=fw(ce.current,$,C,R);xt===null&&(ge.current=null),!F&&re.set("selectedIndex",xt)},[R,F,$,C,re]),gr($,()=>{P(Y),O(tT($,M.initialValue,C)),X.change($)});let In=q((Be,xt)=>{let io=xt,Nn=gy(io);l?.(Be,io),!xt.isCanceled&&(Be||it(Nn()),W(Be),!Be&&(xt.reason===te.focusOut||xt.reason===te.outsidePress)&&(A(!0),U(!1),B==="onBlur"&&X.commit($)))});gt.useImperativeHandle(x,()=>({unmount:J,close:()=>{re.state.open&&In(!1,ue(te.imperativeAction))}}),[J,In,re]);let on=q((Be,xt)=>{r?.(Be,xt),!xt.isCanceled&&Q(Be)}),An=q(Be=>{let xt=cc(Be.scrollHeight,Be.clientHeight),io=lc(Be.scrollTop,xt),Nn=io>0,Mn=io<xt;re.set("scrollUpArrowVisible",Nn),re.set("scrollDownArrowVisible",Mn)}),Mt=Ey({open:F,onOpenChange:In,elements:{reference:pe,floating:Pt}}),nn=Zl(Mt,{enabled:!H,event:"mousedown"}),Zn=Os(Mt),Jn=Dy(Mt,{enabled:!H,listRef:Z,activeIndex:Te,selectedIndex:ie,disabledIndices:rn,onNavigate(Be){Be===null&&!F||re.set("activeIndex",Be)},focusItemOnHover:k}),hs=Ly(Mt,{enabled:!H&&(F||!m&&!R),listRef:K,activeIndex:Te,selectedIndex:ie,disabledIndices:Be=>Sm(Z.current[Be]),onMatch(Be){F?re.set("activeIndex",Be):on(ce.current[Be],ue(te.none))},onTyping(Be){xe.current=Be}}),We=gt.useMemo(()=>ot(hs.reference,Jn.reference,Zn.reference,nn.reference,Ne),[nn.reference,hs.reference,Jn.reference,Zn.reference,Ne]),ro=gt.useMemo(()=>ot(Wa,hs.floating,Jn.floating,Zn.floating),[hs.floating,Jn.floating,Zn.floating]),xo=Jn.item??Ve,Zt=gt.useMemo(()=>({props:xo,multiple:R,disabled:H,readOnly:m,isItemEqualToValue:C}),[xo,R,H,m,C]);re.useContextCallback("setValue",on),re.useContextCallback("setOpen",In),re.useContextCallback("handleScrollArrowVisibility",An),re.useContextCallback("onOpenChangeComplete",y),Z2(()=>{re.update({popupProps:ro,triggerProps:We,itemRoot:Zt})}),re.useSyncedValues({id:V,modal:b,multiple:R,disabled:H,readOnly:m,required:g,highlightItemOnHover:k,value:$,open:F,mounted:pt,transitionStatus:z,popupProps:ro,triggerProps:We,itemRoot:Zt,items:w,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,openMethod:tt});let Qn=To(h,X.inputRef),Eo=R?void 0:Y,Ra=gt.useMemo(()=>!R||!Array.isArray($)||!Y?null:$.map(Be=>{let xt=Mi(Be,_);return(0,pc.jsx)("input",{type:"hidden",form:p,name:Y,value:xt,disabled:H},xt)}),[R,$,p,Y,_,H]);return(0,pc.jsxs)(bv.Provider,{value:re,children:[(0,pc.jsx)(xv.Provider,{value:Mt,children:T}),(0,pc.jsx)("input",{...X.getValidationProps(H,{onFocus(){re.state.triggerElement?.focus({focusVisible:!0})},onChange(Be){if(Be.nativeEvent.defaultPrevented||H||m)return;let xt=Be.currentTarget.value,io=ue(te.none,Be.nativeEvent);function Nn(){if(R)return;let Mn=xt.toLowerCase(),yi=ce.current.findIndex(vl=>Mi(vl,_).toLowerCase()===Mn||mw(vl,v).toLowerCase()===Mn);yi===-1&&(yi=ce.current.findIndex((vl,tx)=>{let sC=K.current[tx];return sC!=null&&sC.toLowerCase()===Mn}));let Ca=ce.current[yi];Ca!=null&&on(Ca,io)}re.set("forceMount",!0),queueMicrotask(Nn)}}),id:V&&Eo==null?`${V}-hidden-input`:void 0,form:p,name:Eo,autoComplete:f,value:Vt,disabled:H,required:g&&!(R&&zo),readOnly:m,ref:Qn,style:Y?Hu:Va,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ra]})}var gt,pc,YA=c(()=>{"use strict";"use client";gt=a(I(),1);Bu();bs();so();J2();zw();Gw();bu();Ce();Ge();Ci();qa();bt();qo();Ro();So();ud();fd();uy();GA();ut();ft();hy();Yr();Qf();pd();tc();aw();Dm();un();wi();Aa();pc=a(S(),1)});var KA,XA,ZA=c(()=>{"use strict";"use client";KA=a(I(),1);Me();So();Yo();Bw();_w();Ro();XA=KA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=lt(),p=dt(),f=p.useState("triggerElement"),u=p.useState("id"),m=bT(u),g=gm({id:m,fallbackControlId:f?.id??u,setLabelId(b){let x=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",x)}});return se("div",t,{ref:o,state:d.state,props:[g,s],stateAttributesMapping:Dt})})});var U1e,W1e,JA,yv=c(()=>{"use strict";fe();U1e=Ae.popupOpen,W1e=Ae.pressed,JA="data-popup-side"});var uc,yY,wY,eN,tN=c(()=>{"use strict";"use client";uc=a(I(),1);jt();ao();Ci();Ro();So();rm();fn();fe();Yo();Me();hT();Gr();wi();Nl();ut();ft();fd();_w();yv();yY=400,wY={...Uk,...Dt,popupSide:e=>e?{[JA]:e}:null,value:()=>null},eN=uc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:m,state:g,disabled:b}=lt(),{labelId:x}=_t(),h=dt(),y=h.useState("readOnly"),w=h.useState("required"),R=h.useState("disabled"),v=b||R||s,_=h.useState("open"),C=h.useState("mounted"),k=h.useState("value"),T=h.useState("triggerProps"),P=h.useState("positionerElement"),O=h.useState("listElement"),A=h.useState("popupSide"),U=h.useState("id"),M=h.useState("labelId"),L=h.useState("hasSelectedValue"),N=C&&P?A:null,D=i??U,X=xT(x,M);Di({id:i});let B=Je(P),V=uc.useRef(null),H=nc(v,V),{getButtonProps:Y,buttonRef:$}=Wo({disabled:v,native:l}),Q=h.useStateSetter("triggerElement"),F=nt(),W=nt(),Z=nt();uc.useEffect(()=>{if(_)return Z.start(yY,()=>{h.context.selectionRef.current.allowUnselectedMouseUp=!0,h.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};h.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,h,W,Z]);let K=ot(T,{id:D,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?O?.id??ks(P)?.id:void 0,"aria-labelledby":X,"aria-readonly":y||void 0,"aria-required":w||void 0,tabIndex:v?-1:0,onFocus(be){H(!0),_&&h.context.alignItemWithTriggerActiveRef.current&&h.context.setOpen(!1,ue(te.none,be.nativeEvent)),F.start(0,()=>{h.set("forceMount",!0)})},onBlur(be){de(P,be.relatedTarget)||(f(!0),H(!1),u==="onBlur"&&m.commit(k))},onMouseDown(be){if(_)return;let ve=_e(be.currentTarget);function ce(xe){if(!V.current)return;let ee=xe.target;de(V.current,ee)||de(B.current,ee)||gT(xe,V.current)||h.context.setOpen(!1,ue(te.cancelOpen,xe))}W.start(0,()=>{ve.addEventListener("mouseup",ce,{once:!0})})}},p,Y),me=m.getValidationProps(v,K);me.role="combobox";let oe={...g,open:_,disabled:v,value:k,readOnly:y,popupSide:N,placeholder:!L};return se("button",t,{ref:[o,V,$,Q],state:oe,stateAttributesMapping:wY,props:me})})});var oN,vY,nN,rN=c(()=>{"use strict";"use client";oN=a(I(),1);Me();Ro();Qf();vY={value:()=>null},nN=oN.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=dt(),f=p.useState("value"),u=p.useState("items"),m=p.useState("itemToStringLabel"),g=p.useState("hasSelectedValue"),b=!g&&s!=null&&i==null,x=p.useState("hasNullItemLabel",b),h={value:f,placeholder:!g},y=null;return typeof i=="function"?y=i(f):i!=null?y=i:b&&!x?y=s:Array.isArray(f)?y=lT(f,u,m):y=gw(f,u,m),se("span",t,{state:h,ref:[o,p.context.valueRef],props:[{children:y},d],stateAttributesMapping:vY})})});var iN,sN,aN=c(()=>{"use strict";"use client";iN=a(I(),1);Me();Ro();fe();sN=iN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:dt().useState("open")};return se("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Da})})});var cN,lN,dN,pN=c(()=>{"use strict";"use client";cN=a(I(),1);qo();Ro();lN=a(S(),1),dN=cN.forwardRef(function(t,o){let n=dt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,lN.jsx)(ql,{ref:o,...t}):null})});var uN,_Y,fN,mN=c(()=>{"use strict";"use client";uN=a(I(),1);Ro();fe();It();Me();_Y={...Ln,...Io},fN=uN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return se("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:_Y})})});function Hi(){let e=Vm.useContext(wv);if(!e)throw new Error(je(59));return e}var Vm,wv,fc=c(()=>{"use strict";"use client";Ft();Vm=a(I(),1),wv=Vm.createContext(void 0)});function mc(e,t){e&&Object.assign(e.style,t)}var Fm,Hm=c(()=>{"use strict";Fm={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var hn,wd,SY,gN,hN=c(()=>{"use strict";"use client";hn=a(I(),1);Kf();Ce();Ge();Ro();Sx();Cw();fc();iw();As();Hm();ut();ft();pd();kw();FT();wd=a(S(),1),SY={position:"fixed"},gN=hn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:b,disableAnchorTracking:x,alignItemWithTrigger:h=!0,collisionAvoidance:y=yE,style:w,...R}=t,v=dt(),_=Lm(),C=v.useState("open"),k=v.useState("mounted"),T=v.useState("modal"),P=v.useState("value"),O=v.useState("openMethod"),A=v.useState("positionerElement"),U=v.useState("triggerElement"),M=v.useState("isItemEqualToValue"),L=v.useState("transitionStatus"),N=hn.useRef(null),D=hn.useRef(null),[X,B]=hn.useState(h),V=k&&X&&O!=="touch";!k&&X!==h&&B(h),hn.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>V),VT((V||T)&&C,O==="touch",A,U);let H=cm({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:g,collisionBoundary:u,collisionPadding:m,sticky:b,disableAnchorTracking:x??V,collisionAvoidance:y,keepMounted:!0}),Y=V?"none":H.side,$=V?SY:H.positionerStyles,Q={open:C,side:Y,align:H.align,anchorHidden:H.anchorHidden};j(()=>{v.set("popupSide",H.side)},[v,H.side]);let F=v.useStateSetter("positionerElement"),W=dm(t,Q,{styles:$,transitionStatus:L,props:R,refs:[o,F],hidden:!k,inert:!C}),Z=hn.useRef(0),K=q(oe=>{if(v.context.valuesRef.current.length===0)return;let be=Z.current;Z.current=oe.size;let ve=ue(te.none);if(be!==0&&!v.state.multiple&&P!==null&&dd(v.context.valuesRef.current,P,M)===-1){let xe=v.context.initialValueRef.current,ge=xe!=null&&dd(v.context.valuesRef.current,xe,M)!==-1?xe:null;v.context.setValue(ge,ve),ge===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(be!==0&&v.state.multiple&&Array.isArray(P)){let ce=P.filter(xe=>dd(v.context.valuesRef.current,xe,M)!==-1);ce.length!==P.length&&(v.context.setValue(ce,ve),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(C&&V){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};mc(A,ce),mc(v.context.popupRef.current,ce)}}),me=hn.useMemo(()=>({...H,side:Y,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:N,scrollDownArrowRef:D}),[H,Y,V,B]);return(0,wd.jsx)(yu,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:K,children:(0,wd.jsxs)(wv.Provider,{value:me,children:[k&&T&&(0,wd.jsx)(Xf,{inert:ec(!C),cutout:U}),W]})})})});var vv,_v=c(()=>{"use strict";vv="--transform-origin"});function xN(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Bm(e){return cc(e.scrollHeight,e.clientHeight)}function yN(e){return od.getScale(e)}function vd(e,t,o){return e/o[t]}function jm(e,t){return jr({x:vd(e.x,"x",t),y:vd(e.y,"y",t),width:vd(e.width,"x",t),height:vd(e.height,"y",t)})}function CY(e){let{style:t}=e,o={};for(let[n,r]of wN)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of wN){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var bn,zm,RY,vN,wN,_N=c(()=>{"use strict";"use client";bn=a(I(),1);zr();ar();an();Ge();jt();Ce();tr();iv();qo();Ro();fe();fc();hv();It();_i();Me();Hm();ut();ft();IP();id();lm();Dm();xI();oc();_v();zm=a(S(),1),RY={...Ln,...Io},vN=bn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=dt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=Lm(),{side:g,align:b,alignItemWithTriggerActive:x,isPositioned:h,setControlledAlignItemWithTrigger:y}=Hi(),w=PP(!0)!=null,R=hr(),{nonce:v,disableStyleElements:_}=bI(),C=d.useState("id"),k=d.useState("open"),T=d.useState("openMethod"),P=d.useState("mounted"),O=d.useState("popupProps"),A=d.useState("transitionStatus"),U=d.useState("triggerElement"),M=d.useState("positionerElement"),L=d.useState("listElement"),N=bn.useRef(!1),D=bn.useRef(!1),X=bn.useRef({}),B=yo(),V=q(Q=>{if(!M||!d.context.popupRef.current||!D.current)return;let F=M.style.top==="0px",W=M.style.bottom==="0px";if(N.current||!x||!F&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=yN(M),K=vd(M.getBoundingClientRect().height,"y",Z),me=_e(M),oe=He(M),be=oe.getComputedStyle(M),ve=parseFloat(be.marginTop),ce=parseFloat(be.marginBottom),xe=xN(oe.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-ve-ce,xe),ge=Q.scrollTop,ae=Bm(Q),Re=null,Xe=Ie=>{M.style.height=`${Ie}px`},le=F?ae-ge:ge,Ne=Math.min(K+le,ee);if(le<=Xo){let Ie=js(le,0,ee-K);Ie>0&&Xe(K+Ie),Q.scrollTop=F?ae:0,ee-(K+Ie)<=Xo&&(N.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Ne>Xo)Re=F?1/0:0;else if(W&&ge<ae){let Ie=K+le-ee;Re=ge-(le-Ie)}let re=Math.ceil(Ne);if(re!==0&&Xe(re),Re!=null){let Ie=js(Re,0,Bm(Q));Math.abs(Q.scrollTop-Ie)>Xo&&(Q.scrollTop=Ie)}re>=ee-Xo&&(N.current=!0),d.context.handleScrollArrowVisibility(Q)});bn.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),Po({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let H={open:k,transitionStatus:A,side:g,align:b};j(()=>{!M||!d.context.popupRef.current||Object.keys(X.current).length||(X.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),j(()=>{k||x||(D.current=!1,N.current=!1,mc(M,X.current))},[k,x,M]),j(()=>{let Q=d.context.popupRef.current;if(!k||!U||!M||!Q||x&&!h||d.state.transitionStatus==="ending")return;if(D.current=!0,Q.style.removeProperty(vv),!x){B.request(()=>d.context.handleScrollArrowVisibility(L||Q));return}let F=CY(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,K=He(M),me=K.getComputedStyle(M),oe=K.getComputedStyle(Q),be=_e(U),ve=yN(U),ce=jm(U.getBoundingClientRect(),ve),xe=jm(M.getBoundingClientRect(),ve),ee=ce.height,ge=L||Q,ae=ge.scrollHeight,Re=parseFloat(oe.borderBottomWidth),Xe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ne=parseFloat(me.minHeight)||100,re=xN(oe),Ie=5,it=5,pt=20,z=be.documentElement.clientHeight-Xe-le,J=be.documentElement.clientWidth,Te=z-ce.bottom+ee,ie,pe=R==="rtl"?ce.right-xe.width:ce.left,Pt=0;if(W&&Z){let Mt=jm(Z.getBoundingClientRect(),ve);ie=jm(W.getBoundingClientRect(),ve),pe=xe.left+(R==="rtl"?Mt.right-ie.right:Mt.left-ie.left);let nn=Mt.top-ce.top+Mt.height/2;Pt=ie.top-xe.top+ie.height/2-nn}let ht=Te+Pt+le+Re,tt=Math.min(z,ht),Vt=z-Xe-le,jo=ht-tt,xi=J-it;M.style.left=`${js(pe,Ie,xi-xe.width)}px`,M.style.height=`${tt}px`,M.style.maxHeight="none",M.style.marginTop=`${Xe}px`,M.style.marginBottom=`${le}px`,Q.style.height="100%";let Vr=Bm(ge),zo=jo>=Vr-Xo;zo&&(tt=Math.min(z,xe.height)-(jo-Vr));let In=ce.top<pt||ce.bottom>z-pt||Math.ceil(tt)+Xo<Math.min(ae,Ne),on=(K.visualViewport?.scale??1)!==1&&Qe.engine.webkit;if(In||on){mc(M,X.current),y(!1);return}let An=Math.max(Ne,tt);if(zo){let Mt=Math.max(0,z-ht);M.style.top=xe.height>=Vt?"0":`${Mt}px`,M.style.height=`${tt}px`,ge.scrollTop=Bm(ge)}else M.style.bottom="0",ge.scrollTop=jo;if(ie){let Mt=xe.top,nn=xe.height,Zn=ie.top+ie.height/2,Jn=js(nn>0?(Zn-Mt)/nn*100:50,0,100);Q.style.setProperty(vv,`50% ${Jn}%`)}(An===z||tt>=re)&&(N.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{F()}},[d,k,M,U,x,y,B,L,u,R,h]),bn.useEffect(()=>{if(!x||!M||!k)return;let Q=He(M);function F(W){d.context.setOpen(!1,ue(te.windowResize,W))}return Se(Q,"resize",F)},[d,x,M,k]);let Y={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Q){w&&Qa.has(Q.key)&&Q.stopPropagation()},onScroll(Q){L||V(Q.currentTarget)},...x&&{style:L?{height:"100%"}:Fm},className:!L&&x?yd.className:void 0},$=se("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:RY,props:[O,Y,ic(A),l]});return(0,zm.jsxs)(bn.Fragment,{children:[!_&&yd.getElement(v),(0,zm.jsx)(Kl,{context:m,modal:!1,disabled:!P,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:$})]})});wN=[["transform","none"],["scale","1"],["translate","0 0"]]});var SN,RN,CN=c(()=>{"use strict";"use client";SN=a(I(),1);Ro();fc();Me();hv();Hm();RN=SN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=Hi(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(h){l.context.scrollHandlerRef.current?.(h.currentTarget)},...f&&{style:Fm},className:u&&m!=="touch"?yd.className:void 0},x=l.useStateSetter("listElement");return se("div",t,{ref:[o,x],props:[b,s]})})});function Wm(){let e=Um.useContext(Sv);if(!e)throw new Error(je(57));return e}var Um,Sv,$m=c(()=>{"use strict";"use client";Ft();Um=a(I(),1),Sv=Um.createContext(void 0)});var Bn,kN,EN,TN=c(()=>{"use strict";"use client";Bn=a(I(),1);Ce();Ro();ak();Me();$m();Nl();ut();ft();pd();cn();kN=a(S(),1),EN=Bn.memo(Bn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Bn.useRef(null),m=sk({guess:!0,label:l,textRef:u}),g=dt(),{props:b,multiple:x,disabled:h,readOnly:y,isItemEqualToValue:w}=g.useState("itemRoot"),R=h||d,v=g.useState("isActive",m.index),_=g.useState("open"),C=g.useState("isSelected",s),k=g.useState("isSelectedByFocus",m.index),T=m.index,P=Bn.useRef(null);j(()=>{let H=g.context.valuesRef.current;return H[T]=s,()=>{delete H[T]}},[T,s,g]),j(()=>{let H=g.state.value,Y=g.state.selectedIndex,$=Y,Q;x&&Array.isArray(H)?($=oT(T,s,g.context.valuesRef.current,H,w,Y),Q=$===T,T===Y&&!Q&&(g.context.selectedItemTextRef.current=null)):(Q=H!==void 0&&qr(s,H,w),Q&&($=T)),g.set("selectedIndex",$),Q&&u.current&&(g.context.selectedItemTextRef.current=u.current)},[T,x,w,g,s]);let O=Bn.useRef("mouse"),A=Bn.useRef(!1),{getButtonProps:U,buttonRef:M}=Wo({disabled:R,focusableWhenDisabled:!0,native:p,composite:!0}),L={disabled:R,selected:C,highlighted:v};function N(H){if(h||y)return;let Y=g.state.value;if(x){let $=Array.isArray(Y)?Y:[],Q=C?nT($,s,w):[...$,s];g.context.setValue(Q,ue(te.itemPress,H))}else g.context.setValue(s,ue(te.itemPress,H)),g.context.setOpen(!1,ue(te.itemPress,H))}function D(){g.context.selectionRef.current.dragY=0}let X={role:"option","aria-selected":C,tabIndex:_&&v?0:-1,onKeyDown(H){g.set("activeIndex",T),H.key===" "&&g.context.typingRef.current&&H.preventDefault()},onClick(H){let Y=O.current!=="touch",$=H.nativeEvent.pointerType,Q=Y&&cr(H.nativeEvent)&&($!==void 0||v),F=Y&&!Q&&!A.current;A.current=!1,!(R||F)&&N(H.nativeEvent)},onPointerEnter(H){O.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Y=g.context.selectionRef.current;Y.dragY+=H.movementY,Y.dragY**2>=64&&(Y.allowUnselectedMouseUp=!0)}},onPointerDown(H){O.current=H.pointerType,A.current=!0,D()},onMouseUp(){if(D(),R||O.current==="touch"||A.current)return;let H=!g.context.selectionRef.current.allowSelectedMouseUp&&C,Y=!g.context.selectionRef.current.allowUnselectedMouseUp&&!C;H||Y||(A.current=!0,P.current?.click(),A.current=!1)}},B=se("div",t,{ref:[M,o,m.ref,P],state:L,props:[b,X,f,U]}),V=Bn.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:k}),[C,T,u,k]);return(0,kN.jsx)(Sv.Provider,{value:V,children:B})}))});var PN,IN,AN,NN=c(()=>{"use strict";"use client";PN=a(I(),1);$m();_P();IN=a(S(),1),AN=PN.forwardRef(function(t,o){let{selected:n}=Wm();return t.keepMounted||n?(0,IN.jsx)(vP,{...t,selected:n,ref:o}):null})});var gc,MN,ON=c(()=>{"use strict";"use client";gc=a(I(),1);Ro();$m();Me();MN=gc.memo(gc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Wm(),s=dt(),{render:l,className:d,style:p,...f}=t,u=gc.useCallback(g=>{g&&(n===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,n,i]);return se("div",t,{ref:[u,o,r],props:f})}))});var DN,LN,VN=c(()=>{"use strict";"use client";DN=a(I(),1);fc();Ro();fe();Me();LN=DN.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=dt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:g}=Hi(),x={open:l.useState("open"),side:d,align:p,uncentered:m},h=se("div",t,{state:x,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:La});return g?null:h})});function kY(e,t,o,n,r,i){if(t){let f=0,u=o+r-Xo;for(let b=0;b<e.length;b+=1){let x=e[b];if(x&&x.offsetTop>=u){f=b;break}}let m=Math.max(0,f-1),g=e[m];return m<f&&g?lc(g.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+Xo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?lc(p.offsetTop+p.offsetHeight-n+r,i):i}var FN,Gm,Rv=c(()=>{"use strict";"use client";FN=a(I(),1);ao();Ce();Ro();fc();Ia();_i();Me();It();Dm();Gm=FN.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=dt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:g}=Hi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",x=f.useState(b),h=f.useState("openMethod"),y=x&&h!=="touch",w=nt(),R=p?g:m,{mounted:v,transitionStatus:_,setMounted:C}=or(y);j(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Po({open:y,ref:R,onComplete(){y||C(!1)}});let P=se("div",t,{ref:[o,R],state:{direction:s,visible:y,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(A){if(A.movementX===0&&A.movementY===0||w.isStarted())return;f.set("activeIndex",null);function U(){let M=f.state.listElement??f.context.popupRef.current;if(!M)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(M);let L=cc(M.scrollHeight,M.clientHeight),N=lc(M.scrollTop,L),D=N===(p?0:L),X=f.context.listRef.current;if(N!==M.scrollTop&&(M.scrollTop=N),D){w.clear();return}if(X.length>0){let B=R.current?.offsetHeight||0;M.scrollTop=kY(X,p,N,M.clientHeight,B,L)}w.start(40,U)}w.start(40,U)},onMouseLeave(){w.clear()}},d],stateAttributesMapping:Io});return v||l?P:null})});var HN,BN,jN,zN=c(()=>{"use strict";"use client";HN=a(I(),1);Rv();BN=a(S(),1),jN=HN.forwardRef(function(t,o){return(0,BN.jsx)(Gm,{...t,ref:o,direction:"down"})})});var UN,WN,$N,GN=c(()=>{"use strict";"use client";UN=a(I(),1);Rv();WN=a(S(),1),$N=UN.forwardRef(function(t,o){return(0,WN.jsx)(Gm,{...t,ref:o,direction:"up"})})});function qN(){let e=qm.useContext(Cv);if(e===void 0)throw new Error(je(56));return e}var qm,Cv,kv=c(()=>{"use strict";"use client";Ft();qm=a(I(),1),Cv=qm.createContext(void 0)});var hc,YN,KN,XN=c(()=>{"use strict";"use client";hc=a(I(),1);kv();Me();YN=a(S(),1),KN=hc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=hc.useState(),p=hc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=se("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,YN.jsx)(Cv.Provider,{value:p,children:f})})});var ZN,JN,QN=c(()=>{"use strict";"use client";ZN=a(I(),1);Ce();Ao();kv();Me();JN=ZN.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=qN(),p=at(s);return j(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),se("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var eM,tM=c(()=>{"use strict";"use client";jT();eM=BT});var ze={};yt(ze,{Arrow:()=>LN,Backdrop:()=>fN,Group:()=>KN,GroupLabel:()=>JN,Icon:()=>sN,Item:()=>EN,ItemIndicator:()=>AN,ItemText:()=>MN,Label:()=>XA,List:()=>RN,Popup:()=>vN,Portal:()=>dN,Positioner:()=>gN,Root:()=>qA,ScrollDownArrow:()=>jN,ScrollUpArrow:()=>$N,Separator:()=>eM,Trigger:()=>eN,Value:()=>nN});var oM=c(()=>{"use strict";YA();ZA();tN();rN();aN();pN();mN();hN();_N();CN();TN();NN();ON();VN();zN();GN();XN();QN();tM()});var nM=c(()=>{"use strict"});var BSe,rM=c(()=>{"use strict";fe();BSe=Ae.popupOpen});var zSe,USe,WSe,$Se,iM=c(()=>{"use strict";fe();zSe=E.open,USe=E.closed,WSe=E.startingStyle,$Se=E.endingStyle});var qSe,YSe,KSe,XSe,ZSe,sM=c(()=>{"use strict";fe();qSe=E.open,YSe=E.closed,KSe=E.anchorHidden,XSe=E.side,ZSe=E.align});var QSe,eRe,tRe,oRe,nRe,rRe,aM=c(()=>{"use strict";fe();QSe=E.open,eRe=E.closed,tRe=E.startingStyle,oRe=E.endingStyle,nRe=E.side,rRe=E.align});var cM=c(()=>{"use strict"});var sRe,aRe,lM=c(()=>{"use strict";It();sRe=Pe.startingStyle,aRe=Pe.endingStyle});var lRe,dRe,pRe,uRe,dM=c(()=>{"use strict";fe();lRe=E.open,dRe=E.closed,pRe=E.side,uRe=E.align});var mRe,gRe,hRe,pM=c(()=>{"use strict";fe();mRe=E.startingStyle,gRe=E.endingStyle,hRe=E.side});var xRe,yRe,wRe,uM=c(()=>{"use strict";fe();xRe=E.startingStyle,yRe=E.endingStyle,wRe=E.side});var mo=c(()=>{"use strict";oM();yv();nM();rM();iM();_v();sM();aM();cM();lM();dM();pM();uM();Li()});var fM=c(()=>{"use strict";Li()});var mM=c(()=>{"use strict"});var gM=c(()=>{"use strict"});var hM=c(()=>{"use strict"});var bM=c(()=>{"use strict"});var xM=c(()=>{"use strict"});var yM=c(()=>{"use strict"});var wM=c(()=>{"use strict"});var vM=c(()=>{"use strict";gM();hM();bM();xM();yM();mM();wM()});function _M(){let e=Ym.useContext(Ev);if(e===void 0)throw new Error(je(63));return e}var Ym,Ev,Tv=c(()=>{"use strict";"use client";Ft();Ym=a(I(),1),Ev=Ym.createContext(void 0)});var SM,RM,Pv=c(()=>{"use strict";SM="data-checked",RM="data-unchecked"});var Km,Iv=c(()=>{"use strict";Yo();Pv();Km={...Dt,checked(e){return e?{[SM]:""}:{[RM]:""}}}});var Ws,_d,kM,EM=c(()=>{"use strict";"use client";Ws=a(I(),1);bu();bs();Ce();Bu();bt();Me();Ao();Nl();Tv();Iv();Tx();So();rm();ud();Yr();fn();sP();fd();ut();ft();tc();_d=a(S(),1),kM=Ws.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:g=!1,required:b=!1,disabled:x=!1,render:h,uncheckedValue:y,value:w,style:R,...v}=t,{clearErrors:_}=uo(),{state:C,setTouched:k,setDirty:T,validityData:P,setFilled:O,validationMode:A,disabled:U,name:M,validation:L}=lt(),{labelId:N}=_t(),D=U||x,X=M??f,B=Ws.useRef(null),V=To(B,p,L.inputRef),H=Ws.useRef(null),Y=nc(D,H),$=at(),Q=Di({id:d}),F=u?void 0:Q,[W,Z]=ws({controlled:n,default:!!i,name:"Switch",state:"checked"});Oi(H,$,W,void 0,!D,f),j(()=>{O(W)},[W,O]),gr(W,()=>{_(X),T(W!==P.initialValue),L.change(W)});let{getButtonProps:K,buttonRef:me}=Wo({disabled:D,native:u}),oe=iP(s,N,B,!u,F,v["aria-label"]),be={id:u?Q:$,role:"switch","aria-checked":W,"aria-readonly":g||void 0,"aria-required":b||void 0,"aria-labelledby":oe,onFocus(){Y(!0)},onBlur(){let ee=B.current;!ee||D||(k(!0),Y(!1),A==="onBlur"&&L.commit(ee.checked))},onClick(ee){if(g||D)return;ee.preventDefault();let ge=B.current;ge&&Na(ge,ee)}},ve={...L.getValidationProps(D),checked:W,disabled:D,form:l,id:F,name:X,required:b,style:X?Hu:Va,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(g){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(te.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){H.current?.focus()},...w!==void 0?{value:w}:Ve},ce=Ws.useMemo(()=>({...C,checked:W,disabled:D,readOnly:g,required:b}),[C,W,D,g,b]),xe=se("span",t,{state:ce,ref:[o,H,me],props:[be,v,K,ee=>L.getValidationProps(D,ee)],stateAttributesMapping:Km});return(0,_d.jsxs)(Ev.Provider,{value:ce,children:[xe,!W&&X&&y!==void 0&&(0,_d.jsx)("input",{type:"hidden",form:l,name:X,value:y,disabled:D}),(0,_d.jsx)("input",{...ve,suppressHydrationWarning:!0})]})})});var TM,PM,IM=c(()=>{"use strict";"use client";TM=a(I(),1);Tv();Me();Iv();PM=TM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=_M();return se("span",t,{state:l,ref:o,stateAttributesMapping:Km,props:s})})});var Sd={};yt(Sd,{Root:()=>kM,Thumb:()=>PM});var AM=c(()=>{"use strict";EM();IM()});var NM=c(()=>{"use strict"});var Av=c(()=>{"use strict";AM();Pv();NM()});var MM=c(()=>{"use strict"});var OM=c(()=>{"use strict"});var rCe,iCe,DM=c(()=>{"use strict";It();rCe=Pe.startingStyle,iCe=Pe.endingStyle});var LM=c(()=>{"use strict"});var VM=c(()=>{"use strict"});var FM=c(()=>{"use strict"});var HM=c(()=>{"use strict"});var BM=c(()=>{"use strict";LM();MM();VM();OM();FM();DM();HM()});var jM=c(()=>{"use strict"});var zM=c(()=>{"use strict"});var cCe,lCe,UM=c(()=>{"use strict";It();cCe=Pe.startingStyle,lCe=Pe.endingStyle});var WM=c(()=>{"use strict"});var $M=c(()=>{"use strict"});var GM=c(()=>{"use strict"});var qM=c(()=>{"use strict"});var YM=c(()=>{"use strict"});var KM=c(()=>{"use strict"});var XM=c(()=>{"use strict"});var ZM=c(()=>{"use strict"});var pCe,uCe,fCe,JM=c(()=>{"use strict";fe();pCe=E.anchorHidden,uCe=E.side,fCe=E.align});var gCe,hCe,QM=c(()=>{"use strict";fe();gCe=E.side,hCe=E.align});var e6=c(()=>{"use strict";WM();jM();$M();zM();UM();GM();qM();YM();KM();XM();ZM();JM();QM()});var t6=c(()=>{"use strict"});var o6=c(()=>{"use strict";t6()});var n6=c(()=>{"use strict"});var r6=c(()=>{"use strict";n6()});var i6=c(()=>{"use strict"});var s6=c(()=>{"use strict"});var a6=c(()=>{"use strict"});var c6=c(()=>{"use strict"});var l6=c(()=>{"use strict"});var d6=c(()=>{"use strict"});var p6=c(()=>{"use strict"});var u6=c(()=>{"use strict";i6();s6();a6();c6();l6();d6();p6()});function xn(e){let t=Xm.useContext(Nv);if(t===void 0&&!e)throw new Error(je(72));return t}var Xm,Nv,Bi=c(()=>{"use strict";"use client";Ft();Xm=a(I(),1),Nv=Xm.createContext(void 0)});function g6(){let e=new ur,t=new Ja(Object.freeze(h6(void 0,e)),Object.freeze(b6(e)),m6);return Object.assign(t,{setOpen:Le,cancelPendingOpen:Le})}function h6(e,t,o,n=!1){return{...xf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function b6(e){return{popupRef:f6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var f6,m6,Zm,Mv=c(()=>{"use strict";f6=a(I(),1);qa();bt();ut();ft();Xy();un();m6={...yf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Zm=class extends pn{constructor(t,o,n){let r=new ur;super(h6(t,r,o,n),b6(r),m6)}setOpen=(t,o)=>{BE(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(te.triggerPress,t))}}});function wK({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=Os(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=dy(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=bc.useMemo(()=>ot(i.reference,r.reference),[i.reference,r.reference]);return lf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ve}),null}var bc,Rd,x6,y6=c(()=>{"use strict";"use client";bc=a(I(),1);Ga();bt();Ce();Bi();qo();ut();un();wi();Mv();ft();Rd=a(S(),1),x6=ed(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:m=null,children:g}=t,b=nf((A,U)=>new Zm({open:n,openProp:r,activeTriggerId:m,triggerIdProp:u},A,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let x=b.useState("open"),h=!o&&x,y=b.useState("activeTriggerId"),w=b.useState("mounted"),R=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),af(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=cf(h,b),C=b.useState("isInstantPhase"),k=b.useState("instantType"),T=b.useState("lastOpenChangeReason"),P=bc.useRef(null);j(()=>{x&&o&&b.setOpen(!1,ue(te.disabled))},[x,o,b]),j(()=>{_==="ending"&&T===te.none||_!=="ending"&&C?(k!=="delay"&&(P.current=k),b.set("instantType","delay")):P.current!==null&&(b.set("instantType",P.current),P.current=null)},[_,C,T,k,b]),j(()=>{h&&y==null&&b.set("payload",void 0)},[b,y,h]),bc.useImperativeHandle(l,()=>({unmount:v,close:()=>b.setOpen(!1,ue(te.imperativeAction))}),[v,b]);let O=h||w||!o&&s!=="none";return(0,Rd.jsxs)(Nv.Provider,{value:b,children:[f&&(0,Rd.jsx)(rf,{handle:f,store:b}),O&&(0,Rd.jsx)(wK,{store:b,disabled:o,trackCursorAxis:s}),typeof g=="function"?g({payload:R}):g]})})});function w6(){return Jm.useContext(Ov)}var Jm,Ov,Dv=c(()=>{"use strict";"use client";Jm=a(I(),1),Ov=Jm.createContext(void 0)});function _6(e){let t=Ke(e);return Ee(t)?t:null}var Qm,v6,S6,R6=c(()=>{"use strict";"use client";Ft();Qm=a(I(),1);ct();Ga();ao();Ci();Bi();fe();Me();un();Ao();Dv();qo();vo();cn();ut();ft();Sf();Fl();Lu();v6="data-base-ui-tooltip-trigger";S6=uf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:m,...g}=t,b=xn(!0),h=wf(s)??b;if(!h)throw new Error(je(82));let y=at(m),w=h.useState("isTriggerActive",y),R=h.useState("isOpenedByTrigger",y),v=h.useState("floatingRootContext"),_=Qm.useRef(null),C=u??0,{registerTrigger:k,isMountedByThisTrigger:T}=sf(y,_,h,{payload:l,closeOnClick:f,closeDelay:C}),P=w6(),{activeIdRef:O,delayRef:A,isInstantPhase:U,hasProvider:M}=Zx(v,{open:R}),L=Xa(v);h.useSyncedValue("isInstantPhase",U);let N=h.useState("disabled"),D=d??N,X=Je(D),B=h.useState("trackCursorAxis"),V=h.useState("disableHoverablePopup"),H=Qm.useRef(!1),Y=nt(),$=Qm.useRef(void 0);function Q(){return M&&O.current!=null?0:p??P??600}function F(ce){let xe=_.current;if(!xe||!ce)return!1;let ee=Dn(ce,`[${v6}]`);return ee!==null&&ee!==xe&&de(xe,ee)}function W(ce){let xe=F(ce);return H.current=xe,xe&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,Y.clear()),xe}let Z=My(v,{enabled:!D,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?Vy():null,restMs:Q,delay(){return u==null&&M?{close:Vn(A.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:w,isClosing:()=>h.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),K=Py(v,{enabled:!D}).reference,me=ce=>{let xe=H.current,ee=_6(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&h.select("open")&&h.select("lastOpenChangeReason")===te.triggerHover){h.setOpen(!1,ue(te.triggerHover,ce));return}if(xe&&!ge&&Re&&!X.current&&!h.select("open")&&ae&&$o($.current)){let Xe=()=>{!H.current&&!X.current&&!h.select("open")&&h.setOpen(!0,ue(te.triggerHover,ce,ae))},le=Q();le===0?(Y.clear(),Xe()):Y.start(le,Xe)}},oe=h.useState("appliedTriggerProps",T||B!=="none");return se("button",t,{state:{open:R},ref:[o,k,_],props:[Z,K,oe,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){F(_6(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Y.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,h.set("closeOnClick",f),f&&!h.select("open")&&h.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!h.select("open")&&h.cancelPendingOpen(ce.nativeEvent)},id:y,[Ll]:D?"":void 0,[v6]:D?void 0:""},g],stateAttributesMapping:Da})})});function C6(){let e=eg.useContext(Lv);if(e===void 0)throw new Error(je(70));return e}var eg,Lv,Vv=c(()=>{"use strict";"use client";Ft();eg=a(I(),1),Lv=eg.createContext(void 0)});var k6,Fv,E6,T6=c(()=>{"use strict";"use client";k6=a(I(),1);Bi();Vv();cA();Fv=a(S(),1),E6=k6.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return xn().useState("mounted")||n?(0,Fv.jsx)(Lv.Provider,{value:n,children:(0,Fv.jsx)(aA,{ref:o,...r})}):null})});function xc(){let e=tg.useContext(Hv);if(e===void 0)throw new Error(je(71));return e}var tg,Hv,Cd=c(()=>{"use strict";"use client";Ft();tg=a(I(),1),Hv=tg.createContext(void 0)});var og,P6,I6,A6=c(()=>{"use strict";"use client";og=a(I(),1);Bi();Cd();Cw();Vv();As();kw();P6=a(S(),1),I6=og.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:b=!1,disableAnchorTracking:x=!1,collisionAvoidance:h=wE,style:y,...w}=t,R=xn(),v=C6(),_=R.useState("open"),C=R.useState("mounted"),k=R.useState("trackCursorAxis"),T=R.useState("disableHoverablePopup"),P=R.useState("floatingRootContext"),O=R.useState("instantType"),A=R.useState("transitionStatus"),U=R.useState("adaptiveOrigin"),M=cm({anchor:i,positionMethod:s,floatingRootContext:P,mounted:C,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:b,arrowPadding:g,disableAnchorTracking:x,keepMounted:v,collisionAvoidance:h,adaptiveOrigin:U}),L=og.useMemo(()=>({open:_,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:k!=="none"?"tracking-cursor":O}),[_,M.side,M.align,M.anchorHidden,k,O]),N=dm(t,L,{styles:M.positionerStyles,transitionStatus:A,props:w,refs:[o,R.useStateSetter("positionerElement")],hidden:!C,inert:!_||k==="both"||T});return(0,P6.jsx)(Hv.Provider,{value:M,children:N})})});var N6,M6,O6=c(()=>{"use strict";"use client";N6=a(I(),1);Bi();Cd();fe();_i();Me();lm();qo();un();M6=N6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=xn(),{side:d,align:p}=xc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),g=l.useState("popupProps"),b=l.useState("floatingRootContext"),x=l.useState("disabled"),h=l.useState("closeDelay");Po({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),Ny(b,{enabled:!x,closeDelay:h});let y=l.useStateSetter("popupElement");return se("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:m},ref:[o,l.context.popupRef,y],props:[Wa,g,ic(m),s],stateAttributesMapping:La})})});var D6,L6,V6=c(()=>{"use strict";"use client";D6=a(I(),1);Cd();fe();Me();Bi();L6=D6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=xn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:m}=xc(),g=l.useState("open"),b=l.useState("instantType");return se("div",t,{state:{open:g,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Ln})})});var F6,Bv,H6,B6=c(()=>{"use strict";"use client";F6=a(I(),1);qo();Dv();Bv=a(S(),1),H6=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=F6.useMemo(()=>({open:o,close:n}),[o,n]);return(0,Bv.jsx)(Ov.Provider,{value:o,children:(0,Bv.jsx)(Xx,{delay:i,timeoutMs:r,children:t.children})})}});var j6,z6,U6=c(()=>{"use strict";"use client";j6=a(I(),1);Bi();Cd();Me();KP();z6=j6.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=xn(),p=xc(),f=d.useState("instantType"),{children:u,state:m}=YP({store:d,side:p.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return se("div",t,{state:g,ref:o,props:[l,{children:u}],stateAttributesMapping:qP})})});function W6(){return new kd}var kd,$6=c(()=>{"use strict";Mv();tf();kd=class extends Ua{constructor(){super(g6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Rt={};yt(Rt,{Arrow:()=>L6,Handle:()=>kd,Popup:()=>M6,Portal:()=>E6,Positioner:()=>I6,Provider:()=>H6,Root:()=>x6,Trigger:()=>S6,Viewport:()=>z6,createHandle:()=>W6});var G6=c(()=>{"use strict";y6();R6();T6();A6();O6();V6();B6();U6();$6()});var q6=c(()=>{"use strict"});var rEe,iEe,sEe,aEe,cEe,Y6=c(()=>{"use strict";fe();rEe=E.open,iEe=E.closed,sEe=E.anchorHidden,aEe=E.side,cEe=E.align});var dEe,pEe,uEe,fEe,mEe,gEe,K6=c(()=>{"use strict";fe();dEe=E.open,pEe=E.closed,uEe=E.startingStyle,fEe=E.endingStyle,mEe=E.side,gEe=E.align});var bEe,xEe,yEe,wEe,X6=c(()=>{"use strict";fe();bEe=E.open,xEe=E.closed,yEe=E.side,wEe=E.align});var Z6=c(()=>{"use strict"});var J6=c(()=>{"use strict"});var jn=c(()=>{"use strict";G6();Lu();q6();Y6();K6();X6();Z6();J6()});function go(e){return se(e.defaultTagName??"div",e,e)}var Q6=c(()=>{"use strict";Me()});var e9=c(()=>{"use strict";Q6()});var br=c(()=>{"use strict";Rk();K2();QT();XC();Ow();lP();mP();xP();EP();hI();yI();Vi();_m();NI();gn();a4();c4();Nm();fI();w4();wi();_4();O4();U4();q4();rA();xA();CA();AA();gv();WA();mo();fM();vM();Av();BM();e6();o6();r6();u6();jn();e9();});var Xr=Ze((g5e,t9)=>{"use strict";t9.exports=window.wp.compose});function zv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&TK(document)),e.__wpStyleRuntime}function EK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${jv}]`))if(o.getAttribute(jv)===t)return!0;return!1}function o9(e,t,o){if(!e.head)return;let n=zv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(EK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(jv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function TK(e){let t=zv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)o9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function PK(e,t){let o=zv();o.styles.set(e,t);for(let n of o.documents.keys())o9(n,e,t)}var jv,Uv,n9=c(()=>{"use strict";jv="data-wp-hash";typeof process>"u",PK("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Uv={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var r9,Wv,$v,i9=c(()=>{"use strict";we();r9=a(ye(),1);n9();Wv=a(S(),1),$v=(0,r9.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Wv.jsx)("svg",{className:G(Uv.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Wv.jsx)("path",{className:Uv.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var Gv=c(()=>{"use strict";i9()});function Yv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&AK(document)),e.__wpStyleRuntime}function IK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${qv}]`))if(o.getAttribute(qv)===t)return!0;return!1}function s9(e,t,o){if(!e.head)return;let n=Yv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(IK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(qv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function AK(e){let t=Yv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)s9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function NK(e,t){let o=Yv();o.styles.set(e,t);for(let n of o.documents.keys())s9(n,e,t)}var qv,Do,ng=c(()=>{"use strict";qv="data-wp-hash";typeof process>"u",NK("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Do={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Xv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&OK(document)),e.__wpStyleRuntime}function MK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Kv}]`))if(o.getAttribute(Kv)===t)return!0;return!1}function a9(e,t,o){if(!e.head)return;let n=Xv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Kv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function OK(e){let t=Xv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)a9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function DK(e,t){let o=Xv();o.styles.set(e,t);for(let n of o.documents.keys())a9(n,e,t)}var Kv,ji,Ed=c(()=>{"use strict";Kv="data-wp-hash";typeof process>"u",DK("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ji={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as LK}from"@wordpress/a11y";var rg,c9,ig,l9,d9=c(()=>{"use strict";Ow();we();rg=a(ye(),1),c9=a($e(),1);Gv();ng();Fr();Ed();nr();ig=a(S(),1),l9=(0,rg.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,c9.__)("Loading"),children:p,...f},u){let m=G(Ht.button,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Do.button,Do[`is-${t}`],Do[`is-${o}`],Do[`is-${n}`],l&&Do["is-loading"],r);return(0,rg.useEffect)(()=>{l&&d&&LK(d)},[l,d]),(0,ig.jsxs)(Mw,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,ig.jsx)($v,{className:Do.spinner})]})})});var ne=Ze((M5e,p9)=>{"use strict";p9.exports=window.wp.primitives});var u9,f9,m9,qe,g9=c(()=>{"use strict";u9=a(ye(),1),f9=a(ne(),1),m9=a(S(),1),qe=(0,u9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,m9.jsx)(f9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var zi=c(()=>{"use strict";g9()});var h9,b9,Td,Zv=c(()=>{"use strict";we();h9=a(ye(),1);zi();ng();b9=a(S(),1),Td=(0,h9.forwardRef)(function({className:t,icon:o,...n},r){return(0,b9.jsx)(qe,{ref:r,icon:o,className:G(Do.icon,t),size:24,...n})})});var ho,Jv=c(()=>{"use strict";d9();Zv();Td.displayName="Button.Icon";ho=Object.assign(l9,{Icon:Td})});var sg,Qv,Pd,x9=c(()=>{"use strict";sg=a(ne(),1),Qv=a(S(),1),Pd=(0,Qv.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(sg.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var ag,e1,yc,y9=c(()=>{"use strict";ag=a(ne(),1),e1=a(S(),1),yc=(0,e1.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e1.jsx)(ag.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var cg,t1,Id,w9=c(()=>{"use strict";cg=a(ne(),1),t1=a(S(),1),Id=(0,t1.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(cg.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var lg,o1,n1,v9=c(()=>{"use strict";lg=a(ne(),1),o1=a(S(),1),n1=(0,o1.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o1.jsx)(lg.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var dg,r1,wc,_9=c(()=>{"use strict";dg=a(ne(),1),r1=a(S(),1),wc=(0,r1.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r1.jsx)(dg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var pg,i1,s1,S9=c(()=>{"use strict";pg=a(ne(),1),i1=a(S(),1),s1=(0,i1.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(pg.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Ad,Nd,Md,R9=c(()=>{"use strict";Ad=a(ne(),1),Nd=a(S(),1),Md=(0,Nd.jsxs)(Ad.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nd.jsx)(Ad.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Nd.jsx)(Ad.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ug,a1,c1,C9=c(()=>{"use strict";ug=a(ne(),1),a1=a(S(),1),c1=(0,a1.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a1.jsx)(ug.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var fg,l1,Ui,k9=c(()=>{"use strict";fg=a(ne(),1),l1=a(S(),1),Ui=(0,l1.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l1.jsx)(fg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Od,Dd,d1,E9=c(()=>{"use strict";Od=a(ne(),1),Dd=a(S(),1),d1=(0,Dd.jsxs)(Od.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Dd.jsx)(Od.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Dd.jsx)(Od.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var $s,Gs,mg,T9=c(()=>{"use strict";$s=a(ne(),1),Gs=a(S(),1),mg=(0,Gs.jsxs)($s.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gs.jsx)($s.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Gs.jsx)($s.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Gs.jsx)($s.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Gs.jsx)($s.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var gg,p1,u1,P9=c(()=>{"use strict";gg=a(ne(),1),p1=a(S(),1),u1=(0,p1.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p1.jsx)(gg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var hg,f1,Wi,I9=c(()=>{"use strict";hg=a(ne(),1),f1=a(S(),1),Wi=(0,f1.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f1.jsx)(hg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var bg,m1,Ld,A9=c(()=>{"use strict";bg=a(ne(),1),m1=a(S(),1),Ld=(0,m1.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m1.jsx)(bg.Path,{d:"M7 12L10 15L17 8"})})});var xg,g1,h1,N9=c(()=>{"use strict";xg=a(ne(),1),g1=a(S(),1),h1=(0,g1.jsx)(xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g1.jsx)(xg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var yg,b1,qs,M9=c(()=>{"use strict";yg=a(ne(),1),b1=a(S(),1),qs=(0,b1.jsx)(yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b1.jsx)(yg.Path,{d:"M7 11L12 15L17 11"})})});var wg,x1,y1,O9=c(()=>{"use strict";wg=a(ne(),1),x1=a(S(),1),y1=(0,x1.jsx)(wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x1.jsx)(wg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var vg,w1,Ys,D9=c(()=>{"use strict";vg=a(ne(),1),w1=a(S(),1),Ys=(0,w1.jsx)(vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w1.jsx)(vg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var _g,v1,_1,L9=c(()=>{"use strict";_g=a(ne(),1),v1=a(S(),1),_1=(0,v1.jsx)(_g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v1.jsx)(_g.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Sg,S1,Vd,V9=c(()=>{"use strict";Sg=a(ne(),1),S1=a(S(),1),Vd=(0,S1.jsx)(Sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S1.jsx)(Sg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var Rg,R1,C1,F9=c(()=>{"use strict";Rg=a(ne(),1),R1=a(S(),1),C1=(0,R1.jsx)(Rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R1.jsx)(Rg.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Cg,k1,E1,H9=c(()=>{"use strict";Cg=a(ne(),1),k1=a(S(),1),E1=(0,k1.jsx)(Cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k1.jsx)(Cg.Path,{d:"M5 19L19 5M19 19L5 5"})})});var kg,T1,P1,B9=c(()=>{"use strict";kg=a(ne(),1),T1=a(S(),1),P1=(0,T1.jsx)(kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T1.jsx)(kg.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Eg,I1,Tg,j9=c(()=>{"use strict";Eg=a(ne(),1),I1=a(S(),1),Tg=(0,I1.jsx)(Eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I1.jsx)(Eg.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var vc,_c,A1,z9=c(()=>{"use strict";vc=a(ne(),1),_c=a(S(),1),A1=(0,_c.jsxs)(vc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_c.jsx)(vc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,_c.jsx)(vc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,_c.jsx)(vc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Pg,N1,Zr,U9=c(()=>{"use strict";Pg=a(ne(),1),N1=a(S(),1),Zr=(0,N1.jsx)(Pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N1.jsx)(Pg.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Fd,Hd,Bd,W9=c(()=>{"use strict";Fd=a(ne(),1),Hd=a(S(),1),Bd=(0,Hd.jsxs)(Fd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hd.jsx)(Fd.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Hd.jsx)(Fd.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Ig,M1,Ag,$9=c(()=>{"use strict";Ig=a(ne(),1),M1=a(S(),1),Ag=(0,M1.jsx)(Ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M1.jsx)(Ig.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Ng,O1,D1,G9=c(()=>{"use strict";Ng=a(ne(),1),O1=a(S(),1),D1=(0,O1.jsx)(Ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O1.jsx)(Ng.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Mg,L1,V1,q9=c(()=>{"use strict";Mg=a(ne(),1),L1=a(S(),1),V1=(0,L1.jsx)(Mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,L1.jsx)(Mg.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var jd,zd,Og,Y9=c(()=>{"use strict";jd=a(ne(),1),zd=a(S(),1),Og=(0,zd.jsxs)(jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zd.jsx)(jd.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,zd.jsx)(jd.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Dg,F1,H1,K9=c(()=>{"use strict";Dg=a(ne(),1),F1=a(S(),1),H1=(0,F1.jsx)(Dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F1.jsx)(Dg.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Lg,B1,Jr,X9=c(()=>{"use strict";Lg=a(ne(),1),B1=a(S(),1),Jr=(0,B1.jsx)(Lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B1.jsx)(Lg.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Vg,j1,Sc,Z9=c(()=>{"use strict";Vg=a(ne(),1),j1=a(S(),1),Sc=(0,j1.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,j1.jsx)(Vg.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Ud,Wd,z1,J9=c(()=>{"use strict";Ud=a(ne(),1),Wd=a(S(),1),z1=(0,Wd.jsxs)(Ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wd.jsx)(Ud.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Wd.jsx)(Ud.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var $d,Gd,qd,Q9=c(()=>{"use strict";$d=a(ne(),1),Gd=a(S(),1),qd=(0,Gd.jsxs)($d.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gd.jsx)($d.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Gd.jsx)($d.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Fg,U1,Rc,e8=c(()=>{"use strict";Fg=a(ne(),1),U1=a(S(),1),Rc=(0,U1.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U1.jsx)(Fg.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Hg,W1,Ks,t8=c(()=>{"use strict";Hg=a(ne(),1),W1=a(S(),1),Ks=(0,W1.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W1.jsx)(Hg.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Bg,$1,G1,o8=c(()=>{"use strict";Bg=a(ne(),1),$1=a(S(),1),G1=(0,$1.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$1.jsx)(Bg.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var jg,q1,Y1,n8=c(()=>{"use strict";jg=a(ne(),1),q1=a(S(),1),Y1=(0,q1.jsx)(jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,q1.jsx)(jg.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var zg,K1,X1,r8=c(()=>{"use strict";zg=a(ne(),1),K1=a(S(),1),X1=(0,K1.jsx)(zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,K1.jsx)(zg.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Ug,Z1,Wg,i8=c(()=>{"use strict";Ug=a(ne(),1),Z1=a(S(),1),Wg=(0,Z1.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z1.jsx)(Ug.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var $g,J1,Q1,s8=c(()=>{"use strict";$g=a(ne(),1),J1=a(S(),1),Q1=(0,J1.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J1.jsx)($g.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Yd,Kd,Gg,a8=c(()=>{"use strict";Yd=a(ne(),1),Kd=a(S(),1),Gg=(0,Kd.jsxs)(Yd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kd.jsx)(Yd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Kd.jsx)(Yd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var qg,e0,t0,c8=c(()=>{"use strict";qg=a(ne(),1),e0=a(S(),1),t0=(0,e0.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e0.jsx)(qg.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Yg,o0,Kg,l8=c(()=>{"use strict";Yg=a(ne(),1),o0=a(S(),1),Kg=(0,o0.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(Yg.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Xd,Zd,Xg,d8=c(()=>{"use strict";Xd=a(ne(),1),Zd=a(S(),1),Xg=(0,Zd.jsxs)(Xd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zd.jsx)(Xd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Zd.jsx)(Xd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Zg,n0,Cc,p8=c(()=>{"use strict";Zg=a(ne(),1),n0=a(S(),1),Cc=(0,n0.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(Zg.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Jd,Qd,Jg,u8=c(()=>{"use strict";Jd=a(ne(),1),Qd=a(S(),1),Jg=(0,Qd.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qd.jsx)(Jd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Qd.jsx)(Jd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var ep,tp,kc,f8=c(()=>{"use strict";ep=a(ne(),1),tp=a(S(),1),kc=(0,tp.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tp.jsx)(ep.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,tp.jsx)(ep.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Qg,r0,$i,m8=c(()=>{"use strict";Qg=a(ne(),1),r0=a(S(),1),$i=(0,r0.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(Qg.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var eh,i0,s0,g8=c(()=>{"use strict";eh=a(ne(),1),i0=a(S(),1),s0=(0,i0.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(eh.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var th,a0,c0,h8=c(()=>{"use strict";th=a(ne(),1),a0=a(S(),1),c0=(0,a0.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(th.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var oh,l0,Ec,b8=c(()=>{"use strict";oh=a(ne(),1),l0=a(S(),1),Ec=(0,l0.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l0.jsx)(oh.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var op,np,d0,x8=c(()=>{"use strict";op=a(ne(),1),np=a(S(),1),d0=(0,np.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,np.jsx)(op.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,np.jsx)(op.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var nh,p0,u0,y8=c(()=>{"use strict";nh=a(ne(),1),p0=a(S(),1),u0=(0,p0.jsx)(nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(nh.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var rh,f0,ih,w8=c(()=>{"use strict";rh=a(ne(),1),f0=a(S(),1),ih=(0,f0.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(rh.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var sh,m0,Tc,v8=c(()=>{"use strict";sh=a(ne(),1),m0=a(S(),1),Tc=(0,m0.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(sh.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var ah,g0,ch,_8=c(()=>{"use strict";ah=a(ne(),1),g0=a(S(),1),ch=(0,g0.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(ah.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var lh,h0,Xs,S8=c(()=>{"use strict";lh=a(ne(),1),h0=a(S(),1),Xs=(0,h0.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(lh.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var dh,b0,Qr,R8=c(()=>{"use strict";dh=a(ne(),1),b0=a(S(),1),Qr=(0,b0.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(dh.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var ph,x0,Pc,C8=c(()=>{"use strict";ph=a(ne(),1),x0=a(S(),1),Pc=(0,x0.jsx)(ph.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(ph.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var uh,y0,fh,k8=c(()=>{"use strict";uh=a(ne(),1),y0=a(S(),1),fh=(0,y0.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y0.jsx)(uh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var mh,w0,v0,E8=c(()=>{"use strict";mh=a(ne(),1),w0=a(S(),1),v0=(0,w0.jsx)(mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(mh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var gh,_0,Zs,T8=c(()=>{"use strict";gh=a(ne(),1),_0=a(S(),1),Zs=(0,_0.jsx)(gh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_0.jsx)(gh.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var rp,ip,Ic,P8=c(()=>{"use strict";rp=a(ne(),1),ip=a(S(),1),Ic=(0,ip.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ip.jsx)(rp.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,ip.jsx)(rp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var sp,ap,hh,I8=c(()=>{"use strict";sp=a(ne(),1),ap=a(S(),1),hh=(0,ap.jsxs)(sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ap.jsx)(sp.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,ap.jsx)(sp.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var bh,S0,cp,A8=c(()=>{"use strict";bh=a(ne(),1),S0=a(S(),1),cp=(0,S0.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S0.jsx)(bh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var lp,dp,R0,N8=c(()=>{"use strict";lp=a(ne(),1),dp=a(S(),1),R0=(0,dp.jsxs)(lp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dp.jsx)(lp.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,dp.jsx)(lp.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var pp,up,xh,M8=c(()=>{"use strict";pp=a(ne(),1),up=a(S(),1),xh=(0,up.jsxs)(pp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,up.jsx)(pp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,up.jsx)(pp.Path,{d:"M15 15L11.75 12.25V8"})]})});var yh,C0,Gi,O8=c(()=>{"use strict";yh=a(ne(),1),C0=a(S(),1),Gi=(0,C0.jsx)(yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(yh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var wh,k0,E0,D8=c(()=>{"use strict";wh=a(ne(),1),k0=a(S(),1),E0=(0,k0.jsx)(wh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k0.jsx)(wh.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var fp,mp,T0,L8=c(()=>{"use strict";fp=a(ne(),1),mp=a(S(),1),T0=(0,mp.jsxs)(fp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mp.jsx)(fp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,mp.jsx)(fp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var vh,P0,I0,V8=c(()=>{"use strict";vh=a(ne(),1),P0=a(S(),1),I0=(0,P0.jsx)(vh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P0.jsx)(vh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Ac,Nc,Mc,F8=c(()=>{"use strict";Ac=a(ne(),1),Nc=a(S(),1),Mc=(0,Nc.jsxs)(Ac.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nc.jsx)(Ac.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Nc.jsx)(Ac.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Nc.jsx)(Ac.Path,{d:"M5 19.25H12"})]})});var _h,A0,gp,H8=c(()=>{"use strict";_h=a(ne(),1),A0=a(S(),1),gp=(0,A0.jsx)(_h.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,A0.jsx)(_h.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var B8=c(()=>{"use strict";x9();y9();w9();v9();_9();S9();R9();C9();k9();E9();T9();P9();I9();A9();N9();M9();O9();D9();L9();V9();F9();H9();B9();j9();z9();U9();W9();$9();G9();q9();Y9();K9();X9();Z9();J9();Q9();e8();t8();o8();n8();r8();i8();s8();a8();c8();l8();d8();p8();u8();f8();m8();g8();h8();b8();x8();y8();w8();v8();_8();S8();R8();C8();k8();E8();T8();P8();I8();A8();N8();M8();O8();D8();L8();V8();F8();H8()});var et=c(()=>{"use strict";B8()});function M0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&FK(document)),e.__wpStyleRuntime}function VK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N0}]`))if(o.getAttribute(N0)===t)return!0;return!1}function j8(e,t,o){if(!e.head)return;let n=M0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(VK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function FK(e){let t=M0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)j8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function HK(e,t){let o=M0();o.styles.set(e,t);for(let n of o.documents.keys())j8(n,e,t)}var N0,z8,U8=c(()=>{"use strict";N0="data-wp-hash";typeof process>"u",HK("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");z8={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var W8,Js,$8=c(()=>{"use strict";br();W8=a(ye(),1);U8();Js=(0,W8.forwardRef)(function({render:t,...o},n){return go({render:t,ref:n,props:ot({className:z8["visually-hidden"]},o,{"data-visually-hidden":""})})})});var hp=c(()=>{"use strict";$8()});function G8({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,bp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var bp,Rh,Sh,q8,Y8,K8=c(()=>{"use strict";bp=a(ye(),1),Rh=a($e(),1);hp();Sh=a(S(),1);q8=(0,bp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,Sh.jsx)(Js,{id:t,"aria-hidden":"true",render:(0,Sh.jsx)("span",{ref:n}),children:(0,Rh.sprintf)((0,Rh.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),Y8=(0,bp.forwardRef)(function({className:t,shortcut:o},n){return(0,Sh.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function X8(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Zo.Children.toArray(e),s=(0,Zo.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Zo.isValidElement)(d)&&d.type===o);if(BK&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function O0(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Zo.useId)(),s=(0,Zo.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=X8(e,t),f=d?p??i:void 0,u=l.map((y,w)=>y??`${s}-${w}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),g=0,{Label:b,Description:x,descriptionValidationToken:h}=t;return{contentChildren:Zo.Children.map(e,y=>{if(!(0,Zo.isValidElement)(y))return y;if(y.type===b)return y.props.id===f?y:(0,Zo.cloneElement)(y,{id:f});if(y.type!==x)return y;let w=u[g++];return!h&&y.props.id===w?y:(0,Zo.cloneElement)(y,{id:w,...h&&{validationToken:h}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var Zo,BK,Z8=c(()=>{"use strict";Zo=a(ye(),1),BK=!1});var J8=c(()=>{"use strict";Z8()});function L0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zK(document)),e.__wpStyleRuntime}function jK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${D0}]`))if(o.getAttribute(D0)===t)return!0;return!1}function Q8(e,t,o){if(!e.head)return;let n=L0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(jK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(D0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function zK(e){let t=L0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Q8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function UK(e,t){let o=L0();o.styles.set(e,t);for(let n of o.documents.keys())Q8(n,e,t)}var D0,V0,eO=c(()=>{"use strict";D0="data-wp-hash";typeof process>"u",UK("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');V0={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var tO,ei,oO=c(()=>{"use strict";br();we();tO=a(ye(),1);eO();nr();ei=(0,tO.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return go({render:o,defaultTagName:"span",ref:i,props:ot(r,{className:G(V0.text,Ht.heading,Ht.p,V0[t],n)})})})});var Oc=c(()=>{"use strict";oO()});function Dc(e,t,o){return(0,nO.cloneElement)(e??t,{children:o})}var nO,F0=c(()=>{"use strict";nO=a(ye(),1)});function B0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$K(document)),e.__wpStyleRuntime}function WK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${H0}]`))if(o.getAttribute(H0)===t)return!0;return!1}function rO(e,t,o){if(!e.head)return;let n=B0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(WK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $K(e){let t=B0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)rO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function GK(e,t){let o=B0();o.styles.set(e,t);for(let n of o.documents.keys())rO(n,e,t)}var H0,rt,xr=c(()=>{"use strict";H0="data-wp-hash";typeof process>"u",GK("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');rt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function iO(e="anchor"){switch(e){case"available":return rt["is-width-available"];case"content":return rt["is-width-content"];case"lg":return rt["is-width-lg"];case"md":return rt["is-width-md"];case"sm":return rt["is-width-sm"];case"anchor":return rt["is-width-anchor"];default:return!1}}var sO=c(()=>{"use strict";xr()});function z0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&YK(document)),e.__wpStyleRuntime}function qK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${j0}]`))if(o.getAttribute(j0)===t)return!0;return!1}function aO(e,t,o){if(!e.head)return;let n=z0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function YK(e){let t=z0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)aO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function KK(e,t){let o=z0();o.styles.set(e,t);for(let n of o.documents.keys())aO(n,e,t)}var j0,U0,cO=c(()=>{"use strict";j0="data-wp-hash";typeof process>"u",KK("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");U0={slot:"_9e7887c25dedb459__slot"}});function XK(){return typeof document>"u"?null:document}function ZK(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function W0(e){return e.setAttribute("aria-hidden","false"),e}function JK(e){let t=e.createElement("div");return t.setAttribute(lO,""),U0.slot&&t.classList.add(U0.slot),e.body.appendChild(t),t}function Ch(){if(typeof window>"u"||!ZK()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=XK();if(!e||!e.body)return;if(yr&&yr.ownerDocument===e&&yr.isConnected)return W0(yr);let t=e.querySelector(`[${lO}]`);return t instanceof HTMLDivElement?(yr=W0(t),yr):(yr?.isConnected&&yr.remove(),yr=W0(JK(e)),yr)}var lO,yr,$0=c(()=>{"use strict";cO();lO="data-wp-compat-overlay-slot";yr=null});var dO,pO=c(()=>{"use strict";dO={align:"start",sideOffset:8,collisionPadding:12}});function kh({children:e}){return(0,fO.jsx)(vm,{direction:(0,uO.isRTL)()?"rtl":"ltr",children:e})}var uO,fO,G0=c(()=>{"use strict";_m();uO=a($e(),1),fO=a(S(),1)});function mO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Lc.useRef)(null),i=e??r,[s,l]=(0,Lc.useState)(t??!1),d=n??s;return(0,Lc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var Lc,gO=c(()=>{"use strict";Lc=a(ye(),1)});var hO,bO,xO,yO=c(()=>{"use strict";jn();hO=a(ye(),1);$0();bO=a(S(),1),xO=(0,hO.forwardRef)(function({container:t,...o},n){return(0,bO.jsx)(Rt.Portal,{container:t===void 0?Ch():t,...o,ref:n})})});function Y0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eX(document)),e.__wpStyleRuntime}function QK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${q0}]`))if(o.getAttribute(q0)===t)return!0;return!1}function wO(e,t,o){if(!e.head)return;let n=Y0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(QK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eX(e){let t=Y0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)wO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tX(e,t){let o=Y0();o.styles.set(e,t);for(let n of o.documents.keys())wO(n,e,t)}var q0,Eh,K0=c(()=>{"use strict";q0="data-wp-hash";typeof process>"u",tX("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Eh={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var vO,_O,SO,RO=c(()=>{"use strict";we();jn();vO=a(ye(),1);Fr();K0();_O=a(S(),1),SO=(0,vO.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,_O.jsx)(Rt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:G(co["box-sizing"],Eh.positioner,o)})})});var CO,Th,X0,kO=c(()=>{"use strict";we();jn();CO=a(ye(),1);yO();RO();F0();K0();Th=a(S(),1),X0=(0,CO.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,Th.jsx)(Rt.Popup,{ref:s,className:G(Eh.popup,r),...i,children:n}),d=Dc(o,(0,Th.jsx)(SO,{}),l);return Dc(t,(0,Th.jsx)(xO,{}),d)})});var EO,TO,Z0,PO=c(()=>{"use strict";jn();EO=a(ye(),1),TO=a(S(),1),Z0=(0,EO.forwardRef)(function(t,o){return(0,TO.jsx)(Rt.Trigger,{ref:o,...t})})});function Q0(e){return(0,J0.jsx)(kh,{children:(0,J0.jsx)(Rt.Root,{...e})})}var J0,IO=c(()=>{"use strict";jn();G0();J0=a(S(),1)});var AO=c(()=>{"use strict";kO();PO();IO()});function t_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rX(document)),e.__wpStyleRuntime}function nX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${e_}]`))if(o.getAttribute(e_)===t)return!0;return!1}function NO(e,t,o){if(!e.head)return;let n=t_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(nX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(e_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function rX(e){let t=t_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)NO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function iX(e,t){let o=t_();o.styles.set(e,t);for(let n of o.documents.keys())NO(n,e,t)}var e_,Qs,MO=c(()=>{"use strict";e_="data-wp-hash";typeof process>"u",iX("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Qs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var OO,DO,ea,xp,LO=c(()=>{"use strict";br();we();OO=a(ye(),1),DO=a($e(),1);Fr();Ed();MO();nr();ea=a(S(),1),xp=(0,OO.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return go({render:s,defaultTagName:"a",ref:p,props:ot(d,{className:G(Ht.a,co["box-sizing"],ji["outset-ring--focus-except-active"],o!=="unstyled"&&Qs.link,o!=="unstyled"&&f&&Qs["link-with-icon"],o!=="unstyled"&&Qs[`is-${n}`],o==="unstyled"&&Qs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,ea.jsxs)(ea.Fragment,{children:[f&&o!=="unstyled"?(0,ea.jsx)("span",{className:Qs["link-contents"],children:t}):t,f&&(0,ea.jsx)("span",{className:Qs["link-icon"],role:"img","aria-label":(0,DO.__)("(opens in a new tab)")})]})})})})});var o_=c(()=>{"use strict";LO()});function r_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aX(document)),e.__wpStyleRuntime}function sX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${n_}]`))if(o.getAttribute(n_)===t)return!0;return!1}function VO(e,t,o){if(!e.head)return;let n=r_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(sX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(n_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function aX(e){let t=r_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)VO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function cX(e,t){let o=r_();o.styles.set(e,t);for(let n of o.documents.keys())VO(n,e,t)}var n_,FO,HO=c(()=>{"use strict";n_="data-wp-hash";typeof process>"u",cX("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");FO={stack:"_8e8e79c1a2eec43b__stack"}});var BO,lX,yn,jO=c(()=>{"use strict";br();BO=a(ye(),1);HO();lX={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},yn=(0,BO.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&lX[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return go({render:s,ref:d,props:ot(l,{style:p,className:FO.stack})})})});var Ph=c(()=>{"use strict";jO()});function s_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pX(document)),e.__wpStyleRuntime}function dX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${i_}]`))if(o.getAttribute(i_)===t)return!0;return!1}function zO(e,t,o){if(!e.head)return;let n=s_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(dX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(i_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function pX(e){let t=s_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)zO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function uX(e,t){let o=s_();o.styles.set(e,t);for(let n of o.documents.keys())zO(n,e,t)}var i_,a_,UO=c(()=>{"use strict";i_="data-wp-hash";typeof process>"u",uX("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");a_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var WO,wn,Ue,$O=c(()=>{"use strict";we();WO=a(ye(),1);Jv();zi();AO();K8();UO();wn=a(S(),1),Ue=(0,WO.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...m},g){let b=G(a_["icon-button"],o),{descriptionId:x,targetProps:h}=G8({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,wn.jsxs)(Q0,{children:[(0,wn.jsxs)(Z0,{ref:g,...h,disabled:r&&!i,render:(0,wn.jsx)(ho,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,wn.jsx)(qe,{icon:s,size:24,className:a_.icon}),d&&x&&(0,wn.jsx)(q8,{descriptionId:x,shortcut:d})]}),(0,wn.jsxs)(X0,{positioner:p,children:[t,d&&(0,wn.jsxs)(wn.Fragment,{children:[" ",(0,wn.jsx)(Y8,{shortcut:d})]})]})]})})});var c_=c(()=>{"use strict";$O()});function d_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mX(document)),e.__wpStyleRuntime}function fX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${l_}]`))if(o.getAttribute(l_)===t)return!0;return!1}function GO(e,t,o){if(!e.head)return;let n=d_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(fX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(l_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function mX(e){let t=d_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)GO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gX(e,t){let o=d_();o.styles.set(e,t);for(let n of o.documents.keys())GO(n,e,t)}var l_,qO,YO=c(()=>{"use strict";l_="data-wp-hash";typeof process>"u",gX("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");qO={"button-link":"_536f317cc24e88ad__button-link"}});var KO,XO,ZO,JO=c(()=>{"use strict";we();KO=a(ye(),1);o_();ng();YO();XO=a(S(),1),ZO=(0,KO.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,XO.jsx)(xp,{ref:l,variant:"unstyled",className:G(qO["button-link"],o!=="unstyled"&&Do.button,Do[`is-${t}`],Do[`is-${o}`],Do[`is-${n}`],r),...s,children:i})})});var QO,e7,p_,t7=c(()=>{"use strict";QO=a(ye(),1);Zv();e7=a(S(),1),p_=(0,QO.forwardRef)(function(t,o){return(0,e7.jsx)(Td,{ref:o,...t})})});var x4e,o7=c(()=>{"use strict";JO();t7();p_.displayName="ButtonLink.Icon";x4e=Object.assign(ZO,{Icon:p_})});function f_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bX(document)),e.__wpStyleRuntime}function hX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${u_}]`))if(o.getAttribute(u_)===t)return!0;return!1}function n7(e,t,o){if(!e.head)return;let n=f_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(u_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bX(e){let t=f_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)n7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xX(e,t){let o=f_();o.styles.set(e,t);for(let n of o.documents.keys())n7(n,e,t)}var u_,Vc,r7=c(()=>{"use strict";u_="data-wp-hash";typeof process>"u",xX("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Vc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var i7,ta,m_,s7=c(()=>{"use strict";we();i7=a(ye(),1);et();r7();Oc();zi();nr();ta=a(S(),1),m_=(0,i7.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,ta.jsxs)(ei,{ref:l,className:G(Vc.badge,Vc[`is-${t}-intent`],o),...s,render:r?(0,ta.jsx)(r.popover.Trigger,{className:G(Vc["infotip-trigger"],Ht.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,ta.jsx)("span",{className:Vc.label,children:n}),r&&(0,ta.jsx)(qe,{icon:qd,size:16,"aria-hidden":"true",className:Vc["infotip-icon"]})]});return r?(0,ta.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var a7=c(()=>{"use strict";s7()});var c7=c(()=>{"use strict"});function h_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wX(document)),e.__wpStyleRuntime}function yX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${g_}]`))if(o.getAttribute(g_)===t)return!0;return!1}function l7(e,t,o){if(!e.head)return;let n=h_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(yX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(g_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function wX(e){let t=h_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)l7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function vX(e,t){let o=h_();o.styles.set(e,t);for(let n of o.documents.keys())l7(n,e,t)}var g_,b_,d7=c(()=>{"use strict";g_="data-wp-hash";typeof process>"u",vX("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");b_={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function y_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&SX(document)),e.__wpStyleRuntime}function _X(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${x_}]`))if(o.getAttribute(x_)===t)return!0;return!1}function p7(e,t,o){if(!e.head)return;let n=y_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(_X(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(x_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function SX(e){let t=y_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)p7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function RX(e,t){let o=y_();o.styles.set(e,t);for(let n of o.documents.keys())p7(n,e,t)}var x_,wr,w_=c(()=>{"use strict";x_="data-wp-hash";typeof process>"u",RX("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');wr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var yp,wp,u7,f7=c(()=>{"use strict";we();yp=a(ye(),1);nr();Fr();w_();wp=a(S(),1),u7=(0,yp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,wp.jsxs)("div",{ref:p,className:G(Ht.div,co["box-sizing"],wr["input-layout"],wr[`is-size-${r}`],n&&wr["is-disabled"],i&&wr["is-borderless"],t),...d,children:[yp.Children.count(s)>0&&(0,wp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,yp.Children.count(l)>0&&(0,wp.jsx)("div",{className:wr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var m7,g7,v_,h7=c(()=>{"use strict";we();m7=a(ye(),1);w_();g7=a(S(),1),v_=(0,m7.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,g7.jsx)("div",{ref:r,className:G(wr["input-layout-slot"],wr[`is-padding-${t}`],o),...n})});v_.displayName="InputLayout.Slot"});var zn,Fc=c(()=>{"use strict";f7();h7();zn=Object.assign(u7,{Slot:v_})});function b7(e){return e==null?"":String(e)}function x7(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,Hc.useRef)(null),[p,f]=(0,Hc.useState)(()=>b7(n));(0,Hc.useEffect)(()=>{let g=d.current;if(!l||!g)return;f(g.value);let b=h=>{h.target===g.form&&setTimeout(()=>f(g.value))},{ownerDocument:x}=g;return x.addEventListener("reset",b),()=>x.removeEventListener("reset",b)},[l]);let u=(g,b)=>{l&&f(g),i?.(g,b)},m=l?p:b7(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var Hc,y7=c(()=>{"use strict";Hc=a(ye(),1)});var w7,v7,__,qi,_7=c(()=>{"use strict";Nm();we();w7=a(Xr(),1),v7=a(ye(),1);nr();Ed();d7();Fc();y7();__=a(S(),1),qi=(0,v7.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=x7({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,w7.useMergeRefs)([p,f]);return(0,__.jsx)(zn,{className:G(b_.layout,ji["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,__.jsx)(xd,{ref:m,className:G(Ht.input,b_.input),...u,...d})})})});var Ih=c(()=>{"use strict";_7()});function R_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kX(document)),e.__wpStyleRuntime}function CX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${S_}]`))if(o.getAttribute(S_)===t)return!0;return!1}function S7(e,t,o){if(!e.head)return;let n=R_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(CX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(S_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kX(e){let t=R_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)S7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function EX(e,t){let o=R_();o.styles.set(e,t);for(let n of o.documents.keys())S7(n,e,t)}var S_,R7,C7=c(()=>{"use strict";S_="data-wp-hash";typeof process>"u",EX("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");R7={"search-icon":"c77daded24059704__search-icon"}});function k_(){return(0,C_.jsx)(zn.Slot,{padding:"minimal",children:(0,C_.jsx)(qe,{icon:Xs,className:R7["search-icon"]})})}var C_,k7=c(()=>{"use strict";et();zi();Fc();C7();C_=a(S(),1)});var E7=c(()=>{"use strict";k7()});function T_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&PX(document)),e.__wpStyleRuntime}function TX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${E_}]`))if(o.getAttribute(E_)===t)return!0;return!1}function T7(e,t,o){if(!e.head)return;let n=T_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(TX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(E_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function PX(e){let t=T_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)T7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function IX(e,t){let o=T_();o.styles.set(e,t);for(let n of o.documents.keys())T7(n,e,t)}var E_,oa,P7=c(()=>{"use strict";E_="data-wp-hash";typeof process>"u",IX("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");oa={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var I7,P_,AX,A7,N7=c(()=>{"use strict";we();gn();I7=a(ye(),1);Fr();Ph();P_=a(S(),1),AX=e=>(0,P_.jsx)(yn,{...e,direction:"column",gap:"sm"}),A7=(0,I7.forwardRef)(function({className:t,render:o=AX,...n},r){return(0,P_.jsx)(St.Root,{ref:r,className:G(co["box-sizing"],t),render:o,...n})})});var M7,O7,D7,L7=c(()=>{"use strict";gn();M7=a(ye(),1),O7=a(S(),1),D7=(0,M7.forwardRef)(function(t,o){return(0,O7.jsx)(St.Item,{ref:o,...t})})});function A_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&MX(document)),e.__wpStyleRuntime}function NX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${I_}]`))if(o.getAttribute(I_)===t)return!0;return!1}function V7(e,t,o){if(!e.head)return;let n=A_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(NX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function MX(e){let t=A_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function OX(e,t){let o=A_();o.styles.set(e,t);for(let n of o.documents.keys())V7(n,e,t)}var I_,vr,vp=c(()=>{"use strict";I_="data-wp-hash";typeof process>"u",OX("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');vr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var F7,N_,H7,B7=c(()=>{"use strict";we();gn();F7=a(ye(),1);vp();hp();N_=a(S(),1),H7=(0,F7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,N_.jsx)(St.Label,{ref:i,className:G(vr.label,n&&vr[`is-${n}`],t),...r});return o?(0,N_.jsx)(Js,{render:s}):s})});var j7,z7,U7,W7=c(()=>{"use strict";we();gn();j7=a(ye(),1);nr();vp();z7=a(S(),1),U7=(0,j7.forwardRef)(function({className:t,...o},n){return(0,z7.jsx)(St.Description,{ref:n,className:G(Ht.p,vr.description,t),...o})})});var $7,G7,Yi,q7,Y7=c(()=>{"use strict";we();gn();$7=a(ye(),1),G7=a($e(),1);vp();hp();Yi=a(S(),1),q7=(0,$7.forwardRef)(function({className:t,...o},n){return(0,Yi.jsxs)(Yi.Fragment,{children:[(0,Yi.jsx)(Js,{render:(0,Yi.jsx)(St.Description,{}),children:(0,G7.__)("More details follow the field.")}),(0,Yi.jsx)("div",{ref:n,className:G(vr.description,t),...o})]})})});var K7,X7,Z7,J7=c(()=>{"use strict";gn();K7=a(ye(),1),X7=a(S(),1),Z7=(0,K7.forwardRef)(function(t,o){return(0,X7.jsx)(St.Control,{ref:o,...t})})});var Q7,M_,eD=c(()=>{"use strict";br();we();Q7=a(ye(),1);vp();M_=(0,Q7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return go({defaultTagName:"span",render:o,ref:i,props:ot(r,{className:G(vr.label,n&&vr[`is-${n}`],t)})})});M_.displayName="Field.VisualLabel"});var Ct={};yt(Ct,{Control:()=>Z7,Description:()=>U7,Details:()=>q7,Item:()=>D7,Label:()=>H7,Root:()=>A7,VisualLabel:()=>M_});var tD=c(()=>{"use strict";N7();L7();B7();W7();Y7();J7();eD()});var oD,nD,_p,O_=c(()=>{"use strict";mo();we();oD=a(ye(),1);xr();nD=a(S(),1),_p=(0,oD.forwardRef)(function({className:t,children:o,...n},r){return(0,nD.jsx)(ze.Group,{className:G(rt.group,t),ref:r,...n,children:o})})});var rD,D_,Sp,L_=c(()=>{"use strict";mo();we();rD=a(ye(),1);Oc();xr();D_=a(S(),1),Sp=(0,rD.forwardRef)(function({className:t,children:o,...n},r){return(0,D_.jsx)(ei,{variant:"heading-sm",className:G(rt["group-label"],t),render:(0,D_.jsx)(ze.GroupLabel,{ref:r,...n}),children:o})})});var iD,sD,aD,na,Ah=c(()=>{"use strict";we();iD=a(ye(),1);Oc();xr();sD=a(S(),1),aD=Symbol(),na=(0,iD.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,sD.jsx)(ei,{ref:o,variant:"body-sm",className:G(rt["item-description"],n),...i})})});var cD,V_,ra,Nh=c(()=>{"use strict";mo();we();cD=a(ye(),1);Oc();xr();V_=a(S(),1),ra=(0,cD.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,V_.jsx)(ei,{ref:i,variant:"body-md",render:(0,V_.jsx)(ze.ItemText,{render:n}),className:G(rt["item-label"],o),...r,children:t})})});var lD,Bc,DX,dD,pD=c(()=>{"use strict";mo();we();lD=a(ye(),1);et();J8();nr();xr();Fr();zi();Ah();Nh();Bc=a(S(),1),DX={Label:ra,Description:na,descriptionValidationToken:aD,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},dD=(0,lD.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=O0(r,DX,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Bc.jsxs)(ze.Item,{className:G(Ht.div,co["box-sizing"],rt.item,n==="small"&&rt["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,Bc.jsx)("span",{className:rt["item-icon"],children:(0,Bc.jsx)(qe,{icon:Ld,className:rt["item-indicator-icon"],size:20})}),(0,Bc.jsx)("div",{className:rt["item-text"],children:f})]})})});var uD,fD,Mh,F_=c(()=>{"use strict";mo();uD=a(ye(),1);$0();fD=a(S(),1),Mh=(0,uD.forwardRef)(function({container:t,...o},n){return(0,fD.jsx)(ze.Portal,{container:t===void 0?Ch():t,...o,ref:n})})});function B_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&VX(document)),e.__wpStyleRuntime}function LX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${H_}]`))if(o.getAttribute(H_)===t)return!0;return!1}function mD(e,t,o){if(!e.head)return;let n=B_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function VX(e){let t=B_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)mD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FX(e,t){let o=B_();o.styles.set(e,t);for(let n of o.documents.keys())mD(n,e,t)}var H_,Oh,j_=c(()=>{"use strict";H_="data-wp-hash";typeof process>"u",FX("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Oh={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var gD,hD,Dh,z_=c(()=>{"use strict";we();mo();gD=a(ye(),1);Fr();xr();j_();pO();hD=a(S(),1),Dh=(0,gD.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,hD.jsx)(ze.Positioner,{...dO,...n,alignItemWithTrigger:o,ref:r,className:G(co["box-sizing"],Oh.positioner,o&&rt["is-align-item-with-trigger"],t)})})});var bD,Rp,xD,yD=c(()=>{"use strict";mo();we();bD=a(ye(),1);F_();z_();F0();xr();sO();j_();Rp=a(S(),1),xD=(0,bD.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Rp.jsx)(ze.Popup,{ref:l,className:G(rt.popup,iO(r),t),...s,children:(0,Rp.jsx)(ze.List,{className:G(rt["list-chrome"],rt["list-scroller"],Oh.list),children:i})}),p=Dc(n,(0,Rp.jsx)(Dh,{}),d);return Dc(o,(0,Rp.jsx)(Mh,{}),p)})});function wD(e){let t=mO(e);return(0,U_.jsx)(kh,{children:(0,U_.jsx)(ze.Root,{...e,...t})})}var U_,vD=c(()=>{"use strict";mo();G0();gO();U_=a(S(),1)});var _D,SD,Lh,W_=c(()=>{"use strict";mo();we();_D=a(ye(),1);xr();SD=a(S(),1),Lh=(0,_D.forwardRef)(function({className:t,orientation:o,...n},r){return(0,SD.jsx)(ze.Separator,{ref:r,className:G(rt.separator,t),...n})})});var RD,CD,jc,kD,ED=c(()=>{"use strict";mo();we();RD=a(ye(),1);et();CD=a($e(),1);Ed();P7();Fc();zi();jc=a(S(),1),kD=(0,RD.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,CD.__)("Select"),...s},l){return(0,jc.jsx)(zn,{className:G(ji["outset-ring--focus-within-except-active"],oa["trigger-wrapper"],n==="minimal"&&oa["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,jc.jsxs)(ze.Trigger,{...s,className:G(oa.trigger,n==="minimal"&&oa["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,jc.jsx)(ze.Value,{placeholder:i,className:oa["trigger-value"],children:r}),(0,jc.jsx)(qe,{className:oa["trigger-caret"],icon:qs,size:18})]})})})});var Un={};yt(Un,{Group:()=>_p,GroupLabel:()=>Sp,Item:()=>dD,ItemDescription:()=>na,ItemLabel:()=>ra,Popup:()=>xD,Portal:()=>Mh,Positioner:()=>Dh,Root:()=>wD,Separator:()=>Lh,Trigger:()=>kD});var TD=c(()=>{"use strict";O_();L_();pD();Ah();Nh();yD();F_();z_();vD();W_();ED()});function G_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BX(document)),e.__wpStyleRuntime}function HX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${$_}]`))if(o.getAttribute($_)===t)return!0;return!1}function PD(e,t,o){if(!e.head)return;let n=G_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BX(e){let t=G_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)PD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jX(e,t){let o=G_();o.styles.set(e,t);for(let n of o.documents.keys())PD(n,e,t)}var $_,q_,ID=c(()=>{"use strict";$_="data-wp-hash";typeof process>"u",jX("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");q_={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function zX(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Fh,zc,Vh,Cp,Hh,AD=c(()=>{"use strict";we();Fh=a(Xr(),1),zc=a(ye(),1),Vh=a($e(),1);et();c_();Ih();Fc();E7();ID();Cp=a(S(),1);Hh=(0,zc.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Vh.__)("Search"),autoComplete:r="off",...i},s){let l=(0,zc.useRef)(null),d=(0,Fh.useMergeRefs)([l,s]),[p,f]=(0,zc.useState)(!1);(0,Fh.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),zX(m))};return(0,Cp.jsx)(qi,{ref:d,type:"search",className:G(q_["search-input"],t),"aria-label":o??(p?void 0:(0,Vh.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,Cp.jsx)(k_,{}),suffix:(0,Cp.jsx)(zn.Slot,{padding:"minimal",className:q_["clear-slot"],children:(0,Cp.jsx)(Ue,{icon:C1,label:(0,Vh.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var ND=c(()=>{"use strict";AD()});function K_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&WX(document)),e.__wpStyleRuntime}function UX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Y_}]`))if(o.getAttribute(Y_)===t)return!0;return!1}function MD(e,t,o){if(!e.head)return;let n=K_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(UX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function WX(e){let t=K_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function $X(e,t){let o=K_();o.styles.set(e,t);for(let n of o.documents.keys())MD(n,e,t)}var Y_,Ki,OD=c(()=>{"use strict";Y_="data-wp-hash";typeof process>"u",$X("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');Ki={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var DD,ia,ti,GX,qX,Bh,LD=c(()=>{"use strict";Av();we();DD=a(ye(),1),ia=a(ne(),1);Fr();OD();ti=a(S(),1),GX=(0,ti.jsx)(ia.SVG,{className:G(Ki.label,Ki["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ti.jsx)(ia.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),qX=(0,ti.jsx)(ia.SVG,{className:G(Ki.label,Ki["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ti.jsx)(ia.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Bh=(0,DD.forwardRef)(function({className:t,...o},n){return(0,ti.jsxs)(Sd.Root,{ref:n,className:G(co["box-sizing"],Ki.root,t),...o,children:[(0,ti.jsxs)("span",{className:Ki.labels,children:[GX,qX]}),(0,ti.jsx)(Sd.Thumb,{className:Ki.thumb})]})})});var VD=c(()=>{"use strict";LD()});function Z_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KX(document)),e.__wpStyleRuntime}function YX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${X_}]`))if(o.getAttribute(X_)===t)return!0;return!1}function FD(e,t,o){if(!e.head)return;let n=Z_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KX(e){let t=Z_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)FD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XX(e,t){let o=Z_();o.styles.set(e,t);for(let n of o.documents.keys())FD(n,e,t)}var X_,J_,HD=c(()=>{"use strict";X_="data-wp-hash";typeof process>"u",XX("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");J_={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var eS,Q_,ZX,jh,BD=c(()=>{"use strict";br();we();eS=a(ye(),1);HD();Ih();nr();Q_=a(S(),1),ZX=(0,eS.forwardRef)(function({render:t,...o},n){return go({render:t,defaultTagName:"textarea",ref:n,props:o})}),jh=(0,eS.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,Q_.jsx)(qi,{ref:f,className:G(J_.wrapper,t),style:l,render:(0,Q_.jsx)(ZX,{className:G(Ht.textarea,J_.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var jD=c(()=>{"use strict";BD()});var Xi=c(()=>{"use strict";tD();Ih();Fc();TD();ND();VD();jD()});var zD=c(()=>{"use strict"});function oS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&QX(document)),e.__wpStyleRuntime}function JX(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${tS}]`))if(o.getAttribute(tS)===t)return!0;return!1}function UD(e,t,o){if(!e.head)return;let n=oS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function QX(e){let t=oS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function eZ(e,t){let o=oS();o.styles.set(e,t);for(let n of o.documents.keys())UD(n,e,t)}var tS,WD,$D=c(()=>{"use strict";tS="data-wp-hash";typeof process>"u",eZ("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");WD={root:"df5861c8fb684609__root"}});var GD,sa,kp,qD=c(()=>{"use strict";we();GD=a(ye(),1);Xi();$D();sa=a(S(),1),kp=(0,GD.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,sa.jsxs)(Ct.Root,{className:G(WD.root,t),children:[(0,sa.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,sa.jsx)(qi,{ref:l,...s}),n&&(0,sa.jsx)(Ct.Description,{children:n}),r&&(0,sa.jsx)(Ct.Details,{children:r})]})})});var YD=c(()=>{"use strict";qD()});var KD=c(()=>{"use strict"});var XD,ZD,Ep,nS=c(()=>{"use strict";XD=a(ye(),1);Xi();ZD=a(S(),1),Ep=(0,XD.forwardRef)(function(t,o){return(0,ZD.jsx)(Un.Item,{ref:o,...t})})});var JD,QD,Tp,rS=c(()=>{"use strict";JD=a(ye(),1);Xi();QD=a(S(),1),Tp=(0,JD.forwardRef)(function(t,o){return(0,QD.jsx)(Un.Trigger,{ref:o,...t})})});var eL,vn,tZ,tL,oL=c(()=>{"use strict";br();eL=a(ye(),1);Xi();nS();rS();vn=a(S(),1),tZ=(0,vn.jsx)(Tp,{}),tL=(0,eL.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...m},g){let b=go({render:u??tZ,ref:g,props:{placeholder:d,size:f}});return(0,vn.jsxs)(Ct.Root,{className:t,children:[(0,vn.jsx)(Ct.Label,{hideFromVision:l,children:r}),(0,vn.jsxs)(Un.Root,{items:n,...m,children:[b,(0,vn.jsx)(Un.Popup,{width:p,children:o!==void 0?o:n?.map(x=>(0,vn.jsxs)(Ep,{value:x,label:x.label,disabled:x.disabled,children:[(0,vn.jsx)(Un.ItemLabel,{children:x.label}),x.description?(0,vn.jsx)(Un.ItemDescription,{children:x.description}):null]},x.value??"null"))})]}),i&&(0,vn.jsx)(Ct.Description,{children:i}),s&&(0,vn.jsx)(Ct.Details,{children:s})]})})});var nL,rL=c(()=>{"use strict";oL();O_();L_();Ah();Nh();W_();nS();rS();Tp.displayName="SelectControl.Trigger";_p.displayName="SelectControl.Group";Sp.displayName="SelectControl.GroupLabel";Ep.displayName="SelectControl.Item";ra.displayName="SelectControl.ItemLabel";na.displayName="SelectControl.ItemDescription";nL=Object.assign(tL,{Trigger:Tp,Group:_p,GroupLabel:Sp,Item:Ep,ItemLabel:ra,ItemDescription:na,Separator:Lh})});function sS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nZ(document)),e.__wpStyleRuntime}function oZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${iS}]`))if(o.getAttribute(iS)===t)return!0;return!1}function iL(e,t,o){if(!e.head)return;let n=sS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(iS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nZ(e){let t=sS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)iL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rZ(e,t){let o=sS();o.styles.set(e,t);for(let n of o.documents.keys())iL(n,e,t)}var iS,Pp,sL=c(()=>{"use strict";iS="data-wp-hash";typeof process>"u",rZ("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Pp={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var zh,_n,iZ,sZ,aS,aL=c(()=>{"use strict";we();zh=a(ye(),1);Xi();Ph();sL();_n=a(S(),1),iZ=(0,_n.jsx)(yn,{gap:"sm",align:"start"}),sZ=({isStack:e,...t})=>e?(0,_n.jsx)(yn,{direction:"column",gap:"xs",...t}):(0,_n.jsx)(zh.Fragment,{...t}),aS=(0,zh.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,_n.jsxs)(Ct.Root,{name:s,className:G(Pp.root,i),render:iZ,children:[(0,_n.jsx)("div",{className:Pp["switch-wrapper"],children:(0,_n.jsx)(Bh,{ref:d,className:Pp.switch,...l})}),(0,_n.jsxs)(sZ,{isStack:p,children:[(0,_n.jsx)(Ct.Label,{variant:"plain",hideFromVision:r,className:Pp.label,children:t}),o&&(0,_n.jsx)(Ct.Description,{children:o}),n&&(0,_n.jsx)(Ct.Details,{children:n})]})]})})});var cL=c(()=>{"use strict";aL()});var lL,aa,cS,dL=c(()=>{"use strict";lL=a(ye(),1);Xi();aa=a(S(),1),cS=(0,lL.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,aa.jsxs)(Ct.Root,{className:t,children:[(0,aa.jsx)(Ct.Label,{hideFromVision:i,children:o}),(0,aa.jsx)(jh,{ref:l,...s}),n&&(0,aa.jsx)(Ct.Description,{children:n}),r&&(0,aa.jsx)(Ct.Details,{children:r})]})})});var pL=c(()=>{"use strict";dL()});var uL=c(()=>{"use strict"});var fL=c(()=>{"use strict"});var mL=c(()=>{"use strict";uL();fL()});var gL=c(()=>{"use strict";Xi();zD();YD();KD();rL();cL();pL();mL()});var hL=c(()=>{"use strict"});var wt=c(()=>{"use strict";a7();Jv();o7();c7();gL();zi();c_();o_();hL();Gv();Ph();Oc();hp()});var Nt=Ze((c9e,bL)=>{"use strict";bL.exports=window.wp.components});var Uh=Ze((l9e,xL)=>{"use strict";xL.exports=window.wp.commands});var Uc=Ze((d9e,yL)=>{"use strict";yL.exports=window.wp.notices});var lS=Ze((p9e,wL)=>{"use strict";wL.exports=window.wp.plugins});var vL,Wc,Wh=c(()=>{"use strict";vL=a(I(),1),Wc=(0,vL.createContext)({})});function SL({title:e,...t}){let o=(0,_L.useMemo)(()=>({title:e}),[e]);return(0,dS.jsx)(fo.Root,{...t,children:(0,dS.jsx)(Wc.Provider,{value:o,children:t.children})})}var _L,dS,RL=c(()=>{"use strict";Vi();_L=a(I(),1);Wh();dS=a(S(),1)});var CL,EL,kL,TL=c(()=>{"use strict";CL=a(I(),1);Vi();EL=a(S(),1),kL=(0,CL.forwardRef)(function(t,o){return(0,EL.jsx)(fo.Trigger,{ref:o,...t})})});var _r,Ip=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}_r={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var $h,Ap,PL,IL=c(()=>{"use strict";$h=a(I(),1);we();Vi();Ip();Wh();Ap=a(S(),1),PL=(0,$h.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,$h.useContext)(Wc);return(0,Ap.jsxs)(fo.Portal,{children:[(0,Ap.jsx)(fo.Backdrop,{className:_r.backdrop}),(0,Ap.jsx)(fo.Popup,{ref:i,className:G(_r.popup,t,o&&_r[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var AL,ML,NL,OL=c(()=>{"use strict";AL=a(I(),1);we();Ip();ML=a(S(),1),NL=(0,AL.forwardRef)(function({className:t,...o},n){return(0,ML.jsx)("div",{ref:n,className:G(_r.header,t),...o})})});var Gh,LL,DL,VL=c(()=>{"use strict";Gh=a(I(),1);Vi();Ip();Wh();LL=a(S(),1),DL=(0,Gh.forwardRef)(function(t,o){let{title:n}=(0,Gh.useContext)(Wc);return(0,LL.jsx)(fo.Title,{ref:o,className:_r.heading,...t,children:n})})});var FL,HL,pS,BL,jL=c(()=>{"use strict";FL=a(I(),1);Vi();et();HL=a($e(),1);wt();pS=a(S(),1),BL=(0,FL.forwardRef)(function(t,o){return(0,pS.jsx)(fo.Close,{ref:o,render:(0,pS.jsx)(Ue,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:E1,label:(0,HL.__)("Close","wpds")})})})});var zL,uS,UL,WL=c(()=>{"use strict";zL=a(I(),1);Vi();wt();uS=a(S(),1),UL=(0,zL.forwardRef)(function({render:t,...o},n){return(0,uS.jsx)(fo.Close,{ref:n,render:(0,uS.jsx)(ho,{render:t}),...o})})});var $L,qL,GL,YL=c(()=>{"use strict";$L=a(I(),1);we();Ip();qL=a(S(),1),GL=(0,$L.forwardRef)(function({className:t,children:o,...n},r){return(0,qL.jsx)("div",{ref:r,className:G(_r.footer,t),...n,children:o})})});var oi={};yt(oi,{Action:()=>UL,CloseIcon:()=>BL,Footer:()=>GL,Header:()=>NL,Heading:()=>DL,Popup:()=>PL,Root:()=>SL,Trigger:()=>kL});var KL=c(()=>{"use strict";RL();TL();IL();OL();VL();jL();WL();YL()});var XL=c(()=>{"use strict"});var Sr,$c=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Sr={"box-sizing":"kgxacW-box-sizing"}});var qh,fS=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}qh={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var ZL=c(()=>{"use strict"});var ni,mS=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ni={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var JL,QL=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}JL={input:"d-Zr1W-input"}});var ri,gS=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ri={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function t3(){return(0,Yh.useContext)(e3)}function hS({type:e,children:t}){return t==null?null:(0,o3.jsx)(e3.Provider,{value:e,children:t})}var Yh,o3,e3,bS=c(()=>{"use strict";Yh=a(I(),1),o3=a(S(),1),e3=(0,Yh.createContext)(null)});var n3,Np,r3,i3=c(()=>{"use strict";we();n3=a(I(),1);$c();gS();bS();Np=a(S(),1),r3=(0,n3.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Np.jsxs)("div",{ref:p,className:G(Sr["box-sizing"],ri["input-layout"],ri[`is-size-${r}`],n&&ri["is-disabled"],i&&ri["is-borderless"],t),...d,children:[(0,Np.jsx)(hS,{type:"prefix",children:s}),o,(0,Np.jsx)(hS,{type:"suffix",children:l})]})})});var s3,a3,xS,c3=c(()=>{"use strict";we();s3=a(I(),1);gS();bS();a3=a(S(),1),xS=(0,s3.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=t3(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,a3.jsx)("div",{ref:i,className:G(ri["input-layout-slot"],ri[`is-${l}`],o!=="default"&&ri[`is-padding-${o}`],n),...r})});xS.displayName="InputLayout.Slot"});var Kh,Xh=c(()=>{"use strict";i3();c3();Kh=Object.assign(r3,{Slot:xS})});var l3,yS,wS,d3=c(()=>{"use strict";Nm();we();l3=a(I(),1);fS();QL();Xh();yS=a(S(),1),wS=(0,l3.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,yS.jsx)(Kh,{className:G(qh["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,yS.jsx)(xd,{ref:l,className:JL.input,...s})})})});var vS=c(()=>{"use strict";d3()});var p3,u3=c(()=>{"use strict";p3=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Zi,f3=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zi={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var m3=c(()=>{"use strict"});var Zh,g3=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Zh={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var h3,lZ,Co,b3=c(()=>{"use strict";h3=a(I(),1);br();we();g3();lZ=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Co=(0,h3.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=G(Zh.stack,Zh[`is-direction-${t}`],Zh[`is-${i}`]),f={"--wp-ui-stack-gap":lZ(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return go({render:s,ref:d,props:ot({style:f,className:p},l)})})});var _S=c(()=>{"use strict";b3()});var x3,SS,dZ,y3,w3=c(()=>{"use strict";we();gn();x3=a(I(),1);$c();_S();SS=a(S(),1),dZ=e=>(0,SS.jsx)(Co,{...e,direction:"column",gap:2}),y3=(0,x3.forwardRef)(function({className:t,render:o=dZ,...n},r){return(0,SS.jsx)(St.Root,{ref:r,className:G(Sr["box-sizing"],t),render:o,...n})})});var Mp,RS=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Mp={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var v3,S3,_3,R3=c(()=>{"use strict";we();gn();v3=a(I(),1);RS();S3=a(S(),1),_3=(0,v3.forwardRef)(function({className:t,variant:o,...n},r){return(0,S3.jsx)(St.Label,{ref:r,className:G(Mp.label,o&&Mp[`is-${o}`],t),...n})})});var C3,E3,k3,T3=c(()=>{"use strict";we();gn();C3=a(I(),1);RS();E3=a(S(),1),k3=(0,C3.forwardRef)(function({className:t,...o},n){return(0,E3.jsx)(St.Description,{ref:n,className:G(Mp.description,t),...o})})});var P3=c(()=>{"use strict"});var I3=c(()=>{"use strict"});var A3=c(()=>{"use strict"});var N3,M3,q8e,O3=c(()=>{"use strict";gv();N3=a(I(),1),M3=a(S(),1),q8e=(0,N3.forwardRef)(function(t,o){return(0,M3.jsx)(mv,{ref:o,...t})})});var D3,Op,L3,V3=c(()=>{"use strict";mo();we();D3=a(I(),1);et();wt();mS();$c();Op=a(S(),1),L3=(0,D3.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Op.jsxs)(ze.Item,{className:G(Sr["box-sizing"],ni.item,ni["is-default"],ni[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Op.jsx)(qe,{icon:Ld,className:G(ni["item-indicator-icon"]),size:n==="small"?20:24}),(0,Op.jsx)(ze.ItemText,{children:r})]})})});var F3,H3=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}F3={positioner:"wLaC4W-positioner"}});var B3,j3,ca,z3,U3=c(()=>{"use strict";mo();we();B3=a(I(),1),j3=a(ka(),1);mS();$c();H3();u3();ca=a(S(),1),z3=(0,B3.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,ca.jsx)(ze.Portal,{children:(0,ca.jsx)(ze.Positioner,{...p3,alignItemWithTrigger:!1,style:n,className:G(Sr["box-sizing"],F3.positioner,t),children:(0,ca.jsx)(j3.ThemeProvider,{children:(0,ca.jsx)(ze.Popup,{ref:i,className:ni.popup,...r,children:(0,ca.jsx)(ze.List,{className:ni.list,children:(0,ca.jsx)("div",{className:ni["list-scrollable-container"],children:o})})})})})})})});function W3(e){return(0,$3.jsx)(ze.Root,{...e})}var $3,G3=c(()=>{"use strict";mo();$3=a(S(),1)});var q3,Gc,Y3,K3=c(()=>{"use strict";mo();we();q3=a(I(),1);et();wt();fS();f3();Xh();Gc=a(S(),1),Y3=(0,q3.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,Gc.jsx)(Kh,{className:G(qh["outset-ring--focus-within-except-active"],Zi["trigger-wrapper"],n==="minimal"&&Zi["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,Gc.jsxs)(ze.Trigger,{...i,className:G(Zi.trigger,n==="minimal"&&Zi["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Gc.jsx)(ze.Value,{className:l=>G(Zi["trigger-value"],l.value===""&&Zi["is-placeholder"]),children:r}),(0,Gc.jsx)(qe,{className:Zi["trigger-caret"],icon:qs,size:18})]})})})});var Ji={};yt(Ji,{Item:()=>L3,Popup:()=>z3,Root:()=>W3,Trigger:()=>Y3});var X3=c(()=>{"use strict";V3();U3();G3();K3()});var CS,Z3=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}CS={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Jh,kS,fZ,POe,J3=c(()=>{"use strict";we();Jh=a(I(),1);br();Z3();vS();kS=a(S(),1),fZ=(e,t)=>function(n){return typeof e=="function"?e(ot(n,t)):(0,Jh.cloneElement)(e,ot(n,t))},POe=(0,Jh.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,kS.jsx)(wS,{className:G(CS.wrapper,t),style:l,render:fZ(i||(u=>(0,kS.jsx)("textarea",{...u})),{className:CS.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Qh=c(()=>{"use strict";ZL();m3();P3();I3();vS();Xh();A3();O3();X3();J3()});var Q3=c(()=>{"use strict"});function eV({className:e,label:t,description:o,children:n}){return(0,Dp.jsxs)(y3,{className:e,children:[(0,Dp.jsx)(_3,{children:t}),n,o&&(0,Dp.jsx)(k3,{children:o})]})}var Dp,tV=c(()=>{"use strict";w3();R3();T3();Dp=a(S(),1)});var oV=c(()=>{"use strict"});var nV=c(()=>{"use strict"});var eb,ES,rV,TS=c(()=>{"use strict";eb=a(I(),1),ES=(0,eb.createContext)(void 0),rV=()=>(0,eb.useContext)(ES)});var iV,sV,Lp,PS=c(()=>{"use strict";iV=a(I(),1);Qh();TS();sV=a(S(),1),Lp=(0,iV.forwardRef)(function({size:t,...o},n){let r=rV(),i=t??r;return(0,sV.jsx)(Ji.Item,{size:i,ref:n,...o})})});var aV,Qi,cV,lV=c(()=>{"use strict";aV=a(I(),1);Qh();tV();TS();PS();Qi=a(S(),1),cV=(0,aV.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Qi.jsx)(eV,{className:t,label:r,description:i,children:(0,Qi.jsxs)(Ji.Root,{items:n,inputRef:p,...d,children:[(0,Qi.jsx)(Ji.Trigger,{size:s,children:l}),(0,Qi.jsx)(Ji.Popup,{children:(0,Qi.jsx)(ES.Provider,{value:s,children:o||n?.map(f=>(0,Qi.jsx)(Lp,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var o7e,dV=c(()=>{"use strict";lV();PS();Lp.displayName="SelectControl.Item";o7e=Object.assign(cV,{Item:Lp})});var pV=c(()=>{"use strict"});var uV=c(()=>{"use strict";Qh();Q3();oV();nV();dV();pV()});var fV=c(()=>{"use strict"});var IS,mV=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}IS={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var gV,hV,Vp,bV,xV=c(()=>{"use strict";gV=a(I(),1);we();jn();hV=a(ka(),1);$c();mV();Vp=a(S(),1),bV=(0,gV.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Vp.jsx)(Rt.Portal,{children:(0,Vp.jsx)(Rt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:G(Sr["box-sizing"],i,IS.positioner),children:(0,Vp.jsx)(hV.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Vp.jsx)(Rt.Popup,{ref:d,className:IS.popup,...l,children:r})})})})})});var yV,vV,wV,_V=c(()=>{"use strict";yV=a(I(),1);jn();vV=a(S(),1),wV=(0,yV.forwardRef)(function({children:t,...o},n){return(0,vV.jsx)(Rt.Trigger,{ref:n,...o,children:t})})});function SV(e){return(0,RV.jsx)(Rt.Root,{...e})}var RV,CV=c(()=>{"use strict";jn();RV=a(S(),1)});function kV({children:e,...t}){return(0,EV.jsx)(Rt.Provider,{...t,children:e})}var EV,TV=c(()=>{"use strict";jn();EV=a(S(),1)});var la={};yt(la,{Popup:()=>bV,Provider:()=>kV,Root:()=>SV,Trigger:()=>wV});var PV=c(()=>{"use strict";xV();_V();CV();TV()});var es=c(()=>{"use strict";KL();XL();uV();_S();fV();PV()});function gZ(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function hZ(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function bZ(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function xZ(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function yZ(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function wZ(e=IV,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...IV,...t.context}}return e}function vZ(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function _Z(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function SZ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var AV,IV,NV,MV=c(()=>{"use strict";AV=a(Fe(),1);IV={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};NV=(0,AV.combineReducers)({routes:gZ,menuItems:hZ,metaMenuItems:bZ,dashboardWidgetTypes:xZ,dashboardDefaultLayout:yZ,dashboardContext:wZ,nudges:vZ,dashboardNotices:_Z,modals:SZ})});var AS={};yt(AS,{registerDashboardNotice:()=>OZ,registerMenuItem:()=>kZ,registerModal:()=>FZ,registerRoute:()=>RZ,registerSiteHubHelpMenuItem:()=>EZ,setDashboardContext:()=>NZ,setDashboardDefaultLayout:()=>VZ,setDashboardWidgetTypes:()=>AZ,setNudges:()=>MZ,unregisterDashboardNotice:()=>DZ,unregisterMenuItem:()=>PZ,unregisterModal:()=>HZ,unregisterRoute:()=>CZ,unregisterSiteHubHelpMenuItem:()=>TZ,updateDashboardNotice:()=>LZ,updateMenuItem:()=>IZ});function RZ(e){return{type:"REGISTER_ROUTE",route:e}}function CZ(e){return{type:"UNREGISTER_ROUTE",path:e}}function kZ(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function EZ(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function TZ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function PZ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function IZ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function AZ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function NZ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function MZ(e){return{type:"SET_NUDGES",nudges:e}}function OZ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function DZ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function LZ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function VZ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function FZ(e){return{type:"REGISTER_MODAL",modal:e}}function HZ(e){return{type:"UNREGISTER_MODAL",id:e}}var OV=c(()=>{"use strict"});function DV(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var LV=c(()=>{"use strict"});var NS={};yt(NS,{getCurrentNudge:()=>GZ,getDashboardContext:()=>UZ,getDashboardDefaultLayout:()=>WZ,getDashboardNotices:()=>ZZ,getDashboardWidgetTypes:()=>zZ,getMenuItems:()=>jZ,getMetaMenuItems:()=>KZ,getModals:()=>JZ,getNudgeByType:()=>qZ,getNudges:()=>$Z,getRoutes:()=>BZ,getSettingsRoute:()=>XZ});function BZ(e){return e.routes}function jZ(e){return e.menuItems}function zZ(e){return e.dashboardWidgetTypes}function UZ(e){return e.dashboardContext}function WZ(e){return e.dashboardDefaultLayout}function $Z(e){return e.nudges}function GZ(e){return e.nudges[0]??null}function qZ(e,t){return e.nudges?.find(n=>n.type===t)??null}function XZ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function ZZ(e){return e.dashboardNotices}function JZ(e){return e.modals}var VV,YZ,KZ,FV=c(()=>{"use strict";VV=a(Fe(),1);LV();YZ=[],KZ=(0,VV.createSelector)((e,t)=>DV(e.metaMenuItems).find(({id:r})=>r===t)?.children??YZ,e=>[e.metaMenuItems])});var tb,QZ,eJ,ke,Jo=c(()=>{"use strict";tb=a(Fe(),1);MV();OV();FV();QZ="spacepress-admin",eJ={reducer:NV,actions:AS,selectors:NS},ke=(0,tb.createReduxStore)(QZ,eJ);(0,tb.register)(ke)});var cF=Ze((IDe,aF)=>{"use strict";aF.exports=window.wp.htmlEntities});var dF=Ze((ADe,lF)=>{"use strict";lF.exports=window.wp.keycodes});function HS(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(pF);for(let n of Object.values(pF)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function BS(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function uF(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function si(e,t,o=4.5){let n=uF(BS(e,t)),r=uF(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function fF(e){let t=HS();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],g=t[u];((g[3]??1)<1||!si(m,g)||!si(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?HS():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let b=BS(u[m],g);return!si(u.fg,b)||!si(u["muted-fg"],b)})),s=i(n),l=u=>r.every(m=>si(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&si(n.fg,u)&&si(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=HS();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(m=>{let g=n[u+"-text"];return si(g,m)&&si(g,BS(n[u+"-soft"],m))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var pF,mF=c(()=>{"use strict";pF={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as gJ,setHostThemeColorSettings as hJ}from"@spacepress-admin/admin-toolkit";function Lo(){return ns}function Xc(e){return`${e.pathname}${e.search}${e.hash}`}function hF(e){return e==="light"||e==="dark"?e:void 0}function xJ(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function bF(e,t){zS=e,hJ(e?gJ[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;jS.delete(i)&&o.style.removeProperty(i)};for(let r of gF){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;xJ(s)?(o.style.setProperty(i,s),jS.add(i)):n(r)}jS.size&&fF((...r)=>{for(let i of r.length?r:gF)n(i)})}function US(){let e=new URLSearchParams;return ns&&(e.set("embed","1"),zS&&e.set("theme",zS)),e}function yF(e){if(!ns)return e;let t=new URL(e,window.location.origin);for(let[o,n]of US())t.searchParams.set(o,n);return Xc(t)}function WS(e){let t=new URL(e,window.location.origin);for(let o of bJ)t.searchParams.delete(o);return Xc(t)}function $S(e){window.parent!==window&&window.parent.postMessage(e,"*")}function wF(e){ns&&($S({type:xF?"spacepress:route":"spacepress:ready",route:e}),xF=!0)}function vF(e){ns&&$S({type:"spacepress:title",title:e})}function _F(e){ns&&$S({type:"spacepress:dirty",dirty:e})}function SF(e){ns=e.embed===!0,ns&&(document.documentElement.classList.add("is-embedded"),bF(hF(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=hF(n);i&&bF(i,r)}))}var bJ,gF,ns,zS,jS,xF,Cr=c(()=>{"use strict";mF();bJ=["embed","theme"],gF=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ns=!1,jS=new Set;xF=!1});function CF(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function yJ(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function kF(e){let t=CF();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=yJ(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}RF=t}function Bp(){return RF??CF()}var RF,jp=c(()=>{"use strict"});function qS(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function PF(e){try{return decodeURIComponent(e)}catch{return e}}function _J(e,t){let o=qS(PF(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function SJ(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Bp();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function IF(e){return SJ().some(t=>_J(e,t))}function YS(e){return e&&typeof e=="object"?e:{}}function zp(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>wJ||!t.startsWith("/")||t.startsWith("//")||EF.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(vJ.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return TF.test(o)||TF.test(n)||EF.test(n)||IF(qS(n))?null:t}function RJ(e){let t=new URLSearchParams(e),o=zp(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return zp(r.searchParams.get("return"))}catch{return null}return null}function CJ(){return zp(YS(window.history.state)[GS])}function lb(e,t=Zc){return t?{...YS(e),[GS]:t}:e}function kJ(e=Zc){if(e)try{let t=window.history.state;if(YS(t)[GS]===e)return;window.history.replaceState(lb(t,e),"")}catch{}}function AF(e={}){if(Lo()){Zc=null;return}let t=zp(e.return_path)??RJ(window.location.search);if(t){Zc=t,kJ(t);return}Zc=CJ()}function pa(){return Zc}function KS(e,t){let o=e??"/",n=zp(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=qS(PF(i.pathname));return IF(s)?o:i.href}catch{return o}}function XS(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Xc(t)):e}var GS,wJ,EF,vJ,TF,Zc,Up=c(()=>{"use strict";Cr();jp();GS="spAdminReturnPath",wJ=1024,EF=/[\\\x00-\x20\x7f]/,vJ=/%(?![0-9a-fA-F]{2})/,TF=/(?:^|\/)\.\.(?:\/|$)/,Zc=null});function XJ(e){return rR.add(e),()=>rR.delete(e)}function hb(){return(0,ZF.useSyncExternalStore)(XJ,()=>as)}function $p(e){as&&window.parent.postMessage({type:"spacepress:navigate",action:e},as.origin)}function iR(e){as&&window.parent.postMessage({type:"spacepress:editor",active:e},as.origin)}function JF(e){if(!Lo()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){as={origin:o.origin,compact:n.compact};for(let r of rR)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&as?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),as=void 0}}var ZF,as,rR,sR=c(()=>{"use strict";ZF=a(I(),1);Cr();rR=new Set});var Gp=Ze((WLe,rH)=>{"use strict";rH.exports=window.wp.hooks});var Er=Ze((ZLe,aH)=>{"use strict";aH.exports=window.wp.editor});var lH=Ze((JLe,cH)=>{"use strict";cH.exports=window.wp.mediaUtils});var dH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as gQ,viewToQuery as hQ}from"@spacepress-admin/admin-toolkit";function bQ(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function vQ({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,wb.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Qo.useState)(e),f=(0,vb.useRegistry)(),{record:u,hasResolved:m}=(0,ba.useEntityRecord)("root","postType",t),g=(0,vb.useSelect)(O=>O(ba.store).canUser("create",{kind:"postType",name:t}),[t]),[b,x]=(0,Qo.useState)();(0,Qo.useEffect)(()=>{if(m&&!b){let O=u?.default_view??pH;x({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,m,b]);let h=(0,Qo.useMemo)(()=>b?hQ(b,t):{},[t,b]),y=(0,Qo.useMemo)(()=>({...h,...o}),[h,o]),{isLoading:w,fields:R}=s({postType:t}),{records:v,totalItems:_,totalPages:C,hasResolved:k}=yQ("postType",t,y,{enabled:m&&!!b}),T=(0,Qo.useMemo)(()=>[{id:"select",label:(0,wb.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await f.resolveSelect(ba.store).getEntityRecords("postType",t,O),M=r?U:U?.[0];M&&n(M)},supportsBulk:!!r}],[r,n,f,d,t,o]),P=(0,Qo.useCallback)(O=>{m&&x(O)},[x,m]);return(0,cs.jsxs)(cs.Fragment,{children:[g&&u&&"import_handler"in u&&(0,cs.jsx)(uH.DropZone,{onFilesDrop:O=>{let A=O,U=o?.media_type;if(U){let M=Array.isArray(U)?U:U.split(",");A=O.filter(L=>M.some(N=>L.type===N||L.type.startsWith(N.replace("*",""))))}A.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(M=>{bQ(M)&&M.default(f,A)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,wb.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,cs.jsx)(l,{data:v??[],fields:R,view:b??pH,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!k||w,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:wQ,itemListLabel:i})]})}var Qo,ba,wb,uH,vb,cs,xQ,yQ,wQ,pH,_Q,fH,mH=c(()=>{"use strict";Qo=a(I(),1),ba=a(Jt(),1),wb=a($e(),1),uH=a(Nt(),1),vb=a(Fe(),1);dH();cs=a(S(),1);xQ=gQ(ba.privateApis),yQ=xQ.useEntityRecordsWithPermissions,wQ=e=>e.id.toString(),pH={type:"pickerGrid",page:1,search:""};_Q=(0,Qo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,cs.jsx)(vQ,{...n,usePostFields:e,DataViewsPicker:t})}}}),fH=_Q});var gH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function hR({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,_b.useState)(!1),l=(0,wH.useRegistry)(),d=(0,_b.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,Tr.jsxs)(Tr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,Tr.jsx)(ol.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,qp.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,Tr.jsx)(ol.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,qp.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(vH.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,Tr.jsx)(ol.Button,{icon:I0,onClick:p,children:(0,qp.__)("Upload","spacepress-admin")})}),children:(0,Tr.jsx)(bH.Suspense,{fallback:null,children:(0,Tr.jsx)(fH,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(hH):hH(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,qp.__)("Media list","spacepress-admin")})})})]})}var bH,xH,ol,_b,yH,qp,wH,vH,Tr,SQ,hH,Sb=c(()=>{"use strict";bH=a(I(),1),xH=a(Gp(),1),ol=a(Nt(),1),_b=a(ye(),1),yH=a(lH(),1),qp=a($e(),1);et();wH=a(Fe(),1),vH=a(Uc(),1);mH();gH();Tr=a(S(),1),SQ=e=>({...(0,yH.transformAttachment)(e),type:e.media_type}),hH=e=>SQ(e);(0,xH.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>hR,10)});import{useEntityValidity as RQ}from"@spacepress-admin/admin-toolkit";import{useParams as _H}from"@wordpress/route";function CQ(){let e=_H({from:"/collections/$collection/$slug",shouldThrow:!1}),t=_H({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,nl.useSelect)(i=>{let s=i(Yp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,xa.jsx)(Pr.Suspense,{fallback:null,children:(0,xa.jsx)(EQ,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function kQ({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:m,fromNative:g,toNative:b,useLoad:x,object:h,map:y}=r,[w]=(0,Pr.useState)(()=>new i),{setIsEntityValid:R}=RQ(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:k}=(0,nl.useDispatch)(Yp.store),T=x(()=>u(e),[e]),{base:P,edited:O,pending:A}=(0,nl.useSelect)(B=>{let V=B(bR.store);return{base:V.getEntityRecord("postType",t,o),edited:V.getEditedEntityRecord("postType",t,o),pending:V.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,nl.useDispatch)(bR.store),{record:M,values:L,omit:N}=(0,Pr.useMemo)(()=>{let B=P&&O&&{...O,meta:{...y(h(P).meta??{}),...y(h(O).meta??{})}},V=T.kind==="ready"&&B?g(T.value,B):void 0;if(!n&&T.kind==="ready"&&V){let{role:Y}=f(),$=m(T.value.columns,F=>p(F.create,Y)),Q=g(T.value,A??{});for(let[F,W]of Object.entries($))V[F]==null&&!(F in Q)&&(V[F]=W)}let H=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:H}},[T,P,O,A,n,p,f,m,g,y,h]),D=l(T.kind==="ready"&&L?{fields:T.value.columns,values:L,objects:w,omit:N,editing:n}:void 0),X=D.valid;return(0,Pr.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return R(X),X||(v(B),C(B)),()=>{_(B),k(B),R(!0)}},[X,e,o,R,v,_,C,k]),M?(0,xa.jsx)(Yp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,xa.jsx)(d,{state:T}):(0,xa.jsx)(s,{fields:T.value.columns,editing:n,values:L??{},objects:w,jsonDrafts:D,omit:N,onChange:(B,V)=>{let H=b(T.value,{[B]:V});U("postType",t,o,{...H,...H.meta?{meta:{...y(h(A??{}).meta??{}),...h(H.meta??{})}}:{}})}})}):null}var Pr,SH,Yp,nl,bR,xa,EQ,RH=c(()=>{"use strict";Pr=a(I(),1),SH=a(lS(),1),Yp=a(Er(),1),nl=a(Fe(),1),bR=a(Jt(),1),xa=a(S(),1);EQ=(0,Pr.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,xa.jsx)(kQ,{...o,collection:n,schemaMod:e})}}});(0,SH.registerPlugin)("spacepress-admin-content-fields",{render:CQ})});import{unlock as TQ}from"@spacepress-admin/admin-toolkit";var CH,kH=c(()=>{"use strict";CH=a(Gp(),1);(0,CH.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=TQ(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var li=c(()=>{"use strict"});var IQ,b3e,ls=c(()=>{"use strict";li();IQ=new Map([["published","publish"],["scheduled","future"]]),b3e=new Map([...IQ].map(([e,t])=>[t,e]))});var PH,AQ,ds=c(()=>{"use strict";PH=a(S(),1),AQ=a(I(),1)});var IH,rl,_3e,ya=c(()=>{"use strict";IH=a(S(),1),rl=a(I(),1);ls();ds();_3e=(0,rl.createContext)(null)});function Wt(e,t="default",o){return{...NQ[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var NQ,Gn=c(()=>{"use strict";NQ={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var AH,NH,k3e,wR=c(()=>{"use strict";AH=a(S(),1),NH=a(I(),1);Gn();k3e=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var _R,di,L3e,SR=c(()=>{"use strict";_R=a(S(),1),di=a(I(),1);Gn();ls();li();ya();wR();ds();L3e=(0,di.createContext)(null)});function RR(e,t){return t?t.kind==="text"?pi(e).trim()?[pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>RR(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>RR(e[o],n)):[]:[]}function OH(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>RR(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function VQ({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>p(g=>g.splice(m,0,...g.splice(u,1)));return(0,he.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,he.jsx)("legend",{children:t.label}),l.map((u,m)=>{let g=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,x=s===g||s?.startsWith(g+".");return(0,he.jsxs)("div",{className:"sp-ui-content-item","data-active":x||void 0,children:[(0,he.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,he.jsx)("span",{children:m+1}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:wc,label:`Move ${b} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Bd,label:`Duplicate ${b}`,onClick:()=>p(h=>h.splice(m+1,0,structuredClone(u)))}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:E0,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(h=>h.splice(m,1))})]}),(0,he.jsx)(CR,{...n,path:g,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,he.jsxs)(ho,{...Wt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,he.jsx)(ho.Icon,{icon:u0})," Add"]})]})}function CR({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,he.jsx)(VQ,{...i,path:e,field:t,value:o});case"object":return(0,he.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,m])=>(0,he.jsx)(CR,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,he.jsx)(aS,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),m=n?u:[{label:"Not set",value:null},...u],g=pi(o)||(n?t.options?.[0]:null)||null;return(0,he.jsx)(nL,{...f,items:m,value:m.find(b=>b.value===g)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,he.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:pi(o),label:p,onSelect:u=>s(e,u)}),(0,he.jsx)(kp,{...f,label:`${p} address`,value:pi(o),onValueChange:u=>s(e,u)})]});case"number":return(0,he.jsx)(kp,{...f,type:"number",value:pi(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,he.jsx)(kp,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:pi(o),onValueChange:u=>s(e,u)});default:return(0,he.jsx)(cS,{...f,rows:1,value:pi(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function FQ({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,ko.useId)();return(0,he.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,he.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,he.jsx)(zn,{role:"group","aria-labelledby":i,children:(0,he.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,he.jsx)("textarea",{rows:1,value:pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function HQ({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,he.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,he.jsx)(FQ,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,he.jsx)(CR,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function BQ(e,t){let o=[];for(let n of e){let r=!1;for(let i of n){let s=t[i]?.shared,l=o.at(-1);l&&l.shared?.name===s?.name?r?l.lines.at(-1).push(i):l.lines.push([i]):o.push({shared:s,lines:[[i]]}),r=!0}}return o}function jQ({shared:e,actions:t,children:o}){let n=(0,ko.useId)(),{where:r,pages:i}=e.all??e;return(0,he.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":n,children:[(0,he.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,he.jsx)(qe,{icon:hh,size:20}),(0,he.jsx)("h3",{id:n,children:e.name}),t,i.length>1?(0,he.jsxs)("details",{children:[(0,he.jsx)("summary",{children:r}),(0,he.jsx)("ul",{children:i.map(s=>(0,he.jsx)("li",{children:s},s))})]}):(0,he.jsx)("p",{children:r})]}),o]})}function DH({fields:e,sections:t,required:o,values:n,held:r,active:i,onChange:s,onReveal:l,createItem:d,renderMedia:p,renderShared:f}){let u=(0,ko.useMemo)(()=>{let P=(t??[]).map(U=>U.map(M=>M.filter(L=>e[L])).filter(M=>M.length)).filter(U=>U.length),O=new Set(P.flat(2)),A=Object.keys(e).filter(U=>!O.has(U)).map(U=>[U]);return A.length?[...P,A]:P},[e,t]),[m,g]=(0,ko.useState)(null),[b,x]=(0,ko.useState)(""),h=(0,ko.useRef)(null),y=(0,ko.useRef)(null),w=u.length<2,R=w?0:m;(0,ko.useEffect)(()=>{i?.path===null&&g(null);let P=i?.path;if(!P)return;let O=u.findIndex(A=>A.flat().includes(LQ(P)));O>=0&&g(O)},[i,u]),(0,ko.useEffect)(()=>{i&&h.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,ko.useEffect)(()=>{y.current&&(h.current?.querySelector(y.current)?.focus(),y.current=null)},[R]);let v=r?.map(P=>(0,he.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",P," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},P));if(!u.length)return v?.length?(0,he.jsx)("div",{className:"sp-ui-content",children:v}):null;let _={onChange:s,createItem:d,renderMedia:p,activePath:i?.path??void 0},C=(0,he.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function k(P){g(P),l?.(u[P].flat())}if(R===null||!u[R]){let P=b.trim().toLowerCase(),O=u.map((A,U)=>({index:U,shared:A.flat().every(M=>e[M]?.shared)&&A.flat().some(M=>!e[M].shared.alone),...OH(A,e,n,U)})).filter(A=>A.search.includes(P));return(0,he.jsxs)("div",{ref:h,className:"sp-ui-content",children:[v,C,u.length>8&&(0,he.jsx)(Hh,{"aria-label":"Search page content",placeholder:"Search",value:b,onValueChange:x}),(0,he.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(A=>(0,he.jsx)("li",{children:(0,he.jsxs)("button",{type:"button","data-section":A.index,onClick:()=>{y.current="h2",k(A.index)},children:[(0,he.jsx)("span",{children:A.title}),A.shared&&(0,he.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,he.jsx)(qe,{icon:hh,size:20})}),A.summary&&(0,he.jsx)("small",{children:A.summary})]})},A.index))}),!O.length&&(0,he.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[R];return(0,he.jsxs)("div",{ref:h,className:"sp-ui-content",children:[v,C,!w&&(0,he.jsxs)("div",{className:"sp-ui-content-head",children:[(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:Ys,label:"All sections",onClick:()=>{y.current=`[data-section="${R}"]`,g(null)}}),(0,he.jsx)("h2",{tabIndex:-1,children:OH(T,e,n,R).title}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:wc,label:"Previous section",disabled:R===0,onClick:()=>k(R-1)}),(0,he.jsx)(Ue,{...Wt("ghost","compact"),icon:yc,label:"Next section",disabled:R===u.length-1,onClick:()=>k(R+1)})]}),(0,he.jsx)("div",{className:"sp-ui-content-fields",children:BQ(T,e).map(P=>{let O=P.lines.map(A=>(0,he.jsx)(HQ,{..._,keys:A,fields:e,values:n,required:o},A[0]));return P.shared?(0,he.jsx)(jQ,{shared:P.shared,actions:f?.(P.shared),children:O},P.lines[0][0]):O})},R)]})}var he,ko,LQ,pi,LH=c(()=>{"use strict";he=a(S(),1);wt();et();ko=a(I(),1);Gn();LQ=e=>e.split(".")[0],pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var kR,Zp,kb=c(()=>{"use strict";kR=a(S(),1),Zp=a(I(),1);Gn();ls();li();wR();SR();ya();ds()});var ER=c(()=>{"use strict";li()});var TR,Jp,fVe,HH=c(()=>{"use strict";TR=a(S(),1),Jp=a(I(),1);Gn();ER();ls();li();ya();ds();fVe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var PR,ZQ,IR=c(()=>{"use strict";PR=a(S(),1),ZQ=a(I(),1);ls();li();kb();Gn();ER();ya();ds()});var AR,Eb,BH=c(()=>{"use strict";AR=a(S(),1),Eb=a(I(),1);Gn();ls();li();kb();IR();ya();ds()});var jH,zH=c(()=>{"use strict";jH=a(S(),1);Gn();ds()});var UH,WH=c(()=>{"use strict";UH=a(S(),1);Gn()});var $H=c(()=>{"use strict";li();ls();ya();Gn();SR();LH();kb();HH();BH();IR();zH();WH()});var ps=Ze((oFe,GH)=>{"use strict";GH.exports=window.wp.blockEditor});import{unlock as JQ}from"@spacepress-admin/admin-toolkit";function ZH({postId:e,current:t}){let o=(0,eu.useSelect)(r=>{let i=r(NR.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:n}=JQ((0,eu.useDispatch)(NR.store));return(0,Vo.jsx)(Cn.DropdownMenu,{icon:P1,label:(0,bo.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,Vo.jsx)(Cn.MenuGroup,{label:(0,bo.sprintf)((0,bo.__)("Current build %s","spacepress-admin"),t),children:(0,Vo.jsx)(QH,{path:QQ(e),infoOf:XH,isDisabled:()=>o,onChoose:({id:i})=>{r(),n(i)}})})})}function JH({id:e,name:t}){let{createInfoNotice:o}=(0,eu.useDispatch)(KH.store),n=i=>!qH(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(qH(i))),o((0,bo.sprintf)((0,bo.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,Vo.jsx)(Cn.DropdownMenu,{icon:s1,label:(0,bo.sprintf)((0,bo.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,Vo.jsx)(Cn.MenuGroup,{label:(0,bo.__)("Bring back text from","spacepress-admin"),children:(0,Vo.jsx)(QH,{path:eee(e),isDisabled:n,infoOf:s=>n(s)?(0,bo.__)("Made for earlier code","spacepress-admin"):s.versionId?XH(s):void 0,onChoose:s=>{i(),r(s)}})})})}function QH({path:e,infoOf:t,isDisabled:o,onChoose:n}){let[r,i]=(0,Qp.useState)(null),[s,l]=(0,Qp.useState)(!1);return(0,Qp.useEffect)(()=>{let d=new AbortController;return(0,YH.default)({path:e,signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?i(p):l(!0))}).catch(()=>{d.signal.aborted||l(!0)}),()=>d.abort()},[e]),s?(0,Vo.jsx)(Cn.MenuItem,{disabled:!0,children:(0,bo.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,Vo.jsx)(Vo.Fragment,{children:r.map(d=>(0,Vo.jsx)(Cn.MenuItem,{disabled:o(d),info:t(d),onClick:()=>n(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,Vo.jsx)(Cn.MenuItem,{disabled:!0,children:(0,bo.__)("No saved revisions yet.","spacepress-admin")}):(0,Vo.jsx)(Cn.Spinner,{})}var Qp,YH,Cn,eu,NR,bo,KH,Vo,XH,QQ,eee,qH,MR=c(()=>{"use strict";Qp=a(I(),1),YH=a(_l(),1),Cn=a(Nt(),1),eu=a(Fe(),1),NR=a(Er(),1),bo=a($e(),1);et();KH=a(Uc(),1),Vo=a(S(),1),XH=({versionId:e})=>e?(0,bo.sprintf)((0,bo.__)("Build %s","spacepress-admin"),e):(0,bo.__)("Build unknown","spacepress-admin"),QQ=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",eee=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",qH=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var Pb,OR,Tb,eB,tB,qn,tee,oee,oB=c(()=>{"use strict";$H();Pb=a(ps(),1),OR=a(Gp(),1),Tb=a($e(),1),eB=a(Fe(),1),tB=a(Er(),1);wt();MR();qn=a(S(),1),tee=({value:e,onSelect:t})=>(0,qn.jsxs)(qn.Fragment,{children:[e&&(0,qn.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,qn.jsx)(Pb.MediaUploadCheck,{children:(0,qn.jsx)(Pb.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,qn.jsx)(ho,{...Wt("secondary","compact"),onClick:o,children:e?(0,Tb.__)("Replace image","spacepress-admin"):(0,Tb.__)("Choose image","spacepress-admin")})})})]}),oee=({id:e,name:t})=>e?(0,qn.jsx)(JH,{id:e,name:t},e):null;(0,OR.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,eB.select)(tB.store).getCurrentPostType()==="sp_tsx_page"?(0,Tb.__)("Content","spacepress-admin"):e);(0,OR.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,qn.jsx)(DH,{...t,renderMedia:tee,renderShared:oee}))});function nB(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function nee(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),nB(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),nB(r,i),n.append(i)}return n}function Ib(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function aB(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return nee(e,o);if(!sB.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Ib(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=aB(e,s);l&&r.append(l)}return r}function cB(e){return Array.from(e.attributes).filter(({name:t})=>ree.test(t))}function rB(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of cB(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function DR(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function iB(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function LR(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function iee(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function see(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,g=e.createElement(sB.has(m.localName)?m.localName:"div");for(let{name:b,value:x}of cB(m))g.setAttribute(b,x);f.append(g),d(m,g)}else if(!o){let m=aB(e,u);m&&f.append(m)}}return d(n.content,i),{root:i,page:s}}function aee(e,t,o,n){let r=e.ownerDocument,i=see(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let m=DR(u,s),g=DR(l,s),b=[];if(n)for(let v of s.querySelectorAll("[data-sp-image-field]")){let _=v.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let C=r.createElement("span");C.style.display="contents",v.replaceWith(C),b.push({target:C,field:_,kind:n.fields[_],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(C)}let x=new Set([s]);for(let v of d){x.add(v);for(let _ of DR(v,s))x.add(_)}for(let v of x)if(!d.includes(v))for(let _ of Array.from(v.children))x.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let h=new Map,y=iee(e,h);function w(v,_,C){return iB(e,v,k=>{let T=r.createComment("");k.before(T),h.set(k,T),_===l?LR(k,l,null):LR(k,_.parentNode,_);let P=rB(k,C.slice(-1));return()=>{P(),h.delete(k),e.contains(k)&&LR(k,e,T),T.remove()}})}let R=[w(".is-root-container",l,g),w(".editor-visual-editor__post-title-wrapper",u,m)];return f&&R.push(iB(e,".editor-visual-editor__post-title-wrapper > h1",v=>rB(v,[f],!1))),n&&n.mount(b),()=>{R.forEach(v=>v()),y(),s.remove()}}function lee(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function pee(e){let t=[];for(let{sheet:o}of e.querySelectorAll(dee))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function Ab(e,t,o,n=!1,r){let i=VR(e,o);return i?.render(t,n,r),i?.dispose}function VR(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(y,w=!1,R){i=()=>{n?.();let v=y?aee(e,y,w,R):void 0,_=lee(o);n=()=>{_(),v?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(y){l=y.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=cee+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let m,g=t.map(y=>{let w=o.createElement("link");return w.rel="stylesheet",w.href=y,w.onload=()=>{m??=pee(o),p()},w.onerror=p,o.head.append(w),w}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function x(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let y of g)y.onload=y.onerror=null,y.remove()}function h(y,w){return y===e&&w.length===t.length&&w.every((R,v)=>R===t[v])}return{matches:h,render:s,dispose:x}}function Nb(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var sB,ree,cee,dee,Mb=c(()=>{"use strict";sB=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));ree=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;cee=`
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
`;dee=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function HR(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function tu(e){return HR(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function uee(e){return HR(e)?tu({...tu(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function dB({postType:e,postId:t,slot:o,interact:n}){let r=(0,Vb.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:m}=(0,Vb.useSelect)(h=>{let y=h(Ob.store),w=y.getEntityRecord("postType",e,t),R=y.getEntityRecordEdits("postType",e,t)?.meta,v=w&&"meta"in w&&HR(w.meta)?w.meta:void 0,_=R&&Object.hasOwn(R,i)?R[i]:v?.[i],C=s==="media"&&typeof _=="number"&&_>0?y.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:C,writable:!!v&&Object.hasOwn(v,i)&&y.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?uee(f):tu(p):tu(d),b=Ib(g.src),x=b&&(0,Lb.jsx)("img",{className:d.className,src:b,alt:g.alt??"",width:g.width,height:g.height});return!u||n?(0,FR.createPortal)(x,l):(0,Lb.jsx)(hR,{allowedTypes:["image"],render:({open:h})=>(0,FR.createPortal)((0,Lb.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:h,"aria-label":b?(0,Db.__)("Replace image","spacepress-admin"):(0,Db.__)("Add image","spacepress-admin"),children:x||(0,Db.__)("Add image","spacepress-admin")}),l),onSelect:h=>{let y=Array.isArray(h)?h[0]:h;if(!y||y.media_type!=="image"||!Ib(y.url))return;let w=r.select(lB.store),R=r.select(Ob.store);if(!l.isConnected||w.getCurrentPostType()!==e||String(w.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=R.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=tu(y.media_details),k=s==="media"?y.id:{src:y.url,alt:y.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(Ob.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:k}})}})}var FR,Vb,Ob,lB,Db,Lb,pB=c(()=>{"use strict";FR=a(ye(),1),Vb=a(Fe(),1),Ob=a(Jt(),1),lB=a(Er(),1),Db=a($e(),1);Sb();Mb();Lb=a(S(),1)});function fee(){return window}function mee(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function uB(e,t,o){let n=e.ownerDocument,r=n.getSelection();if(!r)return;let i=n.createTreeWalker(e,NodeFilter.SHOW_TEXT),s=i.nextNode(),l=0,d=e,p=0,f=e,u=0,m=!1,g=!1,b=null;for(;s;){b=s;let x=s.textContent?.length??0;if(!m&&t<=l+x&&(d=s,p=Math.max(0,t-l),m=!0),!g&&o<=l+x){f=s,u=Math.max(0,o-l),g=!0;break}l+=x,s=i.nextNode()}!m&&b&&(d=b,p=b.textContent?.length??0),g||(f=d,u=p);try{r.setBaseAndExtent(d,p,f,u)}catch{}}function gee(){let e=t=>{let n=Array.from(document.querySelectorAll(".editor-header button")).find(r=>{let i=(r.getAttribute("aria-label")||r.textContent||"").trim();return(i==="Save"||i==="Publish")&&!r.disabled&&r.getAttribute("aria-disabled")!=="true"});if(n){n.click();return}t<40&&setTimeout(()=>e(t+1),50)};e(0)}function mB(e,t,o,n,r){let i=(0,sl.useRef)(null),s=(0,sl.useRef)(null);(0,sl.useEffect)(()=>{if(!Lo()||window.parent===window||!n||!e)return;let l=f=>{let u=(0,us.select)(il.store),m=(0,us.dispatch)(il.store),g=u.getBlockOrder();for(let b of f)if(b.kind==="core-text"){let x=g[b.blockIndex];if(!x)continue;m.updateBlockAttributes(x,{content:mee(b.to)})}else if(b.kind==="tsx-field"){let x=fee();if(typeof b.record=="number"&&x.spComponentText)x.spComponentText.edit(b.record,{[b.path]:b.to},{isCached:!1});else{let h=g[0];if(!h)continue;let y=u.getBlockAttributes(h)??{},w=u.getBlockName(h),R=w?x.spContentBlocks?.[w]:void 0,v=x.spInline?x.spInline.change(y,b.path,b.to,R?.required):{[b.path]:b.to};m.updateBlockAttributes(h,v)}}},d=(f,u)=>{if(typeof u=="number"&&u>0&&e.ownerDocument.defaultView?.scrollTo(0,u),!f){s.current=null;return}let m=(0,us.select)(il.store).getBlockOrder();if(f.kind==="core-text"){let g=m[f.blockIndex];if(!g)return;(0,us.dispatch)(il.store).selectBlock(g);let b=e.querySelector(`[data-block="${g}"]`),x=b?.matches('[contenteditable="true"]')?b:b?.querySelector('[contenteditable="true"]')??b;x&&(s.current=x,x.focus({preventScroll:!0}),uB(x,f.selectionStart,f.selectionEnd))}else if(f.kind==="tsx-field"){let g=`[data-sp-edit="${CSS.escape(f.path)}"]`,b=e.querySelector(g);b&&(s.current=b,b.click(),uB(b,f.selectionStart,f.selectionEnd))}},p=f=>{if(f.source!==window.parent||f.origin!==window.location.origin)return;let u=f.data;if(!(!u||typeof u!="object")){if(u.type==="spacepress:handover"){let m=Array.isArray(u.steps)?u.steps:[];m.length&&l(m);let g=()=>{d(u.active??null,u.scrollY),window.parent.postMessage({type:"spacepress:handover-done",postType:t,postId:o},window.location.origin),u.pendingSave&&gee()};m.length?requestAnimationFrame(()=>requestAnimationFrame(g)):g()}else if(u.type==="spacepress:handover-tail"&&u.text){let m=s.current;if(m&&m.isConnected){m.focus({preventScroll:!0});try{m.ownerDocument.execCommand("insertText",!1,u.text)}catch{}}}}};return window.addEventListener("message",p),()=>window.removeEventListener("message",p)},[e,t,o,n]),(0,sl.useEffect)(()=>{if(!Lo()||window.parent===window||!n||!e||!r)return;let l=`${t}:${o}`;if(i.current===l)return;let d=!1,p=()=>{if(d||i.current===l)return!1;let m=(0,us.select)(fB.store);if(m.getCurrentPostType()!==t||String(m.getCurrentPostId())!==o)return!1;let g=(0,us.select)(il.store).getBlockOrder();return!g.length||t==="sp_tsx_page"&&!e.querySelector("[data-sp-edit]")||!e.querySelector(".is-root-container")||!e.querySelector(`[data-block="${g[0]}"]`)?!1:(i.current=l,window.parent.postMessage({type:"spacepress:editor-ready",postType:t,postId:o},window.location.origin),!0)};if(p())return;let f=new MutationObserver(()=>{p()&&f.disconnect()});f.observe(e,{childList:!0,subtree:!0,attributes:!0});let u=window.setInterval(()=>{p()&&(f.disconnect(),window.clearInterval(u))},30);return()=>{d=!0,f.disconnect(),window.clearInterval(u)}},[e,t,o,n,r])}var sl,us,il,fB,gB=c(()=>{"use strict";sl=a(I(),1),us=a(Fe(),1),il=a(ps(),1),fB=a(Er(),1);Cr()});import{speak as xB}from"@wordpress/a11y";function BR(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function hB(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!BR(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function hee({target:e,source:t,position:o,finish:n}){let r=(0,kn.useSelect)(Ir.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,kn.useDispatch)(Ir.store),{setIsInserterOpened:p}=(0,kn.useDispatch)(Fb.store),f=(0,kn.useSelect)(x=>hB(x(Ir.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let x=hB(r,e,t,o);x&&(n(),t?(l([t],r.getBlockRootClientId(t),x.root,x.index),d(t),xB((0,Yt.__)("Block moved.","spacepress-admin"))):p({rootClientId:x.root,insertionIndex:x.index}))}let m=()=>void s(f.root,f.marker),g=()=>void i(),b={before:t?(0,Yt.__)("Move before","spacepress-admin"):(0,Yt.__)("Insert before","spacepress-admin"),inside:t?(0,Yt.__)("Move inside","spacepress-admin"):(0,Yt.__)("Insert inside","spacepress-admin"),after:t?(0,Yt.__)("Move after","spacepress-admin"):(0,Yt.__)("Insert after","spacepress-admin")};return(0,no.jsx)(Yn.MenuItem,{icon:{before:wc,inside:z1,after:yc}[o],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:u,children:b[o]})}function bB({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,kn.useDispatch)(Ir.store),i=(0,kn.useSelect)(d=>d(Ir.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,al.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,no.jsxs)(Yn.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Yt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,no.jsx)(Ir.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function yB(){let[e,t]=(0,al.useState)(null),[o,n]=(0,al.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,kn.useDispatch)(Ir.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,kn.useDispatch)(Fb.store),d=(0,kn.useSelect)(y=>y(Fb.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:m,validSource:g}=(0,kn.useSelect)(y=>{let w=y(Ir.store),R=w.getSelectedBlockClientId(),v=C=>w.getBlockEditingMode(C)!=="disabled",_=R&&v(R)?R:null;return{target:_,parent:_&&w.getBlockParents(_,!0).find(v),children:_&&o&&!w.areInnerBlocksControlled(_)?w.getBlockOrder(_):null,canMove:o&&_&&BR(w,_),validSource:!e||BR(w,e)}},[e,o]);(0,al.useEffect)(()=>{g?e&&p&&p!==e&&n(!0):t(null)},[e,p,g]);function b(){i(),n(!1)}function x(){t(null),b()}function h(y){b(),r(y)}return(0,no.jsx)(Yn.DropdownMenu,{label:e?(0,Yt.__)("Place block","spacepress-admin"):(0,Yt.__)("Block placement","spacepress-admin"),text:e?(0,Yt.__)("Place","spacepress-admin"):void 0,icon:Kg,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:y=>{if(!y)return b();d&&l(!1),n(!0)},children:()=>(0,no.jsxs)(no.Fragment,{children:[p&&p!==e&&(0,no.jsxs)(Yn.MenuGroup,{children:[["before","inside","after"].map(y=>(0,no.jsx)(hee,{target:p,source:e,position:y,finish:x},y)),!e&&m&&(0,no.jsx)(Yn.MenuItem,{icon:Kg,info:(0,Yt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),xB((0,Yt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Yt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,no.jsx)(Yn.MenuItem,{onClick:()=>{x(),r(e)},children:(0,Yt.__)("Cancel move","spacepress-admin")}),(0,no.jsxs)(Yn.MenuGroup,{label:(0,Yt.__)("Select","spacepress-admin"),children:[f&&(0,no.jsx)(bB,{id:f,choose:h}),u?.map((y,w)=>(0,no.jsx)(bB,{id:y,index:w,choose:h},y)),(0,no.jsx)(Yn.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Yt.__)("Open List View","spacepress-admin")})]})]})})}var al,Ir,Yn,kn,Fb,Yt,no,wB=c(()=>{"use strict";al=a(I(),1),Ir=a(ps(),1),Yn=a(Nt(),1),kn=a(Fe(),1),Fb=a(Er(),1),Yt=a($e(),1);et();no=a(S(),1)});var Hb=Ze((xFe,vB)=>{"use strict";vB.exports=window.wp.blocks});function bee(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function _B({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,cl.useState)(null),[s,l]=(0,cl.useState)(null),d=(0,ll.useSelect)(Bb.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,ll.useDispatch)(Bb.store),{setIsListViewOpened:m}=(0,ll.useDispatch)(jR.store),{order:g,current:b,multiple:x,canDuplicate:h,listOpen:y}=(0,ll.useSelect)(v=>{let _=v(Bb.store),C=_.getBlockOrder(),k=_.getSelectedBlockClientId(),P=[k&&_.getBlockHierarchyRootClientId(k),s,C[o??0],C[0]].find(A=>A!=null&&C.includes(A)),O=P&&_.getBlockName(P);return{order:C,current:P,multiple:_.hasMultiSelection(),canDuplicate:O&&_.getBlockEditingMode(P)==="default"&&(0,jb.hasBlockSupport)(O,"multiple",!0)&&_.canInsertBlockType(O,""),listOpen:v(jR.store).isListViewOpened()}},[s,o]),w=(r??t)&&!x;if((0,cl.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,cl.useLayoutEffect)(()=>{if(!w||!b)return;let v=e.ownerDocument,_=v.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),v.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let P=T.key==="Backspace",O=P?-1:1;if(!d.getAdjacentBlockClientId(b,O))return;let A=bee(v,P);if(!A||A!==b&&d.getBlockRootClientId(A)!==b)return;let U=A!==b&&d.getAdjacentBlockClientId(A,O);if(U&&P)return;T.preventDefault();let M=d.getBlockName(A);U&&M&&d.canRemoveBlock(A)&&d.canRemoveBlock(U)&&(0,jb.getBlockType)(M)?.merge&&u(A,U)};return e.addEventListener("keydown",k,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,w,t,d,u]),!b||g.length<2&&!w&&!t)return null;let R=g.indexOf(b);return(0,En.jsxs)("div",{className:"spacepress-section-focus",children:[(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:H1,label:t?(0,Ar.__)("Focus slide","spacepress-admin"):(0,Ar.__)("Focus section","spacepress-admin"),"aria-pressed":w,disabled:x,onClick:()=>i(!w)}),w&&(0,En.jsxs)(En.Fragment,{children:[(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ys,label:t?(0,Ar.__)("Previous slide","spacepress-admin"):(0,Ar.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void p(g[R-1],null)}),(0,En.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Ar.__)("Toggle List View","spacepress-admin"),"aria-pressed":y,onClick:()=>void m(!y),children:(0,En.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",g.length]})}),(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Vd,label:t?(0,Ar.__)("Next slide","spacepress-admin"):(0,Ar.__)("Next section","spacepress-admin"),disabled:R===g.length-1,onClick:()=>void p(g[R+1],null)}),n&&h&&(0,En.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:d0,label:t?(0,Ar.__)("Duplicate slide","spacepress-admin"):(0,Ar.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var cl,Bb,jb,ll,jR,Ar,En,SB=c(()=>{"use strict";cl=a(I(),1),Bb=a(ps(),1),jb=a(Hb(),1),ll=a(Fe(),1),jR=a(Er(),1),Ar=a($e(),1);et();wt();En=a(S(),1)});var zb=Ze((_Fe,RB)=>{"use strict";RB.exports=window.wp.preferences});function $b(e){return(0,Wb.useSelect)(t=>!!t(zR.store).get(pl,e),[e])}function EB(e,t,o,n){let[r,i]=(0,fi.useState)("design"),[s,l]=(0,fi.useState)(!1);(0,fi.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,fi.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,fi.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=xee,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let u=$b("markFields");return(0,fi.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",u&&p==="content")},[e,n,u,p]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function TB({mode:e,choose:t}){let o={content:{icon:T0,title:(0,ui.__)("Content","spacepress-admin"),info:(0,ui.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ui.__)("Design","spacepress-admin"),info:(0,ui.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:c0,title:(0,ui.__)("Interact","spacepress-admin"),info:(0,ui.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,dl.jsx)(fs.DropdownMenu,{label:(0,ui.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:qs,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,dl.jsx)(fs.MenuGroup,{children:["content","design","interact"].map(r=>(0,dl.jsx)(fs.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function PB({body:e,exit:t}){return(0,fi.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,dl.jsx)("div",{className:"spacepress-interact-exit",children:(0,dl.jsx)(fs.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ui.__)("Back to editing","spacepress-admin")})})}var fi,fs,ui,Wb,zR,dl,pl,wa,CB,kB,Ub,xee,UR=c(()=>{"use strict";fi=a(I(),1),fs=a(Nt(),1),ui=a($e(),1);et();Wb=a(Fe(),1),zR=a(zb(),1),dl=a(S(),1),pl="spacepress-admin";(0,Wb.dispatch)(zR.store).setDefaults(pl,{markFields:!0,pageStyles:!0});wa=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",CB="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",kB="[data-sp-shared][data-sp-shared]",Ub=":not(:focus-visible, :hover, [data-sp-revealed])",xee=`
	${wa} [data-sp-edit] { cursor: text }
	${wa} :is([data-sp-edit], [data-sp-edit-media], ${CB}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${wa} :is([data-sp-edit], [data-sp-edit-media])${Ub},
	body[data-sp-mark-fields] ${wa} ${CB}${Ub} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${wa} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Ub} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${wa} ${kB}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${wa} ${kB}${Ub} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function WR(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function MB(e,t){return t.isValid&&WR(e,t.clientId)&&(0,Fo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>MB(e,o))}function IB(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>WR(e,i)))return{};let n=new Set(t.filter(i=>(0,Fo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Fo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&MB(e,s)&&e.getBlockParents(i).every(l=>WR(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function AB(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Fo.createBlock)(e,n)}function OB(e){let[t,o]=(0,va.useState)(!1),[n]=(0,va.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Sc,label:(0,mi.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,$t.jsx)(yee,{names:n,...e,close:()=>o(!1)})]}):null}function yee({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,va.useState)(""),[s,l]=(0,va.useState)(),d=(0,ou.useSelect)(ul.store),{insertBlocks:p}=(0,ou.useDispatch)(ul.store),f=(0,ou.useSelect)(h=>IB(h(ul.store),e),[e]),u=Object.entries(f).flatMap(([h,y])=>{let w=(0,Fo.getBlockType)(h);if(!w)return[];let R=y&&(Fo.getBlockLabel??Fo.__experimentalGetBlockLabel)(w,y.attributes,"list-view"),v=w.title;return[v,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:h,title:v,label:R,block:y}]:[]}),m=u.find(h=>h.name===s)??u[0],g=(0,va.useMemo)(()=>m&&AB(m.name,m.block),[m?.name,m?.block]),b=(0,NB.useRefEffect)(h=>Nb(h,".block-editor-block-preview__content iframe",y=>Ab(y,t,o,!0)),[t,o]);function x(){let h=IB(d,e);if(!m||!Object.hasOwn(h,m.name))return;let{index:y,rootClientId:w}=d.getBlockInsertionPoint(),R=AB(m.name,h[m.name]);n(),p([(0,Fo.cloneSanitizedBlock)(R)],y,w,!0,null)}return(0,$t.jsx)(fl.Modal,{title:(0,mi.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,$t.jsxs)("div",{className:"spacepress-components",children:[(0,$t.jsxs)("div",{className:"spacepress-components__browse",children:[(0,$t.jsx)(fl.SearchControl,{label:(0,mi.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,$t.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:h,title:y,label:w})=>(0,$t.jsxs)("button",{type:"button","aria-pressed":m.name===h,onClick:()=>l(h),children:[y,w&&w!==y&&(0,$t.jsx)("span",{children:w})]},h))})]}),g?(0,$t.jsxs)("div",{className:"spacepress-components__detail",children:[(0,$t.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,$t.jsx)(ul.BlockPreview,{blocks:g},m.name)}),(0,$t.jsx)(fl.Button,{variant:"primary",onClick:x,children:(0,mi.sprintf)((0,mi.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,$t.jsx)("p",{role:"status",children:r?(0,mi.__)("No matching components.","spacepress-admin"):(0,mi.__)("No components can be inserted here.","spacepress-admin")})]})})}var va,ul,Fo,NB,fl,ou,mi,$t,DB=c(()=>{"use strict";va=a(I(),1),ul=a(ps(),1),Fo=a(Hb(),1),NB=a(Xr(),1);Mb();fl=a(Nt(),1),ou=a(Fe(),1),mi=a($e(),1);et();wt();$t=a(S(),1)});import{errorMessage as wee}from"@spacepress-admin/admin-toolkit";function VB({postId:e,postType:t}){let[o,n]=(0,_a.useState)(!1);return t!=="page"?null:(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Bd,label:(0,Tn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Kt.jsx)(vee,{postId:e,close:()=>n(!1)},e)]})}function vee({postId:e,close:t}){let[o,n]=(0,_a.useState)(""),[r,i]=(0,_a.useState)(""),[s,l]=(0,_a.useState)(!1),[d,p]=(0,_a.useState)(""),[f,u]=(0,_a.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let g=await(0,LB.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(g.edit)}catch(g){p(wee(g,(0,Tn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Kt.jsx)(Nr.Modal,{title:f?(0,Tn.__)("Draft created","spacepress-admin"):(0,Tn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)("p",{children:(0,Tn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Kt.jsx)(Nr.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Tn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Kt.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,Kt.jsx)("p",{children:(0,Tn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Kt.jsx)(Nr.Notice,{status:"error",isDismissible:!1,children:d}),(0,Kt.jsx)(Nr.TextControl,{label:(0,Tn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Kt.jsx)(Nr.TextControl,{label:(0,Tn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Tn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Kt.jsx)(Nr.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Tn.__)("Create draft","spacepress-admin")})]})})}var _a,LB,Nr,Tn,Kt,FB=c(()=>{"use strict";_a=a(I(),1),LB=a(_l(),1),Nr=a(Nt(),1);et();Tn=a($e(),1);wt();Kt=a(S(),1)});import{unlock as zB}from"@spacepress-admin/admin-toolkit";function $B(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function BB(e,t){return $B(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function GB(e,t,o){let n=(0,Mr.useSelect)(N=>N(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Xt.useState)(null),[l,d]=(0,Xt.useState)(null),p=$b("pageStyles"),[f,u]=(0,Xt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:b}=(0,Mr.useSelect)(N=>{let D=m&&N(UB.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[m,e,t]),x=m&&f?.postId===t&&f.postType===e?f:null,h=(0,Xt.useMemo)(()=>x?.styles.length?x.styles:r?.styles??Ree,[x,r]);(0,Xt.useEffect)(()=>{if(!m)return;let N=new AbortController;return(0,jB.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:N.signal}).then(D=>{N.signal.aborted||u(D)}).catch(()=>{N.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>N.abort()},[t,e,m,g,b]);let y=(0,Xt.useRef)(null),w=(0,Mr.useSelect)(N=>{if(r?.block==null||y.current===r)return null;let D=N(Kn.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:N(Gb.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,Mr.useDispatch)(Gb.store),v=(0,Mr.useSelect)(N=>{let D=N(Gb.store);return!o&&e==="sp_tsx_page"&&!D.hasSelectedBlock()?D.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,Mr.useDispatch)(_ee),C=(0,Xt.useRef)(null);(0,Xt.useEffect)(()=>{!v||C.current===t||(C.current=t,R(v,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[v,t,R,_]);let[k,T]=(0,Xt.useState)([]),P=(0,Xt.useRef)(void 0);(0,Xt.useLayoutEffect)(()=>{if(T([]),!i||!p||!x&&!r){P.current?.dispose(),P.current=void 0;return}P.current?.matches(i,h)||(P.current?.dispose(),P.current=VR(i,h)),P.current?.render(x?.layout,!1,x?.imageFields?{fields:x.imageFields,mount:T}:void 0)},[i,r,x,p,h]);let O=(0,Xt.useRef)(null),A=(0,Xt.useRef)(null),U=(0,gl.useRefEffect)(N=>()=>{P.current?.dispose(),P.current=void 0;let X=Array.from(N.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));A.current=X<0?null:X},[]),M=(0,gl.useRefEffect)(N=>{if(!(!x&&!r))return Nb(N,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let X=p?Ab(D,x?.layout,h):void 0,B=A.current??r?.block??null;O.current=B;let V=B===null?void 0:BB(D,B);return()=>{V?.(),X?.()}})},[p,r,x,h]),L=(0,gl.useRefEffect)(N=>{let D=O.current;if(D!=null)return O.current=null,BB(N,D);if(r?.block==null||y.current===r)return;let X=()=>{y.current=r};return $B(N,()=>x&&w?N.querySelector('[data-block="'+w+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),X(),w&&R(w,null)},X)},[r,x,w,R]);return{page:r,site:x,pageStyles:h,images:k,body:i,setBody:s,deck:l===r,styleRef:U,focusRef:L,revisionsRef:M}}function qB({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,children:s}){function l(){if(Lo()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(pa()??"/")}}let d=(0,gl.useViewportMatch)("medium"),p=(0,Mr.useSelect)(g=>zB(g(Kn.store)).isRevisionsMode(),[]),f=$b("pageStyles"),{toggle:u}=(0,Mr.useDispatch)(WB.store),m=!!t?.layout||o.length>0;return(0,Et.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,ml.__)("Page editing","spacepress-admin"),children:[e?(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Id,label:(0,ml.__)("Back to page","spacepress-admin"),onClick:l}):s,n&&!i.fixed&&(0,Et.jsx)(TB,{...i}),!d&&!p&&(0,Et.jsxs)(Et.Fragment,{children:[(0,Et.jsx)(Kn.EditorHistoryUndo,{size:"compact"}),(0,Et.jsx)(Kn.EditorHistoryRedo,{size:"compact"})]}),(0,Et.jsxs)(See,{children:[i.mode==="content"&&(0,Et.jsx)(HB,{scope:pl,name:"markFields",label:(0,ml.__)("Mark editable text","spacepress-admin")}),m&&(0,Et.jsx)(HB,{scope:pl,name:"pageStyles",label:(0,ml.__)("Use page styles","spacepress-admin")})]}),p&&m&&(0,Et.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Ic,label:(0,ml.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(pl,"pageStyles")}),e&&n&&!i.fixed&&(0,Et.jsx)(_B,{body:n,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Et.jsxs)(Et.Fragment,{children:[n&&(0,Et.jsx)(OB,{layout:t?.layout,styles:o}),(0,Et.jsx)(yB,{})]}),t?.canCopyPage&&(0,Et.jsx)(VB,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Et.jsx)(ZH,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Et.jsx)(Kn.PostLastRevision,{})]})}var Xt,jB,Kn,Gb,Mr,UB,gl,ml,WB,Et,_ee,HB,See,Ree,YB=c(()=>{"use strict";Xt=a(I(),1),jB=a(_l(),1);Mb();wB();SB();UR();DB();MR();FB();wt();et();Kn=a(Er(),1),Gb=a(ps(),1),Mr=a(Fe(),1),UB=a(Jt(),1),gl=a(Xr(),1),ml=a($e(),1),WB=a(zb(),1);Jo();Cr();Up();Et=a(S(),1),{interfaceStore:_ee,MoreMenuPreferenceItem:HB,ViewMoreMenuGroup:See}=zB(Kn.privateApis);Ree=[]});var KB=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='2e74083022']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2e74083022"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Cee,privateApis as kee}from"@wordpress/route";import{unlock as Eee,useRouter as Tee}from"@spacepress-admin/admin-toolkit";function XB(e,t,o){let n=Cee(),r=Tee(),i=Pee(),s=(0,ms.useRef)(t?null:e??null);(0,ms.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,ms.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,ms.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var ms,Pee,ZB=c(()=>{"use strict";ms=a(I(),1),{useCanGoBack:Pee}=Eee(kee)});function Iee(){let e=(0,QB.useSelect)(t=>t(ej.store).get("core","showIconLabels"),[]);(0,JB.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var JB,QB,ej,tj,oj=c(()=>{"use strict";JB=a(I(),1),QB=a(Fe(),1),ej=a(zb(),1);tj=Iee});import{useNavigate as Aee}from"@wordpress/route";function ij(e,t,o){let n=Aee(),r=(0,qb.useRef)(null),i=(0,nj.useSelect)(s=>{let l=s(rj.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,qb.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var qb,nj,rj,sj=c(()=>{"use strict";qb=a(I(),1),nj=a(Fe(),1),rj=a(Jt(),1)});function lj(e,t){let o=(0,Yb.useSelect)(r=>{let i=r(cj.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Nee.includes(i.code))return null;let s=r($R.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,Yb.useDispatch)($R.store);(0,aj.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var aj,Yb,cj,$R,Nee,dj=c(()=>{"use strict";aj=a(I(),1),Yb=a(Fe(),1),cj=a(Jt(),1),$R=a(Uc(),1),Nee=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Mee,useLinkProps as Oee}from"@wordpress/route";import{unlock as Dee,SiteIconBackButton as Lee}from"@spacepress-admin/admin-toolkit";function pj(){let{permalink:e,label:t}=(0,nu.useSelect)(n=>{let r=n(gi.store),i=r.getCurrentPostType(),s=i?n(uj.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,vt.jsx)(gi.PluginMoreMenuItem,{icon:V1,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,hl.__)("View post","spacepress-admin")}):null}function jee({to:e}){let t=hb(),o=(0,gs.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Pn.useEffect)(()=>{if(t)return iR(!0),()=>iR(!1)},[t]),t?.compact?(0,vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,hl.__)("Dashboard","spacepress-admin"),children:[(0,vt.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Id,label:(0,hl.__)("Go back","spacepress-admin"),onClick:()=>$p("admin")}),(0,vt.jsx)(gi.PluginMoreMenuItem,{icon:Xs,onClick:()=>$p("palette"),children:(0,hl.__)("Search","spacepress-admin")}),o&&(0,vt.jsx)(pj,{})]}):(0,vt.jsxs)(vt.Fragment,{children:[!t&&(0,vt.jsx)(Lee,{to:e}),o&&(0,vt.jsx)(pj,{})]})}function zee(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function Uee({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);tj(),ij(t,o,i),lj(t,o);let l=Mee(),d=(0,Pn.useRef)(),p=(0,gs.useRefEffect)(M=>{M.inert=!0;function L(){r!==null&&l({to:s})}return M.parentElement?.addEventListener("click",L),()=>{M.parentElement?.removeEventListener("click",L),M.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:m,images:g,body:b,setBody:x,deck:h,styleRef:y,focusRef:w,revisionsRef:R}=GB(t,o,n);mB(b,t,o,f,!!u);let v=EB(b,t,o,n),_=(0,gs.useMergeRefs)([y,w,n?p:null,d,x]),C=(0,Pn.useRef)(null),k=Oee({to:s}),T=(0,gs.usePrevious)(n)??n;(0,Pn.useEffect)(()=>{n!==T&&(n?C.current?.focus():d.current?.focus())},[n,T]);let P=XB({postType:t,postId:o},n,i),O=(0,nu.useSelect)(M=>M(gi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:A}=(0,nu.useDispatch)(gi.store);(0,Pn.useLayoutEffect)(()=>{O&&A("post-only")},[O,A]);let U=(0,Pn.useMemo)(()=>({...e,...P,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||v.mode==="interact"}),[e,n,P,v.mode]);return!t||!o?null:(0,vt.jsxs)("div",{ref:R,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,vt.jsxs)(Vee,{postType:t,postId:o,settings:U,styles:e.styles,forceDisableBlockTools:n,contentRef:_,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,vt.jsx)(Hee,{children:(0,vt.jsx)(qB,{canvas:v,page:f,site:u,pageStyles:m,body:b,deck:h,children:(0,vt.jsx)(jee,{to:zee(t,o,s)})})}),u&&g.map((M,L)=>(0,vt.jsx)(dB,{postId:o,postType:t,slot:M,interact:v.mode==="interact"},o+":"+L)),(0,vt.jsx)(Bee,{})]}),v.mode==="interact"&&(0,vt.jsx)(PB,{body:b,exit:v.exit}),(0,vt.jsx)(Fee,{isActive:!n}),n&&r!==null&&(0,vt.jsx)("a",{...k,className:G("spacepress-admin-site-editor__hyperlink",k.className),"aria-label":(0,hl.__)("Edit","spacepress-admin"),ref:C})]})}function Wee(e,t){let o=window.spAdmin?.native,n=o?Object.entries(o).find(([,r])=>r?.postType===e)?.[0]:void 0;return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var Pn,uj,nu,gi,hl,gs,vt,Vee,Fee,Hee,Bee,$ee,fj,mj=c(()=>{"use strict";we();wt();et();sR();Pn=a(I(),1),uj=a(Jt(),1),nu=a(Fe(),1),gi=a(Er(),1),hl=a($e(),1),gs=a(Xr(),1);Sb();RH();kH();oB();pB();gB();YB();UR();KB();ZB();oj();sj();dj();vt=a(S(),1),{Editor:Vee,FullscreenMode:Fee,BackButton:Hee,PreferencesModal:Bee}=Dee(gi.privateApis);$ee=(0,Pn.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");function o(n){return(0,vt.jsx)(Uee,{...n,entityEditorPath:Wee})}return{default:t(e(o))}}),fj=$ee});function ru({children:e}){return(0,gj.jsx)(Co,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var gj,GR=c(()=>{"use strict";es();gj=a(S(),1)});import{unlock as Gee}from"@spacepress-admin/admin-toolkit";function Yee({settings:e,template:t,postType:o,postId:n}){let r=(0,Kb.useRef)(null);return(0,hi.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,hi.jsx)(Or.BlockContextProvider,{value:{postId:n,postType:o},children:(0,hi.jsx)(qee,{value:t,settings:e,children:(0,hi.jsx)(Or.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,hi.jsxs)(hj.Disabled,{children:[(0,hi.jsx)(Or.__unstableEditorStyles,{styles:e.styles}),(0,hi.jsx)(Or.BlockList,{renderAppender:!1})]})})})})})}var Kb,hj,Or,hi,qee,Kee,bj,xj=c(()=>{"use strict";Kb=a(I(),1),hj=a(Nt(),1),Or=a(ps(),1);Sb();hi=a(S(),1),{ExperimentalBlockEditorProvider:qee}=Gee(Or.privateApis);Kee=(0,Kb.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Yee))}}),bj=Kee});function qR({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,wj.jsx)("iframe",{src:t.toString(),title:(0,yj.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var yj,wj,vj=c(()=>{"use strict";yj=a($e(),1),wj=a(S(),1)});var Sj=Ze((kHe,_j)=>{"use strict";_j.exports=window.wp.blockSerializationDefaultParser});function Xee(e){let t=(0,bi.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,bi.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,bi.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,bi.createBlock)("core/html",{content:e})]}function Rj(e,t,o){if(!cu(e))return;let n=(0,Xb.select)(YR.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,bi.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Xee(s.originalContent):[s]);(0,Xb.dispatch)(YR.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var bi,YR,Xb,Cj=c(()=>{"use strict";bi=a(Hb(),1),YR=a(Jt(),1),Xb=a(Fe(),1);ix()});import{unlock as Zee}from"@spacepress-admin/admin-toolkit";function*Ej(e){for(let t of e)yield t,t.innerBlocks&&(yield*Ej(t.innerBlocks))}function KR(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function kj(e){return e?Tj((0,XR.parse)(e)):void 0}async function Tj(e){let t=[];for(let o of Ej(e))if(o.blockName==="core/navigation"){t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>kj(KR(r)))):t.push(Zee((0,Ho.resolveSelect)(Bo.store)).getNavigationFallbackId().then(r=>(0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>kj(KR(i)))))}else o.blockName==="core/page-list"&&t.push((0,Ho.resolveSelect)(Bo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Jee(e){if(e)return Promise.allSettled([(0,Ho.resolveSelect)(Bo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ho.resolveSelect)(Bo.store).getEntityRecord("root","globalStyles",e)])}async function iu(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new bl("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Ho.resolveSelect)(Bo.store).getEntityRecord("postType",t,o).then(n=>{let r=KR(n),i=r?(0,XR.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&Rj(t,o,r),Tj(i)}),(0,Ho.resolveSelect)(Bo.store).canUser("update",{kind:"root",name:"site"}),(0,Ho.resolveSelect)(Bo.store).__experimentalGetCurrentGlobalStylesId().then(Jee),(0,Ho.resolveSelect)(Bo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ho,Bo,XR,bl,ZR=c(()=>{"use strict";Ho=a(Fe(),1),Bo=a(Jt(),1),XR=a(Sj(),1);Cj();bl=class extends Error{}});var Aj={};yt(Aj,{default:()=>Ij});import{privateApis as Qee}from"@wordpress/route";import{unlock as ete}from"@spacepress-admin/admin-toolkit";function ote(e){return"url"in e?(0,Sa.jsx)(qR,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Sa.jsx)(bj,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Sa.jsx)(fj,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function Ij({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=tte({from:e})??{},[n,r]=(0,su.useState)(),[i,s]=(0,su.useState)({isLoaded:!1,template:[]});if((0,su.useEffect)(()=>{let p=!1;return t&&nte(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof bl){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=ote,...d}=t;return i.isLoaded?(0,Sa.jsx)(l,{...d,template:i.template??[]}):(0,Sa.jsx)(ru,{children:(0,Sa.jsx)(Pj.ProgressBar,{})})}var su,Pj,Sa,tte,nte,Nj=c(()=>{"use strict";su=a(ye(),1),Pj=a(Nt(),1);mj();GR();xj();vj();ZR();Sa=a(S(),1),{useLoaderData:tte}=ete(Qee);nte=async(e,t)=>{try{await(t??iu(e))}catch(n){if(!t||!(n instanceof bl))throw n;await iu(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var Zj=a(lC(),1),Jj=a(_l(),1);var mC=a(Jt(),1),gC=a(Fe(),1),hC=a(rx(),1);ix();var bC=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,gC.select)(mC.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&cu(p));return t(l?{...e,path:(0,hC.addQueryArgs)(o,{_embed:"author"})}:e)};var ex=a(I(),1),tn=a(Fe(),1),SBe=a(ka(),1);import{privateApis as Nte}from"@wordpress/route";import{unlock as Mte}from"@spacepress-admin/admin-toolkit";var iC=a(I(),1),zj=a(ka(),1);we();var Uj=a($e(),1),oC=a(Fe(),1),nC=a(Jt(),1);import{privateApis as bte}from"@wordpress/route";import{Page as xte,useColorPreference as yte,unlock as wte}from"@spacepress-admin/admin-toolkit";we();var Tt=a(I(),1);wt();var Zb=a(ka(),1);et();var Dr=a(Nt(),1),Oj=a(Jt(),1),xl=a($e(),1),Jb=a(Xr(),1),Dj=a(Uh(),1),Xn=a(Fe(),1),Qb=a(Uc(),1),Lj=a(lS(),1);import{NavigableRegion as rte,useColorPreference as ite,Page as ste,unlock as ate,EntityValidityProvider as cte,formatDocumentTitle as Mj,useRouterState as QR,useSiteName as lte}from"@spacepress-admin/admin-toolkit";import{speak as dte}from"@wordpress/a11y";import{privateApis as pte}from"@wordpress/route";var fa=a(I(),1);es();var ss=a($e(),1),oR=a(Fe(),1);et();Jo();we();wt();var KV=a(Nt(),1);et();var HV=a(I(),1),BV=a(Nt(),1),jV=a(S(),1);import{privateApis as tJ}from"@wordpress/route";import{unlock as oJ}from"@spacepress-admin/admin-toolkit";var{createLink:nJ}=oJ(tJ);function rJ(e,t){return(0,jV.jsx)(BV.__experimentalItem,{as:"a",ref:t,...e})}var iJ=(0,HV.forwardRef)(rJ),sJ=nJ(iJ),ob=sJ;var GV=a(I(),1);wt();es();var rb=a(Nt(),1),qV=a($e(),1);et();wt();var zV=a(S(),1);function MS({badge:e}){return e==null||e===""?null:(0,zV.jsx)(m_,{children:String(e)})}var YV=a(ne(),1);et();var nb={home:Rc,dashboard:Rc,page:Cc,pages:Cc,post:Mc,verse:Mc,book:Tc,docs:Tc,postContent:Tc,postList:ch,list:ch,listView:Wg,table:cp,database:cp,grid:Sc,image:Ks,media:Ks,brush:Ui,calendar:d1,design:Ui,settings:Qr,cog:Qr,gear:Qr,clock:xh,location:Gg,star:fh,person:ih,mail:Ag,people:$i,pin:s0,users:$i,plugins:Ec,postAuthor:ih,comment:Zr,comments:Zr,commentContent:Zr,envelope:Ag,store:Zs,commerce:Zs,cart:Zs,products:Zs,globe:Jr,globals:Jr,shield:Pc,starEmpty:fh,identity:Pc,lock:Q1,mapMarker:Gg,key:Y1,tool:Gi,tools:Gi,chartBar:Wi,analytics:Wi,layout:X1,box:c1,archive:Pd,bell:Md,tag:R0,time:xh,category:mg,code:Tg,file:Og,wordpress:gp,styles:Ic,navigation:Xg,payment:kc,paragraph:Jg,"admin-home":Rc,"admin-page":Cc,"admin-post":Mc,"admin-media":Ks,"admin-comments":Zr,"admin-appearance":Ui,"admin-plugins":Ec,"admin-users":$i,"admin-tools":Gi,"admin-settings":Qr,"admin-generic":Qr,"admin-site":Jr,"admin-site-alt3":Jr,"admin-network":Jr,"admin-customizer":Ic,"admin-links":Xg,"book-alt":Tc,"chart-bar":Wi,"chart-area":Wi,"chart-line":Wi,"chart-pie":Wi,"editor-code":Tg,"editor-table":cp,"grid-view":Sc,"list-view":Wg,"media-document":Og,"media-archive":Pd,"shield-alt":Pc,"wordpress-alt":gp,groups:$i,networking:Jr,"products-alt":Zs,money:kc,"money-alt":kc,art:Ui,category_icon:mg};function UV(e){let t=e.trim();if(t){if(Object.hasOwn(nb,t))return nb[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(nb,o))return nb[o]}}}var aJ={dashboard:Rc,settings:Qr,"settings-general":Qr,"settings-users":$i,"settings-reading":Jg,"settings-discussion":Zr,"settings-plugins":Ec,"settings-tools":Gi,"settings-deployments":Pd,"settings-experiments":Gi,page:Cc,post:Mc,plugins:Ec,attachment:Ks,media:Ks,comment:Zr,comments:Zr,globals:Jr,tools:Gi,users:$i,"users-identity":Pc,classic:gp,finance:kc};function WV(e){for(let[t,o]of Object.entries(aJ))e(t,{icon:o})}var Rr=a(S(),1);function $V(e){return(0,GV.isValidElement)(e)&&(e.type===YV.SVG||e.type==="svg")}function OS(e){if($V(e))return(0,Rr.jsx)(qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Rr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=UV(e);if($V(t))return(0,Rr.jsx)(qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,Rr.jsx)(rb.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function ib(){return(0,Rr.jsx)(qe,{icon:(0,qV.isRTL)()?y1:_1})}function ts({icon:e,badge:t,trailing:o,children:n}){return(0,Rr.jsxs)(Co,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[OS(e),(0,Rr.jsx)(rb.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Rr.jsx)(MS,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var qc=a(S(),1);function Fp({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,qc.jsx)(ts,{icon:t,badge:n,children:o});return s?(0,qc.jsxs)(KV.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:G("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,qc.jsx)(qe,{icon:n1,size:20})]}):(0,qc.jsx)(ob,{to:r,className:G("spacepress-admin-sidebar-navigation-item",e),children:l})}we();var XV=a(Nt(),1);var sb=a(S(),1);function DS({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,sb.jsx)(XV.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,sb.jsx)(ts,{icon:o,badge:r,trailing:(0,sb.jsx)(ib,{}),children:n})})}we();var ZV=a(I(),1);wt();var Yc=a(Nt(),1);et();var JV=a(Xr(),1),QV=a(Fe(),1);Jo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ii=a(S(),1),cJ=.2;function LS({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,QV.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,ZV.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,JV.useReducedMotion)();return(0,ii.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ii.jsx)(Yc.__experimentalItem,{className:G("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,ii.jsx)(ts,{icon:o,badge:r,trailing:(0,ii.jsx)(qe,{icon:h1,className:G("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,ii.jsx)(Yc.__unstableAnimatePresence,{initial:!1,children:i&&(0,ii.jsx)(Yc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:cJ,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,ii.jsx)(Fp,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var ab=a(S(),1);function VS({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,ab.jsx)(ob,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,ab.jsx)(ts,{icon:o,badge:r,trailing:(0,ab.jsx)(ib,{}),children:n})})}wt();es();var Kc=a(Nt(),1),cb=a($e(),1);et();var tF=a(Xr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var os=a(S(),1);import{useNavigate as lJ}from"@wordpress/route";var dJ=.3,eF=e=>({x:e==="forward"?100:-100,opacity:0}),pJ={initial:eF,animate:{x:0,opacity:1},exit:eF};function FS({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,cb.isRTL)()?Vd:Ys,d=(0,tF.useReducedMotion)(),p=lJ(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,os.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,os.jsx)(Kc.__unstableAnimatePresence,{initial:!1,children:(0,os.jsxs)(Kc.__unstableMotion.div,{custom:n,variants:pJ,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:dJ,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,os.jsxs)(Co,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,os.jsx)(Ue,{icon:l,onClick:f,label:(0,cb.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,os.jsx)(Kc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}wt();es();var oF=a(Nt(),1);et();var Hp=a($e(),1),nF=a(ye(),1),rF=a(Fe(),1),iF=a(Jt(),1);Jo();import{Link as uJ}from"@wordpress/route";import{unlock as fJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var qt=a(S(),1),{Menu:da}=fJ(oF.privateApis);function mJ(){let{currentUser:e,logoutUrl:t}=(0,rF.useSelect)(i=>{let{getCurrentUser:s}=i(iF.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,nF.useState)();return(0,qt.jsx)(la.Provider,{delay:0,children:(0,qt.jsxs)(la.Root,{children:[(0,qt.jsxs)(da,{onOpenChange:()=>{},children:[(0,qt.jsx)(da.TriggerButton,{render:(0,qt.jsx)(la.Trigger,{"aria-label":(0,Hp.__)("Account","spacepress-admin"),render:(0,qt.jsx)(ho,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,qt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,qt.jsx)(qe,{size:22,icon:A1})})}),(0,qt.jsxs)(da.Popover,{children:[(0,qt.jsx)(da.Item,{render:(0,qt.jsx)(uJ,{to:"/profile"}),children:(0,qt.jsx)(da.ItemLabel,{children:(0,Hp.__)("Profile","spacepress-admin")})}),(0,qt.jsx)(da.Item,{render:(0,qt.jsx)("a",{href:t}),children:(0,qt.jsx)(da.ItemLabel,{children:(0,Hp.__)("Log out","spacepress-admin")})})]})]}),(0,qt.jsx)(la.Popup,{children:(0,Hp.__)("Account","spacepress-admin")})]})})}var sF=mJ;we();wt();var db=a(Fe(),1),rs=a($e(),1),NF=a(Jt(),1),MF=a(cF(),1);et();var Jc=a(dF(),1),OF=a(Uh(),1),ZS=a(rx(),1);Up();import{SiteIconLink as EJ}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var kr=a(S(),1),TJ={displayShortcut:Jc.displayShortcut.primary("k"),ariaKeyShortcut:Jc.rawShortcut.primary("k"),label:Jc.shortcutAriaLabel.primary("k")};function PJ(){let{homeUrl:e,siteTitle:t}=(0,db.useSelect)(l=>{let{getEntityRecord:d}=l(NF.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,ZS.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,db.useDispatch)(OF.store),n=(0,rs.__)("Open command palette","spacepress-admin"),r=pa(),i,s;return r?r==="/"?(i={href:KS(e,r),"aria-label":(0,rs.__)("Back to site","spacepress-admin")},s=(0,rs.__)("\u2190 Back to site","spacepress-admin")):(i={href:KS(e,r),"aria-label":(0,rs.sprintf)((0,rs.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,ZS.filterURLForDisplay)(e):"/"),(0,kr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,kr.jsx)(EJ,{to:"/","aria-label":(0,rs.__)("Go to the Dashboard","spacepress-admin")}),(0,kr.jsx)(xp,{...i,className:G("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,kr.jsxs)("span",{children:[(0,kr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,MF.decodeEntities)(t)}),(0,kr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,kr.jsx)(yn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,kr.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:Xs,onClick:()=>o(),size:"compact",label:n,shortcut:TJ})})]})}var DF=PJ;var Wp=a(I(),1),FF=a(Fe(),1);Jo();import{useMatches as AJ}from"@spacepress-admin/admin-toolkit";var LF=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},IJ=(e,t,o)=>{if(!o||o===e)return!1;let n=LF(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},pb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=LF(e),r=null,i=0;for(let s of t)s.to&&IJ(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Qc=(e,t)=>e?t.find(o=>o.id===e):void 0,JS=(e,t)=>{let o=Qc(Qc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:JS(o.id,t)},VF=(e,t)=>{let o=Qc(Qc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},QS=(e,t)=>{let o=Qc(e,t);if(o)return o.parent_type==="submenu"?o.id:QS(Qc(o.parent,t)?.id,t)};var NJ=(e,t)=>{if(e)return e.parent_type==="drilldown"?JS(e.id,t):QS(e.id,t)},eR=(e,t)=>{let o=pb(e,t);return[NJ(o,t),VF(o?.id,t)]};function HF(){let e=AJ(),t=(0,FF.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Wp.useState)(()=>eR(o,t)[0]),[i,s]=(0,Wp.useState)(()=>eR(o,t)[1]);return(0,Wp.useEffect)(()=>{let[l,d]=eR(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}wt();var jF=a(Nt(),1);et();var is=a($e(),1);import{Link as MJ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var Wn=a(S(),1),OJ={info:G1,warning:u1,star:v0,bell:Md},BF={primary:"solid",secondary:"outline",link:"minimal"},DJ={info:(0,is.__)("Information","spacepress-admin"),warning:(0,is.__)("Warning","spacepress-admin"),urgent:(0,is.__)("Urgent","spacepress-admin"),error:(0,is.__)("Error","spacepress-admin")},LJ={info:"info",warning:"warning",urgent:"error",error:"error"};function zF({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?OJ[e.icon]:void 0,o=e.action?.style&&BF[e.action.style]?BF[e.action.style]:"outline";return(0,Wn.jsx)(jF.Notice,{status:LJ[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,Wn.jsxs)(yn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,Wn.jsx)(qe,{icon:t,size:24,"aria-label":(0,is.sprintf)((0,is.__)("%s notification","spacepress-admin"),DJ[e.severity]||e.severity)}),(0,Wn.jsxs)(yn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,Wn.jsxs)(yn,{direction:"column",children:[(0,Wn.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,Wn.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,Wn.jsx)(ho,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,Wn.jsx)(MJ,{to:e.action.url}),children:e.action.text})]})]})})}var UF=a(I(),1);es();var ub=a($e(),1),fb=a(Nt(),1),ua=a(S(),1);import{Page as VJ}from"@spacepress-admin/admin-toolkit";var ai=class extends UF.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,ua.jsx)(VJ,{title:(0,ub.__)("Something went wrong","spacepress-admin"),children:(0,ua.jsxs)(Co,{direction:"column",gap:4,align:"flex-start",children:[(0,ua.jsx)("div",{style:{width:"100%"},children:(0,ua.jsx)(fb.Notice,{status:"error",isDismissible:!1,children:(0,ub.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,ua.jsx)(fb.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,ub.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var mb=a(I(),1);wt();var WF=a(Fe(),1),gb=a($e(),1),$F=a(Nt(),1);Jo();var Lt=a(S(),1);import{Link as FJ,useNavigate as HJ}from"@wordpress/route";import{unlock as BJ}from"@spacepress-admin/admin-toolkit";var{Menu:Sn}=BJ($F.privateApis);function GF(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function qF(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!GF(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function jJ(e){if(!(e.callback||!e.to))return GF(e)?(0,Lt.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Lt.jsx)(FJ,{to:e.to})}function zJ(e,t){return(0,Lt.jsx)(Sn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:qF(e,t),children:e.label?(0,Lt.jsx)(Sn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function UJ(e,t){return(0,Lt.jsxs)(mb.default.Fragment,{children:[(0,Lt.jsx)(Sn.Separator,{}),(0,Lt.jsxs)(Sn.Group,{children:[e.label&&(0,Lt.jsx)(Sn.GroupLabel,{children:e.label}),tR(e.children,t)]})]},`group-${e.id}`)}function WJ(e,t){return(0,Lt.jsxs)(Sn,{children:[(0,Lt.jsx)(Sn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Lt.jsx)(Sn.ItemLabel,{children:e.label})}),(0,Lt.jsx)(Sn.Popover,{children:tR(e.children,t)})]},`submenu-${e.id}`)}function tR(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?UJ({...o,children:n},t):WJ({...o,children:n},t):zJ(o,t)})}function $J({icon:e,item:t}){let[o,n]=(0,mb.useState)(!1),r=qF(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,gb.sprintf)((0,gb.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:jJ(t)})}function GJ({parent:e,icon:t,label:o}){let n=(0,WF.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=HJ();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Lt.jsx)($J,{icon:t,item:n[0]}):(0,Lt.jsxs)(Sn,{children:[(0,Lt.jsx)(Sn.TriggerButton,{render:(0,Lt.jsx)(Ue,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Lt.jsx)(Sn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:tR(n,i)})]})}var YF=GJ;var kt=a(S(),1),KF=["home","content","commerce","data","site","extensions"],XF={content:(0,ss.__)("Content","spacepress-admin"),commerce:(0,ss.__)("Commerce","spacepress-admin"),data:(0,ss.__)("Data","spacepress-admin"),site:(0,ss.__)("Manage","spacepress-admin"),extensions:(0,ss.__)("Extensions","spacepress-admin"),system:(0,ss.__)("System","spacepress-admin")};function qJ(e,t){return t||(e in XF?XF[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function YJ(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:qJ(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!KF.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...KF,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function KJ(){let e=(0,oR.useSelect)(h=>h(ke).getCurrentNudge(),[]),[t,o]=(0,fa.useState)(),[n,r,i,s]=HF(),l=(0,oR.useSelect)(h=>h(ke).getMenuItems(),[]),d=(0,fa.useMemo)(()=>l.find(h=>h.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:h,direction:y})=>{o(y),r(h)},u=h=>{s(i===h?void 0:h)},m=(0,fa.useMemo)(()=>l.filter(h=>h.parent===n),[l,n]),g=(0,fa.useMemo)(()=>d?.parent!==void 0?l.find(({id:h})=>h===d.parent):l[0],[d,l]),b=h=>h.parent_type==="dropdown"?(0,kt.jsx)(LS,{id:h.id,className:"spacepress-admin-sidebar-navigation-item",icon:h.icon,badge:h.badge,isExpanded:i===h.id,onToggle:()=>u(h.id),children:h.label},h.id):h.parent_type==="drilldown"?(0,kt.jsx)(DS,{id:h.id,icon:h.icon,badge:h.badge,onNavigate:f,children:h.label},h.id):h.parent_type==="submenu"?(0,kt.jsx)(VS,{id:h.id,to:h.to,icon:h.icon,badge:h.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:h.label},h.id):(0,kt.jsx)(Fp,{to:h.to,icon:h.icon,badge:h.badge,children:h.label},h.id),x=(0,fa.useMemo)(()=>d?null:YJ(m),[d,m]);return(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,kt.jsx)(DF,{}),(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,kt.jsx)(FS,{isRoot:!d,title:d?d.label:"",backMenuItem:g,animationDirection:t,navigationKey:p,onNavigate:f,content:x?(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:x.map(h=>(0,kt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":h.key,children:[h.label&&(0,kt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:h.label}),(0,kt.jsx)("div",{role:"list",children:h.items.map(b)})]},h.key))}):(0,kt.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,kt.jsx)(ai,{children:(0,kt.jsx)(zF,{nudge:e})}),(0,kt.jsx)(Co,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,kt.jsxs)(Co,{direction:"row",align:"center",justify:"space-between",children:[(0,kt.jsx)(sF,{}),(0,kt.jsx)(Co,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,kt.jsx)(YF,{parent:"wp-logo",icon:qd,label:(0,ss.__)("Help","spacepress-admin")})})]})})]})}var nR=KJ;var ma=a(Uh(),1),ga=a(ye(),1),el=a($e(),1);sR();var bb=a(Fe(),1);import{useNavigate as ZJ}from"@wordpress/route";Jo();function JJ(){let e=ZJ(),t=(0,bb.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,ga.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,el._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,el.sprintf)((0,el.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:OS(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function QF(){return(0,ma.useCommandLoader)({name:"spacepress-admin/navigate",hook:JJ}),null}function eH(){let e=(0,bb.useRegistry)(),t=hb(),o=(0,ga.useRef)(!1);(0,ga.useLayoutEffect)(()=>JF(()=>{o.current=!0,e.dispatch(ma.store).open()}),[e]),(0,ga.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(ma.store).isOpen()?o.current||(e.dispatch(ma.store).close(),$p("palette")):o.current=!1},ma.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var xb=a(Fe(),1),tH="core",aR=!1;async function cR(){if(!aR){aR=!0;try{await(0,xb.resolveSelect)(tH).getPostTypes({per_page:-1})}catch{aR=!1}}}function QJ(){try{let t=(0,xb.select)(tH)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var eQ=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function tQ(e,t){let o=t.filter(n=>n.slug!=="product");return eQ.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function oQ(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function nQ(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=oQ(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function lR(e,t){try{let o=QJ(),n=e.flatMap(i=>tQ(i.path,o));return{menuItems:nQ(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Jo();var dR=a(ye(),1);Cr();var oH=a(Fe(),1),nH=a(Jt(),1);import{useEntityValidity as rQ}from"@spacepress-admin/admin-toolkit";function yb(){let{isEntityValid:e,documentChanges:t}=rQ(),o=(0,oH.useSelect)(i=>i(nH.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function pR(){let{isDirty:e}=yb();return(0,dR.useEffect)(()=>{_F(e)},[e]),(0,dR.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var tl=a(I(),1);import{unlock as iQ}from"@spacepress-admin/admin-toolkit";import{privateApis as sQ}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var uR=a(S(),1),{useRouterState:aQ}=iQ(sQ),cQ=150;function fR(){let{isLoading:e,isTransitioning:t}=aQ({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,tl.useState)(0),[r,i]=(0,tl.useState)(!1);return(0,tl.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},cQ);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,tl.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,uR.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,uR.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}Cr();wt();es();var mR=a(Jt(),1),ha=a(Fe(),1),iH=a(Gp(),1),$n=a($e(),1);et();var sH=a(Uc(),1),ci=a(I(),1);import{errorMessage as lQ,getNoticeFromSettledResults as dQ,saveDirtyEntitiesSettled as pQ,useBlocker as uQ,useRouter as fQ}from"@spacepress-admin/admin-toolkit";var Rn=a(S(),1),mQ={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function gR(){let e=fQ(),t=(0,ha.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=yb(),{clearEntityRecordEdits:s}=(0,ha.useDispatch)(mR.store),{createErrorNotice:l}=(0,ha.useDispatch)(sH.store),d=(0,ha.useSelect)(k=>i.some(T=>k(mR.store).isSavingEntityRecord(T.kind,T.name,T.key)),[i]),[p,f]=(0,ci.useState)(!1),u=(0,ci.useRef)(!1),m=(0,ci.useRef)(!1),g=(0,ci.useRef)(i),b=(0,ci.useRef)(n);b.current=n;let x=p||d||!!r?.saving,h=uQ({shouldBlockFn:({current:k,next:T})=>b.current&&k.pathname!==T.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,ci.useEffect)(()=>e.subscribe("onResolved",()=>{if(m.current){for(let k of g.current)k.key!==void 0&&s(k.kind,k.name,k.key);m.current=!1,g.current=[]}}),[s,e]);let y=o?(0,$n.__)("Save changes before leaving?","spacepress-admin"):(0,$n.__)("Fix errors before leaving?","spacepress-admin"),w=o?(0,$n.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,$n.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),R=(0,$n.__)("Discard changes","spacepress-admin"),v=o?(0,$n.__)("Save changes","spacepress-admin"):(0,$n.__)("Continue editing","spacepress-admin"),_=k=>void l(k,{...mQ,icon:(0,Rn.jsx)(qe,{icon:D1})}),C=()=>{m.current=!1,g.current=[],h.reset?.()};return h.status==="blocked"?(0,Rn.jsx)(oi.Root,{open:!0,title:y,onOpenChange:k=>{k||C()},children:(0,Rn.jsxs)(oi.Popup,{children:[(0,Rn.jsxs)(oi.Header,{children:[(0,Rn.jsx)(oi.Heading,{}),(0,Rn.jsx)(oi.CloseIcon,{})]}),(0,Rn.jsx)("p",{children:w}),(0,Rn.jsxs)(oi.Footer,{children:[(0,Rn.jsx)(ho,{variant:"minimal",tone:"neutral",disabled:x,onClick:()=>{m.current=!0,g.current=[...i],(0,iH.doAction)("spAdmin.unsavedChangesDiscarded"),h.proceed()},children:R}),(0,Rn.jsx)(ho,{loading:o&&x,disabled:x,loadingAnnouncement:(0,$n.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){C();return}if(!u.current){u.current=!0,f(!0),m.current=!1,g.current=[];try{let k=await pQ({registry:t,dirtyEntityRecords:i});if(r?.dirty&&k.push(...await Promise.allSettled([r.save()])),k.every(P=>P.status==="fulfilled")){h.proceed();return}let T=dQ({results:k,messages:{error:(0,$n.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});T.kind==="error"&&_(T.message)}catch(k){_(lQ(k,(0,$n.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:v})]})]})}):null}var De=a(S(),1),ute=(0,Tt.lazy)(()=>import("@spacepress-admin/ai-agent")),fte=(0,Tt.lazy)(()=>Promise.resolve().then(()=>(Nj(),Aj))),{Outlet:JR,useLoaderData:Vj}=ate(pte),mte=.2,yl=(0,Tt.createContext)("");function gte(e){let t=(0,Tt.useRef)(!1),o=QR({select:m=>m.location.pathname}),n=Vj({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=lte(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Xn.useSelect)(m=>({labels:!l&&i?m(Oj.store).getPostType(i)?.labels:void 0,menuItems:m(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,Tt.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=pb(o,p);if(m){let x=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:Mj(m,x,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let b=g.parent?p.find(x=>x.id===g.parent)?.label:void 0;return{fullTitle:Mj(g.label,b,s),leafTitle:g.label}},[o,l,i,d,p,s]);(0,Tt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Tt.useEffect)(()=>{u&&vF(u)},[u]),(0,Tt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&dte(u,"assertive")},[u])}function hte(){let e=(0,Xn.useSelect)(h=>h(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=ite(),o=(0,Jb.useViewportMatch)("medium","<"),[n,r]=(0,Tt.useState)(!1),i=(0,Dr.__unstableUseNavigateRegions)(),s=(0,Jb.useReducedMotion)(),l=QR({select:h=>String(h.matches.at(-1)?.routeId??"")}),d=QR({select:h=>h.location.pathname});gte(l),QF(),eH();let{createErrorNotice:p}=(0,Xn.useDispatch)(Qb.store);function f(h){p((0,xl.sprintf)((0,xl.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),h))}let{canvas:u}=Vj({from:l})??{};(0,Tt.useEffect)(()=>{r(!1)},[d,o]);let m=Lo(),g=u?.isPreview&&o&&!m;(0,Tt.useEffect)(()=>{wF(d)},[d]),(0,Tt.useEffect)(()=>{if(!e)return;let h=!0,y;return cR(),import("@spacepress-admin/ai-agent").then(({store:w})=>{h&&(y=w,(0,Xn.dispatch)(w).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>lR((0,Xn.select)(ke).getRoutes(),(0,Xn.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{h=!1,y&&(0,Xn.dispatch)(y).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(Ue,{variant:"minimal",tone:"neutral",icon:t0,onClick:()=>r(!0),label:(0,xl.__)("Open sidebar","spacepress-admin"),size:"compact"}),x={type:"tween",duration:s?0:mte,ease:"easeOut"};return(0,De.jsx)(Dr.SlotFillProvider,{children:(0,De.jsxs)(cte,{children:[(0,De.jsxs)(Zb.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(fR,{}),(0,De.jsxs)(Zb.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,De.jsx)(ste.SidebarToggleFill,{children:b}),(0,De.jsx)(pR,{}),(0,De.jsx)(gR,{}),(0,De.jsx)(Dj.CommandMenu,{}),(0,De.jsx)(Qb.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:G("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(Dr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(Dr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:x,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:h=>{h.key==="Escape"&&r(!1)}})}),(0,De.jsx)(Dr.__unstableAnimatePresence,{children:o&&n&&!m&&(0,De.jsx)(Dr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:x,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(nR,{})})}),!o&&!m&&(0,De.jsx)(rte,{ariaLabel:(0,xl.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(nR,{})})}),(0,De.jsx)(yl.Provider,{value:"base",children:(0,De.jsx)(JR,{})}),(0,De.jsx)(yl.Provider,{value:"stage",children:(0,De.jsx)(JR,{})}),(0,De.jsx)(yl.Provider,{value:"inspector",children:(0,De.jsx)(JR,{})}),u&&(0,De.jsx)(Zb.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:G("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":g}),children:(0,De.jsx)(ai,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(fte,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(Lj.PluginArea,{onError:f}),e&&(0,De.jsx)(ai,{children:(0,De.jsx)(Tt.Suspense,{fallback:null,children:(0,De.jsx)(ute,{})})})]})})}var eC=hte;GR();ZR();function Fj(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}jp();Cr();Up();var en=a(S(),1),{createRootRoute:vte,createRoute:Hj,createRouter:_te,createLazyRoute:Ste,createBrowserHistory:Wj,useLoaderData:Rte,parseHref:$j}=wte(bte),au=e=>import(e);function rC({children:e,wrapperClassname:t}){let{themeColorSettings:o}=yte();return(0,en.jsx)(zj.ThemeProvider,{color:o.app,children:(0,en.jsx)("div",{className:G("spacepress-admin-layout__surface",t),children:(0,en.jsx)(ai,{children:e})})})}function Cte(){let e=(0,iC.useContext)(yl);if(!e)return(0,en.jsx)(eC,{});if(e==="stage")return(0,en.jsx)(rC,{wrapperClassname:"is-stage",children:(0,en.jsx)(xte,{children:(0,en.jsx)(ru,{children:(0,en.jsx)("h1",{children:(0,Uj.__)("Route not found","spacepress-admin")})})})})}var tC=vte({component:eC,loader:async()=>{await Promise.all([(0,oC.resolveSelect)(nC.store).getEntityRecord("root","__unstableBase"),(0,oC.resolveSelect)(nC.store).getCurrentUser()])}});function Bj(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=iu(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function kte(e,t){return function(){let{inspector:n}=Rte({from:e})??{};switch((0,iC.useContext)(yl)){case"inspector":return t.inspector&&n?(0,en.jsx)(rC,{wrapperClassname:"is-inspector",children:(0,en.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,en.jsx)(rC,{wrapperClassname:"is-stage",children:(0,en.jsx)(t.stage,{})}):null}return null}}var jj=({search:e})=>({search:e});function Ete(e,t,o){return o?e.lazy(()=>au(o).then(n=>Ste(t)({component:kte(t,n)}))):e}var Tte=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?Hj({getParentRoute:()=>tC,loaderDeps:jj,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await au(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await au(n);if(s)return Bj({...o,...s})(i)}}):Hj({getParentRoute:()=>tC,loaderDeps:jj,path:o.path,loader:Bj(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return Ete(r,o.path,o.content_module)});return tC.addChildren(t)};function Gj(e){let t=pa();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),Xc(o)}function Pte(e){return Wj({parseLocation:()=>{let t=new URL(window.location.href),o=XS(WS(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return $j(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of US())n.set(r,i);return Gj(`${window.location.pathname}?${n}`)}})}function Ite(){let e=Lo();return Wj({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=XS(e?WS(t):t);return $j(o,window.history.state)},createHref:e?yF:Gj})}function Ate(e){if(!pa())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,lb(i),s),e.replace=(r,i,s)=>n(r,lb(i),s),e}var qj=(e=[])=>{let t=Tte(e),{mountPath:o}=Bp(),n=Fj(window.location.pathname,o)==="browser"?Ite():Pte(o),r=Ate(n);return _te({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:Cte,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};jp();Cr();Up();Jo();var Yj=a(Fe(),1);Jo();var Xj=a(S(),1);function Kj(){let t=(0,Yj.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,Xj.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var wl=a(S(),1),{RouterProvider:Ote}=Mte(Nte);Jj.default.use(bC);function Dte(){let e=(0,tn.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,ex.useMemo)(()=>qj(e),[e]);return(0,wl.jsx)(Ote,{router:t})}async function Lte(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};kF(l),SF(l),AF(l),e.forEach((0,tn.dispatch)(ke).registerRoute),t.forEach(p=>{(0,tn.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,tn.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),WV((0,tn.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await au(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,tn.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,tn.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,tn.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,Zj.createRoot)(s);return d.render((0,wl.jsxs)(ex.StrictMode,{children:[(0,wl.jsx)(Dte,{}),(0,wl.jsx)(Kj,{})]})),()=>{d.unmount();for(let p of e)(0,tn.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,tn.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,tn.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var Vte=Lte;var Lr=a(Fe(),1);Jo();function Fte(e,t){(0,Lr.dispatch)(ke).updateMenuItem(e,t)}function Hte(e){(0,Lr.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function Bte(e){(0,Lr.dispatch)(ke).setNudges(e)}function jte(e){(0,Lr.dispatch)(ke).registerDashboardNotice(e)}function zte(e){(0,Lr.dispatch)(ke).unregisterDashboardNotice(e)}function Ute(e,t){(0,Lr.dispatch)(ke).updateDashboardNotice(e,t)}function Wte(e){(0,Lr.dispatch)(ke).registerModal(e)}function $te(e){(0,Lr.dispatch)(ke).unregisterModal(e)}function Gte(e){(0,Lr.dispatch)(ke).setDashboardContext(e)}Jo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}jp();Cr();export{lR as buildSitemapData,Vte as init,Lo as isEmbedded,cR as preloadSitemapData,jte as registerDashboardNotice,Wte as registerModal,Gte as setDashboardContext,Bte as setNudges,Bp as siteConfig,ke as store,zte as unregisterDashboardNotice,$te as unregisterModal,Hte as unregisterSiteHubHelpMenuItem,Ute as updateDashboardNotice,Fte as updateMenuItem};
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
