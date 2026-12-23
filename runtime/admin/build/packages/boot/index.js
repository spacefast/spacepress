import '__i18n__';
var aF=Object.create;var Oh=Object.defineProperty;var cF=Object.getOwnPropertyDescriptor;var lF=Object.getOwnPropertyNames;var dF=Object.getPrototypeOf,pF=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ye=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),xt=(e,t)=>{for(var o in t)Oh(e,o,{get:t[o],enumerable:!0})},uF=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of lF(t))!pF.call(e,r)&&r!==o&&Oh(e,r,{get:()=>t[r],enumerable:!(n=cF(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?aF(dF(e)):{},uF(t||!e||!e.__esModule?Oh(o,"default",{value:e,enumerable:!0}):o,e));var jn=Ye((qX,q_)=>{"use strict";q_.exports=window.ReactDOM});var K_=Ye(Nh=>{"use strict";var Y_=jn();Nh.createRoot=Y_.createRoot,Nh.hydrateRoot=Y_.hydrateRoot;var YX});var Oc=Ye((XX,X_)=>{"use strict";X_.exports=window.wp.apiFetch});var eo=Ye((ZX,Z_)=>{"use strict";Z_.exports=window.wp.coreData});var je=Ye((JX,J_)=>{"use strict";J_.exports=window.wp.data});var Lh=Ye((QX,Q_)=>{"use strict";Q_.exports=window.wp.url});function ip(e){return e!=="attachment"&&!e.startsWith("wp_")}var Vh=a(()=>{"use strict"});var M=Ye((nZ,rS)=>{"use strict";rS.exports=window.React});var qs=Ye((rZ,iS)=>{"use strict";iS.exports=window.wp.theme});function sS(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=sS(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function fF(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=sS(e))&&(n&&(n+=" "),n+=t);return n}var X,ye=a(()=>{"use strict";X=fF});var $e=Ye((sZ,aS)=>{"use strict";aS.exports=window.wp.i18n});function We(e,t){let o=lS.useRef(cS);return o.current===cS&&(o.current=e(t)),o}var lS,cS,to=a(()=>{"use strict";"use client";lS=c(M(),1),cS={}});function $o(e,t,o,n){let r=We(pS).current;return mF(r,e,t,o,n)&&uS(r,[e,t,o,n]),r.callback}function dS(e){let t=We(pS).current;return gF(t,e)&&uS(t,e),t.callback}function pS(){return{callback:null,cleanup:null,refs:[]}}function mF(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function gF(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function uS(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ys=a(()=>{"use strict";to()});function Ks(e){return hF>=e}var fS,hF,sp=a(()=>{"use strict";fS=c(M(),1),hF=parseInt(fS.version,10)});function Fh(e){if(!mS.isValidElement(e))return null;let t=e,o=t.props;return(Ks(19)?o?.ref:t.ref)??null}var mS,gS=a(()=>{"use strict";mS=c(M(),1);sp()});function Nc(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Hh=a(()=>{"use strict"});function Oe(){}var qo,Fe,ht=a(()=>{"use strict";qo=Object.freeze([]),Fe=Object.freeze({})});function hS(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var bS=a(()=>{"use strict"});function xS(e,t){return typeof e=="function"?e(t):e}var yS=a(()=>{"use strict"});function wS(e,t){return typeof e=="function"?e(t):e}var vS=a(()=>{"use strict"});function Je(e,t,o,n,r){if(!o&&!n&&!r&&!e)return ap(t);let i=ap(e);return t&&(i=Lc(i,t)),o&&(i=Lc(i,o)),n&&(i=Lc(i,n)),r&&(i=Lc(i,r)),i}function SS(e){if(e.length===0)return _S;if(e.length===1)return ap(e[0]);let t=ap(e[0]);for(let o=1;o<e.length;o+=1)t=Lc(t,e[o]);return t}function ap(e){return CS(e)?{...e(_S)}:bF(e)}function Lc(e,t){return CS(t)?t(e):xF(e,t)}function bF(e){let t={...e};for(let o in t){let n=t[o];RS(o,n)&&(t[o]=ES(n))}return t}function xF(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Nc(e.style,n);break}case"className":{e[o]=Bh(e.className,n);break}default:RS(o,n)?e[o]=yF(e[o],n):e[o]=n}}return e}function RS(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function CS(e){return typeof e=="function"}function yF(e,t){return t?e?(...o)=>{let n=o[0];if(kS(n)){let i=n;Vc(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:ES(t):e}function ES(e){return e&&((...t)=>{let o=t[0];return kS(o)&&Vc(o),e(...t)})}function Vc(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Bh(e,t){return t?e?t+" "+e:t:e}function kS(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var _S,TS=a(()=>{"use strict";Hh();_S={}});var Qr=a(()=>{"use strict";TS()});function ie(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=SF(n));let r=wF(t,o,n);if(o.enabled===!1)return null;let i=o.state??Fe;return RF(e,n,r,i)}function wF(e,t,o){let{className:n,style:r}=e,{state:i=Fe,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,u=p?xS(n,i):void 0,f=p?wS(r,i):void 0,h=p?hS(i,d):Fe,g=p&&l?vF(l):void 0,b=p?Nc(h,g)??{}:Fe;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=dS([b.ref,Fh(o),...s]):b.ref=$o(b.ref,Fh(o),s):$o(null,null)),p?(u!==void 0&&(b.className=Bh(b.className,u)),f!==void 0&&(b.style=Nc(b.style,f)),b):Fe}function vF(e){return Array.isArray(e)?SS(e):Je(void 0,e)}function SF(e){if(e?.$$typeof!==_F)return e;let t=ei.Children.toArray(e)[0];return ei.isValidElement(t)?t:e}function RF(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=Je(o,t.props);return r.ref=o.ref,ei.cloneElement(t,r)}return CF(e,o)}function CF(e,t){return e==="button"?(0,zh.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,zh.createElement)("img",{alt:"",...t,key:t.key}):ei.createElement(e,t)}var ei,zh,_F,Ne=a(()=>{"use strict";ei=c(M(),1);Ys();gS();Hh();ht();bS();yS();vS();Qr();zh=c(M(),1);_F=Symbol.for("react.lazy")});function EF(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var kF,Be,Ht=a(()=>{"use strict";kF=EF("https://base-ui.com/production-error","Base UI"),Be=kF});var C=Ye((AZ,PS)=>{"use strict";PS.exports=window.ReactJSXRuntime});var TF,Fc,jh=a(()=>{"use strict";TF=c(M(),1),Fc={...TF}});function G(e){let t=We(IF).current;return t.next=e,PF(t.effect),t.trampoline}function IF(){let e={next:void 0,callback:MF,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function MF(){}var Uh,PF,Ue=a(()=>{"use strict";"use client";jh();to();Uh=Fc.useInsertionEffect,PF=Uh&&Uh!==Fc.useLayoutEffect?Uh:e=>e()});var IS,AF,j,Ee=a(()=>{"use strict";"use client";IS=c(M(),1),AF=()=>{},j=typeof document<"u"?IS.useLayoutEffect:AF});function Xs(e){MS.useEffect(e,qo)}var MS,cp=a(()=>{"use strict";"use client";MS=c(M(),1);ht()});function co(){let e=We(Yo.create).current;return Xs(e.disposeEffect),e}var lp,jZ,Wh,dp,Yo,Un=a(()=>{"use strict";"use client";to();cp();lp=null,jZ=globalThis.requestAnimationFrame,Wh=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},dp=new Wh,Yo=class e{static create(){return new e}static request(t){return dp.request(t)}static cancel(t){return dp.cancel(t)}currentId=lp;request(t){this.cancel(),this.currentId=dp.request(()=>{this.currentId=lp,t()})}cancel=()=>{this.currentId!==lp&&(dp.cancel(this.currentId),this.currentId=lp)};disposeEffect=()=>this.cancel}});function vn(e){return e==null?e:"current"in e?e.current:e}var Gh=a(()=>{"use strict"});function $h(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var AS=a(()=>{"use strict"});var Te={};xt(Te,{endingStyle:()=>Hc,startingStyle:()=>Wi});var Wi,Hc,pp=a(()=>{"use strict";Wi="data-starting-style",Hc="data-ending-style"});function DF(e){if(!up){let t=[];up=t,queueMicrotask(()=>{up=null,qh.flushSync(()=>{for(let o of t)o()})})}up.push(e)}function Zs(e,t=!1,o=!1){let n=co();return G((r,i=null)=>{n.cancel();let s=vn(e);if(s==null)return;let l=s,d=()=>{if(!o){qh.flushSync(r);return}DF(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all($h(l).map(u=>u.finished.then(Oe))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if($h(l).some(f=>f.pending||f.playState!=="finished")){p();return}d()})}if(t){let u=Wi;if(!l.hasAttribute(u)){n.request(p);return}let f=new MutationObserver(()=>{l.hasAttribute(u)||(f.disconnect(),p())});f.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}n.request(p)})}var qh,up,fp=a(()=>{"use strict";"use client";qh=c(jn(),1);Un();Ue();ht();Gh();AS();pp();up=null});function xo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=G(i),l=Zs(n,o,r);DS.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var DS,ti=a(()=>{"use strict";"use client";DS=c(M(),1);Ue();fp()});var OF,NF,yo,Ct=a(()=>{"use strict";pp();OF={[Wi]:""},NF={[Hc]:""},yo={transitionStatus(e){return e==="starting"?OF:e==="ending"?NF:null}}});function Wn(e,t=!1,o=!1,n=!1){let[r,i]=Yh.useState(e&&t?"idle":void 0),[s,l]=Yh.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=Yo.request(()=>{i("ending")});return()=>{Yo.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=Yo.request(()=>{i(void 0)});return()=>{Yo.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=Yo.request(()=>{i("idle")});return()=>{Yo.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var Yh,Js=a(()=>{"use strict";"use client";Yh=c(M(),1);Ee();Un()});var Qs=a(()=>{"use strict";ht()});function Qe(){let e=We(lo.create).current;return Xs(e.disposeEffect),e}var Bc,lo,oo=a(()=>{"use strict";"use client";to();cp();Bc=0,lo=class e{static create(){return new e}currentId=Bc;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Bc,o()},t)}isStarted(){return this.currentId!==Bc}clear=()=>{this.currentId!==Bc&&(clearTimeout(this.currentId),this.currentId=Bc)};disposeEffect=()=>this.clear}});var OS=a(()=>{"use strict"});var pJ,uJ,NS=a(()=>{"use strict";Ct();pJ=Te.startingStyle,uJ=Te.endingStyle});var LS=a(()=>{"use strict";OS();NS()});var we=Ye((mJ,VS)=>{"use strict";VS.exports=window.wp.element});function Xh(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&HF(document)),e.__wpStyleRuntime}function FF(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Kh}]`))if(o.getAttribute(Kh)===t)return!0;return!1}function FS(e,t,o){if(!e.head)return;let n=Xh(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(FF(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Kh,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function HF(e){let t=Xh();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)FS(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function BF(e,t){let o=Xh();o.styles.set(e,t);for(let n of o.documents.keys())FS(n,e,t)}var Kh,wo,oi=a(()=>{"use strict";Kh="data-wp-hash";typeof process>"u",BF("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");wo={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function Jh(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jF(document)),e.__wpStyleRuntime}function zF(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Zh}]`))if(o.getAttribute(Zh)===t)return!0;return!1}function HS(e,t,o){if(!e.head)return;let n=Jh(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zF(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Zh,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jF(e){let t=Jh();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HS(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function UF(e,t){let o=Jh();o.styles.set(e,t);for(let n of o.documents.keys())HS(n,e,t)}var Zh,po,ni=a(()=>{"use strict";Zh="data-wp-hash";typeof process>"u",UF("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');po={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function zc({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=Gi.useRef(e!==void 0),[i,s]=Gi.useState(()=>t),l=r&&e!==void 0?e:i,d=Gi.useCallback(p=>{r||s(p)},[]);return[l,d]}var Gi,Qh=a(()=>{"use strict";"use client";Gi=c(M(),1)});function BS(){return mp.useContext(eb)}var mp,eb,tb=a(()=>{"use strict";"use client";mp=c(M(),1),eb=mp.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function gp(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=G(r),[,s]=_r.useState(0),l=We(GF).current,d=We(WF).current,p=_r.useRef(0),u=_r.useRef(!0),f=_r.useRef(null),h=_r.useRef(null),g=G(()=>{u.current||(u.current=!0,s(_=>_+1))}),b=G((_,R)=>{d.set(_,R),g()}),w=G(_=>{d.delete(_),g()}),m=G(_=>{let R=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(S=>{R.set(S.element,{...S.registration.metadata??{},index:S.index}),o.current[S.index]=S.element,n&&(n.current[S.index]=S.registration.label!==void 0?S.registration.label:S.registration.textRef?.current?.textContent??S.element.textContent)}),p.current=o.current.length,R});function x(_){if(h.current?.disconnect(),h.current=null,typeof MutationObserver!="function"||_.length<2)return;let R=new MutationObserver(k=>{if(!YF(k))return;let A=null;for(let N of _)if(N.isConnected){if(A&&jS(A,N)>0){R.disconnect(),g();return}A=N}});h.current=R;let S=new Set;for(let k=1;k<_.length;k+=1){let A=qF(_[k-1],_[k]);A&&S.add(A)}S.forEach(k=>R.observe(k,{childList:!0}))}let y=G(()=>{let[_,R]=$F(d),S=m(_),k=f.current,A=!k||k.length!==_.length||_.some((N,D)=>{let U=k[D];return N.index!==U.index||N.element!==U.element||N.registration.index!==U.registration.index||N.registration.metadata!==U.registration.metadata});x(R),f.current=_,u.current=!1,A&&(l.forEach(N=>N(S)),i(S))});j(()=>(!u.current&&f.current&&m(f.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,m]),j(()=>{u.current&&y()}),j(()=>()=>{h.current?.disconnect(),u.current=!0},[]);let E=G(_=>(l.add(_),()=>{l.delete(_)})),v=_r.useMemo(()=>({register:b,unregister:w,subscribeMapChange:E,nextIndexRef:p}),[b,w,E,p]);return(0,zS.jsx)(eb.Provider,{value:v,children:t})}function WF(){return new Map}function GF(){return new Set}function $F(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>jS(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function qF(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function YF(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function jS(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var _r,zS,ob=a(()=>{"use strict";"use client";_r=c(M(),1);to();Ue();Ee();tb();zS=c(C(),1)});function bp(){let[,e]=hp.useState({});return hp.useCallback(()=>{e({})},[])}var hp,nb=a(()=>{"use strict";"use client";hp=c(M(),1)});function KF(e,t="mui"){let o=xp.useRef(void 0),n=bp(),r=e??o.current;return xp.useEffect(()=>{o.current==null&&(US+=1,o.current=`${t}-${US}`,e==null&&n())},[e,t,n]),r}function ri(e,t){if(WS!==void 0){let o=WS();return e??(t?`${t}-${o}`:o)}return KF(e,t)}var xp,US,WS,jc=a(()=>{"use strict";"use client";xp=c(M(),1);jh();nb();US=0;WS=Fc.useId});function yt(e){return ri(e,"base-ui")}var Ko=a(()=>{"use strict";"use client";jc()});function fe(e,t,o,n){let r=!1,i=!1,s=n??Fe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";ht()});var ee={};xt(ee,{cancelOpen:()=>RH,chipRemovePress:()=>iH,clearPress:()=>rH,closePress:()=>oH,closeWatcher:()=>hH,decrementPress:()=>cH,disabled:()=>EH,drag:()=>wH,escapeKey:()=>gH,focusOut:()=>mH,imperativeAction:()=>PH,incrementPress:()=>aH,initial:()=>TH,inputBlur:()=>pH,inputChange:()=>lH,inputClear:()=>dH,inputPaste:()=>uH,inputPress:()=>fH,itemPress:()=>tH,keyboard:()=>xH,linkPress:()=>nH,listNavigation:()=>bH,missing:()=>kH,none:()=>XF,outsidePress:()=>eH,pointer:()=>yH,popupClose:()=>SH,scrub:()=>_H,siblingOpen:()=>CH,swipe:()=>IH,trackPress:()=>sH,triggerFocus:()=>QF,triggerHover:()=>JF,triggerPress:()=>ZF,wheel:()=>vH,windowResize:()=>MH});var XF,ZF,JF,QF,eH,tH,oH,nH,rH,iH,sH,aH,cH,lH,dH,pH,uH,fH,mH,gH,hH,bH,xH,yH,wH,vH,_H,SH,RH,CH,EH,kH,TH,PH,IH,MH,GS=a(()=>{"use strict";XF="none",ZF="trigger-press",JF="trigger-hover",QF="trigger-focus",eH="outside-press",tH="item-press",oH="close-press",nH="link-press",rH="clear-press",iH="chip-remove-press",sH="track-press",aH="increment-press",cH="decrement-press",lH="input-change",dH="input-clear",pH="input-blur",uH="input-paste",fH="input-press",mH="focus-out",gH="escape-key",hH="close-watcher",bH="list-navigation",xH="keyboard",yH="pointer",wH="drag",vH="wheel",_H="scrub",SH="popup-close",RH="cancel-open",CH="sibling-open",EH="disabled",kH="missing",TH="initial",PH="imperative-action",IH="swipe",MH="window-resize"});var ft=a(()=>{"use strict";GS()});function $S(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=BS(),u=$i.useRef(-1),[f,h]=$i.useState(i==null&&t?()=>{if(u.current===-1){let m=p.current;p.current+=1,u.current=m}return u.current}:-1),g=i??f,b=$i.useRef(null),w=$i.useCallback(m=>{let x=b.current;x&&l(x),b.current=m,m&&s(m,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(m=>{let x=b.current?m.get(b.current)?.index:null;x!=null&&h(x)})},[i,d]),{ref:w,index:g}}var $i,qS=a(()=>{"use strict";"use client";$i=c(M(),1);Ee();tb()});var VJ,FJ,YS=a(()=>{"use strict";Ct();VJ=Te.startingStyle,FJ=Te.endingStyle});var KS=a(()=>{"use strict"});var XS=a(()=>{"use strict"});function yp(){return typeof window<"u"}function Et(e){return wp(e)?(e.nodeName||"").toLowerCase():"#document"}function Le(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function $n(e){var t;return(t=(wp(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function wp(e){return yp()?e instanceof Node||e instanceof Le(e).Node:!1}function Ce(e){return yp()?e instanceof Element||e instanceof Le(e).Element:!1}function Ae(e){return yp()?e instanceof HTMLElement||e instanceof Le(e).HTMLElement:!1}function Do(e){return!yp()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Le(e).ShadowRoot}function Yi(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Ot(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function ZS(e){return/^(table|td|th)$/.test(Et(e))}function Uc(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function vp(e){let t=Ce(e)?Ot(e):e;return qi(t.transform)||qi(t.translate)||qi(t.scale)||qi(t.rotate)||qi(t.perspective)||!_p()&&(qi(t.backdropFilter)||qi(t.filter))||NH.test(t.willChange||"")||LH.test(t.contain||"")}function JS(e){let t=Gn(e);for(;Ae(t)&&!qn(t);){if(vp(t))return t;if(Uc(t))return null;t=Gn(t)}return null}function _p(){return rb==null&&(rb=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),rb}function qn(e){return/^(html|body|#document)$/.test(Et(e))}function Ot(e){return Le(e).getComputedStyle(e)}function Wc(e){return Ce(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Gn(e){if(Et(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Do(e)&&e.host||$n(e);return Do(t)?t.host:t}function QS(e){let t=Gn(e);return qn(t)?(e.ownerDocument||e).body:Ae(t)&&Yi(t)?t:QS(t)}function ii(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=QS(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Le(r);if(i){let l=Sp(s);return t.concat(s,s.visualViewport||[],Yi(r)?r:[],l&&o?ii(l):[])}else return t.concat(r,ii(r,[],o))}function Sp(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var NH,LH,qi,rb,it=a(()=>{"use strict";NH=/transform|translate|scale|rotate|perspective|filter/,LH=/paint|layout|strict|content/,qi=e=>!!e&&e!=="none"});function eR(e=!1){let t=Rp.useContext(ib);if(t===void 0&&!e)throw new Error(Be(16));return t}var Rp,ib,sb=a(()=>{"use strict";"use client";Ht();Rp=c(M(),1),ib=Rp.createContext(void 0)});function oR(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:tR.useMemo(()=>{let p={onKeyDown(u){o&&t&&u.key!=="Tab"&&u.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var tR,nR=a(()=>{"use strict";"use client";tR=c(M(),1)});function xe(e){return e?.ownerDocument||document}var Nt=a(()=>{"use strict";it()});function Cp(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Le(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var rR=a(()=>{"use strict";Nt()});function _n(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=ea.useRef(null),l=eR(!0),d=i??l!==void 0,{props:p}=oR({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),u=ea.useCallback(()=>{let g=s.current;ab(g)&&d&&t&&p.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,p.disabled,d]);j(u,[u]);let f=ea.useCallback((g={})=>{let{onClick:b,onMouseDown:w,onKeyUp:m,onKeyDown:x,onPointerDown:y,...E}=g;return Je({onClick(v){if(t){v.preventDefault();return}b?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(Vc(v),x?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,R=v.currentTarget,S=ab(R),k=!r&&VH(R),A=_&&(r?S:!k),N=v.key==="Enter",D=v.key===" ",U=R.getAttribute("role"),P=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&D){if(v.defaultPrevented&&P)return;v.preventDefault(),(!r||S)&&(v.preventBaseUIHandler(),Cp(R,v));return}if(!A||r||!D&&!N){_&&k&&D&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),N&&(v.preventBaseUIHandler(),Cp(R,v)))},onKeyUp(v){if(!t){if(Vc(v),m?.(v),v.target===v.currentTarget&&r&&d&&ab(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Cp(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},p,E)},[t,p,d,r]),h=G(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:h}}function ab(e){return Ae(e)&&e.tagName==="BUTTON"}function VH(e){return Ae(e)&&e.tagName==="A"&&!!e.href}var ea,Ep=a(()=>{"use strict";"use client";ea=c(M(),1);it();Ue();Ee();Qr();sb();nR();rR()});var kp=a(()=>{"use strict";Ep()});function ve(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var Yn=a(()=>{"use strict"});function Ke(e){let t=We(FH,e).current;return t.next=e,j(t.effect),t}function FH(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var si=a(()=>{"use strict";"use client";Ee();to()});var iR=a(()=>{"use strict"});var sR=a(()=>{"use strict"});var aR=a(()=>{"use strict"});var cR=a(()=>{"use strict"});var lR=a(()=>{"use strict"});var cQ,lQ,dR=a(()=>{"use strict";Ct();cQ=Te.startingStyle,lQ=Te.endingStyle});var pR=a(()=>{"use strict";sR();aR();XS();cR();lR();iR();dR()});function GH(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var $H,qH,uR,Ki,Xi,Tp=a(()=>{"use strict";({userAgent:$H,platform:qH,maxTouchPoints:uR}=GH()),Ki=$H.toLowerCase(),Xi=qH.toLowerCase()});var db={};xt(db,{android:()=>mR,apple:()=>lb,ios:()=>cb,linux:()=>KH,mac:()=>gR,windows:()=>YH});var cb,fR,mR,gR,YH,KH,lb,pb=a(()=>{"use strict";Tp();cb=/^i(os$|p)/.test(Xi)||Xi==="macintel"&&uR>1,fR="android",mR=Xi===fR||Ki.includes(fR),gR=!cb&&Xi.startsWith("mac"),YH=Xi.startsWith("win"),KH=!mR&&/^(linux|chrome os)/.test(Xi),lb=gR||cb});var fb={};xt(fb,{blink:()=>ZH,gecko:()=>XH,webkit:()=>ub});var ub,XH,ZH,hR=a(()=>{"use strict";Tp();ub=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),XH=!ub&&Ki.includes("firefox"),ZH=!ub&&Ki.includes("chrom")});var mb={};xt(mb,{voiceOver:()=>JH});var JH,bR=a(()=>{"use strict";pb();JH=lb});var gb={};xt(gb,{jsdom:()=>QH});var QH,xR=a(()=>{"use strict";Tp();QH=/jsdom|happydom/.test(Ki)});var hb={};xt(hb,{iOS:()=>eB});var eB,yR=a(()=>{"use strict";eB="@supports (-webkit-touch-callout: none)"});var Xe={};xt(Xe,{engine:()=>fb,env:()=>gb,mediaQuery:()=>hb,os:()=>db,screenReader:()=>mb});var wR=a(()=>{"use strict";pb();hR();bR();xR();yR()});var Xo=a(()=>{"use strict";wR()});function Pp(e,t){return Yi(e)?e:t}function RR(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Pp(t,o)).overflowY)}function tB(e){if(typeof document>"u")return!1;let t=xe(e);return Le(t).innerWidth-t.documentElement.clientWidth>0}function oB(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=xe(e),n=o.documentElement,r=o.body,i=Pp(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function nB(e){let t=xe(e),o=t.documentElement,n=t.body,r=Pp(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function rB(e){let t=xe(e),o=t.documentElement,n=t.body,r=Le(o),i=0,s=0,l=!1,d=Yo.create();if(Xe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let g=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,vR={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},SR=o.style.scrollBehavior,_R={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,E=o.scrollWidth>o.clientWidth,v=g.overflowY==="scroll"||b.overflowY==="scroll",_=g.overflowX==="scroll"||b.overflowX==="scroll",R=Math.max(0,r.innerWidth-n.clientWidth),S=Math.max(0,r.innerHeight-n.clientHeight),k=parseFloat(b.marginTop)+parseFloat(b.marginBottom),A=parseFloat(b.marginLeft)+parseFloat(b.marginRight),N=Pp(o,n);if(l=oB(e),l){o.style.scrollbarGutter=x,N.style.overflowY="hidden",N.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(o.style.overflowY="scroll"),(E||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:k||S?`calc(100dvh - ${k+S}px)`:"100dvh",width:A||R?`calc(100vw - ${A+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function u(){Object.assign(o.style,vR),Object.assign(n.style,_R),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=SR)}function f(){u(),d.request(p)}p();let h=ve(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&h()}}function Ip(e=!0,t=null){j(()=>{if(e)return iB.acquire(t)},[e,t])}var vR,_R,SR,bb,iB,xb=a(()=>{"use strict";"use client";it();Yn();Xo();Nt();Ee();oo();Un();vR={},_R={},SR="";bb=class{lockCount=0;restore=null;timeoutLock=lo.create();timeoutUnlock=lo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=xe(t),n=o.documentElement,r=o.body,i=Le(n);if(RR(i,n,r)){let l=new i.MutationObserver(()=>{RR(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Xe.os.ios||!tB(t);this.restore=s?nB(t):rB(t)}},iB=new bb});function vo(e){e.preventDefault(),e.stopPropagation()}function CR(e){return"nativeEvent"in e}function Kn(e){return e.pointerType===""&&e.isTrusted?!0:Xe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function ta(e){return Xe.env.jsdom?!1:!Xe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Xe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Oo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function ER(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Zo=a(()=>{"use strict";Xo()});function Lt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Do(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Sn(e,t){let o=e;for(;o;){if(Ce(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Do(o)?o.host:null)}return null}function Ge(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var kR=a(()=>{"use strict";it()});var Gc,yb,$c,qc,wb,Mp,Ap=a(()=>{"use strict";Gc="data-base-ui-focusable",yb="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",$c="ArrowLeft",qc="ArrowRight",wb="ArrowUp",Mp="ArrowDown"});var T={};xt(T,{align:()=>lB,anchorHidden:()=>Sb,closed:()=>_b,endingStyle:()=>aB,open:()=>vb,side:()=>cB,startingStyle:()=>sB});var vb,_b,sB,aB,Sb,cB,lB,TR=a(()=>{"use strict";pp();vb="data-open",_b="data-closed",sB=Wi,aB=Hc,Sb="data-anchor-hidden",cB="data-side",lB="data-align"});var Ie={};xt(Ie,{popupOpen:()=>Dp,pressed:()=>Rb});var Dp,Rb,PR=a(()=>{"use strict";Dp="data-popup-open",Rb="data-pressed"});var dB,pB,uB,fB,mB,oa,IR,Rn,na,ue=a(()=>{"use strict";Ct();TR();PR();dB={[Dp]:""},pB={[Dp]:"",[Rb]:""},uB={[vb]:""},fB={[_b]:""},mB={[Sb]:""},oa={open(e){return e?dB:null}},IR={open(e){return e?pB:null}},Rn={open(e){return e?uB:fB},anchorHidden(e){return e?mB:null}},na={...Rn,...yo}});var DQ,Yc,Op=a(()=>{"use strict";ue();DQ=Ie.popupOpen,Yc="data-trigger-disabled"});function ai(e,t){if(!Ce(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Yc);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Yc);return!1}function Np(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function MR(e){return e.matches("html,body")}function Sr(e){return Ae(e)&&e.matches(yb)}function Eb(e){return Sn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${yb}`)!=null}function Kc(e){return e?e.getAttribute("role")==="combobox"&&Sr(e):!1}function AR(e){if(!e||Xe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Zi(e){return e?e.hasAttribute(Gc)?e:e.querySelector(`[${Gc}]`)||e:null}var uo=a(()=>{"use strict";it();Xo();kR();Ap();Op()});function gB(e,t){return t!=null&&!Oo(t)?0:typeof e=="function"?e():e}function Cn(e,t,o){let n=gB(e,o);return typeof n=="number"?n:n?.[t]}function kb(e){return typeof e=="function"?e():e}function Lp(e,t){return t||e==="click"||e==="mousedown"}function DR(e){return e?.includes("mouse")&&e!=="mousedown"}var Xc=a(()=>{"use strict";Zo();uo()});function hB(e,t){e.current=t.current}function Tb(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=fo.useRef(o),i=fo.useRef(o),s=fo.useRef(null),l=fo.useRef(null),d=Qe();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Cn(r.current,"open"),close:Cn(o,"close")}},[o,s,r,i]),(0,OR.jsx)(NR.Provider,{value:fo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Pb(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=fo.useContext(NR),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:u,timeout:f}=r,[h,g]=fo.useState(!1),b=fo.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function w(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,f.clear()}if(i.current&&!o&&i.current===n){if(g(!1),l){let m=n;return f.start(l,()=>{e.select("open")||i.current&&i.current!==m||w()}),()=>{(b.current||i.current!==m)&&f.clear()}}w()}},[o,n,i,s,l,d,p,f,e]),j(()=>{if(!o)return;let w=p.current,m=i.current;f.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=n,s.current={open:0,close:Cn(d.current,"close")},m!==null&&m!==n?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,fe(ee.none))):(g(!1),w?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,f]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,hB(s,d),f.clear()}},[p,i,s,n,d,f]),fo.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:h}),[i,u,s,h])}var fo,OR,NR,LR=a(()=>{"use strict";"use client";fo=c(M(),1);oo();Ee();Xc();ut();ft();OR=c(C(),1),NR=fo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new lo,currentIdRef:{current:null},currentContextRef:{current:null}})});function no(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Ji=a(()=>{"use strict"});var VR,Vp,FR,Ib=a(()=>{"use strict";VR={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Vp={...VR,position:"fixed",margin:0,top:0,left:0},FR={...VR,position:"absolute"}});var Fp,HR,ra,Mb=a(()=>{"use strict";"use client";Fp=c(M(),1);Ee();Xo();Ib();HR=c(C(),1),ra=Fp.forwardRef(function(t,o){let[n,r]=Fp.useState();return j(()=>{Xe.screenReader.voiceOver&&Xe.engine.webkit&&r("button")},[]),(0,HR.jsx)("span",{...t,ref:o,style:Vp,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Bp(e,t,o){return En(e,ci(t,o))}function Zn(e,t){return typeof e=="function"?e(t):e}function $t(e){return e.split("-")[0]}function No(e){return e.split("-")[1]}function zp(e){return e==="x"?"y":"x"}function Qc(e){return e==="y"?"height":"width"}function _o(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function el(e){return zp(_o(e))}function jR(e,t,o){o===void 0&&(o=!1);let n=No(e),r=el(e),i=Qc(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Zc(s)),[s,Zc(s)]}function UR(e){let t=Zc(e);return[Hp(e),t,Hp(t)]}function Hp(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function wB(e,t,o){switch(e){case"top":case"bottom":return o?t?zR:BR:t?BR:zR;case"left":case"right":return t?xB:yB;default:return[]}}function WR(e,t,o,n){let r=No(e),i=wB($t(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Hp)))),i}function Zc(e){let t=$t(e);return bB[t]+e.slice(t.length)}function vB(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function jp(e){return typeof e!="number"?vB(e):{top:e,right:e,bottom:e,left:e}}function Rr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var ci,En,li,Jc,Xn,bB,BR,zR,xB,yB,Cr=a(()=>{"use strict";ci=Math.min,En=Math.max,li=Math.round,Jc=Math.floor,Xn=e=>({x:e,y:e}),bB={left:"right",right:"left",bottom:"top",top:"bottom"};BR=["left","right"],zR=["right","left"],xB=["top","bottom"],yB=["bottom","top"]});function Er(e,t){return t<0||t>=e.length}function Qi(e,t){return di(e.current,{disabledIndices:t})}function ia(e,t){return di(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function GR(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>di(e,{startingIndex:t,decrement:n,disabledIndices:s}),u,f=!1;if(!r)u=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let h=n?-1:e.length;i&&t!==h?u=-1:(u=n?d:l,f=!0)}else u=p();return{index:Er(e,u)?-1:u,wrapped:f}}function di(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&kr(e,i,n));return i}function kr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!es(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function _B(e){return e.visibility==="hidden"||e.visibility==="collapse"}function es(e,t=e?Ot(e):null){return!e||!e.isConnected||!t||_B(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var sa=a(()=>{"use strict";it()});function RB(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Do(o)?o.host:null}function Db(e){for(let t of Array.from(e.children))if(Et(t)==="summary")return t;return null}function CB(e,t){let o=Db(t);return!!o&&(e===o||de(o,e))}function $R(e){let t=e?Et(e):"";return e!=null&&e.matches(SB)&&(t!=="summary"||e.parentElement!=null&&Et(e.parentElement)==="details"&&Db(e.parentElement)===e)&&(t!=="details"||Db(e)==null)&&(t!=="input"||e.type!=="hidden")}function qR(e){if(!$R(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=RB(t)){let o=t!==e,n=Et(t)==="slot";if(t.hasAttribute("inert")||o&&Et(t)==="details"&&!t.open&&!CB(e,t)||t.hasAttribute("hidden")||!n&&!EB(t,o))return!1}return!0}function EB(e,t){let o=Ot(e);return t?o.display!=="none":es(e,o)}function YR(e){let t=e.tabIndex;if(t<0){let o=Et(e);if(o==="details"||o==="audio"||o==="video"||Ae(e)&&e.isContentEditable)return 0}return t}function Ab(e){if(Et(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function kB(e,t){let o=Ab(e);if(!o)return!0;let n=t.find(r=>{let i=Ab(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Ab(r);return i?.name===o.name&&i.form===o.form})===o}function KR(e){if(Ae(e)&&Et(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ae(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function XR(e,t){KR(e).forEach(o=>{$R(o)&&t.push(o),XR(o,t)})}function ZR(e,t,o){KR(e).forEach(n=>{Ae(n)&&n.matches(t)&&o.push(n),ZR(n,t,o)})}function Up(e){return qR(e)&&YR(e)>=0}function Ob(e){let t=[];return XR(e,t),t.filter(qR)}function tl(e){let t=Ob(e);return t.filter(o=>YR(o)>=0&&kB(o,t))}function JR(e,t){let o=tl(e),n=o.length;if(n===0)return;let r=Lt(xe(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Wp(e){return JR(xe(e).body,1)||e}function Gp(e){return JR(xe(e).body,-1)||e}function ts(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function QR(e){tl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function Nb(e){let t=[];ZR(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var SB,$p=a(()=>{"use strict";it();Nt();uo();sa();SB='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Jo(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...Jo(e,r.id,o)])}function Lb(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var aa=a(()=>{"use strict"});function Jn(e){return`data-base-ui-${e}`}var ol=a(()=>{"use strict"});function ca(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(qp);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Oe;let s=requestAnimationFrame(i);return qp=s,()=>{qp===s&&(cancelAnimationFrame(s),qp=0)}}var qp,Vb=a(()=>{"use strict";ht();qp=0});function rC(e){return e?Do(e)?e.host:rC(e.parentNode):null}function TB(e,t,o,{mark:n=!0}){let r=tC(t,e),i=n?nC(t,oC(r),new Set(r)):[],s=[],l=[];if(o){let d=tC(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);nC(t,oC(p),new Set(p)).forEach(f=>{let h=f.getAttribute("aria-hidden"),g=h!==null&&h!=="false",b=(nl.get(f)||0)+1;nl.set(f,b),s.push(f),b===1&&g&&Yp.add(f),g||f.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(rl.get(d)||0)+1;rl.set(d,p),l.push(d),p===1&&d.setAttribute(eC,"")}),Fb+=1,()=>{s.forEach(d=>{let p=(nl.get(d)||0)-1;nl.set(d,p),p||(Yp.has(d)||d.removeAttribute("aria-hidden"),Yp.delete(d))}),n&&l.forEach(d=>{let p=(rl.get(d)||0)-1;rl.set(d,p),p||d.removeAttribute(eC)}),Fb-=1,Fb||(nl=new WeakMap,Yp=new WeakSet,rl=new WeakMap)}}function Hb(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=xe(e[0]).body;return TB(e,r,o,{mark:n})}var eC,nl,Yp,rl,Fb,tC,oC,nC,iC=a(()=>{"use strict";it();Nt();eC="data-base-ui-inert",nl=new WeakMap,Yp=new WeakSet,rl=new WeakMap,Fb=0;tC=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=rC(o);return e.contains(n)?n:null}).filter(o=>o!=null),oC=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},nC=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Et(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var sC,Kp,PB,IB,gee,hee,aC,cC,lC,os=a(()=>{"use strict";sC={style:{transition:"none"}},Kp="data-base-ui-click-trigger",PB="data-base-ui-swipe-ignore",IB="data-swipe-ignore",gee=`[${PB}]`,hee=`[${IB}]`,aC={fallbackAxisSide:"none"},cC={fallbackAxisSide:"end"},lC={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Xp(e={}){let{ref:t,container:o,componentProps:n=Fe,elementProps:r}=e,i=ri(),l=zb()?.portalNode,[d,p]=lt.useState(null),[u,f]=lt.useState(null),h=G(m=>{m!==null&&f(m)}),g=lt.useRef(null);j(()=>{if(o===null){g.current&&(g.current=null,f(null),p(null));return}let m=(o&&(wp(o)?o:o.current))??l??document.body;if(m==null){g.current&&(g.current=null,f(null),p(null));return}g.current!==m&&(g.current=m,f(null),p(m))},[o,l]);let b=ie("div",n,{ref:[t,h],props:[{id:i,[MB]:""},r]}),w=d&&b?Bb.createPortal(b,d):null;return{node:u,nodeId:lt.isValidElement(b)?b.props.id:void 0,subtree:w}}var lt,Bb,ns,dC,zb,MB,il,Zp=a(()=>{"use strict";"use client";lt=c(M(),1),Bb=c(jn(),1);it();Yn();Ji();jc();Ee();Ue();ht();Mb();$p();ut();ft();ol();Ne();os();ns=c(C(),1),dC=lt.createContext(null),zb=()=>lt.useContext(dC),MB=Jn("portal");il=lt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:u,nodeId:f,subtree:h}=Xp({container:l,ref:o,componentProps:t,elementProps:p}),g=lt.useRef(null),b=lt.useRef(null),w=lt.useRef(null),m=lt.useRef(null),[x,y]=lt.useState(null),E=lt.useRef(!1),v=x?.modal,_=x?.open,R=!!x&&!x.modal&&x.open&&!!u;lt.useEffect(()=>{if(!u||v)return;function k(A){u&&A.relatedTarget&&ts(A)&&(A.type==="focusin"?E.current&&(Nb(u),E.current=!1):(QR(u),E.current=!0))}return no(ve(u,"focusin",k,!0),ve(u,"focusout",k,!0))},[u,v]),j(()=>{!u||_!==!0||!E.current||(Nb(u),E.current=!1)},[_,u]);let S=lt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:b,beforeInsideRef:w,afterInsideRef:m,portalNode:u,setFocusManagerState:y}),[u]);return(0,ns.jsxs)(lt.Fragment,{children:[h,(0,ns.jsxs)(dC.Provider,{value:S,children:[R&&u&&(0,ns.jsx)(ra,{"data-type":"outside",ref:g,onFocus:k=>{if(ts(k,u))w.current?.focus();else{let A=x?x.domReference:null;Gp(A)?.focus()}}}),R&&u&&(0,ns.jsx)("span",{role:d,"aria-owns":f,style:lC}),u&&Bb.createPortal(s,u),R&&u&&(0,ns.jsx)(ra,{"data-type":"outside",ref:b,onFocus:k=>{if(ts(k,u))m.current?.focus();else{let A=x?x.domReference:null;Wp(A)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,fe(ee.focusOut,k.nativeEvent))}}})]})]})})});function pC(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var uC=a(()=>{"use strict"});var rs,AB,DB,OB,pi,Qo,Tr=a(()=>{"use strict";"use client";rs=c(M(),1),AB=c(C(),1),DB=rs.createContext(null),OB=rs.createContext(null),pi=()=>rs.useContext(DB)?.id||null,Qo=e=>{let t=rs.useContext(OB);return e??t}});function NB(e,t){let o=Le(Ge(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Kn(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function jb(){ui=ui.filter(e=>e.deref()?.isConnected)}function mC(e){jb(),e&&Et(e)!=="body"&&(ui.push(new WeakRef(e)),ui.length>fC&&(ui=ui.slice(-fC)))}function gC(){return jb(),ui[ui.length-1]?.deref()}function LB(e){return e?Up(e)?e:tl(e)[0]||e:null}function hC(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=Ob(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Up(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function al(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:h,beforeContentFocusGuardRef:g,externalTree:b,getInsideElements:w}=e,m=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:E,dataRef:v}=t.context,_=G(()=>v.current.floatingContext?.nodeId),R=r===!1,S=Kc(x)&&R,k=Ke(r),A=Ke(i),N=Ke(s),D=Ke(u),U=Ke(m),P=Qo(b),O=zb(),I=qt.useRef(!1),F=qt.useRef(!1),Q=qt.useRef(!1),z=qt.useRef(null),L=qt.useRef(""),H=qt.useRef(""),q=qt.useRef(null),W=qt.useRef(null),J=$o(q,g,O?.beforeInsideRef),V=$o(W,O?.afterInsideRef),$=Qe(),Z=Qe(),Y=co(),me=O!=null,te=Zi(y),ge=G((oe=te)=>oe?tl(oe):[]),_e=G(()=>w?.().filter(oe=>oe!=null)??[]);qt.useEffect(()=>{if(n||!d)return;function oe(ae){ae.key==="Tab"&&de(te,Lt(xe(te)))&&ge().length===0&&!S&&vo(ae)}let he=xe(te);return ve(he,"keydown",oe)},[n,te,d,S,ge]),qt.useEffect(()=>{if(n||!m)return;let oe=xe(te);function he(){Q.current=!1}function ae(qe){let le=Ge(qe),Me=_e(),ne=de(y,le)||de(x,le)||de(O?.portalNode,le)||Me.some(Pe=>Pe===le||de(Pe,le));Q.current=!ne,H.current=qe.pointerType||"keyboard",Sn(le,`[${Kp}]`)&&(F.current=!0,Z.start(0,()=>{F.current=!1}))}function Se(){H.current="keyboard"}return no(ve(oe,"pointerdown",ae,!0),ve(oe,"pointerup",he,!0),ve(oe,"pointercancel",he,!0),ve(oe,"keydown",Se,!0),he)},[n,y,x,te,m,O,Z,_e]),qt.useEffect(()=>{if(n||!p)return;let oe=xe(te);function he(){F.current=!0,Z.start(0,()=>{F.current=!1})}function ae(Me){let ne=Ge(Me);Up(ne)&&(z.current=ne)}function Se(Me){let ne=Me.relatedTarget,Pe=Me.currentTarget,ot=Ge(Me);d&&ne==null&&ot!=null&&de(y,ot)&&mC(ot),queueMicrotask(()=>{let ct=_(),B=t.context.triggerElements,K=_e(),ke=ne?.hasAttribute(Jn("focus-guard"))&&[q.current,W.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,vn(h),vn(f)].includes(ne),re=!(de(x,ne)||de(y,ne)||de(ne,y)||de(O?.portalNode,ne)||K.some(pe=>pe===ne||de(pe,ne))||B.hasMatchingElement(pe=>de(pe,ne))||ke||P&&(Jo(P.nodesRef.current,ct).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Lb(P.nodesRef.current,ct).find(pe=>[pe.context?.elements.floating,Zi(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Pe===x&&te&&hC(te),l&&Pe!==x&&!es(ot)&&Lt(oe)===oe.body){if(Ae(te)&&(te.focus(),l==="popup")){Y.request(()=>{te.focus()});return}let pe=ge(),Rt=z.current,pt=(Rt&&pe.includes(Rt)?Rt:null)||pe[pe.length-1]||te;Ae(pt)&&pt.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(S||!d)&&ne&&re&&!F.current&&(S||ne!==gC())&&(I.current=!0,t.setOpen(!1,fe(ee.focusOut,Me)))})}function qe(){Q.current||(v.current.insideReactTree=!0,$.start(0,()=>{v.current.insideReactTree=!1}))}let le=Ae(x)?x:null;if(!(!y&&!le))return no(le&&ve(le,"focusout",Se),le&&ve(le,"pointerdown",he),y&&ve(y,"focusin",ae),y&&ve(y,"focusout",Se),y&&O&&ve(y,"focusout",qe,!0))},[n,x,y,te,d,P,O,t,p,l,ge,S,_,v,$,Z,Y,f,h,_e]),qt.useEffect(()=>{if(n||!y||!m)return;let oe=Array.from(O?.portalNode?.querySelectorAll(`[${Jn("portal")}]`)||[]),ae=(P?Lb(P.nodesRef.current,_()):[]).find(Pe=>Kc(Pe.context?.elements.domReference||null))?.context?.elements.domReference,qe=[...[y,...oe,q.current,W.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,..._e()],ae,vn(h),vn(f),S?x:null].filter(Pe=>Pe!=null),le=Hb(qe,{ariaHidden:d||S,mark:!1}),Me=[y,...oe].filter(Pe=>Pe!=null),ne=Hb(Me);return()=>{ne(),le()}},[m,n,x,y,d,O,S,P,_,f,h,_e]),j(()=>{if(!m||n||!Ae(te))return;L.current="",H.current="";let oe=xe(te),he=Lt(oe);queueMicrotask(()=>{let ae=k.current,Se=typeof ae=="function"?ae(D.current||""):ae;if(Se===void 0||Se===!1||de(te,he))return;let le=null,Me=()=>(le==null&&(le=ge(te)),le[0]||te),ne;Se===!0||Se===null?ne=Me():ne=vn(Se),ne=ne||Me();let Pe=de(te,Lt(oe)),ot=v.current.openEvent,ct=ot?.type==="mousedown"&&Kn(ot);ca(ne,{sync:ct,preventScroll:ne===te,shouldFocus(){if(!U.current)return!1;if(Pe)return!0;let B=Lt(oe);return!(B!==ne&&de(te,B))}})})},[n,m,te,ge,k,D,U,v]);let ce=qt.useRef(null);j(()=>{if(n||!te){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let oe=xe(te),he=Lt(oe),ae=D.current==null;mC(he);function Se(le){if(le.open||(L.current=NB(le.nativeEvent,H.current)),(le.reason===ee.focusOut&&le.triggerElement?.hasAttribute(Jn("focus-guard"))||le.reason===ee.triggerHover&&le.nativeEvent.type==="mouseleave")&&(I.current=!0),le.reason===ee.outsidePress)if(le.nested)I.current=!1;else if(Kn(le.nativeEvent)||ta(le.nativeEvent))I.current=!1;else{let Me=!1;xe(te).createElement("div").focus({get preventScroll(){return Me=!0,!1}}),Me?I.current=!1:I.current=!0}}E.on("openchange",Se);function qe(le){let Me=A.current,ne=typeof Me=="function"?Me(le):Me;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Pe=x?.isConnected?x:null,ot=he?.isConnected&&Et(he)!=="body"?he:null,ct=ae?ot||Pe:Pe||ot;return ct||(ct=gC()||null),typeof ne=="boolean"?ct:vn(ne)||ct||null}return()=>{E.off("openchange",Se);let le=Lt(oe),Me=_e(),ne=de(y,le)||Me.some(K=>K===le||de(K,le))||P&&Jo(P.nodesRef.current,_(),!1).some(K=>de(K.context?.elements.floating,le)),Pe=A.current,ot=L.current,ct=qe(ot),B={cancelled:!1};ce.current=B,queueMicrotask(()=>{ce.current===B&&(ce.current=null);let K=LB(ct),ke=N.current??typeof Pe!="boolean";if(!B.cancelled&&Pe&&!I.current&&Ae(K)&&(!(!ke&&K!==le&&le!==oe.body)||ne)){let re={preventScroll:!0};ot==="keyboard"&&(re.focusVisible=!0),K.focus(re)}I.current=!1})}},[n,y,te,A,N,D,E,P,x,_,_e]),j(()=>{if(!Xe.engine.webkit||m||!y)return;let oe=Lt(xe(y));!Ae(oe)||!Sr(oe)||de(y,oe)&&oe.blur()},[m,y]),j(()=>{if(!(n||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:p,open:m,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[n,O,d,m,t,p,x]),j(()=>{if(!(n||!te))return hC(te),()=>{queueMicrotask(jb)}},[n,te]);let be=!n&&(d?!S:!0)&&(me||d);return(0,sl.jsxs)(qt.Fragment,{children:[be&&(0,sl.jsx)(ra,{"data-type":"inside",ref:J,onFocus:oe=>{if(d){let he=ge();ca(he[he.length-1])}else O?.portalNode&&(I.current=!1,ts(oe,O.portalNode)?Wp(x)?.focus():vn(h??O.beforeOutsideRef)?.focus())}}),o,be&&(0,sl.jsx)(ra,{"data-type":"inside",ref:V,onFocus:oe=>{d?ca(ge()[0]):O?.portalNode&&(p&&(I.current=!0),ts(oe,O.portalNode)?Gp(x)?.focus():vn(f??O.afterOutsideRef)?.focus())}})]})}var qt,sl,fC,ui,bC=a(()=>{"use strict";"use client";qt=c(M(),1);it();Yn();Ji();Ys();si();Ue();Ee();oo();Xo();Un();Nt();Mb();uo();Zo();$p();aa();sa();ut();ft();ol();Vb();iC();Zp();Tr();os();Gh();sl=c(C(),1);fC=20,ui=[]});function ll(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=ee.triggerPress}=t,p=e.context.dataRef,u=cl.useRef(void 0),f=co(),h=Qe(),g=cl.useMemo(()=>{function b(m,x,y,E){let v=fe(d,x,y);m&&E==="touch"&&l>0?h.start(l,()=>{e.setOpen(!0,v)}):e.setOpen(m,v)}function w(m,x,y){let E=p.current.openEvent,v=e.select("domReferenceElement")!==x;return m&&v||!m||!r?!0:E&&(typeof s=="function"?s():s)?!y(E.type):!1}return{onPointerDown(m){u.current=Oo(m.pointerType,!0)&&ta(m.nativeEvent)?"virtual":m.pointerType},onMouseDown(m){let x=u.current,y=m.nativeEvent,E=e.select("open");if(m.button!==0||n==="click"||Oo(x,!0)&&i)return;let v=w(E,m.currentTarget,k=>k==="click"||k==="mousedown"),_=Ge(y),R=Sr(_);if(R||x==="virtual"){b(v,y,R?_:m.currentTarget,x);return}let S=m.currentTarget;f.request(()=>{b(v,y,S,x)})},onClick(m){if(n==="mousedown-only")return;let x=u.current;if(n==="mousedown"&&x){u.current=void 0;return}if(Oo(x,!0)&&i)return;let y=e.select("open"),E=w(y,m.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");b(E,m.nativeEvent,m.currentTarget,x)},onKeyDown(){u.current=void 0}}},[p,n,i,d,e,s,r,f,h,l]);return cl.useMemo(()=>o?{reference:g}:Fe,[o,g])}var cl,xC=a(()=>{"use strict";"use client";cl=c(M(),1);Un();oo();ht();uo();Zo();ut();ft()});function VB(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,h=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),f-=o||0,h-=n||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,h=l&&t.y!=null?t.y:h),r=!0,{width:p,height:u,x:f,y:h,top:h,right:f+p,bottom:h+u,left:f}}}}function yC(e){return e!=null&&e.clientX!=null}function Ub(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=So.useRef(!1),p=So.useRef(null),[u,f]=So.useState(),[h,g]=So.useState([]),b=G(E=>{e.set("positionReference",E)}),w=G((E,v,_)=>{d.current||l.current.openEvent&&!yC(l.current.openEvent)||e.set("positionReference",VB(_??s,{x:E,y:v,axis:n,dataRef:l,pointerType:u}))}),m=G(E=>{r?p.current||(w(E.clientX,E.clientY,E.currentTarget),g([])):w(E.clientX,E.clientY,E.currentTarget)}),x=Oo(u)?i:r;So.useEffect(()=>{if(!o){b(s);return}if(!x)return;function E(){p.current?.(),p.current=null}let v=Le(i);function _(R){let S=Ge(R);de(i,S)?E():w(R.clientX,R.clientY)}return!l.current.openEvent||yC(l.current.openEvent)?p.current=ve(v,"mousemove",_):b(s),E},[x,o,i,l,s,e,w,b,h]),So.useEffect(()=>()=>{e.set("positionReference",null)},[e]),So.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),So.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=So.useMemo(()=>{function E(v){f(v.pointerType)}return{onPointerDown:E,onPointerEnter:E,onMouseMove:m,onMouseEnter:m}},[m]);return So.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var So,wC=a(()=>{"use strict";"use client";So=c(M(),1);Yn();Ue();it();uo();Zo()});function FB(){return!1}function HB(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function is(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=FB,bubbles:l,externalTree:d}=t,p=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:h}=e.context,g=Qo(d),b=G(typeof r=="function"?r:()=>!1),w=typeof r=="function"?b:r,m=w!==!1,x=G(()=>i),{escapeKey:y,outsidePress:E}=HB(l),v=ro.useRef(!1),_=ro.useRef(!1),R=ro.useRef(!1),S=ro.useRef(!1),k=ro.useRef(!1),A=ro.useRef(""),N=ro.useRef(null),D=Qe(),U=Qe(),P=Qe(),O=G(()=>{U.clear(),f.current.insideReactTree=!1}),I=G(V=>{let $=f.current.floatingContext?.nodeId;return(g?Jo(g.nodesRef.current,$):[]).some(Y=>Y.context?.open&&!Y.context.dataRef.current[V])}),F=G(V=>Np(V,e.select("floatingElement"))||Np(V,e.select("domReferenceElement"))),Q=G(V=>{s()&&e.setOpen(!1,fe(ee.triggerPress,V.nativeEvent))}),z=G(V=>{if(!p||!o||!n||V.key!=="Escape")return;let $=CR(V)?V.nativeEvent:V;if(k.current||$.isComposing||!y&&I("__escapeKeyBubbles"))return;let Z=fe(ee.escapeKey,$);e.setOpen(!1,Z),Z.isCanceled||V.preventDefault(),!y&&!Z.isPropagationAllowed&&V.stopPropagation()}),L=G(()=>{f.current.insideReactTree=!0,U.start(0,O)}),H=G(V=>{if(!p||!o||V.button!==0)return;let $=Ge(V.nativeEvent);de(e.select("floatingElement"),$)&&(v.current||(v.current=!0,_.current=!1))}),q=G(V=>{!p||!o||(V.defaultPrevented||V.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});ro.useEffect(()=>{function V($){$.open||(S.current=!1)}return h.on("openchange",V),()=>{h.off("openchange",V)}},[h]),ro.useEffect(()=>O,[O]),ro.useEffect(()=>{if(!p||!o)return p||(S.current=!1,k.current=!1,A.current="",N.current=null),O;f.current.__escapeKeyBubbles=y,f.current.__outsidePressBubbles=E;let V=new lo,$=xe(u);function Z(){P.clear(),k.current=!0}function Y(){k.current=!0,P.start(Xe.engine.webkit?5:0,()=>{k.current=!1})}function me(){R.current=!0,V.start(0,()=>{R.current=!1})}function te(){v.current=!1,_.current=!1}function ge(){let B=A.current,K=B==="pen"||!B?"mouse":B,ke=x(),re=typeof ke=="function"?ke():ke;return typeof re=="string"?re:re[K]}function _e(B){let K=ge();return K==="intentional"&&B.type!=="click"||K==="sloppy"&&B.type==="click"}function ce(B){let K=f.current.floatingContext?.nodeId,ke=g&&Jo(g.nodesRef.current,K).some(re=>Np(B,re.context?.elements.floating));return F(B)||ke}function be(B){if(_e(B)){B.type!=="click"&&!F(B)&&(V.clear(),R.current=!1),O();return}if(f.current.insideReactTree){O();return}let K=Ge(B),ke=`[${Jn("inert")}]`,re=Ce(K)?K.getRootNode():null,pe=Array.from((Do(re)?re:xe(e.select("floatingElement"))).querySelectorAll(ke)),Rt=e.context.triggerElements;if(K&&(Rt.hasElement(K)||Rt.hasMatchingElement(Ze=>de(Ze,K))))return;let pt=Ce(K)?K:null;for(;pt&&!qn(pt);){let Ze=Gn(pt);if(qn(Ze)||!Ce(Ze))break;pt=Ze}if(!(pe.length&&Ce(K)&&!MR(K)&&!de(K,e.select("floatingElement"))&&pe.every(Ze=>!de(pt,Ze)))){if(Ae(K)&&!("touches"in B)){let Ze=qn(K),Dt=Ot(K),Mo=/auto|scroll/,Zr=Ze||Mo.test(Dt.overflowX),vr=Ze||Mo.test(Dt.overflowY),Ao=Zr&&K.clientWidth>0&&K.scrollWidth>K.clientWidth,bn=vr&&K.clientHeight>0&&K.scrollHeight>K.clientHeight,Wo=Dt.direction==="rtl",xn=bn&&(Wo?B.offsetX<=K.offsetWidth-K.clientWidth:B.offsetX>K.clientWidth),Pt=Ao&&B.offsetY>K.clientHeight;if(xn||Pt)return}if(!ce(B)){if(ge()==="intentional"){if(B.detail!==0&&!Kn(B)&&!S.current)return;if(R.current){V.clear(),R.current=!1;return}}typeof w=="function"&&!w(B)||I("__outsidePressBubbles")||(e.setOpen(!1,fe(ee.outsidePress,B)),O())}}}function oe(B){ge()!=="sloppy"||B.pointerType==="touch"||!e.select("open")||!o||F(B)||be(B)}function he(B){if(ge()!=="sloppy"||!e.select("open")||!o||F(B))return;let K=B.touches[0];K&&(N.current={startTime:Date.now(),startX:K.clientX,startY:K.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},D.start(1e3,()=>{N.current&&(N.current.dismissOnTouchEnd=!1,N.current.dismissOnMouseDown=!1)}))}function ae(B,K){let ke=Ge(B);if(!ke)return;let re=ve(ke,B.type,()=>{K(B),re()})}function Se(B){A.current="touch",ae(B,he)}function qe(B){D.clear(),B.type==="pointerdown"&&(B.button===0&&(S.current=!0),A.current=B.pointerType),!(B.type==="mousedown"&&N.current&&!N.current.dismissOnMouseDown)&&ae(B,K=>{K.type==="pointerdown"?oe(K):be(K)})}function le(B){if(B.type==="pointercancel"&&(S.current=!1),!v.current)return;let K=_.current;if(te(),ge()==="intentional"){if(B.type==="pointercancel"){K&&me();return}if(!ce(B)){if(K){me();return}typeof w=="function"&&!w(B)||(V.clear(),R.current=!0,O())}}}function Me(B){if(ge()!=="sloppy"||!N.current||F(B))return;let K=B.touches[0];if(!K)return;let ke=Math.abs(K.clientX-N.current.startX),re=Math.abs(K.clientY-N.current.startY),pe=Math.sqrt(ke*ke+re*re);pe>5&&(N.current.dismissOnTouchEnd=!0),pe>10&&(be(B),D.clear(),N.current=null)}function ne(B){ae(B,Me)}function Pe(B){ge()!=="sloppy"||!N.current||F(B)||(N.current.dismissOnTouchEnd&&be(B),D.clear(),N.current=null)}function ot(B){ae(B,Pe)}let ct=no(n&&no(ve($,"keydown",z),ve($,"compositionstart",Z),ve($,"compositionend",Y)),m&&no(ve($,"click",qe,!0),ve($,"pointerdown",qe,!0),ve($,"pointerup",le,!0),ve($,"pointercancel",le,!0),ve($,"mousedown",qe,!0),ve($,"mouseup",le,!0),ve($,"touchstart",Se,{capture:!0,passive:!0}),ve($,"touchmove",ne,{capture:!0,passive:!0}),ve($,"touchend",ot,{capture:!0,passive:!0})));return()=>{ct(),V.clear(),te(),R.current=!1}},[f,u,n,m,w,p,o,y,E,z,O,x,I,F,g,e,D,P]);let W=ro.useMemo(()=>({onKeyDown:z,onPointerDown:Q,onClick:Q}),[z,Q]),J=ro.useMemo(()=>({onKeyDown:z,onPointerDown:q,onMouseDown:q,onClickCapture:L,onMouseDownCapture(V){L(),H(V)},onPointerDownCapture(V){L(),H(V)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[z,L,H,q]);return ro.useMemo(()=>o?{reference:W,floating:J,trigger:W}:{},[o,W,J])}var ro,vC=a(()=>{"use strict";"use client";ro=c(M(),1);Yn();Ji();Nt();Ue();oo();it();Xo();Tr();ut();ft();ol();uo();Zo();aa()});var _C=a(()=>{"use strict"});var la,Jp=a(()=>{"use strict";Ht();ut();ft();la=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Be(99,this.componentName,t,this.componentName));o.setOpen(!0,fe(ee.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,fe(ee.imperativeAction))}}});function SC(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),j(()=>{let f={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ce(d)&&(f.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(f.positionReference=d),n.update(f)},[l,r,d,p,n]),n.context.onOpenChange=u,n.context.nested=i,n}var RC=a(()=>{"use strict";"use client";Ee();it()});function Qp(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=G(r),{mounted:d,setMounted:p,transitionStatus:u}=Wn(t,!1,!1,s),f=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let h=Wb.useRef(d),g=Wb.useRef(!1),b=bp(),w=()=>{h.current=!1,p(!1),i()};j(()=>{h.current=d,g.current&&(g.current=!1,!t&&d&&w())});let m=G(()=>{if(h.current){if(t){g.current=!0,b();return}w()}});return xo({enabled:d&&!t&&!f,open:t,ref:o,onComplete(){t||m()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:m}}var Wb,Gb=a(()=>{"use strict";"use client";Wb=c(M(),1);Ue();Ee();nb();Js();ti()});function kC(e){return t=>t==="touch"?e.current:!0}function eu(e,t=!1){let o=ri(),n=pi()!=null,r=We(()=>e(o,n)).current;return SC({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function tu({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function CC(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function BB(e,t){let o=$b.useRef(null);return G(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),CC(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),CC(t))})}function qb(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function Yb(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function TC(e,t,o,n={}){let r=o.reason,i=r===ee.triggerHover,s=t&&r===ee.triggerFocus,l=!t&&(r===ee.triggerPress||r===ee.escapeKey),d=Yb(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let u=qb(e.state,t,o.trigger,d()),f={...n.extraState,...u};s?f.instantType="focus":l?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?EC.flushSync(p):p()}function ou(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=BB(e,o),s=G(d=>{let p=o.select("open"),u=o.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...p?n:null};o.update(f);return}if(u==null&&p&&!o.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(f)}}),l=G(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function nu(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=$b.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let h=e.context.triggerElements.getById(u);if(h)n.current=u,h!==e.state.activeTriggerElement&&(p.activeTriggerElement=h);else{for(let[g,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g;break}p.activeTriggerId===void 0&&(n.current===u?f=u:n.current=null)}}else n.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let h=e.context.triggerElements.entries().next();if(!h.done){let[g,b]=h.value;p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),f&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let h=fe(ee.none);e.setOpen(!1,h),h.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function ru(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=Qp({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return We(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function iu(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe})},[e])}function PC(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var $b,EC,da,Kb=a(()=>{"use strict";"use client";$b=c(M(),1),EC=c(jn(),1);ht();jc();Ue();Ee();to();Ap();Tr();RC();Gb();ut();ft();da={tabIndex:-1,[Gc]:""}});var Qn,IC=a(()=>{"use strict";Qn=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var MC=a(()=>{"use strict"});function dl(){return{s:UB,v:void 0,o:null,p:null}}function WB(e){return e instanceof DC?e.deref():e}function GB(e,t={}){let o=dl(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,u=!1;function f(){l>=r&&(s=o,o=dl(),l=0)}function h(){let g=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let E=arguments[x];if(typeof E=="function"||typeof E=="object"&&E!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let _=v.get(E);_===void 0?(g=dl(),v.set(E,g)):g=_}else{let v=g.p;v===null&&(g.p=v=new Map);let _=v.get(E);_===void 0?(g=dl(),v.set(E,g),l++):g=_}}if(g.s===su)return g.v;if(s!==null){let x=s;for(let y=0,E=b;y<E;y++){let v=arguments[y],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let R=x.o;_=R!==null?R.get(v):void 0}else{let R=x.p;_=R!==null?R.get(v):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===su){let y=g;return y.s=su,y.v=x.v,f(),x.v}}let w=g,m=e.apply(null,arguments);if(p++,n){let x=WB(d);x!=null&&n(x,m)&&(m=x,p!==0&&p--),d=typeof m=="object"&&m!==null||typeof m=="function"?new DC(m):m}return w.s=su,w.v=m,i&&f(),m}return h.clearCache=()=>{o=dl(),s=null,l=0,h.resetResultsCount()},h.resultsCount=()=>p,h.resetResultsCount=()=>{p=0},h}function $B(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function qB(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function YB(e){let t=Array.isArray(e[0])?e[0]:e;return qB(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function OC(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),$B(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let u={...o,...d},{memoize:f,memoizeOptions:h=[],argsMemoize:g=GB,argsMemoizeOptions:b=[]}=u,w=AC(h),m=AC(b),x=YB(r),y=f(function(){return i++,p.apply(null,arguments)},...w),E=!0,v=g(function(){s++;let{length:R}=x,S=new Array(R);for(let k=0;k<R;k++)S[k]=x[k].apply(null,arguments);return l=y.apply(null,S),l},...m);return Object.assign(v,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(n,{withTypes:()=>n}),n}function KB(e){let t;return{get(o){return t&&e(t.key,o)?t.value:Xb},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function XB(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return Xb}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:u}=p;for(let f=0;f<u;f++){let h=p[f];if(d(h.value,l))return h}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function JB(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function Zb(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=ZB,maxSize:r=1,resultEqualityCheck:i}=o,s=JB(n),l=0,d=r<=1?KB(s):XB(r,s);function p(){let u=d.get(arguments);if(u===Xb){if(u=e.apply(null,arguments),l++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,l!==0&&l--)}d.put(arguments,u)}return u}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var zB,jB,DC,UB,su,Xb,AC,ZB,Jb=a(()=>{"use strict";zB=class{constructor(e){this.value=e}deref(){return this.value}},jB=()=>typeof WeakRef>"u"?zB:WeakRef,DC=jB(),UB=0,su=1;Xb=Symbol("NOT_FOUND");AC=e=>Array.isArray(e)?e:[e];ZB=(e,t)=>e===t});var NC=a(()=>{"use strict";Jb()});var LC,QB,ez,xoe,VC=a(()=>{"use strict";Ht();Jb();NC();LC={maxSize:1,equalityCheck:Object.is},QB=OC({memoize:Zb,memoizeOptions:LC}),ez=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...LC,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[f=>f,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(Be(2));return(f,h,g,b)=>{let w=f.__cacheKey__;w||(w={id:i},f.__cacheKey__=w,i+=1);let m=r.get(w);if(!m){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),m=QB(...x),m.selectorArgs=y,r.set(w,m)}switch(p){case 3:m.selectorArgs[2]=b;case 2:m.selectorArgs[1]=g;case 1:m.selectorArgs[0]=h;case 0:default:}switch(p){case 0:return m(f);case 1:return m(f,h);case 2:return m(f,h,g);default:return m(f,h,g,b)}}}},xoe=ez()});var HC=Ye(FC=>{"use strict";var pa=M();function tz(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var oz=typeof Object.is=="function"?Object.is:tz,nz=pa.useState,rz=pa.useEffect,iz=pa.useLayoutEffect,sz=pa.useDebugValue;function az(e,t){var o=t(),n=nz({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return iz(function(){r.value=o,r.getSnapshot=t,Qb(r)&&i({inst:r})},[e,o,t]),rz(function(){return Qb(r)&&i({inst:r}),e(function(){Qb(r)&&i({inst:r})})},[e]),sz(o),o}function Qb(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!oz(e,o)}catch{return!0}}function cz(e,t){return t()}var lz=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?cz:az;FC.useSyncExternalStore=pa.useSyncExternalStore!==void 0?pa.useSyncExternalStore:lz});var pl=Ye((voe,BC)=>{"use strict";BC.exports=HC()});var jC=Ye(zC=>{"use strict";var au=M(),dz=pl();function pz(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var uz=typeof Object.is=="function"?Object.is:pz,fz=dz.useSyncExternalStore,mz=au.useRef,gz=au.useEffect,hz=au.useMemo,bz=au.useDebugValue;zC.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=mz(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=hz(function(){function d(g){if(!p){if(p=!0,u=g,g=n(g),r!==void 0&&s.hasValue){var b=s.value;if(r(b,g))return f=b}return f=g}if(b=f,uz(u,g))return b;var w=n(g);return r!==void 0&&r(b,w)?(u=g,b):(u=g,f=w)}var p=!1,u,f,h=o===void 0?null:o;return[function(){return d(t())},h===null?void 0:function(){return d(h())}]},[t,o,n,r]);var l=fz(e,i[0],i[1]);return gz(function(){s.hasValue=!0,s.value=l},[l]),bz(l),l}});var WC=Ye((Soe,UC)=>{"use strict";UC.exports=jC()});function $C(){return tx}function qC(e){ex.push(e)}function ul(e){let t=(o,n)=>{let r=We(xz).current,i;try{tx=r;for(let s of ex)s.before(r);i=e(o,n);for(let s of ex)s.after(r);r.didInitialize=!0}finally{tx=void 0}return i};return t.displayName=e.displayName||e.name,t}function cu(e){return GC.forwardRef(ul(e))}function xz(){return{didInitialize:!1}}var GC,ex,tx,ua=a(()=>{"use strict";GC=c(M(),1);to();ex=[]});function lu(e,t,o,n,r){return wz(e,t,o,n,r)}function vz(e,t,o,n,r){let i=YC.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,ox.useSyncExternalStore)(e.subscribe,i,i)}function _z(e,t,o,n,r){let i=$C();if(!i)return vz(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function Sz(e,t,o,n,r){return(0,KC.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var YC,ox,KC,yz,wz,du=a(()=>{"use strict";YC=c(M(),1),ox=c(pl(),1),KC=c(WC(),1);sp();ua();yz=Ks(19),wz=yz?_z:Sz;qC({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,ox.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var pu,nx=a(()=>{"use strict";du();pu=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return lu(this,t,o,n,r)}}});var ss,en,XC=a(()=>{"use strict";"use client";ss=c(M(),1);nx();du();Ue();Ee();ht();en=class extends pu{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){ss.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){ss.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return ss.useDebugValue(t),lu(this,this.selectors[t],o,n,r)}useContextCallback(t,o){ss.useDebugValue(t);let n=G(o??Oe);this.context[t]=n}useStateSetter(t){let o=ss.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var uu,Rz,Cz,ZC,JC=a(()=>{"use strict";"use client";uu=c(M(),1),Rz=c(jn(),1),Cz=c(pl(),1),ZC=c(C(),1)});var fa=a(()=>{"use strict";MC();VC();du();nx();XC();JC()});var Pr=a(()=>{"use strict";uo();aa();Zo();sa();$p()});var Ez,ma,rx=a(()=>{"use strict";fa();uC();Pr();Ez={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},ma=class extends en{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:pC(),nested:n,triggerElements:i},Ez),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&ER(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function mu(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new ma({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe}}function e5(e,t){return t!==void 0&&fu(e)&&fl(e)===t}function kz(e,t){return e5(e,t)?!0:t!==void 0&&fu(e)&&fl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var fl,fu,QC,gu,t5=a(()=>{"use strict";ht();rx();fl=e=>e.triggerIdProp??e.activeTriggerId,fu=e=>e.openProp??e.open,QC=e=>(e.popupElement?.id??e.floatingId)||void 0;gu={open:fu,mounted:e=>e.mounted,transitionStatus:e=>fu(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:fl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:QC,isTriggerActive:(e,t)=>t!==void 0&&fl(e)===t,isOpenedByTrigger:(e,t)=>e5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&fl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>kz(e,t)?QC(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function hu(e){let t=ix.useCallback(n=>e===void 0?Oe:e.subscribeStore(n),[e]),o=ix.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,o5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var ix,o5,n5=a(()=>{"use strict";"use client";ix=c(M(),1),o5=c(pl(),1);ht()});var tn=a(()=>{"use strict";_C();Jp();Kb();IC();t5();n5()});function sx(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=ri(),i=pi()!=null,s=We(()=>new ma({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new Qn,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ce(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var r5=a(()=>{"use strict";"use client";it();jc();Ee();to();tn();Tr();rx()});function cx(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=er.useRef(!1),l=er.useRef(null),d=er.useRef(!0),p=Qe();er.useEffect(()=>{let f=e.select("domReferenceElement");if(!o)return;let h=Le(f);function g(){let m=e.select("domReferenceElement");!e.select("open")&&Ae(m)&&m===Lt(xe(m))&&(s.current=!0,l.current=m)}function b(){d.current=!0}function w(){d.current=!1}return no(ve(h,"blur",g),ax&&ve(h,"keydown",b,!0),ax&&ve(h,"pointerdown",w,!0))},[e,o]),er.useEffect(()=>{if(!o)return;function f(h){if(h.reason===ee.triggerPress||h.reason===ee.escapeKey){let g=e.select("domReferenceElement");Ce(g)&&(l.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,o,e]);let u=er.useMemo(()=>{function f(){s.current=!1,l.current=null}return{onMouseLeave(){f()},onFocus(h){let g=h.currentTarget;if(s.current){if(l.current===g)return;f()}let b=Ge(h.nativeEvent);if(Ce(b)){if(ax&&!h.relatedTarget){if(!d.current&&!Sr(b))return}else if(!AR(b))return}let w=ai(h.relatedTarget,e.context.triggerElements),{nativeEvent:m,currentTarget:x}=h;if(e.select("open")&&w||!n){e.setOpen(!0,fe(ee.triggerFocus,m,x));return}p.start(n,()=>{s.current||e.setOpen(!0,fe(ee.triggerFocus,m,x))})},onBlur(h){f();let g=h.relatedTarget,b=h.nativeEvent,w=Ce(g)&&g.hasAttribute(Jn("focus-guard"))&&g.getAttribute("data-type")==="outside";p.start(0,()=>{let m=e.select("domReferenceElement"),x=Lt(xe(m));!g&&x===m||de(i.current.floatingContext?.refs.floating.current,x)||de(m,x)||w||ai(g??x,e.context.triggerElements)||e.setOpen(!1,fe(ee.triggerFocus,b))})}}},[i,n,e,p]);return er.useMemo(()=>o?{reference:u,trigger:u}:{},[o,u])}var er,ax,i5=a(()=>{"use strict";"use client";er=c(M(),1);Yn();Xo();Ji();Nt();oo();it();ol();uo();ut();ft();ax=Xe.os.mac&&Xe.engine.webkit});function ga(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&bu.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),bu.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function xu(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=bu.get(o);i&&i!==e&&ga(i),ga(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,bu.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function ha(e){let t=e.context.dataRef.current,o=We(()=>t.hoverInteractionState??lx.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Xs(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var lx,bu,yu=a(()=>{"use strict";"use client";cp();to();oo();Pr();lx=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new lo;restTimeout=new lo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},bu=new WeakMap});function px(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=Qo(),u=pi(),f=ha(e),h=Qe(),g=G(()=>Lp(d.current.openEvent?.type,f.interactedInside)),b=G(()=>DR(d.current.openEvent?.type)),w=G(()=>{ga(f)});j(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,w())},[i,f,w]),dx.useEffect(()=>w,[w]),j(()=>{if(o&&i&&f.handleCloseOptions?.blockPointerEvents&&b()&&Ce(l)&&s){let m=l,x=s,y=xe(s),E=p?.nodesRef.current.find(S=>S.id===u)?.context?.elements.floating;E&&(E.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,_=E!==x?E:null,R=f.handleCloseOptions?.getScope?.()??v??_??Sn(m,"[data-rootownerid]")??y.body;return xu(f,{scopeElement:R,referenceElement:m,floatingElement:x}),()=>{w()}}},[o,i,l,s,f,b,p,u,w]),dx.useEffect(()=>{if(!o)return;function m(){return!!(p&&u&&Jo(p.nodesRef.current,u).length>0)}function x(S){let k=Cn(n,"close",f.pointerType),A=()=>{e.setOpen(!1,fe(ee.triggerHover,S)),p?.events.emit("floating.closed",S)};k?f.openChangeTimeout.start(k,A):(f.openChangeTimeout.clear(),A())}function y(S){let k=Ge(S);if(!Eb(k)){f.interactedInside=!1;return}f.interactedInside=Sn(k,"[aria-haspopup]")!=null}function E(){f.openChangeTimeout.clear(),h.clear(),p?.events.off("floating.closed",_),w()}function v(S){if(m()&&p){p.events.on("floating.closed",_);return}if(ai(S.relatedTarget,e.context.triggerElements))return;let k=d.current.floatingContext?.nodeId??r,A=S.relatedTarget;if(!(p&&k&&Ce(A)&&Jo(p.nodesRef.current,k,!1).some(D=>de(D.context?.elements.floating,A)))){if(f.handler){f.handler(S);return}w(),b()&&!g()&&x(S)}}function _(S){!p||!u||m()||h.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,fe(ee.triggerHover,S)),p.events.emit("floating.closed",S)})}let R=s;return no(R&&ve(R,"mouseenter",E),R&&ve(R,"mouseleave",v),R&&ve(R,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,g,w,f,p,u,h])}var dx,s5=a(()=>{"use strict";"use client";dx=c(M(),1);Yn();Ji();Ee();Nt();Ue();oo();it();ut();ft();Tr();uo();aa();yu();Xc()});function ux(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=Tz,externalTree:p,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:h,shouldOpen:g,guardStaleOpen:b=!1}=t,{dataRef:w,events:m}=e.context,x=Qo(p),y=ha(e),E=fi.useRef(!1),v=Ke(r),_=Ke(n),R=Ke(s),S=Ke(o),k=Ke(g),A=Ke(h),N=G(()=>Lp(w.current.openEvent?.type,y.interactedInside)),D=G(()=>k.current?.()!==!1),U=G((I,F,Q)=>{let z=e.context.triggerElements;if(z.hasElement(F))return!I||!de(I,F);if(!Ce(Q))return!1;let L=Q;return z.hasMatchingElement(H=>de(H,L))&&(!I||!de(I,L))}),P=G(()=>{if(!y.handler)return;xe(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),O=G(()=>{ga(y)});return u&&(y.handleCloseOptions=r?.__options),fi.useEffect(()=>P,[P]),fi.useEffect(()=>{if(!o)return;function I(F){F.open?E.current=!1:(E.current=F.reason===ee.triggerHover,P(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return m.on("openchange",I),()=>{m.off("openchange",I)}},[o,m,y,P]),fi.useEffect(()=>{if(!o)return;function I(q,W=!0){let J=Cn(_.current,"close",y.pointerType);J?y.openChangeTimeout.start(J,()=>{e.setOpen(!1,fe(ee.triggerHover,q)),x?.events.emit("floating.closed",q)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,fe(ee.triggerHover,q)),x?.events.emit("floating.closed",q))}let F=d.current??(u?e.select("domReferenceElement"):null);if(!Ce(F))return;function Q(q){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Oo(y.pointerType))return;let W=kb(R.current),J=Cn(_.current,"open",y.pointerType),V=Ge(q),$=q.currentTarget??null,Z=e.select("domReferenceElement"),Y=$;if(Ce(V)&&!e.context.triggerElements.hasElement(V)){for(let ae of e.context.triggerElements.elements())if(de(ae,V)){Y=ae;break}}Ce($)&&Ce(Z)&&!e.context.triggerElements.hasElement($)&&de($,Z)&&(Y=Z);let me=Y==null?!1:U(Z,Y,V),te=e.select("open"),ge=A.current?.()??e.select("transitionStatus")==="ending",_e=!te&&ge&&E.current,ce=!me&&Ce(Y)&&Ce(Z)&&de(Z,Y)&&_e,be=W>0&&!J,oe=me&&(te||_e)||ce,he=!te||me;if(oe){D()&&e.setOpen(!0,fe(ee.triggerHover,q,Y));return}be||(J?y.openChangeTimeout.start(J,()=>{he&&D()&&e.setOpen(!0,fe(ee.triggerHover,q,Y))}):he&&D()&&e.setOpen(!0,fe(ee.triggerHover,q,Y)))}function z(q){if(N()){O();return}P();let W=e.select("domReferenceElement"),J=xe(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let V=w.current.floatingContext??f?.();if(ai(q.relatedTarget,e.context.triggerElements))return;if(v.current&&V){e.select("open")||y.openChangeTimeout.clear();let Z=d.current;y.handler=v.current({...V,tree:x,x:q.clientX,y:q.clientY,onClose(){O(),P(),S.current&&!N()&&Z===e.select("domReferenceElement")&&I(q,!0)}}),J.addEventListener("mousemove",y.handler),y.handler(q);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),q.relatedTarget):!0)&&I(q)}function L(q){de(F,q.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let H=b?ve(F,"mouseout",L):void 0;return l?no(ve(F,"mousemove",Q,{once:!0}),ve(F,"mouseenter",Q),ve(F,"mouseleave",z),H):no(ve(F,"mouseenter",Q),ve(F,"mouseleave",z),H)},[P,O,w,_,e,o,v,y,u,U,N,i,l,R,d,x,S,f,A,D,b]),fi.useMemo(()=>{if(!o)return;function I(F){y.pointerType=F.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(F){let{nativeEvent:Q}=F,z=F.currentTarget,L=e.select("domReferenceElement"),H=e.select("open"),q=U(L,z,F.target);if(i&&!Oo(y.pointerType))return;if(H&&q&&y.handleCloseOptions?.blockPointerEvents){let V=e.select("floatingElement");if(V){let $=y.handleCloseOptions?.getScope?.()??z.ownerDocument.body;xu(y,{scopeElement:$,referenceElement:z,floatingElement:V})}}let W=kb(R.current);if(H&&!q||W===0||!q&&y.restTimeoutPending&&F.movementX**2+F.movementY**2<2)return;y.restTimeout.clear();function J(){if(y.restTimeoutPending=!1,N())return;let V=e.select("open");!y.blockMouseMove&&(!V||q)&&D()&&e.setOpen(!0,fe(ee.triggerHover,Q,z))}y.pointerType==="touch"?a5.flushSync(()=>{J()}):q&&H?J():(y.restTimeoutPending=!0,y.restTimeout.start(W,J))}}},[o,y,N,U,i,e,R,D])}var fi,a5,Tz,c5=a(()=>{"use strict";"use client";fi=c(M(),1),a5=c(jn(),1);Yn();Ji();Nt();Ue();si();it();ut();ft();Tr();uo();Zo();yu();Xc();Tz={current:null}});function l5(e){return Xe.engine.webkit&&e.movementX===0&&e.movementY===0}function vu(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function wu(e,t){return vu(t,e===wb||e===Mp,e===$c||e===qc)}function fx(e,t,o){return vu(t,e===Mp,o?e===$c:e===qc)||e==="Enter"||e===" "||e===""}function Pz(e,t,o){return vu(t,o?e===$c:e===qc,e===Mp)}function Iz(e,t,o,n){let r=o?e===qc:e===$c,i=e===wb;return t==="both"||t==="horizontal"&&n?e==="Escape":vu(t,r,i)}function mx(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:h="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:b=!0,disabledIndices:w=void 0,orientation:m="vertical",triggerOrientation:x=m,parentOrientation:y,id:E,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:R,grid:S}=t,k=S!=null,A=e.useState("open"),N=e.useState("floatingElement"),D=e.useState("domReferenceElement"),U=e.context.dataRef,P=Zi(N),O=Kc(D),I=Ke(P),F=pi(),Q=Qo(_),z=Yt.useRef(h),L=Yt.useRef(s??-1),H=Yt.useRef(null),q=Yt.useRef(!0),W=G(B=>{r(L.current===-1?null:L.current,B)}),J=Yt.useRef(!!N),V=Yt.useRef(A),$=Yt.useRef(!1),Z=Yt.useRef(!1),Y=Yt.useRef(null),me=Ke(w),te=Ke(A),ge=Ke(s),_e=Ke(v),ce=co(),be=co(),oe=G(()=>{ce.cancel();function B(pe){f||(Y.current=ca(pe,{sync:$.current,preventScroll:!0}))}let K=o.current[L.current],ke=Z.current;K&&B(K),($.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[L.current]||K;if(!pe)return;K||B(pe),Me&&(ke||!q.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=m},[U,m]),j(()=>{A||(H.current=null),(!A||h!=="auto")&&(z.current=h)},[A,h]),j(()=>{i&&(A&&N?(L.current=s??-1,z.current&&s!=null&&(Z.current=!0,W())):J.current&&(L.current=-1,W()))},[i,A,N,s,W]),j(()=>{if(i){if(!A){$.current=!1;return}if(N)if(n==null){if($.current=!1,ge.current!=null)return;if(J.current&&(L.current=-1,oe()),(!V.current||!J.current)&&z.current&&(H.current!=null||z.current===!0&&H.current==null)){let B=0,K=()=>{o.current[0]==null?(B<2&&(B?re=>be.request(re):queueMicrotask)(K),B+=1):(L.current=H.current==null||fx(H.current,x,u)||p?Qi(o):ia(o),H.current=null,W())};K()}}else Er(o.current,n)||(L.current=n,oe(),Z.current=!1)}},[i,A,N,n,ge,p,o,x,u,W,oe,be]),j(()=>{if(!i||N||!Q||f||!J.current)return;let B=Q.nodesRef.current,K=B.find(pe=>pe.id===F)?.context?.elements.floating,ke=Lt(xe(D??K??null)),re=B.some(pe=>pe.context&&de(pe.context.elements.floating,ke));K&&!re&&q.current&&K.focus({preventScroll:!0})},[i,N,D,Q,F,f]),j(()=>{V.current=A,J.current=!!N});let he=n!=null,ae=G(B=>{if(!te.current)return;let K=o.current.indexOf(B.currentTarget);K!==-1&&(L.current!==K||n!==K)&&(L.current=K,W(B))}),Se=G(()=>y??Q?.nodesRef.current.find(B=>B.id===F)?.context?.dataRef?.current.orientation),qe=G(()=>Qi(o,me.current)),le=G(B=>{if(q.current=!1,$.current=!0,B.which===229||!te.current&&B.currentTarget===I.current)return;if(p&&Iz(B.key,m,u,k)){wu(B.key,Se())||vo(B),e.setOpen(!1,fe(ee.listNavigation,B.nativeEvent));let pe=R?.current??D;Ae(pe)&&pe.focus();return}n!=null&&n!==L.current&&!Er(o.current,n)&&(L.current=n);let K=L.current,ke=Qi(o,w),re=ia(o,w);if(O||(B.key==="Home"&&(vo(B),L.current=ke,W(B)),B.key==="End"&&(vo(B),L.current=re,W(B))),S!=null){let pe=S(B,L.current,o,m,d,u,w,ke,re);if(pe!=null&&pe!==L.current&&(L.current=pe,W(B)),m==="both")return}if(wu(B.key,m)){vo(B);let pe=Lt(B.currentTarget.ownerDocument);if(A&&!f&&de(B.currentTarget,pe)&&!o.current.some(Ze=>Ze!=null&&de(Ze,pe))){L.current=fx(B.key,m,u)?ke:re,W(B),n===L.current&&oe();return}let{index:Rt,wrapped:pt}=GR(o.current,K,{decrement:!fx(B.key,m,u),loopFocus:d,allowEscape:l,disabledIndices:w,minIndex:ke,maxIndex:re});pt&&($.current=!1),L.current=Rt,W(B)}}),Me=Yt.useMemo(()=>({onFocus(K){$.current=!0,ae(K)},onClick({currentTarget:K}){f||K.focus({preventScroll:!0})},onMouseMove(K){l5(K)||($.current=!0,Z.current=!1,g&&ae(K))},onPointerLeave(K){if(!te.current||!q.current||K.pointerType==="touch")return;$.current=!0;let ke=K.relatedTarget;if(!(!g||o.current.includes(ke))&&_e.current&&(Y.current?.(),Y.current=null,L.current=-1,W(K),!f)){let re=I.current,pe=Lt(xe(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,te,I,g,o,W,_e,f]),ne=Yt.useMemo(()=>f&&A&&he&&{"aria-activedescendant":`${E}-${n}`},[f,A,he,E,n]),Pe=Yt.useMemo(()=>({...O?{}:ne,onKeyDown(B){if(B.key==="Tab"&&B.shiftKey&&A&&!f){let K=Ge(B.nativeEvent);if(K&&!de(I.current,K))return;vo(B);let ke=fe(ee.focusOut,B.nativeEvent);e.setOpen(!1,ke);let re=R?.current??D;!ke.isCanceled&&Ae(re)&&re.focus();return}le(B)},onPointerMove(B){l5(B)||(q.current=!0)}}),[ne,le,I,O,e,A,f,D,R]),ot=Yt.useMemo(()=>{function B(re){e.setOpen(!0,fe(ee.listNavigation,re.nativeEvent,re.currentTarget))}function K(re){h==="auto"&&Kn(re.nativeEvent)&&(z.current=!f)}function ke(re){z.current=h,h==="auto"&&ta(re.nativeEvent)&&(z.current=!0)}return{onKeyDown(re){let pe=e.select("open");q.current=!1;let Rt=re.key.startsWith("Arrow"),pt=Pz(re.key,Se(),u),Ze=wu(re.key,pe?m:x),Dt=(p?pt:Ze)||re.key==="Enter"||re.key.trim()==="";if(f&&pe&&(!p||Sr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Rt)){if(Dt){let Mo=wu(re.key,Se());H.current=p&&Mo?null:re.key}if(p){pt&&(vo(re),pe?(L.current=qe(),W(re),f&&I.current?.focus()):B(re));return}Ze&&(ge.current!=null&&(L.current=ge.current),vo(re),!pe&&b?B(re):le(re),pe&&W(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!f&&(L.current=-1,W(re))},onPointerDown:ke,onPointerEnter:ke,onMouseDown:K,onClick:K}},[le,h,qe,p,W,e,b,m,x,Se,u,ge,f,I]),ct=Yt.useMemo(()=>({...ne,...ot}),[ne,ot]);return Yt.useMemo(()=>i?{reference:ct,floating:Pe,item:Me,trigger:ot}:{},[i,ct,Pe,ot,Me])}var Yt,d5=a(()=>{"use strict";"use client";Yt=c(M(),1);Un();Ee();Nt();Ue();si();Xo();it();ut();ft();Tr();sa();Ap();uo();Vb();Zo()});function gx(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:u=null}=t,f=G(l),h=e.useState("open"),g=Qe(),b=as.useRef(""),w=as.useRef(u??r??-1),m=as.useRef(null),x=G(v=>{function _(O){return n?.current[O]}function R(O){let I=_(O);return I&&!es(I)||I?.matches(":disabled")?!1:s==null||!kr(qo,O,s)}function S(O,I,F=0){if(O.length===0)return-1;let Q=(F%O.length+O.length)%O.length,z=I.toLowerCase();for(let L=0;L<O.length;L+=1){let H=(Q+L)%O.length;if(!(!O[H]?.toLowerCase().startsWith(z)||!R(H)))return H}return-1}let k=o.current;if(b.current.length>0&&v.key===" "&&(vo(v),f?.(!0)),b.current.length>0&&b.current[0]!==" "&&S(k,b.current)===-1&&v.key!==" "&&f?.(!1),k==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;h&&v.key!==" "&&(vo(v),f?.(!0));let A=b.current==="";A&&(w.current=u??r??-1),k.every((O,I)=>O&&R(I)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&b.current===v.key&&(b.current="",w.current=m.current),b.current+=v.key,g.start(p,()=>{b.current="",w.current=m.current,f?.(!1)});let U=((A?u??r??-1:w.current)??0)+1,P=S(k,b.current,U);P!==-1?(i?.(P,v),m.current=P):v.key!==" "&&(b.current="",f?.(!1))}),y=G(v=>{let _=v.relatedTarget,R=e.select("domReferenceElement"),S=e.select("floatingElement");de(R,_)||de(S,_)||(g.clear(),b.current="",w.current=m.current,f?.(!1))});j(()=>{!h&&u!==null||(g.clear(),m.current=null,b.current!==""&&(b.current="",f?.(!1)))},[h,u,g,f]);let E=as.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return as.useMemo(()=>d?{reference:E,floating:E}:{},[d,E])}var as,p5=a(()=>{"use strict";"use client";as=c(M(),1);Ee();Ue();oo();ht();sa();uo();Zo()});function _u(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function Su(e,t,o,n,r,i,s,l,d,p){let u=!1;return _u(e,t,o,n,r,i)&&(u=!u),_u(e,t,r,i,s,l)&&(u=!u),_u(e,t,s,l,d,p)&&(u=!u),_u(e,t,d,p,o,n)&&(u=!u),u}function Az(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function Ru(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function hx(e={}){let{blockPointerEvents:t=!1}=e,o=new lo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:u})=>{let f=s?.split("-")[0],h=!1,g=null,b=null,w=typeof performance<"u"?performance.now():0;function m(y,E){let v=performance.now(),_=v-w;if(g===null||b===null||_===0)return g=y,b=E,w=v,!1;let R=y-g,S=E-b,k=R*R+S*S,A=_*_*Mz;return g=y,b=E,w=v,k<A}function x(){o.clear(),d()}return function(E){o.clear();let v=l.domReference,_=l.floating;if(!v||!_||f==null||r==null||i==null)return;let{clientX:R,clientY:S}=E,k=Ge(E),A=E.type==="mouseleave",N=de(_,k),D=de(v,k);if(N&&(h=!0,!A))return;if(D&&(h=!1,!A)){h=!0;return}if(A&&Ce(E.relatedTarget)&&de(_,E.relatedTarget))return;function U(){return!!(u&&Jo(u.nodesRef.current,p).length>0)}function P(){U()||x()}if(U())return;let O=v.getBoundingClientRect(),I=_.getBoundingClientRect(),F=r>I.right-I.width/2,Q=i>I.bottom-I.height/2,z=I.width>O.width,L=I.height>O.height,H=(z?O:I).left,q=(z?O:I).right,W=(L?O:I).top,J=(L?O:I).bottom;if(f==="top"&&i>=O.bottom-1||f==="bottom"&&i<=O.top+1||f==="left"&&r>=O.right-1||f==="right"&&r<=O.left+1){P();return}let V=!1;switch(f){case"top":V=Ru(R,S,H,O.top+1,q,I.bottom-1);break;case"bottom":V=Ru(R,S,H,I.top+1,q,O.bottom-1);break;case"left":V=Ru(R,S,I.right-1,J,O.left+1,W);break;case"right":V=Ru(R,S,O.right-1,J,I.left+1,W);break;default:}if(V)return;if(h&&!Az(R,S,O)){P();return}if(!A&&m(R,S)){P();return}let $=!1;switch(f){case"top":{let Z=z?nt/2:nt*4,Y=z||F?r+Z:r-Z,me=z?r-Z:F?r+Z:r-Z,te=i+nt+1,ge=F||z?I.bottom-nt:I.top,_e=F?z?I.bottom-nt:I.top:I.bottom-nt;$=Su(R,S,Y,te,me,te,I.left,ge,I.right,_e);break}case"bottom":{let Z=z?nt/2:nt*4,Y=z||F?r+Z:r-Z,me=z?r-Z:F?r+Z:r-Z,te=i-nt,ge=F||z?I.top+nt:I.bottom,_e=F?z?I.top+nt:I.bottom:I.top+nt;$=Su(R,S,Y,te,me,te,I.left,ge,I.right,_e);break}case"left":{let Z=L?nt/2:nt*4,Y=L||Q?i+Z:i-Z,me=L?i-Z:Q?i+Z:i-Z,te=r+nt+1,ge=Q||L?I.right-nt:I.left,_e=Q?L?I.right-nt:I.left:I.right-nt;$=Su(R,S,ge,I.top,_e,I.bottom,te,Y,te,me);break}case"right":{let Z=L?nt/2:nt*4,Y=L||Q?i+Z:i-Z,me=L?i-Z:Q?i+Z:i-Z,te=r-nt,ge=Q||L?I.left+nt:I.right,_e=Q?L?I.left+nt:I.right:I.left+nt;$=Su(R,S,te,Y,te,me,ge,I.top,_e,I.bottom);break}default:}$?h||o.start(40,P):P()}};return n.__options={...e,blockPointerEvents:t},n}var u5,Mz,nt,f5=a(()=>{"use strict";it();oo();uo();aa();u5=.1,Mz=u5*u5,nt=.5});function m5(e,t,o){let{reference:n,floating:r}=e,i=_o(t),s=el(t),l=Qc(s),d=$t(t),p=i==="y",u=n.x+n.width/2-r.width/2,f=n.y+n.height/2-r.height/2,h=n[l]/2-r[l]/2,g;switch(d){case"top":g={x:u,y:n.y-r.height};break;case"bottom":g={x:u,y:n.y+n.height};break;case"right":g={x:n.x+n.width,y:f};break;case"left":g={x:n.x-r.width,y:f};break;default:g={x:n.x,y:n.y}}let b=No(t);return b&&(g[s]+=h*(b==="end"?1:-1)*(o&&p?-1:1)),g}async function g5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:h=!1,padding:g=0}=Zn(t,e),b=jp(g),m=l[h?f==="floating"?"reference":"floating":f],x=Rr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(m)))==null||o?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:u,strategy:d})),y=f==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,E=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),v=await(i.isElement==null?void 0:i.isElement(E))&&await(i.getScale==null?void 0:i.getScale(E))||{x:1,y:1},_=Rr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:E,strategy:d}):y);return{top:(x.top-_.top+b.top)/v.y,bottom:(_.bottom-x.bottom+b.bottom)/v.y,left:(x.left-_.left+b.left)/v.x,right:(_.right-x.right+b.right)/v.x}}async function Oz(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=$t(o),l=No(o),d=_o(o)==="y",p=x5.has(s)?-1:1,u=i&&d?-1:1,f=Zn(t,e),{mainAxis:h,crossAxis:g,alignmentAxis:b}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return l&&typeof b=="number"&&(g=l==="end"?b*-1:b),d?{x:g*u,y:h*p}:{x:h*p,y:g*u}}var Dz,h5,b5,x5,y5,w5,v5,_5,S5=a(()=>{"use strict";Cr();Cr();Dz=50,h5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:g5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=m5(p,n,d),h=n,g=0,b={};for(let w=0;w<i.length;w++){let m=i[w];if(!m)continue;let{name:x,fn:y}=m,{x:E,y:v,data:_,reset:R}=await y({x:u,y:f,initialPlacement:n,placement:h,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});u=E??u,f=v??f,b[x]={...b[x],..._},R&&g<Dz&&(g++,typeof R=="object"&&(R.placement&&(h=R.placement),R.rects&&(p=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=m5(p,h,d)),w=-1)}return{x:u,y:f,placement:h,strategy:r,middlewareData:b}},b5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:h,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:w=!0,...m}=Zn(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=$t(r),y=_o(l),E=$t(l)===l,v=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=h||(E||!w?[Zc(l)]:UR(l)),R=b!=="none";!h&&R&&_.push(...WR(l,w,b,v));let S=[l,..._],k=await d.detectOverflow(t,m),A=[],N=((n=i.flip)==null?void 0:n.overflows)||[];if(u&&A.push(k[x]),f){let O=jR(r,s,v);A.push(k[O[0]],k[O[1]])}if(N=[...N,{placement:r,overflows:A}],!A.every(O=>O<=0)){var D,U;let O=(((D=i.flip)==null?void 0:D.index)||0)+1,I=S[O];if(I&&(!(f==="alignment"?y!==_o(I):!1)||N.every(z=>_o(z.placement)===y?z.overflows[0]>0:!0)))return{data:{index:O,overflows:N},reset:{placement:I}};let F=(U=N.filter(Q=>Q.overflows[0]<=0).sort((Q,z)=>Q.overflows[1]-z.overflows[1])[0])==null?void 0:U.placement;if(!F)switch(g){case"bestFit":{var P;let Q=(P=N.filter(z=>{if(R){let L=_o(z.placement);return L===y||L==="y"}return!0}).map(z=>[z.placement,z.overflows.filter(L=>L>0).reduce((L,H)=>L+H,0)]).sort((z,L)=>z[1]-L[1])[0])==null?void 0:P[0];Q&&(F=Q);break}case"initialPlacement":F=l;break}if(r!==F)return{reset:{placement:F}}}return{}}}},x5=new Set(["left","top"]);y5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await Oz(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},w5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:E,y:v}=y;return{x:E,y:v}}},...p}=Zn(e,t),u={x:o,y:n},f=await i.detectOverflow(t,p),h=_o(r),g=zp(h),b=u[g],w=u[h],m=(y,E)=>Bp(E+f[y==="y"?"top":"left"],E,E-f[y==="y"?"bottom":"right"]);s&&(b=m(g,b)),l&&(w=m(h,w));let x=d.fn({...t,[g]:b,[h]:w});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[g]:s,[h]:l}}}}}},v5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:u=!0,crossAxis:f=!0}=Zn(e,t),h={x:r,y:i},g=_o(s),b=zp(g),w=h[b],m=h[g],x=Zn(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(u){let _=b==="y"?"height":"width",R=l.reference[b]-l.floating[_]+y.mainAxis,S=l.reference[b]+l.reference[_]-y.mainAxis;w<R?w=R:w>S&&(w=S)}if(f){var E,v;let _=b==="y"?"width":"height",R=x5.has($t(s)),S=l.reference[g]-l.floating[_]+(R&&((E=d.offset)==null?void 0:E[g])||0)+(R?0:y.crossAxis),k=l.reference[g]+l.reference[_]+(R?0:((v=d.offset)==null?void 0:v[g])||0)-(R?y.crossAxis:0);m<S?m=S:m>k&&(m=k)}return{[b]:w,[g]:m}}}},_5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=Zn(e,t),d=await r.detectOverflow(t,l),p=$t(o),u=No(o),f=_o(o)==="y",{width:h,height:g}=n.floating,b,w;p==="top"||p==="bottom"?(b=p,w=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=p,b=u==="end"?"top":"bottom");let m=g-d.top-d.bottom,x=h-d.left-d.right,y=ci(g-d[b],m),E=ci(h-d[w],x),v=t.middlewareData.shift,_=!v,R=y,S=E;v!=null&&v.enabled.x&&(S=x),v!=null&&v.enabled.y&&(R=m),_&&!u&&(f?S=h-2*En(d.left,d.right):R=g-2*En(d.top,d.bottom)),await s({...t,availableWidth:S,availableHeight:R});let k=await r.getDimensions(i.floating);return h!==k.width||g!==k.height?{reset:{rects:!0}}:{}}}}});function E5(e){let t=Ot(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Ae(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=li(o)!==i||li(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function xx(e){return Ce(e)?e:e.contextElement}function ba(e){let t=xx(e);if(!Ae(t))return Xn(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=E5(t),s=(i?li(o.width):o.width)/n,l=(i?li(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function k5(e){let t=Le(e);return!_p()||!t.visualViewport?Nz:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Lz(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Le(e)}function cs(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=xx(e),s=Xn(1);t&&(n?Ce(n)&&(s=ba(n)):s=ba(e));let l=Lz(i,o,n)?k5(i):Xn(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&n){let h=Le(i),g=Ce(n)?Le(n):n,b=h,w=Sp(b);for(;w&&g!==b;){let m=ba(w),x=w.getBoundingClientRect(),y=Ot(w),E=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*m.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*m.y;d*=m.x,p*=m.y,u*=m.x,f*=m.y,d+=E,p+=v,b=Le(w),w=Sp(b)}}return Rr({width:u,height:f,x:d,y:p})}function Cu(e,t){let o=Wc(e).scrollLeft;return t?t.left+o:cs($n(e)).left+o}function T5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Cu(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Vz(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=$n(n),l=t?Uc(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=Xn(1),u=Xn(0),f=Ae(n);if((f||!i)&&((Et(n)!=="body"||Yi(s))&&(d=Wc(n)),f)){let g=cs(n);p=ba(n),u.x=g.x+n.clientLeft,u.y=g.y+n.clientTop}let h=s&&!f&&!i?T5(s,d):Xn(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+u.x+h.x,y:o.y*p.y-d.scrollTop*p.y+u.y+h.y}}function Fz(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Hz(e){let t=Wc(e),o=e.ownerDocument.body,n=En(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=En(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Cu(e),s=-t.scrollTop;return Ot(o).direction==="rtl"&&(i+=En(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function zz(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Le(e),i=$n(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,u=0;if(s){let h=!_p()||t==="fixed";n?h||(p=-s.offsetLeft,u=-s.offsetTop):(l=s.width,d=s.height,h&&(p=s.offsetLeft,u=s.offsetTop))}if(Cu(i)<=0){let h=i.ownerDocument,g=h.body,b=getComputedStyle(g),w=h.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,m=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?m/2:m;x<=Bz&&(l-=x)}return{width:l,height:d,x:p,y:u}}function jz(e,t){let o=cs(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=ba(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function R5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=zz(e,o,t);else if(t==="document")n=Hz($n(e));else if(Ce(t))n=jz(t,o);else{let r=k5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Rr(n)}function Uz(e,t){let o=t.get(e);if(o)return o;let n=ii(e,[],!1).filter(l=>Ce(l)&&Et(l)!=="body"),r=null,i=Ot(e).position==="fixed",s=i?Gn(e):e;for(;Ce(s)&&!qn(s);){let l=Ot(s),d=vp(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(f=>f!==s):r=l,s=Gn(s)}return t.set(e,n),n}function Wz(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Uc(t)?[]:Uz(t,this._c):[].concat(o),n],l=R5(t,s[0],r),d=l.top,p=l.right,u=l.bottom,f=l.left;for(let h=1;h<s.length;h++){let g=R5(t,s[h],r);d=En(g.top,d),p=ci(g.right,p),u=ci(g.bottom,u),f=En(g.left,f)}return{width:p-f,height:u-d,x:f,y:d}}function Gz(e){let{width:t,height:o}=E5(e);return{width:t,height:o}}function $z(e,t,o){let n=Ae(t),r=$n(t),i=o==="fixed",s=cs(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=Xn(0);if((n||!i)&&((Et(t)!=="body"||Yi(r))&&(l=Wc(t)),n)){let h=cs(t,!0,i,t);d.x=h.x+t.clientLeft,d.y=h.y+t.clientTop}!n&&r&&(d.x=Cu(r));let p=r&&!n&&!i?T5(r,l):Xn(0),u=s.left+l.scrollLeft-d.x-p.x,f=s.top+l.scrollTop-d.y-p.y;return{x:u,y:f,width:s.width,height:s.height}}function bx(e){return Ot(e).position==="static"}function C5(e,t){if(!Ae(e)||Ot(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return $n(e)===o&&(o=o.ownerDocument.body),o}function P5(e,t){let o=Le(e);if(Uc(e))return o;if(!Ae(e)){let r=Gn(e);for(;r&&!qn(r);){if(Ce(r)&&!bx(r))return r;r=Gn(r)}return o}let n=C5(e,t);for(;n&&ZS(n)&&bx(n);)n=C5(n,t);return n&&qn(n)&&bx(n)&&!vp(n)?o:n||JS(e)||o}function Yz(e){return Ot(e).direction==="rtl"}function I5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Kz(e,t,o){let n=null,r,i=$n(e);function s(){var u;clearTimeout(r),(u=n)==null||u.disconnect(),n=null}function l(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let h=e.getBoundingClientRect(),{left:g,top:b,width:w,height:m}=h;if(u||t(),!w||!m)return;let x=Jc(b),y=Jc(i.clientWidth-(g+w)),E=Jc(i.clientHeight-(b+m)),v=Jc(g),R={rootMargin:-x+"px "+-y+"px "+-E+"px "+-v+"px",threshold:En(0,ci(1,f))||1},S=!0;function k(A){let N=A[0].intersectionRatio;if(!I5(h,e.getBoundingClientRect()))return l();if(N!==f){if(!S)return l();N?l(!1,N):r=setTimeout(()=>{l(!1,1e-7)},1e3)}S=!1}try{n=new IntersectionObserver(k,{...R,root:i.ownerDocument})}catch{n=new IntersectionObserver(k,R)}n.observe(e)}let d=Le(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function gl(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=xx(e),u=r||i?[...p?ii(p):[],...t?ii(t):[]]:[];u.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let f=p&&l?Kz(p,o,i):null,h=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&g&&t&&(g.unobserve(t),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var E;(E=g)==null||E.observe(t)})),o()}),p&&!d&&g.observe(p),t&&g.observe(t));let b,w=d?cs(e):null;d&&m();function m(){let x=cs(e);w&&!I5(w,x)&&o(),w=x,b=requestAnimationFrame(m)}return o(),()=>{var x;u.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(b)}}var Nz,Bz,qz,ml,M5,A5,D5,O5,N5,Eu,yx=a(()=>{"use strict";S5();Cr();it();Nz=Xn(0);Bz=25;qz=async function(e){let t=this.getOffsetParent||P5,o=this.getDimensions,n=await o(e.floating);return{reference:$z(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};ml={convertOffsetParentRelativeRectToViewportRelativeRect:Vz,getDocumentElement:$n,getClippingRect:Wz,getOffsetParent:P5,getElementRects:qz,getClientRects:Fz,getDimensions:Gz,getScale:ba,isElement:Ce,isRTL:Yz};M5=y5,A5=w5,D5=b5,O5=_5,N5=v5,Eu=(e,t,o)=>{let n=new Map,r=o??{},i={...ml,...r.platform,_c:n};return h5(e,t,{...r,platform:i})}});function Tu(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Tu(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Tu(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function H5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function L5(e,t){let o=H5(e);return Math.round(t*o)/o}function wx(e){let t=It.useRef(e);return ku(()=>{t.current=e}),t}function B5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[u,f]=It.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[h,g]=It.useState(n);Tu(h,n)||g(n);let[b,w]=It.useState(null),[m,x]=It.useState(null),y=It.useCallback(z=>{z!==R.current&&(R.current=z,w(z))},[]),E=It.useCallback(z=>{z!==S.current&&(S.current=z,x(z))},[]),v=i||b,_=s||m,R=It.useRef(null),S=It.useRef(null),k=It.useRef(u),A=d!=null,N=wx(d),D=wx(r),U=wx(p),P=It.useCallback(()=>{if(!R.current||!S.current)return;let z={placement:t,strategy:o,middleware:h};D.current&&(z.platform=D.current),Eu(R.current,S.current,z).then(L=>{let H={...L,isPositioned:U.current!==!1};O.current&&!Tu(k.current,H)&&(k.current=H,F5.flushSync(()=>{f(H)}))})},[h,t,o,D,U]);ku(()=>{p===!1&&k.current.isPositioned&&(k.current.isPositioned=!1,f(z=>({...z,isPositioned:!1})))},[p]);let O=It.useRef(!1);ku(()=>(O.current=!0,()=>{O.current=!1}),[]),ku(()=>{if(v&&(R.current=v),_&&(S.current=_),v&&_){if(N.current)return N.current(v,_,P);P()}},[v,_,P,N,A]);let I=It.useMemo(()=>({reference:R,floating:S,setReference:y,setFloating:E}),[y,E]),F=It.useMemo(()=>({reference:v,floating:_}),[v,_]),Q=It.useMemo(()=>{let z={position:o,left:0,top:0};if(!F.floating)return z;let L=L5(F.floating,u.x),H=L5(F.floating,u.y);return l?{...z,transform:"translate("+L+"px, "+H+"px)",...H5(F.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:L,top:H}},[o,l,F.floating,u.x,u.y]);return It.useMemo(()=>({...u,update:P,refs:I,elements:F,floatingStyles:Q}),[u,P,I,F,Q])}var It,V5,F5,Zz,Jz,ku,vx,_x,Sx,Rx,Cx,Ex=a(()=>{"use strict";yx();yx();It=c(M(),1),V5=c(M(),1),F5=c(jn(),1),Zz=typeof document<"u",Jz=function(){},ku=Zz?V5.useLayoutEffect:Jz;vx=(e,t)=>{let o=M5(e);return{name:o.name,fn:o.fn,options:[e,t]}},_x=(e,t)=>{let o=A5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Sx=(e,t)=>({fn:N5(e).fn,options:[e,t]}),Rx=(e,t)=>{let o=D5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Cx=(e,t)=>{let o=O5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Lo=a(()=>{"use strict";LR();bC();Zp();xC();wC();vC();r5();i5();s5();c5();d5();p5();f5();Ex()});function z5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,u]=kx.useState(0),[f,h]=kx.useState(0),g=p===0,b=is(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let m=Ge(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===m||y===m||de(m,l)&&!m?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Ip(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(w,m)=>{!e.select("open")&&!e.select("mounted")||(u(w),h(m))}),j(()=>{!n&&!r&&(u(0),h(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,f+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,f,t]),iu(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:f}),null}var kx,j5=a(()=>{"use strict";"use client";kx=c(M(),1);Ee();xb();Lo();Pr();tn()});function Bt(e){let t=Pu.useContext(Tx);if(!e&&t===void 0)throw new Error(Be(27));return t}var Pu,Tx,tr=a(()=>{"use strict";"use client";Ht();Pu=c(M(),1),Tx=Pu.createContext(void 0)});var xa,Px=a(()=>{"use strict";fa();xa=class extends en{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function W5(){let e=new Qn;return new xa(Object.freeze(G5(void 0,e)),Object.freeze($5(e)),U5)}function G5(e,t,o,n=!1){return{...mu(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function $5(e){return{popupRef:Iu.createRef(),backdropRef:Iu.createRef(),internalBackdropRef:Iu.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Iu,U5,Mu,Ix=a(()=>{"use strict";Iu=c(M(),1);fa();Px();tn();U5={...gu,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Mu=class extends en{constructor(t,o,n){let r=new Qn,i=G5(t,r,o,n);super(i,$5(r),U5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(qb(this.state,t,o.trigger)))}}});function Y5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:u,triggerId:f,defaultTriggerId:h=null}=t,g=e==="drawer",b=e==="alert-dialog",w=b?!0:d,m=b||l,x=b?"alertdialog":"dialog",y=Bt(!0),E=y!=null,v={modal:w,disablePointerDismissal:m,nested:E,role:x},_=eu((D,U)=>new Mu({open:r,openProp:n,activeTriggerId:h,triggerIdProp:f,...v},D,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",f),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let R=_.useState("open"),S=_.useState("mounted"),k=_.useState("payload");PC(_,R),nu(_);let{forceUnmount:A}=ru(R,_);q5.useImperativeHandle(p,()=>({unmount:A,close:()=>_.setOpen(!1,fe(ee.imperativeAction))}),[A,_]);let N=R||S||u!=null;return(0,hl.jsxs)(Tx.Provider,{value:_,children:[u&&(0,hl.jsx)(tu,{handle:u,store:_}),N&&(0,hl.jsx)(z5,{store:_,parentContext:y?.context,isDrawer:g}),typeof o=="function"?o({payload:k}):o]})}var q5,hl,K5=a(()=>{"use strict";"use client";q5=c(M(),1);j5();tr();Ix();ut();ft();tn();hl=c(C(),1)});var X5,Z5,J5=a(()=>{"use strict";"use client";X5=c(M(),1);tr();Ne();ue();Z5=X5.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Bt(),p=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),h=d.useState("transitionStatus");return ie("div",t,{state:{open:p,transitionStatus:h},ref:[d.context.backdropRef,o],stateAttributesMapping:na,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!u})})});var Q5,eE,tE=a(()=>{"use strict";"use client";Q5=c(M(),1);tr();Ne();kp();ut();ft();eE=Q5.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Bt(),u=p.useState("open"),{getButtonProps:f,buttonRef:h}=_n({disabled:s,native:l}),g={disabled:s};function b(w){u&&p.setOpen(!1,fe(ee.closePress,w.nativeEvent))}return ie("button",t,{state:g,ref:[o,h],props:[{onClick:b},d,f]})})});var oE,nE,rE=a(()=>{"use strict";"use client";oE=c(M(),1);tr();Ne();Ko();nE=oE.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Bt(),p=yt(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ie("p",t,{ref:o,props:[{id:p},l]})})});function Du(){let e=Au.useContext(Mx);if(e===void 0)throw new Error(Be(26));return e}var Au,Mx,Ou=a(()=>{"use strict";"use client";Ht();Au=c(M(),1),Mx=Au.createContext(void 0)});function Qz(e){return Ae(e)&&e.tagName==="INPUT"}function Dx(e){return!!(Qz(e)&&e.selectionStart!=null||Ae(e)&&e.tagName==="TEXTAREA")}function Ox(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=iE(e,t,"left"),p=Nu(e),u=Nu(t);o==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-u.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=iE(e,t,"top"),p=Nu(e),u=Nu(t);d-u.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-u.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function iE(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Nu(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Lu,Vu,Fu,Hu,Bu,zu,ya,Ax,sE,bl=a(()=>{"use strict";it();Pr();Lu="ArrowUp",Vu="ArrowDown",Fu="ArrowLeft",Hu="ArrowRight",Bu="Home",zu="End",ya=new Set([Lu,Vu,Fu,Hu,Bu,zu]),Ax="Shift",sE=[Ax,"Control","Alt","Meta"]});var aE,ju=a(()=>{"use strict";aE="--nested-dialogs"});var fse,mse,gse,hse,cE,Uu=a(()=>{"use strict";ue();fse=T.open,mse=T.closed,gse=T.startingStyle,hse=T.endingStyle,cE="data-nested-dialog-open"});var Wu,Vx=a(()=>{"use strict";Ct();ue();Uu();Wu={...Rn,...yo,nestedDialogOpen(e){return e?{[cE]:""}:null}}});var lE,dE,pE,uE=a(()=>{"use strict";"use client";lE=c(M(),1);Lo();tr();Ne();Ou();ti();bl();tn();ju();Vx();dE=c(C(),1),pE=lE.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Bt(),u=p.useState("descriptionElementId"),f=p.useState("disablePointerDismissal"),h=p.useState("floatingRootContext"),g=p.useState("popupProps"),b=p.useState("modal"),w=p.useState("mounted"),m=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),E=p.useState("openMethod"),v=p.useState("titleElementId"),_=p.useState("transitionStatus"),R=p.useState("role"),S=h.useState("floatingId");Du(),xo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let k=l===void 0?kC(p.context.popupRef):l,A=x>0,N=p.useStateSetter("popupElement"),U=ie("div",t,{state:{open:y,nested:m,transitionStatus:_,nestedDialogOpen:A},props:[g,{id:S,"aria-labelledby":v,"aria-describedby":u,role:R,...da,hidden:!w,onKeyDown(P){ya.has(P.key)&&P.stopPropagation()},style:{[aE]:x}},d],ref:[o,p.context.popupRef,N],stateAttributesMapping:Wu});return(0,dE.jsx)(al,{context:h,openInteractionType:E,disabled:!w,closeOnFocusOut:!f,initialFocus:k,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function wa(e){return Ks(19)?e:e?"true":void 0}var Gu=a(()=>{"use strict";sp()});var fE,mE,$u,Fx=a(()=>{"use strict";fE=c(M(),1),mE=c(C(),1),$u=fE.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,mE.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var gE,xl,hE,bE=a(()=>{"use strict";"use client";gE=c(M(),1);Gu();Lo();tr();Ou();Fx();xl=c(C(),1),hE=gE.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Bt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,xl.jsx)(Mx.Provider,{value:n,children:(0,xl.jsxs)(il,{ref:o,...r,children:[s&&l===!0&&(0,xl.jsx)($u,{ref:i.context.internalBackdropRef,inert:wa(!d)}),t.children]})}):null})});var xE,yE,wE=a(()=>{"use strict";"use client";xE=c(M(),1);tr();Ne();Ko();yE=xE.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Bt(),p=yt(s);return d.useSyncedValueWithCleanup("titleElementId",p),ie("h2",t,{ref:o,props:[{id:p},l]})})});function vE(e){let t=yl.useRef(""),o=yl.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:yl.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var yl,_E=a(()=>{"use strict";"use client";yl=c(M(),1)});function mi(e,t){let o=SE.useRef(e),n=G(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var SE,wl=a(()=>{"use strict";"use client";SE=c(M(),1);Ee();Ue()});function Hx(e,t){let o=G((i,s)=>{(typeof e=="function"?e():e)||t(s||(Xe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=vE(o);return vl.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function RE(e){let[t,o]=vl.useState(null),n=Hx(e,o);return mi(e,r=>{r&&!e&&o(null)}),vl.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var vl,Bx=a(()=>{"use strict";"use client";vl=c(M(),1);Ue();_E();Xo();wl()});var CE,EE,kE=a(()=>{"use strict";"use client";Ht();CE=c(M(),1);ua();tr();Ep();Ne();ue();os();tn();Ko();Lo();Bx();EE=cu(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:u,...f}=t,h=Bt(!0),b=hu(u)??h;if(!b)throw new Error(Be(79));let w=yt(d),m=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",w),y=b.useState("triggerPopupId",w),E=CE.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=ou(w,E,b,{payload:p}),{getButtonProps:R,buttonRef:S}=_n({disabled:s,native:l}),k=ll(m),A=Hx(()=>b.select("open"),U=>{b.set("openMethod",U)}),N={disabled:s,open:x},D=b.useState("triggerProps",_);return ie("button",t,{state:N,ref:[S,o,v,E],props:[k.reference,D,A,{[Kp]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},f,R],stateAttributesMapping:oa})})});var TE,PE,IE=a(()=>{"use strict";"use client";TE=c(M(),1);Ne();tr();Ou();Vx();PE=TE.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Du(),p=Bt(),u=p.useState("open"),f=p.useState("nested"),h=p.useState("transitionStatus"),g=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),w=p.useStateSetter("viewportElement"),m=g>0;return ie("div",t,{enabled:d||b,state:{open:u,nested:f,transitionStatus:h,nestedDialogOpen:m},ref:[o,w],stateAttributesMapping:Wu,props:[{role:"presentation",hidden:!b,style:{pointerEvents:u?void 0:"none"},children:s},l]})})});function ME(){return new _l}var _l,AE=a(()=>{"use strict";Ix();ut();ft();Jp();_l=class extends la{constructor(){super(W5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,fe(ee.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var DE=a(()=>{"use strict"});var wae,vae,_ae,Sae,zx=a(()=>{"use strict";ue();wae=T.open,vae=T.closed,_ae=T.startingStyle,Sae=T.endingStyle});var qu=a(()=>{"use strict"});var Cae,NE=a(()=>{"use strict";ue();Cae=Ie.popupOpen});var kae,Tae,Pae,Iae,Ux=a(()=>{"use strict";ue();kae=T.open,Tae=T.closed,Pae=T.startingStyle,Iae=T.endingStyle});var VE=a(()=>{"use strict";DE();zx();qu();ju();Uu();NE();Ux()});function HE(e){let t=FE.useRef(!0);t.current&&(t.current=!1,e())}var FE,BE=a(()=>{"use strict";"use client";FE=c(M(),1)});function zE(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var jE=a(()=>{"use strict"});function Ir(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function UE(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!zE(e,t,(n,r)=>Ir(n,r,o)):e!==t}function Wx(e,t,o){return e?e.some(n=>n===void 0?!1:Ir(t,n,o)):!1}function Sl(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Ir(n,t,o)):-1}function oj(e,t){if(t!==Gx)return n=>Wx(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function $x(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(oj(t,o)):Sl(e,t,o);return r===-1?null:r}function WE(e,t,o,n,r,i){return Wx(n,t,r)?i!=null&&e>i&&Wx(n,o[i],r)?i:e:e===i?$x(o,n,r,!0):i}function GE(e,t,o){return e.filter(n=>!Ir(t,n,o))}var Gx,Rl=a(()=>{"use strict";jE();Gx=(e,t)=>Object.is(e,t)});function Yu(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var $E=a(()=>{"use strict"});function nj(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function KE(e){return nj(e?.[0])}function rj(e){return KE(e)?e.flatMap(t=>t.items):e}function XE(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(KE(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function qx(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Yu(e)}function gi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Yu(e.value):Yu(e)}function Yx(e,t,o){function n(){return qx(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=rj(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function ZE(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,YE.jsx)(qE.Fragment,{children:Yx(r,t,o)},i)),n),[])}var qE,YE,Ku=a(()=>{"use strict";"use client";qE=c(M(),1);$E();YE=c(C(),1)});var JE,QE,Kx=a(()=>{"use strict";JE="data-valid",QE="data-invalid"});var ls,ij,tk,zt,on=a(()=>{"use strict";Kx();ls={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},ij={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},tk={disabled:!1,...ij},zt={valid(e){return e===null?null:e?{[JE]:""}:{[QE]:""}}}});function mt(e=!0){let t=Xu.useContext(Xx);if(t.setValidityData===Oe&&!e)throw new Error(Be(28));return t}var Xu,sj,Xx,Ro=a(()=>{"use strict";"use client";Ht();Xu=c(M(),1);ht();Qs();on();sj={invalid:void 0,name:void 0,validityData:{state:ls,errors:[],error:"",value:"",initialValue:null},setValidityData:Oe,disabled:void 0,setTouched:Oe,setDirty:Oe,setFilled:Oe,setFocused:Oe,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:tk,registerFieldControl:Oe,validation:{getValidationProps:(e,t=Fe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Oe,getInputControl:()=>null,commit:async()=>{},change:Oe}},Xx=Xu.createContext(sj)});function va(e,t,o,n,r=!0,i){let{registerFieldControl:s}=mt(),l=We(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var Zu=a(()=>{"use strict";"use client";Ee();to();Ro()});function Co(){return Ju.useContext(aj)}var Ju,aj,hi=a(()=>{"use strict";"use client";Ju=c(M(),1);Qs();aj=Ju.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Oe,validationMode:"onSubmit",submitCountRef:{current:0}})});function Mt(){return Qu.useContext(Zx)}var Qu,Zx,kn=a(()=>{"use strict";"use client";Qu=c(M(),1);Qs();Zx=Qu.createContext({controlId:void 0,registerControlId:Oe,resetControlId:Oe,labelId:void 0,setLabelId:Oe,messageIds:[],setMessageIds:Oe,getDescriptionProps:e=>e})});function _a(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=Mt(),s=yt(),l=We(()=>Symbol()),d=Jx.useRef(!1),p=Jx.useRef(!1),u=G(()=>{!d.current||r===Oe||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Oe){u();return}let f;if(t!==void 0)p.current=!0,f=t;else if(p.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(l.current,f)},[t,o,r,i,s,l,u]),j(()=>u,[u]),(o?n:void 0)??t??s}var Jx,ef=a(()=>{"use strict";"use client";Jx=c(M(),1);Ee();Ue();to();Qs();Ko();kn()});function or(){return tf.useContext(Qx)?.direction??"ltr"}var tf,Qx,Sa=a(()=>{"use strict";"use client";tf=c(M(),1),Qx=tf.createContext(void 0)});var cce,lce,ey=a(()=>{"use strict";ue();cce=Ie.popupOpen,lce=Ie.pressed});function of(e,t,o){let{setFocused:n,focusOwnerRef:r}=mt(),i=G(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var ty=a(()=>{"use strict";"use client";Ee();Ue();Ro()});function nk(e,t){let o=cj(t);return e.clientX>=o.left-nf&&e.clientX<=o.right+nf&&e.clientY>=o.top-nf&&e.clientY<=o.bottom+nf}function cj(e){let t=e.getBoundingClientRect(),o=Le(e);if(Xe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,l,p),h=u-t.width,g=f-t.height;return{left:t.left-h/2,right:t.right+h/2,top:t.top-g/2,bottom:t.bottom+g/2}}var nf,rk=a(()=>{"use strict";Nt();Xo();nf=5});function ik(e){return e==null?void 0:`${e}-label`}function sk(e,t){return e??t}var oy=a(()=>{"use strict";"use client"});function ak(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,u]=nn.useState(null),f=nn.useRef(null),h=Qo(o),g=nn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=B5({...e,elements:{...g,...p&&{reference:p}}}),w=nn.useCallback(E=>{let v=Ce(E)?{getBoundingClientRect:()=>E.getBoundingClientRect(),getClientRects:()=>E.getClientRects(),contextElement:E}:E;u(v),b.refs.setReference(v)},[b.refs]),m=nn.useMemo(()=>({...b.refs,setPositionReference:w,domReference:f}),[b.refs,w]),x=nn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=nn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:m,elements:x,nodeId:t,rootStore:n}),[b,m,x,t,n,l,d]);return j(()=>{s&&(f.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let E=h?.nodesRef.current.find(v=>v.id===t);E&&(E.context=y)}),nn.useMemo(()=>({...b,context:y,refs:m,elements:x,rootStore:n}),[b,m,x,y,n])}var nn,ck=a(()=>{"use strict";"use client";nn=c(M(),1);Ee();Ex();it();Tr()});var lj,lk,dk=a(()=>{"use strict";Cr();lj=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:u=0}=Zn(e,t)||{};if(p==null)return{};let f=jp(u),h={x:o,y:n},g=el(r),b=Qc(g),w=await s.getDimensions(p),m=g==="y",x=m?"top":"left",y=m?"bottom":"right",E=m?"clientHeight":"clientWidth",v=i.reference[b]+i.reference[g]-h[g]-i.floating[b],_=h[g]-i.reference[g],R=l.floating[E]||i.floating[b],S=v/2-_/2,k=R/2-w[b]/2-1,A=Math.min(f[x],k),N=Math.min(f[y],k),D=A,U=R-w[b]-N,P=R/2-w[b]/2+S,O=Bp(D,P,U),I=!d.arrow&&No(r)!=null&&P!==O&&i.reference[b]/2-(P<D?A:N)-w[b]/2<0,F=I?P<D?P-D:P-U:0;return{[g]:h[g]+F,data:{[g]:O,centerOffset:P-O-F,...I&&{alignmentOffset:F}},reset:I}}}),lk=(e,t)=>{let{name:o,fn:n}=lj(e);return{name:o,fn:n,options:[e,t]}}});var pk,uk=a(()=>{"use strict";pk={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var Ra,ny=a(()=>{"use strict";Ra={sideX:"left",sideY:"top"}});var rf,sf,fk,mk,gk,hk,bk,ry=a(()=>{"use strict";rf="--available-width",sf="--available-height",fk="--anchor-width",mk="--anchor-height",gk="--transform-origin",hk="--positioner-width",bk="--positioner-height"});function Sk(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function vk(e,t,o){let{rects:n,placement:r}=e;return{side:Sk(t,$t(r),o),align:No(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function af(e){return dj(e,ak)}function dj(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:h=!1,inline:g,keepMounted:b=!1,floatingRootContext:w,mounted:m,collisionAvoidance:x,shift:y,nodeId:E,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:R}=e,S=x.side||"flip",k=x.align||"flip",A=x.fallbackAxisSide||"end",N=y?.crossAxis??!1,D=y?.rootBoundary,U=typeof o=="function"?o:void 0,P=G(U),O=U?P:o,I=Ke(o),F=Ke(m),z=or()==="rtl",[L,H]=Vo.useState(null);!m&&L!==null&&H(null);let q=_==="placement",W=L?$t(L):null,J=L&&q?No(L)||"center":null,V=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":z?"left":"right","inline-start":z?"right":"left"}[r],$=J||s,Z=$==="center"?V:`${V}-${$}`,Y=p;typeof Y=="number"?Y={top:Y,right:Y,bottom:Y,left:Y}:Y&&(Y={top:Y.top||0,right:Y.right||0,bottom:Y.bottom||0,left:Y.left||0});let me=1,te=r==="bottom"?me:0,ge=r==="top"?me:0,_e=r==="right"?me:0,ce=r==="left"?me:0,be={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:Y},oe=Vo.useRef(null),he=Ke(i),ae=Ke(l),Se=typeof i!="function"?i:0,qe=typeof l!="function"?l:0,le=[];g&&le.push(g),le.push(vx(ze=>{let Jt=vk(ze,r,z),ao=typeof he.current=="function"?he.current(Jt):he.current,Gt=typeof ae.current=="function"?ae.current(Jt):ae.current;return{mainAxis:ao,crossAxis:Gt,alignmentAxis:Gt}},[Se,qe,z,r]));let Me=k==="none"&&S!=="shift",ne=!Me&&(u||N||S==="shift"),Pe=S==="none"?null:Rx({...be,padding:{top:Y.top+me+te,right:Y.right+me+ce,bottom:Y.bottom+me+ge,left:Y.left+me+_e},mainAxis:!N&&S==="flip",crossAxis:k==="flip"?"alignment":!1,fallbackAxisSideDirection:A}),ot=Me?null:_x({...be,rootBoundary:D,mainAxis:k!=="none",crossAxis:ne,limiter:u||N?void 0:Sx(ze=>{if(!oe.current)return{};let{width:Jt,height:ao}=oe.current.getBoundingClientRect(),Gt=_o($t(ze.placement)),zn=Gt==="y"?Jt:ao,bo=Gt==="y"?Y.left+Y.right:Y.top+Y.bottom;return{offset:zn/2+bo/2}})},[be,u,N,D,Y,k]);S==="shift"||k==="shift"||$==="center"?le.push(ot,Pe):le.push(Pe,ot),le.push(Cx({...be,apply({elements:{floating:ze},availableWidth:Jt,availableHeight:ao,rects:Gt}){if(!F.current)return;let zn=ze.style;zn.setProperty(yk,`${Jt}px`),zn.setProperty(wk,`${ao}px`);let bo=Le(ze).devicePixelRatio||1,{x:Gs,y:Ve,width:gt,height:Qt}=Gt.reference,yn=(Math.round((Gs+gt)*bo)-Math.round(Gs*bo))/bo,wn=(Math.round((Ve+Qt)*bo)-Math.round(Ve*bo))/bo;zn.setProperty(fk,`${yn}px`),zn.setProperty(mk,`${wn}px`)}}),lk(ze=>({element:oe.current||xe(ze.elements.floating).createElement("div"),padding:oe.current?f:0}),[f]),{name:"transformOrigin",fn(ze){let{elements:{floating:Jt},middlewareData:ao,placement:Gt,platform:zn,rects:bo,y:Gs}=ze,Ve=$t(Gt),gt=No(Gt),Qt=_o(Ve)==="y",yn=oe.current,wn=typeof i=="function"?i(vk(ze,r,z)):i,Jr;if(!yn&&gt&&Math.abs(Qt?ao.shift?.x||0:ao.shift?.y||0)<=1)Jr=gt==="start"===(Qt&&zn.isRTL?.(Jt)===!0)?"100%":"0%";else{let Dc=Qt?ao.arrow?.x||0:ao.arrow?.y||0,Dh=Qt?yn?.clientWidth||0:yn?.clientHeight||0;Jr=`${Dc+Dh/2}px`}let $s=Ve==="top"||Ve==="left"?`calc(100% + ${wn}px)`:`${-wn}px`;return ne&&Qt&&Math.abs(ao.shift?.y||0)>wn&&($s=`${bo.reference.y+bo.reference.height/2-Gs}px`),Jt.style.setProperty(gk,Qt?`${Jr} ${$s}`:`${$s} ${Jr}`),{}}},pk,v),j(()=>{!m&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[m,w]);let ct=Vo.useMemo(()=>({ancestorScroll:!h,elementResize:!h&&typeof ResizeObserver<"u",layoutShift:!h&&typeof IntersectionObserver<"u"}),[h]),{refs:B,elements:K,x:ke,y:re,middlewareData:pe,update:Rt,placement:pt,context:Ze,isPositioned:Dt,floatingStyles:Mo}=t({rootContext:w,open:b?m:void 0,placement:Z,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...ze)=>gl(...ze,ct),nodeId:E,externalTree:R}),{sideX:Zr,sideY:vr}=pe.adaptiveOrigin||Ra,Ao=Dt?n:"fixed",bn=Vo.useMemo(()=>{let ze;return Dt?v?ze={position:Ao,[Zr]:ke,[vr]:re}:ze={...Mo,position:Ao}:ze={position:Ao,top:0,left:0},ze[yk]="100vw",ze[wk]="100vh",Dt||(ze.opacity=0),ze},[v,Ao,Zr,ke,vr,re,Mo,Dt]),Wo=Vo.useRef(null);j(()=>{if(!m)return;let ze=I.current,Jt=typeof ze=="function"?ze():ze,Gt=(_k(Jt)?Jt.current:Jt)||null||null;Gt!==Wo.current&&(B.setPositionReference(Gt),Wo.current=Gt)},[m,B,O,I]),Vo.useEffect(()=>{if(!m)return;let ze=I.current;typeof ze!="function"&&_k(ze)&&ze.current!==Wo.current&&(B.setPositionReference(ze.current),Wo.current=ze.current)},[m,B,O,I]),Vo.useEffect(()=>{if(b&&m&&K.reference&&K.floating)return gl(K.reference,K.floating,Rt,ct)},[b,m,K,Rt,ct]);let xn=$t(pt),Pt=Sk(r,xn,z),Go=No(pt)||"center",Hn=!!pe.hide?.referenceHidden;j(()=>{_&&m&&Dt&&(xn!==V||q&&Go!==$)&&H(pt)},[_,q,m,Dt,pt,xn,Go,V,$]);let Bn=Vo.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),Ui=pe.arrow?.centerOffset!==0;return Vo.useMemo(()=>({positionerStyles:bn,arrowStyles:Bn,arrowRef:oe,arrowUncentered:Ui,side:Pt,align:Go,physicalSide:xn,anchorHidden:Hn,refs:B,context:Ze,isPositioned:Dt,update:Rt}),[bn,Bn,oe,Ui,Pt,Go,xn,Hn,B,Ze,Dt,Rt])}function _k(e){return e!=null&&"current"in e}var Vo,yk,wk,iy=a(()=>{"use strict";"use client";Vo=c(M(),1);Cr();Nt();Ee();si();Ue();Lo();ck();Sa();dk();uk();ny();ry();yk=rf,wk=sf});function Ca(e){return e==="starting"?sC:Fe}var cf=a(()=>{"use strict";ht();os()});function lf(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ie("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Ca(n),r],stateAttributesMapping:Rn})}var sy=a(()=>{"use strict";"use client";ue();Ne();cf()});function Ck(e,t,o,n){let[r,i]=Rk.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=xe(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-pj)},[e,t,o]),Ip(e&&(!t||r),n)}var Rk,pj,Ek=a(()=>{"use strict";"use client";Rk=c(M(),1);Nt();xb();Ee();pj=20});var kk,Tk,Pk=a(()=>{"use strict";"use client";kk=c(M(),1);Ne();Tk=kk.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ie("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var Ik=a(()=>{"use strict"});var Qce,ele,Mk=a(()=>{"use strict";ue();Qce=Ie.popupOpen,ele=Ie.pressed});var Ak=a(()=>{"use strict"});var ole,nle,rle,ay=a(()=>{"use strict";ue();ole=Ie.popupOpen,nle=T.startingStyle,rle=T.endingStyle});var Dk=a(()=>{"use strict";ay()});var ale,cle,lle,dle,cy=a(()=>{"use strict";ue();ale=T.open,cle=T.closed,lle=T.startingStyle,dle=T.endingStyle});var ly=a(()=>{"use strict"});var ule,fle,mle,gle,hle,dy=a(()=>{"use strict";ue();ule=T.open,fle=T.closed,mle=T.anchorHidden,gle=T.side,hle=T.align});var xle,yle,wle,vle,_le,Sle,Rle,py=a(()=>{"use strict";ue();xle=T.open,yle=T.closed,wle=T.startingStyle,vle=T.endingStyle,_le=T.side,Sle=T.align,Rle=T.anchorHidden});var Ele,kle,Tle,Ple,uy=a(()=>{"use strict";ue();Ele=T.open,kle=T.closed,Tle=T.side,Ple=T.align});var Hk=a(()=>{"use strict"});var Bk=a(()=>{"use strict"});var bi=a(()=>{"use strict"});var zk=a(()=>{"use strict";Ik();Mk();ey();Ak();Dk();cy();ly();dy();py();uy();Bk();bi()});var jk,fy,Uk=a(()=>{"use strict";"use client";jk=c(M(),1);Ep();Ne();fy=jk.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:u,buttonRef:f}=_n({disabled:i,focusableWhenDisabled:s,native:l});return ie("button",t,{state:{disabled:i},ref:[o,f],props:[p,u]})})});var Wk=a(()=>{"use strict"});var my=a(()=>{"use strict";Uk();Wk()});var Gk=a(()=>{"use strict"});function pf(){return df.useContext(gy)}var df,gy,uf=a(()=>{"use strict";"use client";df=c(M(),1),gy=df.createContext({disabled:!1})});var $k=a(()=>{"use strict"});var Fle,Hle,qk=a(()=>{"use strict";Ct();Fle=Te.startingStyle,Hle=Te.endingStyle});var Yk=a(()=>{"use strict";$k();Gk();qk()});function ps(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var ff=a(()=>{"use strict"});function xy(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function Kk(e,t){let o=null;for(let n of e.keys())if(xy(n,t)){if(!n.validity.valid)return n;o??=n}return o}function Xk(e){return{...ls,valid:!e,customError:e}}function by(e){return e&&e.validationMessage?[e.validationMessage]:[]}function Zk(e){let{elementRef:t,formRef:o}=Co(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:h}=e,{controlId:g,getDescriptionProps:b}=Mt(),w=Qe(),m=Mr.useRef(null),x=We(()=>new Map).current,y=Mr.useRef(0),E=Mr.useRef(null),v=Mr.useCallback((A,N)=>(x.set(A,N),()=>{x.delete(A)}),[x]),_=G(()=>{let A=Kk(x,t.current);return A&&x.get(A)?.controlRef.current||null}),R=G(async(A,N=!1)=>{y.current+=1;let D=y.current;function U(V,$=l){let Z=h.current??g;if(Z==null)return;let Y=o.current.fields.get(Z);if(!Y)return;let me=ps(V,$);o.current.fields.set(Z,{...Y,validityData:me})}function P(V,$){let Z=V.valid===!1?$:[];return{value:A,state:V,error:Z[0]??"",errors:Z,initialValue:i.initialValue}}function O(V,$){let Z=V.validity.customError?V.validationMessage:"",Y=$.replace(/\r\n?/g,`
`);V.setCustomValidity(Y),E.current=[V,Y,Z]}function I(){let V=E.current;E.current=null,V&&(!V[0].willValidate||V[0].validationMessage===V[1])&&V[0].setCustomValidity(V[2])}function F(V,$,Z){let Y=P(V,$);U(Y,Z),n(Y)}function Q(V){let $=hy.reduce((Y,me)=>(Y[me]=V.validity[me],Y),{}),Z=!1;for(let Y of hy)if(Y!=="valid"){if(Y==="valueMissing"&&$[Y])Z=!0;else if($[Y])return $}return Z&&!d.current&&($.valid=!0,$.valueMissing=!1),$}function z(){return x.size>0?Kk(x,t.current):m.current}let L=z();function H(){return L=z(),L?.willValidate?Q(L):Xk(!1)}if(N){if(p.valid!==!1||!L)return;if(!L.validity.valueMissing){I();let V=z(),$=V?.validity.customError?by(V):[];F(Xk($.length>0),$,!1);return}for(let V of hy)if(V!=="valid"&&V!=="valueMissing"&&V!=="customError"&&L.validity[V])return}w.clear(),I();let q=H(),W=by(L),J=u();if(W.length===0||J){let V=Array.from(o.current.fields.values()).reduce((Y,me)=>(me.name&&(Y[me.name]=me.getValue()),Y),{}),$=r(A,V),Z;if(typeof $=="object"&&$!==null&&"then"in $){if(q.valid===!1?F(q,W):(f==="onSubmit"||!i.state.customError)&&(q.valid=null,F(q,W)),Z=await $,D!==y.current)return;q=H()}else Z=$;W=Z?[].concat(Z).filter(Boolean):[],W.length>0?(q.valid=!1,q.customError=!0,L?.willValidate&&O(L,W.join(`
`))):W=by(L)}F(q,W)}),S=G((A,N=!1)=>{if(w.clear(),y.current+=1,N)return;let D=u();D&&A!==""&&s?w.start(s,()=>{R(A)}):R(A,!D)}),k=Mr.useCallback((A,N={})=>Je(b(N),p.valid===!1&&!p.disabled&&!A?{"aria-invalid":!0}:Fe),[b,p.disabled,p.valid]);return Mr.useMemo(()=>({getValidationProps:k,inputRef:m,registeredInputs:x,registerInput:v,getInputControl:_,commit:R,change:S}),[k,x,v,_,R,S])}var Mr,hy,yy=a(()=>{"use strict";"use client";Mr=c(M(),1);ht();oo();Ue();to();kn();Qr();on();hi();ff();hy=Object.keys(ls)});var Jk=a(()=>{"use strict"});var Qk=a(()=>{"use strict";Jk()});var e2=a(()=>{"use strict"});var t2=a(()=>{"use strict"});var ede,tde,o2=a(()=>{"use strict";Ct();ede=Te.startingStyle,tde=Te.endingStyle});var n2=a(()=>{"use strict";t2();o2();KS();e2();YS()});function r2(e,t){let o=yt(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var i2=a(()=>{"use strict";"use client";Ee();Ko()});function mf(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=Mt(),d=G(g=>{l(g),r?.(g)}),p=r2(t,d),u=s??o;function f(g){if(i){i(g,u);return}if(!u)return;let b=kj(g.currentTarget,u);Ae(b)&&Tj(b)}function h(g){let b=Ge(g.nativeEvent);Sn(b,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!n&&f(g))}return n?{id:p,htmlFor:u,onMouseDown:h}:{id:p,onClick:h,onPointerDown(g){g.preventDefault()}}}function kj(e,t){let o=e.getRootNode();for(;Do(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return xe(e).getElementById(t)}function Tj(e){e.focus({focusVisible:!0})}var wy=a(()=>{"use strict";"use client";it();Nt();Ue();Pr();i2();kn()});var Ea,s2,a2=a(()=>{"use strict";"use client";Ea=c(M(),1);Js();ti();Ne();Ct();s2=Ea.memo(Ea.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=Ea.useRef(null),{transitionStatus:u,setMounted:f}=Wn(l),g=ie("span",t,{ref:[o,p],state:{selected:l,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:yo});return xo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||f(!1)}}),g}))});var c2=a(()=>{"use strict"});var l2=a(()=>{"use strict"});var yde,wde,d2=a(()=>{"use strict";ue();yde=Ie.popupOpen,wde=Ie.pressed});var _de,Sde,p2=a(()=>{"use strict";Ct();_de=Te.startingStyle,Sde=Te.endingStyle});var u2=a(()=>{"use strict";c2();ey();l2();d2();cy();ly();dy();py();uy();Hk();p2();ay();bi()});var vy=a(()=>{"use strict"});function m2(e){let t=gf.useContext(Dj);if(t===void 0&&!e)throw new Error(Be(69));return t}var gf,Dj,g2=a(()=>{"use strict";"use client";Ht();gf=c(M(),1),Dj=gf.createContext(void 0)});function hf(e){let[t,o]=h2.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var h2,_y=a(()=>{"use strict";"use client";h2=c(M(),1)});function Sy(e){let t=Ot(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=Ae(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(li(o)!==i||li(n)!==s)&&(o=i,n=s),{width:o,height:n}}var b2=a(()=>{"use strict";Cr();it()});var Cl,El,Ry=a(()=>{"use strict";Cl="--popup-width",El="--popup-height"});function w2(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Zs(t,!0),u=co(),f=yf.useRef(null),h=G(i),g=G(s),b=yf.useMemo(()=>Oj(l,d),[l,d]);j(()=>{if(!r){f.current=null;return}if(!t||!o)return;let w=y2(t,b);Cy(t,"auto");let m=xf(t,"position","static"),x=xf(t,"transform","none"),y=xf(t,"scale","1"),E=y2(o,{[rf]:"max-content",[sf]:"max-content"});function v(){m(),x(),E(),y()}if(h?.(),f.current===null){bf(o,"max-content");let k=Sy(t);return f.current=k,bf(o,k),v(),g?.(null,k),w}bf(o,"max-content");let _=f.current,R=Sy(t);f.current=R,Cy(t,_),v(),g?.(_,R),bf(o,R);let S=new AbortController;return u.request(()=>{Cy(t,R),p(()=>{t.style.setProperty(Cl,"auto"),t.style.setProperty(El,"auto")},S.signal)}),()=>{S.abort(),u.cancel(),w()}},[n,t,o,p,u,r,h,g,b])}function Oj(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Fe:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function xf(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function y2(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(xf(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Oe}function Cy(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(Cl,o),e.style.setProperty(El,n)}function bf(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(hk,o),e.style.setProperty(bk,n)}var yf,v2=a(()=>{"use strict";"use client";yf=c(M(),1);Un();Ee();Ue();ht();fp();b2();Ry();ry()});var _2,S2,wf,R2=a(()=>{"use strict";"use client";_2=c(M(),1);Sa();S2=c(C(),1),wf=function(t){let{direction:o="ltr"}=t,n=_2.useMemo(()=>({direction:o}),[o]);return(0,S2.jsx)(Qx.Provider,{value:n,children:t.children})}});var C2=a(()=>{"use strict";R2();Sa()});var vf=a(()=>{"use strict";C2()});var E2,k2=a(()=>{"use strict";Nt();Cr();ny();E2={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Le(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:Ra};let f=await i.getOffsetParent?.(r),h={width:0,height:0};if(s==="fixed"&&d?.visualViewport)h={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let y=xe(r);h={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(f)&&(h=await i.getDimensions(f));let g=$t(l),b=t,w=o;g==="left"&&(b=h.width-(t+n.width)),g==="top"&&(w=h.height-(o+n.height));let m=g==="left"?"right":Ra.sideX,x=g==="top"?"bottom":Ra.sideY;return{x:b,y:w,data:{sideX:m,sideY:x}}}}});var T2,P2=a(()=>{"use strict";T2="data-activation-direction"});function D2(e){let{store:t,side:o,children:n}=e,r=or(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),h=hf(l?i:null),g=Fj(s,d),b=Kt.useRef(null),[w,m]=Kt.useState(null),[x,y]=Kt.useState(null),E=Kt.useRef(null),v=Kt.useRef(null),_=Zs(E,!0),R=co(),S=Kt.useRef(null),[k,A]=Kt.useState(null),[N,D]=Kt.useState(!1);j(()=>(t.set("adaptiveOrigin",E2),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=G(()=>{E.current?.style.setProperty("animation","none"),E.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),P=G(L=>{E.current?.style.removeProperty("animation"),E.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),L&&A(L)}),O=G(()=>{S.current?.abort();let L=new AbortController;S.current=L,_(()=>{m(null),A(null),b.current=null},L.signal)}),I=Kt.useRef(null);j(()=>{(!l||!p)&&(I.current=null)},[l,p]),j(()=>{if(l&&i&&h&&i!==h&&I.current!==i&&b.current){m(b.current),D(!0);let L=Vj(h,i);y(L),I.current=i}},[l,i,h]),j(()=>{w!=null&&(S.current?.abort(),D(!0),R.request(()=>{M2.flushSync(()=>{D(!1)}),O()}))},[g,w,O,R]),j(()=>{let L=E.current;if(!L)return;let H=xe(L).createElement("div");for(let q of Array.from(L.childNodes))H.appendChild(q.cloneNode(!0));b.current=H});let F=w!=null,Q;F?Q=(0,ka.jsxs)(Kt.Fragment,{children:[(0,ka.jsx)("div",{"data-previous":!0,inert:wa(!0),ref:v,style:{...k?{[Cl]:`${k.width}px`,[El]:`${k.height}px`}:null,position:"absolute"},"data-ending-style":N?void 0:""},"previous"),(0,ka.jsx)("div",{"data-current":!0,ref:E,"data-starting-style":N?"":void 0,children:n},g)]}):Q=(0,ka.jsx)("div",{"data-current":!0,ref:E,children:n},g),j(()=>{let L=v.current;!L||!w||L.replaceChildren(...Array.from(w.childNodes))},[w]),w2({popupElement:u,positionerElement:f,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:P,side:o,direction:r});let z={activationDirection:Lj(x),transitioning:F};return{children:Q,state:z}}function Lj(e){if(e)return`${I2(e.horizontal,5,"right","left")} ${I2(e.vertical,5,"down","up")}`}function I2(e,t,o,n){return e>t?o:e<-t?n:""}function Vj(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Fj(e,t){let[o,n]=Kt.useState(0),r=Kt.useRef(e),i=Kt.useRef(t),s=Kt.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,u=t!==d;p?(n(f=>f+1),s.current=!u):s.current&&u&&(n(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var Kt,M2,ka,A2,O2=a(()=>{"use strict";"use client";Kt=c(M(),1),M2=c(jn(),1);Gu();Un();_y();Ee();Ue();Nt();fp();v2();vf();k2();Ry();P2();ka=c(C(),1),A2={activationDirection:e=>e?{[T2]:e}:null}});function _f(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Ey=a(()=>{"use strict"});var N2=a(()=>{"use strict"});var cpe,lpe,dpe,ppe,ky=a(()=>{"use strict";ue();cpe=T.open,lpe=T.closed,dpe=T.side,ppe=T.align});var fpe,mpe,gpe,hpe,Ty=a(()=>{"use strict";ue();fpe=T.open,mpe=T.closed,gpe=T.startingStyle,hpe=T.endingStyle});var xpe,ype,Py=a(()=>{"use strict";Ct();xpe=Te.startingStyle,ype=Te.endingStyle});var Iy=a(()=>{"use strict"});var My=a(()=>{"use strict"});var vpe,_pe,Spe,Rpe,Cpe,Epe,Ay=a(()=>{"use strict";ue();vpe=T.open,_pe=T.closed,Spe=T.startingStyle,Rpe=T.endingStyle,Cpe=T.side,Epe=T.align});var Dy=a(()=>{"use strict"});var Tpe,Ppe,Ipe,Mpe,Ape,Oy=a(()=>{"use strict";ue();Tpe=T.open,Ppe=T.closed,Ipe=T.anchorHidden,Mpe=T.side,Ape=T.align});var Ny=a(()=>{"use strict"});var Ope,Npe,Ly=a(()=>{"use strict";Ct();Ope=Te.startingStyle,Npe=Te.endingStyle});var Vpe,Fpe,$2=a(()=>{"use strict";ue();Vpe=Ie.popupOpen,Fpe=Ie.pressed});var q2=a(()=>{"use strict"});var Y2=a(()=>{"use strict"});var Bpe,Vy=a(()=>{"use strict";ue();Bpe=Ie.popupOpen});var X2=a(()=>{"use strict"});var Z2=a(()=>{"use strict"});var J2=a(()=>{"use strict";N2();ky();Ty();vy();Py();Iy();My();Ay();Dy();Oy();Ny();Ly();$2();q2();Y2();bi();Vy();X2();Z2()});var Q2=a(()=>{"use strict"});var Upe,Wpe,eT=a(()=>{"use strict";ue();Upe=Ie.popupOpen,Wpe=Ie.pressed});var tT=a(()=>{"use strict";Q2();eT();Ty();Dy();Oy();Ay();ky();Iy();vy();Py();My();Ny();Ly();Vy();bi()});function oT(){return Sf.useContext(qj)??Yj}var Sf,qj,Yj,nT=a(()=>{"use strict";"use client";Sf=c(M(),1),qj=Sf.createContext(void 0),Yj={disableStyleElements:!1}});var rT=a(()=>{"use strict"});var iT,sT=a(()=>{"use strict";"use client";ua();K5();iT=ul(function(t){return Y5("dialog",t)})});var io={};xt(io,{Backdrop:()=>Z5,Close:()=>eE,Description:()=>nE,Handle:()=>_l,Popup:()=>pE,Portal:()=>hE,Root:()=>iT,Title:()=>yE,Trigger:()=>EE,Viewport:()=>PE,createHandle:()=>ME});var aT=a(()=>{"use strict";J5();tE();rE();uE();bE();sT();IE();wE();kE();AE()});var cue,Fy=a(()=>{"use strict";ue();cue=Ie.popupOpen});var xi=a(()=>{"use strict";aT();zx();qu();ju();Uu();Ux();Fy()});var lT=a(()=>{"use strict"});var dT=a(()=>{"use strict"});var pue,uue,fue,mue,pT=a(()=>{"use strict";ue();pue=T.open,uue=T.closed,fue=T.startingStyle,mue=T.endingStyle});function us(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var Hy=a(()=>{"use strict"});var bue,xue,uT=a(()=>{"use strict";ue();bue=T.open,xue=T.closed});var fT=a(()=>{"use strict"});var mT=a(()=>{"use strict"});var wue,vue,_ue,Sue,gT=a(()=>{"use strict";ue();wue=T.open,vue=T.closed,_ue=T.startingStyle,Sue=T.endingStyle});var Cue,Eue,kue,Tue,hT=a(()=>{"use strict";ue();Cue=T.open,Eue=T.closed,kue=T.startingStyle,Tue=T.endingStyle});var bT=a(()=>{"use strict";mT();dT();gT();lT();pT();uT();fT();hT();Fy();qu()});function Cf(e=!1){let t=Rf.useContext(nU);if(!t&&!e)throw new Error(Be(86));return t}var Rf,nU,By=a(()=>{"use strict";"use client";Ht();Rf=c(M(),1),nU=Rf.createContext(void 0)});var yi,xT,Ef,yT=a(()=>{"use strict";"use client";yi=c(M(),1);Ue();to();Ko();kn();xT=c(C(),1),Ef=function(t){let o=yt(),[n,r]=yi.useState(o),[i,s]=yi.useState(),[l,d]=yi.useState([]),p=n===void 0?o:n,u=We(()=>new Map),{messageIds:f}=Mt(),h=G((m,x)=>{let y=u.current;x===void 0?y.delete(m):y.set(m,x),r(E=>{if(y.size===0)return E;let v;for(let _ of y.values()){if(_===E)return E;v===void 0&&(v=_)}return v})}),g=G(()=>{u.current.size===0&&r(o)}),b=yi.useCallback(m=>{let x=m["aria-describedby"]?m["aria-describedby"].split(" "):[];return x.push(...f,...l),{...m,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,l]),w=yi.useMemo(()=>({controlId:p,registerControlId:h,resetControlId:g,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,h,g,i,s,l,d,b]);return(0,xT.jsx)(Zx.Provider,{value:w,children:t.children})}});var zy=a(()=>{"use strict";yT()});function wT(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:u}=Co(),f=kf.useRef(null),h=kf.useRef(null),g=kf.useRef(!1),b=G(()=>{let _=h.current;if(_)return _.getValue?_.getValue():_.value});function w(_){return _.value===void 0?b():_.value}let m=G(()=>{let _=h.current;if(r.current=!0,!_){o(p.value);return}o(w(_))});function x(){let _=h.current;!_||!_.id||u.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:ps(p,n),validate:m})}function y(_=h.current?.id){_&&u.current.fields.delete(_)}function E(_){if(g.current)return;g.current=!0;let R=w(_);d(S=>S.initialValue===R?S:{...S,initialValue:R})}j(()=>{let _=h.current;!_||!_.id||(s(i?void 0:_.name),u.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:ps(p,n),validate:m}))},[u,b,n,i,s,m,p]),j(()=>{let _=u.current.fields;return()=>{let R=h.current?.id;R&&_.delete(R)}},[u]);let v=G((_,R)=>{if(!R){f.current===_&&(f.current=null,t(void 0,!0),y(),h.current=null,s(void 0),l.current=void 0);return}let S=h.current?.id,k=f.current;k&&k!==_&&t(void 0,!0),f.current=_,h.current=R,i||s(R.name),l.current=R.id,S&&S!==R.id&&y(S),E(R),x()});return[m,v]}var kf,vT=a(()=>{"use strict";"use client";kf=c(M(),1);Ee();Ue();ff();hi()});var Vt,Tf,rU,_T,ST=a(()=>{"use strict";"use client";Vt=c(M(),1);Ee();Ue();Ro();on();By();hi();zy();Ne();yy();vT();Tf=c(C(),1),rU=Vt.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=Co(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:u=r,name:f,disabled:h=!1,invalid:g,dirty:b,touched:w,actionsRef:m,style:x,...y}=t,E=Cf(!0)?.disabled,v=G(d||(()=>null)),_=E||h,[R,S]=Vt.useState(!1),[k,A]=Vt.useState(!1),[N,D]=Vt.useState(!1),[U,P]=Vt.useState(!1),O=Vt.useRef(void 0),I=b??k,F=w??R,Q=Vt.useRef(I),z=Vt.useRef(void 0),[L,H]=Vt.useState(),q=f??L;j(()=>{b!==void 0&&(Q.current=b)},[b]);let W=G(Se=>{b===void 0&&(Se&&(Q.current=!0),A(Se))}),J=G(Se=>{w===void 0&&S(Se)}),V=G(()=>u==="onChange"||u==="onSubmit"&&i.current>0),$=q&&Object.hasOwn(n,q)?n[q]:null,Z=!!(Array.isArray($)?$.length:$),Y=g===!0||Z,[me,te]=Vt.useState({state:ls,error:"",errors:[],value:null,initialValue:null}),ge=!Y&&(_?null:me.state.valid),_e=Vt.useMemo(()=>({disabled:_,touched:F,dirty:I,valid:ge,filled:N,focused:U}),[_,F,I,ge,N,U]),ce=Zk({setValidityData:te,validate:v,validityData:me,validationDebounceTime:p,invalid:Y,markedDirtyRef:Q,state:_e,shouldValidateOnChange:V,validationMode:u,registeredFieldIdRef:z}),[be,oe]=wT({change:ce.change,commit:ce.commit,invalid:Y,markedDirtyRef:Q,name:f,setRegisteredFieldName:H,registeredFieldIdRef:z,setValidityData:te,validityData:me});Vt.useImperativeHandle(m,()=>({validate:be}),[be]);let he=Vt.useMemo(()=>({invalid:Y,name:q,validityData:me,setValidityData:te,disabled:_,setTouched:J,setDirty:W,setFilled:D,setFocused:P,focusOwnerRef:O,validationMode:u,shouldValidateOnChange:V,state:_e,registerFieldControl:oe,validation:ce}),[Y,q,me,_,J,W,D,P,u,V,_e,oe,ce]),ae=ie("div",t,{ref:o,state:_e,props:y,stateAttributesMapping:zt});return(0,Tf.jsx)(Xx.Provider,{value:he,children:ae})}),_T=Vt.forwardRef(function(t,o){return(0,Tf.jsx)(Ef,{children:(0,Tf.jsx)(rU,{...t,ref:o})})})});var kl,RT,CT=a(()=>{"use strict";"use client";kl=c(M(),1);Ro();on();Ne();kn();wy();uf();RT=kl.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=mt(!1),u=pf(),{labelId:f}=Mt(),h={...p.state,disabled:p.disabled||u.disabled},g=kl.useRef(null),b=mf({id:f??s,native:l});return ie("label",t,{ref:[o,g],state:h,props:[b,d],stateAttributesMapping:zt})})});var fs,jy,iU,ET,kT=a(()=>{"use strict";"use client";fs=c(M(),1);Ee();Ro();kn();on();hi();Ne();Ko();ti();Ct();Js();jy=c(C(),1),iU={...zt,...yo},ET=fs.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=yt(r),{validityData:u,state:f,name:h}=mt(!1),{setMessageIds:g}=Mt(),{errors:b}=Co(),w=h&&Object.hasOwn(b,h)?b[h]:null,m=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:f.disabled?y=!1:x?y=!!u.state[s]:y=m||u.state.valid===!1;let{mounted:E,transitionStatus:v,setMounted:_}=Wn(y);j(()=>{if(!(!y||!p))return g(F=>F.concat(p)),()=>{g(F=>F.filter(Q=>Q!==p))}},[y,p,g]);let R=fs.useRef(null),[S,k]=fs.useState(null),[A,N]=fs.useState(null),D=u.error;!x&&m?D=w:u.errors.length>1&&(D=u.errors);let U=D;Array.isArray(D)&&(U=D.length>1?(0,jy.jsx)("ul",{children:D.map(F=>(0,jy.jsx)("li",{children:F},F))}):D[0]);let P=Array.isArray(D)?JSON.stringify(D):D;y&&P!==A&&(N(P),k(U)),xo({open:y,ref:R,onComplete(){y||_(!1)}});let O={...f,transitionStatus:v},I=ie("div",t,{ref:[o,R],state:O,props:[{id:p,children:y?U:S},d],stateAttributesMapping:iU,enabled:E});return E?I:null})});var TT,PT,IT=a(()=>{"use strict";"use client";TT=c(M(),1);Ee();Ro();kn();on();Ko();Ne();uf();PT=TT.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=yt(r),p=mt(!1),u=pf(),{setMessageIds:f}=Mt(),h={...p.state,disabled:p.disabled||u.disabled};return j(()=>{if(d)return f(b=>b.concat(d)),()=>{f(b=>b.filter(w=>w!==d))}},[d,f]),ie("p",t,{ref:o,state:h,props:[{id:d},l],stateAttributesMapping:zt})})});var Pf,MT,AT=a(()=>{"use strict";"use client";Pf=c(M(),1);Ee();Ue();oo();Ro();ty();Zu();hi();kn();ef();on();Ne();wl();ut();ft();MT=Pf.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:u,autoFocus:f=!1,style:h,...g}=t,{state:b,name:w,disabled:m,setTouched:x,setDirty:y,validityData:E,setFilled:v,validationMode:_,validation:R}=mt(),{clearErrors:S,elementRef:k,submitCountRef:A}=Co(),N=m||d,D=w??s,U={...b,disabled:N},{labelId:P}=Mt(),O=_a({id:i}),I=l!==void 0,F=l==null?void 0:String(l),Q=G(()=>R.inputRef.current?.value);va(R.inputRef,O,F,Q,!N,s),j(()=>{let W=F??R.inputRef.current?.value;W!==void 0&&v(W!=="")},[F,u,R.inputRef,v]),mi(F,()=>{F!==void 0&&(S(D),y(F!==(E.initialValue??"")),R.change(F))});let z=Pf.useRef(null),L=of(N,z),H=Qe();return ie("input",t,{ref:[o,z],state:U,props:[{id:O,disabled:N,name:D,ref:R.inputRef,"aria-labelledby":P,autoFocus:f,...I?{value:l}:{defaultValue:u},onChange(W){let J=W.currentTarget.value,V=fe(ee.none,W.nativeEvent);p?.(J,V),!I&&(y(J!==(E.initialValue??"")),v(J!==""),!W.nativeEvent.defaultPrevented&&!V.isCanceled&&(S(D),R.change(J)))},onFocus(){L(!0)},onBlur(W){if(x(!0),L(!1),_==="onBlur"){let J=W.currentTarget.value;R.commit(J),I&&queueMicrotask(()=>{let V=R.inputRef.current?.value;V!==void 0&&V!==J&&V!==(E.initialValue??"")&&R.commit(V)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){x(!0);let J=W.currentTarget.value,V=W.currentTarget.form;if(V&&V===k.current&&!W.defaultPrevented){let $=W.currentTarget,Z=A.current;H.start(0,()=>{A.current===Z&&R.commit($.value)})}else R.commit(J)}}},g,W=>R.getValidationProps(N,W)],stateAttributesMapping:zt})})});var Tl,DT,OT,NT=a(()=>{"use strict";"use client";Tl=c(M(),1);Ro();ff();Js();DT=c(C(),1),OT=function(t){let{children:o}=t,{validityData:n,invalid:r}=mt(!1),i=Tl.useMemo(()=>ps(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Wn(s),d=Tl.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,DT.jsx)(Tl.Fragment,{children:o(d)})}});var If,Uy,LT,VT=a(()=>{"use strict";"use client";If=c(M(),1);Ro();on();Ne();uf();zy();Uy=c(C(),1),LT=If.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=mt(!1),u=p||s,f={...d,disabled:u},h=If.useMemo(()=>({disabled:u}),[u]),g=ie("div",t,{ref:o,state:f,props:l,stateAttributesMapping:zt});return(0,Uy.jsx)(Ef,{children:(0,Uy.jsx)(gy.Provider,{value:h,children:g})})})});var wt={};xt(wt,{Control:()=>MT,Description:()=>PT,Error:()=>ET,Item:()=>LT,Label:()=>RT,Root:()=>_T,Validity:()=>OT});var FT=a(()=>{"use strict";ST();CT();kT();IT();AT();NT();VT()});var HT=a(()=>{"use strict"});var BT=a(()=>{"use strict"});var sme,ame,zT=a(()=>{"use strict";Ct();sme=Te.startingStyle,ame=Te.endingStyle});var jT=a(()=>{"use strict"});var UT=a(()=>{"use strict"});var rn=a(()=>{"use strict";FT();HT();BT();zT();jT();Kx();UT()});var WT=a(()=>{"use strict"});var GT=a(()=>{"use strict"});var $T=a(()=>{"use strict";WT();GT()});var qT=a(()=>{"use strict"});var YT,KT,Wy,XT=a(()=>{"use strict";"use client";YT=c(M(),1);rn();KT=c(C(),1),Wy=YT.forwardRef(function(t,o){return(0,KT.jsx)(wt.Control,{ref:o,...t})})});var ZT=a(()=>{"use strict"});var Gy=a(()=>{"use strict";XT();ZT()});var $y,JT=a(()=>{"use strict";$y="data-composite-item-active"});function QT(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:h=qo}=e,[g,b]=ms.useState(0),w=n!=null,m=ms.useRef(null),x=$o(m,d),y=ms.useRef([]),E=ms.useRef(!1),v=ms.useRef(null),_=s??g,R=G((D,U=!1)=>{if(v.current=y.current[D]??null,(l??b)(D),U){let P=y.current[D];Ox(m.current,P,i,o)}}),S=G(D=>{if(D.size===0)return;if(E.current){let I=y.current,F=I.indexOf(v.current);if(F===-1){let Q=I[_];!Q||kr(I,_,f)?R(mU(I,f)):v.current=Q}else F!==_&&R(F);return}E.current=!0;let U=Array.from(D.keys()),P=U.find(I=>I?.hasAttribute($y))??null,O=P?D.get(P)?.index??-1:-1;if(O!==-1)R(O);else if(kr(U,_,f)){let I=di(U,{disabledIndices:f});Er(U,I)||R(I)}Ox(m.current,P,i,o)});j(()=>{if(f==null||s!=null||!E.current)return;let D=y.current;if(kr(D,_,f)){let U=di(D,{disabledIndices:f});Er(D,U)||R(U)}},[f,s,_,y,R]);let k=G((D,U,P)=>r?r(D,U,P,y):P),A=G(D=>{let U=D.key===Bu||D.key===zu;if(!ya.has(D.key)||!p&&U||gU(D,h)||!m.current)return;let O=i==="rtl",I=O?Fu:Hu,F=O?Hu:Fu,Q=o==="vertical"?Vu:I,z=o==="vertical"?Lu:F,L=Ge(D.nativeEvent);if(L!=null&&Dx(L)&&!_f(L)){let $=L.selectionStart,Z=L.selectionEnd,Y=L.value;if($==null||D.shiftKey||$!==Z||D.key!==z&&$<Y.length||D.key!==Q&&$>0)return}let H=_,q=Qi(y,f),W=ia(y,f);n!=null&&(H=n({disabledIndices:f,elementsRef:y,event:D,highlightedIndex:_,loopFocus:t,maxIndex:W,minIndex:q,onLoop:k,orientation:o,rtl:O}));let J=o!=="vertical"&&D.key===I||o!=="horizontal"&&D.key===Vu,V=o!=="vertical"&&D.key===F||o!=="horizontal"&&D.key===Lu;p&&(D.key===Bu?H=q:D.key===zu&&(H=W)),H===_&&(J||V)&&(t&&H===W&&J?(H=q,r&&(H=r(D,_,H,y))):t&&H===q&&V?(H=W,r&&(H=r(D,_,H,y))):H=di(y.current,{startingIndex:H,decrement:V,disabledIndices:f})),H!==_&&!Er(y.current,H)&&(u&&D.stopPropagation(),(w||U||J||V)&&D.preventDefault(),R(H,!0),queueMicrotask(()=>{y.current[H]?.focus()}))});return{props:{ref:x,onFocus(D){let U=m.current,P=Ge(D.nativeEvent);!U||P==null||!Dx(P)||P.setSelectionRange(0,P.value.length)},onKeyDown:A},highlightedIndex:_,onHighlightedIndexChange:R,elementsRef:y,onMapChange:S,relayKeyboardEvent:A}}function mU(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||kr(e,n,t))){if(r.hasAttribute($y))return n;o===-1&&(o=n)}}return Math.max(o,0)}function gU(e,t){for(let o of sE)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var ms,eP=a(()=>{"use strict";"use client";ms=c(M(),1);Ey();Ue();Ys();Ee();ht();bl();JT();Pr()});function oP(e){let{render:t,className:o,style:n,refs:r=qo,props:i=qo,state:s=Fe,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:u,grid:f,loopFocus:h,onLoop:g,enableHomeAndEndKeys:b,onMapChange:w,stopEventPropagation:m=!0,rootRef:x,disabledIndices:y,modifierKeys:E,highlightItemOnHover:v=!1,tag:_="div",...R}=e,S=or(),{props:k,highlightedIndex:A,onHighlightedIndexChange:N,elementsRef:D,onMapChange:U,relayKeyboardEvent:P}=QT({grid:f,loopFocus:h,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:m,enableHomeAndEndKeys:b,direction:S,disabledIndices:y,modifierKeys:E}),O=ie(_,e,{state:s,ref:r,props:[k,...i,R],stateAttributesMapping:l}),I=tP.useMemo(()=>({highlightedIndex:A,onHighlightedIndexChange:N,highlightItemOnHover:v,relayKeyboardEvent:P}),[A,N,v,P]);return(0,qy.jsx)(ib.Provider,{value:I,children:(0,qy.jsx)(gp,{elementsRef:D,onMapChange:F=>{w?.(F),U(F)},children:O})})}var tP,qy,nP=a(()=>{"use strict";"use client";tP=c(M(),1);ht();ob();eP();sb();Ne();Sa();qy=c(C(),1)});var rP=a(()=>{"use strict"});var iP=a(()=>{"use strict";rP()});var sP=a(()=>{"use strict"});var aP=a(()=>{"use strict";sP()});var cP=a(()=>{"use strict"});var lP=a(()=>{"use strict"});var Nme,Lme,Vme,Fme,dP=a(()=>{"use strict";ue();Nme=T.open,Lme=T.closed,Vme=T.startingStyle,Fme=T.endingStyle});var pP=a(()=>{"use strict"});var Bme,zme,uP=a(()=>{"use strict";ue();Bme=Ie.popupOpen,zme=Ie.pressed});var Ume,Wme,Gme,$me,qme,fP=a(()=>{"use strict";ue();Ume=T.open,Wme=T.closed,Gme=T.anchorHidden,$me=T.side,qme=T.align});var Kme,Xme,Zme,Jme,mP=a(()=>{"use strict";ue();Kme=T.open,Xme=T.closed,Zme=T.startingStyle,Jme=T.endingStyle});var ege,tge,oge,nge,rge,ige,sge,gP=a(()=>{"use strict";ue();ege=T.open,tge=T.closed,oge=T.startingStyle,nge=T.endingStyle,rge=T.anchorHidden,ige=T.side,sge=T.align});var cge,lge,dge,pge,hP=a(()=>{"use strict";ue();cge=T.open,lge=T.closed,dge=T.side,pge=T.align});var bP=a(()=>{"use strict"});var fge,xP=a(()=>{"use strict";ue();fge=Ie.popupOpen});var yP=a(()=>{"use strict";pP();dP();uP();cP();fP();mP();lP();gP();hP();bP();xP()});var wP=a(()=>{"use strict"});var vP=a(()=>{"use strict"});var _P=a(()=>{"use strict"});var SP=a(()=>{"use strict"});var RP=a(()=>{"use strict"});var CP=a(()=>{"use strict"});var EP=a(()=>{"use strict"});var kP=a(()=>{"use strict"});var TP=a(()=>{"use strict";wP();vP();_P();SP();RP();CP();EP();kP()});var PP=a(()=>{"use strict"});var IP=a(()=>{"use strict"});var MP=a(()=>{"use strict"});var AP=a(()=>{"use strict";PP();IP();MP();bi()});var DP=a(()=>{"use strict"});var xge,yge,OP=a(()=>{"use strict";ue();xge=Ie.popupOpen,yge=Ie.pressed});var NP=a(()=>{"use strict"});var vge,_ge,Sge,Rge,Cge,LP=a(()=>{"use strict";ue();vge=T.open,_ge=T.closed,Sge=T.anchorHidden,Rge=T.side,Cge=T.align});var VP=a(()=>{"use strict"});var kge,Tge,Pge,Ige,Mge,Age,FP=a(()=>{"use strict";ue();kge=T.open,Tge=T.closed,Pge=T.startingStyle,Ige=T.endingStyle,Mge=T.side,Age=T.align});var Oge,Nge,Lge,Vge,HP=a(()=>{"use strict";ue();Oge=T.open,Nge=T.closed,Lge=T.side,Vge=T.align});var Hge,Bge,zge,jge,BP=a(()=>{"use strict";ue();Hge=T.open,Bge=T.closed,zge=T.startingStyle,jge=T.endingStyle});var zP=a(()=>{"use strict"});var jP=a(()=>{"use strict"});var UP=a(()=>{"use strict";DP();OP();NP();LP();VP();FP();HP();BP();zP();jP()});var Mf,WP,GP,$P,qP=a(()=>{"use strict";"use client";Mf=c(M(),1),WP=c(jn(),1);Zp();GP=c(C(),1),$P=Mf.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:u}=Xp({container:r,ref:o,componentProps:t,elementProps:d});return!u&&!p?null:(0,GP.jsxs)(Mf.Fragment,{children:[u,p&&WP.createPortal(n,p)]})})});var YP=a(()=>{"use strict"});var qge,KP=a(()=>{"use strict";ue();qge=Ie.popupOpen});var XP=a(()=>{"use strict"});var Kge,Xge,Zge,Jge,Qge,ZP=a(()=>{"use strict";ue();Kge=T.open,Xge=T.closed,Zge=T.anchorHidden,Jge=T.side,Qge=T.align});var the,ohe,nhe,rhe,ihe,she,JP=a(()=>{"use strict";ue();the=T.open,ohe=T.closed,nhe=T.startingStyle,rhe=T.endingStyle,ihe=T.side,she=T.align});var che,lhe,dhe,phe,QP=a(()=>{"use strict";ue();che=T.open,lhe=T.closed,dhe=T.side,phe=T.align});var fhe,mhe,ghe,hhe,eI=a(()=>{"use strict";ue();fhe=T.open,mhe=T.closed,ghe=T.startingStyle,hhe=T.endingStyle});var tI=a(()=>{"use strict"});var oI=a(()=>{"use strict"});var nI=a(()=>{"use strict";YP();KP();XP();ZP();JP();QP();eI();tI();oI()});var rI=a(()=>{"use strict"});var iI=a(()=>{"use strict"});var sI=a(()=>{"use strict"});var aI=a(()=>{"use strict"});var cI=a(()=>{"use strict"});var lI=a(()=>{"use strict"});var dI=a(()=>{"use strict";iI();rI();sI();aI();cI();lI()});var pI=a(()=>{"use strict"});var Yy,uI,fI=a(()=>{"use strict";"use client";Yy=c(M(),1),uI=Yy.createContext(void 0)});var mI=a(()=>{"use strict"});var vhe,_he,gI=a(()=>{"use strict";Ct();vhe=Te.startingStyle,_he=Te.endingStyle});var hI=a(()=>{"use strict";mI();pI();gI()});var Tn,Ky,mW,Xy,bI=a(()=>{"use strict";"use client";Tn=c(M(),1);Qh();Ee();Ys();Ue();Ko();Pr();bl();nP();Ro();Zu();on();yy();By();hi();kn();wl();fI();Ky=c(C(),1),mW=[Ax],Xy=Tn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:u,form:f,name:h,inputRef:g,id:b,style:w,...m}=t,{setTouched:x,setFocused:y,validationMode:E,name:v,disabled:_,state:R,validation:S,setDirty:k,setFilled:A,validityData:N}=mt(),{labelId:D}=Mt(),{clearErrors:U,elementRef:P}=Co(),O=Cf(!0),I=_||i,F=v??h,Q=yt(b),[z,L]=zc({controlled:p,default:u,name:"RadioGroup",state:"value"}),[H,q]=Tn.useState(!1),W=G((ae,Se)=>{d?.(ae,Se),!Se.isCanceled&&L(ae)}),J=S.getInputControl,V=Tn.useMemo(()=>({get current(){return J()}}),[J]),$=Tn.useRef(null),Z=Tn.useRef(null),Y=$o($,g),me=Tn.useRef(Y),te=G(ae=>{$.current===ae&&me.current===Y||(me.current=Y,Y?.(ae))});j(()=>{te($.current)},[Y,te]);let ge=G(ae=>{if(ae){if(!ae.disabled){Z.current||(Z.current=ae);let Se=$.current;(ae.checked||Se==null||Se.disabled)&&te(ae)}return()=>{Z.current===ae&&(Z.current=null),$.current===ae&&te(null)}}}),_e=G(()=>{let ae=P.current;if(!ae)return z??null;for(let Se of S.registeredInputs.keys())if(Se.checked&&xy(Se,ae))return z??null;return null});va(V,Q,z??null,_e,!I,h),mi(z,()=>{U(F),k(z!==N.initialValue),A(z!=null),S.change(z);let ae=Z.current;z==null&&ae&&!ae.disabled&&te(ae)});let ce=D??O?.legendId,be={...R,disabled:I??!1,required:l??!1,readOnly:s??!1},oe=Tn.useMemo(()=>({checkedValue:z,disabled:I,form:f,validation:S,name:F,readOnly:s,registerInputRef:ge,required:l,setCheckedValue:W,setTouched:q,touched:H}),[z,I,f,S,F,s,ge,l,W,q,H]),he={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(q(!1),x(!0),y(!1),E==="onBlur"&&S.commit(z))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&q(!0)}};return(0,Ky.jsx)(uI.Provider,{value:oe,children:(0,Ky.jsx)(oP,{render:n,className:r,style:w,state:be,props:[he,m,ae=>S.getValidationProps(I??!1,ae)],refs:[o],stateAttributesMapping:zt,enableHomeAndEndKeys:!1,modifierKeys:mW})})})});var xI=a(()=>{"use strict"});var Zy=a(()=>{"use strict";bI();xI()});var yI,Af,Pl,Jy=a(()=>{"use strict";yI=c(C(),1),Af="base-ui-disable-scrollbar",Pl={className:Af,getElement(e){return(0,yI.jsx)("style",{nonce:e,href:Af,precedence:"base-ui:low",children:`.${Af}{scrollbar-width:none}.${Af}::-webkit-scrollbar{display:none}`})}}});var wI=a(()=>{"use strict"});var vI=a(()=>{"use strict"});var _I=a(()=>{"use strict"});function Ta(e,t){return Math.max(0,e-t)}function Pa(e,t){if(t<=0)return 0;let o=us(e,0,t),n=o,r=t-o,i=n<=Fo,s=r<=Fo;return i&&s?n<=r?0:t:i?0:s?t:o}var Fo,Df=a(()=>{"use strict";Hy();Fo=1});var SI=a(()=>{"use strict"});var RI=a(()=>{"use strict"});var CI=a(()=>{"use strict"});var EI=a(()=>{"use strict"});var kI=a(()=>{"use strict"});var TI=a(()=>{"use strict"});var PI=a(()=>{"use strict";CI();vI();wI();SI();EI();RI();_I();kI();TI()});function st(){let e=Ia.useContext(Qy);if(e===void 0)throw new Error(Be(60));return e}function Of(){let e=Ia.useContext(ew);if(e===void 0)throw new Error(Be(61));return e}var Ia,Qy,ew,mo=a(()=>{"use strict";"use client";Ht();Ia=c(M(),1),Qy=Ia.createContext(void 0),ew=Ia.createContext(void 0)});var II,MI=a(()=>{"use strict";Rl();Ku();II={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:gi(t,n)!==""},hasNullItemLabel:(e,t)=>t?XE(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Ir(t,r,o)):Ir(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function AI(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:u,disabled:f=!1,readOnly:h=!1,required:g=!1,modal:b=!0,actionsRef:w,inputRef:m,onOpenChangeComplete:x,items:y,multiple:E=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R=Gx,highlightItemOnHover:S=!0,children:k}=e,{clearErrors:A}=Co(),{setDirty:N,setTouched:D,setFocused:U,validityData:P,setFilled:O,name:I,disabled:F,validation:Q,validationMode:z}=mt(),L=_a({id:t}),H=F||f,q=I??d,[W,J]=zc({controlled:o,default:E?n??qo:n,name:"Select",state:"value"}),[V,$]=zc({controlled:i,default:s,name:"Select",state:"open"}),Z=dt.useRef([]),Y=dt.useRef([]),me=dt.useRef(null),te=dt.useRef(null),ge=dt.useRef(0),_e=dt.useRef(null),ce=dt.useRef([]),be=dt.useRef(!1),oe=dt.useRef(null),he=dt.useRef(null),ae=dt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Se=dt.useRef(!1),qe=dt.useRef(W),{openMethod:le,triggerProps:Me}=RE(V),ne=We(()=>new en({id:L,labelId:void 0,modal:b,multiple:E,disabled:H,readOnly:h,required:g,highlightItemOnHover:S,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R,value:W,open:V,mounted:V,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Fe,triggerProps:Fe,itemRoot:{props:Fe,multiple:E,disabled:H,readOnly:h,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Oe,setOpen:Oe,handleScrollArrowVisibility:Oe,onOpenChangeComplete:Oe,listRef:Z,popupRef:me,scrollHandlerRef:te,scrollArrowsMountedCountRef:ge,valueRef:_e,valuesRef:ce,labelsRef:Y,typingRef:be,selectionRef:ae,firstItemTextRef:oe,selectedItemTextRef:he,alignItemWithTriggerActiveRef:Se,initialValueRef:qe},II)).current,[Pe,ot]=dt.useState(!1),{mounted:ct,transitionStatus:B,forceUnmount:K}=Qp({open:V,ref:me,preventUnmountOnClose:Pe,setPreventUnmountOnClose:ot,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),ke=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Rt=ne.useState("positionerElement"),pt=hf(le),Ze=le??pt,Dt=dt.useMemo(()=>E?"":gi(W,_),[E,W,_]),Mo=dt.useMemo(()=>E&&Array.isArray(W)?W.map(Ve=>gi(Ve,_)):gi(W,_),[E,W,_]),Zr=Ke(pe),vr=G(()=>Mo);va(Zr,L,W,vr,!H,d);let Ao=E?Array.isArray(W)&&W.length>0:W!=null&&Dt!=="";j(()=>{O(Ao)},[Ao,O]),j(function(){let gt=$x(ce.current,W,R,E);gt===null&&(he.current=null),!V&&ne.set("selectedIndex",gt)},[E,V,W,R,ne]),mi(W,()=>{A(q),N(UE(W,P.initialValue,R)),Q.change(W)});let bn=G((Ve,gt)=>{let Qt=gt,yn=Yb(Qt);l?.(Ve,Qt),!gt.isCanceled&&(Ve||ot(yn()),$(Ve),!Ve&&(gt.reason===ee.focusOut||gt.reason===ee.outsidePress)&&(D(!0),U(!1),z==="onBlur"&&Q.commit(W)))});dt.useImperativeHandle(w,()=>({unmount:K,close:()=>{ne.state.open&&bn(!1,fe(ee.imperativeAction))}}),[K,bn,ne]);let Wo=G((Ve,gt)=>{r?.(Ve,gt),!gt.isCanceled&&J(Ve)}),xn=G(Ve=>{let gt=Ta(Ve.scrollHeight,Ve.clientHeight),Qt=Pa(Ve.scrollTop,gt),yn=Qt>0,wn=Qt<gt;ne.set("scrollUpArrowVisible",yn),ne.set("scrollDownArrowVisible",wn)}),Pt=sx({open:V,onOpenChange:bn,elements:{reference:pe,floating:Rt}}),Go=ll(Pt,{enabled:!H,event:"mousedown"}),Hn=is(Pt),Bn=mx(Pt,{enabled:!H,listRef:Z,activeIndex:ke,selectedIndex:re,disabledIndices:qo,onNavigate(Ve){Ve===null&&!V||ne.set("activeIndex",Ve)},focusItemOnHover:S}),Ui=gx(Pt,{enabled:!H&&(V||!h&&!E),listRef:Y,activeIndex:ke,selectedIndex:re,disabledIndices:Ve=>_f(Z.current[Ve]),onMatch(Ve){V?ne.set("activeIndex",Ve):Wo(ce.current[Ve],fe(ee.none))},onTyping(Ve){be.current=Ve}}),ze=dt.useMemo(()=>Je(Ui.reference,Bn.reference,Hn.reference,Go.reference,Me),[Go.reference,Ui.reference,Bn.reference,Hn.reference,Me]),Jt=dt.useMemo(()=>Je(da,Ui.floating,Bn.floating,Hn.floating),[Ui.floating,Bn.floating,Hn.floating]),ao=Bn.item??Fe,Gt=dt.useMemo(()=>({props:ao,multiple:E,disabled:H,readOnly:h,isItemEqualToValue:R}),[ao,E,H,h,R]);ne.useContextCallback("setValue",Wo),ne.useContextCallback("setOpen",bn),ne.useContextCallback("handleScrollArrowVisibility",xn),ne.useContextCallback("onOpenChangeComplete",x),HE(()=>{ne.update({popupProps:Jt,triggerProps:ze,itemRoot:Gt})}),ne.useSyncedValues({id:L,modal:b,multiple:E,disabled:H,readOnly:h,required:g,highlightItemOnHover:S,value:W,open:V,mounted:ct,transitionStatus:B,popupProps:Jt,triggerProps:ze,itemRoot:Gt,items:y,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R,openMethod:Ze});let zn=$o(m,Q.inputRef),bo=E?void 0:q,Gs=dt.useMemo(()=>!E||!Array.isArray(W)||!q?null:W.map(Ve=>{let gt=gi(Ve,_);return(0,Ma.jsx)("input",{type:"hidden",form:p,name:q,value:gt,disabled:H},gt)}),[E,W,p,q,_,H]);return(0,Ma.jsxs)(Qy.Provider,{value:ne,children:[(0,Ma.jsx)(ew.Provider,{value:Pt,children:k}),(0,Ma.jsx)("input",{...Q.getValidationProps(H,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(Ve){if(Ve.nativeEvent.defaultPrevented||H||h)return;let gt=Ve.currentTarget.value,Qt=fe(ee.none,Ve.nativeEvent);function yn(){if(E)return;let wn=gt.toLowerCase(),Jr=ce.current.findIndex(Dc=>gi(Dc,_).toLowerCase()===wn||qx(Dc,v).toLowerCase()===wn);Jr===-1&&(Jr=ce.current.findIndex((Dc,Dh)=>{let $_=Y.current[Dh];return $_!=null&&$_.toLowerCase()===wn}));let $s=ce.current[Jr];$s!=null&&Wo($s,Qt)}ne.set("forceMount",!0),queueMicrotask(yn)}}),id:L&&bo==null?`${L}-hidden-input`:void 0,form:p,name:bo,autoComplete:u,value:Dt,disabled:H,required:g&&!(E&&Ao),readOnly:h,ref:zn,style:q?FR:Vp,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Gs]})}var dt,Ma,DI=a(()=>{"use strict";"use client";dt=c(M(),1);Ib();Ys();to();BE();_y();Ey();Qh();Ee();Ue();si();fa();ht();Lo();mo();Ro();Zu();ef();Gb();MI();ut();ft();Kb();hi();Ku();Rl();wl();Bx();Df();tn();Qr();Qs();Ma=c(C(),1)});var OI,NI,LI=a(()=>{"use strict";"use client";OI=c(M(),1);Ne();Ro();on();wy();oy();mo();NI=OI.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=mt(),p=st(),u=p.useState("triggerElement"),f=p.useState("id"),h=ik(f),g=mf({id:h,fallbackControlId:u?.id??f,setLabelId(b){let w=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",w)}});return ie("div",t,{ref:o,state:d.state,props:[g,s],stateAttributesMapping:zt})})});var Hbe,Bbe,VI,tw=a(()=>{"use strict";ue();Hbe=Ie.popupOpen,Bbe=Ie.pressed,VI="data-popup-side"});var Aa,CW,EW,HI,BI=a(()=>{"use strict";"use client";Aa=c(M(),1);Nt();oo();si();mo();Ro();ty();kn();ue();on();Ne();rk();Pr();Qr();kp();ut();ft();ef();oy();tw();CW=400,EW={...IR,...zt,popupSide:e=>e?{[VI]:e}:null,value:()=>null},HI=Aa.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:u,validationMode:f,validation:h,state:g,disabled:b}=mt(),{labelId:w}=Mt(),m=st(),x=m.useState("readOnly"),y=m.useState("required"),E=m.useState("disabled"),v=b||E||s,_=m.useState("open"),R=m.useState("mounted"),S=m.useState("value"),k=m.useState("triggerProps"),A=m.useState("positionerElement"),N=m.useState("listElement"),D=m.useState("popupSide"),U=m.useState("id"),P=m.useState("labelId"),O=m.useState("hasSelectedValue"),I=R&&A?D:null,F=i??U,Q=sk(w,P);_a({id:i});let z=Ke(A),L=Aa.useRef(null),H=of(v,L),{getButtonProps:q,buttonRef:W}=_n({disabled:v,native:l}),J=m.useStateSetter("triggerElement"),V=Qe(),$=Qe(),Z=Qe();Aa.useEffect(()=>{if(_)return Z.start(CW,()=>{m.context.selectionRef.current.allowUnselectedMouseUp=!0,m.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{Z.clear()};m.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},$.clear()},[_,m,$,Z]);let Y=Je(k,{id:F,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?N?.id??Zi(A)?.id:void 0,"aria-labelledby":Q,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ge){H(!0),_&&m.context.alignItemWithTriggerActiveRef.current&&m.context.setOpen(!1,fe(ee.none,ge.nativeEvent)),V.start(0,()=>{m.set("forceMount",!0)})},onBlur(ge){de(A,ge.relatedTarget)||(u(!0),H(!1),f==="onBlur"&&h.commit(S))},onMouseDown(ge){if(_)return;let _e=xe(ge.currentTarget);function ce(be){if(!L.current)return;let oe=be.target;de(L.current,oe)||de(z.current,oe)||nk(be,L.current)||m.context.setOpen(!1,fe(ee.cancelOpen,be))}$.start(0,()=>{_e.addEventListener("mouseup",ce,{once:!0})})}},p,q),me=h.getValidationProps(v,Y);me.role="combobox";let te={...g,open:_,disabled:v,value:S,readOnly:x,popupSide:I,placeholder:!O};return ie("button",t,{ref:[o,L,W,J],state:te,stateAttributesMapping:EW,props:me})})});var zI,kW,jI,UI=a(()=>{"use strict";"use client";zI=c(M(),1);Ne();mo();Ku();kW={value:()=>null},jI=zI.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=st(),u=p.useState("value"),f=p.useState("items"),h=p.useState("itemToStringLabel"),g=p.useState("hasSelectedValue"),b=!g&&s!=null&&i==null,w=p.useState("hasNullItemLabel",b),m={value:u,placeholder:!g},x=null;return typeof i=="function"?x=i(u):i!=null?x=i:b&&!w?x=s:Array.isArray(u)?x=ZE(u,f,h):x=Yx(u,f,h),ie("span",t,{state:m,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:kW})})});var WI,GI,$I=a(()=>{"use strict";"use client";WI=c(M(),1);Ne();mo();ue();GI=WI.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:st().useState("open")};return ie("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:oa})})});var qI,YI,KI,XI=a(()=>{"use strict";"use client";qI=c(M(),1);Lo();mo();YI=c(C(),1),KI=qI.forwardRef(function(t,o){let n=st(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,YI.jsx)(il,{ref:o,...t}):null})});var ZI,TW,JI,QI=a(()=>{"use strict";"use client";ZI=c(M(),1);mo();ue();Ct();Ne();TW={...Rn,...yo},JI=ZI.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=st(),d=l.useState("open"),p=l.useState("mounted"),u=l.useState("transitionStatus");return ie("div",t,{state:{open:d,transitionStatus:u},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:TW})})});function wi(){let e=Nf.useContext(ow);if(!e)throw new Error(Be(59));return e}var Nf,ow,Da=a(()=>{"use strict";"use client";Ht();Nf=c(M(),1),ow=Nf.createContext(void 0)});function Oa(e,t){e&&Object.assign(e.style,t)}var Lf,Vf=a(()=>{"use strict";Lf={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var sn,Il,PW,e4,t4=a(()=>{"use strict";"use client";sn=c(M(),1);Gu();Ee();Ue();mo();ob();iy();Da();Fx();os();Vf();ut();ft();Rl();sy();Ek();Il=c(C(),1),PW={position:"fixed"},e4=sn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:h,arrowPadding:g,sticky:b,disableAnchorTracking:w,alignItemWithTrigger:m=!0,collisionAvoidance:x=aC,style:y,...E}=t,v=st(),_=Of(),R=v.useState("open"),S=v.useState("mounted"),k=v.useState("modal"),A=v.useState("value"),N=v.useState("openMethod"),D=v.useState("positionerElement"),U=v.useState("triggerElement"),P=v.useState("isItemEqualToValue"),O=v.useState("transitionStatus"),I=sn.useRef(null),F=sn.useRef(null),[Q,z]=sn.useState(m),L=S&&Q&&N!=="touch";!S&&Q!==m&&z(m),sn.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>L),Ck((L||k)&&R,N==="touch",D,U);let H=af({anchor:n,floatingRootContext:_,positionMethod:s,mounted:S,side:l,sideOffset:p,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:h,sticky:b,disableAnchorTracking:w??L,collisionAvoidance:x,keepMounted:!0}),q=L?"none":H.side,W=L?PW:H.positionerStyles,J={open:R,side:q,align:H.align,anchorHidden:H.anchorHidden};j(()=>{v.set("popupSide",H.side)},[v,H.side]);let V=v.useStateSetter("positionerElement"),$=lf(t,J,{styles:W,transitionStatus:O,props:E,refs:[o,V],hidden:!S,inert:!R}),Z=sn.useRef(0),Y=G(te=>{if(v.context.valuesRef.current.length===0)return;let ge=Z.current;Z.current=te.size;let _e=fe(ee.none);if(ge!==0&&!v.state.multiple&&A!==null&&Sl(v.context.valuesRef.current,A,P)===-1){let be=v.context.initialValueRef.current,he=be!=null&&Sl(v.context.valuesRef.current,be,P)!==-1?be:null;v.context.setValue(he,_e),he===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ge!==0&&v.state.multiple&&Array.isArray(A)){let ce=A.filter(be=>Sl(v.context.valuesRef.current,be,P)!==-1);ce.length!==A.length&&(v.context.setValue(ce,_e),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(R&&L){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};Oa(D,ce),Oa(v.context.popupRef.current,ce)}}),me=sn.useMemo(()=>({...H,side:q,alignItemWithTriggerActive:L,setControlledAlignItemWithTrigger:z,scrollUpArrowRef:I,scrollDownArrowRef:F}),[H,q,L,z]);return(0,Il.jsx)(gp,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:Y,children:(0,Il.jsxs)(ow.Provider,{value:me,children:[S&&k&&(0,Il.jsx)($u,{inert:wa(!R),cutout:U}),$]})})})});var nw,rw=a(()=>{"use strict";nw="--transform-origin"});function n4(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Ff(e){return Ta(e.scrollHeight,e.clientHeight)}function r4(e){return ml.getScale(e)}function Ml(e,t,o){return e/o[t]}function Hf(e,t){return Rr({x:Ml(e.x,"x",t),y:Ml(e.y,"y",t),width:Ml(e.width,"x",t),height:Ml(e.height,"y",t)})}function MW(e){let{style:t}=e,o={};for(let[n,r]of i4)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of i4){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var an,Bf,IW,s4,i4,a4=a(()=>{"use strict";"use client";an=c(M(),1);Cr();Yn();Xo();Ue();Nt();Ee();Un();Hy();Lo();mo();ue();Da();Jy();Ct();ti();Ne();Vf();ut();ft();g2();bl();cf();Df();nT();Sa();rw();Bf=c(C(),1),IW={...Rn,...yo},s4=an.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=st(),p=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),h=Of(),{side:g,align:b,alignItemWithTriggerActive:w,isPositioned:m,setControlledAlignItemWithTrigger:x}=wi(),y=m2(!0)!=null,E=or(),{nonce:v,disableStyleElements:_}=oT(),R=d.useState("id"),S=d.useState("open"),k=d.useState("openMethod"),A=d.useState("mounted"),N=d.useState("popupProps"),D=d.useState("transitionStatus"),U=d.useState("triggerElement"),P=d.useState("positionerElement"),O=d.useState("listElement"),I=an.useRef(!1),F=an.useRef(!1),Q=an.useRef({}),z=co(),L=G(J=>{if(!P||!d.context.popupRef.current||!F.current)return;let V=P.style.top==="0px",$=P.style.bottom==="0px";if(I.current||!w||!V&&!$){d.context.handleScrollArrowVisibility(J);return}let Z=r4(P),Y=Ml(P.getBoundingClientRect().height,"y",Z),me=xe(P),te=Le(P),ge=te.getComputedStyle(P),_e=parseFloat(ge.marginTop),ce=parseFloat(ge.marginBottom),be=n4(te.getComputedStyle(d.context.popupRef.current)),oe=Math.min(me.documentElement.clientHeight-_e-ce,be),he=J.scrollTop,ae=Ff(J),Se=null,qe=Pe=>{P.style.height=`${Pe}px`},le=V?ae-he:he,Me=Math.min(Y+le,oe);if(le<=Fo){let Pe=us(le,0,oe-Y);Pe>0&&qe(Y+Pe),J.scrollTop=V?ae:0,oe-(Y+Pe)<=Fo&&(I.current=!0),d.context.handleScrollArrowVisibility(J);return}if(oe-Me>Fo)Se=V?1/0:0;else if($&&he<ae){let Pe=Y+le-oe;Se=he-(le-Pe)}let ne=Math.ceil(Me);if(ne!==0&&qe(ne),Se!=null){let Pe=us(Se,0,Ff(J));Math.abs(J.scrollTop-Pe)>Fo&&(J.scrollTop=Pe)}ne>=oe-Fo&&(I.current=!0),d.context.handleScrollArrowVisibility(J)});an.useImperativeHandle(d.context.scrollHandlerRef,()=>L,[L]),xo({open:S,ref:d.context.popupRef,onComplete(){S&&d.context.onOpenChangeComplete(!0)}});let H={open:S,transitionStatus:D,side:g,align:b};j(()=>{!P||!d.context.popupRef.current||Object.keys(Q.current).length||(Q.current={top:P.style.top||"0",left:P.style.left||"0",right:P.style.right,height:P.style.height,bottom:P.style.bottom,minHeight:P.style.minHeight,maxHeight:P.style.maxHeight,marginTop:P.style.marginTop,marginBottom:P.style.marginBottom})},[d,P]),j(()=>{S||w||(F.current=!1,I.current=!1,Oa(P,Q.current))},[S,w,P]),j(()=>{let J=d.context.popupRef.current;if(!S||!U||!P||!J||w&&!m||d.state.transitionStatus==="ending")return;if(F.current=!0,J.style.removeProperty(nw),!w){z.request(()=>d.context.handleScrollArrowVisibility(O||J));return}let V=MW(J);try{let $=d.context.selectedItemTextRef.current;$?.isConnected||($=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let Z=d.context.valueRef.current,Y=Le(P),me=Y.getComputedStyle(P),te=Y.getComputedStyle(J),ge=xe(U),_e=r4(U),ce=Hf(U.getBoundingClientRect(),_e),be=Hf(P.getBoundingClientRect(),_e),oe=ce.height,he=O||J,ae=he.scrollHeight,Se=parseFloat(te.borderBottomWidth),qe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Me=parseFloat(me.minHeight)||100,ne=n4(te),Pe=5,ot=5,ct=20,B=ge.documentElement.clientHeight-qe-le,K=ge.documentElement.clientWidth,ke=B-ce.bottom+oe,re,pe=E==="rtl"?ce.right-be.width:ce.left,Rt=0;if($&&Z){let Pt=Hf(Z.getBoundingClientRect(),_e);re=Hf($.getBoundingClientRect(),_e),pe=be.left+(E==="rtl"?Pt.right-re.right:Pt.left-re.left);let Go=Pt.top-ce.top+Pt.height/2;Rt=re.top-be.top+re.height/2-Go}let pt=ke+Rt+le+Se,Ze=Math.min(B,pt),Dt=B-qe-le,Mo=pt-Ze,Zr=K-ot;P.style.left=`${us(pe,Pe,Zr-be.width)}px`,P.style.height=`${Ze}px`,P.style.maxHeight="none",P.style.marginTop=`${qe}px`,P.style.marginBottom=`${le}px`,J.style.height="100%";let vr=Ff(he),Ao=Mo>=vr-Fo;Ao&&(Ze=Math.min(B,be.height)-(Mo-vr));let bn=ce.top<ct||ce.bottom>B-ct||Math.ceil(Ze)+Fo<Math.min(ae,Me),Wo=(Y.visualViewport?.scale??1)!==1&&Xe.engine.webkit;if(bn||Wo){Oa(P,Q.current),x(!1);return}let xn=Math.max(Me,Ze);if(Ao){let Pt=Math.max(0,B-pt);P.style.top=be.height>=Dt?"0":`${Pt}px`,P.style.height=`${Ze}px`,he.scrollTop=Ff(he)}else P.style.bottom="0",he.scrollTop=Mo;if(re){let Pt=be.top,Go=be.height,Hn=re.top+re.height/2,Bn=us(Go>0?(Hn-Pt)/Go*100:50,0,100);J.style.setProperty(nw,`50% ${Bn}%`)}(xn===B||Ze>=ne)&&(I.current=!0),d.context.handleScrollArrowVisibility(he),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{V()}},[d,S,P,U,w,x,z,O,f,E,m]),an.useEffect(()=>{if(!w||!P||!S)return;let J=Le(P);function V($){d.context.setOpen(!1,fe(ee.windowResize,$))}return ve(J,"resize",V)},[d,w,P,S]);let q={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(J){y&&ya.has(J.key)&&J.stopPropagation()},onScroll(J){O||L(J.currentTarget)},...w&&{style:O?{height:"100%"}:Lf},className:!O&&w?Pl.className:void 0},W=ie("div",t,{ref:[o,d.context.popupRef],state:H,stateAttributesMapping:IW,props:[N,q,Ca(D),l]});return(0,Bf.jsxs)(an.Fragment,{children:[!_&&Pl.getElement(v),(0,Bf.jsx)(al,{context:h,modal:!1,disabled:!A,openInteractionType:k,returnFocus:s,restoreFocus:!0,children:W})]})});i4=[["transform","none"],["scale","1"],["translate","0 0"]]});var c4,l4,d4=a(()=>{"use strict";"use client";c4=c(M(),1);mo();Da();Ne();Jy();Vf();l4=c4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=st(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:u}=wi(),f=l.useState("hasScrollArrows"),h=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(m){l.context.scrollHandlerRef.current?.(m.currentTarget)},...u&&{style:Lf},className:f&&h!=="touch"?Pl.className:void 0},w=l.useStateSetter("listElement");return ie("div",t,{ref:[o,w],props:[b,s]})})});function jf(){let e=zf.useContext(iw);if(!e)throw new Error(Be(57));return e}var zf,iw,Uf=a(()=>{"use strict";"use client";Ht();zf=c(M(),1),iw=zf.createContext(void 0)});var Pn,p4,u4,f4=a(()=>{"use strict";"use client";Pn=c(M(),1);Ee();mo();qS();Ne();Uf();kp();ut();ft();Rl();Zo();p4=c(C(),1),u4=Pn.memo(Pn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...u}=t,f=Pn.useRef(null),h=$S({guess:!0,label:l,textRef:f}),g=st(),{props:b,multiple:w,disabled:m,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),E=m||d,v=g.useState("isActive",h.index),_=g.useState("open"),R=g.useState("isSelected",s),S=g.useState("isSelectedByFocus",h.index),k=h.index,A=Pn.useRef(null);j(()=>{let H=g.context.valuesRef.current;return H[k]=s,()=>{delete H[k]}},[k,s,g]),j(()=>{let H=g.state.value,q=g.state.selectedIndex,W=q,J;w&&Array.isArray(H)?(W=WE(k,s,g.context.valuesRef.current,H,y,q),J=W===k,k===q&&!J&&(g.context.selectedItemTextRef.current=null)):(J=H!==void 0&&Ir(s,H,y),J&&(W=k)),g.set("selectedIndex",W),J&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[k,w,y,g,s]);let N=Pn.useRef("mouse"),D=Pn.useRef(!1),{getButtonProps:U,buttonRef:P}=_n({disabled:E,focusableWhenDisabled:!0,native:p,composite:!0}),O={disabled:E,selected:R,highlighted:v};function I(H){if(m||x)return;let q=g.state.value;if(w){let W=Array.isArray(q)?q:[],J=R?GE(W,s,y):[...W,s];g.context.setValue(J,fe(ee.itemPress,H))}else g.context.setValue(s,fe(ee.itemPress,H)),g.context.setOpen(!1,fe(ee.itemPress,H))}function F(){g.context.selectionRef.current.dragY=0}let Q={role:"option","aria-selected":R,tabIndex:_&&v?0:-1,onKeyDown(H){g.set("activeIndex",k),H.key===" "&&g.context.typingRef.current&&H.preventDefault()},onClick(H){let q=N.current!=="touch",W=H.nativeEvent.pointerType,J=q&&Kn(H.nativeEvent)&&(W!==void 0||v),V=q&&!J&&!D.current;D.current=!1,!(E||V)&&I(H.nativeEvent)},onPointerEnter(H){N.current=H.pointerType},onPointerMove(H){if(H.pointerType==="mouse"&&H.buttons===1){let q=g.context.selectionRef.current;q.dragY+=H.movementY,q.dragY**2>=64&&(q.allowUnselectedMouseUp=!0)}},onPointerDown(H){N.current=H.pointerType,D.current=!0,F()},onMouseUp(){if(F(),E||N.current==="touch"||D.current)return;let H=!g.context.selectionRef.current.allowSelectedMouseUp&&R,q=!g.context.selectionRef.current.allowUnselectedMouseUp&&!R;H||q||(D.current=!0,A.current?.click(),D.current=!1)}},z=ie("div",t,{ref:[P,o,h.ref,A],state:O,props:[b,Q,u,U]}),L=Pn.useMemo(()=>({selected:R,index:k,textRef:f,selectedByFocus:S}),[R,k,f,S]);return(0,p4.jsx)(iw.Provider,{value:L,children:z})}))});var m4,g4,h4,b4=a(()=>{"use strict";"use client";m4=c(M(),1);Uf();a2();g4=c(C(),1),h4=m4.forwardRef(function(t,o){let{selected:n}=jf();return t.keepMounted||n?(0,g4.jsx)(s2,{...t,selected:n,ref:o}):null})});var Na,x4,y4=a(()=>{"use strict";"use client";Na=c(M(),1);mo();Uf();Ne();x4=Na.memo(Na.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=jf(),s=st(),{render:l,className:d,style:p,...u}=t,f=Na.useCallback(g=>{g&&(n===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,n,i]);return ie("div",t,{ref:[f,o,r],props:u})}))});var w4,v4,_4=a(()=>{"use strict";"use client";w4=c(M(),1);Da();mo();ue();Ne();v4=w4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=st(),{side:d,align:p,arrowRef:u,arrowStyles:f,arrowUncentered:h,alignItemWithTriggerActive:g}=wi(),w={open:l.useState("open"),side:d,align:p,uncentered:h},m=ie("div",t,{state:w,ref:[u,o],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:na});return g?null:m})});function AW(e,t,o,n,r,i){if(t){let u=0,f=o+r-Fo;for(let b=0;b<e.length;b+=1){let w=e[b];if(w&&w.offsetTop>=f){u=b;break}}let h=Math.max(0,u-1),g=e[h];return h<u&&g?Pa(g.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+Fo;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>l){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?Pa(p.offsetTop+p.offsetHeight-n+r,i):i}var S4,Wf,sw=a(()=>{"use strict";"use client";S4=c(M(),1);oo();Ee();mo();Da();Js();ti();Ne();Ct();Df();Wf=S4.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",u=st(),{side:f,scrollDownArrowRef:h,scrollUpArrowRef:g}=wi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",w=u.useState(b),m=u.useState("openMethod"),x=w&&m!=="touch",y=Qe(),E=p?g:h,{mounted:v,transitionStatus:_,setMounted:R}=Wn(x);j(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),xo({open:x,ref:E,onComplete(){x||R(!1)}});let A=ie("div",t,{ref:[o,E],state:{direction:s,visible:x,side:f,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(D){if(D.movementX===0&&D.movementY===0||y.isStarted())return;u.set("activeIndex",null);function U(){let P=u.state.listElement??u.context.popupRef.current;if(!P)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(P);let O=Ta(P.scrollHeight,P.clientHeight),I=Pa(P.scrollTop,O),F=I===(p?0:O),Q=u.context.listRef.current;if(I!==P.scrollTop&&(P.scrollTop=I),F){y.clear();return}if(Q.length>0){let z=E.current?.offsetHeight||0;P.scrollTop=AW(Q,p,I,P.clientHeight,z,O)}y.start(40,U)}y.start(40,U)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:yo});return v||l?A:null})});var R4,C4,E4,k4=a(()=>{"use strict";"use client";R4=c(M(),1);sw();C4=c(C(),1),E4=R4.forwardRef(function(t,o){return(0,C4.jsx)(Wf,{...t,ref:o,direction:"down"})})});var T4,P4,I4,M4=a(()=>{"use strict";"use client";T4=c(M(),1);sw();P4=c(C(),1),I4=T4.forwardRef(function(t,o){return(0,P4.jsx)(Wf,{...t,ref:o,direction:"up"})})});function A4(){let e=Gf.useContext(aw);if(e===void 0)throw new Error(Be(56));return e}var Gf,aw,cw=a(()=>{"use strict";"use client";Ht();Gf=c(M(),1),aw=Gf.createContext(void 0)});var La,D4,O4,N4=a(()=>{"use strict";"use client";La=c(M(),1);cw();Ne();D4=c(C(),1),O4=La.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=La.useState(),p=La.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),u=ie("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,D4.jsx)(aw.Provider,{value:p,children:u})})});var L4,V4,F4=a(()=>{"use strict";"use client";L4=c(M(),1);Ee();Ko();cw();Ne();V4=L4.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=A4(),p=yt(s);return j(()=>(d(p),()=>{d(f=>f===p?void 0:f)}),[p,d]),ie("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var H4,B4=a(()=>{"use strict";"use client";Pk();H4=Tk});var He={};xt(He,{Arrow:()=>v4,Backdrop:()=>JI,Group:()=>O4,GroupLabel:()=>V4,Icon:()=>GI,Item:()=>u4,ItemIndicator:()=>h4,ItemText:()=>x4,Label:()=>NI,List:()=>l4,Popup:()=>s4,Portal:()=>KI,Positioner:()=>e4,Root:()=>AI,ScrollDownArrow:()=>E4,ScrollUpArrow:()=>I4,Separator:()=>H4,Trigger:()=>HI,Value:()=>jI});var z4=a(()=>{"use strict";DI();LI();BI();UI();$I();XI();QI();t4();a4();d4();f4();b4();y4();_4();k4();M4();N4();F4();B4()});var j4=a(()=>{"use strict"});var Lwe,U4=a(()=>{"use strict";ue();Lwe=Ie.popupOpen});var Fwe,Hwe,Bwe,zwe,W4=a(()=>{"use strict";ue();Fwe=T.open,Hwe=T.closed,Bwe=T.startingStyle,zwe=T.endingStyle});var Uwe,Wwe,Gwe,$we,qwe,G4=a(()=>{"use strict";ue();Uwe=T.open,Wwe=T.closed,Gwe=T.anchorHidden,$we=T.side,qwe=T.align});var Kwe,Xwe,Zwe,Jwe,Qwe,eve,$4=a(()=>{"use strict";ue();Kwe=T.open,Xwe=T.closed,Zwe=T.startingStyle,Jwe=T.endingStyle,Qwe=T.side,eve=T.align});var q4=a(()=>{"use strict"});var ove,nve,Y4=a(()=>{"use strict";Ct();ove=Te.startingStyle,nve=Te.endingStyle});var ive,sve,ave,cve,K4=a(()=>{"use strict";ue();ive=T.open,sve=T.closed,ave=T.side,cve=T.align});var dve,pve,uve,X4=a(()=>{"use strict";ue();dve=T.startingStyle,pve=T.endingStyle,uve=T.side});var mve,gve,hve,Z4=a(()=>{"use strict";ue();mve=T.startingStyle,gve=T.endingStyle,hve=T.side});var so=a(()=>{"use strict";z4();tw();j4();U4();W4();rw();G4();$4();q4();Y4();K4();X4();Z4();bi()});var J4=a(()=>{"use strict";bi()});var Q4=a(()=>{"use strict"});var eM=a(()=>{"use strict"});var tM=a(()=>{"use strict"});var oM=a(()=>{"use strict"});var nM=a(()=>{"use strict"});var rM=a(()=>{"use strict"});var iM=a(()=>{"use strict"});var sM=a(()=>{"use strict";eM();tM();oM();nM();rM();Q4();iM()});var aM=a(()=>{"use strict"});var cM=a(()=>{"use strict"});var lM=a(()=>{"use strict"});var dM=a(()=>{"use strict";cM();aM();lM()});var pM=a(()=>{"use strict"});var uM=a(()=>{"use strict"});var _ve,Sve,fM=a(()=>{"use strict";Ct();_ve=Te.startingStyle,Sve=Te.endingStyle});var mM=a(()=>{"use strict"});var gM=a(()=>{"use strict"});var hM=a(()=>{"use strict"});var bM=a(()=>{"use strict"});var xM=a(()=>{"use strict";mM();pM();gM();uM();hM();fM();bM()});var yM=a(()=>{"use strict"});var wM=a(()=>{"use strict"});var Eve,kve,vM=a(()=>{"use strict";Ct();Eve=Te.startingStyle,kve=Te.endingStyle});var _M=a(()=>{"use strict"});var SM=a(()=>{"use strict"});var RM=a(()=>{"use strict"});var CM=a(()=>{"use strict"});var EM=a(()=>{"use strict"});var kM=a(()=>{"use strict"});var TM=a(()=>{"use strict"});var PM=a(()=>{"use strict"});var Pve,Ive,Mve,IM=a(()=>{"use strict";ue();Pve=T.anchorHidden,Ive=T.side,Mve=T.align});var Dve,Ove,MM=a(()=>{"use strict";ue();Dve=T.side,Ove=T.align});var AM=a(()=>{"use strict";_M();yM();SM();wM();vM();RM();CM();EM();kM();TM();PM();IM();MM()});var DM=a(()=>{"use strict"});var OM=a(()=>{"use strict";DM()});var NM=a(()=>{"use strict"});var LM=a(()=>{"use strict";NM()});var VM=a(()=>{"use strict"});var FM=a(()=>{"use strict"});var HM=a(()=>{"use strict"});var BM=a(()=>{"use strict"});var zM=a(()=>{"use strict"});var jM=a(()=>{"use strict"});var UM=a(()=>{"use strict"});var WM=a(()=>{"use strict";VM();FM();HM();BM();zM();jM();UM()});function cn(e){let t=$f.useContext(lw);if(t===void 0&&!e)throw new Error(Be(72));return t}var $f,lw,vi=a(()=>{"use strict";"use client";Ht();$f=c(M(),1),lw=$f.createContext(void 0)});function qM(){let e=new Qn,t=new xa(Object.freeze(YM(void 0,e)),Object.freeze(KM(e)),$M);return Object.assign(t,{setOpen:Oe,cancelPendingOpen:Oe})}function YM(e,t,o,n=!1){return{...mu(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function KM(e){return{popupRef:GM.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var GM,$M,qf,dw=a(()=>{"use strict";GM=c(M(),1);fa();ht();ut();ft();Px();tn();$M={...gu,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},qf=class extends en{constructor(t,o,n){let r=new Qn;super(YM(t,r,o,n),KM(r),$M)}setOpen=(t,o)=>{TC(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,fe(ee.triggerPress,t))}}});function TG({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=is(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Ub(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=Va.useMemo(()=>Je(i.reference,r.reference),[i.reference,r.reference]);return iu(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Fe}),null}var Va,Al,XM,ZM=a(()=>{"use strict";"use client";Va=c(M(),1);ua();ht();Ee();vi();Lo();ut();tn();Qr();dw();ft();Al=c(C(),1),XM=ul(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:u,triggerId:f,defaultTriggerId:h=null,children:g}=t,b=eu((D,U)=>new qf({open:n,openProp:r,activeTriggerId:h,triggerIdProp:f},D,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",f),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let w=b.useState("open"),m=!o&&w,x=b.useState("activeTriggerId"),y=b.useState("mounted"),E=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),nu(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=ru(m,b),R=b.useState("isInstantPhase"),S=b.useState("instantType"),k=b.useState("lastOpenChangeReason"),A=Va.useRef(null);j(()=>{w&&o&&b.setOpen(!1,fe(ee.disabled))},[w,o,b]),j(()=>{_==="ending"&&k===ee.none||_!=="ending"&&R?(S!=="delay"&&(A.current=S),b.set("instantType","delay")):A.current!==null&&(b.set("instantType",A.current),A.current=null)},[_,R,k,S,b]),j(()=>{m&&x==null&&b.set("payload",void 0)},[b,x,m]),Va.useImperativeHandle(l,()=>({unmount:v,close:()=>b.setOpen(!1,fe(ee.imperativeAction))}),[v,b]);let N=m||y||!o&&s!=="none";return(0,Al.jsxs)(lw.Provider,{value:b,children:[u&&(0,Al.jsx)(tu,{handle:u,store:b}),N&&(0,Al.jsx)(TG,{store:b,disabled:o,trackCursorAxis:s}),typeof g=="function"?g({payload:E}):g]})})});function JM(){return Yf.useContext(pw)}var Yf,pw,uw=a(()=>{"use strict";"use client";Yf=c(M(),1),pw=Yf.createContext(void 0)});function eA(e){let t=Ge(e);return Ce(t)?t:null}var Kf,QM,tA,oA=a(()=>{"use strict";"use client";Ht();Kf=c(M(),1);it();ua();oo();si();vi();ue();Ne();tn();Ko();uw();Lo();uo();Zo();ut();ft();yu();Xc();Op();QM="data-base-ui-tooltip-trigger";tA=cu(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:u=!0,closeDelay:f,id:h,...g}=t,b=cn(!0),m=hu(s)??b;if(!m)throw new Error(Be(82));let x=yt(h),y=m.useState("isTriggerActive",x),E=m.useState("isOpenedByTrigger",x),v=m.useState("floatingRootContext"),_=Kf.useRef(null),R=f??0,{registerTrigger:S,isMountedByThisTrigger:k}=ou(x,_,m,{payload:l,closeOnClick:u,closeDelay:R}),A=JM(),{activeIdRef:N,delayRef:D,isInstantPhase:U,hasProvider:P}=Pb(v,{open:E}),O=ha(v);m.useSyncedValue("isInstantPhase",U);let I=m.useState("disabled"),F=d??I,Q=Ke(F),z=m.useState("trackCursorAxis"),L=m.useState("disableHoverablePopup"),H=Kf.useRef(!1),q=Qe(),W=Kf.useRef(void 0);function J(){return P&&N.current!=null?0:p??A??600}function V(ce){let be=_.current;if(!be||!ce)return!1;let oe=Sn(ce,`[${QM}]`);return oe!==null&&oe!==be&&de(be,oe)}function $(ce){let be=V(ce);return H.current=be,be&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,q.clear()),be}let Z=ux(v,{enabled:!F,mouseOnly:!0,move:!1,handleClose:!L&&z!=="both"?hx():null,restMs:J,delay(){return f==null&&P?{close:Cn(D.current,"close")}:{close:R}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>m.select("transitionStatus")==="ending",shouldOpen(){return!H.current}}),Y=cx(v,{enabled:!F}).reference,me=ce=>{let be=H.current,oe=eA(ce),he=$(oe),ae=_.current,Se=ae&&oe&&de(ae,oe);if(he&&m.select("open")&&m.select("lastOpenChangeReason")===ee.triggerHover){m.setOpen(!1,fe(ee.triggerHover,ce));return}if(be&&!he&&Se&&!Q.current&&!m.select("open")&&ae&&Oo(W.current)){let qe=()=>{!H.current&&!Q.current&&!m.select("open")&&m.setOpen(!0,fe(ee.triggerHover,ce,ae))},le=J();le===0?(q.clear(),qe()):q.start(le,qe)}},te=m.useState("appliedTriggerProps",k||z!=="none");return ie("button",t,{state:{open:E},ref:[o,S,_],props:[Z,Y,te,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){V(eA(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){H.current=!1,q.clear(),W.current=void 0},onPointerEnter(ce){W.current=ce.pointerType},onPointerDown(ce){W.current=ce.pointerType,m.set("closeOnClick",u),u&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},onClick(ce){u&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},id:x,[Yc]:F?"":void 0,[QM]:F?void 0:""},g],stateAttributesMapping:oa})})});function nA(){let e=Xf.useContext(fw);if(e===void 0)throw new Error(Be(70));return e}var Xf,fw,mw=a(()=>{"use strict";"use client";Ht();Xf=c(M(),1),fw=Xf.createContext(void 0)});var rA,gw,iA,sA=a(()=>{"use strict";"use client";rA=c(M(),1);vi();mw();qP();gw=c(C(),1),iA=rA.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return cn().useState("mounted")||n?(0,gw.jsx)(fw.Provider,{value:n,children:(0,gw.jsx)($P,{ref:o,...r})}):null})});function Fa(){let e=Zf.useContext(hw);if(e===void 0)throw new Error(Be(71));return e}var Zf,hw,Dl=a(()=>{"use strict";"use client";Ht();Zf=c(M(),1),hw=Zf.createContext(void 0)});var Jf,aA,cA,lA=a(()=>{"use strict";"use client";Jf=c(M(),1);vi();Dl();iy();mw();os();sy();aA=c(C(),1),cA=Jf.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:h=5,arrowPadding:g=5,sticky:b=!1,disableAnchorTracking:w=!1,collisionAvoidance:m=cC,style:x,...y}=t,E=cn(),v=nA(),_=E.useState("open"),R=E.useState("mounted"),S=E.useState("trackCursorAxis"),k=E.useState("disableHoverablePopup"),A=E.useState("floatingRootContext"),N=E.useState("instantType"),D=E.useState("transitionStatus"),U=E.useState("adaptiveOrigin"),P=af({anchor:i,positionMethod:s,floatingRootContext:A,mounted:R,side:l,sideOffset:p,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:h,sticky:b,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:m,adaptiveOrigin:U}),O=Jf.useMemo(()=>({open:_,side:P.side,align:P.align,anchorHidden:P.anchorHidden,instant:S!=="none"?"tracking-cursor":N}),[_,P.side,P.align,P.anchorHidden,S,N]),I=lf(t,O,{styles:P.positionerStyles,transitionStatus:D,props:y,refs:[o,E.useStateSetter("positionerElement")],hidden:!R,inert:!_||S==="both"||k});return(0,aA.jsx)(hw.Provider,{value:P,children:I})})});var dA,pA,uA=a(()=>{"use strict";"use client";dA=c(M(),1);vi();Dl();ue();ti();Ne();cf();Lo();tn();pA=dA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=cn(),{side:d,align:p}=Fa(),u=l.useState("open"),f=l.useState("instantType"),h=l.useState("transitionStatus"),g=l.useState("popupProps"),b=l.useState("floatingRootContext"),w=l.useState("disabled"),m=l.useState("closeDelay");xo({open:u,ref:l.context.popupRef,onComplete(){u&&l.context.onOpenChangeComplete?.(!0)}}),px(b,{enabled:!w,closeDelay:m});let x=l.useStateSetter("popupElement");return ie("div",t,{state:{open:u,side:d,align:p,instant:f,transitionStatus:h},ref:[o,l.context.popupRef,x],props:[da,g,Ca(h),s],stateAttributesMapping:na})})});var fA,mA,gA=a(()=>{"use strict";"use client";fA=c(M(),1);Dl();ue();Ne();vi();mA=fA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=cn(),{arrowRef:d,side:p,align:u,arrowUncentered:f,arrowStyles:h}=Fa(),g=l.useState("open"),b=l.useState("instantType");return ie("div",t,{state:{open:g,side:p,align:u,uncentered:f,instant:b},ref:[o,d],props:[{style:h,"aria-hidden":!0},s],stateAttributesMapping:Rn})})});var hA,bw,bA,xA=a(()=>{"use strict";"use client";hA=c(M(),1);Lo();uw();bw=c(C(),1),bA=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=hA.useMemo(()=>({open:o,close:n}),[o,n]);return(0,bw.jsx)(pw.Provider,{value:o,children:(0,bw.jsx)(Tb,{delay:i,timeoutMs:r,children:t.children})})}});var yA,wA,vA=a(()=>{"use strict";"use client";yA=c(M(),1);vi();Dl();Ne();O2();wA=yA.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=cn(),p=Fa(),u=d.useState("instantType"),{children:f,state:h}=D2({store:d,side:p.side,children:s}),g={activationDirection:h.activationDirection,transitioning:h.transitioning,instant:u};return ie("div",t,{state:g,ref:o,props:[l,{children:f}],stateAttributesMapping:A2})})});function _A(){return new Ol}var Ol,SA=a(()=>{"use strict";dw();Jp();Ol=class extends la{constructor(){super(qM(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var vt={};xt(vt,{Arrow:()=>mA,Handle:()=>Ol,Popup:()=>pA,Portal:()=>iA,Positioner:()=>cA,Provider:()=>bA,Root:()=>XM,Trigger:()=>tA,Viewport:()=>wA,createHandle:()=>_A});var RA=a(()=>{"use strict";ZM();oA();sA();lA();uA();gA();xA();vA();SA()});var CA=a(()=>{"use strict"});var _0e,S0e,R0e,C0e,E0e,EA=a(()=>{"use strict";ue();_0e=T.open,S0e=T.closed,R0e=T.anchorHidden,C0e=T.side,E0e=T.align});var T0e,P0e,I0e,M0e,A0e,D0e,kA=a(()=>{"use strict";ue();T0e=T.open,P0e=T.closed,I0e=T.startingStyle,M0e=T.endingStyle,A0e=T.side,D0e=T.align});var N0e,L0e,V0e,F0e,TA=a(()=>{"use strict";ue();N0e=T.open,L0e=T.closed,V0e=T.side,F0e=T.align});var PA=a(()=>{"use strict"});var IA=a(()=>{"use strict"});var In=a(()=>{"use strict";RA();Op();CA();EA();kA();TA();PA();IA()});function Eo(e){return ie(e.defaultTagName??"div",e,e)}var MA=a(()=>{"use strict";Ne()});var AA=a(()=>{"use strict";MA()});var Ar=a(()=>{"use strict";pR();VE();zk();LS();my();Yk();Qk();n2();u2();tT();rT();xi();vf();bT();rn();$T();qT();Gy();J2();iP();Qr();aP();yP();TP();AP();UP();nI();dI();hI();Zy();PI();so();J4();sM();dM();xM();AM();OM();LM();WM();In();AA();});var gs=Ye((D_e,DA)=>{"use strict";DA.exports=window.wp.compose});function yw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&LG(document)),e.__wpStyleRuntime}function NG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${xw}]`))if(o.getAttribute(xw)===t)return!0;return!1}function OA(e,t,o){if(!e.head)return;let n=yw(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(NG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xw,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function LG(e){let t=yw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)OA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function VG(e,t){let o=yw();o.styles.set(e,t);for(let n of o.documents.keys())OA(n,e,t)}var xw,ww,NA=a(()=>{"use strict";xw="data-wp-hash";typeof process>"u",VG("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");ww={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var LA,vw,_w,VA=a(()=>{"use strict";ye();LA=c(we(),1);NA();vw=c(C(),1),_w=(0,LA.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,vw.jsx)("svg",{className:X(ww.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,vw.jsx)("path",{className:ww.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var Sw=a(()=>{"use strict";VA()});function Cw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&HG(document)),e.__wpStyleRuntime}function FG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Rw}]`))if(o.getAttribute(Rw)===t)return!0;return!1}function FA(e,t,o){if(!e.head)return;let n=Cw(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(FG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Rw,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function HG(e){let t=Cw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)FA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function BG(e,t){let o=Cw();o.styles.set(e,t);for(let n of o.documents.keys())FA(n,e,t)}var Rw,ko,Qf=a(()=>{"use strict";Rw="data-wp-hash";typeof process>"u",BG("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');ko={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function kw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jG(document)),e.__wpStyleRuntime}function zG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Ew}]`))if(o.getAttribute(Ew)===t)return!0;return!1}function HA(e,t,o){if(!e.head)return;let n=kw(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(zG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ew,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jG(e){let t=kw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function UG(e,t){let o=kw();o.styles.set(e,t);for(let n of o.documents.keys())HA(n,e,t)}var Ew,Ha,em=a(()=>{"use strict";Ew="data-wp-hash";typeof process>"u",UG("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ha={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as WG}from"@wordpress/a11y";var tm,BA,om,zA,jA=a(()=>{"use strict";my();ye();tm=c(we(),1),BA=c($e(),1);Sw();Qf();oi();em();ni();om=c(C(),1),zA=(0,tm.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,BA.__)("Loading"),children:p,...u},f){let h=X(po.button,wo["box-sizing"],Ha["outset-ring--focus-except-active"],o!=="unstyled"&&ko.button,ko[`is-${t}`],ko[`is-${o}`],ko[`is-${n}`],l&&ko["is-loading"],r);return(0,tm.useEffect)(()=>{l&&d&&WG(d)},[l,d]),(0,om.jsxs)(fy,{ref:f,className:h,focusableWhenDisabled:i,disabled:s??l,...u,children:[p,l&&o!=="unstyled"&&(0,om.jsx)(_w,{className:ko.spinner})]})})});var se=Ye((Z_e,UA)=>{"use strict";UA.exports=window.wp.primitives});var WA,GA,$A,et,qA=a(()=>{"use strict";WA=c(we(),1),GA=c(se(),1),$A=c(C(),1),et=(0,WA.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,$A.jsx)(GA.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var hs=a(()=>{"use strict";qA()});var YA,KA,Nl,Tw=a(()=>{"use strict";ye();YA=c(we(),1);hs();Qf();KA=c(C(),1),Nl=(0,YA.forwardRef)(function({className:t,icon:o,...n},r){return(0,KA.jsx)(et,{ref:r,icon:o,className:X(ko.icon,t),size:24,...n})})});var Mn,Pw=a(()=>{"use strict";jA();Tw();Nl.displayName="Button.Icon";Mn=Object.assign(zA,{Icon:Nl})});var nm,Iw,Ll,XA=a(()=>{"use strict";nm=c(se(),1),Iw=c(C(),1),Ll=(0,Iw.jsx)(nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Iw.jsx)(nm.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var rm,Mw,Aw,ZA=a(()=>{"use strict";rm=c(se(),1),Mw=c(C(),1),Aw=(0,Mw.jsx)(rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Mw.jsx)(rm.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var im,Dw,Vl,JA=a(()=>{"use strict";im=c(se(),1),Dw=c(C(),1),Vl=(0,Dw.jsx)(im.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Dw.jsx)(im.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var sm,Ow,Nw,QA=a(()=>{"use strict";sm=c(se(),1),Ow=c(C(),1),Nw=(0,Ow.jsx)(sm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ow.jsx)(sm.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var am,Lw,Vw,e9=a(()=>{"use strict";am=c(se(),1),Lw=c(C(),1),Vw=(0,Lw.jsx)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Lw.jsx)(am.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Fl,Hl,Bl,t9=a(()=>{"use strict";Fl=c(se(),1),Hl=c(C(),1),Bl=(0,Hl.jsxs)(Fl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hl.jsx)(Fl.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Hl.jsx)(Fl.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var cm,Fw,Hw,o9=a(()=>{"use strict";cm=c(se(),1),Fw=c(C(),1),Hw=(0,Fw.jsx)(cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Fw.jsx)(cm.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var lm,Bw,_i,n9=a(()=>{"use strict";lm=c(se(),1),Bw=c(C(),1),_i=(0,Bw.jsx)(lm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Bw.jsx)(lm.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var zl,jl,zw,r9=a(()=>{"use strict";zl=c(se(),1),jl=c(C(),1),zw=(0,jl.jsxs)(zl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jl.jsx)(zl.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,jl.jsx)(zl.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var bs,xs,dm,i9=a(()=>{"use strict";bs=c(se(),1),xs=c(C(),1),dm=(0,xs.jsxs)(bs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xs.jsx)(bs.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,xs.jsx)(bs.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,xs.jsx)(bs.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,xs.jsx)(bs.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var pm,jw,Uw,s9=a(()=>{"use strict";pm=c(se(),1),jw=c(C(),1),Uw=(0,jw.jsx)(pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jw.jsx)(pm.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var um,Ww,Si,a9=a(()=>{"use strict";um=c(se(),1),Ww=c(C(),1),Si=(0,Ww.jsx)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ww.jsx)(um.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var fm,Gw,Ul,c9=a(()=>{"use strict";fm=c(se(),1),Gw=c(C(),1),Ul=(0,Gw.jsx)(fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Gw.jsx)(fm.Path,{d:"M7 12L10 15L17 8"})})});var mm,$w,qw,l9=a(()=>{"use strict";mm=c(se(),1),$w=c(C(),1),qw=(0,$w.jsx)(mm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$w.jsx)(mm.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var gm,Yw,ys,d9=a(()=>{"use strict";gm=c(se(),1),Yw=c(C(),1),ys=(0,Yw.jsx)(gm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yw.jsx)(gm.Path,{d:"M7 11L12 15L17 11"})})});var hm,Kw,Xw,p9=a(()=>{"use strict";hm=c(se(),1),Kw=c(C(),1),Xw=(0,Kw.jsx)(hm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Kw.jsx)(hm.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var bm,Zw,Wl,u9=a(()=>{"use strict";bm=c(se(),1),Zw=c(C(),1),Wl=(0,Zw.jsx)(bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zw.jsx)(bm.Path,{d:"M14 6.5L9 12L14 17.5"})})});var xm,Jw,Qw,f9=a(()=>{"use strict";xm=c(se(),1),Jw=c(C(),1),Qw=(0,Jw.jsx)(xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jw.jsx)(xm.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var ym,ev,Gl,m9=a(()=>{"use strict";ym=c(se(),1),ev=c(C(),1),Gl=(0,ev.jsx)(ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ev.jsx)(ym.Path,{d:"M10 6.5L15 12L10 17.5"})})});var wm,tv,ov,g9=a(()=>{"use strict";wm=c(se(),1),tv=c(C(),1),ov=(0,tv.jsx)(wm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tv.jsx)(wm.Path,{d:"M5 19L19 5M19 19L5 5"})})});var vm,nv,rv,h9=a(()=>{"use strict";vm=c(se(),1),nv=c(C(),1),rv=(0,nv.jsx)(vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nv.jsx)(vm.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var _m,iv,Sm,b9=a(()=>{"use strict";_m=c(se(),1),iv=c(C(),1),Sm=(0,iv.jsx)(_m.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iv.jsx)(_m.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Ba,za,sv,x9=a(()=>{"use strict";Ba=c(se(),1),za=c(C(),1),sv=(0,za.jsxs)(Ba.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,za.jsx)(Ba.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,za.jsx)(Ba.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,za.jsx)(Ba.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Rm,av,Dr,y9=a(()=>{"use strict";Rm=c(se(),1),av=c(C(),1),Dr=(0,av.jsx)(Rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,av.jsx)(Rm.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var $l,ql,cv,w9=a(()=>{"use strict";$l=c(se(),1),ql=c(C(),1),cv=(0,ql.jsxs)($l.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ql.jsx)($l.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,ql.jsx)($l.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Cm,lv,Em,v9=a(()=>{"use strict";Cm=c(se(),1),lv=c(C(),1),Em=(0,lv.jsx)(Cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lv.jsx)(Cm.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var km,dv,pv,_9=a(()=>{"use strict";km=c(se(),1),dv=c(C(),1),pv=(0,dv.jsx)(km.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dv.jsx)(km.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Tm,uv,fv,S9=a(()=>{"use strict";Tm=c(se(),1),uv=c(C(),1),fv=(0,uv.jsx)(Tm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uv.jsx)(Tm.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Yl,Kl,Pm,R9=a(()=>{"use strict";Yl=c(se(),1),Kl=c(C(),1),Pm=(0,Kl.jsxs)(Yl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kl.jsx)(Yl.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Kl.jsx)(Yl.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Im,mv,gv,C9=a(()=>{"use strict";Im=c(se(),1),mv=c(C(),1),gv=(0,mv.jsx)(Im.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mv.jsx)(Im.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Mm,hv,Or,E9=a(()=>{"use strict";Mm=c(se(),1),hv=c(C(),1),Or=(0,hv.jsx)(Mm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hv.jsx)(Mm.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Am,bv,ja,k9=a(()=>{"use strict";Am=c(se(),1),bv=c(C(),1),ja=(0,bv.jsx)(Am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bv.jsx)(Am.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Xl,Zl,xv,T9=a(()=>{"use strict";Xl=c(se(),1),Zl=c(C(),1),xv=(0,Zl.jsxs)(Xl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zl.jsx)(Xl.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Zl.jsx)(Xl.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Jl,Ql,ed,P9=a(()=>{"use strict";Jl=c(se(),1),Ql=c(C(),1),ed=(0,Ql.jsxs)(Jl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ql.jsx)(Jl.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Ql.jsx)(Jl.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Dm,yv,Ua,I9=a(()=>{"use strict";Dm=c(se(),1),yv=c(C(),1),Ua=(0,yv.jsx)(Dm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yv.jsx)(Dm.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Om,wv,ws,M9=a(()=>{"use strict";Om=c(se(),1),wv=c(C(),1),ws=(0,wv.jsx)(Om.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wv.jsx)(Om.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Nm,vv,_v,A9=a(()=>{"use strict";Nm=c(se(),1),vv=c(C(),1),_v=(0,vv.jsx)(Nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vv.jsx)(Nm.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Lm,Sv,Rv,D9=a(()=>{"use strict";Lm=c(se(),1),Sv=c(C(),1),Rv=(0,Sv.jsx)(Lm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Sv.jsx)(Lm.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Vm,Cv,Ev,O9=a(()=>{"use strict";Vm=c(se(),1),Cv=c(C(),1),Ev=(0,Cv.jsx)(Vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Cv.jsx)(Vm.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Fm,kv,Hm,N9=a(()=>{"use strict";Fm=c(se(),1),kv=c(C(),1),Hm=(0,kv.jsx)(Fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kv.jsx)(Fm.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Bm,Tv,Pv,L9=a(()=>{"use strict";Bm=c(se(),1),Tv=c(C(),1),Pv=(0,Tv.jsx)(Bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Tv.jsx)(Bm.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var td,od,zm,V9=a(()=>{"use strict";td=c(se(),1),od=c(C(),1),zm=(0,od.jsxs)(td.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,od.jsx)(td.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,od.jsx)(td.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var jm,Iv,Mv,F9=a(()=>{"use strict";jm=c(se(),1),Iv=c(C(),1),Mv=(0,Iv.jsx)(jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Iv.jsx)(jm.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Um,Av,Wm,H9=a(()=>{"use strict";Um=c(se(),1),Av=c(C(),1),Wm=(0,Av.jsx)(Um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Av.jsx)(Um.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var nd,rd,Gm,B9=a(()=>{"use strict";nd=c(se(),1),rd=c(C(),1),Gm=(0,rd.jsxs)(nd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rd.jsx)(nd.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,rd.jsx)(nd.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var $m,Dv,Wa,z9=a(()=>{"use strict";$m=c(se(),1),Dv=c(C(),1),Wa=(0,Dv.jsx)($m.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Dv.jsx)($m.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var id,sd,qm,j9=a(()=>{"use strict";id=c(se(),1),sd=c(C(),1),qm=(0,sd.jsxs)(id.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sd.jsx)(id.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,sd.jsx)(id.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var ad,cd,Ga,U9=a(()=>{"use strict";ad=c(se(),1),cd=c(C(),1),Ga=(0,cd.jsxs)(ad.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cd.jsx)(ad.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,cd.jsx)(ad.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Ym,Ov,Ri,W9=a(()=>{"use strict";Ym=c(se(),1),Ov=c(C(),1),Ri=(0,Ov.jsx)(Ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ov.jsx)(Ym.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Km,Nv,Lv,G9=a(()=>{"use strict";Km=c(se(),1),Nv=c(C(),1),Lv=(0,Nv.jsx)(Km.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Nv.jsx)(Km.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Xm,Vv,Fv,$9=a(()=>{"use strict";Xm=c(se(),1),Vv=c(C(),1),Fv=(0,Vv.jsx)(Xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Vv.jsx)(Xm.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Zm,Hv,$a,q9=a(()=>{"use strict";Zm=c(se(),1),Hv=c(C(),1),$a=(0,Hv.jsx)(Zm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Hv.jsx)(Zm.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var ld,dd,Bv,Y9=a(()=>{"use strict";ld=c(se(),1),dd=c(C(),1),Bv=(0,dd.jsxs)(ld.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dd.jsx)(ld.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,dd.jsx)(ld.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Jm,zv,Qm,K9=a(()=>{"use strict";Jm=c(se(),1),zv=c(C(),1),Qm=(0,zv.jsx)(Jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zv.jsx)(Jm.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var eg,jv,qa,X9=a(()=>{"use strict";eg=c(se(),1),jv=c(C(),1),qa=(0,jv.jsx)(eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jv.jsx)(eg.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var tg,Uv,og,Z9=a(()=>{"use strict";tg=c(se(),1),Uv=c(C(),1),og=(0,Uv.jsx)(tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Uv.jsx)(tg.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var ng,Wv,pd,J9=a(()=>{"use strict";ng=c(se(),1),Wv=c(C(),1),pd=(0,Wv.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Wv.jsx)(ng.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var rg,Gv,Nr,Q9=a(()=>{"use strict";rg=c(se(),1),Gv=c(C(),1),Nr=(0,Gv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Gv.jsx)(rg.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var ig,$v,Ya,e6=a(()=>{"use strict";ig=c(se(),1),$v=c(C(),1),Ya=(0,$v.jsx)(ig.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$v.jsx)(ig.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var sg,qv,ag,t6=a(()=>{"use strict";sg=c(se(),1),qv=c(C(),1),ag=(0,qv.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qv.jsx)(sg.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var cg,Yv,Kv,o6=a(()=>{"use strict";cg=c(se(),1),Yv=c(C(),1),Kv=(0,Yv.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yv.jsx)(cg.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var lg,Xv,vs,n6=a(()=>{"use strict";lg=c(se(),1),Xv=c(C(),1),vs=(0,Xv.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xv.jsx)(lg.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var ud,fd,Ka,r6=a(()=>{"use strict";ud=c(se(),1),fd=c(C(),1),Ka=(0,fd.jsxs)(ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fd.jsx)(ud.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,fd.jsx)(ud.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var dg,Zv,md,i6=a(()=>{"use strict";dg=c(se(),1),Zv=c(C(),1),md=(0,Zv.jsx)(dg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zv.jsx)(dg.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var gd,hd,Jv,s6=a(()=>{"use strict";gd=c(se(),1),hd=c(C(),1),Jv=(0,hd.jsxs)(gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,hd.jsx)(gd.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,hd.jsx)(gd.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var bd,xd,pg,a6=a(()=>{"use strict";bd=c(se(),1),xd=c(C(),1),pg=(0,xd.jsxs)(bd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xd.jsx)(bd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,xd.jsx)(bd.Path,{d:"M15 15L11.75 12.25V8"})]})});var ug,Qv,Ci,c6=a(()=>{"use strict";ug=c(se(),1),Qv=c(C(),1),Ci=(0,Qv.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qv.jsx)(ug.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var yd,wd,e1,l6=a(()=>{"use strict";yd=c(se(),1),wd=c(C(),1),e1=(0,wd.jsxs)(yd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wd.jsx)(yd.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,wd.jsx)(yd.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var fg,t1,o1,d6=a(()=>{"use strict";fg=c(se(),1),t1=c(C(),1),o1=(0,t1.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(fg.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Xa,Za,Ja,p6=a(()=>{"use strict";Xa=c(se(),1),Za=c(C(),1),Ja=(0,Za.jsxs)(Xa.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Za.jsx)(Xa.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Za.jsx)(Xa.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Za.jsx)(Xa.Path,{d:"M5 19.25H12"})]})});var mg,n1,vd,u6=a(()=>{"use strict";mg=c(se(),1),n1=c(C(),1),vd=(0,n1.jsx)(mg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,n1.jsx)(mg.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var f6=a(()=>{"use strict";XA();ZA();JA();QA();e9();t9();o9();n9();r9();i9();s9();a9();c9();l9();d9();p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();E9();k9();T9();P9();I9();M9();A9();D9();O9();N9();L9();V9();F9();H9();B9();z9();j9();U9();W9();G9();$9();q9();Y9();K9();X9();Z9();J9();Q9();e6();t6();o6();n6();r6();i6();s6();a6();c6();l6();d6();p6();u6()});var rt=a(()=>{"use strict";f6()});function i1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$G(document)),e.__wpStyleRuntime}function GG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${r1}]`))if(o.getAttribute(r1)===t)return!0;return!1}function m6(e,t,o){if(!e.head)return;let n=i1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(GG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(r1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $G(e){let t=i1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)m6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qG(e,t){let o=i1();o.styles.set(e,t);for(let n of o.documents.keys())m6(n,e,t)}var r1,g6,h6=a(()=>{"use strict";r1="data-wp-hash";typeof process>"u",qG("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");g6={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var b6,_s,x6=a(()=>{"use strict";Ar();b6=c(we(),1);h6();_s=(0,b6.forwardRef)(function({render:t,...o},n){return Eo({render:t,ref:n,props:Je({className:g6["visually-hidden"]},o,{"data-visually-hidden":""})})})});var _d=a(()=>{"use strict";x6()});function y6({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,Sd.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var Sd,hg,gg,w6,v6,_6=a(()=>{"use strict";Sd=c(we(),1),hg=c($e(),1);_d();gg=c(C(),1);w6=(0,Sd.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,gg.jsx)(_s,{id:t,"aria-hidden":"true",render:(0,gg.jsx)("span",{ref:n}),children:(0,hg.sprintf)((0,hg.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),v6=(0,Sd.forwardRef)(function({className:t,shortcut:o},n){return(0,gg.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function S6(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Ho.Children.toArray(e),s=(0,Ho.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Ho.isValidElement)(d)&&d.type===o);if(YG&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function s1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Ho.useId)(),s=(0,Ho.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=S6(e,t),u=d?p??i:void 0,f=l.map((x,y)=>x??`${s}-${y}`),h=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:b,Description:w,descriptionValidationToken:m}=t;return{contentChildren:Ho.Children.map(e,x=>{if(!(0,Ho.isValidElement)(x))return x;if(x.type===b)return x.props.id===u?x:(0,Ho.cloneElement)(x,{id:u});if(x.type!==w)return x;let y=f[g++];return!m&&x.props.id===y?x:(0,Ho.cloneElement)(x,{id:y,...m&&{validationToken:m}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":h||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:u)}}}var Ho,YG,R6=a(()=>{"use strict";Ho=c(we(),1),YG=!1});var C6=a(()=>{"use strict";R6()});function c1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&XG(document)),e.__wpStyleRuntime}function KG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${a1}]`))if(o.getAttribute(a1)===t)return!0;return!1}function E6(e,t,o){if(!e.head)return;let n=c1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(KG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(a1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function XG(e){let t=c1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)E6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ZG(e,t){let o=c1();o.styles.set(e,t);for(let n of o.documents.keys())E6(n,e,t)}var a1,l1,k6=a(()=>{"use strict";a1="data-wp-hash";typeof process>"u",ZG("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');l1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var T6,Lr,P6=a(()=>{"use strict";Ar();ye();T6=c(we(),1);k6();ni();Lr=(0,T6.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return Eo({render:o,defaultTagName:"span",ref:i,props:Je(r,{className:X(l1.text,po.heading,po.p,l1[t],n)})})})});var Qa=a(()=>{"use strict";P6()});function ec(e,t,o){return(0,I6.cloneElement)(e??t,{children:o})}var I6,d1=a(()=>{"use strict";I6=c(we(),1)});function u1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&QG(document)),e.__wpStyleRuntime}function JG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${p1}]`))if(o.getAttribute(p1)===t)return!0;return!1}function M6(e,t,o){if(!e.head)return;let n=u1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(p1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function QG(e){let t=u1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function e$(e,t){let o=u1();o.styles.set(e,t);for(let n of o.documents.keys())M6(n,e,t)}var p1,tt,nr=a(()=>{"use strict";p1="data-wp-hash";typeof process>"u",e$("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');tt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function A6(e="anchor"){switch(e){case"available":return tt["is-width-available"];case"content":return tt["is-width-content"];case"lg":return tt["is-width-lg"];case"md":return tt["is-width-md"];case"sm":return tt["is-width-sm"];case"anchor":return tt["is-width-anchor"];default:return!1}}var D6=a(()=>{"use strict";nr()});function m1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&o$(document)),e.__wpStyleRuntime}function t$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${f1}]`))if(o.getAttribute(f1)===t)return!0;return!1}function O6(e,t,o){if(!e.head)return;let n=m1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(t$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(f1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function o$(e){let t=m1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)O6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function n$(e,t){let o=m1();o.styles.set(e,t);for(let n of o.documents.keys())O6(n,e,t)}var f1,g1,N6=a(()=>{"use strict";f1="data-wp-hash";typeof process>"u",n$("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");g1={slot:"_9e7887c25dedb459__slot"}});function r$(){return typeof document>"u"?null:document}function i$(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function h1(e){return e.setAttribute("aria-hidden","false"),e}function s$(e){let t=e.createElement("div");return t.setAttribute(L6,""),g1.slot&&t.classList.add(g1.slot),e.body.appendChild(t),t}function bg(){if(typeof window>"u"||!i$()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=r$();if(!e||!e.body)return;if(rr&&rr.ownerDocument===e&&rr.isConnected)return h1(rr);let t=e.querySelector(`[${L6}]`);return t instanceof HTMLDivElement?(rr=h1(t),rr):(rr?.isConnected&&rr.remove(),rr=h1(s$(e)),rr)}var L6,rr,b1=a(()=>{"use strict";N6();L6="data-wp-compat-overlay-slot";rr=null});var V6,F6=a(()=>{"use strict";V6={align:"start",sideOffset:8,collisionPadding:12}});function xg({children:e}){return(0,B6.jsx)(wf,{direction:(0,H6.isRTL)()?"rtl":"ltr",children:e})}var H6,B6,x1=a(()=>{"use strict";vf();H6=c($e(),1),B6=c(C(),1)});function z6({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,tc.useRef)(null),i=e??r,[s,l]=(0,tc.useState)(t??!1),d=n??s;return(0,tc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,u){o?.(p,u),u.isCanceled||l(p)}}}var tc,j6=a(()=>{"use strict";tc=c(we(),1)});var U6,W6,G6,$6=a(()=>{"use strict";In();U6=c(we(),1);b1();W6=c(C(),1),G6=(0,U6.forwardRef)(function({container:t,...o},n){return(0,W6.jsx)(vt.Portal,{container:t===void 0?bg():t,...o,ref:n})})});function w1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&c$(document)),e.__wpStyleRuntime}function a$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${y1}]`))if(o.getAttribute(y1)===t)return!0;return!1}function q6(e,t,o){if(!e.head)return;let n=w1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(a$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function c$(e){let t=w1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)q6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function l$(e,t){let o=w1();o.styles.set(e,t);for(let n of o.documents.keys())q6(n,e,t)}var y1,yg,v1=a(()=>{"use strict";y1="data-wp-hash";typeof process>"u",l$("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');yg={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var Y6,K6,X6,Z6=a(()=>{"use strict";ye();In();Y6=c(we(),1);oi();v1();K6=c(C(),1),X6=(0,Y6.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,K6.jsx)(vt.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:X(wo["box-sizing"],yg.positioner,o)})})});var J6,wg,_1,Q6=a(()=>{"use strict";ye();In();J6=c(we(),1);$6();Z6();d1();v1();wg=c(C(),1),_1=(0,J6.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,wg.jsx)(vt.Popup,{ref:s,className:X(yg.popup,r),...i,children:n}),d=ec(o,(0,wg.jsx)(X6,{}),l);return ec(t,(0,wg.jsx)(G6,{}),d)})});var eD,tD,S1,oD=a(()=>{"use strict";In();eD=c(we(),1),tD=c(C(),1),S1=(0,eD.forwardRef)(function(t,o){return(0,tD.jsx)(vt.Trigger,{ref:o,...t})})});function C1(e){return(0,R1.jsx)(xg,{children:(0,R1.jsx)(vt.Root,{...e})})}var R1,nD=a(()=>{"use strict";In();x1();R1=c(C(),1)});var rD=a(()=>{"use strict";Q6();oD();nD()});function k1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&u$(document)),e.__wpStyleRuntime}function p$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${E1}]`))if(o.getAttribute(E1)===t)return!0;return!1}function iD(e,t,o){if(!e.head)return;let n=k1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(p$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(E1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function u$(e){let t=k1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)iD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function f$(e,t){let o=k1();o.styles.set(e,t);for(let n of o.documents.keys())iD(n,e,t)}var E1,Ss,sD=a(()=>{"use strict";E1="data-wp-hash";typeof process>"u",f$("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Ss={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var aD,cD,Rs,Rd,lD=a(()=>{"use strict";Ar();ye();aD=c(we(),1),cD=c($e(),1);oi();em();sD();ni();Rs=c(C(),1),Rd=(0,aD.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let u=r||/^_blank$/i.test(i??"");return Eo({render:s,defaultTagName:"a",ref:p,props:Je(d,{className:X(po.a,wo["box-sizing"],Ha["outset-ring--focus-except-active"],o!=="unstyled"&&Ss.link,o!=="unstyled"&&u&&Ss["link-with-icon"],o!=="unstyled"&&Ss[`is-${n}`],o==="unstyled"&&Ss["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Rs.jsxs)(Rs.Fragment,{children:[u&&o!=="unstyled"?(0,Rs.jsx)("span",{className:Ss["link-contents"],children:t}):t,u&&(0,Rs.jsx)("span",{className:Ss["link-icon"],role:"img","aria-label":(0,cD.__)("(opens in a new tab)")})]})})})})});var T1=a(()=>{"use strict";lD()});function I1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&g$(document)),e.__wpStyleRuntime}function m$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${P1}]`))if(o.getAttribute(P1)===t)return!0;return!1}function dD(e,t,o){if(!e.head)return;let n=I1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(m$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function g$(e){let t=I1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)dD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function h$(e,t){let o=I1();o.styles.set(e,t);for(let n of o.documents.keys())dD(n,e,t)}var P1,pD,uD=a(()=>{"use strict";P1="data-wp-hash";typeof process>"u",h$("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");pD={stack:"_8e8e79c1a2eec43b__stack"}});var fD,b$,Vr,mD=a(()=>{"use strict";Ar();fD=c(we(),1);uD();b$={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Vr=(0,fD.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&b$[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return Eo({render:s,ref:d,props:Je(l,{style:p,className:pD.stack})})})});var M1=a(()=>{"use strict";mD()});function D1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&y$(document)),e.__wpStyleRuntime}function x$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${A1}]`))if(o.getAttribute(A1)===t)return!0;return!1}function gD(e,t,o){if(!e.head)return;let n=D1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(x$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(A1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function y$(e){let t=D1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)gD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function w$(e,t){let o=D1();o.styles.set(e,t);for(let n of o.documents.keys())gD(n,e,t)}var A1,O1,hD=a(()=>{"use strict";A1="data-wp-hash";typeof process>"u",w$("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");O1={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var bD,ln,at,xD=a(()=>{"use strict";ye();bD=c(we(),1);Pw();hs();rD();_6();hD();ln=c(C(),1),at=(0,bD.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":u,"aria-keyshortcuts":f,...h},g){let b=X(O1["icon-button"],o),{descriptionId:w,targetProps:m}=y6({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,ln.jsxs)(C1,{children:[(0,ln.jsxs)(S1,{ref:g,...m,disabled:r&&!i,render:(0,ln.jsx)(Mn,{...h,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,ln.jsx)(et,{icon:s,size:24,className:O1.icon}),d&&w&&(0,ln.jsx)(w6,{descriptionId:w,shortcut:d})]}),(0,ln.jsxs)(_1,{positioner:p,children:[t,d&&(0,ln.jsxs)(ln.Fragment,{children:[" ",(0,ln.jsx)(v6,{shortcut:d})]})]})]})})});var yD=a(()=>{"use strict";xD()});function L1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_$(document)),e.__wpStyleRuntime}function v$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${N1}]`))if(o.getAttribute(N1)===t)return!0;return!1}function wD(e,t,o){if(!e.head)return;let n=L1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(v$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _$(e){let t=L1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)wD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function S$(e,t){let o=L1();o.styles.set(e,t);for(let n of o.documents.keys())wD(n,e,t)}var N1,vD,_D=a(()=>{"use strict";N1="data-wp-hash";typeof process>"u",S$("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");vD={"button-link":"_536f317cc24e88ad__button-link"}});var SD,RD,CD,ED=a(()=>{"use strict";ye();SD=c(we(),1);T1();Qf();_D();RD=c(C(),1),CD=(0,SD.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,RD.jsx)(Rd,{ref:l,variant:"unstyled",className:X(vD["button-link"],o!=="unstyled"&&ko.button,ko[`is-${t}`],ko[`is-${o}`],ko[`is-${n}`],r),...s,children:i})})});var kD,TD,V1,PD=a(()=>{"use strict";kD=c(we(),1);Tw();TD=c(C(),1),V1=(0,kD.forwardRef)(function(t,o){return(0,TD.jsx)(Nl,{ref:o,...t})})});var EEe,ID=a(()=>{"use strict";ED();PD();V1.displayName="ButtonLink.Icon";EEe=Object.assign(CD,{Icon:V1})});function H1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&C$(document)),e.__wpStyleRuntime}function R$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${F1}]`))if(o.getAttribute(F1)===t)return!0;return!1}function MD(e,t,o){if(!e.head)return;let n=H1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(R$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function C$(e){let t=H1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)MD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function E$(e,t){let o=H1();o.styles.set(e,t);for(let n of o.documents.keys())MD(n,e,t)}var F1,oc,AD=a(()=>{"use strict";F1="data-wp-hash";typeof process>"u",E$("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');oc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var DD,Cs,B1,OD=a(()=>{"use strict";ye();DD=c(we(),1);rt();AD();Qa();hs();ni();Cs=c(C(),1),B1=(0,DD.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,Cs.jsxs)(Lr,{ref:l,className:X(oc.badge,oc[`is-${t}-intent`],o),...s,render:r?(0,Cs.jsx)(r.popover.Trigger,{className:X(oc["infotip-trigger"],po.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Cs.jsx)("span",{className:oc.label,children:n}),r&&(0,Cs.jsx)(et,{icon:ed,size:16,"aria-hidden":"true",className:oc["infotip-icon"]})]});return r?(0,Cs.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var ND=a(()=>{"use strict";OD()});var LD=a(()=>{"use strict"});function j1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&T$(document)),e.__wpStyleRuntime}function k$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${z1}]`))if(o.getAttribute(z1)===t)return!0;return!1}function VD(e,t,o){if(!e.head)return;let n=j1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(k$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function T$(e){let t=j1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)VD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function P$(e,t){let o=j1();o.styles.set(e,t);for(let n of o.documents.keys())VD(n,e,t)}var z1,ir,U1=a(()=>{"use strict";z1="data-wp-hash";typeof process>"u",P$("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');ir={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Cd,Ed,FD,HD=a(()=>{"use strict";ye();Cd=c(we(),1);ni();oi();U1();Ed=c(C(),1),FD=(0,Cd.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Ed.jsxs)("div",{ref:p,className:X(po.div,wo["box-sizing"],ir["input-layout"],ir[`is-size-${r}`],n&&ir["is-disabled"],i&&ir["is-borderless"],t),...d,children:[Cd.Children.count(s)>0&&(0,Ed.jsx)("div",{className:ir["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,Cd.Children.count(l)>0&&(0,Ed.jsx)("div",{className:ir["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var BD,zD,W1,jD=a(()=>{"use strict";ye();BD=c(we(),1);U1();zD=c(C(),1),W1=(0,BD.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,zD.jsx)("div",{ref:r,className:X(ir["input-layout-slot"],ir[`is-padding-${t}`],o),...n})});W1.displayName="InputLayout.Slot"});var UD,WD=a(()=>{"use strict";HD();jD();UD=Object.assign(FD,{Slot:W1})});function $1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&M$(document)),e.__wpStyleRuntime}function I$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G1}]`))if(o.getAttribute(G1)===t)return!0;return!1}function GD(e,t,o){if(!e.head)return;let n=$1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(I$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function M$(e){let t=$1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)GD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function A$(e,t){let o=$1();o.styles.set(e,t);for(let n of o.documents.keys())GD(n,e,t)}var G1,Es,$D=a(()=>{"use strict";G1="data-wp-hash";typeof process>"u",A$("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Es={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var qD,q1,D$,YD,KD=a(()=>{"use strict";ye();rn();qD=c(we(),1);oi();M1();q1=c(C(),1),D$=e=>(0,q1.jsx)(Vr,{...e,direction:"column",gap:"sm"}),YD=(0,qD.forwardRef)(function({className:t,render:o=D$,...n},r){return(0,q1.jsx)(wt.Root,{ref:r,className:X(wo["box-sizing"],t),render:o,...n})})});var XD,ZD,JD,QD=a(()=>{"use strict";rn();XD=c(we(),1),ZD=c(C(),1),JD=(0,XD.forwardRef)(function(t,o){return(0,ZD.jsx)(wt.Item,{ref:o,...t})})});function K1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&N$(document)),e.__wpStyleRuntime}function O$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Y1}]`))if(o.getAttribute(Y1)===t)return!0;return!1}function e7(e,t,o){if(!e.head)return;let n=K1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(O$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function N$(e){let t=K1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)e7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function L$(e,t){let o=K1();o.styles.set(e,t);for(let n of o.documents.keys())e7(n,e,t)}var Y1,sr,kd=a(()=>{"use strict";Y1="data-wp-hash";typeof process>"u",L$("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');sr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var t7,X1,o7,n7=a(()=>{"use strict";ye();rn();t7=c(we(),1);kd();_d();X1=c(C(),1),o7=(0,t7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,X1.jsx)(wt.Label,{ref:i,className:X(sr.label,n&&sr[`is-${n}`],t),...r});return o?(0,X1.jsx)(_s,{render:s}):s})});var r7,i7,s7,a7=a(()=>{"use strict";ye();rn();r7=c(we(),1);ni();kd();i7=c(C(),1),s7=(0,r7.forwardRef)(function({className:t,...o},n){return(0,i7.jsx)(wt.Description,{ref:n,className:X(po.p,sr.description,t),...o})})});var c7,l7,Ei,d7,p7=a(()=>{"use strict";ye();rn();c7=c(we(),1),l7=c($e(),1);kd();_d();Ei=c(C(),1),d7=(0,c7.forwardRef)(function({className:t,...o},n){return(0,Ei.jsxs)(Ei.Fragment,{children:[(0,Ei.jsx)(_s,{render:(0,Ei.jsx)(wt.Description,{}),children:(0,l7.__)("More details follow the field.")}),(0,Ei.jsx)("div",{ref:n,className:X(sr.description,t),...o})]})})});var u7,f7,m7,g7=a(()=>{"use strict";rn();u7=c(we(),1),f7=c(C(),1),m7=(0,u7.forwardRef)(function(t,o){return(0,f7.jsx)(wt.Control,{ref:o,...t})})});var h7,Z1,b7=a(()=>{"use strict";Ar();ye();h7=c(we(),1);kd();Z1=(0,h7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return Eo({defaultTagName:"span",render:o,ref:i,props:Je(r,{className:X(sr.label,n&&sr[`is-${n}`],t)})})});Z1.displayName="Field.VisualLabel"});var ks={};xt(ks,{Control:()=>m7,Description:()=>s7,Details:()=>d7,Item:()=>JD,Label:()=>o7,Root:()=>YD,VisualLabel:()=>Z1});var x7=a(()=>{"use strict";KD();QD();n7();a7();p7();g7();b7()});var y7,w7,Td,J1=a(()=>{"use strict";so();ye();y7=c(we(),1);nr();w7=c(C(),1),Td=(0,y7.forwardRef)(function({className:t,children:o,...n},r){return(0,w7.jsx)(He.Group,{className:X(tt.group,t),ref:r,...n,children:o})})});var v7,Q1,Pd,e0=a(()=>{"use strict";so();ye();v7=c(we(),1);Qa();nr();Q1=c(C(),1),Pd=(0,v7.forwardRef)(function({className:t,children:o,...n},r){return(0,Q1.jsx)(Lr,{variant:"heading-sm",className:X(tt["group-label"],t),render:(0,Q1.jsx)(He.GroupLabel,{ref:r,...n}),children:o})})});var _7,S7,R7,Ts,vg=a(()=>{"use strict";ye();_7=c(we(),1);Qa();nr();S7=c(C(),1),R7=Symbol(),Ts=(0,_7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,S7.jsx)(Lr,{ref:o,variant:"body-sm",className:X(tt["item-description"],n),...i})})});var C7,t0,Ps,_g=a(()=>{"use strict";so();ye();C7=c(we(),1);Qa();nr();t0=c(C(),1),Ps=(0,C7.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,t0.jsx)(Lr,{ref:i,variant:"body-md",render:(0,t0.jsx)(He.ItemText,{render:n}),className:X(tt["item-label"],o),...r,children:t})})});var E7,nc,V$,k7,T7=a(()=>{"use strict";so();ye();E7=c(we(),1);rt();C6();ni();nr();oi();hs();vg();_g();nc=c(C(),1),V$={Label:Ps,Description:Ts,descriptionValidationToken:R7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},k7=(0,E7.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:u,itemAriaProps:f}=s1(r,V$,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,nc.jsxs)(He.Item,{className:X(po.div,wo["box-sizing"],tt.item,n==="small"&&tt["is-size-small"],t),value:o,ref:p,...f,...d,children:[(0,nc.jsx)("span",{className:tt["item-icon"],children:(0,nc.jsx)(et,{icon:Ul,className:tt["item-indicator-icon"],size:20})}),(0,nc.jsx)("div",{className:tt["item-text"],children:u})]})})});var P7,I7,Sg,o0=a(()=>{"use strict";so();P7=c(we(),1);b1();I7=c(C(),1),Sg=(0,P7.forwardRef)(function({container:t,...o},n){return(0,I7.jsx)(He.Portal,{container:t===void 0?bg():t,...o,ref:n})})});function r0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&H$(document)),e.__wpStyleRuntime}function F$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${n0}]`))if(o.getAttribute(n0)===t)return!0;return!1}function M7(e,t,o){if(!e.head)return;let n=r0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(F$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(n0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function H$(e){let t=r0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function B$(e,t){let o=r0();o.styles.set(e,t);for(let n of o.documents.keys())M7(n,e,t)}var n0,Rg,i0=a(()=>{"use strict";n0="data-wp-hash";typeof process>"u",B$("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Rg={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var A7,D7,Cg,s0=a(()=>{"use strict";ye();so();A7=c(we(),1);oi();nr();i0();F6();D7=c(C(),1),Cg=(0,A7.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,D7.jsx)(He.Positioner,{...V6,...n,alignItemWithTrigger:o,ref:r,className:X(wo["box-sizing"],Rg.positioner,o&&tt["is-align-item-with-trigger"],t)})})});var O7,Id,N7,L7=a(()=>{"use strict";so();ye();O7=c(we(),1);o0();s0();d1();nr();D6();i0();Id=c(C(),1),N7=(0,O7.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Id.jsx)(He.Popup,{ref:l,className:X(tt.popup,A6(r),t),...s,children:(0,Id.jsx)(He.List,{className:X(tt["list-chrome"],tt["list-scroller"],Rg.list),children:i})}),p=ec(n,(0,Id.jsx)(Cg,{}),d);return ec(o,(0,Id.jsx)(Sg,{}),p)})});function V7(e){let t=z6(e);return(0,a0.jsx)(xg,{children:(0,a0.jsx)(He.Root,{...e,...t})})}var a0,F7=a(()=>{"use strict";so();x1();j6();a0=c(C(),1)});var H7,B7,Eg,c0=a(()=>{"use strict";so();ye();H7=c(we(),1);nr();B7=c(C(),1),Eg=(0,H7.forwardRef)(function({className:t,orientation:o,...n},r){return(0,B7.jsx)(He.Separator,{ref:r,className:X(tt.separator,t),...n})})});var z7,j7,rc,U7,W7=a(()=>{"use strict";so();ye();z7=c(we(),1);rt();j7=c($e(),1);em();$D();WD();hs();rc=c(C(),1),U7=(0,z7.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,j7.__)("Select"),...s},l){return(0,rc.jsx)(UD,{className:X(Ha["outset-ring--focus-within-except-active"],Es["trigger-wrapper"],n==="minimal"&&Es["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,rc.jsxs)(He.Trigger,{...s,className:X(Es.trigger,n==="minimal"&&Es["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,rc.jsx)(He.Value,{placeholder:i,className:Es["trigger-value"],children:r}),(0,rc.jsx)(et,{className:Es["trigger-caret"],icon:ys,size:18})]})})})});var An={};xt(An,{Group:()=>Td,GroupLabel:()=>Pd,Item:()=>k7,ItemDescription:()=>Ts,ItemLabel:()=>Ps,Popup:()=>N7,Portal:()=>Sg,Positioner:()=>Cg,Root:()=>V7,Separator:()=>Eg,Trigger:()=>U7});var G7=a(()=>{"use strict";J1();e0();T7();vg();_g();L7();o0();s0();F7();c0();W7()});var Md=a(()=>{"use strict";x7();G7()});var $7=a(()=>{"use strict"});var q7=a(()=>{"use strict"});var Y7=a(()=>{"use strict"});var K7,X7,Ad,l0=a(()=>{"use strict";K7=c(we(),1);Md();X7=c(C(),1),Ad=(0,K7.forwardRef)(function(t,o){return(0,X7.jsx)(An.Item,{ref:o,...t})})});var Z7,J7,Dd,d0=a(()=>{"use strict";Z7=c(we(),1);Md();J7=c(C(),1),Dd=(0,Z7.forwardRef)(function(t,o){return(0,J7.jsx)(An.Trigger,{ref:o,...t})})});var Q7,dn,z$,eO,tO=a(()=>{"use strict";Ar();Q7=c(we(),1);Md();l0();d0();dn=c(C(),1),z$=(0,dn.jsx)(Dd,{}),eO=(0,Q7.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:u="default",trigger:f,...h},g){let b=Eo({render:f??z$,ref:g,props:{placeholder:d,size:u}});return(0,dn.jsxs)(ks.Root,{className:t,children:[(0,dn.jsx)(ks.Label,{hideFromVision:l,children:r}),(0,dn.jsxs)(An.Root,{items:n,...h,children:[b,(0,dn.jsx)(An.Popup,{width:p,children:o!==void 0?o:n?.map(w=>(0,dn.jsxs)(Ad,{value:w,label:w.label,disabled:w.disabled,children:[(0,dn.jsx)(An.ItemLabel,{children:w.label}),w.description?(0,dn.jsx)(An.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,dn.jsx)(ks.Description,{children:i}),s&&(0,dn.jsx)(ks.Details,{children:s})]})})});var STe,oO=a(()=>{"use strict";tO();J1();e0();vg();_g();c0();l0();d0();Dd.displayName="SelectControl.Trigger";Td.displayName="SelectControl.Group";Pd.displayName="SelectControl.GroupLabel";Ad.displayName="SelectControl.Item";Ps.displayName="SelectControl.ItemLabel";Ts.displayName="SelectControl.ItemDescription";STe=Object.assign(eO,{Trigger:Dd,Group:Td,GroupLabel:Pd,Item:Ad,ItemLabel:Ps,ItemDescription:Ts,Separator:Eg})});var nO=a(()=>{"use strict"});var rO=a(()=>{"use strict"});var iO=a(()=>{"use strict"});var sO=a(()=>{"use strict"});var aO=a(()=>{"use strict";iO();sO()});var cO=a(()=>{"use strict";Md();$7();q7();Y7();oO();nO();rO();aO()});var lO=a(()=>{"use strict"});var kt=a(()=>{"use strict";ND();Pw();ID();LD();cO();hs();yD();T1();lO();Sw();M1();Qa();_d()});var Tt=Ye((oPe,dO)=>{"use strict";dO.exports=window.wp.components});var kg=Ye((nPe,pO)=>{"use strict";pO.exports=window.wp.commands});var Tg=Ye((rPe,uO)=>{"use strict";uO.exports=window.wp.notices});var p0=Ye((iPe,fO)=>{"use strict";fO.exports=window.wp.plugins});var mO,ic,Pg=a(()=>{"use strict";mO=c(M(),1),ic=(0,mO.createContext)({})});function hO({title:e,...t}){let o=(0,gO.useMemo)(()=>({title:e}),[e]);return(0,u0.jsx)(io.Root,{...t,children:(0,u0.jsx)(ic.Provider,{value:o,children:t.children})})}var gO,u0,bO=a(()=>{"use strict";xi();gO=c(M(),1);Pg();u0=c(C(),1)});var xO,wO,yO,vO=a(()=>{"use strict";xO=c(M(),1);xi();wO=c(C(),1),yO=(0,xO.forwardRef)(function(t,o){return(0,wO.jsx)(io.Trigger,{ref:o,...t})})});var ar,Od=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ar={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Ig,Nd,_O,SO=a(()=>{"use strict";Ig=c(M(),1);ye();xi();Od();Pg();Nd=c(C(),1),_O=(0,Ig.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Ig.useContext)(ic);return(0,Nd.jsxs)(io.Portal,{children:[(0,Nd.jsx)(io.Backdrop,{className:ar.backdrop}),(0,Nd.jsx)(io.Popup,{ref:i,className:X(ar.popup,t,o&&ar[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var RO,EO,CO,kO=a(()=>{"use strict";RO=c(M(),1);ye();Od();EO=c(C(),1),CO=(0,RO.forwardRef)(function({className:t,...o},n){return(0,EO.jsx)("div",{ref:n,className:X(ar.header,t),...o})})});var Mg,PO,TO,IO=a(()=>{"use strict";Mg=c(M(),1);xi();Od();Pg();PO=c(C(),1),TO=(0,Mg.forwardRef)(function(t,o){let{title:n}=(0,Mg.useContext)(ic);return(0,PO.jsx)(io.Title,{ref:o,className:ar.heading,...t,children:n})})});var MO,AO,f0,DO,OO=a(()=>{"use strict";MO=c(M(),1);xi();rt();AO=c($e(),1);kt();f0=c(C(),1),DO=(0,MO.forwardRef)(function(t,o){return(0,f0.jsx)(io.Close,{ref:o,render:(0,f0.jsx)(at,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:ov,label:(0,AO.__)("Close","wpds")})})})});var NO,m0,LO,VO=a(()=>{"use strict";NO=c(M(),1);xi();kt();m0=c(C(),1),LO=(0,NO.forwardRef)(function({render:t,...o},n){return(0,m0.jsx)(io.Close,{ref:n,render:(0,m0.jsx)(Mn,{render:t}),...o})})});var FO,BO,HO,zO=a(()=>{"use strict";FO=c(M(),1);ye();Od();BO=c(C(),1),HO=(0,FO.forwardRef)(function({className:t,children:o,...n},r){return(0,BO.jsx)("div",{ref:r,className:X(ar.footer,t),...n,children:o})})});var Fr={};xt(Fr,{Action:()=>LO,CloseIcon:()=>DO,Footer:()=>HO,Header:()=>CO,Heading:()=>TO,Popup:()=>_O,Root:()=>hO,Trigger:()=>yO});var jO=a(()=>{"use strict";bO();vO();SO();kO();IO();OO();VO();zO()});var UO=a(()=>{"use strict"});var cr,sc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}cr={"box-sizing":"kgxacW-box-sizing"}});var Ag,g0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ag={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var WO=a(()=>{"use strict"});var Hr,h0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Hr={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var GO,$O=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}GO={input:"d-Zr1W-input"}});var Br,b0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Br={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function YO(){return(0,Dg.useContext)(qO)}function x0({type:e,children:t}){return t==null?null:(0,KO.jsx)(qO.Provider,{value:e,children:t})}var Dg,KO,qO,y0=a(()=>{"use strict";Dg=c(M(),1),KO=c(C(),1),qO=(0,Dg.createContext)(null)});var XO,Ld,ZO,JO=a(()=>{"use strict";ye();XO=c(M(),1);sc();b0();y0();Ld=c(C(),1),ZO=(0,XO.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Ld.jsxs)("div",{ref:p,className:X(cr["box-sizing"],Br["input-layout"],Br[`is-size-${r}`],n&&Br["is-disabled"],i&&Br["is-borderless"],t),...d,children:[(0,Ld.jsx)(x0,{type:"prefix",children:s}),o,(0,Ld.jsx)(x0,{type:"suffix",children:l})]})})});var QO,eN,w0,tN=a(()=>{"use strict";ye();QO=c(M(),1);b0();y0();eN=c(C(),1),w0=(0,QO.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=YO(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,eN.jsx)("div",{ref:i,className:X(Br["input-layout-slot"],Br[`is-${l}`],o!=="default"&&Br[`is-padding-${o}`],n),...r})});w0.displayName="InputLayout.Slot"});var Og,Ng=a(()=>{"use strict";JO();tN();Og=Object.assign(ZO,{Slot:w0})});var oN,v0,_0,nN=a(()=>{"use strict";Gy();ye();oN=c(M(),1);g0();$O();Ng();v0=c(C(),1),_0=(0,oN.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,v0.jsx)(Og,{className:X(Ag["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,v0.jsx)(Wy,{ref:l,className:GO.input,...s})})})});var S0=a(()=>{"use strict";nN()});var rN,iN=a(()=>{"use strict";rN=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var ki,sN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ki={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var aN=a(()=>{"use strict"});var Lg,cN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Lg={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var lN,W$,go,dN=a(()=>{"use strict";lN=c(M(),1);Ar();ye();cN();W$=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,go=(0,lN.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=X(Lg.stack,Lg[`is-direction-${t}`],Lg[`is-${i}`]),u={"--wp-ui-stack-gap":W$(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return Eo({render:s,ref:d,props:Je({style:u,className:p},l)})})});var R0=a(()=>{"use strict";dN()});var pN,C0,G$,uN,fN=a(()=>{"use strict";ye();rn();pN=c(M(),1);sc();R0();C0=c(C(),1),G$=e=>(0,C0.jsx)(go,{...e,direction:"column",gap:2}),uN=(0,pN.forwardRef)(function({className:t,render:o=G$,...n},r){return(0,C0.jsx)(wt.Root,{ref:r,className:X(cr["box-sizing"],t),render:o,...n})})});var Vd,E0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Vd={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var mN,hN,gN,bN=a(()=>{"use strict";ye();rn();mN=c(M(),1);E0();hN=c(C(),1),gN=(0,mN.forwardRef)(function({className:t,variant:o,...n},r){return(0,hN.jsx)(wt.Label,{ref:r,className:X(Vd.label,o&&Vd[`is-${o}`],t),...n})})});var xN,wN,yN,vN=a(()=>{"use strict";ye();rn();xN=c(M(),1);E0();wN=c(C(),1),yN=(0,xN.forwardRef)(function({className:t,...o},n){return(0,wN.jsx)(wt.Description,{ref:n,className:X(Vd.description,t),...o})})});var _N=a(()=>{"use strict"});var SN=a(()=>{"use strict"});var RN=a(()=>{"use strict"});var CN,EN,zIe,kN=a(()=>{"use strict";Zy();CN=c(M(),1),EN=c(C(),1),zIe=(0,CN.forwardRef)(function(t,o){return(0,EN.jsx)(Xy,{ref:o,...t})})});var TN,Fd,PN,IN=a(()=>{"use strict";so();ye();TN=c(M(),1);rt();kt();h0();sc();Fd=c(C(),1),PN=(0,TN.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,Fd.jsxs)(He.Item,{className:X(cr["box-sizing"],Hr.item,Hr["is-default"],Hr[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,Fd.jsx)(et,{icon:Ul,className:X(Hr["item-indicator-icon"]),size:n==="small"?20:24}),(0,Fd.jsx)(He.ItemText,{children:r})]})})});var MN,AN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}MN={positioner:"wLaC4W-positioner"}});var DN,ON,Is,NN,LN=a(()=>{"use strict";so();ye();DN=c(M(),1),ON=c(qs(),1);h0();sc();AN();iN();Is=c(C(),1),NN=(0,DN.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,Is.jsx)(He.Portal,{children:(0,Is.jsx)(He.Positioner,{...rN,alignItemWithTrigger:!1,style:n,className:X(cr["box-sizing"],MN.positioner,t),children:(0,Is.jsx)(ON.ThemeProvider,{children:(0,Is.jsx)(He.Popup,{ref:i,className:Hr.popup,...r,children:(0,Is.jsx)(He.List,{className:Hr.list,children:(0,Is.jsx)("div",{className:Hr["list-scrollable-container"],children:o})})})})})})})});function VN(e){return(0,FN.jsx)(He.Root,{...e})}var FN,HN=a(()=>{"use strict";so();FN=c(C(),1)});var BN,ac,zN,jN=a(()=>{"use strict";so();ye();BN=c(M(),1);rt();kt();g0();sN();Ng();ac=c(C(),1),zN=(0,BN.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,ac.jsx)(Og,{className:X(Ag["outset-ring--focus-within-except-active"],ki["trigger-wrapper"],n==="minimal"&&ki["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,ac.jsxs)(He.Trigger,{...i,className:X(ki.trigger,n==="minimal"&&ki["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,ac.jsx)(He.Value,{className:l=>X(ki["trigger-value"],l.value===""&&ki["is-placeholder"]),children:r}),(0,ac.jsx)(et,{className:ki["trigger-caret"],icon:ys,size:18})]})})})});var Ti={};xt(Ti,{Item:()=>PN,Popup:()=>NN,Root:()=>VN,Trigger:()=>zN});var UN=a(()=>{"use strict";IN();LN();HN();jN()});var k0,WN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}k0={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Vg,T0,Y$,S4e,GN=a(()=>{"use strict";ye();Vg=c(M(),1);Ar();WN();S0();T0=c(C(),1),Y$=(e,t)=>function(n){return typeof e=="function"?e(Je(n,t)):(0,Vg.cloneElement)(e,Je(n,t))},S4e=(0,Vg.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},u){return(0,T0.jsx)(_0,{className:X(k0.wrapper,t),style:l,render:Y$(i||(f=>(0,T0.jsx)("textarea",{...f})),{className:k0.textarea,ref:u,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Fg=a(()=>{"use strict";WO();aN();_N();SN();S0();Ng();RN();kN();UN();GN()});var $N=a(()=>{"use strict"});function qN({className:e,label:t,description:o,children:n}){return(0,Hd.jsxs)(uN,{className:e,children:[(0,Hd.jsx)(gN,{children:t}),n,o&&(0,Hd.jsx)(yN,{children:o})]})}var Hd,YN=a(()=>{"use strict";fN();bN();vN();Hd=c(C(),1)});var KN=a(()=>{"use strict"});var XN=a(()=>{"use strict"});var Hg,P0,ZN,I0=a(()=>{"use strict";Hg=c(M(),1),P0=(0,Hg.createContext)(void 0),ZN=()=>(0,Hg.useContext)(P0)});var JN,QN,Bd,M0=a(()=>{"use strict";JN=c(M(),1);Fg();I0();QN=c(C(),1),Bd=(0,JN.forwardRef)(function({size:t,...o},n){let r=ZN(),i=t??r;return(0,QN.jsx)(Ti.Item,{size:i,ref:n,...o})})});var e8,Pi,t8,o8=a(()=>{"use strict";e8=c(M(),1);Fg();YN();I0();M0();Pi=c(C(),1),t8=(0,e8.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Pi.jsx)(qN,{className:t,label:r,description:i,children:(0,Pi.jsxs)(Ti.Root,{items:n,inputRef:p,...d,children:[(0,Pi.jsx)(Ti.Trigger,{size:s,children:l}),(0,Pi.jsx)(Ti.Popup,{children:(0,Pi.jsx)(P0.Provider,{value:s,children:o||n?.map(u=>(0,Pi.jsx)(Bd,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var X4e,n8=a(()=>{"use strict";o8();M0();Bd.displayName="SelectControl.Item";X4e=Object.assign(t8,{Item:Bd})});var r8=a(()=>{"use strict"});var i8=a(()=>{"use strict";Fg();$N();KN();XN();n8();r8()});var s8=a(()=>{"use strict"});var A0,a8=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}A0={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var c8,l8,zd,d8,p8=a(()=>{"use strict";c8=c(M(),1);ye();In();l8=c(qs(),1);sc();a8();zd=c(C(),1),d8=(0,c8.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,zd.jsx)(vt.Portal,{children:(0,zd.jsx)(vt.Positioner,{align:t,side:o,sideOffset:n,style:s,className:X(cr["box-sizing"],i,A0.positioner),children:(0,zd.jsx)(l8.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,zd.jsx)(vt.Popup,{ref:d,className:A0.popup,...l,children:r})})})})})});var u8,m8,f8,g8=a(()=>{"use strict";u8=c(M(),1);In();m8=c(C(),1),f8=(0,u8.forwardRef)(function({children:t,...o},n){return(0,m8.jsx)(vt.Trigger,{ref:n,...o,children:t})})});function h8(e){return(0,b8.jsx)(vt.Root,{...e})}var b8,x8=a(()=>{"use strict";In();b8=c(C(),1)});function y8({children:e,...t}){return(0,w8.jsx)(vt.Provider,{...t,children:e})}var w8,v8=a(()=>{"use strict";In();w8=c(C(),1)});var Ms={};xt(Ms,{Popup:()=>d8,Provider:()=>y8,Root:()=>h8,Trigger:()=>f8});var _8=a(()=>{"use strict";p8();g8();x8();v8()});var Ii=a(()=>{"use strict";jO();UO();i8();R0();s8();_8()});function X$(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function Z$(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function J$(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function Q$(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function eq(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function tq(e=S8,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...S8,...t.context}}return e}function oq(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function nq(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function rq(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var R8,S8,C8,E8=a(()=>{"use strict";R8=c(je(),1);S8={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};C8=(0,R8.combineReducers)({routes:X$,menuItems:Z$,metaMenuItems:J$,dashboardWidgetTypes:Q$,dashboardDefaultLayout:eq,dashboardContext:tq,nudges:oq,dashboardNotices:nq,modals:rq})});var D0={};xt(D0,{registerDashboardNotice:()=>gq,registerMenuItem:()=>aq,registerModal:()=>yq,registerRoute:()=>iq,registerSiteHubHelpMenuItem:()=>cq,setDashboardContext:()=>fq,setDashboardDefaultLayout:()=>xq,setDashboardWidgetTypes:()=>uq,setNudges:()=>mq,unregisterDashboardNotice:()=>hq,unregisterMenuItem:()=>dq,unregisterModal:()=>wq,unregisterRoute:()=>sq,unregisterSiteHubHelpMenuItem:()=>lq,updateDashboardNotice:()=>bq,updateMenuItem:()=>pq});function iq(e){return{type:"REGISTER_ROUTE",route:e}}function sq(e){return{type:"UNREGISTER_ROUTE",path:e}}function aq(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function cq(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function lq(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function dq(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function pq(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function uq(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function fq(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function mq(e){return{type:"SET_NUDGES",nudges:e}}function gq(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function hq(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function bq(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function xq(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function yq(e){return{type:"REGISTER_MODAL",modal:e}}function wq(e){return{type:"UNREGISTER_MODAL",id:e}}var k8=a(()=>{"use strict"});function T8(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var P8=a(()=>{"use strict"});var O0={};xt(O0,{getCurrentNudge:()=>kq,getDashboardContext:()=>Rq,getDashboardDefaultLayout:()=>Cq,getDashboardNotices:()=>Aq,getDashboardWidgetTypes:()=>Sq,getMenuItems:()=>_q,getMetaMenuItems:()=>Iq,getModals:()=>Dq,getNudgeByType:()=>Tq,getNudges:()=>Eq,getRoutes:()=>vq,getSettingsRoute:()=>Mq});function vq(e){return e.routes}function _q(e){return e.menuItems}function Sq(e){return e.dashboardWidgetTypes}function Rq(e){return e.dashboardContext}function Cq(e){return e.dashboardDefaultLayout}function Eq(e){return e.nudges}function kq(e){return e.nudges[0]??null}function Tq(e,t){return e.nudges?.find(n=>n.type===t)??null}function Mq(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function Aq(e){return e.dashboardNotices}function Dq(e){return e.modals}var I8,Pq,Iq,M8=a(()=>{"use strict";I8=c(je(),1);P8();Pq=[],Iq=(0,I8.createSelector)((e,t)=>T8(e.metaMenuItems).find(({id:r})=>r===t)?.children??Pq,e=>[e.metaMenuItems])});var Bg,Oq,Nq,Re,Bo=a(()=>{"use strict";Bg=c(je(),1);E8();k8();M8();Oq="spacepress-admin",Nq={reducer:C8,actions:D0,selectors:O0},Re=(0,Bg.createReduxStore)(Oq,Nq);(0,Bg.register)(Re)});var tL=Ye((RAe,eL)=>{"use strict";eL.exports=window.wp.htmlEntities});var nL=Ye((CAe,oL)=>{"use strict";oL.exports=window.wp.keycodes});function z0(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(rL);for(let n of Object.values(rL)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function j0(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function iL(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function jr(e,t,o=4.5){let n=iL(j0(e,t)),r=iL(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function sL(e){let t=z0();if(!t){e();return}let o=!1;for(let f of["primary","destructive"]){let h=t[f+"-fg"],g=t[f];((g[3]??1)<1||!jr(h,g)||!jr(h,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(o=!0))}let n=o?z0():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=f=>["field","muted","muted-hover"].filter(h=>r.some(g=>{let b=j0(f[h],g);return!jr(f.fg,b)||!jr(f["muted-fg"],b)})),s=i(n),l=f=>r.every(h=>jr(f["muted-fg"],h)),d=r.every(f=>(f[3]??1)===1&&jr(n.fg,f)&&jr(n.ring,f,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let f=z0();d=!!f&&l(f)&&!i(f).length}let p=f=>r.every(h=>{let g=n[f+"-text"];return jr(g,h)&&jr(g,j0(n[f+"-soft"],h))}),u=!p("destructive");u&&e("destructive-text","destructive-soft"),(!d||!p("warning")||u&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var rL,aL=a(()=>{"use strict";rL={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as Xq,setHostThemeColorSettings as Zq}from"@spacepress-admin/admin-toolkit";function Dn(){return Di}function pc(e){return`${e.pathname}${e.search}${e.hash}`}function lL(e){return e==="light"||e==="dark"?e:void 0}function Qq(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function dL(e,t){W0=e,Zq(e?Xq[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;U0.delete(i)&&o.style.removeProperty(i)};for(let r of cL){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Qq(s)?(o.style.setProperty(i,s),U0.add(i)):n(r)}U0.size&&sL((...r)=>{for(let i of r.length?r:cL)n(i)})}function G0(){let e=new URLSearchParams;return Di&&(e.set("embed","1"),W0&&e.set("theme",W0)),e}function uL(e){if(!Di)return e;let t=new URL(e,window.location.origin);for(let[o,n]of G0())t.searchParams.set(o,n);return pc(t)}function $0(e){let t=new URL(e,window.location.origin);for(let o of Jq)t.searchParams.delete(o);return pc(t)}function q0(e){window.parent!==window&&window.parent.postMessage(e,"*")}function fL(e){Di&&(q0({type:pL?"spacepress:route":"spacepress:ready",route:e}),pL=!0)}function mL(e){Di&&q0({type:"spacepress:title",title:e})}function gL(e){Di&&q0({type:"spacepress:dirty",dirty:e})}function hL(e){Di=e.embed===!0,Di&&(document.documentElement.classList.add("is-embedded"),dL(lL(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=lL(n);i&&dL(i,r)}))}var Jq,cL,Di,W0,U0,pL,Ur=a(()=>{"use strict";aL();Jq=["embed","theme"],cL=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Di=!1,U0=new Set;pL=!1});function xL(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function eY(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function yL(e){let t=xL();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=eY(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}bL=t}function Wd(){return bL??xL()}var bL,Gd=a(()=>{"use strict"});function K0(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function _L(e){try{return decodeURIComponent(e)}catch{return e}}function nY(e,t){let o=K0(_L(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function rY(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Wd();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function SL(e){return rY().some(t=>nY(e,t))}function X0(e){return e&&typeof e=="object"?e:{}}function $d(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>tY||!t.startsWith("/")||t.startsWith("//")||wL.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(oY.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return vL.test(o)||vL.test(n)||wL.test(n)||SL(K0(n))?null:t}function iY(e){let t=new URLSearchParams(e),o=$d(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return $d(r.searchParams.get("return"))}catch{return null}return null}function sY(){return $d(X0(window.history.state)[Y0])}function Yg(e,t=uc){return t?{...X0(e),[Y0]:t}:e}function aY(e=uc){if(e)try{let t=window.history.state;if(X0(t)[Y0]===e)return;window.history.replaceState(Yg(t,e),"")}catch{}}function RL(e={}){if(Dn()){uc=null;return}let t=$d(e.return_path)??iY(window.location.search);if(t){uc=t,aY(t);return}uc=sY()}function Ds(){return uc}function Z0(e,t){let o=e??"/",n=$d(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=K0(_L(i.pathname));return SL(s)?o:i.href}catch{return o}}function J0(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),pc(t)):e}var Y0,tY,wL,oY,vL,uc,qd=a(()=>{"use strict";Ur();Gd();Y0="spAdminReturnPath",tY=1024,wL=/[\\\x00-\x20\x7f]/,oY=/%(?![0-9a-fA-F]{2})/,vL=/(?:^|\/)\.\.(?:\/|$)/,uc=null});function MY(e){return s_.add(e),()=>s_.delete(e)}function th(){return(0,WL.useSyncExternalStore)(MY,()=>Vi)}function Kd(e){Vi&&window.parent.postMessage({type:"spacepress:navigate",action:e},Vi.origin)}function a_(e){Vi&&window.parent.postMessage({type:"spacepress:editor",active:e},Vi.origin)}function GL(e){if(!Dn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){Vi={origin:o.origin,compact:n.compact};for(let r of s_)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&Vi?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),Vi=void 0}}var WL,Vi,s_,c_=a(()=>{"use strict";WL=c(M(),1);Ur();s_=new Set});var ih=Ye((F9e,ZL)=>{"use strict";ZL.exports=window.wp.hooks});var Fi=Ye((G9e,e3)=>{"use strict";e3.exports=window.wp.editor});var o3=Ye(($9e,t3)=>{"use strict";t3.exports=window.wp.mediaUtils});var n3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as XY,viewToQuery as ZY}from"@spacepress-admin/admin-toolkit";function JY(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function oK({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,sh.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,zo.useState)(e),u=(0,ah.useRegistry)(),{record:f,hasResolved:h}=(0,Hs.useEntityRecord)("root","postType",t),g=(0,ah.useSelect)(N=>N(Hs.store).canUser("create",{kind:"postType",name:t}),[t]),[b,w]=(0,zo.useState)();(0,zo.useEffect)(()=>{if(h&&!b){let N=f?.default_view??r3;w({...N,type:"pickerGrid",layout:{}})}},[f?.default_view,h,b]);let m=(0,zo.useMemo)(()=>b?ZY(b,t):{},[t,b]),x=(0,zo.useMemo)(()=>({...m,...o}),[m,o]),{isLoading:y,fields:E}=s({postType:t}),{records:v,totalItems:_,totalPages:R,hasResolved:S}=eK("postType",t,x,{enabled:h&&!!b}),k=(0,zo.useMemo)(()=>[{id:"select",label:(0,sh.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let N={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await u.resolveSelect(Hs.store).getEntityRecords("postType",t,N),P=r?U:U?.[0];P&&n(P)},supportsBulk:!!r}],[r,n,u,d,t,o]),A=(0,zo.useCallback)(N=>{h&&w(N)},[w,h]);return(0,Hi.jsxs)(Hi.Fragment,{children:[g&&f&&"import_handler"in f&&(0,Hi.jsx)(i3.DropZone,{onFilesDrop:N=>{let D=N,U=o?.media_type;if(U){let P=Array.isArray(U)?U:U.split(",");D=N.filter(O=>P.some(I=>O.type===I||O.type.startsWith(I.replace("*",""))))}D.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(P=>{JY(P)&&P.default(u,D)}).catch(P=>{console.error("Error loading import handler:",P)})},label:(0,sh.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Hi.jsx)(l,{data:v??[],fields:E,view:b??r3,actions:k,defaultLayouts:{pickerGrid:{}},onChangeView:A,isLoading:!h||!S||y,paginationInfo:{totalItems:_??0,totalPages:R??0},selection:d,onChangeSelection:p,getItemId:tK,itemListLabel:i})]})}var zo,Hs,sh,i3,ah,Hi,QY,eK,tK,r3,nK,s3,a3=a(()=>{"use strict";zo=c(M(),1),Hs=c(eo(),1),sh=c($e(),1),i3=c(Tt(),1),ah=c(je(),1);n3();Hi=c(C(),1);QY=XY(Hs.privateApis),eK=QY.useEntityRecordsWithPermissions,tK=e=>e.id.toString(),r3={type:"pickerGrid",page:1,search:""};nK=(0,zo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,Hi.jsx)(oK,{...n,usePostFields:e,DataViewsPicker:t})}}}),s3=nK});var c3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function x_({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,ch.useState)(!1),l=(0,f3.useRegistry)(),d=(0,ch.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,pr.jsxs)(pr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,pr.jsx)(bc.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Xd.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,pr.jsx)(bc.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let u=p.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:h})=>h(l,f)).catch(h=>{let g=h instanceof Error&&h.message?h.message:(0,Xd.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(m3.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,pr.jsx)(bc.Button,{icon:o1,onClick:p,children:(0,Xd.__)("Upload","spacepress-admin")})}),children:(0,pr.jsx)(d3.Suspense,{fallback:null,children:(0,pr.jsx)(s3,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(l3):l3(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Xd.__)("Media list","spacepress-admin")})})})]})}var d3,p3,bc,ch,u3,Xd,f3,m3,pr,rK,l3,lh=a(()=>{"use strict";d3=c(M(),1),p3=c(ih(),1),bc=c(Tt(),1),ch=c(we(),1),u3=c(o3(),1),Xd=c($e(),1);rt();f3=c(je(),1),m3=c(Tg(),1);a3();c3();pr=c(C(),1),rK=e=>({...(0,u3.transformAttachment)(e),type:e.media_type}),l3=e=>rK(e);(0,p3.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>x_,10)});import{useEntityValidity as iK}from"@spacepress-admin/admin-toolkit";import{useParams as g3}from"@wordpress/route";function sK(){let e=g3({from:"/collections/$collection/$slug",shouldThrow:!1}),t=g3({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,xc.useSelect)(i=>{let s=i(Zd.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,Bs.jsx)(ur.Suspense,{fallback:null,children:(0,Bs.jsx)(cK,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function aK({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:u,collectionSpec:f,defaults:h,fromNative:g,toNative:b,useLoad:w,object:m,map:x}=r,[y]=(0,ur.useState)(()=>new i),{setIsEntityValid:E}=iK(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:R,unlockPostAutosaving:S}=(0,xc.useDispatch)(Zd.store),k=w(()=>f(e),[e]),{base:A,edited:N,pending:D}=(0,xc.useSelect)(z=>{let L=z(y_.store);return{base:L.getEntityRecord("postType",t,o),edited:L.getEditedEntityRecord("postType",t,o),pending:L.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,xc.useDispatch)(y_.store),{record:P,values:O,omit:I}=(0,ur.useMemo)(()=>{let z=A&&N&&{...N,meta:{...x(m(A).meta??{}),...x(m(N).meta??{})}},L=k.kind==="ready"&&z?g(k.value,z):void 0;if(!n&&k.kind==="ready"&&L){let{role:q}=u(),W=h(k.value.columns,V=>p(V.create,q)),J=g(k.value,D??{});for(let[V,$]of Object.entries(W))L[V]==null&&!(V in J)&&(L[V]=$)}let H=k.kind==="ready"?[k.value.primaryKey,k.value.title??"",k.value.content??"",k.value.slug??"","status","publishedAt"]:[];return{record:z,values:L,omit:H}},[k,A,N,D,n,p,u,h,g,x,m]),F=l(k.kind==="ready"&&O?{fields:k.value.columns,values:O,objects:y,omit:I,editing:n}:void 0),Q=F.valid;return(0,ur.useEffect)(()=>{let z=`spacepress-fields:${e}/${o}`;return E(Q),Q||(v(z),R(z)),()=>{_(z),S(z),E(!0)}},[Q,e,o,E,v,_,R,S]),P?(0,Bs.jsx)(Zd.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:k.kind!=="ready"?(0,Bs.jsx)(d,{state:k}):(0,Bs.jsx)(s,{fields:k.value.columns,editing:n,values:O??{},objects:y,jsonDrafts:F,omit:I,onChange:(z,L)=>{let H=b(k.value,{[z]:L});U("postType",t,o,{...H,...H.meta?{meta:{...x(m(D??{}).meta??{}),...m(H.meta??{})}}:{}})}})}):null}var ur,h3,Zd,xc,y_,Bs,cK,b3=a(()=>{"use strict";ur=c(M(),1),h3=c(p0(),1),Zd=c(Fi(),1),xc=c(je(),1),y_=c(eo(),1),Bs=c(C(),1);cK=(0,ur.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,Bs.jsx)(aK,{...o,collection:n,schemaMod:e})}}});(0,h3.registerPlugin)("spacepress-admin-content-fields",{render:sK})});import{unlock as lK}from"@spacepress-admin/admin-toolkit";var x3,y3=a(()=>{"use strict";x3=c(ih(),1);(0,x3.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=lK(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});function dK(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor");for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),n.append(i)}return n}function dh(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function _3(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return dK(e,o);if(!v3.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=dh(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=_3(e,s);l&&r.append(l)}return r}function S3(e){return Array.from(e.attributes).filter(({name:t})=>pK.test(t))}function uK(e,t){let o=e.ownerDocument,n=o.createElement("div");n.append(...[1,2,3].map(()=>o.createElement("sp-probe"))),o.body.append(n);let r=()=>Array.from(n.children,l=>{let d=o.defaultView.getComputedStyle(l);return[d.margin,d.padding,d.borderWidth,d.width,d.gridColumn,d.flex].join()}).join(),i=r();n.className=t;let s=r()!==i;return n.remove(),s}function w3(e,t,o=!0){let n=new Set,r=new Map;for(let d of t)for(let{name:p,value:u}of S3(d))p==="class"?d.classList.forEach(f=>{(d===t.at(-1)||!uK(d,f))&&n.add(f)}):p.startsWith("data-")&&!e.hasAttribute(p)&&r.set(p,u);let i=Array.from(n).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,p)=>e.setAttribute(p,d)),o&&(e.dataset.spPlaced="");let l=new MutationObserver(s);return l.observe(e,{attributeFilter:["class"]}),()=>{l.disconnect(),e.classList.remove(...i),r.forEach((d,p)=>e.removeAttribute(p)),delete e.dataset.spPlaced}}function w_(e,t){let o=[];for(let n=e.parentElement;n&&n!==t;n=n.parentElement)o.unshift(n);return o}function v_(e,t,o){let n=null,r;function i(){if(n?.isConnected)return;let l=e.querySelector(t);l&&(r?.(),n=l,r=o(l))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function R3(e){let t=e.createElement("div");t.style.minWidth="0";let o=e.createElement("canvas");return o.style.cssText="display:block;max-width:100%;height:0",t.append(o),t}function fK(e,t,o){let n=e.createElement("template");n.innerHTML=t;let r=n.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=R3(e),l=new Set;for(let p=r[0].parentElement;p;p=p.parentElement)l.add(p);function d(p,u){for(let f of Array.from(p.childNodes))if(f===r[0])u.append(s);else if(l.has(f)){let h=f,g=e.createElement(v3.has(h.localName)?h.localName:"div");for(let{name:b,value:w}of S3(h))g.setAttribute(b,w);u.append(g),d(h,g)}else if(!o){let h=_3(e,f);h&&u.append(h)}}return d(n.content,i),{root:i,page:s}}function mK(e,t,o,n){let r=e.ownerDocument,i=r.defaultView,s=fK(r,t,o);if(!i||!s)return;let{root:l,page:d}=s,p=[d],u=l.querySelectorAll("h1[data-sp-title]"),f=u.length===1?u[0]:null,h=R3(r);f?f.replaceWith(h):d.before(h),p.push(h);let g=w_(h,l),b=w_(d,l),w=[];if(n)for(let S of l.querySelectorAll("[data-sp-image-field]")){let k=S.dataset.spImageField;if(!k||!Object.hasOwn(n.fields,k))continue;let A=r.createElement("span");A.style.display="contents",S.replaceWith(A),w.push({target:A,field:k,kind:n.fields[k],original:{src:S.getAttribute("src"),alt:S.getAttribute("alt")??"",className:S.className}}),p.push(A)}let m=new Set([l]);for(let S of p){m.add(S);for(let k of w_(S,l))m.add(k)}for(let S of m)if(!p.includes(S))for(let k of Array.from(S.children))m.has(k)||k.setAttribute("inert",""),k!==d&&k.setAttribute(k.contains(d)?"data-sp-wrapper":"data-sp-part","");e.prepend(l);let x=new Map;function y(){for(let[S,k]of x)S.style.setProperty("--sp-width","max-content"),k.firstElementChild.style.width=S.getBoundingClientRect().width+"px";for(let[S,k]of x)S.style.setProperty("--sp-width",k.getBoundingClientRect().width+"px");for(let[S,k]of x)k.style.height=S.offsetHeight+"px";for(let[S,k]of x){let A=i.getComputedStyle(k);for(let P of __)S.style.setProperty("--sp-"+P,A.getPropertyValue(P));let N=k.getBoundingClientRect(),D=S.getBoundingClientRect(),U=P=>parseFloat(S.style.getPropertyValue(P))||0;S.style.setProperty("--sp-x",U("--sp-x")+N.left-D.left+"px"),S.style.setProperty("--sp-y",U("--sp-y")+N.top-D.top+"px")}}let E=i.ResizeObserver?new i.ResizeObserver(y):void 0;for(let S of[e,...m,...l.querySelectorAll("[data-sp-part]")])E?.observe(S);let v=i.matchMedia?.("(prefers-color-scheme: dark)");v?.addEventListener("change",y);function _(S,k,A){let N=w3(S,A);return x.set(S,k),E?.observe(S),y(),()=>{x.delete(S),E?.unobserve(S);for(let D of["x","y","width",...__])S.style.removeProperty("--sp-"+D);N()}}let R=[v_(e,".is-root-container",S=>_(S,d,b)),v_(e,".editor-visual-editor__post-title-wrapper",S=>_(S,h,g))];return f&&R.push(v_(e,".editor-visual-editor__post-title-wrapper > h1",S=>w3(S,[f],!1))),n&&n.mount(w),()=>{R.forEach(S=>S()),E?.disconnect(),v?.removeEventListener("change",y),l.remove()}}function hK(e){let{documentElement:t,body:o,defaultView:n}=e,r=i=>{let s=n?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(o)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function ph(e,t,o,n=!1,r){let i=S_(e,o);return i?.render(t,n,r),i?.dispose}function S_(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(g,b=!1,w){i=()=>{n?.();let m=g?mK(e,g,b,w):void 0,x=hK(o);n=()=>{x(),m?.()}},r||i()}function l(){--r===0&&i?.()}let d=o.createElement("style");d.textContent=gK+`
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
	`,o.head.append(d);let p=t.map(g=>{let b=o.createElement("link");return b.rel="stylesheet",b.href=g,b.onload=b.onerror=l,o.head.append(b),b}),u=t.length>0&&!e.classList.contains("spacepress-app");u&&e.classList.add("spacepress-app");function f(){n?.(),d.remove(),u&&e.classList.remove("spacepress-app");for(let g of p)g.onload=g.onerror=null,g.remove()}function h(g,b){return g===e&&b.length===t.length&&b.every((w,m)=>w===t[m])}return{matches:h,render:s,dispose:f}}function uh(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var v3,pK,__,gK,fh=a(()=>{"use strict";v3=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));pK=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;__=["color","direction","font-family","font-size","font-style","font-weight","font-feature-settings","letter-spacing","line-height","list-style","overflow-wrap","text-align","text-transform","text-wrap","word-spacing"];gK=`
	:where([data-sp-placed]) {
		all: unset !important; display: flow-root !important; box-sizing: border-box !important;
		position: absolute !important; left: var(--sp-x, 0) !important; top: var(--sp-y, 0) !important;
		width: var(--sp-width, 100%) !important;
		transition: none !important; animation: none !important;
		${__.map(e=>e+": var(--sp-"+e+") !important;").join(" ")}
	}
	:where([data-sp-placed])::before, :where([data-sp-placed])::after { content: none !important }
	:where(body:has(> [data-sp-placed])) { position: relative }
	body[data-sp-focus] [data-sp-part] { display: none !important }
	body[data-sp-focus="deck"] [data-sp-wrapper] {
		display: block !important; width: 100% !important; max-width: none !important;
		margin: 0 !important; padding: 0 !important; border: 0 !important;
	}
`});function C_(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Jd(e){return C_(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function bK(e){return C_(e)?Jd({...Jd(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function E3({postType:e,postId:t,slot:o,interact:n}){let r=(0,bh.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:u,writable:f,loaded:h}=(0,bh.useSelect)(m=>{let x=m(mh.store),y=x.getEntityRecord("postType",e,t),E=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&C_(y.meta)?y.meta:void 0,_=E&&Object.hasOwn(E,i)?E[i]:v?.[i],R=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:R,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=h?s==="media"?bK(u):Jd(p):Jd(d),b=dh(g.src),w=b&&(0,hh.jsx)("img",{className:d.className,src:b,alt:g.alt??"",width:g.width,height:g.height});return!f||n?(0,R_.createPortal)(w,l):(0,hh.jsx)(x_,{allowedTypes:["image"],render:({open:m})=>(0,R_.createPortal)((0,hh.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:m,"aria-label":b?(0,gh.__)("Replace image","spacepress-admin"):(0,gh.__)("Add image","spacepress-admin"),children:w||(0,gh.__)("Add image","spacepress-admin")}),l),onSelect:m=>{let x=Array.isArray(m)?m[0]:m;if(!x||x.media_type!=="image"||!dh(x.url))return;let y=r.select(C3.store),E=r.select(mh.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||E.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=E.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:R}=Jd(x.media_details),S=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof R=="number"&&{height:R}};r.dispatch(mh.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:S}})}})}var R_,bh,mh,C3,gh,hh,k3=a(()=>{"use strict";R_=c(we(),1),bh=c(je(),1),mh=c(eo(),1),C3=c(Fi(),1),gh=c($e(),1);lh();fh();hh=c(C(),1)});var yc=Ye((a6e,T3)=>{"use strict";T3.exports=window.wp.blockEditor});import{speak as M3}from"@wordpress/a11y";function E_(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function P3(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!E_(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function xK({target:e,source:t,position:o,finish:n}){let r=(0,fn.useSelect)(fr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,fn.useDispatch)(fr.store),{setIsInserterOpened:p}=(0,fn.useDispatch)(xh.store),u=(0,fn.useSelect)(w=>P3(w(fr.store),e,t,o),[e,t,o]);if(!u)return null;function f(){let w=P3(r,e,t,o);w&&(n(),t?(l([t],r.getBlockRootClientId(t),w.root,w.index),d(t),M3((0,Ut.__)("Block moved.","spacepress-admin"))):p({rootClientId:w.root,insertionIndex:w.index}))}let h=()=>void s(u.root,u.marker),g=()=>void i(),b={before:t?(0,Ut.__)("Move before","spacepress-admin"):(0,Ut.__)("Insert before","spacepress-admin"),inside:t?(0,Ut.__)("Move inside","spacepress-admin"):(0,Ut.__)("Insert inside","spacepress-admin"),after:t?(0,Ut.__)("Move after","spacepress-admin"):(0,Ut.__)("Insert after","spacepress-admin")};return(0,Xt.jsx)(Ln.MenuItem,{icon:{before:Vw,inside:xv,after:Aw}[o],onFocus:h,onBlur:g,onMouseEnter:h,onMouseLeave:g,onClick:f,children:b[o]})}function I3({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,fn.useDispatch)(fr.store),i=(0,fn.useSelect)(d=>d(fr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,wc.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,Xt.jsxs)(Ln.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Ut.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Xt.jsx)(fr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function A3(){let[e,t]=(0,wc.useState)(null),[o,n]=(0,wc.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,fn.useDispatch)(fr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,fn.useDispatch)(xh.store),d=(0,fn.useSelect)(x=>x(xh.store).isInserterOpened(),[]),{target:p,parent:u,children:f,canMove:h,validSource:g}=(0,fn.useSelect)(x=>{let y=x(fr.store),E=y.getSelectedBlockClientId(),v=R=>y.getBlockEditingMode(R)!=="disabled",_=E&&v(E)?E:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(v),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&E_(y,_),validSource:!e||E_(y,e)}},[e,o]);(0,wc.useEffect)(()=>{g?e&&p&&p!==e&&n(!0):t(null)},[e,p,g]);function b(){i(),n(!1)}function w(){t(null),b()}function m(x){b(),r(x)}return(0,Xt.jsx)(Ln.DropdownMenu,{label:e?(0,Ut.__)("Place block","spacepress-admin"):(0,Ut.__)("Block placement","spacepress-admin"),text:e?(0,Ut.__)("Place","spacepress-admin"):void 0,icon:Wm,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,Xt.jsxs)(Xt.Fragment,{children:[p&&p!==e&&(0,Xt.jsxs)(Ln.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Xt.jsx)(xK,{target:p,source:e,position:x,finish:w},x)),!e&&h&&(0,Xt.jsx)(Ln.MenuItem,{icon:Wm,info:(0,Ut.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),M3((0,Ut.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Ut.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Xt.jsx)(Ln.MenuItem,{onClick:()=>{w(),r(e)},children:(0,Ut.__)("Cancel move","spacepress-admin")}),(0,Xt.jsxs)(Ln.MenuGroup,{label:(0,Ut.__)("Select","spacepress-admin"),children:[u&&(0,Xt.jsx)(I3,{id:u,choose:m}),f?.map((x,y)=>(0,Xt.jsx)(I3,{id:x,index:y,choose:m},x)),(0,Xt.jsx)(Ln.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Ut.__)("Open List View","spacepress-admin")})]})]})})}var wc,fr,Ln,fn,xh,Ut,Xt,D3=a(()=>{"use strict";wc=c(M(),1),fr=c(yc(),1),Ln=c(Tt(),1),fn=c(je(),1),xh=c(Fi(),1),Ut=c($e(),1);rt();Xt=c(C(),1)});var yh=Ye((p6e,O3)=>{"use strict";O3.exports=window.wp.blocks});function yK(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function N3({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,vc.useState)(null),[s,l]=(0,vc.useState)(null),d=(0,_c.useSelect)(wh.store),{selectBlock:p,duplicateBlocks:u,mergeBlocks:f}=(0,_c.useDispatch)(wh.store),{setIsListViewOpened:h}=(0,_c.useDispatch)(k_.store),{order:g,current:b,multiple:w,canDuplicate:m,listOpen:x}=(0,_c.useSelect)(v=>{let _=v(wh.store),R=_.getBlockOrder(),S=_.getSelectedBlockClientId(),A=[S&&_.getBlockHierarchyRootClientId(S),s,R[o??0],R[0]].find(D=>D!=null&&R.includes(D)),N=A&&_.getBlockName(A);return{order:R,current:A,multiple:_.hasMultiSelection(),canDuplicate:N&&_.getBlockEditingMode(A)==="default"&&(0,vh.hasBlockSupport)(N,"multiple",!0)&&_.canInsertBlockType(N,""),listOpen:v(k_.store).isListViewOpened()}},[s,o]),y=(r??t)&&!w;if((0,vc.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,vc.useLayoutEffect)(()=>{if(!y||!b)return;let v=e.ownerDocument,_=v.createElement("style"),R='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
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
			`),v.head.append(_),e.dataset.spFocus=t?"deck":"section";let S=k=>{if(k.defaultPrevented||k.isComposing||k.key!=="Backspace"&&k.key!=="Delete")return;let A=k.key==="Backspace",N=A?-1:1;if(!d.getAdjacentBlockClientId(b,N))return;let D=yK(v,A);if(!D||D!==b&&d.getBlockRootClientId(D)!==b)return;let U=D!==b&&d.getAdjacentBlockClientId(D,N);if(U&&A)return;k.preventDefault();let P=d.getBlockName(D);U&&P&&d.canRemoveBlock(D)&&d.canRemoveBlock(U)&&(0,vh.getBlockType)(P)?.merge&&f(D,U)};return e.addEventListener("keydown",S,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",S,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,f]),!b||g.length<2&&!y&&!t)return null;let E=g.indexOf(b);return(0,mn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:gv,label:t?(0,mr.__)("Focus slide","spacepress-admin"):(0,mr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,mn.jsxs)(mn.Fragment,{children:[(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Wl,label:t?(0,mr.__)("Previous slide","spacepress-admin"):(0,mr.__)("Previous section","spacepress-admin"),disabled:E===0,onClick:()=>void p(g[E-1],null)}),(0,mn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,mr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void h(!x),children:(0,mn.jsxs)("span",{"aria-live":"polite",children:[E+1," / ",g.length]})}),(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Gl,label:t?(0,mr.__)("Next slide","spacepress-admin"):(0,mr.__)("Next section","spacepress-admin"),disabled:E===g.length-1,onClick:()=>void p(g[E+1],null)}),n&&m&&(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Bv,label:t?(0,mr.__)("Duplicate slide","spacepress-admin"):(0,mr.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([b])})]})]})}var vc,wh,vh,_c,k_,mr,mn,L3=a(()=>{"use strict";vc=c(M(),1),wh=c(yc(),1),vh=c(yh(),1),_c=c(je(),1),k_=c(Fi(),1),mr=c($e(),1);rt();kt();mn=c(C(),1)});function V3(e,t,o,n){let[r,i]=(0,zs.useState)("design"),[s,l]=(0,zs.useState)(!1);(0,zs.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=t==="sp_tsx_page",p=d?"content":s?"interact":r;function u(f){f!=="interact"&&i(f),l(f==="interact")}return(0,zs.useLayoutEffect)(()=>{if(!e||n)return;e.dataset.spEditorMode=p;let f=d?e.ownerDocument.createElement("style"):null;return f&&(f.textContent=`
				.editor-visual-editor__post-title-wrapper { display: none !important; }
				body.editor-styles-wrapper .is-root-container,
				body.editor-styles-wrapper .is-root-container > .sp-inline-block {
					max-width: none !important;
					padding: 0;
					margin: 0;
				}
			`,e.ownerDocument.head.append(f)),()=>{f?.remove(),delete e.dataset.spEditorMode}},[e,n,p,d]),{mode:p,fixed:d,choose:u,exit:()=>l(!1)}}function F3({mode:e,choose:t}){let o={content:{icon:e1,title:(0,$r.__)("Content","spacepress-admin"),info:(0,$r.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:_i,title:(0,$r.__)("Design","spacepress-admin"),info:(0,$r.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:Fv,title:(0,$r.__)("Interact","spacepress-admin"),info:(0,$r.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Sc.jsx)(Bi.DropdownMenu,{label:(0,$r.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:ys,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,Sc.jsx)(Bi.MenuGroup,{children:["content","design","interact"].map(r=>(0,Sc.jsx)(Bi.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function H3({body:e,exit:t}){return(0,zs.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,Sc.jsx)("div",{className:"spacepress-interact-exit",children:(0,Sc.jsx)(Bi.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,$r.__)("Back to editing","spacepress-admin")})})}var zs,Bi,$r,Sc,T_=a(()=>{"use strict";zs=c(M(),1),Bi=c(Tt(),1),$r=c($e(),1);rt();Sc=c(C(),1)});function P_(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function U3(e,t){return t.isValid&&P_(e,t.clientId)&&(0,To.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>U3(e,o))}function B3(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>P_(e,i)))return{};let n=new Set(t.filter(i=>(0,To.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,To.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&U3(e,s)&&e.getBlockParents(i).every(l=>P_(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function z3(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,To.createBlock)(e,n)}function W3(e){let[t,o]=(0,js.useState)(!1),[n]=(0,js.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Ft.jsxs)(Ft.Fragment,{children:[(0,Ft.jsx)(at,{variant:"minimal",tone:"neutral",icon:ja,label:(0,qr.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Ft.jsx)(wK,{names:n,...e,close:()=>o(!1)})]}):null}function wK({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,js.useState)(""),[s,l]=(0,js.useState)(),d=(0,Qd.useSelect)(Rc.store),{insertBlocks:p}=(0,Qd.useDispatch)(Rc.store),u=(0,Qd.useSelect)(m=>B3(m(Rc.store),e),[e]),f=Object.entries(u).flatMap(([m,x])=>{let y=(0,To.getBlockType)(m);if(!y)return[];let E=x&&(To.getBlockLabel??To.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,E].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:m,title:v,label:E,block:x}]:[]}),h=f.find(m=>m.name===s)??f[0],g=(0,js.useMemo)(()=>h&&z3(h.name,h.block),[h?.name,h?.block]),b=(0,j3.useRefEffect)(m=>uh(m,".block-editor-block-preview__content iframe",x=>ph(x,t,o,!0)),[t,o]);function w(){let m=B3(d,e);if(!h||!Object.hasOwn(m,h.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),E=z3(h.name,m[h.name]);n(),p([(0,To.cloneSanitizedBlock)(E)],x,y,!0,null)}return(0,Ft.jsx)(Cc.Modal,{title:(0,qr.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Ft.jsxs)("div",{className:"spacepress-components",children:[(0,Ft.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Ft.jsx)(Cc.SearchControl,{label:(0,qr.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Ft.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:m,title:x,label:y})=>(0,Ft.jsxs)("button",{type:"button","aria-pressed":h.name===m,onClick:()=>l(m),children:[x,y&&y!==x&&(0,Ft.jsx)("span",{children:y})]},m))})]}),g?(0,Ft.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Ft.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Ft.jsx)(Rc.BlockPreview,{blocks:g},h.name)}),(0,Ft.jsx)(Cc.Button,{variant:"primary",onClick:w,children:(0,qr.sprintf)((0,qr.__)("Insert %s","spacepress-admin"),h.title)})]}):(0,Ft.jsx)("p",{role:"status",children:r?(0,qr.__)("No matching components.","spacepress-admin"):(0,qr.__)("No components can be inserted here.","spacepress-admin")})]})})}var js,Rc,To,j3,Cc,Qd,qr,Ft,G3=a(()=>{"use strict";js=c(M(),1),Rc=c(yc(),1),To=c(yh(),1),j3=c(gs(),1);fh();Cc=c(Tt(),1),Qd=c(je(),1),qr=c($e(),1);rt();kt();Ft=c(C(),1)});import{unlock as vK}from"@spacepress-admin/admin-toolkit";function q3({postId:e,current:t}){return(0,Vn.jsx)(hr.DropdownMenu,{icon:rv,label:(0,gr.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,Vn.jsx)(hr.MenuGroup,{label:(0,gr.sprintf)((0,gr.__)("Current build %s","spacepress-admin"),t),children:(0,Vn.jsx)(_K,{postId:e,onClose:o})})})}function _K({postId:e,onClose:t}){let[o,n]=(0,ep.useState)(null),[r,i]=(0,ep.useState)(!1),s=(0,_h.useSelect)(d=>{let p=d(I_.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=vK((0,_h.useDispatch)(I_.store));return(0,ep.useEffect)(()=>{let d=new AbortController;return(0,$3.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,Vn.jsx)(hr.MenuItem,{disabled:!0,children:(0,gr.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,Vn.jsx)(Vn.Fragment,{children:o.map(d=>(0,Vn.jsx)(hr.MenuItem,{disabled:s,info:d.versionId?(0,gr.sprintf)((0,gr.__)("Build %s","spacepress-admin"),d.versionId):(0,gr.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,Vn.jsx)(hr.MenuItem,{disabled:!0,children:(0,gr.__)("No saved revisions yet.","spacepress-admin")}):(0,Vn.jsx)(hr.Spinner,{})}var ep,$3,hr,_h,I_,gr,Vn,Y3=a(()=>{"use strict";ep=c(M(),1),$3=c(Oc(),1),hr=c(Tt(),1),_h=c(je(),1),I_=c(Fi(),1),gr=c($e(),1);rt();Vn=c(C(),1)});import{errorMessage as SK}from"@spacepress-admin/admin-toolkit";function X3({postId:e,postType:t}){let[o,n]=(0,Us.useState)(!1);return t!=="page"?null:(0,Wt.jsxs)(Wt.Fragment,{children:[(0,Wt.jsx)(at,{variant:"minimal",tone:"neutral",icon:cv,label:(0,gn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Wt.jsx)(RK,{postId:e,close:()=>n(!1)},e)]})}function RK({postId:e,close:t}){let[o,n]=(0,Us.useState)(""),[r,i]=(0,Us.useState)(""),[s,l]=(0,Us.useState)(!1),[d,p]=(0,Us.useState)(""),[u,f]=(0,Us.useState)("");async function h(){if(!(s||!o.trim())){l(!0),p("");try{let g=await(0,K3.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});f(g.edit)}catch(g){p(SK(g,(0,gn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,Wt.jsx)(br.Modal,{title:u?(0,gn.__)("Draft created","spacepress-admin"):(0,gn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,Wt.jsxs)(Wt.Fragment,{children:[(0,Wt.jsx)("p",{children:(0,gn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Wt.jsx)(br.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,gn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Wt.jsxs)("form",{onSubmit:g=>{g.preventDefault(),h()},children:[(0,Wt.jsx)("p",{children:(0,gn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Wt.jsx)(br.Notice,{status:"error",isDismissible:!1,children:d}),(0,Wt.jsx)(br.TextControl,{label:(0,gn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Wt.jsx)(br.TextControl,{label:(0,gn.__)("Slug","spacepress-admin"),disabled:s,help:(0,gn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Wt.jsx)(br.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,gn.__)("Create draft","spacepress-admin")})]})})}var Us,K3,br,gn,Wt,Z3=a(()=>{"use strict";Us=c(M(),1),K3=c(Oc(),1),br=c(Tt(),1);rt();gn=c($e(),1);kt();Wt=c(C(),1)});function tV(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function J3(e,t){return tV(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function oV(e,t,o){let n=(0,Ec.useSelect)(P=>P(Re).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,Zt.useState)(null),[l,d]=(0,Zt.useState)(null),[p,u]=(0,Zt.useState)(!0),[f,h]=(0,Zt.useState)(null),g=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:w}=(0,Ec.useSelect)(P=>{let O=g&&P(eV.store).getEntityRecord("postType",e,t);return{status:O&&"status"in O?O.status:void 0,slug:O&&"slug"in O?O.slug:void 0}},[g,e,t]),m=g&&f?.postId===t&&f.postType===e?f:null,x=(0,Zt.useMemo)(()=>m?.styles.length?m.styles:r?.styles??CK,[m,r]);(0,Zt.useEffect)(()=>{if(!g)return;let P=new AbortController;return(0,Q3.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:P.signal}).then(O=>{P.signal.aborted||h(O)}).catch(()=>{P.signal.aborted||h({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>P.abort()},[t,e,g,b,w]);let y=(0,Zt.useRef)(null),E=(0,Ec.useSelect)(P=>{if(r?.block==null||y.current===r)return null;let O=P(Ch.store);return O.getCurrentPostType()!==e||String(O.getCurrentPostId())!==t?null:P(M_.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:v}=(0,Ec.useDispatch)(M_.store),[_,R]=(0,Zt.useState)([]),S=(0,Zt.useRef)(void 0);(0,Zt.useLayoutEffect)(()=>{if(R([]),!i||!p||!m&&!r){S.current?.dispose(),S.current=void 0;return}S.current?.matches(i,x)||(S.current?.dispose(),S.current=S_(i,x)),S.current?.render(m?.layout,!1,m?.imageFields?{fields:m.imageFields,mount:R}:void 0)},[i,r,m,p,x]);let k=(0,Zt.useRef)(null),A=(0,Zt.useRef)(null),N=(0,Sh.useRefEffect)(P=>()=>{S.current?.dispose(),S.current=void 0;let I=Array.from(P.querySelectorAll(".is-root-container > [data-block]")).findIndex(F=>F.matches(".is-selected, .has-child-selected"));A.current=I<0?null:I},[]),D=(0,Sh.useRefEffect)(P=>{if(!(!m&&!r))return uh(P,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',O=>{let I=p?ph(O,m?.layout,x):void 0,F=A.current??r?.block??null;k.current=F;let Q=F===null?void 0:J3(O,F);return()=>{Q?.(),I?.()}})},[p,r,m,x]),U=(0,Sh.useRefEffect)(P=>{let O=k.current;if(O!=null)return k.current=null,J3(P,O);if(r?.block==null||y.current===r)return;let I=()=>{y.current=r};return tV(P,()=>m&&E?P.querySelector('[data-block="'+E+'"]'):null,F=>{F.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),I(),E&&v(E,null)},I)},[r,m,E,v]);return{page:r,site:m,pageStyles:x,images:_,body:i,setBody:s,deck:l===r,styleRef:N,focusRef:U,revisionsRef:D,styled:p,setStyled:u}}function nV({page:e,site:t,pageStyles:o,styled:n,setStyled:r,body:i,deck:s,canvas:l,children:d}){function p(){if(Dn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Ds()??"/")}}return(0,ho.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,Rh.__)("Page editing","spacepress-admin"),children:[e?(0,ho.jsx)(at,{variant:"minimal",tone:"neutral",icon:Vl,label:(0,Rh.__)("Back to page","spacepress-admin"),onClick:p}):d,i&&!l.fixed&&(0,ho.jsx)(F3,{...l}),t?.layout||o.length?(0,ho.jsx)(at,{variant:"minimal",tone:"neutral",icon:Ka,label:(0,Rh.__)("Use page styles","spacepress-admin"),"aria-pressed":n,onClick:()=>r(!n)}):null,e&&i&&!l.fixed&&(0,ho.jsx)(N3,{body:i,deck:s,initial:e.block,design:l.mode==="design"},e.postId),l.mode==="design"&&(0,ho.jsxs)(ho.Fragment,{children:[i&&(0,ho.jsx)(W3,{layout:t?.layout,styles:o}),(0,ho.jsx)(A3,{})]}),t?.canCopyPage&&(0,ho.jsx)(X3,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,ho.jsx)(q3,{postId:t.postId,current:t.versionId},t.postId),e?.history&&(0,ho.jsx)(Ch.PostLastRevision,{})]})}var Zt,Q3,Ch,M_,Ec,eV,Sh,Rh,ho,CK,rV=a(()=>{"use strict";Zt=c(M(),1),Q3=c(Oc(),1);fh();D3();L3();T_();G3();Y3();Z3();kt();rt();Ch=c(Fi(),1),M_=c(yc(),1),Ec=c(je(),1),eV=c(eo(),1),Sh=c(gs(),1),Rh=c($e(),1);Bo();Ur();qd();ho=c(C(),1);CK=[]});var iV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='4014053339']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","4014053339"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
  width: 100%;
  height: 100%;
  position: relative;
}

.spacepress-admin-site-editor[data-fixed-page] .editor-document-tools__inserter-toggle {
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
`)),document.head.appendChild(e)}});import{useNavigate as EK,privateApis as kK}from"@wordpress/route";import{unlock as TK,useRouter as PK}from"@spacepress-admin/admin-toolkit";function sV(e,t,o){let n=EK(),r=PK(),i=IK(),s=(0,zi.useRef)(t?null:e??null);(0,zi.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,zi.useCallback)(u=>{n({to:o(u.postType,u.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,zi.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var zi,IK,aV=a(()=>{"use strict";zi=c(M(),1),{useCanGoBack:IK}=TK(kK)});var lV=Ye((W6e,cV)=>{"use strict";cV.exports=window.wp.preferences});function MK(){let e=(0,pV.useSelect)(t=>t(uV.store).get("core","showIconLabels"),[]);(0,dV.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var dV,pV,uV,fV,mV=a(()=>{"use strict";dV=c(M(),1),pV=c(je(),1),uV=c(lV(),1);fV=MK});import{useNavigate as AK}from"@wordpress/route";function bV(e,t,o){let n=AK(),r=(0,Eh.useRef)(null),i=(0,gV.useSelect)(s=>{let l=s(hV.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Eh.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Eh,gV,hV,xV=a(()=>{"use strict";Eh=c(M(),1),gV=c(je(),1),hV=c(eo(),1)});import{useNavigate as DK,useLinkProps as OK}from"@wordpress/route";import{unlock as NK,SiteIconBackButton as LK}from"@spacepress-admin/admin-toolkit";function yV(){let{permalink:e,label:t}=(0,tp.useSelect)(n=>{let r=n(Yr.store),i=r.getCurrentPostType(),s=i?n(wV.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,bt.jsx)(Yr.PluginMoreMenuItem,{icon:fv,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,kc.__)("View post","spacepress-admin")}):null}function zK({to:e}){let t=th(),o=(0,ji.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,hn.useEffect)(()=>{if(t)return a_(!0),()=>a_(!1)},[t]),t?.compact?(0,bt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,kc.__)("Dashboard","spacepress-admin"),children:[(0,bt.jsx)(at,{variant:"minimal",tone:"neutral",icon:Vl,label:(0,kc.__)("Go back","spacepress-admin"),onClick:()=>Kd("admin")}),(0,bt.jsx)(Yr.PluginMoreMenuItem,{icon:pd,onClick:()=>Kd("palette"),children:(0,kc.__)("Search","spacepress-admin")}),o&&(0,bt.jsx)(yV,{})]}):(0,bt.jsxs)(bt.Fragment,{children:[!t&&(0,bt.jsx)(LK,{to:e}),o&&(0,bt.jsx)(yV,{})]})}function jK(e,t,o){return e==="sp_tsx_page"?"/":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function UK({settings:e,postType:t,postId:o,isPreview:n=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,o);fV(),bV(t,o,i);let l=DK(),d=(0,hn.useRef)(),p=(0,ji.useRefEffect)(I=>{I.inert=!0;function F(){r!==null&&l({to:s})}return I.parentElement?.addEventListener("click",F),()=>{I.parentElement?.removeEventListener("click",F),I.inert=!1}},[l,s,r]),{page:u,site:f,pageStyles:h,images:g,body:b,setBody:w,deck:m,styleRef:x,focusRef:y,revisionsRef:E,styled:v,setStyled:_}=oV(t,o,n),R=V3(b,t,o,n),S=(0,ji.useMergeRefs)([x,y,n?p:null,d,w]),k=(0,hn.useRef)(null),A=OK({to:s}),N=(0,ji.usePrevious)(n)??n;(0,hn.useEffect)(()=>{n!==N&&(n?k.current?.focus():d.current?.focus())},[n,N]);let D=sV({postType:t,postId:o},n,i),U=(0,tp.useSelect)(I=>I(Yr.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:P}=(0,tp.useDispatch)(Yr.store);(0,hn.useLayoutEffect)(()=>{U&&P("post-only")},[U,P]);let O=(0,hn.useMemo)(()=>({...e,...D,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:R.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:R.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:R.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:n||R.mode==="interact"}),[e,n,D,R.mode]);return!t||!o?null:(0,bt.jsxs)("div",{ref:E,className:"spacepress-admin-site-editor","data-fixed-page":R.fixed||void 0,children:[(0,bt.jsxs)(VK,{postType:t,postId:o,settings:O,styles:e.styles,forceDisableBlockTools:n,contentRef:S,iframeProps:{tabIndex:n?-1:0},children:[!n&&(0,bt.jsx)(HK,{children:(0,bt.jsx)(nV,{canvas:R,page:u,site:f,pageStyles:h,body:b,deck:m,styled:v,setStyled:_,children:(0,bt.jsx)(zK,{to:jK(t,o,s)})})}),f&&g.map((I,F)=>(0,bt.jsx)(E3,{postId:o,postType:t,slot:I,interact:R.mode==="interact"},o+":"+F)),(0,bt.jsx)(BK,{})]}),R.mode==="interact"&&(0,bt.jsx)(H3,{body:b,exit:R.exit}),(0,bt.jsx)(FK,{isActive:!n}),n&&r!==null&&(0,bt.jsx)("a",{...A,className:X("spacepress-admin-site-editor__hyperlink",A.className),"aria-label":(0,kc.__)("Edit","spacepress-admin"),ref:k})]})}var hn,wV,tp,Yr,kc,ji,bt,VK,FK,HK,BK,WK,vV,_V=a(()=>{"use strict";ye();kt();rt();c_();hn=c(M(),1),wV=c(eo(),1),tp=c(je(),1),Yr=c(Fi(),1),kc=c($e(),1),ji=c(gs(),1);lh();b3();y3();k3();rV();T_();iV();aV();mV();xV();bt=c(C(),1),{Editor:VK,FullscreenMode:FK,BackButton:HK,PreferencesModal:BK}=NK(Yr.privateApis);WK=(0,hn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,bt.jsx)(UK,{...r,entityEditorPath:o})}return{default:t(e(n))}}),vV=WK});function op({children:e}){return(0,SV.jsx)(go,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var SV,A_=a(()=>{"use strict";Ii();SV=c(C(),1)});import{unlock as GK}from"@spacepress-admin/admin-toolkit";function qK({settings:e,template:t,postType:o,postId:n}){let r=(0,kh.useRef)(null);return(0,Kr.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Kr.jsx)(xr.BlockContextProvider,{value:{postId:n,postType:o},children:(0,Kr.jsx)($K,{value:t,settings:e,children:(0,Kr.jsx)(xr.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Kr.jsxs)(RV.Disabled,{children:[(0,Kr.jsx)(xr.__unstableEditorStyles,{styles:e.styles}),(0,Kr.jsx)(xr.BlockList,{renderAppender:!1})]})})})})})}var kh,RV,xr,Kr,$K,YK,CV,EV=a(()=>{"use strict";kh=c(M(),1),RV=c(Tt(),1),xr=c(yc(),1);lh();Kr=c(C(),1),{ExperimentalBlockEditorProvider:$K}=GK(xr.privateApis);YK=(0,kh.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(qK))}}),CV=YK});function D_({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,TV.jsx)("iframe",{src:t.toString(),title:(0,kV.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var kV,TV,PV=a(()=>{"use strict";kV=c($e(),1),TV=c(C(),1)});var MV=Ye((bDe,IV)=>{"use strict";IV.exports=window.wp.blockSerializationDefaultParser});function KK(e){let t=(0,Xr.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,Xr.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,Xr.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,Xr.createBlock)("core/html",{content:e})]}function AV(e,t,o){if(!ip(e))return;let n=(0,Th.select)(O_.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,Xr.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?KK(s.originalContent):[s]);(0,Th.dispatch)(O_.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Xr,O_,Th,DV=a(()=>{"use strict";Xr=c(yh(),1),O_=c(eo(),1),Th=c(je(),1);Vh()});import{unlock as XK}from"@spacepress-admin/admin-toolkit";function*NV(e){for(let t of e)yield t,t.innerBlocks&&(yield*NV(t.innerBlocks))}function N_(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function OV(e){return e?LV((0,L_.parse)(e)):void 0}async function LV(e){let t=[];for(let o of NV(e))if(o.blockName==="core/navigation"){t.push((0,Po.resolveSelect)(Io.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Po.resolveSelect)(Io.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Po.resolveSelect)(Io.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Po.resolveSelect)(Io.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>OV(N_(r)))):t.push(XK((0,Po.resolveSelect)(Io.store)).getNavigationFallbackId().then(r=>(0,Po.resolveSelect)(Io.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>OV(N_(i)))))}else o.blockName==="core/page-list"&&t.push((0,Po.resolveSelect)(Io.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function ZK(e){if(e)return Promise.allSettled([(0,Po.resolveSelect)(Io.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Po.resolveSelect)(Io.store).getEntityRecord("root","globalStyles",e)])}async function np(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:o}=e;try{let{editorPost:n,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(n(t,o))}catch(n){throw new Tc("Could not load editor assets",{cause:n})}await Promise.allSettled([(0,Po.resolveSelect)(Io.store).getEntityRecord("postType",t,o).then(n=>{let r=N_(n),i=r?(0,L_.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&AV(t,o,r),LV(i)}),(0,Po.resolveSelect)(Io.store).canUser("update",{kind:"root",name:"site"}),(0,Po.resolveSelect)(Io.store).__experimentalGetCurrentGlobalStylesId().then(ZK),(0,Po.resolveSelect)(Io.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Po,Io,L_,Tc,V_=a(()=>{"use strict";Po=c(je(),1),Io=c(eo(),1),L_=c(MV(),1);DV();Tc=class extends Error{}});var HV={};xt(HV,{default:()=>FV});import{privateApis as JK}from"@wordpress/route";import{unlock as QK}from"@spacepress-admin/admin-toolkit";function tX(e){return"url"in e?(0,Ws.jsx)(D_,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Ws.jsx)(CV,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Ws.jsx)(vV,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function FV({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=eX({from:e})??{},[n,r]=(0,rp.useState)(),[i,s]=(0,rp.useState)({isLoaded:!1,template:[]});if((0,rp.useEffect)(()=>{let p=!1;return t&&oX(t,o).then(u=>{p||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof Tc){p||r(u);return}p||s({isLoaded:!0,template:void 0})}),()=>{p=!0}},[t,o]),n)throw n;if(!t)return null;let{component:l=tX,...d}=t;return i.isLoaded?(0,Ws.jsx)(l,{...d,template:i.template??[]}):(0,Ws.jsx)(op,{children:(0,Ws.jsx)(VV.ProgressBar,{})})}var rp,VV,Ws,eX,oX,BV=a(()=>{"use strict";rp=c(we(),1),VV=c(Tt(),1);_V();A_();EV();PV();V_();Ws=c(C(),1),{useLoaderData:eX}=QK(JK);oX=async(e,t)=>{try{await(t??np(e))}catch(n){if(!t||!(n instanceof Tc))throw n;await np(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var iF=c(K_(),1),sF=c(Oc(),1);var eS=c(eo(),1),tS=c(je(),1),oS=c(Lh(),1);Vh();var nS=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,tS.select)(eS.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&ip(p));return t(l?{...e,path:(0,oS.addQueryArgs)(o,{_embed:"author"})}:e)};var Ah=c(M(),1),Uo=c(je(),1),m7e=c(qs(),1);import{privateApis as MX}from"@wordpress/route";import{unlock as AX}from"@spacepress-admin/admin-toolkit";var G_=c(M(),1),XV=c(qs(),1);ye();var ZV=c($e(),1),j_=c(je(),1),U_=c(eo(),1);import{privateApis as hX}from"@wordpress/route";import{Page as bX,useColorPreference as xX,unlock as yX}from"@spacepress-admin/admin-toolkit";ye();var St=c(M(),1);kt();var Ph=c(qs(),1);rt();var yr=c(Tt(),1),jV=c(eo(),1),Pc=c($e(),1),Ih=c(gs(),1),UV=c(kg(),1),Fn=c(je(),1),Mh=c(Tg(),1),WV=c(p0(),1);import{NavigableRegion as nX,useColorPreference as rX,Page as iX,unlock as sX,EntityValidityProvider as aX,formatDocumentTitle as zV,useRouterState as H_,useSiteName as cX}from"@spacepress-admin/admin-toolkit";import{speak as lX}from"@wordpress/a11y";import{privateApis as dX}from"@wordpress/route";var Ns=c(M(),1);Ii();var Li=c($e(),1),r_=c(je(),1);rt();Bo();ye();kt();var j8=c(Tt(),1);rt();var A8=c(M(),1),D8=c(Tt(),1),O8=c(C(),1);import{privateApis as Lq}from"@wordpress/route";import{unlock as Vq}from"@spacepress-admin/admin-toolkit";var{createLink:Fq}=Vq(Lq);function Hq(e,t){return(0,O8.jsx)(D8.__experimentalItem,{as:"a",ref:t,...e})}var Bq=(0,A8.forwardRef)(Hq),zq=Fq(Bq),zg=zq;var H8=c(M(),1);kt();Ii();var Ug=c(Tt(),1),B8=c($e(),1);rt();kt();var N8=c(C(),1);function N0({badge:e}){return e==null||e===""?null:(0,N8.jsx)(B1,{children:String(e)})}var z8=c(se(),1);rt();var jg={home:Ua,dashboard:Ua,page:Wa,pages:Wa,post:Ja,verse:Ja,book:qa,docs:qa,postContent:qa,postList:og,list:og,listView:Hm,table:md,database:md,grid:ja,image:ws,media:ws,brush:_i,calendar:zw,design:_i,settings:Nr,cog:Nr,gear:Nr,clock:pg,location:zm,star:ag,person:Qm,mail:Em,people:Ri,pin:Lv,users:Ri,plugins:$a,postAuthor:Qm,comment:Dr,comments:Dr,commentContent:Dr,envelope:Em,store:vs,commerce:vs,cart:vs,products:vs,globe:Or,globals:Or,shield:Ya,starEmpty:ag,identity:Ya,lock:Pv,mapMarker:zm,key:Rv,tool:Ci,tools:Ci,chartBar:Si,analytics:Si,layout:Ev,box:Hw,archive:Ll,bell:Bl,tag:Jv,time:pg,category:dm,code:Sm,file:Pm,wordpress:vd,styles:Ka,navigation:Gm,payment:Ga,paragraph:qm,"admin-home":Ua,"admin-page":Wa,"admin-post":Ja,"admin-media":ws,"admin-comments":Dr,"admin-appearance":_i,"admin-plugins":$a,"admin-users":Ri,"admin-tools":Ci,"admin-settings":Nr,"admin-generic":Nr,"admin-site":Or,"admin-site-alt3":Or,"admin-network":Or,"admin-customizer":Ka,"admin-links":Gm,"book-alt":qa,"chart-bar":Si,"chart-area":Si,"chart-line":Si,"chart-pie":Si,"editor-code":Sm,"editor-table":md,"grid-view":ja,"list-view":Hm,"media-document":Pm,"media-archive":Ll,"shield-alt":Ya,"wordpress-alt":vd,groups:Ri,networking:Or,"products-alt":vs,money:Ga,"money-alt":Ga,art:_i,category_icon:dm};function L8(e){let t=e.trim();if(t){if(Object.hasOwn(jg,t))return jg[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(jg,o))return jg[o]}}}var jq={dashboard:Ua,settings:Nr,"settings-general":Nr,"settings-users":Ri,"settings-reading":qm,"settings-discussion":Dr,"settings-plugins":$a,"settings-tools":Ci,"settings-deployments":Ll,"settings-experiments":Ci,page:Wa,post:Ja,plugins:$a,attachment:ws,media:ws,comment:Dr,comments:Dr,globals:Or,tools:Ci,users:Ri,"users-identity":Ya,classic:vd,finance:Ga};function V8(e){for(let[t,o]of Object.entries(jq))e(t,{icon:o})}var lr=c(C(),1);function F8(e){return(0,H8.isValidElement)(e)&&(e.type===z8.SVG||e.type==="svg")}function L0(e){if(F8(e))return(0,lr.jsx)(et,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,lr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=L8(e);if(F8(t))return(0,lr.jsx)(et,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,lr.jsx)(Ug.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function Wg(){return(0,lr.jsx)(et,{icon:(0,B8.isRTL)()?Xw:Qw})}function Mi({icon:e,badge:t,trailing:o,children:n}){return(0,lr.jsxs)(go,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[L0(e),(0,lr.jsx)(Ug.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,lr.jsx)(N0,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var cc=c(C(),1);function jd({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,cc.jsx)(Mi,{icon:t,badge:n,children:o});return s?(0,cc.jsxs)(j8.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:X("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,cc.jsx)(et,{icon:Nw,size:20})]}):(0,cc.jsx)(zg,{to:r,className:X("spacepress-admin-sidebar-navigation-item",e),children:l})}ye();var U8=c(Tt(),1);var Gg=c(C(),1);function V0({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Gg.jsx)(U8.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Gg.jsx)(Mi,{icon:o,badge:r,trailing:(0,Gg.jsx)(Wg,{}),children:n})})}ye();var W8=c(M(),1);kt();var lc=c(Tt(),1);rt();var G8=c(gs(),1),$8=c(je(),1);Bo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var zr=c(C(),1),Uq=.2;function F0({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,$8.useSelect)(u=>u(Re).getMenuItems(),[]),d=(0,W8.useMemo)(()=>l.filter(u=>u.parent===t),[l,t]),p=(0,G8.useReducedMotion)();return(0,zr.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,zr.jsx)(lc.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,zr.jsx)(Mi,{icon:o,badge:r,trailing:(0,zr.jsx)(et,{icon:qw,className:X("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,zr.jsx)(lc.__unstableAnimatePresence,{initial:!1,children:i&&(0,zr.jsx)(lc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:Uq,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,zr.jsx)(jd,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var $g=c(C(),1);function H0({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,$g.jsx)(zg,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,$g.jsx)(Mi,{icon:o,badge:r,trailing:(0,$g.jsx)(Wg,{}),children:n})})}kt();Ii();var dc=c(Tt(),1),qg=c($e(),1);rt();var Y8=c(gs(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Ai=c(C(),1);import{useNavigate as Wq}from"@wordpress/route";var Gq=.3,q8=e=>({x:e==="forward"?100:-100,opacity:0}),$q={initial:q8,animate:{x:0,opacity:1},exit:q8};function B0({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,qg.isRTL)()?Gl:Wl,d=(0,Y8.useReducedMotion)(),p=Wq(),u=async f=>{f.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,Ai.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Ai.jsx)(dc.__unstableAnimatePresence,{initial:!1,children:(0,Ai.jsxs)(dc.__unstableMotion.div,{custom:n,variants:$q,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:Gq,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Ai.jsxs)(go,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Ai.jsx)(at,{icon:l,onClick:u,label:(0,qg.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Ai.jsx)(dc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}kt();Ii();var K8=c(Tt(),1);rt();var Ud=c($e(),1),X8=c(we(),1),Z8=c(je(),1),J8=c(eo(),1);Bo();import{Link as qq}from"@wordpress/route";import{unlock as Yq}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var jt=c(C(),1),{Menu:As}=Yq(K8.privateApis);function Kq(){let{currentUser:e,logoutUrl:t}=(0,Z8.useSelect)(i=>{let{getCurrentUser:s}=i(J8.store),{getDashboardContext:l}=i(Re);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,X8.useState)();return(0,jt.jsx)(Ms.Provider,{delay:0,children:(0,jt.jsxs)(Ms.Root,{children:[(0,jt.jsxs)(As,{onOpenChange:()=>{},children:[(0,jt.jsx)(As.TriggerButton,{render:(0,jt.jsx)(Ms.Trigger,{"aria-label":(0,Ud.__)("Account","spacepress-admin"),render:(0,jt.jsx)(Mn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,jt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,jt.jsx)(et,{size:22,icon:sv})})}),(0,jt.jsxs)(As.Popover,{children:[(0,jt.jsx)(As.Item,{render:(0,jt.jsx)(qq,{to:"/profile"}),children:(0,jt.jsx)(As.ItemLabel,{children:(0,Ud.__)("Profile","spacepress-admin")})}),(0,jt.jsx)(As.Item,{render:(0,jt.jsx)("a",{href:t}),children:(0,jt.jsx)(As.ItemLabel,{children:(0,Ud.__)("Log out","spacepress-admin")})})]})]}),(0,jt.jsx)(Ms.Popup,{children:(0,Ud.__)("Account","spacepress-admin")})]})})}var Q8=Kq;ye();kt();var Kg=c(je(),1),Oi=c($e(),1),CL=c(eo(),1),EL=c(tL(),1);rt();var fc=c(nL(),1),kL=c(kg(),1),Q0=c(Lh(),1);qd();import{SiteIconLink as cY}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var dr=c(C(),1),lY={displayShortcut:fc.displayShortcut.primary("k"),ariaKeyShortcut:fc.rawShortcut.primary("k"),label:fc.shortcutAriaLabel.primary("k")};function dY(){let{homeUrl:e,siteTitle:t}=(0,Kg.useSelect)(l=>{let{getEntityRecord:d}=l(CL.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,Q0.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,Kg.useDispatch)(kL.store),n=(0,Oi.__)("Open command palette","spacepress-admin"),r=Ds(),i,s;return r?r==="/"?(i={href:Z0(e,r),"aria-label":(0,Oi.__)("Back to site","spacepress-admin")},s=(0,Oi.__)("\u2190 Back to site","spacepress-admin")):(i={href:Z0(e,r),"aria-label":(0,Oi.sprintf)((0,Oi.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,Q0.filterURLForDisplay)(e):"/"),(0,dr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,dr.jsx)(cY,{to:"/","aria-label":(0,Oi.__)("Go to the Dashboard","spacepress-admin")}),(0,dr.jsx)(Rd,{...i,className:X("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,dr.jsxs)("span",{children:[(0,dr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,EL.decodeEntities)(t)}),(0,dr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,dr.jsx)(Vr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,dr.jsx)(at,{variant:"minimal",tone:"neutral",icon:pd,onClick:()=>o(),size:"compact",label:n,shortcut:lY})})]})}var TL=dY;var Yd=c(M(),1),ML=c(je(),1);Bo();import{useMatches as uY}from"@spacepress-admin/admin-toolkit";var PL=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},pY=(e,t,o)=>{if(!o||o===e)return!1;let n=PL(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},Xg=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=PL(e),r=null,i=0;for(let s of t)s.to&&pY(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},mc=(e,t)=>e?t.find(o=>o.id===e):void 0,e_=(e,t)=>{let o=mc(mc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:e_(o.id,t)},IL=(e,t)=>{let o=mc(mc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},t_=(e,t)=>{let o=mc(e,t);if(o)return o.parent_type==="submenu"?o.id:t_(mc(o.parent,t)?.id,t)};var fY=(e,t)=>{if(e)return e.parent_type==="drilldown"?e_(e.id,t):t_(e.id,t)},o_=(e,t)=>{let o=Xg(e,t);return[fY(o,t),IL(o?.id,t)]};function AL(){let e=uY(),t=(0,ML.useSelect)(l=>l(Re).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Yd.useState)(()=>o_(o,t)[0]),[i,s]=(0,Yd.useState)(()=>o_(o,t)[1]);return(0,Yd.useEffect)(()=>{let[l,d]=o_(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}kt();var OL=c(Tt(),1);rt();var Ni=c($e(),1);import{Link as mY}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var On=c(C(),1),gY={info:_v,warning:Uw,star:Kv,bell:Bl},DL={primary:"solid",secondary:"outline",link:"minimal"},hY={info:(0,Ni.__)("Information","spacepress-admin"),warning:(0,Ni.__)("Warning","spacepress-admin"),urgent:(0,Ni.__)("Urgent","spacepress-admin"),error:(0,Ni.__)("Error","spacepress-admin")},bY={info:"info",warning:"warning",urgent:"error",error:"error"};function NL({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?gY[e.icon]:void 0,o=e.action?.style&&DL[e.action.style]?DL[e.action.style]:"outline";return(0,On.jsx)(OL.Notice,{status:bY[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,On.jsxs)(Vr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,On.jsx)(et,{icon:t,size:24,"aria-label":(0,Ni.sprintf)((0,Ni.__)("%s notification","spacepress-admin"),hY[e.severity]||e.severity)}),(0,On.jsxs)(Vr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,On.jsxs)(Vr,{direction:"column",children:[(0,On.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,On.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,On.jsx)(Mn,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,On.jsx)(mY,{to:e.action.url}),children:e.action.text})]})]})})}var LL=c(M(),1);Ii();var Zg=c($e(),1),Jg=c(Tt(),1),Os=c(C(),1);import{Page as xY}from"@spacepress-admin/admin-toolkit";var Wr=class extends LL.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,Os.jsx)(xY,{title:(0,Zg.__)("Something went wrong","spacepress-admin"),children:(0,Os.jsxs)(go,{direction:"column",gap:4,align:"flex-start",children:[(0,Os.jsx)("div",{style:{width:"100%"},children:(0,Os.jsx)(Jg.Notice,{status:"error",isDismissible:!1,children:(0,Zg.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Os.jsx)(Jg.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,Zg.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var Qg=c(M(),1);kt();var VL=c(je(),1),eh=c($e(),1),FL=c(Tt(),1);Bo();var At=c(C(),1);import{Link as yY,useNavigate as wY}from"@wordpress/route";import{unlock as vY}from"@spacepress-admin/admin-toolkit";var{Menu:pn}=vY(FL.privateApis);function HL(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function BL(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!HL(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function _Y(e){if(!(e.callback||!e.to))return HL(e)?(0,At.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,At.jsx)(yY,{to:e.to})}function SY(e,t){return(0,At.jsx)(pn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:BL(e,t),children:e.label?(0,At.jsx)(pn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function RY(e,t){return(0,At.jsxs)(Qg.default.Fragment,{children:[(0,At.jsx)(pn.Separator,{}),(0,At.jsxs)(pn.Group,{children:[e.label&&(0,At.jsx)(pn.GroupLabel,{children:e.label}),n_(e.children,t)]})]},`group-${e.id}`)}function CY(e,t){return(0,At.jsxs)(pn,{children:[(0,At.jsx)(pn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,At.jsx)(pn.ItemLabel,{children:e.label})}),(0,At.jsx)(pn.Popover,{children:n_(e.children,t)})]},`submenu-${e.id}`)}function n_(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?RY({...o,children:n},t):CY({...o,children:n},t):SY(o,t)})}function EY({icon:e,item:t}){let[o,n]=(0,Qg.useState)(!1),r=BL(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,At.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,eh.sprintf)((0,eh.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:_Y(t)})}function kY({parent:e,icon:t,label:o}){let n=(0,VL.useSelect)(s=>s(Re).getMetaMenuItems(e),[e]),r=n.length,i=wY();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,At.jsx)(EY,{icon:t,item:n[0]}):(0,At.jsxs)(pn,{children:[(0,At.jsx)(pn.TriggerButton,{render:(0,At.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,At.jsx)(pn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:n_(n,i)})]})}var zL=kY;var _t=c(C(),1),jL=["home","content","commerce","data","site","extensions"],UL={content:(0,Li.__)("Content","spacepress-admin"),commerce:(0,Li.__)("Commerce","spacepress-admin"),data:(0,Li.__)("Data","spacepress-admin"),site:(0,Li.__)("Manage","spacepress-admin"),extensions:(0,Li.__)("Extensions","spacepress-admin"),system:(0,Li.__)("System","spacepress-admin")};function TY(e,t){return t||(e in UL?UL[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function PY(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:TY(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!jL.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...jL,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function IY(){let e=(0,r_.useSelect)(m=>m(Re).getCurrentNudge(),[]),[t,o]=(0,Ns.useState)(),[n,r,i,s]=AL(),l=(0,r_.useSelect)(m=>m(Re).getMenuItems(),[]),d=(0,Ns.useMemo)(()=>l.find(m=>m.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",u=({id:m,direction:x})=>{o(x),r(m)},f=m=>{s(i===m?void 0:m)},h=(0,Ns.useMemo)(()=>l.filter(m=>m.parent===n),[l,n]),g=(0,Ns.useMemo)(()=>d?.parent!==void 0?l.find(({id:m})=>m===d.parent):l[0],[d,l]),b=m=>m.parent_type==="dropdown"?(0,_t.jsx)(F0,{id:m.id,className:"spacepress-admin-sidebar-navigation-item",icon:m.icon,badge:m.badge,isExpanded:i===m.id,onToggle:()=>f(m.id),children:m.label},m.id):m.parent_type==="drilldown"?(0,_t.jsx)(V0,{id:m.id,icon:m.icon,badge:m.badge,onNavigate:u,children:m.label},m.id):m.parent_type==="submenu"?(0,_t.jsx)(H0,{id:m.id,to:m.to,icon:m.icon,badge:m.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:m.label},m.id):(0,_t.jsx)(jd,{to:m.to,icon:m.icon,badge:m.badge,children:m.label},m.id),w=(0,Ns.useMemo)(()=>d?null:PY(h),[d,h]);return(0,_t.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,_t.jsx)(TL,{}),(0,_t.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,_t.jsx)(B0,{isRoot:!d,title:d?d.label:"",backMenuItem:g,animationDirection:t,navigationKey:p,onNavigate:u,content:w?(0,_t.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(m=>(0,_t.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":m.key,children:[m.label&&(0,_t.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:m.label}),(0,_t.jsx)("div",{role:"list",children:m.items.map(b)})]},m.key))}):(0,_t.jsx)("div",{role:"list",children:h.map(b)})})}),e&&(0,_t.jsx)(Wr,{children:(0,_t.jsx)(NL,{nudge:e})}),(0,_t.jsx)(go,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,_t.jsxs)(go,{direction:"row",align:"center",justify:"space-between",children:[(0,_t.jsx)(Q8,{}),(0,_t.jsx)(go,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,_t.jsx)(zL,{parent:"wp-logo",icon:ed,label:(0,Li.__)("Help","spacepress-admin")})})]})})]})}var i_=IY;var Ls=c(kg(),1),Vs=c(we(),1),gc=c($e(),1);c_();var oh=c(je(),1);import{useNavigate as AY}from"@wordpress/route";Bo();function DY(){let e=AY(),t=(0,oh.useSelect)(n=>n(Re).getMenuItems(),[]);return{commands:(0,Vs.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,gc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,gc.sprintf)((0,gc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:L0(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,u=p?p.to:l.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function $L(){return(0,Ls.useCommandLoader)({name:"spacepress-admin/navigate",hook:DY}),null}function qL(){let e=(0,oh.useRegistry)(),t=th(),o=(0,Vs.useRef)(!1);(0,Vs.useLayoutEffect)(()=>GL(()=>{o.current=!0,e.dispatch(Ls.store).open()}),[e]),(0,Vs.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Ls.store).isOpen()?o.current||(e.dispatch(Ls.store).close(),Kd("palette")):o.current=!1},Ls.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var nh=c(je(),1),YL="core",l_=!1;async function d_(){if(!l_){l_=!0;try{await(0,nh.resolveSelect)(YL).getPostTypes({per_page:-1})}catch{l_=!1}}}function OY(){try{let t=(0,nh.select)(YL)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var NY=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function LY(e,t){let o=t.filter(n=>n.slug!=="product");return NY.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function VY(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function FY(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=VY(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function p_(e,t){try{let o=OY(),n=e.flatMap(i=>LY(i.path,o));return{menuItems:FY(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Bo();var u_=c(we(),1);Ur();var KL=c(je(),1),XL=c(eo(),1);import{useEntityValidity as HY}from"@spacepress-admin/admin-toolkit";function rh(){let{isEntityValid:e,documentChanges:t}=HY(),o=(0,KL.useSelect)(i=>i(XL.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function f_(){let{isDirty:e}=rh();return(0,u_.useEffect)(()=>{gL(e)},[e]),(0,u_.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var hc=c(M(),1);import{unlock as BY}from"@spacepress-admin/admin-toolkit";import{privateApis as zY}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var m_=c(C(),1),{useRouterState:jY}=BY(zY),UY=150;function g_(){let{isLoading:e,isTransitioning:t}=jY({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,hc.useState)(0),[r,i]=(0,hc.useState)(!1);return(0,hc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},UY);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,hc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,m_.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,m_.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}Ur();kt();Ii();var h_=c(eo(),1),Fs=c(je(),1),JL=c(ih(),1),Nn=c($e(),1);rt();var QL=c(Tg(),1),Gr=c(M(),1);import{errorMessage as WY,getNoticeFromSettledResults as GY,saveDirtyEntitiesSettled as $Y,useBlocker as qY,useRouter as YY}from"@spacepress-admin/admin-toolkit";var un=c(C(),1),KY={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function b_(){let e=YY(),t=(0,Fs.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=rh(),{clearEntityRecordEdits:s}=(0,Fs.useDispatch)(h_.store),{createErrorNotice:l}=(0,Fs.useDispatch)(QL.store),d=(0,Fs.useSelect)(S=>i.some(k=>S(h_.store).isSavingEntityRecord(k.kind,k.name,k.key)),[i]),[p,u]=(0,Gr.useState)(!1),f=(0,Gr.useRef)(!1),h=(0,Gr.useRef)(!1),g=(0,Gr.useRef)(i),b=(0,Gr.useRef)(n);b.current=n;let w=p||d||!!r?.saving,m=qY({shouldBlockFn:({current:S,next:k})=>b.current&&S.pathname!==k.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,Gr.useEffect)(()=>e.subscribe("onResolved",()=>{if(h.current){for(let S of g.current)S.key!==void 0&&s(S.kind,S.name,S.key);h.current=!1,g.current=[]}}),[s,e]);let x=o?(0,Nn.__)("Save changes before leaving?","spacepress-admin"):(0,Nn.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,Nn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Nn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),E=(0,Nn.__)("Discard changes","spacepress-admin"),v=o?(0,Nn.__)("Save changes","spacepress-admin"):(0,Nn.__)("Continue editing","spacepress-admin"),_=S=>void l(S,{...KY,icon:(0,un.jsx)(et,{icon:pv})}),R=()=>{h.current=!1,g.current=[],m.reset?.()};return m.status==="blocked"?(0,un.jsx)(Fr.Root,{open:!0,title:x,onOpenChange:S=>{S||R()},children:(0,un.jsxs)(Fr.Popup,{children:[(0,un.jsxs)(Fr.Header,{children:[(0,un.jsx)(Fr.Heading,{}),(0,un.jsx)(Fr.CloseIcon,{})]}),(0,un.jsx)("p",{children:y}),(0,un.jsxs)(Fr.Footer,{children:[(0,un.jsx)(Mn,{variant:"minimal",tone:"neutral",disabled:w,onClick:()=>{h.current=!0,g.current=[...i],(0,JL.doAction)("spAdmin.unsavedChangesDiscarded"),m.proceed()},children:E}),(0,un.jsx)(Mn,{loading:o&&w,disabled:w,loadingAnnouncement:(0,Nn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){R();return}if(!f.current){f.current=!0,u(!0),h.current=!1,g.current=[];try{let S=await $Y({registry:t,dirtyEntityRecords:i});if(r?.dirty&&S.push(...await Promise.allSettled([r.save()])),S.every(A=>A.status==="fulfilled")){m.proceed();return}let k=GY({results:S,messages:{error:(0,Nn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});k.kind==="error"&&_(k.message)}catch(S){_(WY(S,(0,Nn.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:v})]})]})}):null}var De=c(C(),1),pX=(0,St.lazy)(()=>import("@spacepress-admin/ai-agent")),uX=(0,St.lazy)(()=>Promise.resolve().then(()=>(BV(),HV))),{Outlet:F_,useLoaderData:GV}=sX(dX),fX=.2,Ic=(0,St.createContext)("");function mX(e){let t=(0,St.useRef)(!1),o=H_({select:h=>h.location.pathname}),n=GV({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=cX(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Fn.useSelect)(h=>({labels:!l&&i?h(jV.store).getPostType(i)?.labels:void 0,menuItems:h(Re).getMenuItems()}),[l,i]),{fullTitle:u,leafTitle:f}=(0,St.useMemo)(()=>{let h=l;!h&&i&&(h=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=Xg(o,p);if(h){let w=g?.label&&g.to!=="/"&&g.label!==h?g.label:void 0;return{fullTitle:zV(h,w,s),leafTitle:h}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let b=g.parent?p.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:zV(g.label,b,s),leafTitle:g.label}},[o,l,i,d,p,s]);(0,St.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,St.useEffect)(()=>{f&&mL(f)},[f]),(0,St.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&lX(f,"assertive")},[f])}function gX(){let e=(0,Fn.useSelect)(m=>m(Re).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=rX(),o=(0,Ih.useViewportMatch)("medium","<"),[n,r]=(0,St.useState)(!1),i=(0,yr.__unstableUseNavigateRegions)(),s=(0,Ih.useReducedMotion)(),l=H_({select:m=>String(m.matches.at(-1)?.routeId??"")}),d=H_({select:m=>m.location.pathname});mX(l),$L(),qL();let{createErrorNotice:p}=(0,Fn.useDispatch)(Mh.store);function u(m){p((0,Pc.sprintf)((0,Pc.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),m))}let{canvas:f}=GV({from:l})??{};(0,St.useEffect)(()=>{r(!1)},[d,o]);let h=Dn(),g=f?.isPreview&&o&&!h;(0,St.useEffect)(()=>{fL(d)},[d]),(0,St.useEffect)(()=>{if(!e)return;let m=!0,x;return d_(),import("@spacepress-admin/ai-agent").then(({store:y})=>{m&&(x=y,(0,Fn.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>p_((0,Fn.select)(Re).getRoutes(),(0,Fn.select)(Re).getMenuItems())}))}).catch(()=>{}),()=>{m=!1,x&&(0,Fn.dispatch)(x).removeContextEntry("sitemap")}},[e]);let b=(0,De.jsx)(at,{variant:"minimal",tone:"neutral",icon:Mv,onClick:()=>r(!0),label:(0,Pc.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:fX,ease:"easeOut"};return(0,De.jsx)(yr.SlotFillProvider,{children:(0,De.jsxs)(aX,{children:[(0,De.jsxs)(Ph.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,De.jsx)(g_,{}),(0,De.jsxs)(Ph.ThemeProvider,{color:t.sidebar,children:[o&&!h&&(0,De.jsx)(iX.SidebarToggleFill,{children:b}),(0,De.jsx)(f_,{}),(0,De.jsx)(b_,{}),(0,De.jsx)(UV.CommandMenu,{}),(0,De.jsx)(Mh.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,De.jsx)("div",{...i,ref:i.ref,className:X("spacepress-admin-layout",i.className,{"is-embedded":h,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,De.jsx)(yr.__unstableAnimatePresence,{children:o&&n&&(0,De.jsx)(yr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:m=>{m.key==="Escape"&&r(!1)}})}),(0,De.jsx)(yr.__unstableAnimatePresence,{children:o&&n&&!h&&(0,De.jsx)(yr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,De.jsx)(i_,{})})}),!o&&!h&&(0,De.jsx)(nX,{ariaLabel:(0,Pc.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,De.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,De.jsx)(i_,{})})}),(0,De.jsx)(Ic.Provider,{value:"base",children:(0,De.jsx)(F_,{})}),(0,De.jsx)(Ic.Provider,{value:"stage",children:(0,De.jsx)(F_,{})}),(0,De.jsx)(Ic.Provider,{value:"inspector",children:(0,De.jsx)(F_,{})}),f&&(0,De.jsx)(Ph.ThemeProvider,{color:t.app,children:(0,De.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,De.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:b}),(0,De.jsx)("div",{className:X("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,De.jsx)(Wr,{children:(0,De.jsx)(St.Suspense,{fallback:null,children:(0,De.jsx)(uX,{currentRouteId:l})})})})]})})]})})]})]}),(0,De.jsx)(WV.PluginArea,{onError:u}),e&&(0,De.jsx)(Wr,{children:(0,De.jsx)(St.Suspense,{fallback:null,children:(0,De.jsx)(pX,{})})})]})})}var B_=gX;A_();V_();function $V(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Gd();Ur();qd();var jo=c(C(),1),{createRootRoute:wX,createRoute:qV,createRouter:vX,createLazyRoute:_X,createBrowserHistory:JV,useLoaderData:SX,parseHref:QV}=yX(hX),Mc=e=>import(e);function W_({children:e,wrapperClassname:t}){let{themeColorSettings:o}=xX();return(0,jo.jsx)(XV.ThemeProvider,{color:o.app,children:(0,jo.jsx)("div",{className:X("spacepress-admin-layout__surface",t),children:(0,jo.jsx)(Wr,{children:e})})})}function RX(){let e=(0,G_.useContext)(Ic);if(!e)return(0,jo.jsx)(B_,{});if(e==="stage")return(0,jo.jsx)(W_,{wrapperClassname:"is-stage",children:(0,jo.jsx)(bX,{children:(0,jo.jsx)(op,{children:(0,jo.jsx)("h1",{children:(0,ZV.__)("Route not found","spacepress-admin")})})})})}var z_=wX({component:B_,loader:async()=>{await Promise.all([(0,j_.resolveSelect)(U_.store).getEntityRecord("root","__unstableBase"),(0,j_.resolveSelect)(U_.store).getCurrentUser()])}});function YV(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=np(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function CX(e,t){return function(){let{inspector:n}=SX({from:e})??{};switch((0,G_.useContext)(Ic)){case"inspector":return t.inspector&&n?(0,jo.jsx)(W_,{wrapperClassname:"is-inspector",children:(0,jo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,jo.jsx)(W_,{wrapperClassname:"is-stage",children:(0,jo.jsx)(t.stage,{})}):null}return null}}var KV=({search:e})=>({search:e});function EX(e,t,o){return o?e.lazy(()=>Mc(o).then(n=>_X(t)({component:CX(t,n)}))):e}var kX=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?qV({getParentRoute:()=>z_,loaderDeps:KV,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await Mc(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await Mc(n);if(s)return YV({...o,...s})(i)}}):qV({getParentRoute:()=>z_,loaderDeps:KV,path:o.path,loader:YV(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return EX(r,o.path,o.content_module)});return z_.addChildren(t)};function eF(e){let t=Ds();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),pc(o)}function TX(e){return JV({parseLocation:()=>{let t=new URL(window.location.href),o=J0($0(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return QV(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of G0())n.set(r,i);return eF(`${window.location.pathname}?${n}`)}})}function PX(){let e=Dn();return JV({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=J0(e?$0(t):t);return QV(o,window.history.state)},createHref:e?uL:eF})}function IX(e){if(!Ds())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,Yg(i),s),e.replace=(r,i,s)=>n(r,Yg(i),s),e}var tF=(e=[])=>{let t=kX(e),{mountPath:o}=Wd(),n=$V(window.location.pathname,o)==="browser"?PX():TX(o),r=IX(n);return vX({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:RX,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Gd();Ur();qd();Bo();var oF=c(je(),1);Bo();var rF=c(C(),1);function nF(){let t=(0,oF.useSelect)(r=>r(Re).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,rF.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var Ac=c(C(),1),{RouterProvider:DX}=AX(MX);sF.default.use(nS);function OX(){let e=(0,Uo.useSelect)(o=>o(Re).getRoutes(),[]),t=(0,Ah.useMemo)(()=>tF(e),[e]);return(0,Ac.jsx)(DX,{router:t})}async function NX(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};yL(l),hL(l),RL(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:u}=await Mc(p.route_module);return{...p,...u}}return p})),e.forEach((0,Uo.dispatch)(Re).registerRoute),t.forEach(p=>{(0,Uo.dispatch)(Re).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Uo.dispatch)(Re).registerSiteHubHelpMenuItem(p.id,p)}),V8((0,Uo.dispatch)(Re).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let u=await Mc(p);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${p}:`,u)}})),r?.dashboard_widget_types&&(0,Uo.dispatch)(Re).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Uo.dispatch)(Re).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Uo.dispatch)(Re).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,iF.createRoot)(s);return d.render((0,Ac.jsxs)(Ah.StrictMode,{children:[(0,Ac.jsx)(OX,{}),(0,Ac.jsx)(nF,{})]})),()=>{d.unmount();for(let p of e)(0,Uo.dispatch)(Re).unregisterRoute(p.path);for(let p of t)(0,Uo.dispatch)(Re).unregisterMenuItem(p.id);for(let p of o)(0,Uo.dispatch)(Re).unregisterSiteHubHelpMenuItem(p.id)}}var LX=NX;var wr=c(je(),1);Bo();function VX(e,t){(0,wr.dispatch)(Re).updateMenuItem(e,t)}function FX(e){(0,wr.dispatch)(Re).unregisterSiteHubHelpMenuItem(e)}function HX(e){(0,wr.dispatch)(Re).setNudges(e)}function BX(e){(0,wr.dispatch)(Re).registerDashboardNotice(e)}function zX(e){(0,wr.dispatch)(Re).unregisterDashboardNotice(e)}function jX(e,t){(0,wr.dispatch)(Re).updateDashboardNotice(e,t)}function UX(e){(0,wr.dispatch)(Re).registerModal(e)}function WX(e){(0,wr.dispatch)(Re).unregisterModal(e)}function GX(e){(0,wr.dispatch)(Re).setDashboardContext(e)}Bo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Gd();Ur();export{p_ as buildSitemapData,LX as init,Dn as isEmbedded,d_ as preloadSitemapData,BX as registerDashboardNotice,UX as registerModal,GX as setDashboardContext,HX as setNudges,Wd as siteConfig,Re as store,zX as unregisterDashboardNotice,WX as unregisterModal,FX as unregisterSiteHubHelpMenuItem,jX as updateDashboardNotice,VX as updateMenuItem};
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
