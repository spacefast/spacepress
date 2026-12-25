import '__i18n__';
var oW=Object.create;var Qx=Object.defineProperty;var nW=Object.getOwnPropertyDescriptor;var rW=Object.getOwnPropertyNames;var iW=Object.getPrototypeOf,sW=Object.prototype.hasOwnProperty;var c=(e,t)=>()=>(e&&(t=e(e=0)),t);var Je=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),St=(e,t)=>{for(var o in t)Qx(e,o,{get:t[o],enumerable:!0})},aW=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of rW(t))!sW.call(e,r)&&r!==o&&Qx(e,r,{get:()=>t[r],enumerable:!(n=nW(t,r))||n.enumerable});return e};var a=(e,t,o)=>(o=e!=null?oW(iW(e)):{},aW(t||!e||!e.__esModule?Qx(o,"default",{value:e,enumerable:!0}):o,e));var zn=Je((gre,_k)=>{"use strict";_k.exports=window.ReactDOM});var Rk=Je(ey=>{"use strict";var Sk=zn();ey.createRoot=Sk.createRoot,ey.hydrateRoot=Sk.hydrateRoot;var hre});var Qr=Je((xre,Ck)=>{"use strict";Ck.exports=window.wp.apiFetch});var Lt=Je((yre,kk)=>{"use strict";kk.exports=window.wp.coreData});var Ne=Je((wre,Ek)=>{"use strict";Ek.exports=window.wp.data});var ty=Je((vre,Tk)=>{"use strict";Tk.exports=window.wp.url});function $u(e){return e!=="attachment"&&!e.startsWith("wp_")}var oy=c(()=>{"use strict"});var M=Je((Cre,Mk)=>{"use strict";Mk.exports=window.React});var Ya=Je((kre,Ok)=>{"use strict";Ok.exports=window.wp.theme});function Dk(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=Dk(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function cW(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=Dk(e))&&(n&&(n+=" "),n+=t);return n}var q,we=c(()=>{"use strict";q=cW});var Oe=Je((Tre,Lk)=>{"use strict";Lk.exports=window.wp.i18n});function Ye(e,t){let o=Fk.useRef(Vk);return o.current===Vk&&(o.current=e(t)),o}var Fk,Vk,lo=c(()=>{"use strict";"use client";Fk=a(M(),1),Vk={}});function No(e,t,o,n){let r=Ye(Bk).current;return lW(r,e,t,o,n)&&jk(r,[e,t,o,n]),r.callback}function Hk(e){let t=Ye(Bk).current;return dW(t,e)&&jk(t,e),t.callback}function Bk(){return{callback:null,cleanup:null,refs:[]}}function lW(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function dW(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function jk(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Vs=c(()=>{"use strict";lo()});function Ka(e){return pW>=e}var zk,pW,Gu=c(()=>{"use strict";zk=a(M(),1),pW=parseInt(zk.version,10)});function ny(e){if(!Uk.isValidElement(e))return null;let t=e,o=t.props;return(Ka(19)?o?.ref:t.ref)??null}var Uk,Wk=c(()=>{"use strict";Uk=a(M(),1);Gu()});function Yl(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var ry=c(()=>{"use strict"});function Fe(){}var pn,He,wt=c(()=>{"use strict";pn=Object.freeze([]),He=Object.freeze({})});function $k(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var Gk=c(()=>{"use strict"});function qk(e,t){return typeof e=="function"?e(t):e}var Yk=c(()=>{"use strict"});function Kk(e,t){return typeof e=="function"?e(t):e}var Xk=c(()=>{"use strict"});function nt(e,t,o,n,r){if(!o&&!n&&!r&&!e)return qu(t);let i=qu(e);return t&&(i=Kl(i,t)),o&&(i=Kl(i,o)),n&&(i=Kl(i,n)),r&&(i=Kl(i,r)),i}function Jk(e){if(e.length===0)return Zk;if(e.length===1)return qu(e[0]);let t=qu(e[0]);for(let o=1;o<e.length;o+=1)t=Kl(t,e[o]);return t}function qu(e){return e5(e)?{...e(Zk)}:uW(e)}function Kl(e,t){return e5(t)?t(e):fW(e,t)}function uW(e){let t={...e};for(let o in t){let n=t[o];Qk(o,n)&&(t[o]=t5(n))}return t}function fW(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Yl(e.style,n);break}case"className":{e[o]=iy(e.className,n);break}default:Qk(o,n)?e[o]=mW(e[o],n):e[o]=n}}return e}function Qk(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function e5(e){return typeof e=="function"}function mW(e,t){return t?e?(...o)=>{let n=o[0];if(o5(n)){let i=n;Xl(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:t5(t):e}function t5(e){return e&&((...t)=>{let o=t[0];return o5(o)&&Xl(o),e(...t)})}function Xl(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function iy(e,t){return t?e?t+" "+e:t:e}function o5(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Zk,n5=c(()=>{"use strict";ry();Zk={}});var Hi=c(()=>{"use strict";n5()});function se(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=xW(n));let r=gW(t,o,n);if(o.enabled===!1)return null;let i=o.state??He;return yW(e,n,r,i)}function gW(e,t,o){let{className:n,style:r}=e,{state:i=He,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,f=p?qk(n,i):void 0,u=p?Kk(r,i):void 0,m=p?$k(i,d):He,h=p&&l?hW(l):void 0,b=p?Yl(m,h)??{}:He;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=Hk([b.ref,ny(o),...s]):b.ref=No(b.ref,ny(o),s):No(null,null)),p?(f!==void 0&&(b.className=iy(b.className,f)),u!==void 0&&(b.style=Yl(b.style,u)),b):He}function hW(e){return Array.isArray(e)?Jk(e):nt(void 0,e)}function xW(e){if(e?.$$typeof!==bW)return e;let t=Bi.Children.toArray(e)[0];return Bi.isValidElement(t)?t:e}function yW(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=nt(o,t.props);return r.ref=o.ref,Bi.cloneElement(t,r)}return wW(e,o)}function wW(e,t){return e==="button"?(0,sy.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,sy.createElement)("img",{alt:"",...t,key:t.key}):Bi.createElement(e,t)}var Bi,sy,bW,De=c(()=>{"use strict";Bi=a(M(),1);Vs();Wk();ry();wt();Gk();Yk();Xk();Hi();sy=a(M(),1);bW=Symbol.for("react.lazy")});function vW(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var _W,Ue,jt=c(()=>{"use strict";_W=vW("https://base-ui.com/production-error","Base UI"),Ue=_W});var S=Je((eie,r5)=>{"use strict";r5.exports=window.ReactJSXRuntime});var SW,Zl,ay=c(()=>{"use strict";SW=a(M(),1),Zl={...SW}});function Y(e){let t=Ye(CW).current;return t.next=e,RW(t.effect),t.trampoline}function CW(){let e={next:void 0,callback:kW,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function kW(){}var cy,RW,Ge=c(()=>{"use strict";"use client";ay();lo();cy=Zl.useInsertionEffect,RW=cy&&cy!==Zl.useLayoutEffect?cy:e=>e()});var i5,EW,z,Ce=c(()=>{"use strict";"use client";i5=a(M(),1),EW=()=>{},z=typeof document<"u"?i5.useLayoutEffect:EW});function Xa(e){s5.useEffect(e,pn)}var s5,Yu=c(()=>{"use strict";"use client";s5=a(M(),1);wt()});function _o(){let e=Ye(un.create).current;return Xa(e.disposeEffect),e}var Ku,die,ly,Xu,un,mr=c(()=>{"use strict";"use client";lo();Yu();Ku=null,die=globalThis.requestAnimationFrame,ly=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},Xu=new ly,un=class e{static create(){return new e}static request(t){return Xu.request(t)}static cancel(t){return Xu.cancel(t)}currentId=Ku;request(t){this.cancel(),this.currentId=Xu.request(()=>{this.currentId=Ku,t()})}cancel=()=>{this.currentId!==Ku&&(Xu.cancel(this.currentId),this.currentId=Ku)};disposeEffect=()=>this.cancel}});function Un(e){return e==null?e:"current"in e?e.current:e}var dy=c(()=>{"use strict"});function py(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var a5=c(()=>{"use strict"});var Pe={};St(Pe,{endingStyle:()=>Jl,startingStyle:()=>Fs});var Fs,Jl,Zu=c(()=>{"use strict";Fs="data-starting-style",Jl="data-ending-style"});function TW(e){if(!Ju){let t=[];Ju=t,queueMicrotask(()=>{Ju=null,uy.flushSync(()=>{for(let o of t)o()})})}Ju.push(e)}function Za(e,t=!1,o=!1){let n=_o();return Y((r,i=null)=>{n.cancel();let s=Un(e);if(s==null)return;let l=s,d=()=>{if(!o){uy.flushSync(r);return}TW(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(py(l).map(f=>f.finished.then(Fe))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(py(l).some(u=>u.pending||u.playState!=="finished")){p();return}d()})}if(t){let f=Fs;if(!l.hasAttribute(f)){n.request(p);return}let u=new MutationObserver(()=>{l.hasAttribute(f)||(u.disconnect(),p())});u.observe(l,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}n.request(p)})}var uy,Ju,Qu=c(()=>{"use strict";"use client";uy=a(zn(),1);mr();Ge();wt();dy();a5();Zu();Ju=null});function Mo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=Y(i),l=Za(n,o,r);c5.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var c5,ji=c(()=>{"use strict";"use client";c5=a(M(),1);Ge();Qu()});var PW,IW,Oo,Mt=c(()=>{"use strict";Zu();PW={[Fs]:""},IW={[Jl]:""},Oo={transitionStatus(e){return e==="starting"?PW:e==="ending"?IW:null}}});function gr(e,t=!1,o=!1,n=!1){let[r,i]=fy.useState(e&&t?"idle":void 0),[s,l]=fy.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),z(()=>{if(!e&&s&&r!=="ending"&&o){let d=un.request(()=>{i("ending")});return()=>{un.cancel(d)}}},[e,s,r,o]),z(()=>{if(!e||t||r===void 0)return;let d=un.request(()=>{i(void 0)});return()=>{un.cancel(d)}},[t,e,r]),z(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=un.request(()=>{i("idle")});return()=>{un.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var fy,Ja=c(()=>{"use strict";"use client";fy=a(M(),1);Ce();mr()});var Qa=c(()=>{"use strict";wt()});function rt(){let e=Ye(So.create).current;return Xa(e.disposeEffect),e}var Ql,So,po=c(()=>{"use strict";"use client";lo();Yu();Ql=0,So=class e{static create(){return new e}currentId=Ql;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ql,o()},t)}isStarted(){return this.currentId!==Ql}clear=()=>{this.currentId!==Ql&&(clearTimeout(this.currentId),this.currentId=Ql)};disposeEffect=()=>this.clear}});var l5=c(()=>{"use strict"});var Mie,Oie,d5=c(()=>{"use strict";Mt();Mie=Pe.startingStyle,Oie=Pe.endingStyle});var p5=c(()=>{"use strict";l5();d5()});var ye=Je((Lie,u5)=>{"use strict";u5.exports=window.wp.element});function gy(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&OW(document)),e.__wpStyleRuntime}function MW(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${my}]`))if(o.getAttribute(my)===t)return!0;return!1}function f5(e,t,o){if(!e.head)return;let n=gy(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MW(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(my,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function OW(e){let t=gy();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)f5(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function DW(e,t){let o=gy();o.styles.set(e,t);for(let n of o.documents.keys())f5(n,e,t)}var my,uo,ei=c(()=>{"use strict";my="data-wp-hash";typeof process>"u",DW("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");uo={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function by(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&VW(document)),e.__wpStyleRuntime}function LW(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${hy}]`))if(o.getAttribute(hy)===t)return!0;return!1}function m5(e,t,o){if(!e.head)return;let n=by(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LW(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(hy,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function VW(e){let t=by();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)m5(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FW(e,t){let o=by();o.styles.set(e,t);for(let n of o.documents.keys())m5(n,e,t)}var hy,zt,hr=c(()=>{"use strict";hy="data-wp-hash";typeof process>"u",FW("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');zt={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Bs({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=Hs.useRef(e!==void 0),[i,s]=Hs.useState(()=>t),l=r&&e!==void 0?e:i,d=Hs.useCallback(p=>{r||s(p)},[]);return[l,d]}var Hs,ef=c(()=>{"use strict";"use client";Hs=a(M(),1)});function g5(){return tf.useContext(xy)}var tf,xy,yy=c(()=>{"use strict";"use client";tf=a(M(),1),xy=tf.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function of(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=Y(r),[,s]=ti.useState(0),l=Ye(BW).current,d=Ye(HW).current,p=ti.useRef(0),f=ti.useRef(!0),u=ti.useRef(null),m=ti.useRef(null),h=Y(()=>{f.current||(f.current=!0,s(_=>_+1))}),b=Y((_,C)=>{d.set(_,C),h()}),v=Y(_=>{d.delete(_),h()}),g=Y(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(k=>{C.set(k.element,{...k.registration.metadata??{},index:k.index}),o.current[k.index]=k.element,n&&(n.current[k.index]=k.registration.label!==void 0?k.registration.label:k.registration.textRef?.current?.textContent??k.element.textContent)}),p.current=o.current.length,C});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(T=>{if(!UW(T))return;let E=null;for(let I of _)if(I.isConnected){if(E&&b5(E,I)>0){C.disconnect(),h();return}E=I}});m.current=C;let k=new Set;for(let T=1;T<_.length;T+=1){let E=zW(_[T-1],_[T]);E&&k.add(E)}k.forEach(T=>C.observe(T,{childList:!0}))}let y=Y(()=>{let[_,C]=jW(d),k=g(_),T=u.current,E=!T||T.length!==_.length||_.some((I,A)=>{let j=T[A];return I.index!==j.index||I.element!==j.element||I.registration.index!==j.registration.index||I.registration.metadata!==j.registration.metadata});x(C),u.current=_,f.current=!1,E&&(l.forEach(I=>I(k)),i(k))});z(()=>(!f.current&&u.current&&g(u.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,g]),z(()=>{f.current&&y()}),z(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let R=Y(_=>(l.add(_),()=>{l.delete(_)})),w=ti.useMemo(()=>({register:b,unregister:v,subscribeMapChange:R,nextIndexRef:p}),[b,v,R,p]);return(0,h5.jsx)(xy.Provider,{value:w,children:t})}function HW(){return new Map}function BW(){return new Set}function jW(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>b5(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function zW(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function UW(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function b5(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var ti,h5,wy=c(()=>{"use strict";"use client";ti=a(M(),1);lo();Ge();Ce();yy();h5=a(S(),1)});function rf(){let[,e]=nf.useState({});return nf.useCallback(()=>{e({})},[])}var nf,vy=c(()=>{"use strict";"use client";nf=a(M(),1)});function WW(e,t="mui"){let o=sf.useRef(void 0),n=rf(),r=e??o.current;return sf.useEffect(()=>{o.current==null&&(x5+=1,o.current=`${t}-${x5}`,e==null&&n())},[e,t,n]),r}function zi(e,t){if(y5!==void 0){let o=y5();return e??(t?`${t}-${o}`:o)}return WW(e,t)}var sf,x5,y5,ed=c(()=>{"use strict";"use client";sf=a(M(),1);ay();vy();x5=0;y5=Zl.useId});function ct(e){return zi(e,"base-ui")}var Do=c(()=>{"use strict";"use client";ed()});function ue(e,t,o,n){let r=!1,i=!1,s=n??He;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ft=c(()=>{"use strict";wt()});var oe={};St(oe,{cancelOpen:()=>y$,chipRemovePress:()=>e$,clearPress:()=>QW,closePress:()=>ZW,closeWatcher:()=>p$,decrementPress:()=>n$,disabled:()=>v$,drag:()=>g$,escapeKey:()=>d$,focusOut:()=>l$,imperativeAction:()=>R$,incrementPress:()=>o$,initial:()=>S$,inputBlur:()=>s$,inputChange:()=>r$,inputClear:()=>i$,inputPaste:()=>a$,inputPress:()=>c$,itemPress:()=>XW,keyboard:()=>f$,linkPress:()=>JW,listNavigation:()=>u$,missing:()=>_$,none:()=>$W,outsidePress:()=>KW,pointer:()=>m$,popupClose:()=>x$,scrub:()=>b$,siblingOpen:()=>w$,swipe:()=>C$,trackPress:()=>t$,triggerFocus:()=>YW,triggerHover:()=>qW,triggerPress:()=>GW,wheel:()=>h$,windowResize:()=>k$});var $W,GW,qW,YW,KW,XW,ZW,JW,QW,e$,t$,o$,n$,r$,i$,s$,a$,c$,l$,d$,p$,u$,f$,m$,g$,h$,b$,x$,y$,w$,v$,_$,S$,R$,C$,k$,w5=c(()=>{"use strict";$W="none",GW="trigger-press",qW="trigger-hover",YW="trigger-focus",KW="outside-press",XW="item-press",ZW="close-press",JW="link-press",QW="clear-press",e$="chip-remove-press",t$="track-press",o$="increment-press",n$="decrement-press",r$="input-change",i$="input-clear",s$="input-blur",a$="input-paste",c$="input-press",l$="focus-out",d$="escape-key",p$="close-watcher",u$="list-navigation",f$="keyboard",m$="pointer",g$="drag",h$="wheel",b$="scrub",x$="popup-close",y$="cancel-open",w$="sibling-open",v$="disabled",_$="missing",S$="initial",R$="imperative-action",C$="swipe",k$="window-resize"});var mt=c(()=>{"use strict";w5()});function v5(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=g5(),f=js.useRef(-1),[u,m]=js.useState(i==null&&t?()=>{if(f.current===-1){let g=p.current;p.current+=1,f.current=g}return f.current}:-1),h=i??u,b=js.useRef(null),v=js.useCallback(g=>{let x=b.current;x&&l(x),b.current=g,g&&s(g,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return z(()=>{if(i==null)return d(g=>{let x=b.current?g.get(b.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:v,index:h}}var js,_5=c(()=>{"use strict";"use client";js=a(M(),1);Ce();yy()});var ise,sse,S5=c(()=>{"use strict";Mt();ise=Pe.startingStyle,sse=Pe.endingStyle});var R5=c(()=>{"use strict"});var C5=c(()=>{"use strict"});function af(){return typeof window<"u"}function Ot(e){return cf(e)?(e.nodeName||"").toLowerCase():"#document"}function Be(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function xr(e){var t;return(t=(cf(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function cf(e){return af()?e instanceof Node||e instanceof Be(e).Node:!1}function Ee(e){return af()?e instanceof Element||e instanceof Be(e).Element:!1}function Le(e){return af()?e instanceof HTMLElement||e instanceof Be(e).HTMLElement:!1}function qo(e){return!af()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Be(e).ShadowRoot}function Us(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Ut(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function k5(e){return/^(table|td|th)$/.test(Ot(e))}function td(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function lf(e){let t=Ee(e)?Ut(e):e;return zs(t.transform)||zs(t.translate)||zs(t.scale)||zs(t.rotate)||zs(t.perspective)||!df()&&(zs(t.backdropFilter)||zs(t.filter))||I$.test(t.willChange||"")||A$.test(t.contain||"")}function E5(e){let t=br(e);for(;Le(t)&&!yr(t);){if(lf(t))return t;if(td(t))return null;t=br(t)}return null}function df(){return _y==null&&(_y=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),_y}function yr(e){return/^(html|body|#document)$/.test(Ot(e))}function Ut(e){return Be(e).getComputedStyle(e)}function od(e){return Ee(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function br(e){if(Ot(e)==="html")return e;let t=e.assignedSlot||e.parentNode||qo(e)&&e.host||xr(e);return qo(t)?t.host:t}function T5(e){let t=br(e);return yr(t)?(e.ownerDocument||e).body:Le(t)&&Us(t)?t:T5(t)}function Ui(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=T5(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Be(r);if(i){let l=pf(s);return t.concat(s,s.visualViewport||[],Us(r)?r:[],l&&o?Ui(l):[])}else return t.concat(r,Ui(r,[],o))}function pf(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var I$,A$,zs,_y,lt=c(()=>{"use strict";I$=/transform|translate|scale|rotate|perspective|filter/,A$=/paint|layout|strict|content/,zs=e=>!!e&&e!=="none"});function P5(e=!1){let t=uf.useContext(Sy);if(t===void 0&&!e)throw new Error(Ue(16));return t}var uf,Sy,Ry=c(()=>{"use strict";"use client";jt();uf=a(M(),1),Sy=uf.createContext(void 0)});function A5(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:I5.useMemo(()=>{let p={onKeyDown(f){o&&t&&f.key!=="Tab"&&f.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var I5,N5=c(()=>{"use strict";"use client";I5=a(M(),1)});function _e(e){return e?.ownerDocument||document}var Wt=c(()=>{"use strict";lt()});function ec(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Be(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var Cy=c(()=>{"use strict";Wt()});function Yo(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=tc.useRef(null),l=P5(!0),d=i??l!==void 0,{props:p}=A5({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),f=tc.useCallback(()=>{let h=s.current;ky(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);z(f,[f]);let u=tc.useCallback((h={})=>{let{onClick:b,onMouseDown:v,onKeyUp:g,onKeyDown:x,onPointerDown:y,...R}=h;return nt({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(Xl(w),x?.(w),w.baseUIHandlerPrevented))return;let _=w.target===w.currentTarget,C=w.currentTarget,k=ky(C),T=!r&&N$(C),E=_&&(r?k:!T),I=w.key==="Enter",A=w.key===" ",j=C.getAttribute("role"),D=j?.startsWith("menuitem")||j==="option"||j==="gridcell";if(_&&d&&A){if(w.defaultPrevented&&D)return;w.preventDefault(),(!r||k)&&(w.preventBaseUIHandler(),ec(C,w));return}if(!E||r||!A&&!I){_&&T&&A&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),I&&(w.preventBaseUIHandler(),ec(C,w)))},onKeyUp(w){if(!t){if(Xl(w),g?.(w),w.target===w.currentTarget&&r&&d&&ky(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),ec(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},p,R)},[t,p,d,r]),m=Y(h=>{s.current=h,f()});return{getButtonProps:u,buttonRef:m}}function ky(e){return Le(e)&&e.tagName==="BUTTON"}function N$(e){return Le(e)&&e.tagName==="A"&&!!e.href}var tc,ff=c(()=>{"use strict";"use client";tc=a(M(),1);lt();Ge();Ce();Hi();Ry();N5();Cy()});var nd=c(()=>{"use strict";ff()});function Se(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var wr=c(()=>{"use strict"});function Qe(e){let t=Ye(M$,e).current;return t.next=e,z(t.effect),t}function M$(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Wi=c(()=>{"use strict";"use client";Ce();lo()});var M5=c(()=>{"use strict"});var O5=c(()=>{"use strict"});var D5=c(()=>{"use strict"});var L5=c(()=>{"use strict"});var V5=c(()=>{"use strict"});var Ise,Ase,F5=c(()=>{"use strict";Mt();Ise=Pe.startingStyle,Ase=Pe.endingStyle});var H5=c(()=>{"use strict";O5();D5();C5();L5();V5();M5();F5()});function B$(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var j$,z$,B5,Ws,$s,mf=c(()=>{"use strict";({userAgent:j$,platform:z$,maxTouchPoints:B5}=B$()),Ws=j$.toLowerCase(),$s=z$.toLowerCase()});var Py={};St(Py,{android:()=>z5,apple:()=>Ty,ios:()=>Ey,linux:()=>W$,mac:()=>U5,windows:()=>U$});var Ey,j5,z5,U5,U$,W$,Ty,Iy=c(()=>{"use strict";mf();Ey=/^i(os$|p)/.test($s)||$s==="macintel"&&B5>1,j5="android",z5=$s===j5||Ws.includes(j5),U5=!Ey&&$s.startsWith("mac"),U$=$s.startsWith("win"),W$=!z5&&/^(linux|chrome os)/.test($s),Ty=U5||Ey});var Ny={};St(Ny,{blink:()=>G$,gecko:()=>$$,webkit:()=>Ay});var Ay,$$,G$,W5=c(()=>{"use strict";mf();Ay=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),$$=!Ay&&Ws.includes("firefox"),G$=!Ay&&Ws.includes("chrom")});var My={};St(My,{voiceOver:()=>q$});var q$,$5=c(()=>{"use strict";Iy();q$=Ty});var Oy={};St(Oy,{jsdom:()=>Y$});var Y$,G5=c(()=>{"use strict";mf();Y$=/jsdom|happydom/.test(Ws)});var Dy={};St(Dy,{iOS:()=>K$});var K$,q5=c(()=>{"use strict";K$="@supports (-webkit-touch-callout: none)"});var et={};St(et,{engine:()=>Ny,env:()=>Oy,mediaQuery:()=>Dy,os:()=>Py,screenReader:()=>My});var Y5=c(()=>{"use strict";Iy();W5();$5();G5();q5()});var fn=c(()=>{"use strict";Y5()});function gf(e,t){return Us(e)?e:t}function J5(e,t,o){return/hidden|clip/.test(e.getComputedStyle(gf(t,o)).overflowY)}function X$(e){if(typeof document>"u")return!1;let t=_e(e);return Be(t).innerWidth-t.documentElement.clientWidth>0}function Z$(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=_e(e),n=o.documentElement,r=o.body,i=gf(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function J$(e){let t=_e(e),o=t.documentElement,n=t.body,r=gf(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Q$(e){let t=_e(e),o=t.documentElement,n=t.body,r=Be(o),i=0,s=0,l=!1,d=un.create();if(et.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,K5={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},Z5=o.style.scrollBehavior,X5={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,R=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",_=h.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),k=Math.max(0,r.innerHeight-n.clientHeight),T=parseFloat(b.marginTop)+parseFloat(b.marginBottom),E=parseFloat(b.marginLeft)+parseFloat(b.marginRight),I=gf(o,n);if(l=Z$(e),l){o.style.scrollbarGutter=x,I.style.overflowY="hidden",I.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(o.style.overflowY="scroll"),(R||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:T||k?`calc(100dvh - ${T+k}px)`:"100dvh",width:E||C?`calc(100vw - ${E+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function f(){Object.assign(o.style,K5),Object.assign(n.style,X5),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=Z5)}function u(){f(),d.request(p)}p();let m=Se(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function hf(e=!0,t=null){z(()=>{if(e)return eG.acquire(t)},[e,t])}var K5,X5,Z5,Ly,eG,Vy=c(()=>{"use strict";"use client";lt();wr();fn();Wt();Ce();po();mr();K5={},X5={},Z5="";Ly=class{lockCount=0;restore=null;timeoutLock=So.create();timeoutUnlock=So.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=_e(t),n=o.documentElement,r=o.body,i=Be(n);if(J5(i,n,r)){let l=new i.MutationObserver(()=>{J5(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=et.os.ios||!X$(t);this.restore=s?J$(t):Q$(t)}},eG=new Ly});function Lo(e){e.preventDefault(),e.stopPropagation()}function Q5(e){return"nativeEvent"in e}function vr(e){return e.pointerType===""&&e.isTrusted?!0:et.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function oc(e){return et.env.jsdom?!1:!et.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(et.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Ko(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function eE(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var mn=c(()=>{"use strict";fn()});function $t(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&qo(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Wn(e,t){let o=e;for(;o;){if(Ee(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(qo(o)?o.host:null)}return null}function Ke(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var tE=c(()=>{"use strict";lt()});var rd,Fy,id,sd,Hy,bf,xf=c(()=>{"use strict";rd="data-base-ui-focusable",Fy="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",id="ArrowLeft",sd="ArrowRight",Hy="ArrowUp",bf="ArrowDown"});var N={};St(N,{align:()=>rG,anchorHidden:()=>zy,closed:()=>jy,endingStyle:()=>oG,open:()=>By,side:()=>nG,startingStyle:()=>tG});var By,jy,tG,oG,zy,nG,rG,oE=c(()=>{"use strict";Zu();By="data-open",jy="data-closed",tG=Fs,oG=Jl,zy="data-anchor-hidden",nG="data-side",rG="data-align"});var Ae={};St(Ae,{popupOpen:()=>yf,pressed:()=>Uy});var yf,Uy,nE=c(()=>{"use strict";yf="data-popup-open",Uy="data-pressed"});var iG,sG,aG,cG,lG,nc,rE,$n,rc,fe=c(()=>{"use strict";Mt();oE();nE();iG={[yf]:""},sG={[yf]:"",[Uy]:""},aG={[By]:""},cG={[jy]:""},lG={[zy]:""},nc={open(e){return e?iG:null}},rE={open(e){return e?sG:null}},$n={open(e){return e?aG:cG},anchorHidden(e){return e?lG:null}},rc={...$n,...Oo}});var tae,ad,wf=c(()=>{"use strict";fe();tae=Ae.popupOpen,ad="data-trigger-disabled"});function $i(e,t){if(!Ee(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(ad);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(ad);return!1}function vf(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function iE(e){return e.matches("html,body")}function oi(e){return Le(e)&&e.matches(Fy)}function $y(e){return Wn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Fy}`)!=null}function cd(e){return e?e.getAttribute("role")==="combobox"&&oi(e):!1}function sE(e){if(!e||et.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Gs(e){return e?e.hasAttribute(rd)?e:e.querySelector(`[${rd}]`)||e:null}var Ro=c(()=>{"use strict";lt();fn();tE();xf();wf()});function dG(e,t){return t!=null&&!Ko(t)?0:typeof e=="function"?e():e}function Gn(e,t,o){let n=dG(e,o);return typeof n=="number"?n:n?.[t]}function Gy(e){return typeof e=="function"?e():e}function _f(e,t){return t||e==="click"||e==="mousedown"}function aE(e){return e?.includes("mouse")&&e!=="mousedown"}var ld=c(()=>{"use strict";mn();Ro()});function pG(e,t){e.current=t.current}function qy(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=Co.useRef(o),i=Co.useRef(o),s=Co.useRef(null),l=Co.useRef(null),d=rt();return z(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Gn(r.current,"open"),close:Gn(o,"close")}},[o,s,r,i]),(0,cE.jsx)(lE.Provider,{value:Co.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Yy(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=Co.useContext(lE),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:f,timeout:u}=r,[m,h]=Co.useState(!1),b=Co.useRef(o);return z(()=>{b.current=o},[o]),z(()=>{function v(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,u.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let g=n;return u.start(l,()=>{e.select("open")||i.current&&i.current!==g||v()}),()=>{(b.current||i.current!==g)&&u.clear()}}v()}},[o,n,i,s,l,d,p,u,e]),z(()=>{if(!o)return;let v=p.current,g=i.current;u.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:Gn(d.current,"close")},g!==null&&g!==n?(h(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,ue(oe.none))):(h(!1),v?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,u]),z(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,pG(s,d),u.clear()}},[p,i,s,n,d,u]),Co.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var Co,cE,lE,dE=c(()=>{"use strict";"use client";Co=a(M(),1);po();Ce();ld();ft();mt();cE=a(S(),1),lE=Co.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new So,currentIdRef:{current:null},currentContextRef:{current:null}})});function fo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var qs=c(()=>{"use strict"});var pE,ic,Sf,Rf=c(()=>{"use strict";pE={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},ic={...pE,position:"fixed",margin:0,top:0,left:0},Sf={...pE,position:"absolute"}});var Cf,uE,sc,Ky=c(()=>{"use strict";"use client";Cf=a(M(),1);Ce();fn();Rf();uE=a(S(),1),sc=Cf.forwardRef(function(t,o){let[n,r]=Cf.useState();return z(()=>{et.screenReader.voiceOver&&et.engine.webkit&&r("button")},[]),(0,uE.jsx)("span",{...t,ref:o,style:ic,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Ef(e,t,o){return qn(e,Gi(t,o))}function Sr(e,t){return typeof e=="function"?e(t):e}function to(e){return e.split("-")[0]}function Xo(e){return e.split("-")[1]}function Tf(e){return e==="x"?"y":"x"}function ud(e){return e==="y"?"height":"width"}function Vo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function fd(e){return Tf(Vo(e))}function gE(e,t,o){o===void 0&&(o=!1);let n=Xo(e),r=fd(e),i=ud(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=dd(s)),[s,dd(s)]}function hE(e){let t=dd(e);return[kf(e),t,kf(t)]}function kf(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function gG(e,t,o){switch(e){case"top":case"bottom":return o?t?mE:fE:t?fE:mE;case"left":case"right":return t?fG:mG;default:return[]}}function bE(e,t,o,n){let r=Xo(e),i=gG(to(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(kf)))),i}function dd(e){let t=to(e);return uG[t]+e.slice(t.length)}function hG(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function Pf(e){return typeof e!="number"?hG(e):{top:e,right:e,bottom:e,left:e}}function ni(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Gi,qn,qi,pd,_r,uG,fE,mE,fG,mG,ri=c(()=>{"use strict";Gi=Math.min,qn=Math.max,qi=Math.round,pd=Math.floor,_r=e=>({x:e,y:e}),uG={left:"right",right:"left",bottom:"top",top:"bottom"};fE=["left","right"],mE=["right","left"],fG=["top","bottom"],mG=["bottom","top"]});function ii(e,t){return t<0||t>=e.length}function Ys(e,t){return Yi(e.current,{disabledIndices:t})}function ac(e,t){return Yi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function xE(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Yi(e,{startingIndex:t,decrement:n,disabledIndices:s}),f,u=!1;if(!r)f=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let m=n?-1:e.length;i&&t!==m?f=-1:(f=n?d:l,u=!0)}else f=p();return{index:ii(e,f)?-1:f,wrapped:u}}function Yi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&si(e,i,n));return i}function si(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Ks(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function bG(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Ks(e,t=e?Ut(e):null){return!e||!e.isConnected||!t||bG(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var cc=c(()=>{"use strict";lt()});function yG(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return qo(o)?o.host:null}function Zy(e){for(let t of Array.from(e.children))if(Ot(t)==="summary")return t;return null}function wG(e,t){let o=Zy(t);return!!o&&(e===o||de(o,e))}function yE(e){let t=e?Ot(e):"";return e!=null&&e.matches(xG)&&(t!=="summary"||e.parentElement!=null&&Ot(e.parentElement)==="details"&&Zy(e.parentElement)===e)&&(t!=="details"||Zy(e)==null)&&(t!=="input"||e.type!=="hidden")}function wE(e){if(!yE(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=yG(t)){let o=t!==e,n=Ot(t)==="slot";if(t.hasAttribute("inert")||o&&Ot(t)==="details"&&!t.open&&!wG(e,t)||t.hasAttribute("hidden")||!n&&!vG(t,o))return!1}return!0}function vG(e,t){let o=Ut(e);return t?o.display!=="none":Ks(e,o)}function vE(e){let t=e.tabIndex;if(t<0){let o=Ot(e);if(o==="details"||o==="audio"||o==="video"||Le(e)&&e.isContentEditable)return 0}return t}function Xy(e){if(Ot(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function _G(e,t){let o=Xy(e);if(!o)return!0;let n=t.find(r=>{let i=Xy(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Xy(r);return i?.name===o.name&&i.form===o.form})===o}function _E(e){if(Le(e)&&Ot(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Le(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function SE(e,t){_E(e).forEach(o=>{yE(o)&&t.push(o),SE(o,t)})}function RE(e,t,o){_E(e).forEach(n=>{Le(n)&&n.matches(t)&&o.push(n),RE(n,t,o)})}function If(e){return wE(e)&&vE(e)>=0}function Jy(e){let t=[];return SE(e,t),t.filter(wE)}function md(e){let t=Jy(e);return t.filter(o=>vE(o)>=0&&_G(o,t))}function CE(e,t){let o=md(e),n=o.length;if(n===0)return;let r=$t(_e(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Af(e){return CE(_e(e).body,1)||e}function Nf(e){return CE(_e(e).body,-1)||e}function Xs(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function kE(e){md(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function Qy(e){let t=[];RE(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var xG,Mf=c(()=>{"use strict";lt();Wt();Ro();cc();xG='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function gn(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...gn(e,r.id,o)])}function ew(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var lc=c(()=>{"use strict"});function Rr(e){return`data-base-ui-${e}`}var gd=c(()=>{"use strict"});function dc(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Of);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Fe;let s=requestAnimationFrame(i);return Of=s,()=>{Of===s&&(cancelAnimationFrame(s),Of=0)}}var Of,tw=c(()=>{"use strict";wt();Of=0});function AE(e){return e?qo(e)?e.host:AE(e.parentNode):null}function SG(e,t,o,{mark:n=!0}){let r=TE(t,e),i=n?IE(t,PE(r),new Set(r)):[],s=[],l=[];if(o){let d=TE(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);IE(t,PE(p),new Set(p)).forEach(u=>{let m=u.getAttribute("aria-hidden"),h=m!==null&&m!=="false",b=(hd.get(u)||0)+1;hd.set(u,b),s.push(u),b===1&&h&&Df.add(u),h||u.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(bd.get(d)||0)+1;bd.set(d,p),l.push(d),p===1&&d.setAttribute(EE,"")}),ow+=1,()=>{s.forEach(d=>{let p=(hd.get(d)||0)-1;hd.set(d,p),p||(Df.has(d)||d.removeAttribute("aria-hidden"),Df.delete(d))}),n&&l.forEach(d=>{let p=(bd.get(d)||0)-1;bd.set(d,p),p||d.removeAttribute(EE)}),ow-=1,ow||(hd=new WeakMap,Df=new WeakSet,bd=new WeakMap)}}function nw(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=_e(e[0]).body;return SG(e,r,o,{mark:n})}var EE,hd,Df,bd,ow,TE,PE,IE,NE=c(()=>{"use strict";lt();Wt();EE="data-base-ui-inert",hd=new WeakMap,Df=new WeakSet,bd=new WeakMap,ow=0;TE=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=AE(o);return e.contains(n)?n:null}).filter(o=>o!=null),PE=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},IE=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Ot(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var ME,Lf,RG,CG,Vae,Fae,OE,DE,LE,Zs=c(()=>{"use strict";ME={style:{transition:"none"}},Lf="data-base-ui-click-trigger",RG="data-base-ui-swipe-ignore",CG="data-swipe-ignore",Vae=`[${RG}]`,Fae=`[${CG}]`,OE={fallbackAxisSide:"none"},DE={fallbackAxisSide:"end"},LE={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Vf(e={}){let{ref:t,container:o,componentProps:n=He,elementProps:r}=e,i=zi(),l=iw()?.portalNode,[d,p]=gt.useState(null),[f,u]=gt.useState(null),m=Y(g=>{g!==null&&u(g)}),h=gt.useRef(null);z(()=>{if(o===null){h.current&&(h.current=null,u(null),p(null));return}let g=(o&&(cf(o)?o:o.current))??l??document.body;if(g==null){h.current&&(h.current=null,u(null),p(null));return}h.current!==g&&(h.current=g,u(null),p(g))},[o,l]);let b=se("div",n,{ref:[t,m],props:[{id:i,[kG]:""},r]}),v=d&&b?rw.createPortal(b,d):null;return{node:f,nodeId:gt.isValidElement(b)?b.props.id:void 0,subtree:v}}var gt,rw,Js,VE,iw,kG,xd,Ff=c(()=>{"use strict";"use client";gt=a(M(),1),rw=a(zn(),1);lt();wr();qs();ed();Ce();Ge();wt();Ky();Mf();ft();mt();gd();De();Zs();Js=a(S(),1),VE=gt.createContext(null),iw=()=>gt.useContext(VE),kG=Rr("portal");xd=gt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:f,nodeId:u,subtree:m}=Vf({container:l,ref:o,componentProps:t,elementProps:p}),h=gt.useRef(null),b=gt.useRef(null),v=gt.useRef(null),g=gt.useRef(null),[x,y]=gt.useState(null),R=gt.useRef(!1),w=x?.modal,_=x?.open,C=!!x&&!x.modal&&x.open&&!!f;gt.useEffect(()=>{if(!f||w)return;function T(E){f&&E.relatedTarget&&Xs(E)&&(E.type==="focusin"?R.current&&(Qy(f),R.current=!1):(kE(f),R.current=!0))}return fo(Se(f,"focusin",T,!0),Se(f,"focusout",T,!0))},[f,w]),z(()=>{!f||_!==!0||!R.current||(Qy(f),R.current=!1)},[_,f]);let k=gt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:v,afterInsideRef:g,portalNode:f,setFocusManagerState:y}),[f]);return(0,Js.jsxs)(gt.Fragment,{children:[m,(0,Js.jsxs)(VE.Provider,{value:k,children:[C&&f&&(0,Js.jsx)(sc,{"data-type":"outside",ref:h,onFocus:T=>{if(Xs(T,f))v.current?.focus();else{let E=x?x.domReference:null;Nf(E)?.focus()}}}),C&&f&&(0,Js.jsx)("span",{role:d,"aria-owns":u,style:LE}),f&&rw.createPortal(s,f),C&&f&&(0,Js.jsx)(sc,{"data-type":"outside",ref:b,onFocus:T=>{if(Xs(T,f))g.current?.focus();else{let E=x?x.domReference:null;Af(E)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ue(oe.focusOut,T.nativeEvent))}}})]})]})})});function FE(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var HE=c(()=>{"use strict"});var Qs,EG,TG,PG,Ki,hn,ai=c(()=>{"use strict";"use client";Qs=a(M(),1),EG=a(S(),1),TG=Qs.createContext(null),PG=Qs.createContext(null),Ki=()=>Qs.useContext(TG)?.id||null,hn=e=>{let t=Qs.useContext(PG);return e??t}});function IG(e,t){let o=Be(Ke(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(vr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function sw(){Xi=Xi.filter(e=>e.deref()?.isConnected)}function jE(e){sw(),e&&Ot(e)!=="body"&&(Xi.push(new WeakRef(e)),Xi.length>BE&&(Xi=Xi.slice(-BE)))}function zE(){return sw(),Xi[Xi.length-1]?.deref()}function AG(e){return e?If(e)?e:md(e)[0]||e:null}function UE(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=Jy(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return If(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function wd(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:v}=e,g=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:R,dataRef:w}=t.context,_=Y(()=>w.current.floatingContext?.nodeId),C=r===!1,k=cd(x)&&C,T=Qe(r),E=Qe(i),I=Qe(s),A=Qe(f),j=Qe(g),D=hn(b),O=iw(),P=oo.useRef(!1),L=oo.useRef(!1),G=oo.useRef(!1),F=oo.useRef(null),V=oo.useRef(""),B=oo.useRef(""),K=oo.useRef(null),$=oo.useRef(null),Q=No(K,h,O?.beforeInsideRef),H=No($,O?.afterInsideRef),W=rt(),Z=rt(),X=_o(),me=O!=null,ne=Gs(y),be=Y((ee=ne)=>ee?md(ee):[]),ve=Y(()=>v?.().filter(ee=>ee!=null)??[]);oo.useEffect(()=>{if(n||!d)return;function ee(ae){ae.key==="Tab"&&de(ne,$t(_e(ne)))&&be().length===0&&!k&&Lo(ae)}let ge=_e(ne);return Se(ge,"keydown",ee)},[n,ne,d,k,be]),oo.useEffect(()=>{if(n||!g)return;let ee=_e(ne);function ge(){G.current=!1}function ae(Ze){let le=Ke(Ze),Me=ve(),re=de(y,le)||de(x,le)||de(O?.portalNode,le)||Me.some(Ie=>Ie===le||de(Ie,le));G.current=!re,B.current=Ze.pointerType||"keyboard",Wn(le,`[${Lf}]`)&&(L.current=!0,Z.start(0,()=>{L.current=!1}))}function Re(){B.current="keyboard"}return fo(Se(ee,"pointerdown",ae,!0),Se(ee,"pointerup",ge,!0),Se(ee,"pointercancel",ge,!0),Se(ee,"keydown",Re,!0),ge)},[n,y,x,ne,g,O,Z,ve]),oo.useEffect(()=>{if(n||!p)return;let ee=_e(ne);function ge(){L.current=!0,Z.start(0,()=>{L.current=!1})}function ae(Me){let re=Ke(Me);If(re)&&(F.current=re)}function Re(Me){let re=Me.relatedTarget,Ie=Me.currentTarget,st=Ke(Me);d&&re==null&&st!=null&&de(y,st)&&jE(st),queueMicrotask(()=>{let ut=_(),U=t.context.triggerElements,J=ve(),Te=re?.hasAttribute(Rr("focus-guard"))&&[K.current,$.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,Un(m),Un(u)].includes(re),ie=!(de(x,re)||de(y,re)||de(re,y)||de(O?.portalNode,re)||J.some(pe=>pe===re||de(pe,re))||U.hasMatchingElement(pe=>de(pe,re))||Te||D&&(gn(D.nodesRef.current,ut).find(pe=>de(pe.context?.elements.floating,re)||de(pe.context?.elements.domReference,re))||ew(D.nodesRef.current,ut).find(pe=>[pe.context?.elements.floating,Gs(pe.context?.elements.floating)].includes(re)||pe.context?.elements.domReference===re)));if(Ie===x&&ne&&UE(ne),l&&Ie!==x&&!Ks(st)&&$t(ee)===ee.body){if(Le(ne)&&(ne.focus(),l==="popup")){X.request(()=>{ne.focus()});return}let pe=be(),Nt=F.current,yt=(Nt&&pe.includes(Nt)?Nt:null)||pe[pe.length-1]||ne;Le(yt)&&yt.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(k||!d)&&re&&ie&&!L.current&&(k||re!==zE())&&(P.current=!0,t.setOpen(!1,ue(oe.focusOut,Me)))})}function Ze(){G.current||(w.current.insideReactTree=!0,W.start(0,()=>{w.current.insideReactTree=!1}))}let le=Le(x)?x:null;if(!(!y&&!le))return fo(le&&Se(le,"focusout",Re),le&&Se(le,"pointerdown",ge),y&&Se(y,"focusin",ae),y&&Se(y,"focusout",Re),y&&O&&Se(y,"focusout",Ze,!0))},[n,x,y,ne,d,D,O,t,p,l,be,k,_,w,W,Z,X,u,m,ve]),oo.useEffect(()=>{if(n||!y||!g)return;let ee=Array.from(O?.portalNode?.querySelectorAll(`[${Rr("portal")}]`)||[]),ae=(D?ew(D.nodesRef.current,_()):[]).find(Ie=>cd(Ie.context?.elements.domReference||null))?.context?.elements.domReference,Ze=[...[y,...ee,K.current,$.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...ve()],ae,Un(m),Un(u),k?x:null].filter(Ie=>Ie!=null),le=nw(Ze,{ariaHidden:d||k,mark:!1}),Me=[y,...ee].filter(Ie=>Ie!=null),re=nw(Me);return()=>{re(),le()}},[g,n,x,y,d,O,k,D,_,u,m,ve]),z(()=>{if(!g||n||!Le(ne))return;V.current="",B.current="";let ee=_e(ne),ge=$t(ee);queueMicrotask(()=>{let ae=T.current,Re=typeof ae=="function"?ae(A.current||""):ae;if(Re===void 0||Re===!1||de(ne,ge))return;let le=null,Me=()=>(le==null&&(le=be(ne)),le[0]||ne),re;Re===!0||Re===null?re=Me():re=Un(Re),re=re||Me();let Ie=de(ne,$t(ee)),st=w.current.openEvent,ut=st?.type==="mousedown"&&vr(st);dc(re,{sync:ut,preventScroll:re===ne,shouldFocus(){if(!j.current)return!1;if(Ie)return!0;let U=$t(ee);return!(U!==re&&de(ne,U))}})})},[n,g,ne,be,T,A,j,w]);let ce=oo.useRef(null);z(()=>{if(n||!ne){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ee=_e(ne),ge=$t(ee),ae=A.current==null;jE(ge);function Re(le){if(le.open||(V.current=IG(le.nativeEvent,B.current)),(le.reason===oe.focusOut&&le.triggerElement?.hasAttribute(Rr("focus-guard"))||le.reason===oe.triggerHover&&le.nativeEvent.type==="mouseleave")&&(P.current=!0),le.reason===oe.outsidePress)if(le.nested)P.current=!1;else if(vr(le.nativeEvent)||oc(le.nativeEvent))P.current=!1;else{let Me=!1;_e(ne).createElement("div").focus({get preventScroll(){return Me=!0,!1}}),Me?P.current=!1:P.current=!0}}R.on("openchange",Re);function Ze(le){let Me=E.current,re=typeof Me=="function"?Me(le):Me;if(re===void 0||re===!1)return null;re===null&&(re=!0);let Ie=x?.isConnected?x:null,st=ge?.isConnected&&Ot(ge)!=="body"?ge:null,ut=ae?st||Ie:Ie||st;return ut||(ut=zE()||null),typeof re=="boolean"?ut:Un(re)||ut||null}return()=>{R.off("openchange",Re);let le=$t(ee),Me=ve(),re=de(y,le)||Me.some(J=>J===le||de(J,le))||D&&gn(D.nodesRef.current,_(),!1).some(J=>de(J.context?.elements.floating,le)),Ie=E.current,st=V.current,ut=Ze(st),U={cancelled:!1};ce.current=U,queueMicrotask(()=>{ce.current===U&&(ce.current=null);let J=AG(ut),Te=I.current??typeof Ie!="boolean";if(!U.cancelled&&Ie&&!P.current&&Le(J)&&(!(!Te&&J!==le&&le!==ee.body)||re)){let ie={preventScroll:!0};st==="keyboard"&&(ie.focusVisible=!0),J.focus(ie)}P.current=!1})}},[n,y,ne,E,I,A,R,D,x,_,ve]),z(()=>{if(!et.engine.webkit||g||!y)return;let ee=$t(_e(y));!Le(ee)||!oi(ee)||de(y,ee)&&ee.blur()},[g,y]),z(()=>{if(!(n||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:p,open:g,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[n,O,d,g,t,p,x]),z(()=>{if(!(n||!ne))return UE(ne),()=>{queueMicrotask(sw)}},[n,ne]);let xe=!n&&(d?!k:!0)&&(me||d);return(0,yd.jsxs)(oo.Fragment,{children:[xe&&(0,yd.jsx)(sc,{"data-type":"inside",ref:Q,onFocus:ee=>{if(d){let ge=be();dc(ge[ge.length-1])}else O?.portalNode&&(P.current=!1,Xs(ee,O.portalNode)?Af(x)?.focus():Un(m??O.beforeOutsideRef)?.focus())}}),o,xe&&(0,yd.jsx)(sc,{"data-type":"inside",ref:H,onFocus:ee=>{d?dc(be()[0]):O?.portalNode&&(p&&(P.current=!0),Xs(ee,O.portalNode)?Nf(x)?.focus():Un(u??O.afterOutsideRef)?.focus())}})]})}var oo,yd,BE,Xi,WE=c(()=>{"use strict";"use client";oo=a(M(),1);lt();wr();qs();Vs();Wi();Ge();Ce();po();fn();mr();Wt();Ky();Ro();mn();Mf();lc();cc();ft();mt();gd();tw();NE();Ff();ai();Zs();dy();yd=a(S(),1);BE=20,Xi=[]});function _d(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=oe.triggerPress}=t,p=e.context.dataRef,f=vd.useRef(void 0),u=_o(),m=rt(),h=vd.useMemo(()=>{function b(g,x,y,R){let w=ue(d,x,y);g&&R==="touch"&&l>0?m.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(g,w)}function v(g,x,y){let R=p.current.openEvent,w=e.select("domReferenceElement")!==x;return g&&w||!g||!r?!0:R&&(typeof s=="function"?s():s)?!y(R.type):!1}return{onPointerDown(g){f.current=Ko(g.pointerType,!0)&&oc(g.nativeEvent)?"virtual":g.pointerType},onMouseDown(g){let x=f.current,y=g.nativeEvent,R=e.select("open");if(g.button!==0||n==="click"||Ko(x,!0)&&i)return;let w=v(R,g.currentTarget,T=>T==="click"||T==="mousedown"),_=Ke(y),C=oi(_);if(C||x==="virtual"){b(w,y,C?_:g.currentTarget,x);return}let k=g.currentTarget;u.request(()=>{b(w,y,k,x)})},onClick(g){if(n==="mousedown-only")return;let x=f.current;if(n==="mousedown"&&x){f.current=void 0;return}if(Ko(x,!0)&&i)return;let y=e.select("open"),R=v(y,g.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(R,g.nativeEvent,g.currentTarget,x)},onKeyDown(){f.current=void 0}}},[p,n,i,d,e,s,r,u,m,l]);return vd.useMemo(()=>o?{reference:h}:He,[o,h])}var vd,$E=c(()=>{"use strict";"use client";vd=a(M(),1);mr();po();wt();Ro();mn();ft();mt()});function NG(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),u-=o||0,m-=n||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=l&&t.y!=null?t.y:m),r=!0,{width:p,height:f,x:u,y:m,top:m,right:u+p,bottom:m+f,left:u}}}}function GE(e){return e!=null&&e.clientX!=null}function aw(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Fo.useRef(!1),p=Fo.useRef(null),[f,u]=Fo.useState(),[m,h]=Fo.useState([]),b=Y(R=>{e.set("positionReference",R)}),v=Y((R,w,_)=>{d.current||l.current.openEvent&&!GE(l.current.openEvent)||e.set("positionReference",NG(_??s,{x:R,y:w,axis:n,dataRef:l,pointerType:f}))}),g=Y(R=>{r?p.current||(v(R.clientX,R.clientY,R.currentTarget),h([])):v(R.clientX,R.clientY,R.currentTarget)}),x=Ko(f)?i:r;Fo.useEffect(()=>{if(!o){b(s);return}if(!x)return;function R(){p.current?.(),p.current=null}let w=Be(i);function _(C){let k=Ke(C);de(i,k)?R():v(C.clientX,C.clientY)}return!l.current.openEvent||GE(l.current.openEvent)?p.current=Se(w,"mousemove",_):b(s),R},[x,o,i,l,s,e,v,b,m]),Fo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Fo.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Fo.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Fo.useMemo(()=>{function R(w){u(w.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:g,onMouseEnter:g}},[g]);return Fo.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Fo,qE=c(()=>{"use strict";"use client";Fo=a(M(),1);wr();Ge();lt();Ro();mn()});function MG(){return!1}function OG(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function ea(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=MG,bubbles:l,externalTree:d}=t,p=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,h=hn(d),b=Y(typeof r=="function"?r:()=>!1),v=typeof r=="function"?b:r,g=v!==!1,x=Y(()=>i),{escapeKey:y,outsidePress:R}=OG(l),w=mo.useRef(!1),_=mo.useRef(!1),C=mo.useRef(!1),k=mo.useRef(!1),T=mo.useRef(!1),E=mo.useRef(""),I=mo.useRef(null),A=rt(),j=rt(),D=rt(),O=Y(()=>{j.clear(),u.current.insideReactTree=!1}),P=Y(H=>{let W=u.current.floatingContext?.nodeId;return(h?gn(h.nodesRef.current,W):[]).some(X=>X.context?.open&&!X.context.dataRef.current[H])}),L=Y(H=>vf(H,e.select("floatingElement"))||vf(H,e.select("domReferenceElement"))),G=Y(H=>{s()&&e.setOpen(!1,ue(oe.triggerPress,H.nativeEvent))}),F=Y(H=>{if(!p||!o||!n||H.key!=="Escape")return;let W=Q5(H)?H.nativeEvent:H;if(T.current||W.isComposing||!y&&P("__escapeKeyBubbles"))return;let Z=ue(oe.escapeKey,W);e.setOpen(!1,Z),Z.isCanceled||H.preventDefault(),!y&&!Z.isPropagationAllowed&&H.stopPropagation()}),V=Y(()=>{u.current.insideReactTree=!0,j.start(0,O)}),B=Y(H=>{if(!p||!o||H.button!==0)return;let W=Ke(H.nativeEvent);de(e.select("floatingElement"),W)&&(w.current||(w.current=!0,_.current=!1))}),K=Y(H=>{!p||!o||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&w.current&&(_.current=!0)});mo.useEffect(()=>{function H(W){W.open||(k.current=!1)}return m.on("openchange",H),()=>{m.off("openchange",H)}},[m]),mo.useEffect(()=>O,[O]),mo.useEffect(()=>{if(!p||!o)return p||(k.current=!1,T.current=!1,E.current="",I.current=null),O;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=R;let H=new So,W=_e(f);function Z(){D.clear(),T.current=!0}function X(){T.current=!0,D.start(et.engine.webkit?5:0,()=>{T.current=!1})}function me(){C.current=!0,H.start(0,()=>{C.current=!1})}function ne(){w.current=!1,_.current=!1}function be(){let U=E.current,J=U==="pen"||!U?"mouse":U,Te=x(),ie=typeof Te=="function"?Te():Te;return typeof ie=="string"?ie:ie[J]}function ve(U){let J=be();return J==="intentional"&&U.type!=="click"||J==="sloppy"&&U.type==="click"}function ce(U){let J=u.current.floatingContext?.nodeId,Te=h&&gn(h.nodesRef.current,J).some(ie=>vf(U,ie.context?.elements.floating));return L(U)||Te}function xe(U){if(ve(U)){U.type!=="click"&&!L(U)&&(H.clear(),C.current=!1),O();return}if(u.current.insideReactTree){O();return}let J=Ke(U),Te=`[${Rr("inert")}]`,ie=Ee(J)?J.getRootNode():null,pe=Array.from((qo(ie)?ie:_e(e.select("floatingElement"))).querySelectorAll(Te)),Nt=e.context.triggerElements;if(J&&(Nt.hasElement(J)||Nt.hasMatchingElement(ot=>de(ot,J))))return;let yt=Ee(J)?J:null;for(;yt&&!yr(yt);){let ot=br(yt);if(yr(ot)||!Ee(ot))break;yt=ot}if(!(pe.length&&Ee(J)&&!iE(J)&&!de(J,e.select("floatingElement"))&&pe.every(ot=>!de(yt,ot)))){if(Le(J)&&!("touches"in U)){let ot=yr(J),Bt=Ut(J),$o=/auto|scroll/,Vi=ot||$o.test(Bt.overflowX),Jr=ot||$o.test(Bt.overflowY),Go=Vi&&J.clientWidth>0&&J.scrollWidth>J.clientWidth,Fn=Jr&&J.clientHeight>0&&J.scrollHeight>J.clientHeight,ln=Bt.direction==="rtl",Hn=Fn&&(ln?U.offsetX<=J.offsetWidth-J.clientWidth:U.offsetX>J.clientWidth),Dt=Go&&U.offsetY>J.clientHeight;if(Hn||Dt)return}if(!ce(U)){if(be()==="intentional"){if(U.detail!==0&&!vr(U)&&!k.current)return;if(C.current){H.clear(),C.current=!1;return}}typeof v=="function"&&!v(U)||P("__outsidePressBubbles")||(e.setOpen(!1,ue(oe.outsidePress,U)),O())}}}function ee(U){be()!=="sloppy"||U.pointerType==="touch"||!e.select("open")||!o||L(U)||xe(U)}function ge(U){if(be()!=="sloppy"||!e.select("open")||!o||L(U))return;let J=U.touches[0];J&&(I.current={startTime:Date.now(),startX:J.clientX,startY:J.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},A.start(1e3,()=>{I.current&&(I.current.dismissOnTouchEnd=!1,I.current.dismissOnMouseDown=!1)}))}function ae(U,J){let Te=Ke(U);if(!Te)return;let ie=Se(Te,U.type,()=>{J(U),ie()})}function Re(U){E.current="touch",ae(U,ge)}function Ze(U){A.clear(),U.type==="pointerdown"&&(U.button===0&&(k.current=!0),E.current=U.pointerType),!(U.type==="mousedown"&&I.current&&!I.current.dismissOnMouseDown)&&ae(U,J=>{J.type==="pointerdown"?ee(J):xe(J)})}function le(U){if(U.type==="pointercancel"&&(k.current=!1),!w.current)return;let J=_.current;if(ne(),be()==="intentional"){if(U.type==="pointercancel"){J&&me();return}if(!ce(U)){if(J){me();return}typeof v=="function"&&!v(U)||(H.clear(),C.current=!0,O())}}}function Me(U){if(be()!=="sloppy"||!I.current||L(U))return;let J=U.touches[0];if(!J)return;let Te=Math.abs(J.clientX-I.current.startX),ie=Math.abs(J.clientY-I.current.startY),pe=Math.sqrt(Te*Te+ie*ie);pe>5&&(I.current.dismissOnTouchEnd=!0),pe>10&&(xe(U),A.clear(),I.current=null)}function re(U){ae(U,Me)}function Ie(U){be()!=="sloppy"||!I.current||L(U)||(I.current.dismissOnTouchEnd&&xe(U),A.clear(),I.current=null)}function st(U){ae(U,Ie)}let ut=fo(n&&fo(Se(W,"keydown",F),Se(W,"compositionstart",Z),Se(W,"compositionend",X)),g&&fo(Se(W,"click",Ze,!0),Se(W,"pointerdown",Ze,!0),Se(W,"pointerup",le,!0),Se(W,"pointercancel",le,!0),Se(W,"mousedown",Ze,!0),Se(W,"mouseup",le,!0),Se(W,"touchstart",Re,{capture:!0,passive:!0}),Se(W,"touchmove",re,{capture:!0,passive:!0}),Se(W,"touchend",st,{capture:!0,passive:!0})));return()=>{ut(),H.clear(),ne(),C.current=!1}},[u,f,n,g,v,p,o,y,R,F,O,x,P,L,h,e,A,D]);let $=mo.useMemo(()=>({onKeyDown:F,onPointerDown:G,onClick:G}),[F,G]),Q=mo.useMemo(()=>({onKeyDown:F,onPointerDown:K,onMouseDown:K,onClickCapture:V,onMouseDownCapture(H){V(),B(H)},onPointerDownCapture(H){V(),B(H)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[F,V,B,K]);return mo.useMemo(()=>o?{reference:$,floating:Q,trigger:$}:{},[o,$,Q])}var mo,YE=c(()=>{"use strict";"use client";mo=a(M(),1);wr();qs();Wt();Ge();po();lt();fn();ai();ft();mt();gd();Ro();mn();lc()});var KE=c(()=>{"use strict"});var pc,Hf=c(()=>{"use strict";jt();ft();mt();pc=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Ue(99,this.componentName,t,this.componentName));o.setOpen(!0,ue(oe.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ue(oe.imperativeAction))}}});function XE(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),z(()=>{let u={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ee(d)&&(u.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(u.positionReference=d),n.update(u)},[l,r,d,p,n]),n.context.onOpenChange=f,n.context.nested=i,n}var ZE=c(()=>{"use strict";"use client";Ce();lt()});function Bf(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=Y(r),{mounted:d,setMounted:p,transitionStatus:f}=gr(t,!1,!1,s),u=t?!1:n;z(()=>{t&&l(!1)},[t,l]);let m=cw.useRef(d),h=cw.useRef(!1),b=rf(),v=()=>{m.current=!1,p(!1),i()};z(()=>{m.current=d,h.current&&(h.current=!1,!t&&d&&v())});let g=Y(()=>{if(m.current){if(t){h.current=!0,b();return}v()}});return Mo({enabled:d&&!t&&!u,open:t,ref:o,onComplete(){t||g()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:g}}var cw,lw=c(()=>{"use strict";"use client";cw=a(M(),1);Ge();Ce();vy();Ja();ji()});function e2(e){return t=>t==="touch"?e.current:!0}function jf(e,t=!1){let o=zi(),n=Ki()!=null,r=Ye(()=>e(o,n)).current;return XE({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function zf({handle:e,store:t}){return z(()=>e.attachStore(t),[e,t]),null}function JE(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function DG(e,t){let o=dw.useRef(null);return Y(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),JE(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),JE(t))})}function pw(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function uw(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function t2(e,t,o,n={}){let r=o.reason,i=r===oe.triggerHover,s=t&&r===oe.triggerFocus,l=!t&&(r===oe.triggerPress||r===oe.escapeKey),d=uw(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let f=pw(e.state,t,o.trigger,d()),u={...n.extraState,...f};s?u.instantType="focus":l?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?QE.flushSync(p):p()}function Uf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=DG(e,o),s=Y(d=>{let p=o.select("open"),f=o.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...p?n:null};o.update(u);return}if(f==null&&p&&!o.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(u)}}),l=Y(d=>{i(d),d&&s(d)});return z(()=>(l(t.current),()=>l(null)),[l,t,o,e]),z(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function Wf(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=dw.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");z(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)n.current=f,m!==e.state.activeTriggerElement&&(p.activeTriggerElement=m);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===f?u=f:n.current=null)}}else n.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[h,b]=m.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),u&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ue(oe.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function $f(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Bf({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ye(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Gf(e,t){e.useSyncedValues(t),z(()=>()=>{e.update({activeTriggerProps:He,inactiveTriggerProps:He,popupProps:He})},[e])}function o2(e,t){z(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),z(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var dw,QE,uc,fw=c(()=>{"use strict";"use client";dw=a(M(),1),QE=a(zn(),1);wt();ed();Ge();Ce();lo();xf();ai();ZE();lw();ft();mt();uc={tabIndex:-1,[rd]:""}});var Cr,n2=c(()=>{"use strict";Cr=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var r2=c(()=>{"use strict"});function Sd(){return{s:FG,v:void 0,o:null,p:null}}function HG(e){return e instanceof s2?e.deref():e}function BG(e,t={}){let o=Sd(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,f=!1;function u(){l>=r&&(s=o,o=Sd(),l=0)}function m(){let h=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let R=arguments[x];if(typeof R=="function"||typeof R=="object"&&R!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let _=w.get(R);_===void 0?(h=Sd(),w.set(R,h)):h=_}else{let w=h.p;w===null&&(h.p=w=new Map);let _=w.get(R);_===void 0?(h=Sd(),w.set(R,h),l++):h=_}}if(h.s===qf)return h.v;if(s!==null){let x=s;for(let y=0,R=b;y<R;y++){let w=arguments[y],_;if(typeof w=="function"||typeof w=="object"&&w!==null){let C=x.o;_=C!==null?C.get(w):void 0}else{let C=x.p;_=C!==null?C.get(w):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===qf){let y=h;return y.s=qf,y.v=x.v,u(),x.v}}let v=h,g=e.apply(null,arguments);if(p++,n){let x=HG(d);x!=null&&n(x,g)&&(g=x,p!==0&&p--),d=typeof g=="object"&&g!==null||typeof g=="function"?new s2(g):g}return v.s=qf,v.v=g,i&&u(),g}return m.clearCache=()=>{o=Sd(),s=null,l=0,m.resetResultsCount()},m.resultsCount=()=>p,m.resetResultsCount=()=>{p=0},m}function jG(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function zG(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function UG(e){let t=Array.isArray(e[0])?e[0]:e;return zG(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function a2(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),jG(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let f={...o,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:h=BG,argsMemoizeOptions:b=[]}=f,v=i2(m),g=i2(b),x=UG(r),y=u(function(){return i++,p.apply(null,arguments)},...v),R=!0,w=h(function(){s++;let{length:C}=x,k=new Array(C);for(let T=0;T<C;T++)k[T]=x[T].apply(null,arguments);return l=y.apply(null,k),l},...g);return Object.assign(w,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function WG(e){let t;return{get(o){return t&&e(t.key,o)?t.value:mw},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function $G(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return mw}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:f}=p;for(let u=0;u<f;u++){let m=p[u];if(d(m.value,l))return m}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function qG(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function gw(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=GG,maxSize:r=1,resultEqualityCheck:i}=o,s=qG(n),l=0,d=r<=1?WG(s):$G(r,s);function p(){let f=d.get(arguments);if(f===mw){if(f=e.apply(null,arguments),l++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,l!==0&&l--)}d.put(arguments,f)}return f}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var LG,VG,s2,FG,qf,mw,i2,GG,hw=c(()=>{"use strict";LG=class{constructor(e){this.value=e}deref(){return this.value}},VG=()=>typeof WeakRef>"u"?LG:WeakRef,s2=VG(),FG=0,qf=1;mw=Symbol("NOT_FOUND");i2=e=>Array.isArray(e)?e:[e];GG=(e,t)=>e===t});var c2=c(()=>{"use strict";hw()});var l2,YG,KG,Ble,d2=c(()=>{"use strict";jt();hw();c2();l2={maxSize:1,equalityCheck:Object.is},YG=a2({memoize:gw,memoizeOptions:l2}),KG=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...l2,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[u=>u,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(Ue(2));return(u,m,h,b)=>{let v=u.__cacheKey__;v||(v={id:i},u.__cacheKey__=v,i+=1);let g=r.get(v);if(!g){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),g=YG(...x),g.selectorArgs=y,r.set(v,g)}switch(p){case 3:g.selectorArgs[2]=b;case 2:g.selectorArgs[1]=h;case 1:g.selectorArgs[0]=m;case 0:default:}switch(p){case 0:return g(u);case 1:return g(u,m);case 2:return g(u,m,h);default:return g(u,m,h,b)}}}},Ble=KG()});var u2=Je(p2=>{"use strict";var fc=M();function XG(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ZG=typeof Object.is=="function"?Object.is:XG,JG=fc.useState,QG=fc.useEffect,eq=fc.useLayoutEffect,tq=fc.useDebugValue;function oq(e,t){var o=t(),n=JG({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return eq(function(){r.value=o,r.getSnapshot=t,bw(r)&&i({inst:r})},[e,o,t]),QG(function(){return bw(r)&&i({inst:r}),e(function(){bw(r)&&i({inst:r})})},[e]),tq(o),o}function bw(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!ZG(e,o)}catch{return!0}}function nq(e,t){return t()}var rq=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?nq:oq;p2.useSyncExternalStore=fc.useSyncExternalStore!==void 0?fc.useSyncExternalStore:rq});var Rd=Je((Ule,f2)=>{"use strict";f2.exports=u2()});var g2=Je(m2=>{"use strict";var Yf=M(),iq=Rd();function sq(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var aq=typeof Object.is=="function"?Object.is:sq,cq=iq.useSyncExternalStore,lq=Yf.useRef,dq=Yf.useEffect,pq=Yf.useMemo,uq=Yf.useDebugValue;m2.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=lq(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=pq(function(){function d(h){if(!p){if(p=!0,f=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return u=b}return u=h}if(b=u,aq(f,h))return b;var v=n(h);return r!==void 0&&r(b,v)?(f=h,b):(f=h,u=v)}var p=!1,f,u,m=o===void 0?null:o;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,o,n,r]);var l=cq(e,i[0],i[1]);return dq(function(){s.hasValue=!0,s.value=l},[l]),uq(l),l}});var b2=Je(($le,h2)=>{"use strict";h2.exports=g2()});function y2(){return yw}function w2(e){xw.push(e)}function Cd(e){let t=(o,n)=>{let r=Ye(fq).current,i;try{yw=r;for(let s of xw)s.before(r);i=e(o,n);for(let s of xw)s.after(r);r.didInitialize=!0}finally{yw=void 0}return i};return t.displayName=e.displayName||e.name,t}function Kf(e){return x2.forwardRef(Cd(e))}function fq(){return{didInitialize:!1}}var x2,xw,yw,mc=c(()=>{"use strict";x2=a(M(),1);lo();xw=[]});function Xf(e,t,o,n,r){return gq(e,t,o,n,r)}function hq(e,t,o,n,r){let i=v2.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,ww.useSyncExternalStore)(e.subscribe,i,i)}function bq(e,t,o,n,r){let i=y2();if(!i)return hq(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function xq(e,t,o,n,r){return(0,_2.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var v2,ww,_2,mq,gq,Zf=c(()=>{"use strict";v2=a(M(),1),ww=a(Rd(),1),_2=a(b2(),1);Gu();mc();mq=Ka(19),gq=mq?bq:xq;w2({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,ww.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var Jf,vw=c(()=>{"use strict";Zf();Jf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return Xf(this,t,o,n,r)}}});var ta,bn,S2=c(()=>{"use strict";"use client";ta=a(M(),1);vw();Zf();Ge();Ce();wt();bn=class extends Jf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){ta.useDebugValue(t);let n=this;z(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;z(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);z(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){ta.useDebugValue(t);let n=this,r=o!==void 0;z(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return ta.useDebugValue(t),Xf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){ta.useDebugValue(t);let n=Y(o??Fe);this.context[t]=n}useStateSetter(t){let o=ta.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var Qf,yq,wq,R2,C2=c(()=>{"use strict";"use client";Qf=a(M(),1),yq=a(zn(),1),wq=a(Rd(),1),R2=a(S(),1)});var gc=c(()=>{"use strict";r2();d2();Zf();vw();S2();C2()});var ci=c(()=>{"use strict";Ro();lc();mn();cc();Mf()});var vq,hc,_w=c(()=>{"use strict";gc();HE();ci();vq={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},hc=class extends bn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:FE(),nested:n,triggerElements:i},vq),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&eE(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function tm(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new hc({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:He,inactiveTriggerProps:He,popupProps:He}}function E2(e,t){return t!==void 0&&em(e)&&kd(e)===t}function _q(e,t){return E2(e,t)?!0:t!==void 0&&em(e)&&kd(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var kd,em,k2,om,T2=c(()=>{"use strict";wt();_w();kd=e=>e.triggerIdProp??e.activeTriggerId,em=e=>e.openProp??e.open,k2=e=>(e.popupElement?.id??e.floatingId)||void 0;om={open:em,mounted:e=>e.mounted,transitionStatus:e=>em(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:kd,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:k2,isTriggerActive:(e,t)=>t!==void 0&&kd(e)===t,isOpenedByTrigger:(e,t)=>E2(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&kd(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>_q(e,t)?k2(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function nm(e){let t=Sw.useCallback(n=>e===void 0?Fe:e.subscribeStore(n),[e]),o=Sw.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,P2.useSyncExternalStore)(t,o,()=>e?.serverStore)}var Sw,P2,I2=c(()=>{"use strict";"use client";Sw=a(M(),1),P2=a(Rd(),1);wt()});var xn=c(()=>{"use strict";KE();Hf();fw();n2();T2();I2()});function Rw(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=zi(),i=Ki()!=null,s=Ye(()=>new hc({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new Cr,floatingId:r,syncOnly:!1,nested:i})).current;return z(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ee(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var A2=c(()=>{"use strict";"use client";lt();ed();Ce();lo();xn();ai();_w()});function kw(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=kr.useRef(!1),l=kr.useRef(null),d=kr.useRef(!0),p=rt();kr.useEffect(()=>{let u=e.select("domReferenceElement");if(!o)return;let m=Be(u);function h(){let g=e.select("domReferenceElement");!e.select("open")&&Le(g)&&g===$t(_e(g))&&(s.current=!0,l.current=g)}function b(){d.current=!0}function v(){d.current=!1}return fo(Se(m,"blur",h),Cw&&Se(m,"keydown",b,!0),Cw&&Se(m,"pointerdown",v,!0))},[e,o]),kr.useEffect(()=>{if(!o)return;function u(m){if(m.reason===oe.triggerPress||m.reason===oe.escapeKey){let h=e.select("domReferenceElement");Ee(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,o,e]);let f=kr.useMemo(()=>{function u(){s.current=!1,l.current=null}return{onMouseLeave(){u()},onFocus(m){let h=m.currentTarget;if(s.current){if(l.current===h)return;u()}let b=Ke(m.nativeEvent);if(Ee(b)){if(Cw&&!m.relatedTarget){if(!d.current&&!oi(b))return}else if(!sE(b))return}let v=$i(m.relatedTarget,e.context.triggerElements),{nativeEvent:g,currentTarget:x}=m;if(e.select("open")&&v||!n){e.setOpen(!0,ue(oe.triggerFocus,g,x));return}p.start(n,()=>{s.current||e.setOpen(!0,ue(oe.triggerFocus,g,x))})},onBlur(m){u();let h=m.relatedTarget,b=m.nativeEvent,v=Ee(h)&&h.hasAttribute(Rr("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let g=e.select("domReferenceElement"),x=$t(_e(g));!h&&x===g||de(i.current.floatingContext?.refs.floating.current,x)||de(g,x)||v||$i(h??x,e.context.triggerElements)||e.setOpen(!1,ue(oe.triggerFocus,b))})}}},[i,n,e,p]);return kr.useMemo(()=>o?{reference:f,trigger:f}:{},[o,f])}var kr,Cw,N2=c(()=>{"use strict";"use client";kr=a(M(),1);wr();fn();qs();Wt();po();lt();gd();Ro();ft();mt();Cw=et.os.mac&&et.engine.webkit});function bc(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&rm.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),rm.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function im(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=rm.get(o);i&&i!==e&&bc(i),bc(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,rm.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function xc(e){let t=e.context.dataRef.current,o=Ye(()=>t.hoverInteractionState??Ew.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Xa(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Ew,rm,sm=c(()=>{"use strict";"use client";Yu();lo();po();ci();Ew=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new So;restTimeout=new So;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},rm=new WeakMap});function Pw(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=hn(),f=Ki(),u=xc(e),m=rt(),h=Y(()=>_f(d.current.openEvent?.type,u.interactedInside)),b=Y(()=>aE(d.current.openEvent?.type)),v=Y(()=>{bc(u)});z(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Tw.useEffect(()=>v,[v]),z(()=>{if(o&&i&&u.handleCloseOptions?.blockPointerEvents&&b()&&Ee(l)&&s){let g=l,x=s,y=_e(s),R=p?.nodesRef.current.find(k=>k.id===f)?.context?.elements.floating;R&&(R.style.pointerEvents="");let w=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,_=R!==x?R:null,C=u.handleCloseOptions?.getScope?.()??w??_??Wn(g,"[data-rootownerid]")??y.body;return im(u,{scopeElement:C,referenceElement:g,floatingElement:x}),()=>{v()}}},[o,i,l,s,u,b,p,f,v]),Tw.useEffect(()=>{if(!o)return;function g(){return!!(p&&f&&gn(p.nodesRef.current,f).length>0)}function x(k){let T=Gn(n,"close",u.pointerType),E=()=>{e.setOpen(!1,ue(oe.triggerHover,k)),p?.events.emit("floating.closed",k)};T?u.openChangeTimeout.start(T,E):(u.openChangeTimeout.clear(),E())}function y(k){let T=Ke(k);if(!$y(T)){u.interactedInside=!1;return}u.interactedInside=Wn(T,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),m.clear(),p?.events.off("floating.closed",_),v()}function w(k){if(g()&&p){p.events.on("floating.closed",_);return}if($i(k.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,E=k.relatedTarget;if(!(p&&T&&Ee(E)&&gn(p.nodesRef.current,T,!1).some(A=>de(A.context?.elements.floating,E)))){if(u.handler){u.handler(k);return}v(),b()&&!h()&&x(k)}}function _(k){!p||!f||g()||m.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,ue(oe.triggerHover,k)),p.events.emit("floating.closed",k)})}let C=s;return fo(C&&Se(C,"mouseenter",R),C&&Se(C,"mouseleave",w),C&&Se(C,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,h,v,u,p,f,m])}var Tw,M2=c(()=>{"use strict";"use client";Tw=a(M(),1);wr();qs();Ce();Wt();Ge();po();lt();ft();mt();ai();Ro();lc();sm();ld()});function Iw(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=Sq,externalTree:p,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:v,events:g}=e.context,x=hn(p),y=xc(e),R=Zi.useRef(!1),w=Qe(r),_=Qe(n),C=Qe(s),k=Qe(o),T=Qe(h),E=Qe(m),I=Y(()=>_f(v.current.openEvent?.type,y.interactedInside)),A=Y(()=>T.current?.()!==!1),j=Y((P,L,G)=>{let F=e.context.triggerElements;if(F.hasElement(L))return!P||!de(P,L);if(!Ee(G))return!1;let V=G;return F.hasMatchingElement(B=>de(B,V))&&(!P||!de(P,V))}),D=Y(()=>{if(!y.handler)return;_e(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),O=Y(()=>{bc(y)});return f&&(y.handleCloseOptions=r?.__options),Zi.useEffect(()=>D,[D]),Zi.useEffect(()=>{if(!o)return;function P(L){L.open?R.current=!1:(R.current=L.reason===oe.triggerHover,D(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return g.on("openchange",P),()=>{g.off("openchange",P)}},[o,g,y,D]),Zi.useEffect(()=>{if(!o)return;function P(K,$=!0){let Q=Gn(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,ue(oe.triggerHover,K)),x?.events.emit("floating.closed",K)}):$&&(y.openChangeTimeout.clear(),e.setOpen(!1,ue(oe.triggerHover,K)),x?.events.emit("floating.closed",K))}let L=d.current??(f?e.select("domReferenceElement"):null);if(!Ee(L))return;function G(K){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Ko(y.pointerType))return;let $=Gy(C.current),Q=Gn(_.current,"open",y.pointerType),H=Ke(K),W=K.currentTarget??null,Z=e.select("domReferenceElement"),X=W;if(Ee(H)&&!e.context.triggerElements.hasElement(H)){for(let ae of e.context.triggerElements.elements())if(de(ae,H)){X=ae;break}}Ee(W)&&Ee(Z)&&!e.context.triggerElements.hasElement(W)&&de(W,Z)&&(X=Z);let me=X==null?!1:j(Z,X,H),ne=e.select("open"),be=E.current?.()??e.select("transitionStatus")==="ending",ve=!ne&&be&&R.current,ce=!me&&Ee(X)&&Ee(Z)&&de(Z,X)&&ve,xe=$>0&&!Q,ee=me&&(ne||ve)||ce,ge=!ne||me;if(ee){A()&&e.setOpen(!0,ue(oe.triggerHover,K,X));return}xe||(Q?y.openChangeTimeout.start(Q,()=>{ge&&A()&&e.setOpen(!0,ue(oe.triggerHover,K,X))}):ge&&A()&&e.setOpen(!0,ue(oe.triggerHover,K,X)))}function F(K){if(I()){O();return}D();let $=e.select("domReferenceElement"),Q=_e($);y.restTimeout.clear(),y.restTimeoutPending=!1;let H=v.current.floatingContext??u?.();if($i(K.relatedTarget,e.context.triggerElements))return;if(w.current&&H){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=w.current({...H,tree:x,x:K.clientX,y:K.clientY,onClose(){O(),D(),k.current&&!I()&&Z===e.select("domReferenceElement")&&P(K,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(K);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),K.relatedTarget):!0)&&P(K)}function V(K){de(L,K.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let B=b?Se(L,"mouseout",V):void 0;return l?fo(Se(L,"mousemove",G,{once:!0}),Se(L,"mouseenter",G),Se(L,"mouseleave",F),B):fo(Se(L,"mouseenter",G),Se(L,"mouseleave",F),B)},[D,O,v,_,e,o,w,y,f,j,I,i,l,C,d,x,k,u,E,A,b]),Zi.useMemo(()=>{if(!o)return;function P(L){y.pointerType=L.pointerType}return{onPointerDown:P,onPointerEnter:P,onMouseMove(L){let{nativeEvent:G}=L,F=L.currentTarget,V=e.select("domReferenceElement"),B=e.select("open"),K=j(V,F,L.target);if(i&&!Ko(y.pointerType))return;if(B&&K&&y.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let W=y.handleCloseOptions?.getScope?.()??F.ownerDocument.body;im(y,{scopeElement:W,referenceElement:F,floatingElement:H})}}let $=Gy(C.current);if(B&&!K||$===0||!K&&y.restTimeoutPending&&L.movementX**2+L.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,I())return;let H=e.select("open");!y.blockMouseMove&&(!H||K)&&A()&&e.setOpen(!0,ue(oe.triggerHover,G,F))}y.pointerType==="touch"?O2.flushSync(()=>{Q()}):K&&B?Q():(y.restTimeoutPending=!0,y.restTimeout.start($,Q))}}},[o,y,I,j,i,e,C,A])}var Zi,O2,Sq,D2=c(()=>{"use strict";"use client";Zi=a(M(),1),O2=a(zn(),1);wr();qs();Wt();Ge();Wi();lt();ft();mt();ai();Ro();mn();sm();ld();Sq={current:null}});function L2(e){return et.engine.webkit&&e.movementX===0&&e.movementY===0}function cm(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function am(e,t){return cm(t,e===Hy||e===bf,e===id||e===sd)}function Aw(e,t,o){return cm(t,e===bf,o?e===id:e===sd)||e==="Enter"||e===" "||e===""}function Rq(e,t,o){return cm(t,o?e===id:e===sd,e===bf)}function Cq(e,t,o,n){let r=o?e===sd:e===id,i=e===Hy;return t==="both"||t==="horizontal"&&n?e==="Escape":cm(t,r,i)}function Nw(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:v=void 0,orientation:g="vertical",triggerOrientation:x=g,parentOrientation:y,id:R,resetOnPointerLeave:w=!0,externalTree:_,nestedReturnFocusRef:C,grid:k}=t,T=k!=null,E=e.useState("open"),I=e.useState("floatingElement"),A=e.useState("domReferenceElement"),j=e.context.dataRef,D=Gs(I),O=cd(A),P=Qe(D),L=Ki(),G=hn(_),F=no.useRef(m),V=no.useRef(s??-1),B=no.useRef(null),K=no.useRef(!0),$=Y(U=>{r(V.current===-1?null:V.current,U)}),Q=no.useRef(!!I),H=no.useRef(E),W=no.useRef(!1),Z=no.useRef(!1),X=no.useRef(null),me=Qe(v),ne=Qe(E),be=Qe(s),ve=Qe(w),ce=_o(),xe=_o(),ee=Y(()=>{ce.cancel();function U(pe){u||(X.current=dc(pe,{sync:W.current,preventScroll:!0}))}let J=o.current[V.current],Te=Z.current;J&&U(J),(W.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[V.current]||J;if(!pe)return;J||U(pe),Me&&(Te||!K.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});z(()=>{j.current.orientation=g},[j,g]),z(()=>{E||(B.current=null),(!E||m!=="auto")&&(F.current=m)},[E,m]),z(()=>{i&&(E&&I?(V.current=s??-1,F.current&&s!=null&&(Z.current=!0,$())):Q.current&&(V.current=-1,$()))},[i,E,I,s,$]),z(()=>{if(i){if(!E){W.current=!1;return}if(I)if(n==null){if(W.current=!1,be.current!=null)return;if(Q.current&&(V.current=-1,ee()),(!H.current||!Q.current)&&F.current&&(B.current!=null||F.current===!0&&B.current==null)){let U=0,J=()=>{o.current[0]==null?(U<2&&(U?ie=>xe.request(ie):queueMicrotask)(J),U+=1):(V.current=B.current==null||Aw(B.current,x,f)||p?Ys(o):ac(o),B.current=null,$())};J()}}else ii(o.current,n)||(V.current=n,ee(),Z.current=!1)}},[i,E,I,n,be,p,o,x,f,$,ee,xe]),z(()=>{if(!i||I||!G||u||!Q.current)return;let U=G.nodesRef.current,J=U.find(pe=>pe.id===L)?.context?.elements.floating,Te=$t(_e(A??J??null)),ie=U.some(pe=>pe.context&&de(pe.context.elements.floating,Te));J&&!ie&&K.current&&J.focus({preventScroll:!0})},[i,I,A,G,L,u]),z(()=>{H.current=E,Q.current=!!I});let ge=n!=null,ae=Y(U=>{if(!ne.current)return;let J=o.current.indexOf(U.currentTarget);J!==-1&&(V.current!==J||n!==J)&&(V.current=J,$(U))}),Re=Y(()=>y??G?.nodesRef.current.find(U=>U.id===L)?.context?.dataRef?.current.orientation),Ze=Y(()=>Ys(o,me.current)),le=Y(U=>{if(K.current=!1,W.current=!0,U.which===229||!ne.current&&U.currentTarget===P.current)return;if(p&&Cq(U.key,g,f,T)){am(U.key,Re())||Lo(U),e.setOpen(!1,ue(oe.listNavigation,U.nativeEvent));let pe=C?.current??A;Le(pe)&&pe.focus();return}n!=null&&n!==V.current&&!ii(o.current,n)&&(V.current=n);let J=V.current,Te=Ys(o,v),ie=ac(o,v);if(O||(U.key==="Home"&&(Lo(U),V.current=Te,$(U)),U.key==="End"&&(Lo(U),V.current=ie,$(U))),k!=null){let pe=k(U,V.current,o,g,d,f,v,Te,ie);if(pe!=null&&pe!==V.current&&(V.current=pe,$(U)),g==="both")return}if(am(U.key,g)){Lo(U);let pe=$t(U.currentTarget.ownerDocument);if(E&&!u&&de(U.currentTarget,pe)&&!o.current.some(ot=>ot!=null&&de(ot,pe))){V.current=Aw(U.key,g,f)?Te:ie,$(U),n===V.current&&ee();return}let{index:Nt,wrapped:yt}=xE(o.current,J,{decrement:!Aw(U.key,g,f),loopFocus:d,allowEscape:l,disabledIndices:v,minIndex:Te,maxIndex:ie});yt&&(W.current=!1),V.current=Nt,$(U)}}),Me=no.useMemo(()=>({onFocus(J){W.current=!0,ae(J)},onClick({currentTarget:J}){u||J.focus({preventScroll:!0})},onMouseMove(J){L2(J)||(W.current=!0,Z.current=!1,h&&ae(J))},onPointerLeave(J){if(!ne.current||!K.current||J.pointerType==="touch")return;W.current=!0;let Te=J.relatedTarget;if(!(!h||o.current.includes(Te))&&ve.current&&(X.current?.(),X.current=null,V.current=-1,$(J),!u)){let ie=P.current,pe=$t(_e(ie));ie&&de(ie,pe)&&ie.focus({preventScroll:!0})}}}),[ae,ne,P,h,o,$,ve,u]),re=no.useMemo(()=>u&&E&&ge&&{"aria-activedescendant":`${R}-${n}`},[u,E,ge,R,n]),Ie=no.useMemo(()=>({...O?{}:re,onKeyDown(U){if(U.key==="Tab"&&U.shiftKey&&E&&!u){let J=Ke(U.nativeEvent);if(J&&!de(P.current,J))return;Lo(U);let Te=ue(oe.focusOut,U.nativeEvent);e.setOpen(!1,Te);let ie=C?.current??A;!Te.isCanceled&&Le(ie)&&ie.focus();return}le(U)},onPointerMove(U){L2(U)||(K.current=!0)}}),[re,le,P,O,e,E,u,A,C]),st=no.useMemo(()=>{function U(ie){e.setOpen(!0,ue(oe.listNavigation,ie.nativeEvent,ie.currentTarget))}function J(ie){m==="auto"&&vr(ie.nativeEvent)&&(F.current=!u)}function Te(ie){F.current=m,m==="auto"&&oc(ie.nativeEvent)&&(F.current=!0)}return{onKeyDown(ie){let pe=e.select("open");K.current=!1;let Nt=ie.key.startsWith("Arrow"),yt=Rq(ie.key,Re(),f),ot=am(ie.key,pe?g:x),Bt=(p?yt:ot)||ie.key==="Enter"||ie.key.trim()==="";if(u&&pe&&(!p||oi(ie.currentTarget)))return le(ie);if(!(!pe&&!b&&Nt)){if(Bt){let $o=am(ie.key,Re());B.current=p&&$o?null:ie.key}if(p){yt&&(Lo(ie),pe?(V.current=Ze(),$(ie),u&&P.current?.focus()):U(ie));return}ot&&(be.current!=null&&(V.current=be.current),Lo(ie),!pe&&b?U(ie):le(ie),pe&&$(ie))}},onFocus(ie){ie.target===ie.currentTarget&&e.select("open")&&!u&&(V.current=-1,$(ie))},onPointerDown:Te,onPointerEnter:Te,onMouseDown:J,onClick:J}},[le,m,Ze,p,$,e,b,g,x,Re,f,be,u,P]),ut=no.useMemo(()=>({...re,...st}),[re,st]);return no.useMemo(()=>i?{reference:ut,floating:Ie,item:Me,trigger:st}:{},[i,ut,Ie,st,Me])}var no,V2=c(()=>{"use strict";"use client";no=a(M(),1);mr();Ce();Wt();Ge();Wi();fn();lt();ft();mt();ai();cc();xf();Ro();tw();mn()});function Mw(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:f=null}=t,u=Y(l),m=e.useState("open"),h=rt(),b=oa.useRef(""),v=oa.useRef(f??r??-1),g=oa.useRef(null),x=Y(w=>{function _(O){return n?.current[O]}function C(O){let P=_(O);return P&&!Ks(P)||P?.matches(":disabled")?!1:s==null||!si(pn,O,s)}function k(O,P,L=0){if(O.length===0)return-1;let G=(L%O.length+O.length)%O.length,F=P.toLowerCase();for(let V=0;V<O.length;V+=1){let B=(G+V)%O.length;if(!(!O[B]?.toLowerCase().startsWith(F)||!C(B)))return B}return-1}let T=o.current;if(b.current.length>0&&w.key===" "&&(Lo(w),u?.(!0)),b.current.length>0&&b.current[0]!==" "&&k(T,b.current)===-1&&w.key!==" "&&u?.(!1),T==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;m&&w.key!==" "&&(Lo(w),u?.(!0));let E=b.current==="";E&&(v.current=f??r??-1),T.every((O,P)=>O&&C(P)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",v.current=g.current),b.current+=w.key,h.start(p,()=>{b.current="",v.current=g.current,u?.(!1)});let j=((E?f??r??-1:v.current)??0)+1,D=k(T,b.current,j);D!==-1?(i?.(D,w),g.current=D):w.key!==" "&&(b.current="",u?.(!1))}),y=Y(w=>{let _=w.relatedTarget,C=e.select("domReferenceElement"),k=e.select("floatingElement");de(C,_)||de(k,_)||(h.clear(),b.current="",v.current=g.current,u?.(!1))});z(()=>{!m&&f!==null||(h.clear(),g.current=null,b.current!==""&&(b.current="",u?.(!1)))},[m,f,h,u]);let R=oa.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return oa.useMemo(()=>d?{reference:R,floating:R}:{},[d,R])}var oa,F2=c(()=>{"use strict";"use client";oa=a(M(),1);Ce();Ge();po();wt();cc();Ro();mn()});function lm(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function dm(e,t,o,n,r,i,s,l,d,p){let f=!1;return lm(e,t,o,n,r,i)&&(f=!f),lm(e,t,r,i,s,l)&&(f=!f),lm(e,t,s,l,d,p)&&(f=!f),lm(e,t,d,p,o,n)&&(f=!f),f}function Eq(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function pm(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function Ow(e={}){let{blockPointerEvents:t=!1}=e,o=new So,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:f})=>{let u=s?.split("-")[0],m=!1,h=null,b=null,v=typeof performance<"u"?performance.now():0;function g(y,R){let w=performance.now(),_=w-v;if(h===null||b===null||_===0)return h=y,b=R,v=w,!1;let C=y-h,k=R-b,T=C*C+k*k,E=_*_*kq;return h=y,b=R,v=w,T<E}function x(){o.clear(),d()}return function(R){o.clear();let w=l.domReference,_=l.floating;if(!w||!_||u==null||r==null||i==null)return;let{clientX:C,clientY:k}=R,T=Ke(R),E=R.type==="mouseleave",I=de(_,T),A=de(w,T);if(I&&(m=!0,!E))return;if(A&&(m=!1,!E)){m=!0;return}if(E&&Ee(R.relatedTarget)&&de(_,R.relatedTarget))return;function j(){return!!(f&&gn(f.nodesRef.current,p).length>0)}function D(){j()||x()}if(j())return;let O=w.getBoundingClientRect(),P=_.getBoundingClientRect(),L=r>P.right-P.width/2,G=i>P.bottom-P.height/2,F=P.width>O.width,V=P.height>O.height,B=(F?O:P).left,K=(F?O:P).right,$=(V?O:P).top,Q=(V?O:P).bottom;if(u==="top"&&i>=O.bottom-1||u==="bottom"&&i<=O.top+1||u==="left"&&r>=O.right-1||u==="right"&&r<=O.left+1){D();return}let H=!1;switch(u){case"top":H=pm(C,k,B,O.top+1,K,P.bottom-1);break;case"bottom":H=pm(C,k,B,P.top+1,K,O.bottom-1);break;case"left":H=pm(C,k,P.right-1,Q,O.left+1,$);break;case"right":H=pm(C,k,O.right-1,Q,P.left+1,$);break;default:}if(H)return;if(m&&!Eq(C,k,O)){D();return}if(!E&&g(C,k)){D();return}let W=!1;switch(u){case"top":{let Z=F?at/2:at*4,X=F||L?r+Z:r-Z,me=F?r-Z:L?r+Z:r-Z,ne=i+at+1,be=L||F?P.bottom-at:P.top,ve=L?F?P.bottom-at:P.top:P.bottom-at;W=dm(C,k,X,ne,me,ne,P.left,be,P.right,ve);break}case"bottom":{let Z=F?at/2:at*4,X=F||L?r+Z:r-Z,me=F?r-Z:L?r+Z:r-Z,ne=i-at,be=L||F?P.top+at:P.bottom,ve=L?F?P.top+at:P.bottom:P.top+at;W=dm(C,k,X,ne,me,ne,P.left,be,P.right,ve);break}case"left":{let Z=V?at/2:at*4,X=V||G?i+Z:i-Z,me=V?i-Z:G?i+Z:i-Z,ne=r+at+1,be=G||V?P.right-at:P.left,ve=G?V?P.right-at:P.left:P.right-at;W=dm(C,k,be,P.top,ve,P.bottom,ne,X,ne,me);break}case"right":{let Z=V?at/2:at*4,X=V||G?i+Z:i-Z,me=V?i-Z:G?i+Z:i-Z,ne=r-at,be=G||V?P.left+at:P.right,ve=G?V?P.left+at:P.right:P.left+at;W=dm(C,k,ne,X,ne,me,be,P.top,ve,P.bottom);break}default:}W?m||o.start(40,D):D()}};return n.__options={...e,blockPointerEvents:t},n}var H2,kq,at,B2=c(()=>{"use strict";lt();po();Ro();lc();H2=.1,kq=H2*H2,at=.5});function j2(e,t,o){let{reference:n,floating:r}=e,i=Vo(t),s=fd(t),l=ud(s),d=to(t),p=i==="y",f=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,m=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:f,y:n.y-r.height};break;case"bottom":h={x:f,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Xo(t);return b&&(h[s]+=m*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function z2(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:h=0}=Sr(t,e),b=Pf(h),g=l[m?u==="floating"?"reference":"floating":u],x=ni(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(g)))==null||o?g:g.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:f,strategy:d})),y=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},_=ni(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:R,strategy:d}):y);return{top:(x.top-_.top+b.top)/w.y,bottom:(_.bottom-x.bottom+b.bottom)/w.y,left:(x.left-_.left+b.left)/w.x,right:(_.right-x.right+b.right)/w.x}}async function Pq(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=to(o),l=Xo(o),d=Vo(o)==="y",p=$2.has(s)?-1:1,f=i&&d?-1:1,u=Sr(t,e),{mainAxis:m,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*f,y:m*p}:{x:m*p,y:h*f}}var Tq,U2,W2,$2,G2,q2,Y2,K2,X2=c(()=>{"use strict";ri();ri();Tq=50,U2=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:z2},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=j2(p,n,d),m=n,h=0,b={};for(let v=0;v<i.length;v++){let g=i[v];if(!g)continue;let{name:x,fn:y}=g,{x:R,y:w,data:_,reset:C}=await y({x:f,y:u,initialPlacement:n,placement:m,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});f=R??f,u=w??u,b[x]={...b[x],..._},C&&h<Tq&&(h++,typeof C=="object"&&(C.placement&&(m=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=j2(p,m,d)),v=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:b}},W2=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:v=!0,...g}=Sr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=to(r),y=Vo(l),R=to(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=m||(R||!v?[dd(l)]:hE(l)),C=b!=="none";!m&&C&&_.push(...bE(l,v,b,w));let k=[l,..._],T=await d.detectOverflow(t,g),E=[],I=((n=i.flip)==null?void 0:n.overflows)||[];if(f&&E.push(T[x]),u){let O=gE(r,s,w);E.push(T[O[0]],T[O[1]])}if(I=[...I,{placement:r,overflows:E}],!E.every(O=>O<=0)){var A,j;let O=(((A=i.flip)==null?void 0:A.index)||0)+1,P=k[O];if(P&&(!(u==="alignment"?y!==Vo(P):!1)||I.every(F=>Vo(F.placement)===y?F.overflows[0]>0:!0)))return{data:{index:O,overflows:I},reset:{placement:P}};let L=(j=I.filter(G=>G.overflows[0]<=0).sort((G,F)=>G.overflows[1]-F.overflows[1])[0])==null?void 0:j.placement;if(!L)switch(h){case"bestFit":{var D;let G=(D=I.filter(F=>{if(C){let V=Vo(F.placement);return V===y||V==="y"}return!0}).map(F=>[F.placement,F.overflows.filter(V=>V>0).reduce((V,B)=>V+B,0)]).sort((F,V)=>F[1]-V[1])[0])==null?void 0:D[0];G&&(L=G);break}case"initialPlacement":L=l;break}if(r!==L)return{reset:{placement:L}}}return{}}}},$2=new Set(["left","top"]);G2=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await Pq(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},q2=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:R,y:w}=y;return{x:R,y:w}}},...p}=Sr(e,t),f={x:o,y:n},u=await i.detectOverflow(t,p),m=Vo(r),h=Tf(m),b=f[h],v=f[m],g=(y,R)=>Ef(R+u[y==="y"?"top":"left"],R,R-u[y==="y"?"bottom":"right"]);s&&(b=g(h,b)),l&&(v=g(m,v));let x=d.fn({...t,[h]:b,[m]:v});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[h]:s,[m]:l}}}}}},Y2=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:f=!0,crossAxis:u=!0}=Sr(e,t),m={x:r,y:i},h=Vo(s),b=Tf(h),v=m[b],g=m[h],x=Sr(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(f){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+y.mainAxis,k=l.reference[b]+l.reference[_]-y.mainAxis;v<C?v=C:v>k&&(v=k)}if(u){var R,w;let _=b==="y"?"width":"height",C=$2.has(to(s)),k=l.reference[h]-l.floating[_]+(C&&((R=d.offset)==null?void 0:R[h])||0)+(C?0:y.crossAxis),T=l.reference[h]+l.reference[_]+(C?0:((w=d.offset)==null?void 0:w[h])||0)-(C?y.crossAxis:0);g<k?g=k:g>T&&(g=T)}return{[b]:v,[h]:g}}}},K2=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=Sr(e,t),d=await r.detectOverflow(t,l),p=to(o),f=Xo(o),u=Vo(o)==="y",{width:m,height:h}=n.floating,b,v;p==="top"||p==="bottom"?(b=p,v=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=p,b=f==="end"?"top":"bottom");let g=h-d.top-d.bottom,x=m-d.left-d.right,y=Gi(h-d[b],g),R=Gi(m-d[v],x),w=t.middlewareData.shift,_=!w,C=y,k=R;w!=null&&w.enabled.x&&(k=x),w!=null&&w.enabled.y&&(C=g),_&&!f&&(u?k=m-2*qn(d.left,d.right):C=h-2*qn(d.top,d.bottom)),await s({...t,availableWidth:k,availableHeight:C});let T=await r.getDimensions(i.floating);return m!==T.width||h!==T.height?{reset:{rects:!0}}:{}}}}});function Q2(e){let t=Ut(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Le(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=qi(o)!==i||qi(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Lw(e){return Ee(e)?e:e.contextElement}function yc(e){let t=Lw(e);if(!Le(t))return _r(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=Q2(t),s=(i?qi(o.width):o.width)/n,l=(i?qi(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function eT(e){let t=Be(e);return!df()||!t.visualViewport?Iq:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Aq(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Be(e)}function na(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Lw(e),s=_r(1);t&&(n?Ee(n)&&(s=yc(n)):s=yc(e));let l=Aq(i,o,n)?eT(i):_r(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&n){let m=Be(i),h=Ee(n)?Be(n):n,b=m,v=pf(b);for(;v&&h!==b;){let g=yc(v),x=v.getBoundingClientRect(),y=Ut(v),R=x.left+(v.clientLeft+parseFloat(y.paddingLeft))*g.x,w=x.top+(v.clientTop+parseFloat(y.paddingTop))*g.y;d*=g.x,p*=g.y,f*=g.x,u*=g.y,d+=R,p+=w,b=Be(v),v=pf(b)}}return ni({width:f,height:u,x:d,y:p})}function um(e,t){let o=od(e).scrollLeft;return t?t.left+o:na(xr(e)).left+o}function tT(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-um(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Nq(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=xr(n),l=t?td(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=_r(1),f=_r(0),u=Le(n);if((u||!i)&&((Ot(n)!=="body"||Us(s))&&(d=od(n)),u)){let h=na(n);p=yc(n),f.x=h.x+n.clientLeft,f.y=h.y+n.clientTop}let m=s&&!u&&!i?tT(s,d):_r(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+f.x+m.x,y:o.y*p.y-d.scrollTop*p.y+f.y+m.y}}function Mq(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Oq(e){let t=od(e),o=e.ownerDocument.body,n=qn(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=qn(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+um(e),s=-t.scrollTop;return Ut(o).direction==="rtl"&&(i+=qn(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function Lq(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Be(e),i=xr(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,f=0;if(s){let m=!df()||t==="fixed";n?m||(p=-s.offsetLeft,f=-s.offsetTop):(l=s.width,d=s.height,m&&(p=s.offsetLeft,f=s.offsetTop))}if(um(i)<=0){let m=i.ownerDocument,h=m.body,b=getComputedStyle(h),v=m.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,g=Math.abs(i.clientWidth-h.clientWidth-v),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?g/2:g;x<=Dq&&(l-=x)}return{width:l,height:d,x:p,y:f}}function Vq(e,t){let o=na(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=yc(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function Z2(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Lq(e,o,t);else if(t==="document")n=Oq(xr(e));else if(Ee(t))n=Vq(t,o);else{let r=eT(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return ni(n)}function Fq(e,t){let o=t.get(e);if(o)return o;let n=Ui(e,[],!1).filter(l=>Ee(l)&&Ot(l)!=="body"),r=null,i=Ut(e).position==="fixed",s=i?br(e):e;for(;Ee(s)&&!yr(s);){let l=Ut(s),d=lf(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(u=>u!==s):r=l,s=br(s)}return t.set(e,n),n}function Hq(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?td(t)?[]:Fq(t,this._c):[].concat(o),n],l=Z2(t,s[0],r),d=l.top,p=l.right,f=l.bottom,u=l.left;for(let m=1;m<s.length;m++){let h=Z2(t,s[m],r);d=qn(h.top,d),p=Gi(h.right,p),f=Gi(h.bottom,f),u=qn(h.left,u)}return{width:p-u,height:f-d,x:u,y:d}}function Bq(e){let{width:t,height:o}=Q2(e);return{width:t,height:o}}function jq(e,t,o){let n=Le(t),r=xr(t),i=o==="fixed",s=na(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=_r(0);if((n||!i)&&((Ot(t)!=="body"||Us(r))&&(l=od(t)),n)){let m=na(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!n&&r&&(d.x=um(r));let p=r&&!n&&!i?tT(r,l):_r(0),f=s.left+l.scrollLeft-d.x-p.x,u=s.top+l.scrollTop-d.y-p.y;return{x:f,y:u,width:s.width,height:s.height}}function Dw(e){return Ut(e).position==="static"}function J2(e,t){if(!Le(e)||Ut(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return xr(e)===o&&(o=o.ownerDocument.body),o}function oT(e,t){let o=Be(e);if(td(e))return o;if(!Le(e)){let r=br(e);for(;r&&!yr(r);){if(Ee(r)&&!Dw(r))return r;r=br(r)}return o}let n=J2(e,t);for(;n&&k5(n)&&Dw(n);)n=J2(n,t);return n&&yr(n)&&Dw(n)&&!lf(n)?o:n||E5(e)||o}function Uq(e){return Ut(e).direction==="rtl"}function nT(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Wq(e,t,o){let n=null,r,i=xr(e);function s(){var f;clearTimeout(r),(f=n)==null||f.disconnect(),n=null}function l(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:h,top:b,width:v,height:g}=m;if(f||t(),!v||!g)return;let x=pd(b),y=pd(i.clientWidth-(h+v)),R=pd(i.clientHeight-(b+g)),w=pd(h),C={rootMargin:-x+"px "+-y+"px "+-R+"px "+-w+"px",threshold:qn(0,Gi(1,u))||1},k=!0;function T(E){let I=E[0].intersectionRatio;if(!nT(m,e.getBoundingClientRect()))return l();if(I!==u){if(!k)return l();I?l(!1,I):r=setTimeout(()=>{l(!1,1e-7)},1e3)}k=!1}try{n=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(T,C)}n.observe(e)}let d=Be(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function Td(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=Lw(e),f=r||i?[...p?Ui(p):[],...t?Ui(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let u=p&&l?Wq(p,o,i):null,m=-1,h=null;s&&(h=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=h)==null||R.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,v=d?na(e):null;d&&g();function g(){let x=na(e);v&&!nT(v,x)&&o(),v=x,b=requestAnimationFrame(g)}return o(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),u?.(),(x=h)==null||x.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var Iq,Dq,zq,Ed,rT,iT,sT,aT,cT,fm,Vw=c(()=>{"use strict";X2();ri();lt();Iq=_r(0);Dq=25;zq=async function(e){let t=this.getOffsetParent||oT,o=this.getDimensions,n=await o(e.floating);return{reference:jq(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};Ed={convertOffsetParentRelativeRectToViewportRelativeRect:Nq,getDocumentElement:xr,getClippingRect:Hq,getOffsetParent:oT,getElementRects:zq,getClientRects:Mq,getDimensions:Bq,getScale:yc,isElement:Ee,isRTL:Uq};rT=G2,iT=q2,sT=W2,aT=K2,cT=Y2,fm=(e,t,o)=>{let n=new Map,r=o??{},i={...Ed,...r.platform,_c:n};return U2(e,t,{...r,platform:i})}});function gm(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!gm(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!gm(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function uT(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function lT(e,t){let o=uT(e);return Math.round(t*o)/o}function Fw(e){let t=Vt.useRef(e);return mm(()=>{t.current=e}),t}function fT(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[f,u]=Vt.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[m,h]=Vt.useState(n);gm(m,n)||h(n);let[b,v]=Vt.useState(null),[g,x]=Vt.useState(null),y=Vt.useCallback(F=>{F!==C.current&&(C.current=F,v(F))},[]),R=Vt.useCallback(F=>{F!==k.current&&(k.current=F,x(F))},[]),w=i||b,_=s||g,C=Vt.useRef(null),k=Vt.useRef(null),T=Vt.useRef(f),E=d!=null,I=Fw(d),A=Fw(r),j=Fw(p),D=Vt.useCallback(()=>{if(!C.current||!k.current)return;let F={placement:t,strategy:o,middleware:m};A.current&&(F.platform=A.current),fm(C.current,k.current,F).then(V=>{let B={...V,isPositioned:j.current!==!1};O.current&&!gm(T.current,B)&&(T.current=B,pT.flushSync(()=>{u(B)}))})},[m,t,o,A,j]);mm(()=>{p===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(F=>({...F,isPositioned:!1})))},[p]);let O=Vt.useRef(!1);mm(()=>(O.current=!0,()=>{O.current=!1}),[]),mm(()=>{if(w&&(C.current=w),_&&(k.current=_),w&&_){if(I.current)return I.current(w,_,D);D()}},[w,_,D,I,E]);let P=Vt.useMemo(()=>({reference:C,floating:k,setReference:y,setFloating:R}),[y,R]),L=Vt.useMemo(()=>({reference:w,floating:_}),[w,_]),G=Vt.useMemo(()=>{let F={position:o,left:0,top:0};if(!L.floating)return F;let V=lT(L.floating,f.x),B=lT(L.floating,f.y);return l?{...F,transform:"translate("+V+"px, "+B+"px)",...uT(L.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:V,top:B}},[o,l,L.floating,f.x,f.y]);return Vt.useMemo(()=>({...f,update:D,refs:P,elements:L,floatingStyles:G}),[f,D,P,L,G])}var Vt,dT,pT,Gq,qq,mm,Hw,Bw,jw,zw,Uw,Ww=c(()=>{"use strict";Vw();Vw();Vt=a(M(),1),dT=a(M(),1),pT=a(zn(),1),Gq=typeof document<"u",qq=function(){},mm=Gq?dT.useLayoutEffect:qq;Hw=(e,t)=>{let o=rT(e);return{name:o.name,fn:o.fn,options:[e,t]}},Bw=(e,t)=>{let o=iT(e);return{name:o.name,fn:o.fn,options:[e,t]}},jw=(e,t)=>({fn:cT(e).fn,options:[e,t]}),zw=(e,t)=>{let o=sT(e);return{name:o.name,fn:o.fn,options:[e,t]}},Uw=(e,t)=>{let o=aT(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Zo=c(()=>{"use strict";dE();WE();Ff();$E();qE();YE();A2();N2();M2();D2();V2();F2();B2();Ww()});function mT({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,f]=$w.useState(0),[u,m]=$w.useState(0),h=p===0,b=ea(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let g=Ke(v);if(h&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===g||y===g||de(g,l)&&!g?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return hf(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(v,g)=>{!e.select("open")&&!e.select("mounted")||(f(v),m(g))}),z(()=>{!n&&!r&&(f(0),m(0))},[n,r]),z(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,u+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,u,t]),Gf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:u}),null}var $w,gT=c(()=>{"use strict";"use client";$w=a(M(),1);Ce();Vy();Zo();ci();xn()});function Kt(e){let t=hm.useContext(Gw);if(!e&&t===void 0)throw new Error(Ue(27));return t}var hm,Gw,Er=c(()=>{"use strict";"use client";jt();hm=a(M(),1),Gw=hm.createContext(void 0)});var wc,qw=c(()=>{"use strict";gc();wc=class extends bn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function bT(){let e=new Cr;return new wc(Object.freeze(xT(void 0,e)),Object.freeze(yT(e)),hT)}function xT(e,t,o,n=!1){return{...tm(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function yT(e){return{popupRef:bm.createRef(),backdropRef:bm.createRef(),internalBackdropRef:bm.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var bm,hT,xm,Yw=c(()=>{"use strict";bm=a(M(),1);gc();qw();xn();hT={...om,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},xm=class extends bn{constructor(t,o,n){let r=new Cr,i=xT(t,r,o,n);super(i,yT(r),hT)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(pw(this.state,t,o.trigger)))}}});function vT(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:f,triggerId:u,defaultTriggerId:m=null}=t,h=e==="drawer",b=e==="alert-dialog",v=b?!0:d,g=b||l,x=b?"alertdialog":"dialog",y=Kt(!0),R=y!=null,w={modal:v,disablePointerDismissal:g,nested:R,role:x},_=jf((A,j)=>new xm({open:r,openProp:n,activeTriggerId:m,triggerIdProp:u,...w},A,j),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",u),_.useSyncedValues(w),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),k=_.useState("mounted"),T=_.useState("payload");o2(_,C),Wf(_);let{forceUnmount:E}=$f(C,_);wT.useImperativeHandle(p,()=>({unmount:E,close:()=>_.setOpen(!1,ue(oe.imperativeAction))}),[E,_]);let I=C||k||f!=null;return(0,Pd.jsxs)(Gw.Provider,{value:_,children:[f&&(0,Pd.jsx)(zf,{handle:f,store:_}),I&&(0,Pd.jsx)(mT,{store:_,parentContext:y?.context,isDrawer:h}),typeof o=="function"?o({payload:T}):o]})}var wT,Pd,_T=c(()=>{"use strict";"use client";wT=a(M(),1);gT();Er();Yw();ft();mt();xn();Pd=a(S(),1)});var ST,RT,CT=c(()=>{"use strict";"use client";ST=a(M(),1);Er();De();fe();RT=ST.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Kt(),p=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return se("div",t,{state:{open:p,transitionStatus:m},ref:[d.context.backdropRef,o],stateAttributesMapping:rc,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!f})})});var kT,ET,TT=c(()=>{"use strict";"use client";kT=a(M(),1);Er();De();nd();ft();mt();ET=kT.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Kt(),f=p.useState("open"),{getButtonProps:u,buttonRef:m}=Yo({disabled:s,native:l}),h={disabled:s};function b(v){f&&p.setOpen(!1,ue(oe.closePress,v.nativeEvent))}return se("button",t,{state:h,ref:[o,m],props:[{onClick:b},d,u]})})});var PT,IT,AT=c(()=>{"use strict";"use client";PT=a(M(),1);Er();De();Do();IT=PT.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Kt(),p=ct(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),se("p",t,{ref:o,props:[{id:p},l]})})});function wm(){let e=ym.useContext(Kw);if(e===void 0)throw new Error(Ue(26));return e}var ym,Kw,vm=c(()=>{"use strict";"use client";jt();ym=a(M(),1),Kw=ym.createContext(void 0)});function Yq(e){return Le(e)&&e.tagName==="INPUT"}function Zw(e){return!!(Yq(e)&&e.selectionStart!=null||Le(e)&&e.tagName==="TEXTAREA")}function Jw(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=NT(e,t,"left"),p=_m(e),f=_m(t);o==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-f.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=NT(e,t,"top"),p=_m(e),f=_m(t);d-f.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-f.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function NT(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function _m(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Sm,Rm,Cm,km,Em,Tm,vc,Xw,MT,Id=c(()=>{"use strict";lt();ci();Sm="ArrowUp",Rm="ArrowDown",Cm="ArrowLeft",km="ArrowRight",Em="Home",Tm="End",vc=new Set([Sm,Rm,Cm,km,Em,Tm]),Xw="Shift",MT=[Xw,"Control","Alt","Meta"]});var OT,Pm=c(()=>{"use strict";OT="--nested-dialogs"});var Dfe,Lfe,Vfe,Ffe,DT,Im=c(()=>{"use strict";fe();Dfe=N.open,Lfe=N.closed,Vfe=N.startingStyle,Ffe=N.endingStyle,DT="data-nested-dialog-open"});var Am,tv=c(()=>{"use strict";Mt();fe();Im();Am={...$n,...Oo,nestedDialogOpen(e){return e?{[DT]:""}:null}}});var LT,VT,FT,HT=c(()=>{"use strict";"use client";LT=a(M(),1);Zo();Er();De();vm();ji();Id();xn();Pm();tv();VT=a(S(),1),FT=LT.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Kt(),f=p.useState("descriptionElementId"),u=p.useState("disablePointerDismissal"),m=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),v=p.useState("mounted"),g=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),R=p.useState("openMethod"),w=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),k=m.useState("floatingId");wm(),Mo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let T=l===void 0?e2(p.context.popupRef):l,E=x>0,I=p.useStateSetter("popupElement"),j=se("div",t,{state:{open:y,nested:g,transitionStatus:_,nestedDialogOpen:E},props:[h,{id:k,"aria-labelledby":w,"aria-describedby":f,role:C,...uc,hidden:!v,onKeyDown(D){vc.has(D.key)&&D.stopPropagation()},style:{[OT]:x}},d],ref:[o,p.context.popupRef,I],stateAttributesMapping:Am});return(0,VT.jsx)(wd,{context:m,openInteractionType:R,disabled:!v,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:j})})});function _c(e){return Ka(19)?e:e?"true":void 0}var Nm=c(()=>{"use strict";Gu()});var BT,jT,Mm,ov=c(()=>{"use strict";BT=a(M(),1),jT=a(S(),1),Mm=BT.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,jT.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var zT,Ad,UT,WT=c(()=>{"use strict";"use client";zT=a(M(),1);Nm();Zo();Er();vm();ov();Ad=a(S(),1),UT=zT.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Kt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,Ad.jsx)(Kw.Provider,{value:n,children:(0,Ad.jsxs)(xd,{ref:o,...r,children:[s&&l===!0&&(0,Ad.jsx)(Mm,{ref:i.context.internalBackdropRef,inert:_c(!d)}),t.children]})}):null})});var $T,GT,qT=c(()=>{"use strict";"use client";$T=a(M(),1);Er();De();Do();GT=$T.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Kt(),p=ct(s);return d.useSyncedValueWithCleanup("titleElementId",p),se("h2",t,{ref:o,props:[{id:p},l]})})});function YT(e){let t=Nd.useRef(""),o=Nd.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:Nd.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var Nd,KT=c(()=>{"use strict";"use client";Nd=a(M(),1)});function Tr(e,t){let o=XT.useRef(e),n=Y(t);z(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var XT,Sc=c(()=>{"use strict";"use client";XT=a(M(),1);Ce();Ge()});function nv(e,t){let o=Y((i,s)=>{(typeof e=="function"?e():e)||t(s||(et.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=YT(o);return Md.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function ZT(e){let[t,o]=Md.useState(null),n=nv(e,o);return Tr(e,r=>{r&&!e&&o(null)}),Md.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var Md,rv=c(()=>{"use strict";"use client";Md=a(M(),1);Ge();KT();fn();Sc()});var JT,QT,eP=c(()=>{"use strict";"use client";jt();JT=a(M(),1);mc();Er();ff();De();fe();Zs();xn();Do();Zo();rv();QT=Kf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:f,...u}=t,m=Kt(!0),b=nm(f)??m;if(!b)throw new Error(Ue(79));let v=ct(d),g=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",v),y=b.useState("triggerPopupId",v),R=JT.useRef(null),{registerTrigger:w,isMountedByThisTrigger:_}=Uf(v,R,b,{payload:p}),{getButtonProps:C,buttonRef:k}=Yo({disabled:s,native:l}),T=_d(g),E=nv(()=>b.select("open"),j=>{b.set("openMethod",j)}),I={disabled:s,open:x},A=b.useState("triggerProps",_);return se("button",t,{state:I,ref:[k,o,w,R],props:[T.reference,A,E,{[Lf]:"",id:v,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:nc})})});var tP,oP,nP=c(()=>{"use strict";"use client";tP=a(M(),1);De();Er();vm();tv();oP=tP.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=wm(),p=Kt(),f=p.useState("open"),u=p.useState("nested"),m=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),v=p.useStateSetter("viewportElement"),g=h>0;return se("div",t,{enabled:d||b,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:g},ref:[o,v],stateAttributesMapping:Am,props:[{role:"presentation",hidden:!b,style:{pointerEvents:f?void 0:"none"},children:s},l]})})});function rP(){return new Od}var Od,iP=c(()=>{"use strict";Yw();ft();mt();Hf();Od=class extends pc{constructor(){super(bT(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ue(oe.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var sP=c(()=>{"use strict"});var zme,Ume,Wme,$me,iv=c(()=>{"use strict";fe();zme=N.open,Ume=N.closed,Wme=N.startingStyle,$me=N.endingStyle});var Om=c(()=>{"use strict"});var qme,cP=c(()=>{"use strict";fe();qme=Ae.popupOpen});var Kme,Xme,Zme,Jme,av=c(()=>{"use strict";fe();Kme=N.open,Xme=N.closed,Zme=N.startingStyle,Jme=N.endingStyle});var dP=c(()=>{"use strict";sP();iv();Om();Pm();Im();cP();av()});function uP(e){let t=pP.useRef(!0);t.current&&(t.current=!1,e())}var pP,fP=c(()=>{"use strict";"use client";pP=a(M(),1)});function mP(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var gP=c(()=>{"use strict"});function li(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function hP(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!mP(e,t,(n,r)=>li(n,r,o)):e!==t}function cv(e,t,o){return e?e.some(n=>n===void 0?!1:li(t,n,o)):!1}function Dd(e,t,o){return e?e.findIndex(n=>n===void 0?!1:li(n,t,o)):-1}function Zq(e,t){if(t!==lv)return n=>cv(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function dv(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(Zq(t,o)):Dd(e,t,o);return r===-1?null:r}function bP(e,t,o,n,r,i){return cv(n,t,r)?i!=null&&e>i&&cv(n,o[i],r)?i:e:e===i?dv(o,n,r,!0):i}function xP(e,t,o){return e.filter(n=>!li(t,n,o))}var lv,Ld=c(()=>{"use strict";gP();lv=(e,t)=>Object.is(e,t)});function Dm(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var yP=c(()=>{"use strict"});function Jq(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function _P(e){return Jq(e?.[0])}function Qq(e){return _P(e)?e.flatMap(t=>t.items):e}function SP(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(_P(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function pv(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Dm(e)}function Ji(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Dm(e.value):Dm(e)}function uv(e,t,o){function n(){return pv(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=Qq(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function RP(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,vP.jsx)(wP.Fragment,{children:uv(r,t,o)},i)),n),[])}var wP,vP,Lm=c(()=>{"use strict";"use client";wP=a(M(),1);yP();vP=a(S(),1)});var CP,kP,fv=c(()=>{"use strict";CP="data-valid",kP="data-invalid"});var ra,eY,TP,Ft,Jo=c(()=>{"use strict";fv();ra={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},eY={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},TP={disabled:!1,...eY},Ft={valid(e){return e===null?null:e?{[CP]:""}:{[kP]:""}}}});function dt(e=!0){let t=Vm.useContext(mv);if(t.setValidityData===Fe&&!e)throw new Error(Ue(28));return t}var Vm,tY,mv,ko=c(()=>{"use strict";"use client";jt();Vm=a(M(),1);wt();Qa();Jo();tY={invalid:void 0,name:void 0,validityData:{state:ra,errors:[],error:"",value:"",initialValue:null},setValidityData:Fe,disabled:void 0,setTouched:Fe,setDirty:Fe,setFilled:Fe,setFocused:Fe,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:TP,registerFieldControl:Fe,validation:{getValidationProps:(e,t=He)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Fe,getInputControl:()=>null,commit:async()=>{},change:Fe}},mv=Vm.createContext(tY)});function Qi(e,t,o,n,r=!0,i){let{registerFieldControl:s}=dt(),l=Ye(()=>Symbol());z(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),z(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var Vd=c(()=>{"use strict";"use client";Ce();lo();ko()});function go(){return Fm.useContext(oY)}var Fm,oY,di=c(()=>{"use strict";"use client";Fm=a(M(),1);Qa();oY=Fm.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Fe,validationMode:"onSubmit",submitCountRef:{current:0}})});function kt(){return Hm.useContext(gv)}var Hm,gv,yn=c(()=>{"use strict";"use client";Hm=a(M(),1);Qa();gv=Hm.createContext({controlId:void 0,registerControlId:Fe,resetControlId:Fe,labelId:void 0,setLabelId:Fe,messageIds:[],setMessageIds:Fe,getDescriptionProps:e=>e})});function es(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=kt(),s=ct(),l=Ye(()=>Symbol()),d=hv.useRef(!1),p=hv.useRef(!1),f=Y(()=>{!d.current||r===Fe||(d.current=!1,r(l.current,void 0))});return z(()=>{if(!o||r===Fe){f();return}let u;if(t!==void 0)p.current=!0,u=t;else if(p.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(l.current,u)},[t,o,r,i,s,l,f]),z(()=>f,[f]),(o?n:void 0)??t??s}var hv,Fd=c(()=>{"use strict";"use client";hv=a(M(),1);Ce();Ge();lo();Qa();Do();yn()});function Pr(){return Bm.useContext(bv)?.direction??"ltr"}var Bm,bv,Rc=c(()=>{"use strict";"use client";Bm=a(M(),1),bv=Bm.createContext(void 0)});var Ige,Age,xv=c(()=>{"use strict";fe();Ige=Ae.popupOpen,Age=Ae.pressed});function Cc(e,t,o){let{setFocused:n,focusOwnerRef:r}=dt(),i=Y(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return z(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var jm=c(()=>{"use strict";"use client";Ce();Ge();ko()});function IP(e,t){let o=nY(t);return e.clientX>=o.left-zm&&e.clientX<=o.right+zm&&e.clientY>=o.top-zm&&e.clientY<=o.bottom+zm}function nY(e){let t=e.getBoundingClientRect(),o=Be(e);if(et.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,l,p),m=f-t.width,h=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-h/2,bottom:t.bottom+h/2}}var zm,AP=c(()=>{"use strict";Wt();fn();zm=5});function NP(e){return e==null?void 0:`${e}-label`}function MP(e,t){return e??t}var yv=c(()=>{"use strict";"use client"});function OP(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,f]=wn.useState(null),u=wn.useRef(null),m=hn(o),h=wn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=fT({...e,elements:{...h,...p&&{reference:p}}}),v=wn.useCallback(R=>{let w=Ee(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;f(w),b.refs.setReference(w)},[b.refs]),g=wn.useMemo(()=>({...b.refs,setPositionReference:v,domReference:u}),[b.refs,v]),x=wn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=wn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:g,elements:x,nodeId:t,rootStore:n}),[b,g,x,t,n,l,d]);return z(()=>{s&&(u.current=s)},[s]),z(()=>{n.context.dataRef.current.floatingContext=y;let R=m?.nodesRef.current.find(w=>w.id===t);R&&(R.context=y)}),wn.useMemo(()=>({...b,context:y,refs:g,elements:x,rootStore:n}),[b,g,x,y,n])}var wn,DP=c(()=>{"use strict";"use client";wn=a(M(),1);Ce();Ww();lt();ai()});var rY,LP,VP=c(()=>{"use strict";ri();rY=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:f=0}=Sr(e,t)||{};if(p==null)return{};let u=Pf(f),m={x:o,y:n},h=fd(r),b=ud(h),v=await s.getDimensions(p),g=h==="y",x=g?"top":"left",y=g?"bottom":"right",R=g?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-m[h]-i.floating[b],_=m[h]-i.reference[h],C=l.floating[R]||i.floating[b],k=w/2-_/2,T=C/2-v[b]/2-1,E=Math.min(u[x],T),I=Math.min(u[y],T),A=E,j=C-v[b]-I,D=C/2-v[b]/2+k,O=Ef(A,D,j),P=!d.arrow&&Xo(r)!=null&&D!==O&&i.reference[b]/2-(D<A?E:I)-v[b]/2<0,L=P?D<A?D-A:D-j:0;return{[h]:m[h]+L,data:{[h]:O,centerOffset:D-O-L,...P&&{alignmentOffset:L}},reset:P}}}),LP=(e,t)=>{let{name:o,fn:n}=rY(e);return{name:o,fn:n,options:[e,t]}}});var FP,HP=c(()=>{"use strict";FP={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var kc,wv=c(()=>{"use strict";kc={sideX:"left",sideY:"top"}});var Um,Wm,BP,jP,zP,UP,WP,vv=c(()=>{"use strict";Um="--available-width",Wm="--available-height",BP="--anchor-width",jP="--anchor-height",zP="--transform-origin",UP="--positioner-width",WP="--positioner-height"});function XP(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function YP(e,t,o){let{rects:n,placement:r}=e;return{side:XP(t,to(r),o),align:Xo(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function $m(e){return iY(e,OP)}function iY(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:h,keepMounted:b=!1,floatingRootContext:v,mounted:g,collisionAvoidance:x,shift:y,nodeId:R,adaptiveOrigin:w,lazyFlip:_=!1,externalTree:C}=e,k=x.side||"flip",T=x.align||"flip",E=x.fallbackAxisSide||"end",I=y?.crossAxis??!1,A=y?.rootBoundary,j=typeof o=="function"?o:void 0,D=Y(j),O=j?D:o,P=Qe(o),L=Qe(g),F=Pr()==="rtl",[V,B]=Qo.useState(null);!g&&V!==null&&B(null);let K=_==="placement",$=V?to(V):null,Q=V&&K?Xo(V)||"center":null,H=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":F?"left":"right","inline-start":F?"right":"left"}[r],W=Q||s,Z=W==="center"?H:`${H}-${W}`,X=p;typeof X=="number"?X={top:X,right:X,bottom:X,left:X}:X&&(X={top:X.top||0,right:X.right||0,bottom:X.bottom||0,left:X.left||0});let me=1,ne=r==="bottom"?me:0,be=r==="top"?me:0,ve=r==="right"?me:0,ce=r==="left"?me:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:X},ee=Qo.useRef(null),ge=Qe(i),ae=Qe(l),Re=typeof i!="function"?i:0,Ze=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(Hw($e=>{let ao=YP($e,r,F),vo=typeof ge.current=="function"?ge.current(ao):ge.current,eo=typeof ae.current=="function"?ae.current(ao):ae.current;return{mainAxis:vo,crossAxis:eo,alignmentAxis:eo}},[Re,Ze,F,r]));let Me=T==="none"&&k!=="shift",re=!Me&&(f||I||k==="shift"),Ie=k==="none"?null:zw({...xe,padding:{top:X.top+me+ne,right:X.right+me+ce,bottom:X.bottom+me+be,left:X.left+me+ve},mainAxis:!I&&k==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:E}),st=Me?null:Bw({...xe,rootBoundary:A,mainAxis:T!=="none",crossAxis:re,limiter:f||I?void 0:jw($e=>{if(!ee.current)return{};let{width:ao,height:vo}=ee.current.getBoundingClientRect(),eo=Vo(to($e.placement)),fr=eo==="y"?ao:vo,Ao=eo==="y"?X.left+X.right:X.top+X.bottom;return{offset:fr/2+Ao/2}})},[xe,f,I,A,X,T]);k==="shift"||T==="shift"||W==="center"?le.push(st,Ie):le.push(Ie,st),le.push(Uw({...xe,apply({elements:{floating:$e},availableWidth:ao,availableHeight:vo,rects:eo}){if(!L.current)return;let fr=$e.style;fr.setProperty(GP,`${ao}px`),fr.setProperty(qP,`${vo}px`);let Ao=Be($e).devicePixelRatio||1,{x:Ga,y:ze,width:_t,height:co}=eo.reference,Bn=(Math.round((Ga+_t)*Ao)-Math.round(Ga*Ao))/Ao,jn=(Math.round((ze+co)*Ao)-Math.round(ze*Ao))/Ao;fr.setProperty(BP,`${Bn}px`),fr.setProperty(jP,`${jn}px`)}}),LP($e=>({element:ee.current||_e($e.elements.floating).createElement("div"),padding:ee.current?u:0}),[u]),{name:"transformOrigin",fn($e){let{elements:{floating:ao},middlewareData:vo,placement:eo,platform:fr,rects:Ao,y:Ga}=$e,ze=to(eo),_t=Xo(eo),co=Vo(ze)==="y",Bn=ee.current,jn=typeof i=="function"?i(YP($e,r,F)):i,Fi;if(!Bn&&_t&&Math.abs(co?vo.shift?.x||0:vo.shift?.y||0)<=1)Fi=_t==="start"===(co&&fr.isRTL?.(ao)===!0)?"100%":"0%";else{let ql=co?vo.arrow?.x||0:vo.arrow?.y||0,Jx=co?Bn?.clientWidth||0:Bn?.clientHeight||0;Fi=`${ql+Jx/2}px`}let qa=ze==="top"||ze==="left"?`calc(100% + ${jn}px)`:`${-jn}px`;return re&&co&&Math.abs(vo.shift?.y||0)>jn&&(qa=`${Ao.reference.y+Ao.reference.height/2-Ga}px`),ao.style.setProperty(zP,co?`${Fi} ${qa}`:`${qa} ${Fi}`),{}}},FP,w),z(()=>{!g&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[g,v]);let ut=Qo.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:U,elements:J,x:Te,y:ie,middlewareData:pe,update:Nt,placement:yt,context:ot,isPositioned:Bt,floatingStyles:$o}=t({rootContext:v,open:b?g:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...$e)=>Td(...$e,ut),nodeId:R,externalTree:C}),{sideX:Vi,sideY:Jr}=pe.adaptiveOrigin||kc,Go=Bt?n:"fixed",Fn=Qo.useMemo(()=>{let $e;return Bt?w?$e={position:Go,[Vi]:Te,[Jr]:ie}:$e={...$o,position:Go}:$e={position:Go,top:0,left:0},$e[GP]="100vw",$e[qP]="100vh",Bt||($e.opacity=0),$e},[w,Go,Vi,Te,Jr,ie,$o,Bt]),ln=Qo.useRef(null);z(()=>{if(!g)return;let $e=P.current,ao=typeof $e=="function"?$e():$e,eo=(KP(ao)?ao.current:ao)||null||null;eo!==ln.current&&(U.setPositionReference(eo),ln.current=eo)},[g,U,O,P]),Qo.useEffect(()=>{if(!g)return;let $e=P.current;typeof $e!="function"&&KP($e)&&$e.current!==ln.current&&(U.setPositionReference($e.current),ln.current=$e.current)},[g,U,O,P]),Qo.useEffect(()=>{if(b&&g&&J.reference&&J.floating)return Td(J.reference,J.floating,Nt,ut)},[b,g,J,Nt,ut]);let Hn=to(yt),Dt=XP(r,Hn,F),dn=Xo(yt)||"center",pr=!!pe.hide?.referenceHidden;z(()=>{_&&g&&Bt&&(Hn!==H||K&&dn!==W)&&B(yt)},[_,K,g,Bt,yt,Hn,dn,H,W]);let ur=Qo.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),Ls=pe.arrow?.centerOffset!==0;return Qo.useMemo(()=>({positionerStyles:Fn,arrowStyles:ur,arrowRef:ee,arrowUncentered:Ls,side:Dt,align:dn,physicalSide:Hn,anchorHidden:pr,refs:U,context:ot,isPositioned:Bt,update:Nt}),[Fn,ur,ee,Ls,Dt,dn,Hn,pr,U,ot,Bt,Nt])}function KP(e){return e!=null&&"current"in e}var Qo,GP,qP,_v=c(()=>{"use strict";"use client";Qo=a(M(),1);ri();Wt();Ce();Wi();Ge();Zo();DP();Rc();VP();HP();wv();vv();GP=Um,qP=Wm});function Ec(e){return e==="starting"?ME:He}var Gm=c(()=>{"use strict";wt();Zs()});function qm(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Ec(n),r],stateAttributesMapping:$n})}var Sv=c(()=>{"use strict";"use client";fe();De();Gm()});function JP(e,t,o,n){let[r,i]=ZP.useState(!1);z(()=>{if(!e||!t||o==null){i(!1);return}let s=_e(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-sY)},[e,t,o]),hf(e&&(!t||r),n)}var ZP,sY,QP=c(()=>{"use strict";"use client";ZP=a(M(),1);Wt();Vy();Ce();sY=20});var eI,tI,oI=c(()=>{"use strict";"use client";eI=a(M(),1);De();tI=eI.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return se("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var nI=c(()=>{"use strict"});var vhe,_he,rI=c(()=>{"use strict";fe();vhe=Ae.popupOpen,_he=Ae.pressed});var iI=c(()=>{"use strict"});var Rhe,Che,khe,Rv=c(()=>{"use strict";fe();Rhe=Ae.popupOpen,Che=N.startingStyle,khe=N.endingStyle});var sI=c(()=>{"use strict";Rv()});var Phe,Ihe,Ahe,Nhe,Cv=c(()=>{"use strict";fe();Phe=N.open,Ihe=N.closed,Ahe=N.startingStyle,Nhe=N.endingStyle});var kv=c(()=>{"use strict"});var Ohe,Dhe,Lhe,Vhe,Fhe,Ev=c(()=>{"use strict";fe();Ohe=N.open,Dhe=N.closed,Lhe=N.anchorHidden,Vhe=N.side,Fhe=N.align});var Bhe,jhe,zhe,Uhe,Whe,$he,Ghe,Tv=c(()=>{"use strict";fe();Bhe=N.open,jhe=N.closed,zhe=N.startingStyle,Uhe=N.endingStyle,Whe=N.side,$he=N.align,Ghe=N.anchorHidden});var Yhe,Khe,Xhe,Zhe,Pv=c(()=>{"use strict";fe();Yhe=N.open,Khe=N.closed,Xhe=N.side,Zhe=N.align});var uI=c(()=>{"use strict"});var fI=c(()=>{"use strict"});var ts=c(()=>{"use strict"});var mI=c(()=>{"use strict";nI();rI();xv();iI();sI();Cv();kv();Ev();Tv();Pv();fI();ts()});var gI,Iv,hI=c(()=>{"use strict";"use client";gI=a(M(),1);ff();De();Iv=gI.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:f,buttonRef:u}=Yo({disabled:i,focusableWhenDisabled:s,native:l});return se("button",t,{state:{disabled:i},ref:[o,u],props:[p,f]})})});var bI=c(()=>{"use strict"});var Av=c(()=>{"use strict";hI();bI()});var xI=c(()=>{"use strict"});function Km(){return Ym.useContext(Nv)}var Ym,Nv,Xm=c(()=>{"use strict";"use client";Ym=a(M(),1),Nv=Ym.createContext({disabled:!1})});function wI(e,t,o,n=!0,r,i){let[s,l]=yI.useState(),d=ct(r?`${r}-label`:void 0),p=!!i?.trim(),u=e??(p?void 0:t)??s;return z(()=>{let m=e||t||p||!n?void 0:hY(o.current,d);s!==m&&l(m)}),u}function hY(e,t){let o=bY(e);if(o)return!o.id&&t&&(o.id=t),o.id||void 0}function bY(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let o=e.id;if(o){let r=e.nextElementSibling;if(r&&r.htmlFor===o)return r}let n=e.labels;return n&&n[0]}var yI,vI=c(()=>{"use strict";"use client";yI=a(M(),1);Ce();Do()});var _I=c(()=>{"use strict"});var lbe,dbe,SI=c(()=>{"use strict";Mt();lbe=Pe.startingStyle,dbe=Pe.endingStyle});var RI=c(()=>{"use strict";_I();xI();SI()});function sa(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Zm=c(()=>{"use strict"});function Dv(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function CI(e,t){let o=null;for(let n of e.keys())if(Dv(n,t)){if(!n.validity.valid)return n;o??=n}return o}function kI(e){return{...ra,valid:!e,customError:e}}function Ov(e){return e&&e.validationMessage?[e.validationMessage]:[]}function EI(e){let{elementRef:t,formRef:o}=go(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:h,getDescriptionProps:b}=kt(),v=rt(),g=pi.useRef(null),x=Ye(()=>new Map).current,y=pi.useRef(0),R=pi.useRef(null),w=pi.useCallback((E,I)=>(x.set(E,I),()=>{x.delete(E)}),[x]),_=Y(()=>{let E=CI(x,t.current);return E&&x.get(E)?.controlRef.current||null}),C=Y(async(E,I=!1)=>{y.current+=1;let A=y.current;function j(H,W=l){let Z=m.current??h;if(Z==null)return;let X=o.current.fields.get(Z);if(!X)return;let me=sa(H,W);o.current.fields.set(Z,{...X,validityData:me})}function D(H,W){let Z=H.valid===!1?W:[];return{value:E,state:H,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function O(H,W){let Z=H.validity.customError?H.validationMessage:"",X=W.replace(/\r\n?/g,`
`);H.setCustomValidity(X),R.current=[H,X,Z]}function P(){let H=R.current;R.current=null,H&&(!H[0].willValidate||H[0].validationMessage===H[1])&&H[0].setCustomValidity(H[2])}function L(H,W,Z){let X=D(H,W);j(X,Z),n(X)}function G(H){let W=Mv.reduce((X,me)=>(X[me]=H.validity[me],X),{}),Z=!1;for(let X of Mv)if(X!=="valid"){if(X==="valueMissing"&&W[X])Z=!0;else if(W[X])return W}return Z&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function F(){return x.size>0?CI(x,t.current):g.current}let V=F();function B(){return V=F(),V?.willValidate?G(V):kI(!1)}if(I){if(p.valid!==!1||!V)return;if(!V.validity.valueMissing){P();let H=F(),W=H?.validity.customError?Ov(H):[];L(kI(W.length>0),W,!1);return}for(let H of Mv)if(H!=="valid"&&H!=="valueMissing"&&H!=="customError"&&V.validity[H])return}v.clear(),P();let K=B(),$=Ov(V),Q=f();if($.length===0||Q){let H=Array.from(o.current.fields.values()).reduce((X,me)=>(me.name&&(X[me.name]=me.getValue()),X),{}),W=r(E,H),Z;if(typeof W=="object"&&W!==null&&"then"in W){if(K.valid===!1?L(K,$):(u==="onSubmit"||!i.state.customError)&&(K.valid=null,L(K,$)),Z=await W,A!==y.current)return;K=B()}else Z=W;$=Z?[].concat(Z).filter(Boolean):[],$.length>0?(K.valid=!1,K.customError=!0,V?.willValidate&&O(V,$.join(`
`))):$=Ov(V)}L(K,$)}),k=Y((E,I=!1)=>{if(v.clear(),y.current+=1,I)return;let A=f();A&&E!==""&&s?v.start(s,()=>{C(E)}):C(E,!A)}),T=pi.useCallback((E,I={})=>nt(b(I),p.valid===!1&&!p.disabled&&!E?{"aria-invalid":!0}:He),[b,p.disabled,p.valid]);return pi.useMemo(()=>({getValidationProps:T,inputRef:g,registeredInputs:x,registerInput:w,getInputControl:_,commit:C,change:k}),[T,x,w,_,C,k])}var pi,Mv,Lv=c(()=>{"use strict";"use client";pi=a(M(),1);wt();po();Ge();lo();yn();Hi();Jo();di();Zm();Mv=Object.keys(ra)});var TI=c(()=>{"use strict"});var PI=c(()=>{"use strict";TI()});var II=c(()=>{"use strict"});var AI=c(()=>{"use strict"});var Cbe,kbe,NI=c(()=>{"use strict";Mt();Cbe=Pe.startingStyle,kbe=Pe.endingStyle});var MI=c(()=>{"use strict";AI();NI();R5();II();S5()});function OI(e,t){let o=ct(e);return z(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var DI=c(()=>{"use strict";"use client";Ce();Do()});function Jm(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=kt(),d=Y(h=>{l(h),r?.(h)}),p=OI(t,d),f=s??o;function u(h){if(i){i(h,f);return}if(!f)return;let b=RY(h.currentTarget,f);Le(b)&&CY(b)}function m(h){let b=Ke(h.nativeEvent);Wn(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&u(h))}return n?{id:p,htmlFor:f,onMouseDown:m}:{id:p,onClick:m,onPointerDown(h){h.preventDefault()}}}function RY(e,t){let o=e.getRootNode();for(;qo(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return _e(e).getElementById(t)}function CY(e){e.focus({focusVisible:!0})}var Vv=c(()=>{"use strict";"use client";lt();Wt();Ge();ci();DI();yn()});var Tc,LI,VI=c(()=>{"use strict";"use client";Tc=a(M(),1);Ja();ji();De();Mt();LI=Tc.memo(Tc.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=Tc.useRef(null),{transitionStatus:f,setMounted:u}=gr(l),h=se("span",t,{ref:[o,p],state:{selected:l,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Oo});return Mo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||u(!1)}}),h}))});var FI=c(()=>{"use strict"});var HI=c(()=>{"use strict"});var Wbe,$be,BI=c(()=>{"use strict";fe();Wbe=Ae.popupOpen,$be=Ae.pressed});var qbe,Ybe,jI=c(()=>{"use strict";Mt();qbe=Pe.startingStyle,Ybe=Pe.endingStyle});var zI=c(()=>{"use strict";FI();xv();HI();BI();Cv();kv();Ev();Tv();Pv();uI();jI();Rv();ts()});var Fv=c(()=>{"use strict"});function WI(e){let t=Qm.useContext(IY);if(t===void 0&&!e)throw new Error(Ue(69));return t}var Qm,IY,$I=c(()=>{"use strict";"use client";jt();Qm=a(M(),1),IY=Qm.createContext(void 0)});function eg(e){let[t,o]=GI.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var GI,Hv=c(()=>{"use strict";"use client";GI=a(M(),1)});function Bv(e){let t=Ut(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Le(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(qi(o)!==i||qi(n)!==s)&&(o=i,n=s),{width:o,height:n}}var qI=c(()=>{"use strict";ri();lt()});var Hd,Bd,jv=c(()=>{"use strict";Hd="--popup-width",Bd="--popup-height"});function XI(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Za(t,!0),f=_o(),u=ng.useRef(null),m=Y(i),h=Y(s),b=ng.useMemo(()=>AY(l,d),[l,d]);z(()=>{if(!r){u.current=null;return}if(!t||!o)return;let v=KI(t,b);zv(t,"auto");let g=og(t,"position","static"),x=og(t,"transform","none"),y=og(t,"scale","1"),R=KI(o,{[Um]:"max-content",[Wm]:"max-content"});function w(){g(),x(),R(),y()}if(m?.(),u.current===null){tg(o,"max-content");let T=Bv(t);return u.current=T,tg(o,T),w(),h?.(null,T),v}tg(o,"max-content");let _=u.current,C=Bv(t);u.current=C,zv(t,_),w(),h?.(_,C),tg(o,C);let k=new AbortController;return f.request(()=>{zv(t,C),p(()=>{t.style.setProperty(Hd,"auto"),t.style.setProperty(Bd,"auto")},k.signal)}),()=>{k.abort(),f.cancel(),v()}},[n,t,o,p,f,r,m,h,b])}function AY(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?He:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function og(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function KI(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(og(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Fe}function zv(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(Hd,o),e.style.setProperty(Bd,n)}function tg(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(UP,o),e.style.setProperty(WP,n)}var ng,ZI=c(()=>{"use strict";"use client";ng=a(M(),1);mr();Ce();Ge();wt();Qu();qI();jv();vv()});var JI,QI,rg,e4=c(()=>{"use strict";"use client";JI=a(M(),1);Rc();QI=a(S(),1),rg=function(t){let{direction:o="ltr"}=t,n=JI.useMemo(()=>({direction:o}),[o]);return(0,QI.jsx)(bv.Provider,{value:n,children:t.children})}});var t4=c(()=>{"use strict";e4();Rc()});var ig=c(()=>{"use strict";t4()});var o4,n4=c(()=>{"use strict";Wt();ri();wv();o4={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Be(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:kc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=_e(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let h=to(l),b=t,v=o;h==="left"&&(b=m.width-(t+n.width)),h==="top"&&(v=m.height-(o+n.height));let g=h==="left"?"right":kc.sideX,x=h==="top"?"bottom":kc.sideY;return{x:b,y:v,data:{sideX:g,sideY:x}}}}});var r4,i4=c(()=>{"use strict";r4="data-activation-direction"});function l4(e){let{store:t,side:o,children:n}=e,r=Pr(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=eg(l?i:null),h=DY(s,d),b=ro.useRef(null),[v,g]=ro.useState(null),[x,y]=ro.useState(null),R=ro.useRef(null),w=ro.useRef(null),_=Za(R,!0),C=_o(),k=ro.useRef(null),[T,E]=ro.useState(null),[I,A]=ro.useState(!1);z(()=>(t.set("adaptiveOrigin",o4),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let j=Y(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),D=Y(V=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),V&&E(V)}),O=Y(()=>{k.current?.abort();let V=new AbortController;k.current=V,_(()=>{g(null),E(null),b.current=null},V.signal)}),P=ro.useRef(null);z(()=>{(!l||!p)&&(P.current=null)},[l,p]),z(()=>{if(l&&i&&m&&i!==m&&P.current!==i&&b.current){g(b.current),A(!0);let V=OY(m,i);y(V),P.current=i}},[l,i,m]),z(()=>{v!=null&&(k.current?.abort(),A(!0),C.request(()=>{a4.flushSync(()=>{A(!1)}),O()}))},[h,v,O,C]),z(()=>{let V=R.current;if(!V)return;let B=_e(V).createElement("div");for(let K of Array.from(V.childNodes))B.appendChild(K.cloneNode(!0));b.current=B});let L=v!=null,G;L?G=(0,Pc.jsxs)(ro.Fragment,{children:[(0,Pc.jsx)("div",{"data-previous":!0,inert:_c(!0),ref:w,style:{...T?{[Hd]:`${T.width}px`,[Bd]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":I?void 0:""},"previous"),(0,Pc.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":I?"":void 0,children:n},h)]}):G=(0,Pc.jsx)("div",{"data-current":!0,ref:R,children:n},h),z(()=>{let V=w.current;!V||!v||V.replaceChildren(...Array.from(v.childNodes))},[v]),XI({popupElement:f,positionerElement:u,mounted:p,content:d,onMeasureLayout:j,onMeasureLayoutComplete:D,side:o,direction:r});let F={activationDirection:MY(x),transitioning:L};return{children:G,state:F}}function MY(e){if(e)return`${s4(e.horizontal,5,"right","left")} ${s4(e.vertical,5,"down","up")}`}function s4(e,t,o,n){return e>t?o:e<-t?n:""}function OY(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function DY(e,t){let[o,n]=ro.useState(0),r=ro.useRef(e),i=ro.useRef(t),s=ro.useRef(!1);return z(()=>{let l=r.current,d=i.current,p=e!==l,f=t!==d;p?(n(u=>u+1),s.current=!f):s.current&&f&&(n(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var ro,a4,Pc,c4,d4=c(()=>{"use strict";"use client";ro=a(M(),1),a4=a(zn(),1);Nm();mr();Hv();Ce();Ge();Wt();Qu();ZI();ig();n4();jv();i4();Pc=a(S(),1),c4={activationDirection:e=>e?{[r4]:e}:null}});function sg(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Uv=c(()=>{"use strict"});var p4=c(()=>{"use strict"});var Mxe,Oxe,Dxe,Lxe,Wv=c(()=>{"use strict";fe();Mxe=N.open,Oxe=N.closed,Dxe=N.side,Lxe=N.align});var Fxe,Hxe,Bxe,jxe,$v=c(()=>{"use strict";fe();Fxe=N.open,Hxe=N.closed,Bxe=N.startingStyle,jxe=N.endingStyle});var Uxe,Wxe,Gv=c(()=>{"use strict";Mt();Uxe=Pe.startingStyle,Wxe=Pe.endingStyle});var qv=c(()=>{"use strict"});var Yv=c(()=>{"use strict"});var Gxe,qxe,Yxe,Kxe,Xxe,Zxe,Kv=c(()=>{"use strict";fe();Gxe=N.open,qxe=N.closed,Yxe=N.startingStyle,Kxe=N.endingStyle,Xxe=N.side,Zxe=N.align});var Xv=c(()=>{"use strict"});var Qxe,eye,tye,oye,nye,Zv=c(()=>{"use strict";fe();Qxe=N.open,eye=N.closed,tye=N.anchorHidden,oye=N.side,nye=N.align});var Jv=c(()=>{"use strict"});var iye,sye,Qv=c(()=>{"use strict";Mt();iye=Pe.startingStyle,sye=Pe.endingStyle});var cye,lye,_4=c(()=>{"use strict";fe();cye=Ae.popupOpen,lye=Ae.pressed});var S4=c(()=>{"use strict"});var R4=c(()=>{"use strict"});var pye,e1=c(()=>{"use strict";fe();pye=Ae.popupOpen});var k4=c(()=>{"use strict"});var E4=c(()=>{"use strict"});var T4=c(()=>{"use strict";p4();Wv();$v();Fv();Gv();qv();Yv();Kv();Xv();Zv();Jv();Qv();_4();S4();R4();ts();e1();k4();E4()});var P4=c(()=>{"use strict"});var mye,gye,I4=c(()=>{"use strict";fe();mye=Ae.popupOpen,gye=Ae.pressed});var A4=c(()=>{"use strict";P4();I4();$v();Xv();Zv();Kv();Wv();qv();Fv();Gv();Yv();Jv();Qv();e1();ts()});function N4(){return ag.useContext(WY)??$Y}var ag,WY,$Y,M4=c(()=>{"use strict";"use client";ag=a(M(),1),WY=ag.createContext(void 0),$Y={disableStyleElements:!1}});var O4=c(()=>{"use strict"});var D4,L4=c(()=>{"use strict";"use client";mc();_T();D4=Cd(function(t){return vT("dialog",t)})});var ho={};St(ho,{Backdrop:()=>RT,Close:()=>ET,Description:()=>IT,Handle:()=>Od,Popup:()=>FT,Portal:()=>UT,Root:()=>D4,Title:()=>GT,Trigger:()=>QT,Viewport:()=>oP,createHandle:()=>rP});var V4=c(()=>{"use strict";CT();TT();AT();HT();WT();L4();nP();qT();eP();iP()});var Mye,t1=c(()=>{"use strict";fe();Mye=Ae.popupOpen});var os=c(()=>{"use strict";V4();iv();Om();Pm();Im();av();t1()});var H4=c(()=>{"use strict"});var B4=c(()=>{"use strict"});var Lye,Vye,Fye,Hye,j4=c(()=>{"use strict";fe();Lye=N.open,Vye=N.closed,Fye=N.startingStyle,Hye=N.endingStyle});function aa(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var o1=c(()=>{"use strict"});var zye,Uye,z4=c(()=>{"use strict";fe();zye=N.open,Uye=N.closed});var U4=c(()=>{"use strict"});var W4=c(()=>{"use strict"});var $ye,Gye,qye,Yye,$4=c(()=>{"use strict";fe();$ye=N.open,Gye=N.closed,qye=N.startingStyle,Yye=N.endingStyle});var Xye,Zye,Jye,Qye,G4=c(()=>{"use strict";fe();Xye=N.open,Zye=N.closed,Jye=N.startingStyle,Qye=N.endingStyle});var q4=c(()=>{"use strict";W4();B4();$4();H4();j4();z4();U4();G4();t1();Om()});function lg(e=!1){let t=cg.useContext(eK);if(!t&&!e)throw new Error(Ue(86));return t}var cg,eK,n1=c(()=>{"use strict";"use client";jt();cg=a(M(),1),eK=cg.createContext(void 0)});var ns,Y4,dg,K4=c(()=>{"use strict";"use client";ns=a(M(),1);Ge();lo();Do();yn();Y4=a(S(),1),dg=function(t){let o=ct(),[n,r]=ns.useState(o),[i,s]=ns.useState(),[l,d]=ns.useState([]),p=n===void 0?o:n,f=Ye(()=>new Map),{messageIds:u}=kt(),m=Y((g,x)=>{let y=f.current;x===void 0?y.delete(g):y.set(g,x),r(R=>{if(y.size===0)return R;let w;for(let _ of y.values()){if(_===R)return R;w===void 0&&(w=_)}return w})}),h=Y(()=>{f.current.size===0&&r(o)}),b=ns.useCallback(g=>{let x=g["aria-describedby"]?g["aria-describedby"].split(" "):[];return x.push(...u,...l),{...g,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,l]),v=ns.useMemo(()=>({controlId:p,registerControlId:m,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,m,h,i,s,l,d,b]);return(0,Y4.jsx)(gv.Provider,{value:v,children:t.children})}});var r1=c(()=>{"use strict";K4()});function X4(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:f}=go(),u=pg.useRef(null),m=pg.useRef(null),h=pg.useRef(!1),b=Y(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function v(_){return _.value===void 0?b():_.value}let g=Y(()=>{let _=m.current;if(r.current=!0,!_){o(p.value);return}o(v(_))});function x(){let _=m.current;!_||!_.id||f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:sa(p,n),validate:g})}function y(_=m.current?.id){_&&f.current.fields.delete(_)}function R(_){if(h.current)return;h.current=!0;let C=v(_);d(k=>k.initialValue===C?k:{...k,initialValue:C})}z(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),f.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:sa(p,n),validate:g}))},[f,b,n,i,s,g,p]),z(()=>{let _=f.current.fields;return()=>{let C=m.current?.id;C&&_.delete(C)}},[f]);let w=Y((_,C)=>{if(!C){u.current===_&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),l.current=void 0);return}let k=m.current?.id,T=u.current;T&&T!==_&&t(void 0,!0),u.current=_,m.current=C,i||s(C.name),l.current=C.id,k&&k!==C.id&&y(k),R(C),x()});return[g,w]}var pg,Z4=c(()=>{"use strict";"use client";pg=a(M(),1);Ce();Ge();Zm();di()});var Gt,ug,tK,J4,Q4=c(()=>{"use strict";"use client";Gt=a(M(),1);Ce();Ge();ko();Jo();n1();di();r1();De();Lv();Z4();ug=a(S(),1),tK=Gt.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=go(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:f=r,name:u,disabled:m=!1,invalid:h,dirty:b,touched:v,actionsRef:g,style:x,...y}=t,R=lg(!0)?.disabled,w=Y(d||(()=>null)),_=R||m,[C,k]=Gt.useState(!1),[T,E]=Gt.useState(!1),[I,A]=Gt.useState(!1),[j,D]=Gt.useState(!1),O=Gt.useRef(void 0),P=b??T,L=v??C,G=Gt.useRef(P),F=Gt.useRef(void 0),[V,B]=Gt.useState(),K=u??V;z(()=>{b!==void 0&&(G.current=b)},[b]);let $=Y(Re=>{b===void 0&&(Re&&(G.current=!0),E(Re))}),Q=Y(Re=>{v===void 0&&k(Re)}),H=Y(()=>f==="onChange"||f==="onSubmit"&&i.current>0),W=K&&Object.hasOwn(n,K)?n[K]:null,Z=!!(Array.isArray(W)?W.length:W),X=h===!0||Z,[me,ne]=Gt.useState({state:ra,error:"",errors:[],value:null,initialValue:null}),be=!X&&(_?null:me.state.valid),ve=Gt.useMemo(()=>({disabled:_,touched:L,dirty:P,valid:be,filled:I,focused:j}),[_,L,P,be,I,j]),ce=EI({setValidityData:ne,validate:w,validityData:me,validationDebounceTime:p,invalid:X,markedDirtyRef:G,state:ve,shouldValidateOnChange:H,validationMode:f,registeredFieldIdRef:F}),[xe,ee]=X4({change:ce.change,commit:ce.commit,invalid:X,markedDirtyRef:G,name:u,setRegisteredFieldName:B,registeredFieldIdRef:F,setValidityData:ne,validityData:me});Gt.useImperativeHandle(g,()=>({validate:xe}),[xe]);let ge=Gt.useMemo(()=>({invalid:X,name:K,validityData:me,setValidityData:ne,disabled:_,setTouched:Q,setDirty:$,setFilled:A,setFocused:D,focusOwnerRef:O,validationMode:f,shouldValidateOnChange:H,state:ve,registerFieldControl:ee,validation:ce}),[X,K,me,_,Q,$,A,D,f,H,ve,ee,ce]),ae=se("div",t,{ref:o,state:ve,props:y,stateAttributesMapping:Ft});return(0,ug.jsx)(mv.Provider,{value:ge,children:ae})}),J4=Gt.forwardRef(function(t,o){return(0,ug.jsx)(dg,{children:(0,ug.jsx)(tK,{...t,ref:o})})})});var jd,eA,tA=c(()=>{"use strict";"use client";jd=a(M(),1);ko();Jo();De();yn();Vv();Xm();eA=jd.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=dt(!1),f=Km(),{labelId:u}=kt(),m={...p.state,disabled:p.disabled||f.disabled},h=jd.useRef(null),b=Jm({id:u??s,native:l});return se("label",t,{ref:[o,h],state:m,props:[b,d],stateAttributesMapping:Ft})})});var ca,i1,oK,oA,nA=c(()=>{"use strict";"use client";ca=a(M(),1);Ce();ko();yn();Jo();di();De();Do();ji();Mt();Ja();i1=a(S(),1),oK={...Ft,...Oo},oA=ca.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=ct(r),{validityData:f,state:u,name:m}=dt(!1),{setMessageIds:h}=kt(),{errors:b}=go(),v=m&&Object.hasOwn(b,m)?b[m]:null,g=!!(Array.isArray(v)?v.length:v),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=g||f.state.valid===!1;let{mounted:R,transitionStatus:w,setMounted:_}=gr(y);z(()=>{if(!(!y||!p))return h(L=>L.concat(p)),()=>{h(L=>L.filter(G=>G!==p))}},[y,p,h]);let C=ca.useRef(null),[k,T]=ca.useState(null),[E,I]=ca.useState(null),A=f.error;!x&&g?A=v:f.errors.length>1&&(A=f.errors);let j=A;Array.isArray(A)&&(j=A.length>1?(0,i1.jsx)("ul",{children:A.map(L=>(0,i1.jsx)("li",{children:L},L))}):A[0]);let D=Array.isArray(A)?JSON.stringify(A):A;y&&D!==E&&(I(D),T(j)),Mo({open:y,ref:C,onComplete(){y||_(!1)}});let O={...u,transitionStatus:w},P=se("div",t,{ref:[o,C],state:O,props:[{id:p,children:y?j:k},d],stateAttributesMapping:oK,enabled:R});return R?P:null})});var rA,iA,sA=c(()=>{"use strict";"use client";rA=a(M(),1);Ce();ko();yn();Jo();Do();De();Xm();iA=rA.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=ct(r),p=dt(!1),f=Km(),{setMessageIds:u}=kt(),m={...p.state,disabled:p.disabled||f.disabled};return z(()=>{if(d)return u(b=>b.concat(d)),()=>{u(b=>b.filter(v=>v!==d))}},[d,u]),se("p",t,{ref:o,state:m,props:[{id:d},l],stateAttributesMapping:Ft})})});var fg,aA,cA=c(()=>{"use strict";"use client";fg=a(M(),1);Ce();Ge();po();ko();jm();Vd();di();yn();Fd();Jo();De();Sc();ft();mt();aA=fg.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:f,autoFocus:u=!1,style:m,...h}=t,{state:b,name:v,disabled:g,setTouched:x,setDirty:y,validityData:R,setFilled:w,validationMode:_,validation:C}=dt(),{clearErrors:k,elementRef:T,submitCountRef:E}=go(),I=g||d,A=v??s,j={...b,disabled:I},{labelId:D}=kt(),O=es({id:i}),P=l!==void 0,L=l==null?void 0:String(l),G=Y(()=>C.inputRef.current?.value);Qi(C.inputRef,O,L,G,!I,s),z(()=>{let $=L??C.inputRef.current?.value;$!==void 0&&w($!=="")},[L,f,C.inputRef,w]),Tr(L,()=>{L!==void 0&&(k(A),y(L!==(R.initialValue??"")),C.change(L))});let F=fg.useRef(null),V=Cc(I,F),B=rt();return se("input",t,{ref:[o,F],state:j,props:[{id:O,disabled:I,name:A,ref:C.inputRef,"aria-labelledby":D,autoFocus:u,...P?{value:l}:{defaultValue:f},onChange($){let Q=$.currentTarget.value,H=ue(oe.none,$.nativeEvent);p?.(Q,H),!P&&(y(Q!==(R.initialValue??"")),w(Q!==""),!$.nativeEvent.defaultPrevented&&!H.isCanceled&&(k(A),C.change(Q)))},onFocus(){V(!0)},onBlur($){if(x(!0),V(!1),_==="onBlur"){let Q=$.currentTarget.value;C.commit(Q),P&&queueMicrotask(()=>{let H=C.inputRef.current?.value;H!==void 0&&H!==Q&&H!==(R.initialValue??"")&&C.commit(H)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let Q=$.currentTarget.value,H=$.currentTarget.form;if(H&&H===T.current&&!$.defaultPrevented){let W=$.currentTarget,Z=E.current;B.start(0,()=>{E.current===Z&&C.commit(W.value)})}else C.commit(Q)}}},h,$=>C.getValidationProps(I,$)],stateAttributesMapping:Ft})})});var zd,lA,dA,pA=c(()=>{"use strict";"use client";zd=a(M(),1);ko();Zm();Ja();lA=a(S(),1),dA=function(t){let{children:o}=t,{validityData:n,invalid:r}=dt(!1),i=zd.useMemo(()=>sa(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=gr(s),d=zd.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,lA.jsx)(zd.Fragment,{children:o(d)})}});var mg,s1,uA,fA=c(()=>{"use strict";"use client";mg=a(M(),1);ko();Jo();De();Xm();r1();s1=a(S(),1),uA=mg.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=dt(!1),f=p||s,u={...d,disabled:f},m=mg.useMemo(()=>({disabled:f}),[f]),h=se("div",t,{ref:o,state:u,props:l,stateAttributesMapping:Ft});return(0,s1.jsx)(dg,{children:(0,s1.jsx)(Nv.Provider,{value:m,children:h})})})});var Et={};St(Et,{Control:()=>aA,Description:()=>iA,Error:()=>oA,Item:()=>uA,Label:()=>eA,Root:()=>J4,Validity:()=>dA});var mA=c(()=>{"use strict";Q4();tA();nA();sA();cA();pA();fA()});var gA=c(()=>{"use strict"});var hA=c(()=>{"use strict"});var Ave,Nve,bA=c(()=>{"use strict";Mt();Ave=Pe.startingStyle,Nve=Pe.endingStyle});var xA=c(()=>{"use strict"});var yA=c(()=>{"use strict"});var vn=c(()=>{"use strict";mA();gA();hA();bA();xA();fv();yA()});var wA=c(()=>{"use strict"});var vA=c(()=>{"use strict"});var _A=c(()=>{"use strict";wA();vA()});var SA=c(()=>{"use strict"});var RA,CA,Ud,kA=c(()=>{"use strict";"use client";RA=a(M(),1);vn();CA=a(S(),1),Ud=RA.forwardRef(function(t,o){return(0,CA.jsx)(Et.Control,{ref:o,...t})})});var EA=c(()=>{"use strict"});var gg=c(()=>{"use strict";kA();EA()});var a1,TA=c(()=>{"use strict";a1="data-composite-item-active"});function PA(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=pn}=e,[h,b]=la.useState(0),v=n!=null,g=la.useRef(null),x=No(g,d),y=la.useRef([]),R=la.useRef(!1),w=la.useRef(null),_=s??h,C=Y((A,j=!1)=>{if(w.current=y.current[A]??null,(l??b)(A),j){let D=y.current[A];Jw(g.current,D,i,o)}}),k=Y(A=>{if(A.size===0)return;if(R.current){let P=y.current,L=P.indexOf(w.current);if(L===-1){let G=P[_];!G||si(P,_,u)?C(pK(P,u)):w.current=G}else L!==_&&C(L);return}R.current=!0;let j=Array.from(A.keys()),D=j.find(P=>P?.hasAttribute(a1))??null,O=D?A.get(D)?.index??-1:-1;if(O!==-1)C(O);else if(si(j,_,u)){let P=Yi(j,{disabledIndices:u});ii(j,P)||C(P)}Jw(g.current,D,i,o)});z(()=>{if(u==null||s!=null||!R.current)return;let A=y.current;if(si(A,_,u)){let j=Yi(A,{disabledIndices:u});ii(A,j)||C(j)}},[u,s,_,y,C]);let T=Y((A,j,D)=>r?r(A,j,D,y):D),E=Y(A=>{let j=A.key===Em||A.key===Tm;if(!vc.has(A.key)||!p&&j||uK(A,m)||!g.current)return;let O=i==="rtl",P=O?Cm:km,L=O?km:Cm,G=o==="vertical"?Rm:P,F=o==="vertical"?Sm:L,V=Ke(A.nativeEvent);if(V!=null&&Zw(V)&&!sg(V)){let W=V.selectionStart,Z=V.selectionEnd,X=V.value;if(W==null||A.shiftKey||W!==Z||A.key!==F&&W<X.length||A.key!==G&&W>0)return}let B=_,K=Ys(y,u),$=ac(y,u);n!=null&&(B=n({disabledIndices:u,elementsRef:y,event:A,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:K,onLoop:T,orientation:o,rtl:O}));let Q=o!=="vertical"&&A.key===P||o!=="horizontal"&&A.key===Rm,H=o!=="vertical"&&A.key===L||o!=="horizontal"&&A.key===Sm;p&&(A.key===Em?B=K:A.key===Tm&&(B=$)),B===_&&(Q||H)&&(t&&B===$&&Q?(B=K,r&&(B=r(A,_,B,y))):t&&B===K&&H?(B=$,r&&(B=r(A,_,B,y))):B=Yi(y.current,{startingIndex:B,decrement:H,disabledIndices:u})),B!==_&&!ii(y.current,B)&&(f&&A.stopPropagation(),(v||j||Q||H)&&A.preventDefault(),C(B,!0),queueMicrotask(()=>{y.current[B]?.focus()}))});return{props:{ref:x,onFocus(A){let j=g.current,D=Ke(A.nativeEvent);!j||D==null||!Zw(D)||D.setSelectionRange(0,D.value.length)},onKeyDown:E},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:y,onMapChange:k,relayKeyboardEvent:E}}function pK(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||si(e,n,t))){if(r.hasAttribute(a1))return n;o===-1&&(o=n)}}return Math.max(o,0)}function uK(e,t){for(let o of MT)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var la,IA=c(()=>{"use strict";"use client";la=a(M(),1);Uv();Ge();Vs();Ce();wt();Id();TA();ci()});function NA(e){let{render:t,className:o,style:n,refs:r=pn,props:i=pn,state:s=He,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:f,grid:u,loopFocus:m,onLoop:h,enableHomeAndEndKeys:b,onMapChange:v,stopEventPropagation:g=!0,rootRef:x,disabledIndices:y,modifierKeys:R,highlightItemOnHover:w=!1,tag:_="div",...C}=e,k=Pr(),{props:T,highlightedIndex:E,onHighlightedIndexChange:I,elementsRef:A,onMapChange:j,relayKeyboardEvent:D}=PA({grid:u,loopFocus:m,onLoop:h,orientation:f,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:g,enableHomeAndEndKeys:b,direction:k,disabledIndices:y,modifierKeys:R}),O=se(_,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:l}),P=AA.useMemo(()=>({highlightedIndex:E,onHighlightedIndexChange:I,highlightItemOnHover:w,relayKeyboardEvent:D}),[E,I,w,D]);return(0,c1.jsx)(Sy.Provider,{value:P,children:(0,c1.jsx)(of,{elementsRef:A,onMapChange:L=>{v?.(L),j(L)},children:O})})}var AA,c1,MA=c(()=>{"use strict";"use client";AA=a(M(),1);wt();wy();IA();Ry();De();Rc();c1=a(S(),1)});var OA=c(()=>{"use strict"});var DA=c(()=>{"use strict";OA()});var LA=c(()=>{"use strict"});var VA=c(()=>{"use strict";LA()});var FA=c(()=>{"use strict"});var HA=c(()=>{"use strict"});var s1e,a1e,c1e,l1e,BA=c(()=>{"use strict";fe();s1e=N.open,a1e=N.closed,c1e=N.startingStyle,l1e=N.endingStyle});var jA=c(()=>{"use strict"});var p1e,u1e,zA=c(()=>{"use strict";fe();p1e=Ae.popupOpen,u1e=Ae.pressed});var m1e,g1e,h1e,b1e,x1e,UA=c(()=>{"use strict";fe();m1e=N.open,g1e=N.closed,h1e=N.anchorHidden,b1e=N.side,x1e=N.align});var w1e,v1e,_1e,S1e,WA=c(()=>{"use strict";fe();w1e=N.open,v1e=N.closed,_1e=N.startingStyle,S1e=N.endingStyle});var C1e,k1e,E1e,T1e,P1e,I1e,A1e,$A=c(()=>{"use strict";fe();C1e=N.open,k1e=N.closed,E1e=N.startingStyle,T1e=N.endingStyle,P1e=N.anchorHidden,I1e=N.side,A1e=N.align});var M1e,O1e,D1e,L1e,GA=c(()=>{"use strict";fe();M1e=N.open,O1e=N.closed,D1e=N.side,L1e=N.align});var qA=c(()=>{"use strict"});var F1e,YA=c(()=>{"use strict";fe();F1e=Ae.popupOpen});var KA=c(()=>{"use strict";jA();BA();zA();FA();UA();WA();HA();$A();GA();qA();YA()});var XA=c(()=>{"use strict"});var ZA=c(()=>{"use strict"});var JA=c(()=>{"use strict"});var QA=c(()=>{"use strict"});var eN=c(()=>{"use strict"});var tN=c(()=>{"use strict"});var oN=c(()=>{"use strict"});var nN=c(()=>{"use strict"});var rN=c(()=>{"use strict";XA();ZA();JA();QA();eN();tN();oN();nN()});var iN=c(()=>{"use strict"});var sN=c(()=>{"use strict"});var aN=c(()=>{"use strict"});var cN=c(()=>{"use strict";iN();sN();aN();ts()});var lN=c(()=>{"use strict"});var U1e,W1e,dN=c(()=>{"use strict";fe();U1e=Ae.popupOpen,W1e=Ae.pressed});var pN=c(()=>{"use strict"});var G1e,q1e,Y1e,K1e,X1e,uN=c(()=>{"use strict";fe();G1e=N.open,q1e=N.closed,Y1e=N.anchorHidden,K1e=N.side,X1e=N.align});var fN=c(()=>{"use strict"});var J1e,Q1e,e0e,t0e,o0e,n0e,mN=c(()=>{"use strict";fe();J1e=N.open,Q1e=N.closed,e0e=N.startingStyle,t0e=N.endingStyle,o0e=N.side,n0e=N.align});var i0e,s0e,a0e,c0e,gN=c(()=>{"use strict";fe();i0e=N.open,s0e=N.closed,a0e=N.side,c0e=N.align});var d0e,p0e,u0e,f0e,hN=c(()=>{"use strict";fe();d0e=N.open,p0e=N.closed,u0e=N.startingStyle,f0e=N.endingStyle});var bN=c(()=>{"use strict"});var xN=c(()=>{"use strict"});var yN=c(()=>{"use strict";lN();dN();pN();uN();fN();mN();gN();hN();bN();xN()});var hg,wN,vN,_N,SN=c(()=>{"use strict";"use client";hg=a(M(),1),wN=a(zn(),1);Ff();vN=a(S(),1),_N=hg.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:f}=Vf({container:r,ref:o,componentProps:t,elementProps:d});return!f&&!p?null:(0,vN.jsxs)(hg.Fragment,{children:[f,p&&wN.createPortal(n,p)]})})});var RN=c(()=>{"use strict"});var x0e,CN=c(()=>{"use strict";fe();x0e=Ae.popupOpen});var kN=c(()=>{"use strict"});var w0e,v0e,_0e,S0e,R0e,EN=c(()=>{"use strict";fe();w0e=N.open,v0e=N.closed,_0e=N.anchorHidden,S0e=N.side,R0e=N.align});var k0e,E0e,T0e,P0e,I0e,A0e,TN=c(()=>{"use strict";fe();k0e=N.open,E0e=N.closed,T0e=N.startingStyle,P0e=N.endingStyle,I0e=N.side,A0e=N.align});var M0e,O0e,D0e,L0e,PN=c(()=>{"use strict";fe();M0e=N.open,O0e=N.closed,D0e=N.side,L0e=N.align});var F0e,H0e,B0e,j0e,IN=c(()=>{"use strict";fe();F0e=N.open,H0e=N.closed,B0e=N.startingStyle,j0e=N.endingStyle});var AN=c(()=>{"use strict"});var NN=c(()=>{"use strict"});var MN=c(()=>{"use strict";RN();CN();kN();EN();TN();PN();IN();AN();NN()});var ON=c(()=>{"use strict"});var DN=c(()=>{"use strict"});var LN=c(()=>{"use strict"});var VN=c(()=>{"use strict"});var FN=c(()=>{"use strict"});var HN=c(()=>{"use strict"});var BN=c(()=>{"use strict";DN();ON();LN();VN();FN();HN()});var jN=c(()=>{"use strict"});var l1,zN,UN=c(()=>{"use strict";"use client";l1=a(M(),1),zN=l1.createContext(void 0)});var WN=c(()=>{"use strict"});var G0e,q0e,$N=c(()=>{"use strict";Mt();G0e=Pe.startingStyle,q0e=Pe.endingStyle});var GN=c(()=>{"use strict";WN();jN();$N()});var Yn,d1,pX,p1,qN=c(()=>{"use strict";"use client";Yn=a(M(),1);ef();Ce();Vs();Ge();Do();ci();Id();MA();ko();Vd();Jo();Lv();n1();di();yn();Sc();UN();d1=a(S(),1),pX=[Xw],p1=Yn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:f,form:u,name:m,inputRef:h,id:b,style:v,...g}=t,{setTouched:x,setFocused:y,validationMode:R,name:w,disabled:_,state:C,validation:k,setDirty:T,setFilled:E,validityData:I}=dt(),{labelId:A}=kt(),{clearErrors:j,elementRef:D}=go(),O=lg(!0),P=_||i,L=w??m,G=ct(b),[F,V]=Bs({controlled:p,default:f,name:"RadioGroup",state:"value"}),[B,K]=Yn.useState(!1),$=Y((ae,Re)=>{d?.(ae,Re),!Re.isCanceled&&V(ae)}),Q=k.getInputControl,H=Yn.useMemo(()=>({get current(){return Q()}}),[Q]),W=Yn.useRef(null),Z=Yn.useRef(null),X=No(W,h),me=Yn.useRef(X),ne=Y(ae=>{W.current===ae&&me.current===X||(me.current=X,X?.(ae))});z(()=>{ne(W.current)},[X,ne]);let be=Y(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Re=W.current;(ae.checked||Re==null||Re.disabled)&&ne(ae)}return()=>{Z.current===ae&&(Z.current=null),W.current===ae&&ne(null)}}}),ve=Y(()=>{let ae=D.current;if(!ae)return F??null;for(let Re of k.registeredInputs.keys())if(Re.checked&&Dv(Re,ae))return F??null;return null});Qi(H,G,F??null,ve,!P,m),Tr(F,()=>{j(L),T(F!==I.initialValue),E(F!=null),k.change(F);let ae=Z.current;F==null&&ae&&!ae.disabled&&ne(ae)});let ce=A??O?.legendId,xe={...C,disabled:P??!1,required:l??!1,readOnly:s??!1},ee=Yn.useMemo(()=>({checkedValue:F,disabled:P,form:u,validation:k,name:L,readOnly:s,registerInputRef:be,required:l,setCheckedValue:$,setTouched:K,touched:B}),[F,P,u,k,L,s,be,l,$,K,B]),ge={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":P||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(K(!1),x(!0),y(!1),R==="onBlur"&&k.commit(F))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&K(!0)}};return(0,d1.jsx)(zN.Provider,{value:ee,children:(0,d1.jsx)(NA,{render:n,className:r,style:v,state:xe,props:[ge,g,ae=>k.getValidationProps(P??!1,ae)],refs:[o],stateAttributesMapping:Ft,enableHomeAndEndKeys:!1,modifierKeys:pX})})})});var YN=c(()=>{"use strict"});var u1=c(()=>{"use strict";qN();YN()});var KN,bg,Wd,f1=c(()=>{"use strict";KN=a(S(),1),bg="base-ui-disable-scrollbar",Wd={className:bg,getElement(e){return(0,KN.jsx)("style",{nonce:e,href:bg,precedence:"base-ui:low",children:`.${bg}{scrollbar-width:none}.${bg}::-webkit-scrollbar{display:none}`})}}});var XN=c(()=>{"use strict"});var ZN=c(()=>{"use strict"});var JN=c(()=>{"use strict"});function Ic(e,t){return Math.max(0,e-t)}function Ac(e,t){if(t<=0)return 0;let o=aa(e,0,t),n=o,r=t-o,i=n<=en,s=r<=en;return i&&s?n<=r?0:t:i?0:s?t:o}var en,xg=c(()=>{"use strict";o1();en=1});var QN=c(()=>{"use strict"});var eM=c(()=>{"use strict"});var tM=c(()=>{"use strict"});var oM=c(()=>{"use strict"});var nM=c(()=>{"use strict"});var rM=c(()=>{"use strict"});var iM=c(()=>{"use strict";tM();ZN();XN();QN();oM();eM();JN();nM();rM()});function pt(){let e=Nc.useContext(m1);if(e===void 0)throw new Error(Ue(60));return e}function yg(){let e=Nc.useContext(g1);if(e===void 0)throw new Error(Ue(61));return e}var Nc,m1,g1,Eo=c(()=>{"use strict";"use client";jt();Nc=a(M(),1),m1=Nc.createContext(void 0),g1=Nc.createContext(void 0)});var sM,aM=c(()=>{"use strict";Ld();Lm();sM={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Ji(t,n)!==""},hasNullItemLabel:(e,t)=>t?SP(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>li(t,r,o)):li(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function cM(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:h=!1,modal:b=!0,actionsRef:v,inputRef:g,onOpenChangeComplete:x,items:y,multiple:R=!1,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C=lv,highlightItemOnHover:k=!0,children:T}=e,{clearErrors:E}=go(),{setDirty:I,setTouched:A,setFocused:j,validityData:D,setFilled:O,name:P,disabled:L,validation:G,validationMode:F}=dt(),V=es({id:t}),B=L||u,K=P??d,[$,Q]=Bs({controlled:o,default:R?n??pn:n,name:"Select",state:"value"}),[H,W]=Bs({controlled:i,default:s,name:"Select",state:"open"}),Z=ht.useRef([]),X=ht.useRef([]),me=ht.useRef(null),ne=ht.useRef(null),be=ht.useRef(0),ve=ht.useRef(null),ce=ht.useRef([]),xe=ht.useRef(!1),ee=ht.useRef(null),ge=ht.useRef(null),ae=ht.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Re=ht.useRef(!1),Ze=ht.useRef($),{openMethod:le,triggerProps:Me}=ZT(H),re=Ye(()=>new bn({id:V,labelId:void 0,modal:b,multiple:R,disabled:B,readOnly:m,required:h,highlightItemOnHover:k,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C,value:$,open:H,mounted:H,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:He,triggerProps:He,itemRoot:{props:He,multiple:R,disabled:B,readOnly:m,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Fe,setOpen:Fe,handleScrollArrowVisibility:Fe,onOpenChangeComplete:Fe,listRef:Z,popupRef:me,scrollHandlerRef:ne,scrollArrowsMountedCountRef:be,valueRef:ve,valuesRef:ce,labelsRef:X,typingRef:xe,selectionRef:ae,firstItemTextRef:ee,selectedItemTextRef:ge,alignItemWithTriggerActiveRef:Re,initialValueRef:Ze},sM)).current,[Ie,st]=ht.useState(!1),{mounted:ut,transitionStatus:U,forceUnmount:J}=Bf({open:H,ref:me,preventUnmountOnClose:Ie,setPreventUnmountOnClose:st,onUnmount(){re.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Te=re.useState("activeIndex"),ie=re.useState("selectedIndex"),pe=re.useState("triggerElement"),Nt=re.useState("positionerElement"),yt=eg(le),ot=le??yt,Bt=ht.useMemo(()=>R?"":Ji($,_),[R,$,_]),$o=ht.useMemo(()=>R&&Array.isArray($)?$.map(ze=>Ji(ze,_)):Ji($,_),[R,$,_]),Vi=Qe(pe),Jr=Y(()=>$o);Qi(Vi,V,$,Jr,!B,d);let Go=R?Array.isArray($)&&$.length>0:$!=null&&Bt!=="";z(()=>{O(Go)},[Go,O]),z(function(){let _t=dv(ce.current,$,C,R);_t===null&&(ge.current=null),!H&&re.set("selectedIndex",_t)},[R,H,$,C,re]),Tr($,()=>{E(K),I(hP($,D.initialValue,C)),G.change($)});let Fn=Y((ze,_t)=>{let co=_t,Bn=uw(co);l?.(ze,co),!_t.isCanceled&&(ze||st(Bn()),W(ze),!ze&&(_t.reason===oe.focusOut||_t.reason===oe.outsidePress)&&(A(!0),j(!1),F==="onBlur"&&G.commit($)))});ht.useImperativeHandle(v,()=>({unmount:J,close:()=>{re.state.open&&Fn(!1,ue(oe.imperativeAction))}}),[J,Fn,re]);let ln=Y((ze,_t)=>{r?.(ze,_t),!_t.isCanceled&&Q(ze)}),Hn=Y(ze=>{let _t=Ic(ze.scrollHeight,ze.clientHeight),co=Ac(ze.scrollTop,_t),Bn=co>0,jn=co<_t;re.set("scrollUpArrowVisible",Bn),re.set("scrollDownArrowVisible",jn)}),Dt=Rw({open:H,onOpenChange:Fn,elements:{reference:pe,floating:Nt}}),dn=_d(Dt,{enabled:!B,event:"mousedown"}),pr=ea(Dt),ur=Nw(Dt,{enabled:!B,listRef:Z,activeIndex:Te,selectedIndex:ie,disabledIndices:pn,onNavigate(ze){ze===null&&!H||re.set("activeIndex",ze)},focusItemOnHover:k}),Ls=Mw(Dt,{enabled:!B&&(H||!m&&!R),listRef:X,activeIndex:Te,selectedIndex:ie,disabledIndices:ze=>sg(Z.current[ze]),onMatch(ze){H?re.set("activeIndex",ze):ln(ce.current[ze],ue(oe.none))},onTyping(ze){xe.current=ze}}),$e=ht.useMemo(()=>nt(Ls.reference,ur.reference,pr.reference,dn.reference,Me),[dn.reference,Ls.reference,ur.reference,pr.reference,Me]),ao=ht.useMemo(()=>nt(uc,Ls.floating,ur.floating,pr.floating),[Ls.floating,ur.floating,pr.floating]),vo=ur.item??He,eo=ht.useMemo(()=>({props:vo,multiple:R,disabled:B,readOnly:m,isItemEqualToValue:C}),[vo,R,B,m,C]);re.useContextCallback("setValue",ln),re.useContextCallback("setOpen",Fn),re.useContextCallback("handleScrollArrowVisibility",Hn),re.useContextCallback("onOpenChangeComplete",x),uP(()=>{re.update({popupProps:ao,triggerProps:$e,itemRoot:eo})}),re.useSyncedValues({id:V,modal:b,multiple:R,disabled:B,readOnly:m,required:h,highlightItemOnHover:k,value:$,open:H,mounted:ut,transitionStatus:U,popupProps:ao,triggerProps:$e,itemRoot:eo,items:y,itemToStringLabel:w,itemToStringValue:_,isItemEqualToValue:C,openMethod:ot});let fr=No(g,G.inputRef),Ao=R?void 0:K,Ga=ht.useMemo(()=>!R||!Array.isArray($)||!K?null:$.map(ze=>{let _t=Ji(ze,_);return(0,Mc.jsx)("input",{type:"hidden",form:p,name:K,value:_t,disabled:B},_t)}),[R,$,p,K,_,B]);return(0,Mc.jsxs)(m1.Provider,{value:re,children:[(0,Mc.jsx)(g1.Provider,{value:Dt,children:T}),(0,Mc.jsx)("input",{...G.getValidationProps(B,{onFocus(){re.state.triggerElement?.focus({focusVisible:!0})},onChange(ze){if(ze.nativeEvent.defaultPrevented||B||m)return;let _t=ze.currentTarget.value,co=ue(oe.none,ze.nativeEvent);function Bn(){if(R)return;let jn=_t.toLowerCase(),Fi=ce.current.findIndex(ql=>Ji(ql,_).toLowerCase()===jn||pv(ql,w).toLowerCase()===jn);Fi===-1&&(Fi=ce.current.findIndex((ql,Jx)=>{let vk=X.current[Jx];return vk!=null&&vk.toLowerCase()===jn}));let qa=ce.current[Fi];qa!=null&&ln(qa,co)}re.set("forceMount",!0),queueMicrotask(Bn)}}),id:V&&Ao==null?`${V}-hidden-input`:void 0,form:p,name:Ao,autoComplete:f,value:Bt,disabled:B,required:h&&!(R&&Go),readOnly:m,ref:fr,style:K?Sf:ic,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ga]})}var ht,Mc,lM=c(()=>{"use strict";"use client";ht=a(M(),1);Rf();Vs();lo();fP();Hv();Uv();ef();Ce();Ge();Wi();gc();wt();Zo();Eo();ko();Vd();Fd();lw();aM();ft();mt();fw();di();Lm();Ld();Sc();rv();xg();xn();Hi();Qa();Mc=a(S(),1)});var dM,pM,uM=c(()=>{"use strict";"use client";dM=a(M(),1);De();ko();Jo();Vv();yv();Eo();pM=dM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=dt(),p=pt(),f=p.useState("triggerElement"),u=p.useState("id"),m=NP(u),h=Jm({id:m,fallbackControlId:f?.id??u,setLabelId(b){let v=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",v)}});return se("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Ft})})});var dSe,pSe,fM,h1=c(()=>{"use strict";fe();dSe=Ae.popupOpen,pSe=Ae.pressed,fM="data-popup-side"});var Oc,_X,SX,gM,hM=c(()=>{"use strict";"use client";Oc=a(M(),1);Wt();po();Wi();Eo();ko();jm();yn();fe();Jo();De();AP();ci();Hi();nd();ft();mt();Fd();yv();h1();_X=400,SX={...rE,...Ft,popupSide:e=>e?{[fM]:e}:null,value:()=>null},gM=Oc.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:f,validationMode:u,validation:m,state:h,disabled:b}=dt(),{labelId:v}=kt(),g=pt(),x=g.useState("readOnly"),y=g.useState("required"),R=g.useState("disabled"),w=b||R||s,_=g.useState("open"),C=g.useState("mounted"),k=g.useState("value"),T=g.useState("triggerProps"),E=g.useState("positionerElement"),I=g.useState("listElement"),A=g.useState("popupSide"),j=g.useState("id"),D=g.useState("labelId"),O=g.useState("hasSelectedValue"),P=C&&E?A:null,L=i??j,G=MP(v,D);es({id:i});let F=Qe(E),V=Oc.useRef(null),B=Cc(w,V),{getButtonProps:K,buttonRef:$}=Yo({disabled:w,native:l}),Q=g.useStateSetter("triggerElement"),H=rt(),W=rt(),Z=rt();Oc.useEffect(()=>{if(_)return Z.start(_X,()=>{g.context.selectionRef.current.allowUnselectedMouseUp=!0,g.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};g.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,g,W,Z]);let X=nt(T,{id:L,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?I?.id??Gs(E)?.id:void 0,"aria-labelledby":G,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:w?-1:0,onFocus(be){B(!0),_&&g.context.alignItemWithTriggerActiveRef.current&&g.context.setOpen(!1,ue(oe.none,be.nativeEvent)),H.start(0,()=>{g.set("forceMount",!0)})},onBlur(be){de(E,be.relatedTarget)||(f(!0),B(!1),u==="onBlur"&&m.commit(k))},onMouseDown(be){if(_)return;let ve=_e(be.currentTarget);function ce(xe){if(!V.current)return;let ee=xe.target;de(V.current,ee)||de(F.current,ee)||IP(xe,V.current)||g.context.setOpen(!1,ue(oe.cancelOpen,xe))}W.start(0,()=>{ve.addEventListener("mouseup",ce,{once:!0})})}},p,K),me=m.getValidationProps(w,X);me.role="combobox";let ne={...h,open:_,disabled:w,value:k,readOnly:x,popupSide:P,placeholder:!O};return se("button",t,{ref:[o,V,$,Q],state:ne,stateAttributesMapping:SX,props:me})})});var bM,RX,xM,yM=c(()=>{"use strict";"use client";bM=a(M(),1);De();Eo();Lm();RX={value:()=>null},xM=bM.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=pt(),f=p.useState("value"),u=p.useState("items"),m=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,v=p.useState("hasNullItemLabel",b),g={value:f,placeholder:!h},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:b&&!v?x=s:Array.isArray(f)?x=RP(f,u,m):x=uv(f,u,m),se("span",t,{state:g,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:RX})})});var wM,vM,_M=c(()=>{"use strict";"use client";wM=a(M(),1);De();Eo();fe();vM=wM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:pt().useState("open")};return se("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:nc})})});var SM,RM,CM,kM=c(()=>{"use strict";"use client";SM=a(M(),1);Zo();Eo();RM=a(S(),1),CM=SM.forwardRef(function(t,o){let n=pt(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,RM.jsx)(xd,{ref:o,...t}):null})});var EM,CX,TM,PM=c(()=>{"use strict";"use client";EM=a(M(),1);Eo();fe();Mt();De();CX={...$n,...Oo},TM=EM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=pt(),d=l.useState("open"),p=l.useState("mounted"),f=l.useState("transitionStatus");return se("div",t,{state:{open:d,transitionStatus:f},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:CX})})});function rs(){let e=wg.useContext(b1);if(!e)throw new Error(Ue(59));return e}var wg,b1,Dc=c(()=>{"use strict";"use client";jt();wg=a(M(),1),b1=wg.createContext(void 0)});function Lc(e,t){e&&Object.assign(e.style,t)}var vg,_g=c(()=>{"use strict";vg={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var _n,$d,kX,IM,AM=c(()=>{"use strict";"use client";_n=a(M(),1);Nm();Ce();Ge();Eo();wy();_v();Dc();ov();Zs();_g();ft();mt();Ld();Sv();QP();$d=a(S(),1),kX={position:"fixed"},IM=_n.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:h,sticky:b,disableAnchorTracking:v,alignItemWithTrigger:g=!0,collisionAvoidance:x=OE,style:y,...R}=t,w=pt(),_=yg(),C=w.useState("open"),k=w.useState("mounted"),T=w.useState("modal"),E=w.useState("value"),I=w.useState("openMethod"),A=w.useState("positionerElement"),j=w.useState("triggerElement"),D=w.useState("isItemEqualToValue"),O=w.useState("transitionStatus"),P=_n.useRef(null),L=_n.useRef(null),[G,F]=_n.useState(g),V=k&&G&&I!=="touch";!k&&G!==g&&F(g),_n.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>V),JP((V||T)&&C,I==="touch",A,j);let B=$m({anchor:n,floatingRootContext:_,positionMethod:s,mounted:k,side:l,sideOffset:p,align:d,alignOffset:f,arrowPadding:h,collisionBoundary:u,collisionPadding:m,sticky:b,disableAnchorTracking:v??V,collisionAvoidance:x,keepMounted:!0}),K=V?"none":B.side,$=V?kX:B.positionerStyles,Q={open:C,side:K,align:B.align,anchorHidden:B.anchorHidden};z(()=>{w.set("popupSide",B.side)},[w,B.side]);let H=w.useStateSetter("positionerElement"),W=qm(t,Q,{styles:$,transitionStatus:O,props:R,refs:[o,H],hidden:!k,inert:!C}),Z=_n.useRef(0),X=Y(ne=>{if(w.context.valuesRef.current.length===0)return;let be=Z.current;Z.current=ne.size;let ve=ue(oe.none);if(be!==0&&!w.state.multiple&&E!==null&&Dd(w.context.valuesRef.current,E,D)===-1){let xe=w.context.initialValueRef.current,ge=xe!=null&&Dd(w.context.valuesRef.current,xe,D)!==-1?xe:null;w.context.setValue(ge,ve),ge===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(be!==0&&w.state.multiple&&Array.isArray(E)){let ce=E.filter(xe=>Dd(w.context.valuesRef.current,xe,D)!==-1);ce.length!==E.length&&(w.context.setValue(ce,ve),ce.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(C&&V){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};Lc(A,ce),Lc(w.context.popupRef.current,ce)}}),me=_n.useMemo(()=>({...B,side:K,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:F,scrollUpArrowRef:P,scrollDownArrowRef:L}),[B,K,V,F]);return(0,$d.jsx)(of,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:X,children:(0,$d.jsxs)(b1.Provider,{value:me,children:[k&&T&&(0,$d.jsx)(Mm,{inert:_c(!C),cutout:j}),W]})})})});var x1,y1=c(()=>{"use strict";x1="--transform-origin"});function MM(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Sg(e){return Ic(e.scrollHeight,e.clientHeight)}function OM(e){return Ed.getScale(e)}function Gd(e,t,o){return e/o[t]}function Rg(e,t){return ni({x:Gd(e.x,"x",t),y:Gd(e.y,"y",t),width:Gd(e.width,"x",t),height:Gd(e.height,"y",t)})}function TX(e){let{style:t}=e,o={};for(let[n,r]of DM)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of DM){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var Sn,Cg,EX,LM,DM,VM=c(()=>{"use strict";"use client";Sn=a(M(),1);ri();wr();fn();Ge();Wt();Ce();mr();o1();Zo();Eo();fe();Dc();f1();Mt();ji();De();_g();ft();mt();$I();Id();Gm();xg();M4();Rc();y1();Cg=a(S(),1),EX={...$n,...Oo},LM=Sn.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=pt(),p=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=yg(),{side:h,align:b,alignItemWithTriggerActive:v,isPositioned:g,setControlledAlignItemWithTrigger:x}=rs(),y=WI(!0)!=null,R=Pr(),{nonce:w,disableStyleElements:_}=N4(),C=d.useState("id"),k=d.useState("open"),T=d.useState("openMethod"),E=d.useState("mounted"),I=d.useState("popupProps"),A=d.useState("transitionStatus"),j=d.useState("triggerElement"),D=d.useState("positionerElement"),O=d.useState("listElement"),P=Sn.useRef(!1),L=Sn.useRef(!1),G=Sn.useRef({}),F=_o(),V=Y(Q=>{if(!D||!d.context.popupRef.current||!L.current)return;let H=D.style.top==="0px",W=D.style.bottom==="0px";if(P.current||!v||!H&&!W){d.context.handleScrollArrowVisibility(Q);return}let Z=OM(D),X=Gd(D.getBoundingClientRect().height,"y",Z),me=_e(D),ne=Be(D),be=ne.getComputedStyle(D),ve=parseFloat(be.marginTop),ce=parseFloat(be.marginBottom),xe=MM(ne.getComputedStyle(d.context.popupRef.current)),ee=Math.min(me.documentElement.clientHeight-ve-ce,xe),ge=Q.scrollTop,ae=Sg(Q),Re=null,Ze=Ie=>{D.style.height=`${Ie}px`},le=H?ae-ge:ge,Me=Math.min(X+le,ee);if(le<=en){let Ie=aa(le,0,ee-X);Ie>0&&Ze(X+Ie),Q.scrollTop=H?ae:0,ee-(X+Ie)<=en&&(P.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(ee-Me>en)Re=H?1/0:0;else if(W&&ge<ae){let Ie=X+le-ee;Re=ge-(le-Ie)}let re=Math.ceil(Me);if(re!==0&&Ze(re),Re!=null){let Ie=aa(Re,0,Sg(Q));Math.abs(Q.scrollTop-Ie)>en&&(Q.scrollTop=Ie)}re>=ee-en&&(P.current=!0),d.context.handleScrollArrowVisibility(Q)});Sn.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),Mo({open:k,ref:d.context.popupRef,onComplete(){k&&d.context.onOpenChangeComplete(!0)}});let B={open:k,transitionStatus:A,side:h,align:b};z(()=>{!D||!d.context.popupRef.current||Object.keys(G.current).length||(G.current={top:D.style.top||"0",left:D.style.left||"0",right:D.style.right,height:D.style.height,bottom:D.style.bottom,minHeight:D.style.minHeight,maxHeight:D.style.maxHeight,marginTop:D.style.marginTop,marginBottom:D.style.marginBottom})},[d,D]),z(()=>{k||v||(L.current=!1,P.current=!1,Lc(D,G.current))},[k,v,D]),z(()=>{let Q=d.context.popupRef.current;if(!k||!j||!D||!Q||v&&!g||d.state.transitionStatus==="ending")return;if(L.current=!0,Q.style.removeProperty(x1),!v){F.request(()=>d.context.handleScrollArrowVisibility(O||Q));return}let H=TX(Q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,X=Be(D),me=X.getComputedStyle(D),ne=X.getComputedStyle(Q),be=_e(j),ve=OM(j),ce=Rg(j.getBoundingClientRect(),ve),xe=Rg(D.getBoundingClientRect(),ve),ee=ce.height,ge=O||Q,ae=ge.scrollHeight,Re=parseFloat(ne.borderBottomWidth),Ze=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Me=parseFloat(me.minHeight)||100,re=MM(ne),Ie=5,st=5,ut=20,U=be.documentElement.clientHeight-Ze-le,J=be.documentElement.clientWidth,Te=U-ce.bottom+ee,ie,pe=R==="rtl"?ce.right-xe.width:ce.left,Nt=0;if(W&&Z){let Dt=Rg(Z.getBoundingClientRect(),ve);ie=Rg(W.getBoundingClientRect(),ve),pe=xe.left+(R==="rtl"?Dt.right-ie.right:Dt.left-ie.left);let dn=Dt.top-ce.top+Dt.height/2;Nt=ie.top-xe.top+ie.height/2-dn}let yt=Te+Nt+le+Re,ot=Math.min(U,yt),Bt=U-Ze-le,$o=yt-ot,Vi=J-st;D.style.left=`${aa(pe,Ie,Vi-xe.width)}px`,D.style.height=`${ot}px`,D.style.maxHeight="none",D.style.marginTop=`${Ze}px`,D.style.marginBottom=`${le}px`,Q.style.height="100%";let Jr=Sg(ge),Go=$o>=Jr-en;Go&&(ot=Math.min(U,xe.height)-($o-Jr));let Fn=ce.top<ut||ce.bottom>U-ut||Math.ceil(ot)+en<Math.min(ae,Me),ln=(X.visualViewport?.scale??1)!==1&&et.engine.webkit;if(Fn||ln){Lc(D,G.current),x(!1);return}let Hn=Math.max(Me,ot);if(Go){let Dt=Math.max(0,U-yt);D.style.top=xe.height>=Bt?"0":`${Dt}px`,D.style.height=`${ot}px`,ge.scrollTop=Sg(ge)}else D.style.bottom="0",ge.scrollTop=$o;if(ie){let Dt=xe.top,dn=xe.height,pr=ie.top+ie.height/2,ur=aa(dn>0?(pr-Dt)/dn*100:50,0,100);Q.style.setProperty(x1,`50% ${ur}%`)}(Hn===U||ot>=re)&&(P.current=!0),d.context.handleScrollArrowVisibility(ge),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{H()}},[d,k,D,j,v,x,F,O,u,R,g]),Sn.useEffect(()=>{if(!v||!D||!k)return;let Q=Be(D);function H(W){d.context.setOpen(!1,ue(oe.windowResize,W))}return Se(Q,"resize",H)},[d,v,D,k]);let K={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Q){y&&vc.has(Q.key)&&Q.stopPropagation()},onScroll(Q){O||V(Q.currentTarget)},...v&&{style:O?{height:"100%"}:vg},className:!O&&v?Wd.className:void 0},$=se("div",t,{ref:[o,d.context.popupRef],state:B,stateAttributesMapping:EX,props:[I,K,Ec(A),l]});return(0,Cg.jsxs)(Sn.Fragment,{children:[!_&&Wd.getElement(w),(0,Cg.jsx)(wd,{context:m,modal:!1,disabled:!E,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:$})]})});DM=[["transform","none"],["scale","1"],["translate","0 0"]]});var FM,HM,BM=c(()=>{"use strict";"use client";FM=a(M(),1);Eo();Dc();De();f1();_g();HM=FM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=pt(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:f}=rs(),u=l.useState("hasScrollArrows"),m=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(g){l.context.scrollHandlerRef.current?.(g.currentTarget)},...f&&{style:vg},className:u&&m!=="touch"?Wd.className:void 0},v=l.useStateSetter("listElement");return se("div",t,{ref:[o,v],props:[b,s]})})});function Eg(){let e=kg.useContext(w1);if(!e)throw new Error(Ue(57));return e}var kg,w1,Tg=c(()=>{"use strict";"use client";jt();kg=a(M(),1),w1=kg.createContext(void 0)});var Kn,jM,zM,UM=c(()=>{"use strict";"use client";Kn=a(M(),1);Ce();Eo();_5();De();Tg();nd();ft();mt();Ld();mn();jM=a(S(),1),zM=Kn.memo(Kn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...f}=t,u=Kn.useRef(null),m=v5({guess:!0,label:l,textRef:u}),h=pt(),{props:b,multiple:v,disabled:g,readOnly:x,isItemEqualToValue:y}=h.useState("itemRoot"),R=g||d,w=h.useState("isActive",m.index),_=h.useState("open"),C=h.useState("isSelected",s),k=h.useState("isSelectedByFocus",m.index),T=m.index,E=Kn.useRef(null);z(()=>{let B=h.context.valuesRef.current;return B[T]=s,()=>{delete B[T]}},[T,s,h]),z(()=>{let B=h.state.value,K=h.state.selectedIndex,$=K,Q;v&&Array.isArray(B)?($=bP(T,s,h.context.valuesRef.current,B,y,K),Q=$===T,T===K&&!Q&&(h.context.selectedItemTextRef.current=null)):(Q=B!==void 0&&li(s,B,y),Q&&($=T)),h.set("selectedIndex",$),Q&&u.current&&(h.context.selectedItemTextRef.current=u.current)},[T,v,y,h,s]);let I=Kn.useRef("mouse"),A=Kn.useRef(!1),{getButtonProps:j,buttonRef:D}=Yo({disabled:R,focusableWhenDisabled:!0,native:p,composite:!0}),O={disabled:R,selected:C,highlighted:w};function P(B){if(g||x)return;let K=h.state.value;if(v){let $=Array.isArray(K)?K:[],Q=C?xP($,s,y):[...$,s];h.context.setValue(Q,ue(oe.itemPress,B))}else h.context.setValue(s,ue(oe.itemPress,B)),h.context.setOpen(!1,ue(oe.itemPress,B))}function L(){h.context.selectionRef.current.dragY=0}let G={role:"option","aria-selected":C,tabIndex:_&&w?0:-1,onKeyDown(B){h.set("activeIndex",T),B.key===" "&&h.context.typingRef.current&&B.preventDefault()},onClick(B){let K=I.current!=="touch",$=B.nativeEvent.pointerType,Q=K&&vr(B.nativeEvent)&&($!==void 0||w),H=K&&!Q&&!A.current;A.current=!1,!(R||H)&&P(B.nativeEvent)},onPointerEnter(B){I.current=B.pointerType},onPointerMove(B){if(B.pointerType==="mouse"&&B.buttons===1){let K=h.context.selectionRef.current;K.dragY+=B.movementY,K.dragY**2>=64&&(K.allowUnselectedMouseUp=!0)}},onPointerDown(B){I.current=B.pointerType,A.current=!0,L()},onMouseUp(){if(L(),R||I.current==="touch"||A.current)return;let B=!h.context.selectionRef.current.allowSelectedMouseUp&&C,K=!h.context.selectionRef.current.allowUnselectedMouseUp&&!C;B||K||(A.current=!0,E.current?.click(),A.current=!1)}},F=se("div",t,{ref:[D,o,m.ref,E],state:O,props:[b,G,f,j]}),V=Kn.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:k}),[C,T,u,k]);return(0,jM.jsx)(w1.Provider,{value:V,children:F})}))});var WM,$M,GM,qM=c(()=>{"use strict";"use client";WM=a(M(),1);Tg();VI();$M=a(S(),1),GM=WM.forwardRef(function(t,o){let{selected:n}=Eg();return t.keepMounted||n?(0,$M.jsx)(LI,{...t,selected:n,ref:o}):null})});var Vc,YM,KM=c(()=>{"use strict";"use client";Vc=a(M(),1);Eo();Tg();De();YM=Vc.memo(Vc.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=Eg(),s=pt(),{render:l,className:d,style:p,...f}=t,u=Vc.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return se("div",t,{ref:[u,o,r],props:f})}))});var XM,ZM,JM=c(()=>{"use strict";"use client";XM=a(M(),1);Dc();Eo();fe();De();ZM=XM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=pt(),{side:d,align:p,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:h}=rs(),v={open:l.useState("open"),side:d,align:p,uncentered:m},g=se("div",t,{state:v,ref:[f,o],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:rc});return h?null:g})});function PX(e,t,o,n,r,i){if(t){let f=0,u=o+r-en;for(let b=0;b<e.length;b+=1){let v=e[b];if(v&&v.offsetTop>=u){f=b;break}}let m=Math.max(0,f-1),h=e[m];return m<f&&h?Ac(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+en;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>l){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?Ac(p.offsetTop+p.offsetHeight-n+r,i):i}var QM,Pg,v1=c(()=>{"use strict";"use client";QM=a(M(),1);po();Ce();Eo();Dc();Ja();ji();De();Mt();xg();Pg=QM.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",f=pt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:h}=rs(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",v=f.useState(b),g=f.useState("openMethod"),x=v&&g!=="touch",y=rt(),R=p?h:m,{mounted:w,transitionStatus:_,setMounted:C}=gr(x);z(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),Mo({open:x,ref:R,onComplete(){x||C(!1)}});let E=se("div",t,{ref:[o,R],state:{direction:s,visible:x,side:u,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(A){if(A.movementX===0&&A.movementY===0||y.isStarted())return;f.set("activeIndex",null);function j(){let D=f.state.listElement??f.context.popupRef.current;if(!D)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(D);let O=Ic(D.scrollHeight,D.clientHeight),P=Ac(D.scrollTop,O),L=P===(p?0:O),G=f.context.listRef.current;if(P!==D.scrollTop&&(D.scrollTop=P),L){y.clear();return}if(G.length>0){let F=R.current?.offsetHeight||0;D.scrollTop=PX(G,p,P,D.clientHeight,F,O)}y.start(40,j)}y.start(40,j)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:Oo});return w||l?E:null})});var e6,t6,o6,n6=c(()=>{"use strict";"use client";e6=a(M(),1);v1();t6=a(S(),1),o6=e6.forwardRef(function(t,o){return(0,t6.jsx)(Pg,{...t,ref:o,direction:"down"})})});var r6,i6,s6,a6=c(()=>{"use strict";"use client";r6=a(M(),1);v1();i6=a(S(),1),s6=r6.forwardRef(function(t,o){return(0,i6.jsx)(Pg,{...t,ref:o,direction:"up"})})});function c6(){let e=Ig.useContext(_1);if(e===void 0)throw new Error(Ue(56));return e}var Ig,_1,S1=c(()=>{"use strict";"use client";jt();Ig=a(M(),1),_1=Ig.createContext(void 0)});var Fc,l6,d6,p6=c(()=>{"use strict";"use client";Fc=a(M(),1);S1();De();l6=a(S(),1),d6=Fc.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=Fc.useState(),p=Fc.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),f=se("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,l6.jsx)(_1.Provider,{value:p,children:f})})});var u6,f6,m6=c(()=>{"use strict";"use client";u6=a(M(),1);Ce();Do();S1();De();f6=u6.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=c6(),p=ct(s);return z(()=>(d(p),()=>{d(u=>u===p?void 0:u)}),[p,d]),se("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var g6,h6=c(()=>{"use strict";"use client";oI();g6=tI});var We={};St(We,{Arrow:()=>ZM,Backdrop:()=>TM,Group:()=>d6,GroupLabel:()=>f6,Icon:()=>vM,Item:()=>zM,ItemIndicator:()=>GM,ItemText:()=>YM,Label:()=>pM,List:()=>HM,Popup:()=>LM,Portal:()=>CM,Positioner:()=>IM,Root:()=>cM,ScrollDownArrow:()=>o6,ScrollUpArrow:()=>s6,Separator:()=>g6,Trigger:()=>gM,Value:()=>xM});var b6=c(()=>{"use strict";lM();uM();hM();yM();_M();kM();PM();AM();VM();BM();UM();qM();KM();JM();n6();a6();p6();m6();h6()});var x6=c(()=>{"use strict"});var ake,y6=c(()=>{"use strict";fe();ake=Ae.popupOpen});var lke,dke,pke,uke,w6=c(()=>{"use strict";fe();lke=N.open,dke=N.closed,pke=N.startingStyle,uke=N.endingStyle});var mke,gke,hke,bke,xke,v6=c(()=>{"use strict";fe();mke=N.open,gke=N.closed,hke=N.anchorHidden,bke=N.side,xke=N.align});var wke,vke,_ke,Ske,Rke,Cke,_6=c(()=>{"use strict";fe();wke=N.open,vke=N.closed,_ke=N.startingStyle,Ske=N.endingStyle,Rke=N.side,Cke=N.align});var S6=c(()=>{"use strict"});var Eke,Tke,R6=c(()=>{"use strict";Mt();Eke=Pe.startingStyle,Tke=Pe.endingStyle});var Ike,Ake,Nke,Mke,C6=c(()=>{"use strict";fe();Ike=N.open,Ake=N.closed,Nke=N.side,Mke=N.align});var Dke,Lke,Vke,k6=c(()=>{"use strict";fe();Dke=N.startingStyle,Lke=N.endingStyle,Vke=N.side});var Hke,Bke,jke,E6=c(()=>{"use strict";fe();Hke=N.startingStyle,Bke=N.endingStyle,jke=N.side});var bo=c(()=>{"use strict";b6();h1();x6();y6();w6();y1();v6();_6();S6();R6();C6();k6();E6();ts()});var T6=c(()=>{"use strict";ts()});var P6=c(()=>{"use strict"});var I6=c(()=>{"use strict"});var A6=c(()=>{"use strict"});var N6=c(()=>{"use strict"});var M6=c(()=>{"use strict"});var O6=c(()=>{"use strict"});var D6=c(()=>{"use strict"});var L6=c(()=>{"use strict";I6();A6();N6();M6();O6();P6();D6()});function V6(){let e=Ag.useContext(R1);if(e===void 0)throw new Error(Ue(63));return e}var Ag,R1,C1=c(()=>{"use strict";"use client";jt();Ag=a(M(),1),R1=Ag.createContext(void 0)});var F6,H6,k1=c(()=>{"use strict";F6="data-checked",H6="data-unchecked"});var Ng,E1=c(()=>{"use strict";Jo();k1();Ng={...Ft,checked(e){return e?{[F6]:""}:{[H6]:""}}}});var da,qd,j6,z6=c(()=>{"use strict";"use client";da=a(M(),1);ef();Vs();Ce();Rf();wt();De();Do();nd();C1();E1();Cy();ko();jm();Vd();di();yn();vI();Fd();ft();mt();Sc();qd=a(S(),1),j6=da.forwardRef(function(t,o){let{checked:n,className:r,defaultChecked:i,"aria-labelledby":s,form:l,id:d,inputRef:p,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:h=!1,required:b=!1,disabled:v=!1,render:g,uncheckedValue:x,value:y,style:R,...w}=t,{clearErrors:_}=go(),{state:C,setTouched:k,setDirty:T,validityData:E,setFilled:I,validationMode:A,disabled:j,name:D,validation:O}=dt(),{labelId:P}=kt(),L=j||v,G=D??f,F=da.useRef(null),V=No(F,p,O.inputRef),B=da.useRef(null),K=Cc(L,B),$=ct(),Q=es({id:d}),H=u?void 0:Q,[W,Z]=Bs({controlled:n,default:!!i,name:"Switch",state:"checked"});Qi(B,$,W,void 0,!L,f),z(()=>{I(W)},[W,I]),Tr(W,()=>{_(G),T(W!==E.initialValue),O.change(W)});let{getButtonProps:X,buttonRef:me}=Yo({disabled:L,native:u}),ne=wI(s,P,F,!u,H,w["aria-label"]),be={id:u?Q:$,role:"switch","aria-checked":W,"aria-readonly":h||void 0,"aria-required":b||void 0,"aria-labelledby":ne,onFocus(){K(!0)},onBlur(){let ee=F.current;!ee||L||(k(!0),K(!1),A==="onBlur"&&O.commit(ee.checked))},onClick(ee){if(h||L)return;ee.preventDefault();let ge=F.current;ge&&ec(ge,ee)}},ve={...O.getValidationProps(L),checked:W,disabled:L,form:l,id:H,name:G,required:b,style:G?Sf:ic,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ee){if(ee.nativeEvent.defaultPrevented)return;if(h){ee.preventDefault();return}let ge=ee.currentTarget.checked,ae=ue(oe.none,ee.nativeEvent);m?.(ge,ae),!ae.isCanceled&&Z(ge)},onClick(ee){ee.stopPropagation()},onFocus(){B.current?.focus()},...y!==void 0?{value:y}:He},ce=da.useMemo(()=>({...C,checked:W,disabled:L,readOnly:h,required:b}),[C,W,L,h,b]),xe=se("span",t,{state:ce,ref:[o,B,me],props:[be,w,X,ee=>O.getValidationProps(L,ee)],stateAttributesMapping:Ng});return(0,qd.jsxs)(R1.Provider,{value:ce,children:[xe,!W&&G&&x!==void 0&&(0,qd.jsx)("input",{type:"hidden",form:l,name:G,value:x,disabled:L}),(0,qd.jsx)("input",{...ve,suppressHydrationWarning:!0})]})})});var U6,W6,$6=c(()=>{"use strict";"use client";U6=a(M(),1);C1();De();E1();W6=U6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=V6();return se("span",t,{state:l,ref:o,stateAttributesMapping:Ng,props:s})})});var Yd={};St(Yd,{Root:()=>j6,Thumb:()=>W6});var G6=c(()=>{"use strict";z6();$6()});var q6=c(()=>{"use strict"});var T1=c(()=>{"use strict";G6();k1();q6()});var Y6=c(()=>{"use strict"});var K6=c(()=>{"use strict"});var C5e,k5e,X6=c(()=>{"use strict";Mt();C5e=Pe.startingStyle,k5e=Pe.endingStyle});var Z6=c(()=>{"use strict"});var J6=c(()=>{"use strict"});var Q6=c(()=>{"use strict"});var e9=c(()=>{"use strict"});var t9=c(()=>{"use strict";Z6();Y6();J6();K6();Q6();X6();e9()});var o9=c(()=>{"use strict"});var n9=c(()=>{"use strict"});var P5e,I5e,r9=c(()=>{"use strict";Mt();P5e=Pe.startingStyle,I5e=Pe.endingStyle});var i9=c(()=>{"use strict"});var s9=c(()=>{"use strict"});var a9=c(()=>{"use strict"});var c9=c(()=>{"use strict"});var l9=c(()=>{"use strict"});var d9=c(()=>{"use strict"});var p9=c(()=>{"use strict"});var u9=c(()=>{"use strict"});var N5e,M5e,O5e,f9=c(()=>{"use strict";fe();N5e=N.anchorHidden,M5e=N.side,O5e=N.align});var L5e,V5e,m9=c(()=>{"use strict";fe();L5e=N.side,V5e=N.align});var g9=c(()=>{"use strict";i9();o9();s9();n9();r9();a9();c9();l9();d9();p9();u9();f9();m9()});var h9=c(()=>{"use strict"});var b9=c(()=>{"use strict";h9()});var x9=c(()=>{"use strict"});var y9=c(()=>{"use strict";x9()});var w9=c(()=>{"use strict"});var v9=c(()=>{"use strict"});var _9=c(()=>{"use strict"});var S9=c(()=>{"use strict"});var R9=c(()=>{"use strict"});var C9=c(()=>{"use strict"});var k9=c(()=>{"use strict"});var E9=c(()=>{"use strict";w9();v9();_9();S9();R9();C9();k9()});function Rn(e){let t=Mg.useContext(P1);if(t===void 0&&!e)throw new Error(Ue(72));return t}var Mg,P1,is=c(()=>{"use strict";"use client";jt();Mg=a(M(),1),P1=Mg.createContext(void 0)});function I9(){let e=new Cr,t=new wc(Object.freeze(A9(void 0,e)),Object.freeze(N9(e)),P9);return Object.assign(t,{setOpen:Fe,cancelPendingOpen:Fe})}function A9(e,t,o,n=!1){return{...tm(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function N9(e){return{popupRef:T9.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var T9,P9,Og,I1=c(()=>{"use strict";T9=a(M(),1);gc();wt();ft();mt();qw();xn();P9={...om,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Og=class extends bn{constructor(t,o,n){let r=new Cr;super(A9(t,r,o,n),N9(r),P9)}setOpen=(t,o)=>{t2(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ue(oe.triggerPress,t))}}});function SZ({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=ea(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=aw(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=Hc.useMemo(()=>nt(i.reference,r.reference),[i.reference,r.reference]);return Gf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??He}),null}var Hc,Kd,M9,O9=c(()=>{"use strict";"use client";Hc=a(M(),1);mc();wt();Ce();is();Zo();ft();xn();Hi();I1();mt();Kd=a(S(),1),M9=Cd(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:f,triggerId:u,defaultTriggerId:m=null,children:h}=t,b=jf((A,j)=>new Og({open:n,openProp:r,activeTriggerId:m,triggerIdProp:u},A,j));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",u),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let v=b.useState("open"),g=!o&&v,x=b.useState("activeTriggerId"),y=b.useState("mounted"),R=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),Wf(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:_}=$f(g,b),C=b.useState("isInstantPhase"),k=b.useState("instantType"),T=b.useState("lastOpenChangeReason"),E=Hc.useRef(null);z(()=>{v&&o&&b.setOpen(!1,ue(oe.disabled))},[v,o,b]),z(()=>{_==="ending"&&T===oe.none||_!=="ending"&&C?(k!=="delay"&&(E.current=k),b.set("instantType","delay")):E.current!==null&&(b.set("instantType",E.current),E.current=null)},[_,C,T,k,b]),z(()=>{g&&x==null&&b.set("payload",void 0)},[b,x,g]),Hc.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ue(oe.imperativeAction))}),[w,b]);let I=g||y||!o&&s!=="none";return(0,Kd.jsxs)(P1.Provider,{value:b,children:[f&&(0,Kd.jsx)(zf,{handle:f,store:b}),I&&(0,Kd.jsx)(SZ,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:R}):h]})})});function D9(){return Dg.useContext(A1)}var Dg,A1,N1=c(()=>{"use strict";"use client";Dg=a(M(),1),A1=Dg.createContext(void 0)});function V9(e){let t=Ke(e);return Ee(t)?t:null}var Lg,L9,F9,H9=c(()=>{"use strict";"use client";jt();Lg=a(M(),1);lt();mc();po();Wi();is();fe();De();xn();Do();N1();Zo();Ro();mn();ft();mt();sm();ld();wf();L9="data-base-ui-tooltip-trigger";F9=Kf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:f=!0,closeDelay:u,id:m,...h}=t,b=Rn(!0),g=nm(s)??b;if(!g)throw new Error(Ue(82));let x=ct(m),y=g.useState("isTriggerActive",x),R=g.useState("isOpenedByTrigger",x),w=g.useState("floatingRootContext"),_=Lg.useRef(null),C=u??0,{registerTrigger:k,isMountedByThisTrigger:T}=Uf(x,_,g,{payload:l,closeOnClick:f,closeDelay:C}),E=D9(),{activeIdRef:I,delayRef:A,isInstantPhase:j,hasProvider:D}=Yy(w,{open:R}),O=xc(w);g.useSyncedValue("isInstantPhase",j);let P=g.useState("disabled"),L=d??P,G=Qe(L),F=g.useState("trackCursorAxis"),V=g.useState("disableHoverablePopup"),B=Lg.useRef(!1),K=rt(),$=Lg.useRef(void 0);function Q(){return D&&I.current!=null?0:p??E??600}function H(ce){let xe=_.current;if(!xe||!ce)return!1;let ee=Wn(ce,`[${L9}]`);return ee!==null&&ee!==xe&&de(xe,ee)}function W(ce){let xe=H(ce);return B.current=xe,xe&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,K.clear()),xe}let Z=Iw(w,{enabled:!L,mouseOnly:!0,move:!1,handleClose:!V&&F!=="both"?Ow():null,restMs:Q,delay(){return u==null&&D?{close:Gn(A.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>g.select("transitionStatus")==="ending",shouldOpen(){return!B.current}}),X=kw(w,{enabled:!L}).reference,me=ce=>{let xe=B.current,ee=V9(ce),ge=W(ee),ae=_.current,Re=ae&&ee&&de(ae,ee);if(ge&&g.select("open")&&g.select("lastOpenChangeReason")===oe.triggerHover){g.setOpen(!1,ue(oe.triggerHover,ce));return}if(xe&&!ge&&Re&&!G.current&&!g.select("open")&&ae&&Ko($.current)){let Ze=()=>{!B.current&&!G.current&&!g.select("open")&&g.setOpen(!0,ue(oe.triggerHover,ce,ae))},le=Q();le===0?(K.clear(),Ze()):K.start(le,Ze)}},ne=g.useState("appliedTriggerProps",T||F!=="none");return se("button",t,{state:{open:R},ref:[o,k,_],props:[Z,X,ne,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){H(V9(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){B.current=!1,K.clear(),$.current=void 0},onPointerEnter(ce){$.current=ce.pointerType},onPointerDown(ce){$.current=ce.pointerType,g.set("closeOnClick",f),f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!g.select("open")&&g.cancelPendingOpen(ce.nativeEvent)},id:x,[ad]:L?"":void 0,[L9]:L?void 0:""},h],stateAttributesMapping:nc})})});function B9(){let e=Vg.useContext(M1);if(e===void 0)throw new Error(Ue(70));return e}var Vg,M1,O1=c(()=>{"use strict";"use client";jt();Vg=a(M(),1),M1=Vg.createContext(void 0)});var j9,D1,z9,U9=c(()=>{"use strict";"use client";j9=a(M(),1);is();O1();SN();D1=a(S(),1),z9=j9.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return Rn().useState("mounted")||n?(0,D1.jsx)(M1.Provider,{value:n,children:(0,D1.jsx)(_N,{ref:o,...r})}):null})});function Bc(){let e=Fg.useContext(L1);if(e===void 0)throw new Error(Ue(71));return e}var Fg,L1,Xd=c(()=>{"use strict";"use client";jt();Fg=a(M(),1),L1=Fg.createContext(void 0)});var Hg,W9,$9,G9=c(()=>{"use strict";"use client";Hg=a(M(),1);is();Xd();_v();O1();Zs();Sv();W9=a(S(),1),$9=Hg.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:v=!1,collisionAvoidance:g=DE,style:x,...y}=t,R=Rn(),w=B9(),_=R.useState("open"),C=R.useState("mounted"),k=R.useState("trackCursorAxis"),T=R.useState("disableHoverablePopup"),E=R.useState("floatingRootContext"),I=R.useState("instantType"),A=R.useState("transitionStatus"),j=R.useState("adaptiveOrigin"),D=$m({anchor:i,positionMethod:s,floatingRootContext:E,mounted:C,side:l,sideOffset:p,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:b,arrowPadding:h,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:g,adaptiveOrigin:j}),O=Hg.useMemo(()=>({open:_,side:D.side,align:D.align,anchorHidden:D.anchorHidden,instant:k!=="none"?"tracking-cursor":I}),[_,D.side,D.align,D.anchorHidden,k,I]),P=qm(t,O,{styles:D.positionerStyles,transitionStatus:A,props:y,refs:[o,R.useStateSetter("positionerElement")],hidden:!C,inert:!_||k==="both"||T});return(0,W9.jsx)(L1.Provider,{value:D,children:P})})});var q9,Y9,K9=c(()=>{"use strict";"use client";q9=a(M(),1);is();Xd();fe();ji();De();Gm();Zo();xn();Y9=q9.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Rn(),{side:d,align:p}=Bc(),f=l.useState("open"),u=l.useState("instantType"),m=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),v=l.useState("disabled"),g=l.useState("closeDelay");Mo({open:f,ref:l.context.popupRef,onComplete(){f&&l.context.onOpenChangeComplete?.(!0)}}),Pw(b,{enabled:!v,closeDelay:g});let x=l.useStateSetter("popupElement");return se("div",t,{state:{open:f,side:d,align:p,instant:u,transitionStatus:m},ref:[o,l.context.popupRef,x],props:[uc,h,Ec(m),s],stateAttributesMapping:rc})})});var X9,Z9,J9=c(()=>{"use strict";"use client";X9=a(M(),1);Xd();fe();De();is();Z9=X9.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Rn(),{arrowRef:d,side:p,align:f,arrowUncentered:u,arrowStyles:m}=Bc(),h=l.useState("open"),b=l.useState("instantType");return se("div",t,{state:{open:h,side:p,align:f,uncentered:u,instant:b},ref:[o,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:$n})})});var Q9,V1,e8,t8=c(()=>{"use strict";"use client";Q9=a(M(),1);Zo();N1();V1=a(S(),1),e8=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=Q9.useMemo(()=>({open:o,close:n}),[o,n]);return(0,V1.jsx)(A1.Provider,{value:o,children:(0,V1.jsx)(qy,{delay:i,timeoutMs:r,children:t.children})})}});var o8,n8,r8=c(()=>{"use strict";"use client";o8=a(M(),1);is();Xd();De();d4();n8=o8.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Rn(),p=Bc(),f=d.useState("instantType"),{children:u,state:m}=l4({store:d,side:p.side,children:s}),h={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return se("div",t,{state:h,ref:o,props:[l,{children:u}],stateAttributesMapping:c4})})});function i8(){return new Zd}var Zd,s8=c(()=>{"use strict";I1();Hf();Zd=class extends pc{constructor(){super(I9(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Tt={};St(Tt,{Arrow:()=>Z9,Handle:()=>Zd,Popup:()=>Y9,Portal:()=>z9,Positioner:()=>$9,Provider:()=>e8,Root:()=>M9,Trigger:()=>F9,Viewport:()=>n8,createHandle:()=>i8});var a8=c(()=>{"use strict";O9();H9();U9();G9();K9();J9();t8();r8();s8()});var c8=c(()=>{"use strict"});var C2e,k2e,E2e,T2e,P2e,l8=c(()=>{"use strict";fe();C2e=N.open,k2e=N.closed,E2e=N.anchorHidden,T2e=N.side,P2e=N.align});var A2e,N2e,M2e,O2e,D2e,L2e,d8=c(()=>{"use strict";fe();A2e=N.open,N2e=N.closed,M2e=N.startingStyle,O2e=N.endingStyle,D2e=N.side,L2e=N.align});var F2e,H2e,B2e,j2e,p8=c(()=>{"use strict";fe();F2e=N.open,H2e=N.closed,B2e=N.side,j2e=N.align});var u8=c(()=>{"use strict"});var f8=c(()=>{"use strict"});var Xn=c(()=>{"use strict";a8();wf();c8();l8();d8();p8();u8();f8()});function xo(e){return se(e.defaultTagName??"div",e,e)}var m8=c(()=>{"use strict";De()});var g8=c(()=>{"use strict";m8()});var Ir=c(()=>{"use strict";H5();dP();mI();p5();Av();RI();PI();MI();zI();A4();O4();os();ig();q4();vn();_A();SA();gg();T4();DA();Hi();VA();KA();rN();cN();yN();MN();BN();GN();u1();iM();bo();T6();L6();T1();t9();g9();b9();y9();E9();Xn();g8();});var Cn=Je((LTe,h8)=>{"use strict";h8.exports=window.wp.compose});function H1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&AZ(document)),e.__wpStyleRuntime}function IZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F1}]`))if(o.getAttribute(F1)===t)return!0;return!1}function b8(e,t,o){if(!e.head)return;let n=H1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(IZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function AZ(e){let t=H1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)b8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function NZ(e,t){let o=H1();o.styles.set(e,t);for(let n of o.documents.keys())b8(n,e,t)}var F1,B1,x8=c(()=>{"use strict";F1="data-wp-hash";typeof process>"u",NZ("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");B1={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var y8,j1,z1,w8=c(()=>{"use strict";we();y8=a(ye(),1);x8();j1=a(S(),1),z1=(0,y8.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,j1.jsx)("svg",{className:q(B1.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,j1.jsx)("path",{className:B1.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var U1=c(()=>{"use strict";w8()});function $1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&OZ(document)),e.__wpStyleRuntime}function MZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W1}]`))if(o.getAttribute(W1)===t)return!0;return!1}function v8(e,t,o){if(!e.head)return;let n=$1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(MZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function OZ(e){let t=$1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)v8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function DZ(e,t){let o=$1();o.styles.set(e,t);for(let n of o.documents.keys())v8(n,e,t)}var W1,Ho,Bg=c(()=>{"use strict";W1="data-wp-hash";typeof process>"u",DZ("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Ho={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function q1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&VZ(document)),e.__wpStyleRuntime}function LZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G1}]`))if(o.getAttribute(G1)===t)return!0;return!1}function _8(e,t,o){if(!e.head)return;let n=q1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(LZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function VZ(e){let t=q1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)_8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function FZ(e,t){let o=q1();o.styles.set(e,t);for(let n of o.documents.keys())_8(n,e,t)}var G1,ss,Jd=c(()=>{"use strict";G1="data-wp-hash";typeof process>"u",FZ("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ss={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as HZ}from"@wordpress/a11y";var jg,S8,zg,R8,C8=c(()=>{"use strict";Av();we();jg=a(ye(),1),S8=a(Oe(),1);U1();Bg();ei();Jd();hr();zg=a(S(),1),R8=(0,jg.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,S8.__)("Loading"),children:p,...f},u){let m=q(zt.button,uo["box-sizing"],ss["outset-ring--focus-except-active"],o!=="unstyled"&&Ho.button,Ho[`is-${t}`],Ho[`is-${o}`],Ho[`is-${n}`],l&&Ho["is-loading"],r);return(0,jg.useEffect)(()=>{l&&d&&HZ(d)},[l,d]),(0,zg.jsxs)(Iv,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??l,...f,children:[p,l&&o!=="unstyled"&&(0,zg.jsx)(z1,{className:Ho.spinner})]})})});var te=Je((ePe,k8)=>{"use strict";k8.exports=window.wp.primitives});var E8,T8,P8,qe,I8=c(()=>{"use strict";E8=a(ye(),1),T8=a(te(),1),P8=a(S(),1),qe=(0,E8.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,P8.jsx)(T8.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var as=c(()=>{"use strict";I8()});var A8,N8,Qd,Y1=c(()=>{"use strict";we();A8=a(ye(),1);as();Bg();N8=a(S(),1),Qd=(0,A8.forwardRef)(function({className:t,icon:o,...n},r){return(0,N8.jsx)(qe,{ref:r,icon:o,className:q(Ho.icon,t),size:24,...n})})});var yo,K1=c(()=>{"use strict";C8();Y1();Qd.displayName="Button.Icon";yo=Object.assign(R8,{Icon:Qd})});var Ug,X1,ep,M8=c(()=>{"use strict";Ug=a(te(),1),X1=a(S(),1),ep=(0,X1.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X1.jsx)(Ug.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Wg,Z1,jc,O8=c(()=>{"use strict";Wg=a(te(),1),Z1=a(S(),1),jc=(0,Z1.jsx)(Wg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z1.jsx)(Wg.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var $g,J1,tp,D8=c(()=>{"use strict";$g=a(te(),1),J1=a(S(),1),tp=(0,J1.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J1.jsx)($g.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Gg,Q1,e0,L8=c(()=>{"use strict";Gg=a(te(),1),Q1=a(S(),1),e0=(0,Q1.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q1.jsx)(Gg.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var qg,t0,zc,V8=c(()=>{"use strict";qg=a(te(),1),t0=a(S(),1),zc=(0,t0.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(qg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Yg,o0,n0,F8=c(()=>{"use strict";Yg=a(te(),1),o0=a(S(),1),n0=(0,o0.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o0.jsx)(Yg.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var op,np,rp,H8=c(()=>{"use strict";op=a(te(),1),np=a(S(),1),rp=(0,np.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,np.jsx)(op.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,np.jsx)(op.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var Kg,r0,i0,B8=c(()=>{"use strict";Kg=a(te(),1),r0=a(S(),1),i0=(0,r0.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(Kg.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var Xg,s0,cs,j8=c(()=>{"use strict";Xg=a(te(),1),s0=a(S(),1),cs=(0,s0.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s0.jsx)(Xg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var ip,sp,a0,z8=c(()=>{"use strict";ip=a(te(),1),sp=a(S(),1),a0=(0,sp.jsxs)(ip.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sp.jsx)(ip.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,sp.jsx)(ip.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var pa,ua,Zg,U8=c(()=>{"use strict";pa=a(te(),1),ua=a(S(),1),Zg=(0,ua.jsxs)(pa.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ua.jsx)(pa.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,ua.jsx)(pa.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,ua.jsx)(pa.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,ua.jsx)(pa.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var Jg,c0,l0,W8=c(()=>{"use strict";Jg=a(te(),1),c0=a(S(),1),l0=(0,c0.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c0.jsx)(Jg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var Qg,d0,ls,$8=c(()=>{"use strict";Qg=a(te(),1),d0=a(S(),1),ls=(0,d0.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d0.jsx)(Qg.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var eh,p0,ap,G8=c(()=>{"use strict";eh=a(te(),1),p0=a(S(),1),ap=(0,p0.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(eh.Path,{d:"M7 12L10 15L17 8"})})});var th,u0,f0,q8=c(()=>{"use strict";th=a(te(),1),u0=a(S(),1),f0=(0,u0.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(th.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var oh,m0,ui,Y8=c(()=>{"use strict";oh=a(te(),1),m0=a(S(),1),ui=(0,m0.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m0.jsx)(oh.Path,{d:"M7 11L12 15L17 11"})})});var nh,g0,h0,K8=c(()=>{"use strict";nh=a(te(),1),g0=a(S(),1),h0=(0,g0.jsx)(nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(nh.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var rh,b0,fa,X8=c(()=>{"use strict";rh=a(te(),1),b0=a(S(),1),fa=(0,b0.jsx)(rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(rh.Path,{d:"M14 6.5L9 12L14 17.5"})})});var ih,x0,y0,Z8=c(()=>{"use strict";ih=a(te(),1),x0=a(S(),1),y0=(0,x0.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(ih.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var sh,w0,cp,J8=c(()=>{"use strict";sh=a(te(),1),w0=a(S(),1),cp=(0,w0.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w0.jsx)(sh.Path,{d:"M10 6.5L15 12L10 17.5"})})});var ah,v0,_0,Q8=c(()=>{"use strict";ah=a(te(),1),v0=a(S(),1),_0=(0,v0.jsx)(ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v0.jsx)(ah.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var ch,S0,R0,e7=c(()=>{"use strict";ch=a(te(),1),S0=a(S(),1),R0=(0,S0.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S0.jsx)(ch.Path,{d:"M5 19L19 5M19 19L5 5"})})});var lh,C0,k0,t7=c(()=>{"use strict";lh=a(te(),1),C0=a(S(),1),k0=(0,C0.jsx)(lh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(lh.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var dh,E0,ph,o7=c(()=>{"use strict";dh=a(te(),1),E0=a(S(),1),ph=(0,E0.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E0.jsx)(dh.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Uc,Wc,T0,n7=c(()=>{"use strict";Uc=a(te(),1),Wc=a(S(),1),T0=(0,Wc.jsxs)(Uc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wc.jsx)(Uc.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Wc.jsx)(Uc.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Wc.jsx)(Uc.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var uh,P0,fi,r7=c(()=>{"use strict";uh=a(te(),1),P0=a(S(),1),fi=(0,P0.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P0.jsx)(uh.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var lp,dp,pp,i7=c(()=>{"use strict";lp=a(te(),1),dp=a(S(),1),pp=(0,dp.jsxs)(lp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dp.jsx)(lp.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,dp.jsx)(lp.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var fh,I0,A0,s7=c(()=>{"use strict";fh=a(te(),1),I0=a(S(),1),A0=(0,I0.jsx)(fh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I0.jsx)(fh.Path,{d:"M4.75 16.75V17H3.25C3.11193 17 3 17.1119 3 17.25H21C21 17.1119 20.8881 17 20.75 17H19.25V16.75M4.75 16.75V8.5C4.75 7.80964 5.30964 7.25 6 7.25H18C18.6904 7.25 19.25 7.80964 19.25 8.5V16.75M4.75 16.75H19.25"})})});var mh,N0,gh,a7=c(()=>{"use strict";mh=a(te(),1),N0=a(S(),1),gh=(0,N0.jsx)(mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(mh.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var hh,M0,O0,c7=c(()=>{"use strict";hh=a(te(),1),M0=a(S(),1),O0=(0,M0.jsx)(hh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M0.jsx)(hh.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var bh,D0,L0,l7=c(()=>{"use strict";bh=a(te(),1),D0=a(S(),1),L0=(0,D0.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D0.jsx)(bh.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var up,fp,xh,d7=c(()=>{"use strict";up=a(te(),1),fp=a(S(),1),xh=(0,fp.jsxs)(up.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fp.jsx)(up.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,fp.jsx)(up.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var yh,V0,F0,p7=c(()=>{"use strict";yh=a(te(),1),V0=a(S(),1),F0=(0,V0.jsx)(yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V0.jsx)(yh.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var wh,H0,mi,u7=c(()=>{"use strict";wh=a(te(),1),H0=a(S(),1),mi=(0,H0.jsx)(wh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H0.jsx)(wh.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var vh,B0,$c,f7=c(()=>{"use strict";vh=a(te(),1),B0=a(S(),1),$c=(0,B0.jsx)(vh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B0.jsx)(vh.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var mp,gp,j0,m7=c(()=>{"use strict";mp=a(te(),1),gp=a(S(),1),j0=(0,gp.jsxs)(mp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gp.jsx)(mp.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,gp.jsx)(mp.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var hp,bp,xp,g7=c(()=>{"use strict";hp=a(te(),1),bp=a(S(),1),xp=(0,bp.jsxs)(hp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bp.jsx)(hp.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,bp.jsx)(hp.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var _h,z0,Gc,h7=c(()=>{"use strict";_h=a(te(),1),z0=a(S(),1),Gc=(0,z0.jsx)(_h.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,z0.jsx)(_h.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Sh,U0,ma,b7=c(()=>{"use strict";Sh=a(te(),1),U0=a(S(),1),ma=(0,U0.jsx)(Sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U0.jsx)(Sh.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Rh,W0,$0,x7=c(()=>{"use strict";Rh=a(te(),1),W0=a(S(),1),$0=(0,W0.jsx)(Rh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W0.jsx)(Rh.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Ch,G0,q0,y7=c(()=>{"use strict";Ch=a(te(),1),G0=a(S(),1),q0=(0,G0.jsx)(Ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G0.jsx)(Ch.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var kh,Y0,K0,w7=c(()=>{"use strict";kh=a(te(),1),Y0=a(S(),1),K0=(0,Y0.jsx)(kh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y0.jsx)(kh.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Eh,X0,Z0,v7=c(()=>{"use strict";Eh=a(te(),1),X0=a(S(),1),Z0=(0,X0.jsx)(Eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X0.jsx)(Eh.Path,{d:"M5 12H19"})})});var Th,J0,Ph,_7=c(()=>{"use strict";Th=a(te(),1),J0=a(S(),1),Ph=(0,J0.jsx)(Th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J0.jsx)(Th.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ih,Q0,e_,S7=c(()=>{"use strict";Ih=a(te(),1),Q0=a(S(),1),e_=(0,Q0.jsx)(Ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q0.jsx)(Ih.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var yp,wp,Ah,R7=c(()=>{"use strict";yp=a(te(),1),wp=a(S(),1),Ah=(0,wp.jsxs)(yp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wp.jsx)(yp.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,wp.jsx)(yp.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Nh,t_,o_,C7=c(()=>{"use strict";Nh=a(te(),1),t_=a(S(),1),o_=(0,t_.jsx)(Nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t_.jsx)(Nh.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Mh,n_,r_,k7=c(()=>{"use strict";Mh=a(te(),1),n_=a(S(),1),r_=(0,n_.jsx)(Mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n_.jsx)(Mh.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Oh,i_,Dh,E7=c(()=>{"use strict";Oh=a(te(),1),i_=a(S(),1),Dh=(0,i_.jsx)(Oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i_.jsx)(Oh.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var vp,_p,Lh,T7=c(()=>{"use strict";vp=a(te(),1),_p=a(S(),1),Lh=(0,_p.jsxs)(vp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_p.jsx)(vp.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,_p.jsx)(vp.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Vh,s_,qc,P7=c(()=>{"use strict";Vh=a(te(),1),s_=a(S(),1),qc=(0,s_.jsx)(Vh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s_.jsx)(Vh.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Sp,Rp,Fh,I7=c(()=>{"use strict";Sp=a(te(),1),Rp=a(S(),1),Fh=(0,Rp.jsxs)(Sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Rp.jsx)(Sp.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Rp.jsx)(Sp.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var Cp,kp,Hh,A7=c(()=>{"use strict";Cp=a(te(),1),kp=a(S(),1),Hh=(0,kp.jsxs)(Cp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,kp.jsx)(Cp.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,kp.jsx)(Cp.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var Ep,Tp,Yc,N7=c(()=>{"use strict";Ep=a(te(),1),Tp=a(S(),1),Yc=(0,Tp.jsxs)(Ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Tp.jsx)(Ep.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Tp.jsx)(Ep.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Bh,a_,ds,M7=c(()=>{"use strict";Bh=a(te(),1),a_=a(S(),1),ds=(0,a_.jsx)(Bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a_.jsx)(Bh.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var jh,c_,l_,O7=c(()=>{"use strict";jh=a(te(),1),c_=a(S(),1),l_=(0,c_.jsx)(jh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c_.jsx)(jh.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var zh,d_,p_,D7=c(()=>{"use strict";zh=a(te(),1),d_=a(S(),1),p_=(0,d_.jsx)(zh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d_.jsx)(zh.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Uh,u_,Kc,L7=c(()=>{"use strict";Uh=a(te(),1),u_=a(S(),1),Kc=(0,u_.jsx)(Uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u_.jsx)(Uh.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Pp,Ip,f_,V7=c(()=>{"use strict";Pp=a(te(),1),Ip=a(S(),1),f_=(0,Ip.jsxs)(Pp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ip.jsx)(Pp.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,Ip.jsx)(Pp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Wh,m_,Ap,F7=c(()=>{"use strict";Wh=a(te(),1),m_=a(S(),1),Ap=(0,m_.jsx)(Wh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m_.jsx)(Wh.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var $h,g_,Gh,H7=c(()=>{"use strict";$h=a(te(),1),g_=a(S(),1),Gh=(0,g_.jsx)($h.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g_.jsx)($h.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var qh,h_,Xc,B7=c(()=>{"use strict";qh=a(te(),1),h_=a(S(),1),Xc=(0,h_.jsx)(qh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h_.jsx)(qh.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var Yh,b_,Kh,j7=c(()=>{"use strict";Yh=a(te(),1),b_=a(S(),1),Kh=(0,b_.jsx)(Yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b_.jsx)(Yh.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Xh,x_,ga,z7=c(()=>{"use strict";Xh=a(te(),1),x_=a(S(),1),ga=(0,x_.jsx)(Xh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x_.jsx)(Xh.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var Zc,Np,y_,U7=c(()=>{"use strict";Zc=a(te(),1),Np=a(S(),1),y_=(0,Np.jsxs)(Zc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Np.jsx)(Zc.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,Np.jsx)(Zc.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var Zh,w_,gi,W7=c(()=>{"use strict";Zh=a(te(),1),w_=a(S(),1),gi=(0,w_.jsx)(Zh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w_.jsx)(Zh.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Jh,v_,__,$7=c(()=>{"use strict";Jh=a(te(),1),v_=a(S(),1),__=(0,v_.jsx)(Jh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v_.jsx)(Jh.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var Qh,S_,Jc,G7=c(()=>{"use strict";Qh=a(te(),1),S_=a(S(),1),Jc=(0,S_.jsx)(Qh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S_.jsx)(Qh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var eb,R_,tb,q7=c(()=>{"use strict";eb=a(te(),1),R_=a(S(),1),tb=(0,R_.jsx)(eb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R_.jsx)(eb.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var ob,C_,k_,Y7=c(()=>{"use strict";ob=a(te(),1),C_=a(S(),1),k_=(0,C_.jsx)(ob.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C_.jsx)(ob.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var nb,E_,ha,K7=c(()=>{"use strict";nb=a(te(),1),E_=a(S(),1),ha=(0,E_.jsx)(nb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E_.jsx)(nb.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var Mp,Op,Qc,X7=c(()=>{"use strict";Mp=a(te(),1),Op=a(S(),1),Qc=(0,Op.jsxs)(Mp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Op.jsx)(Mp.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,Op.jsx)(Mp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Dp,Lp,rb,Z7=c(()=>{"use strict";Dp=a(te(),1),Lp=a(S(),1),rb=(0,Lp.jsxs)(Dp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Lp.jsx)(Dp.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,Lp.jsx)(Dp.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var ib,T_,Vp,J7=c(()=>{"use strict";ib=a(te(),1),T_=a(S(),1),Vp=(0,T_.jsx)(ib.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T_.jsx)(ib.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var Fp,Hp,P_,Q7=c(()=>{"use strict";Fp=a(te(),1),Hp=a(S(),1),P_=(0,Hp.jsxs)(Fp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hp.jsx)(Fp.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,Hp.jsx)(Fp.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var Bp,jp,sb,eO=c(()=>{"use strict";Bp=a(te(),1),jp=a(S(),1),sb=(0,jp.jsxs)(Bp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jp.jsx)(Bp.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,jp.jsx)(Bp.Path,{d:"M15 15L11.75 12.25V8"})]})});var ab,I_,ps,tO=c(()=>{"use strict";ab=a(te(),1),I_=a(S(),1),ps=(0,I_.jsx)(ab.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I_.jsx)(ab.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var cb,A_,N_,oO=c(()=>{"use strict";cb=a(te(),1),A_=a(S(),1),N_=(0,A_.jsx)(cb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A_.jsx)(cb.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var zp,Up,M_,nO=c(()=>{"use strict";zp=a(te(),1),Up=a(S(),1),M_=(0,Up.jsxs)(zp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Up.jsx)(zp.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Up.jsx)(zp.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var lb,O_,D_,rO=c(()=>{"use strict";lb=a(te(),1),O_=a(S(),1),D_=(0,O_.jsx)(lb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O_.jsx)(lb.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var el,tl,ol,iO=c(()=>{"use strict";el=a(te(),1),tl=a(S(),1),ol=(0,tl.jsxs)(el.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tl.jsx)(el.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,tl.jsx)(el.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,tl.jsx)(el.Path,{d:"M5 19.25H12"})]})});var db,L_,Wp,sO=c(()=>{"use strict";db=a(te(),1),L_=a(S(),1),Wp=(0,L_.jsx)(db.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,L_.jsx)(db.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var aO=c(()=>{"use strict";M8();O8();D8();L8();V8();F8();H8();B8();j8();z8();U8();W8();$8();G8();q8();Y8();K8();X8();Z8();J8();Q8();e7();t7();o7();n7();r7();i7();s7();a7();c7();l7();d7();p7();u7();f7();m7();g7();h7();b7();x7();y7();w7();v7();_7();S7();R7();C7();k7();E7();T7();P7();I7();A7();N7();M7();O7();D7();L7();V7();F7();H7();B7();j7();z7();U7();W7();$7();G7();q7();Y7();K7();X7();Z7();J7();Q7();eO();tO();oO();nO();rO();iO();sO()});var Xe=c(()=>{"use strict";aO()});function F_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jZ(document)),e.__wpStyleRuntime}function BZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${V_}]`))if(o.getAttribute(V_)===t)return!0;return!1}function cO(e,t,o){if(!e.head)return;let n=F_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(BZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(V_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jZ(e){let t=F_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)cO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function zZ(e,t){let o=F_();o.styles.set(e,t);for(let n of o.documents.keys())cO(n,e,t)}var V_,lO,dO=c(()=>{"use strict";V_="data-wp-hash";typeof process>"u",zZ("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");lO={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var pO,ba,uO=c(()=>{"use strict";Ir();pO=a(ye(),1);dO();ba=(0,pO.forwardRef)(function({render:t,...o},n){return xo({render:t,ref:n,props:nt({className:lO["visually-hidden"]},o,{"data-visually-hidden":""})})})});var $p=c(()=>{"use strict";uO()});function fO({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,Gp.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var Gp,ub,pb,mO,gO,hO=c(()=>{"use strict";Gp=a(ye(),1),ub=a(Oe(),1);$p();pb=a(S(),1);mO=(0,Gp.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,pb.jsx)(ba,{id:t,"aria-hidden":"true",render:(0,pb.jsx)("span",{ref:n}),children:(0,ub.sprintf)((0,ub.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),gO=(0,Gp.forwardRef)(function({className:t,shortcut:o},n){return(0,pb.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function bO(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=tn.Children.toArray(e),s=(0,tn.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,tn.isValidElement)(d)&&d.type===o);if(UZ&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function H_(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,tn.useId)(),s=(0,tn.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=bO(e,t),f=d?p??i:void 0,u=l.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),h=0,{Label:b,Description:v,descriptionValidationToken:g}=t;return{contentChildren:tn.Children.map(e,x=>{if(!(0,tn.isValidElement)(x))return x;if(x.type===b)return x.props.id===f?x:(0,tn.cloneElement)(x,{id:f});if(x.type!==v)return x;let y=u[h++];return!g&&x.props.id===y?x:(0,tn.cloneElement)(x,{id:y,...g&&{validationToken:g}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:f)}}}var tn,UZ,xO=c(()=>{"use strict";tn=a(ye(),1),UZ=!1});var yO=c(()=>{"use strict";xO()});function j_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$Z(document)),e.__wpStyleRuntime}function WZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${B_}]`))if(o.getAttribute(B_)===t)return!0;return!1}function wO(e,t,o){if(!e.head)return;let n=j_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(WZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $Z(e){let t=j_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)wO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function GZ(e,t){let o=j_();o.styles.set(e,t);for(let n of o.documents.keys())wO(n,e,t)}var B_,z_,vO=c(()=>{"use strict";B_="data-wp-hash";typeof process>"u",GZ("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');z_={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var _O,hi,SO=c(()=>{"use strict";Ir();we();_O=a(ye(),1);vO();hr();hi=(0,_O.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return xo({render:o,defaultTagName:"span",ref:i,props:nt(r,{className:q(z_.text,zt.heading,zt.p,z_[t],n)})})})});var nl=c(()=>{"use strict";SO()});function rl(e,t,o){return(0,RO.cloneElement)(e??t,{children:o})}var RO,U_=c(()=>{"use strict";RO=a(ye(),1)});function $_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&YZ(document)),e.__wpStyleRuntime}function qZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${W_}]`))if(o.getAttribute(W_)===t)return!0;return!1}function CO(e,t,o){if(!e.head)return;let n=$_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(W_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function YZ(e){let t=$_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)CO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function KZ(e,t){let o=$_();o.styles.set(e,t);for(let n of o.documents.keys())CO(n,e,t)}var W_,it,Ar=c(()=>{"use strict";W_="data-wp-hash";typeof process>"u",KZ("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');it={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function kO(e="anchor"){switch(e){case"available":return it["is-width-available"];case"content":return it["is-width-content"];case"lg":return it["is-width-lg"];case"md":return it["is-width-md"];case"sm":return it["is-width-sm"];case"anchor":return it["is-width-anchor"];default:return!1}}var EO=c(()=>{"use strict";Ar()});function q_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ZZ(document)),e.__wpStyleRuntime}function XZ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G_}]`))if(o.getAttribute(G_)===t)return!0;return!1}function TO(e,t,o){if(!e.head)return;let n=q_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(XZ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ZZ(e){let t=q_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)TO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function JZ(e,t){let o=q_();o.styles.set(e,t);for(let n of o.documents.keys())TO(n,e,t)}var G_,Y_,PO=c(()=>{"use strict";G_="data-wp-hash";typeof process>"u",JZ("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");Y_={slot:"_9e7887c25dedb459__slot"}});function QZ(){return typeof document>"u"?null:document}function eJ(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function K_(e){return e.setAttribute("aria-hidden","false"),e}function tJ(e){let t=e.createElement("div");return t.setAttribute(IO,""),Y_.slot&&t.classList.add(Y_.slot),e.body.appendChild(t),t}function fb(){if(typeof window>"u"||!eJ()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=QZ();if(!e||!e.body)return;if(Nr&&Nr.ownerDocument===e&&Nr.isConnected)return K_(Nr);let t=e.querySelector(`[${IO}]`);return t instanceof HTMLDivElement?(Nr=K_(t),Nr):(Nr?.isConnected&&Nr.remove(),Nr=K_(tJ(e)),Nr)}var IO,Nr,X_=c(()=>{"use strict";PO();IO="data-wp-compat-overlay-slot";Nr=null});var AO,NO=c(()=>{"use strict";AO={align:"start",sideOffset:8,collisionPadding:12}});function mb({children:e}){return(0,OO.jsx)(rg,{direction:(0,MO.isRTL)()?"rtl":"ltr",children:e})}var MO,OO,Z_=c(()=>{"use strict";ig();MO=a(Oe(),1),OO=a(S(),1)});function DO({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,il.useRef)(null),i=e??r,[s,l]=(0,il.useState)(t??!1),d=n??s;return(0,il.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,f){o?.(p,f),f.isCanceled||l(p)}}}var il,LO=c(()=>{"use strict";il=a(ye(),1)});var VO,FO,HO,BO=c(()=>{"use strict";Xn();VO=a(ye(),1);X_();FO=a(S(),1),HO=(0,VO.forwardRef)(function({container:t,...o},n){return(0,FO.jsx)(Tt.Portal,{container:t===void 0?fb():t,...o,ref:n})})});function Q_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nJ(document)),e.__wpStyleRuntime}function oJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${J_}]`))if(o.getAttribute(J_)===t)return!0;return!1}function jO(e,t,o){if(!e.head)return;let n=Q_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(J_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nJ(e){let t=Q_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)jO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rJ(e,t){let o=Q_();o.styles.set(e,t);for(let n of o.documents.keys())jO(n,e,t)}var J_,gb,eS=c(()=>{"use strict";J_="data-wp-hash";typeof process>"u",rJ("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');gb={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var zO,UO,WO,$O=c(()=>{"use strict";we();Xn();zO=a(ye(),1);ei();eS();UO=a(S(),1),WO=(0,zO.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,UO.jsx)(Tt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:q(uo["box-sizing"],gb.positioner,o)})})});var GO,hb,tS,qO=c(()=>{"use strict";we();Xn();GO=a(ye(),1);BO();$O();U_();eS();hb=a(S(),1),tS=(0,GO.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,hb.jsx)(Tt.Popup,{ref:s,className:q(gb.popup,r),...i,children:n}),d=rl(o,(0,hb.jsx)(WO,{}),l);return rl(t,(0,hb.jsx)(HO,{}),d)})});var YO,KO,oS,XO=c(()=>{"use strict";Xn();YO=a(ye(),1),KO=a(S(),1),oS=(0,YO.forwardRef)(function(t,o){return(0,KO.jsx)(Tt.Trigger,{ref:o,...t})})});function rS(e){return(0,nS.jsx)(mb,{children:(0,nS.jsx)(Tt.Root,{...e})})}var nS,ZO=c(()=>{"use strict";Xn();Z_();nS=a(S(),1)});var JO=c(()=>{"use strict";qO();XO();ZO()});function sS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aJ(document)),e.__wpStyleRuntime}function sJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${iS}]`))if(o.getAttribute(iS)===t)return!0;return!1}function QO(e,t,o){if(!e.head)return;let n=sS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(sJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(iS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function aJ(e){let t=sS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)QO(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function cJ(e,t){let o=sS();o.styles.set(e,t);for(let n of o.documents.keys())QO(n,e,t)}var iS,xa,eD=c(()=>{"use strict";iS="data-wp-hash";typeof process>"u",cJ("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');xa={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var tD,oD,ya,qp,nD=c(()=>{"use strict";Ir();we();tD=a(ye(),1),oD=a(Oe(),1);ei();Jd();eD();hr();ya=a(S(),1),qp=(0,tD.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let f=r||/^_blank$/i.test(i??"");return xo({render:s,defaultTagName:"a",ref:p,props:nt(d,{className:q(zt.a,uo["box-sizing"],ss["outset-ring--focus-except-active"],o!=="unstyled"&&xa.link,o!=="unstyled"&&f&&xa["link-with-icon"],o!=="unstyled"&&xa[`is-${n}`],o==="unstyled"&&xa["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,ya.jsxs)(ya.Fragment,{children:[f&&o!=="unstyled"?(0,ya.jsx)("span",{className:xa["link-contents"],children:t}):t,f&&(0,ya.jsx)("span",{className:xa["link-icon"],role:"img","aria-label":(0,oD.__)("(opens in a new tab)")})]})})})})});var aS=c(()=>{"use strict";nD()});function lS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dJ(document)),e.__wpStyleRuntime}function lJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${cS}]`))if(o.getAttribute(cS)===t)return!0;return!1}function rD(e,t,o){if(!e.head)return;let n=lS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dJ(e){let t=lS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)rD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pJ(e,t){let o=lS();o.styles.set(e,t);for(let n of o.documents.keys())rD(n,e,t)}var cS,iD,sD=c(()=>{"use strict";cS="data-wp-hash";typeof process>"u",pJ("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");iD={stack:"_8e8e79c1a2eec43b__stack"}});var aD,uJ,kn,cD=c(()=>{"use strict";Ir();aD=a(ye(),1);sD();uJ={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},kn=(0,aD.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&uJ[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return xo({render:s,ref:d,props:nt(l,{style:p,className:iD.stack})})})});var bb=c(()=>{"use strict";cD()});function pS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mJ(document)),e.__wpStyleRuntime}function fJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${dS}]`))if(o.getAttribute(dS)===t)return!0;return!1}function lD(e,t,o){if(!e.head)return;let n=pS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(fJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function mJ(e){let t=pS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)lD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gJ(e,t){let o=pS();o.styles.set(e,t);for(let n of o.documents.keys())lD(n,e,t)}var dS,uS,dD=c(()=>{"use strict";dS="data-wp-hash";typeof process>"u",gJ("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");uS={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var pD,En,je,uD=c(()=>{"use strict";we();pD=a(ye(),1);K1();as();JO();hO();dD();En=a(S(),1),je=(0,pD.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":f,"aria-keyshortcuts":u,...m},h){let b=q(uS["icon-button"],o),{descriptionId:v,targetProps:g}=fO({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,En.jsxs)(rS,{children:[(0,En.jsxs)(oS,{ref:h,...g,disabled:r&&!i,render:(0,En.jsx)(yo,{...m,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,En.jsx)(qe,{icon:s,size:24,className:uS.icon}),d&&v&&(0,En.jsx)(mO,{descriptionId:v,shortcut:d})]}),(0,En.jsxs)(tS,{positioner:p,children:[t,d&&(0,En.jsxs)(En.Fragment,{children:[" ",(0,En.jsx)(gO,{shortcut:d})]})]})]})})});var fS=c(()=>{"use strict";uD()});function gS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bJ(document)),e.__wpStyleRuntime}function hJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${mS}]`))if(o.getAttribute(mS)===t)return!0;return!1}function fD(e,t,o){if(!e.head)return;let n=gS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bJ(e){let t=gS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)fD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xJ(e,t){let o=gS();o.styles.set(e,t);for(let n of o.documents.keys())fD(n,e,t)}var mS,mD,gD=c(()=>{"use strict";mS="data-wp-hash";typeof process>"u",xJ("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");mD={"button-link":"_536f317cc24e88ad__button-link"}});var hD,bD,xD,yD=c(()=>{"use strict";we();hD=a(ye(),1);aS();Bg();gD();bD=a(S(),1),xD=(0,hD.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,bD.jsx)(qp,{ref:l,variant:"unstyled",className:q(mD["button-link"],o!=="unstyled"&&Ho.button,Ho[`is-${t}`],Ho[`is-${o}`],Ho[`is-${n}`],r),...s,children:i})})});var wD,vD,hS,_D=c(()=>{"use strict";wD=a(ye(),1);Y1();vD=a(S(),1),hS=(0,wD.forwardRef)(function(t,o){return(0,vD.jsx)(Qd,{ref:o,...t})})});var ZNe,SD=c(()=>{"use strict";yD();_D();hS.displayName="ButtonLink.Icon";ZNe=Object.assign(xD,{Icon:hS})});function xS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wJ(document)),e.__wpStyleRuntime}function yJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${bS}]`))if(o.getAttribute(bS)===t)return!0;return!1}function RD(e,t,o){if(!e.head)return;let n=xS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(yJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(bS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function wJ(e){let t=xS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)RD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function vJ(e,t){let o=xS();o.styles.set(e,t);for(let n of o.documents.keys())RD(n,e,t)}var bS,sl,CD=c(()=>{"use strict";bS="data-wp-hash";typeof process>"u",vJ("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');sl={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var kD,wa,yS,ED=c(()=>{"use strict";we();kD=a(ye(),1);Xe();CD();nl();as();hr();wa=a(S(),1),yS=(0,kD.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,wa.jsxs)(hi,{ref:l,className:q(sl.badge,sl[`is-${t}-intent`],o),...s,render:r?(0,wa.jsx)(r.popover.Trigger,{className:q(sl["infotip-trigger"],zt.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,wa.jsx)("span",{className:sl.label,children:n}),r&&(0,wa.jsx)(qe,{icon:xp,size:16,"aria-hidden":"true",className:sl["infotip-icon"]})]});return r?(0,wa.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var TD=c(()=>{"use strict";ED()});var PD=c(()=>{"use strict"});function vS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&SJ(document)),e.__wpStyleRuntime}function _J(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${wS}]`))if(o.getAttribute(wS)===t)return!0;return!1}function ID(e,t,o){if(!e.head)return;let n=vS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(_J(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(wS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function SJ(e){let t=vS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ID(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function RJ(e,t){let o=vS();o.styles.set(e,t);for(let n of o.documents.keys())ID(n,e,t)}var wS,_S,AD=c(()=>{"use strict";wS="data-wp-hash";typeof process>"u",RJ("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");_S={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function RS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kJ(document)),e.__wpStyleRuntime}function CJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${SS}]`))if(o.getAttribute(SS)===t)return!0;return!1}function ND(e,t,o){if(!e.head)return;let n=RS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(CJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(SS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function kJ(e){let t=RS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)ND(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function EJ(e,t){let o=RS();o.styles.set(e,t);for(let n of o.documents.keys())ND(n,e,t)}var SS,Mr,CS=c(()=>{"use strict";SS="data-wp-hash";typeof process>"u",EJ("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Mr={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Yp,Kp,MD,OD=c(()=>{"use strict";we();Yp=a(ye(),1);hr();ei();CS();Kp=a(S(),1),MD=(0,Yp.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Kp.jsxs)("div",{ref:p,className:q(zt.div,uo["box-sizing"],Mr["input-layout"],Mr[`is-size-${r}`],n&&Mr["is-disabled"],i&&Mr["is-borderless"],t),...d,children:[Yp.Children.count(s)>0&&(0,Kp.jsx)("div",{className:Mr["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,Yp.Children.count(l)>0&&(0,Kp.jsx)("div",{className:Mr["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var DD,LD,kS,VD=c(()=>{"use strict";we();DD=a(ye(),1);CS();LD=a(S(),1),kS=(0,DD.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,LD.jsx)("div",{ref:r,className:q(Mr["input-layout-slot"],Mr[`is-padding-${t}`],o),...n})});kS.displayName="InputLayout.Slot"});var Zn,al=c(()=>{"use strict";OD();VD();Zn=Object.assign(MD,{Slot:kS})});function FD(e){return e==null?"":String(e)}function HD(e){let{type:t,value:o,defaultValue:n,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,l=s&&o===void 0,d=(0,cl.useRef)(null),[p,f]=(0,cl.useState)(()=>FD(n));(0,cl.useEffect)(()=>{let h=d.current;if(!l||!h)return;f(h.value);let b=g=>{g.target===h.form&&setTimeout(()=>f(h.value))},{ownerDocument:v}=h;return v.addEventListener("reset",b),()=>v.removeEventListener("reset",b)},[l]);let u=(h,b)=>{l&&f(h),i?.(h,b)},m=l?p:FD(o);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var cl,BD=c(()=>{"use strict";cl=a(ye(),1)});var jD,zD,ES,us,UD=c(()=>{"use strict";gg();we();jD=a(Cn(),1),zD=a(ye(),1);hr();Jd();AD();al();BD();ES=a(S(),1),us=(0,zD.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,"aria-valuetext":s,onValueChange:l,...d},p){let{ref:f,...u}=HD({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:l}),m=(0,jD.useMergeRefs)([p,f]);return(0,ES.jsx)(Zn,{className:q(_S.layout,ss["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:d.disabled,prefix:n,suffix:r,children:(0,ES.jsx)(Ud,{ref:m,className:q(zt.input,_S.input),...u,...d})})})});var xb=c(()=>{"use strict";UD()});function PS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&PJ(document)),e.__wpStyleRuntime}function TJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${TS}]`))if(o.getAttribute(TS)===t)return!0;return!1}function WD(e,t,o){if(!e.head)return;let n=PS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(TJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(TS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function PJ(e){let t=PS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)WD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function IJ(e,t){let o=PS();o.styles.set(e,t);for(let n of o.documents.keys())WD(n,e,t)}var TS,$D,GD=c(()=>{"use strict";TS="data-wp-hash";typeof process>"u",IJ("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");$D={"search-icon":"c77daded24059704__search-icon"}});function AS(){return(0,IS.jsx)(Zn.Slot,{padding:"minimal",children:(0,IS.jsx)(qe,{icon:ga,className:$D["search-icon"]})})}var IS,qD=c(()=>{"use strict";Xe();as();al();GD();IS=a(S(),1)});var YD=c(()=>{"use strict";qD()});function MS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&NJ(document)),e.__wpStyleRuntime}function AJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${NS}]`))if(o.getAttribute(NS)===t)return!0;return!1}function KD(e,t,o){if(!e.head)return;let n=MS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(AJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(NS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function NJ(e){let t=MS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)KD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function MJ(e,t){let o=MS();o.styles.set(e,t);for(let n of o.documents.keys())KD(n,e,t)}var NS,va,XD=c(()=>{"use strict";NS="data-wp-hash";typeof process>"u",MJ("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");va={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var ZD,OS,OJ,JD,QD=c(()=>{"use strict";we();vn();ZD=a(ye(),1);ei();bb();OS=a(S(),1),OJ=e=>(0,OS.jsx)(kn,{...e,direction:"column",gap:"sm"}),JD=(0,ZD.forwardRef)(function({className:t,render:o=OJ,...n},r){return(0,OS.jsx)(Et.Root,{ref:r,className:q(uo["box-sizing"],t),render:o,...n})})});var eL,tL,oL,nL=c(()=>{"use strict";vn();eL=a(ye(),1),tL=a(S(),1),oL=(0,eL.forwardRef)(function(t,o){return(0,tL.jsx)(Et.Item,{ref:o,...t})})});function LS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&LJ(document)),e.__wpStyleRuntime}function DJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${DS}]`))if(o.getAttribute(DS)===t)return!0;return!1}function rL(e,t,o){if(!e.head)return;let n=LS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(DJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(DS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function LJ(e){let t=LS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)rL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function VJ(e,t){let o=LS();o.styles.set(e,t);for(let n of o.documents.keys())rL(n,e,t)}var DS,Or,Xp=c(()=>{"use strict";DS="data-wp-hash";typeof process>"u",VJ("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');Or={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var iL,VS,sL,aL=c(()=>{"use strict";we();vn();iL=a(ye(),1);Xp();$p();VS=a(S(),1),sL=(0,iL.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,VS.jsx)(Et.Label,{ref:i,className:q(Or.label,n&&Or[`is-${n}`],t),...r});return o?(0,VS.jsx)(ba,{render:s}):s})});var cL,lL,dL,pL=c(()=>{"use strict";we();vn();cL=a(ye(),1);hr();Xp();lL=a(S(),1),dL=(0,cL.forwardRef)(function({className:t,...o},n){return(0,lL.jsx)(Et.Description,{ref:n,className:q(zt.p,Or.description,t),...o})})});var uL,fL,fs,mL,gL=c(()=>{"use strict";we();vn();uL=a(ye(),1),fL=a(Oe(),1);Xp();$p();fs=a(S(),1),mL=(0,uL.forwardRef)(function({className:t,...o},n){return(0,fs.jsxs)(fs.Fragment,{children:[(0,fs.jsx)(ba,{render:(0,fs.jsx)(Et.Description,{}),children:(0,fL.__)("More details follow the field.")}),(0,fs.jsx)("div",{ref:n,className:q(Or.description,t),...o})]})})});var hL,bL,xL,yL=c(()=>{"use strict";vn();hL=a(ye(),1),bL=a(S(),1),xL=(0,hL.forwardRef)(function(t,o){return(0,bL.jsx)(Et.Control,{ref:o,...t})})});var wL,FS,vL=c(()=>{"use strict";Ir();we();wL=a(ye(),1);Xp();FS=(0,wL.forwardRef)(function({className:t,render:o,variant:n,...r},i){return xo({defaultTagName:"span",render:o,ref:i,props:nt(r,{className:q(Or.label,n&&Or[`is-${n}`],t)})})});FS.displayName="Field.VisualLabel"});var Pt={};St(Pt,{Control:()=>xL,Description:()=>dL,Details:()=>mL,Item:()=>oL,Label:()=>sL,Root:()=>JD,VisualLabel:()=>FS});var _L=c(()=>{"use strict";QD();nL();aL();pL();gL();yL();vL()});var SL,RL,Zp,HS=c(()=>{"use strict";bo();we();SL=a(ye(),1);Ar();RL=a(S(),1),Zp=(0,SL.forwardRef)(function({className:t,children:o,...n},r){return(0,RL.jsx)(We.Group,{className:q(it.group,t),ref:r,...n,children:o})})});var CL,BS,Jp,jS=c(()=>{"use strict";bo();we();CL=a(ye(),1);nl();Ar();BS=a(S(),1),Jp=(0,CL.forwardRef)(function({className:t,children:o,...n},r){return(0,BS.jsx)(hi,{variant:"heading-sm",className:q(it["group-label"],t),render:(0,BS.jsx)(We.GroupLabel,{ref:r,...n}),children:o})})});var kL,EL,TL,_a,yb=c(()=>{"use strict";we();kL=a(ye(),1);nl();Ar();EL=a(S(),1),TL=Symbol(),_a=(0,kL.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,EL.jsx)(hi,{ref:o,variant:"body-sm",className:q(it["item-description"],n),...i})})});var PL,zS,Sa,wb=c(()=>{"use strict";bo();we();PL=a(ye(),1);nl();Ar();zS=a(S(),1),Sa=(0,PL.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,zS.jsx)(hi,{ref:i,variant:"body-md",render:(0,zS.jsx)(We.ItemText,{render:n}),className:q(it["item-label"],o),...r,children:t})})});var IL,ll,FJ,AL,NL=c(()=>{"use strict";bo();we();IL=a(ye(),1);Xe();yO();hr();Ar();ei();as();yb();wb();ll=a(S(),1),FJ={Label:Sa,Description:_a,descriptionValidationToken:TL,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},AL=(0,IL.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:f,itemAriaProps:u}=H_(r,FJ,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,ll.jsxs)(We.Item,{className:q(zt.div,uo["box-sizing"],it.item,n==="small"&&it["is-size-small"],t),value:o,ref:p,...u,...d,children:[(0,ll.jsx)("span",{className:it["item-icon"],children:(0,ll.jsx)(qe,{icon:ap,className:it["item-indicator-icon"],size:20})}),(0,ll.jsx)("div",{className:it["item-text"],children:f})]})})});var ML,OL,vb,US=c(()=>{"use strict";bo();ML=a(ye(),1);X_();OL=a(S(),1),vb=(0,ML.forwardRef)(function({container:t,...o},n){return(0,OL.jsx)(We.Portal,{container:t===void 0?fb():t,...o,ref:n})})});function $S(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&BJ(document)),e.__wpStyleRuntime}function HJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${WS}]`))if(o.getAttribute(WS)===t)return!0;return!1}function DL(e,t,o){if(!e.head)return;let n=$S(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(HJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(WS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function BJ(e){let t=$S();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)DL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function jJ(e,t){let o=$S();o.styles.set(e,t);for(let n of o.documents.keys())DL(n,e,t)}var WS,_b,GS=c(()=>{"use strict";WS="data-wp-hash";typeof process>"u",jJ("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");_b={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var LL,VL,Sb,qS=c(()=>{"use strict";we();bo();LL=a(ye(),1);ei();Ar();GS();NO();VL=a(S(),1),Sb=(0,LL.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,VL.jsx)(We.Positioner,{...AO,...n,alignItemWithTrigger:o,ref:r,className:q(uo["box-sizing"],_b.positioner,o&&it["is-align-item-with-trigger"],t)})})});var FL,Qp,HL,BL=c(()=>{"use strict";bo();we();FL=a(ye(),1);US();qS();U_();Ar();EO();GS();Qp=a(S(),1),HL=(0,FL.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Qp.jsx)(We.Popup,{ref:l,className:q(it.popup,kO(r),t),...s,children:(0,Qp.jsx)(We.List,{className:q(it["list-chrome"],it["list-scroller"],_b.list),children:i})}),p=rl(n,(0,Qp.jsx)(Sb,{}),d);return rl(o,(0,Qp.jsx)(vb,{}),p)})});function jL(e){let t=DO(e);return(0,YS.jsx)(mb,{children:(0,YS.jsx)(We.Root,{...e,...t})})}var YS,zL=c(()=>{"use strict";bo();Z_();LO();YS=a(S(),1)});var UL,WL,Rb,KS=c(()=>{"use strict";bo();we();UL=a(ye(),1);Ar();WL=a(S(),1),Rb=(0,UL.forwardRef)(function({className:t,orientation:o,...n},r){return(0,WL.jsx)(We.Separator,{ref:r,className:q(it.separator,t),...n})})});var $L,GL,dl,qL,YL=c(()=>{"use strict";bo();we();$L=a(ye(),1);Xe();GL=a(Oe(),1);Jd();XD();al();as();dl=a(S(),1),qL=(0,$L.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,GL.__)("Select"),...s},l){return(0,dl.jsx)(Zn,{className:q(ss["outset-ring--focus-within-except-active"],va["trigger-wrapper"],n==="minimal"&&va["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,dl.jsxs)(We.Trigger,{...s,className:q(va.trigger,n==="minimal"&&va["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,dl.jsx)(We.Value,{placeholder:i,className:va["trigger-value"],children:r}),(0,dl.jsx)(qe,{className:va["trigger-caret"],icon:ui,size:18})]})})})});var Jn={};St(Jn,{Group:()=>Zp,GroupLabel:()=>Jp,Item:()=>AL,ItemDescription:()=>_a,ItemLabel:()=>Sa,Popup:()=>HL,Portal:()=>vb,Positioner:()=>Sb,Root:()=>jL,Separator:()=>Rb,Trigger:()=>qL});var KL=c(()=>{"use strict";HS();jS();NL();yb();wb();BL();US();qS();zL();KS();YL()});function ZS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&UJ(document)),e.__wpStyleRuntime}function zJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${XS}]`))if(o.getAttribute(XS)===t)return!0;return!1}function XL(e,t,o){if(!e.head)return;let n=ZS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(XS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function UJ(e){let t=ZS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)XL(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function WJ(e,t){let o=ZS();o.styles.set(e,t);for(let n of o.documents.keys())XL(n,e,t)}var XS,JS,ZL=c(()=>{"use strict";XS="data-wp-hash";typeof process>"u",WJ("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");JS={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function $J(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var kb,pl,Cb,eu,Eb,JL=c(()=>{"use strict";we();kb=a(Cn(),1),pl=a(ye(),1),Cb=a(Oe(),1);Xe();fS();xb();al();YD();ZL();eu=a(S(),1);Eb=(0,pl.forwardRef)(function({className:t,"aria-label":o,placeholder:n=(0,Cb.__)("Search"),autoComplete:r="off",...i},s){let l=(0,pl.useRef)(null),d=(0,kb.useMergeRefs)([l,s]),[p,f]=(0,pl.useState)(!1);(0,kb.useIsomorphicLayoutEffect)(()=>{f(!!l.current?.labels?.length)});let u=()=>{let m=l.current;m&&(m.focus(),$J(m))};return(0,eu.jsx)(us,{ref:d,type:"search",className:q(JS["search-input"],t),"aria-label":o??(p?void 0:(0,Cb.__)("Search")),placeholder:n,autoComplete:r,prefix:(0,eu.jsx)(AS,{}),suffix:(0,eu.jsx)(Zn.Slot,{padding:"minimal",className:JS["clear-slot"],children:(0,eu.jsx)(je,{icon:_0,label:(0,Cb.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var QL=c(()=>{"use strict";JL()});function eR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qJ(document)),e.__wpStyleRuntime}function GJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${QS}]`))if(o.getAttribute(QS)===t)return!0;return!1}function e3(e,t,o){if(!e.head)return;let n=eR(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(GJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(QS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function qJ(e){let t=eR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)e3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function YJ(e,t){let o=eR();o.styles.set(e,t);for(let n of o.documents.keys())e3(n,e,t)}var QS,ms,t3=c(()=>{"use strict";QS="data-wp-hash";typeof process>"u",YJ("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');ms={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var o3,Ra,bi,KJ,XJ,Tb,n3=c(()=>{"use strict";T1();we();o3=a(ye(),1),Ra=a(te(),1);ei();t3();bi=a(S(),1),KJ=(0,bi.jsx)(Ra.SVG,{className:q(ms.label,ms["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,bi.jsx)(Ra.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),XJ=(0,bi.jsx)(Ra.SVG,{className:q(ms.label,ms["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,bi.jsx)(Ra.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Tb=(0,o3.forwardRef)(function({className:t,...o},n){return(0,bi.jsxs)(Yd.Root,{ref:n,className:q(uo["box-sizing"],ms.root,t),...o,children:[(0,bi.jsxs)("span",{className:ms.labels,children:[KJ,XJ]}),(0,bi.jsx)(Yd.Thumb,{className:ms.thumb})]})})});var r3=c(()=>{"use strict";n3()});function oR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&JJ(document)),e.__wpStyleRuntime}function ZJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${tR}]`))if(o.getAttribute(tR)===t)return!0;return!1}function i3(e,t,o){if(!e.head)return;let n=oR(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ZJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tR,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function JJ(e){let t=oR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)i3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function QJ(e,t){let o=oR();o.styles.set(e,t);for(let n of o.documents.keys())i3(n,e,t)}var tR,nR,s3=c(()=>{"use strict";tR="data-wp-hash";typeof process>"u",QJ("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");nR={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var iR,rR,eQ,Pb,a3=c(()=>{"use strict";Ir();we();iR=a(ye(),1);s3();xb();hr();rR=a(S(),1),eQ=(0,iR.forwardRef)(function({render:t,...o},n){return xo({render:t,defaultTagName:"textarea",ref:n,props:o})}),Pb=(0,iR.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,rR.jsx)(us,{ref:f,className:q(nR.wrapper,t),style:l,render:(0,rR.jsx)(eQ,{className:q(zt.textarea,nR.textarea),rows:s,...p,render:i}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var c3=c(()=>{"use strict";a3()});var gs=c(()=>{"use strict";_L();xb();al();KL();QL();r3();c3()});var l3=c(()=>{"use strict"});function aR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oQ(document)),e.__wpStyleRuntime}function tQ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${sR}]`))if(o.getAttribute(sR)===t)return!0;return!1}function d3(e,t,o){if(!e.head)return;let n=aR(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(tQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sR,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function oQ(e){let t=aR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)d3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function nQ(e,t){let o=aR();o.styles.set(e,t);for(let n of o.documents.keys())d3(n,e,t)}var sR,p3,u3=c(()=>{"use strict";sR="data-wp-hash";typeof process>"u",nQ("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");p3={root:"df5861c8fb684609__root"}});var f3,Ca,tu,m3=c(()=>{"use strict";we();f3=a(ye(),1);gs();u3();Ca=a(S(),1),tu=(0,f3.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,Ca.jsxs)(Pt.Root,{className:q(p3.root,t),children:[(0,Ca.jsx)(Pt.Label,{hideFromVision:i,children:o}),(0,Ca.jsx)(us,{ref:l,...s}),n&&(0,Ca.jsx)(Pt.Description,{children:n}),r&&(0,Ca.jsx)(Pt.Details,{children:r})]})})});var g3=c(()=>{"use strict";m3()});var h3=c(()=>{"use strict"});var b3,x3,ou,cR=c(()=>{"use strict";b3=a(ye(),1);gs();x3=a(S(),1),ou=(0,b3.forwardRef)(function(t,o){return(0,x3.jsx)(Jn.Item,{ref:o,...t})})});var y3,w3,nu,lR=c(()=>{"use strict";y3=a(ye(),1);gs();w3=a(S(),1),nu=(0,y3.forwardRef)(function(t,o){return(0,w3.jsx)(Jn.Trigger,{ref:o,...t})})});var v3,Tn,rQ,_3,S3=c(()=>{"use strict";Ir();v3=a(ye(),1);gs();cR();lR();Tn=a(S(),1),rQ=(0,Tn.jsx)(nu,{}),_3=(0,v3.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:f="default",trigger:u,...m},h){let b=xo({render:u??rQ,ref:h,props:{placeholder:d,size:f}});return(0,Tn.jsxs)(Pt.Root,{className:t,children:[(0,Tn.jsx)(Pt.Label,{hideFromVision:l,children:r}),(0,Tn.jsxs)(Jn.Root,{items:n,...m,children:[b,(0,Tn.jsx)(Jn.Popup,{width:p,children:o!==void 0?o:n?.map(v=>(0,Tn.jsxs)(ou,{value:v,label:v.label,disabled:v.disabled,children:[(0,Tn.jsx)(Jn.ItemLabel,{children:v.label}),v.description?(0,Tn.jsx)(Jn.ItemDescription,{children:v.description}):null]},v.value??"null"))})]}),i&&(0,Tn.jsx)(Pt.Description,{children:i}),s&&(0,Tn.jsx)(Pt.Details,{children:s})]})})});var R3,C3=c(()=>{"use strict";S3();HS();jS();yb();wb();KS();cR();lR();nu.displayName="SelectControl.Trigger";Zp.displayName="SelectControl.Group";Jp.displayName="SelectControl.GroupLabel";ou.displayName="SelectControl.Item";Sa.displayName="SelectControl.ItemLabel";_a.displayName="SelectControl.ItemDescription";R3=Object.assign(_3,{Trigger:nu,Group:Zp,GroupLabel:Jp,Item:ou,ItemLabel:Sa,ItemDescription:_a,Separator:Rb})});function pR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sQ(document)),e.__wpStyleRuntime}function iQ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${dR}]`))if(o.getAttribute(dR)===t)return!0;return!1}function k3(e,t,o){if(!e.head)return;let n=pR(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dR,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function sQ(e){let t=pR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)k3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aQ(e,t){let o=pR();o.styles.set(e,t);for(let n of o.documents.keys())k3(n,e,t)}var dR,ru,E3=c(()=>{"use strict";dR="data-wp-hash";typeof process>"u",aQ("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");ru={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Ib,Pn,cQ,lQ,uR,T3=c(()=>{"use strict";we();Ib=a(ye(),1);gs();bb();E3();Pn=a(S(),1),cQ=(0,Pn.jsx)(kn,{gap:"sm",align:"start"}),lQ=({isStack:e,...t})=>e?(0,Pn.jsx)(kn,{direction:"column",gap:"xs",...t}):(0,Pn.jsx)(Ib.Fragment,{...t}),uR=(0,Ib.forwardRef)(function({label:t,description:o,details:n,hideLabelFromVision:r,className:i,name:s,...l},d){let p=!!o||!!n;return(0,Pn.jsxs)(Pt.Root,{name:s,className:q(ru.root,i),render:cQ,children:[(0,Pn.jsx)("div",{className:ru["switch-wrapper"],children:(0,Pn.jsx)(Tb,{ref:d,className:ru.switch,...l})}),(0,Pn.jsxs)(lQ,{isStack:p,children:[(0,Pn.jsx)(Pt.Label,{variant:"plain",hideFromVision:r,className:ru.label,children:t}),o&&(0,Pn.jsx)(Pt.Description,{children:o}),n&&(0,Pn.jsx)(Pt.Details,{children:n})]})]})})});var P3=c(()=>{"use strict";T3()});var I3,ka,fR,A3=c(()=>{"use strict";I3=a(ye(),1);gs();ka=a(S(),1),fR=(0,I3.forwardRef)(function({className:t,label:o,description:n,details:r,hideLabelFromVision:i,...s},l){return(0,ka.jsxs)(Pt.Root,{className:t,children:[(0,ka.jsx)(Pt.Label,{hideFromVision:i,children:o}),(0,ka.jsx)(Pb,{ref:l,...s}),n&&(0,ka.jsx)(Pt.Description,{children:n}),r&&(0,ka.jsx)(Pt.Details,{children:r})]})})});var N3=c(()=>{"use strict";A3()});var M3=c(()=>{"use strict"});var O3=c(()=>{"use strict"});var D3=c(()=>{"use strict";M3();O3()});var L3=c(()=>{"use strict";gs();l3();g3();h3();C3();P3();N3();D3()});var V3=c(()=>{"use strict"});var vt=c(()=>{"use strict";TD();K1();SD();PD();L3();as();fS();aS();V3();U1();bb();nl();$p()});var bt=Je((j7e,F3)=>{"use strict";F3.exports=window.wp.components});var Ab=Je((z7e,H3)=>{"use strict";H3.exports=window.wp.commands});var Ea=Je((U7e,B3)=>{"use strict";B3.exports=window.wp.notices});var mR=Je((W7e,j3)=>{"use strict";j3.exports=window.wp.plugins});var z3,ul,Nb=c(()=>{"use strict";z3=a(M(),1),ul=(0,z3.createContext)({})});function W3({title:e,...t}){let o=(0,U3.useMemo)(()=>({title:e}),[e]);return(0,gR.jsx)(ho.Root,{...t,children:(0,gR.jsx)(ul.Provider,{value:o,children:t.children})})}var U3,gR,$3=c(()=>{"use strict";os();U3=a(M(),1);Nb();gR=a(S(),1)});var G3,Y3,q3,K3=c(()=>{"use strict";G3=a(M(),1);os();Y3=a(S(),1),q3=(0,G3.forwardRef)(function(t,o){return(0,Y3.jsx)(ho.Trigger,{ref:o,...t})})});var Dr,iu=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Dr={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Mb,su,X3,Z3=c(()=>{"use strict";Mb=a(M(),1);we();os();iu();Nb();su=a(S(),1),X3=(0,Mb.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Mb.useContext)(ul);return(0,su.jsxs)(ho.Portal,{children:[(0,su.jsx)(ho.Backdrop,{className:Dr.backdrop}),(0,su.jsx)(ho.Popup,{ref:i,className:q(Dr.popup,t,o&&Dr[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var J3,eV,Q3,tV=c(()=>{"use strict";J3=a(M(),1);we();iu();eV=a(S(),1),Q3=(0,J3.forwardRef)(function({className:t,...o},n){return(0,eV.jsx)("div",{ref:n,className:q(Dr.header,t),...o})})});var Ob,nV,oV,rV=c(()=>{"use strict";Ob=a(M(),1);os();iu();Nb();nV=a(S(),1),oV=(0,Ob.forwardRef)(function(t,o){let{title:n}=(0,Ob.useContext)(ul);return(0,nV.jsx)(ho.Title,{ref:o,className:Dr.heading,...t,children:n})})});var iV,sV,hR,aV,cV=c(()=>{"use strict";iV=a(M(),1);os();Xe();sV=a(Oe(),1);vt();hR=a(S(),1),aV=(0,iV.forwardRef)(function(t,o){return(0,hR.jsx)(ho.Close,{ref:o,render:(0,hR.jsx)(je,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:R0,label:(0,sV.__)("Close","wpds")})})})});var lV,bR,dV,pV=c(()=>{"use strict";lV=a(M(),1);os();vt();bR=a(S(),1),dV=(0,lV.forwardRef)(function({render:t,...o},n){return(0,bR.jsx)(ho.Close,{ref:n,render:(0,bR.jsx)(yo,{render:t}),...o})})});var uV,mV,fV,gV=c(()=>{"use strict";uV=a(M(),1);we();iu();mV=a(S(),1),fV=(0,uV.forwardRef)(function({className:t,children:o,...n},r){return(0,mV.jsx)("div",{ref:r,className:q(Dr.footer,t),...n,children:o})})});var xi={};St(xi,{Action:()=>dV,CloseIcon:()=>aV,Footer:()=>fV,Header:()=>Q3,Heading:()=>oV,Popup:()=>X3,Root:()=>W3,Trigger:()=>q3});var hV=c(()=>{"use strict";$3();K3();Z3();tV();rV();cV();pV();gV()});var bV=c(()=>{"use strict"});var Lr,fl=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Lr={"box-sizing":"kgxacW-box-sizing"}});var Db,xR=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Db={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var xV=c(()=>{"use strict"});var yi,yR=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}yi={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var yV,wV=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}yV={input:"d-Zr1W-input"}});var wi,wR=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}wi={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function _V(){return(0,Lb.useContext)(vV)}function vR({type:e,children:t}){return t==null?null:(0,SV.jsx)(vV.Provider,{value:e,children:t})}var Lb,SV,vV,_R=c(()=>{"use strict";Lb=a(M(),1),SV=a(S(),1),vV=(0,Lb.createContext)(null)});var RV,au,CV,kV=c(()=>{"use strict";we();RV=a(M(),1);fl();wR();_R();au=a(S(),1),CV=(0,RV.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,au.jsxs)("div",{ref:p,className:q(Lr["box-sizing"],wi["input-layout"],wi[`is-size-${r}`],n&&wi["is-disabled"],i&&wi["is-borderless"],t),...d,children:[(0,au.jsx)(vR,{type:"prefix",children:s}),o,(0,au.jsx)(vR,{type:"suffix",children:l})]})})});var EV,TV,SR,PV=c(()=>{"use strict";we();EV=a(M(),1);wR();_R();TV=a(S(),1),SR=(0,EV.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=_V(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,TV.jsx)("div",{ref:i,className:q(wi["input-layout-slot"],wi[`is-${l}`],o!=="default"&&wi[`is-padding-${o}`],n),...r})});SR.displayName="InputLayout.Slot"});var Vb,Fb=c(()=>{"use strict";kV();PV();Vb=Object.assign(CV,{Slot:SR})});var IV,RR,CR,AV=c(()=>{"use strict";gg();we();IV=a(M(),1);xR();wV();Fb();RR=a(S(),1),CR=(0,IV.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,RR.jsx)(Vb,{className:q(Db["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,RR.jsx)(Ud,{ref:l,className:yV.input,...s})})})});var kR=c(()=>{"use strict";AV()});var NV,MV=c(()=>{"use strict";NV=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var hs,OV=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}hs={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var DV=c(()=>{"use strict"});var Hb,LV=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Hb={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var VV,uQ,To,FV=c(()=>{"use strict";VV=a(M(),1);Ir();we();LV();uQ=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,To=(0,VV.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=q(Hb.stack,Hb[`is-direction-${t}`],Hb[`is-${i}`]),f={"--wp-ui-stack-gap":uQ(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return xo({render:s,ref:d,props:nt({style:f,className:p},l)})})});var ER=c(()=>{"use strict";FV()});var HV,TR,fQ,BV,jV=c(()=>{"use strict";we();vn();HV=a(M(),1);fl();ER();TR=a(S(),1),fQ=e=>(0,TR.jsx)(To,{...e,direction:"column",gap:2}),BV=(0,HV.forwardRef)(function({className:t,render:o=fQ,...n},r){return(0,TR.jsx)(Et.Root,{ref:r,className:q(Lr["box-sizing"],t),render:o,...n})})});var cu,PR=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}cu={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var zV,WV,UV,$V=c(()=>{"use strict";we();vn();zV=a(M(),1);PR();WV=a(S(),1),UV=(0,zV.forwardRef)(function({className:t,variant:o,...n},r){return(0,WV.jsx)(Et.Label,{ref:r,className:q(cu.label,o&&cu[`is-${o}`],t),...n})})});var GV,YV,qV,KV=c(()=>{"use strict";we();vn();GV=a(M(),1);PR();YV=a(S(),1),qV=(0,GV.forwardRef)(function({className:t,...o},n){return(0,YV.jsx)(Et.Description,{ref:n,className:q(cu.description,t),...o})})});var XV=c(()=>{"use strict"});var ZV=c(()=>{"use strict"});var JV=c(()=>{"use strict"});var QV,eF,kDe,tF=c(()=>{"use strict";u1();QV=a(M(),1),eF=a(S(),1),kDe=(0,QV.forwardRef)(function(t,o){return(0,eF.jsx)(p1,{ref:o,...t})})});var oF,lu,nF,rF=c(()=>{"use strict";bo();we();oF=a(M(),1);Xe();vt();yR();fl();lu=a(S(),1),nF=(0,oF.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,lu.jsxs)(We.Item,{className:q(Lr["box-sizing"],yi.item,yi["is-default"],yi[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,lu.jsx)(qe,{icon:ap,className:q(yi["item-indicator-icon"]),size:n==="small"?20:24}),(0,lu.jsx)(We.ItemText,{children:r})]})})});var iF,sF=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}iF={positioner:"wLaC4W-positioner"}});var aF,cF,Ta,lF,dF=c(()=>{"use strict";bo();we();aF=a(M(),1),cF=a(Ya(),1);yR();fl();sF();MV();Ta=a(S(),1),lF=(0,aF.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,Ta.jsx)(We.Portal,{children:(0,Ta.jsx)(We.Positioner,{...NV,alignItemWithTrigger:!1,style:n,className:q(Lr["box-sizing"],iF.positioner,t),children:(0,Ta.jsx)(cF.ThemeProvider,{children:(0,Ta.jsx)(We.Popup,{ref:i,className:yi.popup,...r,children:(0,Ta.jsx)(We.List,{className:yi.list,children:(0,Ta.jsx)("div",{className:yi["list-scrollable-container"],children:o})})})})})})})});function pF(e){return(0,uF.jsx)(We.Root,{...e})}var uF,fF=c(()=>{"use strict";bo();uF=a(S(),1)});var mF,ml,gF,hF=c(()=>{"use strict";bo();we();mF=a(M(),1);Xe();vt();xR();OV();Fb();ml=a(S(),1),gF=(0,mF.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,ml.jsx)(Vb,{className:q(Db["outset-ring--focus-within-except-active"],hs["trigger-wrapper"],n==="minimal"&&hs["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,ml.jsxs)(We.Trigger,{...i,className:q(hs.trigger,n==="minimal"&&hs["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,ml.jsx)(We.Value,{className:l=>q(hs["trigger-value"],l.value===""&&hs["is-placeholder"]),children:r}),(0,ml.jsx)(qe,{className:hs["trigger-caret"],icon:ui,size:18})]})})})});var bs={};St(bs,{Item:()=>nF,Popup:()=>lF,Root:()=>pF,Trigger:()=>gF});var bF=c(()=>{"use strict";rF();dF();fF();hF()});var IR,xF=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}IR={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Bb,AR,hQ,cLe,yF=c(()=>{"use strict";we();Bb=a(M(),1);Ir();xF();kR();AR=a(S(),1),hQ=(e,t)=>function(n){return typeof e=="function"?e(nt(n,t)):(0,Bb.cloneElement)(e,nt(n,t))},cLe=(0,Bb.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},f){return(0,AR.jsx)(CR,{className:q(IR.wrapper,t),style:l,render:hQ(i||(u=>(0,AR.jsx)("textarea",{...u})),{className:IR.textarea,ref:f,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var jb=c(()=>{"use strict";xV();DV();XV();ZV();kR();Fb();JV();tF();bF();yF()});var wF=c(()=>{"use strict"});function vF({className:e,label:t,description:o,children:n}){return(0,du.jsxs)(BV,{className:e,children:[(0,du.jsx)(UV,{children:t}),n,o&&(0,du.jsx)(qV,{children:o})]})}var du,_F=c(()=>{"use strict";jV();$V();KV();du=a(S(),1)});var SF=c(()=>{"use strict"});var RF=c(()=>{"use strict"});var zb,NR,CF,MR=c(()=>{"use strict";zb=a(M(),1),NR=(0,zb.createContext)(void 0),CF=()=>(0,zb.useContext)(NR)});var kF,EF,pu,OR=c(()=>{"use strict";kF=a(M(),1);jb();MR();EF=a(S(),1),pu=(0,kF.forwardRef)(function({size:t,...o},n){let r=CF(),i=t??r;return(0,EF.jsx)(bs.Item,{size:i,ref:n,...o})})});var TF,xs,PF,IF=c(()=>{"use strict";TF=a(M(),1);jb();_F();MR();OR();xs=a(S(),1),PF=(0,TF.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,xs.jsx)(vF,{className:t,label:r,description:i,children:(0,xs.jsxs)(bs.Root,{items:n,inputRef:p,...d,children:[(0,xs.jsx)(bs.Trigger,{size:s,children:l}),(0,xs.jsx)(bs.Popup,{children:(0,xs.jsx)(NR.Provider,{value:s,children:o||n?.map(f=>(0,xs.jsx)(pu,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var DLe,AF=c(()=>{"use strict";IF();OR();pu.displayName="SelectControl.Item";DLe=Object.assign(PF,{Item:pu})});var NF=c(()=>{"use strict"});var MF=c(()=>{"use strict";jb();wF();SF();RF();AF();NF()});var OF=c(()=>{"use strict"});var DR,DF=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}DR={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var LF,VF,uu,FF,HF=c(()=>{"use strict";LF=a(M(),1);we();Xn();VF=a(Ya(),1);fl();DF();uu=a(S(),1),FF=(0,LF.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,uu.jsx)(Tt.Portal,{children:(0,uu.jsx)(Tt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:q(Lr["box-sizing"],i,DR.positioner),children:(0,uu.jsx)(VF.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,uu.jsx)(Tt.Popup,{ref:d,className:DR.popup,...l,children:r})})})})})});var BF,zF,jF,UF=c(()=>{"use strict";BF=a(M(),1);Xn();zF=a(S(),1),jF=(0,BF.forwardRef)(function({children:t,...o},n){return(0,zF.jsx)(Tt.Trigger,{ref:n,...o,children:t})})});function WF(e){return(0,$F.jsx)(Tt.Root,{...e})}var $F,GF=c(()=>{"use strict";Xn();$F=a(S(),1)});function qF({children:e,...t}){return(0,YF.jsx)(Tt.Provider,{...t,children:e})}var YF,KF=c(()=>{"use strict";Xn();YF=a(S(),1)});var Pa={};St(Pa,{Popup:()=>FF,Provider:()=>qF,Root:()=>WF,Trigger:()=>jF});var XF=c(()=>{"use strict";HF();UF();GF();KF()});var ys=c(()=>{"use strict";hV();bV();MF();ER();OF();XF()});function xQ(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function yQ(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function wQ(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function vQ(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function _Q(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function SQ(e=ZF,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...ZF,...t.context}}return e}function RQ(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function CQ(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function kQ(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var JF,ZF,QF,eH=c(()=>{"use strict";JF=a(Ne(),1);ZF={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};QF=(0,JF.combineReducers)({routes:xQ,menuItems:yQ,metaMenuItems:wQ,dashboardWidgetTypes:vQ,dashboardDefaultLayout:_Q,dashboardContext:SQ,nudges:RQ,dashboardNotices:CQ,modals:kQ})});var LR={};St(LR,{registerDashboardNotice:()=>VQ,registerMenuItem:()=>PQ,registerModal:()=>jQ,registerRoute:()=>EQ,registerSiteHubHelpMenuItem:()=>IQ,setDashboardContext:()=>DQ,setDashboardDefaultLayout:()=>BQ,setDashboardWidgetTypes:()=>OQ,setNudges:()=>LQ,unregisterDashboardNotice:()=>FQ,unregisterMenuItem:()=>NQ,unregisterModal:()=>zQ,unregisterRoute:()=>TQ,unregisterSiteHubHelpMenuItem:()=>AQ,updateDashboardNotice:()=>HQ,updateMenuItem:()=>MQ});function EQ(e){return{type:"REGISTER_ROUTE",route:e}}function TQ(e){return{type:"UNREGISTER_ROUTE",path:e}}function PQ(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function IQ(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function AQ(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function NQ(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function MQ(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function OQ(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function DQ(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function LQ(e){return{type:"SET_NUDGES",nudges:e}}function VQ(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function FQ(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function HQ(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function BQ(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function jQ(e){return{type:"REGISTER_MODAL",modal:e}}function zQ(e){return{type:"UNREGISTER_MODAL",id:e}}var tH=c(()=>{"use strict"});function oH(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var nH=c(()=>{"use strict"});var VR={};St(VR,{getCurrentNudge:()=>KQ,getDashboardContext:()=>GQ,getDashboardDefaultLayout:()=>qQ,getDashboardNotices:()=>eee,getDashboardWidgetTypes:()=>$Q,getMenuItems:()=>WQ,getMetaMenuItems:()=>JQ,getModals:()=>tee,getNudgeByType:()=>XQ,getNudges:()=>YQ,getRoutes:()=>UQ,getSettingsRoute:()=>QQ});function UQ(e){return e.routes}function WQ(e){return e.menuItems}function $Q(e){return e.dashboardWidgetTypes}function GQ(e){return e.dashboardContext}function qQ(e){return e.dashboardDefaultLayout}function YQ(e){return e.nudges}function KQ(e){return e.nudges[0]??null}function XQ(e,t){return e.nudges?.find(n=>n.type===t)??null}function QQ(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function eee(e){return e.dashboardNotices}function tee(e){return e.modals}var rH,ZQ,JQ,iH=c(()=>{"use strict";rH=a(Ne(),1);nH();ZQ=[],JQ=(0,rH.createSelector)((e,t)=>oH(e.metaMenuItems).find(({id:r})=>r===t)?.children??ZQ,e=>[e.metaMenuItems])});var Ub,oee,nee,ke,on=c(()=>{"use strict";Ub=a(Ne(),1);eH();tH();iH();oee="spacepress-admin",nee={reducer:QF,actions:LR,selectors:VR},ke=(0,Ub.createReduxStore)(oee,nee);(0,Ub.register)(ke)});var WR=Je((lVe,TH)=>{"use strict";TH.exports=window.wp.htmlEntities});var IH=Je((dVe,PH)=>{"use strict";PH.exports=window.wp.keycodes});function $R(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(AH);for(let n of Object.values(AH)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function GR(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function NH(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function _i(e,t,o=4.5){let n=NH(GR(e,t)),r=NH(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function MH(e){let t=$R();if(!t){e();return}let o=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],h=t[u];((h[3]??1)<1||!_i(m,h)||!_i(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(o=!0))}let n=o?$R():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(h=>{let b=GR(u[m],h);return!_i(u.fg,b)||!_i(u["muted-fg"],b)})),s=i(n),l=u=>r.every(m=>_i(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&_i(n.fg,u)&&_i(n.ring,u,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let u=$R();d=!!u&&l(u)&&!i(u).length}let p=u=>r.every(m=>{let h=n[u+"-text"];return _i(h,m)&&_i(h,GR(n[u+"-soft"],m))}),f=!p("destructive");f&&e("destructive-text","destructive-soft"),(!d||!p("warning")||f&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var AH,OH=c(()=>{"use strict";AH={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as xee,setHostThemeColorSettings as yee}from"@spacepress-admin/admin-toolkit";function Qn(){return _s}function xl(e){return`${e.pathname}${e.search}${e.hash}`}function LH(e){return e==="light"||e==="dark"?e:void 0}function vee(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function VH(e,t){YR=e,yee(e?xee[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;qR.delete(i)&&o.style.removeProperty(i)};for(let r of DH){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;vee(s)?(o.style.setProperty(i,s),qR.add(i)):n(r)}qR.size&&MH((...r)=>{for(let i of r.length?r:DH)n(i)})}function KR(){let e=new URLSearchParams;return _s&&(e.set("embed","1"),YR&&e.set("theme",YR)),e}function HH(e){if(!_s)return e;let t=new URL(e,window.location.origin);for(let[o,n]of KR())t.searchParams.set(o,n);return xl(t)}function XR(e){let t=new URL(e,window.location.origin);for(let o of wee)t.searchParams.delete(o);return xl(t)}function ZR(e){window.parent!==window&&window.parent.postMessage(e,"*")}function BH(e){_s&&(ZR({type:FH?"spacepress:route":"spacepress:ready",route:e}),FH=!0)}function jH(e){_s&&ZR({type:"spacepress:title",title:e})}function zH(e){_s&&ZR({type:"spacepress:dirty",dirty:e})}function UH(e){_s=e.embed===!0,_s&&(document.documentElement.classList.add("is-embedded"),VH(LH(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=LH(n);i&&VH(i,r)}))}var wee,DH,_s,YR,qR,FH,Si=c(()=>{"use strict";OH();wee=["embed","theme"],DH=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],_s=!1,qR=new Set;FH=!1});function $H(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function _ee(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function GH(e){let t=$H();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=_ee(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}WH=t}function gu(){return WH??$H()}var WH,hu=c(()=>{"use strict"});function QR(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function KH(e){try{return decodeURIComponent(e)}catch{return e}}function Cee(e,t){let o=QR(KH(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function kee(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=gu();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function XH(e){return kee().some(t=>Cee(e,t))}function eC(e){return e&&typeof e=="object"?e:{}}function bu(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>See||!t.startsWith("/")||t.startsWith("//")||qH.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(Ree.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return YH.test(o)||YH.test(n)||qH.test(n)||XH(QR(n))?null:t}function Eee(e){let t=new URLSearchParams(e),o=bu(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return bu(r.searchParams.get("return"))}catch{return null}return null}function Tee(){return bu(eC(window.history.state)[JR])}function Zb(e,t=yl){return t?{...eC(e),[JR]:t}:e}function Pee(e=yl){if(e)try{let t=window.history.state;if(eC(t)[JR]===e)return;window.history.replaceState(Zb(t,e),"")}catch{}}function ZH(e={}){if(Qn()){yl=null;return}let t=bu(e.return_path)??Eee(window.location.search);if(t){yl=t,Pee(t);return}yl=Tee()}function Aa(){return yl}function tC(e,t){let o=e??"/",n=bu(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=QR(KH(i.pathname));return XH(s)?o:i.href}catch{return o}}function oC(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),xl(t)):e}var JR,See,qH,Ree,YH,yl,xu=c(()=>{"use strict";Si();hu();JR="spAdminReturnPath",See=1024,qH=/[\\\x00-\x20\x7f]/,Ree=/%(?![0-9a-fA-F]{2})/,YH=/(?:^|\/)\.\.(?:\/|$)/,yl=null});function Qee(e){return dC.add(e),()=>dC.delete(e)}function rx(){return(0,bB.useSyncExternalStore)(Qee,()=>ks)}function wu(e){ks&&window.parent.postMessage({type:"spacepress:navigate",action:e},ks.origin)}function pC(e){ks&&window.parent.postMessage({type:"spacepress:editor",active:e},ks.origin)}function xB(e){if(!Qn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){ks={origin:o.origin,compact:n.compact};for(let r of dC)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&ks?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),ks=void 0}}var bB,ks,dC,uC=c(()=>{"use strict";bB=a(M(),1);Si();dC=new Set});var vu=Je((SFe,RB)=>{"use strict";RB.exports=window.wp.hooks});function ute(e){return vC.add(e),()=>vC.delete(e)}function Cl(){return(0,CB.useSyncExternalStore)(ute,()=>wC)}function Es(e){wC={...wC,...e};for(let t of vC)t()}function kB(...e){for(let t of e)Rl.add(t)}function PB(e,t){return!Rl.has(e)||!Rl.has(t)?!1:(cx?.(),!0)}function IB(e){return cx=e,()=>{cx===e&&(cx=void 0)}}function AB(){Rl.clear(),Ci.clear(),_u.clear(),Es({canvas:!1,zoom:null})}function NB(e,t){_u.get(e)?.edits!==t&&_u.delete(e)}function MB(e,t,o,n){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0);for(let l of i.querySelectorAll(fte))l.remove();for(let l of mte)for(let d of i.querySelectorAll("."+l))d.classList.remove(l);for(let l of i.querySelectorAll("[data-block]")){let d=n(l.getAttribute("data-block")??""),p=d&&l.querySelector(".wp-block-button__link");if(!p)continue;let f=r.createElement("a");for(let{name:u,value:m}of Array.from(p.attributes))f.setAttribute(u,m);f.setAttribute("href",d),f.append(...Array.from(p.childNodes)),p.replaceWith(f)}for(let l of i.querySelectorAll("a[data-sp-href]"))l.setAttribute("href",l.getAttribute("data-sp-href")??"");for(let l of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let d of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])l.removeAttribute(d);for(let l of i.querySelectorAll("*"))for(let{name:d}of Array.from(l.attributes))(d==="contenteditable"||d==="inert"||d==="draggable"||d==="tabindex"||d==="role"&&l.getAttribute(d)==="textbox"||d.startsWith("data-sp-edit")||d.startsWith("on"))&&l.removeAttribute(d);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let s=r.createElement("style");s.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(s),_u.set(e,{html:"<!doctype html>"+i.outerHTML,edits:o})}var CB,Hr,wC,vC,Rl,cx,EB,TB,Ci,_u,lx,fte,mte,ki=c(()=>{"use strict";CB=a(M(),1),Hr=(e,t)=>`${e}/${t}`,wC={canvas:!1,zoom:null},vC=new Set;Rl=new Set;EB=()=>Rl.size>1,TB=e=>Rl.has(e);Ci=new Map;_u=new Map,lx=e=>_u.get(e)?.html;fte="script, .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder]",mte=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing"]});var or=Je((NFe,LB)=>{"use strict";LB.exports=window.wp.editor});var FB=Je((MFe,VB)=>{"use strict";VB.exports=window.wp.mediaUtils});var HB=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as vte,viewToQuery as _te}from"@spacepress-admin/admin-toolkit";function Ste(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Ete({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,dx.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,nn.useState)(e),f=(0,px.useRegistry)(),{record:u,hasResolved:m}=(0,Va.useEntityRecord)("root","postType",t),h=(0,px.useSelect)(I=>I(Va.store).canUser("create",{kind:"postType",name:t}),[t]),[b,v]=(0,nn.useState)();(0,nn.useEffect)(()=>{if(m&&!b){let I=u?.default_view??BB;v({...I,type:"pickerGrid",layout:{}})}},[u?.default_view,m,b]);let g=(0,nn.useMemo)(()=>b?_te(b,t):{},[t,b]),x=(0,nn.useMemo)(()=>({...g,...o}),[g,o]),{isLoading:y,fields:R}=s({postType:t}),{records:w,totalItems:_,totalPages:C,hasResolved:k}=Cte("postType",t,x,{enabled:m&&!!b}),T=(0,nn.useMemo)(()=>[{id:"select",label:(0,dx.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let I={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},j=await f.resolveSelect(Va.store).getEntityRecords("postType",t,I),D=r?j:j?.[0];D&&n(D)},supportsBulk:!!r}],[r,n,f,d,t,o]),E=(0,nn.useCallback)(I=>{m&&v(I)},[v,m]);return(0,Ts.jsxs)(Ts.Fragment,{children:[h&&u&&"import_handler"in u&&(0,Ts.jsx)(jB.DropZone,{onFilesDrop:I=>{let A=I,j=o?.media_type;if(j){let D=Array.isArray(j)?j:j.split(",");A=I.filter(O=>D.some(P=>O.type===P||O.type.startsWith(P.replace("*",""))))}A.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(D=>{Ste(D)&&D.default(f,A)}).catch(D=>{console.error("Error loading import handler:",D)})},label:(0,dx.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Ts.jsx)(l,{data:w??[],fields:R,view:b??BB,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:E,isLoading:!m||!k||y,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:kte,itemListLabel:i})]})}var nn,Va,dx,jB,px,Ts,Rte,Cte,kte,BB,Tte,zB,UB=c(()=>{"use strict";nn=a(M(),1),Va=a(Lt(),1),dx=a(Oe(),1),jB=a(bt(),1),px=a(Ne(),1);HB();Ts=a(S(),1);Rte=vte(Va.privateApis),Cte=Rte.useEntityRecordsWithPermissions,kte=e=>e.id.toString(),BB={type:"pickerGrid",page:1,search:""};Tte=(0,nn.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,Ts.jsx)(Ete,{...n,usePostFields:e,DataViewsPicker:t})}}}),zB=Tte});var WB=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function RC({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,ux.useState)(!1),l=(0,KB.useRegistry)(),d=(0,ux.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,jr.jsxs)(jr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,jr.jsx)(kl.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Su.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,jr.jsx)(kl.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let f=p.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(l,u)).catch(m=>{let h=m instanceof Error&&m.message?m.message:(0,Su.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(XB.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,jr.jsx)(kl.Button,{icon:D_,onClick:p,children:(0,Su.__)("Upload","spacepress-admin")})}),children:(0,jr.jsx)(GB.Suspense,{fallback:null,children:(0,jr.jsx)(zB,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map($B):$B(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Su.__)("Media list","spacepress-admin")})})})]})}var GB,qB,kl,ux,YB,Su,KB,XB,jr,Pte,$B,fx=c(()=>{"use strict";GB=a(M(),1),qB=a(vu(),1),kl=a(bt(),1),ux=a(ye(),1),YB=a(FB(),1),Su=a(Oe(),1);Xe();KB=a(Ne(),1),XB=a(Ea(),1);UB();WB();jr=a(S(),1),Pte=e=>({...(0,YB.transformAttachment)(e),type:e.media_type}),$B=e=>Pte(e);(0,qB.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>RC,10)});import{useEntityValidity as Ite}from"@spacepress-admin/admin-toolkit";import{useParams as ZB}from"@wordpress/route";function Ate(){let e=ZB({from:"/collections/$collection/$slug",shouldThrow:!1}),t=ZB({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,El.useSelect)(i=>{let s=i(Ru.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,Fa.jsx)(zr.Suspense,{fallback:null,children:(0,Fa.jsx)(Mte,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function Nte({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:f,collectionSpec:u,defaults:m,fromNative:h,toNative:b,useLoad:v,object:g,map:x}=r,[y]=(0,zr.useState)(()=>new i),{setIsEntityValid:R}=Ite(),{lockPostSaving:w,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:k}=(0,El.useDispatch)(Ru.store),T=v(()=>u(e),[e]),{base:E,edited:I,pending:A}=(0,El.useSelect)(F=>{let V=F(CC.store);return{base:V.getEntityRecord("postType",t,o),edited:V.getEditedEntityRecord("postType",t,o),pending:V.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:j}=(0,El.useDispatch)(CC.store),{record:D,values:O,omit:P}=(0,zr.useMemo)(()=>{let F=E&&I&&{...I,meta:{...x(g(E).meta??{}),...x(g(I).meta??{})}},V=T.kind==="ready"&&F?h(T.value,F):void 0;if(!n&&T.kind==="ready"&&V){let{role:K}=f(),$=m(T.value.columns,H=>p(H.create,K)),Q=h(T.value,A??{});for(let[H,W]of Object.entries($))V[H]==null&&!(H in Q)&&(V[H]=W)}let B=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:F,values:V,omit:B}},[T,E,I,A,n,p,f,m,h,x,g]),L=l(T.kind==="ready"&&O?{fields:T.value.columns,values:O,objects:y,omit:P,editing:n}:void 0),G=L.valid;return(0,zr.useEffect)(()=>{let F=`spacepress-fields:${e}/${o}`;return R(G),G||(w(F),C(F)),()=>{_(F),k(F),R(!0)}},[G,e,o,R,w,_,C,k]),D?(0,Fa.jsx)(Ru.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,Fa.jsx)(d,{state:T}):(0,Fa.jsx)(s,{fields:T.value.columns,editing:n,values:O??{},objects:y,jsonDrafts:L,omit:P,onChange:(F,V)=>{let B=b(T.value,{[F]:V});j("postType",t,o,{...B,...B.meta?{meta:{...x(g(A??{}).meta??{}),...g(B.meta??{})}}:{}})}})}):null}var zr,JB,Ru,El,CC,Fa,Mte,QB=c(()=>{"use strict";zr=a(M(),1),JB=a(mR(),1),Ru=a(or(),1),El=a(Ne(),1),CC=a(Lt(),1),Fa=a(S(),1);Mte=(0,zr.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,Fa.jsx)(Nte,{...o,collection:n,schemaMod:e})}}});(0,JB.registerPlugin)("spacepress-admin-content-fields",{render:Ate})});import{unlock as Ote}from"@spacepress-admin/admin-toolkit";var ej,tj=c(()=>{"use strict";ej=a(vu(),1);(0,ej.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=Ote(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});var Ei=c(()=>{"use strict"});var Lte,JFe,Ps=c(()=>{"use strict";Ei();Lte=new Map([["published","publish"],["scheduled","future"]]),JFe=new Map([...Lte].map(([e,t])=>[t,e]))});var rj,Vte,Is=c(()=>{"use strict";rj=a(S(),1),Vte=a(M(),1)});var ij,Tl,nHe,Ha=c(()=>{"use strict";ij=a(S(),1),Tl=a(M(),1);Ps();Is();nHe=(0,Tl.createContext)(null)});function qt(e,t="default",o){return{...Fte[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",o].filter(Boolean).join(" ")}}var Fte,nr=c(()=>{"use strict";Fte={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var sj,aj,aHe,TC=c(()=>{"use strict";sj=a(S(),1),aj=a(M(),1);nr();aHe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var IC,Ti,bHe,AC=c(()=>{"use strict";IC=a(S(),1),Ti=a(M(),1);nr();Ps();Ei();Ha();TC();Is();bHe=(0,Ti.createContext)(null)});function NC(e,t){return t?t.kind==="text"?Pi(e).trim()?[Pi(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(o=>NC(o,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([o,n])=>NC(e[o],n)):[]:[]}function lj(e,t,o,n){let r=e.map(s=>({title:s.some(l=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[l]?.label??"")),text:s.flatMap(l=>NC(o[l],t[l])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r[0];return{title:i?.text??`Section ${n+1}`,summary:r.find(s=>s!==i)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Ute({path:e,field:t,value:o,...n}){let{onChange:r,createItem:i,activePath:s}=n,l=Array.isArray(o)?o:[],d=t.item??{kind:"text"},p=u=>{let m=l.slice();u(m),r(e,m)},f=(u,m)=>p(h=>h.splice(m,0,...h.splice(u,1)));return(0,he.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,he.jsx)("legend",{children:t.label}),l.map((u,m)=>{let h=`${e}.${m}`,b=`${t.label??"Item"} ${m+1}`,v=s===h||s?.startsWith(h+".");return(0,he.jsxs)("div",{className:"sp-ui-content-item","data-active":v||void 0,children:[(0,he.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,he.jsx)("span",{children:m+1}),(0,he.jsx)(je,{...qt("ghost","compact"),icon:zc,label:`Move ${b} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,he.jsx)(je,{...qt("ghost","compact"),icon:jc,label:`Move ${b} down`,disabled:m===l.length-1,onClick:()=>f(m,m+1)}),(0,he.jsx)(je,{...qt("ghost","compact"),icon:pp,label:`Duplicate ${b}`,onClick:()=>p(g=>g.splice(m+1,0,structuredClone(u)))}),(0,he.jsx)(je,{...qt("ghost","compact"),icon:N_,label:`Remove ${b}`,disabled:l.length<=(t.minItems??0),onClick:()=>p(g=>g.splice(m,1))})]}),(0,he.jsx)(MC,{...n,path:h,field:{...d,label:d.label||b},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,he.jsxs)(yo,{...qt("secondary","compact"),onClick:()=>p(u=>u.push(i(d))),children:[(0,he.jsx)(yo.Icon,{icon:Ap})," Add"]})]})}function MC({path:e,field:t,value:o,required:n,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:l,activePath:d}=i,p=t.label||e,f={label:p,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,he.jsx)(Ute,{...i,path:e,field:t,value:o});case"object":return(0,he.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":p,children:Object.entries(t.fields??{}).map(([u,m])=>(0,he.jsx)(MC,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:o?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,he.jsx)(uR,{label:p,checked:!!o,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(b=>({label:b,value:b})),m=n?u:[{label:"Not set",value:null},...u],h=Pi(o)||(n?t.options?.[0]:null)||null;return(0,he.jsx)(R3,{...f,items:m,value:m.find(b=>b.value===h)??null,onValueChange:b=>s(e,b?.value??void 0)})}case"media":return(0,he.jsxs)("div",{className:"sp-ui-content-media",children:[l({value:Pi(o),label:p,onSelect:u=>s(e,u)}),(0,he.jsx)(tu,{...f,label:`${p} address`,value:Pi(o),onValueChange:u=>s(e,u)})]});case"number":return(0,he.jsx)(tu,{...f,type:"number",value:Pi(o),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,he.jsx)(tu,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:Pi(o),onValueChange:u=>s(e,u)});default:return(0,he.jsx)(fR,{...f,rows:1,value:Pi(o),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function Wte({keys:e,label:t,values:o,onChange:n,activePath:r}){let i=(0,Po.useId)();return(0,he.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,he.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,he.jsx)(Zn,{role:"group","aria-labelledby":i,children:(0,he.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,l)=>(0,he.jsx)("textarea",{rows:1,value:Pi(o[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${l+1} of ${e.length}`,onChange:d=>n(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function $te({keys:e,fields:t,values:o,required:n,...r}){let i=e.filter(l=>t[l]?.kind==="text"&&!/ alt$/i.test(t[l]?.label??"")),s=i.length>1;return(0,he.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,he.jsx)(Wte,{...r,keys:i,values:o,label:t[i[0]]?.label??"Text"}),e.filter(l=>t[l]&&!(s&&i.includes(l))).map(l=>(0,he.jsx)(MC,{...r,path:l,field:t[l],value:o[l],required:n?.includes(l)},l))]})}function Gte(e,t){let o=[];for(let n of e){let r=!1;for(let i of n){let s=t[i]?.shared,l=o.at(-1);l&&l.shared?.name===s?.name?r?l.lines.at(-1).push(i):l.lines.push([i]):o.push({shared:s,lines:[[i]]}),r=!0}}return o}function qte({shared:e,actions:t,children:o}){let n=(0,Po.useId)(),{where:r,pages:i}=e.all??e;return(0,he.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":n,children:[(0,he.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,he.jsx)(qe,{icon:rb,size:20}),(0,he.jsx)("h3",{id:n,children:e.name}),t,i.length>1?(0,he.jsxs)("details",{children:[(0,he.jsx)("summary",{children:r}),(0,he.jsx)("ul",{children:i.map(s=>(0,he.jsx)("li",{children:s},s))})]}):(0,he.jsx)("p",{children:r})]}),o]})}function dj({fields:e,sections:t,required:o,values:n,held:r,active:i,onChange:s,onReveal:l,createItem:d,renderMedia:p,renderShared:f}){let u=(0,Po.useMemo)(()=>{let E=(t??[]).map(j=>j.map(D=>D.filter(O=>e[O])).filter(D=>D.length)).filter(j=>j.length),I=new Set(E.flat(2)),A=Object.keys(e).filter(j=>!I.has(j)).map(j=>[j]);return A.length?[...E,A]:E},[e,t]),[m,h]=(0,Po.useState)(null),[b,v]=(0,Po.useState)(""),g=(0,Po.useRef)(null),x=(0,Po.useRef)(null),y=u.length<2,R=y?0:m;(0,Po.useEffect)(()=>{i?.path===null&&h(null);let E=i?.path;if(!E)return;let I=u.findIndex(A=>A.flat().includes(zte(E)));I>=0&&h(I)},[i,u]),(0,Po.useEffect)(()=>{i&&g.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,Po.useEffect)(()=>{x.current&&(g.current?.querySelector(x.current)?.focus(),x.current=null)},[R]);let w=r?.map(E=>(0,he.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",E," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},E));if(!u.length)return w?.length?(0,he.jsx)("div",{className:"sp-ui-content",children:w}):null;let _={onChange:s,createItem:d,renderMedia:p,activePath:i?.path??void 0},C=(0,he.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function k(E){h(E),l?.(u[E].flat())}if(R===null||!u[R]){let E=b.trim().toLowerCase(),I=u.map((A,j)=>({index:j,shared:A.flat().every(D=>e[D]?.shared)&&A.flat().some(D=>!e[D].shared.alone),...lj(A,e,n,j)})).filter(A=>A.search.includes(E));return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[w,C,u.length>8&&(0,he.jsx)(Eb,{"aria-label":"Search page content",placeholder:"Search",value:b,onValueChange:v}),(0,he.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:I.map(A=>(0,he.jsx)("li",{children:(0,he.jsxs)("button",{type:"button","data-section":A.index,onClick:()=>{x.current="h2",k(A.index)},children:[(0,he.jsx)("span",{children:A.title}),A.shared&&(0,he.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,he.jsx)(qe,{icon:rb,size:20})}),A.summary&&(0,he.jsx)("small",{children:A.summary})]})},A.index))}),!I.length&&(0,he.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[R];return(0,he.jsxs)("div",{ref:g,className:"sp-ui-content",children:[w,C,!y&&(0,he.jsxs)("div",{className:"sp-ui-content-head",children:[(0,he.jsx)(je,{...qt("ghost","compact"),icon:fa,label:"All sections",onClick:()=>{x.current=`[data-section="${R}"]`,h(null)}}),(0,he.jsx)("h2",{tabIndex:-1,children:lj(T,e,n,R).title}),(0,he.jsx)(je,{...qt("ghost","compact"),icon:zc,label:"Previous section",disabled:R===0,onClick:()=>k(R-1)}),(0,he.jsx)(je,{...qt("ghost","compact"),icon:jc,label:"Next section",disabled:R===u.length-1,onClick:()=>k(R+1)})]}),(0,he.jsx)("div",{className:"sp-ui-content-fields",children:Gte(T,e).map(E=>{let I=E.lines.map(A=>(0,he.jsx)($te,{..._,keys:A,fields:e,values:n,required:o},A[0]));return E.shared?(0,he.jsx)(qte,{shared:E.shared,actions:f?.(E.shared),children:I},E.lines[0][0]):I})},R)]})}var he,Po,zte,Pi,pj=c(()=>{"use strict";he=a(S(),1);vt();Xe();Po=a(M(),1);nr();zte=e=>e.split(".")[0],Pi=e=>typeof e=="string"||typeof e=="number"?String(e):""});var OC,Eu,hx=c(()=>{"use strict";OC=a(S(),1),Eu=a(M(),1);nr();Ps();Ei();TC();AC();Ha();Is()});var DC=c(()=>{"use strict";Ei()});var LC,Tu,YHe,mj=c(()=>{"use strict";LC=a(S(),1),Tu=a(M(),1);nr();DC();Ps();Ei();Ha();Is();YHe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var VC,noe,FC=c(()=>{"use strict";VC=a(S(),1),noe=a(M(),1);Ps();Ei();hx();nr();DC();Ha();Is()});var HC,bx,gj=c(()=>{"use strict";HC=a(S(),1),bx=a(M(),1);nr();Ps();Ei();hx();FC();Ha();Is()});var hj,bj=c(()=>{"use strict";hj=a(S(),1);nr();Is()});var xj,yj=c(()=>{"use strict";xj=a(S(),1);nr()});var wj=c(()=>{"use strict";Ei();Ps();Ha();nr();AC();pj();hx();mj();gj();FC();bj();yj()});var As=Je((VBe,vj)=>{"use strict";vj.exports=window.wp.blockEditor});import{unlock as roe}from"@spacepress-admin/admin-toolkit";function kj({postId:e,current:t}){let o=(0,Iu.useSelect)(r=>{let i=r(BC.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:n}=roe((0,Iu.useDispatch)(BC.store));return(0,Bo.jsx)(Nn.DropdownMenu,{icon:k0,label:(0,wo.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,Bo.jsx)(Nn.MenuGroup,{label:(0,wo.sprintf)((0,wo.__)("Current build %s","spacepress-admin"),t),children:(0,Bo.jsx)(Tj,{path:ioe(e),infoOf:Cj,isDisabled:()=>o,onChoose:({id:i})=>{r(),n(i)}})})})}function Ej({id:e,name:t}){let{createInfoNotice:o}=(0,Iu.useDispatch)(Rj.store),n=i=>!_j(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(_j(i))),o((0,wo.sprintf)((0,wo.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,Bo.jsx)(Nn.DropdownMenu,{icon:n0,label:(0,wo.sprintf)((0,wo.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,Bo.jsx)(Nn.MenuGroup,{label:(0,wo.__)("Bring back text from","spacepress-admin"),children:(0,Bo.jsx)(Tj,{path:soe(e),isDisabled:n,infoOf:s=>n(s)?(0,wo.__)("Made for earlier code","spacepress-admin"):s.versionId?Cj(s):void 0,onChoose:s=>{i(),r(s)}})})})}function Tj({path:e,infoOf:t,isDisabled:o,onChoose:n}){let[r,i]=(0,Pu.useState)(null),[s,l]=(0,Pu.useState)(!1);return(0,Pu.useEffect)(()=>{let d=new AbortController;return(0,Sj.default)({path:e,signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?i(p):l(!0))}).catch(()=>{d.signal.aborted||l(!0)}),()=>d.abort()},[e]),s?(0,Bo.jsx)(Nn.MenuItem,{disabled:!0,children:(0,wo.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,Bo.jsx)(Bo.Fragment,{children:r.map(d=>(0,Bo.jsx)(Nn.MenuItem,{disabled:o(d),info:t(d),onClick:()=>n(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,Bo.jsx)(Nn.MenuItem,{disabled:!0,children:(0,wo.__)("No saved revisions yet.","spacepress-admin")}):(0,Bo.jsx)(Nn.Spinner,{})}var Pu,Sj,Nn,Iu,BC,wo,Rj,Bo,Cj,ioe,soe,_j,jC=c(()=>{"use strict";Pu=a(M(),1),Sj=a(Qr(),1),Nn=a(bt(),1),Iu=a(Ne(),1),BC=a(or(),1),wo=a(Oe(),1);Xe();Rj=a(Ea(),1),Bo=a(S(),1),Cj=({versionId:e})=>e?(0,wo.sprintf)((0,wo.__)("Build %s","spacepress-admin"),e):(0,wo.__)("Build unknown","spacepress-admin"),ioe=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",soe=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",_j=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var yx,zC,xx,Pj,Ij,rr,aoe,coe,Aj=c(()=>{"use strict";wj();yx=a(As(),1),zC=a(vu(),1),xx=a(Oe(),1),Pj=a(Ne(),1),Ij=a(or(),1);vt();jC();rr=a(S(),1),aoe=({value:e,onSelect:t})=>(0,rr.jsxs)(rr.Fragment,{children:[e&&(0,rr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,rr.jsx)(yx.MediaUploadCheck,{children:(0,rr.jsx)(yx.MediaUpload,{allowedTypes:["image"],onSelect:o=>t(o.url),render:({open:o})=>(0,rr.jsx)(yo,{...qt("secondary","compact"),onClick:o,children:e?(0,xx.__)("Replace image","spacepress-admin"):(0,xx.__)("Choose image","spacepress-admin")})})})]}),coe=({id:e,name:t})=>e?(0,rr.jsx)(Ej,{id:e,name:t},e):null;(0,zC.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,Pj.select)(Ij.store).getCurrentPostType()==="sp_tsx_page"?(0,xx.__)("Content","spacepress-admin"):e);(0,zC.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,rr.jsx)(dj,{...t,renderMedia:aoe,renderShared:coe}))});function Nj(e,t){for(let o of["fill","stroke"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n==="none"?"none":"currentColor")}for(let o of["stroke-width","stroke-linecap","stroke-linejoin"]){let n=e.getAttribute(o);n&&t.setAttribute(o,n)}}function loe(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill","currentColor"),Nj(t,n);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),Nj(r,i),n.append(i)}return n}function wx(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function Lj(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return loe(e,o);if(!Dj.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let l=wx(o.getAttribute("src"));if(!l&&!o.hasAttribute("data-sp-image-field"))return null;l?r.setAttribute("src",l):r.hidden=!0;for(let d of["alt","width","height"]){let p=o.getAttribute(d);p&&r.setAttribute(d,p)}}let i=n==="a"&&o.getAttribute("href");i&&(r.dataset.spHref=i),n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=o.getAttribute("data-sp-image-field");s&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=s,n==="div"&&(r.hidden=!0));for(let l of Array.from(o.childNodes)){let d=Lj(e,l);d&&r.append(d)}return r}function Vj(e){return Array.from(e.attributes).filter(({name:t})=>doe.test(t))}function Mj(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:f}of Vj(d))p==="class"?d.classList.forEach(u=>n.add(u)):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,f);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spNested="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spNested}}function UC(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function Oj(e,t,o){let n=null,r;function i(){if(n&&e.contains(n))return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function WC(e,t,o){let n=e.ownerDocument,r=e.contains(n.activeElement)?n.activeElement:null,i=n.getSelection(),{anchorNode:s,anchorOffset:l=0,focusNode:d,focusOffset:p=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,o):t.insertBefore(e,o),r&&n.hasFocus()&&n.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,l,d,p)}function poe(e,t){let{removeChild:o,insertBefore:n}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):o.call(this,r)},e.insertBefore=function(r,i){return n.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function uoe(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,f){for(let u of Array.from(p.childNodes))if(u===r[0])f.append(s);else if(l.has(u)){let m=u,h=e.createElement(Dj.has(m.localName)?m.localName:"div");for(let{name:b,value:v}of Vj(m))h.setAttribute(b,v);f.append(h),d(m,h)}else if(!o){let m=Lj(e,u);m&&f.append(m)}}return d(n.content,i),{root:i,page:s}}function foe(e,t,o,n){let r=e.ownerDocument,i=uoe(r,t,o);if(!i)return;let{root:s,page:l}=i,d=[l],p=s.querySelectorAll("h1[data-sp-title]"),f=p.length===1?p[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):l.before(u),d.push(u);let m=UC(u,s),h=UC(l,s),b=[];if(n)for(let w of s.querySelectorAll("[data-sp-image-field]")){let _=w.dataset.spImageField;if(!_||!Object.hasOwn(n.fields,_))continue;let C=r.createElement("span");C.style.display="contents",w.replaceWith(C),b.push({target:C,field:_,kind:n.fields[_],original:{src:w.getAttribute("src"),alt:w.getAttribute("alt")??"",className:w.className}}),d.push(C)}let v=new Set([s]);for(let w of d){v.add(w);for(let _ of UC(w,s))v.add(_)}for(let w of v)if(!d.includes(w))for(let _ of Array.from(w.children))v.has(_)||_.setAttribute("inert",""),_!==l&&_.setAttribute(_.contains(l)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let g=new Map,x=poe(e,g);function y(w,_,C){return Oj(e,w,k=>{let T=r.createComment("");k.before(T),g.set(k,T),_===l?WC(k,l,null):WC(k,_.parentNode,_);let E=Mj(k,C.slice(-1));return()=>{E(),g.delete(k),e.contains(k)&&WC(k,e,T),T.remove()}})}let R=[y(".is-root-container",l,h),y(".editor-visual-editor__post-title-wrapper",u,m)];return f&&R.push(Oj(e,".editor-visual-editor__post-title-wrapper > h1",w=>Mj(w,[f],!1))),n&&n.mount(b),()=>{R.forEach(w=>w()),x(),s.remove()}}function goe(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function boe(e){let t=[];for(let{sheet:o}of e.querySelectorAll(hoe))!o||o.disabled||(o.disabled=!0,t.push(o));return()=>{for(let o of t)o.disabled=!1}}function vx(e,t,o,n=!1,r){let i=$C(e,o);return i?.render(t,n,r),i?.dispose}function $C(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(x,y=!1,R){i=()=>{n?.();let w=x?foe(e,x,y,R):void 0,_=goe(o);n=()=>{_(),w?.()}},d()}let l=!1;function d(){r||l||(i?.(),i=void 0)}function p(){r--,d()}function f(x){l=x.type==="compositionstart",l||setTimeout(d)}o.addEventListener("compositionstart",f),o.addEventListener("compositionend",f);let u=o.createElement("style");u.textContent=moe+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),o.head.append(u);let m,h=t.map(x=>{let y=o.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=boe(o),p()},y.onerror=p,o.head.append(y),y}),b=t.length>0&&!e.classList.contains("spacepress-app");b&&e.classList.add("spacepress-app");function v(){o.removeEventListener("compositionstart",f),o.removeEventListener("compositionend",f),i=void 0,n?.(),u.remove(),m?.(),b&&e.classList.remove("spacepress-app");for(let x of h)x.onload=x.onerror=null,x.remove()}function g(x,y){return x===e&&y.length===t.length&&y.every((R,w)=>R===t[w])}return{matches:g,render:s,dispose:v}}function _x(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var Dj,doe,moe,hoe,Sx=c(()=>{"use strict";Dj=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));doe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;moe=`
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
`;hoe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function qC(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Au(e){return qC(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function xoe(e){return qC(e)?Au({...Au(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function Hj({postType:e,postId:t,slot:o,interact:n}){let r=(0,Ex.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:f,writable:u,loaded:m}=(0,Ex.useSelect)(g=>{let x=g(Rx.store),y=x.getEntityRecord("postType",e,t),R=x.getEntityRecordEdits("postType",e,t)?.meta,w=y&&"meta"in y&&qC(y.meta)?y.meta:void 0,_=R&&Object.hasOwn(R,i)?R[i]:w?.[i],C=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!w,value:_,attachment:C,writable:!!w&&Object.hasOwn(w,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=m?s==="media"?xoe(f):Au(p):Au(d),b=wx(h.src),v=b&&(0,kx.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!u||n?(0,GC.createPortal)(v,l):(0,kx.jsx)(RC,{allowedTypes:["image"],render:({open:g})=>(0,GC.createPortal)((0,kx.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:g,"aria-label":b?(0,Cx.__)("Replace image","spacepress-admin"):(0,Cx.__)("Add image","spacepress-admin"),children:v||(0,Cx.__)("Add image","spacepress-admin")}),l),onSelect:g=>{let x=Array.isArray(g)?g[0]:g;if(!x||x.media_type!=="image"||!wx(x.url))return;let y=r.select(Fj.store),R=r.select(Rx.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=R.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=Au(x.media_details),k=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(Rx.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:k}})}})}var GC,Ex,Rx,Fj,Cx,kx,Bj=c(()=>{"use strict";GC=a(ye(),1),Ex=a(Ne(),1),Rx=a(Lt(),1),Fj=a(or(),1),Cx=a(Oe(),1);fx();Sx();kx=a(S(),1)});import{speak as Uj}from"@wordpress/a11y";function YC(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function jj(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!YC(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function yoe({target:e,source:t,position:o,finish:n}){let r=(0,Mn.useSelect)(Ur.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,Mn.useDispatch)(Ur.store),{setIsInserterOpened:p}=(0,Mn.useDispatch)(Tx.store),f=(0,Mn.useSelect)(v=>jj(v(Ur.store),e,t,o),[e,t,o]);if(!f)return null;function u(){let v=jj(r,e,t,o);v&&(n(),t?(l([t],r.getBlockRootClientId(t),v.root,v.index),d(t),Uj((0,Zt.__)("Block moved.","spacepress-admin"))):p({rootClientId:v.root,insertionIndex:v.index}))}let m=()=>void s(f.root,f.marker),h=()=>void i(),b={before:t?(0,Zt.__)("Move before","spacepress-admin"):(0,Zt.__)("Insert before","spacepress-admin"),inside:t?(0,Zt.__)("Move inside","spacepress-admin"):(0,Zt.__)("Insert inside","spacepress-admin"),after:t?(0,Zt.__)("Move after","spacepress-admin"):(0,Zt.__)("Insert after","spacepress-admin")};return(0,io.jsx)(ir.MenuItem,{icon:{before:zc,inside:j0,after:jc}[o],onFocus:m,onBlur:h,onMouseEnter:m,onMouseLeave:h,onClick:u,children:b[o]})}function zj({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,Mn.useDispatch)(Ur.store),i=(0,Mn.useSelect)(d=>d(Ur.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Pl.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,io.jsxs)(ir.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Zt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,io.jsx)(Ur.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function Wj(){let[e,t]=(0,Pl.useState)(null),[o,n]=(0,Pl.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Mn.useDispatch)(Ur.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,Mn.useDispatch)(Tx.store),d=(0,Mn.useSelect)(x=>x(Tx.store).isInserterOpened(),[]),{target:p,parent:f,children:u,canMove:m,validSource:h}=(0,Mn.useSelect)(x=>{let y=x(Ur.store),R=y.getSelectedBlockClientId(),w=C=>y.getBlockEditingMode(C)!=="disabled",_=R&&w(R)?R:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(w),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&YC(y,_),validSource:!e||YC(y,e)}},[e,o]);(0,Pl.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function v(){t(null),b()}function g(x){b(),r(x)}return(0,io.jsx)(ir.DropdownMenu,{label:e?(0,Zt.__)("Place block","spacepress-admin"):(0,Zt.__)("Block placement","spacepress-admin"),text:e?(0,Zt.__)("Place","spacepress-admin"):void 0,icon:Dh,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,io.jsxs)(io.Fragment,{children:[p&&p!==e&&(0,io.jsxs)(ir.MenuGroup,{children:[["before","inside","after"].map(x=>(0,io.jsx)(yoe,{target:p,source:e,position:x,finish:v},x)),!e&&m&&(0,io.jsx)(ir.MenuItem,{icon:Dh,info:(0,Zt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),Uj((0,Zt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Zt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,io.jsx)(ir.MenuItem,{onClick:()=>{v(),r(e)},children:(0,Zt.__)("Cancel move","spacepress-admin")}),(0,io.jsxs)(ir.MenuGroup,{label:(0,Zt.__)("Select","spacepress-admin"),children:[f&&(0,io.jsx)(zj,{id:f,choose:g}),u?.map((x,y)=>(0,io.jsx)(zj,{id:x,index:y,choose:g},x)),(0,io.jsx)(ir.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Zt.__)("Open List View","spacepress-admin")})]})]})})}var Pl,Ur,ir,Mn,Tx,Zt,io,$j=c(()=>{"use strict";Pl=a(M(),1),Ur=a(As(),1),ir=a(bt(),1),Mn=a(Ne(),1),Tx=a(or(),1),Zt=a(Oe(),1);Xe();io=a(S(),1)});var Px=Je((ZBe,Gj)=>{"use strict";Gj.exports=window.wp.blocks});function woe(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function qj({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,Il.useState)(null),[s,l]=(0,Il.useState)(null),d=(0,Al.useSelect)(Ix.store),{selectBlock:p,duplicateBlocks:f,mergeBlocks:u}=(0,Al.useDispatch)(Ix.store),{setIsListViewOpened:m}=(0,Al.useDispatch)(KC.store),{order:h,current:b,multiple:v,canDuplicate:g,listOpen:x}=(0,Al.useSelect)(w=>{let _=w(Ix.store),C=_.getBlockOrder(),k=_.getSelectedBlockClientId(),E=[k&&_.getBlockHierarchyRootClientId(k),s,C[o??0],C[0]].find(A=>A!=null&&C.includes(A)),I=E&&_.getBlockName(E);return{order:C,current:E,multiple:_.hasMultiSelection(),canDuplicate:I&&_.getBlockEditingMode(E)==="default"&&(0,Ax.hasBlockSupport)(I,"multiple",!0)&&_.canInsertBlockType(I,""),listOpen:w(KC.store).isListViewOpened()}},[s,o]),y=(r??t)&&!v;if((0,Il.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,Il.useLayoutEffect)(()=>{if(!y||!b)return;let w=e.ownerDocument,_=w.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),w.head.append(_),e.dataset.spFocus=t?"deck":"section";let k=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let E=T.key==="Backspace",I=E?-1:1;if(!d.getAdjacentBlockClientId(b,I))return;let A=woe(w,E);if(!A||A!==b&&d.getBlockRootClientId(A)!==b)return;let j=A!==b&&d.getAdjacentBlockClientId(A,I);if(j&&E)return;T.preventDefault();let D=d.getBlockName(A);j&&D&&d.canRemoveBlock(A)&&d.canRemoveBlock(j)&&(0,Ax.getBlockType)(D)?.merge&&u(A,j)};return e.addEventListener("keydown",k,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",k,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,u]),!b||h.length<2&&!y&&!t)return null;let R=h.indexOf(b);return(0,On.jsxs)("div",{className:"spacepress-section-focus",children:[(0,On.jsx)(je,{variant:"minimal",tone:"neutral",icon:F0,label:t?(0,Wr.__)("Focus slide","spacepress-admin"):(0,Wr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:v,onClick:()=>i(!y)}),y&&(0,On.jsxs)(On.Fragment,{children:[(0,On.jsx)(je,{variant:"minimal",tone:"neutral",icon:fa,label:t?(0,Wr.__)("Previous slide","spacepress-admin"):(0,Wr.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void p(h[R-1],null)}),(0,On.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Wr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,On.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",h.length]})}),(0,On.jsx)(je,{variant:"minimal",tone:"neutral",icon:cp,label:t?(0,Wr.__)("Next slide","spacepress-admin"):(0,Wr.__)("Next section","spacepress-admin"),disabled:R===h.length-1,onClick:()=>void p(h[R+1],null)}),n&&g&&(0,On.jsx)(je,{variant:"minimal",tone:"neutral",icon:f_,label:t?(0,Wr.__)("Duplicate slide","spacepress-admin"):(0,Wr.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([b])})]})]})}var Il,Ix,Ax,Al,KC,Wr,On,Yj=c(()=>{"use strict";Il=a(M(),1),Ix=a(As(),1),Ax=a(Px(),1),Al=a(Ne(),1),KC=a(or(),1),Wr=a(Oe(),1);Xe();vt();On=a(S(),1)});var Nx=Je((tje,Kj)=>{"use strict";Kj.exports=window.wp.preferences});function Dx(e){return(0,Ox.useSelect)(t=>!!t(XC.store).get(Ml,e),[e])}function Jj(e,t,o,n){let[r,i]=(0,Ai.useState)("design"),[s,l]=(0,Ai.useState)(!1);(0,Ai.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),l(m==="interact")}(0,Ai.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),(0,Ai.useLayoutEffect)(()=>{if(!e||n)return;let m=e.ownerDocument.createElement("style");return m.textContent=voe,e.ownerDocument.head.append(m),()=>m.remove()},[e,n]);let u=Dx("markFields");return(0,Ai.useLayoutEffect)(()=>{e&&!n&&e.toggleAttribute("data-sp-mark-fields",u&&p==="content")},[e,n,u,p]),{mode:p,fixed:d,choose:f,exit:()=>l(!1)}}function Qj({mode:e,choose:t}){let o={content:{icon:M_,title:(0,Ii.__)("Content","spacepress-admin"),info:(0,Ii.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:cs,title:(0,Ii.__)("Design","spacepress-admin"),info:(0,Ii.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:p_,title:(0,Ii.__)("Interact","spacepress-admin"),info:(0,Ii.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Nl.jsx)(Ns.DropdownMenu,{label:(0,Ii.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:ui,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,Nl.jsx)(Ns.MenuGroup,{children:["content","design","interact"].map(r=>(0,Nl.jsx)(Ns.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function ez({body:e,exit:t}){return(0,Ai.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,Nl.jsx)("div",{className:"spacepress-interact-exit",children:(0,Nl.jsx)(Ns.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,Ii.__)("Back to editing","spacepress-admin")})})}var Ai,Ns,Ii,Ox,XC,Nl,Ml,Ba,Xj,Zj,Mx,voe,ZC=c(()=>{"use strict";Ai=a(M(),1),Ns=a(bt(),1),Ii=a(Oe(),1);Xe();Ox=a(Ne(),1),XC=a(Nx(),1),Nl=a(S(),1),Ml="spacepress-admin";(0,Ox.dispatch)(XC.store).setDefaults(Ml,{markFields:!0,pageStyles:!0});Ba=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",Xj="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",Zj="[data-sp-shared][data-sp-shared]",Mx=":not(:focus-visible, :hover, [data-sp-revealed])",voe=`
	${Ba} [data-sp-edit] { cursor: text }
	${Ba} :is([data-sp-edit], [data-sp-edit-media], ${Xj}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Ba} :is([data-sp-edit], [data-sp-edit-media])${Mx},
	body[data-sp-mark-fields] ${Ba} ${Xj}${Mx} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Ba} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Mx} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Ba} ${Zj}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Ba} ${Zj}${Mx} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function JC(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function rz(e,t){return t.isValid&&JC(e,t.clientId)&&(0,jo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>rz(e,o))}function tz(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>JC(e,i)))return{};let n=new Set(t.filter(i=>(0,jo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,jo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&rz(e,s)&&e.getBlockParents(i).every(l=>JC(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function oz(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,jo.createBlock)(e,n)}function iz(e){let[t,o]=(0,ja.useState)(!1),[n]=(0,ja.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Yt.jsxs)(Yt.Fragment,{children:[(0,Yt.jsx)(je,{variant:"minimal",tone:"neutral",icon:$c,label:(0,Ni.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Yt.jsx)(_oe,{names:n,...e,close:()=>o(!1)})]}):null}function _oe({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,ja.useState)(""),[s,l]=(0,ja.useState)(),d=(0,Nu.useSelect)(Ol.store),{insertBlocks:p}=(0,Nu.useDispatch)(Ol.store),f=(0,Nu.useSelect)(g=>tz(g(Ol.store),e),[e]),u=Object.entries(f).flatMap(([g,x])=>{let y=(0,jo.getBlockType)(g);if(!y)return[];let R=x&&(jo.getBlockLabel??jo.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),w=y.title;return[w,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:g,title:w,label:R,block:x}]:[]}),m=u.find(g=>g.name===s)??u[0],h=(0,ja.useMemo)(()=>m&&oz(m.name,m.block),[m?.name,m?.block]),b=(0,nz.useRefEffect)(g=>_x(g,".block-editor-block-preview__content iframe",x=>vx(x,t,o,!0)),[t,o]);function v(){let g=tz(d,e);if(!m||!Object.hasOwn(g,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),R=oz(m.name,g[m.name]);n(),p([(0,jo.cloneSanitizedBlock)(R)],x,y,!0,null)}return(0,Yt.jsx)(Dl.Modal,{title:(0,Ni.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Yt.jsxs)("div",{className:"spacepress-components",children:[(0,Yt.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Yt.jsx)(Dl.SearchControl,{label:(0,Ni.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Yt.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:g,title:x,label:y})=>(0,Yt.jsxs)("button",{type:"button","aria-pressed":m.name===g,onClick:()=>l(g),children:[x,y&&y!==x&&(0,Yt.jsx)("span",{children:y})]},g))})]}),h?(0,Yt.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Yt.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Yt.jsx)(Ol.BlockPreview,{blocks:h},m.name)}),(0,Yt.jsx)(Dl.Button,{variant:"primary",onClick:v,children:(0,Ni.sprintf)((0,Ni.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,Yt.jsx)("p",{role:"status",children:r?(0,Ni.__)("No matching components.","spacepress-admin"):(0,Ni.__)("No components can be inserted here.","spacepress-admin")})]})})}var ja,Ol,jo,nz,Dl,Nu,Ni,Yt,sz=c(()=>{"use strict";ja=a(M(),1),Ol=a(As(),1),jo=a(Px(),1),nz=a(Cn(),1);Sx();Dl=a(bt(),1),Nu=a(Ne(),1),Ni=a(Oe(),1);Xe();vt();Yt=a(S(),1)});import{errorMessage as Soe}from"@spacepress-admin/admin-toolkit";function cz({postId:e,postType:t}){let[o,n]=(0,za.useState)(!1);return t!=="page"?null:(0,Jt.jsxs)(Jt.Fragment,{children:[(0,Jt.jsx)(je,{variant:"minimal",tone:"neutral",icon:pp,label:(0,Dn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Jt.jsx)(Roe,{postId:e,close:()=>n(!1)},e)]})}function Roe({postId:e,close:t}){let[o,n]=(0,za.useState)(""),[r,i]=(0,za.useState)(""),[s,l]=(0,za.useState)(!1),[d,p]=(0,za.useState)(""),[f,u]=(0,za.useState)("");async function m(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,az.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});u(h.edit)}catch(h){p(Soe(h,(0,Dn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Jt.jsx)($r.Modal,{title:f?(0,Dn.__)("Draft created","spacepress-admin"):(0,Dn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,Jt.jsxs)(Jt.Fragment,{children:[(0,Jt.jsx)("p",{children:(0,Dn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Jt.jsx)($r.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Dn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Jt.jsxs)("form",{onSubmit:h=>{h.preventDefault(),m()},children:[(0,Jt.jsx)("p",{children:(0,Dn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Jt.jsx)($r.Notice,{status:"error",isDismissible:!1,children:d}),(0,Jt.jsx)($r.TextControl,{label:(0,Dn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Jt.jsx)($r.TextControl,{label:(0,Dn.__)("Slug","spacepress-admin"),disabled:s,help:(0,Dn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Jt.jsx)($r.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,Dn.__)("Create draft","spacepress-admin")})]})})}var za,az,$r,Dn,Jt,lz=c(()=>{"use strict";za=a(M(),1),az=a(Qr(),1),$r=a(bt(),1);Xe();Dn=a(Oe(),1);vt();Jt=a(S(),1)});import{useNavigate as Coe}from"@wordpress/route";import{errorMessage as koe}from"@spacepress-admin/admin-toolkit";function uz({close:e}){let t=(0,Ll.useRegistry)(),o=Coe(),{clearEntityRecordEdits:n}=(0,Ll.useDispatch)(Fx.store),r=(0,Ll.useSelect)(b=>b(Fx.store).__experimentalGetDirtyEntityRecords(),[]),i=r.flatMap(({kind:b,name:v,key:g,title:x})=>b==="postType"&&g!==void 0&&Object.hasOwn(dz,v)?[{name:v,key:g,title:x||(0,Ln.__)("(no title)","spacepress-admin")}]:[]),s=r.length-i.length,[l,d]=(0,Lx.useState)(""),[p,f]=(0,Lx.useState)(!1),[u,m]=(0,Lx.useState)("");async function h(){if(!(p||!i.length)){f(!0),m("");try{let b=t.select(Fx.store),{id:v}=await(0,Vx.default)({path:pz,method:"POST",data:{title:l.trim()}});for(let{name:g,key:x}of i){let y=b.getEntityRecordNonTransientEdits("postType",g,x),{content:R}=y,w=typeof R=="function"?{...y,content:R(b.getEditedEntityRecord("postType",g,x))}:y;await(0,Vx.default)({path:`/wp/v2/${dz[g]}/${x}`,method:"POST",data:{...w,sp_review:v}})}await(0,Vx.default)({path:`${pz}/${v}/seal`,method:"POST",data:{count:i.length}}),t.batch(()=>{for(let{name:g,key:x}of i)Ci.delete(g+"/"+x),n("postType",g,x)}),e(),await new Promise(g=>setTimeout(g)),await o({to:"/reviews/"+v})}catch(b){m(koe(b,(0,Ln.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,sr.jsx)(Ms.Modal,{title:(0,Ln.__)("Share for review","spacepress-admin"),onRequestClose:()=>{p||e()},isDismissible:!p,children:(0,sr.jsxs)("form",{className:"spacepress-share-review",onSubmit:b=>{b.preventDefault(),h()},children:[(0,sr.jsx)("p",{children:(0,Ln.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,sr.jsx)("ul",{children:i.map(b=>(0,sr.jsx)("li",{children:b.title},b.name+b.key))}),s>0&&(0,sr.jsx)("p",{children:(0,Ln.sprintf)((0,Ln._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",s,"spacepress-admin"),s)}),u&&(0,sr.jsx)(Ms.Notice,{status:"error",isDismissible:!1,children:u}),(0,sr.jsx)(Ms.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,Ln.__)("Name","spacepress-admin"),value:l,onChange:d,placeholder:(0,Ln.__)("June programme","spacepress-admin"),disabled:p}),(0,sr.jsx)(Ms.Button,{type:"submit",variant:"primary",isBusy:p,disabled:p||!i.length,children:(0,Ln.__)("Share","spacepress-admin")})]})})}var Lx,Vx,Ms,Fx,Ll,Ln,sr,dz,pz,fz=c(()=>{"use strict";Lx=a(M(),1),Vx=a(Qr(),1),Ms=a(bt(),1),Fx=a(Lt(),1),Ll=a(Ne(),1),Ln=a(Oe(),1);ki();sr=a(S(),1),dz={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},pz="/spacepress-admin/v1/reviews"});import{useNavigate as Eoe}from"@wordpress/route";function Hx(){return(0,tt.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,Io.__)("Unsaved changes","spacepress-admin")})}function Mu({path:e,status:t}){return e!==null?e:t==="future"?(0,Io.__)("Scheduled","spacepress-admin"):(0,Io.__)("Draft","spacepress-admin")}function Poe({close:e}){let t=Eoe(),[o,n]=(0,Gr.useState)([]);return(0,Gr.useEffect)(()=>{let r=new AbortController;return(0,mz.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&n(i)},()=>{}),()=>r.abort()},[]),o.length?(0,tt.jsx)(so.MenuGroup,{label:(0,Io.__)("Shared for review","spacepress-admin"),children:o.map(({id:r,title:i,author:s})=>(0,tt.jsx)(so.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}function Ioe({switcher:e,close:t,children:o}){let{pages:n,key:r,unsaved:i,open:s,more:l,loading:d,loadMore:p,search:f}=e,[u,m]=(0,Gr.useState)(""),[h]=(0,Gr.useState)(l||n.length>Toe),b=(0,Gr.useRef)(f);b.current=f,(0,Gr.useEffect)(()=>()=>b.current(""),[]);let v=u.trim().toLowerCase(),g=n.filter(x=>`${x.title} ${x.path??""}`.toLowerCase().includes(v));return(0,tt.jsxs)(tt.Fragment,{children:[h&&(0,tt.jsx)(so.SearchControl,{__nextHasNoMarginBottom:!0,label:(0,Io.__)("Search pages","spacepress-admin"),value:u,onChange:x=>{m(x),f(x.trim())}}),(0,tt.jsxs)(so.NavigableMenu,{role:"menu","aria-label":(0,Io.__)("Pages","spacepress-admin"),className:"components-dropdown-menu__menu spacepress-page-switcher__list",children:[o,(0,tt.jsx)(so.MenuGroup,{children:g.map(x=>(0,tt.jsx)(so.MenuItem,{role:"menuitemradio",isSelected:x.key===r,info:Mu(x),suffix:i.has(x.key)&&(0,tt.jsx)(Hx,{}),onClick:()=>{t(),s(x)},children:x.title},x.key))}),(0,tt.jsx)(Poe,{close:t})]}),l&&(0,tt.jsx)(so.Button,{variant:"tertiary",isBusy:d,onClick:p,children:(0,Io.__)("Show more pages","spacepress-admin")}),g.length===0&&!d&&(0,tt.jsx)("p",{role:"status",children:(0,Io.__)("No matching pages.","spacepress-admin")})]})}function hz({switcher:e,preview:t}){let{canvas:o}=Cl(),{pages:n,unsaved:r,key:i,opening:s}=e,[l,d]=(0,Gr.useState)(!1),p=(0,gz.useViewportMatch)("mobile","<"),f=o?(0,Io.__)("Edit one page","spacepress-admin"):(0,Io.__)("Show all pages","spacepress-admin"),u=()=>Es({canvas:!o,zoom:null}),m=n.some(h=>h.key!==i&&r.has(h.key));return(0,tt.jsxs)(tt.Fragment,{children:[n.length>1&&(0,tt.jsxs)(tt.Fragment,{children:[(0,tt.jsx)(so.Dropdown,{contentClassName:"spacepress-page-switcher",popoverProps:{placement:"bottom-start"},renderToggle:({isOpen:h,onToggle:b})=>(0,tt.jsxs)(so.Button,{size:"compact",onClick:b,...p?{icon:Fh,label:(0,Io.__)("Pages","spacepress-admin")}:{icon:ui,iconPosition:"right"},"aria-haspopup":"true","aria-expanded":h,isBusy:s!==null,children:[!p&&(0,Io.__)("Pages","spacepress-admin"),m&&(0,tt.jsx)(Hx,{})]}),renderContent:({onClose:h})=>(0,tt.jsx)(Ioe,{switcher:e,close:h,children:p&&(0,tt.jsx)(so.MenuGroup,{children:(0,tt.jsx)(so.MenuItem,{onClick:()=>{h(),u()},children:f})})})}),!p&&(0,tt.jsx)(je,{variant:"minimal",tone:"neutral",icon:Fh,"aria-pressed":o,label:f,onClick:u})]}),(0,tt.jsx)(QC.PluginPreviewMenuItem,{icon:y_,onClick:t,children:(0,Io.__)("Preview changes","spacepress-admin")}),(0,tt.jsx)(QC.PluginPreviewMenuItem,{icon:__,disabled:r.size===0,onClick:()=>d(!0),children:(0,Io.__)("Share for review","spacepress-admin")}),l&&(0,tt.jsx)(uz,{close:()=>d(!1)})]})}var Gr,so,QC,mz,gz,Io,tt,Toe,Bx=c(()=>{"use strict";Gr=a(M(),1),so=a(bt(),1),QC=a(or(),1),mz=a(Qr(),1),gz=a(Cn(),1),Io=a(Oe(),1);Xe();vt();fz();ki();tt=a(S(),1),Toe=8});import{unlock as wz}from"@spacepress-admin/admin-toolkit";function Sz(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function xz(e,t){return Sz(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function Rz(e,t,o){let n=(0,qr.useSelect)(P=>P(ke).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Qt.useState)(null),[l,d]=(0,Qt.useState)(null),p=Dx("pageStyles"),[f,u]=(0,Qt.useState)(null),m=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:h,slug:b}=(0,qr.useSelect)(P=>{let L=m&&P(vz.store).getEntityRecord("postType",e,t);return{status:L&&"status"in L?L.status:void 0,slug:L&&"slug"in L?L.slug:void 0}},[m,e,t]),v=m&&f?.postId===t&&f.postType===e?f:null,g=(0,Qt.useMemo)(()=>v?.styles.length?v.styles:r?.styles??Moe,[v,r]);(0,Qt.useEffect)(()=>{if(!m)return;let P=new AbortController;return(0,yz.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:P.signal}).then(L=>{P.signal.aborted||u(L)}).catch(()=>{P.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>P.abort()},[t,e,m,h,b]);let x=(0,Qt.useRef)(null),y=(0,qr.useSelect)(P=>{if(r?.block==null||x.current===r)return null;let L=P(ar.store);return L.getCurrentPostType()!==e||String(L.getCurrentPostId())!==t?null:P(jx.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,qr.useDispatch)(jx.store),w=(0,qr.useSelect)(P=>{let L=P(jx.store);return!o&&e==="sp_tsx_page"&&!L.hasSelectedBlock()?L.getBlockOrder()[0]??null:null},[o,e]),{enableComplementaryArea:_}=(0,qr.useDispatch)(Aoe),C=(0,Qt.useRef)(null);(0,Qt.useEffect)(()=>{!w||C.current===t||(C.current=t,R(w,null),window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[w,t,R,_]);let[k,T]=(0,Qt.useState)([]),E=(0,Qt.useRef)(void 0);(0,Qt.useLayoutEffect)(()=>{if(T([]),!i||!p||!v&&!r){E.current?.dispose(),E.current=void 0;return}E.current?.matches(i,g)||(E.current?.dispose(),E.current=$C(i,g)),E.current?.render(v?.layout,!1,v?.imageFields?{fields:v.imageFields,mount:T}:void 0)},[i,r,v,p,g]);let I=(0,Qt.useRef)(null),A=(0,Qt.useRef)(null),j=(0,Fl.useRefEffect)(P=>()=>{E.current?.dispose(),E.current=void 0;let G=Array.from(P.querySelectorAll(".is-root-container > [data-block]")).findIndex(F=>F.matches(".is-selected, .has-child-selected"));A.current=G<0?null:G},[]),D=(0,Fl.useRefEffect)(P=>{if(!(!v&&!r))return _x(P,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',L=>{let G=p?vx(L,v?.layout,g):void 0,F=A.current??r?.block??null;I.current=F;let V=F===null?void 0:xz(L,F);return()=>{V?.(),G?.()}})},[p,r,v,g]),O=(0,Fl.useRefEffect)(P=>{let L=I.current;if(L!=null)return I.current=null,xz(P,L);if(r?.block==null||x.current===r)return;let G=()=>{x.current=r};return Sz(P,()=>v&&y?P.querySelector('[data-block="'+y+'"]'):null,F=>{F.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),G(),y&&R(y,null)},G)},[r,v,y,R]);return{page:r,site:v,pageStyles:g,images:k,body:i,setBody:s,deck:l===r,styleRef:j,focusRef:O,revisionsRef:D}}function Cz({page:e,site:t,pageStyles:o,body:n,deck:r,canvas:i,switcher:s,preview:l,children:d}){function p(){if(Qn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Aa()??"/")}}let f=(0,Fl.useViewportMatch)("medium"),u=(0,qr.useSelect)(v=>wz(v(ar.store)).isRevisionsMode(),[]),m=Dx("pageStyles"),{toggle:h}=(0,qr.useDispatch)(_z.store),b=!!t?.layout||o.length>0;return(0,Rt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Vl.__)("Page editing","spacepress-admin"),children:[e?(0,Rt.jsx)(je,{variant:"minimal",tone:"neutral",icon:tp,label:(0,Vl.__)("Back to page","spacepress-admin"),onClick:p}):d,n&&!u&&s.enabled&&(0,Rt.jsx)(hz,{switcher:s,preview:l}),n&&!i.fixed&&(0,Rt.jsx)(Qj,{...i}),!f&&!u&&(0,Rt.jsxs)(Rt.Fragment,{children:[(0,Rt.jsx)(ar.EditorHistoryUndo,{size:"compact"}),(0,Rt.jsx)(ar.EditorHistoryRedo,{size:"compact"})]}),(0,Rt.jsxs)(Noe,{children:[i.mode==="content"&&(0,Rt.jsx)(bz,{scope:Ml,name:"markFields",label:(0,Vl.__)("Mark editable text","spacepress-admin")}),b&&(0,Rt.jsx)(bz,{scope:Ml,name:"pageStyles",label:(0,Vl.__)("Use page styles","spacepress-admin")})]}),u&&b&&(0,Rt.jsx)(je,{variant:"minimal",tone:"neutral",icon:Qc,label:(0,Vl.__)("Use page styles","spacepress-admin"),"aria-pressed":m,onClick:()=>void h(Ml,"pageStyles")}),e&&n&&!i.fixed&&(0,Rt.jsx)(qj,{body:n,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Rt.jsxs)(Rt.Fragment,{children:[n&&(0,Rt.jsx)(iz,{layout:t?.layout,styles:o}),(0,Rt.jsx)(Wj,{})]}),t?.canCopyPage&&(0,Rt.jsx)(cz,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Rt.jsx)(kj,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Rt.jsx)(ar.PostLastRevision,{})]})}var Qt,yz,ar,jx,qr,vz,Fl,Vl,_z,Rt,Aoe,bz,Noe,Moe,kz=c(()=>{"use strict";Qt=a(M(),1),yz=a(Qr(),1);Sx();$j();Yj();ZC();sz();jC();lz();Bx();vt();Xe();ar=a(or(),1),jx=a(As(),1),qr=a(Ne(),1),vz=a(Lt(),1),Fl=a(Cn(),1),Vl=a(Oe(),1),_z=a(Nx(),1);on();Si();xu();Rt=a(S(),1),{interfaceStore:Aoe,MoreMenuPreferenceItem:bz,ViewMoreMenuGroup:Noe}=wz(ar.privateApis);Moe=[]});function Loe(e,t,o){let n=s=>(t.width-Vu*(s+1))/(s*o),r={columns:1,fit:0};for(let s=1;s<=e;s++){let l=Math.ceil(e/s),d=Math.min(1,n(s),(t.height-Ooe-l*Nz)/(l*Hl));d>r.fit&&(r={columns:s,fit:d})}if(r.fit>=ek)return r;let i=Math.max(1,Math.min(e,Math.floor((t.width-Vu)/(o*ek+Vu))));return{columns:i,fit:Math.max(Lu[0],Math.min(ek,n(i)))}}function Voe(e){let t=new URL(e.link,window.location.origin);return t.origin!==window.location.origin?null:(t.searchParams.set("na_site_preview","1"),e.path===null&&t.searchParams.set("preview","true"),t.href)}function tk({page:e,edited:t,onLoad:o,...n}){return(0,Oz.createElement)("iframe",{...n,key:t?"edited":e.saved,title:e.title,sandbox:"allow-same-origin",...t?{srcDoc:t}:{src:Voe(e)??void 0},onLoad:r=>o?.(r.currentTarget)})}function Foe(e){let t=e.contentDocument?.documentElement;if(!t)return Hl;e.style.height=Hl+"px";let o=Math.min(t.scrollHeight,Tz);return e.style.height=o+"px",t.scrollHeight>o+1&&o<Tz?Hl:o}function Hoe({page:e,unsaved:t,zoom:o,width:n,open:r}){let[i,s]=(0,cr.useState)(Hl),l=t?lx(e.key):void 0;return(0,Ct.jsxs)("div",{className:"spacepress-artboard",style:{width:n*o,height:i*o},children:[(0,Ct.jsx)(tk,{page:e,edited:l,loading:"lazy",inert:"true","aria-hidden":!0,onLoad:d=>s(Foe(d)),style:{width:n,height:i,transform:`scale(${o})`}}),(0,Ct.jsx)("button",{type:"button",onClick:r,"aria-label":(0,Vn.sprintf)((0,Vn.__)("Edit %s","spacepress-admin"),e.title),children:t&&!l&&(0,Ct.jsx)("span",{children:(0,Vn.__)("Open this page to see its unsaved changes","spacepress-admin")})})]})}function Mz({switcher:e,body:t}){let{pages:o,key:n,unsaved:r,open:i,more:s,loading:l,loadMore:d}=e,{zoom:p}=Cl(),f=t.ownerDocument.defaultView?.frameElement?.closest(".editor-visual-editor")??null,u=f?.parentElement??null,[m,h]=(0,cr.useState)(null),[b,v]=(0,Pz.useResizeObserver)(),g=(0,Iz.useSelect)(O=>O(Az.store).getDeviceType(),[]),x=Ez[g]??Ez.Desktop,y={width:v.width??0,height:v.height??0},{columns:R,fit:w}=Loe(o.length,y,x),_=p??w,C=_>=Doe,k=Math.max(0,o.findIndex(O=>O.key===n)),T=Math.max(480,(y.height-Nz-Vu)/_),E=C?T:Hl;(0,cr.useLayoutEffect)(()=>{if(!u||!f)return;let O=document.createElement("div");return O.className="spacepress-pages-canvas__pages",u.append(O),u.classList.add("spacepress-pages-canvas"),h(O),()=>{u.classList.remove("spacepress-pages-canvas"),u.removeAttribute("style"),f.removeAttribute("style"),f.inert=!1,O.remove()}},[u,f]);let I=O=>({gridColumn:O%R+1,gridRow:Math.floor(O/R)*2+2});(0,cr.useLayoutEffect)(()=>{if(!u||!f||!y.width)return;u.style.setProperty("--sp-canvas-columns",`repeat(${R}, ${x*_}px)`);let{gridColumn:O,gridRow:P}=I(k);Object.assign(f.style,{gridColumn:String(O),gridRow:String(Number(P)+1),width:x+"px",height:E+"px",marginBlockEnd:E*(_-1)+"px",marginInlineEnd:x*(_-1)+"px",transform:`scale(${_})`}),f.inert=!C},[u,f,y.width,R,x,_,k,E,C]);let A=(0,cr.useRef)("");(0,cr.useEffect)(()=>{let O=`${n}:${_}`;!f||!y.width||A.current===O||(A.current=O,C&&f.scrollIntoView({block:"nearest",inline:"center"}))},[f,n,_,C,y.width]);let j=O=>{let P=O>0?Lu.find(L=>L>_+.01):Lu.findLast(L=>L<_-.01);P&&Es({zoom:P})};(0,cr.useEffect)(()=>{if(!u)return;let O=P=>{!P.ctrlKey&&!P.metaKey||(P.preventDefault(),Es({zoom:Math.min(1,Math.max(Lu[0],_*Math.exp(-P.deltaY/300)))}))};return u.addEventListener("wheel",O,{passive:!1}),()=>u.removeEventListener("wheel",O)},[u,_]);let D=()=>Es({zoom:Math.max(.67,Math.min(1,(y.width-Vu*2)/x))});return!u||!m?null:(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ou.createPortal)((0,Ct.jsx)("div",{className:"spacepress-pages-canvas__size",children:b}),u),(0,Ou.createPortal)(o.map((O,P)=>{let{gridColumn:L,gridRow:G}=I(P),F=O.key===n;return(0,Ct.jsxs)("div",{style:{display:"contents"},children:[(0,Ct.jsxs)("div",{className:"spacepress-pages-canvas__label",style:{gridColumn:L,gridRow:G},"aria-current":F?"page":void 0,children:[(0,Ct.jsx)("strong",{children:O.title}),r.has(O.key)&&(0,Ct.jsx)(Hx,{}),(0,Ct.jsx)("span",{children:Mu(O)})]}),(0,Ct.jsx)("div",{className:"spacepress-pages-canvas__frame","data-active":F||void 0,style:{gridColumn:L,gridRow:Number(G)+1},children:F?!C&&(0,Ct.jsx)("button",{type:"button",style:{width:x*_,height:E*_},onClick:D,"aria-label":(0,Vn.sprintf)((0,Vn.__)("Edit %s","spacepress-admin"),O.title)}):(0,Ct.jsx)(Hoe,{page:O,unsaved:r.has(O.key),zoom:_,width:x,open:()=>{C||D(),i(O)}})})]},O.key)}),m),s&&(0,Ou.createPortal)((0,Ct.jsx)(Du.Button,{className:"spacepress-pages-canvas__more",variant:"secondary",isBusy:l,onClick:d,children:(0,Vn.__)("Show more pages","spacepress-admin")}),m),(0,Ou.createPortal)((0,Ct.jsxs)("div",{className:"spacepress-pages-canvas__zoom",role:"group","aria-label":(0,Vn.__)("Zoom","spacepress-admin"),children:[(0,Ct.jsx)(Du.Button,{size:"compact",icon:Z0,label:(0,Vn.__)("Zoom out","spacepress-admin"),disabled:_<=Lu[0],onClick:()=>j(-1)}),(0,Ct.jsxs)(Du.Button,{size:"compact",label:(0,Vn.__)("Show every page","spacepress-admin"),showTooltip:!0,onClick:()=>Es({zoom:null}),children:[Math.round(_*100),"%"]}),(0,Ct.jsx)(Du.Button,{size:"compact",icon:Ap,label:(0,Vn.__)("Zoom in","spacepress-admin"),disabled:_>=1,onClick:()=>j(1)})]}),u)]})}var cr,Ou,Du,Pz,Iz,Az,Vn,Ct,Oz,Ez,Hl,Tz,Vu,Nz,Ooe,ek,Doe,Lu,ok=c(()=>{"use strict";cr=a(M(),1),Ou=a(zn(),1),Du=a(bt(),1),Pz=a(Cn(),1),Iz=a(Ne(),1),Az=a(or(),1),Vn=a(Oe(),1);Xe();Bx();ki();Ct=a(S(),1),Oz=a(M(),1),Ez={Desktop:1280,Tablet:780,Mobile:390},Hl=900,Tz=6e3,Vu=48,Nz=48,Ooe=104,ek=.18,Doe=.5,Lu=[.1,.15,.25,.33,.5,.67,.8,1]});function Dz({switcher:e,exit:t}){let{pages:o,key:n,unsaved:r,find:i}=e,[s,l]=(0,Yr.useState)(()=>o.find(x=>x.key===n)),[d,p]=(0,Yr.useState)(!1),[f,u]=(0,Yr.useState)(""),m=(0,Yr.useRef)(null);(0,Yr.useEffect)(()=>m.current?.focus(),[]);let h=(0,Yr.useRef)(t);h.current=t;async function b(x,y){let R=x.getAttribute("href");if(!R||R.startsWith("#")||!URL.canParse(R,new URL(y.link,window.location.origin)))return;let w=new URL(R,new URL(y.link,window.location.origin)),_=w.origin===window.location.origin?await i(w.pathname):void 0;_?(u(""),l(_)):u((0,Mi.sprintf)((0,Mi.__)("Links to %s open only on the live site.","spacepress-admin"),w.origin===window.location.origin?w.pathname:w.host||w.href))}function v(x){let y=x.contentDocument;!y||!s||(y.addEventListener("click",R=>{let w=R.target.closest("a[href], area[href]");w&&(w.getAttribute("href")?.startsWith("#")||(R.preventDefault(),b(w,s)))},!0),y.addEventListener("auxclick",R=>R.preventDefault(),!0),y.addEventListener("keydown",g))}function g(x){x.key==="Escape"&&!x.defaultPrevented&&h.current()}return(0,Yr.useEffect)(()=>(document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)),[]),(0,rn.jsxs)("section",{className:"spacepress-page-preview","aria-label":(0,Mi.__)("Preview","spacepress-admin"),children:[(0,rn.jsxs)("header",{children:[(0,rn.jsx)(zx.Button,{ref:m,variant:"primary",size:"compact",onClick:t,children:(0,Mi.__)("Back to editing","spacepress-admin")}),s&&(0,rn.jsxs)("p",{children:[(0,rn.jsx)("strong",{children:s.title})," ",(0,rn.jsx)("span",{children:Mu(s)})]}),(0,rn.jsxs)("div",{role:"group","aria-label":(0,Mi.__)("Screen size","spacepress-admin"),children:[(0,rn.jsx)(zx.Button,{size:"compact",icon:A0,label:(0,Mi.__)("Desktop","spacepress-admin"),isPressed:!d,onClick:()=>p(!1)}),(0,rn.jsx)(zx.Button,{size:"compact",icon:r_,label:(0,Mi.__)("Phone","spacepress-admin"),isPressed:d,onClick:()=>p(!0)})]})]}),(0,rn.jsx)("p",{role:"status",hidden:!f,children:f}),s&&(0,rn.jsx)(tk,{page:s,edited:r.has(s.key)?lx(s.key):void 0,className:d?"is-phone":void 0,onLoad:v},s.key)]})}var Yr,zx,Mi,rn,Lz=c(()=>{"use strict";Yr=a(M(),1),zx=a(bt(),1),Mi=a(Oe(),1);Xe();ok();Bx();ki();rn=a(S(),1)});import{unlock as Boe}from"@spacepress-admin/admin-toolkit";function zz(e,t){if(t!=="publish"&&t!=="private")return null;let o=new URL(e,window.location.origin);return o.origin===window.location.origin&&!o.search?o.pathname:null}function Fz(e){let t=String(e.id);return{key:Hr("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,Bz.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,jz.__)("(no title)","spacepress-admin"),path:zz(e.link,e.status),saved:e.modified_gmt??""}}function Uz({postType:e,postId:t},o,n){let r=o&&Ua(e),i=(0,Bl.useRegistry)(),[s,l]=(0,sn.useState)(1),[d,p]=(0,sn.useState)(""),f=Hr(e,t),{records:u,more:m,loading:h}=(0,Bl.useSelect)(k=>{let T=[];if(!r)return{records:T,more:!1,loading:!1};let E=k(Fu.store),I=P=>["postType","page",P],A=nk,j=!1;for(let P=1;P<=s;P++)A={...nk,page:P,...d&&{search:d}},T.push(...E.getEntityRecords(...I(A))??[]),j||=!E.hasFinishedResolution("getEntityRecords",I(A));let D=new Set(T.map(({id:P})=>P));for(let P of[f,...n]){let L=P.startsWith("page/")?Number(P.slice(5)):0,G=L&&!D.has(L)&&E.getEntityRecord("postType","page",L);G&&T.push(G)}let O=Boe(E).getEntityRecordsPermissions("postType","page",T.map(({id:P})=>P));return{records:T.filter((P,L)=>O[L]?.update),more:(E.getEntityRecordsTotalPages(...I(A))??1)>s,loading:j}},[r,s,d,f,n]),[{react:b,unused:v},g]=(0,sn.useState)({react:[],unused:[]}),[x,y]=(0,sn.useState)(0);(0,sn.useEffect)(()=>{if(!r)return;let k=new AbortController;return(0,rk.default)({path:"/spacepress-admin/v1/pages",signal:k.signal}).then(({react:T,unused:E})=>g({react:T,unused:E}),()=>{}),()=>k.abort()},[r,x]);let R=(0,Bl.useSelect)(k=>{let T=Ua(e)&&k(Fu.store).getEntityRecord("postType",e,t);return T&&"modified_gmt"in T?String(T.modified_gmt):""},[e,t]),w=(0,sn.useMemo)(()=>{let k=[];for(let T of u)v.includes(T.id)||k.push(Fz(T));for(let{path:T,title:E,id:I,link:A}of b)k.push({key:I===null?"route:"+T:Hr(Ux,I),postType:Ux,id:I===null?null:String(I),title:E,link:A,path:zz(A,"publish"),status:"publish",saved:""});return k.map(T=>T.key===f&&R?{...T,saved:R}:T).sort(zoe)},[u,b,v,f,R]),_=(0,sn.useCallback)(async k=>{if(k.id!==null)return{postType:k.postType,postId:k.id};let T=b.find(({link:I})=>I===k.link)?.path,E=await(0,rk.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:T}});return y(I=>I+1),{postType:E.postType,postId:String(E.id)}},[b]),C=(0,sn.useCallback)(async k=>{let T=j=>j.path!==null&&Vz(j.path)===Vz(k),E=w.find(T),I=k.split("/").filter(Boolean).pop();return E||!I?E:(await i.resolveSelect(Fu.store).getEntityRecords("postType","page",{...nk,slug:I}))?.map(Fz).find(T)},[w,i]);return{pages:w,resolve:_,find:C,loading:h,more:m,loadMore:()=>l(k=>k+1),search:(0,Hz.useDebounce)(k=>{p(k),l(1)},250)}}function Wz(){let e=(0,Bl.useSelect)(t=>{let o=new Set;for(let{kind:n,name:r,key:i}of t(Fu.store).__experimentalGetDirtyEntityRecords()){if(n!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;o.add(s?Hr(Ux,s):Hr(r,i))}return Array.from(o).sort().join("|")},[]);return(0,sn.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var sn,rk,Fu,Bl,Hz,Bz,jz,Ux,Ua,joe,nk,Vz,zoe,ik=c(()=>{"use strict";sn=a(M(),1),rk=a(Qr(),1),Fu=a(Lt(),1),Bl=a(Ne(),1),Hz=a(Cn(),1),Bz=a(WR(),1),jz=a(Oe(),1);ki();Ux="sp_tsx_page",Ua=e=>e==="page"||e===Ux,joe=50,nk={per_page:joe,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};Vz=e=>e.replace(/\/*$/,"/"),zoe=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Uoe}from"@wordpress/route";import{errorMessage as Woe,useRouter as $oe}from"@spacepress-admin/admin-toolkit";function Goe(e,t,o){let n=(0,Wa.useRegistry)(),r=(0,lr.useRef)({isShown:t,onStep:o});r.current={isShown:t,onStep:o},(0,lr.useEffect)(()=>{if(!e)return;let i=n.select(Hu.store),s=(p,f)=>Object.keys({...p,...f}).every(u=>p[u]===f[u]||typeof p[u]=="function"&&typeof f[u]=="string"),l=({name:p,id:f})=>{let{selection:u,...m}=i.getEntityRecordEdits("postType",p,f)??{};return{edits:m,saved:i.getRawEntityRecord("postType",p,f)}};for(let p of Ci.values())Object.assign(p,l(p.record));let d=()=>{for(let{kind:p,name:f,key:u}of i.__experimentalGetDirtyEntityRecords()){if(p!=="postType"||u===void 0||Kz(f)||Ci.has(f+"/"+u))continue;let m={name:f,id:u},h=l(m);Ci.set(f+"/"+u,{record:m,...h,base:$z(h.saved)})}for(let p of Ci.values()){let{edits:f,saved:u}=p,m=l(p.record),h=i.isSavingEntityRecord("postType",p.record.name,p.record.id);if(Object.assign(p,m),(h||!i.hasEditsForEntityRecord("postType",p.record.name,p.record.id))&&(p.base=$z(m.saved)),!(s(f,m.edits)||u!==m.saved||h)&&!r.current.isShown(p.record))return r.current.onStep(p.record)}};return d(),n.subscribe(d,Hu.store)},[e,n])}function Xz(e,t,o,n,r){let{postType:i,postId:s}=e,l=!n&&Ua(i),d=Wz(),p=Uz(e,l,d),{pages:f,resolve:u}=p,[m,h]=(0,lr.useState)(null),b=(0,Wa.useRegistry)(),v=$oe(),g=Uoe(),{createErrorNotice:x,createInfoNotice:y}=(0,Wa.useDispatch)(Yz.store),R=Hr(i,s),w=(0,lr.useCallback)(async E=>{let I=r(E.postType,E.postId);kB(v.state.location.pathname,v.buildLocation({to:I}).pathname),await g({to:I})},[r,g,v]),_=(0,lr.useCallback)(async E=>{if(E.key!==R){h(E.key);try{await w(await u(E))}catch(I){x(Woe(I,(0,Bu.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{h(null)}}},[R,w,u,x]),C=(0,lr.useCallback)(()=>{let E=b.select(Hu.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||o&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return NB(R,E);let I=b.select(qz.store);MB(R,t,E,A=>{let j=I.getBlockAttributes(A)?.url;return typeof j=="string"?j:void 0})},[t,R,i,s,o,b]);(0,lr.useEffect)(()=>l?IB(C):void 0,[l,C]);let k=({name:E,id:I})=>{if(E!=="sp_tsx_text")return Ua(E)?{postType:E,postId:String(I)}:null;let A=window.spComponentText?.page?.(Number(I));return A?{postType:"sp_tsx_page",postId:String(A)}:null},T=(0,Wa.useSelect)(E=>{let I=l&&E(Hu.store).getEntityRecord("postType",i,s);return I&&typeof I=="object"&&"tsxShared"in I&&Array.isArray(I.tsxShared)?I.tsxShared:void 0},[l,i,s]);return Goe(l,E=>{if(E.name==="sp_tsx_text"&&T?.some(({id:A})=>A===Number(E.id)))return!0;let I=k(E);return!I||Hr(I.postType,I.postId)===R},E=>{let I=k(E);if(!I)return;let A=f.find(j=>j.key===Hr(I.postType,I.postId))?.title;w(I).then(()=>{A&&y((0,Bu.sprintf)((0,Bu.__)("Showing the change on %s","spacepress-admin"),A),{type:"snackbar",id:"sp-undo-page"})})}),{...p,enabled:l,unsaved:d,key:R,opening:m,open:_,capture:C}}var lr,Gz,qz,Hu,Wa,Bu,Yz,$z,Kz,Zz=c(()=>{"use strict";lr=a(M(),1),Gz=a(Qr(),1),qz=a(As(),1),Hu=a(Lt(),1),Wa=a(Ne(),1),Bu=a(Oe(),1),Yz=a(Ea(),1);ik();ki();$z=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0,Kz=e=>{let t=window._wpCollaborationDisabledPostTypes;return!!window.__experimentalEnableRealTimeCollaboration&&!(Array.isArray(t)&&t.includes(e))};Gz.default.use((e,t)=>{let o=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],n=o&&!Kz("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&Ci.get("page/"+o)?.base;return t(n?{...e,data:{...e.data,sp_base:n}}:e)})});var Jz=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ae9ecd37fc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ae9ecd37fc"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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

.spacepress-page-switcher__list {
  min-width: 260px;
  max-height: min(60vh, 420px);
  overflow-y: auto;
}

.interface-interface-skeleton__content.spacepress-pages-canvas {
  --sp-canvas-gap: 48px;
  grid-template-columns: var(--sp-canvas-columns);
  place-content: start safe center;
  column-gap: var(--sp-canvas-gap);
  padding: 8px var(--sp-canvas-gap) 96px;
  background: var(--sp-muted);
  display: grid;
  overflow: auto;
}

.interface-interface-skeleton__content.spacepress-pages-canvas > .editor-visual-editor {
  transform-origin: 0 0;
  z-index: 1;
  max-height: none;
  box-shadow: 0 0 0 2px var(--wp-admin-theme-color);
  flex: none;
}

.interface-interface-skeleton__content.spacepress-pages-canvas > .editor-visual-editor:dir(rtl) {
  transform-origin: 100% 0;
}

.interface-interface-skeleton__content.spacepress-pages-canvas > .editor-notices, .interface-interface-skeleton__content.spacepress-pages-canvas > .components-editor-notices__pinned, .interface-interface-skeleton__content.spacepress-pages-canvas > .components-editor-notices__dismissible {
  grid-column: 1 / -1;
}

.spacepress-pages-canvas__pages {
  display: contents;
}

.spacepress-pages-canvas__more {
  grid-column: 1 / -1;
  justify-self: center;
  margin-block-start: 32px;
}

.spacepress-pages-canvas__size {
  pointer-events: none;
  visibility: hidden;
  position: absolute;
  inset: 0;
}

.spacepress-pages-canvas__label {
  min-width: 0;
  color: var(--sp-fg);
  white-space: nowrap;
  align-items: center;
  gap: 8px;
  padding-block: 16px 8px;
  font-size: 13px;
  display: flex;
}

.spacepress-pages-canvas__label strong {
  font-weight: 600;
}

.spacepress-pages-canvas__label span:not(.spacepress-unsaved-dot) {
  text-overflow: ellipsis;
  color: var(--sp-muted-fg);
  overflow: hidden;
}

.spacepress-pages-canvas__label .spacepress-unsaved-dot {
  margin: 0;
}

.spacepress-pages-canvas__frame {
  position: relative;
}

.spacepress-pages-canvas__frame[data-active] {
  z-index: 2;
  pointer-events: none;
}

.spacepress-pages-canvas__frame button {
  cursor: pointer;
  pointer-events: auto;
  background: none;
  border: 0;
  padding: 0;
  position: absolute;
  inset: 0;
}

.spacepress-pages-canvas__frame button span {
  color: var(--sp-bg);
  background: var(--sp-fg);
  border-radius: var(--sp-radius-md);
  padding: 8px 12px;
}

.spacepress-pages-canvas__frame button:hover {
  box-shadow: 0 0 0 2px var(--sp-border);
}

.spacepress-pages-canvas__frame button:focus-visible {
  outline: 2px solid var(--wp-admin-theme-color);
  outline-offset: 2px;
}

.spacepress-artboard {
  background: #fff;
  overflow: hidden;
}

.spacepress-artboard iframe {
  transform-origin: 0 0;
  border: 0;
  display: block;
}

.spacepress-pages-canvas__zoom {
  z-index: 3;
  background: var(--sp-bg);
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  font-variant-numeric: tabular-nums;
  padding: 4px;
  display: flex;
  position: fixed;
  inset-block-end: 40px;
  inset-inline-start: 24px;
}

@media (width <= 781px) {
  .interface-interface-skeleton__content.spacepress-pages-canvas {
    margin-block-end: 49px;
    padding-block-end: 32px;
  }

  .spacepress-pages-canvas__zoom {
    border-width: 1px 0 0;
    border-radius: 0;
    justify-content: center;
    padding: 8px;
    inset-block-end: 0;
    inset-inline: 0;
  }
}

.spacepress-page-preview {
  z-index: 100001;
  background: var(--sp-muted);
  flex-direction: column;
  display: flex;
  position: absolute;
  inset: 0;
}

.spacepress-page-preview header {
  background: var(--sp-bg);
  border-block-end: 1px solid var(--sp-border);
  align-items: center;
  gap: 16px;
  padding: 8px 12px;
  display: flex;
}

.spacepress-page-preview header p {
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  margin: 0;
  overflow: hidden;
}

.spacepress-page-preview header p span {
  color: var(--sp-muted-fg);
}

.spacepress-page-preview header div {
  margin-inline-start: auto;
  display: flex;
}

.spacepress-page-preview > p {
  background: var(--sp-bg);
  border-block-end: 1px solid var(--sp-border);
  margin: 0;
  padding: 8px 12px;
}

.spacepress-page-preview iframe {
  background: #fff;
  border: 0;
  flex: 1;
  width: 100%;
}

.spacepress-page-preview iframe.is-phone {
  width: 390px;
  max-width: 100%;
  margin-inline: auto;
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
`)),document.head.appendChild(e)}});import{useNavigate as qoe,privateApis as Yoe}from"@wordpress/route";import{unlock as Koe,useRouter as Xoe}from"@spacepress-admin/admin-toolkit";function Qz(e,t,o){let n=qoe(),r=Xoe(),i=Zoe(),s=(0,Os.useRef)(t?null:e??null);(0,Os.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,Os.useCallback)(f=>{n({to:o(f.postType,f.postId)})},[n,o]),d=e&&!Ua(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,Os.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var Os,Zoe,eU=c(()=>{"use strict";Os=a(M(),1);ik();({useCanGoBack:Zoe}=Koe(Yoe))});function Joe(){let e=(0,oU.useSelect)(t=>t(nU.store).get("core","showIconLabels"),[]);(0,tU.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var tU,oU,nU,rU,iU=c(()=>{"use strict";tU=a(M(),1),oU=a(Ne(),1),nU=a(Nx(),1);rU=Joe});import{useNavigate as Qoe}from"@wordpress/route";function cU(e,t,o){let n=Qoe(),r=(0,Wx.useRef)(null),i=(0,sU.useSelect)(s=>{let l=s(aU.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Wx.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Wx,sU,aU,lU=c(()=>{"use strict";Wx=a(M(),1),sU=a(Ne(),1),aU=a(Lt(),1)});function uU(e,t){let o=(0,$x.useSelect)(r=>{let i=r(pU.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!ene.includes(i.code))return null;let s=r(sk.store).getNotices().find(l=>l.id==="editor-save"&&l.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:n}=(0,$x.useDispatch)(sk.store);(0,dU.useEffect)(()=>{o&&n(o,{id:"editor-save"})},[o,n])}var dU,$x,pU,sk,ene,fU=c(()=>{"use strict";dU=a(M(),1),$x=a(Ne(),1),pU=a(Lt(),1),sk=a(Ea(),1),ene=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as tne,useLinkProps as one}from"@wordpress/route";import{unlock as nne,SiteIconBackButton as rne}from"@spacepress-admin/admin-toolkit";function mU(){let{permalink:e,label:t}=(0,ju.useSelect)(n=>{let r=n(Oi.store),i=r.getCurrentPostType(),s=i?n(gU.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,xt.jsx)(Oi.PluginMoreMenuItem,{icon:L0,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,jl.__)("View post","spacepress-admin")}):null}function lne({to:e}){let t=rx(),o=(0,Ds.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,zo.useEffect)(()=>{if(t)return pC(!0),()=>pC(!1)},[t]),t?.compact?(0,xt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,jl.__)("Dashboard","spacepress-admin"),children:[(0,xt.jsx)(je,{variant:"minimal",tone:"neutral",icon:tp,label:(0,jl.__)("Go back","spacepress-admin"),onClick:()=>wu("admin")}),(0,xt.jsx)(Oi.PluginMoreMenuItem,{icon:ga,onClick:()=>wu("palette"),children:(0,jl.__)("Search","spacepress-admin")}),o&&(0,xt.jsx)(mU,{})]}):(0,xt.jsxs)(xt.Fragment,{children:[!t&&(0,xt.jsx)(rne,{to:e,canRestore:()=>!EB()}),o&&(0,xt.jsx)(mU,{})]})}function dne(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function pne({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);rU(),cU(t,o,i),uU(t,o);let l=tne(),d=(0,zo.useRef)(),p=(0,Ds.useRefEffect)(G=>{G.inert=!0;function F(){r!==null&&l({to:s})}return G.parentElement?.addEventListener("click",F),()=>{G.parentElement?.removeEventListener("click",F),G.inert=!1}},[l,s,r]),{page:f,site:u,pageStyles:m,images:h,body:b,setBody:v,deck:g,styleRef:x,focusRef:y,revisionsRef:R}=Rz(t,o,n),w=Jj(b,t,o,n),_=Xz({postType:t,postId:o},b,!!u?.layout,n,i),{canvas:C}=Cl(),[k,T]=(0,zo.useState)(!1),E=(0,Ds.useMergeRefs)([x,y,n?p:null,d,v]),I=(0,zo.useRef)(null),A=one({to:s}),j=(0,Ds.usePrevious)(n)??n;(0,zo.useEffect)(()=>{n!==j&&(n?I.current?.focus():d.current?.focus())},[n,j]);let D=Qz({postType:t,postId:o},n,i),O=(0,ju.useSelect)(G=>G(Oi.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:P}=(0,ju.useDispatch)(Oi.store);(0,zo.useLayoutEffect)(()=>{O&&P("post-only")},[O,P]);let L=(0,zo.useMemo)(()=>({...e,...D,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:w.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:w.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:w.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||w.mode==="interact"}),[e,n,D,w.mode]);return!t||!o?null:(0,xt.jsxs)("div",{ref:R,className:"spacepress-admin-site-editor","data-fixed-page":w.fixed||void 0,"data-editor-mode":w.mode,children:[(0,xt.jsxs)(ine,{postType:t,postId:o,settings:L,styles:e.styles,forceDisableBlockTools:n,contentRef:E,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,xt.jsx)(ane,{children:(0,xt.jsx)(Cz,{canvas:w,page:f,site:u,pageStyles:m,body:b,deck:g,switcher:_,preview:()=>{_.capture(),T(!0)},children:(0,xt.jsx)(lne,{to:dne(t,o,s)})})}),u&&h.map((G,F)=>(0,xt.jsx)(Hj,{postId:o,postType:t,slot:G,interact:w.mode==="interact"},o+":"+F)),(0,xt.jsx)(cne,{})]}),C&&b&&_.enabled&&_.pages.length>1&&w.mode!=="interact"&&(0,xt.jsx)(Mz,{switcher:_,body:b}),k&&(0,xt.jsx)(Dz,{switcher:_,exit:()=>T(!1)}),w.mode==="interact"&&(0,xt.jsx)(ez,{body:b,exit:w.exit}),(0,xt.jsx)(sne,{isActive:!n}),n&&r!==null&&(0,xt.jsx)("a",{...A,className:q("spacepress-admin-site-editor__hyperlink",A.className),"aria-label":(0,jl.__)("Edit","spacepress-admin"),ref:I})]})}var zo,gU,ju,Oi,jl,Ds,xt,ine,sne,ane,cne,une,hU,bU=c(()=>{"use strict";we();vt();Xe();uC();zo=a(M(),1),gU=a(Lt(),1),ju=a(Ne(),1),Oi=a(or(),1),jl=a(Oe(),1),Ds=a(Cn(),1);fx();QB();tj();Aj();Bj();kz();ZC();Lz();ok();Zz();ki();Jz();eU();iU();lU();fU();xt=a(S(),1),{Editor:ine,FullscreenMode:sne,BackButton:ane,PreferencesModal:cne}=nne(Oi.privateApis);une=(0,zo.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,xt.jsx)(pne,{...r,entityEditorPath:o})}return{default:t(e(n))}}),hU=une});function zu({children:e}){return(0,xU.jsx)(To,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var xU,ak=c(()=>{"use strict";ys();xU=a(S(),1)});import{unlock as fne}from"@spacepress-admin/admin-toolkit";function gne({settings:e,template:t,postType:o,postId:n}){let r=(0,Gx.useRef)(null);return(0,Di.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Di.jsx)(Kr.BlockContextProvider,{value:{postId:n,postType:o},children:(0,Di.jsx)(mne,{value:t,settings:e,children:(0,Di.jsx)(Kr.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Di.jsxs)(yU.Disabled,{children:[(0,Di.jsx)(Kr.__unstableEditorStyles,{styles:e.styles}),(0,Di.jsx)(Kr.BlockList,{renderAppender:!1})]})})})})})}var Gx,yU,Kr,Di,mne,hne,wU,vU=c(()=>{"use strict";Gx=a(M(),1),yU=a(bt(),1),Kr=a(As(),1);fx();Di=a(S(),1),{ExperimentalBlockEditorProvider:mne}=fne(Kr.privateApis);hne=(0,Gx.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(gne))}}),wU=hne});function ck({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,SU.jsx)("iframe",{src:t.toString(),title:(0,_U.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var _U,SU,RU=c(()=>{"use strict";_U=a(Oe(),1),SU=a(S(),1)});var kU=Je((Vze,CU)=>{"use strict";CU.exports=window.wp.blockSerializationDefaultParser});function bne(e){let t=(0,Li.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,Li.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,Li.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,Li.createBlock)("core/html",{content:e})]}function EU(e,t,o){if(!$u(e))return;let n=(0,qx.select)(lk.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,Li.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?bne(s.originalContent):[s]);(0,qx.dispatch)(lk.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Li,lk,qx,TU=c(()=>{"use strict";Li=a(Px(),1),lk=a(Lt(),1),qx=a(Ne(),1);oy()});import{unlock as xne}from"@spacepress-admin/admin-toolkit";function*IU(e){for(let t of e)yield t,t.innerBlocks&&(yield*IU(t.innerBlocks))}function dk(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function PU(e){return e?AU((0,pk.parse)(e)):void 0}async function AU(e){let t=[];for(let o of IU(e))if(o.blockName==="core/navigation"){t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>PU(dk(r)))):t.push(xne((0,Uo.resolveSelect)(Wo.store)).getNavigationFallbackId().then(r=>(0,Uo.resolveSelect)(Wo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>PU(dk(i)))))}else o.blockName==="core/page-list"&&t.push((0,Uo.resolveSelect)(Wo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function yne(e){if(e)return Promise.allSettled([(0,Uo.resolveSelect)(Wo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Uo.resolveSelect)(Wo.store).getEntityRecord("root","globalStyles",e)])}async function Uu(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new zl("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Uo.resolveSelect)(Wo.store).getEntityRecord("postType",t,o).then(n=>{let r=dk(n),i=r?(0,pk.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&EU(t,o,r),AU(i)}),(0,Uo.resolveSelect)(Wo.store).canUser("update",{kind:"root",name:"site"}),(0,Uo.resolveSelect)(Wo.store).__experimentalGetCurrentGlobalStylesId().then(yne),(0,Uo.resolveSelect)(Wo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Uo,Wo,pk,zl,uk=c(()=>{"use strict";Uo=a(Ne(),1),Wo=a(Lt(),1),pk=a(kU(),1);TU();zl=class extends Error{}});var OU={};St(OU,{default:()=>MU});import{privateApis as wne}from"@wordpress/route";import{unlock as vne}from"@spacepress-admin/admin-toolkit";function Sne(e){return"url"in e?(0,$a.jsx)(ck,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,$a.jsx)(wU,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,$a.jsx)(hU,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function MU({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=_ne({from:e})??{},[n,r]=(0,Wu.useState)(),[i,s]=(0,Wu.useState)({isLoaded:!1,template:[]});if((0,Wu.useEffect)(()=>{let p=!1;return t&&Rne(t,o).then(f=>{p||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof zl){p||r(f);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=Sne,...d}=t;return i.isLoaded?(0,$a.jsx)(l,{...d,template:i.template??[]}):(0,$a.jsx)(zu,{children:(0,$a.jsx)(NU.ProgressBar,{})})}var Wu,NU,$a,_ne,Rne,DU=c(()=>{"use strict";Wu=a(ye(),1),NU=a(bt(),1);bU();ak();vU();RU();uk();$a=a(S(),1),{useLoaderData:_ne}=vne(wne);Rne=async(e,t)=>{try{await(t??Uu(e))}catch(n){if(!t||!(n instanceof zl))throw n;await Uu(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var eW=a(Rk(),1),tW=a(Qr(),1);var Pk=a(Lt(),1),Ik=a(Ne(),1),Ak=a(ty(),1);oy();var Nk=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,Ik.select)(Pk.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&$u(p));return t(l?{...e,path:(0,Ak.addQueryArgs)(o,{_embed:"author"})}:e)};var Zx=a(M(),1),cn=a(Ne(),1),OUe=a(Ya(),1);import{privateApis as Qne}from"@wordpress/route";import{unlock as ere}from"@spacepress-admin/admin-toolkit";var wk=a(M(),1),$U=a(Ya(),1);we();var GU=a(Oe(),1),bk=a(Ne(),1),xk=a(Lt(),1);import{privateApis as Fne}from"@wordpress/route";import{Page as Hne,useColorPreference as Bne,unlock as jne}from"@spacepress-admin/admin-toolkit";we();var At=a(M(),1);vt();var Yx=a(Ya(),1);Xe();var Xr=a(bt(),1),VU=a(Lt(),1),Ul=a(Oe(),1),Kx=a(Cn(),1),FU=a(Ab(),1),dr=a(Ne(),1),Xx=a(Ea(),1),HU=a(mR(),1);import{NavigableRegion as Cne,useColorPreference as kne,Page as Ene,unlock as Tne,EntityValidityProvider as Pne,formatDocumentTitle as LU,useRouterState as mk,useSiteName as Ine}from"@spacepress-admin/admin-toolkit";import{speak as Ane}from"@wordpress/a11y";import{privateApis as Nne}from"@wordpress/route";var Ma=a(M(),1);ys();var Cs=a(Oe(),1),cC=a(Ne(),1);Xe();on();we();vt();var hH=a(bt(),1);Xe();var sH=a(M(),1),aH=a(bt(),1),cH=a(S(),1);import{privateApis as ree}from"@wordpress/route";import{unlock as iee}from"@spacepress-admin/admin-toolkit";var{createLink:see}=iee(ree);function aee(e,t){return(0,cH.jsx)(aH.__experimentalItem,{as:"a",ref:t,...e})}var cee=(0,sH.forwardRef)(aee),lee=see(cee),Wb=lee;var fH=a(M(),1);vt();ys();var Gb=a(bt(),1),mH=a(Oe(),1);Xe();vt();var lH=a(S(),1);function FR({badge:e}){return e==null||e===""?null:(0,lH.jsx)(yS,{children:String(e)})}var gH=a(te(),1);Xe();var $b={home:Gc,dashboard:Gc,page:qc,pages:qc,post:ol,verse:ol,book:Xc,docs:Xc,postContent:Xc,postList:Kh,list:Kh,listView:Ph,table:Vp,database:Vp,grid:$c,image:ma,media:ma,brush:cs,calendar:a0,design:cs,settings:gi,cog:gi,gear:gi,clock:sb,location:Ah,star:tb,person:Gh,mail:gh,people:ds,pin:l_,users:ds,plugins:Kc,postAuthor:Gh,comment:fi,comments:fi,commentContent:fi,envelope:gh,store:ha,commerce:ha,cart:ha,products:ha,globe:mi,globals:mi,shield:Jc,starEmpty:tb,identity:Jc,lock:e_,mapMarker:Ah,key:q0,tool:ps,tools:ps,chartBar:ls,analytics:ls,layout:K0,box:i0,archive:ep,bell:rp,tag:P_,time:sb,category:Zg,code:ph,file:xh,wordpress:Wp,styles:Qc,navigation:Lh,payment:Yc,paragraph:Hh,"admin-home":Gc,"admin-page":qc,"admin-post":ol,"admin-media":ma,"admin-comments":fi,"admin-appearance":cs,"admin-plugins":Kc,"admin-users":ds,"admin-tools":ps,"admin-settings":gi,"admin-generic":gi,"admin-site":mi,"admin-site-alt3":mi,"admin-network":mi,"admin-customizer":Qc,"admin-links":Lh,"book-alt":Xc,"chart-bar":ls,"chart-area":ls,"chart-line":ls,"chart-pie":ls,"editor-code":ph,"editor-table":Vp,"grid-view":$c,"list-view":Ph,"media-document":xh,"media-archive":ep,"shield-alt":Jc,"wordpress-alt":Wp,groups:ds,networking:mi,"products-alt":ha,money:Yc,"money-alt":Yc,art:cs,category_icon:Zg};function dH(e){let t=e.trim();if(t){if(Object.hasOwn($b,t))return $b[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn($b,o))return $b[o]}}}var dee={dashboard:Gc,settings:gi,"settings-general":gi,"settings-users":ds,"settings-reading":Hh,"settings-discussion":fi,"settings-plugins":Kc,"settings-tools":ps,"settings-deployments":ep,"settings-experiments":ps,page:qc,post:ol,plugins:Kc,attachment:ma,media:ma,comment:fi,comments:fi,globals:mi,tools:ps,users:ds,"users-identity":Jc,classic:Wp,finance:Yc};function pH(e){for(let[t,o]of Object.entries(dee))e(t,{icon:o})}var Vr=a(S(),1);function uH(e){return(0,fH.isValidElement)(e)&&(e.type===gH.SVG||e.type==="svg")}function HR(e){if(uH(e))return(0,Vr.jsx)(qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Vr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=dH(e);if(uH(t))return(0,Vr.jsx)(qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,Vr.jsx)(Gb.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function qb(){return(0,Vr.jsx)(qe,{icon:(0,mH.isRTL)()?h0:y0})}function ws({icon:e,badge:t,trailing:o,children:n}){return(0,Vr.jsxs)(To,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[HR(e),(0,Vr.jsx)(Gb.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Vr.jsx)(FR,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var gl=a(S(),1);function fu({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,gl.jsx)(ws,{icon:t,badge:n,children:o});return s?(0,gl.jsxs)(hH.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:q("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,gl.jsx)(qe,{icon:e0,size:20})]}):(0,gl.jsx)(Wb,{to:r,className:q("spacepress-admin-sidebar-navigation-item",e),children:l})}we();var bH=a(bt(),1);var Yb=a(S(),1);function BR({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Yb.jsx)(bH.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Yb.jsx)(ws,{icon:o,badge:r,trailing:(0,Yb.jsx)(qb,{}),children:n})})}we();var xH=a(M(),1);vt();var hl=a(bt(),1);Xe();var yH=a(Cn(),1),wH=a(Ne(),1);on();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var vi=a(S(),1),pee=.2;function jR({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,wH.useSelect)(f=>f(ke).getMenuItems(),[]),d=(0,xH.useMemo)(()=>l.filter(f=>f.parent===t),[l,t]),p=(0,yH.useReducedMotion)();return(0,vi.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,vi.jsx)(hl.__experimentalItem,{className:q("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,vi.jsx)(ws,{icon:o,badge:r,trailing:(0,vi.jsx)(qe,{icon:f0,className:q("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,vi.jsx)(hl.__unstableAnimatePresence,{initial:!1,children:i&&(0,vi.jsx)(hl.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:pee,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,vi.jsx)(fu,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Kb=a(S(),1);function zR({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,Kb.jsx)(Wb,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Kb.jsx)(ws,{icon:o,badge:r,trailing:(0,Kb.jsx)(qb,{}),children:n})})}vt();ys();var bl=a(bt(),1),Xb=a(Oe(),1);Xe();var _H=a(Cn(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var vs=a(S(),1);import{useNavigate as uee}from"@wordpress/route";var fee=.3,vH=e=>({x:e==="forward"?100:-100,opacity:0}),mee={initial:vH,animate:{x:0,opacity:1},exit:vH};function UR({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Xb.isRTL)()?cp:fa,d=(0,_H.useReducedMotion)(),p=uee(),f=async u=>{u.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,vs.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,vs.jsx)(bl.__unstableAnimatePresence,{initial:!1,children:(0,vs.jsxs)(bl.__unstableMotion.div,{custom:n,variants:mee,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:fee,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,vs.jsxs)(To,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,vs.jsx)(je,{icon:l,onClick:f,label:(0,Xb.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,vs.jsx)(bl.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}vt();ys();var SH=a(bt(),1);Xe();var mu=a(Oe(),1),RH=a(ye(),1),CH=a(Ne(),1),kH=a(Lt(),1);on();import{Link as gee}from"@wordpress/route";import{unlock as hee}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Xt=a(S(),1),{Menu:Ia}=hee(SH.privateApis);function bee(){let{currentUser:e,logoutUrl:t}=(0,CH.useSelect)(i=>{let{getCurrentUser:s}=i(kH.store),{getDashboardContext:l}=i(ke);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,RH.useState)();return(0,Xt.jsx)(Pa.Provider,{delay:0,children:(0,Xt.jsxs)(Pa.Root,{children:[(0,Xt.jsxs)(Ia,{onOpenChange:()=>{},children:[(0,Xt.jsx)(Ia.TriggerButton,{render:(0,Xt.jsx)(Pa.Trigger,{"aria-label":(0,mu.__)("Account","spacepress-admin"),render:(0,Xt.jsx)(yo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,Xt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Xt.jsx)(qe,{size:22,icon:T0})})}),(0,Xt.jsxs)(Ia.Popover,{children:[(0,Xt.jsx)(Ia.Item,{render:(0,Xt.jsx)(gee,{to:"/profile"}),children:(0,Xt.jsx)(Ia.ItemLabel,{children:(0,mu.__)("Profile","spacepress-admin")})}),(0,Xt.jsx)(Ia.Item,{render:(0,Xt.jsx)("a",{href:t}),children:(0,Xt.jsx)(Ia.ItemLabel,{children:(0,mu.__)("Log out","spacepress-admin")})})]})]}),(0,Xt.jsx)(Pa.Popup,{children:(0,mu.__)("Account","spacepress-admin")})]})})}var EH=bee;we();vt();var Jb=a(Ne(),1),Ss=a(Oe(),1),JH=a(Lt(),1),QH=a(WR(),1);Xe();var wl=a(IH(),1),eB=a(Ab(),1),nC=a(ty(),1);xu();import{SiteIconLink as Iee}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Fr=a(S(),1),Aee={displayShortcut:wl.displayShortcut.primary("k"),ariaKeyShortcut:wl.rawShortcut.primary("k"),label:wl.shortcutAriaLabel.primary("k")};function Nee(){let{homeUrl:e,siteTitle:t}=(0,Jb.useSelect)(l=>{let{getEntityRecord:d}=l(JH.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,nC.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,Jb.useDispatch)(eB.store),n=(0,Ss.__)("Open command palette","spacepress-admin"),r=Aa(),i,s;return r?r==="/"?(i={href:tC(e,r),"aria-label":(0,Ss.__)("Back to site","spacepress-admin")},s=(0,Ss.__)("\u2190 Back to site","spacepress-admin")):(i={href:tC(e,r),"aria-label":(0,Ss.sprintf)((0,Ss.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,nC.filterURLForDisplay)(e):"/"),(0,Fr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Fr.jsx)(Iee,{to:"/","aria-label":(0,Ss.__)("Go to the Dashboard","spacepress-admin")}),(0,Fr.jsx)(qp,{...i,className:q("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,Fr.jsxs)("span",{children:[(0,Fr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,QH.decodeEntities)(t)}),(0,Fr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,Fr.jsx)(kn,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Fr.jsx)(je,{variant:"minimal",tone:"neutral",icon:ga,onClick:()=>o(),size:"compact",label:n,shortcut:Aee})})]})}var tB=Nee;var yu=a(M(),1),rB=a(Ne(),1);on();import{useMatches as Oee}from"@spacepress-admin/admin-toolkit";var oB=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},Mee=(e,t,o)=>{if(!o||o===e)return!1;let n=oB(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},Qb=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=oB(e),r=null,i=0;for(let s of t)s.to&&Mee(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},vl=(e,t)=>e?t.find(o=>o.id===e):void 0,rC=(e,t)=>{let o=vl(vl(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:rC(o.id,t)},nB=(e,t)=>{let o=vl(vl(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},iC=(e,t)=>{let o=vl(e,t);if(o)return o.parent_type==="submenu"?o.id:iC(vl(o.parent,t)?.id,t)};var Dee=(e,t)=>{if(e)return e.parent_type==="drilldown"?rC(e.id,t):iC(e.id,t)},sC=(e,t)=>{let o=Qb(e,t);return[Dee(o,t),nB(o?.id,t)]};function iB(){let e=Oee(),t=(0,rB.useSelect)(l=>l(ke).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,yu.useState)(()=>sC(o,t)[0]),[i,s]=(0,yu.useState)(()=>sC(o,t)[1]);return(0,yu.useEffect)(()=>{let[l,d]=sC(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}vt();var aB=a(bt(),1);Xe();var Rs=a(Oe(),1);import{Link as Lee}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var er=a(S(),1),Vee={info:$0,warning:l0,star:k_,bell:rp},sB={primary:"solid",secondary:"outline",link:"minimal"},Fee={info:(0,Rs.__)("Information","spacepress-admin"),warning:(0,Rs.__)("Warning","spacepress-admin"),urgent:(0,Rs.__)("Urgent","spacepress-admin"),error:(0,Rs.__)("Error","spacepress-admin")},Hee={info:"info",warning:"warning",urgent:"error",error:"error"};function cB({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Vee[e.icon]:void 0,o=e.action?.style&&sB[e.action.style]?sB[e.action.style]:"outline";return(0,er.jsx)(aB.Notice,{status:Hee[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,er.jsxs)(kn,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,er.jsx)(qe,{icon:t,size:24,"aria-label":(0,Rs.sprintf)((0,Rs.__)("%s notification","spacepress-admin"),Fee[e.severity]||e.severity)}),(0,er.jsxs)(kn,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,er.jsxs)(kn,{direction:"column",children:[(0,er.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,er.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,er.jsx)(yo,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,er.jsx)(Lee,{to:e.action.url}),children:e.action.text})]})]})})}var lB=a(M(),1);ys();var ex=a(Oe(),1),tx=a(bt(),1),Na=a(S(),1);import{Page as Bee}from"@spacepress-admin/admin-toolkit";var Ri=class extends lB.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,Na.jsx)(Bee,{title:(0,ex.__)("Something went wrong","spacepress-admin"),children:(0,Na.jsxs)(To,{direction:"column",gap:4,align:"flex-start",children:[(0,Na.jsx)("div",{style:{width:"100%"},children:(0,Na.jsx)(tx.Notice,{status:"error",isDismissible:!1,children:(0,ex.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Na.jsx)(tx.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,ex.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var ox=a(M(),1);vt();var dB=a(Ne(),1),nx=a(Oe(),1),pB=a(bt(),1);on();var Ht=a(S(),1);import{Link as jee,useNavigate as zee}from"@wordpress/route";import{unlock as Uee}from"@spacepress-admin/admin-toolkit";var{Menu:In}=Uee(pB.privateApis);function uB(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function fB(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!uB(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Wee(e){if(!(e.callback||!e.to))return uB(e)?(0,Ht.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,Ht.jsx)(jee,{to:e.to})}function $ee(e,t){return(0,Ht.jsx)(In.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:fB(e,t),children:e.label?(0,Ht.jsx)(In.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Gee(e,t){return(0,Ht.jsxs)(ox.default.Fragment,{children:[(0,Ht.jsx)(In.Separator,{}),(0,Ht.jsxs)(In.Group,{children:[e.label&&(0,Ht.jsx)(In.GroupLabel,{children:e.label}),aC(e.children,t)]})]},`group-${e.id}`)}function qee(e,t){return(0,Ht.jsxs)(In,{children:[(0,Ht.jsx)(In.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,Ht.jsx)(In.ItemLabel,{children:e.label})}),(0,Ht.jsx)(In.Popover,{children:aC(e.children,t)})]},`submenu-${e.id}`)}function aC(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?Gee({...o,children:n},t):qee({...o,children:n},t):$ee(o,t)})}function Yee({icon:e,item:t}){let[o,n]=(0,ox.useState)(!1),r=fB(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,Ht.jsx)(je,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,nx.sprintf)((0,nx.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Wee(t)})}function Kee({parent:e,icon:t,label:o}){let n=(0,dB.useSelect)(s=>s(ke).getMetaMenuItems(e),[e]),r=n.length,i=zee();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,Ht.jsx)(Yee,{icon:t,item:n[0]}):(0,Ht.jsxs)(In,{children:[(0,Ht.jsx)(In.TriggerButton,{render:(0,Ht.jsx)(je,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,Ht.jsx)(In.Popover,{className:"spacepress-admin-site-hub_help-menu",children:aC(n,i)})]})}var mB=Kee;var It=a(S(),1),gB=["home","content","commerce","data","site","extensions"],hB={content:(0,Cs.__)("Content","spacepress-admin"),commerce:(0,Cs.__)("Commerce","spacepress-admin"),data:(0,Cs.__)("Data","spacepress-admin"),site:(0,Cs.__)("Manage","spacepress-admin"),extensions:(0,Cs.__)("Extensions","spacepress-admin"),system:(0,Cs.__)("System","spacepress-admin")};function Xee(e,t){return t||(e in hB?hB[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function Zee(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:Xee(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!gB.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...gB,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Jee(){let e=(0,cC.useSelect)(g=>g(ke).getCurrentNudge(),[]),[t,o]=(0,Ma.useState)(),[n,r,i,s]=iB(),l=(0,cC.useSelect)(g=>g(ke).getMenuItems(),[]),d=(0,Ma.useMemo)(()=>l.find(g=>g.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",f=({id:g,direction:x})=>{o(x),r(g)},u=g=>{s(i===g?void 0:g)},m=(0,Ma.useMemo)(()=>l.filter(g=>g.parent===n),[l,n]),h=(0,Ma.useMemo)(()=>d?.parent!==void 0?l.find(({id:g})=>g===d.parent):l[0],[d,l]),b=g=>g.parent_type==="dropdown"?(0,It.jsx)(jR,{id:g.id,className:"spacepress-admin-sidebar-navigation-item",icon:g.icon,badge:g.badge,isExpanded:i===g.id,onToggle:()=>u(g.id),children:g.label},g.id):g.parent_type==="drilldown"?(0,It.jsx)(BR,{id:g.id,icon:g.icon,badge:g.badge,onNavigate:f,children:g.label},g.id):g.parent_type==="submenu"?(0,It.jsx)(zR,{id:g.id,to:g.to,icon:g.icon,badge:g.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:g.label},g.id):(0,It.jsx)(fu,{to:g.to,icon:g.icon,badge:g.badge,children:g.label},g.id),v=(0,Ma.useMemo)(()=>d?null:Zee(m),[d,m]);return(0,It.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,It.jsx)(tB,{}),(0,It.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,It.jsx)(UR,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t,navigationKey:p,onNavigate:f,content:v?(0,It.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:v.map(g=>(0,It.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":g.key,children:[g.label&&(0,It.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:g.label}),(0,It.jsx)("div",{role:"list",children:g.items.map(b)})]},g.key))}):(0,It.jsx)("div",{role:"list",children:m.map(b)})})}),e&&(0,It.jsx)(Ri,{children:(0,It.jsx)(cB,{nudge:e})}),(0,It.jsx)(To,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,It.jsxs)(To,{direction:"row",align:"center",justify:"space-between",children:[(0,It.jsx)(EH,{}),(0,It.jsx)(To,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,It.jsx)(mB,{parent:"wp-logo",icon:xp,label:(0,Cs.__)("Help","spacepress-admin")})})]})})]})}var lC=Jee;var Oa=a(Ab(),1),Da=a(ye(),1),_l=a(Oe(),1);uC();var ix=a(Ne(),1);import{useNavigate as ete}from"@wordpress/route";on();function tte(){let e=ete(),t=(0,ix.useSelect)(n=>n(ke).getMenuItems(),[]);return{commands:(0,Da.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,_l._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,_l.sprintf)((0,_l.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:HR(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,f=p?p.to:l.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function yB(){return(0,Oa.useCommandLoader)({name:"spacepress-admin/navigate",hook:tte}),null}function wB(){let e=(0,ix.useRegistry)(),t=rx(),o=(0,Da.useRef)(!1);(0,Da.useLayoutEffect)(()=>xB(()=>{o.current=!0,e.dispatch(Oa.store).open()}),[e]),(0,Da.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Oa.store).isOpen()?o.current||(e.dispatch(Oa.store).close(),wu("palette")):o.current=!1},Oa.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var sx=a(Ne(),1),vB="core",fC=!1;async function mC(){if(!fC){fC=!0;try{await(0,sx.resolveSelect)(vB).getPostTypes({per_page:-1})}catch{fC=!1}}}function ote(){try{let t=(0,sx.select)(vB)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var nte=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function rte(e,t){let o=t.filter(n=>n.slug!=="product");return nte.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function ite(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function ste(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=ite(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function gC(e,t){try{let o=ote(),n=e.flatMap(i=>rte(i.path,o));return{menuItems:ste(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}on();var hC=a(ye(),1);Si();var _B=a(Ne(),1),SB=a(Lt(),1);import{useEntityValidity as ate}from"@spacepress-admin/admin-toolkit";function ax(){let{isEntityValid:e,documentChanges:t}=ate(),o=(0,_B.useSelect)(i=>i(SB.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function bC(){let{isDirty:e}=ax();return(0,hC.useEffect)(()=>{zH(e)},[e]),(0,hC.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Sl=a(M(),1);import{unlock as cte}from"@spacepress-admin/admin-toolkit";import{privateApis as lte}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var xC=a(S(),1),{useRouterState:dte}=cte(lte),pte=150;function yC(){let{isLoading:e,isTransitioning:t}=dte({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,Sl.useState)(0),[r,i]=(0,Sl.useState)(!1);return(0,Sl.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},pte);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Sl.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,xC.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,xC.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}Si();vt();ys();var _C=a(Lt(),1),La=a(Ne(),1),OB=a(vu(),1),tr=a(Oe(),1);Xe();var DB=a(Ea(),1),Br=a(M(),1);import{errorMessage as gte,getNoticeFromSettledResults as hte,saveDirtyEntitiesSettled as bte,useBlocker as xte,useRouter as yte}from"@spacepress-admin/admin-toolkit";ki();var An=a(S(),1),wte={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function SC(){let e=yte(),t=(0,La.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=ax(),{clearEntityRecordEdits:s}=(0,La.useDispatch)(_C.store),{createErrorNotice:l}=(0,La.useDispatch)(DB.store),d=(0,La.useSelect)(T=>i.some(E=>T(_C.store).isSavingEntityRecord(E.kind,E.name,E.key)),[i]),[p,f]=(0,Br.useState)(!1),u=(0,Br.useRef)(!1),m=(0,Br.useRef)(!1),h=(0,Br.useRef)(i),b=(0,Br.useRef)(n);b.current=n;let v=(0,Br.useRef)(!1);v.current=o&&!r?.dirty;let g=p||d||!!r?.saving,x=xte({shouldBlockFn:({current:T,next:E})=>b.current&&T.pathname!==E.pathname&&!(v.current&&PB(T.pathname,E.pathname)),withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,Br.useEffect)(()=>e.subscribe("onResolved",({toLocation:T})=>{if(TB(T.pathname)||AB(),!!m.current){for(let E of h.current)E.key!==void 0&&s(E.kind,E.name,E.key);m.current=!1,h.current=[]}}),[s,e]);let y=o?(0,tr.__)("Save changes before leaving?","spacepress-admin"):(0,tr.__)("Fix errors before leaving?","spacepress-admin"),R=o?(0,tr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,tr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),w=(0,tr.__)("Discard changes","spacepress-admin"),_=o?(0,tr.__)("Save changes","spacepress-admin"):(0,tr.__)("Continue editing","spacepress-admin"),C=T=>void l(T,{...wte,icon:(0,An.jsx)(qe,{icon:O0})}),k=()=>{m.current=!1,h.current=[],x.reset?.()};return x.status==="blocked"?(0,An.jsx)(xi.Root,{open:!0,title:y,onOpenChange:T=>{T||k()},children:(0,An.jsxs)(xi.Popup,{children:[(0,An.jsxs)(xi.Header,{children:[(0,An.jsx)(xi.Heading,{}),(0,An.jsx)(xi.CloseIcon,{})]}),(0,An.jsx)("p",{children:R}),(0,An.jsxs)(xi.Footer,{children:[(0,An.jsx)(yo,{variant:"minimal",tone:"neutral",disabled:g,onClick:()=>{m.current=!0,h.current=[...i],(0,OB.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:w}),(0,An.jsx)(yo,{loading:o&&g,disabled:g,loadingAnnouncement:(0,tr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){k();return}if(!u.current){u.current=!0,f(!0),m.current=!1,h.current=[];try{let T=await bte({registry:t,dirtyEntityRecords:i});if(r?.dirty&&T.push(...await Promise.allSettled([r.save()])),T.every(I=>I.status==="fulfilled")){x.proceed();return}let E=hte({results:T,messages:{error:(0,tr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});E.kind==="error"&&C(E.message)}catch(T){C(gte(T,(0,tr.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:_})]})]})}):null}var Ve=a(S(),1),Mne=(0,At.lazy)(()=>import("@spacepress-admin/ai-agent")),One=(0,At.lazy)(()=>Promise.resolve().then(()=>(DU(),OU))),{Outlet:fk,useLoaderData:BU}=Tne(Nne),Dne=.2,Wl=(0,At.createContext)("");function Lne(e){let t=(0,At.useRef)(!1),o=mk({select:m=>m.location.pathname}),n=BU({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=Ine(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,dr.useSelect)(m=>({labels:!l&&i?m(VU.store).getPostType(i)?.labels:void 0,menuItems:m(ke).getMenuItems()}),[l,i]),{fullTitle:f,leafTitle:u}=(0,At.useMemo)(()=>{let m=l;!m&&i&&(m=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let h=Qb(o,p);if(m){let v=h?.label&&h.to!=="/"&&h.label!==m?h.label:void 0;return{fullTitle:LU(m,v,s),leafTitle:m}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?p.find(v=>v.id===h.parent)?.label:void 0;return{fullTitle:LU(h.label,b,s),leafTitle:h.label}},[o,l,i,d,p,s]);(0,At.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,At.useEffect)(()=>{u&&jH(u)},[u]),(0,At.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&Ane(u,"assertive")},[u])}function Vne(){let e=(0,dr.useSelect)(g=>g(ke).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=kne(),o=(0,Kx.useViewportMatch)("medium","<"),[n,r]=(0,At.useState)(!1),i=(0,Xr.__unstableUseNavigateRegions)(),s=(0,Kx.useReducedMotion)(),l=mk({select:g=>String(g.matches.at(-1)?.routeId??"")}),d=mk({select:g=>g.location.pathname});Lne(l),yB(),wB();let{createErrorNotice:p}=(0,dr.useDispatch)(Xx.store);function f(g){p((0,Ul.sprintf)((0,Ul.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),g))}let{canvas:u}=BU({from:l})??{};(0,At.useEffect)(()=>{r(!1)},[d,o]);let m=Qn(),h=u?.isPreview&&o&&!m;(0,At.useEffect)(()=>{BH(d)},[d]),(0,At.useEffect)(()=>{if(!e)return;let g=!0,x;return mC(),import("@spacepress-admin/ai-agent").then(({store:y})=>{g&&(x=y,(0,dr.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>gC((0,dr.select)(ke).getRoutes(),(0,dr.select)(ke).getMenuItems())}))}).catch(()=>{}),()=>{g=!1,x&&(0,dr.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,Ve.jsx)(je,{variant:"minimal",tone:"neutral",icon:o_,onClick:()=>r(!0),label:(0,Ul.__)("Open sidebar","spacepress-admin"),size:"compact"}),v={type:"tween",duration:s?0:Dne,ease:"easeOut"};return(0,Ve.jsx)(Xr.SlotFillProvider,{children:(0,Ve.jsxs)(Pne,{children:[(0,Ve.jsxs)(Yx.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Ve.jsx)(yC,{}),(0,Ve.jsxs)(Yx.ThemeProvider,{color:t.sidebar,children:[o&&!m&&(0,Ve.jsx)(Ene.SidebarToggleFill,{children:b}),(0,Ve.jsx)(bC,{}),(0,Ve.jsx)(SC,{}),(0,Ve.jsx)(FU.CommandMenu,{}),(0,Ve.jsx)(Xx.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Ve.jsx)("div",{...i,ref:i.ref,className:q("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,Ve.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Ve.jsx)(Xr.__unstableAnimatePresence,{children:o&&n&&(0,Ve.jsx)(Xr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:v,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:g=>{g.key==="Escape"&&r(!1)}})}),(0,Ve.jsx)(Xr.__unstableAnimatePresence,{children:o&&n&&!m&&(0,Ve.jsx)(Xr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:v,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Ve.jsx)(lC,{})})}),!o&&!m&&(0,Ve.jsx)(Cne,{ariaLabel:(0,Ul.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Ve.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Ve.jsx)(lC,{})})}),(0,Ve.jsx)(Wl.Provider,{value:"base",children:(0,Ve.jsx)(fk,{})}),(0,Ve.jsx)(Wl.Provider,{value:"stage",children:(0,Ve.jsx)(fk,{})}),(0,Ve.jsx)(Wl.Provider,{value:"inspector",children:(0,Ve.jsx)(fk,{})}),u&&(0,Ve.jsx)(Yx.ThemeProvider,{color:t.app,children:(0,Ve.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,Ve.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,Ve.jsx)("div",{className:q("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":h}),children:(0,Ve.jsx)(Ri,{children:(0,Ve.jsx)(At.Suspense,{fallback:null,children:(0,Ve.jsx)(One,{currentRouteId:l})})})})]})})]})})]})]}),(0,Ve.jsx)(HU.PluginArea,{onError:f}),e&&(0,Ve.jsx)(Ri,{children:(0,Ve.jsx)(At.Suspense,{fallback:null,children:(0,Ve.jsx)(Mne,{})})})]})})}var gk=Vne;ak();uk();function jU(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}hu();Si();xu();var an=a(S(),1),{createRootRoute:zne,createRoute:zU,createRouter:Une,createLazyRoute:Wne,createBrowserHistory:qU,useLoaderData:$ne,parseHref:YU}=jne(Fne),$l=e=>import(e);function yk({children:e,wrapperClassname:t}){let{themeColorSettings:o}=Bne();return(0,an.jsx)($U.ThemeProvider,{color:o.app,children:(0,an.jsx)("div",{className:q("spacepress-admin-layout__surface",t),children:(0,an.jsx)(Ri,{children:e})})})}function Gne(){let e=(0,wk.useContext)(Wl);if(!e)return(0,an.jsx)(gk,{});if(e==="stage")return(0,an.jsx)(yk,{wrapperClassname:"is-stage",children:(0,an.jsx)(Hne,{children:(0,an.jsx)(zu,{children:(0,an.jsx)("h1",{children:(0,GU.__)("Route not found","spacepress-admin")})})})})}var hk=zne({component:gk,loader:async()=>{await Promise.all([(0,bk.resolveSelect)(xk.store).getEntityRecord("root","__unstableBase"),(0,bk.resolveSelect)(xk.store).getCurrentUser()])}});function UU(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=Uu(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function qne(e,t){return function(){let{inspector:n}=$ne({from:e})??{};switch((0,wk.useContext)(Wl)){case"inspector":return t.inspector&&n?(0,an.jsx)(yk,{wrapperClassname:"is-inspector",children:(0,an.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,an.jsx)(yk,{wrapperClassname:"is-stage",children:(0,an.jsx)(t.stage,{})}):null}return null}}var WU=({search:e})=>({search:e});function Yne(e,t,o){return o?e.lazy(()=>$l(o).then(n=>Wne(t)({component:qne(t,n)}))):e}var Kne=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?zU({getParentRoute:()=>hk,loaderDeps:WU,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await $l(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await $l(n);if(s)return UU({...o,...s})(i)}}):zU({getParentRoute:()=>hk,loaderDeps:WU,path:o.path,loader:UU(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return Yne(r,o.path,o.content_module)});return hk.addChildren(t)};function KU(e){let t=Aa();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),xl(o)}function Xne(e){return qU({parseLocation:()=>{let t=new URL(window.location.href),o=oC(XR(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return YU(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of KR())n.set(r,i);return KU(`${window.location.pathname}?${n}`)}})}function Zne(){let e=Qn();return qU({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=oC(e?XR(t):t);return YU(o,window.history.state)},createHref:e?HH:KU})}function Jne(e){if(!Aa())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,Zb(i),s),e.replace=(r,i,s)=>n(r,Zb(i),s),e}var XU=(e=[])=>{let t=Kne(e),{mountPath:o}=gu(),n=jU(window.location.pathname,o)==="browser"?Zne():Xne(o),r=Jne(n);return Une({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:Gne,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};hu();Si();xu();on();var ZU=a(Ne(),1);on();var QU=a(S(),1);function JU(){let t=(0,ZU.useSelect)(r=>r(ke).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,QU.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var Gl=a(S(),1),{RouterProvider:tre}=ere(Qne);tW.default.use(Nk);function ore(){let e=(0,cn.useSelect)(o=>o(ke).getRoutes(),[]),t=(0,Zx.useMemo)(()=>XU(e),[e]);return(0,Gl.jsx)(tre,{router:t})}async function nre(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};GH(l),UH(l),ZH(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:f}=await $l(p.route_module);return{...p,...f}}return p})),e.forEach((0,cn.dispatch)(ke).registerRoute),t.forEach(p=>{(0,cn.dispatch)(ke).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,cn.dispatch)(ke).registerSiteHubHelpMenuItem(p.id,p)}),pH((0,cn.dispatch)(ke).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let f=await $l(p);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${p}:`,f)}})),r?.dashboard_widget_types&&(0,cn.dispatch)(ke).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,cn.dispatch)(ke).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,cn.dispatch)(ke).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,eW.createRoot)(s);return d.render((0,Gl.jsxs)(Zx.StrictMode,{children:[(0,Gl.jsx)(ore,{}),(0,Gl.jsx)(JU,{})]})),()=>{d.unmount();for(let p of e)(0,cn.dispatch)(ke).unregisterRoute(p.path);for(let p of t)(0,cn.dispatch)(ke).unregisterMenuItem(p.id);for(let p of o)(0,cn.dispatch)(ke).unregisterSiteHubHelpMenuItem(p.id)}}var rre=nre;var Zr=a(Ne(),1);on();function ire(e,t){(0,Zr.dispatch)(ke).updateMenuItem(e,t)}function sre(e){(0,Zr.dispatch)(ke).unregisterSiteHubHelpMenuItem(e)}function are(e){(0,Zr.dispatch)(ke).setNudges(e)}function cre(e){(0,Zr.dispatch)(ke).registerDashboardNotice(e)}function lre(e){(0,Zr.dispatch)(ke).unregisterDashboardNotice(e)}function dre(e,t){(0,Zr.dispatch)(ke).updateDashboardNotice(e,t)}function pre(e){(0,Zr.dispatch)(ke).registerModal(e)}function ure(e){(0,Zr.dispatch)(ke).unregisterModal(e)}function fre(e){(0,Zr.dispatch)(ke).setDashboardContext(e)}on();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}hu();Si();export{gC as buildSitemapData,rre as init,Qn as isEmbedded,mC as preloadSitemapData,cre as registerDashboardNotice,pre as registerModal,fre as setDashboardContext,are as setNudges,gu as siteConfig,ke as store,lre as unregisterDashboardNotice,ure as unregisterModal,sre as unregisterSiteHubHelpMenuItem,dre as updateDashboardNotice,ire as updateMenuItem};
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
