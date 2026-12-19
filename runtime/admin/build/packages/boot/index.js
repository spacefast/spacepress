import '__i18n__';
var A$=Object.create;var Sv=Object.defineProperty;var M$=Object.getOwnPropertyDescriptor;var N$=Object.getOwnPropertyNames;var D$=Object.getPrototypeOf,O$=Object.prototype.hasOwnProperty;var c=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ct=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Mt=(e,t)=>{for(var o in t)Sv(e,o,{get:t[o],enumerable:!0})},L$=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of N$(t))!O$.call(e,r)&&r!==o&&Sv(e,r,{get:()=>t[r],enumerable:!(n=M$(t,r))||n.enumerable});return e};var a=(e,t,o)=>(o=e!=null?A$(D$(e)):{},L$(t||!e||!e.__esModule?Sv(o,"default",{value:e,enumerable:!0}):o,e));var or=Ct((Sie,Uk)=>{"use strict";Uk.exports=window.ReactDOM});var Wk=Ct(_v=>{"use strict";var jk=or();_v.createRoot=jk.createRoot,_v.hydrateRoot=jk.hydrateRoot;var _ie});var Td=Ct((kie,Gk)=>{"use strict";Gk.exports=window.wp.apiFetch});var Vo=Ct((Iie,$k)=>{"use strict";$k.exports=window.wp.coreData});var st=Ct((Pie,qk)=>{"use strict";qk.exports=window.wp.data});var Ev=Ct((Tie,Yk)=>{"use strict";Yk.exports=window.wp.url});function jm(e){return e!=="attachment"&&!e.startsWith("wp_")}var kv=c(()=>{"use strict"});var I=Ct((Die,Jk)=>{"use strict";Jk.exports=window.React});var fs=Ct((Oie,eI)=>{"use strict";eI.exports=window.wp.theme});function tI(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=tI(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function V$(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=tI(e))&&(n&&(n+=" "),n+=t);return n}var K,Se=c(()=>{"use strict";K=V$});var Ye=Ct((Vie,oI)=>{"use strict";oI.exports=window.wp.i18n});function nt(e,t){let o=rI.useRef(nI);return o.current===nI&&(o.current=e(t)),o}var rI,nI,Fo=c(()=>{"use strict";"use client";rI=a(I(),1),nI={}});function Xo(e,t,o,n){let r=nt(sI).current;return F$(r,e,t,o,n)&&aI(r,[e,t,o,n]),r.callback}function iI(e){let t=nt(sI).current;return H$(t,e)&&aI(t,e),t.callback}function sI(){return{callback:null,cleanup:null,refs:[]}}function F$(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function H$(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function aI(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var gs=c(()=>{"use strict";Fo()});function Lc(e){return B$>=e}var cI,B$,Wm=c(()=>{"use strict";cI=a(I(),1),B$=parseInt(cI.version,10)});function Iv(e){if(!lI.isValidElement(e))return null;let t=e,o=t.props;return(Lc(19)?o?.ref:t.ref)??null}var lI,dI=c(()=>{"use strict";lI=a(I(),1);Wm()});function Ad(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Pv=c(()=>{"use strict"});function Oe(){}var vo,ze,Nt=c(()=>{"use strict";vo=Object.freeze([]),ze=Object.freeze({})});function pI(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var uI=c(()=>{"use strict"});function mI(e,t){return typeof e=="function"?e(t):e}var fI=c(()=>{"use strict"});function gI(e,t){return typeof e=="function"?e(t):e}var hI=c(()=>{"use strict"});function Je(e,t,o,n,r){if(!o&&!n&&!r&&!e)return Gm(t);let i=Gm(e);return t&&(i=Md(i,t)),o&&(i=Md(i,o)),n&&(i=Md(i,n)),r&&(i=Md(i,r)),i}function xI(e){if(e.length===0)return bI;if(e.length===1)return Gm(e[0]);let t=Gm(e[0]);for(let o=1;o<e.length;o+=1)t=Md(t,e[o]);return t}function Gm(e){return vI(e)?{...e(bI)}:z$(e)}function Md(e,t){return vI(t)?t(e):U$(e,t)}function z$(e){let t={...e};for(let o in t){let n=t[o];yI(o,n)&&(t[o]=wI(n))}return t}function U$(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Ad(e.style,n);break}case"className":{e[o]=Tv(e.className,n);break}default:yI(o,n)?e[o]=j$(e[o],n):e[o]=n}}return e}function yI(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function vI(e){return typeof e=="function"}function j$(e,t){return t?e?(...o)=>{let n=o[0];if(CI(n)){let i=n;Nd(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:wI(t):e}function wI(e){return e&&((...t)=>{let o=t[0];return CI(o)&&Nd(o),e(...t)})}function Nd(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Tv(e,t){return t?e?t+" "+e:t:e}function CI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var bI,RI=c(()=>{"use strict";Pv();bI={}});var Pi=c(()=>{"use strict";RI()});function ee(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=q$(n));let r=W$(t,o,n);if(o.enabled===!1)return null;let i=o.state??ze;return Y$(e,n,r,i)}function W$(e,t,o){let{className:n,style:r}=e,{state:i=ze,ref:s,props:l,stateAttributesMapping:p,enabled:d=!0}=t,u=d?mI(n,i):void 0,m=d?gI(r,i):void 0,g=d?pI(i,p):ze,h=d&&l?G$(l):void 0,b=d?Ad(g,h)??{}:ze;return typeof document<"u"&&(d?Array.isArray(s)?b.ref=iI([b.ref,Iv(o),...s]):b.ref=Xo(b.ref,Iv(o),s):Xo(null,null)),d?(u!==void 0&&(b.className=Tv(b.className,u)),m!==void 0&&(b.style=Ad(b.style,m)),b):ze}function G$(e){return Array.isArray(e)?xI(e):Je(void 0,e)}function q$(e){if(e?.$$typeof!==$$)return e;let t=hs.Children.toArray(e)[0];return hs.isValidElement(t)?t:e}function Y$(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=Je(o,t.props);return r.ref=o.ref,hs.cloneElement(t,r)}return K$(e,o)}function K$(e,t){return e==="button"?(0,Av.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Av.createElement)("img",{alt:"",...t,key:t.key}):hs.createElement(e,t)}var hs,Av,$$,Ee=c(()=>{"use strict";hs=a(I(),1);gs();dI();Pv();Nt();uI();fI();hI();Pi();Av=a(I(),1);$$=Symbol.for("react.lazy")});function X$(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var Z$,Te,Ft=c(()=>{"use strict";Z$=X$("https://base-ui.com/production-error","Base UI"),Te=Z$});var C=Ct((lse,SI)=>{"use strict";SI.exports=window.ReactJSXRuntime});var Q$,Dd,Mv=c(()=>{"use strict";Q$=a(I(),1),Dd={...Q$}});function W(e){let t=nt(eq).current;return t.next=e,J$(t.effect),t.trampoline}function eq(){let e={next:void 0,callback:tq,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function tq(){}var Nv,J$,Ke=c(()=>{"use strict";"use client";Mv();Fo();Nv=Dd.useInsertionEffect,J$=Nv&&Nv!==Dd.useLayoutEffect?Nv:e=>e()});var _I,oq,U,Ae=c(()=>{"use strict";"use client";_I=a(I(),1),oq=()=>{},U=typeof document<"u"?_I.useLayoutEffect:oq});function Vc(e){EI.useEffect(e,vo)}var EI,$m=c(()=>{"use strict";"use client";EI=a(I(),1);Nt()});function pn(){let e=nt(nr.create).current;return Vc(e.disposeEffect),e}var qm,yse,Dv,Ym,nr,$r=c(()=>{"use strict";"use client";Fo();$m();qm=null,yse=globalThis.requestAnimationFrame,Dv=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},Ym=new Dv,nr=class e{static create(){return new e}static request(t){return Ym.request(t)}static cancel(t){return Ym.cancel(t)}currentId=qm;request(t){this.cancel(),this.currentId=Ym.request(()=>{this.currentId=qm,t()})}cancel=()=>{this.currentId!==qm&&(Ym.cancel(this.currentId),this.currentId=qm)};disposeEffect=()=>this.cancel}});function Rr(e){return e==null?e:"current"in e?e.current:e}var Ov=c(()=>{"use strict"});function Lv(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var kI=c(()=>{"use strict"});var Ue={};Mt(Ue,{endingStyle:()=>Od,startingStyle:()=>fa});var fa,Od,Km=c(()=>{"use strict";fa="data-starting-style",Od="data-ending-style"});function nq(e){if(!Xm){let t=[];Xm=t,queueMicrotask(()=>{Xm=null,Vv.flushSync(()=>{for(let o of t)o()})})}Xm.push(e)}function Fc(e,t=!1,o=!1){let n=pn();return W((r,i=null)=>{n.cancel();let s=Rr(e);if(s==null)return;let l=s,p=()=>{if(!o){Vv.flushSync(r);return}nq(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function d(){Promise.all(Lv(l).map(u=>u.finished.then(Oe))).then(()=>{i?.aborted||p()},()=>{if(i?.aborted)return;if(Lv(l).some(m=>m.pending||m.playState!=="finished")){d();return}p()})}if(t){let u=fa;if(!l.hasAttribute(u)){n.request(d);return}let m=new MutationObserver(()=>{l.hasAttribute(u)||(m.disconnect(),d())});m.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>m.disconnect(),{once:!0});return}n.request(d)})}var Vv,Xm,Zm=c(()=>{"use strict";"use client";Vv=a(or(),1);$r();Ke();Nt();Ov();kI();Km();Xm=null});function Eo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=W(i),l=Fc(n,o,r);II.useEffect(()=>{if(!t)return;let p=new AbortController;return l(s,p.signal),()=>{p.abort()}},[t,o,s,l])}var II,qr=c(()=>{"use strict";"use client";II=a(I(),1);Ke();Zm()});var rq,iq,uo,Wt=c(()=>{"use strict";Km();rq={[fa]:""},iq={[Od]:""},uo={transitionStatus(e){return e==="starting"?rq:e==="ending"?iq:null}}});function rr(e,t=!1,o=!1,n=!1){let[r,i]=Fv.useState(e&&t?"idle":void 0),[s,l]=Fv.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),U(()=>{if(!e&&s&&r!=="ending"&&o){let p=nr.request(()=>{i("ending")});return()=>{nr.cancel(p)}}},[e,s,r,o]),U(()=>{if(!e||t||r===void 0)return;let p=nr.request(()=>{i(void 0)});return()=>{nr.cancel(p)}},[t,e,r]),U(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let p=nr.request(()=>{i("idle")});return()=>{nr.cancel(p)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var Fv,ga=c(()=>{"use strict";"use client";Fv=a(I(),1);Ae();$r()});var ha=c(()=>{"use strict";Nt()});function pt(){let e=nt(un.create).current;return Vc(e.disposeEffect),e}var Ld,un,ko=c(()=>{"use strict";"use client";Fo();$m();Ld=0,un=class e{static create(){return new e}currentId=Ld;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ld,o()},t)}isStarted(){return this.currentId!==Ld}clear=()=>{this.currentId!==Ld&&(clearTimeout(this.currentId),this.currentId=Ld)};disposeEffect=()=>this.clear}});var PI=c(()=>{"use strict"});var Use,jse,TI=c(()=>{"use strict";Wt();Use=Ue.startingStyle,jse=Ue.endingStyle});var AI=c(()=>{"use strict";PI();TI()});var Ne=Ct((Gse,MI)=>{"use strict";MI.exports=window.wp.element});function Bv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lq(document)),e.__wpStyleRuntime}function cq(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Hv}]`))if(o.getAttribute(Hv)===t)return!0;return!1}function NI(e,t,o){if(!e.head)return;let n=Bv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(cq(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Hv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function lq(e){let t=Bv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)NI(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function dq(e,t){let o=Bv();o.styles.set(e,t);for(let n of o.documents.keys())NI(n,e,t)}var Hv,Rn,bs=c(()=>{"use strict";Hv="data-wp-hash";typeof process>"u",dq("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Rn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function Uv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uq(document)),e.__wpStyleRuntime}function pq(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${zv}]`))if(o.getAttribute(zv)===t)return!0;return!1}function DI(e,t,o){if(!e.head)return;let n=Uv(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(pq(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(zv,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function uq(e){let t=Uv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)DI(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function mq(e,t){let o=Uv();o.styles.set(e,t);for(let n of o.documents.keys())DI(n,e,t)}var zv,mn,xs=c(()=>{"use strict";zv="data-wp-hash";typeof process>"u",mq("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');mn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Ti({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=ba.useRef(e!==void 0),[i,s]=ba.useState(()=>t),l=r&&e!==void 0?e:i,p=ba.useCallback(d=>{r||s(d)},[]);return[l,p]}var ba,Qm=c(()=>{"use strict";"use client";ba=a(I(),1)});function OI(){return Jm.useContext(jv)}var Jm,jv,Wv=c(()=>{"use strict";"use client";Jm=a(I(),1),jv=Jm.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function ys(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=W(r),[,s]=Ai.useState(0),l=nt(gq).current,p=nt(fq).current,d=Ai.useRef(0),u=Ai.useRef(!0),m=Ai.useRef(null),g=Ai.useRef(null),h=W(()=>{u.current||(u.current=!0,s(R=>R+1))}),b=W((R,_)=>{p.set(R,_),h()}),y=W(R=>{p.delete(R),h()}),f=W(R=>{let _=new Map;return o.current.length=0,n&&(n.current.length=0),R.forEach(E=>{_.set(E.element,{...E.registration.metadata??{},index:E.index}),o.current[E.index]=E.element,n&&(n.current[E.index]=E.registration.label!==void 0?E.registration.label:E.registration.textRef?.current?.textContent??E.element.textContent)}),d.current=o.current.length,_});function v(R){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||R.length<2)return;let _=new MutationObserver(P=>{if(!xq(P))return;let M=null;for(let A of R)if(A.isConnected){if(M&&VI(M,A)>0){_.disconnect(),h();return}M=A}});g.current=_;let E=new Set;for(let P=1;P<R.length;P+=1){let M=bq(R[P-1],R[P]);M&&E.add(M)}E.forEach(P=>_.observe(P,{childList:!0}))}let x=W(()=>{let[R,_]=hq(p),E=f(R),P=m.current,M=!P||P.length!==R.length||R.some((A,N)=>{let z=P[N];return A.index!==z.index||A.element!==z.element||A.registration.index!==z.registration.index||A.registration.metadata!==z.registration.metadata});v(_),m.current=R,u.current=!1,M&&(l.forEach(A=>A(E)),i(E))});U(()=>(!u.current&&m.current&&f(m.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,f]),U(()=>{u.current&&x()}),U(()=>()=>{g.current?.disconnect(),u.current=!0},[]);let S=W(R=>(l.add(R),()=>{l.delete(R)})),w=Ai.useMemo(()=>({register:b,unregister:y,subscribeMapChange:S,nextIndexRef:d}),[b,y,S,d]);return(0,LI.jsx)(jv.Provider,{value:w,children:t})}function fq(){return new Map}function gq(){return new Set}function hq(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,p={index:l??-1,element:s,registration:i};l===null?n.push(p):l>=0&&(t.add(l),o.push(p))});let r=0;return n.sort((i,s)=>VI(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function bq(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function xq(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function VI(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Ai,LI,Vd=c(()=>{"use strict";"use client";Ai=a(I(),1);Fo();Ke();Ae();Wv();LI=a(C(),1)});function tf(){let[,e]=ef.useState({});return ef.useCallback(()=>{e({})},[])}var ef,Gv=c(()=>{"use strict";"use client";ef=a(I(),1)});function yq(e,t="mui"){let o=of.useRef(void 0),n=tf(),r=e??o.current;return of.useEffect(()=>{o.current==null&&(FI+=1,o.current=`${t}-${FI}`,e==null&&n())},[e,t,n]),r}function vs(e,t){if(HI!==void 0){let o=HI();return e??(t?`${t}-${o}`:o)}return yq(e,t)}var of,FI,HI,Fd=c(()=>{"use strict";"use client";of=a(I(),1);Mv();Gv();FI=0;HI=Dd.useId});function Dt(e){return vs(e,"base-ui")}var Sn=c(()=>{"use strict";"use client";Fd()});function ne(e,t,o,n){let r=!1,i=!1,s=n??ze;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}function BI(e,t,o){let n=o??ze;return{reason:e,event:t??new Event("base-ui"),...n}}var ft=c(()=>{"use strict";Nt()});var G={};Mt(G,{cancelOpen:()=>Yq,chipRemovePress:()=>Pq,clearPress:()=>Iq,closePress:()=>Eq,closeWatcher:()=>Bq,decrementPress:()=>Mq,disabled:()=>Xq,drag:()=>Wq,escapeKey:()=>Hq,focusOut:()=>Fq,imperativeAction:()=>Jq,incrementPress:()=>Aq,initial:()=>Qq,inputBlur:()=>Oq,inputChange:()=>Nq,inputClear:()=>Dq,inputPaste:()=>Lq,inputPress:()=>Vq,itemPress:()=>_q,keyboard:()=>Uq,linkPress:()=>kq,listNavigation:()=>zq,missing:()=>Zq,none:()=>vq,outsidePress:()=>Sq,pointer:()=>jq,popupClose:()=>qq,scrub:()=>$q,siblingOpen:()=>Kq,swipe:()=>eY,trackPress:()=>Tq,triggerFocus:()=>Rq,triggerHover:()=>Cq,triggerPress:()=>wq,wheel:()=>Gq,windowResize:()=>tY});var vq,wq,Cq,Rq,Sq,_q,Eq,kq,Iq,Pq,Tq,Aq,Mq,Nq,Dq,Oq,Lq,Vq,Fq,Hq,Bq,zq,Uq,jq,Wq,Gq,$q,qq,Yq,Kq,Xq,Zq,Qq,Jq,eY,tY,zI=c(()=>{"use strict";vq="none",wq="trigger-press",Cq="trigger-hover",Rq="trigger-focus",Sq="outside-press",_q="item-press",Eq="close-press",kq="link-press",Iq="clear-press",Pq="chip-remove-press",Tq="track-press",Aq="increment-press",Mq="decrement-press",Nq="input-change",Dq="input-clear",Oq="input-blur",Lq="input-paste",Vq="input-press",Fq="focus-out",Hq="escape-key",Bq="close-watcher",zq="list-navigation",Uq="keyboard",jq="pointer",Wq="drag",Gq="wheel",$q="scrub",qq="popup-close",Yq="cancel-open",Kq="sibling-open",Xq="disabled",Zq="missing",Qq="initial",Jq="imperative-action",eY="swipe",tY="window-resize"});var ct=c(()=>{"use strict";zI()});function Hc(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:p,nextIndexRef:d}=OI(),u=xa.useRef(-1),[m,g]=xa.useState(i==null&&t?()=>{if(u.current===-1){let f=d.current;d.current+=1,u.current=f}return u.current}:-1),h=i??m,b=xa.useRef(null),y=xa.useCallback(f=>{let v=b.current;v&&l(v),b.current=f,f&&s(f,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return U(()=>{if(i==null)return p(f=>{let v=b.current?f.get(b.current)?.index:null;v!=null&&g(v)})},[i,p]),{ref:y,index:h}}var xa,nf=c(()=>{"use strict";"use client";xa=a(I(),1);Ae();Wv()});var fae,gae,UI=c(()=>{"use strict";Wt();fae=Ue.startingStyle,gae=Ue.endingStyle});var jI=c(()=>{"use strict"});var WI=c(()=>{"use strict"});function rf(){return typeof window<"u"}function oo(e){return sf(e)?(e.nodeName||"").toLowerCase():"#document"}function et(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Yr(e){var t;return(t=(sf(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function sf(e){return rf()?e instanceof Node||e instanceof et(e).Node:!1}function Le(e){return rf()?e instanceof Element||e instanceof et(e).Element:!1}function je(e){return rf()?e instanceof HTMLElement||e instanceof et(e).HTMLElement:!1}function Fn(e){return!rf()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof et(e).ShadowRoot}function va(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=no(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function GI(e){return/^(table|td|th)$/.test(oo(e))}function Hd(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function af(e){let t=Le(e)?no(e):e;return ya(t.transform)||ya(t.translate)||ya(t.scale)||ya(t.rotate)||ya(t.perspective)||!cf()&&(ya(t.backdropFilter)||ya(t.filter))||iY.test(t.willChange||"")||sY.test(t.contain||"")}function $I(e){let t=Sr(e);for(;je(t)&&!Er(t);){if(af(t))return t;if(Hd(t))return null;t=Sr(t)}return null}function cf(){return $v==null&&($v=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),$v}function Er(e){return/^(html|body|#document)$/.test(oo(e))}function no(e){return et(e).getComputedStyle(e)}function Bd(e){return Le(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Sr(e){if(oo(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Fn(e)&&e.host||Yr(e);return Fn(t)?t.host:t}function qI(e){let t=Sr(e);return Er(t)?(e.ownerDocument||e).body:je(t)&&va(t)?t:qI(t)}function _r(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=qI(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=et(r);if(i){let l=lf(s);return t.concat(s,s.visualViewport||[],va(r)?r:[],l&&o?_r(l):[])}else return t.concat(r,_r(r,[],o))}function lf(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var iY,sY,ya,$v,Rt=c(()=>{"use strict";iY=/transform|translate|scale|rotate|perspective|filter/,sY=/paint|layout|strict|content/,ya=e=>!!e&&e!=="none"});function YI(e=!1){let t=df.useContext(qv);if(t===void 0&&!e)throw new Error(Te(16));return t}var df,qv,Yv=c(()=>{"use strict";"use client";Ft();df=a(I(),1),qv=df.createContext(void 0)});function XI(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:KI.useMemo(()=>{let d={onKeyDown(u){o&&t&&u.key!=="Tab"&&u.preventDefault()}};return n||(d.tabIndex=r,!i&&o&&(d.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(d["aria-disabled"]=o),i&&(!t||l)&&(d.disabled=o),d},[n,o,t,s,l,i,r])}}var KI,ZI=c(()=>{"use strict";"use client";KI=a(I(),1)});function Pe(e){return e?.ownerDocument||document}var mo=c(()=>{"use strict";Rt()});function pf(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(et(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var QI=c(()=>{"use strict";mo()});function ro(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Bc.useRef(null),l=YI(!0),p=i??l!==void 0,{props:d}=XI({focusableWhenDisabled:o,disabled:t,composite:p,tabIndex:n,isNativeButton:r}),u=Bc.useCallback(()=>{let h=s.current;Kv(h)&&p&&t&&d.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,d.disabled,p]);U(u,[u]);let m=Bc.useCallback((h={})=>{let{onClick:b,onMouseDown:y,onKeyUp:f,onKeyDown:v,onPointerDown:x,...S}=h;return Je({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||y?.(w)},onKeyDown(w){if(t||(Nd(w),v?.(w),w.baseUIHandlerPrevented))return;let R=w.target===w.currentTarget,_=w.currentTarget,E=Kv(_),P=!r&&aY(_),M=R&&(r?E:!P),A=w.key==="Enter",N=w.key===" ",z=_.getAttribute("role"),k=z?.startsWith("menuitem")||z==="option"||z==="gridcell";if(R&&p&&N){if(w.defaultPrevented&&k)return;w.preventDefault(),(!r||E)&&(w.preventBaseUIHandler(),pf(_,w));return}if(!M||r||!N&&!A){R&&P&&N&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),A&&(w.preventBaseUIHandler(),pf(_,w)))},onKeyUp(w){if(!t){if(Nd(w),f?.(w),w.target===w.currentTarget&&r&&p&&Kv(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!p&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),pf(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}x?.(w)}},r?{type:"button"}:{role:"button"},d,S)},[t,d,p,r]),g=W(h=>{s.current=h,u()});return{getButtonProps:m,buttonRef:g}}function Kv(e){return je(e)&&e.tagName==="BUTTON"}function aY(e){return je(e)&&e.tagName==="A"&&!!e.href}var Bc,uf=c(()=>{"use strict";"use client";Bc=a(I(),1);Rt();Ke();Ae();Pi();Yv();ZI();QI()});var Mi=c(()=>{"use strict";uf()});function De(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var Kr=c(()=>{"use strict"});function gt(e){let t=nt(cY,e).current;return t.next=e,U(t.effect),t}function cY(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ni=c(()=>{"use strict";"use client";Ae();Fo()});var JI=c(()=>{"use strict"});var e5=c(()=>{"use strict"});var t5=c(()=>{"use strict"});var o5=c(()=>{"use strict"});var n5=c(()=>{"use strict"});var Hae,Bae,r5=c(()=>{"use strict";Wt();Hae=Ue.startingStyle,Bae=Ue.endingStyle});var i5=c(()=>{"use strict";e5();t5();WI();o5();n5();JI();r5()});function gY(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var hY,bY,s5,wa,Ca,mf=c(()=>{"use strict";({userAgent:hY,platform:bY,maxTouchPoints:s5}=gY()),wa=hY.toLowerCase(),Ca=bY.toLowerCase()});var Qv={};Mt(Qv,{android:()=>c5,apple:()=>Zv,ios:()=>Xv,linux:()=>yY,mac:()=>l5,windows:()=>xY});var Xv,a5,c5,l5,xY,yY,Zv,Jv=c(()=>{"use strict";mf();Xv=/^i(os$|p)/.test(Ca)||Ca==="macintel"&&s5>1,a5="android",c5=Ca===a5||wa.includes(a5),l5=!Xv&&Ca.startsWith("mac"),xY=Ca.startsWith("win"),yY=!c5&&/^(linux|chrome os)/.test(Ca),Zv=l5||Xv});var tw={};Mt(tw,{blink:()=>wY,gecko:()=>vY,webkit:()=>ew});var ew,vY,wY,d5=c(()=>{"use strict";mf();ew=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),vY=!ew&&wa.includes("firefox"),wY=!ew&&wa.includes("chrom")});var ow={};Mt(ow,{voiceOver:()=>CY});var CY,p5=c(()=>{"use strict";Jv();CY=Zv});var nw={};Mt(nw,{jsdom:()=>RY});var RY,u5=c(()=>{"use strict";mf();RY=/jsdom|happydom/.test(wa)});var rw={};Mt(rw,{iOS:()=>SY});var SY,m5=c(()=>{"use strict";SY="@supports (-webkit-touch-callout: none)"});var rt={};Mt(rt,{engine:()=>tw,env:()=>nw,mediaQuery:()=>rw,os:()=>Qv,screenReader:()=>ow});var f5=c(()=>{"use strict";Jv();d5();p5();u5();m5()});var _n=c(()=>{"use strict";f5()});function ff(e,t){return va(e)?e:t}function x5(e,t,o){return/hidden|clip/.test(e.getComputedStyle(ff(t,o)).overflowY)}function _Y(e){if(typeof document>"u")return!1;let t=Pe(e);return et(t).innerWidth-t.documentElement.clientWidth>0}function EY(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=Pe(e),n=o.documentElement,r=o.body,i=ff(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let p=i.offsetWidth;i.style.overflowY="hidden";let d=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,p===d}function kY(e){let t=Pe(e),o=t.documentElement,n=t.body,r=ff(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function IY(e){let t=Pe(e),o=t.documentElement,n=t.body,r=et(o),i=0,s=0,l=!1,p=nr.create();if(rt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function d(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),v=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,g5={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},b5=o.style.scrollBehavior,h5={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let x=o.scrollHeight>o.clientHeight,S=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",R=h.overflowX==="scroll"||b.overflowX==="scroll",_=Math.max(0,r.innerWidth-n.clientWidth),E=Math.max(0,r.innerHeight-n.clientHeight),P=parseFloat(b.marginTop)+parseFloat(b.marginBottom),M=parseFloat(b.marginLeft)+parseFloat(b.marginRight),A=ff(o,n);if(l=EY(e),l){o.style.scrollbarGutter=v,A.style.overflowY="hidden",A.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:v,overflowY:"hidden",overflowX:"hidden"}),(x||w)&&(o.style.overflowY="scroll"),(S||R)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:P||E?`calc(100dvh - ${P+E}px)`:"100dvh",width:M||_?`calc(100vw - ${M+_}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function u(){Object.assign(o.style,g5),Object.assign(n.style,h5),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=b5)}function m(){u(),p.request(d)}d();let g=De(r,"resize",m);return()=>{p.cancel(),u(),typeof r.removeEventListener=="function"&&g()}}function gf(e=!0,t=null){U(()=>{if(e)return PY.acquire(t)},[e,t])}var g5,h5,b5,iw,PY,sw=c(()=>{"use strict";"use client";Rt();Kr();_n();mo();Ae();ko();$r();g5={},h5={},b5="";iw=class{lockCount=0;restore=null;timeoutLock=un.create();timeoutUnlock=un.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=Pe(t),n=o.documentElement,r=o.body,i=et(n);if(x5(i,n,r)){let l=new i.MutationObserver(()=>{x5(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),p={attributes:!0};l.observe(n,p),l.observe(r,p),this.restore=()=>l.disconnect();return}let s=rt.os.ios||!_Y(t);this.restore=s?kY(t):IY(t)}},PY=new iw});function ut(e){e.preventDefault(),e.stopPropagation()}function y5(e){return"nativeEvent"in e}function Xr(e){return e.pointerType===""&&e.isTrusted?!0:rt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function zc(e){return rt.env.jsdom?!1:!rt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(rt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Hn(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function v5(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Bn=c(()=>{"use strict";_n()});function io(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function ae(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Fn(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Zo(e,t){let o=e;for(;o;){if(Le(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Fn(o)?o.host:null)}return null}function Ge(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var w5=c(()=>{"use strict";Rt()});var zd,aw,Di,Oi,Ud,Uc,jd=c(()=>{"use strict";zd="data-base-ui-focusable",aw="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Di="ArrowLeft",Oi="ArrowRight",Ud="ArrowUp",Uc="ArrowDown"});var D={};Mt(D,{align:()=>NY,anchorHidden:()=>dw,closed:()=>lw,endingStyle:()=>AY,open:()=>cw,side:()=>MY,startingStyle:()=>TY});var cw,lw,TY,AY,dw,MY,NY,C5=c(()=>{"use strict";Km();cw="data-open",lw="data-closed",TY=fa,AY=Od,dw="data-anchor-hidden",MY="data-side",NY="data-align"});var $e={};Mt($e,{popupOpen:()=>hf,pressed:()=>pw});var hf,pw,R5=c(()=>{"use strict";hf="data-popup-open",pw="data-pressed"});var DY,OY,LY,VY,FY,ws,bf,Ho,jc,be=c(()=>{"use strict";Wt();C5();R5();DY={[hf]:""},OY={[hf]:"",[pw]:""},LY={[cw]:""},VY={[lw]:""},FY={[dw]:""},ws={open(e){return e?DY:null}},bf={open(e){return e?OY:null}},Ho={open(e){return e?LY:VY},anchorHidden(e){return e?FY:null}},jc={...Ho,...uo}});var dce,Wd,xf=c(()=>{"use strict";be();dce=$e.popupOpen,Wd="data-trigger-disabled"});function Cs(e,t){if(!Le(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Wd);for(let[,n]of t.entries())if(ae(n,o))return!n.hasAttribute(Wd);return!1}function yf(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function S5(e){return e.matches("html,body")}function Li(e){return je(e)&&e.matches(aw)}function Gd(e){return Zo(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${aw}`)!=null}function $d(e){return e?e.getAttribute("role")==="combobox"&&Li(e):!1}function _5(e){if(!e||rt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Ra(e){return e?e.hasAttribute(zd)?e:e.querySelector(`[${zd}]`)||e:null}var Io=c(()=>{"use strict";Rt();_n();w5();jd();xf()});function HY(e,t){return t!=null&&!Hn(t)?0:typeof e=="function"?e():e}function kr(e,t,o){let n=HY(e,o);return typeof n=="number"?n:n?.[t]}function mw(e){return typeof e=="function"?e():e}function vf(e,t){return t||e==="click"||e==="mousedown"}function E5(e){return e?.includes("mouse")&&e!=="mousedown"}var qd=c(()=>{"use strict";Bn();Io()});function BY(e,t){e.current=t.current}function fw(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=fn.useRef(o),i=fn.useRef(o),s=fn.useRef(null),l=fn.useRef(null),p=pt();return U(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:kr(r.current,"open"),close:kr(o,"close")}},[o,s,r,i]),(0,k5.jsx)(I5.Provider,{value:fn.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:p}),[n,p]),children:t})}function gw(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=fn.useContext(I5),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:p,currentContextRef:d,hasProvider:u,timeout:m}=r,[g,h]=fn.useState(!1),b=fn.useRef(o);return U(()=>{b.current=o},[o]),U(()=>{function y(){d.current?.setIsInstantPhase(!1),i.current=null,d.current=null,s.current=p.current,m.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let f=n;return m.start(l,()=>{e.select("open")||i.current&&i.current!==f||y()}),()=>{(b.current||i.current!==f)&&m.clear()}}y()}},[o,n,i,s,l,p,d,m,e]),U(()=>{if(!o)return;let y=d.current,f=i.current;m.clear(),d.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:kr(p.current,"close")},f!==null&&f!==n?(h(!0),y?.setIsInstantPhase(!0),y?.onOpenChange(!1,ne(G.none))):(h(!1),y?.setIsInstantPhase(!1))},[o,n,e,i,s,p,d,m]),U(()=>()=>{if(i.current===n){if(d.current=null,!b.current)return;i.current=null,BY(s,p),m.clear()}},[d,i,s,n,p,m]),fn.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:g}),[i,u,s,g])}var fn,k5,I5,P5=c(()=>{"use strict";"use client";fn=a(I(),1);ko();Ae();qd();ft();ct();k5=a(C(),1),I5=fn.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new un,currentIdRef:{current:null},currentContextRef:{current:null}})});function Qo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Sa=c(()=>{"use strict"});var T5,Wc,Gc,Yd=c(()=>{"use strict";T5={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Wc={...T5,position:"fixed",margin:0,top:0,left:0},Gc={...T5,position:"absolute"}});var wf,A5,$c,hw=c(()=>{"use strict";"use client";wf=a(I(),1);Ae();_n();Yd();A5=a(C(),1),$c=wf.forwardRef(function(t,o){let[n,r]=wf.useState();return U(()=>{rt.screenReader.voiceOver&&rt.engine.webkit&&r("button")},[]),(0,A5.jsx)("span",{...t,ref:o,style:Wc,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Rf(e,t,o){return Ir(e,Rs(t,o))}function Qr(e,t){return typeof e=="function"?e(t):e}function Bo(e){return e.split("-")[0]}function zn(e){return e.split("-")[1]}function Sf(e){return e==="x"?"y":"x"}function Xd(e){return e==="y"?"height":"width"}function En(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Zd(e){return Sf(En(e))}function D5(e,t,o){o===void 0&&(o=!1);let n=zn(e),r=Zd(e),i=Xd(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Kd(s)),[s,Kd(s)]}function O5(e){let t=Kd(e);return[Cf(e),t,Cf(t)]}function Cf(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function WY(e,t,o){switch(e){case"top":case"bottom":return o?t?N5:M5:t?M5:N5;case"left":case"right":return t?UY:jY;default:return[]}}function L5(e,t,o,n){let r=zn(e),i=WY(Bo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Cf)))),i}function Kd(e){let t=Bo(e);return zY[t]+e.slice(t.length)}function GY(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function _f(e){return typeof e!="number"?GY(e):{top:e,right:e,bottom:e,left:e}}function Fi(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var Rs,Ir,Ss,Vi,Zr,zY,M5,N5,UY,jY,Jr=c(()=>{"use strict";Rs=Math.min,Ir=Math.max,Ss=Math.round,Vi=Math.floor,Zr=e=>({x:e,y:e}),zY={left:"right",right:"left",bottom:"top",top:"bottom"};M5=["left","right"],N5=["right","left"],UY=["top","bottom"],jY=["bottom","top"]});function Ef(e,t,o){return Math.floor(e/t)!==o}function Un(e,t){return t<0||t>=e.length}function _a(e,t){return zo(e.current,{disabledIndices:t})}function qc(e,t){return zo(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function V5(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:p}=o,d=()=>zo(e,{startingIndex:t,decrement:n,disabledIndices:s}),u,m=!1;if(!r)u=n?Math.max(l,d()):Math.min(p,d());else if(n?t<=l:t>=p){let g=n?-1:e.length;i&&t!==g?u=-1:(u=n?p:l,m=!0)}else u=d();return{index:Un(e,u)?-1:u,wrapped:m}}function zo(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&Pr(e,i,n));return i}function F5(e,{event:t,orientation:o,loopFocus:n,onLoop:r,rtl:i,cols:s,disabledIndices:l,minIndex:p,maxIndex:d,prevIndex:u,stopEvent:m=!1}){let g=u,h;if(t.key===Ud?h="up":t.key===Uc&&(h="down"),h){let b=[],y=[],f=!1,v=0;{let M=null,A=-1;e.forEach((N,z)=>{if(N==null)return;v+=1;let k=Zo(N,'[role="row"]');k&&(f=!0),(k!==M||A===-1)&&(M=k,A+=1,b[A]=[]),b[A].push(z),y[z]=A})}let x=!1,S=0;if(f)for(let M of b){let A=M.length;A>S&&(S=A),A!==s&&(x=!0)}let w=x&&v<e.length,R=S||s,_=M=>{if(!x||u===-1)return;let A=y[u];if(A==null)return;let N=b[A].indexOf(u),z=M==="up"?-1:1;for(let k=A+z,T=0;T<b.length;T+=1,k+=z){if(k<0||k>=b.length){if(!n||w)return;if(k=k<0?b.length-1:0,r){let F=Math.min(N,b[k].length-1),Z=b[k][F]??b[k][0],B=r(t,u,Z);k=y[B]??k}}let O=b[k];for(let F=Math.min(N,O.length-1);F>=0;F-=1){let Z=O[F];if(!Pr(e,Z,l))return Z}}},E=M=>{if(!w||u===-1)return;let A=u%R,N=M==="up"?-R:R,z=d-d%R,k=Vi(d/R)+1;for(let T=u-A+N,O=0;O<k;O+=1,T+=N){if(T<0||T>d){if(!n)return;T=T<0?z:0}let F=Math.min(T+R-1,d);for(let Z=Math.min(T+A,F);Z>=T;Z-=1)if(!Pr(e,Z,l))return Z}};m&&ut(t);let P=_(h)??E(h);if(P!==void 0)g=P;else if(u===-1)g=h==="up"?d:p;else if(g=zo(e,{startingIndex:u,amount:R,decrement:h==="up",disabledIndices:l}),n){if(h==="up"&&(u-R<p||g<0)){let M=u%R,A=d%R,N=d-(A-M);A===M?g=d:g=A>M?N:N-R,r&&(g=r(t,u,g))}h==="down"&&u+R>d&&(g=zo(e,{startingIndex:u%R-R,amount:R,disabledIndices:l}),r&&(g=r(t,u,g)))}Un(e,g)&&(g=u)}if(o==="both"){let b=Vi(u/s);t.key===(i?Di:Oi)&&(m&&ut(t),u%s!==s-1?(g=zo(e,{startingIndex:u,disabledIndices:l}),n&&Ef(g,s,b)&&(g=zo(e,{startingIndex:u-u%s-1,disabledIndices:l}),r&&(g=r(t,u,g)))):n&&(g=zo(e,{startingIndex:u-u%s-1,disabledIndices:l}),r&&(g=r(t,u,g))),Ef(g,s,b)&&(g=u)),t.key===(i?Oi:Di)&&(m&&ut(t),u%s!==0?(g=zo(e,{startingIndex:u,decrement:!0,disabledIndices:l}),n&&Ef(g,s,b)&&(g=zo(e,{startingIndex:u+(s-u%s),decrement:!0,disabledIndices:l}),r&&(g=r(t,u,g)))):n&&(g=zo(e,{startingIndex:u+(s-u%s),decrement:!0,disabledIndices:l}),r&&(g=r(t,u,g))),Ef(g,s,b)&&(g=u));let y=Vi(d/s)===b;Un(e,g)&&(n&&y?(g=t.key===(i?Oi:Di)?d:zo(e,{startingIndex:u-u%s-1,disabledIndices:l}),r&&(g=r(t,u,g))):g=u)}return g}function Pr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!Ea(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function $Y(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Ea(e,t=e?no(e):null){return!e||!e.isConnected||!t||$Y(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var ka=c(()=>{"use strict";Jr();Rt();Bn();jd();Io()});function YY(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Fn(o)?o.host:null}function xw(e){for(let t of Array.from(e.children))if(oo(t)==="summary")return t;return null}function KY(e,t){let o=xw(t);return!!o&&(e===o||ae(o,e))}function H5(e){let t=e?oo(e):"";return e!=null&&e.matches(qY)&&(t!=="summary"||e.parentElement!=null&&oo(e.parentElement)==="details"&&xw(e.parentElement)===e)&&(t!=="details"||xw(e)==null)&&(t!=="input"||e.type!=="hidden")}function B5(e){if(!H5(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=YY(t)){let o=t!==e,n=oo(t)==="slot";if(t.hasAttribute("inert")||o&&oo(t)==="details"&&!t.open&&!KY(e,t)||t.hasAttribute("hidden")||!n&&!XY(t,o))return!1}return!0}function XY(e,t){let o=no(e);return t?o.display!=="none":Ea(e,o)}function z5(e){let t=e.tabIndex;if(t<0){let o=oo(e);if(o==="details"||o==="audio"||o==="video"||je(e)&&e.isContentEditable)return 0}return t}function bw(e){if(oo(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function ZY(e,t){let o=bw(e);if(!o)return!0;let n=t.find(r=>{let i=bw(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=bw(r);return i?.name===o.name&&i.form===o.form})===o}function U5(e){if(je(e)&&oo(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return je(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function j5(e,t){U5(e).forEach(o=>{H5(o)&&t.push(o),j5(o,t)})}function W5(e,t,o){U5(e).forEach(n=>{je(n)&&n.matches(t)&&o.push(n),W5(n,t,o)})}function kf(e){return B5(e)&&z5(e)>=0}function yw(e){let t=[];return j5(e,t),t.filter(B5)}function Qd(e){let t=yw(e);return t.filter(o=>z5(o)>=0&&ZY(o,t))}function G5(e,t){let o=Qd(e),n=o.length;if(n===0)return;let r=io(Pe(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function If(e){return G5(Pe(e).body,1)||e}function Pf(e){return G5(Pe(e).body,-1)||e}function Ia(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!ae(o,n)}function $5(e){Qd(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function vw(e){let t=[];W5(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var qY,Tf=c(()=>{"use strict";Rt();mo();Io();ka();qY='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function ir(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...ir(e,r.id,o)])}function ww(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Yc=c(()=>{"use strict"});function ei(e){return`data-base-ui-${e}`}var Jd=c(()=>{"use strict"});function Kc(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Af);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Oe;let s=requestAnimationFrame(i);return Af=s,()=>{Af===s&&(cancelAnimationFrame(s),Af=0)}}var Af,Cw=c(()=>{"use strict";Nt();Af=0});function Z5(e){return e?Fn(e)?e.host:Z5(e.parentNode):null}function QY(e,t,o,{mark:n=!0}){let r=Y5(t,e),i=n?X5(t,K5(r),new Set(r)):[],s=[],l=[];if(o){let p=Y5(t,Array.from(t.querySelectorAll("[aria-live]"))),d=r.concat(p);X5(t,K5(d),new Set(d)).forEach(m=>{let g=m.getAttribute("aria-hidden"),h=g!==null&&g!=="false",b=(ep.get(m)||0)+1;ep.set(m,b),s.push(m),b===1&&h&&Mf.add(m),h||m.setAttribute("aria-hidden","true")})}return n&&i.forEach(p=>{let d=(tp.get(p)||0)+1;tp.set(p,d),l.push(p),d===1&&p.setAttribute(q5,"")}),Rw+=1,()=>{s.forEach(p=>{let d=(ep.get(p)||0)-1;ep.set(p,d),d||(Mf.has(p)||p.removeAttribute("aria-hidden"),Mf.delete(p))}),n&&l.forEach(p=>{let d=(tp.get(p)||0)-1;tp.set(p,d),d||p.removeAttribute(q5)}),Rw-=1,Rw||(ep=new WeakMap,Mf=new WeakSet,tp=new WeakMap)}}function Sw(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=Pe(e[0]).body;return QY(e,r,o,{mark:n})}var q5,ep,Mf,tp,Rw,Y5,K5,X5,Q5=c(()=>{"use strict";Rt();mo();q5="data-base-ui-inert",ep=new WeakMap,Mf=new WeakSet,tp=new WeakMap,Rw=0;Y5=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=Z5(o);return e.contains(n)?n:null}).filter(o=>o!=null),K5=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},X5=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{oo(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var J5,Nf,JY,eK,Xce,Zce,Df,eP,tP,_s=c(()=>{"use strict";J5={style:{transition:"none"}},Nf="data-base-ui-click-trigger",JY="data-base-ui-swipe-ignore",eK="data-swipe-ignore",Xce=`[${JY}]`,Zce=`[${eK}]`,Df={fallbackAxisSide:"none"},eP={fallbackAxisSide:"end"},tP={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Of(e={}){let{ref:t,container:o,componentProps:n=ze,elementProps:r}=e,i=vs(),l=Ew()?.portalNode,[p,d]=Ht.useState(null),[u,m]=Ht.useState(null),g=W(f=>{f!==null&&m(f)}),h=Ht.useRef(null);U(()=>{if(o===null){h.current&&(h.current=null,m(null),d(null));return}let f=(o&&(sf(o)?o:o.current))??l??document.body;if(f==null){h.current&&(h.current=null,m(null),d(null));return}h.current!==f&&(h.current=f,m(null),d(f))},[o,l]);let b=ee("div",n,{ref:[t,g],props:[{id:i,[tK]:""},r]}),y=p&&b?_w.createPortal(b,p):null;return{node:u,nodeId:Ht.isValidElement(b)?b.props.id:void 0,subtree:y}}var Ht,_w,Pa,oP,Ew,tK,Ta,Lf=c(()=>{"use strict";"use client";Ht=a(I(),1),_w=a(or(),1);Rt();Kr();Sa();Fd();Ae();Ke();Nt();hw();Tf();ft();ct();Jd();Ee();_s();Pa=a(C(),1),oP=Ht.createContext(null),Ew=()=>Ht.useContext(oP),tK=ei("portal");Ta=Ht.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:p,...d}=t,{node:u,nodeId:m,subtree:g}=Of({container:l,ref:o,componentProps:t,elementProps:d}),h=Ht.useRef(null),b=Ht.useRef(null),y=Ht.useRef(null),f=Ht.useRef(null),[v,x]=Ht.useState(null),S=Ht.useRef(!1),w=v?.modal,R=v?.open,_=!!v&&!v.modal&&v.open&&!!u;Ht.useEffect(()=>{if(!u||w)return;function P(M){u&&M.relatedTarget&&Ia(M)&&(M.type==="focusin"?S.current&&(vw(u),S.current=!1):($5(u),S.current=!0))}return Qo(De(u,"focusin",P,!0),De(u,"focusout",P,!0))},[u,w]),U(()=>{!u||R!==!0||!S.current||(vw(u),S.current=!1)},[R,u]);let E=Ht.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:y,afterInsideRef:f,portalNode:u,setFocusManagerState:x}),[u]);return(0,Pa.jsxs)(Ht.Fragment,{children:[g,(0,Pa.jsxs)(oP.Provider,{value:E,children:[_&&u&&(0,Pa.jsx)($c,{"data-type":"outside",ref:h,onFocus:P=>{if(Ia(P,u))y.current?.focus();else{let M=v?v.domReference:null;Pf(M)?.focus()}}}),_&&u&&(0,Pa.jsx)("span",{role:p,"aria-owns":m,style:tP}),u&&_w.createPortal(s,u),_&&u&&(0,Pa.jsx)($c,{"data-type":"outside",ref:b,onFocus:P=>{if(Ia(P,u))f.current?.focus();else{let M=v?v.domReference:null;If(M)?.focus(),v?.closeOnFocusOut&&v?.onOpenChange(!1,ne(G.focusOut,P.nativeEvent))}}})]})]})})});function nP(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var rP=c(()=>{"use strict"});var Aa,oK,nK,rK,Es,sr,Hi=c(()=>{"use strict";"use client";Aa=a(I(),1),oK=a(C(),1),nK=Aa.createContext(null),rK=Aa.createContext(null),Es=()=>Aa.useContext(nK)?.id||null,sr=e=>{let t=Aa.useContext(rK);return e??t}});function iK(e,t){let o=et(Ge(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Xr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function kw(){ks=ks.filter(e=>e.deref()?.isConnected)}function sP(e){kw(),e&&oo(e)!=="body"&&(ks.push(new WeakRef(e)),ks.length>iP&&(ks=ks.slice(-iP)))}function aP(){return kw(),ks[ks.length-1]?.deref()}function sK(e){return e?kf(e)?e:Qd(e)[0]||e:null}function cP(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=yw(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return kf(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Ma(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:p=!0,closeOnFocusOut:d=!0,openInteractionType:u="",nextFocusableElement:m,previousFocusableElement:g,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:y}=e,f=t.useState("open"),v=t.useState("domReferenceElement"),x=t.useState("floatingElement"),{events:S,dataRef:w}=t.context,R=W(()=>w.current.floatingContext?.nodeId),_=r===!1,E=$d(v)&&_,P=gt(r),M=gt(i),A=gt(s),N=gt(u),z=gt(f),k=sr(b),T=Ew(),O=Uo.useRef(!1),F=Uo.useRef(!1),Z=Uo.useRef(!1),B=Uo.useRef(null),V=Uo.useRef(""),H=Uo.useRef(""),Q=Uo.useRef(null),q=Uo.useRef(null),oe=Xo(Q,h,T?.beforeInsideRef),L=Xo(q,T?.afterInsideRef),Y=pt(),te=pt(),J=pn(),ye=T!=null,se=Ra(x),Ce=W((ce=se)=>ce?Qd(ce):[]),_e=W(()=>y?.().filter(ce=>ce!=null)??[]);Uo.useEffect(()=>{if(n||!p)return;function ce(de){de.key==="Tab"&&ae(se,io(Pe(se)))&&Ce().length===0&&!E&&ut(de)}let xe=Pe(se);return De(xe,"keydown",ce)},[n,se,p,E,Ce]),Uo.useEffect(()=>{if(n||!f)return;let ce=Pe(se);function xe(){Z.current=!1}function de(Ie){let le=Ge(Ie),Me=_e(),$=ae(x,le)||ae(v,le)||ae(T?.portalNode,le)||Me.some(fe=>fe===le||ae(fe,le));Z.current=!$,H.current=Ie.pointerType||"keyboard",Zo(le,`[${Nf}]`)&&(F.current=!0,te.start(0,()=>{F.current=!1}))}function pe(){H.current="keyboard"}return Qo(De(ce,"pointerdown",de,!0),De(ce,"pointerup",xe,!0),De(ce,"pointercancel",xe,!0),De(ce,"keydown",pe,!0),xe)},[n,x,v,se,f,T,te,_e]),Uo.useEffect(()=>{if(n||!d)return;let ce=Pe(se);function xe(){F.current=!0,te.start(0,()=>{F.current=!1})}function de(Me){let $=Ge(Me);kf($)&&(B.current=$)}function pe(Me){let $=Me.relatedTarget,fe=Me.currentTarget,Fe=Ge(Me);p&&$==null&&Fe!=null&&ae(x,Fe)&&sP(Fe),queueMicrotask(()=>{let We=R(),j=t.context.triggerElements,X=_e(),Re=$?.hasAttribute(ei("focus-guard"))&&[Q.current,q.current,T?.beforeInsideRef.current,T?.afterInsideRef.current,T?.beforeOutsideRef.current,T?.afterOutsideRef.current,Rr(g),Rr(m)].includes($),re=!(ae(v,$)||ae(x,$)||ae($,x)||ae(T?.portalNode,$)||X.some(he=>he===$||ae(he,$))||j.hasMatchingElement(he=>ae(he,$))||Re||k&&(ir(k.nodesRef.current,We).find(he=>ae(he.context?.elements.floating,$)||ae(he.context?.elements.domReference,$))||ww(k.nodesRef.current,We).find(he=>[he.context?.elements.floating,Ra(he.context?.elements.floating)].includes($)||he.context?.elements.domReference===$)));if(fe===v&&se&&cP(se),l&&fe!==v&&!Ea(Fe)&&io(ce)===ce.body){if(je(se)&&(se.focus(),l==="popup")){J.request(()=>{se.focus()});return}let he=Ce(),dt=B.current,bt=(dt&&he.includes(dt)?dt:null)||he[he.length-1]||se;je(bt)&&bt.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(E||!p)&&$&&re&&!F.current&&(E||$!==aP())&&(O.current=!0,t.setOpen(!1,ne(G.focusOut,Me)))})}function Ie(){Z.current||(w.current.insideReactTree=!0,Y.start(0,()=>{w.current.insideReactTree=!1}))}let le=je(v)?v:null;if(!(!x&&!le))return Qo(le&&De(le,"focusout",pe),le&&De(le,"pointerdown",xe),x&&De(x,"focusin",de),x&&De(x,"focusout",pe),x&&T&&De(x,"focusout",Ie,!0))},[n,v,x,se,p,k,T,t,d,l,Ce,E,R,w,Y,te,J,m,g,_e]),Uo.useEffect(()=>{if(n||!x||!f)return;let ce=Array.from(T?.portalNode?.querySelectorAll(`[${ei("portal")}]`)||[]),de=(k?ww(k.nodesRef.current,R()):[]).find(fe=>$d(fe.context?.elements.domReference||null))?.context?.elements.domReference,Ie=[...[x,...ce,Q.current,q.current,T?.beforeOutsideRef.current,T?.afterOutsideRef.current,..._e()],de,Rr(g),Rr(m),E?v:null].filter(fe=>fe!=null),le=Sw(Ie,{ariaHidden:p||E,mark:!1}),Me=[x,...ce].filter(fe=>fe!=null),$=Sw(Me);return()=>{$(),le()}},[f,n,v,x,p,T,E,k,R,m,g,_e]),U(()=>{if(!f||n||!je(se))return;V.current="",H.current="";let ce=Pe(se),xe=io(ce);queueMicrotask(()=>{let de=P.current,pe=typeof de=="function"?de(N.current||""):de;if(pe===void 0||pe===!1||ae(se,xe))return;let le=null,Me=()=>(le==null&&(le=Ce(se)),le[0]||se),$;pe===!0||pe===null?$=Me():$=Rr(pe),$=$||Me();let fe=ae(se,io(ce)),Fe=w.current.openEvent,We=Fe?.type==="mousedown"&&Xr(Fe);Kc($,{sync:We,preventScroll:$===se,shouldFocus(){if(!z.current)return!1;if(fe)return!0;let j=io(ce);return!(j!==$&&ae(se,j))}})})},[n,f,se,Ce,P,N,z,w]);let me=Uo.useRef(null);U(()=>{if(n||!se){me.current=null;return}me.current&&(me.current.cancelled=!0,me.current=null);let ce=Pe(se),xe=io(ce),de=N.current==null;sP(xe);function pe(le){if(le.open||(V.current=iK(le.nativeEvent,H.current)),(le.reason===G.focusOut&&le.triggerElement?.hasAttribute(ei("focus-guard"))||le.reason===G.triggerHover&&le.nativeEvent.type==="mouseleave")&&(O.current=!0),le.reason===G.outsidePress)if(le.nested)O.current=!1;else if(Xr(le.nativeEvent)||zc(le.nativeEvent))O.current=!1;else{let Me=!1;Pe(se).createElement("div").focus({get preventScroll(){return Me=!0,!1}}),Me?O.current=!1:O.current=!0}}S.on("openchange",pe);function Ie(le){let Me=M.current,$=typeof Me=="function"?Me(le):Me;if($===void 0||$===!1)return null;$===null&&($=!0);let fe=v?.isConnected?v:null,Fe=xe?.isConnected&&oo(xe)!=="body"?xe:null,We=de?Fe||fe:fe||Fe;return We||(We=aP()||null),typeof $=="boolean"?We:Rr($)||We||null}return()=>{S.off("openchange",pe);let le=io(ce),Me=_e(),$=ae(x,le)||Me.some(X=>X===le||ae(X,le))||k&&ir(k.nodesRef.current,R(),!1).some(X=>ae(X.context?.elements.floating,le)),fe=M.current,Fe=V.current,We=Ie(Fe),j={cancelled:!1};me.current=j,queueMicrotask(()=>{me.current===j&&(me.current=null);let X=sK(We),Re=A.current??typeof fe!="boolean";if(!j.cancelled&&fe&&!O.current&&je(X)&&(!(!Re&&X!==le&&le!==ce.body)||$)){let re={preventScroll:!0};Fe==="keyboard"&&(re.focusVisible=!0),X.focus(re)}O.current=!1})}},[n,x,se,M,A,N,S,k,v,R,_e]),U(()=>{if(!rt.engine.webkit||f||!x)return;let ce=io(Pe(x));!je(ce)||!Li(ce)||ae(x,ce)&&ce.blur()},[f,x]),U(()=>{if(!(n||!T))return T.setFocusManagerState({modal:p,closeOnFocusOut:d,open:f,onOpenChange:t.setOpen,domReference:v}),()=>{T.setFocusManagerState(null)}},[n,T,p,f,t,d,v]),U(()=>{if(!(n||!se))return cP(se),()=>{queueMicrotask(kw)}},[n,se]);let ve=!n&&(p?!E:!0)&&(ye||p);return(0,op.jsxs)(Uo.Fragment,{children:[ve&&(0,op.jsx)($c,{"data-type":"inside",ref:oe,onFocus:ce=>{if(p){let xe=Ce();Kc(xe[xe.length-1])}else T?.portalNode&&(O.current=!1,Ia(ce,T.portalNode)?If(v)?.focus():Rr(g??T.beforeOutsideRef)?.focus())}}),o,ve&&(0,op.jsx)($c,{"data-type":"inside",ref:L,onFocus:ce=>{p?Kc(Ce()[0]):T?.portalNode&&(d&&(O.current=!0),Ia(ce,T.portalNode)?Pf(v)?.focus():Rr(m??T.afterOutsideRef)?.focus())}})]})}var Uo,op,iP,ks,lP=c(()=>{"use strict";"use client";Uo=a(I(),1);Rt();Kr();Sa();gs();Ni();Ke();Ae();ko();_n();$r();mo();hw();Io();Bn();Tf();Yc();ka();ft();ct();Jd();Cw();Q5();Lf();Hi();_s();Ov();op=a(C(),1);iP=20,ks=[]});function Bi(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:p=G.triggerPress}=t,d=e.context.dataRef,u=np.useRef(void 0),m=pn(),g=pt(),h=np.useMemo(()=>{function b(f,v,x,S){let w=ne(p,v,x);f&&S==="touch"&&l>0?g.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(f,w)}function y(f,v,x){let S=d.current.openEvent,w=e.select("domReferenceElement")!==v;return f&&w||!f||!r?!0:S&&(typeof s=="function"?s():s)?!x(S.type):!1}return{onPointerDown(f){u.current=Hn(f.pointerType,!0)&&zc(f.nativeEvent)?"virtual":f.pointerType},onMouseDown(f){let v=u.current,x=f.nativeEvent,S=e.select("open");if(f.button!==0||n==="click"||Hn(v,!0)&&i)return;let w=y(S,f.currentTarget,P=>P==="click"||P==="mousedown"),R=Ge(x),_=Li(R);if(_||v==="virtual"){b(w,x,_?R:f.currentTarget,v);return}let E=f.currentTarget;m.request(()=>{b(w,x,E,v)})},onClick(f){if(n==="mousedown-only")return;let v=u.current;if(n==="mousedown"&&v){u.current=void 0;return}if(Hn(v,!0)&&i)return;let x=e.select("open"),S=y(x,f.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(S,f.nativeEvent,f.currentTarget,v)},onKeyDown(){u.current=void 0}}},[d,n,i,p,e,s,r,m,g,l]);return np.useMemo(()=>o?{reference:h}:ze,[o,h])}var np,dP=c(()=>{"use strict";"use client";np=a(I(),1);$r();ko();Nt();Io();Bn();ft();ct()});function aK(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",p=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",d=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,m=i.x,g=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),m-=o||0,g-=n||0,(!r||p)&&(m=s&&t.x!=null?t.x:m,g=l&&t.y!=null?t.y:g),r=!0,{width:d,height:u,x:m,y:g,top:g,right:m+d,bottom:g+u,left:m}}}}function pP(e){return e!=null&&e.clientX!=null}function Iw(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,p=kn.useRef(!1),d=kn.useRef(null),[u,m]=kn.useState(),[g,h]=kn.useState([]),b=W(S=>{e.set("positionReference",S)}),y=W((S,w,R)=>{p.current||l.current.openEvent&&!pP(l.current.openEvent)||e.set("positionReference",aK(R??s,{x:S,y:w,axis:n,dataRef:l,pointerType:u}))}),f=W(S=>{r?d.current||(y(S.clientX,S.clientY,S.currentTarget),h([])):y(S.clientX,S.clientY,S.currentTarget)}),v=Hn(u)?i:r;kn.useEffect(()=>{if(!o){b(s);return}if(!v)return;function S(){d.current?.(),d.current=null}let w=et(i);function R(_){let E=Ge(_);ae(i,E)?S():y(_.clientX,_.clientY)}return!l.current.openEvent||pP(l.current.openEvent)?d.current=De(w,"mousemove",R):b(s),S},[v,o,i,l,s,e,y,b,g]),kn.useEffect(()=>()=>{e.set("positionReference",null)},[e]),kn.useEffect(()=>{o&&!i&&(p.current=!1)},[o,i]),kn.useEffect(()=>{!o&&r&&(p.current=!0)},[o,r]);let x=kn.useMemo(()=>{function S(w){m(w.pointerType)}return{onPointerDown:S,onPointerEnter:S,onMouseMove:f,onMouseEnter:f}},[f]);return kn.useMemo(()=>o?{reference:x,trigger:x}:{},[o,x])}var kn,uP=c(()=>{"use strict";"use client";kn=a(I(),1);Kr();Ke();Rt();Io();Bn()});function cK(){return!1}function lK(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function zi(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=cK,bubbles:l,externalTree:p}=t,d=e.useState("open"),u=e.useState("floatingElement"),{dataRef:m,events:g}=e.context,h=sr(p),b=W(typeof r=="function"?r:()=>!1),y=typeof r=="function"?b:r,f=y!==!1,v=W(()=>i),{escapeKey:x,outsidePress:S}=lK(l),w=Jo.useRef(!1),R=Jo.useRef(!1),_=Jo.useRef(!1),E=Jo.useRef(!1),P=Jo.useRef(!1),M=Jo.useRef(""),A=Jo.useRef(null),N=pt(),z=pt(),k=pt(),T=W(()=>{z.clear(),m.current.insideReactTree=!1}),O=W(L=>{let Y=m.current.floatingContext?.nodeId;return(h?ir(h.nodesRef.current,Y):[]).some(J=>J.context?.open&&!J.context.dataRef.current[L])}),F=W(L=>yf(L,e.select("floatingElement"))||yf(L,e.select("domReferenceElement"))),Z=W(L=>{s()&&e.setOpen(!1,ne(G.triggerPress,L.nativeEvent))}),B=W(L=>{if(!d||!o||!n||L.key!=="Escape")return;let Y=y5(L)?L.nativeEvent:L;if(P.current||Y.isComposing||!x&&O("__escapeKeyBubbles"))return;let te=ne(G.escapeKey,Y);e.setOpen(!1,te),te.isCanceled||L.preventDefault(),!x&&!te.isPropagationAllowed&&L.stopPropagation()}),V=W(()=>{m.current.insideReactTree=!0,z.start(0,T)}),H=W(L=>{if(!d||!o||L.button!==0)return;let Y=Ge(L.nativeEvent);ae(e.select("floatingElement"),Y)&&(w.current||(w.current=!0,R.current=!1))}),Q=W(L=>{!d||!o||(L.defaultPrevented||L.nativeEvent.defaultPrevented)&&w.current&&(R.current=!0)});Jo.useEffect(()=>{function L(Y){Y.open||(E.current=!1)}return g.on("openchange",L),()=>{g.off("openchange",L)}},[g]),Jo.useEffect(()=>T,[T]),Jo.useEffect(()=>{if(!d||!o)return d||(E.current=!1,P.current=!1,M.current="",A.current=null),T;m.current.__escapeKeyBubbles=x,m.current.__outsidePressBubbles=S;let L=new un,Y=Pe(u);function te(){k.clear(),P.current=!0}function J(){P.current=!0,k.start(rt.engine.webkit?5:0,()=>{P.current=!1})}function ye(){_.current=!0,L.start(0,()=>{_.current=!1})}function se(){w.current=!1,R.current=!1}function Ce(){let j=M.current,X=j==="pen"||!j?"mouse":j,Re=v(),re=typeof Re=="function"?Re():Re;return typeof re=="string"?re:re[X]}function _e(j){let X=Ce();return X==="intentional"&&j.type!=="click"||X==="sloppy"&&j.type==="click"}function me(j){let X=m.current.floatingContext?.nodeId,Re=h&&ir(h.nodesRef.current,X).some(re=>yf(j,re.context?.elements.floating));return F(j)||Re}function ve(j){if(_e(j)){j.type!=="click"&&!F(j)&&(L.clear(),_.current=!1),T();return}if(m.current.insideReactTree){T();return}let X=Ge(j),Re=`[${ei("inert")}]`,re=Le(X)?X.getRootNode():null,he=Array.from((Fn(re)?re:Pe(e.select("floatingElement"))).querySelectorAll(Re)),dt=e.context.triggerElements;if(X&&(dt.hasElement(X)||dt.hasMatchingElement(ot=>ae(ot,X))))return;let bt=Le(X)?X:null;for(;bt&&!Er(bt);){let ot=Sr(bt);if(Er(ot)||!Le(ot))break;bt=ot}if(!(he.length&&Le(X)&&!S5(X)&&!ae(X,e.select("floatingElement"))&&he.every(ot=>!ae(bt,ot)))){if(je(X)&&!("touches"in j)){let ot=Er(X),at=no(X),sn=/auto|scroll/,jr=ot||sn.test(at.overflowX),tr=ot||sn.test(at.overflowY),Ko=jr&&X.clientWidth>0&&X.scrollWidth>X.clientWidth,wn=tr&&X.clientHeight>0&&X.scrollHeight>X.clientHeight,an=at.direction==="rtl",cn=wn&&(an?j.offsetX<=X.offsetWidth-X.clientWidth:j.offsetX>X.clientWidth),Pt=Ko&&j.offsetY>X.clientHeight;if(cn||Pt)return}if(!me(j)){if(Ce()==="intentional"){if(j.detail!==0&&!Xr(j)&&!E.current)return;if(_.current){L.clear(),_.current=!1;return}}typeof y=="function"&&!y(j)||O("__outsidePressBubbles")||(e.setOpen(!1,ne(G.outsidePress,j)),T())}}}function ce(j){Ce()!=="sloppy"||j.pointerType==="touch"||!e.select("open")||!o||F(j)||ve(j)}function xe(j){if(Ce()!=="sloppy"||!e.select("open")||!o||F(j))return;let X=j.touches[0];X&&(A.current={startTime:Date.now(),startX:X.clientX,startY:X.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},N.start(1e3,()=>{A.current&&(A.current.dismissOnTouchEnd=!1,A.current.dismissOnMouseDown=!1)}))}function de(j,X){let Re=Ge(j);if(!Re)return;let re=De(Re,j.type,()=>{X(j),re()})}function pe(j){M.current="touch",de(j,xe)}function Ie(j){N.clear(),j.type==="pointerdown"&&(j.button===0&&(E.current=!0),M.current=j.pointerType),!(j.type==="mousedown"&&A.current&&!A.current.dismissOnMouseDown)&&de(j,X=>{X.type==="pointerdown"?ce(X):ve(X)})}function le(j){if(j.type==="pointercancel"&&(E.current=!1),!w.current)return;let X=R.current;if(se(),Ce()==="intentional"){if(j.type==="pointercancel"){X&&ye();return}if(!me(j)){if(X){ye();return}typeof y=="function"&&!y(j)||(L.clear(),_.current=!0,T())}}}function Me(j){if(Ce()!=="sloppy"||!A.current||F(j))return;let X=j.touches[0];if(!X)return;let Re=Math.abs(X.clientX-A.current.startX),re=Math.abs(X.clientY-A.current.startY),he=Math.sqrt(Re*Re+re*re);he>5&&(A.current.dismissOnTouchEnd=!0),he>10&&(ve(j),N.clear(),A.current=null)}function $(j){de(j,Me)}function fe(j){Ce()!=="sloppy"||!A.current||F(j)||(A.current.dismissOnTouchEnd&&ve(j),N.clear(),A.current=null)}function Fe(j){de(j,fe)}let We=Qo(n&&Qo(De(Y,"keydown",B),De(Y,"compositionstart",te),De(Y,"compositionend",J)),f&&Qo(De(Y,"click",Ie,!0),De(Y,"pointerdown",Ie,!0),De(Y,"pointerup",le,!0),De(Y,"pointercancel",le,!0),De(Y,"mousedown",Ie,!0),De(Y,"mouseup",le,!0),De(Y,"touchstart",pe,{capture:!0,passive:!0}),De(Y,"touchmove",$,{capture:!0,passive:!0}),De(Y,"touchend",Fe,{capture:!0,passive:!0})));return()=>{We(),L.clear(),se(),_.current=!1}},[m,u,n,f,y,d,o,x,S,B,T,v,O,F,h,e,N,k]);let q=Jo.useMemo(()=>({onKeyDown:B,onPointerDown:Z,onClick:Z}),[B,Z]),oe=Jo.useMemo(()=>({onKeyDown:B,onPointerDown:Q,onMouseDown:Q,onClickCapture:V,onMouseDownCapture(L){V(),H(L)},onPointerDownCapture(L){V(),H(L)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,H,Q]);return Jo.useMemo(()=>o?{reference:q,floating:oe,trigger:q}:{},[o,q,oe])}var Jo,mP=c(()=>{"use strict";"use client";Jo=a(I(),1);Kr();Sa();mo();Ke();ko();Rt();_n();Hi();ft();ct();Jd();Io();Bn();Yc()});var fP=c(()=>{"use strict"});var Xc,Vf=c(()=>{"use strict";Ft();ft();ct();Xc=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Te(99,this.componentName,t,this.componentName));o.setOpen(!0,ne(G.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ne(G.imperativeAction))}}});function gP(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),p=t.useState("activeTriggerElement"),d=t.useState(o?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),U(()=>{let m={open:l,floatingId:r,referenceElement:p,floatingElement:d};Le(p)&&(m.domReferenceElement=p),n.state.positionReference===n.state.referenceElement&&(m.positionReference=p),n.update(m)},[l,r,p,d,n]),n.context.onOpenChange=u,n.context.nested=i,n}var hP=c(()=>{"use strict";"use client";Ae();Rt()});function Zc(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=W(r),{mounted:p,setMounted:d,transitionStatus:u}=rr(t,!1,!1,s),m=t?!1:n;U(()=>{t&&l(!1)},[t,l]);let g=Pw.useRef(p),h=Pw.useRef(!1),b=tf(),y=()=>{g.current=!1,d(!1),i()};U(()=>{g.current=p,h.current&&(h.current=!1,!t&&p&&y())});let f=W(()=>{if(g.current){if(t){h.current=!0,b();return}y()}});return Eo({enabled:p&&!t&&!m,open:t,ref:o,onComplete(){t||f()}}),{mounted:p,transitionStatus:u,preventUnmountingOnClose:m,forceUnmount:f}}var Pw,Ff=c(()=>{"use strict";"use client";Pw=a(I(),1);Ke();Ae();Gv();ga();qr()});function yP(e){return t=>t==="touch"?e.current:!0}function Hf(e,t=!1){let o=vs(),n=Es()!=null,r=nt(()=>e(o,n)).current;return gP({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function Bf({handle:e,store:t}){return U(()=>e.attachStore(t),[e,t]),null}function bP(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function dK(e,t){let o=Tw.useRef(null);return W(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),bP(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),bP(t))})}function Aw(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function rp(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function vP(e,t,o,n={}){let r=o.reason,i=r===G.triggerHover,s=t&&r===G.triggerFocus,l=!t&&(r===G.triggerPress||r===G.escapeKey),p=rp(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let d=()=>{let u=Aw(e.state,t,o.trigger,p()),m={...n.extraState,...u};s?m.instantType="focus":l?m.instantType="dismiss":i&&(m.instantType=void 0),e.update(m)};i?xP.flushSync(d):d()}function zf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=dK(e,o),s=W(p=>{let d=o.select("open"),u=o.select("activeTriggerId");if(u===e){let m={activeTriggerElement:p,...d?n:null};o.update(m);return}if(u==null&&d&&!o.state.openedWithoutTrigger){let m={activeTriggerId:e??null,activeTriggerElement:p,...n};o.update(m)}}),l=W(p=>{i(p),p&&s(p)});return U(()=>(l(t.current),()=>l(null)),[l,t,o,e]),U(()=>{if(r){let p={activeTriggerElement:t.current,...n};o.update(p)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function Uf(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=Tw.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");U(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let p=e.context.triggerElements.size,d={};e.state.triggerCount!==p&&(d.triggerCount=p);let u=e.select("activeTriggerId"),m=null;if(u){let g=e.context.triggerElements.getById(u);if(g)n.current=u,g!==e.state.activeTriggerElement&&(d.activeTriggerElement=g);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){d.activeTriggerId=h,d.activeTriggerElement=b,n.current=h;break}d.activeTriggerId===void 0&&(n.current===u?m=u:n.current=null)}}else n.current=null;if(!m&&!u&&!e.state.openedWithoutTrigger&&p===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[h,b]=g.value;d.activeTriggerId=h,d.activeTriggerElement=b,n.current=h}}(d.triggerCount!==void 0||d.activeTriggerId!==void 0||d.activeTriggerElement!==void 0)&&e.update(d),m&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===m&&!e.context.triggerElements.getById(m)){let g=ne(G.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function jf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Zc({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return nt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Wf(e,t){e.useSyncedValues(t),U(()=>()=>{e.update({activeTriggerProps:ze,inactiveTriggerProps:ze,popupProps:ze})},[e])}function wP(e,t){U(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),U(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Tw,xP,Is,Gf=c(()=>{"use strict";"use client";Tw=a(I(),1),xP=a(or(),1);Nt();Fd();Ke();Ae();Fo();jd();Hi();hP();Ff();ft();ct();Is={tabIndex:-1,[zd]:""}});var ti,CP=c(()=>{"use strict";ti=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var RP=c(()=>{"use strict"});function ip(){return{s:mK,v:void 0,o:null,p:null}}function fK(e){return e instanceof _P?e.deref():e}function gK(e,t={}){let o=ip(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,p,d=0,u=!1;function m(){l>=r&&(s=o,o=ip(),l=0)}function g(){let h=o,{length:b}=arguments;for(let v=0,x=b;v<x;v++){let S=arguments[v];if(typeof S=="function"||typeof S=="object"&&S!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let R=w.get(S);R===void 0?(h=ip(),w.set(S,h)):h=R}else{let w=h.p;w===null&&(h.p=w=new Map);let R=w.get(S);R===void 0?(h=ip(),w.set(S,h),l++):h=R}}if(h.s===$f)return h.v;if(s!==null){let v=s;for(let x=0,S=b;x<S;x++){let w=arguments[x],R;if(typeof w=="function"||typeof w=="object"&&w!==null){let _=v.o;R=_!==null?_.get(w):void 0}else{let _=v.p;R=_!==null?_.get(w):void 0}if(R===void 0){v=null;break}v=R}if(v!==null&&v.s===$f){let x=h;return x.s=$f,x.v=v.v,m(),v.v}}let y=h,f=e.apply(null,arguments);if(d++,n){let v=fK(p);v!=null&&n(v,f)&&(f=v,d!==0&&d--),p=typeof f=="object"&&f!==null||typeof f=="function"?new _P(f):f}return y.s=$f,y.v=f,i&&m(),f}return g.clearCache=()=>{o=ip(),s=null,l=0,g.resetResultsCount()},g.resultsCount=()=>d,g.resetResultsCount=()=>{d=0},g}function hK(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function bK(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function xK(e){let t=Array.isArray(e[0])?e[0]:e;return bK(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function EP(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,p={},d=r.pop();typeof d=="object"&&(p=d,d=r.pop()),hK(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);let u={...o,...p},{memoize:m,memoizeOptions:g=[],argsMemoize:h=gK,argsMemoizeOptions:b=[]}=u,y=SP(g),f=SP(b),v=xK(r),x=m(function(){return i++,d.apply(null,arguments)},...y),S=!0,w=h(function(){s++;let{length:_}=v,E=new Array(_);for(let P=0;P<_;P++)E[P]=v[P].apply(null,arguments);return l=x.apply(null,E),l},...f);return Object.assign(w,{resultFunc:d,memoizedResultFunc:x,dependencies:v,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:m,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function yK(e){let t;return{get(o){return t&&e(t.key,o)?t.value:Mw},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function vK(e,t){let o=[];function n(l){let p=o.findIndex(d=>t(d.key,l));if(p>-1){let d=o[p];return p>0&&(o.splice(p,1),o.unshift(d)),d.value}return Mw}function r(l,p){o.unshift({key:l,value:p}),o.length>e&&o.pop()}function i(l,p){let d=o,{length:u}=d;for(let m=0;m<u;m++){let g=d[m];if(p(g.value,l))return g}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function CK(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function Nw(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=wK,maxSize:r=1,resultEqualityCheck:i}=o,s=CK(n),l=0,p=r<=1?yK(s):vK(r,s);function d(){let u=p.get(arguments);if(u===Mw){if(u=e.apply(null,arguments),l++,i){let m=p.findMatchingEntry(u,i);m&&(u=m.value,l!==0&&l--)}p.put(arguments,u)}return u}return d.clearCache=()=>{p.clear(),d.resetResultsCount()},d.resultsCount=()=>l,d.resetResultsCount=()=>{l=0},d}var pK,uK,_P,mK,$f,Mw,SP,wK,Dw=c(()=>{"use strict";pK=class{constructor(e){this.value=e}deref(){return this.value}},uK=()=>typeof WeakRef>"u"?pK:WeakRef,_P=uK(),mK=0,$f=1;Mw=Symbol("NOT_FOUND");SP=e=>Array.isArray(e)?e:[e];wK=(e,t)=>e===t});var kP=c(()=>{"use strict";Dw()});var IP,RK,SK,Jde,PP=c(()=>{"use strict";Ft();Dw();kP();IP={maxSize:1,equalityCheck:Object.is},RK=EP({memoize:Nw,memoizeOptions:IP}),SK=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...IP,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[m=>m,s]:n,p=l.length-1,d=s.length===0?0:s.length-p;if(d<0||d>3)throw new Error(Te(2));return(m,g,h,b)=>{let y=m.__cacheKey__;y||(y={id:i},m.__cacheKey__=y,i+=1);let f=r.get(y);if(!f){let v=l,x=[void 0,void 0,void 0];switch(d){case 0:break;case 1:{v=[...l.slice(0,-1),()=>x[0],s];break}case 2:{v=[...l.slice(0,-1),()=>x[0],()=>x[1],s];break}default:{v=[...l.slice(0,-1),()=>x[0],()=>x[1],()=>x[2],s];break}}o&&(v=[...v,o]),f=RK(...v),f.selectorArgs=x,r.set(y,f)}switch(d){case 3:f.selectorArgs[2]=b;case 2:f.selectorArgs[1]=h;case 1:f.selectorArgs[0]=g;case 0:default:}switch(d){case 0:return f(m);case 1:return f(m,g);case 2:return f(m,g,h);default:return f(m,g,h,b)}}}},Jde=SK()});var AP=Ct(TP=>{"use strict";var Qc=I();function _K(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var EK=typeof Object.is=="function"?Object.is:_K,kK=Qc.useState,IK=Qc.useEffect,PK=Qc.useLayoutEffect,TK=Qc.useDebugValue;function AK(e,t){var o=t(),n=kK({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return PK(function(){r.value=o,r.getSnapshot=t,Ow(r)&&i({inst:r})},[e,o,t]),IK(function(){return Ow(r)&&i({inst:r}),e(function(){Ow(r)&&i({inst:r})})},[e]),TK(o),o}function Ow(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!EK(e,o)}catch{return!0}}function MK(e,t){return t()}var NK=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?MK:AK;TP.useSyncExternalStore=Qc.useSyncExternalStore!==void 0?Qc.useSyncExternalStore:NK});var sp=Ct((ope,MP)=>{"use strict";MP.exports=AP()});var DP=Ct(NP=>{"use strict";var qf=I(),DK=sp();function OK(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var LK=typeof Object.is=="function"?Object.is:OK,VK=DK.useSyncExternalStore,FK=qf.useRef,HK=qf.useEffect,BK=qf.useMemo,zK=qf.useDebugValue;NP.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=FK(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=BK(function(){function p(h){if(!d){if(d=!0,u=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return m=b}return m=h}if(b=m,LK(u,h))return b;var y=n(h);return r!==void 0&&r(b,y)?(u=h,b):(u=h,m=y)}var d=!1,u,m,g=o===void 0?null:o;return[function(){return p(t())},g===null?void 0:function(){return p(g())}]},[t,o,n,r]);var l=VK(e,i[0],i[1]);return HK(function(){s.hasValue=!0,s.value=l},[l]),zK(l),l}});var LP=Ct((rpe,OP)=>{"use strict";OP.exports=DP()});function FP(){return Vw}function HP(e){Lw.push(e)}function ap(e){let t=(o,n)=>{let r=nt(UK).current,i;try{Vw=r;for(let s of Lw)s.before(r);i=e(o,n);for(let s of Lw)s.after(r);r.didInitialize=!0}finally{Vw=void 0}return i};return t.displayName=e.displayName||e.name,t}function Yf(e){return VP.forwardRef(ap(e))}function UK(){return{didInitialize:!1}}var VP,Lw,Vw,Jc=c(()=>{"use strict";VP=a(I(),1);Fo();Lw=[]});function Kf(e,t,o,n,r){return WK(e,t,o,n,r)}function GK(e,t,o,n,r){let i=BP.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,Fw.useSyncExternalStore)(e.subscribe,i,i)}function $K(e,t,o,n,r){let i=FP();if(!i)return GK(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function qK(e,t,o,n,r){return(0,zP.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var BP,Fw,zP,jK,WK,Xf=c(()=>{"use strict";BP=a(I(),1),Fw=a(sp(),1),zP=a(LP(),1);Wm();Jc();jK=Lc(19),WK=jK?$K:qK;HP({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,Fw.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var Zf,Hw=c(()=>{"use strict";Xf();Zf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return Kf(this,t,o,n,r)}}});var Na,In,UP=c(()=>{"use strict";"use client";Na=a(I(),1);Hw();Xf();Ke();Ae();Nt();In=class extends Zf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Na.useDebugValue(t);let n=this;U(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;U(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);U(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Na.useDebugValue(t);let n=this,r=o!==void 0;U(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Na.useDebugValue(t),Kf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Na.useDebugValue(t);let n=W(o??Oe);this.context[t]=n}useStateSetter(t){let o=Na.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var Qf,YK,KK,jP,WP=c(()=>{"use strict";"use client";Qf=a(I(),1),YK=a(or(),1),KK=a(sp(),1),jP=a(C(),1)});var Da=c(()=>{"use strict";RP();PP();Xf();Hw();UP();WP()});var en=c(()=>{"use strict";Io();Yc();Bn();ka();Tf()});var XK,el,Bw=c(()=>{"use strict";Da();rP();en();XK={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},el=class extends In{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:nP(),nested:n,triggerElements:i},XK),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&v5(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function eg(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new el({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:ze,inactiveTriggerProps:ze,popupProps:ze}}function $P(e,t){return t!==void 0&&Jf(e)&&cp(e)===t}function ZK(e,t){return $P(e,t)?!0:t!==void 0&&Jf(e)&&cp(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var cp,Jf,GP,tg,qP=c(()=>{"use strict";Nt();Bw();cp=e=>e.triggerIdProp??e.activeTriggerId,Jf=e=>e.openProp??e.open,GP=e=>(e.popupElement?.id??e.floatingId)||void 0;tg={open:Jf,mounted:e=>e.mounted,transitionStatus:e=>Jf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:cp,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:GP,isTriggerActive:(e,t)=>t!==void 0&&cp(e)===t,isOpenedByTrigger:(e,t)=>$P(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&cp(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>ZK(e,t)?GP(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function og(e){let t=zw.useCallback(n=>e===void 0?Oe:e.subscribeStore(n),[e]),o=zw.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,YP.useSyncExternalStore)(t,o,()=>e?.serverStore)}var zw,YP,KP=c(()=>{"use strict";"use client";zw=a(I(),1),YP=a(sp(),1);Nt()});var jn=c(()=>{"use strict";fP();Vf();Gf();CP();qP();KP()});function lp(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=vs(),i=Es()!=null,s=nt(()=>new el({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ti,floatingId:r,syncOnly:!1,nested:i})).current;return U(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Le(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var XP=c(()=>{"use strict";"use client";Rt();Fd();Ae();Fo();jn();Hi();Bw()});function jw(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=oi.useRef(!1),l=oi.useRef(null),p=oi.useRef(!0),d=pt();oi.useEffect(()=>{let m=e.select("domReferenceElement");if(!o)return;let g=et(m);function h(){let f=e.select("domReferenceElement");!e.select("open")&&je(f)&&f===io(Pe(f))&&(s.current=!0,l.current=f)}function b(){p.current=!0}function y(){p.current=!1}return Qo(De(g,"blur",h),Uw&&De(g,"keydown",b,!0),Uw&&De(g,"pointerdown",y,!0))},[e,o]),oi.useEffect(()=>{if(!o)return;function m(g){if(g.reason===G.triggerPress||g.reason===G.escapeKey){let h=e.select("domReferenceElement");Le(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",m),()=>{r.off("openchange",m)}},[r,o,e]);let u=oi.useMemo(()=>{function m(){s.current=!1,l.current=null}return{onMouseLeave(){m()},onFocus(g){let h=g.currentTarget;if(s.current){if(l.current===h)return;m()}let b=Ge(g.nativeEvent);if(Le(b)){if(Uw&&!g.relatedTarget){if(!p.current&&!Li(b))return}else if(!_5(b))return}let y=Cs(g.relatedTarget,e.context.triggerElements),{nativeEvent:f,currentTarget:v}=g;if(e.select("open")&&y||!n){e.setOpen(!0,ne(G.triggerFocus,f,v));return}d.start(n,()=>{s.current||e.setOpen(!0,ne(G.triggerFocus,f,v))})},onBlur(g){m();let h=g.relatedTarget,b=g.nativeEvent,y=Le(h)&&h.hasAttribute(ei("focus-guard"))&&h.getAttribute("data-type")==="outside";d.start(0,()=>{let f=e.select("domReferenceElement"),v=io(Pe(f));!h&&v===f||ae(i.current.floatingContext?.refs.floating.current,v)||ae(f,v)||y||Cs(h??v,e.context.triggerElements)||e.setOpen(!1,ne(G.triggerFocus,b))})}}},[i,n,e,d]);return oi.useMemo(()=>o?{reference:u,trigger:u}:{},[o,u])}var oi,Uw,ZP=c(()=>{"use strict";"use client";oi=a(I(),1);Kr();_n();Sa();mo();ko();Rt();Jd();Io();ft();ct();Uw=rt.os.mac&&rt.engine.webkit});function tl(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&ng.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),ng.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function rg(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=ng.get(o);i&&i!==e&&tl(i),tl(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,ng.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function ol(e){let t=e.context.dataRef.current,o=nt(()=>t.hoverInteractionState??Ww.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Vc(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Ww,ng,ig=c(()=>{"use strict";"use client";$m();Fo();ko();en();Ww=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new un;restTimeout=new un;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},ng=new WeakMap});function $w(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:p}=e.context,d=sr(),u=Es(),m=ol(e),g=pt(),h=W(()=>vf(p.current.openEvent?.type,m.interactedInside)),b=W(()=>E5(p.current.openEvent?.type)),y=W(()=>{tl(m)});U(()=>{i||(m.pointerType=void 0,m.restTimeoutPending=!1,m.interactedInside=!1,y())},[i,m,y]),Gw.useEffect(()=>y,[y]),U(()=>{if(o&&i&&m.handleCloseOptions?.blockPointerEvents&&b()&&Le(l)&&s){let f=l,v=s,x=Pe(s),S=d?.nodesRef.current.find(E=>E.id===u)?.context?.elements.floating;S&&(S.style.pointerEvents="");let w=m.pointerEventsScopeElement!==v?m.pointerEventsScopeElement:null,R=S!==v?S:null,_=m.handleCloseOptions?.getScope?.()??w??R??Zo(f,"[data-rootownerid]")??x.body;return rg(m,{scopeElement:_,referenceElement:f,floatingElement:v}),()=>{y()}}},[o,i,l,s,m,b,d,u,y]),Gw.useEffect(()=>{if(!o)return;function f(){return!!(d&&u&&ir(d.nodesRef.current,u).length>0)}function v(E){let P=kr(n,"close",m.pointerType),M=()=>{e.setOpen(!1,ne(G.triggerHover,E)),d?.events.emit("floating.closed",E)};P?m.openChangeTimeout.start(P,M):(m.openChangeTimeout.clear(),M())}function x(E){let P=Ge(E);if(!Gd(P)){m.interactedInside=!1;return}m.interactedInside=Zo(P,"[aria-haspopup]")!=null}function S(){m.openChangeTimeout.clear(),g.clear(),d?.events.off("floating.closed",R),y()}function w(E){if(f()&&d){d.events.on("floating.closed",R);return}if(Cs(E.relatedTarget,e.context.triggerElements))return;let P=p.current.floatingContext?.nodeId??r,M=E.relatedTarget;if(!(d&&P&&Le(M)&&ir(d.nodesRef.current,P,!1).some(N=>ae(N.context?.elements.floating,M)))){if(m.handler){m.handler(E);return}y(),b()&&!h()&&v(E)}}function R(E){!d||!u||f()||g.start(0,()=>{d.events.off("floating.closed",R),e.setOpen(!1,ne(G.triggerHover,E)),d.events.emit("floating.closed",E)})}let _=s;return Qo(_&&De(_,"mouseenter",S),_&&De(_,"mouseleave",w),_&&De(_,"pointerdown",x,!0),()=>{d?.events.off("floating.closed",R)})},[o,s,e,p,n,r,b,h,y,m,d,u,g])}var Gw,QP=c(()=>{"use strict";"use client";Gw=a(I(),1);Kr();Sa();Ae();mo();Ke();ko();Rt();ft();ct();Hi();Io();Yc();ig();qd()});function qw(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:p=QK,externalTree:d,isActiveTrigger:u=!0,getHandleCloseContext:m,isClosing:g,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:y,events:f}=e.context,v=sr(d),x=ol(e),S=Ps.useRef(!1),w=gt(r),R=gt(n),_=gt(s),E=gt(o),P=gt(h),M=gt(g),A=W(()=>vf(y.current.openEvent?.type,x.interactedInside)),N=W(()=>P.current?.()!==!1),z=W((O,F,Z)=>{let B=e.context.triggerElements;if(B.hasElement(F))return!O||!ae(O,F);if(!Le(Z))return!1;let V=Z;return B.hasMatchingElement(H=>ae(H,V))&&(!O||!ae(O,V))}),k=W(()=>{if(!x.handler)return;Pe(e.select("domReferenceElement")).removeEventListener("mousemove",x.handler),x.handler=void 0}),T=W(()=>{tl(x)});return u&&(x.handleCloseOptions=r?.__options),Ps.useEffect(()=>k,[k]),Ps.useEffect(()=>{if(!o)return;function O(F){F.open?S.current=!1:(S.current=F.reason===G.triggerHover,k(),x.openChangeTimeout.clear(),x.restTimeout.clear(),x.blockMouseMove=!0,x.restTimeoutPending=!1)}return f.on("openchange",O),()=>{f.off("openchange",O)}},[o,f,x,k]),Ps.useEffect(()=>{if(!o)return;function O(Q,q=!0){let oe=kr(R.current,"close",x.pointerType);oe?x.openChangeTimeout.start(oe,()=>{e.setOpen(!1,ne(G.triggerHover,Q)),v?.events.emit("floating.closed",Q)}):q&&(x.openChangeTimeout.clear(),e.setOpen(!1,ne(G.triggerHover,Q)),v?.events.emit("floating.closed",Q))}let F=p.current??(u?e.select("domReferenceElement"):null);if(!Le(F))return;function Z(Q){if(x.openChangeTimeout.clear(),x.blockMouseMove=!1,i&&!Hn(x.pointerType))return;let q=mw(_.current),oe=kr(R.current,"open",x.pointerType),L=Ge(Q),Y=Q.currentTarget??null,te=e.select("domReferenceElement"),J=Y;if(Le(L)&&!e.context.triggerElements.hasElement(L)){for(let de of e.context.triggerElements.elements())if(ae(de,L)){J=de;break}}Le(Y)&&Le(te)&&!e.context.triggerElements.hasElement(Y)&&ae(Y,te)&&(J=te);let ye=J==null?!1:z(te,J,L),se=e.select("open"),Ce=M.current?.()??e.select("transitionStatus")==="ending",_e=!se&&Ce&&S.current,me=!ye&&Le(J)&&Le(te)&&ae(te,J)&&_e,ve=q>0&&!oe,ce=ye&&(se||_e)||me,xe=!se||ye;if(ce){N()&&e.setOpen(!0,ne(G.triggerHover,Q,J));return}ve||(oe?x.openChangeTimeout.start(oe,()=>{xe&&N()&&e.setOpen(!0,ne(G.triggerHover,Q,J))}):xe&&N()&&e.setOpen(!0,ne(G.triggerHover,Q,J)))}function B(Q){if(A()){T();return}k();let q=e.select("domReferenceElement"),oe=Pe(q);x.restTimeout.clear(),x.restTimeoutPending=!1;let L=y.current.floatingContext??m?.();if(Cs(Q.relatedTarget,e.context.triggerElements))return;if(w.current&&L){e.select("open")||x.openChangeTimeout.clear();let te=p.current;x.handler=w.current({...L,tree:v,x:Q.clientX,y:Q.clientY,onClose(){T(),k(),E.current&&!A()&&te===e.select("domReferenceElement")&&O(Q,!0)}}),oe.addEventListener("mousemove",x.handler),x.handler(Q);return}(x.pointerType==="touch"?!ae(e.select("floatingElement"),Q.relatedTarget):!0)&&O(Q)}function V(Q){ae(F,Q.relatedTarget)||(x.openChangeTimeout.clear(),x.restTimeout.clear(),x.restTimeoutPending=!1)}let H=b?De(F,"mouseout",V):void 0;return l?Qo(De(F,"mousemove",Z,{once:!0}),De(F,"mouseenter",Z),De(F,"mouseleave",B),H):Qo(De(F,"mouseenter",Z),De(F,"mouseleave",B),H)},[k,T,y,R,e,o,w,x,u,z,A,i,l,_,p,v,E,m,M,N,b]),Ps.useMemo(()=>{if(!o)return;function O(F){x.pointerType=F.pointerType}return{onPointerDown:O,onPointerEnter:O,onMouseMove(F){let{nativeEvent:Z}=F,B=F.currentTarget,V=e.select("domReferenceElement"),H=e.select("open"),Q=z(V,B,F.target);if(i&&!Hn(x.pointerType))return;if(H&&Q&&x.handleCloseOptions?.blockPointerEvents){let L=e.select("floatingElement");if(L){let Y=x.handleCloseOptions?.getScope?.()??B.ownerDocument.body;rg(x,{scopeElement:Y,referenceElement:B,floatingElement:L})}}let q=mw(_.current);if(H&&!Q||q===0||!Q&&x.restTimeoutPending&&F.movementX**2+F.movementY**2<2)return;x.restTimeout.clear();function oe(){if(x.restTimeoutPending=!1,A())return;let L=e.select("open");!x.blockMouseMove&&(!L||Q)&&N()&&e.setOpen(!0,ne(G.triggerHover,Z,B))}x.pointerType==="touch"?JP.flushSync(()=>{oe()}):Q&&H?oe():(x.restTimeoutPending=!0,x.restTimeout.start(q,oe))}}},[o,x,A,z,i,e,_,N])}var Ps,JP,QK,eT=c(()=>{"use strict";"use client";Ps=a(I(),1),JP=a(or(),1);Kr();Sa();mo();Ke();Ni();Rt();ft();ct();Hi();Io();Bn();ig();qd();QK={current:null}});function tT(e){return rt.engine.webkit&&e.movementX===0&&e.movementY===0}function ag(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function sg(e,t){return ag(t,e===Ud||e===Uc,e===Di||e===Oi)}function Yw(e,t,o){return ag(t,e===Uc,o?e===Di:e===Oi)||e==="Enter"||e===" "||e===""}function JK(e,t,o){return ag(t,o?e===Di:e===Oi,e===Uc)}function eX(e,t,o,n){let r=o?e===Oi:e===Di,i=e===Ud;return t==="both"||t==="horizontal"&&n?e==="Escape":ag(t,r,i)}function dp(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:p=!1,nested:d=!1,rtl:u=!1,virtual:m=!1,focusItemOnOpen:g="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:y=void 0,orientation:f="vertical",triggerOrientation:v=f,parentOrientation:x,id:S,resetOnPointerLeave:w=!0,externalTree:R,nestedReturnFocusRef:_,grid:E}=t,P=E!=null,M=e.useState("open"),A=e.useState("floatingElement"),N=e.useState("domReferenceElement"),z=e.context.dataRef,k=Ra(A),T=$d(N),O=gt(k),F=Es(),Z=sr(R),B=jo.useRef(g),V=jo.useRef(s??-1),H=jo.useRef(null),Q=jo.useRef(!0),q=W(j=>{r(V.current===-1?null:V.current,j)}),oe=jo.useRef(!!A),L=jo.useRef(M),Y=jo.useRef(!1),te=jo.useRef(!1),J=jo.useRef(null),ye=gt(y),se=gt(M),Ce=gt(s),_e=gt(w),me=pn(),ve=pn(),ce=W(()=>{me.cancel();function j(he){m||(J.current=Kc(he,{sync:Y.current,preventScroll:!0}))}let X=o.current[V.current],Re=te.current;X&&j(X),(Y.current?he=>he():he=>me.request(he))(()=>{let he=o.current[V.current]||X;if(!he)return;X||j(he),Me&&(Re||!Q.current)&&he.scrollIntoView?.({block:"nearest",inline:"nearest"})})});U(()=>{z.current.orientation=f},[z,f]),U(()=>{M||(H.current=null),(!M||g!=="auto")&&(B.current=g)},[M,g]),U(()=>{i&&(M&&A?(V.current=s??-1,B.current&&s!=null&&(te.current=!0,q())):oe.current&&(V.current=-1,q()))},[i,M,A,s,q]),U(()=>{if(i){if(!M){Y.current=!1;return}if(A)if(n==null){if(Y.current=!1,Ce.current!=null)return;if(oe.current&&(V.current=-1,ce()),(!L.current||!oe.current)&&B.current&&(H.current!=null||B.current===!0&&H.current==null)){let j=0,X=()=>{o.current[0]==null?(j<2&&(j?re=>ve.request(re):queueMicrotask)(X),j+=1):(V.current=H.current==null||Yw(H.current,v,u)||d?_a(o):qc(o),H.current=null,q())};X()}}else Un(o.current,n)||(V.current=n,ce(),te.current=!1)}},[i,M,A,n,Ce,d,o,v,u,q,ce,ve]),U(()=>{if(!i||A||!Z||m||!oe.current)return;let j=Z.nodesRef.current,X=j.find(he=>he.id===F)?.context?.elements.floating,Re=io(Pe(N??X??null)),re=j.some(he=>he.context&&ae(he.context.elements.floating,Re));X&&!re&&Q.current&&X.focus({preventScroll:!0})},[i,A,N,Z,F,m]),U(()=>{L.current=M,oe.current=!!A});let xe=n!=null,de=W(j=>{if(!se.current)return;let X=o.current.indexOf(j.currentTarget);X!==-1&&(V.current!==X||n!==X)&&(V.current=X,q(j))}),pe=W(()=>x??Z?.nodesRef.current.find(j=>j.id===F)?.context?.dataRef?.current.orientation),Ie=W(()=>_a(o,ye.current)),le=W(j=>{if(Q.current=!1,Y.current=!0,j.which===229||!se.current&&j.currentTarget===O.current)return;if(d&&eX(j.key,f,u,P)){sg(j.key,pe())||ut(j),e.setOpen(!1,ne(G.listNavigation,j.nativeEvent));let he=_?.current??N;je(he)&&he.focus();return}n!=null&&n!==V.current&&!Un(o.current,n)&&(V.current=n);let X=V.current,Re=_a(o,y),re=qc(o,y);if(T||(j.key==="Home"&&(ut(j),V.current=Re,q(j)),j.key==="End"&&(ut(j),V.current=re,q(j))),E!=null){let he=E(j,V.current,o,f,p,u,y,Re,re);if(he!=null&&he!==V.current&&(V.current=he,q(j)),f==="both")return}if(sg(j.key,f)){ut(j);let he=io(j.currentTarget.ownerDocument);if(M&&!m&&ae(j.currentTarget,he)&&!o.current.some(ot=>ot!=null&&ae(ot,he))){V.current=Yw(j.key,f,u)?Re:re,q(j),n===V.current&&ce();return}let{index:dt,wrapped:bt}=V5(o.current,X,{decrement:!Yw(j.key,f,u),loopFocus:p,allowEscape:l,disabledIndices:y,minIndex:Re,maxIndex:re});bt&&(Y.current=!1),V.current=dt,q(j)}}),Me=jo.useMemo(()=>({onFocus(X){Y.current=!0,de(X)},onClick({currentTarget:X}){m||X.focus({preventScroll:!0})},onMouseMove(X){tT(X)||(Y.current=!0,te.current=!1,h&&de(X))},onPointerLeave(X){if(!se.current||!Q.current||X.pointerType==="touch")return;Y.current=!0;let Re=X.relatedTarget;if(!(!h||o.current.includes(Re))&&_e.current&&(J.current?.(),J.current=null,V.current=-1,q(X),!m)){let re=O.current,he=io(Pe(re));re&&ae(re,he)&&re.focus({preventScroll:!0})}}}),[de,se,O,h,o,q,_e,m]),$=jo.useMemo(()=>m&&M&&xe&&{"aria-activedescendant":`${S}-${n}`},[m,M,xe,S,n]),fe=jo.useMemo(()=>({...T?{}:$,onKeyDown(j){if(j.key==="Tab"&&j.shiftKey&&M&&!m){let X=Ge(j.nativeEvent);if(X&&!ae(O.current,X))return;ut(j);let Re=ne(G.focusOut,j.nativeEvent);e.setOpen(!1,Re);let re=_?.current??N;!Re.isCanceled&&je(re)&&re.focus();return}le(j)},onPointerMove(j){tT(j)||(Q.current=!0)}}),[$,le,O,T,e,M,m,N,_]),Fe=jo.useMemo(()=>{function j(re){e.setOpen(!0,ne(G.listNavigation,re.nativeEvent,re.currentTarget))}function X(re){g==="auto"&&Xr(re.nativeEvent)&&(B.current=!m)}function Re(re){B.current=g,g==="auto"&&zc(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let he=e.select("open");Q.current=!1;let dt=re.key.startsWith("Arrow"),bt=JK(re.key,pe(),u),ot=sg(re.key,he?f:v),at=(d?bt:ot)||re.key==="Enter"||re.key.trim()==="";if(m&&he&&(!d||Li(re.currentTarget)))return le(re);if(!(!he&&!b&&dt)){if(at){let sn=sg(re.key,pe());H.current=d&&sn?null:re.key}if(d){bt&&(ut(re),he?(V.current=Ie(),q(re),m&&O.current?.focus()):j(re));return}ot&&(Ce.current!=null&&(V.current=Ce.current),ut(re),!he&&b?j(re):le(re),he&&q(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!m&&(V.current=-1,q(re))},onPointerDown:Re,onPointerEnter:Re,onMouseDown:X,onClick:X}},[le,g,Ie,d,q,e,b,f,v,pe,u,Ce,m,O]),We=jo.useMemo(()=>({...$,...Fe}),[$,Fe]);return jo.useMemo(()=>i?{reference:We,floating:fe,item:Me,trigger:Fe}:{},[i,We,fe,Fe,Me])}var jo,oT=c(()=>{"use strict";"use client";jo=a(I(),1);$r();Ae();mo();Ke();Ni();_n();Rt();ft();ct();Hi();ka();jd();Io();Cw();Bn()});function pp(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:p=!0,resetMs:d=750,selectedIndex:u=null}=t,m=W(l),g=e.useState("open"),h=pt(),b=Oa.useRef(""),y=Oa.useRef(u??r??-1),f=Oa.useRef(null),v=W(w=>{function R(T){return n?.current[T]}function _(T){let O=R(T);return O&&!Ea(O)||O?.matches(":disabled")?!1:s==null||!Pr(vo,T,s)}function E(T,O,F=0){if(T.length===0)return-1;let Z=(F%T.length+T.length)%T.length,B=O.toLowerCase();for(let V=0;V<T.length;V+=1){let H=(Z+V)%T.length;if(!(!T[H]?.toLowerCase().startsWith(B)||!_(H)))return H}return-1}let P=o.current;if(b.current.length>0&&w.key===" "&&(ut(w),m?.(!0)),b.current.length>0&&b.current[0]!==" "&&E(P,b.current)===-1&&w.key!==" "&&m?.(!1),P==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;g&&w.key!==" "&&(ut(w),m?.(!0));let M=b.current==="";M&&(y.current=u??r??-1),P.every((T,O)=>T&&_(O)?T[0]?.toLowerCase()!==T[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",y.current=f.current),b.current+=w.key,h.start(d,()=>{b.current="",y.current=f.current,m?.(!1)});let z=((M?u??r??-1:y.current)??0)+1,k=E(P,b.current,z);k!==-1?(i?.(k,w),f.current=k):w.key!==" "&&(b.current="",m?.(!1))}),x=W(w=>{let R=w.relatedTarget,_=e.select("domReferenceElement"),E=e.select("floatingElement");ae(_,R)||ae(E,R)||(h.clear(),b.current="",y.current=f.current,m?.(!1))});U(()=>{!g&&u!==null||(h.clear(),f.current=null,b.current!==""&&(b.current="",m?.(!1)))},[g,u,h,m]);let S=Oa.useMemo(()=>({onKeyDown:v,onBlur:x}),[v,x]);return Oa.useMemo(()=>p?{reference:S,floating:S}:{},[p,S])}var Oa,nT=c(()=>{"use strict";"use client";Oa=a(I(),1);Ae();Ke();ko();Nt();ka();Io();Bn()});function cg(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function lg(e,t,o,n,r,i,s,l,p,d){let u=!1;return cg(e,t,o,n,r,i)&&(u=!u),cg(e,t,r,i,s,l)&&(u=!u),cg(e,t,s,l,p,d)&&(u=!u),cg(e,t,p,d,o,n)&&(u=!u),u}function oX(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function dg(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),p=Math.min(n,i),d=Math.max(n,i);return e>=s&&e<=l&&t>=p&&t<=d}function Kw(e={}){let{blockPointerEvents:t=!1}=e,o=new un,n=({x:r,y:i,placement:s,elements:l,onClose:p,nodeId:d,tree:u})=>{let m=s?.split("-")[0],g=!1,h=null,b=null,y=typeof performance<"u"?performance.now():0;function f(x,S){let w=performance.now(),R=w-y;if(h===null||b===null||R===0)return h=x,b=S,y=w,!1;let _=x-h,E=S-b,P=_*_+E*E,M=R*R*tX;return h=x,b=S,y=w,P<M}function v(){o.clear(),p()}return function(S){o.clear();let w=l.domReference,R=l.floating;if(!w||!R||m==null||r==null||i==null)return;let{clientX:_,clientY:E}=S,P=Ge(S),M=S.type==="mouseleave",A=ae(R,P),N=ae(w,P);if(A&&(g=!0,!M))return;if(N&&(g=!1,!M)){g=!0;return}if(M&&Le(S.relatedTarget)&&ae(R,S.relatedTarget))return;function z(){return!!(u&&ir(u.nodesRef.current,d).length>0)}function k(){z()||v()}if(z())return;let T=w.getBoundingClientRect(),O=R.getBoundingClientRect(),F=r>O.right-O.width/2,Z=i>O.bottom-O.height/2,B=O.width>T.width,V=O.height>T.height,H=(B?T:O).left,Q=(B?T:O).right,q=(V?T:O).top,oe=(V?T:O).bottom;if(m==="top"&&i>=T.bottom-1||m==="bottom"&&i<=T.top+1||m==="left"&&r>=T.right-1||m==="right"&&r<=T.left+1){k();return}let L=!1;switch(m){case"top":L=dg(_,E,H,T.top+1,Q,O.bottom-1);break;case"bottom":L=dg(_,E,H,O.top+1,Q,T.bottom-1);break;case"left":L=dg(_,E,O.right-1,oe,T.left+1,q);break;case"right":L=dg(_,E,T.right-1,oe,O.left+1,q);break;default:}if(L)return;if(g&&!oX(_,E,T)){k();return}if(!M&&f(_,E)){k();return}let Y=!1;switch(m){case"top":{let te=B?kt/2:kt*4,J=B||F?r+te:r-te,ye=B?r-te:F?r+te:r-te,se=i+kt+1,Ce=F||B?O.bottom-kt:O.top,_e=F?B?O.bottom-kt:O.top:O.bottom-kt;Y=lg(_,E,J,se,ye,se,O.left,Ce,O.right,_e);break}case"bottom":{let te=B?kt/2:kt*4,J=B||F?r+te:r-te,ye=B?r-te:F?r+te:r-te,se=i-kt,Ce=F||B?O.top+kt:O.bottom,_e=F?B?O.top+kt:O.bottom:O.top+kt;Y=lg(_,E,J,se,ye,se,O.left,Ce,O.right,_e);break}case"left":{let te=V?kt/2:kt*4,J=V||Z?i+te:i-te,ye=V?i-te:Z?i+te:i-te,se=r+kt+1,Ce=Z||V?O.right-kt:O.left,_e=Z?V?O.right-kt:O.left:O.right-kt;Y=lg(_,E,Ce,O.top,_e,O.bottom,se,J,se,ye);break}case"right":{let te=V?kt/2:kt*4,J=V||Z?i+te:i-te,ye=V?i-te:Z?i+te:i-te,se=r-kt,Ce=Z||V?O.left+kt:O.right,_e=Z?V?O.left+kt:O.right:O.left+kt;Y=lg(_,E,se,J,se,ye,Ce,O.top,_e,O.bottom);break}default:}Y?g||o.start(40,k):k()}};return n.__options={...e,blockPointerEvents:t},n}var rT,tX,kt,iT=c(()=>{"use strict";Rt();ko();Io();Yc();rT=.1,tX=rT*rT,kt=.5});function sT(e,t,o){let{reference:n,floating:r}=e,i=En(t),s=Zd(t),l=Xd(s),p=Bo(t),d=i==="y",u=n.x+n.width/2-r.width/2,m=n.y+n.height/2-r.height/2,g=n[l]/2-r[l]/2,h;switch(p){case"top":h={x:u,y:n.y-r.height};break;case"bottom":h={x:u,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:m};break;case"left":h={x:n.x-r.width,y:m};break;default:h={x:n.x,y:n.y}}let b=zn(t);return b&&(h[s]+=g*(b==="end"?1:-1)*(o&&d?-1:1)),h}async function aT(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:p}=e,{boundary:d="clippingAncestors",rootBoundary:u="viewport",elementContext:m="floating",altBoundary:g=!1,padding:h=0}=Qr(t,e),b=_f(h),f=l[g?m==="floating"?"reference":"floating":m],v=Fi(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(f)))==null||o?f:f.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:d,rootBoundary:u,strategy:p})),x=m==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(S))&&await(i.getScale==null?void 0:i.getScale(S))||{x:1,y:1},R=Fi(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:x,offsetParent:S,strategy:p}):x);return{top:(v.top-R.top+b.top)/w.y,bottom:(R.bottom-v.bottom+b.bottom)/w.y,left:(v.left-R.left+b.left)/w.x,right:(R.right-v.right+b.right)/w.x}}async function rX(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Bo(o),l=zn(o),p=En(o)==="y",d=dT.has(s)?-1:1,u=i&&p?-1:1,m=Qr(t,e),{mainAxis:g,crossAxis:h,alignmentAxis:b}=typeof m=="number"?{mainAxis:m,crossAxis:0,alignmentAxis:null}:{mainAxis:m.mainAxis||0,crossAxis:m.crossAxis||0,alignmentAxis:m.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),p?{x:h*u,y:g*d}:{x:g*d,y:h*u}}var nX,cT,lT,dT,pT,uT,mT,fT,gT=c(()=>{"use strict";Jr();Jr();nX=50,cT=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:aT},p=await(s.isRTL==null?void 0:s.isRTL(t)),d=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:m}=sT(d,n,p),g=n,h=0,b={};for(let y=0;y<i.length;y++){let f=i[y];if(!f)continue;let{name:v,fn:x}=f,{x:S,y:w,data:R,reset:_}=await x({x:u,y:m,initialPlacement:n,placement:g,strategy:r,middlewareData:b,rects:d,platform:l,elements:{reference:e,floating:t}});u=S??u,m=w??m,b[v]={...b[v],...R},_&&h<nX&&(h++,typeof _=="object"&&(_.placement&&(g=_.placement),_.rects&&(d=_.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):_.rects),{x:u,y:m}=sT(d,g,p)),y=-1)}return{x:u,y:m,placement:g,strategy:r,middlewareData:b}},lT=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:p,elements:d}=t,{mainAxis:u=!0,crossAxis:m=!0,fallbackPlacements:g,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:y=!0,...f}=Qr(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let v=Bo(r),x=En(l),S=Bo(l)===l,w=await(p.isRTL==null?void 0:p.isRTL(d.floating)),R=g||(S||!y?[Kd(l)]:O5(l)),_=b!=="none";!g&&_&&R.push(...L5(l,y,b,w));let E=[l,...R],P=await p.detectOverflow(t,f),M=[],A=((n=i.flip)==null?void 0:n.overflows)||[];if(u&&M.push(P[v]),m){let T=D5(r,s,w);M.push(P[T[0]],P[T[1]])}if(A=[...A,{placement:r,overflows:M}],!M.every(T=>T<=0)){var N,z;let T=(((N=i.flip)==null?void 0:N.index)||0)+1,O=E[T];if(O&&(!(m==="alignment"?x!==En(O):!1)||A.every(B=>En(B.placement)===x?B.overflows[0]>0:!0)))return{data:{index:T,overflows:A},reset:{placement:O}};let F=(z=A.filter(Z=>Z.overflows[0]<=0).sort((Z,B)=>Z.overflows[1]-B.overflows[1])[0])==null?void 0:z.placement;if(!F)switch(h){case"bestFit":{var k;let Z=(k=A.filter(B=>{if(_){let V=En(B.placement);return V===x||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,H)=>V+H,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:k[0];Z&&(F=Z);break}case"initialPlacement":F=l;break}if(r!==F)return{reset:{placement:F}}}return{}}}},dT=new Set(["left","top"]);pT=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,p=await rX(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+p.x,y:i+p.y,data:{...p,placement:s}}}}},uT=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:p={fn:x=>{let{x:S,y:w}=x;return{x:S,y:w}}},...d}=Qr(e,t),u={x:o,y:n},m=await i.detectOverflow(t,d),g=En(r),h=Sf(g),b=u[h],y=u[g],f=(x,S)=>Rf(S+m[x==="y"?"top":"left"],S,S-m[x==="y"?"bottom":"right"]);s&&(b=f(h,b)),l&&(y=f(g,y));let v=p.fn({...t,[h]:b,[g]:y});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[h]:s,[g]:l}}}}}},mT=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:p}=t,{offset:d=0,mainAxis:u=!0,crossAxis:m=!0}=Qr(e,t),g={x:r,y:i},h=En(s),b=Sf(h),y=g[b],f=g[h],v=Qr(d,t),x=typeof v=="number"?{mainAxis:v,crossAxis:0}:{mainAxis:(o=v.mainAxis)!=null?o:0,crossAxis:(n=v.crossAxis)!=null?n:0};if(u){let R=b==="y"?"height":"width",_=l.reference[b]-l.floating[R]+x.mainAxis,E=l.reference[b]+l.reference[R]-x.mainAxis;y<_?y=_:y>E&&(y=E)}if(m){var S,w;let R=b==="y"?"width":"height",_=dT.has(Bo(s)),E=l.reference[h]-l.floating[R]+(_&&((S=p.offset)==null?void 0:S[h])||0)+(_?0:x.crossAxis),P=l.reference[h]+l.reference[R]+(_?0:((w=p.offset)==null?void 0:w[h])||0)-(_?x.crossAxis:0);f<E?f=E:f>P&&(f=P)}return{[b]:y,[h]:f}}}},fT=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=Qr(e,t),p=await r.detectOverflow(t,l),d=Bo(o),u=zn(o),m=En(o)==="y",{width:g,height:h}=n.floating,b,y;d==="top"||d==="bottom"?(b=d,y=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(y=d,b=u==="end"?"top":"bottom");let f=h-p.top-p.bottom,v=g-p.left-p.right,x=Rs(h-p[b],f),S=Rs(g-p[y],v),w=t.middlewareData.shift,R=!w,_=x,E=S;w!=null&&w.enabled.x&&(E=v),w!=null&&w.enabled.y&&(_=f),R&&!u&&(m?E=g-2*Ir(p.left,p.right):_=h-2*Ir(p.top,p.bottom)),await s({...t,availableWidth:E,availableHeight:_});let P=await r.getDimensions(i.floating);return g!==P.width||h!==P.height?{reset:{rects:!0}}:{}}}}});function xT(e){let t=no(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=je(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Ss(o)!==i||Ss(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function Zw(e){return Le(e)?e:e.contextElement}function nl(e){let t=Zw(e);if(!je(t))return Zr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=xT(t),s=(i?Ss(o.width):o.width)/n,l=(i?Ss(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function yT(e){let t=et(e);return!cf()||!t.visualViewport?iX:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function sX(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===et(e)}function La(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=Zw(e),s=Zr(1);t&&(n?Le(n)&&(s=nl(n)):s=nl(e));let l=sX(i,o,n)?yT(i):Zr(0),p=(r.left+l.x)/s.x,d=(r.top+l.y)/s.y,u=r.width/s.x,m=r.height/s.y;if(i&&n){let g=et(i),h=Le(n)?et(n):n,b=g,y=lf(b);for(;y&&h!==b;){let f=nl(y),v=y.getBoundingClientRect(),x=no(y),S=v.left+(y.clientLeft+parseFloat(x.paddingLeft))*f.x,w=v.top+(y.clientTop+parseFloat(x.paddingTop))*f.y;p*=f.x,d*=f.y,u*=f.x,m*=f.y,p+=S,d+=w,b=et(y),y=lf(b)}}return Fi({width:u,height:m,x:p,y:d})}function pg(e,t){let o=Bd(e).scrollLeft;return t?t.left+o:La(Yr(e)).left+o}function vT(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-pg(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function aX(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=Yr(n),l=t?Hd(t.floating):!1;if(n===s||l&&i)return o;let p={scrollLeft:0,scrollTop:0},d=Zr(1),u=Zr(0),m=je(n);if((m||!i)&&((oo(n)!=="body"||va(s))&&(p=Bd(n)),m)){let h=La(n);d=nl(n),u.x=h.x+n.clientLeft,u.y=h.y+n.clientTop}let g=s&&!m&&!i?vT(s,p):Zr(0);return{width:o.width*d.x,height:o.height*d.y,x:o.x*d.x-p.scrollLeft*d.x+u.x+g.x,y:o.y*d.y-p.scrollTop*d.y+u.y+g.y}}function cX(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function lX(e){let t=Bd(e),o=e.ownerDocument.body,n=Ir(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Ir(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+pg(e),s=-t.scrollTop;return no(o).direction==="rtl"&&(i+=Ir(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function pX(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=et(e),i=Yr(e),s=r.visualViewport,l=i.clientWidth,p=i.clientHeight,d=0,u=0;if(s){let g=!cf()||t==="fixed";n?g||(d=-s.offsetLeft,u=-s.offsetTop):(l=s.width,p=s.height,g&&(d=s.offsetLeft,u=s.offsetTop))}if(pg(i)<=0){let g=i.ownerDocument,h=g.body,b=getComputedStyle(h),y=g.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,f=Math.abs(i.clientWidth-h.clientWidth-y),v=getComputedStyle(i).scrollbarGutter==="stable both-edges"?f/2:f;v<=dX&&(l-=v)}return{width:l,height:p,x:d,y:u}}function uX(e,t){let o=La(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=nl(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,p=r*i.x,d=n*i.y;return{width:s,height:l,x:p,y:d}}function hT(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=pX(e,o,t);else if(t==="document")n=lX(Yr(e));else if(Le(t))n=uX(t,o);else{let r=yT(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Fi(n)}function mX(e,t){let o=t.get(e);if(o)return o;let n=_r(e,[],!1).filter(l=>Le(l)&&oo(l)!=="body"),r=null,i=no(e).position==="fixed",s=i?Sr(e):e;for(;Le(s)&&!Er(s);){let l=no(s),p=af(s),d=r?r.position:i?"fixed":"";!p&&(d==="fixed"||d==="absolute"&&l.position==="static")?n=n.filter(m=>m!==s):r=l,s=Sr(s)}return t.set(e,n),n}function fX(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Hd(t)?[]:mX(t,this._c):[].concat(o),n],l=hT(t,s[0],r),p=l.top,d=l.right,u=l.bottom,m=l.left;for(let g=1;g<s.length;g++){let h=hT(t,s[g],r);p=Ir(h.top,p),d=Rs(h.right,d),u=Rs(h.bottom,u),m=Ir(h.left,m)}return{width:d-m,height:u-p,x:m,y:p}}function gX(e){let{width:t,height:o}=xT(e);return{width:t,height:o}}function hX(e,t,o){let n=je(t),r=Yr(t),i=o==="fixed",s=La(e,!0,i,t),l={scrollLeft:0,scrollTop:0},p=Zr(0);if((n||!i)&&((oo(t)!=="body"||va(r))&&(l=Bd(t)),n)){let g=La(t,!0,i,t);p.x=g.x+t.clientLeft,p.y=g.y+t.clientTop}!n&&r&&(p.x=pg(r));let d=r&&!n&&!i?vT(r,l):Zr(0),u=s.left+l.scrollLeft-p.x-d.x,m=s.top+l.scrollTop-p.y-d.y;return{x:u,y:m,width:s.width,height:s.height}}function Xw(e){return no(e).position==="static"}function bT(e,t){if(!je(e)||no(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Yr(e)===o&&(o=o.ownerDocument.body),o}function wT(e,t){let o=et(e);if(Hd(e))return o;if(!je(e)){let r=Sr(e);for(;r&&!Er(r);){if(Le(r)&&!Xw(r))return r;r=Sr(r)}return o}let n=bT(e,t);for(;n&&GI(n)&&Xw(n);)n=bT(n,t);return n&&Er(n)&&Xw(n)&&!af(n)?o:n||$I(e)||o}function xX(e){return no(e).direction==="rtl"}function CT(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function yX(e,t,o){let n=null,r,i=Yr(e);function s(){var u;clearTimeout(r),(u=n)==null||u.disconnect(),n=null}function l(u,m){u===void 0&&(u=!1),m===void 0&&(m=1),s();let g=e.getBoundingClientRect(),{left:h,top:b,width:y,height:f}=g;if(u||t(),!y||!f)return;let v=Vi(b),x=Vi(i.clientWidth-(h+y)),S=Vi(i.clientHeight-(b+f)),w=Vi(h),_={rootMargin:-v+"px "+-x+"px "+-S+"px "+-w+"px",threshold:Ir(0,Rs(1,m))||1},E=!0;function P(M){let A=M[0].intersectionRatio;if(!CT(g,e.getBoundingClientRect()))return l();if(A!==m){if(!E)return l();A?l(!1,A):r=setTimeout(()=>{l(!1,1e-7)},1e3)}E=!1}try{n=new IntersectionObserver(P,{..._,root:i.ownerDocument})}catch{n=new IntersectionObserver(P,_)}n.observe(e)}let p=et(e),d=()=>l(o);return p.addEventListener("resize",d),l(!0),()=>{p.removeEventListener("resize",d),s()}}function mp(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:p=!1}=n,d=Zw(e),u=r||i?[...d?_r(d):[],...t?_r(t):[]]:[];u.forEach(v=>{r&&v.addEventListener("scroll",o),i&&v.addEventListener("resize",o)});let m=d&&l?yX(d,o,i):null,g=-1,h=null;s&&(h=new ResizeObserver(v=>{let[x]=v;x&&x.target===d&&h&&t&&(h.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var S;(S=h)==null||S.observe(t)})),o()}),d&&!p&&h.observe(d),t&&h.observe(t));let b,y=p?La(e):null;p&&f();function f(){let v=La(e);y&&!CT(y,v)&&o(),y=v,b=requestAnimationFrame(f)}return o(),()=>{var v;u.forEach(x=>{r&&x.removeEventListener("scroll",o),i&&x.removeEventListener("resize",o)}),m?.(),(v=h)==null||v.disconnect(),h=null,p&&cancelAnimationFrame(b)}}var iX,dX,bX,up,RT,ST,_T,ET,kT,ug,Qw=c(()=>{"use strict";gT();Jr();Rt();Rt();iX=Zr(0);dX=25;bX=async function(e){let t=this.getOffsetParent||wT,o=this.getDimensions,n=await o(e.floating);return{reference:hX(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};up={convertOffsetParentRelativeRectToViewportRelativeRect:aX,getDocumentElement:Yr,getClippingRect:fX,getOffsetParent:wT,getElementRects:bX,getClientRects:cX,getDimensions:gX,getScale:nl,isElement:Le,isRTL:xX};RT=pT,ST=uT,_T=lT,ET=fT,kT=mT,ug=(e,t,o)=>{let n=new Map,r=o??{},i={...up,...r.platform,_c:n};return cT(e,t,{...r,platform:i})}});function fg(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!fg(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!fg(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function AT(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function IT(e,t){let o=AT(e);return Math.round(t*o)/o}function Jw(e){let t=fo.useRef(e);return mg(()=>{t.current=e}),t}function MT(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:p,open:d}=e,[u,m]=fo.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[g,h]=fo.useState(n);fg(g,n)||h(n);let[b,y]=fo.useState(null),[f,v]=fo.useState(null),x=fo.useCallback(B=>{B!==_.current&&(_.current=B,y(B))},[]),S=fo.useCallback(B=>{B!==E.current&&(E.current=B,v(B))},[]),w=i||b,R=s||f,_=fo.useRef(null),E=fo.useRef(null),P=fo.useRef(u),M=p!=null,A=Jw(p),N=Jw(r),z=Jw(d),k=fo.useCallback(()=>{if(!_.current||!E.current)return;let B={placement:t,strategy:o,middleware:g};N.current&&(B.platform=N.current),ug(_.current,E.current,B).then(V=>{let H={...V,isPositioned:z.current!==!1};T.current&&!fg(P.current,H)&&(P.current=H,TT.flushSync(()=>{m(H)}))})},[g,t,o,N,z]);mg(()=>{d===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,m(B=>({...B,isPositioned:!1})))},[d]);let T=fo.useRef(!1);mg(()=>(T.current=!0,()=>{T.current=!1}),[]),mg(()=>{if(w&&(_.current=w),R&&(E.current=R),w&&R){if(A.current)return A.current(w,R,k);k()}},[w,R,k,A,M]);let O=fo.useMemo(()=>({reference:_,floating:E,setReference:x,setFloating:S}),[x,S]),F=fo.useMemo(()=>({reference:w,floating:R}),[w,R]),Z=fo.useMemo(()=>{let B={position:o,left:0,top:0};if(!F.floating)return B;let V=IT(F.floating,u.x),H=IT(F.floating,u.y);return l?{...B,transform:"translate("+V+"px, "+H+"px)",...AT(F.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:V,top:H}},[o,l,F.floating,u.x,u.y]);return fo.useMemo(()=>({...u,update:k,refs:O,elements:F,floatingStyles:Z}),[u,k,O,F,Z])}var fo,PT,TT,wX,CX,mg,e1,t1,o1,n1,r1,i1=c(()=>{"use strict";Qw();Qw();fo=a(I(),1),PT=a(I(),1),TT=a(or(),1),wX=typeof document<"u",CX=function(){},mg=wX?PT.useLayoutEffect:CX;e1=(e,t)=>{let o=RT(e);return{name:o.name,fn:o.fn,options:[e,t]}},t1=(e,t)=>{let o=ST(e);return{name:o.name,fn:o.fn,options:[e,t]}},o1=(e,t)=>({fn:kT(e).fn,options:[e,t]}),n1=(e,t)=>{let o=_T(e);return{name:o.name,fn:o.fn,options:[e,t]}},r1=(e,t)=>{let o=ET(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Wo=c(()=>{"use strict";P5();lP();Lf();dP();uP();mP();XP();ZP();QP();eT();oT();nT();iT();i1()});function NT({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),p=e.useState("floatingRootContext"),[d,u]=s1.useState(0),[m,g]=s1.useState(0),h=d===0,b=zi(p,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(y){if(!e.context.outsidePressEnabledRef.current||"button"in y&&y.button!==0)return!1;if("touches"in y){if(y.type==="touchend"){if(y.changedTouches.length!==1||y.touches.length!==0)return!1}else if(y.touches.length!==1)return!1}let f=Ge(y);if(h&&!i){if(s){let v=e.context.internalBackdropRef.current,x=e.context.backdropRef.current;return v||x?v===f||x===f||ae(f,l)&&!f?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return gf(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(y,f)=>{!e.select("open")&&!e.select("mounted")||(u(y),g(f))}),U(()=>{!n&&!r&&(u(0),g(0))},[n,r]),U(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(d+1,m+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,d,m,t]),Wf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:d,nestedOpenDrawerCount:m}),null}var s1,DT=c(()=>{"use strict";"use client";s1=a(I(),1);Ae();sw();Wo();en();jn()});function Po(e){let t=gg.useContext(a1);if(!e&&t===void 0)throw new Error(Te(27));return t}var gg,a1,ni=c(()=>{"use strict";"use client";Ft();gg=a(I(),1),a1=gg.createContext(void 0)});var rl,c1=c(()=>{"use strict";Da();rl=class extends In{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function LT(){let e=new ti;return new rl(Object.freeze(VT(void 0,e)),Object.freeze(FT(e)),OT)}function VT(e,t,o,n=!1){return{...eg(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function FT(e){return{popupRef:hg.createRef(),backdropRef:hg.createRef(),internalBackdropRef:hg.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var hg,OT,bg,l1=c(()=>{"use strict";hg=a(I(),1);Da();c1();jn();OT={...tg,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},bg=class extends In{constructor(t,o,n){let r=new ti,i=VT(t,r,o,n);super(i,FT(r),OT)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(Aw(this.state,t,o.trigger)))}}});function BT(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:p=!0,actionsRef:d,handle:u,triggerId:m,defaultTriggerId:g=null}=t,h=e==="drawer",b=e==="alert-dialog",y=b?!0:p,f=b||l,v=b?"alertdialog":"dialog",x=Po(!0),S=x!=null,w={modal:y,disablePointerDismissal:f,nested:S,role:v},R=Hf((N,z)=>new bg({open:r,openProp:n,activeTriggerId:g,triggerIdProp:m,...w},N,z),!0);R.useControlledProp("openProp",n),R.useControlledProp("triggerIdProp",m),R.useSyncedValues(w),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let _=R.useState("open"),E=R.useState("mounted"),P=R.useState("payload");wP(R,_),Uf(R);let{forceUnmount:M}=jf(_,R);HT.useImperativeHandle(d,()=>({unmount:M,close:()=>R.setOpen(!1,ne(G.imperativeAction))}),[M,R]);let A=_||E||u!=null;return(0,fp.jsxs)(a1.Provider,{value:R,children:[u&&(0,fp.jsx)(Bf,{handle:u,store:R}),A&&(0,fp.jsx)(NT,{store:R,parentContext:x?.context,isDrawer:h}),typeof o=="function"?o({payload:P}):o]})}var HT,fp,zT=c(()=>{"use strict";"use client";HT=a(I(),1);DT();ni();l1();ft();ct();jn();fp=a(C(),1)});var UT,jT,WT=c(()=>{"use strict";"use client";UT=a(I(),1);ni();Ee();be();jT=UT.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,p=Po(),d=p.useState("open"),u=p.useState("nested"),m=p.useState("mounted"),g=p.useState("transitionStatus");return ee("div",t,{state:{open:d,transitionStatus:g},ref:[p.context.backdropRef,o],stateAttributesMapping:jc,props:[{role:"presentation",hidden:!m,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!u})})});var GT,$T,qT=c(()=>{"use strict";"use client";GT=a(I(),1);ni();Ee();Mi();ft();ct();$T=GT.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...p}=t,d=Po(),u=d.useState("open"),{getButtonProps:m,buttonRef:g}=ro({disabled:s,native:l}),h={disabled:s};function b(y){u&&d.setOpen(!1,ne(G.closePress,y.nativeEvent))}return ee("button",t,{state:h,ref:[o,g],props:[{onClick:b},p,m]})})});var YT,KT,XT=c(()=>{"use strict";"use client";YT=a(I(),1);ni();Ee();Sn();KT=YT.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,p=Po(),d=Dt(s);return p.useSyncedValueWithCleanup("descriptionElementId",d),ee("p",t,{ref:o,props:[{id:d},l]})})});function yg(){let e=xg.useContext(d1);if(e===void 0)throw new Error(Te(26));return e}var xg,d1,vg=c(()=>{"use strict";"use client";Ft();xg=a(I(),1),d1=xg.createContext(void 0)});function RX(e){return je(e)&&e.tagName==="INPUT"}function u1(e){return!!(RX(e)&&e.selectionStart!=null||je(e)&&e.tagName==="TEXTAREA")}function m1(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let p=ZT(e,t,"left"),d=wg(e),u=wg(t);o==="ltr"&&(p+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-d.scrollPaddingRight?r=p+t.offsetWidth+u.scrollMarginRight-e.clientWidth+d.scrollPaddingRight:p-u.scrollMarginLeft<e.scrollLeft+d.scrollPaddingLeft&&(r=p-u.scrollMarginLeft-d.scrollPaddingLeft)),o==="rtl"&&(p-u.scrollMarginLeft<e.scrollLeft+d.scrollPaddingLeft?r=p-u.scrollMarginLeft-d.scrollPaddingLeft:p+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-d.scrollPaddingRight&&(r=p+t.offsetWidth+u.scrollMarginRight-e.clientWidth+d.scrollPaddingRight))}if(l&&n!=="horizontal"){let p=ZT(e,t,"top"),d=wg(e),u=wg(t);p-u.scrollMarginTop<e.scrollTop+d.scrollPaddingTop?i=p-u.scrollMarginTop-d.scrollPaddingTop:p+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-d.scrollPaddingBottom&&(i=p+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+d.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function ZT(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function wg(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Cg,Rg,Sg,_g,Eg,kg,il,p1,QT,gp=c(()=>{"use strict";Rt();en();Cg="ArrowUp",Rg="ArrowDown",Sg="ArrowLeft",_g="ArrowRight",Eg="Home",kg="End",il=new Set([Cg,Rg,Sg,_g,Eg,kg]),p1="Shift",QT=[p1,"Control","Alt","Meta"]});var JT,Ig=c(()=>{"use strict";JT="--nested-dialogs"});var Kfe,Xfe,Zfe,Qfe,e2,Pg=c(()=>{"use strict";be();Kfe=D.open,Xfe=D.closed,Zfe=D.startingStyle,Qfe=D.endingStyle,e2="data-nested-dialog-open"});var Tg,h1=c(()=>{"use strict";Wt();be();Pg();Tg={...Ho,...uo,nestedDialogOpen(e){return e?{[e2]:""}:null}}});var t2,o2,n2,r2=c(()=>{"use strict";"use client";t2=a(I(),1);Wo();ni();Ee();vg();qr();gp();jn();Ig();h1();o2=a(C(),1),n2=t2.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...p}=t,d=Po(),u=d.useState("descriptionElementId"),m=d.useState("disablePointerDismissal"),g=d.useState("floatingRootContext"),h=d.useState("popupProps"),b=d.useState("modal"),y=d.useState("mounted"),f=d.useState("nested"),v=d.useState("nestedOpenDialogCount"),x=d.useState("open"),S=d.useState("openMethod"),w=d.useState("titleElementId"),R=d.useState("transitionStatus"),_=d.useState("role"),E=g.useState("floatingId");yg(),Eo({open:x,ref:d.context.popupRef,onComplete(){x&&d.context.onOpenChangeComplete?.(!0)}});let P=l===void 0?yP(d.context.popupRef):l,M=v>0,A=d.useStateSetter("popupElement"),z=ee("div",t,{state:{open:x,nested:f,transitionStatus:R,nestedDialogOpen:M},props:[h,{id:E,"aria-labelledby":w,"aria-describedby":u,role:_,...Is,hidden:!y,onKeyDown(k){il.has(k.key)&&k.stopPropagation()},style:{[JT]:v}},p],ref:[o,d.context.popupRef,A],stateAttributesMapping:Tg});return(0,o2.jsx)(Ma,{context:g,openInteractionType:S,disabled:!y,closeOnFocusOut:!m,initialFocus:P,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:z})})});function Ts(e){return Lc(19)?e:e?"true":void 0}var hp=c(()=>{"use strict";Wm()});var i2,s2,sl,Ag=c(()=>{"use strict";i2=a(I(),1),s2=a(C(),1),sl=i2.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,s2.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var a2,bp,c2,l2=c(()=>{"use strict";"use client";a2=a(I(),1);hp();Wo();ni();vg();Ag();bp=a(C(),1),c2=a2.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Po(),s=i.useState("mounted"),l=i.useState("modal"),p=i.useState("open");return s||n?(0,bp.jsx)(d1.Provider,{value:n,children:(0,bp.jsxs)(Ta,{ref:o,...r,children:[s&&l===!0&&(0,bp.jsx)(sl,{ref:i.context.internalBackdropRef,inert:Ts(!p)}),t.children]})}):null})});var d2,p2,u2=c(()=>{"use strict";"use client";d2=a(I(),1);ni();Ee();Sn();p2=d2.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,p=Po(),d=Dt(s);return p.useSyncedValueWithCleanup("titleElementId",d),ee("h2",t,{ref:o,props:[{id:d},l]})})});function m2(e){let t=xp.useRef(""),o=xp.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:xp.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var xp,f2=c(()=>{"use strict";"use client";xp=a(I(),1)});function gn(e,t){let o=g2.useRef(e),n=W(t);U(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var g2,al=c(()=>{"use strict";"use client";g2=a(I(),1);Ae();Ke()});function b1(e,t){let o=W((i,s)=>{(typeof e=="function"?e():e)||t(s||(rt.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=m2(o);return yp.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function Mg(e){let[t,o]=yp.useState(null),n=b1(e,o);return gn(e,r=>{r&&!e&&o(null)}),yp.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var yp,Ng=c(()=>{"use strict";"use client";yp=a(I(),1);Ke();f2();_n();al()});var h2,b2,x2=c(()=>{"use strict";"use client";Ft();h2=a(I(),1);Jc();ni();uf();Ee();be();_s();jn();Sn();Wo();Ng();b2=Yf(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:p,payload:d,handle:u,...m}=t,g=Po(!0),b=og(u)??g;if(!b)throw new Error(Te(79));let y=Dt(p),f=b.useState("floatingRootContext"),v=b.useState("isOpenedByTrigger",y),x=b.useState("triggerPopupId",y),S=h2.useRef(null),{registerTrigger:w,isMountedByThisTrigger:R}=zf(y,S,b,{payload:d}),{getButtonProps:_,buttonRef:E}=ro({disabled:s,native:l}),P=Bi(f),M=b1(()=>b.select("open"),z=>{b.set("openMethod",z)}),A={disabled:s,open:v},N=b.useState("triggerProps",R);return ee("button",t,{state:A,ref:[E,o,w,S],props:[P.reference,N,M,{[Nf]:"",id:y,"aria-haspopup":"dialog","aria-expanded":v,"aria-controls":x},m,_],stateAttributesMapping:ws})})});var y2,v2,w2=c(()=>{"use strict";"use client";y2=a(I(),1);Ee();ni();vg();h1();v2=y2.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,p=yg(),d=Po(),u=d.useState("open"),m=d.useState("nested"),g=d.useState("transitionStatus"),h=d.useState("nestedOpenDialogCount"),b=d.useState("mounted"),y=d.useStateSetter("viewportElement"),f=h>0;return ee("div",t,{enabled:p||b,state:{open:u,nested:m,transitionStatus:g,nestedDialogOpen:f},ref:[o,y],stateAttributesMapping:Tg,props:[{role:"presentation",hidden:!b,style:{pointerEvents:u?void 0:"none"},children:s},l]})})});function C2(){return new vp}var vp,R2=c(()=>{"use strict";l1();ft();ct();Vf();vp=class extends Xc{constructor(){super(LT(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ne(G.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var S2=c(()=>{"use strict"});var ohe,nhe,rhe,ihe,x1=c(()=>{"use strict";be();ohe=D.open,nhe=D.closed,rhe=D.startingStyle,ihe=D.endingStyle});var Dg=c(()=>{"use strict"});var ahe,E2=c(()=>{"use strict";be();ahe=$e.popupOpen});var lhe,dhe,phe,uhe,v1=c(()=>{"use strict";be();lhe=D.open,dhe=D.closed,phe=D.startingStyle,uhe=D.endingStyle});var I2=c(()=>{"use strict";S2();x1();Dg();Ig();Pg();E2();v1()});function Og(e){let t=P2.useRef(!0);t.current&&(t.current=!1,e())}var P2,w1=c(()=>{"use strict";"use client";P2=a(I(),1)});function T2(e,t,o,n,r,i,s,l,p,d=2){let u=F5(o.current,{event:e,orientation:n,loopFocus:r,rtl:i,cols:d,disabledIndices:s,minIndex:l,maxIndex:p,prevIndex:t>p?l:t,stopEvent:!0});return Un(o.current,u)?void 0:u}var A2=c(()=>{"use strict";ka()});function As(e){return e==null?G.none:e.type.startsWith("key")?G.keyboard:e.type.startsWith("mouse")||e.type.startsWith("pointer")?G.pointer:G.none}var wp=c(()=>{"use strict";ct()});function Xe(){let e=ar.useContext(C1);if(!e)throw new Error(Te(22));return e}function Ms(){let e=ar.useContext(R1);if(!e)throw new Error(Te(23));return e}function cr(){let e=ar.useContext(S1);if(!e)throw new Error(Te(24));return e}function Ns(){return ar.useContext(E1)}function M2(){return ar.useContext(_1)}var ar,C1,R1,S1,_1,E1,Bt=c(()=>{"use strict";"use client";Ft();ar=a(I(),1),C1=ar.createContext(void 0),R1=ar.createContext(void 0),S1=ar.createContext(void 0),_1=ar.createContext(!1),E1=ar.createContext("")});function N2(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var D2=c(()=>{"use strict"});function To(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function Lg(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!N2(e,t,(n,r)=>To(n,r,o)):e!==t}function Cp(e,t,o){return e?e.some(n=>n===void 0?!1:To(t,n,o)):!1}function Tr(e,t,o){return e?e.findIndex(n=>n===void 0?!1:To(n,t,o)):-1}function EX(e,t){if(t!==Va)return n=>Cp(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function Fa(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(EX(t,o)):Tr(e,t,o);return r===-1?null:r}function Vg(e,t,o,n,r,i){return Cp(n,t,r)?i!=null&&e>i&&Cp(n,o[i],r)?i:e:e===i?Fa(o,n,r,!0):i}function Fg(e,t,o){return e.filter(n=>!To(t,n,o))}var Va,ri=c(()=>{"use strict";D2();Va=(e,t)=>Object.is(e,t)});function Hg(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var O2=c(()=>{"use strict"});function kX(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function Bg(e){return kX(e?.[0])}function Ha(e){return Bg(e)?e.flatMap(t=>t.items):e}function zg(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(Bg(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function Go(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Hg(e)}function Pn(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Hg(e.value):Hg(e)}function Rp(e,t,o){function n(){return Go(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=Ha(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function Ug(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,V2.jsx)(L2.Fragment,{children:Rp(r,t,o)},i)),n),[])}var L2,V2,Ar=c(()=>{"use strict";"use client";L2=a(I(),1);O2();V2=a(C(),1)});var F2,H2=c(()=>{"use strict";ri();Ar();F2={id:e=>e.id,labelId:e=>e.labelId,items:e=>e.items,selectedValue:e=>e.selectedValue,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:o}=e;return t==null?!1:o==="multiple"&&Array.isArray(t)?t.length>0:!0},hasNullItemLabel:(e,t)=>t?zg(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMounted:e=>e.forceMounted,inline:e=>e.inline,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.selectedValue;return Array.isArray(n)?n.some(r=>To(t,r,o)):To(t,n,o)},transitionStatus:e=>e.transitionStatus,popupProps:e=>e.popupProps,listProps:e=>e.listProps,inputProps:e=>e.inputProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupId:e=>e.popupId,triggerElement:e=>e.triggerElement,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,popupSide:e=>e.popupSide,openMethod:e=>e.openMethod,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,selectionMode:e=>e.selectionMode,name:e=>e.name,form:e=>e.form,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,grid:e=>e.grid,virtualized:e=>e.virtualized,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,modal:e=>e.modal,autoHighlight:e=>e.autoHighlight}});var B2,z2,k1=c(()=>{"use strict";B2="data-valid",z2="data-invalid"});var Ba,I1,j2,Qt,hn=c(()=>{"use strict";k1();Ba={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},I1={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},j2={disabled:!1,...I1},Qt={valid(e){return e===null?null:e?{[B2]:""}:{[z2]:""}}}});function it(e=!0){let t=jg.useContext(Sp);if(t.setValidityData===Oe&&!e)throw new Error(Te(28));return t}var jg,P1,Sp,go=c(()=>{"use strict";"use client";Ft();jg=a(I(),1);Nt();ha();hn();P1={invalid:void 0,name:void 0,validityData:{state:Ba,errors:[],error:"",value:"",initialValue:null},setValidityData:Oe,disabled:void 0,setTouched:Oe,setDirty:Oe,setFilled:Oe,setFocused:Oe,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:j2,registerFieldControl:Oe,validation:{getValidationProps:(e,t=ze)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Oe,getInputControl:()=>null,commit:async()=>{},change:Oe}},Sp=jg.createContext(P1)});function Ds(e,t,o,n,r=!0,i){let{registerFieldControl:s}=it(),l=nt(()=>Symbol());U(()=>{let p=l.current;if(!r){s(p,void 0);return}s(p,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),U(()=>{let p=l.current;return()=>{s(p,void 0)}},[s,l])}var _p=c(()=>{"use strict";"use client";Ae();Fo();go()});function tn(){return Wg.useContext(IX)}var Wg,IX,Ui=c(()=>{"use strict";"use client";Wg=a(I(),1);ha();IX=Wg.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Oe,validationMode:"onSubmit",submitCountRef:{current:0}})});function Gt(){return Gg.useContext(T1)}var Gg,T1,Wn=c(()=>{"use strict";"use client";Gg=a(I(),1);ha();T1=Gg.createContext({controlId:void 0,registerControlId:Oe,resetControlId:Oe,labelId:void 0,setLabelId:Oe,messageIds:[],setMessageIds:Oe,getDescriptionProps:e=>e})});function ii(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=Gt(),s=Dt(),l=nt(()=>Symbol()),p=A1.useRef(!1),d=A1.useRef(!1),u=W(()=>{!p.current||r===Oe||(p.current=!1,r(l.current,void 0))});return U(()=>{if(!o||r===Oe){u();return}let m;if(t!==void 0)d.current=!0,m=t;else if(d.current)m=s;else{i();return}if(m===void 0){u();return}p.current=!0,r(l.current,m)},[t,o,r,i,s,l,u]),U(()=>u,[u]),(o?n:void 0)??t??s}var A1,cl=c(()=>{"use strict";"use client";A1=a(I(),1);Ae();Ke();Fo();ha();Sn();Wn()});function $g(e){return e==null?void 0:`${e}-popup`}function qg(e,t){return(o,n)=>o==null?!1:e.contains(o,n,t)}function W2(e,t,o){return(n,r)=>{if(n==null)return!1;if(!r)return!0;let i=t?.selected??t,s=o!=null?Go(o,i):"";return s&&e.contains(s,r)&&s.length===r.length?!0:e.contains(n,r,t)}}var Ep=c(()=>{"use strict";Ar()});function M1(e){return Array.isArray(e)?e.map(t=>M1(t)).join(","):e==null?"":String(e)}var G2=c(()=>{"use strict"});function N1(e={}){let{locale:t,...o}=e,n={usage:"search",sensitivity:"base",ignorePunctuation:!0,...o},r=`${M1(t)}|${JSON.stringify(n)}`,i=$2.get(r);if(i)return i;let s=new Intl.Collator(t,n),l={contains(p,d,u){if(!d)return!0;let m=Go(p,u);for(let g=0;g<=m.length-d.length;g+=1)if(s.compare(m.slice(g,g+d.length),d)===0)return!0;return!1},startsWith(p,d,u){if(!d)return!0;let m=Go(p,u);return s.compare(m.slice(0,d.length),d)===0},endsWith(p,d,u){if(!d)return!0;let m=Go(p,u),g=d.length;return m.length>=g&&s.compare(m.slice(m.length-g),d)===0}};return $2.set(r,l),l}var $2,q2=c(()=>{"use strict";G2();Ar();$2=new Map});function Y2(e={}){let{multiple:t=!1,value:o,...n}=e,r=N1(n),i=Yg.useCallback((s,l,p)=>t?qg(r,p)(s,l):W2(r,p,o)(s,l),[r,o,t]);return Yg.useMemo(()=>({...r,contains:i}),[i,r])}var Yg,ll,kp=c(()=>{"use strict";"use client";Yg=a(I(),1);Ep();q2();ll=N1});function K2(e,t=!1){let{overflowY:o}=no(e);return o!=="auto"&&o!=="scroll"?!1:t?e.clientHeight>0:e.scrollHeight>e.clientHeight}var X2=c(()=>{"use strict";Rt()});var D1,Kg,Z2=c(()=>{"use strict";D1=Symbol("none"),Kg={value:D1,index:-1}});function on(){return Xg.useContext(O1)?.direction??"ltr"}var Xg,O1,ji=c(()=>{"use strict";"use client";Xg=a(I(),1),O1=Xg.createContext(void 0)});function Ip(e,t,o){let n=e.get(t);if(n!==void 0||o===Va)return n;for(let[r,i]of e)if(To(r,t,o))return i}var L1=c(()=>{"use strict";ri()});function Zg(e){let{id:t,onOpenChangeComplete:o,defaultSelectedValue:n=null,selectedValue:r,onSelectedValueChange:i,defaultInputValue:s,inputValue:l,open:p,defaultOpen:d=!1,selectionMode:u,onItemHighlighted:m,name:g,form:h,disabled:b=!1,readOnly:y=!1,required:f=!1,inputRef:v,grid:x=!1,items:S,filteredItems:w,filter:R,filterQuery:_,openOnInputClick:E=!0,autoHighlight:P=!1,keepHighlight:M=!1,highlightItemOnHover:A=!0,loopFocus:N=!0,itemToStringLabel:z,itemToStringValue:k,isItemEqualToValue:T=Va,virtualized:O=!1,inline:F=!1,fillInputOnItemPress:Z=!0,modal:B=!1,limit:V=-1,autoComplete:H="list",formAutoComplete:Q,locale:q,submitOnItemClick:oe=!1}=e,{clearErrors:L}=tn(),{setDirty:Y,validityData:te,setFilled:J,name:ye,disabled:se,setTouched:Ce,setFocused:_e,validationMode:me,validation:ve}=it(),ce=on(),xe=ii({id:t}),de=ll({locale:q}),pe=Array.isArray(S)?null:S;if(pe&&typeof pe.label!="function")throw new Error(Te(100));let Ie=pe?pe.data:S,le=pe?.value,Me=le?void 0:Ie,$=He.useMemo(()=>{if(!w||!le)return;let ie=Ha(w),ue=ie.map(le),qe;return{values:ue,findItem(vt,qt){if(!qe){qe=new Map;for(let yo=0;yo<ue.length;yo+=1)qe.has(ue[yo])||qe.set(ue[yo],ie[yo])}return Ip(qe,vt,qt)}}},[w,le]),fe=He.useMemo(()=>pe?ie=>pe.label(ie,T,ue=>{let qe=$?.findItem(ue,T);return qe!=null?pe.itemLabel(qe):Go(ue,z)}):z,[pe,z,$,T]),Fe=He.useMemo(()=>pe?Object.assign(ie=>pe.itemLabel(ie),{selected:ie=>Go(ie,fe)}):z,[pe,fe,z]);function We(ie){return Go(ie,fe)}let[j,X]=He.useState(!1),[Re,re]=He.useState(null),he=He.useRef(Re),dt=He.useRef([]),bt=He.useRef([]),ot=He.useRef(null),at=He.useRef(null),sn=He.useRef(null),jr=He.useRef(null),tr=He.useRef(null),Ko=He.useRef(!1),wn=He.useRef(null),an=He.useRef(null),cn=He.useRef(null),Pt=He.useRef(Kg),Lt=He.useRef(null),ao=He.useRef([]),Ln=He.useRef(null),Xt=se||b,Be=ye??g,xt=u==="multiple",Tt=u==="single",$t=l!==void 0||s!==void 0,At=Ie!==void 0,co=w!==void 0,Zt;P==="always"?Zt="always":Zt=P?"input-change":!1;let[we,Vt]=Ti({controlled:r,default:xt?n??vo:n,name:"Combobox",state:"selectedValue"}),lo=He.useMemo(()=>R===null?()=>!0:R!==void 0?R:qg(de,Fe),[R,de,Fe]),Cn=nt(()=>$t?s??"":Tt?We(we):"").current,[wt,Wr]=Ti({controlled:l,default:Cn,name:"Combobox",state:"inputValue"}),[yt,pa]=Ti({controlled:p,default:d,name:"Combobox",state:"open"}),Tc=Bg(Ie),ln=!yt&&Re!==null?Re:String(wt).trim(),ua=Tt?We(we):"",xk=Tt&&!j&&ln!==""&&ua.length===ln.length&&de.contains(ua,ln),Ac=xk?"":_??ln,yk=At&&co&&xk&&(!pe||pe.hasValue(we,T)),Dm=He.useMemo(()=>Ie?Ha(Ie):vo,[Ie]),kd=He.useMemo(()=>{if(w&&!yk)return w;if(!Ie)return vo;if(Tc){let ue=Ie,qe=[],vt=0;for(let qt of ue){if(V>-1&&vt>=V)break;let yo=V>-1?V-vt:1/0,jt=Ac===""?qt.items.slice(0,yo):[];if(Ac!=="")for(let po of qt.items){if(jt.length>=yo)break;lo(po,Ac,Fe)&&jt.push(po)}if(jt.length>0){let po={...qt,items:jt};qe.push(po),vt+=jt.length}}return qe}if(Ac==="")return V>-1?Dm.slice(0,V):Dm;let ie=[];for(let ue of Dm){if(V>-1&&ie.length>=V)break;lo(ue,Ac,Fe)&&ie.push(ue)}return ie},[w,yk,Ie,Tc,Ac,V,lo,Fe,Dm]),dn=He.useMemo(()=>{if($&&kd===w)return $.values;let ie=Ha(kd);return le?ie.map(ue=>le(ue)):ie},[kd,w,$,le]),ke=nt(()=>{let ie=null;return F&&yt&&At&&u!=="none"&&(ie=Fa(dn,we,T,xt)),new In({id:xe,labelId:void 0,selectedValue:we,open:yt,items:Me,selectionMode:u,name:Be,form:h,disabled:Xt,readOnly:y,required:f,grid:x,virtualized:O,openOnInputClick:E,itemToStringLabel:fe,isItemEqualToValue:T,modal:B,autoHighlight:Zt,submitOnItemClick:oe,hasInputValue:$t,mounted:!1,forceMounted:!1,transitionStatus:"idle",inline:F,activeIndex:null,selectedIndex:ie,popupProps:{},listProps:{},inputProps:{},triggerProps:{},itemRoot:{props:ze,id:xe,selectionMode:u,disabled:Xt,readOnly:y,isItemEqualToValue:T},positionerElement:null,listElement:null,popupId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:u==="none"},{onOpenChangeComplete:Oe,setOpen:Oe,setInputValue:Oe,setSelectedValue:Oe,setIndices:Oe,handleSelection:Oe,forceMount:Oe,requestSubmit:Oe,listRef:dt,labelsRef:bt,popupRef:ot,emptyRef:tr,inputRef:at,startDismissRef:sn,endDismissRef:jr,chipsContainerRef:wn,clearRef:an,valuesRef:ao,pointerDownItemRef:Ln,selectionEventRef:cn},F2)}).current,Mc=u==="none"?wt:we,a$=He.useMemo(()=>u==="none"?Mc:Array.isArray(we)?we.map(ie=>Pn(ie,k)):Pn(we,k),[Mc,k,u,we]),c$=W(m),l$=W(o),vk=ke.useState("activeIndex"),d$=ke.useState("selectedIndex"),Om=ke.useState("positionerElement"),wk=ke.useState("listElement"),Id=ke.useState("triggerElement"),Lm=ke.useState("inputElement"),p$=ke.useState("inputGroupElement"),Lo=ke.useState("inline"),Cr=ke.useState("inputInsidePopup"),u$=ke.useState("inputOwnsFormValue"),Ck=Tt&&!Cr&&wt===ua,m$=gt(Id),{openMethod:f$,triggerProps:Rk}=Mg(yt),g$=W(()=>a$);Ds(Cr?m$:at,xe,Mc,g$,!Xt,g);let Sk=W(()=>{Ie?bt.current=dn.map(We):ke.set("forceMounted",!0)}),Nc=W((ie,ue,qe,vt)=>{if(ue===-1){if(Pt.current===Kg)return;Pt.current=Kg}else Pt.current={value:ie,index:ue};c$(ie,BI(qe,vt,{index:ue}))}),Ii=W(ie=>{let ue={};ie.activeIndex!==void 0&&(ue.activeIndex=ie.activeIndex),ie.selectedIndex!==void 0&&(ue.selectedIndex=ie.selectedIndex),ke.update(ue);let qe=ie.activeIndex;if(qe===void 0)return;let vt=ie.type||G.none;qe===null?Nc(void 0,-1,vt,ie.event):Nc(ao.current[qe],qe,vt,ie.event)}),Gr=W((ie,ue)=>{if(e.onInputValueChange?.(ie,ue),!ue.isCanceled){if(Ko.current=ue.reason===G.inputClear,ue.reason===G.inputChange){yt&&Re!==null&&re(null);let qe=ue.event,vt=qe.inputType;if(qe.type==="compositionend"||vt!=null&&vt!==""&&vt!=="insertReplacementText"){let yo=ie.trim()!=="";yo&&X(!0),Lt.current={hasQuery:yo};let jt=ke.state.listElement;if(!ke.state.virtualized&&jt){let po=ot.current;for(let Vn of _r(jt.firstElementChild??jt)){if(!je(Vn)||(po?!ae(po,Vn):Vn.getAttribute("role")==="dialog"))break;if(K2(Vn)){Vn.scrollTop=0;break}}}yo&&Zt&&ke.state.activeIndex==null&&(yt||Lo)&&ke.set("activeIndex",0)}}else ue.reason===G.inputClear&&ie===""&&ke.state.inputInsidePopup&&(Lt.current={hasQuery:!1,selection:!0});Wr(ie)}}),_k=W(ie=>{let ue=!ie&&Cr&&!Lo&&wt!==""&&(String(wt).trim()===Re||wt===ua);!ie&&(ue||wt===""||Ck)&&X(!1),re(null),ue&&Gr("",ne(G.inputClear))}),[h$,Ek]=He.useState(!1),ma=W((ie,ue)=>{if(yt===ie)return;ue.reason===G.escapeKey&&At&&dn.length===0&&!tr.current&&ue.allowPropagation();let qe=ue,vt=rp(qe);if(e.onOpenChange?.(ie,qe),Lt.current?.hasQuery&&ue.reason===G.inputChange===ue.isCanceled&&(Lt.current=null),!ue.isCanceled&&(ie&&Re!==null&&_k(ue.reason===G.inputChange),!ie&&j&&(Tt?(Lo||re(ln),ln===""&&X(!1)):xt&&(Lo||re(ln),Cr&&Ii({activeIndex:null}),(!Cr||Lo)&&Gr("",ne(G.inputClear,ue.event,void 0,{isItemPress:ue.reason===G.itemPress})))),ie||Ek(vt()),pa(ie),!ie&&Cr&&(ue.reason===G.focusOut||ue.reason===G.outsidePress)&&(Ce(!0),_e(!1),me==="onBlur"))){let qt=u==="none"?wt:we;ve.commit(qt)}}),Vm=W((ie,ue)=>{if(i?.(ie,ue),ue.isCanceled)return;Vt(ie),(u==="none"&&ot.current&&Z||Tt&&!ke.state.inputInsidePopup)&&Gr(We(ie),ne(ue.reason,ue.event))}),b$=W((ie,ue)=>{let qe=Ge(ie),vt=cn.current??ie;cn.current=null;let qt=ne(G.itemPress,vt),yo=Zo(qe,"a")?.getAttribute("href");if(yo){yo.startsWith("#")&&ma(!1,qt);return}if(xt){let jt=Array.isArray(we)?we:[],po=Cp(jt,ue,T),Vn=po?Fg(jt,ue,T):[...jt,ue];if(Vm(Vn,qt),qt.isCanceled||!(at.current?at.current.value.trim()!=="":!1))return;if(ke.state.inputInsidePopup){Gr("",ne(G.inputClear,qt.event,void 0,{isItemPress:!0}));let Oc=Lt.current;Oc&&!po&&(Oc.toggledValue=ue)}else ma(!1,qt)}else{if(Vm(ue,qt),qt.isCanceled)return;ma(!1,qt)}}),x$=W(()=>{let ie=ve.inputRef.current?.form??ke.state.inputElement?.form;ie&&typeof ie.requestSubmit=="function"&&ie.requestSubmit()}),y$=W(()=>{if(l$?.(!1),X(!1),re(null),Ii(u==="none"?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),xt&&at.current&&at.current.value!==""&&!Ko.current&&Gr("",ne(G.inputClear)),Tt)if(ke.state.inputInsidePopup)at.current&&at.current.value!==""&&Gr("",ne(G.inputClear));else{let ie=We(we);if(at.current&&at.current.value!==ie){let ue=ie===""?G.inputClear:G.none;Gr(ie,ne(ue))}}}),Fm=He.useMemo(()=>Lo&&Om?{current:Zo(Om,'[role="dialog"]')}:ot,[Lo,Om]),{mounted:v$,transitionStatus:kk,forceUnmount:Ik}=Zc({open:yt,ref:Fm,preventUnmountOnClose:h$,setPreventUnmountOnClose:Ek,onUnmount:y$});He.useImperativeHandle(e.actionsRef,()=>({unmount:Ik,close:()=>ma(!1,ne(G.imperativeAction))}),[Ik,ma]),U(function(){let ue=he.current!==null&&Re===null;if(he.current=Re,yt&&(!ue||!At)||(yt||(Ln.current=null),u==="none"))return;let qe=At?dn:ao.current;Ii({selectedIndex:Fa(qe,we,T,xt)})},[yt,Re,we,u,xt,At,dn,T,Ii]),U(()=>{Ie&&(ao.current=dn,dt.current.length=dn.length)},[Ie,dn]),U(()=>{!yt&&Lt.current?.hasQuery&&(Lt.current=null)},[yt]),U(()=>{if(!yt&&Lo&&Fm.current){Lt.current=null;return}let ie=At||co?dn:ao.current,ue=Lt.current;if(ue){let jt=yt||Lo||ke.state.positionerElement?.hidden===!1;if(ue.hasQuery){let po=at.current;!Zt||String(wt).trim()===""||Lo&&Zt!=="always"&&(!po||io(po.ownerDocument)!==po)?Lt.current=null:jt&&(ie[0]!==void 0||!At&&!co)&&(ke.set("activeIndex",0),Lt.current=null)}else if(String(wt).trim()===""&&(Lt.current=null,jt)){let po=ue.selection;Zt==="always"&&!po&&ke.state.selectionMode==="none"&&ke.set("activeIndex",0),queueMicrotask(()=>{if(!ke.state.open&&(!ke.state.inline||Fm.current)||at.current&&at.current.value.trim()!=="")return;let Vn=ke.state.selectedValue,Pd=ke.state.selectionMode==="multiple";if(Pd&&Array.isArray(Vn)?Vn.length>0:ke.state.selectionMode!=="none"&&Vn!=null){let Bk=At||co?dn:ao.current,zk=Tr(Bk,ue.toggledValue,ke.state.isItemEqualToValue);ke.set("activeIndex",zk!==-1?zk:Fa(Bk,Vn,ke.state.isItemEqualToValue,Pd))}else po?ke.set("activeIndex",null):Zt==="always"&&ke.set("activeIndex",0)})}}if(!yt&&!Lo)return;let qe=ke.state.activeIndex;if(qe==null){if(Zt==="always"&&ie.length>0){ke.set("activeIndex",0);return}Nc(void 0,-1,G.none);return}if(qe>=ie.length){Nc(void 0,-1,G.none),ke.set("activeIndex",null);return}let vt=ie[qe],qt=Pt.current.value,yo=qt!==D1&&To(vt,qt,ke.state.isItemEqualToValue);(Pt.current.index!==qe||!yo)&&Nc(vt,qe,G.none)},[vk,Zt,Nc,co,At,dn,Lo,yt,Fm,ke,wt]),U(()=>{if(u==="none"){J(String(wt)!=="");return}J(xt?Array.isArray(we)&&we.length>0:we!=null)},[J,u,wt,we,xt]),He.useEffect(()=>{At&&Zt&&dn.length===0&&Ii({activeIndex:null})},[At,Zt,dn.length,Ii]);function w$(){yt&&ln!==""&&ln!==String(Cn)&&!Ck&&X(!0)}function C$(){yt&&Re!==null&&_k(!1)}let Pk=!1;function Tk(){!Pk&&wt!==ua&&(Pk=!0,Gr(ua,ne(G.none)))}function R$(){u!=="none"&&(L(Be),Y(Lg(we,te.initialValue,T)),ve.change(we),Tt&&!$t&&!Cr&&Tk())}function Ak(){Tt&&!$t&&!Cr&&!j&&Tk()}function S$(){u==="none"&&(L(Be),Y(wt!==te.initialValue),ve.change(wt))}gn(ln,w$),gn(yt,C$),gn(we,R$),gn(ua,Ak),gn(Ie,Ak),gn(wt,S$);let Hm=lp({open:Lo?!0:yt,onOpenChange:ma,elements:{reference:Cr?Id:Lm,floating:Om}}),Mk=x?"grid":"listbox",Bm=yt||Lo,Nk=Bm?"true":"false",zm=He.useMemo(()=>{let ie=Lm?.tagName==="INPUT",ue=Lm==null||ie,qe=ue||Bm,vt=ue?{autoComplete:"off",spellCheck:"false",autoCorrect:"off",autoCapitalize:"none"}:{};return qe&&(vt.role="combobox",vt["aria-expanded"]=Nk,vt["aria-haspopup"]=Mk,vt["aria-controls"]=Bm?wk?.id:void 0,vt["aria-autocomplete"]=y?"none":H),{reference:vt,floating:{role:"presentation"}}},[Lm,Bm,Nk,Mk,wk?.id,H,y]),Dk=Bi(Hm,{enabled:!Xt&&E,event:"mousedown-only",toggle:!1,touchOpenDelay:Cr?0:100,reason:G.inputPress}),Um=zi(Hm,{enabled:!Xt&&!Lo,outsidePressEvent:{mouse:"sloppy",touch:"intentional"},bubbles:Lo?!0:void 0,outsidePress(ie){let ue=Ge(ie);return!ae(Id,ue)&&!ae(an.current,ue)&&!ae(wn.current,ue)&&!ae(p$,ue)}}),Dc=dp(Hm,{enabled:!Xt,id:xe,listRef:dt,activeIndex:vk,selectedIndex:d$,virtual:!0,loopFocus:N,allowEscape:N&&!Zt,focusItemOnOpen:j||u==="none"&&!Zt?!1:"auto",focusItemOnHover:A,resetOnPointerLeave:!M,orientation:x?"horizontal":void 0,rtl:ce==="rtl",disabledIndices:vo,grid:x?T2:void 0,onNavigate(ie,ue){!ue&&!yt&&!(Lo&&ie===null)||kk==="ending"||Ii({activeIndex:ie,type:As(ue),event:ue?.nativeEvent})}}),Ok=He.useMemo(()=>Je(Dc.reference,{onKeyDown(ie){x&&ke.state.activeIndex==null&&(ie.key==="ArrowLeft"||ie.key==="ArrowRight")&&ie.preventBaseUIHandler()}},Um.reference,Dk.reference,zm.reference),[Dc.reference,Um.reference,Dk.reference,zm.reference,x,ke]),Lk=He.useMemo(()=>Je(Is,Um.floating),[Um.floating]),Vk=He.useMemo(()=>Je(Dc.floating,zm.floating),[Dc.floating,zm.floating]),Fk=He.useMemo(()=>{let ie=Dc.item;return{props:ie?{...ie,onFocus:void 0}:ze,id:xe,selectionMode:u,disabled:Xt,readOnly:y,isItemEqualToValue:T}},[Dc.item,xe,u,Xt,y,T]);ke.useContextCallback("setOpen",ma),ke.useContextCallback("setInputValue",Gr),ke.useContextCallback("setSelectedValue",Vm),ke.useContextCallback("setIndices",Ii),ke.useContextCallback("handleSelection",b$),ke.useContextCallback("forceMount",Sk),ke.useContextCallback("requestSubmit",x$),ke.useContextCallback("onOpenChangeComplete",o),Og(()=>{ke.update({inline:F,popupProps:Lk,listProps:Vk,inputProps:Ok,triggerProps:Rk,itemRoot:Fk})});let Hk={id:xe,selectedValue:we,open:yt,mounted:v$,transitionStatus:kk,items:Me,inline:F,popupProps:Lk,listProps:Vk,inputProps:Ok,triggerProps:Rk,itemRoot:Fk,openMethod:f$,selectionMode:u,name:Be,form:h,disabled:Xt,readOnly:y,required:f,grid:x,virtualized:O,openOnInputClick:E,itemToStringLabel:fe,modal:B,autoHighlight:Zt,isItemEqualToValue:T,submitOnItemClick:oe,hasInputValue:$t};U(()=>{ke.update({...Hk,inputOwnsFormValue:u==="none"&&(F||!ke.state.inputInsidePopup)})},[ke,...Object.values(Hk)]);let _$=Xo(v,ve.inputRef),E$=He.useMemo(()=>({query:ln,hasItems:At,filteredItems:kd,flatFilteredValues:dn}),[ln,At,kd,dn]),k$=He.useMemo(()=>Array.isArray(Mc)?"":Pn(Mc,k),[Mc,k]),I$=xt&&Array.isArray(we)&&we.length>0,Rv=xt||u==="none"&&u$?void 0:Be,P$=He.useMemo(()=>!xt||!Array.isArray(we)||!Be?null:we.map(ie=>{let ue=Pn(ie,k);return(0,si.jsx)("input",{type:"hidden",form:h,name:Be,value:ue,disabled:Xt},ue)}),[xt,we,h,Be,k,Xt]),T$=(0,si.jsxs)(He.Fragment,{children:[e.children,(0,si.jsx)("input",{...ve.getValidationProps(Xt,{onFocus(){if(Cr){Id?.focus();return}(at.current||Id)?.focus()},onChange(ie){if(ie.nativeEvent.defaultPrevented||Xt||y)return;let ue=ie.currentTarget.value,qe=ue.toLowerCase(),vt=ne(G.none,ie.nativeEvent),qt=()=>ao.current.findIndex(jt=>Pn(jt,k).toLowerCase()===qe||We(jt).toLowerCase()===qe);function yo(){if(xt)return;if(u==="none"){Gr(ue,vt);return}let jt=qt();jt===-1&&(jt=ao.current.findIndex((Vn,Pd)=>{let Oc=bt.current[Pd];return Oc!=null&&Oc.toLowerCase()===qe}));let po=jt===-1?void 0:ao.current[jt];po!=null&&Vm?.(po,vt)}Tt&&(Sk(),Ie&&qt()===-1&&ke.set("forceMounted",!0)),queueMicrotask(yo)}}),id:xe&&Rv==null?`${xe}-hidden-input`:void 0,form:h,name:Rv,autoComplete:Q,disabled:Xt,required:f&&!I$,readOnly:y,value:k$,ref:_$,style:Rv?Gc:Wc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),P$]});return(0,si.jsx)(C1.Provider,{value:ke,children:(0,si.jsx)(R1.Provider,{value:Hm,children:(0,si.jsx)(_1.Provider,{value:At,children:(0,si.jsx)(S1.Provider,{value:E$,children:(0,si.jsx)(E1.Provider,{value:wt,children:T$})})})})})}var He,si,V1=c(()=>{"use strict";"use client";Ft();He=a(I(),1);Qm();Ae();w1();Ke();gs();Ni();Yd();Fo();Da();Nt();Rt();Wo();A2();en();ft();ct();wp();Bt();H2();Gf();go();_p();Ui();cl();Ep();kp();Ff();Ng();X2();al();ha();jn();Pi();Ar();ri();Z2();ji();L1();si=a(C(),1)});function J2(e){let{openOnInputClick:t=!1,value:o,defaultValue:n,onValueChange:r,mode:i="list",itemToStringValue:s,...l}=e,p=(i==="inline"||i==="both")&&!e.readOnly,d=i==="inline"||i==="none",u=o!==void 0,[m,g]=Pp.useState(n??""),[h,b]=Pp.useState("");Pp.useEffect(()=>{(u||!p)&&b("")},[o,u,p]);let y;p&&h!==""?y=h:u?y=o??"":y=m;let f=ll({locale:l.locale}),v=String((u?o:m)??"").trim(),x=d||l.filter===null?null:l.filter??f.contains;function S(R,_){b(""),u||g(R),r?.(R,_)}function w(R,_){e.onItemHighlighted?.(R,_),_.reason!==G.pointer&&b(p&&R!=null?Go(R,s):"")}return(0,Q2.jsx)(Zg,{...l,itemToStringLabel:s,openOnInputClick:t,selectionMode:"none",fillInputOnItemPress:!0,filter:x,filterQuery:i==="both"?v:void 0,autoComplete:i,inputValue:y,defaultInputValue:n,onInputValueChange:S,onItemHighlighted:w})}var Pp,Q2,eA=c(()=>{"use strict";"use client";Pp=a(I(),1);V1();kp();Ar();ct();Q2=a(C(),1)});function nA(e){let{children:t}=e,o=Ns(),n=null;return typeof t=="function"?n=t(String(o)):t!=null?n=t:n=o,(0,oA.jsx)(tA.Fragment,{children:n})}var tA,oA,rA=c(()=>{"use strict";"use client";tA=a(I(),1);Bt();oA=a(C(),1)});var sxe,axe,iA,sA,Qg=c(()=>{"use strict";be();sxe=$e.popupOpen,axe=$e.pressed,iA="data-popup-side",sA="data-list-empty"});var dl,Jg=c(()=>{"use strict";be();hn();Qg();dl={...bf,...Qt,popupSide:e=>e?{[iA]:e}:null,listEmpty:e=>e?{[sA]:""}:null}});function Os(e,t,o){let{setFocused:n,focusOwnerRef:r}=it(),i=W(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return U(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Tp=c(()=>{"use strict";"use client";Ae();Ke();go()});function th(e,t){let o=PX(t);return e.clientX>=o.left-eh&&e.clientX<=o.right+eh&&e.clientY>=o.top-eh&&e.clientY<=o.bottom+eh}function PX(e){let t=e.getBoundingClientRect(),o=et(e);if(rt.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,p=parseFloat(r.width)||0,d=parseFloat(r.height)||0,u=Math.max(t.width,s,p),m=Math.max(t.height,l,d),g=u-t.width,h=m-t.height;return{left:t.left-g/2,right:t.right+g/2,top:t.top-h/2,bottom:t.bottom+h/2}}var eh,H1=c(()=>{"use strict";mo();_n();eh=5});function oh(e){return e==null?void 0:`${e}-label`}function nh(e,t){return e??t}var Ap=c(()=>{"use strict";"use client"});function pl(e){let t=e.useState("mounted"),o=e.useState("popupSide"),n=e.useState("positionerElement");return t&&n?o:null}function ai(){return cr().filteredItems.length===0}function rh(e){return e==="rtl"?["ArrowRight","ArrowLeft"]:["ArrowLeft","ArrowRight"]}function aA(e,t){let o=e>=t-1?t-2:e;return o>=0?o:void 0}function ih(e,t,o){let n=e.context.listRef.current[t];n&&(e.context.selectionEventRef.current=o,n.click(),e.context.selectionEventRef.current=null)}var Ls=c(()=>{"use strict";"use client";Bt()});var Mp,sh,B1=c(()=>{"use strict";"use client";Mp=a(I(),1);Ke();ko();mo();Ee();Mi();Bt();Jg();go();Tp();Wn();en();H1();ft();ct();Wo();cl();Ap();Ep();Ls();sh=Mp.forwardRef(function(t,o){let{render:n,className:r,nativeButton:i=!0,disabled:s=!1,id:l,style:p,...d}=t,{state:u,disabled:m,setTouched:g,validationMode:h,validation:b}=it(),{labelId:y}=Gt(),f=Xe(),v=f.useState("selectionMode"),x=f.useState("disabled"),S=f.useState("readOnly"),w=f.useState("required"),R=f.useState("positionerElement"),_=f.useState("listElement"),E=f.useState("popupId"),P=f.useState("triggerProps"),M=f.useState("inputInsidePopup"),A=f.useState("id"),N=f.useState("labelId"),z=f.useState("open"),k=f.useState("selectedValue"),T=f.useState("activeIndex"),O=f.useState("selectedIndex"),F=f.useState("hasSelectedValue"),Z=Ms(),B=Ns(),V=pt(),H=m||x||s,Q=ai(),q=pl(f),oe=Mp.useRef(null),L=Os(H,oe);ii({id:M?l:void 0});let Y=M?l??A:l,te=nh(y,N),J;z&&M?J=E??$g(A):z&&(J=_?.id);let ye=Mp.useRef("");function se(pe){ye.current=pe.pointerType}let{reference:Ce}=pp(Z,{enabled:!z&&!S&&!x&&v==="single",listRef:f.context.labelsRef,activeIndex:T,selectedIndex:O,onMatch(pe){let Ie=f.context.valuesRef.current[pe];Ie!==void 0&&f.context.setSelectedValue(Ie,ne(G.none))}}),{reference:_e}=Bi(Z,{enabled:!x,event:"mousedown"}),{buttonRef:me,getButtonProps:ve}=ro({native:i,disabled:H}),ce={...u,readOnly:S,open:z,disabled:H,popupSide:q,listEmpty:Q,placeholder:v==="none"?!1:!F},xe=W(pe=>{f.set("triggerElement",pe)});return ee("button",t,{ref:[o,me,oe,xe],state:ce,props:[P,_e,Ce,{id:Y,tabIndex:M?0:-1,role:M?"combobox":void 0,"aria-expanded":z,"aria-haspopup":M?"dialog":"listbox","aria-controls":J,"aria-required":M&&w||void 0,"aria-readonly":M&&S||void 0,"aria-labelledby":te,onPointerDown:se,onPointerEnter:se,onFocus(){L(!0),!H&&V.start(0,f.context.forceMount)},onBlur(pe){if(!ae(R,pe.relatedTarget)&&(g(!0),L(!1),h==="onBlur")){let Ie=v==="none"?B:k;b.commit(Ie)}},onMouseDown(pe){if(H||(M||Z.set("domReferenceElement",pe.currentTarget),f.context.forceMount(),ye.current!=="touch"&&(f.context.inputRef.current?.focus(),M||pe.preventDefault()),z))return;let Ie=Pe(pe.currentTarget);function le(Me){let $=f.state.triggerElement;if(!$)return;let fe=Ge(Me),Fe=f.state.positionerElement,We=f.state.listElement;ae($,fe)||ae(Fe,fe)||ae(We,fe)||th(Me,$)||f.context.setOpen(!1,ne(G.cancelOpen,Me))}M&&Ie.addEventListener("mouseup",le,{once:!0})},onKeyDown(pe){(pe.key==="ArrowDown"||pe.key==="ArrowUp")&&(ut(pe),f.context.setOpen(!0,ne(G.listNavigation,pe.nativeEvent)),f.context.inputRef.current?.focus())}},b.getValidationProps(H,d),ve],stateAttributesMapping:dl})})});var cA,lA=c(()=>{"use strict";"use client";B1();cA=sh});function ch(){return ah.useContext(z1)}var ah,z1,lh=c(()=>{"use strict";"use client";ah=a(I(),1),z1=ah.createContext(void 0)});function Vs(e){let t=dh.useContext(U1);if(t===void 0&&!e)throw new Error(Te(21));return t}var dh,U1,ul=c(()=>{"use strict";"use client";Ft();dh=a(I(),1),U1=dh.createContext(void 0)});var dA,pA,ph,j1=c(()=>{"use strict";"use client";dA=a(I(),1);gs();Yd();Mi();ft();ct();Bt();pA=a(C(),1),ph=dA.forwardRef(function(t,o){let n=Xe(),{buttonRef:r,getButtonProps:i}=ro({native:!1}),s=Xo(o,r);function l(d){n.context.setOpen(!1,ne(G.closePress,d.nativeEvent,d.currentTarget))}let p=i({onClick:l});return(0,pA.jsx)("span",{ref:s,...p,"aria-label":"Dismiss",tabIndex:void 0,style:Gc})})});var Wi,Np,uh,W1=c(()=>{"use strict";"use client";Wi=a(I(),1);Ke();Ae();_n();Sn();Ee();Bt();Jg();go();Tp();hn();Wn();lh();en();ul();ft();ct();wp();ji();j1();Ls();Np=a(C(),1),uh=Wi.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,id:s,style:l,...p}=t,{state:d,disabled:u,setTouched:m,validationMode:g,validation:h}=it(),{labelId:b}=Gt(),y=ch(),v=!!Vs(!0),x=Xe(),S=Ns(),w=on(),R=x.useState("required"),_=x.useState("disabled"),E=x.useState("readOnly"),P=x.useState("name"),M=x.useState("form"),A=x.useState("selectionMode"),N=x.useState("autoHighlight"),z=x.useState("inputProps"),k=x.useState("triggerProps"),T=x.useState("open"),O=x.useState("mounted"),F=x.useState("selectedValue"),Z=x.useState("id"),B=x.useState("inline"),V=x.useState("modal"),H=!!N,Q=pl(x),q=u||_||i,oe=ai(),L=Os(q,x.context.inputRef),Y=v||B,te=!Y||V,J=Dt(s??(Y?void 0:Z)),ye=v?I1:d,[se,Ce]=Wi.useState(null),_e=Wi.useRef(!1),me=Wi.useRef(null);U(()=>{T||(me.current=null)},[T]);let ve=A==="none"&&!v,ce=W($=>{let fe=v||x.state.inline;fe&&!x.state.hasInputValue&&x.context.setInputValue("",ne(G.none)),x.update({inputElement:$,inputInsidePopup:fe,inputOwnsFormValue:ve})}),xe=v?p:h.getValidationProps(q,p);function de($){x.context.setIndices({activeIndex:null,selectedIndex:null,type:As($),event:$})}let pe={...ye,open:T,disabled:q,readOnly:E,popupSide:Q,listEmpty:oe};function Ie($){if(!y)return;let fe,Fe=y.chipsRef.current.length,[We]=rh(w);return $.key===We&&($.currentTarget.selectionStart??0)===0&&F.length>0&&($.preventDefault(),fe=Fe>0?Fe-1:void 0),fe}let le=ee("input",t,{state:pe,ref:[o,x.context.inputRef,ce],props:[z,k,{value:se??S,"aria-readonly":E||void 0,"aria-required":R||void 0,"aria-labelledby":b,disabled:q,readOnly:E,required:A==="none"?R:void 0,form:M,...ve&&P&&{name:P},id:J,onFocus(){if(L(!0),!B)return;let $=me.current;me.current=null,!($==null||!Object.hasOwn(x.context.valuesRef.current,$))&&x.context.setIndices({activeIndex:$})},onBlur(){m(!0),L(!1);let $=x.state.activeIndex;if(B&&$!==null&&N!=="always"&&(me.current=$,x.context.setIndices({activeIndex:null})),g==="onBlur"){let fe=A==="none"?S:F;h.commit(fe)}},onCompositionStart($){rt.os.android||(_e.current=!0,Ce($.currentTarget.value))},onCompositionEnd($){_e.current=!1;let fe=$.currentTarget.value;Ce(null),x.context.setInputValue(fe,ne(G.inputChange,$.nativeEvent))},onChange($){let fe=$.nativeEvent,Fe=fe.inputType,We=!Fe||Fe==="insertReplacementText",j=_e.current||!We;function X(dt){E||q||!dt||!j||(x.context.setOpen(!0,ne(G.inputChange,fe)),H||de(fe))}if(_e.current){let dt=$.currentTarget.value;Ce(dt),dt===""&&!x.state.openOnInputClick&&!x.state.inputInsidePopup&&x.context.setOpen(!1,ne(G.inputClear,fe));let bt=dt.trim(),ot=H&&bt!=="";X(bt),T&&x.state.activeIndex!==null&&!ot&&de(fe);return}let Re=ne(G.inputChange,fe);if(x.context.setInputValue($.currentTarget.value,Re),Re.isCanceled)return;let re=$.currentTarget.value==="",he=ne(G.inputClear,fe);re&&!x.state.inputInsidePopup&&(A==="single"&&x.context.setSelectedValue(null,he),x.state.openOnInputClick||x.context.setOpen(!1,he)),X($.currentTarget.value.trim()),T&&x.state.activeIndex!==null&&!H&&de(fe)},onKeyDown($){if($.ctrlKey||$.shiftKey||$.altKey||$.metaKey)return;if(q||E){E&&$.key==="Enter"&&T&&x.state.activeIndex!==null&&ut($);return}let fe=$.currentTarget,Fe=fe.scrollWidth-fe.clientWidth,We=w==="rtl";if($.key==="Home"){ut($);let X=rt.engine.gecko&&We?fe.value.length:0;fe.setSelectionRange(X,X),fe.scrollLeft=0;return}if($.key==="End"){ut($);let X=rt.engine.gecko&&We?0:fe.value.length;fe.setSelectionRange(X,X),fe.scrollLeft=We?-Fe:Fe;return}if(!O&&$.key==="Escape"){let X=A==="multiple"&&Array.isArray(F)?F.length===0:F===null,Re=ne(G.escapeKey,$.nativeEvent),re=A==="multiple"?[]:null;x.context.setInputValue("",Re),x.context.setSelectedValue(re,Re),!X&&!x.state.inline&&!Re.isPropagationAllowed&&$.stopPropagation();return}if(y&&$.key==="Backspace"&&fe.value===""&&Array.isArray(F)&&F.length>0){let X=y.chipsRef.current.length,Re=X>0?X-1:F.length-1,re=F.filter((he,dt)=>dt!==Re);de($.nativeEvent),x.context.setSelectedValue(re,ne(G.none,$.nativeEvent));return}let j=Ie($);if(j!==void 0&&y?.chipsRef.current[j]?.focus(),$.which!==229&&$.key==="Enter"&&T){let X=x.state.activeIndex,Re=$.nativeEvent;if(X===null){if(B)return;x.context.setOpen(!1,ne(G.none,Re));return}ut($),ih(x,X,Re)}}},xe],stateAttributesMapping:dl}),Me=v?(0,Np.jsx)(Sp.Provider,{value:P1,children:le}):le;return(0,Np.jsxs)(Wi.Fragment,{children:[T&&te&&(0,Np.jsx)(ph,{ref:x.context.startDismissRef}),Me]})})});function mh(e,t,o,n){if(e.baseUIHandlerPrevented)return;let r=Ge(e.nativeEvent),i=Le(r)?r:null;i!==e.currentTarget&&(n?.(i)||Gd(i))||(e.preventDefault(),!o&&(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.context.setOpen(!0,ne(G.inputPress,e.nativeEvent))))}var G1=c(()=>{"use strict";Rt();ft();ct();Io()});var uA,fh,$1=c(()=>{"use strict";"use client";uA=a(I(),1);Ke();Ee();go();Bt();Jg();G1();Ls();Io();fh=uA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,{state:l}=it(),p=Xe(),d=p.useState("open"),u=p.useState("disabled"),m=p.useState("readOnly"),g=p.useState("hasSelectedValue"),h=p.useState("selectionMode"),b=pl(p),y=u,f=ai(),x={...l,open:d,disabled:y,readOnly:m,popupSide:b,listEmpty:f,placeholder:h==="none"?!1:!g},S=W(w=>{p.set("inputGroupElement",w)});return ee("div",t,{ref:[o,S],props:[{role:"group",onMouseDown(w){mh(w,p,y,R=>ae(p.context.chipsContainerRef.current,R))}},s],state:x,stateAttributesMapping:dl})})});var mA,fA=c(()=>{"use strict";"use client";$1();mA=fh});var gA,gh,q1=c(()=>{"use strict";"use client";gA=a(I(),1);Ee();gh=gA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t;return ee("span",t,{ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s]})})});var hA,TX,hh,Y1=c(()=>{"use strict";"use client";hA=a(I(),1);Bt();Ee();Mi();go();ga();Wt();qr();ft();ct();wp();be();TX={...uo,...ws},hh=hA.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,nativeButton:s=!0,keepMounted:l=!1,style:p,...d}=t,{disabled:u}=it(),m=Xe(),g=m.useState("selectionMode"),h=m.useState("disabled"),b=m.useState("readOnly"),y=m.useState("open"),f=m.useState("selectedValue"),v=m.useState("hasSelectionChips"),x=Ns(),S=!1;g==="none"?S=x!=="":g==="single"?S=f!=null:S=v;let w=u||h||i,{buttonRef:R,getButtonProps:_}=ro({native:s,disabled:w}),{mounted:E,transitionStatus:P,setMounted:M}=rr(S),A={disabled:w,visible:S,open:y,transitionStatus:P};Eo({open:S,ref:m.context.clearRef,onComplete(){S||M(!1)}});let N=ee("button",t,{state:A,ref:[o,R,m.context.clearRef],props:[{tabIndex:-1,children:"x",onMouseDown(k){k.preventDefault()},onClick(k){if(w||b)return;let T=As(k);m.context.setInputValue("",ne(G.clearPress,k.nativeEvent)),g!=="none"?(m.context.setSelectedValue(Array.isArray(f)?[]:null,ne(G.clearPress,k.nativeEvent)),m.context.setIndices({activeIndex:null,selectedIndex:null,type:T,event:k.nativeEvent})):m.context.setIndices({activeIndex:null,type:T,event:k.nativeEvent}),m.context.inputRef.current?.focus()}},d,_],stateAttributesMapping:TX});return l||E?N:null})});function yA(){return ml.useContext(xA)}function vA(e){let{children:t,items:o}=e,n=ml.useMemo(()=>({items:o}),[o]);return(0,bA.jsx)(xA.Provider,{value:n,children:t})}var ml,bA,xA,K1=c(()=>{"use strict";"use client";ml=a(I(),1),bA=a(C(),1),xA=ml.createContext(null)});function fl(e){let{children:t}=e,{filteredItems:o}=cr(),n=yA(),r=n?n.items:o;return(0,CA.jsx)(wA.Fragment,{children:r.map(t)})}var wA,CA,bh=c(()=>{"use strict";"use client";wA=a(I(),1);Bt();K1();CA=a(C(),1)});var xh,X1,yh,Z1=c(()=>{"use strict";"use client";xh=a(I(),1);Ke();Ee();Bt();ul();bh();Vd();en();Ls();X1=a(C(),1),yh=xh.forwardRef(function(t,o){var n;let{render:r,className:i,style:s,children:l,...p}=t,d=Xe(),u=Ms(),m=!!Vs(!0),{filteredItems:g,hasItems:h}=cr(),b=d.useState("selectionMode"),y=d.useState("grid"),f=d.useState("readOnly"),v=d.useState("listProps"),x=d.useState("virtualized"),S=d.useState("forceMounted"),w=b==="multiple",R=g.length===0,_=W(k=>{d.set("positionerElement",k)}),E=W(k=>{d.set("listElement",k)}),P=xh.useMemo(()=>typeof l=="function"?n||(n=(0,X1.jsx)(fl,{children:l})):l,[l]),M={empty:R},A=u.useState("floatingId"),N=ee("div",t,{state:M,ref:[o,E,m?null:_],props:[v,{children:P,tabIndex:-1,id:A,role:y?"grid":"listbox","aria-multiselectable":w?"true":void 0,"aria-readonly":!y&&f?!0:void 0,onKeyDown(k){if(!(d.state.disabled||d.state.readOnly)&&k.key==="Enter"){let T=d.state.activeIndex;if(T==null)return;ut(k),ih(d,T,k.nativeEvent)}}},p]});if(x)return N;let z=h&&!S?void 0:d.context.labelsRef;return(0,X1.jsx)(ys,{elementsRef:d.context.listRef,labelsRef:z,children:N})})});function NX(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),o=null;for(;t.nextNode();){let n=t.currentNode;n.nodeValue!==""&&(o=n)}return o}function wh(e=!0){let t=pt(),o=vh.useRef(null);return vh.useEffect(()=>{if(!e||rt.os.ios)return;let n=o.current;if(n==null)return;let r=NX(n);if(r==null)return;let i=r.data,s=`${i}${AX}`;return r.nodeValue=s,t.start(MX,()=>{r.nodeValue===s&&(r.nodeValue=i)}),()=>{t.clear(),r.nodeValue===s&&(r.nodeValue=i)}},[e,o,t]),o}var vh,AX,MX,Q1=c(()=>{"use strict";"use client";vh=a(I(),1);_n();ko();AX="\u2060",MX=200});var RA,Ch,J1=c(()=>{"use strict";"use client";RA=a(I(),1);Ee();Q1();Ch=RA.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,p=wh();return ee("div",t,{ref:[o,p],props:[{children:s,role:"status","aria-live":"polite","aria-atomic":!0},l]})})});function SA(){let e=Rh.useContext(e0);if(e===void 0)throw new Error(Te(20));return e}var Rh,e0,t0=c(()=>{"use strict";"use client";Ft();Rh=a(I(),1),e0=Rh.createContext(void 0)});var _A,o0,Sh,n0=c(()=>{"use strict";"use client";_A=a(I(),1);Wo();Bt();t0();o0=a(C(),1),Sh=_A.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Xe(),s=i.useState("mounted"),l=i.useState("forceMounted");return s||n||l?(0,o0.jsx)(e0.Provider,{value:n,children:(0,o0.jsx)(Ta,{ref:o,...r})}):null})});var EA,DX,_h,r0=c(()=>{"use strict";"use client";EA=a(I(),1);Bt();be();Wt();Ee();DX={...Ho,...uo},_h=EA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Xe(),p=l.useState("open"),d=l.useState("mounted"),u=l.useState("transitionStatus");return ee("div",t,{state:{open:p,transitionStatus:u},ref:o,stateAttributesMapping:DX,props:[{role:"presentation",hidden:!d,style:{userSelect:"none",WebkitUserSelect:"none"}},s]})})});function kA(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),p=n.useState("floatingId"),[d,u]=lr.useState(null),m=lr.useRef(null),g=sr(o),h=lr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=MT({...e,elements:{...h,...d&&{reference:d}}}),y=lr.useCallback(S=>{let w=Le(S)?{getBoundingClientRect:()=>S.getBoundingClientRect(),getClientRects:()=>S.getClientRects(),contextElement:S}:S;u(w),b.refs.setReference(w)},[b.refs]),f=lr.useMemo(()=>({...b.refs,setPositionReference:y,domReference:m}),[b.refs,y]),v=lr.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),x=lr.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:p,refs:f,elements:v,nodeId:t,rootStore:n}),[b,f,v,t,n,l,p]);return U(()=>{s&&(m.current=s)},[s]),U(()=>{n.context.dataRef.current.floatingContext=x;let S=g?.nodesRef.current.find(w=>w.id===t);S&&(S.context=x)}),lr.useMemo(()=>({...b,context:x,refs:f,elements:v,rootStore:n}),[b,f,v,x,n])}var lr,IA=c(()=>{"use strict";"use client";lr=a(I(),1);Ae();i1();Rt();Hi()});var OX,PA,TA=c(()=>{"use strict";Jr();OX=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:p}=t,{element:d,padding:u=0}=Qr(e,t)||{};if(d==null)return{};let m=_f(u),g={x:o,y:n},h=Zd(r),b=Xd(h),y=await s.getDimensions(d),f=h==="y",v=f?"top":"left",x=f?"bottom":"right",S=f?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-g[h]-i.floating[b],R=g[h]-i.reference[h],_=l.floating[S]||i.floating[b],E=w/2-R/2,P=_/2-y[b]/2-1,M=Math.min(m[v],P),A=Math.min(m[x],P),N=M,z=_-y[b]-A,k=_/2-y[b]/2+E,T=Rf(N,k,z),O=!p.arrow&&zn(r)!=null&&k!==T&&i.reference[b]/2-(k<N?M:A)-y[b]/2<0,F=O?k<N?k-N:k-z:0;return{[h]:g[h]+F,data:{[h]:T,centerOffset:k-T-F,...O&&{alignmentOffset:F}},reset:O}}}),PA=(e,t)=>{let{name:o,fn:n}=OX(e);return{name:o,fn:n,options:[e,t]}}});var AA,MA=c(()=>{"use strict";AA={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var gl,i0=c(()=>{"use strict";gl={sideX:"left",sideY:"top"}});var Eh,kh,NA,DA,OA,LA,VA,s0=c(()=>{"use strict";Eh="--available-width",kh="--available-height",NA="--anchor-width",DA="--anchor-height",OA="--transform-origin",LA="--positioner-width",VA="--positioner-height"});function jA(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function zA(e,t,o){let{rects:n,placement:r}=e;return{side:jA(t,Bo(r),o),align:zn(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function hl(e){return LX(e,kA)}function LX(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:p,collisionPadding:d=5,sticky:u=!1,arrowPadding:m=5,disableAnchorTracking:g=!1,inline:h,keepMounted:b=!1,floatingRootContext:y,mounted:f,collisionAvoidance:v,shift:x,nodeId:S,adaptiveOrigin:w,lazyFlip:R=!1,externalTree:_}=e,E=v.side||"flip",P=v.align||"flip",M=v.fallbackAxisSide||"end",A=x?.crossAxis??!1,N=x?.rootBoundary,z=typeof o=="function"?o:void 0,k=W(z),T=z?k:o,O=gt(o),F=gt(f),B=on()==="rtl",[V,H]=Gn.useState(null);!f&&V!==null&&H(null);let Q=R==="placement",q=V?Bo(V):null,oe=V&&Q?zn(V)||"center":null,L=q||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],Y=oe||s,te=Y==="center"?L:`${L}-${Y}`,J=d;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let ye=1,se=r==="bottom"?ye:0,Ce=r==="top"?ye:0,_e=r==="right"?ye:0,me=r==="left"?ye:0,ve={boundary:p==="clipping-ancestors"?"clippingAncestors":p,padding:J},ce=Gn.useRef(null),xe=gt(i),de=gt(l),pe=typeof i!="function"?i:0,Ie=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push(e1(Be=>{let xt=zA(Be,r,B),Tt=typeof xe.current=="function"?xe.current(xt):xe.current,$t=typeof de.current=="function"?de.current(xt):de.current;return{mainAxis:Tt,crossAxis:$t,alignmentAxis:$t}},[pe,Ie,B,r]));let Me=P==="none"&&E!=="shift",$=!Me&&(u||A||E==="shift"),fe=E==="none"?null:n1({...ve,padding:{top:J.top+ye+se,right:J.right+ye+me,bottom:J.bottom+ye+Ce,left:J.left+ye+_e},mainAxis:!A&&E==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:M}),Fe=Me?null:t1({...ve,rootBoundary:N,mainAxis:P!=="none",crossAxis:$,limiter:u||A?void 0:o1(Be=>{if(!ce.current)return{};let{width:xt,height:Tt}=ce.current.getBoundingClientRect(),$t=En(Bo(Be.placement)),At=$t==="y"?xt:Tt,co=$t==="y"?J.left+J.right:J.top+J.bottom;return{offset:At/2+co/2}})},[ve,u,A,N,J,P]);E==="shift"||P==="shift"||Y==="center"?le.push(Fe,fe):le.push(fe,Fe),le.push(r1({...ve,apply({elements:{floating:Be},availableWidth:xt,availableHeight:Tt,rects:$t}){if(!F.current)return;let At=Be.style;At.setProperty(HA,`${xt}px`),At.setProperty(BA,`${Tt}px`);let co=et(Be).devicePixelRatio||1,{x:Zt,y:we,width:Vt,height:lo}=$t.reference,Cn=(Math.round((Zt+Vt)*co)-Math.round(Zt*co))/co,wt=(Math.round((we+lo)*co)-Math.round(we*co))/co;At.setProperty(NA,`${Cn}px`),At.setProperty(DA,`${wt}px`)}}),PA(Be=>({element:ce.current||Pe(Be.elements.floating).createElement("div"),padding:ce.current?m:0}),[m]),{name:"transformOrigin",fn(Be){let{elements:{floating:xt},middlewareData:Tt,placement:$t,platform:At,rects:co,y:Zt}=Be,we=Bo($t),Vt=zn($t),lo=En(we)==="y",Cn=ce.current,wt=typeof i=="function"?i(zA(Be,r,B)):i,Wr;if(!Cn&&Vt&&Math.abs(lo?Tt.shift?.x||0:Tt.shift?.y||0)<=1)Wr=Vt==="start"===(lo&&At.isRTL?.(xt)===!0)?"100%":"0%";else{let pa=lo?Tt.arrow?.x||0:Tt.arrow?.y||0,Tc=lo?Cn?.clientWidth||0:Cn?.clientHeight||0;Wr=`${pa+Tc/2}px`}let yt=we==="top"||we==="left"?`calc(100% + ${wt}px)`:`${-wt}px`;return $&&lo&&Math.abs(Tt.shift?.y||0)>wt&&(yt=`${co.reference.y+co.reference.height/2-Zt}px`),xt.style.setProperty(OA,lo?`${Wr} ${yt}`:`${yt} ${Wr}`),{}}},AA,w),U(()=>{!f&&y&&y.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[f,y]);let We=Gn.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:j,elements:X,x:Re,y:re,middlewareData:he,update:dt,placement:bt,context:ot,isPositioned:at,floatingStyles:sn}=t({rootContext:y,open:b?f:void 0,placement:te,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...Be)=>mp(...Be,We),nodeId:S,externalTree:_}),{sideX:jr,sideY:tr}=he.adaptiveOrigin||gl,Ko=at?n:"fixed",wn=Gn.useMemo(()=>{let Be;return at?w?Be={position:Ko,[jr]:Re,[tr]:re}:Be={...sn,position:Ko}:Be={position:Ko,top:0,left:0},Be[HA]="100vw",Be[BA]="100vh",at||(Be.opacity=0),Be},[w,Ko,jr,Re,tr,re,sn,at]),an=Gn.useRef(null);U(()=>{if(!f)return;let Be=O.current,xt=typeof Be=="function"?Be():Be,$t=(UA(xt)?xt.current:xt)||null||null;$t!==an.current&&(j.setPositionReference($t),an.current=$t)},[f,j,T,O]),Gn.useEffect(()=>{if(!f)return;let Be=O.current;typeof Be!="function"&&UA(Be)&&Be.current!==an.current&&(j.setPositionReference(Be.current),an.current=Be.current)},[f,j,T,O]),Gn.useEffect(()=>{if(b&&f&&X.reference&&X.floating)return mp(X.reference,X.floating,dt,We)},[b,f,X,dt,We]);let cn=Bo(bt),Pt=jA(r,cn,B),Lt=zn(bt)||"center",ao=!!he.hide?.referenceHidden;U(()=>{R&&f&&at&&(cn!==L||Q&&Lt!==Y)&&H(bt)},[R,Q,f,at,bt,cn,Lt,L,Y]);let Ln=Gn.useMemo(()=>({position:"absolute",top:he.arrow?.y,left:he.arrow?.x}),[he.arrow]),Xt=he.arrow?.centerOffset!==0;return Gn.useMemo(()=>({positionerStyles:wn,arrowStyles:Ln,arrowRef:ce,arrowUncentered:Xt,side:Pt,align:Lt,physicalSide:cn,anchorHidden:ao,refs:j,context:ot,isPositioned:at,update:dt}),[wn,Ln,ce,Xt,Pt,Lt,cn,ao,j,ot,at,dt])}function UA(e){return e!=null&&"current"in e}var Gn,HA,BA,Ih=c(()=>{"use strict";"use client";Gn=a(I(),1);Jr();mo();Ae();Ni();Ke();Wo();IA();ji();TA();MA();i0();s0();HA=Eh,BA=kh});function Fs(e){return e==="starting"?J5:ze}var Dp=c(()=>{"use strict";Nt();_s()});function bl(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let p={...o};return l&&(p.pointerEvents="none"),ee("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:p},Fs(n),r],stateAttributesMapping:Ho})}var Ph=c(()=>{"use strict";"use client";be();Ee();Dp()});function Th(e,t,o,n){let[r,i]=WA.useState(!1);U(()=>{if(!e||!t||o==null){i(!1);return}let s=Pe(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-VX)},[e,t,o]),gf(e&&(!t||r),n)}var WA,VX,a0=c(()=>{"use strict";"use client";WA=a(I(),1);mo();sw();Ae();VX=20});var GA,Ah,Mh,c0=c(()=>{"use strict";"use client";GA=a(I(),1);Ae();Ke();hp();Bt();ul();Ls();Ih();t0();_s();Ag();Ph();a0();Ah=a(C(),1),Mh=GA.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s,side:l,align:p,sideOffset:d,alignOffset:u,collisionBoundary:m="clipping-ancestors",collisionPadding:g,arrowPadding:h,sticky:b,disableAnchorTracking:y=!1,collisionAvoidance:f=Df,style:v,...x}=t,S=Xe(),w=Ms(),R=SA(),_=S.useState("modal"),E=S.useState("open"),P=S.useState("mounted"),M=S.useState("openMethod"),A=S.useState("positionerElement"),N=S.useState("triggerElement"),z=S.useState("inputElement"),k=S.useState("inputGroupElement"),T=S.useState("inputInsidePopup"),O=S.useState("transitionStatus"),F=ai(),B=hl({anchor:i??(T?N:k??z),floatingRootContext:w,positionMethod:s,mounted:P,side:l,sideOffset:d,align:p,alignOffset:u,arrowPadding:h,collisionBoundary:m,collisionPadding:g,sticky:b,disableAnchorTracking:y,keepMounted:R,collisionAvoidance:f,lazyFlip:!0});Th(E&&_,M==="touch",A,N);let V={open:E,side:B.side,align:B.align,anchorHidden:B.anchorHidden,empty:F};U(()=>{S.set("popupSide",B.side)},[S,B.side]);let H=W(q=>{S.set("positionerElement",q)}),Q=bl(t,V,{styles:B.positionerStyles,transitionStatus:O,props:x,refs:[o,H],hidden:!P,inert:!E});return(0,Ah.jsxs)(U1.Provider,{value:B,children:[P&&_&&(0,Ah.jsx)(sl,{inert:Ts(!E),cutout:k??z??N}),Q]})})});var Nh,Op,FX,Dh,l0=c(()=>{"use strict";"use client";Nh=a(I(),1);Ae();Wo();Ee();Bt();be();ul();qr();Wt();en();Dp();j1();Ep();Ls();Op=a(C(),1),FX={...Ho,...uo},Dh=Nh.forwardRef(function(t,o){let{render:n,className:r,style:i,initialFocus:s,finalFocus:l,...p}=t,d=Xe(),u=Vs(),m=Ms(),g=d.useState("mounted"),h=d.useState("open"),b=d.useState("openMethod"),y=d.useState("popupProps"),f=d.useState("transitionStatus"),v=d.useState("inputInsidePopup"),x=d.useState("inputElement"),S=d.useState("modal"),w=d.useState("id"),R=ai(),_=p.id??(v?$g(w):void 0);U(()=>(d.set("popupId",d.context.popupRef.current?.id||_),()=>{d.set("popupId",void 0)}),[d,_]),Eo({open:h,ref:d.context.popupRef,onComplete(){h&&d.context.onOpenChangeComplete(!0)}});let E={open:h,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:f,empty:R},P=ee("div",t,{state:E,ref:[o,d.context.popupRef],props:[y,{id:_,role:v?"dialog":"presentation",onFocus(k){let T=Ge(k.nativeEvent);b!=="touch"&&(ae(d.state.listElement,T)||T===k.currentTarget)&&d.context.inputRef.current?.focus()}},Fs(f),p],stateAttributesMapping:FX}),A=s===void 0?v?k=>k==="touch"?d.context.popupRef.current:x:!1:s,N;l!=null?N=l:N=v?void 0:!1;let z=!v||S;return(0,Op.jsx)(Ma,{context:m,disabled:!g,modal:z,openInteractionType:b,initialFocus:A,returnFocus:N,getInsideElements:()=>[d.context.startDismissRef.current,d.context.endDismissRef.current],children:(0,Op.jsxs)(Nh.Fragment,{children:[P,z&&(0,Op.jsx)(ph,{ref:d.context.endDismissRef})]})})})});var $A,Oh,d0=c(()=>{"use strict";"use client";$A=a(I(),1);ul();Bt();Ee();be();Oh=$A.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Xe(),{arrowRef:p,side:d,align:u,arrowUncentered:m,arrowStyles:g}=Vs(),b={open:l.useState("open"),side:d,align:u,uncentered:m};return ee("div",t,{ref:[p,o],stateAttributesMapping:Ho,state:b,props:{style:g,"aria-hidden":!0,...s}})})});function qA(){let e=Lh.useContext(p0);if(e===void 0)throw new Error(Te(18));return e}var Lh,p0,u0=c(()=>{"use strict";"use client";Ft();Lh=a(I(),1),p0=Lh.createContext(void 0)});var xl,m0,Vh,f0=c(()=>{"use strict";"use client";xl=a(I(),1);Ee();u0();K1();Bt();m0=a(C(),1),Vh=xl.forwardRef(function(t,o){let{render:n,className:r,style:i,items:s,...l}=t,d=Xe().useState("grid"),[u,m]=xl.useState(),g=xl.useMemo(()=>({labelId:u,setLabelId:m,items:s}),[u,m,s]),h=ee("div",t,{ref:o,props:[{role:d?"rowgroup":"group","aria-labelledby":u},l]}),b=(0,m0.jsx)(p0.Provider,{value:g,children:h});return s?(0,m0.jsx)(vA,{items:s,children:b}):b})});var YA,Fh,g0=c(()=>{"use strict";"use client";YA=a(I(),1);Ae();Sn();u0();Ee();Fh=YA.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:p}=qA(),d=Dt(s);return U(()=>(p(d),()=>{p(m=>m===d?void 0:m)}),[d,p]),ee("div",t,{ref:o,props:[{id:d,"aria-hidden":!0},l]})})});function KA(){let e=Hh.useContext(h0);if(!e)throw new Error(Te(19));return e}var Hh,h0,b0=c(()=>{"use strict";"use client";Ft();Hh=a(I(),1),h0=Hh.createContext(void 0)});function XA(){return Bh.useContext(x0)}var Bh,x0,y0=c(()=>{"use strict";"use client";Bh=a(I(),1),x0=Bh.createContext(!1)});function QA(e){let{componentProps:t,forwardedRef:o,virtualized:n,indexFromFilter:r}=e,{render:i,className:s,style:l,value:p=null,index:d,disabled:u=!1,nativeButton:m=!1,...g}=t,h=Gi.useRef(null),b=Hc({guess:!0,index:d,textRef:h}),y=Xe(),f=XA(),v=M2(),{props:x,id:S,selectionMode:w,disabled:R,readOnly:_,isItemEqualToValue:E}=y.useState("itemRoot"),P=R||u,M=w!=="none",A=d??r??b.index,N=A!==-1,z=y.useState("isActive",A),k=y.useState("isSelected",p),T=Gi.useRef(null),O=S!=null&&N?`${S}-${A}`:void 0,F=k&&M;U(()=>{if(!(N&&(n||d!=null)))return;let Y=y.context.listRef.current;return Y[A]=T.current,()=>{delete Y[A]}},[N,n,A,d,y]),U(()=>{if(!N||v)return;let L=y.context.valuesRef.current;return L[A]=p,()=>{delete L[A]}},[N,v,A,p,y]),U(()=>{if(!N||v)return;let L=y.state.selectedValue,Y=y.state.selectedIndex;y.state.selectionMode==="multiple"&&Array.isArray(L)?Y=Vg(A,p,y.context.valuesRef.current,L,E,Y):To(p,L,E)&&(Y=A),y.set("selectedIndex",Y)},[N,v,y,A,p,E]);let{getButtonProps:Z,buttonRef:B}=ro({disabled:P,focusableWhenDisabled:!0,native:m,composite:!0}),V={disabled:P,selected:F,highlighted:z};function H(L){function Y(){y.context.handleSelection(L,p)}y.state.submitOnItemClick?(ZA.flushSync(Y),y.context.requestSubmit()):Y()}let Q={id:O,role:f?"gridcell":"option","aria-selected":M?F:void 0,tabIndex:void 0,onPointerDownCapture(L){L.isPrimary&&(y.context.pointerDownItemRef.current=L.currentTarget),L.preventDefault()},onMouseDown(L){L.preventDefault()},onClick(L){P||_||H(L.nativeEvent)},onMouseUp(L){let Y=y.context.pointerDownItemRef.current===L.currentTarget;y.context.pointerDownItemRef.current=null,!(P||_||L.button!==0||Y||!z)&&H(L.nativeEvent)}},q=ee("div",t,{ref:[B,o,b.ref,T],state:V,props:[x,Q,g,Z]}),oe=Gi.useMemo(()=>({selected:F,textRef:h}),[F,h]);return(0,Lp.jsx)(h0.Provider,{value:oe,children:q})}function HX(e){let{componentProps:t,forwardedRef:o}=e,r=Xe().useState("isItemEqualToValue"),{flatFilteredValues:i}=cr(),s=t.value??null,l=Tr(i,s,r);return(0,Lp.jsx)(QA,{componentProps:t,forwardedRef:o,virtualized:!0,indexFromFilter:l})}var Gi,ZA,Lp,zh,v0=c(()=>{"use strict";"use client";Gi=a(I(),1),ZA=a(or(),1);Ae();Bt();nf();Ee();b0();Mi();y0();ri();Lp=a(C(),1);zh=Gi.memo(Gi.forwardRef(function(t,o){let r=Xe().useState("virtualized");return r&&t.index==null?(0,Lp.jsx)(HX,{componentProps:t,forwardedRef:o}):(0,Lp.jsx)(QA,{componentProps:t,forwardedRef:o,virtualized:r,indexFromFilter:void 0})}))});var JA,eM=c(()=>{"use strict";"use client";v0();JA=zh});var tM,oM,Uh,w0=c(()=>{"use strict";"use client";tM=a(I(),1);Ee();y0();oM=a(C(),1),Uh=tM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=ee("div",t,{ref:o,props:[{role:"row"},s]});return(0,oM.jsx)(x0.Provider,{value:!0,children:l})})});var nM,jh,C0=c(()=>{"use strict";"use client";nM=a(I(),1);Ee();Bt();Q1();jh=nM.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,{filteredItems:p}=cr(),d=Xe(),u=wh(),m=p.length===0?s:null;return ee("div",t,{ref:[o,d.context.emptyRef,u],props:[{children:m,role:"status","aria-live":"polite","aria-atomic":!0},l]})})});var rM,yl,Wh=c(()=>{"use strict";"use client";rM=a(I(),1);Ee();yl=rM.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ee("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var iM,sM=c(()=>{"use strict";"use client";Wh();iM=yl});function Gh(){return cr().filteredItems}var R0=c(()=>{"use strict";Bt()});var Jt={};Mt(Jt,{Arrow:()=>Oh,Backdrop:()=>_h,Clear:()=>hh,Collection:()=>fl,Empty:()=>jh,Group:()=>Vh,GroupLabel:()=>Fh,Icon:()=>gh,Input:()=>uh,InputGroup:()=>mA,Item:()=>JA,List:()=>yh,Popup:()=>Dh,Portal:()=>Sh,Positioner:()=>Mh,Root:()=>J2,Row:()=>Uh,Separator:()=>iM,Status:()=>Ch,Trigger:()=>cA,Value:()=>nA,useFilter:()=>ll,useFilteredItems:()=>Gh});var aM=c(()=>{"use strict";eA();rA();lA();W1();fA();q1();Y1();Z1();J1();n0();r0();c0();l0();d0();f0();g0();eM();w0();bh();C0();sM();kp();R0()});var G1e,$1e,cM=c(()=>{"use strict";be();G1e=$e.popupOpen,$1e=$e.pressed});var lM=c(()=>{"use strict"});var Y1e,K1e,X1e,S0=c(()=>{"use strict";be();Y1e=$e.popupOpen,K1e=D.startingStyle,X1e=D.endingStyle});var dM=c(()=>{"use strict";S0()});var J1e,e0e,t0e,o0e,_0=c(()=>{"use strict";be();J1e=D.open,e0e=D.closed,t0e=D.startingStyle,o0e=D.endingStyle});var E0=c(()=>{"use strict"});var r0e,i0e,s0e,a0e,c0e,k0=c(()=>{"use strict";be();r0e=D.open,i0e=D.closed,s0e=D.anchorHidden,a0e=D.side,c0e=D.align});var d0e,p0e,u0e,m0e,f0e,g0e,h0e,I0=c(()=>{"use strict";be();d0e=D.open,p0e=D.closed,u0e=D.startingStyle,m0e=D.endingStyle,f0e=D.side,g0e=D.align,h0e=D.anchorHidden});var x0e,y0e,v0e,w0e,P0=c(()=>{"use strict";be();x0e=D.open,y0e=D.closed,v0e=D.side,w0e=D.align});var hM=c(()=>{"use strict"});var bM=c(()=>{"use strict"});var Hs=c(()=>{"use strict"});var Mr=c(()=>{"use strict";aM();cM();Qg();lM();dM();_0();E0();k0();I0();P0();bM();Hs()});var xM,T0,yM=c(()=>{"use strict";"use client";xM=a(I(),1);uf();Ee();T0=xM.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:p,...d}=t,{getButtonProps:u,buttonRef:m}=ro({disabled:i,focusableWhenDisabled:s,native:l});return ee("button",t,{state:{disabled:i},ref:[o,m],props:[d,u]})})});var vM=c(()=>{"use strict"});var A0=c(()=>{"use strict";yM();vM()});var wM=c(()=>{"use strict"});function qh(){return $h.useContext(M0)}var $h,M0,Yh=c(()=>{"use strict";"use client";$h=a(I(),1),M0=$h.createContext({disabled:!1})});var CM=c(()=>{"use strict"});var T0e,A0e,RM=c(()=>{"use strict";Wt();T0e=Ue.startingStyle,A0e=Ue.endingStyle});var SM=c(()=>{"use strict";CM();wM();RM()});function Ua(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Kh=c(()=>{"use strict"});function O0(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function _M(e,t){let o=null;for(let n of e.keys())if(O0(n,t)){if(!n.validity.valid)return n;o??=n}return o}function EM(e){return{...Ba,valid:!e,customError:e}}function D0(e){return e&&e.validationMessage?[e.validationMessage]:[]}function kM(e){let{elementRef:t,formRef:o}=tn(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:p,state:d,shouldValidateOnChange:u,validationMode:m,registeredFieldIdRef:g}=e,{controlId:h,getDescriptionProps:b}=Gt(),y=pt(),f=$i.useRef(null),v=nt(()=>new Map).current,x=$i.useRef(0),S=$i.useRef(null),w=$i.useCallback((M,A)=>(v.set(M,A),()=>{v.delete(M)}),[v]),R=W(()=>{let M=_M(v,t.current);return M&&v.get(M)?.controlRef.current||null}),_=W(async(M,A=!1)=>{x.current+=1;let N=x.current;function z(L,Y=l){let te=g.current??h;if(te==null)return;let J=o.current.fields.get(te);if(!J)return;let ye=Ua(L,Y);o.current.fields.set(te,{...J,validityData:ye})}function k(L,Y){let te=L.valid===!1?Y:[];return{value:M,state:L,error:te[0]??"",errors:te,initialValue:i.initialValue}}function T(L,Y){let te=L.validity.customError?L.validationMessage:"",J=Y.replace(/\r\n?/g,`
`);L.setCustomValidity(J),S.current=[L,J,te]}function O(){let L=S.current;S.current=null,L&&(!L[0].willValidate||L[0].validationMessage===L[1])&&L[0].setCustomValidity(L[2])}function F(L,Y,te){let J=k(L,Y);z(J,te),n(J)}function Z(L){let Y=N0.reduce((J,ye)=>(J[ye]=L.validity[ye],J),{}),te=!1;for(let J of N0)if(J!=="valid"){if(J==="valueMissing"&&Y[J])te=!0;else if(Y[J])return Y}return te&&!p.current&&(Y.valid=!0,Y.valueMissing=!1),Y}function B(){return v.size>0?_M(v,t.current):f.current}let V=B();function H(){return V=B(),V?.willValidate?Z(V):EM(!1)}if(A){if(d.valid!==!1||!V)return;if(!V.validity.valueMissing){O();let L=B(),Y=L?.validity.customError?D0(L):[];F(EM(Y.length>0),Y,!1);return}for(let L of N0)if(L!=="valid"&&L!=="valueMissing"&&L!=="customError"&&V.validity[L])return}y.clear(),O();let Q=H(),q=D0(V),oe=u();if(q.length===0||oe){let L=Array.from(o.current.fields.values()).reduce((J,ye)=>(ye.name&&(J[ye.name]=ye.getValue()),J),{}),Y=r(M,L),te;if(typeof Y=="object"&&Y!==null&&"then"in Y){if(Q.valid===!1?F(Q,q):(m==="onSubmit"||!i.state.customError)&&(Q.valid=null,F(Q,q)),te=await Y,N!==x.current)return;Q=H()}else te=Y;q=te?[].concat(te).filter(Boolean):[],q.length>0?(Q.valid=!1,Q.customError=!0,V?.willValidate&&T(V,q.join(`
`))):q=D0(V)}F(Q,q)}),E=W((M,A=!1)=>{if(y.clear(),x.current+=1,A)return;let N=u();N&&M!==""&&s?y.start(s,()=>{_(M)}):_(M,!N)}),P=$i.useCallback((M,A={})=>Je(b(A),d.valid===!1&&!d.disabled&&!M?{"aria-invalid":!0}:ze),[b,d.disabled,d.valid]);return $i.useMemo(()=>({getValidationProps:P,inputRef:f,registeredInputs:v,registerInput:w,getInputControl:R,commit:_,change:E}),[P,v,w,R,_,E])}var $i,N0,L0=c(()=>{"use strict";"use client";$i=a(I(),1);Nt();ko();Ke();Fo();Wn();Pi();hn();Ui();Kh();N0=Object.keys(Ba)});var IM=c(()=>{"use strict"});var PM=c(()=>{"use strict";IM()});var TM=c(()=>{"use strict"});var AM=c(()=>{"use strict"});var $0e,q0e,MM=c(()=>{"use strict";Wt();$0e=Ue.startingStyle,q0e=Ue.endingStyle});var NM=c(()=>{"use strict";AM();MM();jI();TM();UI()});function OM(e){let{multiple:t=!1,defaultValue:o,value:n,onValueChange:r,autoComplete:i,...s}=e;return(0,DM.jsx)(Zg,{...s,selectionMode:t?"multiple":"single",selectedValue:n,defaultSelectedValue:o,onSelectedValueChange:r,formAutoComplete:i})}var K0e,DM,LM=c(()=>{"use strict";"use client";K0e=a(I(),1);V1();DM=a(C(),1)});function VM(e,t){let o=Dt(e);return U(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var FM=c(()=>{"use strict";"use client";Ae();Sn()});function vl(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=Gt(),p=W(h=>{l(h),r?.(h)}),d=VM(t,p),u=s??o;function m(h){if(i){i(h,u);return}if(!u)return;let b=eZ(h.currentTarget,u);je(b)&&tZ(b)}function g(h){let b=Ge(h.nativeEvent);Zo(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&m(h))}return n?{id:d,htmlFor:u,onMouseDown:g}:{id:d,onClick:g,onPointerDown(h){h.preventDefault()}}}function eZ(e,t){let o=e.getRootNode();for(;Fn(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return Pe(e).getElementById(t)}function tZ(e){e.focus({focusVisible:!0})}var Xh=c(()=>{"use strict";"use client";Rt();mo();Ke();en();FM();Wn()});var V0,HM,BM=c(()=>{"use strict";"use client";V0=a(I(),1);Ee();go();hn();Xh();Ap();Bt();HM=V0.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let p=it(),d=Xe(),u=d.useState("inputInsidePopup"),m=d.useState("triggerElement"),g=d.useState("inputElement"),h=d.useState("id"),b=oh(h),y=m?.id??(u?h:void 0),f=vl({id:b,fallbackControlId:y,setLabelId(v){let x=typeof v=="function"?v(d.state.labelId):v;d.set("labelId",x)}});return ee("div",t,{ref:o,state:p.state,props:[f,s],stateAttributesMapping:Qt})})});function jM(e){let{children:t,placeholder:o}=e,n=Xe(),r=n.useState("itemToStringLabel"),i=n.useState("selectedValue"),s=n.useState("items"),l=n.useState("selectionMode")==="multiple",p=n.useState("hasSelectedValue"),d=!p&&o!=null&&t==null,u=n.useState("hasNullItemLabel",d),m=null;return typeof t=="function"?m=t(i):t!=null?m=t:!p&&o!=null&&!u?m=o:l&&Array.isArray(i)?m=Ug(i,s,r):m=Rp(i,s,r),(0,UM.jsx)(zM.Fragment,{children:m})}var zM,UM,WM=c(()=>{"use strict";"use client";zM=a(I(),1);Bt();Ar();UM=a(C(),1)});var wl,Zh,F0=c(()=>{"use strict";"use client";wl=a(I(),1);ga();qr();Ee();Wt();Zh=wl.memo(wl.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...p}=t,d=wl.useRef(null),{transitionStatus:u,setMounted:m}=rr(l),h=ee("span",t,{ref:[o,d],state:{selected:l,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},p],stateAttributesMapping:uo});return Eo({batch:!0,enabled:!l,open:l,ref:d,onComplete(){l||m(!1)}}),h}))});var GM,$M,qM,YM=c(()=>{"use strict";"use client";GM=a(I(),1);b0();F0();$M=a(C(),1),qM=GM.forwardRef(function(t,o){let{selected:n}=KA();return t.keepMounted||n?(0,$M.jsx)(Zh,{...t,selected:n,ref:o}):null})});var Cl,H0,KM,XM=c(()=>{"use strict";"use client";Cl=a(I(),1);Nt();Ee();lh();Vd();Bt();G1();H0=a(C(),1),KM=Cl.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Xe(),p=l.useState("hasSelectionChips"),d=Cl.useRef([]),u=ee("div",t,{ref:[o,l.context.chipsContainerRef],props:[p?{role:"toolbar"}:ze,{onMouseDown(g){mh(g,l,l.state.disabled)}},s]}),m=Cl.useMemo(()=>({chipsRef:d}),[]);return(0,H0.jsx)(z1.Provider,{value:m,children:(0,H0.jsx)(ys,{elementsRef:d,children:u})})})});function ZM(){let e=Qh.useContext(B0);if(!e)throw new Error(Te(17));return e}var Qh,B0,z0=c(()=>{"use strict";"use client";Ft();Qh=a(I(),1),B0=Qh.createContext(void 0)});var Jh,U0,QM,JM,e4=c(()=>{"use strict";"use client";Jh=a(I(),1),U0=a(or(),1);Ee();lh();Bt();nf();z0();en();ft();ct();ji();Ls();QM=a(C(),1),JM=Jh.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Xe(),{chipsRef:p}=ch(),d=on(),u=l.useState("disabled"),m=l.useState("readOnly"),g=l.useState("selectedValue"),{ref:h,index:b}=Hc();function y(S){let w=b,[R,_]=rh(d);return S.key===R?(S.preventDefault(),b>0?w=b-1:w=void 0):S.key===_?(S.preventDefault(),b<p.current.length-1?w=b+1:w=void 0):S.key==="Backspace"||S.key==="Delete"?(w=aA(b,g.length),ut(S),U0.flushSync(()=>{l.context.setIndices({activeIndex:null,selectedIndex:null,type:G.keyboard,event:S.nativeEvent}),l.context.setSelectedValue(g.filter((E,P)=>P!==b),ne(G.none,S.nativeEvent))})):S.key==="Enter"||S.key===" "?(ut(S),w=void 0):S.key==="ArrowDown"||S.key==="ArrowUp"?(ut(S),U0.flushSync(()=>{l.context.setOpen(!0,ne(G.listNavigation,S.nativeEvent))}),w=void 0):S.key.length===1&&!S.ctrlKey&&!S.metaKey&&!S.altKey&&(w=void 0),w}let v=ee("div",t,{ref:[o,h],state:{disabled:u},props:[{tabIndex:-1,"aria-disabled":u||void 0,"aria-readonly":m||void 0,onKeyDown(S){if(u||m)return;let w=y(S);w===void 0?l.context.inputRef.current?.focus():p.current[w]?.focus()}},s]}),x=Jh.useMemo(()=>({index:b}),[b]);return(0,QM.jsx)(B0.Provider,{value:x,children:v})})});var t4,o4,n4=c(()=>{"use strict";"use client";t4=a(I(),1);Ee();Bt();z0();Mi();en();ft();ct();wp();ri();o4=t4.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,nativeButton:s=!0,style:l,...p}=t,d=Xe(),{index:u}=ZM(),m=d.useState("disabled"),g=d.useState("readOnly"),h=d.useState("selectedValue"),b=d.useState("isItemEqualToValue"),y=m||i,{buttonRef:f,getButtonProps:v}=ro({native:s,disabled:y||g,focusableWhenDisabled:!0}),x={disabled:y};function S(_,E){let P=d.state.activeIndex;if(P==null)return;let M=Tr(d.context.valuesRef.current,_,b);M!==-1&&P===M&&d.context.setIndices({activeIndex:null,type:As(E),event:E})}function w(_){let E=ne(G.chipRemovePress,_.nativeEvent),P=h[u];return S(P,_.nativeEvent),d.context.setSelectedValue(h.filter((M,A)=>A!==u),E),d.context.inputRef.current?.focus(),E}return ee("button",t,{ref:[o,f],state:x,props:[{tabIndex:-1,onMouseDown(_){_.preventDefault()},onClick(_){w(_).isPropagationAllowed||_.stopPropagation()},onKeyDown(_){(_.key==="Enter"||_.key===" ")&&(w(_).isPropagationAllowed||ut(_))}},p,v]})})});var r4,i4=c(()=>{"use strict";"use client";Wh();r4=yl});function s4(e,t){let{getValue:o,getLabel:n}=t,r=null;function i(){if(r===null){let l=new Map,p=e?Ha(e):vo;for(let d of p){if(d==null)continue;let u=o(d);l.has(u)||l.set(u,d)}r=l}return r}function s(l){return l==null?l:o(l)}return{data:e,value:s,hasValue(l,p){return Ip(i(),l,p)!==void 0},itemLabel:n,label(l,p,d){let u=Ip(i(),l,p);return u!==void 0?n(u):Go(l,d)}}}var a4=c(()=>{"use strict";Nt();Ar();L1()});var St={};Mt(St,{Arrow:()=>Oh,Backdrop:()=>_h,Chip:()=>JM,ChipRemove:()=>o4,Chips:()=>KM,Clear:()=>hh,Collection:()=>fl,Empty:()=>jh,Group:()=>Vh,GroupLabel:()=>Fh,Icon:()=>gh,Input:()=>uh,InputGroup:()=>fh,Item:()=>zh,ItemIndicator:()=>qM,Label:()=>HM,List:()=>yh,Popup:()=>Dh,Portal:()=>Sh,Positioner:()=>Mh,Root:()=>OM,Row:()=>Uh,Separator:()=>r4,Status:()=>Ch,Trigger:()=>sh,Value:()=>jM,createItems:()=>s4,useFilter:()=>Y2,useFilteredItems:()=>Gh});var c4=c(()=>{"use strict";LM();BM();WM();W1();$1();B1();Z1();J1();n0();r0();c0();l0();d0();q1();f0();g0();v0();YM();XM();e4();n4();w0();bh();C0();Y1();i4();kp();R0();a4()});var l4=c(()=>{"use strict"});var FRe,HRe,d4=c(()=>{"use strict";be();FRe=$e.popupOpen,HRe=$e.pressed});var zRe,URe,p4=c(()=>{"use strict";Wt();zRe=Ue.startingStyle,URe=Ue.endingStyle});var Tn=c(()=>{"use strict";c4();Qg();l4();d4();_0();E0();k0();I0();P0();hM();p4();S0();Hs()});var j0=c(()=>{"use strict"});function m4(e){let t=eb.useContext(iZ);if(t===void 0&&!e)throw new Error(Te(69));return t}var eb,iZ,f4=c(()=>{"use strict";"use client";Ft();eb=a(I(),1),iZ=eb.createContext(void 0)});function tb(e){let[t,o]=g4.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var g4,W0=c(()=>{"use strict";"use client";g4=a(I(),1)});function G0(e){let t=no(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=je(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Ss(o)!==i||Ss(n)!==s)&&(o=i,n=s),{width:o,height:n}}var h4=c(()=>{"use strict";Jr();Rt()});var Vp,Fp,$0=c(()=>{"use strict";Vp="--popup-width",Fp="--popup-height"});function y4(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:p}=e,d=Fc(t,!0),u=pn(),m=rb.useRef(null),g=W(i),h=W(s),b=rb.useMemo(()=>sZ(l,p),[l,p]);U(()=>{if(!r){m.current=null;return}if(!t||!o)return;let y=x4(t,b);q0(t,"auto");let f=nb(t,"position","static"),v=nb(t,"transform","none"),x=nb(t,"scale","1"),S=x4(o,{[Eh]:"max-content",[kh]:"max-content"});function w(){f(),v(),S(),x()}if(g?.(),m.current===null){ob(o,"max-content");let P=G0(t);return m.current=P,ob(o,P),w(),h?.(null,P),y}ob(o,"max-content");let R=m.current,_=G0(t);m.current=_,q0(t,R),w(),h?.(R,_),ob(o,_);let E=new AbortController;return u.request(()=>{q0(t,_),d(()=>{t.style.setProperty(Vp,"auto"),t.style.setProperty(Fp,"auto")},E.signal)}),()=>{E.abort(),u.cancel(),y()}},[n,t,o,d,u,r,g,h,b])}function sZ(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?ze:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function nb(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function x4(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(nb(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Oe}function q0(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(Vp,o),e.style.setProperty(Fp,n)}function ob(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(LA,o),e.style.setProperty(VA,n)}var rb,v4=c(()=>{"use strict";"use client";rb=a(I(),1);$r();Ae();Ke();Nt();Zm();h4();$0();s0()});var w4,C4,ib,R4=c(()=>{"use strict";"use client";w4=a(I(),1);ji();C4=a(C(),1),ib=function(t){let{direction:o="ltr"}=t,n=w4.useMemo(()=>({direction:o}),[o]);return(0,C4.jsx)(O1.Provider,{value:n,children:t.children})}});var S4=c(()=>{"use strict";R4();ji()});var sb=c(()=>{"use strict";S4()});var _4,E4=c(()=>{"use strict";mo();Jr();i0();_4={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,p=et(r),d=p.getComputedStyle(r);if(!(d.transitionDuration!=="0s"&&d.transitionDuration!==""))return{x:t,y:o,data:gl};let m=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&p?.visualViewport)g={width:p.visualViewport.width,height:p.visualViewport.height};else if(m===p){let x=Pe(r);g={width:x.documentElement.clientWidth,height:x.documentElement.clientHeight}}else await i.isElement?.(m)&&(g=await i.getDimensions(m));let h=Bo(l),b=t,y=o;h==="left"&&(b=g.width-(t+n.width)),h==="top"&&(y=g.height-(o+n.height));let f=h==="left"?"right":gl.sideX,v=h==="top"?"bottom":gl.sideY;return{x:b,y,data:{sideX:f,sideY:v}}}}});var k4,I4=c(()=>{"use strict";k4="data-activation-direction"});function M4(e){let{store:t,side:o,children:n}=e,r=on(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),p=t.useState("payload"),d=t.useState("mounted"),u=t.useState("popupElement"),m=t.useState("positionerElement"),g=tb(l?i:null),h=dZ(s,p),b=$o.useRef(null),[y,f]=$o.useState(null),[v,x]=$o.useState(null),S=$o.useRef(null),w=$o.useRef(null),R=Fc(S,!0),_=pn(),E=$o.useRef(null),[P,M]=$o.useState(null),[A,N]=$o.useState(!1);U(()=>(t.set("adaptiveOrigin",_4),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let z=W(()=>{S.current?.style.setProperty("animation","none"),S.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),k=W(V=>{S.current?.style.removeProperty("animation"),S.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),V&&M(V)}),T=W(()=>{E.current?.abort();let V=new AbortController;E.current=V,R(()=>{f(null),M(null),b.current=null},V.signal)}),O=$o.useRef(null);U(()=>{(!l||!d)&&(O.current=null)},[l,d]),U(()=>{if(l&&i&&g&&i!==g&&O.current!==i&&b.current){f(b.current),N(!0);let V=lZ(g,i);x(V),O.current=i}},[l,i,g]),U(()=>{y!=null&&(E.current?.abort(),N(!0),_.request(()=>{T4.flushSync(()=>{N(!1)}),T()}))},[h,y,T,_]),U(()=>{let V=S.current;if(!V)return;let H=Pe(V).createElement("div");for(let Q of Array.from(V.childNodes))H.appendChild(Q.cloneNode(!0));b.current=H});let F=y!=null,Z;F?Z=(0,Rl.jsxs)($o.Fragment,{children:[(0,Rl.jsx)("div",{"data-previous":!0,inert:Ts(!0),ref:w,style:{...P?{[Vp]:`${P.width}px`,[Fp]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":A?void 0:""},"previous"),(0,Rl.jsx)("div",{"data-current":!0,ref:S,"data-starting-style":A?"":void 0,children:n},h)]}):Z=(0,Rl.jsx)("div",{"data-current":!0,ref:S,children:n},h),U(()=>{let V=w.current;!V||!y||V.replaceChildren(...Array.from(y.childNodes))},[y]),y4({popupElement:u,positionerElement:m,mounted:d,content:p,onMeasureLayout:z,onMeasureLayoutComplete:k,side:o,direction:r});let B={activationDirection:cZ(v),transitioning:F};return{children:Z,state:B}}function cZ(e){if(e)return`${P4(e.horizontal,5,"right","left")} ${P4(e.vertical,5,"down","up")}`}function P4(e,t,o,n){return e>t?o:e<-t?n:""}function lZ(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function dZ(e,t){let[o,n]=$o.useState(0),r=$o.useRef(e),i=$o.useRef(t),s=$o.useRef(!1);return U(()=>{let l=r.current,p=i.current,d=e!==l,u=t!==p;d?(n(m=>m+1),s.current=!u):s.current&&u&&(n(m=>m+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var $o,T4,Rl,A4,N4=c(()=>{"use strict";"use client";$o=a(I(),1),T4=a(or(),1);hp();$r();W0();Ae();Ke();mo();Zm();v4();sb();E4();$0();I4();Rl=a(C(),1),A4={activationDirection:e=>e?{[k4]:e}:null}});function ab(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Y0=c(()=>{"use strict"});var D4=c(()=>{"use strict"});var kSe,ISe,PSe,TSe,K0=c(()=>{"use strict";be();kSe=D.open,ISe=D.closed,PSe=D.side,TSe=D.align});var MSe,NSe,DSe,OSe,X0=c(()=>{"use strict";be();MSe=D.open,NSe=D.closed,DSe=D.startingStyle,OSe=D.endingStyle});var VSe,FSe,Z0=c(()=>{"use strict";Wt();VSe=Ue.startingStyle,FSe=Ue.endingStyle});var Q0=c(()=>{"use strict"});var J0=c(()=>{"use strict"});var BSe,zSe,USe,jSe,WSe,GSe,eC=c(()=>{"use strict";be();BSe=D.open,zSe=D.closed,USe=D.startingStyle,jSe=D.endingStyle,WSe=D.side,GSe=D.align});var tC=c(()=>{"use strict"});var qSe,YSe,KSe,XSe,ZSe,oC=c(()=>{"use strict";be();qSe=D.open,YSe=D.closed,KSe=D.anchorHidden,XSe=D.side,ZSe=D.align});var nC=c(()=>{"use strict"});var JSe,e_e,rC=c(()=>{"use strict";Wt();JSe=Ue.startingStyle,e_e=Ue.endingStyle});var o_e,n_e,G4=c(()=>{"use strict";be();o_e=$e.popupOpen,n_e=$e.pressed});var $4=c(()=>{"use strict"});var q4=c(()=>{"use strict"});var i_e,iC=c(()=>{"use strict";be();i_e=$e.popupOpen});var K4=c(()=>{"use strict"});var X4=c(()=>{"use strict"});var Z4=c(()=>{"use strict";D4();K0();X0();j0();Z0();Q0();J0();eC();tC();oC();nC();rC();G4();$4();q4();Hs();iC();K4();X4()});var Q4=c(()=>{"use strict"});var c_e,l_e,J4=c(()=>{"use strict";be();c_e=$e.popupOpen,l_e=$e.pressed});var eN=c(()=>{"use strict";Q4();J4();X0();tC();oC();eC();K0();Q0();j0();Z0();J0();nC();rC();iC();Hs()});function tN(){return cb.useContext(yZ)??vZ}var cb,yZ,vZ,oN=c(()=>{"use strict";"use client";cb=a(I(),1),yZ=cb.createContext(void 0),vZ={disableStyleElements:!1}});var nN=c(()=>{"use strict"});var rN,iN=c(()=>{"use strict";"use client";Jc();zT();rN=ap(function(t){return BT("dialog",t)})});var nn={};Mt(nn,{Backdrop:()=>jT,Close:()=>$T,Description:()=>KT,Handle:()=>vp,Popup:()=>n2,Portal:()=>c2,Root:()=>rN,Title:()=>p2,Trigger:()=>b2,Viewport:()=>v2,createHandle:()=>C2});var sN=c(()=>{"use strict";WT();qT();XT();r2();l2();iN();w2();u2();x2();R2()});var k_e,sC=c(()=>{"use strict";be();k_e=$e.popupOpen});var Bs=c(()=>{"use strict";sN();x1();Dg();Ig();Pg();v1();sC()});var cN=c(()=>{"use strict"});var lN=c(()=>{"use strict"});var T_e,A_e,M_e,N_e,dN=c(()=>{"use strict";be();T_e=D.open,A_e=D.closed,M_e=D.startingStyle,N_e=D.endingStyle});function ja(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var aC=c(()=>{"use strict"});var L_e,V_e,pN=c(()=>{"use strict";be();L_e=D.open,V_e=D.closed});var uN=c(()=>{"use strict"});var mN=c(()=>{"use strict"});var H_e,B_e,z_e,U_e,fN=c(()=>{"use strict";be();H_e=D.open,B_e=D.closed,z_e=D.startingStyle,U_e=D.endingStyle});var W_e,G_e,$_e,q_e,gN=c(()=>{"use strict";be();W_e=D.open,G_e=D.closed,$_e=D.startingStyle,q_e=D.endingStyle});var hN=c(()=>{"use strict";mN();lN();fN();cN();dN();pN();uN();gN();sC();Dg()});function db(e=!1){let t=lb.useContext(PZ);if(!t&&!e)throw new Error(Te(86));return t}var lb,PZ,cC=c(()=>{"use strict";"use client";Ft();lb=a(I(),1),PZ=lb.createContext(void 0)});var zs,bN,pb,xN=c(()=>{"use strict";"use client";zs=a(I(),1);Ke();Fo();Sn();Wn();bN=a(C(),1),pb=function(t){let o=Dt(),[n,r]=zs.useState(o),[i,s]=zs.useState(),[l,p]=zs.useState([]),d=n===void 0?o:n,u=nt(()=>new Map),{messageIds:m}=Gt(),g=W((f,v)=>{let x=u.current;v===void 0?x.delete(f):x.set(f,v),r(S=>{if(x.size===0)return S;let w;for(let R of x.values()){if(R===S)return S;w===void 0&&(w=R)}return w})}),h=W(()=>{u.current.size===0&&r(o)}),b=zs.useCallback(f=>{let v=f["aria-describedby"]?f["aria-describedby"].split(" "):[];return v.push(...m,...l),{...f,"aria-describedby":Array.from(new Set(v)).join(" ")||void 0}},[m,l]),y=zs.useMemo(()=>({controlId:d,registerControlId:g,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:p,getDescriptionProps:b}),[d,g,h,i,s,l,p,b]);return(0,bN.jsx)(T1.Provider,{value:y,children:t.children})}});var lC=c(()=>{"use strict";xN()});function yN(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:p,validityData:d}=e,{formRef:u}=tn(),m=ub.useRef(null),g=ub.useRef(null),h=ub.useRef(!1),b=W(()=>{let R=g.current;if(R)return R.getValue?R.getValue():R.value});function y(R){return R.value===void 0?b():R.value}let f=W(()=>{let R=g.current;if(r.current=!0,!R){o(d.value);return}o(y(R))});function v(){let R=g.current;!R||!R.id||u.current.fields.set(R.id,{getValue:b,name:i??R.name,controlRef:R.controlRef,validityData:Ua(d,n),validate:f})}function x(R=g.current?.id){R&&u.current.fields.delete(R)}function S(R){if(h.current)return;h.current=!0;let _=y(R);p(E=>E.initialValue===_?E:{...E,initialValue:_})}U(()=>{let R=g.current;!R||!R.id||(s(i?void 0:R.name),u.current.fields.set(R.id,{getValue:b,name:i??R.name,controlRef:R.controlRef,validityData:Ua(d,n),validate:f}))},[u,b,n,i,s,f,d]),U(()=>{let R=u.current.fields;return()=>{let _=g.current?.id;_&&R.delete(_)}},[u]);let w=W((R,_)=>{if(!_){m.current===R&&(m.current=null,t(void 0,!0),x(),g.current=null,s(void 0),l.current=void 0);return}let E=g.current?.id,P=m.current;P&&P!==R&&t(void 0,!0),m.current=R,g.current=_,i||s(_.name),l.current=_.id,E&&E!==_.id&&x(E),S(_),v()});return[f,w]}var ub,vN=c(()=>{"use strict";"use client";ub=a(I(),1);Ae();Ke();Kh();Ui()});var wo,mb,TZ,wN,CN=c(()=>{"use strict";"use client";wo=a(I(),1);Ae();Ke();go();hn();cC();Ui();lC();Ee();L0();vN();mb=a(C(),1),TZ=wo.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=tn(),{render:s,className:l,validate:p,validationDebounceTime:d=0,validationMode:u=r,name:m,disabled:g=!1,invalid:h,dirty:b,touched:y,actionsRef:f,style:v,...x}=t,S=db(!0)?.disabled,w=W(p||(()=>null)),R=S||g,[_,E]=wo.useState(!1),[P,M]=wo.useState(!1),[A,N]=wo.useState(!1),[z,k]=wo.useState(!1),T=wo.useRef(void 0),O=b??P,F=y??_,Z=wo.useRef(O),B=wo.useRef(void 0),[V,H]=wo.useState(),Q=m??V;U(()=>{b!==void 0&&(Z.current=b)},[b]);let q=W(pe=>{b===void 0&&(pe&&(Z.current=!0),M(pe))}),oe=W(pe=>{y===void 0&&E(pe)}),L=W(()=>u==="onChange"||u==="onSubmit"&&i.current>0),Y=Q&&Object.hasOwn(n,Q)?n[Q]:null,te=!!(Array.isArray(Y)?Y.length:Y),J=h===!0||te,[ye,se]=wo.useState({state:Ba,error:"",errors:[],value:null,initialValue:null}),Ce=!J&&(R?null:ye.state.valid),_e=wo.useMemo(()=>({disabled:R,touched:F,dirty:O,valid:Ce,filled:A,focused:z}),[R,F,O,Ce,A,z]),me=kM({setValidityData:se,validate:w,validityData:ye,validationDebounceTime:d,invalid:J,markedDirtyRef:Z,state:_e,shouldValidateOnChange:L,validationMode:u,registeredFieldIdRef:B}),[ve,ce]=yN({change:me.change,commit:me.commit,invalid:J,markedDirtyRef:Z,name:m,setRegisteredFieldName:H,registeredFieldIdRef:B,setValidityData:se,validityData:ye});wo.useImperativeHandle(f,()=>({validate:ve}),[ve]);let xe=wo.useMemo(()=>({invalid:J,name:Q,validityData:ye,setValidityData:se,disabled:R,setTouched:oe,setDirty:q,setFilled:N,setFocused:k,focusOwnerRef:T,validationMode:u,shouldValidateOnChange:L,state:_e,registerFieldControl:ce,validation:me}),[J,Q,ye,R,oe,q,N,k,u,L,_e,ce,me]),de=ee("div",t,{ref:o,state:_e,props:x,stateAttributesMapping:Qt});return(0,mb.jsx)(Sp.Provider,{value:xe,children:de})}),wN=wo.forwardRef(function(t,o){return(0,mb.jsx)(pb,{children:(0,mb.jsx)(TZ,{...t,ref:o})})})});var Hp,RN,SN=c(()=>{"use strict";"use client";Hp=a(I(),1);go();hn();Ee();Wn();Xh();Yh();RN=Hp.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...p}=t,d=it(!1),u=qh(),{labelId:m}=Gt(),g={...d.state,disabled:d.disabled||u.disabled},h=Hp.useRef(null),b=vl({id:m??s,native:l});return ee("label",t,{ref:[o,h],state:g,props:[b,p],stateAttributesMapping:Qt})})});var Wa,dC,AZ,_N,EN=c(()=>{"use strict";"use client";Wa=a(I(),1);Ae();go();Wn();hn();Ui();Ee();Sn();qr();Wt();ga();dC=a(C(),1),AZ={...Qt,...uo},_N=Wa.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...p}=t,d=Dt(r),{validityData:u,state:m,name:g}=it(!1),{setMessageIds:h}=Gt(),{errors:b}=tn(),y=g&&Object.hasOwn(b,g)?b[g]:null,f=!!(Array.isArray(y)?y.length:y),v=typeof s=="string",x=!1;s===!0?x=!0:m.disabled?x=!1:v?x=!!u.state[s]:x=f||u.state.valid===!1;let{mounted:S,transitionStatus:w,setMounted:R}=rr(x);U(()=>{if(!(!x||!d))return h(F=>F.concat(d)),()=>{h(F=>F.filter(Z=>Z!==d))}},[x,d,h]);let _=Wa.useRef(null),[E,P]=Wa.useState(null),[M,A]=Wa.useState(null),N=u.error;!v&&f?N=y:u.errors.length>1&&(N=u.errors);let z=N;Array.isArray(N)&&(z=N.length>1?(0,dC.jsx)("ul",{children:N.map(F=>(0,dC.jsx)("li",{children:F},F))}):N[0]);let k=Array.isArray(N)?JSON.stringify(N):N;x&&k!==M&&(A(k),P(z)),Eo({open:x,ref:_,onComplete(){x||R(!1)}});let T={...m,transitionStatus:w},O=ee("div",t,{ref:[o,_],state:T,props:[{id:d,children:x?z:E},p],stateAttributesMapping:AZ,enabled:S});return S?O:null})});var kN,IN,PN=c(()=>{"use strict";"use client";kN=a(I(),1);Ae();go();Wn();hn();Sn();Ee();Yh();IN=kN.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,p=Dt(r),d=it(!1),u=qh(),{setMessageIds:m}=Gt(),g={...d.state,disabled:d.disabled||u.disabled};return U(()=>{if(p)return m(b=>b.concat(p)),()=>{m(b=>b.filter(y=>y!==p))}},[p,m]),ee("p",t,{ref:o,state:g,props:[{id:p},l],stateAttributesMapping:Qt})})});var fb,TN,AN=c(()=>{"use strict";"use client";fb=a(I(),1);Ae();Ke();ko();go();Tp();_p();Ui();Wn();cl();hn();Ee();al();ft();ct();TN=fb.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:p=!1,onValueChange:d,defaultValue:u,autoFocus:m=!1,style:g,...h}=t,{state:b,name:y,disabled:f,setTouched:v,setDirty:x,validityData:S,setFilled:w,validationMode:R,validation:_}=it(),{clearErrors:E,elementRef:P,submitCountRef:M}=tn(),A=f||p,N=y??s,z={...b,disabled:A},{labelId:k}=Gt(),T=ii({id:i}),O=l!==void 0,F=l==null?void 0:String(l),Z=W(()=>_.inputRef.current?.value);Ds(_.inputRef,T,F,Z,!A,s),U(()=>{let q=F??_.inputRef.current?.value;q!==void 0&&w(q!=="")},[F,u,_.inputRef,w]),gn(F,()=>{F!==void 0&&(E(N),x(F!==(S.initialValue??"")),_.change(F))});let B=fb.useRef(null),V=Os(A,B),H=pt();return ee("input",t,{ref:[o,B],state:z,props:[{id:T,disabled:A,name:N,ref:_.inputRef,"aria-labelledby":k,autoFocus:m,...O?{value:l}:{defaultValue:u},onChange(q){let oe=q.currentTarget.value,L=ne(G.none,q.nativeEvent);d?.(oe,L),!O&&(x(oe!==(S.initialValue??"")),w(oe!==""),!q.nativeEvent.defaultPrevented&&!L.isCanceled&&(E(N),_.change(oe)))},onFocus(){V(!0)},onBlur(q){if(v(!0),V(!1),R==="onBlur"){let oe=q.currentTarget.value;_.commit(oe),O&&queueMicrotask(()=>{let L=_.inputRef.current?.value;L!==void 0&&L!==oe&&L!==(S.initialValue??"")&&_.commit(L)})}},onKeyDown(q){if(q.currentTarget.tagName==="INPUT"&&q.key==="Enter"){v(!0);let oe=q.currentTarget.value,L=q.currentTarget.form;if(L&&L===P.current&&!q.defaultPrevented){let Y=q.currentTarget,te=M.current;H.start(0,()=>{M.current===te&&_.commit(Y.value)})}else _.commit(oe)}}},h,q=>_.getValidationProps(A,q)],stateAttributesMapping:Qt})})});var Bp,MN,NN,DN=c(()=>{"use strict";"use client";Bp=a(I(),1);go();Kh();ga();MN=a(C(),1),NN=function(t){let{children:o}=t,{validityData:n,invalid:r}=it(!1),i=Bp.useMemo(()=>Ua(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=rr(s),p=Bp.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,MN.jsx)(Bp.Fragment,{children:o(p)})}});var gb,pC,ON,LN=c(()=>{"use strict";"use client";gb=a(I(),1);go();hn();Ee();Yh();lC();pC=a(C(),1),ON=gb.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:p,disabled:d}=it(!1),u=d||s,m={...p,disabled:u},g=gb.useMemo(()=>({disabled:u}),[u]),h=ee("div",t,{ref:o,state:m,props:l,stateAttributesMapping:Qt});return(0,pC.jsx)(pb,{children:(0,pC.jsx)(M0.Provider,{value:g,children:h})})})});var It={};Mt(It,{Control:()=>TN,Description:()=>IN,Error:()=>_N,Item:()=>ON,Label:()=>RN,Root:()=>wN,Validity:()=>NN});var VN=c(()=>{"use strict";CN();SN();EN();PN();AN();DN();LN()});var FN=c(()=>{"use strict"});var HN=c(()=>{"use strict"});var _ke,Eke,BN=c(()=>{"use strict";Wt();_ke=Ue.startingStyle,Eke=Ue.endingStyle});var zN=c(()=>{"use strict"});var UN=c(()=>{"use strict"});var bn=c(()=>{"use strict";VN();FN();HN();BN();zN();k1();UN()});var jN=c(()=>{"use strict"});var WN=c(()=>{"use strict"});var GN=c(()=>{"use strict";jN();WN()});var $N=c(()=>{"use strict"});var qN,YN,uC,KN=c(()=>{"use strict";"use client";qN=a(I(),1);bn();YN=a(C(),1),uC=qN.forwardRef(function(t,o){return(0,YN.jsx)(It.Control,{ref:o,...t})})});var XN=c(()=>{"use strict"});var mC=c(()=>{"use strict";KN();XN()});var fC,ZN=c(()=>{"use strict";fC="data-composite-item-active"});function QN(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:p,enableHomeAndEndKeys:d=!1,stopEventPropagation:u,disabledIndices:m,modifierKeys:g=vo}=e,[h,b]=Ga.useState(0),y=n!=null,f=Ga.useRef(null),v=Xo(f,p),x=Ga.useRef([]),S=Ga.useRef(!1),w=Ga.useRef(null),R=s??h,_=W((N,z=!1)=>{if(w.current=x.current[N]??null,(l??b)(N),z){let k=x.current[N];m1(f.current,k,i,o)}}),E=W(N=>{if(N.size===0)return;if(S.current){let O=x.current,F=O.indexOf(w.current);if(F===-1){let Z=O[R];!Z||Pr(O,R,m)?_(BZ(O,m)):w.current=Z}else F!==R&&_(F);return}S.current=!0;let z=Array.from(N.keys()),k=z.find(O=>O?.hasAttribute(fC))??null,T=k?N.get(k)?.index??-1:-1;if(T!==-1)_(T);else if(Pr(z,R,m)){let O=zo(z,{disabledIndices:m});Un(z,O)||_(O)}m1(f.current,k,i,o)});U(()=>{if(m==null||s!=null||!S.current)return;let N=x.current;if(Pr(N,R,m)){let z=zo(N,{disabledIndices:m});Un(N,z)||_(z)}},[m,s,R,x,_]);let P=W((N,z,k)=>r?r(N,z,k,x):k),M=W(N=>{let z=N.key===Eg||N.key===kg;if(!il.has(N.key)||!d&&z||zZ(N,g)||!f.current)return;let T=i==="rtl",O=T?Sg:_g,F=T?_g:Sg,Z=o==="vertical"?Rg:O,B=o==="vertical"?Cg:F,V=Ge(N.nativeEvent);if(V!=null&&u1(V)&&!ab(V)){let Y=V.selectionStart,te=V.selectionEnd,J=V.value;if(Y==null||N.shiftKey||Y!==te||N.key!==B&&Y<J.length||N.key!==Z&&Y>0)return}let H=R,Q=_a(x,m),q=qc(x,m);n!=null&&(H=n({disabledIndices:m,elementsRef:x,event:N,highlightedIndex:R,loopFocus:t,maxIndex:q,minIndex:Q,onLoop:P,orientation:o,rtl:T}));let oe=o!=="vertical"&&N.key===O||o!=="horizontal"&&N.key===Rg,L=o!=="vertical"&&N.key===F||o!=="horizontal"&&N.key===Cg;d&&(N.key===Eg?H=Q:N.key===kg&&(H=q)),H===R&&(oe||L)&&(t&&H===q&&oe?(H=Q,r&&(H=r(N,R,H,x))):t&&H===Q&&L?(H=q,r&&(H=r(N,R,H,x))):H=zo(x.current,{startingIndex:H,decrement:L,disabledIndices:m})),H!==R&&!Un(x.current,H)&&(u&&N.stopPropagation(),(y||z||oe||L)&&N.preventDefault(),_(H,!0),queueMicrotask(()=>{x.current[H]?.focus()}))});return{props:{ref:v,onFocus(N){let z=f.current,k=Ge(N.nativeEvent);!z||k==null||!u1(k)||k.setSelectionRange(0,k.value.length)},onKeyDown:M},highlightedIndex:R,onHighlightedIndexChange:_,elementsRef:x,onMapChange:E,relayKeyboardEvent:M}}function BZ(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||Pr(e,n,t))){if(r.hasAttribute(fC))return n;o===-1&&(o=n)}}return Math.max(o,0)}function zZ(e,t){for(let o of QT)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var Ga,JN=c(()=>{"use strict";"use client";Ga=a(I(),1);Y0();Ke();gs();Ae();Nt();gp();ZN();en()});function tD(e){let{render:t,className:o,style:n,refs:r=vo,props:i=vo,state:s=ze,stateAttributesMapping:l,highlightedIndex:p,onHighlightedIndexChange:d,orientation:u,grid:m,loopFocus:g,onLoop:h,enableHomeAndEndKeys:b,onMapChange:y,stopEventPropagation:f=!0,rootRef:v,disabledIndices:x,modifierKeys:S,highlightItemOnHover:w=!1,tag:R="div",..._}=e,E=on(),{props:P,highlightedIndex:M,onHighlightedIndexChange:A,elementsRef:N,onMapChange:z,relayKeyboardEvent:k}=QN({grid:m,loopFocus:g,onLoop:h,orientation:u,highlightedIndex:p,onHighlightedIndexChange:d,rootRef:v,stopEventPropagation:f,enableHomeAndEndKeys:b,direction:E,disabledIndices:x,modifierKeys:S}),T=ee(R,e,{state:s,ref:r,props:[P,...i,_],stateAttributesMapping:l}),O=eD.useMemo(()=>({highlightedIndex:M,onHighlightedIndexChange:A,highlightItemOnHover:w,relayKeyboardEvent:k}),[M,A,w,k]);return(0,gC.jsx)(qv.Provider,{value:O,children:(0,gC.jsx)(ys,{elementsRef:N,onMapChange:F=>{y?.(F),z(F)},children:T})})}var eD,gC,oD=c(()=>{"use strict";"use client";eD=a(I(),1);Nt();Vd();JN();Yv();Ee();ji();gC=a(C(),1)});var nD=c(()=>{"use strict"});var rD=c(()=>{"use strict";nD()});var iD=c(()=>{"use strict"});var sD=c(()=>{"use strict";iD()});var aD=c(()=>{"use strict"});var cD=c(()=>{"use strict"});var eIe,tIe,oIe,nIe,lD=c(()=>{"use strict";be();eIe=D.open,tIe=D.closed,oIe=D.startingStyle,nIe=D.endingStyle});var dD=c(()=>{"use strict"});var iIe,sIe,pD=c(()=>{"use strict";be();iIe=$e.popupOpen,sIe=$e.pressed});var cIe,lIe,dIe,pIe,uIe,uD=c(()=>{"use strict";be();cIe=D.open,lIe=D.closed,dIe=D.anchorHidden,pIe=D.side,uIe=D.align});var fIe,gIe,hIe,bIe,mD=c(()=>{"use strict";be();fIe=D.open,gIe=D.closed,hIe=D.startingStyle,bIe=D.endingStyle});var yIe,vIe,wIe,CIe,RIe,SIe,_Ie,fD=c(()=>{"use strict";be();yIe=D.open,vIe=D.closed,wIe=D.startingStyle,CIe=D.endingStyle,RIe=D.anchorHidden,SIe=D.side,_Ie=D.align});var kIe,IIe,PIe,TIe,gD=c(()=>{"use strict";be();kIe=D.open,IIe=D.closed,PIe=D.side,TIe=D.align});var hD=c(()=>{"use strict"});var MIe,bD=c(()=>{"use strict";be();MIe=$e.popupOpen});var xD=c(()=>{"use strict";dD();lD();pD();aD();uD();mD();cD();fD();gD();hD();bD()});var yD=c(()=>{"use strict"});var vD=c(()=>{"use strict"});var wD=c(()=>{"use strict"});var CD=c(()=>{"use strict"});var RD=c(()=>{"use strict"});var SD=c(()=>{"use strict"});var _D=c(()=>{"use strict"});var ED=c(()=>{"use strict"});var kD=c(()=>{"use strict";yD();vD();wD();CD();RD();SD();_D();ED()});var ID=c(()=>{"use strict"});var PD=c(()=>{"use strict"});var TD=c(()=>{"use strict"});var AD=c(()=>{"use strict";ID();PD();TD();Hs()});var MD=c(()=>{"use strict"});var VIe,FIe,ND=c(()=>{"use strict";be();VIe=$e.popupOpen,FIe=$e.pressed});var DD=c(()=>{"use strict"});var BIe,zIe,UIe,jIe,WIe,OD=c(()=>{"use strict";be();BIe=D.open,zIe=D.closed,UIe=D.anchorHidden,jIe=D.side,WIe=D.align});var LD=c(()=>{"use strict"});var $Ie,qIe,YIe,KIe,XIe,ZIe,VD=c(()=>{"use strict";be();$Ie=D.open,qIe=D.closed,YIe=D.startingStyle,KIe=D.endingStyle,XIe=D.side,ZIe=D.align});var JIe,e5e,t5e,o5e,FD=c(()=>{"use strict";be();JIe=D.open,e5e=D.closed,t5e=D.side,o5e=D.align});var r5e,i5e,s5e,a5e,HD=c(()=>{"use strict";be();r5e=D.open,i5e=D.closed,s5e=D.startingStyle,a5e=D.endingStyle});var BD=c(()=>{"use strict"});var zD=c(()=>{"use strict"});var UD=c(()=>{"use strict";MD();ND();DD();OD();LD();VD();FD();HD();BD();zD()});var hb,jD,WD,GD,$D=c(()=>{"use strict";"use client";hb=a(I(),1),jD=a(or(),1);Lf();WD=a(C(),1),GD=hb.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...p}=t,{node:d,subtree:u}=Of({container:r,ref:o,componentProps:t,elementProps:p});return!u&&!d?null:(0,WD.jsxs)(hb.Fragment,{children:[u,d&&jD.createPortal(n,d)]})})});var qD=c(()=>{"use strict"});var u5e,YD=c(()=>{"use strict";be();u5e=$e.popupOpen});var KD=c(()=>{"use strict"});var f5e,g5e,h5e,b5e,x5e,XD=c(()=>{"use strict";be();f5e=D.open,g5e=D.closed,h5e=D.anchorHidden,b5e=D.side,x5e=D.align});var v5e,w5e,C5e,R5e,S5e,_5e,ZD=c(()=>{"use strict";be();v5e=D.open,w5e=D.closed,C5e=D.startingStyle,R5e=D.endingStyle,S5e=D.side,_5e=D.align});var k5e,I5e,P5e,T5e,QD=c(()=>{"use strict";be();k5e=D.open,I5e=D.closed,P5e=D.side,T5e=D.align});var M5e,N5e,D5e,O5e,JD=c(()=>{"use strict";be();M5e=D.open,N5e=D.closed,D5e=D.startingStyle,O5e=D.endingStyle});var eO=c(()=>{"use strict"});var tO=c(()=>{"use strict"});var oO=c(()=>{"use strict";qD();YD();KD();XD();ZD();QD();JD();eO();tO()});var nO=c(()=>{"use strict"});var rO=c(()=>{"use strict"});var iO=c(()=>{"use strict"});var sO=c(()=>{"use strict"});var aO=c(()=>{"use strict"});var cO=c(()=>{"use strict"});var lO=c(()=>{"use strict";rO();nO();iO();sO();aO();cO()});var dO=c(()=>{"use strict"});var hC,pO,uO=c(()=>{"use strict";"use client";hC=a(I(),1),pO=hC.createContext(void 0)});var mO=c(()=>{"use strict"});var B5e,z5e,fO=c(()=>{"use strict";Wt();B5e=Ue.startingStyle,z5e=Ue.endingStyle});var gO=c(()=>{"use strict";mO();dO();fO()});var Nr,bC,BQ,xC,hO=c(()=>{"use strict";"use client";Nr=a(I(),1);Qm();Ae();gs();Ke();Sn();en();gp();oD();go();_p();hn();L0();cC();Ui();Wn();al();uO();bC=a(C(),1),BQ=[p1],xC=Nr.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:p,value:d,defaultValue:u,form:m,name:g,inputRef:h,id:b,style:y,...f}=t,{setTouched:v,setFocused:x,validationMode:S,name:w,disabled:R,state:_,validation:E,setDirty:P,setFilled:M,validityData:A}=it(),{labelId:N}=Gt(),{clearErrors:z,elementRef:k}=tn(),T=db(!0),O=R||i,F=w??g,Z=Dt(b),[B,V]=Ti({controlled:d,default:u,name:"RadioGroup",state:"value"}),[H,Q]=Nr.useState(!1),q=W((de,pe)=>{p?.(de,pe),!pe.isCanceled&&V(de)}),oe=E.getInputControl,L=Nr.useMemo(()=>({get current(){return oe()}}),[oe]),Y=Nr.useRef(null),te=Nr.useRef(null),J=Xo(Y,h),ye=Nr.useRef(J),se=W(de=>{Y.current===de&&ye.current===J||(ye.current=J,J?.(de))});U(()=>{se(Y.current)},[J,se]);let Ce=W(de=>{if(de){if(!de.disabled){te.current||(te.current=de);let pe=Y.current;(de.checked||pe==null||pe.disabled)&&se(de)}return()=>{te.current===de&&(te.current=null),Y.current===de&&se(null)}}}),_e=W(()=>{let de=k.current;if(!de)return B??null;for(let pe of E.registeredInputs.keys())if(pe.checked&&O0(pe,de))return B??null;return null});Ds(L,Z,B??null,_e,!O,g),gn(B,()=>{z(F),P(B!==A.initialValue),M(B!=null),E.change(B);let de=te.current;B==null&&de&&!de.disabled&&se(de)});let me=N??T?.legendId,ve={..._,disabled:O??!1,required:l??!1,readOnly:s??!1},ce=Nr.useMemo(()=>({checkedValue:B,disabled:O,form:m,validation:E,name:F,readOnly:s,registerInputRef:Ce,required:l,setCheckedValue:q,setTouched:Q,touched:H}),[B,O,m,E,F,s,Ce,l,q,Q,H]),xe={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":O||void 0,"aria-readonly":s||void 0,"aria-labelledby":me,onBlur(de){ae(de.currentTarget,de.relatedTarget)||(Q(!1),v(!0),x(!1),S==="onBlur"&&E.commit(B))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&Q(!0)}};return(0,bC.jsx)(pO.Provider,{value:ce,children:(0,bC.jsx)(tD,{render:n,className:r,style:y,state:ve,props:[xe,f,de=>E.getValidationProps(O??!1,de)],refs:[o],stateAttributesMapping:Qt,enableHomeAndEndKeys:!1,modifierKeys:BQ})})})});var bO=c(()=>{"use strict"});var yC=c(()=>{"use strict";hO();bO()});var xO,bb,zp,vC=c(()=>{"use strict";xO=a(C(),1),bb="base-ui-disable-scrollbar",zp={className:bb,getElement(e){return(0,xO.jsx)("style",{nonce:e,href:bb,precedence:"base-ui:low",children:`.${bb}{scrollbar-width:none}.${bb}::-webkit-scrollbar{display:none}`})}}});var yO=c(()=>{"use strict"});var vO=c(()=>{"use strict"});var wO=c(()=>{"use strict"});function Sl(e,t){return Math.max(0,e-t)}function _l(e,t){if(t<=0)return 0;let o=ja(e,0,t),n=o,r=t-o,i=n<=$n,s=r<=$n;return i&&s?n<=r?0:t:i?0:s?t:o}var $n,xb=c(()=>{"use strict";aC();$n=1});var CO=c(()=>{"use strict"});var RO=c(()=>{"use strict"});var SO=c(()=>{"use strict"});var _O=c(()=>{"use strict"});var EO=c(()=>{"use strict"});var kO=c(()=>{"use strict"});var IO=c(()=>{"use strict";SO();vO();yO();CO();_O();RO();wO();EO();kO()});function Ot(){let e=El.useContext(wC);if(e===void 0)throw new Error(Te(60));return e}function yb(){let e=El.useContext(CC);if(e===void 0)throw new Error(Te(61));return e}var El,wC,CC,xn=c(()=>{"use strict";"use client";Ft();El=a(I(),1),wC=El.createContext(void 0),CC=El.createContext(void 0)});var PO,TO=c(()=>{"use strict";ri();Ar();PO={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Pn(t,n)!==""},hasNullItemLabel:(e,t)=>t?zg(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>To(t,r,o)):To(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function AO(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:p,form:d,autoComplete:u,disabled:m=!1,readOnly:g=!1,required:h=!1,modal:b=!0,actionsRef:y,inputRef:f,onOpenChangeComplete:v,items:x,multiple:S=!1,itemToStringLabel:w,itemToStringValue:R,isItemEqualToValue:_=Va,highlightItemOnHover:E=!0,children:P}=e,{clearErrors:M}=tn(),{setDirty:A,setTouched:N,setFocused:z,validityData:k,setFilled:T,name:O,disabled:F,validation:Z,validationMode:B}=it(),V=ii({id:t}),H=F||m,Q=O??p,[q,oe]=Ti({controlled:o,default:S?n??vo:n,name:"Select",state:"value"}),[L,Y]=Ti({controlled:i,default:s,name:"Select",state:"open"}),te=zt.useRef([]),J=zt.useRef([]),ye=zt.useRef(null),se=zt.useRef(null),Ce=zt.useRef(0),_e=zt.useRef(null),me=zt.useRef([]),ve=zt.useRef(!1),ce=zt.useRef(null),xe=zt.useRef(null),de=zt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),pe=zt.useRef(!1),Ie=zt.useRef(q),{openMethod:le,triggerProps:Me}=Mg(L),$=nt(()=>new In({id:V,labelId:void 0,modal:b,multiple:S,disabled:H,readOnly:g,required:h,highlightItemOnHover:E,itemToStringLabel:w,itemToStringValue:R,isItemEqualToValue:_,value:q,open:L,mounted:L,transitionStatus:void 0,items:x,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:ze,triggerProps:ze,itemRoot:{props:ze,multiple:S,disabled:H,readOnly:g,isItemEqualToValue:_},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Oe,setOpen:Oe,handleScrollArrowVisibility:Oe,onOpenChangeComplete:Oe,listRef:te,popupRef:ye,scrollHandlerRef:se,scrollArrowsMountedCountRef:Ce,valueRef:_e,valuesRef:me,labelsRef:J,typingRef:ve,selectionRef:de,firstItemTextRef:ce,selectedItemTextRef:xe,alignItemWithTriggerActiveRef:pe,initialValueRef:Ie},PO)).current,[fe,Fe]=zt.useState(!1),{mounted:We,transitionStatus:j,forceUnmount:X}=Zc({open:L,ref:ye,preventUnmountOnClose:fe,setPreventUnmountOnClose:Fe,onUnmount(){$.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),v?.(!1)}}),Re=$.useState("activeIndex"),re=$.useState("selectedIndex"),he=$.useState("triggerElement"),dt=$.useState("positionerElement"),bt=tb(le),ot=le??bt,at=zt.useMemo(()=>S?"":Pn(q,R),[S,q,R]),sn=zt.useMemo(()=>S&&Array.isArray(q)?q.map(we=>Pn(we,R)):Pn(q,R),[S,q,R]),jr=gt(he),tr=W(()=>sn);Ds(jr,V,q,tr,!H,p);let Ko=S?Array.isArray(q)&&q.length>0:q!=null&&at!=="";U(()=>{T(Ko)},[Ko,T]),U(function(){let Vt=Fa(me.current,q,_,S);Vt===null&&(xe.current=null),!L&&$.set("selectedIndex",Vt)},[S,L,q,_,$]),gn(q,()=>{M(Q),A(Lg(q,k.initialValue,_)),Z.change(q)});let wn=W((we,Vt)=>{let lo=Vt,Cn=rp(lo);l?.(we,lo),!Vt.isCanceled&&(we||Fe(Cn()),Y(we),!we&&(Vt.reason===G.focusOut||Vt.reason===G.outsidePress)&&(N(!0),z(!1),B==="onBlur"&&Z.commit(q)))});zt.useImperativeHandle(y,()=>({unmount:X,close:()=>{$.state.open&&wn(!1,ne(G.imperativeAction))}}),[X,wn,$]);let an=W((we,Vt)=>{r?.(we,Vt),!Vt.isCanceled&&oe(we)}),cn=W(we=>{let Vt=Sl(we.scrollHeight,we.clientHeight),lo=_l(we.scrollTop,Vt),Cn=lo>0,wt=lo<Vt;$.set("scrollUpArrowVisible",Cn),$.set("scrollDownArrowVisible",wt)}),Pt=lp({open:L,onOpenChange:wn,elements:{reference:he,floating:dt}}),Lt=Bi(Pt,{enabled:!H,event:"mousedown"}),ao=zi(Pt),Ln=dp(Pt,{enabled:!H,listRef:te,activeIndex:Re,selectedIndex:re,disabledIndices:vo,onNavigate(we){we===null&&!L||$.set("activeIndex",we)},focusItemOnHover:E}),Xt=pp(Pt,{enabled:!H&&(L||!g&&!S),listRef:J,activeIndex:Re,selectedIndex:re,disabledIndices:we=>ab(te.current[we]),onMatch(we){L?$.set("activeIndex",we):an(me.current[we],ne(G.none))},onTyping(we){ve.current=we}}),Be=zt.useMemo(()=>Je(Xt.reference,Ln.reference,ao.reference,Lt.reference,Me),[Lt.reference,Xt.reference,Ln.reference,ao.reference,Me]),xt=zt.useMemo(()=>Je(Is,Xt.floating,Ln.floating,ao.floating),[Xt.floating,Ln.floating,ao.floating]),Tt=Ln.item??ze,$t=zt.useMemo(()=>({props:Tt,multiple:S,disabled:H,readOnly:g,isItemEqualToValue:_}),[Tt,S,H,g,_]);$.useContextCallback("setValue",an),$.useContextCallback("setOpen",wn),$.useContextCallback("handleScrollArrowVisibility",cn),$.useContextCallback("onOpenChangeComplete",v),Og(()=>{$.update({popupProps:xt,triggerProps:Be,itemRoot:$t})}),$.useSyncedValues({id:V,modal:b,multiple:S,disabled:H,readOnly:g,required:h,highlightItemOnHover:E,value:q,open:L,mounted:We,transitionStatus:j,popupProps:xt,triggerProps:Be,itemRoot:$t,items:x,itemToStringLabel:w,itemToStringValue:R,isItemEqualToValue:_,openMethod:ot});let At=Xo(f,Z.inputRef),co=S?void 0:Q,Zt=zt.useMemo(()=>!S||!Array.isArray(q)||!Q?null:q.map(we=>{let Vt=Pn(we,R);return(0,kl.jsx)("input",{type:"hidden",form:d,name:Q,value:Vt,disabled:H},Vt)}),[S,q,d,Q,R,H]);return(0,kl.jsxs)(wC.Provider,{value:$,children:[(0,kl.jsx)(CC.Provider,{value:Pt,children:P}),(0,kl.jsx)("input",{...Z.getValidationProps(H,{onFocus(){$.state.triggerElement?.focus({focusVisible:!0})},onChange(we){if(we.nativeEvent.defaultPrevented||H||g)return;let Vt=we.currentTarget.value,lo=ne(G.none,we.nativeEvent);function Cn(){if(S)return;let wt=Vt.toLowerCase(),Wr=me.current.findIndex(pa=>Pn(pa,R).toLowerCase()===wt||Go(pa,w).toLowerCase()===wt);Wr===-1&&(Wr=me.current.findIndex((pa,Tc)=>{let ln=J.current[Tc];return ln!=null&&ln.toLowerCase()===wt}));let yt=me.current[Wr];yt!=null&&an(yt,lo)}$.set("forceMount",!0),queueMicrotask(Cn)}}),id:V&&co==null?`${V}-hidden-input`:void 0,form:d,name:co,autoComplete:u,value:at,disabled:H,required:h&&!(S&&Ko),readOnly:g,ref:At,style:Q?Gc:Wc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Zt]})}var zt,kl,MO=c(()=>{"use strict";"use client";zt=a(I(),1);Yd();gs();Fo();w1();W0();Y0();Qm();Ae();Ke();Ni();Da();Nt();Wo();xn();go();_p();cl();Ff();TO();ft();ct();Gf();Ui();Ar();ri();al();Ng();xb();jn();Pi();ha();kl=a(C(),1)});var NO,DO,OO=c(()=>{"use strict";"use client";NO=a(I(),1);Ee();go();hn();Xh();Ap();xn();DO=NO.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let p=it(),d=Ot(),u=d.useState("triggerElement"),m=d.useState("id"),g=oh(m),h=vl({id:g,fallbackControlId:u?.id??m,setLabelId(b){let y=typeof b=="function"?b(d.state.labelId):b;d.set("labelId",y)}});return ee("div",t,{ref:o,state:p.state,props:[h,s],stateAttributesMapping:Qt})})});var rTe,iTe,LO,RC=c(()=>{"use strict";be();rTe=$e.popupOpen,iTe=$e.pressed,LO="data-popup-side"});var Il,ZQ,QQ,FO,HO=c(()=>{"use strict";"use client";Il=a(I(),1);mo();ko();Ni();xn();go();Tp();Wn();be();hn();Ee();H1();en();Pi();Mi();ft();ct();cl();Ap();RC();ZQ=400,QQ={...bf,...Qt,popupSide:e=>e?{[LO]:e}:null,value:()=>null},FO=Il.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:p,...d}=t,{setTouched:u,validationMode:m,validation:g,state:h,disabled:b}=it(),{labelId:y}=Gt(),f=Ot(),v=f.useState("readOnly"),x=f.useState("required"),S=f.useState("disabled"),w=b||S||s,R=f.useState("open"),_=f.useState("mounted"),E=f.useState("value"),P=f.useState("triggerProps"),M=f.useState("positionerElement"),A=f.useState("listElement"),N=f.useState("popupSide"),z=f.useState("id"),k=f.useState("labelId"),T=f.useState("hasSelectedValue"),O=_&&M?N:null,F=i??z,Z=nh(y,k);ii({id:i});let B=gt(M),V=Il.useRef(null),H=Os(w,V),{getButtonProps:Q,buttonRef:q}=ro({disabled:w,native:l}),oe=f.useStateSetter("triggerElement"),L=pt(),Y=pt(),te=pt();Il.useEffect(()=>{if(R)return te.start(ZQ,()=>{f.context.selectionRef.current.allowUnselectedMouseUp=!0,f.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{te.clear()};f.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},Y.clear()},[R,f,Y,te]);let J=Je(P,{id:F,role:"combobox","aria-expanded":R,"aria-haspopup":"listbox","aria-controls":R?A?.id??Ra(M)?.id:void 0,"aria-labelledby":Z,"aria-readonly":v||void 0,"aria-required":x||void 0,tabIndex:w?-1:0,onFocus(Ce){H(!0),R&&f.context.alignItemWithTriggerActiveRef.current&&f.context.setOpen(!1,ne(G.none,Ce.nativeEvent)),L.start(0,()=>{f.set("forceMount",!0)})},onBlur(Ce){ae(M,Ce.relatedTarget)||(u(!0),H(!1),m==="onBlur"&&g.commit(E))},onMouseDown(Ce){if(R)return;let _e=Pe(Ce.currentTarget);function me(ve){if(!V.current)return;let ce=ve.target;ae(V.current,ce)||ae(B.current,ce)||th(ve,V.current)||f.context.setOpen(!1,ne(G.cancelOpen,ve))}Y.start(0,()=>{_e.addEventListener("mouseup",me,{once:!0})})}},d,Q),ye=g.getValidationProps(w,J);ye.role="combobox";let se={...h,open:R,disabled:w,value:E,readOnly:v,popupSide:O,placeholder:!T};return ee("button",t,{ref:[o,V,q,oe],state:se,stateAttributesMapping:QQ,props:ye})})});var BO,JQ,zO,UO=c(()=>{"use strict";"use client";BO=a(I(),1);Ee();xn();Ar();JQ={value:()=>null},zO=BO.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...p}=t,d=Ot(),u=d.useState("value"),m=d.useState("items"),g=d.useState("itemToStringLabel"),h=d.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,y=d.useState("hasNullItemLabel",b),f={value:u,placeholder:!h},v=null;return typeof i=="function"?v=i(u):i!=null?v=i:b&&!y?v=s:Array.isArray(u)?v=Ug(u,m,g):v=Rp(u,m,g),ee("span",t,{state:f,ref:[o,d.context.valueRef],props:[{children:v},p],stateAttributesMapping:JQ})})});var jO,WO,GO=c(()=>{"use strict";"use client";jO=a(I(),1);Ee();xn();be();WO=jO.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,d={open:Ot().useState("open")};return ee("span",t,{state:d,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:ws})})});var $O,qO,YO,KO=c(()=>{"use strict";"use client";$O=a(I(),1);Wo();xn();qO=a(C(),1),YO=$O.forwardRef(function(t,o){let n=Ot(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,qO.jsx)(Ta,{ref:o,...t}):null})});var XO,eJ,ZO,QO=c(()=>{"use strict";"use client";XO=a(I(),1);xn();be();Wt();Ee();eJ={...Ho,...uo},ZO=XO.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ot(),p=l.useState("open"),d=l.useState("mounted"),u=l.useState("transitionStatus");return ee("div",t,{state:{open:p,transitionStatus:u},ref:o,props:[{role:"presentation",hidden:!d,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:eJ})})});function Us(){let e=vb.useContext(SC);if(!e)throw new Error(Te(59));return e}var vb,SC,Pl=c(()=>{"use strict";"use client";Ft();vb=a(I(),1),SC=vb.createContext(void 0)});function Tl(e,t){e&&Object.assign(e.style,t)}var wb,Cb=c(()=>{"use strict";wb={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var dr,Up,tJ,JO,eL=c(()=>{"use strict";"use client";dr=a(I(),1);hp();Ae();Ke();xn();Vd();Ih();Pl();Ag();_s();Cb();ft();ct();ri();Ph();a0();Up=a(C(),1),tJ={position:"fixed"},JO=dr.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:p,sideOffset:d,alignOffset:u,collisionBoundary:m="clipping-ancestors",collisionPadding:g,arrowPadding:h,sticky:b,disableAnchorTracking:y,alignItemWithTrigger:f=!0,collisionAvoidance:v=Df,style:x,...S}=t,w=Ot(),R=yb(),_=w.useState("open"),E=w.useState("mounted"),P=w.useState("modal"),M=w.useState("value"),A=w.useState("openMethod"),N=w.useState("positionerElement"),z=w.useState("triggerElement"),k=w.useState("isItemEqualToValue"),T=w.useState("transitionStatus"),O=dr.useRef(null),F=dr.useRef(null),[Z,B]=dr.useState(f),V=E&&Z&&A!=="touch";!E&&Z!==f&&B(f),dr.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>V),Th((V||P)&&_,A==="touch",N,z);let H=hl({anchor:n,floatingRootContext:R,positionMethod:s,mounted:E,side:l,sideOffset:d,align:p,alignOffset:u,arrowPadding:h,collisionBoundary:m,collisionPadding:g,sticky:b,disableAnchorTracking:y??V,collisionAvoidance:v,keepMounted:!0}),Q=V?"none":H.side,q=V?tJ:H.positionerStyles,oe={open:_,side:Q,align:H.align,anchorHidden:H.anchorHidden};U(()=>{w.set("popupSide",H.side)},[w,H.side]);let L=w.useStateSetter("positionerElement"),Y=bl(t,oe,{styles:q,transitionStatus:T,props:S,refs:[o,L],hidden:!E,inert:!_}),te=dr.useRef(0),J=W(se=>{if(w.context.valuesRef.current.length===0)return;let Ce=te.current;te.current=se.size;let _e=ne(G.none);if(Ce!==0&&!w.state.multiple&&M!==null&&Tr(w.context.valuesRef.current,M,k)===-1){let ve=w.context.initialValueRef.current,xe=ve!=null&&Tr(w.context.valuesRef.current,ve,k)!==-1?ve:null;w.context.setValue(xe,_e),xe===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(Ce!==0&&w.state.multiple&&Array.isArray(M)){let me=M.filter(ve=>Tr(w.context.valuesRef.current,ve,k)!==-1);me.length!==M.length&&(w.context.setValue(me,_e),me.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(_&&V){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let me={height:""};Tl(N,me),Tl(w.context.popupRef.current,me)}}),ye=dr.useMemo(()=>({...H,side:Q,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:O,scrollDownArrowRef:F}),[H,Q,V,B]);return(0,Up.jsx)(ys,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:J,children:(0,Up.jsxs)(SC.Provider,{value:ye,children:[E&&P&&(0,Up.jsx)(sl,{inert:Ts(!_),cutout:z}),Y]})})})});var _C,EC=c(()=>{"use strict";_C="--transform-origin"});function oL(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Rb(e){return Sl(e.scrollHeight,e.clientHeight)}function nL(e){return up.getScale(e)}function jp(e,t,o){return e/o[t]}function Sb(e,t){return Fi({x:jp(e.x,"x",t),y:jp(e.y,"y",t),width:jp(e.width,"x",t),height:jp(e.height,"y",t)})}function nJ(e){let{style:t}=e,o={};for(let[n,r]of rL)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of rL){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var pr,_b,oJ,iL,rL,sL=c(()=>{"use strict";"use client";pr=a(I(),1);Jr();Kr();_n();Ke();mo();Ae();$r();aC();Wo();xn();be();Pl();vC();Wt();qr();Ee();Cb();ft();ct();f4();gp();Dp();xb();oN();ji();EC();_b=a(C(),1),oJ={...Ho,...uo},iL=pr.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,p=Ot(),d=p.useState("multiple"),u=p.useState("readOnly"),m=p.useState("highlightItemOnHover"),g=yb(),{side:h,align:b,alignItemWithTriggerActive:y,isPositioned:f,setControlledAlignItemWithTrigger:v}=Us(),x=m4(!0)!=null,S=on(),{nonce:w,disableStyleElements:R}=tN(),_=p.useState("id"),E=p.useState("open"),P=p.useState("openMethod"),M=p.useState("mounted"),A=p.useState("popupProps"),N=p.useState("transitionStatus"),z=p.useState("triggerElement"),k=p.useState("positionerElement"),T=p.useState("listElement"),O=pr.useRef(!1),F=pr.useRef(!1),Z=pr.useRef({}),B=pn(),V=W(oe=>{if(!k||!p.context.popupRef.current||!F.current)return;let L=k.style.top==="0px",Y=k.style.bottom==="0px";if(O.current||!y||!L&&!Y){p.context.handleScrollArrowVisibility(oe);return}let te=nL(k),J=jp(k.getBoundingClientRect().height,"y",te),ye=Pe(k),se=et(k),Ce=se.getComputedStyle(k),_e=parseFloat(Ce.marginTop),me=parseFloat(Ce.marginBottom),ve=oL(se.getComputedStyle(p.context.popupRef.current)),ce=Math.min(ye.documentElement.clientHeight-_e-me,ve),xe=oe.scrollTop,de=Rb(oe),pe=null,Ie=fe=>{k.style.height=`${fe}px`},le=L?de-xe:xe,Me=Math.min(J+le,ce);if(le<=$n){let fe=ja(le,0,ce-J);fe>0&&Ie(J+fe),oe.scrollTop=L?de:0,ce-(J+fe)<=$n&&(O.current=!0),p.context.handleScrollArrowVisibility(oe);return}if(ce-Me>$n)pe=L?1/0:0;else if(Y&&xe<de){let fe=J+le-ce;pe=xe-(le-fe)}let $=Math.ceil(Me);if($!==0&&Ie($),pe!=null){let fe=ja(pe,0,Rb(oe));Math.abs(oe.scrollTop-fe)>$n&&(oe.scrollTop=fe)}$>=ce-$n&&(O.current=!0),p.context.handleScrollArrowVisibility(oe)});pr.useImperativeHandle(p.context.scrollHandlerRef,()=>V,[V]),Eo({open:E,ref:p.context.popupRef,onComplete(){E&&p.context.onOpenChangeComplete(!0)}});let H={open:E,transitionStatus:N,side:h,align:b};U(()=>{!k||!p.context.popupRef.current||Object.keys(Z.current).length||(Z.current={top:k.style.top||"0",left:k.style.left||"0",right:k.style.right,height:k.style.height,bottom:k.style.bottom,minHeight:k.style.minHeight,maxHeight:k.style.maxHeight,marginTop:k.style.marginTop,marginBottom:k.style.marginBottom})},[p,k]),U(()=>{E||y||(F.current=!1,O.current=!1,Tl(k,Z.current))},[E,y,k]),U(()=>{let oe=p.context.popupRef.current;if(!E||!z||!k||!oe||y&&!f||p.state.transitionStatus==="ending")return;if(F.current=!0,oe.style.removeProperty(_C),!y){B.request(()=>p.context.handleScrollArrowVisibility(T||oe));return}let L=nJ(oe);try{let Y=p.context.selectedItemTextRef.current;Y?.isConnected||(Y=!p.select("hasSelectedValue")&&p.context.firstItemTextRef.current?.isConnected?p.context.firstItemTextRef.current:null);let te=p.context.valueRef.current,J=et(k),ye=J.getComputedStyle(k),se=J.getComputedStyle(oe),Ce=Pe(z),_e=nL(z),me=Sb(z.getBoundingClientRect(),_e),ve=Sb(k.getBoundingClientRect(),_e),ce=me.height,xe=T||oe,de=xe.scrollHeight,pe=parseFloat(se.borderBottomWidth),Ie=parseFloat(ye.marginTop)||10,le=parseFloat(ye.marginBottom)||10,Me=parseFloat(ye.minHeight)||100,$=oL(se),fe=5,Fe=5,We=20,j=Ce.documentElement.clientHeight-Ie-le,X=Ce.documentElement.clientWidth,Re=j-me.bottom+ce,re,he=S==="rtl"?me.right-ve.width:me.left,dt=0;if(Y&&te){let Pt=Sb(te.getBoundingClientRect(),_e);re=Sb(Y.getBoundingClientRect(),_e),he=ve.left+(S==="rtl"?Pt.right-re.right:Pt.left-re.left);let Lt=Pt.top-me.top+Pt.height/2;dt=re.top-ve.top+re.height/2-Lt}let bt=Re+dt+le+pe,ot=Math.min(j,bt),at=j-Ie-le,sn=bt-ot,jr=X-Fe;k.style.left=`${ja(he,fe,jr-ve.width)}px`,k.style.height=`${ot}px`,k.style.maxHeight="none",k.style.marginTop=`${Ie}px`,k.style.marginBottom=`${le}px`,oe.style.height="100%";let tr=Rb(xe),Ko=sn>=tr-$n;Ko&&(ot=Math.min(j,ve.height)-(sn-tr));let wn=me.top<We||me.bottom>j-We||Math.ceil(ot)+$n<Math.min(de,Me),an=(J.visualViewport?.scale??1)!==1&&rt.engine.webkit;if(wn||an){Tl(k,Z.current),v(!1);return}let cn=Math.max(Me,ot);if(Ko){let Pt=Math.max(0,j-bt);k.style.top=ve.height>=at?"0":`${Pt}px`,k.style.height=`${ot}px`,xe.scrollTop=Rb(xe)}else k.style.bottom="0",xe.scrollTop=sn;if(re){let Pt=ve.top,Lt=ve.height,ao=re.top+re.height/2,Ln=ja(Lt>0?(ao-Pt)/Lt*100:50,0,100);oe.style.setProperty(_C,`50% ${Ln}%`)}(cn===j||ot>=$)&&(O.current=!0),p.context.handleScrollArrowVisibility(xe),m&&p.state.selectedIndex===null&&p.state.activeIndex===null&&p.context.listRef.current[0]!=null&&p.set("activeIndex",0)}finally{L()}},[p,E,k,z,y,v,B,T,m,S,f]),pr.useEffect(()=>{if(!y||!k||!E)return;let oe=et(k);function L(Y){p.context.setOpen(!1,ne(G.windowResize,Y))}return De(oe,"resize",L)},[p,y,k,E]);let Q={...T?{role:"presentation"}:{role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":u||void 0,id:`${_}-list`},onKeyDown(oe){x&&il.has(oe.key)&&oe.stopPropagation()},onScroll(oe){T||V(oe.currentTarget)},...y&&{style:T?{height:"100%"}:wb},className:!T&&y?zp.className:void 0},q=ee("div",t,{ref:[o,p.context.popupRef],state:H,stateAttributesMapping:oJ,props:[A,Q,Fs(N),l]});return(0,_b.jsxs)(pr.Fragment,{children:[!R&&zp.getElement(w),(0,_b.jsx)(Ma,{context:g,modal:!1,disabled:!M,openInteractionType:P,returnFocus:s,restoreFocus:!0,children:q})]})});rL=[["transform","none"],["scale","1"],["translate","0 0"]]});var aL,cL,lL=c(()=>{"use strict";"use client";aL=a(I(),1);xn();Pl();Ee();vC();Cb();cL=aL.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ot(),p=l.useState("multiple"),d=l.useState("readOnly"),{alignItemWithTriggerActive:u}=Us(),m=l.useState("hasScrollArrows"),g=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":d||void 0,onScroll(f){l.context.scrollHandlerRef.current?.(f.currentTarget)},...u&&{style:wb},className:m&&g!=="touch"?zp.className:void 0},y=l.useStateSetter("listElement");return ee("div",t,{ref:[o,y],props:[b,s]})})});function kb(){let e=Eb.useContext(kC);if(!e)throw new Error(Te(57));return e}var Eb,kC,Ib=c(()=>{"use strict";"use client";Ft();Eb=a(I(),1),kC=Eb.createContext(void 0)});var Dr,dL,pL,uL=c(()=>{"use strict";"use client";Dr=a(I(),1);Ae();xn();nf();Ee();Ib();Mi();ft();ct();ri();Bn();dL=a(C(),1),pL=Dr.memo(Dr.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:p=!1,nativeButton:d=!1,...u}=t,m=Dr.useRef(null),g=Hc({guess:!0,label:l,textRef:m}),h=Ot(),{props:b,multiple:y,disabled:f,readOnly:v,isItemEqualToValue:x}=h.useState("itemRoot"),S=f||p,w=h.useState("isActive",g.index),R=h.useState("open"),_=h.useState("isSelected",s),E=h.useState("isSelectedByFocus",g.index),P=g.index,M=Dr.useRef(null);U(()=>{let H=h.context.valuesRef.current;return H[P]=s,()=>{delete H[P]}},[P,s,h]),U(()=>{let H=h.state.value,Q=h.state.selectedIndex,q=Q,oe;y&&Array.isArray(H)?(q=Vg(P,s,h.context.valuesRef.current,H,x,Q),oe=q===P,P===Q&&!oe&&(h.context.selectedItemTextRef.current=null)):(oe=H!==void 0&&To(s,H,x),oe&&(q=P)),h.set("selectedIndex",q),oe&&m.current&&(h.context.selectedItemTextRef.current=m.current)},[P,y,x,h,s]);let A=Dr.useRef("mouse"),N=Dr.useRef(!1),{getButtonProps:z,buttonRef:k}=ro({disabled:S,focusableWhenDisabled:!0,native:d,composite:!0}),T={disabled:S,selected:_,highlighted:w};function O(H){if(f||v)return;let Q=h.state.value;if(y){let q=Array.isArray(Q)?Q:[],oe=_?Fg(q,s,x):[...q,s];h.context.setValue(oe,ne(G.itemPress,H))}else h.context.setValue(s,ne(G.itemPress,H)),h.context.setOpen(!1,ne(G.itemPress,H))}function F(){h.context.selectionRef.current.dragY=0}let Z={role:"option","aria-selected":_,tabIndex:R&&w?0:-1,onKeyDown(H){h.set("activeIndex",P),H.key===" "&&h.context.typingRef.current&&H.preventDefault()},onClick(H){let Q=A.current!=="touch",q=H.nativeEvent.pointerType,oe=Q&&Xr(H.nativeEvent)&&(q!==void 0||w),L=Q&&!oe&&!N.current;N.current=!1,!(S||L)&&O(H.nativeEvent)},onPointerEnter(H){A.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let Q=h.context.selectionRef.current;Q.dragY+=H.movementY,Q.dragY**2>=64&&(Q.allowUnselectedMouseUp=!0)}},onPointerDown(H){A.current=H.pointerType,N.current=!0,F()},onMouseUp(){if(F(),S||A.current==="touch"||N.current)return;let H=!h.context.selectionRef.current.allowSelectedMouseUp&&_,Q=!h.context.selectionRef.current.allowUnselectedMouseUp&&!_;H||Q||(N.current=!0,M.current?.click(),N.current=!1)}},B=ee("div",t,{ref:[k,o,g.ref,M],state:T,props:[b,Z,u,z]}),V=Dr.useMemo(()=>({selected:_,index:P,textRef:m,selectedByFocus:E}),[_,P,m,E]);return(0,dL.jsx)(kC.Provider,{value:V,children:B})}))});var mL,fL,gL,hL=c(()=>{"use strict";"use client";mL=a(I(),1);Ib();F0();fL=a(C(),1),gL=mL.forwardRef(function(t,o){let{selected:n}=kb();return t.keepMounted||n?(0,fL.jsx)(Zh,{...t,selected:n,ref:o}):null})});var Al,bL,xL=c(()=>{"use strict";"use client";Al=a(I(),1);xn();Ib();Ee();bL=Al.memo(Al.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=kb(),s=Ot(),{render:l,className:p,style:d,...u}=t,m=Al.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return ee("div",t,{ref:[m,o,r],props:u})}))});var yL,vL,wL=c(()=>{"use strict";"use client";yL=a(I(),1);Pl();xn();be();Ee();vL=yL.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ot(),{side:p,align:d,arrowRef:u,arrowStyles:m,arrowUncentered:g,alignItemWithTriggerActive:h}=Us(),y={open:l.useState("open"),side:p,align:d,uncentered:g},f=ee("div",t,{state:y,ref:[u,o],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:jc});return h?null:f})});function rJ(e,t,o,n,r,i){if(t){let u=0,m=o+r-$n;for(let b=0;b<e.length;b+=1){let y=e[b];if(y&&y.offsetTop>=m){u=b;break}}let g=Math.max(0,u-1),h=e[g];return g<u&&h?_l(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+$n;for(let u=0;u<e.length;u+=1){let m=e[u];if(m&&m.offsetTop+m.offsetHeight>l){s=Math.max(0,u-1);break}}let p=Math.min(e.length-1,s+1),d=e[p];return p>s&&d?_l(d.offsetTop+d.offsetHeight-n+r,i):i}var CL,Pb,IC=c(()=>{"use strict";"use client";CL=a(I(),1);ko();Ae();xn();Pl();ga();qr();Ee();Wt();xb();Pb=CL.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...p}=t,d=s==="up",u=Ot(),{side:m,scrollDownArrowRef:g,scrollUpArrowRef:h}=Us(),b=d?"scrollUpArrowVisible":"scrollDownArrowVisible",y=u.useState(b),f=u.useState("openMethod"),v=y&&f!=="touch",x=pt(),S=d?h:g,{mounted:w,transitionStatus:R,setMounted:_}=rr(v);U(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),Eo({open:v,ref:S,onComplete(){v||_(!1)}});let M=ee("div",t,{ref:[o,S],state:{direction:s,visible:v,side:m,transitionStatus:R},props:[{"aria-hidden":!0,children:d?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(N){if(N.movementX===0&&N.movementY===0||x.isStarted())return;u.set("activeIndex",null);function z(){let k=u.state.listElement??u.context.popupRef.current;if(!k)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(k);let T=Sl(k.scrollHeight,k.clientHeight),O=_l(k.scrollTop,T),F=O===(d?0:T),Z=u.context.listRef.current;if(O!==k.scrollTop&&(k.scrollTop=O),F){x.clear();return}if(Z.length>0){let B=S.current?.offsetHeight||0;k.scrollTop=rJ(Z,d,O,k.clientHeight,B,T)}x.start(40,z)}x.start(40,z)},onMouseLeave(){x.clear()}},p],stateAttributesMapping:uo});return w||l?M:null})});var RL,SL,_L,EL=c(()=>{"use strict";"use client";RL=a(I(),1);IC();SL=a(C(),1),_L=RL.forwardRef(function(t,o){return(0,SL.jsx)(Pb,{...t,ref:o,direction:"down"})})});var kL,IL,PL,TL=c(()=>{"use strict";"use client";kL=a(I(),1);IC();IL=a(C(),1),PL=kL.forwardRef(function(t,o){return(0,IL.jsx)(Pb,{...t,ref:o,direction:"up"})})});function AL(){let e=Tb.useContext(PC);if(e===void 0)throw new Error(Te(56));return e}var Tb,PC,TC=c(()=>{"use strict";"use client";Ft();Tb=a(I(),1),PC=Tb.createContext(void 0)});var Ml,ML,NL,DL=c(()=>{"use strict";"use client";Ml=a(I(),1);TC();Ee();ML=a(C(),1),NL=Ml.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,p]=Ml.useState(),d=Ml.useMemo(()=>({labelId:l,setLabelId:p}),[l,p]),u=ee("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,ML.jsx)(PC.Provider,{value:d,children:u})})});var OL,LL,VL=c(()=>{"use strict";"use client";OL=a(I(),1);Ae();Sn();TC();Ee();LL=OL.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:p}=AL(),d=Dt(s);return U(()=>(p(d),()=>{p(m=>m===d?void 0:m)}),[d,p]),ee("div",t,{ref:o,props:[{id:d,"aria-hidden":!0},l]})})});var FL,HL=c(()=>{"use strict";"use client";Wh();FL=yl});var tt={};Mt(tt,{Arrow:()=>vL,Backdrop:()=>ZO,Group:()=>NL,GroupLabel:()=>LL,Icon:()=>WO,Item:()=>pL,ItemIndicator:()=>gL,ItemText:()=>bL,Label:()=>DO,List:()=>cL,Popup:()=>iL,Portal:()=>YO,Positioner:()=>JO,Root:()=>AO,ScrollDownArrow:()=>_L,ScrollUpArrow:()=>PL,Separator:()=>FL,Trigger:()=>FO,Value:()=>zO});var BL=c(()=>{"use strict";MO();OO();HO();UO();GO();KO();QO();eL();sL();lL();uL();hL();xL();wL();EL();TL();DL();VL();HL()});var zL=c(()=>{"use strict"});var tMe,UL=c(()=>{"use strict";be();tMe=$e.popupOpen});var nMe,rMe,iMe,sMe,jL=c(()=>{"use strict";be();nMe=D.open,rMe=D.closed,iMe=D.startingStyle,sMe=D.endingStyle});var cMe,lMe,dMe,pMe,uMe,WL=c(()=>{"use strict";be();cMe=D.open,lMe=D.closed,dMe=D.anchorHidden,pMe=D.side,uMe=D.align});var fMe,gMe,hMe,bMe,xMe,yMe,GL=c(()=>{"use strict";be();fMe=D.open,gMe=D.closed,hMe=D.startingStyle,bMe=D.endingStyle,xMe=D.side,yMe=D.align});var $L=c(()=>{"use strict"});var wMe,CMe,qL=c(()=>{"use strict";Wt();wMe=Ue.startingStyle,CMe=Ue.endingStyle});var SMe,_Me,EMe,kMe,YL=c(()=>{"use strict";be();SMe=D.open,_Me=D.closed,EMe=D.side,kMe=D.align});var PMe,TMe,AMe,KL=c(()=>{"use strict";be();PMe=D.startingStyle,TMe=D.endingStyle,AMe=D.side});var NMe,DMe,OMe,XL=c(()=>{"use strict";be();NMe=D.startingStyle,DMe=D.endingStyle,OMe=D.side});var rn=c(()=>{"use strict";BL();RC();zL();UL();jL();EC();WL();GL();$L();qL();YL();KL();XL();Hs()});var ZL=c(()=>{"use strict";Hs()});var QL=c(()=>{"use strict"});var JL=c(()=>{"use strict"});var e6=c(()=>{"use strict"});var t6=c(()=>{"use strict"});var o6=c(()=>{"use strict"});var n6=c(()=>{"use strict"});var r6=c(()=>{"use strict"});var i6=c(()=>{"use strict";JL();e6();t6();o6();n6();QL();r6()});var s6=c(()=>{"use strict"});var a6=c(()=>{"use strict"});var c6=c(()=>{"use strict"});var l6=c(()=>{"use strict";a6();s6();c6()});var d6=c(()=>{"use strict"});var p6=c(()=>{"use strict"});var zMe,UMe,u6=c(()=>{"use strict";Wt();zMe=Ue.startingStyle,UMe=Ue.endingStyle});var m6=c(()=>{"use strict"});var f6=c(()=>{"use strict"});var g6=c(()=>{"use strict"});var h6=c(()=>{"use strict"});var b6=c(()=>{"use strict";m6();d6();f6();p6();g6();u6();h6()});var x6=c(()=>{"use strict"});var y6=c(()=>{"use strict"});var GMe,$Me,v6=c(()=>{"use strict";Wt();GMe=Ue.startingStyle,$Me=Ue.endingStyle});var w6=c(()=>{"use strict"});var C6=c(()=>{"use strict"});var R6=c(()=>{"use strict"});var S6=c(()=>{"use strict"});var _6=c(()=>{"use strict"});var E6=c(()=>{"use strict"});var k6=c(()=>{"use strict"});var I6=c(()=>{"use strict"});var YMe,KMe,XMe,P6=c(()=>{"use strict";be();YMe=D.anchorHidden,KMe=D.side,XMe=D.align});var QMe,JMe,T6=c(()=>{"use strict";be();QMe=D.side,JMe=D.align});var A6=c(()=>{"use strict";w6();x6();C6();y6();v6();R6();S6();_6();E6();k6();I6();P6();T6()});var M6=c(()=>{"use strict"});var N6=c(()=>{"use strict";M6()});var D6=c(()=>{"use strict"});var O6=c(()=>{"use strict";D6()});var L6=c(()=>{"use strict"});var V6=c(()=>{"use strict"});var F6=c(()=>{"use strict"});var H6=c(()=>{"use strict"});var B6=c(()=>{"use strict"});var z6=c(()=>{"use strict"});var U6=c(()=>{"use strict"});var j6=c(()=>{"use strict";L6();V6();F6();H6();B6();z6();U6()});function ur(e){let t=Ab.useContext(AC);if(t===void 0&&!e)throw new Error(Te(72));return t}var Ab,AC,js=c(()=>{"use strict";"use client";Ft();Ab=a(I(),1),AC=Ab.createContext(void 0)});function $6(){let e=new ti,t=new rl(Object.freeze(q6(void 0,e)),Object.freeze(Y6(e)),G6);return Object.assign(t,{setOpen:Oe,cancelPendingOpen:Oe})}function q6(e,t,o,n=!1){return{...eg(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function Y6(e){return{popupRef:W6.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var W6,G6,Mb,MC=c(()=>{"use strict";W6=a(I(),1);Da();Nt();ft();ct();c1();jn();G6={...tg,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Mb=class extends In{constructor(t,o,n){let r=new ti;super(q6(t,r,o,n),Y6(r),G6)}setOpen=(t,o)=>{vP(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ne(G.triggerPress,t))}}});function eee({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=zi(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Iw(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=Nl.useMemo(()=>Je(i.reference,r.reference),[i.reference,r.reference]);return Wf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??ze}),null}var Nl,Wp,K6,X6=c(()=>{"use strict";"use client";Nl=a(I(),1);Jc();Nt();Ae();js();Wo();ft();jn();Pi();MC();ct();Wp=a(C(),1),K6=ap(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:p,onOpenChangeComplete:d,handle:u,triggerId:m,defaultTriggerId:g=null,children:h}=t,b=Hf((N,z)=>new Mb({open:n,openProp:r,activeTriggerId:g,triggerIdProp:m},N,z));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",m),b.useContextCallback("onOpenChange",p),b.useContextCallback("onOpenChangeComplete",d);let y=b.useState("open"),f=!o&&y,v=b.useState("activeTriggerId"),x=b.useState("mounted"),S=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),Uf(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:R}=jf(f,b),_=b.useState("isInstantPhase"),E=b.useState("instantType"),P=b.useState("lastOpenChangeReason"),M=Nl.useRef(null);U(()=>{y&&o&&b.setOpen(!1,ne(G.disabled))},[y,o,b]),U(()=>{R==="ending"&&P===G.none||R!=="ending"&&_?(E!=="delay"&&(M.current=E),b.set("instantType","delay")):M.current!==null&&(b.set("instantType",M.current),M.current=null)},[R,_,P,E,b]),U(()=>{f&&v==null&&b.set("payload",void 0)},[b,v,f]),Nl.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ne(G.imperativeAction))}),[w,b]);let A=f||x||!o&&s!=="none";return(0,Wp.jsxs)(AC.Provider,{value:b,children:[u&&(0,Wp.jsx)(Bf,{handle:u,store:b}),A&&(0,Wp.jsx)(eee,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:S}):h]})})});function Z6(){return Nb.useContext(NC)}var Nb,NC,DC=c(()=>{"use strict";"use client";Nb=a(I(),1),NC=Nb.createContext(void 0)});function J6(e){let t=Ge(e);return Le(t)?t:null}var Db,Q6,e9,t9=c(()=>{"use strict";"use client";Ft();Db=a(I(),1);Rt();Jc();ko();Ni();js();be();Ee();jn();Sn();DC();Wo();Io();Bn();ft();ct();ig();qd();xf();Q6="data-base-ui-tooltip-trigger";e9=Yf(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:p,delay:d,closeOnClick:u=!0,closeDelay:m,id:g,...h}=t,b=ur(!0),f=og(s)??b;if(!f)throw new Error(Te(82));let v=Dt(g),x=f.useState("isTriggerActive",v),S=f.useState("isOpenedByTrigger",v),w=f.useState("floatingRootContext"),R=Db.useRef(null),_=m??0,{registerTrigger:E,isMountedByThisTrigger:P}=zf(v,R,f,{payload:l,closeOnClick:u,closeDelay:_}),M=Z6(),{activeIdRef:A,delayRef:N,isInstantPhase:z,hasProvider:k}=gw(w,{open:S}),T=ol(w);f.useSyncedValue("isInstantPhase",z);let O=f.useState("disabled"),F=p??O,Z=gt(F),B=f.useState("trackCursorAxis"),V=f.useState("disableHoverablePopup"),H=Db.useRef(!1),Q=pt(),q=Db.useRef(void 0);function oe(){return k&&A.current!=null?0:d??M??600}function L(me){let ve=R.current;if(!ve||!me)return!1;let ce=Zo(me,`[${Q6}]`);return ce!==null&&ce!==ve&&ae(ve,ce)}function Y(me){let ve=L(me);return H.current=ve,ve&&(T.openChangeTimeout.clear(),T.restTimeout.clear(),T.restTimeoutPending=!1,Q.clear()),ve}let te=qw(w,{enabled:!F,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?Kw():null,restMs:oe,delay(){return m==null&&k?{close:kr(N.current,"close")}:{close:_}},triggerElementRef:R,isActiveTrigger:x,isClosing:()=>f.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),J=jw(w,{enabled:!F}).reference,ye=me=>{let ve=H.current,ce=J6(me),xe=Y(ce),de=R.current,pe=de&&ce&&ae(de,ce);if(xe&&f.select("open")&&f.select("lastOpenChangeReason")===G.triggerHover){f.setOpen(!1,ne(G.triggerHover,me));return}if(ve&&!xe&&pe&&!Z.current&&!f.select("open")&&de&&Hn(q.current)){let Ie=()=>{!H.current&&!Z.current&&!f.select("open")&&f.setOpen(!0,ne(G.triggerHover,me,de))},le=oe();le===0?(Q.clear(),Ie()):Q.start(le,Ie)}},se=f.useState("appliedTriggerProps",P||B!=="none");return ee("button",t,{state:{open:S},ref:[o,E,R],props:[te,J,se,{onMouseOver(me){ye(me.nativeEvent)},onFocus(me){L(J6(me.nativeEvent))&&me.preventBaseUIHandler()},onMouseLeave(){H.current=!1,Q.clear(),q.current=void 0},onPointerEnter(me){q.current=me.pointerType},onPointerDown(me){q.current=me.pointerType,f.set("closeOnClick",u),u&&!f.select("open")&&f.cancelPendingOpen(me.nativeEvent)},onClick(me){u&&!f.select("open")&&f.cancelPendingOpen(me.nativeEvent)},id:v,[Wd]:F?"":void 0,[Q6]:F?void 0:""},h],stateAttributesMapping:ws})})});function o9(){let e=Ob.useContext(OC);if(e===void 0)throw new Error(Te(70));return e}var Ob,OC,LC=c(()=>{"use strict";"use client";Ft();Ob=a(I(),1),OC=Ob.createContext(void 0)});var n9,VC,r9,i9=c(()=>{"use strict";"use client";n9=a(I(),1);js();LC();$D();VC=a(C(),1),r9=n9.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return ur().useState("mounted")||n?(0,VC.jsx)(OC.Provider,{value:n,children:(0,VC.jsx)(GD,{ref:o,...r})}):null})});function Dl(){let e=Lb.useContext(FC);if(e===void 0)throw new Error(Te(71));return e}var Lb,FC,Gp=c(()=>{"use strict";"use client";Ft();Lb=a(I(),1),FC=Lb.createContext(void 0)});var Vb,s9,a9,c9=c(()=>{"use strict";"use client";Vb=a(I(),1);js();Gp();Ih();LC();_s();Ph();s9=a(C(),1),a9=Vb.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:p="center",sideOffset:d=0,alignOffset:u=0,collisionBoundary:m="clipping-ancestors",collisionPadding:g=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:y=!1,collisionAvoidance:f=eP,style:v,...x}=t,S=ur(),w=o9(),R=S.useState("open"),_=S.useState("mounted"),E=S.useState("trackCursorAxis"),P=S.useState("disableHoverablePopup"),M=S.useState("floatingRootContext"),A=S.useState("instantType"),N=S.useState("transitionStatus"),z=S.useState("adaptiveOrigin"),k=hl({anchor:i,positionMethod:s,floatingRootContext:M,mounted:_,side:l,sideOffset:d,align:p,alignOffset:u,collisionBoundary:m,collisionPadding:g,sticky:b,arrowPadding:h,disableAnchorTracking:y,keepMounted:w,collisionAvoidance:f,adaptiveOrigin:z}),T=Vb.useMemo(()=>({open:R,side:k.side,align:k.align,anchorHidden:k.anchorHidden,instant:E!=="none"?"tracking-cursor":A}),[R,k.side,k.align,k.anchorHidden,E,A]),O=bl(t,T,{styles:k.positionerStyles,transitionStatus:N,props:x,refs:[o,S.useStateSetter("positionerElement")],hidden:!_,inert:!R||E==="both"||P});return(0,s9.jsx)(FC.Provider,{value:k,children:O})})});var l9,d9,p9=c(()=>{"use strict";"use client";l9=a(I(),1);js();Gp();be();qr();Ee();Dp();Wo();jn();d9=l9.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=ur(),{side:p,align:d}=Dl(),u=l.useState("open"),m=l.useState("instantType"),g=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),y=l.useState("disabled"),f=l.useState("closeDelay");Eo({open:u,ref:l.context.popupRef,onComplete(){u&&l.context.onOpenChangeComplete?.(!0)}}),$w(b,{enabled:!y,closeDelay:f});let v=l.useStateSetter("popupElement");return ee("div",t,{state:{open:u,side:p,align:d,instant:m,transitionStatus:g},ref:[o,l.context.popupRef,v],props:[Is,h,Fs(g),s],stateAttributesMapping:jc})})});var u9,m9,f9=c(()=>{"use strict";"use client";u9=a(I(),1);Gp();be();Ee();js();m9=u9.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=ur(),{arrowRef:p,side:d,align:u,arrowUncentered:m,arrowStyles:g}=Dl(),h=l.useState("open"),b=l.useState("instantType");return ee("div",t,{state:{open:h,side:d,align:u,uncentered:m,instant:b},ref:[o,p],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Ho})})});var g9,HC,h9,b9=c(()=>{"use strict";"use client";g9=a(I(),1);Wo();DC();HC=a(C(),1),h9=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=g9.useMemo(()=>({open:o,close:n}),[o,n]);return(0,HC.jsx)(NC.Provider,{value:o,children:(0,HC.jsx)(fw,{delay:i,timeoutMs:r,children:t.children})})}});var x9,y9,v9=c(()=>{"use strict";"use client";x9=a(I(),1);js();Gp();Ee();N4();y9=x9.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,p=ur(),d=Dl(),u=p.useState("instantType"),{children:m,state:g}=M4({store:p,side:d.side,children:s}),h={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:u};return ee("div",t,{state:h,ref:o,props:[l,{children:m}],stateAttributesMapping:A4})})});function w9(){return new $p}var $p,C9=c(()=>{"use strict";MC();Vf();$p=class extends Xc{constructor(){super($6(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var eo={};Mt(eo,{Arrow:()=>m9,Handle:()=>$p,Popup:()=>d9,Portal:()=>r9,Positioner:()=>a9,Provider:()=>h9,Root:()=>K6,Trigger:()=>e9,Viewport:()=>y9,createHandle:()=>w9});var R9=c(()=>{"use strict";X6();t9();i9();c9();p9();f9();b9();v9();C9()});var S9=c(()=>{"use strict"});var zNe,UNe,jNe,WNe,GNe,_9=c(()=>{"use strict";be();zNe=D.open,UNe=D.closed,jNe=D.anchorHidden,WNe=D.side,GNe=D.align});var qNe,YNe,KNe,XNe,ZNe,QNe,E9=c(()=>{"use strict";be();qNe=D.open,YNe=D.closed,KNe=D.startingStyle,XNe=D.endingStyle,ZNe=D.side,QNe=D.align});var eDe,tDe,oDe,nDe,k9=c(()=>{"use strict";be();eDe=D.open,tDe=D.closed,oDe=D.side,nDe=D.align});var I9=c(()=>{"use strict"});var P9=c(()=>{"use strict"});var Or=c(()=>{"use strict";R9();xf();S9();_9();E9();k9();I9();P9()});function ho(e){return ee(e.defaultTagName??"div",e,e)}var T9=c(()=>{"use strict";Ee()});var A9=c(()=>{"use strict";T9()});var mr=c(()=>{"use strict";i5();I2();Mr();AI();A0();SM();PM();NM();Tn();eN();nN();Bs();sb();hN();bn();GN();$N();mC();Z4();rD();Pi();sD();xD();kD();AD();UD();oO();lO();gO();yC();IO();rn();ZL();i6();l6();b6();A6();N6();O6();j6();Or();A9();});var $a=Ct((QDe,M9)=>{"use strict";M9.exports=window.wp.compose});function zC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cee(document)),e.__wpStyleRuntime}function aee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${BC}]`))if(o.getAttribute(BC)===t)return!0;return!1}function N9(e,t,o){if(!e.head)return;let n=zC(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(aee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BC,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function cee(e){let t=zC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)N9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function lee(e,t){let o=zC();o.styles.set(e,t);for(let n of o.documents.keys())N9(n,e,t)}var BC,UC,D9=c(()=>{"use strict";BC="data-wp-hash";typeof process>"u",lee("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");UC={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var O9,jC,WC,L9=c(()=>{"use strict";Se();O9=a(Ne(),1);D9();jC=a(C(),1),WC=(0,O9.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,jC.jsx)("svg",{className:K(UC.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,jC.jsx)("path",{className:UC.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var GC=c(()=>{"use strict";L9()});function qC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pee(document)),e.__wpStyleRuntime}function dee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${$C}]`))if(o.getAttribute($C)===t)return!0;return!1}function V9(e,t,o){if(!e.head)return;let n=qC(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(dee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($C,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function pee(e){let t=qC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function uee(e,t){let o=qC();o.styles.set(e,t);for(let n of o.documents.keys())V9(n,e,t)}var $C,An,Fb=c(()=>{"use strict";$C="data-wp-hash";typeof process>"u",uee("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');An={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function KC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fee(document)),e.__wpStyleRuntime}function mee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${YC}]`))if(o.getAttribute(YC)===t)return!0;return!1}function F9(e,t,o){if(!e.head)return;let n=KC(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(YC,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function fee(e){let t=KC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)F9(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gee(e,t){let o=KC();o.styles.set(e,t);for(let n of o.documents.keys())F9(n,e,t)}var YC,Ol,Hb=c(()=>{"use strict";YC="data-wp-hash";typeof process>"u",gee("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ol={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as hee}from"@wordpress/a11y";var Bb,H9,zb,B9,z9=c(()=>{"use strict";A0();Se();Bb=a(Ne(),1),H9=a(Ye(),1);GC();Fb();bs();Hb();xs();zb=a(C(),1),B9=(0,Bb.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:p=(0,H9.__)("Loading"),children:d,...u},m){let g=K(mn.button,Rn["box-sizing"],Ol["outset-ring--focus-except-active"],o!=="unstyled"&&An.button,An[`is-${t}`],An[`is-${o}`],An[`is-${n}`],l&&An["is-loading"],r);return(0,Bb.useEffect)(()=>{l&&p&&hee(p)},[l,p]),(0,zb.jsxs)(T0,{ref:m,className:g,focusableWhenDisabled:i,disabled:s??l,...u,children:[d,l&&o!=="unstyled"&&(0,zb.jsx)(WC,{className:An.spinner})]})})});var ge=Ct((hOe,U9)=>{"use strict";U9.exports=window.wp.primitives});var j9,W9,G9,Ze,$9=c(()=>{"use strict";j9=a(Ne(),1),W9=a(ge(),1),G9=a(C(),1),Ze=(0,j9.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,G9.jsx)(W9.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var qa=c(()=>{"use strict";$9()});var q9,Y9,qp,XC=c(()=>{"use strict";Se();q9=a(Ne(),1);qa();Fb();Y9=a(C(),1),qp=(0,q9.forwardRef)(function({className:t,icon:o,...n},r){return(0,Y9.jsx)(Ze,{ref:r,icon:o,className:K(An.icon,t),size:24,...n})})});var Lr,ZC=c(()=>{"use strict";z9();XC();qp.displayName="Button.Icon";Lr=Object.assign(B9,{Icon:qp})});var Ub,QC,Yp,K9=c(()=>{"use strict";Ub=a(ge(),1),QC=a(C(),1),Yp=(0,QC.jsx)(Ub.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(Ub.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var jb,JC,eR,X9=c(()=>{"use strict";jb=a(ge(),1),JC=a(C(),1),eR=(0,JC.jsx)(jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(jb.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Wb,tR,Kp,Z9=c(()=>{"use strict";Wb=a(ge(),1),tR=a(C(),1),Kp=(0,tR.jsx)(Wb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tR.jsx)(Wb.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Gb,oR,nR,Q9=c(()=>{"use strict";Gb=a(ge(),1),oR=a(C(),1),nR=(0,oR.jsx)(Gb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oR.jsx)(Gb.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var $b,rR,iR,J9=c(()=>{"use strict";$b=a(ge(),1),rR=a(C(),1),iR=(0,rR.jsx)($b.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rR.jsx)($b.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Xp,Zp,Qp,e7=c(()=>{"use strict";Xp=a(ge(),1),Zp=a(C(),1),Qp=(0,Zp.jsxs)(Xp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zp.jsx)(Xp.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Zp.jsx)(Xp.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var qb,sR,aR,t7=c(()=>{"use strict";qb=a(ge(),1),sR=a(C(),1),aR=(0,sR.jsx)(qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sR.jsx)(qb.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var Yb,cR,qi,o7=c(()=>{"use strict";Yb=a(ge(),1),cR=a(C(),1),qi=(0,cR.jsx)(Yb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cR.jsx)(Yb.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Jp,eu,lR,n7=c(()=>{"use strict";Jp=a(ge(),1),eu=a(C(),1),lR=(0,eu.jsxs)(Jp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,eu.jsx)(Jp.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,eu.jsx)(Jp.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Ya,Ka,Kb,r7=c(()=>{"use strict";Ya=a(ge(),1),Ka=a(C(),1),Kb=(0,Ka.jsxs)(Ya.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ka.jsx)(Ya.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Ka.jsx)(Ya.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Ka.jsx)(Ya.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Ka.jsx)(Ya.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var Xb,dR,pR,i7=c(()=>{"use strict";Xb=a(ge(),1),dR=a(C(),1),pR=(0,dR.jsx)(Xb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dR.jsx)(Xb.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var Zb,uR,Ws,s7=c(()=>{"use strict";Zb=a(ge(),1),uR=a(C(),1),Ws=(0,uR.jsx)(Zb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uR.jsx)(Zb.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var Qb,mR,Xa,a7=c(()=>{"use strict";Qb=a(ge(),1),mR=a(C(),1),Xa=(0,mR.jsx)(Qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mR.jsx)(Qb.Path,{d:"M7 12L10 15L17 8"})})});var Jb,fR,gR,c7=c(()=>{"use strict";Jb=a(ge(),1),fR=a(C(),1),gR=(0,fR.jsx)(Jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fR.jsx)(Jb.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ex,hR,Yi,l7=c(()=>{"use strict";ex=a(ge(),1),hR=a(C(),1),Yi=(0,hR.jsx)(ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hR.jsx)(ex.Path,{d:"M7 11L12 15L17 11"})})});var tx,bR,tu,d7=c(()=>{"use strict";tx=a(ge(),1),bR=a(C(),1),tu=(0,bR.jsx)(tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bR.jsx)(tx.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var ox,xR,ou,p7=c(()=>{"use strict";ox=a(ge(),1),xR=a(C(),1),ou=(0,xR.jsx)(ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(ox.Path,{d:"M14 6.5L9 12L14 17.5"})})});var nx,yR,nu,u7=c(()=>{"use strict";nx=a(ge(),1),yR=a(C(),1),nu=(0,yR.jsx)(nx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(nx.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var rx,vR,ru,m7=c(()=>{"use strict";rx=a(ge(),1),vR=a(C(),1),ru=(0,vR.jsx)(rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(rx.Path,{d:"M10 6.5L15 12L10 17.5"})})});var ix,wR,Za,f7=c(()=>{"use strict";ix=a(ge(),1),wR=a(C(),1),Za=(0,wR.jsx)(ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(ix.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var sx,CR,RR,g7=c(()=>{"use strict";sx=a(ge(),1),CR=a(C(),1),RR=(0,CR.jsx)(sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(sx.Path,{d:"M5 19L19 5M19 19L5 5"})})});var ax,SR,_R,h7=c(()=>{"use strict";ax=a(ge(),1),SR=a(C(),1),_R=(0,SR.jsx)(ax.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(ax.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var cx,ER,lx,b7=c(()=>{"use strict";cx=a(ge(),1),ER=a(C(),1),lx=(0,ER.jsx)(cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(cx.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Ll,Vl,kR,x7=c(()=>{"use strict";Ll=a(ge(),1),Vl=a(C(),1),kR=(0,Vl.jsxs)(Ll.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vl.jsx)(Ll.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Vl.jsx)(Ll.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Vl.jsx)(Ll.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var dx,IR,Ki,y7=c(()=>{"use strict";dx=a(ge(),1),IR=a(C(),1),Ki=(0,IR.jsx)(dx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IR.jsx)(dx.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var iu,su,PR,v7=c(()=>{"use strict";iu=a(ge(),1),su=a(C(),1),PR=(0,su.jsxs)(iu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,su.jsx)(iu.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,su.jsx)(iu.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var px,TR,ux,w7=c(()=>{"use strict";px=a(ge(),1),TR=a(C(),1),ux=(0,TR.jsx)(px.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(px.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var mx,AR,fx,C7=c(()=>{"use strict";mx=a(ge(),1),AR=a(C(),1),fx=(0,AR.jsx)(mx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(mx.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var gx,MR,NR,R7=c(()=>{"use strict";gx=a(ge(),1),MR=a(C(),1),NR=(0,MR.jsx)(gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(gx.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var au,cu,hx,S7=c(()=>{"use strict";au=a(ge(),1),cu=a(C(),1),hx=(0,cu.jsxs)(au.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cu.jsx)(au.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,cu.jsx)(au.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var bx,DR,OR,_7=c(()=>{"use strict";bx=a(ge(),1),DR=a(C(),1),OR=(0,DR.jsx)(bx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(bx.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var xx,LR,Xi,E7=c(()=>{"use strict";xx=a(ge(),1),LR=a(C(),1),Xi=(0,LR.jsx)(xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(xx.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var yx,VR,Fl,k7=c(()=>{"use strict";yx=a(ge(),1),VR=a(C(),1),Fl=(0,VR.jsx)(yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(yx.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var lu,du,FR,I7=c(()=>{"use strict";lu=a(ge(),1),du=a(C(),1),FR=(0,du.jsxs)(lu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,du.jsx)(lu.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,du.jsx)(lu.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var pu,uu,mu,P7=c(()=>{"use strict";pu=a(ge(),1),uu=a(C(),1),mu=(0,uu.jsxs)(pu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uu.jsx)(pu.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,uu.jsx)(pu.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var vx,HR,Hl,T7=c(()=>{"use strict";vx=a(ge(),1),HR=a(C(),1),Hl=(0,HR.jsx)(vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(vx.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var wx,BR,Qa,A7=c(()=>{"use strict";wx=a(ge(),1),BR=a(C(),1),Qa=(0,BR.jsx)(wx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(wx.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Cx,zR,UR,M7=c(()=>{"use strict";Cx=a(ge(),1),zR=a(C(),1),UR=(0,zR.jsx)(Cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(Cx.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Rx,jR,WR,N7=c(()=>{"use strict";Rx=a(ge(),1),jR=a(C(),1),WR=(0,jR.jsx)(Rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(Rx.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Sx,GR,$R,D7=c(()=>{"use strict";Sx=a(ge(),1),GR=a(C(),1),$R=(0,GR.jsx)(Sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(Sx.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var _x,qR,Ex,O7=c(()=>{"use strict";_x=a(ge(),1),qR=a(C(),1),Ex=(0,qR.jsx)(_x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qR.jsx)(_x.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var kx,YR,KR,L7=c(()=>{"use strict";kx=a(ge(),1),YR=a(C(),1),KR=(0,YR.jsx)(kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(kx.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var fu,gu,Ix,V7=c(()=>{"use strict";fu=a(ge(),1),gu=a(C(),1),Ix=(0,gu.jsxs)(fu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gu.jsx)(fu.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,gu.jsx)(fu.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Px,XR,ZR,F7=c(()=>{"use strict";Px=a(ge(),1),XR=a(C(),1),ZR=(0,XR.jsx)(Px.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(Px.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Tx,QR,Ax,H7=c(()=>{"use strict";Tx=a(ge(),1),QR=a(C(),1),Ax=(0,QR.jsx)(Tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(Tx.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var hu,bu,xu,B7=c(()=>{"use strict";hu=a(ge(),1),bu=a(C(),1),xu=(0,bu.jsxs)(hu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bu.jsx)(hu.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,bu.jsx)(hu.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Mx,JR,Bl,z7=c(()=>{"use strict";Mx=a(ge(),1),JR=a(C(),1),Bl=(0,JR.jsx)(Mx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(Mx.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var yu,vu,Nx,U7=c(()=>{"use strict";yu=a(ge(),1),vu=a(C(),1),Nx=(0,vu.jsxs)(yu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vu.jsx)(yu.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,vu.jsx)(yu.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var wu,Cu,zl,j7=c(()=>{"use strict";wu=a(ge(),1),Cu=a(C(),1),zl=(0,Cu.jsxs)(wu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cu.jsx)(wu.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,Cu.jsx)(wu.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Dx,eS,Gs,W7=c(()=>{"use strict";Dx=a(ge(),1),eS=a(C(),1),Gs=(0,eS.jsx)(Dx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eS.jsx)(Dx.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Ox,tS,oS,G7=c(()=>{"use strict";Ox=a(ge(),1),tS=a(C(),1),oS=(0,tS.jsx)(Ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tS.jsx)(Ox.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Lx,nS,rS,$7=c(()=>{"use strict";Lx=a(ge(),1),nS=a(C(),1),rS=(0,nS.jsx)(Lx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nS.jsx)(Lx.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Vx,iS,Ul,q7=c(()=>{"use strict";Vx=a(ge(),1),iS=a(C(),1),Ul=(0,iS.jsx)(Vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iS.jsx)(Vx.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var Ru,Su,sS,Y7=c(()=>{"use strict";Ru=a(ge(),1),Su=a(C(),1),sS=(0,Su.jsxs)(Ru.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Su.jsx)(Ru.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,Su.jsx)(Ru.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Fx,aS,cS,K7=c(()=>{"use strict";Fx=a(ge(),1),aS=a(C(),1),cS=(0,aS.jsx)(Fx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,aS.jsx)(Fx.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Hx,lS,Bx,X7=c(()=>{"use strict";Hx=a(ge(),1),lS=a(C(),1),Bx=(0,lS.jsx)(Hx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lS.jsx)(Hx.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var zx,dS,jl,Z7=c(()=>{"use strict";zx=a(ge(),1),dS=a(C(),1),jl=(0,dS.jsx)(zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dS.jsx)(zx.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var Ux,pS,jx,Q7=c(()=>{"use strict";Ux=a(ge(),1),pS=a(C(),1),jx=(0,pS.jsx)(Ux.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pS.jsx)(Ux.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Wx,uS,Ja,J7=c(()=>{"use strict";Wx=a(ge(),1),uS=a(C(),1),Ja=(0,uS.jsx)(Wx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uS.jsx)(Wx.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var Gx,mS,Zi,e8=c(()=>{"use strict";Gx=a(ge(),1),mS=a(C(),1),Zi=(0,mS.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mS.jsx)(Gx.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var $x,fS,Wl,t8=c(()=>{"use strict";$x=a(ge(),1),fS=a(C(),1),Wl=(0,fS.jsx)($x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fS.jsx)($x.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var qx,gS,Yx,o8=c(()=>{"use strict";qx=a(ge(),1),gS=a(C(),1),Yx=(0,gS.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gS.jsx)(qx.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var Kx,hS,bS,n8=c(()=>{"use strict";Kx=a(ge(),1),hS=a(C(),1),bS=(0,hS.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hS.jsx)(Kx.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var Xx,xS,ec,r8=c(()=>{"use strict";Xx=a(ge(),1),xS=a(C(),1),ec=(0,xS.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xS.jsx)(Xx.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var _u,Eu,tc,i8=c(()=>{"use strict";_u=a(ge(),1),Eu=a(C(),1),tc=(0,Eu.jsxs)(_u.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Eu.jsx)(_u.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,Eu.jsx)(_u.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Zx,yS,ku,s8=c(()=>{"use strict";Zx=a(ge(),1),yS=a(C(),1),ku=(0,yS.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yS.jsx)(Zx.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var Iu,Pu,vS,a8=c(()=>{"use strict";Iu=a(ge(),1),Pu=a(C(),1),vS=(0,Pu.jsxs)(Iu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Pu.jsx)(Iu.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,Pu.jsx)(Iu.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var Tu,Au,Qx,c8=c(()=>{"use strict";Tu=a(ge(),1),Au=a(C(),1),Qx=(0,Au.jsxs)(Tu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Au.jsx)(Tu.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,Au.jsx)(Tu.Path,{d:"M15 15L11.75 12.25V8"})]})});var Jx,wS,$s,l8=c(()=>{"use strict";Jx=a(ge(),1),wS=a(C(),1),$s=(0,wS.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wS.jsx)(Jx.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var Mu,Nu,CS,d8=c(()=>{"use strict";Mu=a(ge(),1),Nu=a(C(),1),CS=(0,Nu.jsxs)(Mu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nu.jsx)(Mu.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Nu.jsx)(Mu.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var ey,RS,SS,p8=c(()=>{"use strict";ey=a(ge(),1),RS=a(C(),1),SS=(0,RS.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RS.jsx)(ey.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Gl,$l,ql,u8=c(()=>{"use strict";Gl=a(ge(),1),$l=a(C(),1),ql=(0,$l.jsxs)(Gl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$l.jsx)(Gl.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,$l.jsx)(Gl.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,$l.jsx)(Gl.Path,{d:"M5 19.25H12"})]})});var ty,_S,Du,m8=c(()=>{"use strict";ty=a(ge(),1),_S=a(C(),1),Du=(0,_S.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,_S.jsx)(ty.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var f8=c(()=>{"use strict";K9();X9();Z9();Q9();J9();e7();t7();o7();n7();r7();i7();s7();a7();c7();l7();d7();p7();u7();m7();f7();g7();h7();b7();x7();y7();v7();w7();C7();R7();S7();_7();E7();k7();I7();P7();T7();A7();M7();N7();D7();O7();L7();V7();F7();H7();B7();z7();U7();j7();W7();G7();$7();q7();Y7();K7();X7();Z7();Q7();J7();e8();t8();o8();n8();r8();i8();s8();a8();c8();l8();d8();p8();u8();m8()});var lt=c(()=>{"use strict";f8()});function kS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xee(document)),e.__wpStyleRuntime}function bee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${ES}]`))if(o.getAttribute(ES)===t)return!0;return!1}function g8(e,t,o){if(!e.head)return;let n=kS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(bee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ES,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function xee(e){let t=kS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)g8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function yee(e,t){let o=kS();o.styles.set(e,t);for(let n of o.documents.keys())g8(n,e,t)}var ES,h8,b8=c(()=>{"use strict";ES="data-wp-hash";typeof process>"u",yee("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");h8={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var x8,Qi,y8=c(()=>{"use strict";mr();x8=a(Ne(),1);b8();Qi=(0,x8.forwardRef)(function({render:t,...o},n){return ho({render:t,ref:n,props:Je({className:h8["visually-hidden"]},o,{"data-visually-hidden":""})})})});var Ou=c(()=>{"use strict";y8()});function v8({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,Lu.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var Lu,ny,oy,w8,C8,R8=c(()=>{"use strict";Lu=a(Ne(),1),ny=a(Ye(),1);Ou();oy=a(C(),1);w8=(0,Lu.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,oy.jsx)(Qi,{id:t,"aria-hidden":"true",render:(0,oy.jsx)("span",{ref:n}),children:(0,ny.sprintf)((0,ny.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),C8=(0,Lu.forwardRef)(function({className:t,shortcut:o},n){return(0,oy.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function S8(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=qn.Children.toArray(e),s=(0,qn.isValidElement)(r)&&r.type===t,l=i.filter(p=>(0,qn.isValidElement)(p)&&p.type===o);if(vee&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(p=>p.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function IS(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,qn.useId)(),s=(0,qn.useId)(),{descriptionIds:l,hasLabel:p,labelId:d}=S8(e,t),u=p?d??i:void 0,m=l.map((v,x)=>v??`${s}-${x}`),g=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...m])).join(" "),h=0,{Label:b,Description:y,descriptionValidationToken:f}=t;return{contentChildren:qn.Children.map(e,v=>{if(!(0,qn.isValidElement)(v))return v;if(v.type===b)return v.props.id===u?v:(0,qn.cloneElement)(v,{id:u});if(v.type!==y)return v;let x=m[h++];return!f&&v.props.id===x?v:(0,qn.cloneElement)(v,{id:x,...f&&{validationToken:f}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":g||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:u)}}}var qn,vee,_8=c(()=>{"use strict";qn=a(Ne(),1),vee=!1});var E8=c(()=>{"use strict";_8()});function TS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Cee(document)),e.__wpStyleRuntime}function wee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${PS}]`))if(o.getAttribute(PS)===t)return!0;return!1}function k8(e,t,o){if(!e.head)return;let n=TS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(wee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(PS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Cee(e){let t=TS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)k8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Ree(e,t){let o=TS();o.styles.set(e,t);for(let n of o.documents.keys())k8(n,e,t)}var PS,AS,I8=c(()=>{"use strict";PS="data-wp-hash";typeof process>"u",Ree("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');AS={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var P8,Ji,T8=c(()=>{"use strict";mr();Se();P8=a(Ne(),1);I8();xs();Ji=(0,P8.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return ho({render:o,defaultTagName:"span",ref:i,props:Je(r,{className:K(AS.text,mn.heading,mn.p,AS[t],n)})})})});var Yl=c(()=>{"use strict";T8()});function Kl(e,t,o){return(0,A8.cloneElement)(e??t,{children:o})}var A8,MS=c(()=>{"use strict";A8=a(Ne(),1)});function DS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_ee(document)),e.__wpStyleRuntime}function See(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${NS}]`))if(o.getAttribute(NS)===t)return!0;return!1}function M8(e,t,o){if(!e.head)return;let n=DS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(See(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(NS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _ee(e){let t=DS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Eee(e,t){let o=DS();o.styles.set(e,t);for(let n of o.documents.keys())M8(n,e,t)}var NS,Et,ci=c(()=>{"use strict";NS="data-wp-hash";typeof process>"u",Eee("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Et={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function N8(e="anchor"){switch(e){case"available":return Et["is-width-available"];case"content":return Et["is-width-content"];case"lg":return Et["is-width-lg"];case"md":return Et["is-width-md"];case"sm":return Et["is-width-sm"];case"anchor":return Et["is-width-anchor"];default:return!1}}var D8=c(()=>{"use strict";ci()});function LS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iee(document)),e.__wpStyleRuntime}function kee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${OS}]`))if(o.getAttribute(OS)===t)return!0;return!1}function O8(e,t,o){if(!e.head)return;let n=LS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(kee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(OS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Iee(e){let t=LS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)O8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Pee(e,t){let o=LS();o.styles.set(e,t);for(let n of o.documents.keys())O8(n,e,t)}var OS,VS,L8=c(()=>{"use strict";OS="data-wp-hash";typeof process>"u",Pee("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");VS={slot:"_9e7887c25dedb459__slot"}});function Tee(){return typeof document>"u"?null:document}function Aee(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function FS(e){return e.setAttribute("aria-hidden","false"),e}function Mee(e){let t=e.createElement("div");return t.setAttribute(V8,""),VS.slot&&t.classList.add(VS.slot),e.body.appendChild(t),t}function ry(){if(typeof window>"u"||!Aee()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Tee();if(!e||!e.body)return;if(li&&li.ownerDocument===e&&li.isConnected)return FS(li);let t=e.querySelector(`[${V8}]`);return t instanceof HTMLDivElement?(li=FS(t),li):(li?.isConnected&&li.remove(),li=FS(Mee(e)),li)}var V8,li,HS=c(()=>{"use strict";L8();V8="data-wp-compat-overlay-slot";li=null});var F8,H8=c(()=>{"use strict";F8={align:"start",sideOffset:8,collisionPadding:12}});function iy({children:e}){return(0,z8.jsx)(ib,{direction:(0,B8.isRTL)()?"rtl":"ltr",children:e})}var B8,z8,BS=c(()=>{"use strict";sb();B8=a(Ye(),1),z8=a(C(),1)});function U8({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,Xl.useRef)(null),i=e??r,[s,l]=(0,Xl.useState)(t??!1),p=n??s;return(0,Xl.useEffect)(()=>{if(!p)return;function d(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",d),()=>window.removeEventListener("blur",d)},[p,i]),{actionsRef:i,onOpenChange(d,u){o?.(d,u),u.isCanceled||l(d)}}}var Xl,j8=c(()=>{"use strict";Xl=a(Ne(),1)});var W8,G8,$8,q8=c(()=>{"use strict";Or();W8=a(Ne(),1);HS();G8=a(C(),1),$8=(0,W8.forwardRef)(function({container:t,...o},n){return(0,G8.jsx)(eo.Portal,{container:t===void 0?ry():t,...o,ref:n})})});function US(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dee(document)),e.__wpStyleRuntime}function Nee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${zS}]`))if(o.getAttribute(zS)===t)return!0;return!1}function Y8(e,t,o){if(!e.head)return;let n=US(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Nee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(zS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Dee(e){let t=US();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Y8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Oee(e,t){let o=US();o.styles.set(e,t);for(let n of o.documents.keys())Y8(n,e,t)}var zS,sy,jS=c(()=>{"use strict";zS="data-wp-hash";typeof process>"u",Oee("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');sy={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var K8,X8,Z8,Q8=c(()=>{"use strict";Se();Or();K8=a(Ne(),1);bs();jS();X8=a(C(),1),Z8=(0,K8.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,X8.jsx)(eo.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:K(Rn["box-sizing"],sy.positioner,o)})})});var J8,ay,WS,e3=c(()=>{"use strict";Se();Or();J8=a(Ne(),1);q8();Q8();MS();jS();ay=a(C(),1),WS=(0,J8.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,ay.jsx)(eo.Popup,{ref:s,className:K(sy.popup,r),...i,children:n}),p=Kl(o,(0,ay.jsx)(Z8,{}),l);return Kl(t,(0,ay.jsx)($8,{}),p)})});var t3,o3,GS,n3=c(()=>{"use strict";Or();t3=a(Ne(),1),o3=a(C(),1),GS=(0,t3.forwardRef)(function(t,o){return(0,o3.jsx)(eo.Trigger,{ref:o,...t})})});function qS(e){return(0,$S.jsx)(iy,{children:(0,$S.jsx)(eo.Root,{...e})})}var $S,r3=c(()=>{"use strict";Or();BS();$S=a(C(),1)});var i3=c(()=>{"use strict";e3();n3();r3()});function KS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fee(document)),e.__wpStyleRuntime}function Vee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${YS}]`))if(o.getAttribute(YS)===t)return!0;return!1}function s3(e,t,o){if(!e.head)return;let n=KS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Vee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(YS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Fee(e){let t=KS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)s3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Hee(e,t){let o=KS();o.styles.set(e,t);for(let n of o.documents.keys())s3(n,e,t)}var YS,oc,a3=c(()=>{"use strict";YS="data-wp-hash";typeof process>"u",Hee("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');oc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var c3,l3,nc,Zl,d3=c(()=>{"use strict";mr();Se();c3=a(Ne(),1),l3=a(Ye(),1);bs();Hb();a3();xs();nc=a(C(),1),Zl=(0,c3.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...p},d){let u=r||/^_blank$/i.test(i??"");return ho({render:s,defaultTagName:"a",ref:d,props:Je(p,{className:K(mn.a,Rn["box-sizing"],Ol["outset-ring--focus-except-active"],o!=="unstyled"&&oc.link,o!=="unstyled"&&u&&oc["link-with-icon"],o!=="unstyled"&&oc[`is-${n}`],o==="unstyled"&&oc["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,nc.jsxs)(nc.Fragment,{children:[u&&o!=="unstyled"?(0,nc.jsx)("span",{className:oc["link-contents"],children:t}):t,u&&(0,nc.jsx)("span",{className:oc["link-icon"],role:"img","aria-label":(0,l3.__)("(opens in a new tab)")})]})})})})});var XS=c(()=>{"use strict";d3()});function QS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zee(document)),e.__wpStyleRuntime}function Bee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${ZS}]`))if(o.getAttribute(ZS)===t)return!0;return!1}function p3(e,t,o){if(!e.head)return;let n=QS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Bee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ZS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function zee(e){let t=QS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)p3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Uee(e,t){let o=QS();o.styles.set(e,t);for(let n of o.documents.keys())p3(n,e,t)}var ZS,u3,m3=c(()=>{"use strict";ZS="data-wp-hash";typeof process>"u",Uee("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");u3={stack:"_8e8e79c1a2eec43b__stack"}});var f3,jee,es,g3=c(()=>{"use strict";mr();f3=a(Ne(),1);m3();jee={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},es=(0,f3.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},p){let d={gap:o&&jee[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return ho({render:s,ref:p,props:Je(l,{style:d,className:u3.stack})})})});var JS=c(()=>{"use strict";g3()});function t_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gee(document)),e.__wpStyleRuntime}function Wee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${e_}]`))if(o.getAttribute(e_)===t)return!0;return!1}function h3(e,t,o){if(!e.head)return;let n=t_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Wee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(e_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Gee(e){let t=t_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)h3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function $ee(e,t){let o=t_();o.styles.set(e,t);for(let n of o.documents.keys())h3(n,e,t)}var e_,o_,b3=c(()=>{"use strict";e_="data-wp-hash";typeof process>"u",$ee("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");o_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var x3,fr,ht,y3=c(()=>{"use strict";Se();x3=a(Ne(),1);ZC();qa();i3();R8();b3();fr=a(C(),1),ht=(0,x3.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:p,positioner:d,"aria-describedby":u,"aria-keyshortcuts":m,...g},h){let b=K(o_["icon-button"],o),{descriptionId:y,targetProps:f}=v8({"aria-describedby":u,"aria-keyshortcuts":m,shortcut:p});return(0,fr.jsxs)(qS,{children:[(0,fr.jsxs)(GS,{ref:h,...f,disabled:r&&!i,render:(0,fr.jsx)(Lr,{...g,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,fr.jsx)(Ze,{icon:s,size:24,className:o_.icon}),p&&y&&(0,fr.jsx)(w8,{descriptionId:y,shortcut:p})]}),(0,fr.jsxs)(WS,{positioner:d,children:[t,p&&(0,fr.jsxs)(fr.Fragment,{children:[" ",(0,fr.jsx)(C8,{shortcut:p})]})]})]})})});var v3=c(()=>{"use strict";y3()});function r_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yee(document)),e.__wpStyleRuntime}function qee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${n_}]`))if(o.getAttribute(n_)===t)return!0;return!1}function w3(e,t,o){if(!e.head)return;let n=r_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(qee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(n_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Yee(e){let t=r_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)w3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Kee(e,t){let o=r_();o.styles.set(e,t);for(let n of o.documents.keys())w3(n,e,t)}var n_,C3,R3=c(()=>{"use strict";n_="data-wp-hash";typeof process>"u",Kee("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");C3={"button-link":"_536f317cc24e88ad__button-link"}});var S3,_3,E3,k3=c(()=>{"use strict";Se();S3=a(Ne(),1);XS();Fb();R3();_3=a(C(),1),E3=(0,S3.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,_3.jsx)(Zl,{ref:l,variant:"unstyled",className:K(C3["button-link"],o!=="unstyled"&&An.button,An[`is-${t}`],An[`is-${o}`],An[`is-${n}`],r),...s,children:i})})});var I3,P3,i_,T3=c(()=>{"use strict";I3=a(Ne(),1);XC();P3=a(C(),1),i_=(0,I3.forwardRef)(function(t,o){return(0,P3.jsx)(qp,{ref:o,...t})})});var K7e,A3=c(()=>{"use strict";k3();T3();i_.displayName="ButtonLink.Icon";K7e=Object.assign(E3,{Icon:i_})});function a_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zee(document)),e.__wpStyleRuntime}function Xee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${s_}]`))if(o.getAttribute(s_)===t)return!0;return!1}function M3(e,t,o){if(!e.head)return;let n=a_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Xee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(s_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Zee(e){let t=a_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Qee(e,t){let o=a_();o.styles.set(e,t);for(let n of o.documents.keys())M3(n,e,t)}var s_,Ql,N3=c(()=>{"use strict";s_="data-wp-hash";typeof process>"u",Qee("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Ql={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var D3,rc,c_,O3=c(()=>{"use strict";Se();D3=a(Ne(),1);lt();N3();Yl();qa();xs();rc=a(C(),1),c_=(0,D3.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let p=(0,rc.jsxs)(Ji,{ref:l,className:K(Ql.badge,Ql[`is-${t}-intent`],o),...s,render:r?(0,rc.jsx)(r.popover.Trigger,{className:K(Ql["infotip-trigger"],mn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,rc.jsx)("span",{className:Ql.label,children:n}),r&&(0,rc.jsx)(Ze,{icon:mu,size:16,"aria-hidden":"true",className:Ql["infotip-icon"]})]});return r?(0,rc.jsxs)(r.popover.Root,{children:[p,r.popup]}):p})});var L3=c(()=>{"use strict";O3()});var V3=c(()=>{"use strict"});function d_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ete(document)),e.__wpStyleRuntime}function Jee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${l_}]`))if(o.getAttribute(l_)===t)return!0;return!1}function F3(e,t,o){if(!e.head)return;let n=d_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Jee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(l_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ete(e){let t=d_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)F3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tte(e,t){let o=d_();o.styles.set(e,t);for(let n of o.documents.keys())F3(n,e,t)}var l_,di,p_=c(()=>{"use strict";l_="data-wp-hash";typeof process>"u",tte("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');di={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Vu,Fu,H3,B3=c(()=>{"use strict";Se();Vu=a(Ne(),1);xs();bs();p_();Fu=a(C(),1),H3=(0,Vu.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...p},d){return(0,Fu.jsxs)("div",{ref:d,className:K(mn.div,Rn["box-sizing"],di["input-layout"],di[`is-size-${r}`],n&&di["is-disabled"],i&&di["is-borderless"],t),...p,children:[Vu.Children.count(s)>0&&(0,Fu.jsx)("div",{className:di["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,Vu.Children.count(l)>0&&(0,Fu.jsx)("div",{className:di["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var z3,U3,u_,j3=c(()=>{"use strict";Se();z3=a(Ne(),1);p_();U3=a(C(),1),u_=(0,z3.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,U3.jsx)("div",{ref:r,className:K(di["input-layout-slot"],di[`is-padding-${t}`],o),...n})});u_.displayName="InputLayout.Slot"});var W3,G3=c(()=>{"use strict";B3();j3();W3=Object.assign(H3,{Slot:u_})});function f_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nte(document)),e.__wpStyleRuntime}function ote(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${m_}]`))if(o.getAttribute(m_)===t)return!0;return!1}function $3(e,t,o){if(!e.head)return;let n=f_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ote(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(m_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nte(e){let t=f_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rte(e,t){let o=f_();o.styles.set(e,t);for(let n of o.documents.keys())$3(n,e,t)}var m_,ic,q3=c(()=>{"use strict";m_="data-wp-hash";typeof process>"u",rte("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");ic={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var Y3,g_,ite,K3,X3=c(()=>{"use strict";Se();bn();Y3=a(Ne(),1);bs();JS();g_=a(C(),1),ite=e=>(0,g_.jsx)(es,{...e,direction:"column",gap:"sm"}),K3=(0,Y3.forwardRef)(function({className:t,render:o=ite,...n},r){return(0,g_.jsx)(It.Root,{ref:r,className:K(Rn["box-sizing"],t),render:o,...n})})});var Z3,Q3,J3,eV=c(()=>{"use strict";bn();Z3=a(Ne(),1),Q3=a(C(),1),J3=(0,Z3.forwardRef)(function(t,o){return(0,Q3.jsx)(It.Item,{ref:o,...t})})});function b_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ate(document)),e.__wpStyleRuntime}function ste(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${h_}]`))if(o.getAttribute(h_)===t)return!0;return!1}function tV(e,t,o){if(!e.head)return;let n=b_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ste(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(h_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ate(e){let t=b_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)tV(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function cte(e,t){let o=b_();o.styles.set(e,t);for(let n of o.documents.keys())tV(n,e,t)}var h_,pi,Hu=c(()=>{"use strict";h_="data-wp-hash";typeof process>"u",cte("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');pi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var oV,x_,nV,rV=c(()=>{"use strict";Se();bn();oV=a(Ne(),1);Hu();Ou();x_=a(C(),1),nV=(0,oV.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,x_.jsx)(It.Label,{ref:i,className:K(pi.label,n&&pi[`is-${n}`],t),...r});return o?(0,x_.jsx)(Qi,{render:s}):s})});var iV,sV,aV,cV=c(()=>{"use strict";Se();bn();iV=a(Ne(),1);xs();Hu();sV=a(C(),1),aV=(0,iV.forwardRef)(function({className:t,...o},n){return(0,sV.jsx)(It.Description,{ref:n,className:K(mn.p,pi.description,t),...o})})});var lV,dV,qs,pV,uV=c(()=>{"use strict";Se();bn();lV=a(Ne(),1),dV=a(Ye(),1);Hu();Ou();qs=a(C(),1),pV=(0,lV.forwardRef)(function({className:t,...o},n){return(0,qs.jsxs)(qs.Fragment,{children:[(0,qs.jsx)(Qi,{render:(0,qs.jsx)(It.Description,{}),children:(0,dV.__)("More details follow the field.")}),(0,qs.jsx)("div",{ref:n,className:K(pi.description,t),...o})]})})});var mV,fV,gV,hV=c(()=>{"use strict";bn();mV=a(Ne(),1),fV=a(C(),1),gV=(0,mV.forwardRef)(function(t,o){return(0,fV.jsx)(It.Control,{ref:o,...t})})});var bV,y_,xV=c(()=>{"use strict";mr();Se();bV=a(Ne(),1);Hu();y_=(0,bV.forwardRef)(function({className:t,render:o,variant:n,...r},i){return ho({defaultTagName:"span",render:o,ref:i,props:Je(r,{className:K(pi.label,n&&pi[`is-${n}`],t)})})});y_.displayName="Field.VisualLabel"});var sc={};Mt(sc,{Control:()=>gV,Description:()=>aV,Details:()=>pV,Item:()=>J3,Label:()=>nV,Root:()=>K3,VisualLabel:()=>y_});var yV=c(()=>{"use strict";X3();eV();rV();cV();uV();hV();xV()});var vV,wV,Bu,v_=c(()=>{"use strict";rn();Se();vV=a(Ne(),1);ci();wV=a(C(),1),Bu=(0,vV.forwardRef)(function({className:t,children:o,...n},r){return(0,wV.jsx)(tt.Group,{className:K(Et.group,t),ref:r,...n,children:o})})});var CV,w_,zu,C_=c(()=>{"use strict";rn();Se();CV=a(Ne(),1);Yl();ci();w_=a(C(),1),zu=(0,CV.forwardRef)(function({className:t,children:o,...n},r){return(0,w_.jsx)(Ji,{variant:"heading-sm",className:K(Et["group-label"],t),render:(0,w_.jsx)(tt.GroupLabel,{ref:r,...n}),children:o})})});var RV,SV,_V,ac,cy=c(()=>{"use strict";Se();RV=a(Ne(),1);Yl();ci();SV=a(C(),1),_V=Symbol(),ac=(0,RV.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,SV.jsx)(Ji,{ref:o,variant:"body-sm",className:K(Et["item-description"],n),...i})})});var EV,R_,cc,ly=c(()=>{"use strict";rn();Se();EV=a(Ne(),1);Yl();ci();R_=a(C(),1),cc=(0,EV.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,R_.jsx)(Ji,{ref:i,variant:"body-md",render:(0,R_.jsx)(tt.ItemText,{render:n}),className:K(Et["item-label"],o),...r,children:t})})});var kV,Jl,lte,IV,PV=c(()=>{"use strict";rn();Se();kV=a(Ne(),1);lt();E8();xs();ci();bs();qa();cy();ly();Jl=a(C(),1),lte={Label:cc,Description:ac,descriptionValidationToken:_V,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},IV=(0,kV.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...p},d){let{contentChildren:u,itemAriaProps:m}=IS(r,lte,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,Jl.jsxs)(tt.Item,{className:K(mn.div,Rn["box-sizing"],Et.item,n==="small"&&Et["is-size-small"],t),value:o,ref:d,...m,...p,children:[(0,Jl.jsx)("span",{className:Et["item-icon"],children:(0,Jl.jsx)(Ze,{icon:Xa,className:Et["item-indicator-icon"],size:20})}),(0,Jl.jsx)("div",{className:Et["item-text"],children:u})]})})});var TV,AV,dy,S_=c(()=>{"use strict";rn();TV=a(Ne(),1);HS();AV=a(C(),1),dy=(0,TV.forwardRef)(function({container:t,...o},n){return(0,AV.jsx)(tt.Portal,{container:t===void 0?ry():t,...o,ref:n})})});function E_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pte(document)),e.__wpStyleRuntime}function dte(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${__}]`))if(o.getAttribute(__)===t)return!0;return!1}function MV(e,t,o){if(!e.head)return;let n=E_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(dte(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(__,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function pte(e){let t=E_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MV(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ute(e,t){let o=E_();o.styles.set(e,t);for(let n of o.documents.keys())MV(n,e,t)}var __,py,k_=c(()=>{"use strict";__="data-wp-hash";typeof process>"u",ute("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");py={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var NV,DV,uy,I_=c(()=>{"use strict";Se();rn();NV=a(Ne(),1);bs();ci();k_();H8();DV=a(C(),1),uy=(0,NV.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,DV.jsx)(tt.Positioner,{...F8,...n,alignItemWithTrigger:o,ref:r,className:K(Rn["box-sizing"],py.positioner,o&&Et["is-align-item-with-trigger"],t)})})});var OV,Uu,LV,VV=c(()=>{"use strict";rn();Se();OV=a(Ne(),1);S_();I_();MS();ci();D8();k_();Uu=a(C(),1),LV=(0,OV.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let p=(0,Uu.jsx)(tt.Popup,{ref:l,className:K(Et.popup,N8(r),t),...s,children:(0,Uu.jsx)(tt.List,{className:K(Et["list-chrome"],Et["list-scroller"],py.list),children:i})}),d=Kl(n,(0,Uu.jsx)(uy,{}),p);return Kl(o,(0,Uu.jsx)(dy,{}),d)})});function FV(e){let t=U8(e);return(0,P_.jsx)(iy,{children:(0,P_.jsx)(tt.Root,{...e,...t})})}var P_,HV=c(()=>{"use strict";rn();BS();j8();P_=a(C(),1)});var BV,zV,my,T_=c(()=>{"use strict";rn();Se();BV=a(Ne(),1);ci();zV=a(C(),1),my=(0,BV.forwardRef)(function({className:t,orientation:o,...n},r){return(0,zV.jsx)(tt.Separator,{ref:r,className:K(Et.separator,t),...n})})});var UV,jV,ed,WV,GV=c(()=>{"use strict";rn();Se();UV=a(Ne(),1);lt();jV=a(Ye(),1);Hb();q3();G3();qa();ed=a(C(),1),WV=(0,UV.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,jV.__)("Select"),...s},l){return(0,ed.jsx)(W3,{className:K(Ol["outset-ring--focus-within-except-active"],ic["trigger-wrapper"],n==="minimal"&&ic["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,ed.jsxs)(tt.Trigger,{...s,className:K(ic.trigger,n==="minimal"&&ic["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,ed.jsx)(tt.Value,{placeholder:i,className:ic["trigger-value"],children:r}),(0,ed.jsx)(Ze,{className:ic["trigger-caret"],icon:Yi,size:18})]})})})});var Vr={};Mt(Vr,{Group:()=>Bu,GroupLabel:()=>zu,Item:()=>IV,ItemDescription:()=>ac,ItemLabel:()=>cc,Popup:()=>LV,Portal:()=>dy,Positioner:()=>uy,Root:()=>FV,Separator:()=>my,Trigger:()=>WV});var $V=c(()=>{"use strict";v_();C_();PV();cy();ly();VV();S_();I_();HV();T_();GV()});var ju=c(()=>{"use strict";yV();$V()});var qV=c(()=>{"use strict"});var YV=c(()=>{"use strict"});var KV=c(()=>{"use strict"});var XV,ZV,Wu,A_=c(()=>{"use strict";XV=a(Ne(),1);ju();ZV=a(C(),1),Wu=(0,XV.forwardRef)(function(t,o){return(0,ZV.jsx)(Vr.Item,{ref:o,...t})})});var QV,JV,Gu,M_=c(()=>{"use strict";QV=a(Ne(),1);ju();JV=a(C(),1),Gu=(0,QV.forwardRef)(function(t,o){return(0,JV.jsx)(Vr.Trigger,{ref:o,...t})})});var eF,gr,mte,tF,oF=c(()=>{"use strict";mr();eF=a(Ne(),1);ju();A_();M_();gr=a(C(),1),mte=(0,gr.jsx)(Gu,{}),tF=(0,eF.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:p,popupWidth:d="content",size:u="default",trigger:m,...g},h){let b=ho({render:m??mte,ref:h,props:{placeholder:p,size:u}});return(0,gr.jsxs)(sc.Root,{className:t,children:[(0,gr.jsx)(sc.Label,{hideFromVision:l,children:r}),(0,gr.jsxs)(Vr.Root,{items:n,...g,children:[b,(0,gr.jsx)(Vr.Popup,{width:d,children:o!==void 0?o:n?.map(y=>(0,gr.jsxs)(Wu,{value:y,label:y.label,disabled:y.disabled,children:[(0,gr.jsx)(Vr.ItemLabel,{children:y.label}),y.description?(0,gr.jsx)(Vr.ItemDescription,{children:y.description}):null]},y.value??"null"))})]}),i&&(0,gr.jsx)(sc.Description,{children:i}),s&&(0,gr.jsx)(sc.Details,{children:s})]})})});var $Ve,nF=c(()=>{"use strict";oF();v_();C_();cy();ly();T_();A_();M_();Gu.displayName="SelectControl.Trigger";Bu.displayName="SelectControl.Group";zu.displayName="SelectControl.GroupLabel";Wu.displayName="SelectControl.Item";cc.displayName="SelectControl.ItemLabel";ac.displayName="SelectControl.ItemDescription";$Ve=Object.assign(tF,{Trigger:Gu,Group:Bu,GroupLabel:zu,Item:Wu,ItemLabel:cc,ItemDescription:ac,Separator:my})});var rF=c(()=>{"use strict"});var iF=c(()=>{"use strict"});var sF=c(()=>{"use strict"});var aF=c(()=>{"use strict"});var cF=c(()=>{"use strict";sF();aF()});var lF=c(()=>{"use strict";ju();qV();YV();KV();nF();rF();iF();cF()});var dF=c(()=>{"use strict"});var _t=c(()=>{"use strict";L3();ZC();A3();V3();lF();qa();v3();XS();dF();GC();JS();Yl();Ou()});var so=Ct((_Fe,pF)=>{"use strict";pF.exports=window.wp.components});var fy=Ct((EFe,uF)=>{"use strict";uF.exports=window.wp.commands});var gy=Ct((kFe,mF)=>{"use strict";mF.exports=window.wp.notices});var N_=Ct((IFe,fF)=>{"use strict";fF.exports=window.wp.plugins});var gF,td,hy=c(()=>{"use strict";gF=a(I(),1),td=(0,gF.createContext)({})});function bF({title:e,...t}){let o=(0,hF.useMemo)(()=>({title:e}),[e]);return(0,D_.jsx)(nn.Root,{...t,children:(0,D_.jsx)(td.Provider,{value:o,children:t.children})})}var hF,D_,xF=c(()=>{"use strict";Bs();hF=a(I(),1);hy();D_=a(C(),1)});var yF,wF,vF,CF=c(()=>{"use strict";yF=a(I(),1);Bs();wF=a(C(),1),vF=(0,yF.forwardRef)(function(t,o){return(0,wF.jsx)(nn.Trigger,{ref:o,...t})})});var ui,$u=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ui={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var by,qu,RF,SF=c(()=>{"use strict";by=a(I(),1);Se();Bs();$u();hy();qu=a(C(),1),RF=(0,by.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,by.useContext)(td);return(0,qu.jsxs)(nn.Portal,{children:[(0,qu.jsx)(nn.Backdrop,{className:ui.backdrop}),(0,qu.jsx)(nn.Popup,{ref:i,className:K(ui.popup,t,o&&ui[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var _F,kF,EF,IF=c(()=>{"use strict";_F=a(I(),1);Se();$u();kF=a(C(),1),EF=(0,_F.forwardRef)(function({className:t,...o},n){return(0,kF.jsx)("div",{ref:n,className:K(ui.header,t),...o})})});var xy,TF,PF,AF=c(()=>{"use strict";xy=a(I(),1);Bs();$u();hy();TF=a(C(),1),PF=(0,xy.forwardRef)(function(t,o){let{title:n}=(0,xy.useContext)(td);return(0,TF.jsx)(nn.Title,{ref:o,className:ui.heading,...t,children:n})})});var MF,NF,O_,DF,OF=c(()=>{"use strict";MF=a(I(),1);Bs();lt();NF=a(Ye(),1);_t();O_=a(C(),1),DF=(0,MF.forwardRef)(function(t,o){return(0,O_.jsx)(nn.Close,{ref:o,render:(0,O_.jsx)(ht,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:RR,label:(0,NF.__)("Close","wpds")})})})});var LF,L_,VF,FF=c(()=>{"use strict";LF=a(I(),1);Bs();_t();L_=a(C(),1),VF=(0,LF.forwardRef)(function({render:t,...o},n){return(0,L_.jsx)(nn.Close,{ref:n,render:(0,L_.jsx)(Lr,{render:t}),...o})})});var HF,zF,BF,UF=c(()=>{"use strict";HF=a(I(),1);Se();$u();zF=a(C(),1),BF=(0,HF.forwardRef)(function({className:t,children:o,...n},r){return(0,zF.jsx)("div",{ref:r,className:K(ui.footer,t),...n,children:o})})});var ts={};Mt(ts,{Action:()=>VF,CloseIcon:()=>DF,Footer:()=>BF,Header:()=>EF,Heading:()=>PF,Popup:()=>RF,Root:()=>bF,Trigger:()=>vF});var jF=c(()=>{"use strict";xF();CF();SF();IF();AF();OF();FF();UF()});var WF=c(()=>{"use strict"});var GF=c(()=>{"use strict"});var $F,qF,V_,hte,YF,KF=c(()=>{"use strict";Mr();$F=a(I(),1);lt();qF=a(Ye(),1);_t();V_=a(C(),1),hte=({"aria-label":e=(0,qF.__)("Clear","wpds"),...t})=>(0,V_.jsx)(ht,{icon:Za,size:"small",variant:"minimal",tone:"neutral",label:e,...t}),YF=(0,$F.forwardRef)(function({render:t=hte,...o},n){return(0,V_.jsx)(Jt.Clear,{ref:n,render:t,...o})})});function XF({children:e,...t}){return(0,ZF.jsx)(Jt.Collection,{...t,children:e})}var ZF,QF=c(()=>{"use strict";Mr();ZF=a(C(),1)});var mt,Mn=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}mt={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var JF,tH,eH,oH=c(()=>{"use strict";Mr();Se();JF=a(I(),1);Mn();tH=a(C(),1),eH=(0,JF.forwardRef)(function({className:t,...o},n){return(0,tH.jsx)(Jt.Empty,{className:K(mt.empty,t),ref:n,...o})})});var Ys,Yu=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3886f4bdec']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3886f4bdec"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .pdxKTq-outset-ring--focus, .pdxKTq-outset-ring--focus-except-active, .pdxKTq-outset-ring--focus-visible, .pdxKTq-outset-ring--focus-within, .pdxKTq-outset-ring--focus-within-except-active, .pdxKTq-outset-ring--focus-within-visible {
    @media not (prefers-reduced-motion) {
      transition: outline .1s ease-out;
    }

    outline-offset: 1px;
    outline: 0 solid #0000;
  }

  .pdxKTq-outset-ring--focus:focus, .pdxKTq-outset-ring--focus-except-active:focus:not(:active), .pdxKTq-outset-ring--focus-visible:focus-visible, .pdxKTq-outset-ring--focus-within:focus-within, .pdxKTq-outset-ring--focus-within-except-active:focus-within:not(:has(:active)), .pdxKTq-outset-ring--focus-within-visible:focus-within:has(:focus-visible) {
    outline-width: var(--wpds-border-width-focus);
    outline-color: var(--wpds-color-stroke-focus);
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ys={"outset-ring--focus":"pdxKTq-outset-ring--focus","outset-ring--focus-except-active":"pdxKTq-outset-ring--focus-except-active","outset-ring--focus-visible":"pdxKTq-outset-ring--focus-visible","outset-ring--focus-within":"pdxKTq-outset-ring--focus-within","outset-ring--focus-within-except-active":"pdxKTq-outset-ring--focus-within-except-active","outset-ring--focus-within-visible":"pdxKTq-outset-ring--focus-within-visible"}});var nH,rH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}nH={input:"d-Zr1W-input"}});var Ao,mi=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ao={"box-sizing":"kgxacW-box-sizing"}});var os,F_=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}os={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function sH(){return(0,yy.useContext)(iH)}function H_({type:e,children:t}){return t==null?null:(0,aH.jsx)(iH.Provider,{value:e,children:t})}var yy,aH,iH,B_=c(()=>{"use strict";yy=a(I(),1),aH=a(C(),1),iH=(0,yy.createContext)(null)});var cH,Ku,lH,dH=c(()=>{"use strict";Se();cH=a(I(),1);mi();F_();B_();Ku=a(C(),1),lH=(0,cH.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...p},d){return(0,Ku.jsxs)("div",{ref:d,className:K(Ao["box-sizing"],os["input-layout"],os[`is-size-${r}`],n&&os["is-disabled"],i&&os["is-borderless"],t),...p,children:[(0,Ku.jsx)(H_,{type:"prefix",children:s}),o,(0,Ku.jsx)(H_,{type:"suffix",children:l})]})})});var pH,uH,z_,mH=c(()=>{"use strict";Se();pH=a(I(),1);F_();B_();uH=a(C(),1),z_=(0,pH.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=sH(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,uH.jsx)("div",{ref:i,className:K(os["input-layout-slot"],os[`is-${l}`],o!=="default"&&os[`is-padding-${o}`],n),...r})});z_.displayName="InputLayout.Slot"});var fi,lc=c(()=>{"use strict";dH();mH();fi=Object.assign(lH,{Slot:z_})});var fH,U_,dc,gH=c(()=>{"use strict";mC();Se();fH=a(I(),1);Yu();rH();lc();U_=a(C(),1),dc=(0,fH.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,U_.jsx)(fi,{className:K(Ys["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,U_.jsx)(uC,{ref:l,className:nH.input,...s})})})});var Xu=c(()=>{"use strict";gH()});var hH,j_,bte,bH,xH=c(()=>{"use strict";Mr();hH=a(I(),1);Xu();j_=a(C(),1),bte=e=>(0,j_.jsx)(dc,{...e}),bH=(0,hH.forwardRef)(function({render:t=bte,...o},n){return(0,j_.jsx)(Jt.Input,{ref:n,render:t,...o})})});var yH,wH,vH,CH=c(()=>{"use strict";Mr();Se();yH=a(I(),1);Mn();mi();wH=a(C(),1),vH=(0,yH.forwardRef)(function({className:t,children:o,...n},r){return(0,wH.jsx)(Jt.Item,{className:K(Ao["box-sizing"],mt.item,t),ref:r,...n,children:o})})});var RH,_H,SH,EH=c(()=>{"use strict";Mr();Se();RH=a(I(),1);Mn();_H=a(C(),1),SH=(0,RH.forwardRef)(function({className:t,...o},n){return(0,_H.jsx)(Jt.List,{className:K(mt.list,t),ref:n,...o})})});var kH,IH,PH=c(()=>{"use strict";kH=a(I(),1);mr();Mn();IH=(0,kH.forwardRef)(function({render:t,...o},n){return ho({defaultTagName:"div",render:t,ref:n,props:Je({className:mt["list-scrollable-container"]},o)})})});var TH,AH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='af06ba09fb']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","af06ba09fb"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .l-UIbG-positioner {
    z-index: var(--wp-ui-autocomplete-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}TH={positioner:"l-UIbG-positioner"}});var od,vy=c(()=>{"use strict";od=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var MH,NH,Zu,DH,OH=c(()=>{"use strict";Mr();MH=a(I(),1);Se();NH=a(fs(),1);Mn();mi();AH();vy();Zu=a(C(),1),DH=(0,MH.forwardRef)(function({className:t,style:o,...n},r){return(0,Zu.jsx)(Jt.Portal,{children:(0,Zu.jsx)(Jt.Positioner,{...od,style:o,className:K(Ao["box-sizing"],TH.positioner,t),children:(0,Zu.jsx)(NH.ThemeProvider,{children:(0,Zu.jsx)(Jt.Popup,{ref:r,className:mt.popup,...n})})})})})});function LH(e){return(0,VH.jsx)(Jt.Root,{...e})}var VH,FH=c(()=>{"use strict";Mr();VH=a(C(),1)});function HH(e){return(0,BH.jsx)(Jt.Value,{...e})}var BH,zH=c(()=>{"use strict";Mr();BH=a(C(),1)});var hr={};Mt(hr,{Clear:()=>YF,Collection:()=>XF,Empty:()=>eH,Input:()=>bH,Item:()=>vH,List:()=>SH,ListBody:()=>IH,Popup:()=>DH,Root:()=>LH,Value:()=>HH});var UH=c(()=>{"use strict";KF();QF();oH();xH();CH();EH();PH();OH();FH();zH()});var jH=c(()=>{"use strict"});var wy,WH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}wy={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var GH,xte,Mo,$H=c(()=>{"use strict";GH=a(I(),1);mr();Se();WH();xte=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Mo=(0,GH.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},p){let d=K(wy.stack,wy[`is-direction-${t}`],wy[`is-${i}`]),u={"--wp-ui-stack-gap":xte(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return ho({render:s,ref:p,props:Je({style:u,className:d},l)})})});var Cy=c(()=>{"use strict";$H()});var qH=c(()=>{"use strict"});var YH,KH,W_,XH=c(()=>{"use strict";Tn();YH=a(I(),1),KH=a(C(),1),W_=(0,YH.forwardRef)(function(t,o){return(0,KH.jsx)(St.Chips,{ref:o,...t})})});var pc,G_=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a13f333c30']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a13f333c30"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._4iRt3q-positioner {
    z-index: var(--wp-ui-combobox-z-index, initial);
  }

  ._4iRt3q-chip {
    --wp-ui-combobox-chip-content-padding-inline-start: calc(2 * var(--wpds-dimension-gap-xs));
    border: 1px solid var(--wpds-color-stroke-interactive-neutral);
    background-color: var(--wpds-color-background-interactive-neutral-weak);
    min-height: 24px;
    font-size: var(--wpds-typography-font-size-md);
    color: var(--wpds-color-foreground-interactive-neutral);
    cursor: default;
    border-radius: 12px;
    align-items: center;
    display: flex;
    overflow: hidden;

    &:not([data-disabled]):has(button:not(:disabled, [aria-disabled="true"]):hover), &:not([data-disabled]):focus {
      background-color: var(--wpds-color-background-interactive-neutral-weak-active);
      border-color: var(--wpds-color-stroke-interactive-neutral-active);
      color: var(--wpds-color-foreground-interactive-neutral-active);
      outline: none;

      @media (forced-colors: active) {
        background-color: selecteditem;
      }
    }

    &[data-disabled] {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
        border-color: graytext;
      }
    }

    &:has(._4iRt3q-chip-prefix) {
      --wp-ui-combobox-chip-content-padding-inline-start: var(--wpds-dimension-gap-xs);
    }
  }

  ._4iRt3q-chip-prefix {
    border-radius: 50%;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    width: 20px;
    height: 20px;
    margin-inline-start: 1px;
    display: flex;
    overflow: hidden;
  }

  ._4iRt3q-chip-content {
    padding-inline-start: var(--wp-ui-combobox-chip-content-padding-inline-start);
    padding-block: var(--wpds-dimension-padding-xs);
  }

  ._4iRt3q-chip-remove {
    border: none;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}pc={chip:"_4iRt3q-chip","chip-content":"_4iRt3q-chip-content","chip-prefix":"_4iRt3q-chip-prefix","chip-remove":"_4iRt3q-chip-remove",positioner:"_4iRt3q-positioner"}});var ZH,QH,uc,ns,Ry=c(()=>{"use strict";Tn();ZH=a(I(),1);Se();QH=a(Ye(),1);lt();_t();G_();uc=a(C(),1),ns=(0,ZH.forwardRef)(function({className:t,children:o,prefix:n,...r},i){return(0,uc.jsxs)(St.Chip,{ref:i,className:K(pc.chip,t),...r,children:[n&&(0,uc.jsx)("span",{className:pc["chip-prefix"],children:n}),(0,uc.jsx)("span",{className:pc["chip-content"],children:o}),(0,uc.jsx)(St.ChipRemove,{className:pc["chip-remove"],render:(s,{disabled:l})=>(0,uc.jsx)(ht,{icon:Za,label:(0,QH.__)("Remove","wpds"),size:"small",variant:"minimal",tone:"neutral",focusableWhenDisabled:!1,disabled:l,"aria-hidden":l||void 0,...s})})]})})});var JH,eB,q_,vte,$_,tB=c(()=>{"use strict";Tn();JH=a(I(),1);lt();eB=a(Ye(),1);_t();q_=a(C(),1),vte=({"aria-label":e=(0,eB.__)("Clear","wpds"),...t},{disabled:o})=>(0,q_.jsx)(ht,{icon:Za,focusableWhenDisabled:!1,disabled:o,"aria-hidden":o||void 0,size:"small",variant:"minimal",tone:"neutral",label:e,...t}),$_=(0,JH.forwardRef)(function({render:t=vte,...o},n){return(0,q_.jsx)(St.Clear,{ref:n,render:t,...o})})});function Qu({children:e,...t}){return(0,oB.jsx)(St.Collection,{...t,children:e})}var oB,nB=c(()=>{"use strict";Tn();oB=a(C(),1)});var rB,iB,Ju,sB=c(()=>{"use strict";Tn();Se();rB=a(I(),1);Mn();iB=a(C(),1),Ju=(0,rB.forwardRef)(function({className:t,...o},n){return(0,iB.jsx)(St.Empty,{className:K(mt.empty,t),ref:n,...o})})});var aB,em,wte,tm,cB=c(()=>{"use strict";Tn();aB=a(I(),1);lt();_t();Xu();lc();em=a(C(),1),wte=e=>(0,em.jsx)(dc,{prefix:(0,em.jsx)(fi.Slot,{padding:"minimal",children:(0,em.jsx)(Ze,{icon:Ja})}),...e}),tm=(0,aB.forwardRef)(function({render:t=wte,...o},n){return(0,em.jsx)(St.Input,{ref:n,render:t,...o})})});var lB,om,Co,nd=c(()=>{"use strict";Tn();Se();lB=a(I(),1);lt();_t();Mn();mi();om=a(C(),1),Co=(0,lB.forwardRef)(function({className:t,children:o,variant:n="default",...r},i){return(0,om.jsxs)(St.Item,{className:K(Ao["box-sizing"],mt.item,mt[`is-${n}`],t),ref:i,...r,children:[n==="creatable"?(0,om.jsx)(Ze,{icon:cS,size:24}):(0,om.jsx)(Ze,{icon:Xa,className:K(mt["item-indicator-icon"]),size:24}),o]})})});var dB,pB,nm,uB=c(()=>{"use strict";Tn();Se();dB=a(I(),1);Mn();pB=a(C(),1),nm=(0,dB.forwardRef)(function({className:t,...o},n){return(0,pB.jsx)(St.List,{className:K(mt.list,t),ref:n,...o})})});var mB,rm,fB=c(()=>{"use strict";mB=a(I(),1);mr();Mn();rm=(0,mB.forwardRef)(function({render:t,...o},n){return ho({defaultTagName:"div",render:t,ref:n,props:Je({className:mt["list-scrollable-container"]},o)})})});var gB,im,hB=c(()=>{"use strict";gB=a(I(),1);mr();Mn();im=(0,gB.forwardRef)(function({render:t,...o},n){return ho({defaultTagName:"div",render:t,ref:n,props:Je({className:mt["list-footer"]},o)})})});var bB,xB,sm,am,yB=c(()=>{"use strict";Tn();bB=a(I(),1);Se();xB=a(fs(),1);Mn();mi();G_();vy();sm=a(C(),1),am=(0,bB.forwardRef)(function({className:t,style:o,...n},r){return(0,sm.jsx)(St.Portal,{children:(0,sm.jsx)(St.Positioner,{...od,style:o,className:K(Ao["box-sizing"],pc.positioner,t),children:(0,sm.jsx)(xB.ThemeProvider,{children:(0,sm.jsx)(St.Popup,{ref:r,className:mt.popup,...n})})})})})});function cm(e){return(0,vB.jsx)(St.Root,{...e})}var vB,wB=c(()=>{"use strict";Tn();vB=a(C(),1)});var Yn,Y_=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Yn={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var CB,Ks,Cte,K_,RB=c(()=>{"use strict";Tn();Se();CB=a(I(),1);lt();_t();Yu();Y_();lc();Ks=a(C(),1),Cte=({className:e,children:t,disabled:o,...n})=>(0,Ks.jsx)(fi,{className:K(Ys["outset-ring--focus-within-except-active"],Yn["trigger-wrapper"],e),children:(0,Ks.jsxs)("button",{className:K(Yn.trigger,e),role:"combobox",disabled:o,"data-can-disable-input-layout":!0,...n,children:[(0,Ks.jsx)("div",{className:Yn["trigger-value"],children:t}),(0,Ks.jsx)(Ze,{className:Yn["trigger-caret"],icon:Yi,size:18})]})}),K_=(0,CB.forwardRef)(function({children:t,render:o=Cte,...n},r){return(0,Ks.jsx)(St.Trigger,{ref:r,render:o,...n,children:(0,Ks.jsx)(St.Value,{children:t})})})});function X_(e){return(0,SB.jsx)(St.Value,{...e})}var SB,_B=c(()=>{"use strict";Tn();SB=a(C(),1)});var Sy=c(()=>{"use strict";XH();Ry();tB();nB();sB();cB();nd();uB();fB();hB();yB();wB();RB();_B()});var EB,Q_,Rte,kB,IB=c(()=>{"use strict";Se();bn();EB=a(I(),1);mi();Cy();Q_=a(C(),1),Rte=e=>(0,Q_.jsx)(Mo,{...e,direction:"column",gap:2}),kB=(0,EB.forwardRef)(function({className:t,render:o=Rte,...n},r){return(0,Q_.jsx)(It.Root,{ref:r,className:K(Ao["box-sizing"],t),render:o,...n})})});var PB,AB,TB,MB=c(()=>{"use strict";bn();PB=a(I(),1),AB=a(C(),1),TB=(0,PB.forwardRef)(function(t,o){return(0,AB.jsx)(It.Item,{ref:o,...t})})});var mc,_y=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}mc={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var NB,OB,DB,LB=c(()=>{"use strict";Se();bn();NB=a(I(),1);_y();OB=a(C(),1),DB=(0,NB.forwardRef)(function({className:t,variant:o,...n},r){return(0,OB.jsx)(It.Label,{ref:r,className:K(mc.label,o&&mc[`is-${o}`],t),...n})})});var VB,HB,FB,BB=c(()=>{"use strict";Se();bn();VB=a(I(),1);_y();HB=a(C(),1),FB=(0,VB.forwardRef)(function({className:t,...o},n){return(0,HB.jsx)(It.Description,{ref:n,className:K(mc.description,t),...o})})});var zB,UB,Xs,jB,WB=c(()=>{"use strict";Se();bn();zB=a(I(),1),UB=a(Ye(),1);_t();_y();Xs=a(C(),1),jB=(0,zB.forwardRef)(function({className:t,...o},n){return(0,Xs.jsxs)(Xs.Fragment,{children:[(0,Xs.jsx)(It.Description,{render:(0,Xs.jsx)(Qi,{}),children:(0,UB.__)("More details follow the field.","wpds")}),(0,Xs.jsx)("div",{ref:n,className:K(mc.description,t),...o})]})})});var GB,qB,$B,YB=c(()=>{"use strict";bn();GB=a(I(),1),qB=a(C(),1),$B=(0,GB.forwardRef)(function(t,o){return(0,qB.jsx)(It.Control,{ref:o,...t})})});var bo={};Mt(bo,{Control:()=>$B,Description:()=>FB,Details:()=>jB,Item:()=>TB,Label:()=>DB,Root:()=>kB});var KB=c(()=>{"use strict";IB();MB();LB();BB();WB();YB()});var XB=c(()=>{"use strict"});var lm,ZB=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a32b2908b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a32b2908b1"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .I2PHvq-chips-edit-area {
    padding: calc(var(--wpds-dimension-gap-xs) * 2)
			calc(var(--wpds-dimension-gap-xs) * 3) 0;
  }

  .I2PHvq-chips-list {
    flex-grow: 1;
  }

  .I2PHvq-input {
    min-height: 40px;
    padding: calc(var(--wpds-dimension-gap-xs) * 3);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    background-color: #0000;
    border: none;
    outline: none;
  }
}

@layer wp-ui-compositions {
  .I2PHvq-input-layout {
    flex-direction: column;
    width: 100%;
    height: auto;
    display: flex;
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}lm={"chips-edit-area":"I2PHvq-chips-edit-area","chips-list":"I2PHvq-chips-list",input:"I2PHvq-input","input-layout":"I2PHvq-input-layout"}});var QB,Ey,Yt,JB,ez=c(()=>{"use strict";Se();QB=a(I(),1),Ey=a(Ye(),1);Sy();lc();Cy();Yu();ZB();Yt=a(C(),1),JB=(0,QB.forwardRef)(function({children:t,creatableItem:o,disabled:n,emptyContent:r=(0,Ey.__)("No results found.","wpds"),items:i,chipsContent:s,searchPlaceholder:l=(0,Ey.__)("Search","wpds"),showClearButton:p=!0,clearButtonLabel:d=(0,Ey.__)("Clear all","wpds"),"aria-label":u,"aria-labelledby":m,"aria-describedby":g,...h},b){return(0,Yt.jsxs)(cm,{items:o?[...i??[],o]:i,multiple:!0,disabled:n,...h,children:[(0,Yt.jsxs)(W_,{render:(0,Yt.jsx)(fi,{className:K(Ys["outset-ring--focus-within"],lm["input-layout"]),visuallyDisabled:n}),ref:b,children:[(0,Yt.jsx)(X_,{children:y=>(0,Yt.jsx)(Yt.Fragment,{children:y.length>0&&(0,Yt.jsxs)(Mo,{align:"start",className:lm["chips-edit-area"],children:[(0,Yt.jsx)(Mo,{gap:1,wrap:"wrap",className:lm["chips-list"],children:s?s(y):y.map(f=>(0,Yt.jsx)(ns,{children:f.label},f.value))}),p&&(0,Yt.jsx)($_,{"aria-label":d})]})})}),(0,Yt.jsx)(tm,{render:(0,Yt.jsx)("input",{className:lm.input}),placeholder:l,"aria-label":u,"aria-labelledby":m,"aria-describedby":g})]}),(0,Yt.jsxs)(am,{children:[(0,Yt.jsx)(Ju,{children:r}),(0,Yt.jsxs)(nm,{children:[(0,Yt.jsx)(rm,{children:(0,Yt.jsx)(Qu,{children:(y,...f)=>y.value===o?.value?null:t?t(y,...f):(0,Yt.jsx)(Co,{value:y,disabled:y.disabled,children:y.label},y.value)})}),o&&(0,Yt.jsx)(im,{children:(0,Yt.jsx)(Co,{variant:"creatable",value:o,disabled:o.disabled,children:o.label})})]})]})]})})});var tz,oz=c(()=>{"use strict";ez();nd();Ry();Co.displayName="SearchableChipSelect.Item";ns.displayName="SearchableChipSelect.ChipWithRemove";tz=Object.assign(JB,{Item:Co,ChipWithRemove:ns})});var nz,rz=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='9288655a74']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","9288655a74"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .z201UG-input-wrapper {
    padding-top: calc(2 * var(--wpds-dimension-gap-xs));
    padding-inline: calc(2 * var(--wpds-dimension-gap-xs));
    padding-bottom: var(--wpds-dimension-gap-xs);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}nz={"input-wrapper":"z201UG-input-wrapper"}});var iz,J_,Nn,sz,az=c(()=>{"use strict";iz=a(I(),1),J_=a(Ye(),1);Sy();rz();Nn=a(C(),1),sz=(0,iz.forwardRef)(function({children:t,creatableItem:o,emptyContent:n=(0,J_.__)("No results found.","wpds"),items:r,triggerContent:i,searchPlaceholder:s=(0,J_.__)("Search","wpds"),"aria-label":l,"aria-labelledby":p,"aria-describedby":d,...u},m){return(0,Nn.jsxs)(cm,{items:o?[...r??[],o]:r,...u,children:[(0,Nn.jsx)(K_,{ref:m,"aria-label":l,"aria-labelledby":p,"aria-describedby":d,children:i}),(0,Nn.jsxs)(am,{children:[(0,Nn.jsx)("div",{className:nz["input-wrapper"],children:(0,Nn.jsx)(tm,{placeholder:s})}),(0,Nn.jsx)(Ju,{children:n}),(0,Nn.jsxs)(nm,{children:[(0,Nn.jsx)(rm,{children:(0,Nn.jsx)(Qu,{children:(g,...h)=>g.value===o?.value?null:t?t(g,...h):(0,Nn.jsx)(Co,{value:g,disabled:g.disabled,children:g.label},g.value)})}),o&&(0,Nn.jsx)(im,{children:(0,Nn.jsx)(Co,{variant:"creatable",value:o,disabled:o.disabled,children:o.label})})]})]})]})})});var cz,lz=c(()=>{"use strict";az();nd();Co.displayName="SearchableSelect.Item";cz=Object.assign(sz,{Item:Co})});var dz=c(()=>{"use strict"});var pz,uz,oje,mz=c(()=>{"use strict";yC();pz=a(I(),1),uz=a(C(),1),oje=(0,pz.forwardRef)(function(t,o){return(0,uz.jsx)(xC,{ref:o,...t})})});var fz,dm,gz,hz=c(()=>{"use strict";rn();Se();fz=a(I(),1);lt();_t();Mn();mi();dm=a(C(),1),gz=(0,fz.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,dm.jsxs)(tt.Item,{className:K(Ao["box-sizing"],mt.item,mt["is-default"],mt[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,dm.jsx)(Ze,{icon:Xa,className:K(mt["item-indicator-icon"]),size:n==="small"?20:24}),(0,dm.jsx)(tt.ItemText,{children:r})]})})});var bz,xz=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}bz={positioner:"wLaC4W-positioner"}});var yz,vz,fc,wz,Cz=c(()=>{"use strict";rn();Se();yz=a(I(),1),vz=a(fs(),1);Mn();mi();xz();vy();fc=a(C(),1),wz=(0,yz.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,fc.jsx)(tt.Portal,{children:(0,fc.jsx)(tt.Positioner,{...od,alignItemWithTrigger:!1,style:n,className:K(Ao["box-sizing"],bz.positioner,t),children:(0,fc.jsx)(vz.ThemeProvider,{children:(0,fc.jsx)(tt.Popup,{ref:i,className:mt.popup,...r,children:(0,fc.jsx)(tt.List,{className:mt.list,children:(0,fc.jsx)("div",{className:mt["list-scrollable-container"],children:o})})})})})})})});function Rz(e){return(0,Sz.jsx)(tt.Root,{...e})}var Sz,_z=c(()=>{"use strict";rn();Sz=a(C(),1)});var Ez,rd,kz,Iz=c(()=>{"use strict";rn();Se();Ez=a(I(),1);lt();_t();Yu();Y_();lc();rd=a(C(),1),kz=(0,Ez.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,rd.jsx)(fi,{className:K(Ys["outset-ring--focus-within-except-active"],Yn["trigger-wrapper"],n==="minimal"&&Yn["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,rd.jsxs)(tt.Trigger,{...i,className:K(Yn.trigger,n==="minimal"&&Yn["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,rd.jsx)(tt.Value,{className:l=>K(Yn["trigger-value"],l.value===""&&Yn["is-placeholder"]),children:r}),(0,rd.jsx)(Ze,{className:Yn["trigger-caret"],icon:Yi,size:18})]})})})});var Zs={};Mt(Zs,{Item:()=>gz,Popup:()=>wz,Root:()=>Rz,Trigger:()=>kz});var Pz=c(()=>{"use strict";hz();Cz();_z();Iz()});var Tz=c(()=>{"use strict"});var eE,Az=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}eE={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var ky,tE,_te,Hje,Mz=c(()=>{"use strict";Se();ky=a(I(),1);mr();Az();Xu();tE=a(C(),1),_te=(e,t)=>{if(e)return function(n){return typeof e=="function"?e(Je(n,t)):(0,ky.cloneElement)(e,Je(n,t))}},Hje=(0,ky.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:p,...d},u){return(0,tE.jsx)(dc,{className:K(eE.wrapper,t),style:l,render:_te(i||(m=>(0,tE.jsx)("textarea",{...m})),{className:eE.textarea,ref:u,rows:s,...d}),value:p,defaultValue:o,onValueChange:r,disabled:n})})});var Qs=c(()=>{"use strict";UH();jH();qH();Sy();KB();XB();oz();lz();Xu();lc();dz();mz();Pz();Tz();Mz()});var Nz,Dz,pm,oE=c(()=>{"use strict";Nz=a(I(),1);Qs();Dz=a(C(),1),pm=(0,Nz.forwardRef)(function(t,o){return(0,Dz.jsx)(hr.Item,{ref:o,...t})})});var nE,Oz=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='eb93bbfb90']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","eb93bbfb90"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities, wp-ui-components;

@layer wp-ui-compositions {
  .kb1auG-popup {
    &.kb1auG-hide-when-empty[data-empty] {
      display: none;
    }
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}nE={"hide-when-empty":"kb1auG-hide-when-empty",popup:"kb1auG-popup"}});var Lz,Vz,Kn,Fz,Hz=c(()=>{"use strict";Se();Lz=a(I(),1),Vz=a(Ye(),1);Qs();oE();Oz();Kn=a(C(),1),Fz=(0,Lz.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,placeholder:s,emptyContent:l=(0,Vz.__)("No results found.","wpds"),render:p,...d},u){return(0,Kn.jsxs)(bo.Root,{className:t,children:[(0,Kn.jsx)(bo.Label,{children:r}),(0,Kn.jsxs)(hr.Root,{items:n,...d,children:[(0,Kn.jsx)(hr.Input,{ref:u,placeholder:s,render:p}),(0,Kn.jsxs)(hr.Popup,{className:K(nE.popup,l===!1&&nE["hide-when-empty"]),children:[l!==!1&&(0,Kn.jsx)(hr.Empty,{children:l}),(0,Kn.jsx)(hr.List,{children:(0,Kn.jsx)(hr.ListBody,{children:(0,Kn.jsx)(hr.Collection,{children:o||(m=>(0,Kn.jsx)(pm,{value:m,disabled:m.disabled,children:m.label},m.value))})})})]})]}),i&&(0,Kn.jsx)(bo.Description,{children:i})]})})});var aWe,Bz=c(()=>{"use strict";Hz();oE();pm.displayName="AutocompleteControl.Item";aWe=Object.assign(Fz,{Item:pm})});var zz=c(()=>{"use strict"});var Uz=c(()=>{"use strict"});var jz=c(()=>{"use strict"});var Wz,gc,Gz,$z=c(()=>{"use strict";Wz=a(I(),1);Qs();gc=a(C(),1),Gz=(0,Wz.forwardRef)(function({className:t,label:o,description:n,...r},i){return(0,gc.jsxs)(bo.Root,{className:t,children:[(0,gc.jsx)(bo.Label,{children:o}),(0,gc.jsx)(bo.Control,{render:(0,gc.jsx)(tz,{ref:i,...r})}),n&&(0,gc.jsx)(bo.Description,{children:n})]})})});var bWe,qz=c(()=>{"use strict";$z();nd();Ry();Co.displayName="SearchableChipSelectControl.Item";ns.displayName="SearchableChipSelectControl.ChipWithRemove";bWe=Object.assign(Gz,{Item:Co,ChipWithRemove:ns})});var Yz,hc,Kz,Xz=c(()=>{"use strict";Yz=a(I(),1);Qs();hc=a(C(),1),Kz=(0,Yz.forwardRef)(function({className:t,label:o,description:n,...r},i){return(0,hc.jsxs)(bo.Root,{className:t,children:[(0,hc.jsx)(bo.Label,{children:o}),(0,hc.jsx)(bo.Control,{render:(0,hc.jsx)(cz,{ref:i,...r})}),n&&(0,hc.jsx)(bo.Description,{children:n})]})})});var RWe,Zz=c(()=>{"use strict";Xz();nd();Co.displayName="SearchableSelectControl.Item";RWe=Object.assign(Kz,{Item:Co})});var Iy,rE,Qz,iE=c(()=>{"use strict";Iy=a(I(),1),rE=(0,Iy.createContext)(void 0),Qz=()=>(0,Iy.useContext)(rE)});var Jz,eU,um,sE=c(()=>{"use strict";Jz=a(I(),1);Qs();iE();eU=a(C(),1),um=(0,Jz.forwardRef)(function({size:t,...o},n){let r=Qz(),i=t??r;return(0,eU.jsx)(Zs.Item,{size:i,ref:n,...o})})});var tU,gi,oU,nU=c(()=>{"use strict";tU=a(I(),1);Qs();iE();sE();gi=a(C(),1),oU=(0,tU.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...p},d){return(0,gi.jsxs)(bo.Root,{className:t,children:[(0,gi.jsx)(bo.Label,{children:r}),(0,gi.jsxs)(Zs.Root,{items:n,inputRef:d,...p,children:[(0,gi.jsx)(Zs.Trigger,{size:s,children:l}),(0,gi.jsx)(Zs.Popup,{children:(0,gi.jsx)(rE.Provider,{value:s,children:o||n?.map(u=>(0,gi.jsx)(um,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]}),i&&(0,gi.jsx)(bo.Description,{children:i})]})})});var OWe,rU=c(()=>{"use strict";nU();sE();um.displayName="SelectControl.Item";OWe=Object.assign(oU,{Item:um})});var iU=c(()=>{"use strict"});var aU=Ct((FWe,sU)=>{"use strict";sU.exports=window.wp.htmlEntities});var cU=c(()=>{"use strict"});var lU=c(()=>{"use strict";Qs();Bz();zz();Uz();jz();qz();Zz();rU();iU();cU()});var dU=c(()=>{"use strict"});var pU=c(()=>{"use strict"});var uU=c(()=>{"use strict"});var aE,mU=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}aE={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var fU,gU,mm,hU,bU=c(()=>{"use strict";fU=a(I(),1);Se();Or();gU=a(fs(),1);mi();mU();mm=a(C(),1),hU=(0,fU.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},p){return(0,mm.jsx)(eo.Portal,{children:(0,mm.jsx)(eo.Positioner,{align:t,side:o,sideOffset:n,style:s,className:K(Ao["box-sizing"],i,aE.positioner),children:(0,mm.jsx)(gU.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,mm.jsx)(eo.Popup,{ref:p,className:aE.popup,...l,children:r})})})})})});var xU,vU,yU,wU=c(()=>{"use strict";xU=a(I(),1);Or();vU=a(C(),1),yU=(0,xU.forwardRef)(function({children:t,...o},n){return(0,vU.jsx)(eo.Trigger,{ref:n,...o,children:t})})});function CU(e){return(0,RU.jsx)(eo.Root,{...e})}var RU,SU=c(()=>{"use strict";Or();RU=a(C(),1)});function _U({children:e,...t}){return(0,EU.jsx)(eo.Provider,{...t,children:e})}var EU,kU=c(()=>{"use strict";Or();EU=a(C(),1)});var bc={};Mt(bc,{Popup:()=>hU,Provider:()=>_U,Root:()=>CU,Trigger:()=>yU});var IU=c(()=>{"use strict";bU();wU();SU();kU()});var Js=c(()=>{"use strict";WF();jF();GF();lU();dU();pU();Cy();uU();IU()});function Ite(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function Pte(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function Tte(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function Ate(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Mte(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Nte(e=PU,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...PU,...t.context}}return e}function Dte(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function Ote(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function Lte(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var TU,PU,AU,MU=c(()=>{"use strict";TU=a(st(),1);PU={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};AU=(0,TU.combineReducers)({routes:Ite,menuItems:Pte,metaMenuItems:Tte,dashboardWidgetTypes:Ate,dashboardDefaultLayout:Mte,dashboardContext:Nte,nudges:Dte,dashboardNotices:Ote,modals:Lte})});var cE={};Mt(cE,{registerDashboardNotice:()=>qte,registerMenuItem:()=>Hte,registerModal:()=>Zte,registerRoute:()=>Vte,registerSiteHubHelpMenuItem:()=>Bte,setDashboardContext:()=>Gte,setDashboardDefaultLayout:()=>Xte,setDashboardWidgetTypes:()=>Wte,setNudges:()=>$te,unregisterDashboardNotice:()=>Yte,unregisterMenuItem:()=>Ute,unregisterModal:()=>Qte,unregisterRoute:()=>Fte,unregisterSiteHubHelpMenuItem:()=>zte,updateDashboardNotice:()=>Kte,updateMenuItem:()=>jte});function Vte(e){return{type:"REGISTER_ROUTE",route:e}}function Fte(e){return{type:"UNREGISTER_ROUTE",path:e}}function Hte(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Bte(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function zte(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Ute(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function jte(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Wte(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Gte(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function $te(e){return{type:"SET_NUDGES",nudges:e}}function qte(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Yte(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Kte(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Xte(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Zte(e){return{type:"REGISTER_MODAL",modal:e}}function Qte(e){return{type:"UNREGISTER_MODAL",id:e}}var NU=c(()=>{"use strict"});function DU(e){let t=new Map,o=[];e.forEach(r=>{t.set(r.id,{id:r.id,to:r.to,icon:r.icon,label:r.label,badge:r.badge,parent_type:r.parent_type,section:r.section,sectionLabel:r.sectionLabel,children:[],callback:r.callback})}),e.forEach(r=>{let i=t.get(r.id);if(i)if(r.parent){let s=t.get(r.parent);s&&(s.children=s.children||[],s.children.push(i))}else o.push(i)});let n=r=>(r.children&&r.children.length>0&&(r.children=r.children.map(n)),r.children&&r.children.length===0&&delete r.children,r);return o.map(n)}var OU=c(()=>{"use strict"});var lE={};Mt(lE,{getCurrentNudge:()=>ioe,getDashboardContext:()=>ooe,getDashboardDefaultLayout:()=>noe,getDashboardNotices:()=>doe,getDashboardWidgetTypes:()=>toe,getMenuItems:()=>eoe,getMetaMenuItems:()=>coe,getModals:()=>poe,getNudgeByType:()=>soe,getNudges:()=>roe,getRoutes:()=>Jte,getSettingsRoute:()=>loe});function Jte(e){return e.routes}function eoe(e){return e.menuItems}function toe(e){return e.dashboardWidgetTypes}function ooe(e){return e.dashboardContext}function noe(e){return e.dashboardDefaultLayout}function roe(e){return e.nudges}function ioe(e){return e.nudges?.[0]??null}function soe(e,t){return e.nudges?.find(n=>n.type===t)??null}function loe(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function doe(e){return e.dashboardNotices}function poe(e){return e.modals}var LU,aoe,coe,VU=c(()=>{"use strict";LU=a(st(),1);OU();aoe=[],coe=(0,LU.createSelector)((e,t)=>DU(e.metaMenuItems).find(({id:r})=>r===t)?.children??aoe,e=>[e.metaMenuItems])});var Py,uoe,moe,Ve,Xn=c(()=>{"use strict";Py=a(st(),1);MU();NU();VU();uoe="spacepress-admin",moe={reducer:AU,actions:cE,selectors:lE},Ve=(0,Py.createReduxStore)(uoe,moe);(0,Py.register)(Ve)});var aj=Ct((y$e,sj)=>{"use strict";sj.exports=window.wp.keycodes});function gE(){let e=document.createElement("div");e.hidden=!0;let t=["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","destructive-hover","error-text","error-soft"];for(let n of t){let r=document.createElement("span"),i=n==="destructive-hover"?"var(--wpds-color-background-interactive-error-strong-active)":`var(--sp-${n})`;r.style.color=`color(from ${i} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function hE(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function cj(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function ss(e,t,o=4.5){let n=cj(hE(e,t)),r=cj(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function lj(e){let t=gE();if(!t){e();return}let o=!1;for(let m of["primary","destructive"]){let g=t[m+"-fg"],h=t[m];((h[3]??1)<1||!ss(g,h)||!ss(g,t[m+"-hover"]))&&(e(m,m+"-foreground"),m==="destructive"&&(o=!0))}let n=o?gE():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=m=>["field","muted","muted-hover"].filter(g=>r.some(h=>{let b=hE(m[g],h);return!ss(m.fg,b)||!ss(m["muted-fg"],b)})),s=i(n),l=m=>r.every(g=>ss(m["muted-fg"],g)),p=r.every(m=>(m[3]??1)===1&&ss(n.fg,m)&&ss(n.ring,m,3));if(p&&(s.length||!l(n))){e("muted-foreground",...s);let m=gE();p=!!m&&l(m)&&!i(m).length}let d=m=>r.every(g=>{let h=n[m+"-text"];return ss(h,g)&&ss(h,hE(n[m+"-soft"],g))}),u=!d("destructive");u&&e("destructive-text","destructive-soft"),(!p||!d("warning")||u&&!d("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var dj=c(()=>{"use strict"});import{HOST_THEME_PRESETS as koe,setHostThemeColorSettings as Ioe}from"@spacepress-admin/admin-toolkit";function yn(){return ea}function uj(e){return e==="light"||e==="dark"?e:void 0}function Toe(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function mj(e,t){bE=e,Ioe(e?koe[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";for(let n of pj){let r=`--sp-admin-${n}`,i=t&&typeof t=="object"&&Object.hasOwn(t,n)?Reflect.get(t,n):void 0;Toe(i)?(o.style.setProperty(r,i),Vy.add(r)):Vy.delete(r)&&o.style.removeProperty(r)}Vy.size&&lj((...n)=>{for(let r of n.length?n:pj){let i=`--sp-admin-${r}`;Vy.delete(i)&&o.style.removeProperty(i)}})}function xE(){let e=new URLSearchParams;return ea&&(e.set("embed","1"),bE&&e.set("theme",bE)),e}function gj(e){if(!ea)return e;let t=new URL(e,window.location.origin);for(let[o,n]of xE())t.searchParams.set(o,n);return`${t.pathname}${t.search}${t.hash}`}function yE(e){let t=new URL(e,window.location.origin);for(let o of Poe)t.searchParams.delete(o);return`${t.pathname}${t.search}${t.hash}`}function vE(e){window.parent!==window&&window.parent.postMessage(e,"*")}function hj(e){ea&&(vE({type:fj?"spacepress:route":"spacepress:ready",route:e}),fj=!0)}function bj(e){ea&&vE({type:"spacepress:title",title:e})}function xj(e){ea&&vE({type:"spacepress:dirty",dirty:e})}function yj(e){ea=e.embed===!0,ea&&(document.documentElement.classList.add("is-embedded"),mj(uj(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=uj(n);i&&mj(i,r)}))}var Poe,pj,ea,bE,Vy,fj,bi=c(()=>{"use strict";dj();Poe=["embed","theme"],pj=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ea=!1,Vy=new Set;fj=!1});function wj(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Aoe(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function Cj(e){let t=wj();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Aoe(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}vj=t}function bm(){return vj??wj()}var vj,xm=c(()=>{"use strict"});function wE(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function _j(e){try{return decodeURIComponent(e)}catch{return e}}function Ej(e,t){let o=wE(_j(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function kj(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=bm();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function ym(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Moe||!t.startsWith("/")||t.startsWith("//")||Rj.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(Noe.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}if(Sj.test(o)||Sj.test(n)||Rj.test(n))return null;let r=wE(n);for(let i of kj())if(Ej(r,i))return null;return t}function Doe(e){let t=new URLSearchParams(e),o=ym(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return ym(r.searchParams.get("return"))}catch{return null}return null}function Ooe(){let e=window.history.state;return!e||typeof e!="object"?null:ym(e[Fy])}function CE(e,t=ad){return!t||yn()?e:{...e&&typeof e=="object"?e:{},[Fy]:t}}function Loe(e=ad){if(!(!e||yn()))try{let t=window.history.state&&typeof window.history.state=="object"?window.history.state:{};if(t[Fy]===e)return;window.history.replaceState({...t,[Fy]:e},"")}catch{}}function Ij(e={}){if(yn()){ad=null;return}let t=ym(e.return_path)??Doe(window.location.search);if(t){ad=t,Loe(t);return}ad=Ooe()}function vc(){return ad}function Pj(e,t){let o=e??"/",n=ym(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=wE(_j(i.pathname));for(let l of kj())if(Ej(s,l))return o;return i.href}catch{return o}}function RE(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),`${t.pathname}${t.search}${t.hash}`):e}var Fy,Moe,Rj,Noe,Sj,ad,vm=c(()=>{"use strict";bi();xm();Fy="spAdminReturnPath",Moe=1024,Rj=/[\\\x00-\x20\x7f]/,Noe=/%(?![0-9a-fA-F]{2})/,Sj=/(?:^|\/)\.\.(?:\/|$)/,ad=null});function ane(e){return ME.add(e),()=>ME.delete(e)}function Wy(){return(0,qj.useSyncExternalStore)(ane,()=>ra)}function Rm(e){ra&&window.parent.postMessage({type:"spacepress:navigate",action:e},ra.origin)}function NE(e){ra&&window.parent.postMessage({type:"spacepress:editor",active:e},ra.origin)}function Yj(e){if(!yn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){ra={origin:o.origin,compact:n.compact};for(let r of ME)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&ra?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),ra=void 0}}var qj,ra,ME,DE=c(()=>{"use strict";qj=a(I(),1);bi();ME=new Set});var qy=Ct((Aqe,eW)=>{"use strict";eW.exports=window.wp.hooks});function Yy(e,t){return e&&typeof e=="object"&&"message"in e&&typeof e.message=="string"?e.message:t}var UE=c(()=>{"use strict"});var ia=Ct((Bqe,rW)=>{"use strict";rW.exports=window.wp.editor});var sW=Ct((zqe,iW)=>{"use strict";iW.exports=window.wp.mediaUtils});var aW=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Pne,viewToQuery as Tne}from"@spacepress-admin/admin-toolkit";function Ane(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function One({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,Ky.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[p,d]=(0,Qn.useState)(e),u=(0,Xy.useRegistry)(),{record:m,hasResolved:g}=(0,_c.useEntityRecord)("root","postType",t),h=(0,Xy.useSelect)(A=>A(_c.store).canUser("create",{kind:"postType",name:t}),[t]),[b,y]=(0,Qn.useState)();(0,Qn.useEffect)(()=>{if(g&&!b){let A=m?.default_view??cW;y({...A,type:"pickerGrid",layout:{}})}},[m?.default_view,g,b]);let f=(0,Qn.useMemo)(()=>b?Tne(b,t):{},[t,b]),v=(0,Qn.useMemo)(()=>({...f,...o}),[f,o]),{isLoading:x,fields:S}=s({postType:t}),{records:w,totalItems:R,totalPages:_,hasResolved:E}=Nne("postType",t,v,{enabled:g&&!!b}),P=(0,Qn.useMemo)(()=>[{id:"select",label:(0,Ky.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(p.length===0)return;let A={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:p,per_page:p.length,page:1},z=await u.resolveSelect(_c.store).getEntityRecords("postType",t,A),k=r?z:z?.[0];k&&n(k)},supportsBulk:!!r}],[r,n,u,p,t,o]),M=(0,Qn.useCallback)(A=>{g&&y(A)},[y,g]);return(0,sa.jsxs)(sa.Fragment,{children:[h&&m&&"import_handler"in m&&(0,sa.jsx)(lW.DropZone,{onFilesDrop:A=>{let N=A,z=o?.media_type;if(z){let k=Array.isArray(z)?z:z.split(",");N=A.filter(T=>k.some(O=>T.type===O||T.type.startsWith(O.replace("*",""))))}N.length>0&&typeof m.import_handler=="string"&&import(m.import_handler).then(k=>{Ane(k)&&k.default(u,N)}).catch(k=>{console.error("Error loading import handler:",k)})},label:(0,Ky.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,sa.jsx)(l,{data:w??[],fields:S,view:b??cW,actions:P,defaultLayouts:{pickerGrid:{}},onChangeView:M,isLoading:!g||!E||x,paginationInfo:{totalItems:R??0,totalPages:_??0},selection:p,onChangeSelection:d,getItemId:Dne,itemListLabel:i})]})}var Qn,_c,Ky,lW,Xy,sa,Mne,Nne,Dne,cW,Lne,dW,pW=c(()=>{"use strict";Qn=a(I(),1),_c=a(Vo(),1),Ky=a(Ye(),1),lW=a(so(),1),Xy=a(st(),1);aW();sa=a(C(),1);Mne=Pne(_c.privateApis),Nne=Mne.useEntityRecordsWithPermissions,Dne=e=>e.id.toString(),cW={type:"pickerGrid",page:1,search:""};Lne=(0,Qn.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,sa.jsx)(One,{...n,usePostFields:e,DataViewsPicker:t})}}}),dW=Lne});var uW=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function WE({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,Zy.useState)(!1),l=(0,bW.useRegistry)(),p=(0,Zy.useMemo)(()=>r?Array.isArray(r)?r.map(d=>d.toString()):[r.toString()]:[],[r]);return(0,xi.jsxs)(xi.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,xi.jsx)(pd.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,_m.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,xi.jsx)(pd.FormFileUpload,{accept:o?o.map(d=>`${d}/*`).join(","):"*",onChange:d=>{let u=d.target.files;if(u){let m=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:g})=>g(l,m)).catch(g=>{let h=g instanceof Error&&g.message?g.message:(0,_m.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(xW.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:d})=>(0,xi.jsx)(pd.Button,{icon:SS,onClick:d,children:(0,_m.__)("Upload","spacepress-admin")})}),children:(0,xi.jsx)(fW.Suspense,{fallback:null,children:(0,xi.jsx)(dW,{currentSelection:p,onSelect:d=>{t(Array.isArray(d)?d.map(mW):mW(d)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,_m.__)("Media list","spacepress-admin")})})})]})}var fW,gW,pd,Zy,hW,_m,bW,xW,xi,Vne,mW,Qy=c(()=>{"use strict";fW=a(I(),1),gW=a(qy(),1),pd=a(so(),1),Zy=a(Ne(),1),hW=a(sW(),1),_m=a(Ye(),1);lt();bW=a(st(),1),xW=a(gy(),1);pW();uW();xi=a(C(),1),Vne=e=>({...(0,hW.transformAttachment)(e),type:e.media_type}),mW=e=>Vne(e);(0,gW.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>WE,10)});import{useEntityValidity as Fne}from"@spacepress-admin/admin-toolkit";import{useParams as yW}from"@wordpress/route";function Hne(){let e=yW({from:"/collections/$collection/$slug",shouldThrow:!1}),t=yW({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,ud.useSelect)(i=>{let s=i(Em.store),l=s.getCurrentPostId(),p=s.getCurrentPostType();return{postId:l,postType:p,creating:!!l&&p===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,Ec.jsx)(yi.Suspense,{fallback:null,children:(0,Ec.jsx)(zne,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function Bne({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:p,allowed:d,bootstrap:u,collectionSpec:m,defaults:g,fromNative:h,toNative:b,useLoad:y,object:f,map:v}=r,[x]=(0,yi.useState)(()=>new i),{setIsEntityValid:S}=Fne(),{lockPostSaving:w,unlockPostSaving:R,lockPostAutosaving:_,unlockPostAutosaving:E}=(0,ud.useDispatch)(Em.store),P=y(()=>m(e),[e]),{base:M,edited:A,pending:N}=(0,ud.useSelect)(B=>{let V=B(GE.store);return{base:V.getEntityRecord("postType",t,o),edited:V.getEditedEntityRecord("postType",t,o),pending:V.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:z}=(0,ud.useDispatch)(GE.store),{record:k,values:T,omit:O}=(0,yi.useMemo)(()=>{let B=M&&A&&{...A,meta:{...v(f(M).meta??{}),...v(f(A).meta??{})}},V=P.kind==="ready"&&B?h(P.value,B):void 0;if(!n&&P.kind==="ready"&&V){let{role:Q}=u(),q=g(P.value.columns,L=>d(L.create,Q)),oe=h(P.value,N??{});for(let[L,Y]of Object.entries(q))V[L]==null&&!(L in oe)&&(V[L]=Y)}let H=P.kind==="ready"?[P.value.primaryKey,P.value.title??"",P.value.content??"",P.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:H}},[P,M,A,N,n,d,u,g,h,v,f]),F=l(P.kind==="ready"&&T?{fields:P.value.columns,values:T,objects:x,omit:O,editing:n}:void 0),Z=F.valid;return(0,yi.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return S(Z),Z||(w(B),_(B)),()=>{R(B),E(B),S(!0)}},[Z,e,o,S,w,R,_,E]),k?(0,Ec.jsx)(Em.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:P.kind!=="ready"?(0,Ec.jsx)(p,{state:P}):(0,Ec.jsx)(s,{fields:P.value.columns,editing:n,values:T??{},objects:x,jsonDrafts:F,omit:O,onChange:(B,V)=>{let H=b(P.value,{[B]:V});z("postType",t,o,{...H,...H.meta?{meta:{...v(f(N??{}).meta??{}),...f(H.meta??{})}}:{}})}})}):null}var yi,vW,Em,ud,GE,Ec,zne,wW=c(()=>{"use strict";yi=a(I(),1),vW=a(N_(),1),Em=a(ia(),1),ud=a(st(),1),GE=a(Vo(),1),Ec=a(C(),1);zne=(0,yi.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,Ec.jsx)(Bne,{...o,collection:n,schemaMod:e})}}});(0,vW.registerPlugin)("spacepress-admin-content-fields",{render:Hne})});import{unlock as Une}from"@spacepress-admin/admin-toolkit";var CW,RW=c(()=>{"use strict";CW=a(qy(),1);(0,CW.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=Une(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});function Wne(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor");for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),n.append(i)}return n}function Jy(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function SW(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return Wne(e,o);if(!jne.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Jy(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let p=o.getAttribute(l);p&&r.setAttribute(l,p)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=SW(e,s);l&&r.append(l)}return r}function Gne(e,t){let o=t.querySelectorAll("h1[data-sp-title]");if(o.length!==1)return;let n=o[0],r=e.ownerDocument.createRange();r.selectNodeContents(t),r.setStartAfter(n);let i=e.ownerDocument.createElement("div");i.dataset.spLayout="middle",e.dataset.spPostLayout="",i.style.display="contents",i.inert=!0,i.append(r.extractContents()),n.remove(),t.after(i);let s=null,l=[];function p(){if(s)for(let g of l)s.classList.contains(g)||s.classList.add(g)}let d=new MutationObserver(p);function u(){if(s?.isConnected&&i.isConnected)return;let g=e.querySelector(".editor-visual-editor__post-title-wrapper > h1");g&&(s!==g&&(d.disconnect(),s?.classList.remove(...l),s=g,l=Array.from(n.classList).filter(h=>!g.classList.contains(h)),p(),d.observe(g,{attributeFilter:["class"]})),g.parentElement?.after(i))}let m=new MutationObserver(u);return m.observe(e,{childList:!0,subtree:!0}),u(),{middle:i,dispose(){m.disconnect(),d.disconnect(),s?.classList.remove(...l),delete e.dataset.spPostLayout,i.remove()}}}function $ne(e,t){let o=[];for(let n of e){let r=new Set;for(let i of n.querySelectorAll("[data-sp-image-field]")){let s=i.dataset.spImageField;if(!s||!Object.hasOwn(t,s))continue;let l=i.ownerDocument.createElement("span");l.style.display="contents",i.replaceWith(l),o.push({target:l,field:s,kind:t[s],original:{src:i.getAttribute("src"),alt:i.getAttribute("alt")??"",className:i.className}});for(let p=l;p&&(r.add(p),p!==n);p=p.parentElement);}r.size&&(n.inert=!1);for(let i of r)for(let s of i.children)r.has(s)||s.setAttribute("inert","")}return o}function qne(e,t,o,n){let r=e.ownerDocument,i=r.createElement("template");i.innerHTML=t;let s=i.content.querySelectorAll("[data-sp-page-slot]");if(s.length!==1)return;let l=[],p=[],d=new Set(["spacepress-app"]);for(let y=s[0];y;y=y.parentElement){y!==s[0]&&y.classList.forEach(f=>d.add(f));for(let f=y.previousSibling;f;f=f.previousSibling)l.unshift(f);for(let f=y.nextSibling;f;f=f.nextSibling)p.push(f)}let u=Array.from(d).filter(y=>!e.classList.contains(y));if(e.classList.add(...u),o)return()=>e.classList.remove(...u);let m=(y,f)=>{let v=r.createElement("div");v.dataset.spLayout=f,v.inert=!0,v.style.display="contents";for(let x of y){let S=SW(r,x);S&&v.append(S)}return v},g=m(l,"before"),h=m(p,"after");e.prepend(g),e.append(h);let b=Gne(e,g);return n&&n.mount($ne(b?[g,b.middle,h]:[g,h],n.fields)),()=>{b?.dispose(),g.remove(),h.remove(),e.classList.remove(...u)}}function ev(e,t,o,n=!1,r){let i=$E(e,o);return i?.render(t,n,r),i?.dispose}function $E(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(g,h=!1,b){i=()=>{n?.(),n=g?qne(e,g,h,b):void 0},r||i()}function l(){--r===0&&i?.()}let p=o.createElement("style");p.textContent=`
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
			outline: 1px dashed currentColor;
			outline-offset: 3px;
		}
	`,o.head.append(p);let d=t.map(g=>{let h=o.createElement("link");return h.rel="stylesheet",h.href=g,h.onload=h.onerror=l,o.head.append(h),h});function u(){n?.(),p.remove();for(let g of d)g.onload=g.onerror=null,g.remove()}function m(g,h){return g===e&&h.length===t.length&&h.every((b,y)=>b===t[y])}return{matches:m,render:s,dispose:u}}function tv(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(p);function p(){let d=s?.querySelector("body.editor-styles-wrapper");d&&(l.disconnect(),n=o(d))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),p()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var jne,ov=c(()=>{"use strict";jne=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "))});function YE(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function km(e){return YE(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Yne(e){return YE(e)?km({...km(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function EW({postType:e,postId:t,slot:o,interact:n}){let r=(0,sv.useRegistry)(),{field:i,kind:s,target:l,original:p}=o,{value:d,attachment:u,writable:m,loaded:g}=(0,sv.useSelect)(f=>{let v=f(nv.store),x=v.getEntityRecord("postType",e,t),S=v.getEntityRecordEdits("postType",e,t)?.meta,w=x&&"meta"in x&&YE(x.meta)?x.meta:void 0,R=S&&Object.hasOwn(S,i)?S[i]:w?.[i],_=s==="media"&&typeof R=="number"&&R>0?v.getEntityRecord("postType","attachment",R):null;return{loaded:!!w,value:R,attachment:_,writable:!!w&&Object.hasOwn(w,i)&&v.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=g?s==="media"?Yne(u):km(d):km(p),b=Jy(h.src),y=b&&(0,iv.jsx)("img",{className:p.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!m||n?(0,qE.createPortal)(y,l):(0,iv.jsx)(WE,{allowedTypes:["image"],render:({open:f})=>(0,qE.createPortal)((0,iv.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:f,"aria-label":b?(0,rv.__)("Replace image","spacepress-admin"):(0,rv.__)("Add image","spacepress-admin"),children:y||(0,rv.__)("Add image","spacepress-admin")}),l),onSelect:f=>{let v=Array.isArray(f)?f[0]:f;if(!v||v.media_type!=="image"||!Jy(v.url))return;let x=r.select(_W.store),S=r.select(nv.store);if(!l.isConnected||x.getCurrentPostType()!==e||String(x.getCurrentPostId())!==t||S.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=S.getEntityRecordEdits("postType",e,t)?.meta,{width:R,height:_}=km(v.media_details),E=s==="media"?v.id:{src:v.url,alt:v.alt??"",...typeof R=="number"&&{width:R},...typeof _=="number"&&{height:_}};r.dispatch(nv.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:E}})}})}var qE,sv,nv,_W,rv,iv,kW=c(()=>{"use strict";qE=a(Ne(),1),sv=a(st(),1),nv=a(Vo(),1),_W=a(ia(),1),rv=a(Ye(),1);Qy();ov();iv=a(C(),1)});var md=Ct((oYe,IW)=>{"use strict";IW.exports=window.wp.blockEditor});import{speak as AW}from"@wordpress/a11y";function KE(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function PW(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(d=>d&&e.areInnerBlocksControlled(d)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!KE(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),p=i>l?i-1:i;return p===l?null:{root:r,marker:i,index:p}}function Kne({target:e,source:t,position:o,finish:n}){let r=(0,xr.useSelect)(vi.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:p}=(0,xr.useDispatch)(vi.store),{setIsInserterOpened:d}=(0,xr.useDispatch)(av.store),u=(0,xr.useSelect)(y=>PW(y(vi.store),e,t,o),[e,t,o]);if(!u)return null;function m(){let y=PW(r,e,t,o);y&&(n(),t?(l([t],r.getBlockRootClientId(t),y.root,y.index),p(t),AW((0,Do.__)("Block moved.","spacepress-admin"))):d({rootClientId:y.root,insertionIndex:y.index}))}let g=()=>void s(u.root,u.marker),h=()=>void i(),b={before:t?(0,Do.__)("Move before","spacepress-admin"):(0,Do.__)("Insert before","spacepress-admin"),inside:t?(0,Do.__)("Move inside","spacepress-admin"):(0,Do.__)("Insert inside","spacepress-admin"),after:t?(0,Do.__)("Move after","spacepress-admin"):(0,Do.__)("Insert after","spacepress-admin")};return(0,qo.jsx)(Br.MenuItem,{icon:{before:iR,inside:FR,after:eR}[o],onFocus:g,onBlur:h,onMouseEnter:g,onMouseLeave:h,onClick:m,children:b[o]})}function TW({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,xr.useDispatch)(vi.store),i=(0,xr.useSelect)(p=>p(vi.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,fd.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,qo.jsxs)(Br.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Do.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,qo.jsx)(vi.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function MW(){let[e,t]=(0,fd.useState)(null),[o,n]=(0,fd.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,xr.useDispatch)(vi.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,xr.useDispatch)(av.store),p=(0,xr.useSelect)(v=>v(av.store).isInserterOpened(),[]),{target:d,parent:u,children:m,canMove:g,validSource:h}=(0,xr.useSelect)(v=>{let x=v(vi.store),S=x.getSelectedBlockClientId(),w=_=>x.getBlockEditingMode(_)!=="disabled",R=S&&w(S)?S:null;return{target:R,parent:R&&x.getBlockParents(R,!0).find(w),children:R&&o&&!x.areInnerBlocksControlled(R)?x.getBlockOrder(R):null,canMove:o&&R&&KE(x,R),validSource:!e||KE(x,e)}},[e,o]);(0,fd.useEffect)(()=>{h?e&&d&&d!==e&&n(!0):t(null)},[e,d,h]);function b(){i(),n(!1)}function y(){t(null),b()}function f(v){b(),r(v)}return(0,qo.jsx)(Br.DropdownMenu,{label:e?(0,Do.__)("Place block","spacepress-admin"):(0,Do.__)("Block placement","spacepress-admin"),text:e?(0,Do.__)("Place","spacepress-admin"):void 0,icon:Ax,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:v=>{if(!v)return b();p&&l(!1),n(!0)},children:()=>(0,qo.jsxs)(qo.Fragment,{children:[d&&d!==e&&(0,qo.jsxs)(Br.MenuGroup,{children:[["before","inside","after"].map(v=>(0,qo.jsx)(Kne,{target:d,source:e,position:v,finish:y},v)),!e&&g&&(0,qo.jsx)(Br.MenuItem,{icon:Ax,info:(0,Do.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(d),AW((0,Do.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Do.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,qo.jsx)(Br.MenuItem,{onClick:()=>{y(),r(e)},children:(0,Do.__)("Cancel move","spacepress-admin")}),(0,qo.jsxs)(Br.MenuGroup,{label:(0,Do.__)("Select","spacepress-admin"),children:[u&&(0,qo.jsx)(TW,{id:u,choose:f}),m?.map((v,x)=>(0,qo.jsx)(TW,{id:v,index:x,choose:f},v)),(0,qo.jsx)(Br.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Do.__)("Open List View","spacepress-admin")})]})]})})}var fd,vi,Br,xr,av,Do,qo,NW=c(()=>{"use strict";fd=a(I(),1),vi=a(md(),1),Br=a(so(),1),xr=a(st(),1),av=a(ia(),1),Do=a(Ye(),1);lt();qo=a(C(),1)});var cv=Ct((sYe,DW)=>{"use strict";DW.exports=window.wp.blocks});function Xne(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function OW({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,gd.useState)(null),[s,l]=(0,gd.useState)(null),p=(0,hd.useSelect)(lv.store),{selectBlock:d,duplicateBlocks:u,mergeBlocks:m}=(0,hd.useDispatch)(lv.store),{setIsListViewOpened:g}=(0,hd.useDispatch)(XE.store),{order:h,current:b,multiple:y,canDuplicate:f,listOpen:v}=(0,hd.useSelect)(w=>{let R=w(lv.store),_=R.getBlockOrder(),E=R.getSelectedBlockClientId(),M=[E&&R.getBlockHierarchyRootClientId(E),s,_[o??0],_[0]].find(N=>N!=null&&_.includes(N)),A=M&&R.getBlockName(M);return{order:_,current:M,multiple:R.hasMultiSelection(),canDuplicate:A&&R.getBlockEditingMode(M)==="default"&&(0,dv.hasBlockSupport)(A,"multiple",!0)&&R.canInsertBlockType(A,""),listOpen:w(XE.store).isListViewOpened()}},[s,o]),x=(r??t)&&!y;if((0,gd.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,gd.useLayoutEffect)(()=>{if(!x||!b)return;let w=e.ownerDocument,R=w.createElement("style"),_='[data-block="'+CSS.escape(b)+'"]';R.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			[data-sp-layout],
			.is-root-container:has(> ${_}) > [data-block]:not(${_}) { display: none !important }
			.is-root-container > ${_} { margin-block: 0 !important }
		`,t&&(R.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${_} ),
				.is-root-container:has(> ${_}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${_} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${_}) { min-height: 100dvh; align-content: center }
				.is-root-container > ${_} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),w.head.append(R);let E=P=>{if(P.defaultPrevented||P.isComposing||P.key!=="Backspace"&&P.key!=="Delete")return;let M=P.key==="Backspace",A=M?-1:1;if(!p.getAdjacentBlockClientId(b,A))return;let N=Xne(w,M);if(!N||N!==b&&p.getBlockRootClientId(N)!==b)return;let z=N!==b&&p.getAdjacentBlockClientId(N,A);if(z&&M)return;P.preventDefault();let k=p.getBlockName(N);z&&k&&p.canRemoveBlock(N)&&p.canRemoveBlock(z)&&(0,dv.getBlockType)(k)?.merge&&m(N,z)};return e.addEventListener("keydown",E,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",E,!0),R.remove(),e.querySelector(".is-root-container > "+_)?.scrollIntoView({block:"center"})}},[e,b,x,t,p,m]),!b||h.length<2&&!x&&!t)return null;let S=h.indexOf(b);return(0,yr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,yr.jsx)(ht,{variant:"minimal",tone:"neutral",icon:OR,label:t?(0,wi.__)("Focus slide","spacepress-admin"):(0,wi.__)("Focus section","spacepress-admin"),"aria-pressed":x,disabled:y,onClick:()=>i(!x)}),x&&(0,yr.jsxs)(yr.Fragment,{children:[(0,yr.jsx)(ht,{variant:"minimal",tone:"neutral",icon:ou,label:t?(0,wi.__)("Previous slide","spacepress-admin"):(0,wi.__)("Previous section","spacepress-admin"),disabled:S===0,onClick:()=>void d(h[S-1],null)}),(0,yr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,wi.__)("Toggle List View","spacepress-admin"),"aria-pressed":v,onClick:()=>void g(!v),children:(0,yr.jsxs)("span",{"aria-live":"polite",children:[S+1," / ",h.length]})}),(0,yr.jsx)(ht,{variant:"minimal",tone:"neutral",icon:ru,label:t?(0,wi.__)("Next slide","spacepress-admin"):(0,wi.__)("Next section","spacepress-admin"),disabled:S===h.length-1,onClick:()=>void d(h[S+1],null)}),n&&f&&(0,yr.jsx)(ht,{variant:"minimal",tone:"neutral",icon:sS,label:t?(0,wi.__)("Duplicate slide","spacepress-admin"):(0,wi.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([b])})]})]})}var gd,lv,dv,hd,XE,wi,yr,LW=c(()=>{"use strict";gd=a(I(),1),lv=a(md(),1),dv=a(cv(),1),hd=a(st(),1),XE=a(ia(),1),wi=a(Ye(),1);lt();_t();yr=a(C(),1)});function VW(e,t,o,n){let[r,i]=(0,kc.useState)("design"),[s,l]=(0,kc.useState)(!1);(0,kc.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let p=s?"interact":r;function d(u){u!=="interact"&&i(u),l(u==="interact")}return(0,kc.useLayoutEffect)(()=>{if(!(!e||n))return e.dataset.spEditorMode=p,()=>{delete e.dataset.spEditorMode}},[e,n,p]),{mode:p,choose:d,exit:()=>l(!1)}}function FW({mode:e,choose:t}){let o={content:{icon:CS,title:(0,ls.__)("Content","spacepress-admin"),info:(0,ls.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:qi,title:(0,ls.__)("Design","spacepress-admin"),info:(0,ls.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:rS,title:(0,ls.__)("Interact","spacepress-admin"),info:(0,ls.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,bd.jsx)(aa.DropdownMenu,{label:(0,ls.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:Yi,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,bd.jsx)(aa.MenuGroup,{children:["content","design","interact"].map(r=>(0,bd.jsx)(aa.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function HW({body:e,exit:t}){return(0,kc.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,bd.jsx)("div",{className:"spacepress-interact-exit",children:(0,bd.jsx)(aa.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ls.__)("Back to editing","spacepress-admin")})})}var kc,aa,ls,bd,ZE=c(()=>{"use strict";kc=a(I(),1),aa=a(so(),1),ls=a(Ye(),1);lt();bd=a(C(),1)});function QE(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function jW(e,t){return t.isValid&&QE(e,t.clientId)&&(0,On.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>jW(e,o))}function BW(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>QE(e,i)))return{};let n=new Set(t.filter(i=>(0,On.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,On.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&jW(e,s)&&e.getBlockParents(i).every(l=>QE(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function zW(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,On.createBlock)(e,n)}function WW(e){let[t,o]=(0,Ic.useState)(!1),[n]=(0,Ic.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Ro.jsxs)(Ro.Fragment,{children:[(0,Ro.jsx)(ht,{variant:"minimal",tone:"neutral",icon:Fl,label:(0,ds.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Ro.jsx)(Zne,{names:n,...e,close:()=>o(!1)})]}):null}function Zne({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,Ic.useState)(""),[s,l]=(0,Ic.useState)(),p=(0,Im.useSelect)(xd.store),{insertBlocks:d}=(0,Im.useDispatch)(xd.store),u=(0,Im.useSelect)(f=>BW(f(xd.store),e),[e]),m=Object.entries(u).flatMap(([f,v])=>{let x=(0,On.getBlockType)(f);if(!x)return[];let S=v&&(On.getBlockLabel??On.__experimentalGetBlockLabel)(x,v.attributes,"list-view"),w=x.title;return[w,S].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:f,title:w,label:S,block:v}]:[]}),g=m.find(f=>f.name===s)??m[0],h=(0,Ic.useMemo)(()=>g&&zW(g.name,g.block),[g?.name,g?.block]),b=(0,UW.useRefEffect)(f=>tv(f,".block-editor-block-preview__content iframe",v=>ev(v,t,o,!0)),[t,o]);function y(){let f=BW(p,e);if(!g||!Object.hasOwn(f,g.name))return;let{index:v,rootClientId:x}=p.getBlockInsertionPoint(),S=zW(g.name,f[g.name]);n(),d([(0,On.cloneSanitizedBlock)(S)],v,x,!0,null)}return(0,Ro.jsx)(yd.Modal,{title:(0,ds.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Ro.jsxs)("div",{className:"spacepress-components",children:[(0,Ro.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Ro.jsx)(yd.SearchControl,{label:(0,ds.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Ro.jsx)("div",{className:"spacepress-components__list",children:m.map(({name:f,title:v,label:x})=>(0,Ro.jsxs)("button",{type:"button","aria-pressed":g.name===f,onClick:()=>l(f),children:[v,x&&x!==v&&(0,Ro.jsx)("span",{children:x})]},f))})]}),h?(0,Ro.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Ro.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Ro.jsx)(xd.BlockPreview,{blocks:h},g.name)}),(0,Ro.jsx)(yd.Button,{variant:"primary",onClick:y,children:(0,ds.sprintf)((0,ds.__)("Insert %s","spacepress-admin"),g.title)})]}):(0,Ro.jsx)("p",{role:"status",children:r?(0,ds.__)("No matching components.","spacepress-admin"):(0,ds.__)("No components can be inserted here.","spacepress-admin")})]})})}var Ic,xd,On,UW,yd,Im,ds,Ro,GW=c(()=>{"use strict";Ic=a(I(),1),xd=a(md(),1),On=a(cv(),1),UW=a($a(),1);ov();yd=a(so(),1),Im=a(st(),1),ds=a(Ye(),1);lt();_t();Ro=a(C(),1)});import{unlock as Qne}from"@spacepress-admin/admin-toolkit";function qW({postId:e,current:t}){return(0,zr.jsx)(Ri.DropdownMenu,{icon:_R,label:(0,Ci.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,zr.jsx)(Ri.MenuGroup,{label:(0,Ci.sprintf)((0,Ci.__)("Current build %s","spacepress-admin"),t),children:(0,zr.jsx)(Jne,{postId:e,onClose:o})})})}function Jne({postId:e,onClose:t}){let[o,n]=(0,Pm.useState)(null),[r,i]=(0,Pm.useState)(!1),s=(0,pv.useSelect)(p=>{let d=p(JE.store).getEditorSettings();return"disableVisualRevisions"in d&&!!d.disableVisualRevisions},[]),{setCurrentRevisionId:l}=Qne((0,pv.useDispatch)(JE.store));return(0,Pm.useEffect)(()=>{let p=new AbortController;return(0,$W.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:p.signal}).then(d=>{p.signal.aborted||(Array.isArray(d)?n(d):i(!0))}).catch(()=>{p.signal.aborted||i(!0)}),()=>p.abort()},[e]),r?(0,zr.jsx)(Ri.MenuItem,{disabled:!0,children:(0,Ci.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,zr.jsx)(zr.Fragment,{children:o.map(p=>(0,zr.jsx)(Ri.MenuItem,{disabled:s,info:p.versionId?(0,Ci.sprintf)((0,Ci.__)("Build %s","spacepress-admin"),p.versionId):(0,Ci.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(p.id)},children:new Date(p.date).toLocaleString()},p.id))}):(0,zr.jsx)(Ri.MenuItem,{disabled:!0,children:(0,Ci.__)("No saved revisions yet.","spacepress-admin")}):(0,zr.jsx)(Ri.Spinner,{})}var Pm,$W,Ri,pv,JE,Ci,zr,YW=c(()=>{"use strict";Pm=a(I(),1),$W=a(Td(),1),Ri=a(so(),1),pv=a(st(),1),JE=a(ia(),1),Ci=a(Ye(),1);lt();zr=a(C(),1)});function XW({postId:e,postType:t}){let[o,n]=(0,Pc.useState)(!1);return t!=="page"?null:(0,Oo.jsxs)(Oo.Fragment,{children:[(0,Oo.jsx)(ht,{variant:"minimal",tone:"neutral",icon:PR,label:(0,vr.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Oo.jsx)(ere,{postId:e,close:()=>n(!1)},e)]})}function ere({postId:e,close:t}){let[o,n]=(0,Pc.useState)(""),[r,i]=(0,Pc.useState)(""),[s,l]=(0,Pc.useState)(!1),[p,d]=(0,Pc.useState)(""),[u,m]=(0,Pc.useState)("");async function g(){if(!(s||!o.trim())){l(!0),d("");try{let h=await(0,KW.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});m(h.edit)}catch(h){d(Yy(h,(0,vr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Oo.jsx)(Si.Modal,{title:u?(0,vr.__)("Draft created","spacepress-admin"):(0,vr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,Oo.jsxs)(Oo.Fragment,{children:[(0,Oo.jsx)("p",{children:(0,vr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Oo.jsx)(Si.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,vr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Oo.jsxs)("form",{onSubmit:h=>{h.preventDefault(),g()},children:[(0,Oo.jsx)("p",{children:(0,vr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),p&&(0,Oo.jsx)(Si.Notice,{status:"error",isDismissible:!1,children:p}),(0,Oo.jsx)(Si.TextControl,{label:(0,vr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Oo.jsx)(Si.TextControl,{label:(0,vr.__)("Slug","spacepress-admin"),disabled:s,help:(0,vr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Oo.jsx)(Si.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,vr.__)("Create draft","spacepress-admin")})]})})}var Pc,KW,Si,vr,Oo,ZW=c(()=>{"use strict";Pc=a(I(),1),KW=a(Td(),1),Si=a(so(),1);lt();vr=a(Ye(),1);_t();UE();Oo=a(C(),1)});function tG(e,t,o,n){let r=new MutationObserver(i);function i(){let p=t();if(p){for(let d of e.querySelectorAll(".sp-inline-block .components-spinner"))if(p.contains(d)||d.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(p),p.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function QW(e,t){return tG(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function oG(e,t,o){let n=(0,vd.useSelect)(k=>k(Ve).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Yo.useState)(null),[l,p]=(0,Yo.useState)(null),[d,u]=(0,Yo.useState)(!0),[m,g]=(0,Yo.useState)(null),h=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:y}=(0,vd.useSelect)(k=>{let T=h&&k(eG.store).getEntityRecord("postType",e,t);return{status:T&&"status"in T?T.status:void 0,slug:T&&"slug"in T?T.slug:void 0}},[h,e,t]),f=h&&m?.postId===t&&m.postType===e?m:null,v=(0,Yo.useMemo)(()=>f?.styles.length?f.styles:r?.styles??tre,[f,r]);(0,Yo.useEffect)(()=>{if(!h)return;let k=new AbortController;return(0,JW.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:k.signal}).then(T=>{k.signal.aborted||g(T)}).catch(()=>{k.signal.aborted||g({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>k.abort()},[t,e,h,b,y]);let x=(0,Yo.useRef)(null),S=(0,vd.useSelect)(k=>{if(r?.block==null||x.current===r)return null;let T=k(fv.store);return T.getCurrentPostType()!==e||String(T.getCurrentPostId())!==t?null:k(ek.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:w}=(0,vd.useDispatch)(ek.store),[R,_]=(0,Yo.useState)([]),E=(0,Yo.useRef)(void 0);(0,Yo.useLayoutEffect)(()=>{if(_([]),!i||!d||!f&&!r){E.current?.dispose(),E.current=void 0;return}E.current?.matches(i,v)||(E.current?.dispose(),E.current=$E(i,v)),E.current?.render(f?.layout,!1,f?.imageFields?{fields:f.imageFields,mount:_}:void 0)},[i,r,f,d,v]);let P=(0,Yo.useRef)(null),M=(0,Yo.useRef)(null),A=(0,uv.useRefEffect)(k=>()=>{E.current?.dispose(),E.current=void 0;let O=Array.from(k.querySelectorAll(".is-root-container > [data-block]")).findIndex(F=>F.matches(".is-selected, .has-child-selected"));M.current=O<0?null:O},[]),N=(0,uv.useRefEffect)(k=>{if(!(!f&&!r))return tv(k,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',T=>{let O=d?ev(T,f?.layout,v):void 0,F=M.current??r?.block??null;P.current=F;let Z=F===null?void 0:QW(T,F);return()=>{Z?.(),O?.()}})},[d,r,f,v]),z=(0,uv.useRefEffect)(k=>{let T=P.current;if(T!=null)return P.current=null,QW(k,T);if(r?.block==null||x.current===r)return;let O=()=>{x.current=r};return tG(k,()=>f&&S?k.querySelector('[data-block="'+S+'"]'):null,F=>{F.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&p(r),O(),S&&w(S,null)},O)},[r,f,S,w]);return{page:r,site:f,pageStyles:v,images:R,body:i,setBody:s,deck:l===r,styleRef:A,focusRef:z,revisionsRef:N,styled:d,setStyled:u}}function nG({page:e,site:t,pageStyles:o,styled:n,setStyled:r,body:i,deck:s,canvas:l,children:p}){function d(){if(yn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(vc()??"/")}}return(0,vn.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,mv.__)("Page editing","spacepress-admin"),children:[e?(0,vn.jsx)(ht,{variant:"minimal",tone:"neutral",icon:Kp,label:(0,mv.__)("Back to page","spacepress-admin"),onClick:d}):p,i&&(0,vn.jsx)(FW,{...l}),t?.layout||o.length?(0,vn.jsx)(ht,{variant:"minimal",tone:"neutral",icon:tc,label:(0,mv.__)("Use page styles","spacepress-admin"),"aria-pressed":n,onClick:()=>r(!n)}):null,e&&i&&(0,vn.jsx)(OW,{body:i,deck:s,initial:e.block,design:l.mode==="design"},e.postId),l.mode==="design"&&(0,vn.jsxs)(vn.Fragment,{children:[i&&(0,vn.jsx)(WW,{layout:t?.layout,styles:o}),(0,vn.jsx)(MW,{})]}),t?.canCopyPage&&(0,vn.jsx)(XW,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,vn.jsx)(qW,{postId:t.postId,current:t.versionId},t.postId),e?.history&&(0,vn.jsx)(fv.PostLastRevision,{})]})}var Yo,JW,fv,ek,vd,eG,uv,mv,vn,tre,rG=c(()=>{"use strict";Yo=a(I(),1),JW=a(Td(),1);ov();NW();LW();ZE();GW();YW();ZW();_t();lt();fv=a(ia(),1),ek=a(md(),1),vd=a(st(),1),eG=a(Vo(),1),uv=a($a(),1),mv=a(Ye(),1);Xn();bi();vm();vn=a(C(),1);tre=[]});var iG=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='bd8686de8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","bd8686de8c"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
  width: 100%;
  height: 100%;
  position: relative;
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
`)),document.head.appendChild(e)}});import{useNavigate as ore,privateApis as nre}from"@wordpress/route";import{unlock as rre,useRouter as ire}from"@spacepress-admin/admin-toolkit";function sG(e,t,o){let n=ore(),r=ire(),i=sre(),s=(0,ca.useRef)(t?null:e??null);(0,ca.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,ca.useCallback)(u=>{n({to:o(u.postType,u.postId)})},[n,o]),p=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),d=i&&p;return(0,ca.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:d?r.history.back:void 0}),[l,d,r.history.back])}var ca,sre,aG=c(()=>{"use strict";ca=a(I(),1),{useCanGoBack:sre}=rre(nre)});var lG=Ct((HYe,cG)=>{"use strict";cG.exports=window.wp.preferences});function are(){let e=(0,pG.useSelect)(t=>t(uG.store).get("core","showIconLabels"),[]);(0,dG.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var dG,pG,uG,mG,fG=c(()=>{"use strict";dG=a(I(),1),pG=a(st(),1),uG=a(lG(),1);mG=are});import{useNavigate as cre}from"@wordpress/route";function bG(e,t,o){let n=cre(),r=(0,gv.useRef)(null),i=(0,gG.useSelect)(s=>{let l=s(hG.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,gv.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var gv,gG,hG,xG=c(()=>{"use strict";gv=a(I(),1),gG=a(st(),1),hG=a(Vo(),1)});import{useNavigate as lre,useLinkProps as dre}from"@wordpress/route";import{unlock as pre,SiteIconBackButton as ure}from"@spacepress-admin/admin-toolkit";function yG(){let{permalink:e,label:t}=(0,Tm.useSelect)(n=>{let r=n(ps.store),i=r.getCurrentPostType(),s=i?n(vG.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Kt.jsx)(ps.PluginMoreMenuItem,{icon:NR,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,wd.__)("View post","spacepress-admin")}):null}function bre({to:e}){let t=Wy(),o=(0,la.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,wr.useEffect)(()=>{if(t)return NE(!0),()=>NE(!1)},[t]),t?.compact?(0,Kt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,wd.__)("Dashboard","spacepress-admin"),children:[(0,Kt.jsx)(ht,{variant:"minimal",tone:"neutral",icon:Kp,label:(0,wd.__)("Go back","spacepress-admin"),onClick:()=>Rm("admin")}),(0,Kt.jsx)(ps.PluginMoreMenuItem,{icon:Ja,onClick:()=>Rm("palette"),children:(0,wd.__)("Search","spacepress-admin")}),o&&(0,Kt.jsx)(yG,{})]}):(0,Kt.jsxs)(Kt.Fragment,{children:[!t&&(0,Kt.jsx)(ure,{to:e}),o&&(0,Kt.jsx)(yG,{})]})}function xre(e,t,o){return e==="wp_template_part"?t.endsWith("//header")?"/design/navigation/list":"/":e==="wp_navigation"?"/design/navigation/list":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function yre({settings:e,postType:t,postId:o,templateId:n,isPreview:r=!1,editLink:i,entityEditorPath:s}){let l=i??s(t,o);mG(),bG(t,o,s);let p=lre(),d=(0,wr.useRef)(),u=(0,la.useRefEffect)(Z=>{Z.inert=!0;function B(){i!==null&&p({to:l})}return Z.parentElement?.addEventListener("click",B),()=>{Z.parentElement?.removeEventListener("click",B),Z.inert=!1}},[p,l,i]),{page:m,site:g,pageStyles:h,images:b,body:y,setBody:f,deck:v,styleRef:x,focusRef:S,revisionsRef:w,styled:R,setStyled:_}=oG(t,o,r),E=VW(y,t,o,r),P=(0,la.useMergeRefs)([x,S,r?u:null,d,f]),M=(0,wr.useRef)(null),A=dre({to:l}),N=(0,la.usePrevious)(r)??r;(0,wr.useEffect)(()=>{r!==N&&(r?M.current?.focus():d.current?.focus())},[r,N]);let z=sG({postType:t,postId:o},r,s),k=!!(t&&o&&!r&&t!=="wp_template"),T=(0,Tm.useSelect)(Z=>k&&Z(ps.store).getRenderingMode()==="template-locked",[k]),{setRenderingMode:O}=(0,Tm.useDispatch)(ps.store);(0,wr.useLayoutEffect)(()=>{T&&O("post-only")},[T,O]);let F=(0,wr.useMemo)(()=>({...e,...z,...k&&{supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only"},templateLock:E.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:E.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:E.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:r||E.mode==="interact"}),[e,r,k,z,E.mode]);return!t||!o?null:(0,Kt.jsxs)("div",{ref:w,className:"spacepress-admin-site-editor",children:[(0,Kt.jsxs)(mre,{postType:t,postId:o,templateId:k?void 0:n,settings:F,styles:e.styles,forceDisableBlockTools:r,contentRef:P,iframeProps:{tabIndex:r?-1:0},children:[!r&&(0,Kt.jsx)(gre,{children:(0,Kt.jsx)(nG,{canvas:E,page:m,site:g,pageStyles:h,body:y,deck:v,styled:R,setStyled:_,children:(0,Kt.jsx)(bre,{to:xre(t,o,l)})})}),g&&b.map((Z,B)=>(0,Kt.jsx)(EW,{postId:o,postType:t,slot:Z,interact:E.mode==="interact"},o+":"+B)),(0,Kt.jsx)(hre,{})]}),E.mode==="interact"&&(0,Kt.jsx)(HW,{body:y,exit:E.exit}),(0,Kt.jsx)(fre,{isActive:!r}),r&&i!==null&&(0,Kt.jsx)("a",{...A,className:K("spacepress-admin-site-editor__hyperlink",A.className),"aria-label":(0,wd.__)("Edit","spacepress-admin"),ref:M})]})}var wr,vG,Tm,ps,wd,la,Kt,mre,fre,gre,hre,vre,wG,CG=c(()=>{"use strict";Se();_t();lt();DE();wr=a(I(),1),vG=a(Vo(),1),Tm=a(st(),1),ps=a(ia(),1),wd=a(Ye(),1),la=a($a(),1);Qy();wW();RW();kW();rG();ZE();iG();aG();fG();xG();Kt=a(C(),1),{Editor:mre,FullscreenMode:fre,BackButton:gre,PreferencesModal:hre}=pre(ps.privateApis);vre=(0,wr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,Kt.jsx)(yre,{...r,entityEditorPath:o})}return{default:t(e(n))}}),wG=vre});function Am({children:e}){return(0,RG.jsx)(Mo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var RG,tk=c(()=>{"use strict";Js();RG=a(C(),1)});import{unlock as wre}from"@spacepress-admin/admin-toolkit";function Rre({settings:e,template:t,postType:o,postId:n}){let r=(0,hv.useRef)(null);return(0,us.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,us.jsx)(_i.BlockContextProvider,{value:{postId:n,postType:o},children:(0,us.jsx)(Cre,{value:t,settings:e,children:(0,us.jsx)(_i.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,us.jsxs)(SG.Disabled,{children:[(0,us.jsx)(_i.__unstableEditorStyles,{styles:e.styles}),(0,us.jsx)(_i.BlockList,{renderAppender:!1})]})})})})})}var hv,SG,_i,us,Cre,Sre,_G,EG=c(()=>{"use strict";hv=a(I(),1),SG=a(so(),1),_i=a(md(),1);Qy();us=a(C(),1),{ExperimentalBlockEditorProvider:Cre}=wre(_i.privateApis);Sre=(0,hv.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Rre))}}),_G=Sre});function ok({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,IG.jsx)("iframe",{src:t.toString(),title:(0,kG.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var kG,IG,PG=c(()=>{"use strict";kG=a(Ye(),1),IG=a(C(),1)});var AG=Ct((uKe,TG)=>{"use strict";TG.exports=window.wp.blockSerializationDefaultParser});function _re(e){let t=(0,ms.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,ms.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,ms.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,ms.createBlock)("core/html",{content:e})]}function MG(e,t,o){if(!jm(e))return;let n=(0,bv.select)(nk.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,ms.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?_re(s.originalContent):[s]);(0,bv.dispatch)(nk.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var ms,nk,bv,NG=c(()=>{"use strict";ms=a(cv(),1),nk=a(Vo(),1),bv=a(st(),1);kv()});import{unlock as Ere}from"@spacepress-admin/admin-toolkit";function*OG(e){for(let t of e)yield t,t.innerBlocks&&(yield*OG(t.innerBlocks))}function xv(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function kre(e){if(e&&typeof e=="object"&&"styles_post_id"in e)return typeof e.styles_post_id=="string"?e.styles_post_id:void 0}function rk(e){return e?LG((0,ik.parse)(e)):void 0}async function LG(e){let t=[];for(let o of OG(e))if(o.blockName==="core/template-part"&&o.attrs){let n=o.attrs.theme,r=o.attrs.slug;typeof n=="string"&&typeof r=="string"&&t.push((0,So.resolveSelect)(_o.store).getEntityRecord("postType","wp_template_part",`${n}//${r}`).then(i=>rk(xv(i))))}else if(o.blockName==="core/navigation"){t.push((0,So.resolveSelect)(_o.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,So.resolveSelect)(_o.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,So.resolveSelect)(_o.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,So.resolveSelect)(_o.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>rk(xv(r)))):t.push(Ere((0,So.resolveSelect)(_o.store)).getNavigationFallbackId().then(r=>(0,So.resolveSelect)(_o.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>rk(xv(i)))))}else o.blockName==="core/page-list"&&t.push((0,So.resolveSelect)(_o.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function DG(e){if(e)return Promise.allSettled([(0,So.resolveSelect)(_o.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,So.resolveSelect)(_o.store).getEntityRecord("root","globalStyles",e)])}async function Ire(e){let t=[];if("postId"in e){if(!(await(0,So.resolveSelect)(_o.store).getCurrentTheme())?.is_block_theme)return null;e.postType&&e.postId&&t.push({postType:e.postType,postId:e.postId})}else{let[o,n,r]=await Promise.all([(0,So.resolveSelect)(_o.store).getCurrentTheme(),(0,So.resolveSelect)(_o.store).canUser("update",{kind:"root",name:"site"}),(0,So.resolveSelect)(_o.store).getDefaultTemplateId({slug:"front-page"})]);if(!o?.is_block_theme||!n)return null;r&&t.push({postType:"wp_template",postId:r})}return t}async function Mm(e){if(!e||"url"in e)return;try{let{editorPost:o,loadEditorAssets:n}=await import("@spacepress-admin/lazy-editor");await n("postType"in e?o(e.postType,e.postId):void 0)}catch(o){throw new Cd("Could not load editor assets",{cause:o})}let t;if("getTemplate"in e)e.postType&&e.postId?t=[{postType:e.postType,postId:e.postId}]:t=[];else{let o=await Ire(e);if(o===null)return;t=o}await Promise.allSettled([...t.map(async({postType:o,postId:n})=>(0,So.resolveSelect)(_o.store).getEntityRecord("postType",o,n).then(r=>{let i=xv(r),s=i?(0,ik.parse)(i):[];return i&&s.some(l=>!l.blockName&&l.innerHTML.trim())&&MG(o,n,i),Promise.all([LG(s),DG(kre(r))])})),(0,So.resolveSelect)(_o.store).canUser("update",{kind:"root",name:"site"}),(0,So.resolveSelect)(_o.store).__experimentalGetCurrentGlobalStylesId().then(DG),(0,So.resolveSelect)(_o.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var So,_o,ik,Cd,sk=c(()=>{"use strict";So=a(st(),1),_o=a(Vo(),1),ik=a(AG(),1);NG();Cd=class extends Error{}});var HG={};Mt(HG,{default:()=>FG});import{privateApis as Pre}from"@wordpress/route";import{unlock as lk}from"@spacepress-admin/admin-toolkit";function Are(e){let t="postType"in e?e.postType:void 0,o="postId"in e?e.postId:void 0,n=(0,ak.useSelect)(l=>{if(t||o)return null;let{getHomePage:p}=lk(l(ck.store));return p()},[t,o]),r=t||n?.postType,i=o||n?.postId,s=(0,ak.useSelect)(l=>{if(!(!r||!i))return r==="wp_template"?i:lk(l(ck.store)).getTemplateId(r,i)},[r,i]);return(0,da.jsx)(wG,{postType:r,postId:i,templateId:s,isPreview:e.isPreview,editLink:e.editLink})}function Mre(e){return"url"in e?(0,da.jsx)(ok,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,da.jsx)(_G,{template:e.template,postType:e.postType,postId:e.postId}):(0,da.jsx)(Are,{...e})}function FG({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=Tre({from:e})??{},[n,r]=(0,Nm.useState)(),[i,s]=(0,Nm.useState)({isLoaded:!1,template:[]});if((0,Nm.useEffect)(()=>{let u=!1;return t&&Nre(t,o).then(m=>{u||s({isLoaded:!0,template:m.template})}).catch(m=>{if(m instanceof Cd){u||r(m);return}u||s({isLoaded:!0,template:void 0})}),()=>{u=!0}},[t,o]),n)throw n;let{component:l,...p}=t??{},d=l??Mre;return i.isLoaded?(0,da.jsx)(d,{...p,template:i.template??[]}):(0,da.jsx)(Am,{children:(0,da.jsx)(VG.ProgressBar,{})})}var ak,ck,Nm,VG,da,Tre,Nre,BG=c(()=>{"use strict";ak=a(st(),1),ck=a(Vo(),1),Nm=a(Ne(),1),VG=a(so(),1);CG();tk();EG();PG();sk();da=a(C(),1),{useLoaderData:Tre}=lk(Pre);Nre=async(e,t)=>{try{await(t??Mm(e))}catch(n){if(!t||!(n instanceof Cd))throw n;await Mm(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var i$=a(Wk(),1),s$=a(Td(),1);var Kk=a(Vo(),1),Xk=a(st(),1),Zk=a(Ev(),1);kv();var Qk=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,Xk.select)(Kk.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:p,name:d})=>p===r[1]&&jm(d));return t(l?{...e,path:(0,Zk.addQueryArgs)(o,{_embed:"author"})}:e)};var Cv=a(I(),1),er=a(st(),1),lXe=a(fs(),1);import{privateApis as cie}from"@wordpress/route";import{unlock as lie}from"@spacepress-admin/admin-toolkit";var bk=a(I(),1),XG=a(fs(),1);Se();var ZG=a(Ye(),1),fk=a(st(),1),gk=a(Vo(),1);import{privateApis as qre}from"@wordpress/route";import{Page as Yre,useColorPreference as Kre,unlock as Xre}from"@spacepress-admin/admin-toolkit";Se();var to=a(I(),1);_t();var yv=a(fs(),1);lt();var Ei=a(so(),1),UG=a(Vo(),1),Rd=a(Ye(),1),vv=a($a(),1),jG=a(fy(),1),Ur=a(st(),1),wv=a(gy(),1),WG=a(N_(),1);import{NavigableRegion as Dre,useColorPreference as Ore,Page as Lre,unlock as Vre,EntityValidityProvider as Fre,formatDocumentTitle as zG,useRouterState as pk,useSiteName as Hre}from"@spacepress-admin/admin-toolkit";import{speak as Bre}from"@wordpress/a11y";import{privateApis as zre}from"@wordpress/route";var Cc=a(I(),1);Js();var na=a(Ye(),1),TE=a(st(),1);lt();Xn();Se();_t();Js();var Ny=a(so(),1);lt();var FU=a(I(),1),HU=a(so(),1),BU=a(C(),1);import{privateApis as foe}from"@wordpress/route";import{unlock as goe}from"@spacepress-admin/admin-toolkit";var{createLink:hoe}=goe(foe);function boe(e,t){return(0,BU.jsx)(HU.__experimentalItem,{as:"a",ref:t,...e})}var xoe=(0,FU.forwardRef)(boe),yoe=hoe(xoe),Ty=yoe;var WU=a(I(),1);_t();var GU=a(so(),1),$U=a(ge(),1);lt();var Ay={home:Hl,dashboard:Hl,page:Bl,pages:Bl,post:ql,verse:ql,book:jl,docs:jl,postContent:jl,postList:jx,list:jx,listView:Ex,table:ku,database:ku,grid:Fl,image:Qa,media:Qa,brush:qi,calendar:lR,design:qi,settings:Zi,cog:Zi,gear:Zi,clock:Qx,location:Ix,star:Yx,person:Bx,mail:ux,people:Gs,pin:oS,users:Gs,plugins:Ul,postAuthor:Bx,comment:Ki,comments:Ki,commentContent:Ki,envelope:ux,store:ec,commerce:ec,cart:ec,products:ec,globe:Xi,globals:Xi,shield:Wl,starEmpty:Yx,identity:Wl,lock:KR,mapMarker:Ix,key:WR,tool:$s,tools:$s,chartBar:Ws,analytics:Ws,layout:$R,box:aR,archive:Yp,bell:Qp,tag:vS,time:Qx,category:Kb,code:lx,file:hx,wordpress:Du,styles:tc,navigation:xu,payment:zl,paragraph:Nx,"admin-home":Hl,"admin-page":Bl,"admin-post":ql,"admin-media":Qa,"admin-comments":Ki,"admin-appearance":qi,"admin-plugins":Ul,"admin-users":Gs,"admin-tools":$s,"admin-settings":Zi,"admin-generic":Zi,"admin-site":Xi,"admin-site-alt3":Xi,"admin-network":Xi,"admin-customizer":tc,"admin-links":xu,"book-alt":jl,"chart-bar":Ws,"chart-area":Ws,"chart-line":Ws,"chart-pie":Ws,"editor-code":lx,"editor-table":ku,"grid-view":Fl,"list-view":Ex,"media-document":hx,"media-archive":Yp,"shield-alt":Wl,"wordpress-alt":Du,groups:Gs,networking:Xi,"products-alt":ec,money:zl,"money-alt":zl,art:qi,category_icon:Kb};function zU(e){let t=e.trim();if(t){if(Object.hasOwn(Ay,t))return Ay[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Ay,o))return Ay[o]}}}function UU(e){e("dashboard",{icon:Hl}),e("settings",{icon:Zi}),e("settings-general",{icon:Zi}),e("settings-users",{icon:Gs}),e("settings-reading",{icon:Nx}),e("settings-discussion",{icon:Ki}),e("settings-plugins",{icon:Ul}),e("settings-tools",{icon:$s}),e("settings-deployments",{icon:Yp}),e("settings-experiments",{icon:$s}),e("design",{icon:qi}),e("design-styles",{icon:tc}),e("design-navigation",{icon:xu}),e("page",{icon:Bl}),e("post",{icon:ql}),e("plugins",{icon:Ul}),e("attachment",{icon:Qa}),e("media",{icon:Qa}),e("comment",{icon:Ki}),e("comments",{icon:Ki}),e("globals",{icon:Xi}),e("tools",{icon:$s}),e("users",{icon:Gs}),e("users-identity",{icon:Wl}),e("classic",{icon:Du}),e("finance",{icon:zl})}var fm=a(C(),1);function jU(e){return(0,WU.isValidElement)(e)&&(e.type===$U.SVG||e.type==="svg")}function My(e){if(jU(e))return(0,fm.jsx)(Ze,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,fm.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=zU(e);if(jU(t))return(0,fm.jsx)(Ze,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,fm.jsx)(GU.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}_t();var qU=a(C(),1);function dE({badge:e}){return e==null||e===""?null:(0,qU.jsx)(c_,{children:String(e)})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var rs=a(C(),1);function xc({icon:e,badge:t,children:o,trailing:n}){return(0,rs.jsxs)(Mo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[My(e),(0,rs.jsx)(Ny.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,rs.jsx)(dE,{badge:t}),n]})}function gm({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,rs.jsx)(xc,{icon:t,badge:n,children:o});return s?(0,rs.jsxs)(Ny.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:K("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,rs.jsx)(Ze,{icon:nR,size:20})]}):(0,rs.jsx)(Ty,{to:r,className:K("spacepress-admin-sidebar-navigation-item",e),children:l})}Se();_t();var YU=a(so(),1),KU=a(Ye(),1);lt();var Dy=a(C(),1);function pE({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Dy.jsx)(YU.__experimentalItem,{className:K("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Dy.jsx)(xc,{icon:o,badge:r,trailing:(0,Dy.jsx)(Ze,{icon:(0,KU.isRTL)()?tu:nu}),children:n})})}Se();var XU=a(I(),1);_t();var id=a(so(),1);lt();var ZU=a($a(),1),QU=a(st(),1);Xn();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var is=a(C(),1),voe=.2;function uE({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,QU.useSelect)(u=>u(Ve).getMenuItems(),[]),p=(0,XU.useMemo)(()=>l.filter(u=>u.parent===t),[l,t]),d=(0,ZU.useReducedMotion)();return(0,is.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,is.jsx)(id.__experimentalItem,{className:K("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,is.jsx)(xc,{icon:o,badge:r,trailing:(0,is.jsx)(Ze,{icon:gR,className:K("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,is.jsx)(id.__unstableAnimatePresence,{initial:!1,children:i&&(0,is.jsx)(id.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:d?0:voe,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:p.map((u,m)=>(0,is.jsx)(gm,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},m))})})]})}_t();var JU=a(Ye(),1);lt();var Oy=a(C(),1);function mE({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,Oy.jsx)(Ty,{to:i,className:e,onClick:p=>{s({id:t,direction:"forward"})},children:(0,Oy.jsx)(xc,{icon:o,badge:r,trailing:(0,Oy.jsx)(Ze,{icon:(0,JU.isRTL)()?tu:nu}),children:n})})}_t();Js();var sd=a(so(),1),Ly=a(Ye(),1);lt();var ej=a($a(),1);if(!document.head.querySelector("style[data-wp-hash='e42331c218']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e42331c218"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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

.spacepress-admin-sidebar-navigation-screen__actions {
  flex-shrink: 0;
  display: flex;
}

.spacepress-admin-sidebar-navigation-screen__content .block-editor-list-view-block-select-button {
  cursor: grab;
  padding: 8px 8px 8px 0;
}
`)),document.head.appendChild(e)}var hi=a(C(),1);import{useNavigate as woe}from"@wordpress/route";var Coe=.3,Roe={initial:e=>({x:e==="forward"?100:-100,opacity:0}),animate:{x:0,opacity:1},exit:e=>({x:e==="forward"?100:-100,opacity:0})};function fE({isRoot:e,title:t,actions:o,content:n,description:r,animationDirection:i,backMenuItem:s,navigationKey:l,onNavigate:p}){let d=(0,Ly.isRTL)()?ru:ou,u=(0,ej.useReducedMotion)(),m=woe(),g=async h=>{h.preventDefault(),await m({to:s?.to??""}),p({id:s?.id,direction:"backward"})};return(0,hi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,hi.jsx)(sd.__unstableAnimatePresence,{initial:!1,children:(0,hi.jsxs)(sd.__unstableMotion.div,{custom:i,variants:Roe,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:u?0:Coe,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,hi.jsxs)(Mo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,hi.jsx)(ht,{icon:d,onClick:g,label:(0,Ly.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,hi.jsx)(sd.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t}),o&&(0,hi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen__actions",children:o})]}),r&&(0,hi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen__description",children:r}),n]},l)})})}_t();Js();var tj=a(so(),1);lt();var hm=a(Ye(),1),oj=a(Ne(),1),nj=a(st(),1),rj=a(Vo(),1);Xn();import{Link as Soe}from"@wordpress/route";import{unlock as _oe}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var No=a(C(),1),{Menu:yc}=_oe(tj.privateApis);function Eoe(){let{currentUser:e,logoutUrl:t}=(0,nj.useSelect)(i=>{let{getCurrentUser:s}=i(rj.store),{getDashboardContext:l}=i(Ve);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,oj.useState)();return(0,No.jsx)(bc.Provider,{delay:0,children:(0,No.jsxs)(bc.Root,{children:[(0,No.jsxs)(yc,{onOpenChange:()=>{},children:[(0,No.jsx)(yc.TriggerButton,{render:(0,No.jsx)(bc.Trigger,{"aria-label":(0,hm.__)("Account","spacepress-admin"),render:(0,No.jsx)(Lr,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,No.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,No.jsx)(Ze,{size:22,icon:kR})})}),(0,No.jsxs)(yc.Popover,{children:[(0,No.jsx)(yc.Item,{render:(0,No.jsx)(Soe,{to:"/profile"}),children:(0,No.jsx)(yc.ItemLabel,{children:(0,hm.__)("Profile","spacepress-admin")})}),(0,No.jsx)(yc.Item,{render:(0,No.jsx)("a",{href:t}),children:(0,No.jsx)(yc.ItemLabel,{children:(0,hm.__)("Log out","spacepress-admin")})})]})]}),(0,No.jsx)(bc.Popup,{children:(0,hm.__)("Account","spacepress-admin")})]})})}var ij=Eoe;_t();var Hy=a(st(),1),ta=a(Ye(),1),Tj=a(Vo(),1),SE=a(aU(),1);lt();var cd=a(aj(),1),Aj=a(fy(),1),_E=a(Ev(),1);bi();vm();import{SiteIconLink as Voe}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Dn=a(C(),1),Foe={displayShortcut:cd.displayShortcut.primary("k"),ariaKeyShortcut:cd.rawShortcut.primary("k"),label:cd.shortcutAriaLabel.primary("k")};function Hoe(){let{homeUrl:e,siteTitle:t}=(0,Hy.useSelect)(i=>{let{getEntityRecord:s}=i(Tj.store),l=s("root","__unstableBase");return{homeUrl:l?.home,siteTitle:!l?.name&&l?.url?(0,_E.filterURLForDisplay)(l?.url):l?.name}},[]),{open:o}=(0,Hy.useDispatch)(Aj.store),n=(0,ta.__)("Open command palette","spacepress-admin"),r=yn()?null:vc();return(0,Dn.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Dn.jsx)(Voe,{to:"/","aria-label":(0,ta.__)("Go to the Dashboard","spacepress-admin")}),r?(0,Dn.jsx)(Zl,{href:Pj(e,r),className:"spacepress-admin-site-hub__title spacepress-admin-site-hub__title--return","aria-label":r==="/"?(0,ta.__)("Back to site","spacepress-admin"):(0,ta.sprintf)((0,ta.__)("Back to %s","spacepress-admin"),r),children:(0,Dn.jsxs)("span",{children:[(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,SE.decodeEntities)(t)}),(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__url",children:r==="/"?(0,ta.__)("\u2190 Back to site","spacepress-admin"):`\u2190 ${r}`})]})}):(0,Dn.jsx)(Zl,{href:e??"/",openInNewTab:!0,className:"spacepress-admin-site-hub__title",children:(0,Dn.jsxs)("span",{children:[(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,SE.decodeEntities)(t)}),(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__url",children:e?(0,_E.filterURLForDisplay)(e):"/"})]})}),(0,Dn.jsx)(es,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Dn.jsx)(ht,{variant:"minimal",tone:"neutral",icon:Ja,onClick:()=>o(),size:"compact",label:n,shortcut:Foe})})]})}var Mj=Hoe;var Cm=a(I(),1),Dj=a(st(),1);Xn();import{privateApis as zoe}from"@wordpress/route";import{unlock as Uoe}from"@spacepress-admin/admin-toolkit";var Boe=(e,t)=>{if(!t||t===e)return!1;let o=i=>{let s=i.startsWith("/")?i:"/"+i;return s.endsWith("/")&&s.length>1?s.slice(0,-1):s},n=o(e),r=o(t);return n.startsWith(r)&&(n[r.length]==="/"||r==="/")},wm=(e,t)=>{let o=t.find(i=>i.to===e);if(o)return o;let n=null,r=0;for(let i of t)i.to&&Boe(e,i.to)&&i.to.length>r&&(n=i,r=i.to.length);return n},EE=(e,t)=>{if(!e)return;let o=t.find(n=>n.id===e);if(o&&o.parent){let n=t.find(r=>r.id===o.parent);if(n?.parent_type==="drilldown")return n.id;if(n)return EE(n.id,t)}},kE=(e,t)=>{if(!e)return;let o=t.find(n=>n.id===e);if(o&&o.parent){let n=t.find(r=>r.id===o.parent);if(n?.parent_type==="dropdown")return n.id}},IE=(e,t)=>{if(!e)return;let o=t.find(n=>n.id===e);if(o){if(o.parent_type==="submenu")return o.id;if(o.parent){let n=t.find(r=>r.id===o.parent);return IE(n?.id,t)}}};var{useMatches:joe}=Uoe(zoe),Nj=(e,t)=>{if(e)return e.parent_type==="drilldown"?EE(e?.id,t):IE(e?.id,t)};function Oj(){let e=joe(),t=(0,Dj.useSelect)(p=>p(Ve).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",n=wm(o,t),[r,i]=(0,Cm.useState)(Nj(n,t)),[s,l]=(0,Cm.useState)(kE(n?.id,t));return(0,Cm.useEffect)(()=>{let p=wm(o,t),d=Nj(p,t),u=kE(p?.id,t);i(d),l(u)},[o,t]),[r,i,s,l]}_t();var Vj=a(so(),1);lt();var oa=a(Ye(),1);import{Link as Woe}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var Fr=a(C(),1),Goe={info:UR,warning:pR,star:bS,bell:Qp},Lj={primary:"solid",secondary:"outline",link:"minimal"},$oe={info:(0,oa.__)("Information","spacepress-admin"),warning:(0,oa.__)("Warning","spacepress-admin"),urgent:(0,oa.__)("Urgent","spacepress-admin"),error:(0,oa.__)("Error","spacepress-admin")},qoe={info:"info",warning:"warning",urgent:"error",error:"error"};function Fj({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Goe[e.icon]:void 0,o=e.action?.style&&Lj[e.action.style]?Lj[e.action.style]:"outline";return(0,Fr.jsx)(Vj.Notice,{status:qoe[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,Fr.jsxs)(es,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,Fr.jsx)(Ze,{icon:t,size:24,"aria-label":(0,oa.sprintf)((0,oa.__)("%s notification","spacepress-admin"),$oe[e.severity]||e.severity)}),(0,Fr.jsxs)(es,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,Fr.jsxs)(es,{direction:"column",children:[(0,Fr.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,Fr.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,Fr.jsx)(Lr,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,Fr.jsx)(Woe,{to:e.action.url}),children:e.action.text})]})]})})}var Hj=a(I(),1);Js();var By=a(Ye(),1),zy=a(so(),1),wc=a(C(),1);import{Page as Yoe}from"@spacepress-admin/admin-toolkit";var as=class extends Hj.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,wc.jsx)(Yoe,{title:(0,By.__)("Something went wrong","spacepress-admin"),children:(0,wc.jsxs)(Mo,{direction:"column",gap:4,align:"flex-start",children:[(0,wc.jsx)("div",{style:{width:"100%"},children:(0,wc.jsx)(zy.Notice,{status:"error",isDismissible:!1,children:(0,By.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,wc.jsx)(zy.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,By.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var Uy=a(I(),1);_t();var Bj=a(st(),1),jy=a(Ye(),1),zj=a(so(),1);Xn();var xo=a(C(),1);import{Link as Koe,useNavigate as Xoe}from"@wordpress/route";import{unlock as Zoe}from"@spacepress-admin/admin-toolkit";var{Menu:br}=Zoe(zj.privateApis);function Uj(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function jj(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!Uj(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Qoe(e){if(!(e.callback||!e.to))return Uj(e)?(0,xo.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,xo.jsx)(Koe,{to:e.to})}function Joe(e,t){return(0,xo.jsx)(br.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:jj(e,t),children:e.label?(0,xo.jsx)(br.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function ene(e,t){return(0,xo.jsxs)(Uy.default.Fragment,{children:[(0,xo.jsx)(br.Separator,{}),(0,xo.jsxs)(br.Group,{children:[e.label&&(0,xo.jsx)(br.GroupLabel,{children:e.label}),PE(e.children,t)]})]},`group-${e.id}`)}function tne(e,t){return(0,xo.jsxs)(br,{children:[(0,xo.jsx)(br.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,xo.jsx)(br.ItemLabel,{children:e.label})}),(0,xo.jsx)(br.Popover,{children:PE(e.children,t)})]},`submenu-${e.id}`)}function PE(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?ene({...o,children:n},t):tne({...o,children:n},t):Joe(o,t)})}function one({icon:e,item:t}){let[o,n]=(0,Uy.useState)(!1),r=jj(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,xo.jsx)(ht,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,jy.sprintf)((0,jy.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Qoe(t)})}function nne({parent:e,icon:t,label:o}){let n=(0,Bj.useSelect)(s=>s(Ve).getMetaMenuItems(e),[e]),r=n.length,i=Xoe();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,xo.jsx)(one,{icon:t,item:n[0]}):(0,xo.jsxs)(br,{children:[(0,xo.jsx)(br.TriggerButton,{render:(0,xo.jsx)(ht,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,xo.jsx)(br.Popover,{className:"spacepress-admin-site-hub_help-menu",children:PE(n,i)})]})}var Wj=nne;var Ut=a(C(),1),Gj=["home","content","commerce","data","site","extensions"],$j={content:(0,na.__)("Content","spacepress-admin"),commerce:(0,na.__)("Commerce","spacepress-admin"),data:(0,na.__)("Data","spacepress-admin"),site:(0,na.__)("Manage","spacepress-admin"),extensions:(0,na.__)("Extensions","spacepress-admin"),system:(0,na.__)("System","spacepress-admin")};function rne(e,t){return t||(e in $j?$j[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function ine(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let p=l==="home"?null:rne(l,i.sectionLabel);o.set(l,{key:l,label:p,items:[]}),!Gj.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...Gj,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function sne(){let e=(0,TE.useSelect)(f=>f(Ve).getCurrentNudge(),[]),[t,o]=(0,Cc.useState)(null),[n,r,i,s]=Oj(),l=(0,TE.useSelect)(f=>f(Ve).getMenuItems(),[]),p=(0,Cc.useMemo)(()=>l.find(f=>f.id===n),[l,n]),d=p?`${p.parent_type}-${p.id}`:"root",u=({id:f,direction:v})=>{o(v),r(f)},m=f=>{s(i===f?void 0:f)},g=(0,Cc.useMemo)(()=>l.filter(f=>f.parent===n),[l,n]),h=(0,Cc.useMemo)(()=>p?.parent!==void 0?l.find(({id:f})=>f===p.parent):l[0],[p,l]),b=f=>f.parent_type==="dropdown"?(0,Ut.jsx)(uE,{id:f.id,className:"spacepress-admin-sidebar-navigation-item",icon:f.icon,badge:f.badge,isExpanded:i===f.id,onToggle:()=>m(f.id),children:f.label},f.id):f.parent_type==="drilldown"?(0,Ut.jsx)(pE,{id:f.id,icon:f.icon,badge:f.badge,onNavigate:u,children:f.label},f.id):f.parent_type==="submenu"?(0,Ut.jsx)(mE,{id:f.id,to:f.to,icon:f.icon,badge:f.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:f.label},f.id):(0,Ut.jsx)(gm,{to:f.to,icon:f.icon,badge:f.badge,children:f.label},f.id),y=(0,Cc.useMemo)(()=>p?null:ine(g),[p,g]);return(0,Ut.jsx)(Ut.Fragment,{children:(0,Ut.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Ut.jsx)(Mj,{}),(0,Ut.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Ut.jsx)(fE,{isRoot:!p,title:p?p.label:"",backMenuItem:h,animationDirection:t||void 0,navigationKey:d,onNavigate:u,content:y?(0,Ut.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:y.map(f=>(0,Ut.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":f.key,children:[f.label&&(0,Ut.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:f.label}),(0,Ut.jsx)("div",{role:"list",children:f.items.map(b)})]},f.key))}):(0,Ut.jsx)("div",{role:"list",children:g.map(b)})})}),e&&(0,Ut.jsx)(as,{children:(0,Ut.jsx)(Fj,{nudge:e})}),(0,Ut.jsx)(Mo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Ut.jsxs)(Mo,{direction:"row",align:"center",justify:"space-between",children:[(0,Ut.jsx)(ij,{}),(0,Ut.jsx)(Mo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Ut.jsx)(Wj,{parent:"wp-logo",icon:mu,label:(0,na.__)("Help","spacepress-admin")})})]})})]})})}var AE=sne;var Rc=a(fy(),1),Sc=a(Ne(),1),ld=a(Ye(),1);DE();var Gy=a(st(),1);import{useNavigate as cne}from"@wordpress/route";Xn();function lne(){let e=cne(),t=(0,Gy.useSelect)(n=>n(Ve).getMenuItems(),[]);return{commands:(0,Sc.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let p=l.parent?n.get(l.parent):void 0;return p?i(p).concat([l.label]):[l.label]},s=" "+(0,ld._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,ld.sprintf)((0,ld.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:My(l.icon)??void 0,callback:({close:p})=>{let d=l.parent_type?r.get(l.id):void 0,u=d?d.to:l.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),p()}}))},[t,e])}}function Kj(){return(0,Rc.useCommandLoader)({name:"spacepress-admin/navigate",hook:lne}),null}function Xj(){let e=(0,Gy.useRegistry)(),t=Wy(),o=(0,Sc.useRef)(!1);(0,Sc.useLayoutEffect)(()=>Yj(()=>{o.current=!0,e.dispatch(Rc.store).open()}),[e]),(0,Sc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Rc.store).isOpen()?o.current||(e.dispatch(Rc.store).close(),Rm("palette")):o.current=!1},Rc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='752e17ed52']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","752e17ed52"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var $y=a(st(),1),Zj="core",OE=!1;async function LE(){if(!OE){OE=!0;try{await(0,$y.resolveSelect)(Zj).getPostTypes({per_page:-1})}catch{OE=!1}}}function dne(){try{let t=(0,$y.select)(Zj)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}function pne(e,t){let o=[];if(e.includes("/types/$type/new"))for(let n of t)n.slug!=="product"&&o.push({path:e.replace("$type",n.slug),action:"create",entityType:n.slug,description:`Create new ${n.label}`});if(e.includes("/types/$type/edit/$id"))for(let n of t)n.slug!=="product"&&o.push({path:e.replace("$type",n.slug).replace("$id","{id}"),action:"edit",entityType:n.slug,description:`Edit ${n.label} by ID`});if(e.includes("/types/$type/list/$slug"))for(let n of t)n.slug!=="product"&&o.push({path:e.replace("$type",n.slug).replace("$slug","all"),action:"list",entityType:n.slug,description:`View all ${n.label}`});return o}function une(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function mne(e,t){return e.map(o=>{let n=une(o.to);if(!n)return{id:o.id,to:o.to,label:o.label,parent:o.parent||null};let r={};for(let s of t)s.entityType===n&&(s.action==="create"?r.create=s.path:s.action==="edit"?r.edit=s.path:s.action==="list"&&(r.list=s.path));let i={id:o.id,to:o.to,label:o.label,parent:o.parent||null};return Object.keys(r).length>0&&(i.relatedRoutes=r),i})}function fne(e,t){let o=[];for(let n of e){let r=pne(n.path,t);o.push(...r)}return o}function VE(e,t){try{let o=dne(),n=fne(e,o);return{menuItems:mne(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Xn();var FE=a(Ne(),1),Qj=a(st(),1),Jj=a(Vo(),1);bi();import{useEntityValidity as gne}from"@spacepress-admin/admin-toolkit";function HE(){let{isEntityValid:e,documentChanges:t}=gne(),o=e&&(t?.valid??!0),n=t?.dirty??!1,r=(0,Qj.useSelect)(s=>s(Jj.store).__experimentalGetDirtyEntityRecords().length>0,[]),i=r||n||!o;return(0,FE.useEffect)(()=>{xj(i)},[i]),(0,FE.useEffect)(()=>{if(!i)return;let s=l=>{l.preventDefault(),l.returnValue=""};return window.addEventListener("beforeunload",s),()=>{window.removeEventListener("beforeunload",s)}},[r,n,o]),null}var dd=a(I(),1);import{unlock as hne}from"@spacepress-admin/admin-toolkit";import{privateApis as bne}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var BE=a(C(),1),{useRouterState:xne}=hne(bne),yne=150;function zE(){let{isLoading:e,isTransitioning:t}=xne({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,dd.useState)(0),[r,i]=(0,dd.useState)(!1);return(0,dd.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},yne);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,dd.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,BE.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,BE.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}bi();_t();Js();var tW=a(Vo(),1),Sm=a(st(),1),oW=a(qy(),1),Hr=a(Ye(),1);lt();var nW=a(gy(),1),cs=a(I(),1);UE();var Zn=a(C(),1);import{getNoticeFromSettledResults as vne,saveDirtyEntitiesSettled as wne,unlock as Cne,useDirtyEntityRecords as Rne,useEntityValidity as Sne}from"@spacepress-admin/admin-toolkit";import{privateApis as _ne}from"@wordpress/route";function Ene(){return Cne(_ne)}var{useBlocker:kne,useRouter:Ine}=Ene();function jE(){let e=Ine(),t=(0,Sm.useRegistry)(),{isEntityValid:o,documentChanges:n}=Sne(),r=o&&(n?.valid??!0),{clearEntityRecordEdits:i}=(0,Sm.useDispatch)(tW.store),{createErrorNotice:s}=(0,Sm.useDispatch)(nW.store),{dirtyEntityRecords:l,isSaving:p}=Rne(),[d,u]=(0,cs.useState)(!1),m=(0,cs.useRef)(!1),g=(0,cs.useRef)(!1),h=(0,cs.useRef)(l),b=l.length>0||!!n?.dirty||!r,y=(0,cs.useRef)(b);y.current=b;let f=d||p||!!n?.saving,v=kne({shouldBlockFn:({current:E,next:P})=>y.current&&E.pathname!==P.pathname,withResolver:!0,enableBeforeUnload:b})??{status:"idle",proceed:()=>{}};(0,cs.useEffect)(()=>{let E=e.subscribe("onResolved",()=>{if(g.current){for(let P of h.current)P.key!==void 0&&i(P.kind,P.name,P.key);g.current=!1,h.current=[]}});return()=>{E()}},[i,e]);let x=r?(0,Hr.__)("Save changes before leaving?","spacepress-admin"):(0,Hr.__)("Fix errors before leaving?","spacepress-admin"),S=r?(0,Hr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Hr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),w=(0,Hr.__)("Discard changes","spacepress-admin"),R=r?(0,Hr.__)("Save changes","spacepress-admin"):(0,Hr.__)("Continue editing","spacepress-admin"),_=()=>{g.current=!1,h.current=[],typeof v.reset=="function"&&v.reset()};return v.status==="blocked"?(0,Zn.jsx)(ts.Root,{open:!0,title:x,onOpenChange:E=>{E||_()},children:(0,Zn.jsxs)(ts.Popup,{children:[(0,Zn.jsxs)(ts.Header,{children:[(0,Zn.jsx)(ts.Heading,{}),(0,Zn.jsx)(ts.CloseIcon,{})]}),(0,Zn.jsx)("p",{children:S}),(0,Zn.jsxs)(ts.Footer,{children:[(0,Zn.jsx)(Lr,{variant:"minimal",tone:"neutral",disabled:f,onClick:()=>{g.current=!0,h.current=[...l],(0,oW.doAction)("spAdmin.unsavedChangesDiscarded"),v.proceed()},children:w}),(0,Zn.jsx)(Lr,{loading:r&&f,disabled:f,loadingAnnouncement:(0,Hr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!r){_();return}if(!m.current){m.current=!0,u(!0),g.current=!1,h.current=[];try{let E=await wne({registry:t,dirtyEntityRecords:l});if(n?.dirty&&E.push(...await Promise.allSettled([n.save()])),E.every(M=>M.status==="fulfilled")){v.proceed();return}let P=vne({results:E,messages:{error:(0,Hr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});P.kind==="error"&&s(P.message,{icon:(0,Zn.jsx)(Ze,{icon:fx}),type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"})}catch(E){s(Yy(E,(0,Hr.__)("Unable to save changes.","spacepress-admin")),{icon:(0,Zn.jsx)(Ze,{icon:fx}),type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"})}finally{m.current=!1,u(!1)}}},children:R})]})]})}):null}var Qe=a(C(),1),Ure=(0,to.lazy)(()=>import("@spacepress-admin/ai-agent")),jre=(0,to.lazy)(()=>Promise.resolve().then(()=>(BG(),HG))),{Outlet:dk,useLoaderData:GG}=Vre(zre),Wre=.2,Sd=(0,to.createContext)("");function Gre(e){let t=(0,to.useRef)(!1),o=pk({select:g=>g.location.pathname}),n=GG({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=Hre(),l=typeof r=="string"?r:void 0,{labels:p,menuItems:d}=(0,Ur.useSelect)(g=>({labels:!l&&i?g(UG.store).getPostType(i)?.labels:void 0,menuItems:g(Ve).getMenuItems()}),[l,i]),{fullTitle:u,leafTitle:m}=(0,to.useMemo)(()=>{let g=l;!g&&i&&(g=o.endsWith("/new")?p?.add_new_item:p?.edit_item);let h=wm(o,d);if(g){let y=h?.label&&h.to!=="/"&&h.label!==g?h.label:void 0;return{fullTitle:zG(g,y,s),leafTitle:g}}if(!h?.label)return{fullTitle:void 0,leafTitle:void 0};let b=h.parent?d.find(y=>y.id===h.parent)?.label:void 0;return{fullTitle:zG(h.label,b,s),leafTitle:h.label}},[o,l,i,p,d,s]);(0,to.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,to.useEffect)(()=>{m&&bj(m)},[m]),(0,to.useEffect)(()=>{if(!t.current){t.current=!0;return}m&&Bre(m,"assertive")},[m])}function $re(){let e=(0,Ur.useSelect)(f=>f(Ve).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Ore(),o=(0,vv.useViewportMatch)("medium","<"),[n,r]=(0,to.useState)(!1),i=(0,Ei.__unstableUseNavigateRegions)(),s=(0,vv.useReducedMotion)(),l=pk({select:f=>String(f.matches.at(-1)?.routeId??"")}),p=pk({select:f=>f.location.pathname});Gre(l),Kj(),Xj();let{createErrorNotice:d}=(0,Ur.useDispatch)(wv.store);function u(f){d((0,Rd.sprintf)((0,Rd.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),f))}let{canvas:m}=GG({from:l})??{};(0,to.useEffect)(()=>{r(!1)},[p,o]);let g=yn(),h=m?.isPreview&&o&&!g;(0,to.useEffect)(()=>{hj(p)},[p]),(0,to.useEffect)(()=>{if(!e)return;let f=!0,v;return LE(),import("@spacepress-admin/ai-agent").then(({store:x})=>{f&&(v=x,(0,Ur.dispatch)(x).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>VE((0,Ur.select)(Ve).getRoutes(),(0,Ur.select)(Ve).getMenuItems())}))}).catch(()=>{}),()=>{f=!1,v&&(0,Ur.dispatch)(v).removeContextEntry("sitemap")}},[e]);let b=(0,Qe.jsx)(ht,{variant:"minimal",tone:"neutral",icon:ZR,onClick:()=>r(!0),label:(0,Rd.__)("Open sidebar","spacepress-admin"),size:"compact"}),y={type:"tween",duration:s?0:Wre,ease:"easeOut"};return(0,Qe.jsx)(Ei.SlotFillProvider,{children:(0,Qe.jsxs)(Fre,{children:[(0,Qe.jsxs)(yv.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Qe.jsx)(zE,{}),(0,Qe.jsxs)(yv.ThemeProvider,{color:t.sidebar,children:[o&&!g&&(0,Qe.jsx)(Lre.SidebarToggleFill,{children:b}),(0,Qe.jsx)(HE,{}),(0,Qe.jsx)(jE,{}),(0,Qe.jsx)(jG.CommandMenu,{}),(0,Qe.jsx)(wv.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Qe.jsx)("div",{...i,ref:i.ref,className:K("spacepress-admin-layout",i.className,{"is-embedded":g,"has-full-canvas":m&&!m.isPreview,"is-canvas-compact":m?.size==="compact"}),children:(0,Qe.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Qe.jsx)(Ei.__unstableAnimatePresence,{children:o&&n&&(0,Qe.jsx)(Ei.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:y,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:f=>{f.key==="Escape"&&r(!1)}})}),(0,Qe.jsx)(Ei.__unstableAnimatePresence,{children:o&&n&&!g&&(0,Qe.jsx)(Ei.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:y,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Qe.jsx)(AE,{})})}),!o&&!g&&(0,Qe.jsx)(Dre,{ariaLabel:(0,Rd.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Qe.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Qe.jsx)(AE,{})})}),(0,Qe.jsx)(Sd.Provider,{value:"base",children:(0,Qe.jsx)(dk,{})}),(0,Qe.jsx)(Sd.Provider,{value:"stage",children:(0,Qe.jsx)(dk,{})}),(0,Qe.jsx)(Sd.Provider,{value:"inspector",children:(0,Qe.jsx)(dk,{})}),m&&(0,Qe.jsx)(yv.ThemeProvider,{color:t.app,children:(0,Qe.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[h&&(0,Qe.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,Qe.jsx)("div",{className:K("spacepress-admin-layout__canvas",{"is-full-canvas":!m.isPreview,"has-mobile-drawer":h}),children:(0,Qe.jsx)(as,{children:(0,Qe.jsx)(to.Suspense,{fallback:null,children:(0,Qe.jsx)(jre,{currentRouteId:l})})})})]})})]})})]})]}),(0,Qe.jsx)(WG.PluginArea,{onError:u}),e&&(0,Qe.jsx)(as,{children:(0,Qe.jsx)(to.Suspense,{fallback:null,children:(0,Qe.jsx)(Ure,{})})})]})})}var uk=$re;tk();sk();function $G(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}xm();bi();vm();var Jn=a(C(),1),{createRootRoute:Zre,createRoute:qG,createRouter:Qre,createLazyRoute:Jre,createBrowserHistory:QG,useLoaderData:eie,parseHref:JG}=Xre(qre),_d=e=>import(e);function hk({children:e,wrapperClassname:t}){let{themeColorSettings:o}=Kre();return(0,Jn.jsx)(XG.ThemeProvider,{color:o.app,children:(0,Jn.jsx)("div",{className:K("spacepress-admin-layout__surface",t),children:(0,Jn.jsx)(as,{children:e})})})}function tie(){let e=(0,bk.useContext)(Sd);if(!e)return(0,Jn.jsx)(uk,{});if(e==="stage")return(0,Jn.jsx)(hk,{wrapperClassname:"is-stage",children:(0,Jn.jsx)(Yre,{children:(0,Jn.jsx)(Am,{children:(0,Jn.jsx)("h1",{children:(0,ZG.__)("Route not found","spacepress-admin")})})})})}var mk=Zre({component:uk,loader:async()=>{await Promise.all([(0,fk.resolveSelect)(gk.store).getEntityRecord("root","__unstableBase"),(0,fk.resolveSelect)(gk.store).getCurrentUser()])}});function YG(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=Mm(s),l.catch(()=>{})));let p=i?await i:!0;await Promise.all(n);let d;if(r)try{d=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:p,title:d}}}function oie(e,t){return function(){let{inspector:n}=eie({from:e})??{};switch((0,bk.useContext)(Sd)){case"inspector":return t.inspector&&n?(0,Jn.jsx)(hk,{wrapperClassname:"is-inspector",children:(0,Jn.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Jn.jsx)(hk,{wrapperClassname:"is-stage",children:(0,Jn.jsx)(t.stage,{})}):null}return null}}var KG=({search:e})=>({search:e});function nie(e,t,o){return o?e.lazy(()=>_d(o).then(n=>Jre(t)({component:oie(t,n)}))):e}var rie=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?qG({getParentRoute:()=>mk,loaderDeps:KG,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await _d(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await _d(n);if(s)return YG({...o,...s})(i)}}):qG({getParentRoute:()=>mk,loaderDeps:KG,path:o.path,loader:YG(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return nie(r,o.path,o.content_module)});return mk.addChildren(t)};function e$(e){let t=vc();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),`${o.pathname}${o.search}${o.hash}`}function iie(e){return QG({parseLocation:()=>{let t=new URL(window.location.href),o=RE(yE(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return JG(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of xE())n.set(r,i);return e$(`${window.location.pathname}?${n}`)}})}function sie(){let e=yn();return QG({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=RE(e?yE(t):t);return JG(o,window.history.state)},createHref:e?gj:e$})}function aie(e){if(!vc())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,CE(i),s),e.replace=(r,i,s)=>n(r,CE(i),s),e}var t$=(e=[])=>{let t=rie(e),{mountPath:o}=bm(),n=$G(window.location.pathname,o)==="browser"?sie():iie(o),r=aie(n);return Qre({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:tie,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};xm();bi();vm();Xn();var o$=a(st(),1);Xn();var r$=a(C(),1);function n$(){let t=(0,o$.useSelect)(r=>r(Ve).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,r$.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var Ed=a(C(),1),{RouterProvider:die}=lie(cie);s$.default.use(Qk);function pie(){let e=(0,er.useSelect)(o=>o(Ve).getRoutes(),[]),t=(0,Cv.useMemo)(()=>t$(e),[e]);return(0,Ed.jsx)(die,{router:t})}async function uie(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};Cj(l),yj(l),Ij(l),e=await Promise.all(e.map(async d=>{if(d.route_module&&d.before_load){let{route:u}=await _d(d.route_module);return{...d,...u}}return d})),e.forEach((0,er.dispatch)(Ve).registerRoute),t.forEach(d=>{(0,er.dispatch)(Ve).registerMenuItem(d.id,d)}),o.forEach(d=>{(0,er.dispatch)(Ve).registerSiteHubHelpMenuItem(d.id,d)}),UU((0,er.dispatch)(Ve).updateMenuItem),n?.length&&await Promise.all(n.map(async d=>{try{let u=await _d(d);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${d}:`,u)}})),r?.dashboard_widget_types&&(0,er.dispatch)(Ve).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,er.dispatch)(Ve).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,er.dispatch)(Ve).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let p=(0,i$.createRoot)(s);return p.render((0,Ed.jsxs)(Cv.StrictMode,{children:[(0,Ed.jsx)(pie,{}),(0,Ed.jsx)(n$,{})]})),()=>{p.unmount();for(let d of e)(0,er.dispatch)(Ve).unregisterRoute(d.path);for(let d of t)(0,er.dispatch)(Ve).unregisterMenuItem(d.id);for(let d of o)(0,er.dispatch)(Ve).unregisterSiteHubHelpMenuItem(d.id)}}var mie=uie;var ki=a(st(),1);Xn();function fie(e,t){(0,ki.dispatch)(Ve).updateMenuItem(e,t)}function gie(e){(0,ki.dispatch)(Ve).unregisterSiteHubHelpMenuItem(e)}function hie(e){(0,ki.dispatch)(Ve).setNudges(e)}function bie(e){(0,ki.dispatch)(Ve).registerDashboardNotice(e)}function xie(e){(0,ki.dispatch)(Ve).unregisterDashboardNotice(e)}function yie(e,t){(0,ki.dispatch)(Ve).updateDashboardNotice(e,t)}function vie(e){(0,ki.dispatch)(Ve).registerModal(e)}function wie(e){(0,ki.dispatch)(Ve).unregisterModal(e)}function Cie(e){(0,ki.dispatch)(Ve).setDashboardContext(e)}Xn();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}xm();bi();export{VE as buildSitemapData,mie as init,yn as isEmbedded,LE as preloadSitemapData,bie as registerDashboardNotice,vie as registerModal,Cie as setDashboardContext,hie as setNudges,bm as siteConfig,Ve as store,xie as unregisterDashboardNotice,wie as unregisterModal,gie as unregisterSiteHubHelpMenuItem,yie as updateDashboardNotice,fie as updateMenuItem};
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
