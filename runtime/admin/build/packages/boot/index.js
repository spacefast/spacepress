import '__i18n__';
var mF=Object.create;var Fh=Object.defineProperty;var gF=Object.getOwnPropertyDescriptor;var hF=Object.getOwnPropertyNames;var bF=Object.getPrototypeOf,xF=Object.prototype.hasOwnProperty;var a=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ye=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),yt=(e,t)=>{for(var o in t)Fh(e,o,{get:t[o],enumerable:!0})},yF=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of hF(t))!xF.call(e,r)&&r!==o&&Fh(e,r,{get:()=>t[r],enumerable:!(n=gF(t,r))||n.enumerable});return e};var c=(e,t,o)=>(o=e!=null?mF(bF(e)):{},yF(t||!e||!e.__esModule?Fh(o,"default",{value:e,enumerable:!0}):o,e));var jn=Ye((eZ,J_)=>{"use strict";J_.exports=window.ReactDOM});var eS=Ye(Hh=>{"use strict";var Q_=jn();Hh.createRoot=Q_.createRoot,Hh.hydrateRoot=Q_.hydrateRoot;var tZ});var Lc=Ye((nZ,tS)=>{"use strict";tS.exports=window.wp.apiFetch});var Yt=Ye((rZ,oS)=>{"use strict";oS.exports=window.wp.coreData});var Be=Ye((iZ,nS)=>{"use strict";nS.exports=window.wp.data});var Bh=Ye((sZ,rS)=>{"use strict";rS.exports=window.wp.url});function lp(e){return e!=="attachment"&&!e.startsWith("wp_")}var zh=a(()=>{"use strict"});var I=Ye((dZ,lS)=>{"use strict";lS.exports=window.React});var Ys=Ye((pZ,dS)=>{"use strict";dS.exports=window.wp.theme});function pS(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=pS(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function wF(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=pS(e))&&(n&&(n+=" "),n+=t);return n}var Y,xe=a(()=>{"use strict";Y=wF});var We=Ye((fZ,uS)=>{"use strict";uS.exports=window.wp.i18n});function Ge(e,t){let o=mS.useRef(fS);return o.current===fS&&(o.current=e(t)),o}var mS,fS,no=a(()=>{"use strict";"use client";mS=c(I(),1),fS={}});function $o(e,t,o,n){let r=Ge(hS).current;return vF(r,e,t,o,n)&&bS(r,[e,t,o,n]),r.callback}function gS(e){let t=Ge(hS).current;return _F(t,e)&&bS(t,e),t.callback}function hS(){return{callback:null,cleanup:null,refs:[]}}function vF(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function _F(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function bS(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ks=a(()=>{"use strict";no()});function Xs(e){return SF>=e}var xS,SF,dp=a(()=>{"use strict";xS=c(I(),1),SF=parseInt(xS.version,10)});function jh(e){if(!yS.isValidElement(e))return null;let t=e,o=t.props;return(Xs(19)?o?.ref:t.ref)??null}var yS,wS=a(()=>{"use strict";yS=c(I(),1);dp()});function Vc(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Uh=a(()=>{"use strict"});function Oe(){}var qo,Fe,ht=a(()=>{"use strict";qo=Object.freeze([]),Fe=Object.freeze({})});function vS(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var _S=a(()=>{"use strict"});function SS(e,t){return typeof e=="function"?e(t):e}var RS=a(()=>{"use strict"});function CS(e,t){return typeof e=="function"?e(t):e}var ES=a(()=>{"use strict"});function Je(e,t,o,n,r){if(!o&&!n&&!r&&!e)return pp(t);let i=pp(e);return t&&(i=Fc(i,t)),o&&(i=Fc(i,o)),n&&(i=Fc(i,n)),r&&(i=Fc(i,r)),i}function TS(e){if(e.length===0)return kS;if(e.length===1)return pp(e[0]);let t=pp(e[0]);for(let o=1;o<e.length;o+=1)t=Fc(t,e[o]);return t}function pp(e){return IS(e)?{...e(kS)}:RF(e)}function Fc(e,t){return IS(t)?t(e):CF(e,t)}function RF(e){let t={...e};for(let o in t){let n=t[o];PS(o,n)&&(t[o]=MS(n))}return t}function CF(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Vc(e.style,n);break}case"className":{e[o]=Wh(e.className,n);break}default:PS(o,n)?e[o]=EF(e[o],n):e[o]=n}}return e}function PS(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function IS(e){return typeof e=="function"}function EF(e,t){return t?e?(...o)=>{let n=o[0];if(AS(n)){let i=n;Hc(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:MS(t):e}function MS(e){return e&&((...t)=>{let o=t[0];return AS(o)&&Hc(o),e(...t)})}function Hc(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Wh(e,t){return t?e?t+" "+e:t:e}function AS(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var kS,DS=a(()=>{"use strict";Uh();kS={}});var ei=a(()=>{"use strict";DS()});function ie(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=IF(n));let r=kF(t,o,n);if(o.enabled===!1)return null;let i=o.state??Fe;return MF(e,n,r,i)}function kF(e,t,o){let{className:n,style:r}=e,{state:i=Fe,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,u=p?SS(n,i):void 0,f=p?CS(r,i):void 0,h=p?vS(i,d):Fe,g=p&&l?TF(l):void 0,b=p?Vc(h,g)??{}:Fe;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=gS([b.ref,jh(o),...s]):b.ref=$o(b.ref,jh(o),s):$o(null,null)),p?(u!==void 0&&(b.className=Wh(b.className,u)),f!==void 0&&(b.style=Vc(b.style,f)),b):Fe}function TF(e){return Array.isArray(e)?TS(e):Je(void 0,e)}function IF(e){if(e?.$$typeof!==PF)return e;let t=ti.Children.toArray(e)[0];return ti.isValidElement(t)?t:e}function MF(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=Je(o,t.props);return r.ref=o.ref,ti.cloneElement(t,r)}return AF(e,o)}function AF(e,t){return e==="button"?(0,Gh.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Gh.createElement)("img",{alt:"",...t,key:t.key}):ti.createElement(e,t)}var ti,Gh,PF,Ne=a(()=>{"use strict";ti=c(I(),1);Ks();wS();Uh();ht();_S();RS();ES();ei();Gh=c(I(),1);PF=Symbol.for("react.lazy")});function DF(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var OF,ze,zt=a(()=>{"use strict";OF=DF("https://base-ui.com/production-error","Base UI"),ze=OF});var R=Ye((HZ,OS)=>{"use strict";OS.exports=window.ReactJSXRuntime});var NF,Bc,$h=a(()=>{"use strict";NF=c(I(),1),Bc={...NF}});function G(e){let t=Ge(VF).current;return t.next=e,LF(t.effect),t.trampoline}function VF(){let e={next:void 0,callback:FF,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function FF(){}var qh,LF,Ue=a(()=>{"use strict";"use client";$h();no();qh=Bc.useInsertionEffect,LF=qh&&qh!==Bc.useLayoutEffect?qh:e=>e()});var NS,HF,j,Ee=a(()=>{"use strict";"use client";NS=c(I(),1),HF=()=>{},j=typeof document<"u"?NS.useLayoutEffect:HF});function Zs(e){LS.useEffect(e,qo)}var LS,up=a(()=>{"use strict";"use client";LS=c(I(),1);ht()});function po(){let e=Ge(Yo.create).current;return Zs(e.disposeEffect),e}var fp,KZ,Yh,mp,Yo,Un=a(()=>{"use strict";"use client";no();up();fp=null,KZ=globalThis.requestAnimationFrame,Yh=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},mp=new Yh,Yo=class e{static create(){return new e}static request(t){return mp.request(t)}static cancel(t){return mp.cancel(t)}currentId=fp;request(t){this.cancel(),this.currentId=mp.request(()=>{this.currentId=fp,t()})}cancel=()=>{this.currentId!==fp&&(mp.cancel(this.currentId),this.currentId=fp)};disposeEffect=()=>this.cancel}});function vn(e){return e==null?e:"current"in e?e.current:e}var Kh=a(()=>{"use strict"});function Xh(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var VS=a(()=>{"use strict"});var Te={};yt(Te,{endingStyle:()=>zc,startingStyle:()=>Gi});var Gi,zc,gp=a(()=>{"use strict";Gi="data-starting-style",zc="data-ending-style"});function BF(e){if(!hp){let t=[];hp=t,queueMicrotask(()=>{hp=null,Zh.flushSync(()=>{for(let o of t)o()})})}hp.push(e)}function Js(e,t=!1,o=!1){let n=po();return G((r,i=null)=>{n.cancel();let s=vn(e);if(s==null)return;let l=s,d=()=>{if(!o){Zh.flushSync(r);return}BF(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(Xh(l).map(u=>u.finished.then(Oe))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(Xh(l).some(f=>f.pending||f.playState!=="finished")){p();return}d()})}if(t){let u=Gi;if(!l.hasAttribute(u)){n.request(p);return}let f=new MutationObserver(()=>{l.hasAttribute(u)||(f.disconnect(),p())});f.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}n.request(p)})}var Zh,hp,bp=a(()=>{"use strict";"use client";Zh=c(jn(),1);Un();Ue();ht();Kh();VS();gp();hp=null});function wo(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=G(i),l=Js(n,o,r);FS.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var FS,oi=a(()=>{"use strict";"use client";FS=c(I(),1);Ue();bp()});var zF,jF,vo,Ct=a(()=>{"use strict";gp();zF={[Gi]:""},jF={[zc]:""},vo={transitionStatus(e){return e==="starting"?zF:e==="ending"?jF:null}}});function Wn(e,t=!1,o=!1,n=!1){let[r,i]=Jh.useState(e&&t?"idle":void 0),[s,l]=Jh.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),j(()=>{if(!e&&s&&r!=="ending"&&o){let d=Yo.request(()=>{i("ending")});return()=>{Yo.cancel(d)}}},[e,s,r,o]),j(()=>{if(!e||t||r===void 0)return;let d=Yo.request(()=>{i(void 0)});return()=>{Yo.cancel(d)}},[t,e,r]),j(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=Yo.request(()=>{i("idle")});return()=>{Yo.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var Jh,Qs=a(()=>{"use strict";"use client";Jh=c(I(),1);Ee();Un()});var ea=a(()=>{"use strict";ht()});function Qe(){let e=Ge(uo.create).current;return Zs(e.disposeEffect),e}var jc,uo,ro=a(()=>{"use strict";"use client";no();up();jc=0,uo=class e{static create(){return new e}currentId=jc;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=jc,o()},t)}isStarted(){return this.currentId!==jc}clear=()=>{this.currentId!==jc&&(clearTimeout(this.currentId),this.currentId=jc)};disposeEffect=()=>this.clear}});var HS=a(()=>{"use strict"});var xJ,yJ,BS=a(()=>{"use strict";Ct();xJ=Te.startingStyle,yJ=Te.endingStyle});var zS=a(()=>{"use strict";HS();BS()});var we=Ye((vJ,jS)=>{"use strict";jS.exports=window.wp.element});function eb(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$F(document)),e.__wpStyleRuntime}function GF(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Qh}]`))if(o.getAttribute(Qh)===t)return!0;return!1}function US(e,t,o){if(!e.head)return;let n=eb(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(GF(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Qh,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $F(e){let t=eb();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)US(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qF(e,t){let o=eb();o.styles.set(e,t);for(let n of o.documents.keys())US(n,e,t)}var Qh,_o,ni=a(()=>{"use strict";Qh="data-wp-hash";typeof process>"u",qF("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");_o={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function ob(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KF(document)),e.__wpStyleRuntime}function YF(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${tb}]`))if(o.getAttribute(tb)===t)return!0;return!1}function WS(e,t,o){if(!e.head)return;let n=ob(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YF(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tb,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KF(e){let t=ob();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)WS(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XF(e,t){let o=ob();o.styles.set(e,t);for(let n of o.documents.keys())WS(n,e,t)}var tb,fo,ri=a(()=>{"use strict";tb="data-wp-hash";typeof process>"u",XF("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');fo={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Uc({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=$i.useRef(e!==void 0),[i,s]=$i.useState(()=>t),l=r&&e!==void 0?e:i,d=$i.useCallback(p=>{r||s(p)},[]);return[l,d]}var $i,nb=a(()=>{"use strict";"use client";$i=c(I(),1)});function GS(){return xp.useContext(rb)}var xp,rb,ib=a(()=>{"use strict";"use client";xp=c(I(),1),rb=xp.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function yp(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=G(r),[,s]=_r.useState(0),l=Ge(JF).current,d=Ge(ZF).current,p=_r.useRef(0),u=_r.useRef(!0),f=_r.useRef(null),h=_r.useRef(null),g=G(()=>{u.current||(u.current=!0,s(_=>_+1))}),b=G((_,C)=>{d.set(_,C),g()}),w=G(_=>{d.delete(_),g()}),m=G(_=>{let C=new Map;return o.current.length=0,n&&(n.current.length=0),_.forEach(E=>{C.set(E.element,{...E.registration.metadata??{},index:E.index}),o.current[E.index]=E.element,n&&(n.current[E.index]=E.registration.label!==void 0?E.registration.label:E.registration.textRef?.current?.textContent??E.element.textContent)}),p.current=o.current.length,C});function x(_){if(h.current?.disconnect(),h.current=null,typeof MutationObserver!="function"||_.length<2)return;let C=new MutationObserver(P=>{if(!tH(P))return;let O=null;for(let N of _)if(N.isConnected){if(O&&qS(O,N)>0){C.disconnect(),g();return}O=N}});h.current=C;let E=new Set;for(let P=1;P<_.length;P+=1){let O=eH(_[P-1],_[P]);O&&E.add(O)}E.forEach(P=>C.observe(P,{childList:!0}))}let y=G(()=>{let[_,C]=QF(d),E=m(_),P=f.current,O=!P||P.length!==_.length||_.some((N,A)=>{let U=P[A];return N.index!==U.index||N.element!==U.element||N.registration.index!==U.registration.index||N.registration.metadata!==U.registration.metadata});x(C),f.current=_,u.current=!1,O&&(l.forEach(N=>N(E)),i(E))});j(()=>(!u.current&&f.current&&m(f.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,m]),j(()=>{u.current&&y()}),j(()=>()=>{h.current?.disconnect(),u.current=!0},[]);let S=G(_=>(l.add(_),()=>{l.delete(_)})),v=_r.useMemo(()=>({register:b,unregister:w,subscribeMapChange:S,nextIndexRef:p}),[b,w,S,p]);return(0,$S.jsx)(rb.Provider,{value:v,children:t})}function ZF(){return new Map}function JF(){return new Set}function QF(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>qS(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function eH(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function tH(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function qS(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var _r,$S,sb=a(()=>{"use strict";"use client";_r=c(I(),1);no();Ue();Ee();ib();$S=c(R(),1)});function vp(){let[,e]=wp.useState({});return wp.useCallback(()=>{e({})},[])}var wp,ab=a(()=>{"use strict";"use client";wp=c(I(),1)});function oH(e,t="mui"){let o=_p.useRef(void 0),n=vp(),r=e??o.current;return _p.useEffect(()=>{o.current==null&&(YS+=1,o.current=`${t}-${YS}`,e==null&&n())},[e,t,n]),r}function ii(e,t){if(KS!==void 0){let o=KS();return e??(t?`${t}-${o}`:o)}return oH(e,t)}var _p,YS,KS,Wc=a(()=>{"use strict";"use client";_p=c(I(),1);$h();ab();YS=0;KS=Bc.useId});function wt(e){return ii(e,"base-ui")}var Ko=a(()=>{"use strict";"use client";Wc()});function fe(e,t,o,n){let r=!1,i=!1,s=n??Fe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}var ut=a(()=>{"use strict";ht()});var ee={};yt(ee,{cancelOpen:()=>MH,chipRemovePress:()=>uH,clearPress:()=>pH,closePress:()=>lH,closeWatcher:()=>SH,decrementPress:()=>gH,disabled:()=>DH,drag:()=>kH,escapeKey:()=>_H,focusOut:()=>vH,imperativeAction:()=>LH,incrementPress:()=>mH,initial:()=>NH,inputBlur:()=>xH,inputChange:()=>hH,inputClear:()=>bH,inputPaste:()=>yH,inputPress:()=>wH,itemPress:()=>cH,keyboard:()=>CH,linkPress:()=>dH,listNavigation:()=>RH,missing:()=>OH,none:()=>nH,outsidePress:()=>aH,pointer:()=>EH,popupClose:()=>IH,scrub:()=>PH,siblingOpen:()=>AH,swipe:()=>VH,trackPress:()=>fH,triggerFocus:()=>sH,triggerHover:()=>iH,triggerPress:()=>rH,wheel:()=>TH,windowResize:()=>FH});var nH,rH,iH,sH,aH,cH,lH,dH,pH,uH,fH,mH,gH,hH,bH,xH,yH,wH,vH,_H,SH,RH,CH,EH,kH,TH,PH,IH,MH,AH,DH,OH,NH,LH,VH,FH,XS=a(()=>{"use strict";nH="none",rH="trigger-press",iH="trigger-hover",sH="trigger-focus",aH="outside-press",cH="item-press",lH="close-press",dH="link-press",pH="clear-press",uH="chip-remove-press",fH="track-press",mH="increment-press",gH="decrement-press",hH="input-change",bH="input-clear",xH="input-blur",yH="input-paste",wH="input-press",vH="focus-out",_H="escape-key",SH="close-watcher",RH="list-navigation",CH="keyboard",EH="pointer",kH="drag",TH="wheel",PH="scrub",IH="popup-close",MH="cancel-open",AH="sibling-open",DH="disabled",OH="missing",NH="initial",LH="imperative-action",VH="swipe",FH="window-resize"});var ft=a(()=>{"use strict";XS()});function ZS(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=GS(),u=qi.useRef(-1),[f,h]=qi.useState(i==null&&t?()=>{if(u.current===-1){let m=p.current;p.current+=1,u.current=m}return u.current}:-1),g=i??f,b=qi.useRef(null),w=qi.useCallback(m=>{let x=b.current;x&&l(x),b.current=m,m&&s(m,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return j(()=>{if(i==null)return d(m=>{let x=b.current?m.get(b.current)?.index:null;x!=null&&h(x)})},[i,d]),{ref:w,index:g}}var qi,JS=a(()=>{"use strict";"use client";qi=c(I(),1);Ee();ib()});var WJ,GJ,QS=a(()=>{"use strict";Ct();WJ=Te.startingStyle,GJ=Te.endingStyle});var eR=a(()=>{"use strict"});var tR=a(()=>{"use strict"});function Sp(){return typeof window<"u"}function Et(e){return Rp(e)?(e.nodeName||"").toLowerCase():"#document"}function Le(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function $n(e){var t;return(t=(Rp(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Rp(e){return Sp()?e instanceof Node||e instanceof Le(e).Node:!1}function Ce(e){return Sp()?e instanceof Element||e instanceof Le(e).Element:!1}function De(e){return Sp()?e instanceof HTMLElement||e instanceof Le(e).HTMLElement:!1}function Do(e){return!Sp()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Le(e).ShadowRoot}function Ki(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=Ot(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function oR(e){return/^(table|td|th)$/.test(Et(e))}function Gc(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function Cp(e){let t=Ce(e)?Ot(e):e;return Yi(t.transform)||Yi(t.translate)||Yi(t.scale)||Yi(t.rotate)||Yi(t.perspective)||!Ep()&&(Yi(t.backdropFilter)||Yi(t.filter))||jH.test(t.willChange||"")||UH.test(t.contain||"")}function nR(e){let t=Gn(e);for(;De(t)&&!qn(t);){if(Cp(t))return t;if(Gc(t))return null;t=Gn(t)}return null}function Ep(){return cb==null&&(cb=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),cb}function qn(e){return/^(html|body|#document)$/.test(Et(e))}function Ot(e){return Le(e).getComputedStyle(e)}function $c(e){return Ce(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Gn(e){if(Et(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Do(e)&&e.host||$n(e);return Do(t)?t.host:t}function rR(e){let t=Gn(e);return qn(t)?(e.ownerDocument||e).body:De(t)&&Ki(t)?t:rR(t)}function si(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=rR(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=Le(r);if(i){let l=kp(s);return t.concat(s,s.visualViewport||[],Ki(r)?r:[],l&&o?si(l):[])}else return t.concat(r,si(r,[],o))}function kp(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var jH,UH,Yi,cb,it=a(()=>{"use strict";jH=/transform|translate|scale|rotate|perspective|filter/,UH=/paint|layout|strict|content/,Yi=e=>!!e&&e!=="none"});function iR(e=!1){let t=Tp.useContext(lb);if(t===void 0&&!e)throw new Error(ze(16));return t}var Tp,lb,db=a(()=>{"use strict";"use client";zt();Tp=c(I(),1),lb=Tp.createContext(void 0)});function aR(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:sR.useMemo(()=>{let p={onKeyDown(u){o&&t&&u.key!=="Tab"&&u.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var sR,cR=a(()=>{"use strict";"use client";sR=c(I(),1)});function ye(e){return e?.ownerDocument||document}var Nt=a(()=>{"use strict";it()});function Pp(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(Le(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var lR=a(()=>{"use strict";Nt()});function _n(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=ta.useRef(null),l=iR(!0),d=i??l!==void 0,{props:p}=aR({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),u=ta.useCallback(()=>{let g=s.current;pb(g)&&d&&t&&p.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,p.disabled,d]);j(u,[u]);let f=ta.useCallback((g={})=>{let{onClick:b,onMouseDown:w,onKeyUp:m,onKeyDown:x,onPointerDown:y,...S}=g;return Je({onClick(v){if(t){v.preventDefault();return}b?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(Hc(v),x?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,C=v.currentTarget,E=pb(C),P=!r&&WH(C),O=_&&(r?E:!P),N=v.key==="Enter",A=v.key===" ",U=C.getAttribute("role"),T=U?.startsWith("menuitem")||U==="option"||U==="gridcell";if(_&&d&&A){if(v.defaultPrevented&&T)return;v.preventDefault(),(!r||E)&&(v.preventBaseUIHandler(),Pp(C,v));return}if(!O||r||!A&&!N){_&&P&&A&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),N&&(v.preventBaseUIHandler(),Pp(C,v)))},onKeyUp(v){if(!t){if(Hc(v),m?.(v),v.target===v.currentTarget&&r&&d&&pb(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Pp(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},p,S)},[t,p,d,r]),h=G(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:h}}function pb(e){return De(e)&&e.tagName==="BUTTON"}function WH(e){return De(e)&&e.tagName==="A"&&!!e.href}var ta,Ip=a(()=>{"use strict";"use client";ta=c(I(),1);it();Ue();Ee();ei();db();cR();lR()});var Mp=a(()=>{"use strict";Ip()});function ve(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var Yn=a(()=>{"use strict"});function Ke(e){let t=Ge(GH,e).current;return t.next=e,j(t.effect),t}function GH(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var ai=a(()=>{"use strict";"use client";Ee();no()});var dR=a(()=>{"use strict"});var pR=a(()=>{"use strict"});var uR=a(()=>{"use strict"});var fR=a(()=>{"use strict"});var mR=a(()=>{"use strict"});var gQ,hQ,gR=a(()=>{"use strict";Ct();gQ=Te.startingStyle,hQ=Te.endingStyle});var hR=a(()=>{"use strict";pR();uR();tR();fR();mR();dR();gR()});function JH(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var QH,eB,bR,Xi,Zi,Ap=a(()=>{"use strict";({userAgent:QH,platform:eB,maxTouchPoints:bR}=JH()),Xi=QH.toLowerCase(),Zi=eB.toLowerCase()});var mb={};yt(mb,{android:()=>yR,apple:()=>fb,ios:()=>ub,linux:()=>oB,mac:()=>wR,windows:()=>tB});var ub,xR,yR,wR,tB,oB,fb,gb=a(()=>{"use strict";Ap();ub=/^i(os$|p)/.test(Zi)||Zi==="macintel"&&bR>1,xR="android",yR=Zi===xR||Xi.includes(xR),wR=!ub&&Zi.startsWith("mac"),tB=Zi.startsWith("win"),oB=!yR&&/^(linux|chrome os)/.test(Zi),fb=wR||ub});var bb={};yt(bb,{blink:()=>rB,gecko:()=>nB,webkit:()=>hb});var hb,nB,rB,vR=a(()=>{"use strict";Ap();hb=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),nB=!hb&&Xi.includes("firefox"),rB=!hb&&Xi.includes("chrom")});var xb={};yt(xb,{voiceOver:()=>iB});var iB,_R=a(()=>{"use strict";gb();iB=fb});var yb={};yt(yb,{jsdom:()=>sB});var sB,SR=a(()=>{"use strict";Ap();sB=/jsdom|happydom/.test(Xi)});var wb={};yt(wb,{iOS:()=>aB});var aB,RR=a(()=>{"use strict";aB="@supports (-webkit-touch-callout: none)"});var Xe={};yt(Xe,{engine:()=>bb,env:()=>yb,mediaQuery:()=>wb,os:()=>mb,screenReader:()=>xb});var CR=a(()=>{"use strict";gb();vR();_R();SR();RR()});var Xo=a(()=>{"use strict";CR()});function Dp(e,t){return Ki(e)?e:t}function PR(e,t,o){return/hidden|clip/.test(e.getComputedStyle(Dp(t,o)).overflowY)}function cB(e){if(typeof document>"u")return!1;let t=ye(e);return Le(t).innerWidth-t.documentElement.clientWidth>0}function lB(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=ye(e),n=o.documentElement,r=o.body,i=Dp(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function dB(e){let t=ye(e),o=t.documentElement,n=t.body,r=Dp(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function pB(e){let t=ye(e),o=t.documentElement,n=t.body,r=Le(o),i=0,s=0,l=!1,d=Yo.create();if(Xe.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let g=r.getComputedStyle(o),b=r.getComputedStyle(n),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,ER={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},TR=o.style.scrollBehavior,kR={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let y=o.scrollHeight>o.clientHeight,S=o.scrollWidth>o.clientWidth,v=g.overflowY==="scroll"||b.overflowY==="scroll",_=g.overflowX==="scroll"||b.overflowX==="scroll",C=Math.max(0,r.innerWidth-n.clientWidth),E=Math.max(0,r.innerHeight-n.clientHeight),P=parseFloat(b.marginTop)+parseFloat(b.marginBottom),O=parseFloat(b.marginLeft)+parseFloat(b.marginRight),N=Dp(o,n);if(l=lB(e),l){o.style.scrollbarGutter=x,N.style.overflowY="hidden",N.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(o.style.overflowY="scroll"),(S||_)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:P||E?`calc(100dvh - ${P+E}px)`:"100dvh",width:O||C?`calc(100vw - ${O+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function u(){Object.assign(o.style,ER),Object.assign(n.style,kR),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=TR)}function f(){u(),d.request(p)}p();let h=ve(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&h()}}function Op(e=!0,t=null){j(()=>{if(e)return uB.acquire(t)},[e,t])}var ER,kR,TR,vb,uB,_b=a(()=>{"use strict";"use client";it();Yn();Xo();Nt();Ee();ro();Un();ER={},kR={},TR="";vb=class{lockCount=0;restore=null;timeoutLock=uo.create();timeoutUnlock=uo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=ye(t),n=o.documentElement,r=o.body,i=Le(n);if(PR(i,n,r)){let l=new i.MutationObserver(()=>{PR(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=Xe.os.ios||!cB(t);this.restore=s?dB(t):pB(t)}},uB=new vb});function So(e){e.preventDefault(),e.stopPropagation()}function IR(e){return"nativeEvent"in e}function Kn(e){return e.pointerType===""&&e.isTrusted?!0:Xe.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function oa(e){return Xe.env.jsdom?!1:!Xe.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(Xe.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Oo(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function MR(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Zo=a(()=>{"use strict";Xo()});function Lt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Do(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Sn(e,t){let o=e;for(;o;){if(Ce(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Do(o)?o.host:null)}return null}function $e(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var AR=a(()=>{"use strict";it()});var qc,Sb,Yc,Kc,Rb,Np,Lp=a(()=>{"use strict";qc="data-base-ui-focusable",Sb="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Yc="ArrowLeft",Kc="ArrowRight",Rb="ArrowUp",Np="ArrowDown"});var k={};yt(k,{align:()=>hB,anchorHidden:()=>kb,closed:()=>Eb,endingStyle:()=>mB,open:()=>Cb,side:()=>gB,startingStyle:()=>fB});var Cb,Eb,fB,mB,kb,gB,hB,DR=a(()=>{"use strict";gp();Cb="data-open",Eb="data-closed",fB=Gi,mB=zc,kb="data-anchor-hidden",gB="data-side",hB="data-align"});var Ie={};yt(Ie,{popupOpen:()=>Vp,pressed:()=>Tb});var Vp,Tb,OR=a(()=>{"use strict";Vp="data-popup-open",Tb="data-pressed"});var bB,xB,yB,wB,vB,na,NR,Rn,ra,ue=a(()=>{"use strict";Ct();DR();OR();bB={[Vp]:""},xB={[Vp]:"",[Tb]:""},yB={[Cb]:""},wB={[Eb]:""},vB={[kb]:""},na={open(e){return e?bB:null}},NR={open(e){return e?xB:null}},Rn={open(e){return e?yB:wB},anchorHidden(e){return e?vB:null}},ra={...Rn,...vo}});var BQ,Xc,Fp=a(()=>{"use strict";ue();BQ=Ie.popupOpen,Xc="data-trigger-disabled"});function ci(e,t){if(!Ce(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Xc);for(let[,n]of t.entries())if(de(n,o))return!n.hasAttribute(Xc);return!1}function Hp(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function LR(e){return e.matches("html,body")}function Sr(e){return De(e)&&e.matches(Sb)}function Ib(e){return Sn(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Sb}`)!=null}function Zc(e){return e?e.getAttribute("role")==="combobox"&&Sr(e):!1}function VR(e){if(!e||Xe.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Ji(e){return e?e.hasAttribute(qc)?e:e.querySelector(`[${qc}]`)||e:null}var mo=a(()=>{"use strict";it();Xo();AR();Lp();Fp()});function _B(e,t){return t!=null&&!Oo(t)?0:typeof e=="function"?e():e}function Cn(e,t,o){let n=_B(e,o);return typeof n=="number"?n:n?.[t]}function Mb(e){return typeof e=="function"?e():e}function Bp(e,t){return t||e==="click"||e==="mousedown"}function FR(e){return e?.includes("mouse")&&e!=="mousedown"}var Jc=a(()=>{"use strict";Zo();mo()});function SB(e,t){e.current=t.current}function Ab(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=go.useRef(o),i=go.useRef(o),s=go.useRef(null),l=go.useRef(null),d=Qe();return j(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:Cn(r.current,"open"),close:Cn(o,"close")}},[o,s,r,i]),(0,HR.jsx)(BR.Provider,{value:go.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function Db(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=go.useContext(BR),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:u,timeout:f}=r,[h,g]=go.useState(!1),b=go.useRef(o);return j(()=>{b.current=o},[o]),j(()=>{function w(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,f.clear()}if(i.current&&!o&&i.current===n){if(g(!1),l){let m=n;return f.start(l,()=>{e.select("open")||i.current&&i.current!==m||w()}),()=>{(b.current||i.current!==m)&&f.clear()}}w()}},[o,n,i,s,l,d,p,f,e]),j(()=>{if(!o)return;let w=p.current,m=i.current;f.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=n,s.current={open:0,close:Cn(d.current,"close")},m!==null&&m!==n?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,fe(ee.none))):(g(!1),w?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,f]),j(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,SB(s,d),f.clear()}},[p,i,s,n,d,f]),go.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:h}),[i,u,s,h])}var go,HR,BR,zR=a(()=>{"use strict";"use client";go=c(I(),1);ro();Ee();Jc();ut();ft();HR=c(R(),1),BR=go.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new uo,currentIdRef:{current:null},currentContextRef:{current:null}})});function io(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Qi=a(()=>{"use strict"});var jR,zp,UR,Ob=a(()=>{"use strict";jR={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},zp={...jR,position:"fixed",margin:0,top:0,left:0},UR={...jR,position:"absolute"}});var jp,WR,ia,Nb=a(()=>{"use strict";"use client";jp=c(I(),1);Ee();Xo();Ob();WR=c(R(),1),ia=jp.forwardRef(function(t,o){let[n,r]=jp.useState();return j(()=>{Xe.screenReader.voiceOver&&Xe.engine.webkit&&r("button")},[]),(0,WR.jsx)("span",{...t,ref:o,style:zp,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function Wp(e,t,o){return En(e,li(t,o))}function Zn(e,t){return typeof e=="function"?e(t):e}function Kt(e){return e.split("-")[0]}function No(e){return e.split("-")[1]}function Gp(e){return e==="x"?"y":"x"}function tl(e){return e==="y"?"height":"width"}function Ro(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ol(e){return Gp(Ro(e))}function qR(e,t,o){o===void 0&&(o=!1);let n=No(e),r=ol(e),i=tl(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Qc(s)),[s,Qc(s)]}function YR(e){let t=Qc(e);return[Up(e),t,Up(t)]}function Up(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function kB(e,t,o){switch(e){case"top":case"bottom":return o?t?$R:GR:t?GR:$R;case"left":case"right":return t?CB:EB;default:return[]}}function KR(e,t,o,n){let r=No(e),i=kB(Kt(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Up)))),i}function Qc(e){let t=Kt(e);return RB[t]+e.slice(t.length)}function TB(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function $p(e){return typeof e!="number"?TB(e):{top:e,right:e,bottom:e,left:e}}function Rr(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var li,En,di,el,Xn,RB,GR,$R,CB,EB,Cr=a(()=>{"use strict";li=Math.min,En=Math.max,di=Math.round,el=Math.floor,Xn=e=>({x:e,y:e}),RB={left:"right",right:"left",bottom:"top",top:"bottom"};GR=["left","right"],$R=["right","left"],CB=["top","bottom"],EB=["bottom","top"]});function Er(e,t){return t<0||t>=e.length}function es(e,t){return pi(e.current,{disabledIndices:t})}function sa(e,t){return pi(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function XR(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>pi(e,{startingIndex:t,decrement:n,disabledIndices:s}),u,f=!1;if(!r)u=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let h=n?-1:e.length;i&&t!==h?u=-1:(u=n?d:l,f=!0)}else u=p();return{index:Er(e,u)?-1:u,wrapped:f}}function pi(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&kr(e,i,n));return i}function kr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!ts(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function PB(e){return e.visibility==="hidden"||e.visibility==="collapse"}function ts(e,t=e?Ot(e):null){return!e||!e.isConnected||!t||PB(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var aa=a(()=>{"use strict";it()});function MB(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Do(o)?o.host:null}function Vb(e){for(let t of Array.from(e.children))if(Et(t)==="summary")return t;return null}function AB(e,t){let o=Vb(t);return!!o&&(e===o||de(o,e))}function ZR(e){let t=e?Et(e):"";return e!=null&&e.matches(IB)&&(t!=="summary"||e.parentElement!=null&&Et(e.parentElement)==="details"&&Vb(e.parentElement)===e)&&(t!=="details"||Vb(e)==null)&&(t!=="input"||e.type!=="hidden")}function JR(e){if(!ZR(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=MB(t)){let o=t!==e,n=Et(t)==="slot";if(t.hasAttribute("inert")||o&&Et(t)==="details"&&!t.open&&!AB(e,t)||t.hasAttribute("hidden")||!n&&!DB(t,o))return!1}return!0}function DB(e,t){let o=Ot(e);return t?o.display!=="none":ts(e,o)}function QR(e){let t=e.tabIndex;if(t<0){let o=Et(e);if(o==="details"||o==="audio"||o==="video"||De(e)&&e.isContentEditable)return 0}return t}function Lb(e){if(Et(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function OB(e,t){let o=Lb(e);if(!o)return!0;let n=t.find(r=>{let i=Lb(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=Lb(r);return i?.name===o.name&&i.form===o.form})===o}function eC(e){if(De(e)&&Et(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return De(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function tC(e,t){eC(e).forEach(o=>{ZR(o)&&t.push(o),tC(o,t)})}function oC(e,t,o){eC(e).forEach(n=>{De(n)&&n.matches(t)&&o.push(n),oC(n,t,o)})}function qp(e){return JR(e)&&QR(e)>=0}function Fb(e){let t=[];return tC(e,t),t.filter(JR)}function nl(e){let t=Fb(e);return t.filter(o=>QR(o)>=0&&OB(o,t))}function nC(e,t){let o=nl(e),n=o.length;if(n===0)return;let r=Lt(ye(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Yp(e){return nC(ye(e).body,1)||e}function Kp(e){return nC(ye(e).body,-1)||e}function os(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!de(o,n)}function rC(e){nl(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function Hb(e){let t=[];oC(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var IB,Xp=a(()=>{"use strict";it();Nt();mo();aa();IB='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Jo(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...Jo(e,r.id,o)])}function Bb(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var ca=a(()=>{"use strict"});function Jn(e){return`data-base-ui-${e}`}var rl=a(()=>{"use strict"});function la(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(Zp);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Oe;let s=requestAnimationFrame(i);return Zp=s,()=>{Zp===s&&(cancelAnimationFrame(s),Zp=0)}}var Zp,zb=a(()=>{"use strict";ht();Zp=0});function lC(e){return e?Do(e)?e.host:lC(e.parentNode):null}function NB(e,t,o,{mark:n=!0}){let r=sC(t,e),i=n?cC(t,aC(r),new Set(r)):[],s=[],l=[];if(o){let d=sC(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);cC(t,aC(p),new Set(p)).forEach(f=>{let h=f.getAttribute("aria-hidden"),g=h!==null&&h!=="false",b=(il.get(f)||0)+1;il.set(f,b),s.push(f),b===1&&g&&Jp.add(f),g||f.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(sl.get(d)||0)+1;sl.set(d,p),l.push(d),p===1&&d.setAttribute(iC,"")}),jb+=1,()=>{s.forEach(d=>{let p=(il.get(d)||0)-1;il.set(d,p),p||(Jp.has(d)||d.removeAttribute("aria-hidden"),Jp.delete(d))}),n&&l.forEach(d=>{let p=(sl.get(d)||0)-1;sl.set(d,p),p||d.removeAttribute(iC)}),jb-=1,jb||(il=new WeakMap,Jp=new WeakSet,sl=new WeakMap)}}function Ub(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=ye(e[0]).body;return NB(e,r,o,{mark:n})}var iC,il,Jp,sl,jb,sC,aC,cC,dC=a(()=>{"use strict";it();Nt();iC="data-base-ui-inert",il=new WeakMap,Jp=new WeakSet,sl=new WeakMap,jb=0;sC=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=lC(o);return e.contains(n)?n:null}).filter(o=>o!=null),aC=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},cC=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{Et(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var pC,Qp,LB,VB,_ee,See,uC,fC,mC,ns=a(()=>{"use strict";pC={style:{transition:"none"}},Qp="data-base-ui-click-trigger",LB="data-base-ui-swipe-ignore",VB="data-swipe-ignore",_ee=`[${LB}]`,See=`[${VB}]`,uC={fallbackAxisSide:"none"},fC={fallbackAxisSide:"end"},mC={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function eu(e={}){let{ref:t,container:o,componentProps:n=Fe,elementProps:r}=e,i=ii(),l=Gb()?.portalNode,[d,p]=lt.useState(null),[u,f]=lt.useState(null),h=G(m=>{m!==null&&f(m)}),g=lt.useRef(null);j(()=>{if(o===null){g.current&&(g.current=null,f(null),p(null));return}let m=(o&&(Rp(o)?o:o.current))??l??document.body;if(m==null){g.current&&(g.current=null,f(null),p(null));return}g.current!==m&&(g.current=m,f(null),p(m))},[o,l]);let b=ie("div",n,{ref:[t,h],props:[{id:i,[FB]:""},r]}),w=d&&b?Wb.createPortal(b,d):null;return{node:u,nodeId:lt.isValidElement(b)?b.props.id:void 0,subtree:w}}var lt,Wb,rs,gC,Gb,FB,al,tu=a(()=>{"use strict";"use client";lt=c(I(),1),Wb=c(jn(),1);it();Yn();Qi();Wc();Ee();Ue();ht();Nb();Xp();ut();ft();rl();Ne();ns();rs=c(R(),1),gC=lt.createContext(null),Gb=()=>lt.useContext(gC),FB=Jn("portal");al=lt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:u,nodeId:f,subtree:h}=eu({container:l,ref:o,componentProps:t,elementProps:p}),g=lt.useRef(null),b=lt.useRef(null),w=lt.useRef(null),m=lt.useRef(null),[x,y]=lt.useState(null),S=lt.useRef(!1),v=x?.modal,_=x?.open,C=!!x&&!x.modal&&x.open&&!!u;lt.useEffect(()=>{if(!u||v)return;function P(O){u&&O.relatedTarget&&os(O)&&(O.type==="focusin"?S.current&&(Hb(u),S.current=!1):(rC(u),S.current=!0))}return io(ve(u,"focusin",P,!0),ve(u,"focusout",P,!0))},[u,v]),j(()=>{!u||_!==!0||!S.current||(Hb(u),S.current=!1)},[_,u]);let E=lt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:b,beforeInsideRef:w,afterInsideRef:m,portalNode:u,setFocusManagerState:y}),[u]);return(0,rs.jsxs)(lt.Fragment,{children:[h,(0,rs.jsxs)(gC.Provider,{value:E,children:[C&&u&&(0,rs.jsx)(ia,{"data-type":"outside",ref:g,onFocus:P=>{if(os(P,u))w.current?.focus();else{let O=x?x.domReference:null;Kp(O)?.focus()}}}),C&&u&&(0,rs.jsx)("span",{role:d,"aria-owns":f,style:mC}),u&&Wb.createPortal(s,u),C&&u&&(0,rs.jsx)(ia,{"data-type":"outside",ref:b,onFocus:P=>{if(os(P,u))m.current?.focus();else{let O=x?x.domReference:null;Yp(O)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,fe(ee.focusOut,P.nativeEvent))}}})]})]})})});function hC(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var bC=a(()=>{"use strict"});var is,HB,BB,zB,ui,Qo,Tr=a(()=>{"use strict";"use client";is=c(I(),1),HB=c(R(),1),BB=is.createContext(null),zB=is.createContext(null),ui=()=>is.useContext(BB)?.id||null,Qo=e=>{let t=is.useContext(zB);return e??t}});function jB(e,t){let o=Le($e(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Kn(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function $b(){fi=fi.filter(e=>e.deref()?.isConnected)}function yC(e){$b(),e&&Et(e)!=="body"&&(fi.push(new WeakRef(e)),fi.length>xC&&(fi=fi.slice(-xC)))}function wC(){return $b(),fi[fi.length-1]?.deref()}function UB(e){return e?qp(e)?e:nl(e)[0]||e:null}function vC(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=Fb(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return qp(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function ll(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:h,beforeContentFocusGuardRef:g,externalTree:b,getInsideElements:w}=e,m=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:S,dataRef:v}=t.context,_=G(()=>v.current.floatingContext?.nodeId),C=r===!1,E=Zc(x)&&C,P=Ke(r),O=Ke(i),N=Ke(s),A=Ke(u),U=Ke(m),T=Qo(b),D=Gb(),M=Xt.useRef(!1),H=Xt.useRef(!1),Z=Xt.useRef(!1),B=Xt.useRef(null),L=Xt.useRef(""),F=Xt.useRef(""),q=Xt.useRef(null),W=Xt.useRef(null),Q=$o(q,g,D?.beforeInsideRef),V=$o(W,D?.afterInsideRef),$=Qe(),J=Qe(),K=po(),me=D!=null,te=Ji(y),ge=G((oe=te)=>oe?nl(oe):[]),_e=G(()=>w?.().filter(oe=>oe!=null)??[]);Xt.useEffect(()=>{if(n||!d)return;function oe(ae){ae.key==="Tab"&&de(te,Lt(ye(te)))&&ge().length===0&&!E&&So(ae)}let he=ye(te);return ve(he,"keydown",oe)},[n,te,d,E,ge]),Xt.useEffect(()=>{if(n||!m)return;let oe=ye(te);function he(){Z.current=!1}function ae(qe){let le=$e(qe),Ae=_e(),ne=de(y,le)||de(x,le)||de(D?.portalNode,le)||Ae.some(Pe=>Pe===le||de(Pe,le));Z.current=!ne,F.current=qe.pointerType||"keyboard",Sn(le,`[${Qp}]`)&&(H.current=!0,J.start(0,()=>{H.current=!1}))}function Se(){F.current="keyboard"}return io(ve(oe,"pointerdown",ae,!0),ve(oe,"pointerup",he,!0),ve(oe,"pointercancel",he,!0),ve(oe,"keydown",Se,!0),he)},[n,y,x,te,m,D,J,_e]),Xt.useEffect(()=>{if(n||!p)return;let oe=ye(te);function he(){H.current=!0,J.start(0,()=>{H.current=!1})}function ae(Ae){let ne=$e(Ae);qp(ne)&&(B.current=ne)}function Se(Ae){let ne=Ae.relatedTarget,Pe=Ae.currentTarget,ot=$e(Ae);d&&ne==null&&ot!=null&&de(y,ot)&&yC(ot),queueMicrotask(()=>{let ct=_(),z=t.context.triggerElements,X=_e(),ke=ne?.hasAttribute(Jn("focus-guard"))&&[q.current,W.current,D?.beforeInsideRef.current,D?.afterInsideRef.current,D?.beforeOutsideRef.current,D?.afterOutsideRef.current,vn(h),vn(f)].includes(ne),re=!(de(x,ne)||de(y,ne)||de(ne,y)||de(D?.portalNode,ne)||X.some(pe=>pe===ne||de(pe,ne))||z.hasMatchingElement(pe=>de(pe,ne))||ke||T&&(Jo(T.nodesRef.current,ct).find(pe=>de(pe.context?.elements.floating,ne)||de(pe.context?.elements.domReference,ne))||Bb(T.nodesRef.current,ct).find(pe=>[pe.context?.elements.floating,Ji(pe.context?.elements.floating)].includes(ne)||pe.context?.elements.domReference===ne)));if(Pe===x&&te&&vC(te),l&&Pe!==x&&!ts(ot)&&Lt(oe)===oe.body){if(De(te)&&(te.focus(),l==="popup")){K.request(()=>{te.focus()});return}let pe=ge(),Rt=B.current,pt=(Rt&&pe.includes(Rt)?Rt:null)||pe[pe.length-1]||te;De(pt)&&pt.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(E||!d)&&ne&&re&&!H.current&&(E||ne!==wC())&&(M.current=!0,t.setOpen(!1,fe(ee.focusOut,Ae)))})}function qe(){Z.current||(v.current.insideReactTree=!0,$.start(0,()=>{v.current.insideReactTree=!1}))}let le=De(x)?x:null;if(!(!y&&!le))return io(le&&ve(le,"focusout",Se),le&&ve(le,"pointerdown",he),y&&ve(y,"focusin",ae),y&&ve(y,"focusout",Se),y&&D&&ve(y,"focusout",qe,!0))},[n,x,y,te,d,T,D,t,p,l,ge,E,_,v,$,J,K,f,h,_e]),Xt.useEffect(()=>{if(n||!y||!m)return;let oe=Array.from(D?.portalNode?.querySelectorAll(`[${Jn("portal")}]`)||[]),ae=(T?Bb(T.nodesRef.current,_()):[]).find(Pe=>Zc(Pe.context?.elements.domReference||null))?.context?.elements.domReference,qe=[...[y,...oe,q.current,W.current,D?.beforeOutsideRef.current,D?.afterOutsideRef.current,..._e()],ae,vn(h),vn(f),E?x:null].filter(Pe=>Pe!=null),le=Ub(qe,{ariaHidden:d||E,mark:!1}),Ae=[y,...oe].filter(Pe=>Pe!=null),ne=Ub(Ae);return()=>{ne(),le()}},[m,n,x,y,d,D,E,T,_,f,h,_e]),j(()=>{if(!m||n||!De(te))return;L.current="",F.current="";let oe=ye(te),he=Lt(oe);queueMicrotask(()=>{let ae=P.current,Se=typeof ae=="function"?ae(A.current||""):ae;if(Se===void 0||Se===!1||de(te,he))return;let le=null,Ae=()=>(le==null&&(le=ge(te)),le[0]||te),ne;Se===!0||Se===null?ne=Ae():ne=vn(Se),ne=ne||Ae();let Pe=de(te,Lt(oe)),ot=v.current.openEvent,ct=ot?.type==="mousedown"&&Kn(ot);la(ne,{sync:ct,preventScroll:ne===te,shouldFocus(){if(!U.current)return!1;if(Pe)return!0;let z=Lt(oe);return!(z!==ne&&de(te,z))}})})},[n,m,te,ge,P,A,U,v]);let ce=Xt.useRef(null);j(()=>{if(n||!te){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let oe=ye(te),he=Lt(oe),ae=A.current==null;yC(he);function Se(le){if(le.open||(L.current=jB(le.nativeEvent,F.current)),(le.reason===ee.focusOut&&le.triggerElement?.hasAttribute(Jn("focus-guard"))||le.reason===ee.triggerHover&&le.nativeEvent.type==="mouseleave")&&(M.current=!0),le.reason===ee.outsidePress)if(le.nested)M.current=!1;else if(Kn(le.nativeEvent)||oa(le.nativeEvent))M.current=!1;else{let Ae=!1;ye(te).createElement("div").focus({get preventScroll(){return Ae=!0,!1}}),Ae?M.current=!1:M.current=!0}}S.on("openchange",Se);function qe(le){let Ae=O.current,ne=typeof Ae=="function"?Ae(le):Ae;if(ne===void 0||ne===!1)return null;ne===null&&(ne=!0);let Pe=x?.isConnected?x:null,ot=he?.isConnected&&Et(he)!=="body"?he:null,ct=ae?ot||Pe:Pe||ot;return ct||(ct=wC()||null),typeof ne=="boolean"?ct:vn(ne)||ct||null}return()=>{S.off("openchange",Se);let le=Lt(oe),Ae=_e(),ne=de(y,le)||Ae.some(X=>X===le||de(X,le))||T&&Jo(T.nodesRef.current,_(),!1).some(X=>de(X.context?.elements.floating,le)),Pe=O.current,ot=L.current,ct=qe(ot),z={cancelled:!1};ce.current=z,queueMicrotask(()=>{ce.current===z&&(ce.current=null);let X=UB(ct),ke=N.current??typeof Pe!="boolean";if(!z.cancelled&&Pe&&!M.current&&De(X)&&(!(!ke&&X!==le&&le!==oe.body)||ne)){let re={preventScroll:!0};ot==="keyboard"&&(re.focusVisible=!0),X.focus(re)}M.current=!1})}},[n,y,te,O,N,A,S,T,x,_,_e]),j(()=>{if(!Xe.engine.webkit||m||!y)return;let oe=Lt(ye(y));!De(oe)||!Sr(oe)||de(y,oe)&&oe.blur()},[m,y]),j(()=>{if(!(n||!D))return D.setFocusManagerState({modal:d,closeOnFocusOut:p,open:m,onOpenChange:t.setOpen,domReference:x}),()=>{D.setFocusManagerState(null)}},[n,D,d,m,t,p,x]),j(()=>{if(!(n||!te))return vC(te),()=>{queueMicrotask($b)}},[n,te]);let be=!n&&(d?!E:!0)&&(me||d);return(0,cl.jsxs)(Xt.Fragment,{children:[be&&(0,cl.jsx)(ia,{"data-type":"inside",ref:Q,onFocus:oe=>{if(d){let he=ge();la(he[he.length-1])}else D?.portalNode&&(M.current=!1,os(oe,D.portalNode)?Yp(x)?.focus():vn(h??D.beforeOutsideRef)?.focus())}}),o,be&&(0,cl.jsx)(ia,{"data-type":"inside",ref:V,onFocus:oe=>{d?la(ge()[0]):D?.portalNode&&(p&&(M.current=!0),os(oe,D.portalNode)?Kp(x)?.focus():vn(f??D.afterOutsideRef)?.focus())}})]})}var Xt,cl,xC,fi,_C=a(()=>{"use strict";"use client";Xt=c(I(),1);it();Yn();Qi();Ks();ai();Ue();Ee();ro();Xo();Un();Nt();Nb();mo();Zo();Xp();ca();aa();ut();ft();rl();zb();dC();tu();Tr();ns();Kh();cl=c(R(),1);xC=20,fi=[]});function pl(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=ee.triggerPress}=t,p=e.context.dataRef,u=dl.useRef(void 0),f=po(),h=Qe(),g=dl.useMemo(()=>{function b(m,x,y,S){let v=fe(d,x,y);m&&S==="touch"&&l>0?h.start(l,()=>{e.setOpen(!0,v)}):e.setOpen(m,v)}function w(m,x,y){let S=p.current.openEvent,v=e.select("domReferenceElement")!==x;return m&&v||!m||!r?!0:S&&(typeof s=="function"?s():s)?!y(S.type):!1}return{onPointerDown(m){u.current=Oo(m.pointerType,!0)&&oa(m.nativeEvent)?"virtual":m.pointerType},onMouseDown(m){let x=u.current,y=m.nativeEvent,S=e.select("open");if(m.button!==0||n==="click"||Oo(x,!0)&&i)return;let v=w(S,m.currentTarget,P=>P==="click"||P==="mousedown"),_=$e(y),C=Sr(_);if(C||x==="virtual"){b(v,y,C?_:m.currentTarget,x);return}let E=m.currentTarget;f.request(()=>{b(v,y,E,x)})},onClick(m){if(n==="mousedown-only")return;let x=u.current;if(n==="mousedown"&&x){u.current=void 0;return}if(Oo(x,!0)&&i)return;let y=e.select("open"),S=w(y,m.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");b(S,m.nativeEvent,m.currentTarget,x)},onKeyDown(){u.current=void 0}}},[p,n,i,d,e,s,r,f,h,l]);return dl.useMemo(()=>o?{reference:g}:Fe,[o,g])}var dl,SC=a(()=>{"use strict";"use client";dl=c(I(),1);Un();ro();ht();mo();Zo();ut();ft()});function WB(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,h=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),f-=o||0,h-=n||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,h=l&&t.y!=null?t.y:h),r=!0,{width:p,height:u,x:f,y:h,top:h,right:f+p,bottom:h+u,left:f}}}}function RC(e){return e!=null&&e.clientX!=null}function qb(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=Co.useRef(!1),p=Co.useRef(null),[u,f]=Co.useState(),[h,g]=Co.useState([]),b=G(S=>{e.set("positionReference",S)}),w=G((S,v,_)=>{d.current||l.current.openEvent&&!RC(l.current.openEvent)||e.set("positionReference",WB(_??s,{x:S,y:v,axis:n,dataRef:l,pointerType:u}))}),m=G(S=>{r?p.current||(w(S.clientX,S.clientY,S.currentTarget),g([])):w(S.clientX,S.clientY,S.currentTarget)}),x=Oo(u)?i:r;Co.useEffect(()=>{if(!o){b(s);return}if(!x)return;function S(){p.current?.(),p.current=null}let v=Le(i);function _(C){let E=$e(C);de(i,E)?S():w(C.clientX,C.clientY)}return!l.current.openEvent||RC(l.current.openEvent)?p.current=ve(v,"mousemove",_):b(s),S},[x,o,i,l,s,e,w,b,h]),Co.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Co.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),Co.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let y=Co.useMemo(()=>{function S(v){f(v.pointerType)}return{onPointerDown:S,onPointerEnter:S,onMouseMove:m,onMouseEnter:m}},[m]);return Co.useMemo(()=>o?{reference:y,trigger:y}:{},[o,y])}var Co,CC=a(()=>{"use strict";"use client";Co=c(I(),1);Yn();Ue();it();mo();Zo()});function GB(){return!1}function $B(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function ss(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=GB,bubbles:l,externalTree:d}=t,p=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:h}=e.context,g=Qo(d),b=G(typeof r=="function"?r:()=>!1),w=typeof r=="function"?b:r,m=w!==!1,x=G(()=>i),{escapeKey:y,outsidePress:S}=$B(l),v=so.useRef(!1),_=so.useRef(!1),C=so.useRef(!1),E=so.useRef(!1),P=so.useRef(!1),O=so.useRef(""),N=so.useRef(null),A=Qe(),U=Qe(),T=Qe(),D=G(()=>{U.clear(),f.current.insideReactTree=!1}),M=G(V=>{let $=f.current.floatingContext?.nodeId;return(g?Jo(g.nodesRef.current,$):[]).some(K=>K.context?.open&&!K.context.dataRef.current[V])}),H=G(V=>Hp(V,e.select("floatingElement"))||Hp(V,e.select("domReferenceElement"))),Z=G(V=>{s()&&e.setOpen(!1,fe(ee.triggerPress,V.nativeEvent))}),B=G(V=>{if(!p||!o||!n||V.key!=="Escape")return;let $=IR(V)?V.nativeEvent:V;if(P.current||$.isComposing||!y&&M("__escapeKeyBubbles"))return;let J=fe(ee.escapeKey,$);e.setOpen(!1,J),J.isCanceled||V.preventDefault(),!y&&!J.isPropagationAllowed&&V.stopPropagation()}),L=G(()=>{f.current.insideReactTree=!0,U.start(0,D)}),F=G(V=>{if(!p||!o||V.button!==0)return;let $=$e(V.nativeEvent);de(e.select("floatingElement"),$)&&(v.current||(v.current=!0,_.current=!1))}),q=G(V=>{!p||!o||(V.defaultPrevented||V.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});so.useEffect(()=>{function V($){$.open||(E.current=!1)}return h.on("openchange",V),()=>{h.off("openchange",V)}},[h]),so.useEffect(()=>D,[D]),so.useEffect(()=>{if(!p||!o)return p||(E.current=!1,P.current=!1,O.current="",N.current=null),D;f.current.__escapeKeyBubbles=y,f.current.__outsidePressBubbles=S;let V=new uo,$=ye(u);function J(){T.clear(),P.current=!0}function K(){P.current=!0,T.start(Xe.engine.webkit?5:0,()=>{P.current=!1})}function me(){C.current=!0,V.start(0,()=>{C.current=!1})}function te(){v.current=!1,_.current=!1}function ge(){let z=O.current,X=z==="pen"||!z?"mouse":z,ke=x(),re=typeof ke=="function"?ke():ke;return typeof re=="string"?re:re[X]}function _e(z){let X=ge();return X==="intentional"&&z.type!=="click"||X==="sloppy"&&z.type==="click"}function ce(z){let X=f.current.floatingContext?.nodeId,ke=g&&Jo(g.nodesRef.current,X).some(re=>Hp(z,re.context?.elements.floating));return H(z)||ke}function be(z){if(_e(z)){z.type!=="click"&&!H(z)&&(V.clear(),C.current=!1),D();return}if(f.current.insideReactTree){D();return}let X=$e(z),ke=`[${Jn("inert")}]`,re=Ce(X)?X.getRootNode():null,pe=Array.from((Do(re)?re:ye(e.select("floatingElement"))).querySelectorAll(ke)),Rt=e.context.triggerElements;if(X&&(Rt.hasElement(X)||Rt.hasMatchingElement(Ze=>de(Ze,X))))return;let pt=Ce(X)?X:null;for(;pt&&!qn(pt);){let Ze=Gn(pt);if(qn(Ze)||!Ce(Ze))break;pt=Ze}if(!(pe.length&&Ce(X)&&!LR(X)&&!de(X,e.select("floatingElement"))&&pe.every(Ze=>!de(pt,Ze)))){if(De(X)&&!("touches"in z)){let Ze=qn(X),Dt=Ot(X),Mo=/auto|scroll/,Jr=Ze||Mo.test(Dt.overflowX),vr=Ze||Mo.test(Dt.overflowY),Ao=Jr&&X.clientWidth>0&&X.scrollWidth>X.clientWidth,bn=vr&&X.clientHeight>0&&X.scrollHeight>X.clientHeight,Wo=Dt.direction==="rtl",xn=bn&&(Wo?z.offsetX<=X.offsetWidth-X.clientWidth:z.offsetX>X.clientWidth),Pt=Ao&&z.offsetY>X.clientHeight;if(xn||Pt)return}if(!ce(z)){if(ge()==="intentional"){if(z.detail!==0&&!Kn(z)&&!E.current)return;if(C.current){V.clear(),C.current=!1;return}}typeof w=="function"&&!w(z)||M("__outsidePressBubbles")||(e.setOpen(!1,fe(ee.outsidePress,z)),D())}}}function oe(z){ge()!=="sloppy"||z.pointerType==="touch"||!e.select("open")||!o||H(z)||be(z)}function he(z){if(ge()!=="sloppy"||!e.select("open")||!o||H(z))return;let X=z.touches[0];X&&(N.current={startTime:Date.now(),startX:X.clientX,startY:X.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},A.start(1e3,()=>{N.current&&(N.current.dismissOnTouchEnd=!1,N.current.dismissOnMouseDown=!1)}))}function ae(z,X){let ke=$e(z);if(!ke)return;let re=ve(ke,z.type,()=>{X(z),re()})}function Se(z){O.current="touch",ae(z,he)}function qe(z){A.clear(),z.type==="pointerdown"&&(z.button===0&&(E.current=!0),O.current=z.pointerType),!(z.type==="mousedown"&&N.current&&!N.current.dismissOnMouseDown)&&ae(z,X=>{X.type==="pointerdown"?oe(X):be(X)})}function le(z){if(z.type==="pointercancel"&&(E.current=!1),!v.current)return;let X=_.current;if(te(),ge()==="intentional"){if(z.type==="pointercancel"){X&&me();return}if(!ce(z)){if(X){me();return}typeof w=="function"&&!w(z)||(V.clear(),C.current=!0,D())}}}function Ae(z){if(ge()!=="sloppy"||!N.current||H(z))return;let X=z.touches[0];if(!X)return;let ke=Math.abs(X.clientX-N.current.startX),re=Math.abs(X.clientY-N.current.startY),pe=Math.sqrt(ke*ke+re*re);pe>5&&(N.current.dismissOnTouchEnd=!0),pe>10&&(be(z),A.clear(),N.current=null)}function ne(z){ae(z,Ae)}function Pe(z){ge()!=="sloppy"||!N.current||H(z)||(N.current.dismissOnTouchEnd&&be(z),A.clear(),N.current=null)}function ot(z){ae(z,Pe)}let ct=io(n&&io(ve($,"keydown",B),ve($,"compositionstart",J),ve($,"compositionend",K)),m&&io(ve($,"click",qe,!0),ve($,"pointerdown",qe,!0),ve($,"pointerup",le,!0),ve($,"pointercancel",le,!0),ve($,"mousedown",qe,!0),ve($,"mouseup",le,!0),ve($,"touchstart",Se,{capture:!0,passive:!0}),ve($,"touchmove",ne,{capture:!0,passive:!0}),ve($,"touchend",ot,{capture:!0,passive:!0})));return()=>{ct(),V.clear(),te(),C.current=!1}},[f,u,n,m,w,p,o,y,S,B,D,x,M,H,g,e,A,T]);let W=so.useMemo(()=>({onKeyDown:B,onPointerDown:Z,onClick:Z}),[B,Z]),Q=so.useMemo(()=>({onKeyDown:B,onPointerDown:q,onMouseDown:q,onClickCapture:L,onMouseDownCapture(V){L(),F(V)},onPointerDownCapture(V){L(),F(V)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[B,L,F,q]);return so.useMemo(()=>o?{reference:W,floating:Q,trigger:W}:{},[o,W,Q])}var so,EC=a(()=>{"use strict";"use client";so=c(I(),1);Yn();Qi();Nt();Ue();ro();it();Xo();Tr();ut();ft();rl();mo();Zo();ca()});var kC=a(()=>{"use strict"});var da,ou=a(()=>{"use strict";zt();ut();ft();da=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(ze(99,this.componentName,t,this.componentName));o.setOpen(!0,fe(ee.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,fe(ee.imperativeAction))}}});function TC(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),j(()=>{let f={open:l,floatingId:r,referenceElement:d,floatingElement:p};Ce(d)&&(f.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(f.positionReference=d),n.update(f)},[l,r,d,p,n]),n.context.onOpenChange=u,n.context.nested=i,n}var PC=a(()=>{"use strict";"use client";Ee();it()});function nu(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=G(r),{mounted:d,setMounted:p,transitionStatus:u}=Wn(t,!1,!1,s),f=t?!1:n;j(()=>{t&&l(!1)},[t,l]);let h=Yb.useRef(d),g=Yb.useRef(!1),b=vp(),w=()=>{h.current=!1,p(!1),i()};j(()=>{h.current=d,g.current&&(g.current=!1,!t&&d&&w())});let m=G(()=>{if(h.current){if(t){g.current=!0,b();return}w()}});return wo({enabled:d&&!t&&!f,open:t,ref:o,onComplete(){t||m()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:m}}var Yb,Kb=a(()=>{"use strict";"use client";Yb=c(I(),1);Ue();Ee();ab();Qs();oi()});function AC(e){return t=>t==="touch"?e.current:!0}function ru(e,t=!1){let o=ii(),n=ui()!=null,r=Ge(()=>e(o,n)).current;return TC({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function iu({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function IC(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function qB(e,t){let o=Xb.useRef(null);return G(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),IC(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),IC(t))})}function Zb(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function Jb(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function DC(e,t,o,n={}){let r=o.reason,i=r===ee.triggerHover,s=t&&r===ee.triggerFocus,l=!t&&(r===ee.triggerPress||r===ee.escapeKey),d=Jb(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let u=Zb(e.state,t,o.trigger,d()),f={...n.extraState,...u};s?f.instantType="focus":l?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?MC.flushSync(p):p()}function su(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=qB(e,o),s=G(d=>{let p=o.select("open"),u=o.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...p?n:null};o.update(f);return}if(u==null&&p&&!o.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(f)}}),l=G(d=>{i(d),d&&s(d)});return j(()=>(l(t.current),()=>l(null)),[l,t,o,e]),j(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function au(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=Xb.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");j(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let h=e.context.triggerElements.getById(u);if(h)n.current=u,h!==e.state.activeTriggerElement&&(p.activeTriggerElement=h);else{for(let[g,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g;break}p.activeTriggerId===void 0&&(n.current===u?f=u:n.current=null)}}else n.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let h=e.context.triggerElements.entries().next();if(!h.done){let[g,b]=h.value;p.activeTriggerId=g,p.activeTriggerElement=b,n.current=g}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),f&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let h=fe(ee.none);e.setOpen(!1,h),h.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function cu(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=nu({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return Ge(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function lu(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe})},[e])}function OC(e,t){j(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),j(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Xb,MC,pa,Qb=a(()=>{"use strict";"use client";Xb=c(I(),1),MC=c(jn(),1);ht();Wc();Ue();Ee();no();Lp();Tr();PC();Kb();ut();ft();pa={tabIndex:-1,[qc]:""}});var Qn,NC=a(()=>{"use strict";Qn=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var LC=a(()=>{"use strict"});function ul(){return{s:XB,v:void 0,o:null,p:null}}function ZB(e){return e instanceof FC?e.deref():e}function JB(e,t={}){let o=ul(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,u=!1;function f(){l>=r&&(s=o,o=ul(),l=0)}function h(){let g=o,{length:b}=arguments;for(let x=0,y=b;x<y;x++){let S=arguments[x];if(typeof S=="function"||typeof S=="object"&&S!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let _=v.get(S);_===void 0?(g=ul(),v.set(S,g)):g=_}else{let v=g.p;v===null&&(g.p=v=new Map);let _=v.get(S);_===void 0?(g=ul(),v.set(S,g),l++):g=_}}if(g.s===du)return g.v;if(s!==null){let x=s;for(let y=0,S=b;y<S;y++){let v=arguments[y],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let C=x.o;_=C!==null?C.get(v):void 0}else{let C=x.p;_=C!==null?C.get(v):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===du){let y=g;return y.s=du,y.v=x.v,f(),x.v}}let w=g,m=e.apply(null,arguments);if(p++,n){let x=ZB(d);x!=null&&n(x,m)&&(m=x,p!==0&&p--),d=typeof m=="object"&&m!==null||typeof m=="function"?new FC(m):m}return w.s=du,w.v=m,i&&f(),m}return h.clearCache=()=>{o=ul(),s=null,l=0,h.resetResultsCount()},h.resultsCount=()=>p,h.resetResultsCount=()=>{p=0},h}function QB(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function ez(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function tz(e){let t=Array.isArray(e[0])?e[0]:e;return ez(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function HC(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),QB(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let u={...o,...d},{memoize:f,memoizeOptions:h=[],argsMemoize:g=JB,argsMemoizeOptions:b=[]}=u,w=VC(h),m=VC(b),x=tz(r),y=f(function(){return i++,p.apply(null,arguments)},...w),S=!0,v=g(function(){s++;let{length:C}=x,E=new Array(C);for(let P=0;P<C;P++)E[P]=x[P].apply(null,arguments);return l=y.apply(null,E),l},...m);return Object.assign(v,{resultFunc:p,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(n,{withTypes:()=>n}),n}function oz(e){let t;return{get(o){return t&&e(t.key,o)?t.value:ex},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function nz(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return ex}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:u}=p;for(let f=0;f<u;f++){let h=p[f];if(d(h.value,l))return h}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function iz(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function tx(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=rz,maxSize:r=1,resultEqualityCheck:i}=o,s=iz(n),l=0,d=r<=1?oz(s):nz(r,s);function p(){let u=d.get(arguments);if(u===ex){if(u=e.apply(null,arguments),l++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,l!==0&&l--)}d.put(arguments,u)}return u}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var YB,KB,FC,XB,du,ex,VC,rz,ox=a(()=>{"use strict";YB=class{constructor(e){this.value=e}deref(){return this.value}},KB=()=>typeof WeakRef>"u"?YB:WeakRef,FC=KB(),XB=0,du=1;ex=Symbol("NOT_FOUND");VC=e=>Array.isArray(e)?e:[e];rz=(e,t)=>e===t});var BC=a(()=>{"use strict";ox()});var zC,sz,az,Coe,jC=a(()=>{"use strict";zt();ox();BC();zC={maxSize:1,equalityCheck:Object.is},sz=HC({memoize:tx,memoizeOptions:zC}),az=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...zC,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[f=>f,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(ze(2));return(f,h,g,b)=>{let w=f.__cacheKey__;w||(w={id:i},f.__cacheKey__=w,i+=1);let m=r.get(w);if(!m){let x=l,y=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{x=[...l.slice(0,-1),()=>y[0],s];break}case 2:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...l.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}o&&(x=[...x,o]),m=sz(...x),m.selectorArgs=y,r.set(w,m)}switch(p){case 3:m.selectorArgs[2]=b;case 2:m.selectorArgs[1]=g;case 1:m.selectorArgs[0]=h;case 0:default:}switch(p){case 0:return m(f);case 1:return m(f,h);case 2:return m(f,h,g);default:return m(f,h,g,b)}}}},Coe=az()});var WC=Ye(UC=>{"use strict";var ua=I();function cz(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var lz=typeof Object.is=="function"?Object.is:cz,dz=ua.useState,pz=ua.useEffect,uz=ua.useLayoutEffect,fz=ua.useDebugValue;function mz(e,t){var o=t(),n=dz({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return uz(function(){r.value=o,r.getSnapshot=t,nx(r)&&i({inst:r})},[e,o,t]),pz(function(){return nx(r)&&i({inst:r}),e(function(){nx(r)&&i({inst:r})})},[e]),fz(o),o}function nx(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!lz(e,o)}catch{return!0}}function gz(e,t){return t()}var hz=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?gz:mz;UC.useSyncExternalStore=ua.useSyncExternalStore!==void 0?ua.useSyncExternalStore:hz});var fl=Ye((Toe,GC)=>{"use strict";GC.exports=WC()});var qC=Ye($C=>{"use strict";var pu=I(),bz=fl();function xz(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yz=typeof Object.is=="function"?Object.is:xz,wz=bz.useSyncExternalStore,vz=pu.useRef,_z=pu.useEffect,Sz=pu.useMemo,Rz=pu.useDebugValue;$C.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=vz(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Sz(function(){function d(g){if(!p){if(p=!0,u=g,g=n(g),r!==void 0&&s.hasValue){var b=s.value;if(r(b,g))return f=b}return f=g}if(b=f,yz(u,g))return b;var w=n(g);return r!==void 0&&r(b,w)?(u=g,b):(u=g,f=w)}var p=!1,u,f,h=o===void 0?null:o;return[function(){return d(t())},h===null?void 0:function(){return d(h())}]},[t,o,n,r]);var l=wz(e,i[0],i[1]);return _z(function(){s.hasValue=!0,s.value=l},[l]),Rz(l),l}});var KC=Ye((Ioe,YC)=>{"use strict";YC.exports=qC()});function ZC(){return ix}function JC(e){rx.push(e)}function ml(e){let t=(o,n)=>{let r=Ge(Cz).current,i;try{ix=r;for(let s of rx)s.before(r);i=e(o,n);for(let s of rx)s.after(r);r.didInitialize=!0}finally{ix=void 0}return i};return t.displayName=e.displayName||e.name,t}function uu(e){return XC.forwardRef(ml(e))}function Cz(){return{didInitialize:!1}}var XC,rx,ix,fa=a(()=>{"use strict";XC=c(I(),1);no();rx=[]});function fu(e,t,o,n,r){return kz(e,t,o,n,r)}function Tz(e,t,o,n,r){let i=QC.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,sx.useSyncExternalStore)(e.subscribe,i,i)}function Pz(e,t,o,n,r){let i=ZC();if(!i)return Tz(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function Iz(e,t,o,n,r){return(0,e5.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var QC,sx,e5,Ez,kz,mu=a(()=>{"use strict";QC=c(I(),1),sx=c(fl(),1),e5=c(KC(),1);dp();fa();Ez=Xs(19),kz=Ez?Pz:Iz;JC({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,sx.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var gu,ax=a(()=>{"use strict";mu();gu=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return fu(this,t,o,n,r)}}});var as,en,t5=a(()=>{"use strict";"use client";as=c(I(),1);ax();mu();Ue();Ee();ht();en=class extends gu{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){as.useDebugValue(t);let n=this;j(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;j(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);j(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){as.useDebugValue(t);let n=this,r=o!==void 0;j(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return as.useDebugValue(t),fu(this,this.selectors[t],o,n,r)}useContextCallback(t,o){as.useDebugValue(t);let n=G(o??Oe);this.context[t]=n}useStateSetter(t){let o=as.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var hu,Mz,Az,o5,n5=a(()=>{"use strict";"use client";hu=c(I(),1),Mz=c(jn(),1),Az=c(fl(),1),o5=c(R(),1)});var ma=a(()=>{"use strict";LC();jC();mu();ax();t5();n5()});var Pr=a(()=>{"use strict";mo();ca();Zo();aa();Xp()});var Dz,ga,cx=a(()=>{"use strict";ma();bC();Pr();Dz={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},ga=class extends en{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:hC(),nested:n,triggerElements:i},Dz),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&MR(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function xu(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new ga({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Fe,inactiveTriggerProps:Fe,popupProps:Fe}}function i5(e,t){return t!==void 0&&bu(e)&&gl(e)===t}function Oz(e,t){return i5(e,t)?!0:t!==void 0&&bu(e)&&gl(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var gl,bu,r5,yu,s5=a(()=>{"use strict";ht();cx();gl=e=>e.triggerIdProp??e.activeTriggerId,bu=e=>e.openProp??e.open,r5=e=>(e.popupElement?.id??e.floatingId)||void 0;yu={open:bu,mounted:e=>e.mounted,transitionStatus:e=>bu(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:gl,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:r5,isTriggerActive:(e,t)=>t!==void 0&&gl(e)===t,isOpenedByTrigger:(e,t)=>i5(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&gl(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Oz(e,t)?r5(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function wu(e){let t=lx.useCallback(n=>e===void 0?Oe:e.subscribeStore(n),[e]),o=lx.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,a5.useSyncExternalStore)(t,o,()=>e?.serverStore)}var lx,a5,c5=a(()=>{"use strict";"use client";lx=c(I(),1),a5=c(fl(),1);ht()});var tn=a(()=>{"use strict";kC();ou();Qb();NC();s5();c5()});function dx(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=ii(),i=ui()!=null,s=Ge(()=>new ga({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new Qn,floatingId:r,syncOnly:!1,nested:i})).current;return j(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Ce(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var l5=a(()=>{"use strict";"use client";it();Wc();Ee();no();tn();Tr();cx()});function ux(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=er.useRef(!1),l=er.useRef(null),d=er.useRef(!0),p=Qe();er.useEffect(()=>{let f=e.select("domReferenceElement");if(!o)return;let h=Le(f);function g(){let m=e.select("domReferenceElement");!e.select("open")&&De(m)&&m===Lt(ye(m))&&(s.current=!0,l.current=m)}function b(){d.current=!0}function w(){d.current=!1}return io(ve(h,"blur",g),px&&ve(h,"keydown",b,!0),px&&ve(h,"pointerdown",w,!0))},[e,o]),er.useEffect(()=>{if(!o)return;function f(h){if(h.reason===ee.triggerPress||h.reason===ee.escapeKey){let g=e.select("domReferenceElement");Ce(g)&&(l.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,o,e]);let u=er.useMemo(()=>{function f(){s.current=!1,l.current=null}return{onMouseLeave(){f()},onFocus(h){let g=h.currentTarget;if(s.current){if(l.current===g)return;f()}let b=$e(h.nativeEvent);if(Ce(b)){if(px&&!h.relatedTarget){if(!d.current&&!Sr(b))return}else if(!VR(b))return}let w=ci(h.relatedTarget,e.context.triggerElements),{nativeEvent:m,currentTarget:x}=h;if(e.select("open")&&w||!n){e.setOpen(!0,fe(ee.triggerFocus,m,x));return}p.start(n,()=>{s.current||e.setOpen(!0,fe(ee.triggerFocus,m,x))})},onBlur(h){f();let g=h.relatedTarget,b=h.nativeEvent,w=Ce(g)&&g.hasAttribute(Jn("focus-guard"))&&g.getAttribute("data-type")==="outside";p.start(0,()=>{let m=e.select("domReferenceElement"),x=Lt(ye(m));!g&&x===m||de(i.current.floatingContext?.refs.floating.current,x)||de(m,x)||w||ci(g??x,e.context.triggerElements)||e.setOpen(!1,fe(ee.triggerFocus,b))})}}},[i,n,e,p]);return er.useMemo(()=>o?{reference:u,trigger:u}:{},[o,u])}var er,px,d5=a(()=>{"use strict";"use client";er=c(I(),1);Yn();Xo();Qi();Nt();ro();it();rl();mo();ut();ft();px=Xe.os.mac&&Xe.engine.webkit});function ha(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&vu.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),vu.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function _u(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=vu.get(o);i&&i!==e&&ha(i),ha(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,vu.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function ba(e){let t=e.context.dataRef.current,o=Ge(()=>t.hoverInteractionState??fx.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Zs(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var fx,vu,Su=a(()=>{"use strict";"use client";up();no();ro();Pr();fx=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new uo;restTimeout=new uo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},vu=new WeakMap});function gx(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=Qo(),u=ui(),f=ba(e),h=Qe(),g=G(()=>Bp(d.current.openEvent?.type,f.interactedInside)),b=G(()=>FR(d.current.openEvent?.type)),w=G(()=>{ha(f)});j(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,w())},[i,f,w]),mx.useEffect(()=>w,[w]),j(()=>{if(o&&i&&f.handleCloseOptions?.blockPointerEvents&&b()&&Ce(l)&&s){let m=l,x=s,y=ye(s),S=p?.nodesRef.current.find(E=>E.id===u)?.context?.elements.floating;S&&(S.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,_=S!==x?S:null,C=f.handleCloseOptions?.getScope?.()??v??_??Sn(m,"[data-rootownerid]")??y.body;return _u(f,{scopeElement:C,referenceElement:m,floatingElement:x}),()=>{w()}}},[o,i,l,s,f,b,p,u,w]),mx.useEffect(()=>{if(!o)return;function m(){return!!(p&&u&&Jo(p.nodesRef.current,u).length>0)}function x(E){let P=Cn(n,"close",f.pointerType),O=()=>{e.setOpen(!1,fe(ee.triggerHover,E)),p?.events.emit("floating.closed",E)};P?f.openChangeTimeout.start(P,O):(f.openChangeTimeout.clear(),O())}function y(E){let P=$e(E);if(!Ib(P)){f.interactedInside=!1;return}f.interactedInside=Sn(P,"[aria-haspopup]")!=null}function S(){f.openChangeTimeout.clear(),h.clear(),p?.events.off("floating.closed",_),w()}function v(E){if(m()&&p){p.events.on("floating.closed",_);return}if(ci(E.relatedTarget,e.context.triggerElements))return;let P=d.current.floatingContext?.nodeId??r,O=E.relatedTarget;if(!(p&&P&&Ce(O)&&Jo(p.nodesRef.current,P,!1).some(A=>de(A.context?.elements.floating,O)))){if(f.handler){f.handler(E);return}w(),b()&&!g()&&x(E)}}function _(E){!p||!u||m()||h.start(0,()=>{p.events.off("floating.closed",_),e.setOpen(!1,fe(ee.triggerHover,E)),p.events.emit("floating.closed",E)})}let C=s;return io(C&&ve(C,"mouseenter",S),C&&ve(C,"mouseleave",v),C&&ve(C,"pointerdown",y,!0),()=>{p?.events.off("floating.closed",_)})},[o,s,e,d,n,r,b,g,w,f,p,u,h])}var mx,p5=a(()=>{"use strict";"use client";mx=c(I(),1);Yn();Qi();Ee();Nt();Ue();ro();it();ut();ft();Tr();mo();ca();Su();Jc()});function hx(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=Nz,externalTree:p,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:h,shouldOpen:g,guardStaleOpen:b=!1}=t,{dataRef:w,events:m}=e.context,x=Qo(p),y=ba(e),S=mi.useRef(!1),v=Ke(r),_=Ke(n),C=Ke(s),E=Ke(o),P=Ke(g),O=Ke(h),N=G(()=>Bp(w.current.openEvent?.type,y.interactedInside)),A=G(()=>P.current?.()!==!1),U=G((M,H,Z)=>{let B=e.context.triggerElements;if(B.hasElement(H))return!M||!de(M,H);if(!Ce(Z))return!1;let L=Z;return B.hasMatchingElement(F=>de(F,L))&&(!M||!de(M,L))}),T=G(()=>{if(!y.handler)return;ye(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),D=G(()=>{ha(y)});return u&&(y.handleCloseOptions=r?.__options),mi.useEffect(()=>T,[T]),mi.useEffect(()=>{if(!o)return;function M(H){H.open?S.current=!1:(S.current=H.reason===ee.triggerHover,T(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return m.on("openchange",M),()=>{m.off("openchange",M)}},[o,m,y,T]),mi.useEffect(()=>{if(!o)return;function M(q,W=!0){let Q=Cn(_.current,"close",y.pointerType);Q?y.openChangeTimeout.start(Q,()=>{e.setOpen(!1,fe(ee.triggerHover,q)),x?.events.emit("floating.closed",q)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,fe(ee.triggerHover,q)),x?.events.emit("floating.closed",q))}let H=d.current??(u?e.select("domReferenceElement"):null);if(!Ce(H))return;function Z(q){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Oo(y.pointerType))return;let W=Mb(C.current),Q=Cn(_.current,"open",y.pointerType),V=$e(q),$=q.currentTarget??null,J=e.select("domReferenceElement"),K=$;if(Ce(V)&&!e.context.triggerElements.hasElement(V)){for(let ae of e.context.triggerElements.elements())if(de(ae,V)){K=ae;break}}Ce($)&&Ce(J)&&!e.context.triggerElements.hasElement($)&&de($,J)&&(K=J);let me=K==null?!1:U(J,K,V),te=e.select("open"),ge=O.current?.()??e.select("transitionStatus")==="ending",_e=!te&&ge&&S.current,ce=!me&&Ce(K)&&Ce(J)&&de(J,K)&&_e,be=W>0&&!Q,oe=me&&(te||_e)||ce,he=!te||me;if(oe){A()&&e.setOpen(!0,fe(ee.triggerHover,q,K));return}be||(Q?y.openChangeTimeout.start(Q,()=>{he&&A()&&e.setOpen(!0,fe(ee.triggerHover,q,K))}):he&&A()&&e.setOpen(!0,fe(ee.triggerHover,q,K)))}function B(q){if(N()){D();return}T();let W=e.select("domReferenceElement"),Q=ye(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let V=w.current.floatingContext??f?.();if(ci(q.relatedTarget,e.context.triggerElements))return;if(v.current&&V){e.select("open")||y.openChangeTimeout.clear();let J=d.current;y.handler=v.current({...V,tree:x,x:q.clientX,y:q.clientY,onClose(){D(),T(),E.current&&!N()&&J===e.select("domReferenceElement")&&M(q,!0)}}),Q.addEventListener("mousemove",y.handler),y.handler(q);return}(y.pointerType==="touch"?!de(e.select("floatingElement"),q.relatedTarget):!0)&&M(q)}function L(q){de(H,q.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let F=b?ve(H,"mouseout",L):void 0;return l?io(ve(H,"mousemove",Z,{once:!0}),ve(H,"mouseenter",Z),ve(H,"mouseleave",B),F):io(ve(H,"mouseenter",Z),ve(H,"mouseleave",B),F)},[T,D,w,_,e,o,v,y,u,U,N,i,l,C,d,x,E,f,O,A,b]),mi.useMemo(()=>{if(!o)return;function M(H){y.pointerType=H.pointerType}return{onPointerDown:M,onPointerEnter:M,onMouseMove(H){let{nativeEvent:Z}=H,B=H.currentTarget,L=e.select("domReferenceElement"),F=e.select("open"),q=U(L,B,H.target);if(i&&!Oo(y.pointerType))return;if(F&&q&&y.handleCloseOptions?.blockPointerEvents){let V=e.select("floatingElement");if(V){let $=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;_u(y,{scopeElement:$,referenceElement:B,floatingElement:V})}}let W=Mb(C.current);if(F&&!q||W===0||!q&&y.restTimeoutPending&&H.movementX**2+H.movementY**2<2)return;y.restTimeout.clear();function Q(){if(y.restTimeoutPending=!1,N())return;let V=e.select("open");!y.blockMouseMove&&(!V||q)&&A()&&e.setOpen(!0,fe(ee.triggerHover,Z,B))}y.pointerType==="touch"?u5.flushSync(()=>{Q()}):q&&F?Q():(y.restTimeoutPending=!0,y.restTimeout.start(W,Q))}}},[o,y,N,U,i,e,C,A])}var mi,u5,Nz,f5=a(()=>{"use strict";"use client";mi=c(I(),1),u5=c(jn(),1);Yn();Qi();Nt();Ue();ai();it();ut();ft();Tr();mo();Zo();Su();Jc();Nz={current:null}});function m5(e){return Xe.engine.webkit&&e.movementX===0&&e.movementY===0}function Cu(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function Ru(e,t){return Cu(t,e===Rb||e===Np,e===Yc||e===Kc)}function bx(e,t,o){return Cu(t,e===Np,o?e===Yc:e===Kc)||e==="Enter"||e===" "||e===""}function Lz(e,t,o){return Cu(t,o?e===Yc:e===Kc,e===Np)}function Vz(e,t,o,n){let r=o?e===Kc:e===Yc,i=e===Rb;return t==="both"||t==="horizontal"&&n?e==="Escape":Cu(t,r,i)}function xx(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:h="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:b=!0,disabledIndices:w=void 0,orientation:m="vertical",triggerOrientation:x=m,parentOrientation:y,id:S,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:C,grid:E}=t,P=E!=null,O=e.useState("open"),N=e.useState("floatingElement"),A=e.useState("domReferenceElement"),U=e.context.dataRef,T=Ji(N),D=Zc(A),M=Ke(T),H=ui(),Z=Qo(_),B=Zt.useRef(h),L=Zt.useRef(s??-1),F=Zt.useRef(null),q=Zt.useRef(!0),W=G(z=>{r(L.current===-1?null:L.current,z)}),Q=Zt.useRef(!!N),V=Zt.useRef(O),$=Zt.useRef(!1),J=Zt.useRef(!1),K=Zt.useRef(null),me=Ke(w),te=Ke(O),ge=Ke(s),_e=Ke(v),ce=po(),be=po(),oe=G(()=>{ce.cancel();function z(pe){f||(K.current=la(pe,{sync:$.current,preventScroll:!0}))}let X=o.current[L.current],ke=J.current;X&&z(X),($.current?pe=>pe():pe=>ce.request(pe))(()=>{let pe=o.current[L.current]||X;if(!pe)return;X||z(pe),Ae&&(ke||!q.current)&&pe.scrollIntoView?.({block:"nearest",inline:"nearest"})})});j(()=>{U.current.orientation=m},[U,m]),j(()=>{O||(F.current=null),(!O||h!=="auto")&&(B.current=h)},[O,h]),j(()=>{i&&(O&&N?(L.current=s??-1,B.current&&s!=null&&(J.current=!0,W())):Q.current&&(L.current=-1,W()))},[i,O,N,s,W]),j(()=>{if(i){if(!O){$.current=!1;return}if(N)if(n==null){if($.current=!1,ge.current!=null)return;if(Q.current&&(L.current=-1,oe()),(!V.current||!Q.current)&&B.current&&(F.current!=null||B.current===!0&&F.current==null)){let z=0,X=()=>{o.current[0]==null?(z<2&&(z?re=>be.request(re):queueMicrotask)(X),z+=1):(L.current=F.current==null||bx(F.current,x,u)||p?es(o):sa(o),F.current=null,W())};X()}}else Er(o.current,n)||(L.current=n,oe(),J.current=!1)}},[i,O,N,n,ge,p,o,x,u,W,oe,be]),j(()=>{if(!i||N||!Z||f||!Q.current)return;let z=Z.nodesRef.current,X=z.find(pe=>pe.id===H)?.context?.elements.floating,ke=Lt(ye(A??X??null)),re=z.some(pe=>pe.context&&de(pe.context.elements.floating,ke));X&&!re&&q.current&&X.focus({preventScroll:!0})},[i,N,A,Z,H,f]),j(()=>{V.current=O,Q.current=!!N});let he=n!=null,ae=G(z=>{if(!te.current)return;let X=o.current.indexOf(z.currentTarget);X!==-1&&(L.current!==X||n!==X)&&(L.current=X,W(z))}),Se=G(()=>y??Z?.nodesRef.current.find(z=>z.id===H)?.context?.dataRef?.current.orientation),qe=G(()=>es(o,me.current)),le=G(z=>{if(q.current=!1,$.current=!0,z.which===229||!te.current&&z.currentTarget===M.current)return;if(p&&Vz(z.key,m,u,P)){Ru(z.key,Se())||So(z),e.setOpen(!1,fe(ee.listNavigation,z.nativeEvent));let pe=C?.current??A;De(pe)&&pe.focus();return}n!=null&&n!==L.current&&!Er(o.current,n)&&(L.current=n);let X=L.current,ke=es(o,w),re=sa(o,w);if(D||(z.key==="Home"&&(So(z),L.current=ke,W(z)),z.key==="End"&&(So(z),L.current=re,W(z))),E!=null){let pe=E(z,L.current,o,m,d,u,w,ke,re);if(pe!=null&&pe!==L.current&&(L.current=pe,W(z)),m==="both")return}if(Ru(z.key,m)){So(z);let pe=Lt(z.currentTarget.ownerDocument);if(O&&!f&&de(z.currentTarget,pe)&&!o.current.some(Ze=>Ze!=null&&de(Ze,pe))){L.current=bx(z.key,m,u)?ke:re,W(z),n===L.current&&oe();return}let{index:Rt,wrapped:pt}=XR(o.current,X,{decrement:!bx(z.key,m,u),loopFocus:d,allowEscape:l,disabledIndices:w,minIndex:ke,maxIndex:re});pt&&($.current=!1),L.current=Rt,W(z)}}),Ae=Zt.useMemo(()=>({onFocus(X){$.current=!0,ae(X)},onClick({currentTarget:X}){f||X.focus({preventScroll:!0})},onMouseMove(X){m5(X)||($.current=!0,J.current=!1,g&&ae(X))},onPointerLeave(X){if(!te.current||!q.current||X.pointerType==="touch")return;$.current=!0;let ke=X.relatedTarget;if(!(!g||o.current.includes(ke))&&_e.current&&(K.current?.(),K.current=null,L.current=-1,W(X),!f)){let re=M.current,pe=Lt(ye(re));re&&de(re,pe)&&re.focus({preventScroll:!0})}}}),[ae,te,M,g,o,W,_e,f]),ne=Zt.useMemo(()=>f&&O&&he&&{"aria-activedescendant":`${S}-${n}`},[f,O,he,S,n]),Pe=Zt.useMemo(()=>({...D?{}:ne,onKeyDown(z){if(z.key==="Tab"&&z.shiftKey&&O&&!f){let X=$e(z.nativeEvent);if(X&&!de(M.current,X))return;So(z);let ke=fe(ee.focusOut,z.nativeEvent);e.setOpen(!1,ke);let re=C?.current??A;!ke.isCanceled&&De(re)&&re.focus();return}le(z)},onPointerMove(z){m5(z)||(q.current=!0)}}),[ne,le,M,D,e,O,f,A,C]),ot=Zt.useMemo(()=>{function z(re){e.setOpen(!0,fe(ee.listNavigation,re.nativeEvent,re.currentTarget))}function X(re){h==="auto"&&Kn(re.nativeEvent)&&(B.current=!f)}function ke(re){B.current=h,h==="auto"&&oa(re.nativeEvent)&&(B.current=!0)}return{onKeyDown(re){let pe=e.select("open");q.current=!1;let Rt=re.key.startsWith("Arrow"),pt=Lz(re.key,Se(),u),Ze=Ru(re.key,pe?m:x),Dt=(p?pt:Ze)||re.key==="Enter"||re.key.trim()==="";if(f&&pe&&(!p||Sr(re.currentTarget)))return le(re);if(!(!pe&&!b&&Rt)){if(Dt){let Mo=Ru(re.key,Se());F.current=p&&Mo?null:re.key}if(p){pt&&(So(re),pe?(L.current=qe(),W(re),f&&M.current?.focus()):z(re));return}Ze&&(ge.current!=null&&(L.current=ge.current),So(re),!pe&&b?z(re):le(re),pe&&W(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!f&&(L.current=-1,W(re))},onPointerDown:ke,onPointerEnter:ke,onMouseDown:X,onClick:X}},[le,h,qe,p,W,e,b,m,x,Se,u,ge,f,M]),ct=Zt.useMemo(()=>({...ne,...ot}),[ne,ot]);return Zt.useMemo(()=>i?{reference:ct,floating:Pe,item:Ae,trigger:ot}:{},[i,ct,Pe,ot,Ae])}var Zt,g5=a(()=>{"use strict";"use client";Zt=c(I(),1);Un();Ee();Nt();Ue();ai();Xo();it();ut();ft();Tr();aa();Lp();mo();zb();Zo()});function yx(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:u=null}=t,f=G(l),h=e.useState("open"),g=Qe(),b=cs.useRef(""),w=cs.useRef(u??r??-1),m=cs.useRef(null),x=G(v=>{function _(D){return n?.current[D]}function C(D){let M=_(D);return M&&!ts(M)||M?.matches(":disabled")?!1:s==null||!kr(qo,D,s)}function E(D,M,H=0){if(D.length===0)return-1;let Z=(H%D.length+D.length)%D.length,B=M.toLowerCase();for(let L=0;L<D.length;L+=1){let F=(Z+L)%D.length;if(!(!D[F]?.toLowerCase().startsWith(B)||!C(F)))return F}return-1}let P=o.current;if(b.current.length>0&&v.key===" "&&(So(v),f?.(!0)),b.current.length>0&&b.current[0]!==" "&&E(P,b.current)===-1&&v.key!==" "&&f?.(!1),P==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;h&&v.key!==" "&&(So(v),f?.(!0));let O=b.current==="";O&&(w.current=u??r??-1),P.every((D,M)=>D&&C(M)?D[0]?.toLowerCase()!==D[1]?.toLowerCase():!0)&&b.current===v.key&&(b.current="",w.current=m.current),b.current+=v.key,g.start(p,()=>{b.current="",w.current=m.current,f?.(!1)});let U=((O?u??r??-1:w.current)??0)+1,T=E(P,b.current,U);T!==-1?(i?.(T,v),m.current=T):v.key!==" "&&(b.current="",f?.(!1))}),y=G(v=>{let _=v.relatedTarget,C=e.select("domReferenceElement"),E=e.select("floatingElement");de(C,_)||de(E,_)||(g.clear(),b.current="",w.current=m.current,f?.(!1))});j(()=>{!h&&u!==null||(g.clear(),m.current=null,b.current!==""&&(b.current="",f?.(!1)))},[h,u,g,f]);let S=cs.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return cs.useMemo(()=>d?{reference:S,floating:S}:{},[d,S])}var cs,h5=a(()=>{"use strict";"use client";cs=c(I(),1);Ee();Ue();ro();ht();aa();mo();Zo()});function Eu(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function ku(e,t,o,n,r,i,s,l,d,p){let u=!1;return Eu(e,t,o,n,r,i)&&(u=!u),Eu(e,t,r,i,s,l)&&(u=!u),Eu(e,t,s,l,d,p)&&(u=!u),Eu(e,t,d,p,o,n)&&(u=!u),u}function Hz(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function Tu(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function wx(e={}){let{blockPointerEvents:t=!1}=e,o=new uo,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:u})=>{let f=s?.split("-")[0],h=!1,g=null,b=null,w=typeof performance<"u"?performance.now():0;function m(y,S){let v=performance.now(),_=v-w;if(g===null||b===null||_===0)return g=y,b=S,w=v,!1;let C=y-g,E=S-b,P=C*C+E*E,O=_*_*Fz;return g=y,b=S,w=v,P<O}function x(){o.clear(),d()}return function(S){o.clear();let v=l.domReference,_=l.floating;if(!v||!_||f==null||r==null||i==null)return;let{clientX:C,clientY:E}=S,P=$e(S),O=S.type==="mouseleave",N=de(_,P),A=de(v,P);if(N&&(h=!0,!O))return;if(A&&(h=!1,!O)){h=!0;return}if(O&&Ce(S.relatedTarget)&&de(_,S.relatedTarget))return;function U(){return!!(u&&Jo(u.nodesRef.current,p).length>0)}function T(){U()||x()}if(U())return;let D=v.getBoundingClientRect(),M=_.getBoundingClientRect(),H=r>M.right-M.width/2,Z=i>M.bottom-M.height/2,B=M.width>D.width,L=M.height>D.height,F=(B?D:M).left,q=(B?D:M).right,W=(L?D:M).top,Q=(L?D:M).bottom;if(f==="top"&&i>=D.bottom-1||f==="bottom"&&i<=D.top+1||f==="left"&&r>=D.right-1||f==="right"&&r<=D.left+1){T();return}let V=!1;switch(f){case"top":V=Tu(C,E,F,D.top+1,q,M.bottom-1);break;case"bottom":V=Tu(C,E,F,M.top+1,q,D.bottom-1);break;case"left":V=Tu(C,E,M.right-1,Q,D.left+1,W);break;case"right":V=Tu(C,E,D.right-1,Q,M.left+1,W);break;default:}if(V)return;if(h&&!Hz(C,E,D)){T();return}if(!O&&m(C,E)){T();return}let $=!1;switch(f){case"top":{let J=B?nt/2:nt*4,K=B||H?r+J:r-J,me=B?r-J:H?r+J:r-J,te=i+nt+1,ge=H||B?M.bottom-nt:M.top,_e=H?B?M.bottom-nt:M.top:M.bottom-nt;$=ku(C,E,K,te,me,te,M.left,ge,M.right,_e);break}case"bottom":{let J=B?nt/2:nt*4,K=B||H?r+J:r-J,me=B?r-J:H?r+J:r-J,te=i-nt,ge=H||B?M.top+nt:M.bottom,_e=H?B?M.top+nt:M.bottom:M.top+nt;$=ku(C,E,K,te,me,te,M.left,ge,M.right,_e);break}case"left":{let J=L?nt/2:nt*4,K=L||Z?i+J:i-J,me=L?i-J:Z?i+J:i-J,te=r+nt+1,ge=Z||L?M.right-nt:M.left,_e=Z?L?M.right-nt:M.left:M.right-nt;$=ku(C,E,ge,M.top,_e,M.bottom,te,K,te,me);break}case"right":{let J=L?nt/2:nt*4,K=L||Z?i+J:i-J,me=L?i-J:Z?i+J:i-J,te=r-nt,ge=Z||L?M.left+nt:M.right,_e=Z?L?M.left+nt:M.right:M.left+nt;$=ku(C,E,te,K,te,me,ge,M.top,_e,M.bottom);break}default:}$?h||o.start(40,T):T()}};return n.__options={...e,blockPointerEvents:t},n}var b5,Fz,nt,x5=a(()=>{"use strict";it();ro();mo();ca();b5=.1,Fz=b5*b5,nt=.5});function y5(e,t,o){let{reference:n,floating:r}=e,i=Ro(t),s=ol(t),l=tl(s),d=Kt(t),p=i==="y",u=n.x+n.width/2-r.width/2,f=n.y+n.height/2-r.height/2,h=n[l]/2-r[l]/2,g;switch(d){case"top":g={x:u,y:n.y-r.height};break;case"bottom":g={x:u,y:n.y+n.height};break;case"right":g={x:n.x+n.width,y:f};break;case"left":g={x:n.x-r.width,y:f};break;default:g={x:n.x,y:n.y}}let b=No(t);return b&&(g[s]+=h*(b==="end"?1:-1)*(o&&p?-1:1)),g}async function w5(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:h=!1,padding:g=0}=Zn(t,e),b=$p(g),m=l[h?f==="floating"?"reference":"floating":f],x=Rr(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(m)))==null||o?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:u,strategy:d})),y=f==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),v=await(i.isElement==null?void 0:i.isElement(S))&&await(i.getScale==null?void 0:i.getScale(S))||{x:1,y:1},_=Rr(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:y,offsetParent:S,strategy:d}):y);return{top:(x.top-_.top+b.top)/v.y,bottom:(_.bottom-x.bottom+b.bottom)/v.y,left:(x.left-_.left+b.left)/v.x,right:(_.right-x.right+b.right)/v.x}}async function zz(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=Kt(o),l=No(o),d=Ro(o)==="y",p=S5.has(s)?-1:1,u=i&&d?-1:1,f=Zn(t,e),{mainAxis:h,crossAxis:g,alignmentAxis:b}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return l&&typeof b=="number"&&(g=l==="end"?b*-1:b),d?{x:g*u,y:h*p}:{x:h*p,y:g*u}}var Bz,v5,_5,S5,R5,C5,E5,k5,T5=a(()=>{"use strict";Cr();Cr();Bz=50,v5=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:w5},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=y5(p,n,d),h=n,g=0,b={};for(let w=0;w<i.length;w++){let m=i[w];if(!m)continue;let{name:x,fn:y}=m,{x:S,y:v,data:_,reset:C}=await y({x:u,y:f,initialPlacement:n,placement:h,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});u=S??u,f=v??f,b[x]={...b[x],..._},C&&g<Bz&&(g++,typeof C=="object"&&(C.placement&&(h=C.placement),C.rects&&(p=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:u,y:f}=y5(p,h,d)),w=-1)}return{x:u,y:f,placement:h,strategy:r,middlewareData:b}},_5=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:h,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:w=!0,...m}=Zn(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let x=Kt(r),y=Ro(l),S=Kt(l)===l,v=await(d.isRTL==null?void 0:d.isRTL(p.floating)),_=h||(S||!w?[Qc(l)]:YR(l)),C=b!=="none";!h&&C&&_.push(...KR(l,w,b,v));let E=[l,..._],P=await d.detectOverflow(t,m),O=[],N=((n=i.flip)==null?void 0:n.overflows)||[];if(u&&O.push(P[x]),f){let D=qR(r,s,v);O.push(P[D[0]],P[D[1]])}if(N=[...N,{placement:r,overflows:O}],!O.every(D=>D<=0)){var A,U;let D=(((A=i.flip)==null?void 0:A.index)||0)+1,M=E[D];if(M&&(!(f==="alignment"?y!==Ro(M):!1)||N.every(B=>Ro(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:D,overflows:N},reset:{placement:M}};let H=(U=N.filter(Z=>Z.overflows[0]<=0).sort((Z,B)=>Z.overflows[1]-B.overflows[1])[0])==null?void 0:U.placement;if(!H)switch(g){case"bestFit":{var T;let Z=(T=N.filter(B=>{if(C){let L=Ro(B.placement);return L===y||L==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(L=>L>0).reduce((L,F)=>L+F,0)]).sort((B,L)=>B[1]-L[1])[0])==null?void 0:T[0];Z&&(H=Z);break}case"initialPlacement":H=l;break}if(r!==H)return{reset:{placement:H}}}return{}}}},S5=new Set(["left","top"]);R5=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await zz(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},C5=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:y=>{let{x:S,y:v}=y;return{x:S,y:v}}},...p}=Zn(e,t),u={x:o,y:n},f=await i.detectOverflow(t,p),h=Ro(r),g=Gp(h),b=u[g],w=u[h],m=(y,S)=>Wp(S+f[y==="y"?"top":"left"],S,S-f[y==="y"?"bottom":"right"]);s&&(b=m(g,b)),l&&(w=m(h,w));let x=d.fn({...t,[g]:b,[h]:w});return{...x,data:{x:x.x-o,y:x.y-n,enabled:{[g]:s,[h]:l}}}}}},E5=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:u=!0,crossAxis:f=!0}=Zn(e,t),h={x:r,y:i},g=Ro(s),b=Gp(g),w=h[b],m=h[g],x=Zn(p,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(o=x.mainAxis)!=null?o:0,crossAxis:(n=x.crossAxis)!=null?n:0};if(u){let _=b==="y"?"height":"width",C=l.reference[b]-l.floating[_]+y.mainAxis,E=l.reference[b]+l.reference[_]-y.mainAxis;w<C?w=C:w>E&&(w=E)}if(f){var S,v;let _=b==="y"?"width":"height",C=S5.has(Kt(s)),E=l.reference[g]-l.floating[_]+(C&&((S=d.offset)==null?void 0:S[g])||0)+(C?0:y.crossAxis),P=l.reference[g]+l.reference[_]+(C?0:((v=d.offset)==null?void 0:v[g])||0)-(C?y.crossAxis:0);m<E?m=E:m>P&&(m=P)}return{[b]:w,[g]:m}}}},k5=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=Zn(e,t),d=await r.detectOverflow(t,l),p=Kt(o),u=No(o),f=Ro(o)==="y",{width:h,height:g}=n.floating,b,w;p==="top"||p==="bottom"?(b=p,w=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=p,b=u==="end"?"top":"bottom");let m=g-d.top-d.bottom,x=h-d.left-d.right,y=li(g-d[b],m),S=li(h-d[w],x),v=t.middlewareData.shift,_=!v,C=y,E=S;v!=null&&v.enabled.x&&(E=x),v!=null&&v.enabled.y&&(C=m),_&&!u&&(f?E=h-2*En(d.left,d.right):C=g-2*En(d.top,d.bottom)),await s({...t,availableWidth:E,availableHeight:C});let P=await r.getDimensions(i.floating);return h!==P.width||g!==P.height?{reset:{rects:!0}}:{}}}}});function M5(e){let t=Ot(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=De(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=di(o)!==i||di(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function _x(e){return Ce(e)?e:e.contextElement}function xa(e){let t=_x(e);if(!De(t))return Xn(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=M5(t),s=(i?di(o.width):o.width)/n,l=(i?di(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function A5(e){let t=Le(e);return!Ep()||!t.visualViewport?jz:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Uz(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Le(e)}function ls(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=_x(e),s=Xn(1);t&&(n?Ce(n)&&(s=xa(n)):s=xa(e));let l=Uz(i,o,n)?A5(i):Xn(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&n){let h=Le(i),g=Ce(n)?Le(n):n,b=h,w=kp(b);for(;w&&g!==b;){let m=xa(w),x=w.getBoundingClientRect(),y=Ot(w),S=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*m.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*m.y;d*=m.x,p*=m.y,u*=m.x,f*=m.y,d+=S,p+=v,b=Le(w),w=kp(b)}}return Rr({width:u,height:f,x:d,y:p})}function Pu(e,t){let o=$c(e).scrollLeft;return t?t.left+o:ls($n(e)).left+o}function D5(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Pu(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function Wz(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=$n(n),l=t?Gc(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=Xn(1),u=Xn(0),f=De(n);if((f||!i)&&((Et(n)!=="body"||Ki(s))&&(d=$c(n)),f)){let g=ls(n);p=xa(n),u.x=g.x+n.clientLeft,u.y=g.y+n.clientTop}let h=s&&!f&&!i?D5(s,d):Xn(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+u.x+h.x,y:o.y*p.y-d.scrollTop*p.y+u.y+h.y}}function Gz(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function $z(e){let t=$c(e),o=e.ownerDocument.body,n=En(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=En(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Pu(e),s=-t.scrollTop;return Ot(o).direction==="rtl"&&(i+=En(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function Yz(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Le(e),i=$n(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,u=0;if(s){let h=!Ep()||t==="fixed";n?h||(p=-s.offsetLeft,u=-s.offsetTop):(l=s.width,d=s.height,h&&(p=s.offsetLeft,u=s.offsetTop))}if(Pu(i)<=0){let h=i.ownerDocument,g=h.body,b=getComputedStyle(g),w=h.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,m=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?m/2:m;x<=qz&&(l-=x)}return{width:l,height:d,x:p,y:u}}function Kz(e,t){let o=ls(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=xa(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function P5(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Yz(e,o,t);else if(t==="document")n=$z($n(e));else if(Ce(t))n=Kz(t,o);else{let r=A5(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Rr(n)}function Xz(e,t){let o=t.get(e);if(o)return o;let n=si(e,[],!1).filter(l=>Ce(l)&&Et(l)!=="body"),r=null,i=Ot(e).position==="fixed",s=i?Gn(e):e;for(;Ce(s)&&!qn(s);){let l=Ot(s),d=Cp(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(f=>f!==s):r=l,s=Gn(s)}return t.set(e,n),n}function Zz(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Gc(t)?[]:Xz(t,this._c):[].concat(o),n],l=P5(t,s[0],r),d=l.top,p=l.right,u=l.bottom,f=l.left;for(let h=1;h<s.length;h++){let g=P5(t,s[h],r);d=En(g.top,d),p=li(g.right,p),u=li(g.bottom,u),f=En(g.left,f)}return{width:p-f,height:u-d,x:f,y:d}}function Jz(e){let{width:t,height:o}=M5(e);return{width:t,height:o}}function Qz(e,t,o){let n=De(t),r=$n(t),i=o==="fixed",s=ls(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=Xn(0);if((n||!i)&&((Et(t)!=="body"||Ki(r))&&(l=$c(t)),n)){let h=ls(t,!0,i,t);d.x=h.x+t.clientLeft,d.y=h.y+t.clientTop}!n&&r&&(d.x=Pu(r));let p=r&&!n&&!i?D5(r,l):Xn(0),u=s.left+l.scrollLeft-d.x-p.x,f=s.top+l.scrollTop-d.y-p.y;return{x:u,y:f,width:s.width,height:s.height}}function vx(e){return Ot(e).position==="static"}function I5(e,t){if(!De(e)||Ot(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return $n(e)===o&&(o=o.ownerDocument.body),o}function O5(e,t){let o=Le(e);if(Gc(e))return o;if(!De(e)){let r=Gn(e);for(;r&&!qn(r);){if(Ce(r)&&!vx(r))return r;r=Gn(r)}return o}let n=I5(e,t);for(;n&&oR(n)&&vx(n);)n=I5(n,t);return n&&qn(n)&&vx(n)&&!Cp(n)?o:n||nR(e)||o}function tj(e){return Ot(e).direction==="rtl"}function N5(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function oj(e,t,o){let n=null,r,i=$n(e);function s(){var u;clearTimeout(r),(u=n)==null||u.disconnect(),n=null}function l(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let h=e.getBoundingClientRect(),{left:g,top:b,width:w,height:m}=h;if(u||t(),!w||!m)return;let x=el(b),y=el(i.clientWidth-(g+w)),S=el(i.clientHeight-(b+m)),v=el(g),C={rootMargin:-x+"px "+-y+"px "+-S+"px "+-v+"px",threshold:En(0,li(1,f))||1},E=!0;function P(O){let N=O[0].intersectionRatio;if(!N5(h,e.getBoundingClientRect()))return l();if(N!==f){if(!E)return l();N?l(!1,N):r=setTimeout(()=>{l(!1,1e-7)},1e3)}E=!1}try{n=new IntersectionObserver(P,{...C,root:i.ownerDocument})}catch{n=new IntersectionObserver(P,C)}n.observe(e)}let d=Le(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function bl(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=_x(e),u=r||i?[...p?si(p):[],...t?si(t):[]]:[];u.forEach(x=>{r&&x.addEventListener("scroll",o),i&&x.addEventListener("resize",o)});let f=p&&l?oj(p,o,i):null,h=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===p&&g&&t&&(g.unobserve(t),cancelAnimationFrame(h),h=requestAnimationFrame(()=>{var S;(S=g)==null||S.observe(t)})),o()}),p&&!d&&g.observe(p),t&&g.observe(t));let b,w=d?ls(e):null;d&&m();function m(){let x=ls(e);w&&!N5(w,x)&&o(),w=x,b=requestAnimationFrame(m)}return o(),()=>{var x;u.forEach(y=>{r&&y.removeEventListener("scroll",o),i&&y.removeEventListener("resize",o)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(b)}}var jz,qz,ej,hl,L5,V5,F5,H5,B5,Iu,Sx=a(()=>{"use strict";T5();Cr();it();jz=Xn(0);qz=25;ej=async function(e){let t=this.getOffsetParent||O5,o=this.getDimensions,n=await o(e.floating);return{reference:Qz(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};hl={convertOffsetParentRelativeRectToViewportRelativeRect:Wz,getDocumentElement:$n,getClippingRect:Zz,getOffsetParent:O5,getElementRects:ej,getClientRects:Gz,getDimensions:Jz,getScale:xa,isElement:Ce,isRTL:tj};L5=R5,V5=C5,F5=_5,H5=k5,B5=E5,Iu=(e,t,o)=>{let n=new Map,r=o??{},i={...hl,...r.platform,_c:n};return v5(e,t,{...r,platform:i})}});function Au(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!Au(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!Au(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function W5(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function z5(e,t){let o=W5(e);return Math.round(t*o)/o}function Rx(e){let t=It.useRef(e);return Mu(()=>{t.current=e}),t}function G5(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[u,f]=It.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[h,g]=It.useState(n);Au(h,n)||g(n);let[b,w]=It.useState(null),[m,x]=It.useState(null),y=It.useCallback(B=>{B!==C.current&&(C.current=B,w(B))},[]),S=It.useCallback(B=>{B!==E.current&&(E.current=B,x(B))},[]),v=i||b,_=s||m,C=It.useRef(null),E=It.useRef(null),P=It.useRef(u),O=d!=null,N=Rx(d),A=Rx(r),U=Rx(p),T=It.useCallback(()=>{if(!C.current||!E.current)return;let B={placement:t,strategy:o,middleware:h};A.current&&(B.platform=A.current),Iu(C.current,E.current,B).then(L=>{let F={...L,isPositioned:U.current!==!1};D.current&&!Au(P.current,F)&&(P.current=F,U5.flushSync(()=>{f(F)}))})},[h,t,o,A,U]);Mu(()=>{p===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,f(B=>({...B,isPositioned:!1})))},[p]);let D=It.useRef(!1);Mu(()=>(D.current=!0,()=>{D.current=!1}),[]),Mu(()=>{if(v&&(C.current=v),_&&(E.current=_),v&&_){if(N.current)return N.current(v,_,T);T()}},[v,_,T,N,O]);let M=It.useMemo(()=>({reference:C,floating:E,setReference:y,setFloating:S}),[y,S]),H=It.useMemo(()=>({reference:v,floating:_}),[v,_]),Z=It.useMemo(()=>{let B={position:o,left:0,top:0};if(!H.floating)return B;let L=z5(H.floating,u.x),F=z5(H.floating,u.y);return l?{...B,transform:"translate("+L+"px, "+F+"px)",...W5(H.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:L,top:F}},[o,l,H.floating,u.x,u.y]);return It.useMemo(()=>({...u,update:T,refs:M,elements:H,floatingStyles:Z}),[u,T,M,H,Z])}var It,j5,U5,rj,ij,Mu,Cx,Ex,kx,Tx,Px,Ix=a(()=>{"use strict";Sx();Sx();It=c(I(),1),j5=c(I(),1),U5=c(jn(),1),rj=typeof document<"u",ij=function(){},Mu=rj?j5.useLayoutEffect:ij;Cx=(e,t)=>{let o=L5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Ex=(e,t)=>{let o=V5(e);return{name:o.name,fn:o.fn,options:[e,t]}},kx=(e,t)=>({fn:B5(e).fn,options:[e,t]}),Tx=(e,t)=>{let o=F5(e);return{name:o.name,fn:o.fn,options:[e,t]}},Px=(e,t)=>{let o=H5(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Lo=a(()=>{"use strict";zR();_C();tu();SC();CC();EC();l5();d5();p5();f5();g5();h5();x5();Ix()});function $5({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,u]=Mx.useState(0),[f,h]=Mx.useState(0),g=p===0,b=ss(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let m=$e(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===m||y===m||de(m,l)&&!m?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Op(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(w,m)=>{!e.select("open")&&!e.select("mounted")||(u(w),h(m))}),j(()=>{!n&&!r&&(u(0),h(0))},[n,r]),j(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,f+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,f,t]),lu(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:f}),null}var Mx,q5=a(()=>{"use strict";"use client";Mx=c(I(),1);Ee();_b();Lo();Pr();tn()});function jt(e){let t=Du.useContext(Ax);if(!e&&t===void 0)throw new Error(ze(27));return t}var Du,Ax,tr=a(()=>{"use strict";"use client";zt();Du=c(I(),1),Ax=Du.createContext(void 0)});var ya,Dx=a(()=>{"use strict";ma();ya=class extends en{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function K5(){let e=new Qn;return new ya(Object.freeze(X5(void 0,e)),Object.freeze(Z5(e)),Y5)}function X5(e,t,o,n=!1){return{...xu(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function Z5(e){return{popupRef:Ou.createRef(),backdropRef:Ou.createRef(),internalBackdropRef:Ou.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Ou,Y5,Nu,Ox=a(()=>{"use strict";Ou=c(I(),1);ma();Dx();tn();Y5={...yu,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Nu=class extends en{constructor(t,o,n){let r=new Qn,i=X5(t,r,o,n);super(i,Z5(r),Y5)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(Zb(this.state,t,o.trigger)))}}});function Q5(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:u,triggerId:f,defaultTriggerId:h=null}=t,g=e==="drawer",b=e==="alert-dialog",w=b?!0:d,m=b||l,x=b?"alertdialog":"dialog",y=jt(!0),S=y!=null,v={modal:w,disablePointerDismissal:m,nested:S,role:x},_=ru((A,U)=>new Nu({open:r,openProp:n,activeTriggerId:h,triggerIdProp:f,...v},A,U),!0);_.useControlledProp("openProp",n),_.useControlledProp("triggerIdProp",f),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let C=_.useState("open"),E=_.useState("mounted"),P=_.useState("payload");OC(_,C),au(_);let{forceUnmount:O}=cu(C,_);J5.useImperativeHandle(p,()=>({unmount:O,close:()=>_.setOpen(!1,fe(ee.imperativeAction))}),[O,_]);let N=C||E||u!=null;return(0,xl.jsxs)(Ax.Provider,{value:_,children:[u&&(0,xl.jsx)(iu,{handle:u,store:_}),N&&(0,xl.jsx)($5,{store:_,parentContext:y?.context,isDrawer:g}),typeof o=="function"?o({payload:P}):o]})}var J5,xl,eE=a(()=>{"use strict";"use client";J5=c(I(),1);q5();tr();Ox();ut();ft();tn();xl=c(R(),1)});var tE,oE,nE=a(()=>{"use strict";"use client";tE=c(I(),1);tr();Ne();ue();oE=tE.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=jt(),p=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),h=d.useState("transitionStatus");return ie("div",t,{state:{open:p,transitionStatus:h},ref:[d.context.backdropRef,o],stateAttributesMapping:ra,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!u})})});var rE,iE,sE=a(()=>{"use strict";"use client";rE=c(I(),1);tr();Ne();Mp();ut();ft();iE=rE.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=jt(),u=p.useState("open"),{getButtonProps:f,buttonRef:h}=_n({disabled:s,native:l}),g={disabled:s};function b(w){u&&p.setOpen(!1,fe(ee.closePress,w.nativeEvent))}return ie("button",t,{state:g,ref:[o,h],props:[{onClick:b},d,f]})})});var aE,cE,lE=a(()=>{"use strict";"use client";aE=c(I(),1);tr();Ne();Ko();cE=aE.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=jt(),p=wt(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ie("p",t,{ref:o,props:[{id:p},l]})})});function Vu(){let e=Lu.useContext(Nx);if(e===void 0)throw new Error(ze(26));return e}var Lu,Nx,Fu=a(()=>{"use strict";"use client";zt();Lu=c(I(),1),Nx=Lu.createContext(void 0)});function sj(e){return De(e)&&e.tagName==="INPUT"}function Vx(e){return!!(sj(e)&&e.selectionStart!=null||De(e)&&e.tagName==="TEXTAREA")}function Fx(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=dE(e,t,"left"),p=Hu(e),u=Hu(t);o==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-u.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=dE(e,t,"top"),p=Hu(e),u=Hu(t);d-u.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-u.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function dE(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function Hu(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Bu,zu,ju,Uu,Wu,Gu,wa,Lx,pE,yl=a(()=>{"use strict";it();Pr();Bu="ArrowUp",zu="ArrowDown",ju="ArrowLeft",Uu="ArrowRight",Wu="Home",Gu="End",wa=new Set([Bu,zu,ju,Uu,Wu,Gu]),Lx="Shift",pE=[Lx,"Control","Alt","Meta"]});var uE,$u=a(()=>{"use strict";uE="--nested-dialogs"});var wse,vse,_se,Sse,fE,qu=a(()=>{"use strict";ue();wse=k.open,vse=k.closed,_se=k.startingStyle,Sse=k.endingStyle,fE="data-nested-dialog-open"});var Yu,zx=a(()=>{"use strict";Ct();ue();qu();Yu={...Rn,...vo,nestedDialogOpen(e){return e?{[fE]:""}:null}}});var mE,gE,hE,bE=a(()=>{"use strict";"use client";mE=c(I(),1);Lo();tr();Ne();Fu();oi();yl();tn();$u();zx();gE=c(R(),1),hE=mE.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=jt(),u=p.useState("descriptionElementId"),f=p.useState("disablePointerDismissal"),h=p.useState("floatingRootContext"),g=p.useState("popupProps"),b=p.useState("modal"),w=p.useState("mounted"),m=p.useState("nested"),x=p.useState("nestedOpenDialogCount"),y=p.useState("open"),S=p.useState("openMethod"),v=p.useState("titleElementId"),_=p.useState("transitionStatus"),C=p.useState("role"),E=h.useState("floatingId");Vu(),wo({open:y,ref:p.context.popupRef,onComplete(){y&&p.context.onOpenChangeComplete?.(!0)}});let P=l===void 0?AC(p.context.popupRef):l,O=x>0,N=p.useStateSetter("popupElement"),U=ie("div",t,{state:{open:y,nested:m,transitionStatus:_,nestedDialogOpen:O},props:[g,{id:E,"aria-labelledby":v,"aria-describedby":u,role:C,...pa,hidden:!w,onKeyDown(T){wa.has(T.key)&&T.stopPropagation()},style:{[uE]:x}},d],ref:[o,p.context.popupRef,N],stateAttributesMapping:Yu});return(0,gE.jsx)(ll,{context:h,openInteractionType:S,disabled:!w,closeOnFocusOut:!f,initialFocus:P,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:U})})});function va(e){return Xs(19)?e:e?"true":void 0}var Ku=a(()=>{"use strict";dp()});var xE,yE,Xu,jx=a(()=>{"use strict";xE=c(I(),1),yE=c(R(),1),Xu=xE.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,yE.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var wE,wl,vE,_E=a(()=>{"use strict";"use client";wE=c(I(),1);Ku();Lo();tr();Fu();jx();wl=c(R(),1),vE=wE.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=jt(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,wl.jsx)(Nx.Provider,{value:n,children:(0,wl.jsxs)(al,{ref:o,...r,children:[s&&l===!0&&(0,wl.jsx)(Xu,{ref:i.context.internalBackdropRef,inert:va(!d)}),t.children]})}):null})});var SE,RE,CE=a(()=>{"use strict";"use client";SE=c(I(),1);tr();Ne();Ko();RE=SE.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=jt(),p=wt(s);return d.useSyncedValueWithCleanup("titleElementId",p),ie("h2",t,{ref:o,props:[{id:p},l]})})});function EE(e){let t=vl.useRef(""),o=vl.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:vl.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var vl,kE=a(()=>{"use strict";"use client";vl=c(I(),1)});function gi(e,t){let o=TE.useRef(e),n=G(t);j(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var TE,_l=a(()=>{"use strict";"use client";TE=c(I(),1);Ee();Ue()});function Ux(e,t){let o=G((i,s)=>{(typeof e=="function"?e():e)||t(s||(Xe.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=EE(o);return Sl.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function PE(e){let[t,o]=Sl.useState(null),n=Ux(e,o);return gi(e,r=>{r&&!e&&o(null)}),Sl.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var Sl,Wx=a(()=>{"use strict";"use client";Sl=c(I(),1);Ue();kE();Xo();_l()});var IE,ME,AE=a(()=>{"use strict";"use client";zt();IE=c(I(),1);fa();tr();Ip();Ne();ue();ns();tn();Ko();Lo();Wx();ME=uu(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:u,...f}=t,h=jt(!0),b=wu(u)??h;if(!b)throw new Error(ze(79));let w=wt(d),m=b.useState("floatingRootContext"),x=b.useState("isOpenedByTrigger",w),y=b.useState("triggerPopupId",w),S=IE.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=su(w,S,b,{payload:p}),{getButtonProps:C,buttonRef:E}=_n({disabled:s,native:l}),P=pl(m),O=Ux(()=>b.select("open"),U=>{b.set("openMethod",U)}),N={disabled:s,open:x},A=b.useState("triggerProps",_);return ie("button",t,{state:N,ref:[E,o,v,S],props:[P.reference,A,O,{[Qp]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},f,C],stateAttributesMapping:na})})});var DE,OE,NE=a(()=>{"use strict";"use client";DE=c(I(),1);Ne();tr();Fu();zx();OE=DE.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=Vu(),p=jt(),u=p.useState("open"),f=p.useState("nested"),h=p.useState("transitionStatus"),g=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),w=p.useStateSetter("viewportElement"),m=g>0;return ie("div",t,{enabled:d||b,state:{open:u,nested:f,transitionStatus:h,nestedDialogOpen:m},ref:[o,w],stateAttributesMapping:Yu,props:[{role:"presentation",hidden:!b,style:{pointerEvents:u?void 0:"none"},children:s},l]})})});function LE(){return new Rl}var Rl,VE=a(()=>{"use strict";Ox();ut();ft();ou();Rl=class extends da{constructor(){super(K5(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,fe(ee.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var FE=a(()=>{"use strict"});var kae,Tae,Pae,Iae,Gx=a(()=>{"use strict";ue();kae=k.open,Tae=k.closed,Pae=k.startingStyle,Iae=k.endingStyle});var Zu=a(()=>{"use strict"});var Aae,BE=a(()=>{"use strict";ue();Aae=Ie.popupOpen});var Oae,Nae,Lae,Vae,qx=a(()=>{"use strict";ue();Oae=k.open,Nae=k.closed,Lae=k.startingStyle,Vae=k.endingStyle});var jE=a(()=>{"use strict";FE();Gx();Zu();$u();qu();BE();qx()});function WE(e){let t=UE.useRef(!0);t.current&&(t.current=!1,e())}var UE,GE=a(()=>{"use strict";"use client";UE=c(I(),1)});function $E(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var qE=a(()=>{"use strict"});function Ir(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function YE(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!$E(e,t,(n,r)=>Ir(n,r,o)):e!==t}function Yx(e,t,o){return e?e.some(n=>n===void 0?!1:Ir(t,n,o)):!1}function Cl(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Ir(n,t,o)):-1}function lj(e,t){if(t!==Kx)return n=>Yx(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function Xx(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(lj(t,o)):Cl(e,t,o);return r===-1?null:r}function KE(e,t,o,n,r,i){return Yx(n,t,r)?i!=null&&e>i&&Yx(n,o[i],r)?i:e:e===i?Xx(o,n,r,!0):i}function XE(e,t,o){return e.filter(n=>!Ir(t,n,o))}var Kx,El=a(()=>{"use strict";qE();Kx=(e,t)=>Object.is(e,t)});function Ju(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var ZE=a(()=>{"use strict"});function dj(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function ek(e){return dj(e?.[0])}function pj(e){return ek(e)?e.flatMap(t=>t.items):e}function tk(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(ek(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function Zx(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Ju(e)}function hi(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Ju(e.value):Ju(e)}function Jx(e,t,o){function n(){return Zx(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=pj(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function ok(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,QE.jsx)(JE.Fragment,{children:Jx(r,t,o)},i)),n),[])}var JE,QE,Qu=a(()=>{"use strict";"use client";JE=c(I(),1);ZE();QE=c(R(),1)});var nk,rk,Qx=a(()=>{"use strict";nk="data-valid",rk="data-invalid"});var ds,uj,sk,Ut,on=a(()=>{"use strict";Qx();ds={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},uj={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},sk={disabled:!1,...uj},Ut={valid(e){return e===null?null:e?{[nk]:""}:{[rk]:""}}}});function mt(e=!0){let t=ef.useContext(ey);if(t.setValidityData===Oe&&!e)throw new Error(ze(28));return t}var ef,fj,ey,Eo=a(()=>{"use strict";"use client";zt();ef=c(I(),1);ht();ea();on();fj={invalid:void 0,name:void 0,validityData:{state:ds,errors:[],error:"",value:"",initialValue:null},setValidityData:Oe,disabled:void 0,setTouched:Oe,setDirty:Oe,setFilled:Oe,setFocused:Oe,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:sk,registerFieldControl:Oe,validation:{getValidationProps:(e,t=Fe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Oe,getInputControl:()=>null,commit:async()=>{},change:Oe}},ey=ef.createContext(fj)});function _a(e,t,o,n,r=!0,i){let{registerFieldControl:s}=mt(),l=Ge(()=>Symbol());j(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),j(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var tf=a(()=>{"use strict";"use client";Ee();no();Eo()});function ko(){return of.useContext(mj)}var of,mj,bi=a(()=>{"use strict";"use client";of=c(I(),1);ea();mj=of.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Oe,validationMode:"onSubmit",submitCountRef:{current:0}})});function Mt(){return nf.useContext(ty)}var nf,ty,kn=a(()=>{"use strict";"use client";nf=c(I(),1);ea();ty=nf.createContext({controlId:void 0,registerControlId:Oe,resetControlId:Oe,labelId:void 0,setLabelId:Oe,messageIds:[],setMessageIds:Oe,getDescriptionProps:e=>e})});function Sa(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=Mt(),s=wt(),l=Ge(()=>Symbol()),d=oy.useRef(!1),p=oy.useRef(!1),u=G(()=>{!d.current||r===Oe||(d.current=!1,r(l.current,void 0))});return j(()=>{if(!o||r===Oe){u();return}let f;if(t!==void 0)p.current=!0,f=t;else if(p.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(l.current,f)},[t,o,r,i,s,l,u]),j(()=>u,[u]),(o?n:void 0)??t??s}var oy,rf=a(()=>{"use strict";"use client";oy=c(I(),1);Ee();Ue();no();ea();Ko();kn()});function or(){return sf.useContext(ny)?.direction??"ltr"}var sf,ny,Ra=a(()=>{"use strict";"use client";sf=c(I(),1),ny=sf.createContext(void 0)});var gce,hce,ry=a(()=>{"use strict";ue();gce=Ie.popupOpen,hce=Ie.pressed});function af(e,t,o){let{setFocused:n,focusOwnerRef:r}=mt(),i=G(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var iy=a(()=>{"use strict";"use client";Ee();Ue();Eo()});function ck(e,t){let o=gj(t);return e.clientX>=o.left-cf&&e.clientX<=o.right+cf&&e.clientY>=o.top-cf&&e.clientY<=o.bottom+cf}function gj(e){let t=e.getBoundingClientRect(),o=Le(e);if(Xe.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,l,p),h=u-t.width,g=f-t.height;return{left:t.left-h/2,right:t.right+h/2,top:t.top-g/2,bottom:t.bottom+g/2}}var cf,lk=a(()=>{"use strict";Nt();Xo();cf=5});function dk(e){return e==null?void 0:`${e}-label`}function pk(e,t){return e??t}var sy=a(()=>{"use strict";"use client"});function uk(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,u]=nn.useState(null),f=nn.useRef(null),h=Qo(o),g=nn.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=G5({...e,elements:{...g,...p&&{reference:p}}}),w=nn.useCallback(S=>{let v=Ce(S)?{getBoundingClientRect:()=>S.getBoundingClientRect(),getClientRects:()=>S.getClientRects(),contextElement:S}:S;u(v),b.refs.setReference(v)},[b.refs]),m=nn.useMemo(()=>({...b.refs,setPositionReference:w,domReference:f}),[b.refs,w]),x=nn.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),y=nn.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:m,elements:x,nodeId:t,rootStore:n}),[b,m,x,t,n,l,d]);return j(()=>{s&&(f.current=s)},[s]),j(()=>{n.context.dataRef.current.floatingContext=y;let S=h?.nodesRef.current.find(v=>v.id===t);S&&(S.context=y)}),nn.useMemo(()=>({...b,context:y,refs:m,elements:x,rootStore:n}),[b,m,x,y,n])}var nn,fk=a(()=>{"use strict";"use client";nn=c(I(),1);Ee();Ix();it();Tr()});var hj,mk,gk=a(()=>{"use strict";Cr();hj=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:u=0}=Zn(e,t)||{};if(p==null)return{};let f=$p(u),h={x:o,y:n},g=ol(r),b=tl(g),w=await s.getDimensions(p),m=g==="y",x=m?"top":"left",y=m?"bottom":"right",S=m?"clientHeight":"clientWidth",v=i.reference[b]+i.reference[g]-h[g]-i.floating[b],_=h[g]-i.reference[g],C=l.floating[S]||i.floating[b],E=v/2-_/2,P=C/2-w[b]/2-1,O=Math.min(f[x],P),N=Math.min(f[y],P),A=O,U=C-w[b]-N,T=C/2-w[b]/2+E,D=Wp(A,T,U),M=!d.arrow&&No(r)!=null&&T!==D&&i.reference[b]/2-(T<A?O:N)-w[b]/2<0,H=M?T<A?T-A:T-U:0;return{[g]:h[g]+H,data:{[g]:D,centerOffset:T-D-H,...M&&{alignmentOffset:H}},reset:M}}}),mk=(e,t)=>{let{name:o,fn:n}=hj(e);return{name:o,fn:n,options:[e,t]}}});var hk,bk=a(()=>{"use strict";hk={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var Ca,ay=a(()=>{"use strict";Ca={sideX:"left",sideY:"top"}});var lf,df,xk,yk,wk,vk,_k,cy=a(()=>{"use strict";lf="--available-width",df="--available-height",xk="--anchor-width",yk="--anchor-height",wk="--transform-origin",vk="--positioner-width",_k="--positioner-height"});function Tk(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function Ek(e,t,o){let{rects:n,placement:r}=e;return{side:Tk(t,Kt(r),o),align:No(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function pf(e){return bj(e,uk)}function bj(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:h=!1,inline:g,keepMounted:b=!1,floatingRootContext:w,mounted:m,collisionAvoidance:x,shift:y,nodeId:S,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:C}=e,E=x.side||"flip",P=x.align||"flip",O=x.fallbackAxisSide||"end",N=y?.crossAxis??!1,A=y?.rootBoundary,U=typeof o=="function"?o:void 0,T=G(U),D=U?T:o,M=Ke(o),H=Ke(m),B=or()==="rtl",[L,F]=Vo.useState(null);!m&&L!==null&&F(null);let q=_==="placement",W=L?Kt(L):null,Q=L&&q?No(L)||"center":null,V=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],$=Q||s,J=$==="center"?V:`${V}-${$}`,K=p;typeof K=="number"?K={top:K,right:K,bottom:K,left:K}:K&&(K={top:K.top||0,right:K.right||0,bottom:K.bottom||0,left:K.left||0});let me=1,te=r==="bottom"?me:0,ge=r==="top"?me:0,_e=r==="right"?me:0,ce=r==="left"?me:0,be={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:K},oe=Vo.useRef(null),he=Ke(i),ae=Ke(l),Se=typeof i!="function"?i:0,qe=typeof l!="function"?l:0,le=[];g&&le.push(g),le.push(Cx(je=>{let to=Ek(je,r,B),lo=typeof he.current=="function"?he.current(to):he.current,qt=typeof ae.current=="function"?ae.current(to):ae.current;return{mainAxis:lo,crossAxis:qt,alignmentAxis:qt}},[Se,qe,B,r]));let Ae=P==="none"&&E!=="shift",ne=!Ae&&(u||N||E==="shift"),Pe=E==="none"?null:Tx({...be,padding:{top:K.top+me+te,right:K.right+me+ce,bottom:K.bottom+me+ge,left:K.left+me+_e},mainAxis:!N&&E==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:O}),ot=Ae?null:Ex({...be,rootBoundary:A,mainAxis:P!=="none",crossAxis:ne,limiter:u||N?void 0:kx(je=>{if(!oe.current)return{};let{width:to,height:lo}=oe.current.getBoundingClientRect(),qt=Ro(Kt(je.placement)),zn=qt==="y"?to:lo,yo=qt==="y"?K.left+K.right:K.top+K.bottom;return{offset:zn/2+yo/2}})},[be,u,N,A,K,P]);E==="shift"||P==="shift"||$==="center"?le.push(ot,Pe):le.push(Pe,ot),le.push(Px({...be,apply({elements:{floating:je},availableWidth:to,availableHeight:lo,rects:qt}){if(!H.current)return;let zn=je.style;zn.setProperty(Rk,`${to}px`),zn.setProperty(Ck,`${lo}px`);let yo=Le(je).devicePixelRatio||1,{x:$s,y:Ve,width:gt,height:oo}=qt.reference,yn=(Math.round(($s+gt)*yo)-Math.round($s*yo))/yo,wn=(Math.round((Ve+oo)*yo)-Math.round(Ve*yo))/yo;zn.setProperty(xk,`${yn}px`),zn.setProperty(yk,`${wn}px`)}}),mk(je=>({element:oe.current||ye(je.elements.floating).createElement("div"),padding:oe.current?f:0}),[f]),{name:"transformOrigin",fn(je){let{elements:{floating:to},middlewareData:lo,placement:qt,platform:zn,rects:yo,y:$s}=je,Ve=Kt(qt),gt=No(qt),oo=Ro(Ve)==="y",yn=oe.current,wn=typeof i=="function"?i(Ek(je,r,B)):i,Qr;if(!yn&&gt&&Math.abs(oo?lo.shift?.x||0:lo.shift?.y||0)<=1)Qr=gt==="start"===(oo&&zn.isRTL?.(to)===!0)?"100%":"0%";else{let Nc=oo?lo.arrow?.x||0:lo.arrow?.y||0,Vh=oo?yn?.clientWidth||0:yn?.clientHeight||0;Qr=`${Nc+Vh/2}px`}let qs=Ve==="top"||Ve==="left"?`calc(100% + ${wn}px)`:`${-wn}px`;return ne&&oo&&Math.abs(lo.shift?.y||0)>wn&&(qs=`${yo.reference.y+yo.reference.height/2-$s}px`),to.style.setProperty(wk,oo?`${Qr} ${qs}`:`${qs} ${Qr}`),{}}},hk,v),j(()=>{!m&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[m,w]);let ct=Vo.useMemo(()=>({ancestorScroll:!h,elementResize:!h&&typeof ResizeObserver<"u",layoutShift:!h&&typeof IntersectionObserver<"u"}),[h]),{refs:z,elements:X,x:ke,y:re,middlewareData:pe,update:Rt,placement:pt,context:Ze,isPositioned:Dt,floatingStyles:Mo}=t({rootContext:w,open:b?m:void 0,placement:J,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...je)=>bl(...je,ct),nodeId:S,externalTree:C}),{sideX:Jr,sideY:vr}=pe.adaptiveOrigin||Ca,Ao=Dt?n:"fixed",bn=Vo.useMemo(()=>{let je;return Dt?v?je={position:Ao,[Jr]:ke,[vr]:re}:je={...Mo,position:Ao}:je={position:Ao,top:0,left:0},je[Rk]="100vw",je[Ck]="100vh",Dt||(je.opacity=0),je},[v,Ao,Jr,ke,vr,re,Mo,Dt]),Wo=Vo.useRef(null);j(()=>{if(!m)return;let je=M.current,to=typeof je=="function"?je():je,qt=(kk(to)?to.current:to)||null||null;qt!==Wo.current&&(z.setPositionReference(qt),Wo.current=qt)},[m,z,D,M]),Vo.useEffect(()=>{if(!m)return;let je=M.current;typeof je!="function"&&kk(je)&&je.current!==Wo.current&&(z.setPositionReference(je.current),Wo.current=je.current)},[m,z,D,M]),Vo.useEffect(()=>{if(b&&m&&X.reference&&X.floating)return bl(X.reference,X.floating,Rt,ct)},[b,m,X,Rt,ct]);let xn=Kt(pt),Pt=Tk(r,xn,B),Go=No(pt)||"center",Hn=!!pe.hide?.referenceHidden;j(()=>{_&&m&&Dt&&(xn!==V||q&&Go!==$)&&F(pt)},[_,q,m,Dt,pt,xn,Go,V,$]);let Bn=Vo.useMemo(()=>({position:"absolute",top:pe.arrow?.y,left:pe.arrow?.x}),[pe.arrow]),Wi=pe.arrow?.centerOffset!==0;return Vo.useMemo(()=>({positionerStyles:bn,arrowStyles:Bn,arrowRef:oe,arrowUncentered:Wi,side:Pt,align:Go,physicalSide:xn,anchorHidden:Hn,refs:z,context:Ze,isPositioned:Dt,update:Rt}),[bn,Bn,oe,Wi,Pt,Go,xn,Hn,z,Ze,Dt,Rt])}function kk(e){return e!=null&&"current"in e}var Vo,Rk,Ck,ly=a(()=>{"use strict";"use client";Vo=c(I(),1);Cr();Nt();Ee();ai();Ue();Lo();fk();Ra();gk();bk();ay();cy();Rk=lf,Ck=df});function Ea(e){return e==="starting"?pC:Fe}var uf=a(()=>{"use strict";ht();ns()});function ff(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ie("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Ea(n),r],stateAttributesMapping:Rn})}var dy=a(()=>{"use strict";"use client";ue();Ne();uf()});function Ik(e,t,o,n){let[r,i]=Pk.useState(!1);j(()=>{if(!e||!t||o==null){i(!1);return}let s=ye(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-xj)},[e,t,o]),Op(e&&(!t||r),n)}var Pk,xj,Mk=a(()=>{"use strict";"use client";Pk=c(I(),1);Nt();_b();Ee();xj=20});var Ak,Dk,Ok=a(()=>{"use strict";"use client";Ak=c(I(),1);Ne();Dk=Ak.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ie("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var Nk=a(()=>{"use strict"});var sle,ale,Lk=a(()=>{"use strict";ue();sle=Ie.popupOpen,ale=Ie.pressed});var Vk=a(()=>{"use strict"});var lle,dle,ple,py=a(()=>{"use strict";ue();lle=Ie.popupOpen,dle=k.startingStyle,ple=k.endingStyle});var Fk=a(()=>{"use strict";py()});var mle,gle,hle,ble,uy=a(()=>{"use strict";ue();mle=k.open,gle=k.closed,hle=k.startingStyle,ble=k.endingStyle});var fy=a(()=>{"use strict"});var yle,wle,vle,_le,Sle,my=a(()=>{"use strict";ue();yle=k.open,wle=k.closed,vle=k.anchorHidden,_le=k.side,Sle=k.align});var Cle,Ele,kle,Tle,Ple,Ile,Mle,gy=a(()=>{"use strict";ue();Cle=k.open,Ele=k.closed,kle=k.startingStyle,Tle=k.endingStyle,Ple=k.side,Ile=k.align,Mle=k.anchorHidden});var Dle,Ole,Nle,Lle,hy=a(()=>{"use strict";ue();Dle=k.open,Ole=k.closed,Nle=k.side,Lle=k.align});var Wk=a(()=>{"use strict"});var Gk=a(()=>{"use strict"});var xi=a(()=>{"use strict"});var $k=a(()=>{"use strict";Nk();Lk();ry();Vk();Fk();uy();fy();my();gy();hy();Gk();xi()});var qk,by,Yk=a(()=>{"use strict";"use client";qk=c(I(),1);Ip();Ne();by=qk.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:u,buttonRef:f}=_n({disabled:i,focusableWhenDisabled:s,native:l});return ie("button",t,{state:{disabled:i},ref:[o,f],props:[p,u]})})});var Kk=a(()=>{"use strict"});var xy=a(()=>{"use strict";Yk();Kk()});var Xk=a(()=>{"use strict"});function gf(){return mf.useContext(yy)}var mf,yy,hf=a(()=>{"use strict";"use client";mf=c(I(),1),yy=mf.createContext({disabled:!1})});var Zk=a(()=>{"use strict"});var Gle,$le,Jk=a(()=>{"use strict";Ct();Gle=Te.startingStyle,$le=Te.endingStyle});var Qk=a(()=>{"use strict";Zk();Xk();Jk()});function us(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var bf=a(()=>{"use strict"});function _y(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function e2(e,t){let o=null;for(let n of e.keys())if(_y(n,t)){if(!n.validity.valid)return n;o??=n}return o}function t2(e){return{...ds,valid:!e,customError:e}}function vy(e){return e&&e.validationMessage?[e.validationMessage]:[]}function o2(e){let{elementRef:t,formRef:o}=ko(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:h}=e,{controlId:g,getDescriptionProps:b}=Mt(),w=Qe(),m=Mr.useRef(null),x=Ge(()=>new Map).current,y=Mr.useRef(0),S=Mr.useRef(null),v=Mr.useCallback((O,N)=>(x.set(O,N),()=>{x.delete(O)}),[x]),_=G(()=>{let O=e2(x,t.current);return O&&x.get(O)?.controlRef.current||null}),C=G(async(O,N=!1)=>{y.current+=1;let A=y.current;function U(V,$=l){let J=h.current??g;if(J==null)return;let K=o.current.fields.get(J);if(!K)return;let me=us(V,$);o.current.fields.set(J,{...K,validityData:me})}function T(V,$){let J=V.valid===!1?$:[];return{value:O,state:V,error:J[0]??"",errors:J,initialValue:i.initialValue}}function D(V,$){let J=V.validity.customError?V.validationMessage:"",K=$.replace(/\r\n?/g,`
`);V.setCustomValidity(K),S.current=[V,K,J]}function M(){let V=S.current;S.current=null,V&&(!V[0].willValidate||V[0].validationMessage===V[1])&&V[0].setCustomValidity(V[2])}function H(V,$,J){let K=T(V,$);U(K,J),n(K)}function Z(V){let $=wy.reduce((K,me)=>(K[me]=V.validity[me],K),{}),J=!1;for(let K of wy)if(K!=="valid"){if(K==="valueMissing"&&$[K])J=!0;else if($[K])return $}return J&&!d.current&&($.valid=!0,$.valueMissing=!1),$}function B(){return x.size>0?e2(x,t.current):m.current}let L=B();function F(){return L=B(),L?.willValidate?Z(L):t2(!1)}if(N){if(p.valid!==!1||!L)return;if(!L.validity.valueMissing){M();let V=B(),$=V?.validity.customError?vy(V):[];H(t2($.length>0),$,!1);return}for(let V of wy)if(V!=="valid"&&V!=="valueMissing"&&V!=="customError"&&L.validity[V])return}w.clear(),M();let q=F(),W=vy(L),Q=u();if(W.length===0||Q){let V=Array.from(o.current.fields.values()).reduce((K,me)=>(me.name&&(K[me.name]=me.getValue()),K),{}),$=r(O,V),J;if(typeof $=="object"&&$!==null&&"then"in $){if(q.valid===!1?H(q,W):(f==="onSubmit"||!i.state.customError)&&(q.valid=null,H(q,W)),J=await $,A!==y.current)return;q=F()}else J=$;W=J?[].concat(J).filter(Boolean):[],W.length>0?(q.valid=!1,q.customError=!0,L?.willValidate&&D(L,W.join(`
`))):W=vy(L)}H(q,W)}),E=G((O,N=!1)=>{if(w.clear(),y.current+=1,N)return;let A=u();A&&O!==""&&s?w.start(s,()=>{C(O)}):C(O,!A)}),P=Mr.useCallback((O,N={})=>Je(b(N),p.valid===!1&&!p.disabled&&!O?{"aria-invalid":!0}:Fe),[b,p.disabled,p.valid]);return Mr.useMemo(()=>({getValidationProps:P,inputRef:m,registeredInputs:x,registerInput:v,getInputControl:_,commit:C,change:E}),[P,x,v,_,C,E])}var Mr,wy,Sy=a(()=>{"use strict";"use client";Mr=c(I(),1);ht();ro();Ue();no();kn();ei();on();bi();bf();wy=Object.keys(ds)});var n2=a(()=>{"use strict"});var r2=a(()=>{"use strict";n2()});var i2=a(()=>{"use strict"});var s2=a(()=>{"use strict"});var ade,cde,a2=a(()=>{"use strict";Ct();ade=Te.startingStyle,cde=Te.endingStyle});var c2=a(()=>{"use strict";s2();a2();eR();i2();QS()});function l2(e,t){let o=wt(e);return j(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var d2=a(()=>{"use strict";"use client";Ee();Ko()});function xf(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=Mt(),d=G(g=>{l(g),r?.(g)}),p=l2(t,d),u=s??o;function f(g){if(i){i(g,u);return}if(!u)return;let b=Oj(g.currentTarget,u);De(b)&&Nj(b)}function h(g){let b=$e(g.nativeEvent);Sn(b,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!n&&f(g))}return n?{id:p,htmlFor:u,onMouseDown:h}:{id:p,onClick:h,onPointerDown(g){g.preventDefault()}}}function Oj(e,t){let o=e.getRootNode();for(;Do(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return ye(e).getElementById(t)}function Nj(e){e.focus({focusVisible:!0})}var Ry=a(()=>{"use strict";"use client";it();Nt();Ue();Pr();d2();kn()});var ka,p2,u2=a(()=>{"use strict";"use client";ka=c(I(),1);Qs();oi();Ne();Ct();p2=ka.memo(ka.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=ka.useRef(null),{transitionStatus:u,setMounted:f}=Wn(l),g=ie("span",t,{ref:[o,p],state:{selected:l,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:vo});return wo({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||f(!1)}}),g}))});var f2=a(()=>{"use strict"});var m2=a(()=>{"use strict"});var Ede,kde,g2=a(()=>{"use strict";ue();Ede=Ie.popupOpen,kde=Ie.pressed});var Pde,Ide,h2=a(()=>{"use strict";Ct();Pde=Te.startingStyle,Ide=Te.endingStyle});var b2=a(()=>{"use strict";f2();ry();m2();g2();uy();fy();my();gy();hy();Wk();h2();py();xi()});var Cy=a(()=>{"use strict"});function y2(e){let t=yf.useContext(Bj);if(t===void 0&&!e)throw new Error(ze(69));return t}var yf,Bj,w2=a(()=>{"use strict";"use client";zt();yf=c(I(),1),Bj=yf.createContext(void 0)});function wf(e){let[t,o]=v2.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var v2,Ey=a(()=>{"use strict";"use client";v2=c(I(),1)});function ky(e){let t=Ot(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=De(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(di(o)!==i||di(n)!==s)&&(o=i,n=s),{width:o,height:n}}var _2=a(()=>{"use strict";Cr();it()});var kl,Tl,Ty=a(()=>{"use strict";kl="--popup-width",Tl="--popup-height"});function C2(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=Js(t,!0),u=po(),f=Sf.useRef(null),h=G(i),g=G(s),b=Sf.useMemo(()=>zj(l,d),[l,d]);j(()=>{if(!r){f.current=null;return}if(!t||!o)return;let w=R2(t,b);Py(t,"auto");let m=_f(t,"position","static"),x=_f(t,"transform","none"),y=_f(t,"scale","1"),S=R2(o,{[lf]:"max-content",[df]:"max-content"});function v(){m(),x(),S(),y()}if(h?.(),f.current===null){vf(o,"max-content");let P=ky(t);return f.current=P,vf(o,P),v(),g?.(null,P),w}vf(o,"max-content");let _=f.current,C=ky(t);f.current=C,Py(t,_),v(),g?.(_,C),vf(o,C);let E=new AbortController;return u.request(()=>{Py(t,C),p(()=>{t.style.setProperty(kl,"auto"),t.style.setProperty(Tl,"auto")},E.signal)}),()=>{E.abort(),u.cancel(),w()}},[n,t,o,p,u,r,h,g,b])}function zj(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Fe:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function _f(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function R2(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(_f(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Oe}function Py(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(kl,o),e.style.setProperty(Tl,n)}function vf(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(vk,o),e.style.setProperty(_k,n)}var Sf,E2=a(()=>{"use strict";"use client";Sf=c(I(),1);Un();Ee();Ue();ht();bp();_2();Ty();cy()});var k2,T2,Rf,P2=a(()=>{"use strict";"use client";k2=c(I(),1);Ra();T2=c(R(),1),Rf=function(t){let{direction:o="ltr"}=t,n=k2.useMemo(()=>({direction:o}),[o]);return(0,T2.jsx)(ny.Provider,{value:n,children:t.children})}});var I2=a(()=>{"use strict";P2();Ra()});var Cf=a(()=>{"use strict";I2()});var M2,A2=a(()=>{"use strict";Nt();Cr();ay();M2={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=Le(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:Ca};let f=await i.getOffsetParent?.(r),h={width:0,height:0};if(s==="fixed"&&d?.visualViewport)h={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let y=ye(r);h={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(f)&&(h=await i.getDimensions(f));let g=Kt(l),b=t,w=o;g==="left"&&(b=h.width-(t+n.width)),g==="top"&&(w=h.height-(o+n.height));let m=g==="left"?"right":Ca.sideX,x=g==="top"?"bottom":Ca.sideY;return{x:b,y:w,data:{sideX:m,sideY:x}}}}});var D2,O2=a(()=>{"use strict";D2="data-activation-direction"});function F2(e){let{store:t,side:o,children:n}=e,r=or(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),h=wf(l?i:null),g=Gj(s,d),b=Jt.useRef(null),[w,m]=Jt.useState(null),[x,y]=Jt.useState(null),S=Jt.useRef(null),v=Jt.useRef(null),_=Js(S,!0),C=po(),E=Jt.useRef(null),[P,O]=Jt.useState(null),[N,A]=Jt.useState(!1);j(()=>(t.set("adaptiveOrigin",M2),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let U=G(()=>{S.current?.style.setProperty("animation","none"),S.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),T=G(L=>{S.current?.style.removeProperty("animation"),S.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),L&&O(L)}),D=G(()=>{E.current?.abort();let L=new AbortController;E.current=L,_(()=>{m(null),O(null),b.current=null},L.signal)}),M=Jt.useRef(null);j(()=>{(!l||!p)&&(M.current=null)},[l,p]),j(()=>{if(l&&i&&h&&i!==h&&M.current!==i&&b.current){m(b.current),A(!0);let L=Wj(h,i);y(L),M.current=i}},[l,i,h]),j(()=>{w!=null&&(E.current?.abort(),A(!0),C.request(()=>{L2.flushSync(()=>{A(!1)}),D()}))},[g,w,D,C]),j(()=>{let L=S.current;if(!L)return;let F=ye(L).createElement("div");for(let q of Array.from(L.childNodes))F.appendChild(q.cloneNode(!0));b.current=F});let H=w!=null,Z;H?Z=(0,Ta.jsxs)(Jt.Fragment,{children:[(0,Ta.jsx)("div",{"data-previous":!0,inert:va(!0),ref:v,style:{...P?{[kl]:`${P.width}px`,[Tl]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":N?void 0:""},"previous"),(0,Ta.jsx)("div",{"data-current":!0,ref:S,"data-starting-style":N?"":void 0,children:n},g)]}):Z=(0,Ta.jsx)("div",{"data-current":!0,ref:S,children:n},g),j(()=>{let L=v.current;!L||!w||L.replaceChildren(...Array.from(w.childNodes))},[w]),C2({popupElement:u,positionerElement:f,mounted:p,content:d,onMeasureLayout:U,onMeasureLayoutComplete:T,side:o,direction:r});let B={activationDirection:Uj(x),transitioning:H};return{children:Z,state:B}}function Uj(e){if(e)return`${N2(e.horizontal,5,"right","left")} ${N2(e.vertical,5,"down","up")}`}function N2(e,t,o,n){return e>t?o:e<-t?n:""}function Wj(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Gj(e,t){let[o,n]=Jt.useState(0),r=Jt.useRef(e),i=Jt.useRef(t),s=Jt.useRef(!1);return j(()=>{let l=r.current,d=i.current,p=e!==l,u=t!==d;p?(n(f=>f+1),s.current=!u):s.current&&u&&(n(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var Jt,L2,Ta,V2,H2=a(()=>{"use strict";"use client";Jt=c(I(),1),L2=c(jn(),1);Ku();Un();Ey();Ee();Ue();Nt();bp();E2();Cf();A2();Ty();O2();Ta=c(R(),1),V2={activationDirection:e=>e?{[D2]:e}:null}});function Ef(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var Iy=a(()=>{"use strict"});var B2=a(()=>{"use strict"});var gpe,hpe,bpe,xpe,My=a(()=>{"use strict";ue();gpe=k.open,hpe=k.closed,bpe=k.side,xpe=k.align});var wpe,vpe,_pe,Spe,Ay=a(()=>{"use strict";ue();wpe=k.open,vpe=k.closed,_pe=k.startingStyle,Spe=k.endingStyle});var Cpe,Epe,Dy=a(()=>{"use strict";Ct();Cpe=Te.startingStyle,Epe=Te.endingStyle});var Oy=a(()=>{"use strict"});var Ny=a(()=>{"use strict"});var Tpe,Ppe,Ipe,Mpe,Ape,Dpe,Ly=a(()=>{"use strict";ue();Tpe=k.open,Ppe=k.closed,Ipe=k.startingStyle,Mpe=k.endingStyle,Ape=k.side,Dpe=k.align});var Vy=a(()=>{"use strict"});var Npe,Lpe,Vpe,Fpe,Hpe,Fy=a(()=>{"use strict";ue();Npe=k.open,Lpe=k.closed,Vpe=k.anchorHidden,Fpe=k.side,Hpe=k.align});var Hy=a(()=>{"use strict"});var zpe,jpe,By=a(()=>{"use strict";Ct();zpe=Te.startingStyle,jpe=Te.endingStyle});var Wpe,Gpe,Z2=a(()=>{"use strict";ue();Wpe=Ie.popupOpen,Gpe=Ie.pressed});var J2=a(()=>{"use strict"});var Q2=a(()=>{"use strict"});var qpe,zy=a(()=>{"use strict";ue();qpe=Ie.popupOpen});var tT=a(()=>{"use strict"});var oT=a(()=>{"use strict"});var nT=a(()=>{"use strict";B2();My();Ay();Cy();Dy();Oy();Ny();Ly();Vy();Fy();Hy();By();Z2();J2();Q2();xi();zy();tT();oT()});var rT=a(()=>{"use strict"});var Xpe,Zpe,iT=a(()=>{"use strict";ue();Xpe=Ie.popupOpen,Zpe=Ie.pressed});var sT=a(()=>{"use strict";rT();iT();Ay();Vy();Fy();Ly();My();Oy();Cy();Dy();Ny();Hy();By();zy();xi()});function aT(){return kf.useContext(eU)??tU}var kf,eU,tU,cT=a(()=>{"use strict";"use client";kf=c(I(),1),eU=kf.createContext(void 0),tU={disableStyleElements:!1}});var lT=a(()=>{"use strict"});var dT,pT=a(()=>{"use strict";"use client";fa();eE();dT=ml(function(t){return Q5("dialog",t)})});var ao={};yt(ao,{Backdrop:()=>oE,Close:()=>iE,Description:()=>cE,Handle:()=>Rl,Popup:()=>hE,Portal:()=>vE,Root:()=>dT,Title:()=>RE,Trigger:()=>ME,Viewport:()=>OE,createHandle:()=>LE});var uT=a(()=>{"use strict";nE();sE();lE();bE();_E();pT();NE();CE();AE();VE()});var gue,jy=a(()=>{"use strict";ue();gue=Ie.popupOpen});var yi=a(()=>{"use strict";uT();Gx();Zu();$u();qu();qx();jy()});var mT=a(()=>{"use strict"});var gT=a(()=>{"use strict"});var xue,yue,wue,vue,hT=a(()=>{"use strict";ue();xue=k.open,yue=k.closed,wue=k.startingStyle,vue=k.endingStyle});function fs(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var Uy=a(()=>{"use strict"});var Rue,Cue,bT=a(()=>{"use strict";ue();Rue=k.open,Cue=k.closed});var xT=a(()=>{"use strict"});var yT=a(()=>{"use strict"});var kue,Tue,Pue,Iue,wT=a(()=>{"use strict";ue();kue=k.open,Tue=k.closed,Pue=k.startingStyle,Iue=k.endingStyle});var Aue,Due,Oue,Nue,vT=a(()=>{"use strict";ue();Aue=k.open,Due=k.closed,Oue=k.startingStyle,Nue=k.endingStyle});var _T=a(()=>{"use strict";yT();gT();wT();mT();hT();bT();xT();vT();jy();Zu()});function Pf(e=!1){let t=Tf.useContext(dU);if(!t&&!e)throw new Error(ze(86));return t}var Tf,dU,Wy=a(()=>{"use strict";"use client";zt();Tf=c(I(),1),dU=Tf.createContext(void 0)});var wi,ST,If,RT=a(()=>{"use strict";"use client";wi=c(I(),1);Ue();no();Ko();kn();ST=c(R(),1),If=function(t){let o=wt(),[n,r]=wi.useState(o),[i,s]=wi.useState(),[l,d]=wi.useState([]),p=n===void 0?o:n,u=Ge(()=>new Map),{messageIds:f}=Mt(),h=G((m,x)=>{let y=u.current;x===void 0?y.delete(m):y.set(m,x),r(S=>{if(y.size===0)return S;let v;for(let _ of y.values()){if(_===S)return S;v===void 0&&(v=_)}return v})}),g=G(()=>{u.current.size===0&&r(o)}),b=wi.useCallback(m=>{let x=m["aria-describedby"]?m["aria-describedby"].split(" "):[];return x.push(...f,...l),{...m,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,l]),w=wi.useMemo(()=>({controlId:p,registerControlId:h,resetControlId:g,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,h,g,i,s,l,d,b]);return(0,ST.jsx)(ty.Provider,{value:w,children:t.children})}});var Gy=a(()=>{"use strict";RT()});function CT(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:u}=ko(),f=Mf.useRef(null),h=Mf.useRef(null),g=Mf.useRef(!1),b=G(()=>{let _=h.current;if(_)return _.getValue?_.getValue():_.value});function w(_){return _.value===void 0?b():_.value}let m=G(()=>{let _=h.current;if(r.current=!0,!_){o(p.value);return}o(w(_))});function x(){let _=h.current;!_||!_.id||u.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:us(p,n),validate:m})}function y(_=h.current?.id){_&&u.current.fields.delete(_)}function S(_){if(g.current)return;g.current=!0;let C=w(_);d(E=>E.initialValue===C?E:{...E,initialValue:C})}j(()=>{let _=h.current;!_||!_.id||(s(i?void 0:_.name),u.current.fields.set(_.id,{getValue:b,name:i??_.name,controlRef:_.controlRef,validityData:us(p,n),validate:m}))},[u,b,n,i,s,m,p]),j(()=>{let _=u.current.fields;return()=>{let C=h.current?.id;C&&_.delete(C)}},[u]);let v=G((_,C)=>{if(!C){f.current===_&&(f.current=null,t(void 0,!0),y(),h.current=null,s(void 0),l.current=void 0);return}let E=h.current?.id,P=f.current;P&&P!==_&&t(void 0,!0),f.current=_,h.current=C,i||s(C.name),l.current=C.id,E&&E!==C.id&&y(E),S(C),x()});return[m,v]}var Mf,ET=a(()=>{"use strict";"use client";Mf=c(I(),1);Ee();Ue();bf();bi()});var Vt,Af,pU,kT,TT=a(()=>{"use strict";"use client";Vt=c(I(),1);Ee();Ue();Eo();on();Wy();bi();Gy();Ne();Sy();ET();Af=c(R(),1),pU=Vt.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=ko(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:u=r,name:f,disabled:h=!1,invalid:g,dirty:b,touched:w,actionsRef:m,style:x,...y}=t,S=Pf(!0)?.disabled,v=G(d||(()=>null)),_=S||h,[C,E]=Vt.useState(!1),[P,O]=Vt.useState(!1),[N,A]=Vt.useState(!1),[U,T]=Vt.useState(!1),D=Vt.useRef(void 0),M=b??P,H=w??C,Z=Vt.useRef(M),B=Vt.useRef(void 0),[L,F]=Vt.useState(),q=f??L;j(()=>{b!==void 0&&(Z.current=b)},[b]);let W=G(Se=>{b===void 0&&(Se&&(Z.current=!0),O(Se))}),Q=G(Se=>{w===void 0&&E(Se)}),V=G(()=>u==="onChange"||u==="onSubmit"&&i.current>0),$=q&&Object.hasOwn(n,q)?n[q]:null,J=!!(Array.isArray($)?$.length:$),K=g===!0||J,[me,te]=Vt.useState({state:ds,error:"",errors:[],value:null,initialValue:null}),ge=!K&&(_?null:me.state.valid),_e=Vt.useMemo(()=>({disabled:_,touched:H,dirty:M,valid:ge,filled:N,focused:U}),[_,H,M,ge,N,U]),ce=o2({setValidityData:te,validate:v,validityData:me,validationDebounceTime:p,invalid:K,markedDirtyRef:Z,state:_e,shouldValidateOnChange:V,validationMode:u,registeredFieldIdRef:B}),[be,oe]=CT({change:ce.change,commit:ce.commit,invalid:K,markedDirtyRef:Z,name:f,setRegisteredFieldName:F,registeredFieldIdRef:B,setValidityData:te,validityData:me});Vt.useImperativeHandle(m,()=>({validate:be}),[be]);let he=Vt.useMemo(()=>({invalid:K,name:q,validityData:me,setValidityData:te,disabled:_,setTouched:Q,setDirty:W,setFilled:A,setFocused:T,focusOwnerRef:D,validationMode:u,shouldValidateOnChange:V,state:_e,registerFieldControl:oe,validation:ce}),[K,q,me,_,Q,W,A,T,u,V,_e,oe,ce]),ae=ie("div",t,{ref:o,state:_e,props:y,stateAttributesMapping:Ut});return(0,Af.jsx)(ey.Provider,{value:he,children:ae})}),kT=Vt.forwardRef(function(t,o){return(0,Af.jsx)(If,{children:(0,Af.jsx)(pU,{...t,ref:o})})})});var Pl,PT,IT=a(()=>{"use strict";"use client";Pl=c(I(),1);Eo();on();Ne();kn();Ry();hf();PT=Pl.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=mt(!1),u=gf(),{labelId:f}=Mt(),h={...p.state,disabled:p.disabled||u.disabled},g=Pl.useRef(null),b=xf({id:f??s,native:l});return ie("label",t,{ref:[o,g],state:h,props:[b,d],stateAttributesMapping:Ut})})});var ms,$y,uU,MT,AT=a(()=>{"use strict";"use client";ms=c(I(),1);Ee();Eo();kn();on();bi();Ne();Ko();oi();Ct();Qs();$y=c(R(),1),uU={...Ut,...vo},MT=ms.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=wt(r),{validityData:u,state:f,name:h}=mt(!1),{setMessageIds:g}=Mt(),{errors:b}=ko(),w=h&&Object.hasOwn(b,h)?b[h]:null,m=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:f.disabled?y=!1:x?y=!!u.state[s]:y=m||u.state.valid===!1;let{mounted:S,transitionStatus:v,setMounted:_}=Wn(y);j(()=>{if(!(!y||!p))return g(H=>H.concat(p)),()=>{g(H=>H.filter(Z=>Z!==p))}},[y,p,g]);let C=ms.useRef(null),[E,P]=ms.useState(null),[O,N]=ms.useState(null),A=u.error;!x&&m?A=w:u.errors.length>1&&(A=u.errors);let U=A;Array.isArray(A)&&(U=A.length>1?(0,$y.jsx)("ul",{children:A.map(H=>(0,$y.jsx)("li",{children:H},H))}):A[0]);let T=Array.isArray(A)?JSON.stringify(A):A;y&&T!==O&&(N(T),P(U)),wo({open:y,ref:C,onComplete(){y||_(!1)}});let D={...f,transitionStatus:v},M=ie("div",t,{ref:[o,C],state:D,props:[{id:p,children:y?U:E},d],stateAttributesMapping:uU,enabled:S});return S?M:null})});var DT,OT,NT=a(()=>{"use strict";"use client";DT=c(I(),1);Ee();Eo();kn();on();Ko();Ne();hf();OT=DT.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=wt(r),p=mt(!1),u=gf(),{setMessageIds:f}=Mt(),h={...p.state,disabled:p.disabled||u.disabled};return j(()=>{if(d)return f(b=>b.concat(d)),()=>{f(b=>b.filter(w=>w!==d))}},[d,f]),ie("p",t,{ref:o,state:h,props:[{id:d},l],stateAttributesMapping:Ut})})});var Df,LT,VT=a(()=>{"use strict";"use client";Df=c(I(),1);Ee();Ue();ro();Eo();iy();tf();bi();kn();rf();on();Ne();_l();ut();ft();LT=Df.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:u,autoFocus:f=!1,style:h,...g}=t,{state:b,name:w,disabled:m,setTouched:x,setDirty:y,validityData:S,setFilled:v,validationMode:_,validation:C}=mt(),{clearErrors:E,elementRef:P,submitCountRef:O}=ko(),N=m||d,A=w??s,U={...b,disabled:N},{labelId:T}=Mt(),D=Sa({id:i}),M=l!==void 0,H=l==null?void 0:String(l),Z=G(()=>C.inputRef.current?.value);_a(C.inputRef,D,H,Z,!N,s),j(()=>{let W=H??C.inputRef.current?.value;W!==void 0&&v(W!=="")},[H,u,C.inputRef,v]),gi(H,()=>{H!==void 0&&(E(A),y(H!==(S.initialValue??"")),C.change(H))});let B=Df.useRef(null),L=af(N,B),F=Qe();return ie("input",t,{ref:[o,B],state:U,props:[{id:D,disabled:N,name:A,ref:C.inputRef,"aria-labelledby":T,autoFocus:f,...M?{value:l}:{defaultValue:u},onChange(W){let Q=W.currentTarget.value,V=fe(ee.none,W.nativeEvent);p?.(Q,V),!M&&(y(Q!==(S.initialValue??"")),v(Q!==""),!W.nativeEvent.defaultPrevented&&!V.isCanceled&&(E(A),C.change(Q)))},onFocus(){L(!0)},onBlur(W){if(x(!0),L(!1),_==="onBlur"){let Q=W.currentTarget.value;C.commit(Q),M&&queueMicrotask(()=>{let V=C.inputRef.current?.value;V!==void 0&&V!==Q&&V!==(S.initialValue??"")&&C.commit(V)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){x(!0);let Q=W.currentTarget.value,V=W.currentTarget.form;if(V&&V===P.current&&!W.defaultPrevented){let $=W.currentTarget,J=O.current;F.start(0,()=>{O.current===J&&C.commit($.value)})}else C.commit(Q)}}},g,W=>C.getValidationProps(N,W)],stateAttributesMapping:Ut})})});var Il,FT,HT,BT=a(()=>{"use strict";"use client";Il=c(I(),1);Eo();bf();Qs();FT=c(R(),1),HT=function(t){let{children:o}=t,{validityData:n,invalid:r}=mt(!1),i=Il.useMemo(()=>us(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=Wn(s),d=Il.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,FT.jsx)(Il.Fragment,{children:o(d)})}});var Of,qy,zT,jT=a(()=>{"use strict";"use client";Of=c(I(),1);Eo();on();Ne();hf();Gy();qy=c(R(),1),zT=Of.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=mt(!1),u=p||s,f={...d,disabled:u},h=Of.useMemo(()=>({disabled:u}),[u]),g=ie("div",t,{ref:o,state:f,props:l,stateAttributesMapping:Ut});return(0,qy.jsx)(If,{children:(0,qy.jsx)(yy.Provider,{value:h,children:g})})})});var vt={};yt(vt,{Control:()=>LT,Description:()=>OT,Error:()=>MT,Item:()=>zT,Label:()=>PT,Root:()=>kT,Validity:()=>HT});var UT=a(()=>{"use strict";TT();IT();AT();NT();VT();BT();jT()});var WT=a(()=>{"use strict"});var GT=a(()=>{"use strict"});var fme,mme,$T=a(()=>{"use strict";Ct();fme=Te.startingStyle,mme=Te.endingStyle});var qT=a(()=>{"use strict"});var YT=a(()=>{"use strict"});var rn=a(()=>{"use strict";UT();WT();GT();$T();qT();Qx();YT()});var KT=a(()=>{"use strict"});var XT=a(()=>{"use strict"});var ZT=a(()=>{"use strict";KT();XT()});var JT=a(()=>{"use strict"});var QT,eP,Yy,tP=a(()=>{"use strict";"use client";QT=c(I(),1);rn();eP=c(R(),1),Yy=QT.forwardRef(function(t,o){return(0,eP.jsx)(vt.Control,{ref:o,...t})})});var oP=a(()=>{"use strict"});var Ky=a(()=>{"use strict";tP();oP()});var Xy,nP=a(()=>{"use strict";Xy="data-composite-item-active"});function rP(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:h=qo}=e,[g,b]=gs.useState(0),w=n!=null,m=gs.useRef(null),x=$o(m,d),y=gs.useRef([]),S=gs.useRef(!1),v=gs.useRef(null),_=s??g,C=G((A,U=!1)=>{if(v.current=y.current[A]??null,(l??b)(A),U){let T=y.current[A];Fx(m.current,T,i,o)}}),E=G(A=>{if(A.size===0)return;if(S.current){let M=y.current,H=M.indexOf(v.current);if(H===-1){let Z=M[_];!Z||kr(M,_,f)?C(vU(M,f)):v.current=Z}else H!==_&&C(H);return}S.current=!0;let U=Array.from(A.keys()),T=U.find(M=>M?.hasAttribute(Xy))??null,D=T?A.get(T)?.index??-1:-1;if(D!==-1)C(D);else if(kr(U,_,f)){let M=pi(U,{disabledIndices:f});Er(U,M)||C(M)}Fx(m.current,T,i,o)});j(()=>{if(f==null||s!=null||!S.current)return;let A=y.current;if(kr(A,_,f)){let U=pi(A,{disabledIndices:f});Er(A,U)||C(U)}},[f,s,_,y,C]);let P=G((A,U,T)=>r?r(A,U,T,y):T),O=G(A=>{let U=A.key===Wu||A.key===Gu;if(!wa.has(A.key)||!p&&U||_U(A,h)||!m.current)return;let D=i==="rtl",M=D?ju:Uu,H=D?Uu:ju,Z=o==="vertical"?zu:M,B=o==="vertical"?Bu:H,L=$e(A.nativeEvent);if(L!=null&&Vx(L)&&!Ef(L)){let $=L.selectionStart,J=L.selectionEnd,K=L.value;if($==null||A.shiftKey||$!==J||A.key!==B&&$<K.length||A.key!==Z&&$>0)return}let F=_,q=es(y,f),W=sa(y,f);n!=null&&(F=n({disabledIndices:f,elementsRef:y,event:A,highlightedIndex:_,loopFocus:t,maxIndex:W,minIndex:q,onLoop:P,orientation:o,rtl:D}));let Q=o!=="vertical"&&A.key===M||o!=="horizontal"&&A.key===zu,V=o!=="vertical"&&A.key===H||o!=="horizontal"&&A.key===Bu;p&&(A.key===Wu?F=q:A.key===Gu&&(F=W)),F===_&&(Q||V)&&(t&&F===W&&Q?(F=q,r&&(F=r(A,_,F,y))):t&&F===q&&V?(F=W,r&&(F=r(A,_,F,y))):F=pi(y.current,{startingIndex:F,decrement:V,disabledIndices:f})),F!==_&&!Er(y.current,F)&&(u&&A.stopPropagation(),(w||U||Q||V)&&A.preventDefault(),C(F,!0),queueMicrotask(()=>{y.current[F]?.focus()}))});return{props:{ref:x,onFocus(A){let U=m.current,T=$e(A.nativeEvent);!U||T==null||!Vx(T)||T.setSelectionRange(0,T.value.length)},onKeyDown:O},highlightedIndex:_,onHighlightedIndexChange:C,elementsRef:y,onMapChange:E,relayKeyboardEvent:O}}function vU(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||kr(e,n,t))){if(r.hasAttribute(Xy))return n;o===-1&&(o=n)}}return Math.max(o,0)}function _U(e,t){for(let o of pE)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var gs,iP=a(()=>{"use strict";"use client";gs=c(I(),1);Iy();Ue();Ks();Ee();ht();yl();nP();Pr()});function aP(e){let{render:t,className:o,style:n,refs:r=qo,props:i=qo,state:s=Fe,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:u,grid:f,loopFocus:h,onLoop:g,enableHomeAndEndKeys:b,onMapChange:w,stopEventPropagation:m=!0,rootRef:x,disabledIndices:y,modifierKeys:S,highlightItemOnHover:v=!1,tag:_="div",...C}=e,E=or(),{props:P,highlightedIndex:O,onHighlightedIndexChange:N,elementsRef:A,onMapChange:U,relayKeyboardEvent:T}=rP({grid:f,loopFocus:h,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:x,stopEventPropagation:m,enableHomeAndEndKeys:b,direction:E,disabledIndices:y,modifierKeys:S}),D=ie(_,e,{state:s,ref:r,props:[P,...i,C],stateAttributesMapping:l}),M=sP.useMemo(()=>({highlightedIndex:O,onHighlightedIndexChange:N,highlightItemOnHover:v,relayKeyboardEvent:T}),[O,N,v,T]);return(0,Zy.jsx)(lb.Provider,{value:M,children:(0,Zy.jsx)(yp,{elementsRef:A,onMapChange:H=>{w?.(H),U(H)},children:D})})}var sP,Zy,cP=a(()=>{"use strict";"use client";sP=c(I(),1);ht();sb();iP();db();Ne();Ra();Zy=c(R(),1)});var lP=a(()=>{"use strict"});var dP=a(()=>{"use strict";lP()});var pP=a(()=>{"use strict"});var uP=a(()=>{"use strict";pP()});var fP=a(()=>{"use strict"});var mP=a(()=>{"use strict"});var jme,Ume,Wme,Gme,gP=a(()=>{"use strict";ue();jme=k.open,Ume=k.closed,Wme=k.startingStyle,Gme=k.endingStyle});var hP=a(()=>{"use strict"});var qme,Yme,bP=a(()=>{"use strict";ue();qme=Ie.popupOpen,Yme=Ie.pressed});var Xme,Zme,Jme,Qme,ege,xP=a(()=>{"use strict";ue();Xme=k.open,Zme=k.closed,Jme=k.anchorHidden,Qme=k.side,ege=k.align});var oge,nge,rge,ige,yP=a(()=>{"use strict";ue();oge=k.open,nge=k.closed,rge=k.startingStyle,ige=k.endingStyle});var age,cge,lge,dge,pge,uge,fge,wP=a(()=>{"use strict";ue();age=k.open,cge=k.closed,lge=k.startingStyle,dge=k.endingStyle,pge=k.anchorHidden,uge=k.side,fge=k.align});var gge,hge,bge,xge,vP=a(()=>{"use strict";ue();gge=k.open,hge=k.closed,bge=k.side,xge=k.align});var _P=a(()=>{"use strict"});var wge,SP=a(()=>{"use strict";ue();wge=Ie.popupOpen});var RP=a(()=>{"use strict";hP();gP();bP();fP();xP();yP();mP();wP();vP();_P();SP()});var CP=a(()=>{"use strict"});var EP=a(()=>{"use strict"});var kP=a(()=>{"use strict"});var TP=a(()=>{"use strict"});var PP=a(()=>{"use strict"});var IP=a(()=>{"use strict"});var MP=a(()=>{"use strict"});var AP=a(()=>{"use strict"});var DP=a(()=>{"use strict";CP();EP();kP();TP();PP();IP();MP();AP()});var OP=a(()=>{"use strict"});var NP=a(()=>{"use strict"});var LP=a(()=>{"use strict"});var VP=a(()=>{"use strict";OP();NP();LP();xi()});var FP=a(()=>{"use strict"});var Cge,Ege,HP=a(()=>{"use strict";ue();Cge=Ie.popupOpen,Ege=Ie.pressed});var BP=a(()=>{"use strict"});var Tge,Pge,Ige,Mge,Age,zP=a(()=>{"use strict";ue();Tge=k.open,Pge=k.closed,Ige=k.anchorHidden,Mge=k.side,Age=k.align});var jP=a(()=>{"use strict"});var Oge,Nge,Lge,Vge,Fge,Hge,UP=a(()=>{"use strict";ue();Oge=k.open,Nge=k.closed,Lge=k.startingStyle,Vge=k.endingStyle,Fge=k.side,Hge=k.align});var zge,jge,Uge,Wge,WP=a(()=>{"use strict";ue();zge=k.open,jge=k.closed,Uge=k.side,Wge=k.align});var $ge,qge,Yge,Kge,GP=a(()=>{"use strict";ue();$ge=k.open,qge=k.closed,Yge=k.startingStyle,Kge=k.endingStyle});var $P=a(()=>{"use strict"});var qP=a(()=>{"use strict"});var YP=a(()=>{"use strict";FP();HP();BP();zP();jP();UP();WP();GP();$P();qP()});var Nf,KP,XP,ZP,JP=a(()=>{"use strict";"use client";Nf=c(I(),1),KP=c(jn(),1);tu();XP=c(R(),1),ZP=Nf.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:u}=eu({container:r,ref:o,componentProps:t,elementProps:d});return!u&&!p?null:(0,XP.jsxs)(Nf.Fragment,{children:[u,p&&KP.createPortal(n,p)]})})});var QP=a(()=>{"use strict"});var ehe,eI=a(()=>{"use strict";ue();ehe=Ie.popupOpen});var tI=a(()=>{"use strict"});var ohe,nhe,rhe,ihe,she,oI=a(()=>{"use strict";ue();ohe=k.open,nhe=k.closed,rhe=k.anchorHidden,ihe=k.side,she=k.align});var che,lhe,dhe,phe,uhe,fhe,nI=a(()=>{"use strict";ue();che=k.open,lhe=k.closed,dhe=k.startingStyle,phe=k.endingStyle,uhe=k.side,fhe=k.align});var ghe,hhe,bhe,xhe,rI=a(()=>{"use strict";ue();ghe=k.open,hhe=k.closed,bhe=k.side,xhe=k.align});var whe,vhe,_he,She,iI=a(()=>{"use strict";ue();whe=k.open,vhe=k.closed,_he=k.startingStyle,She=k.endingStyle});var sI=a(()=>{"use strict"});var aI=a(()=>{"use strict"});var cI=a(()=>{"use strict";QP();eI();tI();oI();nI();rI();iI();sI();aI()});var lI=a(()=>{"use strict"});var dI=a(()=>{"use strict"});var pI=a(()=>{"use strict"});var uI=a(()=>{"use strict"});var fI=a(()=>{"use strict"});var mI=a(()=>{"use strict"});var gI=a(()=>{"use strict";dI();lI();pI();uI();fI();mI()});var hI=a(()=>{"use strict"});var Jy,bI,xI=a(()=>{"use strict";"use client";Jy=c(I(),1),bI=Jy.createContext(void 0)});var yI=a(()=>{"use strict"});var The,Phe,wI=a(()=>{"use strict";Ct();The=Te.startingStyle,Phe=Te.endingStyle});var vI=a(()=>{"use strict";yI();hI();wI()});var Tn,Qy,vW,ew,_I=a(()=>{"use strict";"use client";Tn=c(I(),1);nb();Ee();Ks();Ue();Ko();Pr();yl();cP();Eo();tf();on();Sy();Wy();bi();kn();_l();xI();Qy=c(R(),1),vW=[Lx],ew=Tn.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:u,form:f,name:h,inputRef:g,id:b,style:w,...m}=t,{setTouched:x,setFocused:y,validationMode:S,name:v,disabled:_,state:C,validation:E,setDirty:P,setFilled:O,validityData:N}=mt(),{labelId:A}=Mt(),{clearErrors:U,elementRef:T}=ko(),D=Pf(!0),M=_||i,H=v??h,Z=wt(b),[B,L]=Uc({controlled:p,default:u,name:"RadioGroup",state:"value"}),[F,q]=Tn.useState(!1),W=G((ae,Se)=>{d?.(ae,Se),!Se.isCanceled&&L(ae)}),Q=E.getInputControl,V=Tn.useMemo(()=>({get current(){return Q()}}),[Q]),$=Tn.useRef(null),J=Tn.useRef(null),K=$o($,g),me=Tn.useRef(K),te=G(ae=>{$.current===ae&&me.current===K||(me.current=K,K?.(ae))});j(()=>{te($.current)},[K,te]);let ge=G(ae=>{if(ae){if(!ae.disabled){J.current||(J.current=ae);let Se=$.current;(ae.checked||Se==null||Se.disabled)&&te(ae)}return()=>{J.current===ae&&(J.current=null),$.current===ae&&te(null)}}}),_e=G(()=>{let ae=T.current;if(!ae)return B??null;for(let Se of E.registeredInputs.keys())if(Se.checked&&_y(Se,ae))return B??null;return null});_a(V,Z,B??null,_e,!M,h),gi(B,()=>{U(H),P(B!==N.initialValue),O(B!=null),E.change(B);let ae=J.current;B==null&&ae&&!ae.disabled&&te(ae)});let ce=A??D?.legendId,be={...C,disabled:M??!1,required:l??!1,readOnly:s??!1},oe=Tn.useMemo(()=>({checkedValue:B,disabled:M,form:f,validation:E,name:H,readOnly:s,registerInputRef:ge,required:l,setCheckedValue:W,setTouched:q,touched:F}),[B,M,f,E,H,s,ge,l,W,q,F]),he={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":M||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(ae){de(ae.currentTarget,ae.relatedTarget)||(q(!1),x(!0),y(!1),S==="onBlur"&&E.commit(B))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&q(!0)}};return(0,Qy.jsx)(bI.Provider,{value:oe,children:(0,Qy.jsx)(aP,{render:n,className:r,style:w,state:be,props:[he,m,ae=>E.getValidationProps(M??!1,ae)],refs:[o],stateAttributesMapping:Ut,enableHomeAndEndKeys:!1,modifierKeys:vW})})})});var SI=a(()=>{"use strict"});var tw=a(()=>{"use strict";_I();SI()});var RI,Lf,Ml,ow=a(()=>{"use strict";RI=c(R(),1),Lf="base-ui-disable-scrollbar",Ml={className:Lf,getElement(e){return(0,RI.jsx)("style",{nonce:e,href:Lf,precedence:"base-ui:low",children:`.${Lf}{scrollbar-width:none}.${Lf}::-webkit-scrollbar{display:none}`})}}});var CI=a(()=>{"use strict"});var EI=a(()=>{"use strict"});var kI=a(()=>{"use strict"});function Pa(e,t){return Math.max(0,e-t)}function Ia(e,t){if(t<=0)return 0;let o=fs(e,0,t),n=o,r=t-o,i=n<=Fo,s=r<=Fo;return i&&s?n<=r?0:t:i?0:s?t:o}var Fo,Vf=a(()=>{"use strict";Uy();Fo=1});var TI=a(()=>{"use strict"});var PI=a(()=>{"use strict"});var II=a(()=>{"use strict"});var MI=a(()=>{"use strict"});var AI=a(()=>{"use strict"});var DI=a(()=>{"use strict"});var OI=a(()=>{"use strict";II();EI();CI();TI();MI();PI();kI();AI();DI()});function st(){let e=Ma.useContext(nw);if(e===void 0)throw new Error(ze(60));return e}function Ff(){let e=Ma.useContext(rw);if(e===void 0)throw new Error(ze(61));return e}var Ma,nw,rw,ho=a(()=>{"use strict";"use client";zt();Ma=c(I(),1),nw=Ma.createContext(void 0),rw=Ma.createContext(void 0)});var NI,LI=a(()=>{"use strict";El();Qu();NI={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:hi(t,n)!==""},hasNullItemLabel:(e,t)=>t?tk(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Ir(t,r,o)):Ir(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function VI(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:u,disabled:f=!1,readOnly:h=!1,required:g=!1,modal:b=!0,actionsRef:w,inputRef:m,onOpenChangeComplete:x,items:y,multiple:S=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C=Kx,highlightItemOnHover:E=!0,children:P}=e,{clearErrors:O}=ko(),{setDirty:N,setTouched:A,setFocused:U,validityData:T,setFilled:D,name:M,disabled:H,validation:Z,validationMode:B}=mt(),L=Sa({id:t}),F=H||f,q=M??d,[W,Q]=Uc({controlled:o,default:S?n??qo:n,name:"Select",state:"value"}),[V,$]=Uc({controlled:i,default:s,name:"Select",state:"open"}),J=dt.useRef([]),K=dt.useRef([]),me=dt.useRef(null),te=dt.useRef(null),ge=dt.useRef(0),_e=dt.useRef(null),ce=dt.useRef([]),be=dt.useRef(!1),oe=dt.useRef(null),he=dt.useRef(null),ae=dt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Se=dt.useRef(!1),qe=dt.useRef(W),{openMethod:le,triggerProps:Ae}=PE(V),ne=Ge(()=>new en({id:L,labelId:void 0,modal:b,multiple:S,disabled:F,readOnly:h,required:g,highlightItemOnHover:E,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,value:W,open:V,mounted:V,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Fe,triggerProps:Fe,itemRoot:{props:Fe,multiple:S,disabled:F,readOnly:h,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Oe,setOpen:Oe,handleScrollArrowVisibility:Oe,onOpenChangeComplete:Oe,listRef:J,popupRef:me,scrollHandlerRef:te,scrollArrowsMountedCountRef:ge,valueRef:_e,valuesRef:ce,labelsRef:K,typingRef:be,selectionRef:ae,firstItemTextRef:oe,selectedItemTextRef:he,alignItemWithTriggerActiveRef:Se,initialValueRef:qe},NI)).current,[Pe,ot]=dt.useState(!1),{mounted:ct,transitionStatus:z,forceUnmount:X}=nu({open:V,ref:me,preventUnmountOnClose:Pe,setPreventUnmountOnClose:ot,onUnmount(){ne.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),ke=ne.useState("activeIndex"),re=ne.useState("selectedIndex"),pe=ne.useState("triggerElement"),Rt=ne.useState("positionerElement"),pt=wf(le),Ze=le??pt,Dt=dt.useMemo(()=>S?"":hi(W,_),[S,W,_]),Mo=dt.useMemo(()=>S&&Array.isArray(W)?W.map(Ve=>hi(Ve,_)):hi(W,_),[S,W,_]),Jr=Ke(pe),vr=G(()=>Mo);_a(Jr,L,W,vr,!F,d);let Ao=S?Array.isArray(W)&&W.length>0:W!=null&&Dt!=="";j(()=>{D(Ao)},[Ao,D]),j(function(){let gt=Xx(ce.current,W,C,S);gt===null&&(he.current=null),!V&&ne.set("selectedIndex",gt)},[S,V,W,C,ne]),gi(W,()=>{O(q),N(YE(W,T.initialValue,C)),Z.change(W)});let bn=G((Ve,gt)=>{let oo=gt,yn=Jb(oo);l?.(Ve,oo),!gt.isCanceled&&(Ve||ot(yn()),$(Ve),!Ve&&(gt.reason===ee.focusOut||gt.reason===ee.outsidePress)&&(A(!0),U(!1),B==="onBlur"&&Z.commit(W)))});dt.useImperativeHandle(w,()=>({unmount:X,close:()=>{ne.state.open&&bn(!1,fe(ee.imperativeAction))}}),[X,bn,ne]);let Wo=G((Ve,gt)=>{r?.(Ve,gt),!gt.isCanceled&&Q(Ve)}),xn=G(Ve=>{let gt=Pa(Ve.scrollHeight,Ve.clientHeight),oo=Ia(Ve.scrollTop,gt),yn=oo>0,wn=oo<gt;ne.set("scrollUpArrowVisible",yn),ne.set("scrollDownArrowVisible",wn)}),Pt=dx({open:V,onOpenChange:bn,elements:{reference:pe,floating:Rt}}),Go=pl(Pt,{enabled:!F,event:"mousedown"}),Hn=ss(Pt),Bn=xx(Pt,{enabled:!F,listRef:J,activeIndex:ke,selectedIndex:re,disabledIndices:qo,onNavigate(Ve){Ve===null&&!V||ne.set("activeIndex",Ve)},focusItemOnHover:E}),Wi=yx(Pt,{enabled:!F&&(V||!h&&!S),listRef:K,activeIndex:ke,selectedIndex:re,disabledIndices:Ve=>Ef(J.current[Ve]),onMatch(Ve){V?ne.set("activeIndex",Ve):Wo(ce.current[Ve],fe(ee.none))},onTyping(Ve){be.current=Ve}}),je=dt.useMemo(()=>Je(Wi.reference,Bn.reference,Hn.reference,Go.reference,Ae),[Go.reference,Wi.reference,Bn.reference,Hn.reference,Ae]),to=dt.useMemo(()=>Je(pa,Wi.floating,Bn.floating,Hn.floating),[Wi.floating,Bn.floating,Hn.floating]),lo=Bn.item??Fe,qt=dt.useMemo(()=>({props:lo,multiple:S,disabled:F,readOnly:h,isItemEqualToValue:C}),[lo,S,F,h,C]);ne.useContextCallback("setValue",Wo),ne.useContextCallback("setOpen",bn),ne.useContextCallback("handleScrollArrowVisibility",xn),ne.useContextCallback("onOpenChangeComplete",x),WE(()=>{ne.update({popupProps:to,triggerProps:je,itemRoot:qt})}),ne.useSyncedValues({id:L,modal:b,multiple:S,disabled:F,readOnly:h,required:g,highlightItemOnHover:E,value:W,open:V,mounted:ct,transitionStatus:z,popupProps:to,triggerProps:je,itemRoot:qt,items:y,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:C,openMethod:Ze});let zn=$o(m,Z.inputRef),yo=S?void 0:q,$s=dt.useMemo(()=>!S||!Array.isArray(W)||!q?null:W.map(Ve=>{let gt=hi(Ve,_);return(0,Aa.jsx)("input",{type:"hidden",form:p,name:q,value:gt,disabled:F},gt)}),[S,W,p,q,_,F]);return(0,Aa.jsxs)(nw.Provider,{value:ne,children:[(0,Aa.jsx)(rw.Provider,{value:Pt,children:P}),(0,Aa.jsx)("input",{...Z.getValidationProps(F,{onFocus(){ne.state.triggerElement?.focus({focusVisible:!0})},onChange(Ve){if(Ve.nativeEvent.defaultPrevented||F||h)return;let gt=Ve.currentTarget.value,oo=fe(ee.none,Ve.nativeEvent);function yn(){if(S)return;let wn=gt.toLowerCase(),Qr=ce.current.findIndex(Nc=>hi(Nc,_).toLowerCase()===wn||Zx(Nc,v).toLowerCase()===wn);Qr===-1&&(Qr=ce.current.findIndex((Nc,Vh)=>{let Z_=K.current[Vh];return Z_!=null&&Z_.toLowerCase()===wn}));let qs=ce.current[Qr];qs!=null&&Wo(qs,oo)}ne.set("forceMount",!0),queueMicrotask(yn)}}),id:L&&yo==null?`${L}-hidden-input`:void 0,form:p,name:yo,autoComplete:u,value:Dt,disabled:F,required:g&&!(S&&Ao),readOnly:h,ref:zn,style:q?UR:zp,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),$s]})}var dt,Aa,FI=a(()=>{"use strict";"use client";dt=c(I(),1);Ob();Ks();no();GE();Ey();Iy();nb();Ee();Ue();ai();ma();ht();Lo();ho();Eo();tf();rf();Kb();LI();ut();ft();Qb();bi();Qu();El();_l();Wx();Vf();tn();ei();ea();Aa=c(R(),1)});var HI,BI,zI=a(()=>{"use strict";"use client";HI=c(I(),1);Ne();Eo();on();Ry();sy();ho();BI=HI.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=mt(),p=st(),u=p.useState("triggerElement"),f=p.useState("id"),h=dk(f),g=xf({id:h,fallbackControlId:u?.id??f,setLabelId(b){let w=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",w)}});return ie("div",t,{ref:o,state:d.state,props:[g,s],stateAttributesMapping:Ut})})});var $be,qbe,jI,iw=a(()=>{"use strict";ue();$be=Ie.popupOpen,qbe=Ie.pressed,jI="data-popup-side"});var Da,AW,DW,WI,GI=a(()=>{"use strict";"use client";Da=c(I(),1);Nt();ro();ai();ho();Eo();iy();kn();ue();on();Ne();lk();Pr();ei();Mp();ut();ft();rf();sy();iw();AW=400,DW={...NR,...Ut,popupSide:e=>e?{[jI]:e}:null,value:()=>null},WI=Da.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:u,validationMode:f,validation:h,state:g,disabled:b}=mt(),{labelId:w}=Mt(),m=st(),x=m.useState("readOnly"),y=m.useState("required"),S=m.useState("disabled"),v=b||S||s,_=m.useState("open"),C=m.useState("mounted"),E=m.useState("value"),P=m.useState("triggerProps"),O=m.useState("positionerElement"),N=m.useState("listElement"),A=m.useState("popupSide"),U=m.useState("id"),T=m.useState("labelId"),D=m.useState("hasSelectedValue"),M=C&&O?A:null,H=i??U,Z=pk(w,T);Sa({id:i});let B=Ke(O),L=Da.useRef(null),F=af(v,L),{getButtonProps:q,buttonRef:W}=_n({disabled:v,native:l}),Q=m.useStateSetter("triggerElement"),V=Qe(),$=Qe(),J=Qe();Da.useEffect(()=>{if(_)return J.start(AW,()=>{m.context.selectionRef.current.allowUnselectedMouseUp=!0,m.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{J.clear()};m.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},$.clear()},[_,m,$,J]);let K=Je(P,{id:H,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?N?.id??Ji(O)?.id:void 0,"aria-labelledby":Z,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ge){F(!0),_&&m.context.alignItemWithTriggerActiveRef.current&&m.context.setOpen(!1,fe(ee.none,ge.nativeEvent)),V.start(0,()=>{m.set("forceMount",!0)})},onBlur(ge){de(O,ge.relatedTarget)||(u(!0),F(!1),f==="onBlur"&&h.commit(E))},onMouseDown(ge){if(_)return;let _e=ye(ge.currentTarget);function ce(be){if(!L.current)return;let oe=be.target;de(L.current,oe)||de(B.current,oe)||ck(be,L.current)||m.context.setOpen(!1,fe(ee.cancelOpen,be))}$.start(0,()=>{_e.addEventListener("mouseup",ce,{once:!0})})}},p,q),me=h.getValidationProps(v,K);me.role="combobox";let te={...g,open:_,disabled:v,value:E,readOnly:x,popupSide:M,placeholder:!D};return ie("button",t,{ref:[o,L,W,Q],state:te,stateAttributesMapping:DW,props:me})})});var $I,OW,qI,YI=a(()=>{"use strict";"use client";$I=c(I(),1);Ne();ho();Qu();OW={value:()=>null},qI=$I.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=st(),u=p.useState("value"),f=p.useState("items"),h=p.useState("itemToStringLabel"),g=p.useState("hasSelectedValue"),b=!g&&s!=null&&i==null,w=p.useState("hasNullItemLabel",b),m={value:u,placeholder:!g},x=null;return typeof i=="function"?x=i(u):i!=null?x=i:b&&!w?x=s:Array.isArray(u)?x=ok(u,f,h):x=Jx(u,f,h),ie("span",t,{state:m,ref:[o,p.context.valueRef],props:[{children:x},d],stateAttributesMapping:OW})})});var KI,XI,ZI=a(()=>{"use strict";"use client";KI=c(I(),1);Ne();ho();ue();XI=KI.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:st().useState("open")};return ie("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:na})})});var JI,QI,e4,t4=a(()=>{"use strict";"use client";JI=c(I(),1);Lo();ho();QI=c(R(),1),e4=JI.forwardRef(function(t,o){let n=st(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,QI.jsx)(al,{ref:o,...t}):null})});var o4,NW,n4,r4=a(()=>{"use strict";"use client";o4=c(I(),1);ho();ue();Ct();Ne();NW={...Rn,...vo},n4=o4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=st(),d=l.useState("open"),p=l.useState("mounted"),u=l.useState("transitionStatus");return ie("div",t,{state:{open:d,transitionStatus:u},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:NW})})});function vi(){let e=Hf.useContext(sw);if(!e)throw new Error(ze(59));return e}var Hf,sw,Oa=a(()=>{"use strict";"use client";zt();Hf=c(I(),1),sw=Hf.createContext(void 0)});function Na(e,t){e&&Object.assign(e.style,t)}var Bf,zf=a(()=>{"use strict";Bf={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var sn,Al,LW,i4,s4=a(()=>{"use strict";"use client";sn=c(I(),1);Ku();Ee();Ue();ho();sb();ly();Oa();jx();ns();zf();ut();ft();El();dy();Mk();Al=c(R(),1),LW={position:"fixed"},i4=sn.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:h,arrowPadding:g,sticky:b,disableAnchorTracking:w,alignItemWithTrigger:m=!0,collisionAvoidance:x=uC,style:y,...S}=t,v=st(),_=Ff(),C=v.useState("open"),E=v.useState("mounted"),P=v.useState("modal"),O=v.useState("value"),N=v.useState("openMethod"),A=v.useState("positionerElement"),U=v.useState("triggerElement"),T=v.useState("isItemEqualToValue"),D=v.useState("transitionStatus"),M=sn.useRef(null),H=sn.useRef(null),[Z,B]=sn.useState(m),L=E&&Z&&N!=="touch";!E&&Z!==m&&B(m),sn.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>L),Ik((L||P)&&C,N==="touch",A,U);let F=pf({anchor:n,floatingRootContext:_,positionMethod:s,mounted:E,side:l,sideOffset:p,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:h,sticky:b,disableAnchorTracking:w??L,collisionAvoidance:x,keepMounted:!0}),q=L?"none":F.side,W=L?LW:F.positionerStyles,Q={open:C,side:q,align:F.align,anchorHidden:F.anchorHidden};j(()=>{v.set("popupSide",F.side)},[v,F.side]);let V=v.useStateSetter("positionerElement"),$=ff(t,Q,{styles:W,transitionStatus:D,props:S,refs:[o,V],hidden:!E,inert:!C}),J=sn.useRef(0),K=G(te=>{if(v.context.valuesRef.current.length===0)return;let ge=J.current;J.current=te.size;let _e=fe(ee.none);if(ge!==0&&!v.state.multiple&&O!==null&&Cl(v.context.valuesRef.current,O,T)===-1){let be=v.context.initialValueRef.current,he=be!=null&&Cl(v.context.valuesRef.current,be,T)!==-1?be:null;v.context.setValue(he,_e),he===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ge!==0&&v.state.multiple&&Array.isArray(O)){let ce=O.filter(be=>Cl(v.context.valuesRef.current,be,T)!==-1);ce.length!==O.length&&(v.context.setValue(ce,_e),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(C&&L){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};Na(A,ce),Na(v.context.popupRef.current,ce)}}),me=sn.useMemo(()=>({...F,side:q,alignItemWithTriggerActive:L,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:M,scrollDownArrowRef:H}),[F,q,L,B]);return(0,Al.jsx)(yp,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:K,children:(0,Al.jsxs)(sw.Provider,{value:me,children:[E&&P&&(0,Al.jsx)(Xu,{inert:va(!C),cutout:U}),$]})})})});var aw,cw=a(()=>{"use strict";aw="--transform-origin"});function c4(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function jf(e){return Pa(e.scrollHeight,e.clientHeight)}function l4(e){return hl.getScale(e)}function Dl(e,t,o){return e/o[t]}function Uf(e,t){return Rr({x:Dl(e.x,"x",t),y:Dl(e.y,"y",t),width:Dl(e.width,"x",t),height:Dl(e.height,"y",t)})}function FW(e){let{style:t}=e,o={};for(let[n,r]of d4)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of d4){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var an,Wf,VW,p4,d4,u4=a(()=>{"use strict";"use client";an=c(I(),1);Cr();Yn();Xo();Ue();Nt();Ee();Un();Uy();Lo();ho();ue();Oa();ow();Ct();oi();Ne();zf();ut();ft();w2();yl();uf();Vf();cT();Ra();cw();Wf=c(R(),1),VW={...Rn,...vo},p4=an.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=st(),p=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),h=Ff(),{side:g,align:b,alignItemWithTriggerActive:w,isPositioned:m,setControlledAlignItemWithTrigger:x}=vi(),y=y2(!0)!=null,S=or(),{nonce:v,disableStyleElements:_}=aT(),C=d.useState("id"),E=d.useState("open"),P=d.useState("openMethod"),O=d.useState("mounted"),N=d.useState("popupProps"),A=d.useState("transitionStatus"),U=d.useState("triggerElement"),T=d.useState("positionerElement"),D=d.useState("listElement"),M=an.useRef(!1),H=an.useRef(!1),Z=an.useRef({}),B=po(),L=G(Q=>{if(!T||!d.context.popupRef.current||!H.current)return;let V=T.style.top==="0px",$=T.style.bottom==="0px";if(M.current||!w||!V&&!$){d.context.handleScrollArrowVisibility(Q);return}let J=l4(T),K=Dl(T.getBoundingClientRect().height,"y",J),me=ye(T),te=Le(T),ge=te.getComputedStyle(T),_e=parseFloat(ge.marginTop),ce=parseFloat(ge.marginBottom),be=c4(te.getComputedStyle(d.context.popupRef.current)),oe=Math.min(me.documentElement.clientHeight-_e-ce,be),he=Q.scrollTop,ae=jf(Q),Se=null,qe=Pe=>{T.style.height=`${Pe}px`},le=V?ae-he:he,Ae=Math.min(K+le,oe);if(le<=Fo){let Pe=fs(le,0,oe-K);Pe>0&&qe(K+Pe),Q.scrollTop=V?ae:0,oe-(K+Pe)<=Fo&&(M.current=!0),d.context.handleScrollArrowVisibility(Q);return}if(oe-Ae>Fo)Se=V?1/0:0;else if($&&he<ae){let Pe=K+le-oe;Se=he-(le-Pe)}let ne=Math.ceil(Ae);if(ne!==0&&qe(ne),Se!=null){let Pe=fs(Se,0,jf(Q));Math.abs(Q.scrollTop-Pe)>Fo&&(Q.scrollTop=Pe)}ne>=oe-Fo&&(M.current=!0),d.context.handleScrollArrowVisibility(Q)});an.useImperativeHandle(d.context.scrollHandlerRef,()=>L,[L]),wo({open:E,ref:d.context.popupRef,onComplete(){E&&d.context.onOpenChangeComplete(!0)}});let F={open:E,transitionStatus:A,side:g,align:b};j(()=>{!T||!d.context.popupRef.current||Object.keys(Z.current).length||(Z.current={top:T.style.top||"0",left:T.style.left||"0",right:T.style.right,height:T.style.height,bottom:T.style.bottom,minHeight:T.style.minHeight,maxHeight:T.style.maxHeight,marginTop:T.style.marginTop,marginBottom:T.style.marginBottom})},[d,T]),j(()=>{E||w||(H.current=!1,M.current=!1,Na(T,Z.current))},[E,w,T]),j(()=>{let Q=d.context.popupRef.current;if(!E||!U||!T||!Q||w&&!m||d.state.transitionStatus==="ending")return;if(H.current=!0,Q.style.removeProperty(aw),!w){B.request(()=>d.context.handleScrollArrowVisibility(D||Q));return}let V=FW(Q);try{let $=d.context.selectedItemTextRef.current;$?.isConnected||($=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let J=d.context.valueRef.current,K=Le(T),me=K.getComputedStyle(T),te=K.getComputedStyle(Q),ge=ye(U),_e=l4(U),ce=Uf(U.getBoundingClientRect(),_e),be=Uf(T.getBoundingClientRect(),_e),oe=ce.height,he=D||Q,ae=he.scrollHeight,Se=parseFloat(te.borderBottomWidth),qe=parseFloat(me.marginTop)||10,le=parseFloat(me.marginBottom)||10,Ae=parseFloat(me.minHeight)||100,ne=c4(te),Pe=5,ot=5,ct=20,z=ge.documentElement.clientHeight-qe-le,X=ge.documentElement.clientWidth,ke=z-ce.bottom+oe,re,pe=S==="rtl"?ce.right-be.width:ce.left,Rt=0;if($&&J){let Pt=Uf(J.getBoundingClientRect(),_e);re=Uf($.getBoundingClientRect(),_e),pe=be.left+(S==="rtl"?Pt.right-re.right:Pt.left-re.left);let Go=Pt.top-ce.top+Pt.height/2;Rt=re.top-be.top+re.height/2-Go}let pt=ke+Rt+le+Se,Ze=Math.min(z,pt),Dt=z-qe-le,Mo=pt-Ze,Jr=X-ot;T.style.left=`${fs(pe,Pe,Jr-be.width)}px`,T.style.height=`${Ze}px`,T.style.maxHeight="none",T.style.marginTop=`${qe}px`,T.style.marginBottom=`${le}px`,Q.style.height="100%";let vr=jf(he),Ao=Mo>=vr-Fo;Ao&&(Ze=Math.min(z,be.height)-(Mo-vr));let bn=ce.top<ct||ce.bottom>z-ct||Math.ceil(Ze)+Fo<Math.min(ae,Ae),Wo=(K.visualViewport?.scale??1)!==1&&Xe.engine.webkit;if(bn||Wo){Na(T,Z.current),x(!1);return}let xn=Math.max(Ae,Ze);if(Ao){let Pt=Math.max(0,z-pt);T.style.top=be.height>=Dt?"0":`${Pt}px`,T.style.height=`${Ze}px`,he.scrollTop=jf(he)}else T.style.bottom="0",he.scrollTop=Mo;if(re){let Pt=be.top,Go=be.height,Hn=re.top+re.height/2,Bn=fs(Go>0?(Hn-Pt)/Go*100:50,0,100);Q.style.setProperty(aw,`50% ${Bn}%`)}(xn===z||Ze>=ne)&&(M.current=!0),d.context.handleScrollArrowVisibility(he),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{V()}},[d,E,T,U,w,x,B,D,f,S,m]),an.useEffect(()=>{if(!w||!T||!E)return;let Q=Le(T);function V($){d.context.setOpen(!1,fe(ee.windowResize,$))}return ve(Q,"resize",V)},[d,w,T,E]);let q={...D?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":u||void 0,id:`${C}-list`},onKeyDown(Q){y&&wa.has(Q.key)&&Q.stopPropagation()},onScroll(Q){D||L(Q.currentTarget)},...w&&{style:D?{height:"100%"}:Bf},className:!D&&w?Ml.className:void 0},W=ie("div",t,{ref:[o,d.context.popupRef],state:F,stateAttributesMapping:VW,props:[N,q,Ea(A),l]});return(0,Wf.jsxs)(an.Fragment,{children:[!_&&Ml.getElement(v),(0,Wf.jsx)(ll,{context:h,modal:!1,disabled:!O,openInteractionType:P,returnFocus:s,restoreFocus:!0,children:W})]})});d4=[["transform","none"],["scale","1"],["translate","0 0"]]});var f4,m4,g4=a(()=>{"use strict";"use client";f4=c(I(),1);ho();Oa();Ne();ow();zf();m4=f4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=st(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:u}=vi(),f=l.useState("hasScrollArrows"),h=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(m){l.context.scrollHandlerRef.current?.(m.currentTarget)},...u&&{style:Bf},className:f&&h!=="touch"?Ml.className:void 0},w=l.useStateSetter("listElement");return ie("div",t,{ref:[o,w],props:[b,s]})})});function $f(){let e=Gf.useContext(lw);if(!e)throw new Error(ze(57));return e}var Gf,lw,qf=a(()=>{"use strict";"use client";zt();Gf=c(I(),1),lw=Gf.createContext(void 0)});var Pn,h4,b4,x4=a(()=>{"use strict";"use client";Pn=c(I(),1);Ee();ho();JS();Ne();qf();Mp();ut();ft();El();Zo();h4=c(R(),1),b4=Pn.memo(Pn.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...u}=t,f=Pn.useRef(null),h=ZS({guess:!0,label:l,textRef:f}),g=st(),{props:b,multiple:w,disabled:m,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),S=m||d,v=g.useState("isActive",h.index),_=g.useState("open"),C=g.useState("isSelected",s),E=g.useState("isSelectedByFocus",h.index),P=h.index,O=Pn.useRef(null);j(()=>{let F=g.context.valuesRef.current;return F[P]=s,()=>{delete F[P]}},[P,s,g]),j(()=>{let F=g.state.value,q=g.state.selectedIndex,W=q,Q;w&&Array.isArray(F)?(W=KE(P,s,g.context.valuesRef.current,F,y,q),Q=W===P,P===q&&!Q&&(g.context.selectedItemTextRef.current=null)):(Q=F!==void 0&&Ir(s,F,y),Q&&(W=P)),g.set("selectedIndex",W),Q&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[P,w,y,g,s]);let N=Pn.useRef("mouse"),A=Pn.useRef(!1),{getButtonProps:U,buttonRef:T}=_n({disabled:S,focusableWhenDisabled:!0,native:p,composite:!0}),D={disabled:S,selected:C,highlighted:v};function M(F){if(m||x)return;let q=g.state.value;if(w){let W=Array.isArray(q)?q:[],Q=C?XE(W,s,y):[...W,s];g.context.setValue(Q,fe(ee.itemPress,F))}else g.context.setValue(s,fe(ee.itemPress,F)),g.context.setOpen(!1,fe(ee.itemPress,F))}function H(){g.context.selectionRef.current.dragY=0}let Z={role:"option","aria-selected":C,tabIndex:_&&v?0:-1,onKeyDown(F){g.set("activeIndex",P),F.key===" "&&g.context.typingRef.current&&F.preventDefault()},onClick(F){let q=N.current!=="touch",W=F.nativeEvent.pointerType,Q=q&&Kn(F.nativeEvent)&&(W!==void 0||v),V=q&&!Q&&!A.current;A.current=!1,!(S||V)&&M(F.nativeEvent)},onPointerEnter(F){N.current=F.pointerType},onPointerMove(F){if(F.pointerType==="mouse"&&F.buttons===1){let q=g.context.selectionRef.current;q.dragY+=F.movementY,q.dragY**2>=64&&(q.allowUnselectedMouseUp=!0)}},onPointerDown(F){N.current=F.pointerType,A.current=!0,H()},onMouseUp(){if(H(),S||N.current==="touch"||A.current)return;let F=!g.context.selectionRef.current.allowSelectedMouseUp&&C,q=!g.context.selectionRef.current.allowUnselectedMouseUp&&!C;F||q||(A.current=!0,O.current?.click(),A.current=!1)}},B=ie("div",t,{ref:[T,o,h.ref,O],state:D,props:[b,Z,u,U]}),L=Pn.useMemo(()=>({selected:C,index:P,textRef:f,selectedByFocus:E}),[C,P,f,E]);return(0,h4.jsx)(lw.Provider,{value:L,children:B})}))});var y4,w4,v4,_4=a(()=>{"use strict";"use client";y4=c(I(),1);qf();u2();w4=c(R(),1),v4=y4.forwardRef(function(t,o){let{selected:n}=$f();return t.keepMounted||n?(0,w4.jsx)(p2,{...t,selected:n,ref:o}):null})});var La,S4,R4=a(()=>{"use strict";"use client";La=c(I(),1);ho();qf();Ne();S4=La.memo(La.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=$f(),s=st(),{render:l,className:d,style:p,...u}=t,f=La.useCallback(g=>{g&&(n===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,n,i]);return ie("div",t,{ref:[f,o,r],props:u})}))});var C4,E4,k4=a(()=>{"use strict";"use client";C4=c(I(),1);Oa();ho();ue();Ne();E4=C4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=st(),{side:d,align:p,arrowRef:u,arrowStyles:f,arrowUncentered:h,alignItemWithTriggerActive:g}=vi(),w={open:l.useState("open"),side:d,align:p,uncentered:h},m=ie("div",t,{state:w,ref:[u,o],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:ra});return g?null:m})});function HW(e,t,o,n,r,i){if(t){let u=0,f=o+r-Fo;for(let b=0;b<e.length;b+=1){let w=e[b];if(w&&w.offsetTop>=f){u=b;break}}let h=Math.max(0,u-1),g=e[h];return h<u&&g?Ia(g.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+Fo;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>l){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?Ia(p.offsetTop+p.offsetHeight-n+r,i):i}var T4,Yf,dw=a(()=>{"use strict";"use client";T4=c(I(),1);ro();Ee();ho();Oa();Qs();oi();Ne();Ct();Vf();Yf=T4.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",u=st(),{side:f,scrollDownArrowRef:h,scrollUpArrowRef:g}=vi(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",w=u.useState(b),m=u.useState("openMethod"),x=w&&m!=="touch",y=Qe(),S=p?g:h,{mounted:v,transitionStatus:_,setMounted:C}=Wn(x);j(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),wo({open:x,ref:S,onComplete(){x||C(!1)}});let O=ie("div",t,{ref:[o,S],state:{direction:s,visible:x,side:f,transitionStatus:_},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(A){if(A.movementX===0&&A.movementY===0||y.isStarted())return;u.set("activeIndex",null);function U(){let T=u.state.listElement??u.context.popupRef.current;if(!T)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(T);let D=Pa(T.scrollHeight,T.clientHeight),M=Ia(T.scrollTop,D),H=M===(p?0:D),Z=u.context.listRef.current;if(M!==T.scrollTop&&(T.scrollTop=M),H){y.clear();return}if(Z.length>0){let B=S.current?.offsetHeight||0;T.scrollTop=HW(Z,p,M,T.clientHeight,B,D)}y.start(40,U)}y.start(40,U)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:vo});return v||l?O:null})});var P4,I4,M4,A4=a(()=>{"use strict";"use client";P4=c(I(),1);dw();I4=c(R(),1),M4=P4.forwardRef(function(t,o){return(0,I4.jsx)(Yf,{...t,ref:o,direction:"down"})})});var D4,O4,N4,L4=a(()=>{"use strict";"use client";D4=c(I(),1);dw();O4=c(R(),1),N4=D4.forwardRef(function(t,o){return(0,O4.jsx)(Yf,{...t,ref:o,direction:"up"})})});function V4(){let e=Kf.useContext(pw);if(e===void 0)throw new Error(ze(56));return e}var Kf,pw,uw=a(()=>{"use strict";"use client";zt();Kf=c(I(),1),pw=Kf.createContext(void 0)});var Va,F4,H4,B4=a(()=>{"use strict";"use client";Va=c(I(),1);uw();Ne();F4=c(R(),1),H4=Va.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=Va.useState(),p=Va.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),u=ie("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,F4.jsx)(pw.Provider,{value:p,children:u})})});var z4,j4,U4=a(()=>{"use strict";"use client";z4=c(I(),1);Ee();Ko();uw();Ne();j4=z4.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=V4(),p=wt(s);return j(()=>(d(p),()=>{d(f=>f===p?void 0:f)}),[p,d]),ie("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var W4,G4=a(()=>{"use strict";"use client";Ok();W4=Dk});var He={};yt(He,{Arrow:()=>E4,Backdrop:()=>n4,Group:()=>H4,GroupLabel:()=>j4,Icon:()=>XI,Item:()=>b4,ItemIndicator:()=>v4,ItemText:()=>S4,Label:()=>BI,List:()=>m4,Popup:()=>p4,Portal:()=>e4,Positioner:()=>i4,Root:()=>VI,ScrollDownArrow:()=>M4,ScrollUpArrow:()=>N4,Separator:()=>W4,Trigger:()=>WI,Value:()=>qI});var $4=a(()=>{"use strict";FI();zI();GI();YI();ZI();t4();r4();s4();u4();g4();x4();_4();R4();k4();A4();L4();B4();U4();G4()});var q4=a(()=>{"use strict"});var Uwe,Y4=a(()=>{"use strict";ue();Uwe=Ie.popupOpen});var Gwe,$we,qwe,Ywe,K4=a(()=>{"use strict";ue();Gwe=k.open,$we=k.closed,qwe=k.startingStyle,Ywe=k.endingStyle});var Xwe,Zwe,Jwe,Qwe,eve,X4=a(()=>{"use strict";ue();Xwe=k.open,Zwe=k.closed,Jwe=k.anchorHidden,Qwe=k.side,eve=k.align});var ove,nve,rve,ive,sve,ave,Z4=a(()=>{"use strict";ue();ove=k.open,nve=k.closed,rve=k.startingStyle,ive=k.endingStyle,sve=k.side,ave=k.align});var J4=a(()=>{"use strict"});var lve,dve,Q4=a(()=>{"use strict";Ct();lve=Te.startingStyle,dve=Te.endingStyle});var uve,fve,mve,gve,eM=a(()=>{"use strict";ue();uve=k.open,fve=k.closed,mve=k.side,gve=k.align});var bve,xve,yve,tM=a(()=>{"use strict";ue();bve=k.startingStyle,xve=k.endingStyle,yve=k.side});var vve,_ve,Sve,oM=a(()=>{"use strict";ue();vve=k.startingStyle,_ve=k.endingStyle,Sve=k.side});var co=a(()=>{"use strict";$4();iw();q4();Y4();K4();cw();X4();Z4();J4();Q4();eM();tM();oM();xi()});var nM=a(()=>{"use strict";xi()});var rM=a(()=>{"use strict"});var iM=a(()=>{"use strict"});var sM=a(()=>{"use strict"});var aM=a(()=>{"use strict"});var cM=a(()=>{"use strict"});var lM=a(()=>{"use strict"});var dM=a(()=>{"use strict"});var pM=a(()=>{"use strict";iM();sM();aM();cM();lM();rM();dM()});var uM=a(()=>{"use strict"});var fM=a(()=>{"use strict"});var mM=a(()=>{"use strict"});var gM=a(()=>{"use strict";fM();uM();mM()});var hM=a(()=>{"use strict"});var bM=a(()=>{"use strict"});var Pve,Ive,xM=a(()=>{"use strict";Ct();Pve=Te.startingStyle,Ive=Te.endingStyle});var yM=a(()=>{"use strict"});var wM=a(()=>{"use strict"});var vM=a(()=>{"use strict"});var _M=a(()=>{"use strict"});var SM=a(()=>{"use strict";yM();hM();wM();bM();vM();xM();_M()});var RM=a(()=>{"use strict"});var CM=a(()=>{"use strict"});var Dve,Ove,EM=a(()=>{"use strict";Ct();Dve=Te.startingStyle,Ove=Te.endingStyle});var kM=a(()=>{"use strict"});var TM=a(()=>{"use strict"});var PM=a(()=>{"use strict"});var IM=a(()=>{"use strict"});var MM=a(()=>{"use strict"});var AM=a(()=>{"use strict"});var DM=a(()=>{"use strict"});var OM=a(()=>{"use strict"});var Lve,Vve,Fve,NM=a(()=>{"use strict";ue();Lve=k.anchorHidden,Vve=k.side,Fve=k.align});var Bve,zve,LM=a(()=>{"use strict";ue();Bve=k.side,zve=k.align});var VM=a(()=>{"use strict";kM();RM();TM();CM();EM();PM();IM();MM();AM();DM();OM();NM();LM()});var FM=a(()=>{"use strict"});var HM=a(()=>{"use strict";FM()});var BM=a(()=>{"use strict"});var zM=a(()=>{"use strict";BM()});var jM=a(()=>{"use strict"});var UM=a(()=>{"use strict"});var WM=a(()=>{"use strict"});var GM=a(()=>{"use strict"});var $M=a(()=>{"use strict"});var qM=a(()=>{"use strict"});var YM=a(()=>{"use strict"});var KM=a(()=>{"use strict";jM();UM();WM();GM();$M();qM();YM()});function cn(e){let t=Xf.useContext(fw);if(t===void 0&&!e)throw new Error(ze(72));return t}var Xf,fw,_i=a(()=>{"use strict";"use client";zt();Xf=c(I(),1),fw=Xf.createContext(void 0)});function JM(){let e=new Qn,t=new ya(Object.freeze(QM(void 0,e)),Object.freeze(eA(e)),ZM);return Object.assign(t,{setOpen:Oe,cancelPendingOpen:Oe})}function QM(e,t,o,n=!1){return{...xu(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function eA(e){return{popupRef:XM.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var XM,ZM,Zf,mw=a(()=>{"use strict";XM=c(I(),1);ma();ht();ut();ft();Dx();tn();ZM={...yu,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Zf=class extends en{constructor(t,o,n){let r=new Qn;super(QM(t,r,o,n),eA(r),ZM)}setOpen=(t,o)=>{DC(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,fe(ee.triggerPress,t))}}});function NG({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=ss(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=qb(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=Fa.useMemo(()=>Je(i.reference,r.reference),[i.reference,r.reference]);return lu(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Fe}),null}var Fa,Ol,tA,oA=a(()=>{"use strict";"use client";Fa=c(I(),1);fa();ht();Ee();_i();Lo();ut();tn();ei();mw();ft();Ol=c(R(),1),tA=ml(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:u,triggerId:f,defaultTriggerId:h=null,children:g}=t,b=ru((A,U)=>new Zf({open:n,openProp:r,activeTriggerId:h,triggerIdProp:f},A,U));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",f),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let w=b.useState("open"),m=!o&&w,x=b.useState("activeTriggerId"),y=b.useState("mounted"),S=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),au(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=cu(m,b),C=b.useState("isInstantPhase"),E=b.useState("instantType"),P=b.useState("lastOpenChangeReason"),O=Fa.useRef(null);j(()=>{w&&o&&b.setOpen(!1,fe(ee.disabled))},[w,o,b]),j(()=>{_==="ending"&&P===ee.none||_!=="ending"&&C?(E!=="delay"&&(O.current=E),b.set("instantType","delay")):O.current!==null&&(b.set("instantType",O.current),O.current=null)},[_,C,P,E,b]),j(()=>{m&&x==null&&b.set("payload",void 0)},[b,x,m]),Fa.useImperativeHandle(l,()=>({unmount:v,close:()=>b.setOpen(!1,fe(ee.imperativeAction))}),[v,b]);let N=m||y||!o&&s!=="none";return(0,Ol.jsxs)(fw.Provider,{value:b,children:[u&&(0,Ol.jsx)(iu,{handle:u,store:b}),N&&(0,Ol.jsx)(NG,{store:b,disabled:o,trackCursorAxis:s}),typeof g=="function"?g({payload:S}):g]})})});function nA(){return Jf.useContext(gw)}var Jf,gw,hw=a(()=>{"use strict";"use client";Jf=c(I(),1),gw=Jf.createContext(void 0)});function iA(e){let t=$e(e);return Ce(t)?t:null}var Qf,rA,sA,aA=a(()=>{"use strict";"use client";zt();Qf=c(I(),1);it();fa();ro();ai();_i();ue();Ne();tn();Ko();hw();Lo();mo();Zo();ut();ft();Su();Jc();Fp();rA="data-base-ui-tooltip-trigger";sA=uu(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:u=!0,closeDelay:f,id:h,...g}=t,b=cn(!0),m=wu(s)??b;if(!m)throw new Error(ze(82));let x=wt(h),y=m.useState("isTriggerActive",x),S=m.useState("isOpenedByTrigger",x),v=m.useState("floatingRootContext"),_=Qf.useRef(null),C=f??0,{registerTrigger:E,isMountedByThisTrigger:P}=su(x,_,m,{payload:l,closeOnClick:u,closeDelay:C}),O=nA(),{activeIdRef:N,delayRef:A,isInstantPhase:U,hasProvider:T}=Db(v,{open:S}),D=ba(v);m.useSyncedValue("isInstantPhase",U);let M=m.useState("disabled"),H=d??M,Z=Ke(H),B=m.useState("trackCursorAxis"),L=m.useState("disableHoverablePopup"),F=Qf.useRef(!1),q=Qe(),W=Qf.useRef(void 0);function Q(){return T&&N.current!=null?0:p??O??600}function V(ce){let be=_.current;if(!be||!ce)return!1;let oe=Sn(ce,`[${rA}]`);return oe!==null&&oe!==be&&de(be,oe)}function $(ce){let be=V(ce);return F.current=be,be&&(D.openChangeTimeout.clear(),D.restTimeout.clear(),D.restTimeoutPending=!1,q.clear()),be}let J=hx(v,{enabled:!H,mouseOnly:!0,move:!1,handleClose:!L&&B!=="both"?wx():null,restMs:Q,delay(){return f==null&&T?{close:Cn(A.current,"close")}:{close:C}},triggerElementRef:_,isActiveTrigger:y,isClosing:()=>m.select("transitionStatus")==="ending",shouldOpen(){return!F.current}}),K=ux(v,{enabled:!H}).reference,me=ce=>{let be=F.current,oe=iA(ce),he=$(oe),ae=_.current,Se=ae&&oe&&de(ae,oe);if(he&&m.select("open")&&m.select("lastOpenChangeReason")===ee.triggerHover){m.setOpen(!1,fe(ee.triggerHover,ce));return}if(be&&!he&&Se&&!Z.current&&!m.select("open")&&ae&&Oo(W.current)){let qe=()=>{!F.current&&!Z.current&&!m.select("open")&&m.setOpen(!0,fe(ee.triggerHover,ce,ae))},le=Q();le===0?(q.clear(),qe()):q.start(le,qe)}},te=m.useState("appliedTriggerProps",P||B!=="none");return ie("button",t,{state:{open:S},ref:[o,E,_],props:[J,K,te,{onMouseOver(ce){me(ce.nativeEvent)},onFocus(ce){V(iA(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){F.current=!1,q.clear(),W.current=void 0},onPointerEnter(ce){W.current=ce.pointerType},onPointerDown(ce){W.current=ce.pointerType,m.set("closeOnClick",u),u&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},onClick(ce){u&&!m.select("open")&&m.cancelPendingOpen(ce.nativeEvent)},id:x,[Xc]:H?"":void 0,[rA]:H?void 0:""},g],stateAttributesMapping:na})})});function cA(){let e=em.useContext(bw);if(e===void 0)throw new Error(ze(70));return e}var em,bw,xw=a(()=>{"use strict";"use client";zt();em=c(I(),1),bw=em.createContext(void 0)});var lA,yw,dA,pA=a(()=>{"use strict";"use client";lA=c(I(),1);_i();xw();JP();yw=c(R(),1),dA=lA.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return cn().useState("mounted")||n?(0,yw.jsx)(bw.Provider,{value:n,children:(0,yw.jsx)(ZP,{ref:o,...r})}):null})});function Ha(){let e=tm.useContext(ww);if(e===void 0)throw new Error(ze(71));return e}var tm,ww,Nl=a(()=>{"use strict";"use client";zt();tm=c(I(),1),ww=tm.createContext(void 0)});var om,uA,fA,mA=a(()=>{"use strict";"use client";om=c(I(),1);_i();Nl();ly();xw();ns();dy();uA=c(R(),1),fA=om.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:h=5,arrowPadding:g=5,sticky:b=!1,disableAnchorTracking:w=!1,collisionAvoidance:m=fC,style:x,...y}=t,S=cn(),v=cA(),_=S.useState("open"),C=S.useState("mounted"),E=S.useState("trackCursorAxis"),P=S.useState("disableHoverablePopup"),O=S.useState("floatingRootContext"),N=S.useState("instantType"),A=S.useState("transitionStatus"),U=S.useState("adaptiveOrigin"),T=pf({anchor:i,positionMethod:s,floatingRootContext:O,mounted:C,side:l,sideOffset:p,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:h,sticky:b,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:m,adaptiveOrigin:U}),D=om.useMemo(()=>({open:_,side:T.side,align:T.align,anchorHidden:T.anchorHidden,instant:E!=="none"?"tracking-cursor":N}),[_,T.side,T.align,T.anchorHidden,E,N]),M=ff(t,D,{styles:T.positionerStyles,transitionStatus:A,props:y,refs:[o,S.useStateSetter("positionerElement")],hidden:!C,inert:!_||E==="both"||P});return(0,uA.jsx)(ww.Provider,{value:T,children:M})})});var gA,hA,bA=a(()=>{"use strict";"use client";gA=c(I(),1);_i();Nl();ue();oi();Ne();uf();Lo();tn();hA=gA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=cn(),{side:d,align:p}=Ha(),u=l.useState("open"),f=l.useState("instantType"),h=l.useState("transitionStatus"),g=l.useState("popupProps"),b=l.useState("floatingRootContext"),w=l.useState("disabled"),m=l.useState("closeDelay");wo({open:u,ref:l.context.popupRef,onComplete(){u&&l.context.onOpenChangeComplete?.(!0)}}),gx(b,{enabled:!w,closeDelay:m});let x=l.useStateSetter("popupElement");return ie("div",t,{state:{open:u,side:d,align:p,instant:f,transitionStatus:h},ref:[o,l.context.popupRef,x],props:[pa,g,Ea(h),s],stateAttributesMapping:ra})})});var xA,yA,wA=a(()=>{"use strict";"use client";xA=c(I(),1);Nl();ue();Ne();_i();yA=xA.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=cn(),{arrowRef:d,side:p,align:u,arrowUncentered:f,arrowStyles:h}=Ha(),g=l.useState("open"),b=l.useState("instantType");return ie("div",t,{state:{open:g,side:p,align:u,uncentered:f,instant:b},ref:[o,d],props:[{style:h,"aria-hidden":!0},s],stateAttributesMapping:Rn})})});var vA,vw,_A,SA=a(()=>{"use strict";"use client";vA=c(I(),1);Lo();hw();vw=c(R(),1),_A=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=vA.useMemo(()=>({open:o,close:n}),[o,n]);return(0,vw.jsx)(gw.Provider,{value:o,children:(0,vw.jsx)(Ab,{delay:i,timeoutMs:r,children:t.children})})}});var RA,CA,EA=a(()=>{"use strict";"use client";RA=c(I(),1);_i();Nl();Ne();H2();CA=RA.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=cn(),p=Ha(),u=d.useState("instantType"),{children:f,state:h}=F2({store:d,side:p.side,children:s}),g={activationDirection:h.activationDirection,transitioning:h.transitioning,instant:u};return ie("div",t,{state:g,ref:o,props:[l,{children:f}],stateAttributesMapping:V2})})});function kA(){return new Ll}var Ll,TA=a(()=>{"use strict";mw();ou();Ll=class extends da{constructor(){super(JM(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var _t={};yt(_t,{Arrow:()=>yA,Handle:()=>Ll,Popup:()=>hA,Portal:()=>dA,Positioner:()=>fA,Provider:()=>_A,Root:()=>tA,Trigger:()=>sA,Viewport:()=>CA,createHandle:()=>kA});var PA=a(()=>{"use strict";oA();aA();pA();mA();bA();wA();SA();EA();TA()});var IA=a(()=>{"use strict"});var P0e,I0e,M0e,A0e,D0e,MA=a(()=>{"use strict";ue();P0e=k.open,I0e=k.closed,M0e=k.anchorHidden,A0e=k.side,D0e=k.align});var N0e,L0e,V0e,F0e,H0e,B0e,AA=a(()=>{"use strict";ue();N0e=k.open,L0e=k.closed,V0e=k.startingStyle,F0e=k.endingStyle,H0e=k.side,B0e=k.align});var j0e,U0e,W0e,G0e,DA=a(()=>{"use strict";ue();j0e=k.open,U0e=k.closed,W0e=k.side,G0e=k.align});var OA=a(()=>{"use strict"});var NA=a(()=>{"use strict"});var In=a(()=>{"use strict";PA();Fp();IA();MA();AA();DA();OA();NA()});function To(e){return ie(e.defaultTagName??"div",e,e)}var LA=a(()=>{"use strict";Ne()});var VA=a(()=>{"use strict";LA()});var Ar=a(()=>{"use strict";hR();jE();$k();zS();xy();Qk();r2();c2();b2();sT();lT();yi();Cf();_T();rn();ZT();JT();Ky();nT();dP();ei();uP();RP();DP();VP();YP();cI();gI();vI();tw();OI();co();nM();pM();gM();SM();VM();HM();zM();KM();In();VA();});var hs=Ye((B_e,FA)=>{"use strict";FA.exports=window.wp.compose});function Sw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&UG(document)),e.__wpStyleRuntime}function jG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${_w}]`))if(o.getAttribute(_w)===t)return!0;return!1}function HA(e,t,o){if(!e.head)return;let n=Sw(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(jG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_w,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function UG(e){let t=Sw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)HA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function WG(e,t){let o=Sw();o.styles.set(e,t);for(let n of o.documents.keys())HA(n,e,t)}var _w,Rw,BA=a(()=>{"use strict";_w="data-wp-hash";typeof process>"u",WG("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");Rw={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var zA,Cw,Ew,jA=a(()=>{"use strict";xe();zA=c(we(),1);BA();Cw=c(R(),1),Ew=(0,zA.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,Cw.jsx)("svg",{className:Y(Rw.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,Cw.jsx)("path",{className:Rw.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var kw=a(()=>{"use strict";jA()});function Pw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$G(document)),e.__wpStyleRuntime}function GG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Tw}]`))if(o.getAttribute(Tw)===t)return!0;return!1}function UA(e,t,o){if(!e.head)return;let n=Pw(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(GG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Tw,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $G(e){let t=Pw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qG(e,t){let o=Pw();o.styles.set(e,t);for(let n of o.documents.keys())UA(n,e,t)}var Tw,Po,nm=a(()=>{"use strict";Tw="data-wp-hash";typeof process>"u",qG("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Po={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function Mw(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&KG(document)),e.__wpStyleRuntime}function YG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${Iw}]`))if(o.getAttribute(Iw)===t)return!0;return!1}function WA(e,t,o){if(!e.head)return;let n=Mw(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(YG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Iw,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function KG(e){let t=Mw();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)WA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function XG(e,t){let o=Mw();o.styles.set(e,t);for(let n of o.documents.keys())WA(n,e,t)}var Iw,Ba,rm=a(()=>{"use strict";Iw="data-wp-hash";typeof process>"u",XG("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ba={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as ZG}from"@wordpress/a11y";var im,GA,sm,$A,qA=a(()=>{"use strict";xy();xe();im=c(we(),1),GA=c(We(),1);kw();nm();ni();rm();ri();sm=c(R(),1),$A=(0,im.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,GA.__)("Loading"),children:p,...u},f){let h=Y(fo.button,_o["box-sizing"],Ba["outset-ring--focus-except-active"],o!=="unstyled"&&Po.button,Po[`is-${t}`],Po[`is-${o}`],Po[`is-${n}`],l&&Po["is-loading"],r);return(0,im.useEffect)(()=>{l&&d&&ZG(d)},[l,d]),(0,sm.jsxs)(by,{ref:f,className:h,focusableWhenDisabled:i,disabled:s??l,...u,children:[p,l&&o!=="unstyled"&&(0,sm.jsx)(Ew,{className:Po.spinner})]})})});var se=Ye((rSe,YA)=>{"use strict";YA.exports=window.wp.primitives});var KA,XA,ZA,et,JA=a(()=>{"use strict";KA=c(we(),1),XA=c(se(),1),ZA=c(R(),1),et=(0,KA.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,ZA.jsx)(XA.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var bs=a(()=>{"use strict";JA()});var QA,e9,Vl,Aw=a(()=>{"use strict";xe();QA=c(we(),1);bs();nm();e9=c(R(),1),Vl=(0,QA.forwardRef)(function({className:t,icon:o,...n},r){return(0,e9.jsx)(et,{ref:r,icon:o,className:Y(Po.icon,t),size:24,...n})})});var Mn,Dw=a(()=>{"use strict";qA();Aw();Vl.displayName="Button.Icon";Mn=Object.assign($A,{Icon:Vl})});var am,Ow,Fl,t9=a(()=>{"use strict";am=c(se(),1),Ow=c(R(),1),Fl=(0,Ow.jsx)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ow.jsx)(am.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var cm,Nw,Lw,o9=a(()=>{"use strict";cm=c(se(),1),Nw=c(R(),1),Lw=(0,Nw.jsx)(cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Nw.jsx)(cm.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var lm,Vw,Hl,n9=a(()=>{"use strict";lm=c(se(),1),Vw=c(R(),1),Hl=(0,Vw.jsx)(lm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Vw.jsx)(lm.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var dm,Fw,Hw,r9=a(()=>{"use strict";dm=c(se(),1),Fw=c(R(),1),Hw=(0,Fw.jsx)(dm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Fw.jsx)(dm.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var pm,Bw,zw,i9=a(()=>{"use strict";pm=c(se(),1),Bw=c(R(),1),zw=(0,Bw.jsx)(pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Bw.jsx)(pm.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Bl,zl,jl,s9=a(()=>{"use strict";Bl=c(se(),1),zl=c(R(),1),jl=(0,zl.jsxs)(Bl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zl.jsx)(Bl.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,zl.jsx)(Bl.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var um,jw,Uw,a9=a(()=>{"use strict";um=c(se(),1),jw=c(R(),1),Uw=(0,jw.jsx)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jw.jsx)(um.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var fm,Ww,Dr,c9=a(()=>{"use strict";fm=c(se(),1),Ww=c(R(),1),Dr=(0,Ww.jsx)(fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ww.jsx)(fm.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Ul,Wl,Gw,l9=a(()=>{"use strict";Ul=c(se(),1),Wl=c(R(),1),Gw=(0,Wl.jsxs)(Ul.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wl.jsx)(Ul.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Wl.jsx)(Ul.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var xs,ys,mm,d9=a(()=>{"use strict";xs=c(se(),1),ys=c(R(),1),mm=(0,ys.jsxs)(xs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ys.jsx)(xs.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,ys.jsx)(xs.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,ys.jsx)(xs.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,ys.jsx)(xs.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var gm,$w,qw,p9=a(()=>{"use strict";gm=c(se(),1),$w=c(R(),1),qw=(0,$w.jsx)(gm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$w.jsx)(gm.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var hm,Yw,Si,u9=a(()=>{"use strict";hm=c(se(),1),Yw=c(R(),1),Si=(0,Yw.jsx)(hm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yw.jsx)(hm.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var bm,Kw,Gl,f9=a(()=>{"use strict";bm=c(se(),1),Kw=c(R(),1),Gl=(0,Kw.jsx)(bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Kw.jsx)(bm.Path,{d:"M7 12L10 15L17 8"})})});var xm,Xw,Zw,m9=a(()=>{"use strict";xm=c(se(),1),Xw=c(R(),1),Zw=(0,Xw.jsx)(xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xw.jsx)(xm.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ym,Jw,ws,g9=a(()=>{"use strict";ym=c(se(),1),Jw=c(R(),1),ws=(0,Jw.jsx)(ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jw.jsx)(ym.Path,{d:"M7 11L12 15L17 11"})})});var wm,Qw,ev,h9=a(()=>{"use strict";wm=c(se(),1),Qw=c(R(),1),ev=(0,Qw.jsx)(wm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Qw.jsx)(wm.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var vm,tv,$l,b9=a(()=>{"use strict";vm=c(se(),1),tv=c(R(),1),$l=(0,tv.jsx)(vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tv.jsx)(vm.Path,{d:"M14 6.5L9 12L14 17.5"})})});var _m,ov,nv,x9=a(()=>{"use strict";_m=c(se(),1),ov=c(R(),1),nv=(0,ov.jsx)(_m.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ov.jsx)(_m.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Sm,rv,ql,y9=a(()=>{"use strict";Sm=c(se(),1),rv=c(R(),1),ql=(0,rv.jsx)(Sm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rv.jsx)(Sm.Path,{d:"M10 6.5L15 12L10 17.5"})})});var Rm,iv,sv,w9=a(()=>{"use strict";Rm=c(se(),1),iv=c(R(),1),sv=(0,iv.jsx)(Rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iv.jsx)(Rm.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Cm,av,cv,v9=a(()=>{"use strict";Cm=c(se(),1),av=c(R(),1),cv=(0,av.jsx)(Cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,av.jsx)(Cm.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Em,lv,km,_9=a(()=>{"use strict";Em=c(se(),1),lv=c(R(),1),km=(0,lv.jsx)(Em.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lv.jsx)(Em.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var za,ja,dv,S9=a(()=>{"use strict";za=c(se(),1),ja=c(R(),1),dv=(0,ja.jsxs)(za.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ja.jsx)(za.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,ja.jsx)(za.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,ja.jsx)(za.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Tm,pv,Or,R9=a(()=>{"use strict";Tm=c(se(),1),pv=c(R(),1),Or=(0,pv.jsx)(Tm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pv.jsx)(Tm.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Yl,Kl,uv,C9=a(()=>{"use strict";Yl=c(se(),1),Kl=c(R(),1),uv=(0,Kl.jsxs)(Yl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kl.jsx)(Yl.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Kl.jsx)(Yl.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Pm,fv,Im,E9=a(()=>{"use strict";Pm=c(se(),1),fv=c(R(),1),Im=(0,fv.jsx)(Pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fv.jsx)(Pm.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Mm,mv,gv,k9=a(()=>{"use strict";Mm=c(se(),1),mv=c(R(),1),gv=(0,mv.jsx)(Mm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mv.jsx)(Mm.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Am,hv,bv,T9=a(()=>{"use strict";Am=c(se(),1),hv=c(R(),1),bv=(0,hv.jsx)(Am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hv.jsx)(Am.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Xl,Zl,Dm,P9=a(()=>{"use strict";Xl=c(se(),1),Zl=c(R(),1),Dm=(0,Zl.jsxs)(Xl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zl.jsx)(Xl.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Zl.jsx)(Xl.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Om,xv,yv,I9=a(()=>{"use strict";Om=c(se(),1),xv=c(R(),1),yv=(0,xv.jsx)(Om.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xv.jsx)(Om.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Nm,wv,Nr,M9=a(()=>{"use strict";Nm=c(se(),1),wv=c(R(),1),Nr=(0,wv.jsx)(Nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wv.jsx)(Nm.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Lm,vv,Ua,A9=a(()=>{"use strict";Lm=c(se(),1),vv=c(R(),1),Ua=(0,vv.jsx)(Lm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vv.jsx)(Lm.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Jl,Ql,_v,D9=a(()=>{"use strict";Jl=c(se(),1),Ql=c(R(),1),_v=(0,Ql.jsxs)(Jl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ql.jsx)(Jl.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Ql.jsx)(Jl.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var ed,td,od,O9=a(()=>{"use strict";ed=c(se(),1),td=c(R(),1),od=(0,td.jsxs)(ed.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,td.jsx)(ed.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,td.jsx)(ed.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Vm,Sv,Wa,N9=a(()=>{"use strict";Vm=c(se(),1),Sv=c(R(),1),Wa=(0,Sv.jsx)(Vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Sv.jsx)(Vm.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Fm,Rv,vs,L9=a(()=>{"use strict";Fm=c(se(),1),Rv=c(R(),1),vs=(0,Rv.jsx)(Fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Rv.jsx)(Fm.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Hm,Cv,Ev,V9=a(()=>{"use strict";Hm=c(se(),1),Cv=c(R(),1),Ev=(0,Cv.jsx)(Hm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Cv.jsx)(Hm.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Bm,kv,Tv,F9=a(()=>{"use strict";Bm=c(se(),1),kv=c(R(),1),Tv=(0,kv.jsx)(Bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kv.jsx)(Bm.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var zm,Pv,Iv,H9=a(()=>{"use strict";zm=c(se(),1),Pv=c(R(),1),Iv=(0,Pv.jsx)(zm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Pv.jsx)(zm.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var jm,Mv,Um,B9=a(()=>{"use strict";jm=c(se(),1),Mv=c(R(),1),Um=(0,Mv.jsx)(jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Mv.jsx)(jm.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Wm,Av,Dv,z9=a(()=>{"use strict";Wm=c(se(),1),Av=c(R(),1),Dv=(0,Av.jsx)(Wm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Av.jsx)(Wm.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var nd,rd,Gm,j9=a(()=>{"use strict";nd=c(se(),1),rd=c(R(),1),Gm=(0,rd.jsxs)(nd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rd.jsx)(nd.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,rd.jsx)(nd.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var $m,Ov,Nv,U9=a(()=>{"use strict";$m=c(se(),1),Ov=c(R(),1),Nv=(0,Ov.jsx)($m.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ov.jsx)($m.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var qm,Lv,Ym,W9=a(()=>{"use strict";qm=c(se(),1),Lv=c(R(),1),Ym=(0,Lv.jsx)(qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Lv.jsx)(qm.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var id,sd,ad,G9=a(()=>{"use strict";id=c(se(),1),sd=c(R(),1),ad=(0,sd.jsxs)(id.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sd.jsx)(id.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,sd.jsx)(id.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Km,Vv,Ga,$9=a(()=>{"use strict";Km=c(se(),1),Vv=c(R(),1),Ga=(0,Vv.jsx)(Km.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Vv.jsx)(Km.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var cd,ld,Xm,q9=a(()=>{"use strict";cd=c(se(),1),ld=c(R(),1),Xm=(0,ld.jsxs)(cd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ld.jsx)(cd.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,ld.jsx)(cd.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var dd,pd,$a,Y9=a(()=>{"use strict";dd=c(se(),1),pd=c(R(),1),$a=(0,pd.jsxs)(dd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pd.jsx)(dd.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,pd.jsx)(dd.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Zm,Fv,Ri,K9=a(()=>{"use strict";Zm=c(se(),1),Fv=c(R(),1),Ri=(0,Fv.jsx)(Zm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Fv.jsx)(Zm.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Jm,Hv,Bv,X9=a(()=>{"use strict";Jm=c(se(),1),Hv=c(R(),1),Bv=(0,Hv.jsx)(Jm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Hv.jsx)(Jm.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Qm,zv,jv,Z9=a(()=>{"use strict";Qm=c(se(),1),zv=c(R(),1),jv=(0,zv.jsx)(Qm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zv.jsx)(Qm.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var eg,Uv,qa,J9=a(()=>{"use strict";eg=c(se(),1),Uv=c(R(),1),qa=(0,Uv.jsx)(eg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Uv.jsx)(eg.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var ud,fd,Wv,Q9=a(()=>{"use strict";ud=c(se(),1),fd=c(R(),1),Wv=(0,fd.jsxs)(ud.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fd.jsx)(ud.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,fd.jsx)(ud.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var tg,Gv,og,e6=a(()=>{"use strict";tg=c(se(),1),Gv=c(R(),1),og=(0,Gv.jsx)(tg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Gv.jsx)(tg.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var ng,$v,Ya,t6=a(()=>{"use strict";ng=c(se(),1),$v=c(R(),1),Ya=(0,$v.jsx)(ng.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$v.jsx)(ng.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var rg,qv,ig,o6=a(()=>{"use strict";rg=c(se(),1),qv=c(R(),1),ig=(0,qv.jsx)(rg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qv.jsx)(rg.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var sg,Yv,md,n6=a(()=>{"use strict";sg=c(se(),1),Yv=c(R(),1),md=(0,Yv.jsx)(sg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Yv.jsx)(sg.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ag,Kv,Lr,r6=a(()=>{"use strict";ag=c(se(),1),Kv=c(R(),1),Lr=(0,Kv.jsx)(ag.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Kv.jsx)(ag.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var cg,Xv,Ka,i6=a(()=>{"use strict";cg=c(se(),1),Xv=c(R(),1),Ka=(0,Xv.jsx)(cg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Xv.jsx)(cg.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var lg,Zv,dg,s6=a(()=>{"use strict";lg=c(se(),1),Zv=c(R(),1),dg=(0,Zv.jsx)(lg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Zv.jsx)(lg.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var pg,Jv,Qv,a6=a(()=>{"use strict";pg=c(se(),1),Jv=c(R(),1),Qv=(0,Jv.jsx)(pg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Jv.jsx)(pg.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var ug,e1,_s,c6=a(()=>{"use strict";ug=c(se(),1),e1=c(R(),1),_s=(0,e1.jsx)(ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e1.jsx)(ug.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var gd,hd,Ss,l6=a(()=>{"use strict";gd=c(se(),1),hd=c(R(),1),Ss=(0,hd.jsxs)(gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,hd.jsx)(gd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,hd.jsx)(gd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var fg,t1,bd,d6=a(()=>{"use strict";fg=c(se(),1),t1=c(R(),1),bd=(0,t1.jsx)(fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t1.jsx)(fg.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var xd,yd,o1,p6=a(()=>{"use strict";xd=c(se(),1),yd=c(R(),1),o1=(0,yd.jsxs)(xd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,yd.jsx)(xd.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,yd.jsx)(xd.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var wd,vd,mg,u6=a(()=>{"use strict";wd=c(se(),1),vd=c(R(),1),mg=(0,vd.jsxs)(wd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vd.jsx)(wd.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,vd.jsx)(wd.Path,{d:"M15 15L11.75 12.25V8"})]})});var gg,n1,Ci,f6=a(()=>{"use strict";gg=c(se(),1),n1=c(R(),1),Ci=(0,n1.jsx)(gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n1.jsx)(gg.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var _d,Sd,r1,m6=a(()=>{"use strict";_d=c(se(),1),Sd=c(R(),1),r1=(0,Sd.jsxs)(_d.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Sd.jsx)(_d.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Sd.jsx)(_d.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var hg,i1,s1,g6=a(()=>{"use strict";hg=c(se(),1),i1=c(R(),1),s1=(0,i1.jsx)(hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i1.jsx)(hg.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Xa,Za,Ja,h6=a(()=>{"use strict";Xa=c(se(),1),Za=c(R(),1),Ja=(0,Za.jsxs)(Xa.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Za.jsx)(Xa.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Za.jsx)(Xa.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Za.jsx)(Xa.Path,{d:"M5 19.25H12"})]})});var bg,a1,Rd,b6=a(()=>{"use strict";bg=c(se(),1),a1=c(R(),1),Rd=(0,a1.jsx)(bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,a1.jsx)(bg.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var x6=a(()=>{"use strict";t9();o9();n9();r9();i9();s9();a9();c9();l9();d9();p9();u9();f9();m9();g9();h9();b9();x9();y9();w9();v9();_9();S9();R9();C9();E9();k9();T9();P9();I9();M9();A9();D9();O9();N9();L9();V9();F9();H9();B9();z9();j9();U9();W9();G9();$9();q9();Y9();K9();X9();Z9();J9();Q9();e6();t6();o6();n6();r6();i6();s6();a6();c6();l6();d6();p6();u6();f6();m6();g6();h6();b6()});var rt=a(()=>{"use strict";x6()});function l1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&QG(document)),e.__wpStyleRuntime}function JG(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${c1}]`))if(o.getAttribute(c1)===t)return!0;return!1}function y6(e,t,o){if(!e.head)return;let n=l1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JG(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(c1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function QG(e){let t=l1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)y6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function e$(e,t){let o=l1();o.styles.set(e,t);for(let n of o.documents.keys())y6(n,e,t)}var c1,w6,v6=a(()=>{"use strict";c1="data-wp-hash";typeof process>"u",e$("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");w6={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var _6,Rs,S6=a(()=>{"use strict";Ar();_6=c(we(),1);v6();Rs=(0,_6.forwardRef)(function({render:t,...o},n){return To({render:t,ref:n,props:Je({className:w6["visually-hidden"]},o,{"data-visually-hidden":""})})})});var Cd=a(()=>{"use strict";S6()});function R6({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,Ed.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var Ed,yg,xg,C6,E6,k6=a(()=>{"use strict";Ed=c(we(),1),yg=c(We(),1);Cd();xg=c(R(),1);C6=(0,Ed.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,xg.jsx)(Rs,{id:t,"aria-hidden":"true",render:(0,xg.jsx)("span",{ref:n}),children:(0,yg.sprintf)((0,yg.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),E6=(0,Ed.forwardRef)(function({className:t,shortcut:o},n){return(0,xg.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function T6(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=Ho.Children.toArray(e),s=(0,Ho.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,Ho.isValidElement)(d)&&d.type===o);if(t$&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function d1(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,Ho.useId)(),s=(0,Ho.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=T6(e,t),u=d?p??i:void 0,f=l.map((x,y)=>x??`${s}-${y}`),h=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:b,Description:w,descriptionValidationToken:m}=t;return{contentChildren:Ho.Children.map(e,x=>{if(!(0,Ho.isValidElement)(x))return x;if(x.type===b)return x.props.id===u?x:(0,Ho.cloneElement)(x,{id:u});if(x.type!==w)return x;let y=f[g++];return!m&&x.props.id===y?x:(0,Ho.cloneElement)(x,{id:y,...m&&{validationToken:m}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":h||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:u)}}}var Ho,t$,P6=a(()=>{"use strict";Ho=c(we(),1),t$=!1});var I6=a(()=>{"use strict";P6()});function u1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&n$(document)),e.__wpStyleRuntime}function o$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${p1}]`))if(o.getAttribute(p1)===t)return!0;return!1}function M6(e,t,o){if(!e.head)return;let n=u1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(o$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(p1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function n$(e){let t=u1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)M6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function r$(e,t){let o=u1();o.styles.set(e,t);for(let n of o.documents.keys())M6(n,e,t)}var p1,f1,A6=a(()=>{"use strict";p1="data-wp-hash";typeof process>"u",r$("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');f1={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var D6,Vr,O6=a(()=>{"use strict";Ar();xe();D6=c(we(),1);A6();ri();Vr=(0,D6.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return To({render:o,defaultTagName:"span",ref:i,props:Je(r,{className:Y(f1.text,fo.heading,fo.p,f1[t],n)})})})});var Qa=a(()=>{"use strict";O6()});function ec(e,t,o){return(0,N6.cloneElement)(e??t,{children:o})}var N6,m1=a(()=>{"use strict";N6=c(we(),1)});function h1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&s$(document)),e.__wpStyleRuntime}function i$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${g1}]`))if(o.getAttribute(g1)===t)return!0;return!1}function L6(e,t,o){if(!e.head)return;let n=h1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(i$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(g1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function s$(e){let t=h1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)L6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function a$(e,t){let o=h1();o.styles.set(e,t);for(let n of o.documents.keys())L6(n,e,t)}var g1,tt,nr=a(()=>{"use strict";g1="data-wp-hash";typeof process>"u",a$("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');tt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function V6(e="anchor"){switch(e){case"available":return tt["is-width-available"];case"content":return tt["is-width-content"];case"lg":return tt["is-width-lg"];case"md":return tt["is-width-md"];case"sm":return tt["is-width-sm"];case"anchor":return tt["is-width-anchor"];default:return!1}}var F6=a(()=>{"use strict";nr()});function x1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&l$(document)),e.__wpStyleRuntime}function c$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${b1}]`))if(o.getAttribute(b1)===t)return!0;return!1}function H6(e,t,o){if(!e.head)return;let n=x1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(c$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(b1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function l$(e){let t=x1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)H6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function d$(e,t){let o=x1();o.styles.set(e,t);for(let n of o.documents.keys())H6(n,e,t)}var b1,y1,B6=a(()=>{"use strict";b1="data-wp-hash";typeof process>"u",d$("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");y1={slot:"_9e7887c25dedb459__slot"}});function p$(){return typeof document>"u"?null:document}function u$(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function w1(e){return e.setAttribute("aria-hidden","false"),e}function f$(e){let t=e.createElement("div");return t.setAttribute(z6,""),y1.slot&&t.classList.add(y1.slot),e.body.appendChild(t),t}function wg(){if(typeof window>"u"||!u$()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=p$();if(!e||!e.body)return;if(rr&&rr.ownerDocument===e&&rr.isConnected)return w1(rr);let t=e.querySelector(`[${z6}]`);return t instanceof HTMLDivElement?(rr=w1(t),rr):(rr?.isConnected&&rr.remove(),rr=w1(f$(e)),rr)}var z6,rr,v1=a(()=>{"use strict";B6();z6="data-wp-compat-overlay-slot";rr=null});var j6,U6=a(()=>{"use strict";j6={align:"start",sideOffset:8,collisionPadding:12}});function vg({children:e}){return(0,G6.jsx)(Rf,{direction:(0,W6.isRTL)()?"rtl":"ltr",children:e})}var W6,G6,_1=a(()=>{"use strict";Cf();W6=c(We(),1),G6=c(R(),1)});function $6({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,tc.useRef)(null),i=e??r,[s,l]=(0,tc.useState)(t??!1),d=n??s;return(0,tc.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,u){o?.(p,u),u.isCanceled||l(p)}}}var tc,q6=a(()=>{"use strict";tc=c(we(),1)});var Y6,K6,X6,Z6=a(()=>{"use strict";In();Y6=c(we(),1);v1();K6=c(R(),1),X6=(0,Y6.forwardRef)(function({container:t,...o},n){return(0,K6.jsx)(_t.Portal,{container:t===void 0?wg():t,...o,ref:n})})});function R1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&g$(document)),e.__wpStyleRuntime}function m$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${S1}]`))if(o.getAttribute(S1)===t)return!0;return!1}function J6(e,t,o){if(!e.head)return;let n=R1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(m$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(S1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function g$(e){let t=R1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)J6(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function h$(e,t){let o=R1();o.styles.set(e,t);for(let n of o.documents.keys())J6(n,e,t)}var S1,_g,C1=a(()=>{"use strict";S1="data-wp-hash";typeof process>"u",h$("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');_g={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var Q6,eD,tD,oD=a(()=>{"use strict";xe();In();Q6=c(we(),1);ni();C1();eD=c(R(),1),tD=(0,Q6.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,eD.jsx)(_t.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:Y(_o["box-sizing"],_g.positioner,o)})})});var nD,Sg,E1,rD=a(()=>{"use strict";xe();In();nD=c(we(),1);Z6();oD();m1();C1();Sg=c(R(),1),E1=(0,nD.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,Sg.jsx)(_t.Popup,{ref:s,className:Y(_g.popup,r),...i,children:n}),d=ec(o,(0,Sg.jsx)(tD,{}),l);return ec(t,(0,Sg.jsx)(X6,{}),d)})});var iD,sD,k1,aD=a(()=>{"use strict";In();iD=c(we(),1),sD=c(R(),1),k1=(0,iD.forwardRef)(function(t,o){return(0,sD.jsx)(_t.Trigger,{ref:o,...t})})});function P1(e){return(0,T1.jsx)(vg,{children:(0,T1.jsx)(_t.Root,{...e})})}var T1,cD=a(()=>{"use strict";In();_1();T1=c(R(),1)});var lD=a(()=>{"use strict";rD();aD();cD()});function M1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&y$(document)),e.__wpStyleRuntime}function x$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${I1}]`))if(o.getAttribute(I1)===t)return!0;return!1}function dD(e,t,o){if(!e.head)return;let n=M1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(x$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function y$(e){let t=M1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)dD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function w$(e,t){let o=M1();o.styles.set(e,t);for(let n of o.documents.keys())dD(n,e,t)}var I1,Cs,pD=a(()=>{"use strict";I1="data-wp-hash";typeof process>"u",w$("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Cs={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var uD,fD,Es,kd,mD=a(()=>{"use strict";Ar();xe();uD=c(we(),1),fD=c(We(),1);ni();rm();pD();ri();Es=c(R(),1),kd=(0,uD.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let u=r||/^_blank$/i.test(i??"");return To({render:s,defaultTagName:"a",ref:p,props:Je(d,{className:Y(fo.a,_o["box-sizing"],Ba["outset-ring--focus-except-active"],o!=="unstyled"&&Cs.link,o!=="unstyled"&&u&&Cs["link-with-icon"],o!=="unstyled"&&Cs[`is-${n}`],o==="unstyled"&&Cs["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,Es.jsxs)(Es.Fragment,{children:[u&&o!=="unstyled"?(0,Es.jsx)("span",{className:Cs["link-contents"],children:t}):t,u&&(0,Es.jsx)("span",{className:Cs["link-icon"],role:"img","aria-label":(0,fD.__)("(opens in a new tab)")})]})})})})});var A1=a(()=>{"use strict";mD()});function O1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_$(document)),e.__wpStyleRuntime}function v$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${D1}]`))if(o.getAttribute(D1)===t)return!0;return!1}function gD(e,t,o){if(!e.head)return;let n=O1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(v$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(D1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function _$(e){let t=O1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)gD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function S$(e,t){let o=O1();o.styles.set(e,t);for(let n of o.documents.keys())gD(n,e,t)}var D1,hD,bD=a(()=>{"use strict";D1="data-wp-hash";typeof process>"u",S$("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");hD={stack:"_8e8e79c1a2eec43b__stack"}});var xD,R$,Fr,yD=a(()=>{"use strict";Ar();xD=c(we(),1);bD();R$={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Fr=(0,xD.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&R$[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return To({render:s,ref:d,props:Je(l,{style:p,className:hD.stack})})})});var N1=a(()=>{"use strict";yD()});function V1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&E$(document)),e.__wpStyleRuntime}function C$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${L1}]`))if(o.getAttribute(L1)===t)return!0;return!1}function wD(e,t,o){if(!e.head)return;let n=V1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(C$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(L1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function E$(e){let t=V1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)wD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function k$(e,t){let o=V1();o.styles.set(e,t);for(let n of o.documents.keys())wD(n,e,t)}var L1,F1,vD=a(()=>{"use strict";L1="data-wp-hash";typeof process>"u",k$("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");F1={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var _D,ln,at,SD=a(()=>{"use strict";xe();_D=c(we(),1);Dw();bs();lD();k6();vD();ln=c(R(),1),at=(0,_D.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":u,"aria-keyshortcuts":f,...h},g){let b=Y(F1["icon-button"],o),{descriptionId:w,targetProps:m}=R6({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,ln.jsxs)(P1,{children:[(0,ln.jsxs)(k1,{ref:g,...m,disabled:r&&!i,render:(0,ln.jsx)(Mn,{...h,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,ln.jsx)(et,{icon:s,size:24,className:F1.icon}),d&&w&&(0,ln.jsx)(C6,{descriptionId:w,shortcut:d})]}),(0,ln.jsxs)(E1,{positioner:p,children:[t,d&&(0,ln.jsxs)(ln.Fragment,{children:[" ",(0,ln.jsx)(E6,{shortcut:d})]})]})]})})});var RD=a(()=>{"use strict";SD()});function B1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&P$(document)),e.__wpStyleRuntime}function T$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${H1}]`))if(o.getAttribute(H1)===t)return!0;return!1}function CD(e,t,o){if(!e.head)return;let n=B1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(T$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function P$(e){let t=B1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)CD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function I$(e,t){let o=B1();o.styles.set(e,t);for(let n of o.documents.keys())CD(n,e,t)}var H1,ED,kD=a(()=>{"use strict";H1="data-wp-hash";typeof process>"u",I$("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");ED={"button-link":"_536f317cc24e88ad__button-link"}});var TD,PD,ID,MD=a(()=>{"use strict";xe();TD=c(we(),1);A1();nm();kD();PD=c(R(),1),ID=(0,TD.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,PD.jsx)(kd,{ref:l,variant:"unstyled",className:Y(ED["button-link"],o!=="unstyled"&&Po.button,Po[`is-${t}`],Po[`is-${o}`],Po[`is-${n}`],r),...s,children:i})})});var AD,DD,z1,OD=a(()=>{"use strict";AD=c(we(),1);Aw();DD=c(R(),1),z1=(0,AD.forwardRef)(function(t,o){return(0,DD.jsx)(Vl,{ref:o,...t})})});var DEe,ND=a(()=>{"use strict";MD();OD();z1.displayName="ButtonLink.Icon";DEe=Object.assign(ID,{Icon:z1})});function U1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&A$(document)),e.__wpStyleRuntime}function M$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${j1}]`))if(o.getAttribute(j1)===t)return!0;return!1}function LD(e,t,o){if(!e.head)return;let n=U1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(M$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function A$(e){let t=U1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)LD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function D$(e,t){let o=U1();o.styles.set(e,t);for(let n of o.documents.keys())LD(n,e,t)}var j1,oc,VD=a(()=>{"use strict";j1="data-wp-hash";typeof process>"u",D$("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');oc={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var FD,ks,W1,HD=a(()=>{"use strict";xe();FD=c(we(),1);rt();VD();Qa();bs();ri();ks=c(R(),1),W1=(0,FD.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,ks.jsxs)(Vr,{ref:l,className:Y(oc.badge,oc[`is-${t}-intent`],o),...s,render:r?(0,ks.jsx)(r.popover.Trigger,{className:Y(oc["infotip-trigger"],fo.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,ks.jsx)("span",{className:oc.label,children:n}),r&&(0,ks.jsx)(et,{icon:od,size:16,"aria-hidden":"true",className:oc["infotip-icon"]})]});return r?(0,ks.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var BD=a(()=>{"use strict";HD()});var zD=a(()=>{"use strict"});function $1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&N$(document)),e.__wpStyleRuntime}function O$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G1}]`))if(o.getAttribute(G1)===t)return!0;return!1}function jD(e,t,o){if(!e.head)return;let n=$1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(O$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function N$(e){let t=$1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)jD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function L$(e,t){let o=$1();o.styles.set(e,t);for(let n of o.documents.keys())jD(n,e,t)}var G1,ir,q1=a(()=>{"use strict";G1="data-wp-hash";typeof process>"u",L$("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');ir={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Td,Pd,UD,WD=a(()=>{"use strict";xe();Td=c(we(),1);ri();ni();q1();Pd=c(R(),1),UD=(0,Td.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Pd.jsxs)("div",{ref:p,className:Y(fo.div,_o["box-sizing"],ir["input-layout"],ir[`is-size-${r}`],n&&ir["is-disabled"],i&&ir["is-borderless"],t),...d,children:[Td.Children.count(s)>0&&(0,Pd.jsx)("div",{className:ir["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,Td.Children.count(l)>0&&(0,Pd.jsx)("div",{className:ir["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var GD,$D,Y1,qD=a(()=>{"use strict";xe();GD=c(we(),1);q1();$D=c(R(),1),Y1=(0,GD.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,$D.jsx)("div",{ref:r,className:Y(ir["input-layout-slot"],ir[`is-padding-${t}`],o),...n})});Y1.displayName="InputLayout.Slot"});var YD,KD=a(()=>{"use strict";WD();qD();YD=Object.assign(UD,{Slot:Y1})});function X1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&F$(document)),e.__wpStyleRuntime}function V$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${K1}]`))if(o.getAttribute(K1)===t)return!0;return!1}function XD(e,t,o){if(!e.head)return;let n=X1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(V$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function F$(e){let t=X1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)XD(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function H$(e,t){let o=X1();o.styles.set(e,t);for(let n of o.documents.keys())XD(n,e,t)}var K1,Ts,ZD=a(()=>{"use strict";K1="data-wp-hash";typeof process>"u",H$("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Ts={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var JD,Z1,B$,QD,e7=a(()=>{"use strict";xe();rn();JD=c(we(),1);ni();N1();Z1=c(R(),1),B$=e=>(0,Z1.jsx)(Fr,{...e,direction:"column",gap:"sm"}),QD=(0,JD.forwardRef)(function({className:t,render:o=B$,...n},r){return(0,Z1.jsx)(vt.Root,{ref:r,className:Y(_o["box-sizing"],t),render:o,...n})})});var t7,o7,n7,r7=a(()=>{"use strict";rn();t7=c(we(),1),o7=c(R(),1),n7=(0,t7.forwardRef)(function(t,o){return(0,o7.jsx)(vt.Item,{ref:o,...t})})});function Q1(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&j$(document)),e.__wpStyleRuntime}function z$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${J1}]`))if(o.getAttribute(J1)===t)return!0;return!1}function i7(e,t,o){if(!e.head)return;let n=Q1(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(z$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(J1,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function j$(e){let t=Q1();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)i7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function U$(e,t){let o=Q1();o.styles.set(e,t);for(let n of o.documents.keys())i7(n,e,t)}var J1,sr,Id=a(()=>{"use strict";J1="data-wp-hash";typeof process>"u",U$("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');sr={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var s7,e0,a7,c7=a(()=>{"use strict";xe();rn();s7=c(we(),1);Id();Cd();e0=c(R(),1),a7=(0,s7.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,e0.jsx)(vt.Label,{ref:i,className:Y(sr.label,n&&sr[`is-${n}`],t),...r});return o?(0,e0.jsx)(Rs,{render:s}):s})});var l7,d7,p7,u7=a(()=>{"use strict";xe();rn();l7=c(we(),1);ri();Id();d7=c(R(),1),p7=(0,l7.forwardRef)(function({className:t,...o},n){return(0,d7.jsx)(vt.Description,{ref:n,className:Y(fo.p,sr.description,t),...o})})});var f7,m7,Ei,g7,h7=a(()=>{"use strict";xe();rn();f7=c(we(),1),m7=c(We(),1);Id();Cd();Ei=c(R(),1),g7=(0,f7.forwardRef)(function({className:t,...o},n){return(0,Ei.jsxs)(Ei.Fragment,{children:[(0,Ei.jsx)(Rs,{render:(0,Ei.jsx)(vt.Description,{}),children:(0,m7.__)("More details follow the field.")}),(0,Ei.jsx)("div",{ref:n,className:Y(sr.description,t),...o})]})})});var b7,x7,y7,w7=a(()=>{"use strict";rn();b7=c(we(),1),x7=c(R(),1),y7=(0,b7.forwardRef)(function(t,o){return(0,x7.jsx)(vt.Control,{ref:o,...t})})});var v7,t0,_7=a(()=>{"use strict";Ar();xe();v7=c(we(),1);Id();t0=(0,v7.forwardRef)(function({className:t,render:o,variant:n,...r},i){return To({defaultTagName:"span",render:o,ref:i,props:Je(r,{className:Y(sr.label,n&&sr[`is-${n}`],t)})})});t0.displayName="Field.VisualLabel"});var Ps={};yt(Ps,{Control:()=>y7,Description:()=>p7,Details:()=>g7,Item:()=>n7,Label:()=>a7,Root:()=>QD,VisualLabel:()=>t0});var S7=a(()=>{"use strict";e7();r7();c7();u7();h7();w7();_7()});var R7,C7,Md,o0=a(()=>{"use strict";co();xe();R7=c(we(),1);nr();C7=c(R(),1),Md=(0,R7.forwardRef)(function({className:t,children:o,...n},r){return(0,C7.jsx)(He.Group,{className:Y(tt.group,t),ref:r,...n,children:o})})});var E7,n0,Ad,r0=a(()=>{"use strict";co();xe();E7=c(we(),1);Qa();nr();n0=c(R(),1),Ad=(0,E7.forwardRef)(function({className:t,children:o,...n},r){return(0,n0.jsx)(Vr,{variant:"heading-sm",className:Y(tt["group-label"],t),render:(0,n0.jsx)(He.GroupLabel,{ref:r,...n}),children:o})})});var k7,T7,P7,Is,Rg=a(()=>{"use strict";xe();k7=c(we(),1);Qa();nr();T7=c(R(),1),P7=Symbol(),Is=(0,k7.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,T7.jsx)(Vr,{ref:o,variant:"body-sm",className:Y(tt["item-description"],n),...i})})});var I7,i0,Ms,Cg=a(()=>{"use strict";co();xe();I7=c(we(),1);Qa();nr();i0=c(R(),1),Ms=(0,I7.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,i0.jsx)(Vr,{ref:i,variant:"body-md",render:(0,i0.jsx)(He.ItemText,{render:n}),className:Y(tt["item-label"],o),...r,children:t})})});var M7,nc,W$,A7,D7=a(()=>{"use strict";co();xe();M7=c(we(),1);rt();I6();ri();nr();ni();bs();Rg();Cg();nc=c(R(),1),W$={Label:Ms,Description:Is,descriptionValidationToken:P7,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},A7=(0,M7.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:u,itemAriaProps:f}=d1(r,W$,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,nc.jsxs)(He.Item,{className:Y(fo.div,_o["box-sizing"],tt.item,n==="small"&&tt["is-size-small"],t),value:o,ref:p,...f,...d,children:[(0,nc.jsx)("span",{className:tt["item-icon"],children:(0,nc.jsx)(et,{icon:Gl,className:tt["item-indicator-icon"],size:20})}),(0,nc.jsx)("div",{className:tt["item-text"],children:u})]})})});var O7,N7,Eg,s0=a(()=>{"use strict";co();O7=c(we(),1);v1();N7=c(R(),1),Eg=(0,O7.forwardRef)(function({container:t,...o},n){return(0,N7.jsx)(He.Portal,{container:t===void 0?wg():t,...o,ref:n})})});function c0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$$(document)),e.__wpStyleRuntime}function G$(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${a0}]`))if(o.getAttribute(a0)===t)return!0;return!1}function L7(e,t,o){if(!e.head)return;let n=c0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(G$(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(a0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $$(e){let t=c0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)L7(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function q$(e,t){let o=c0();o.styles.set(e,t);for(let n of o.documents.keys())L7(n,e,t)}var a0,kg,l0=a(()=>{"use strict";a0="data-wp-hash";typeof process>"u",q$("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");kg={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var V7,F7,Tg,d0=a(()=>{"use strict";xe();co();V7=c(we(),1);ni();nr();l0();U6();F7=c(R(),1),Tg=(0,V7.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,F7.jsx)(He.Positioner,{...j6,...n,alignItemWithTrigger:o,ref:r,className:Y(_o["box-sizing"],kg.positioner,o&&tt["is-align-item-with-trigger"],t)})})});var H7,Dd,B7,z7=a(()=>{"use strict";co();xe();H7=c(we(),1);s0();d0();m1();nr();F6();l0();Dd=c(R(),1),B7=(0,H7.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Dd.jsx)(He.Popup,{ref:l,className:Y(tt.popup,V6(r),t),...s,children:(0,Dd.jsx)(He.List,{className:Y(tt["list-chrome"],tt["list-scroller"],kg.list),children:i})}),p=ec(n,(0,Dd.jsx)(Tg,{}),d);return ec(o,(0,Dd.jsx)(Eg,{}),p)})});function j7(e){let t=$6(e);return(0,p0.jsx)(vg,{children:(0,p0.jsx)(He.Root,{...e,...t})})}var p0,U7=a(()=>{"use strict";co();_1();q6();p0=c(R(),1)});var W7,G7,Pg,u0=a(()=>{"use strict";co();xe();W7=c(we(),1);nr();G7=c(R(),1),Pg=(0,W7.forwardRef)(function({className:t,orientation:o,...n},r){return(0,G7.jsx)(He.Separator,{ref:r,className:Y(tt.separator,t),...n})})});var $7,q7,rc,Y7,K7=a(()=>{"use strict";co();xe();$7=c(we(),1);rt();q7=c(We(),1);rm();ZD();KD();bs();rc=c(R(),1),Y7=(0,$7.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,q7.__)("Select"),...s},l){return(0,rc.jsx)(YD,{className:Y(Ba["outset-ring--focus-within-except-active"],Ts["trigger-wrapper"],n==="minimal"&&Ts["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,rc.jsxs)(He.Trigger,{...s,className:Y(Ts.trigger,n==="minimal"&&Ts["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,rc.jsx)(He.Value,{placeholder:i,className:Ts["trigger-value"],children:r}),(0,rc.jsx)(et,{className:Ts["trigger-caret"],icon:ws,size:18})]})})})});var An={};yt(An,{Group:()=>Md,GroupLabel:()=>Ad,Item:()=>A7,ItemDescription:()=>Is,ItemLabel:()=>Ms,Popup:()=>B7,Portal:()=>Eg,Positioner:()=>Tg,Root:()=>j7,Separator:()=>Pg,Trigger:()=>Y7});var X7=a(()=>{"use strict";o0();r0();D7();Rg();Cg();z7();s0();d0();U7();u0();K7()});var Od=a(()=>{"use strict";S7();X7()});var Z7=a(()=>{"use strict"});var J7=a(()=>{"use strict"});var Q7=a(()=>{"use strict"});var eO,tO,Nd,f0=a(()=>{"use strict";eO=c(we(),1);Od();tO=c(R(),1),Nd=(0,eO.forwardRef)(function(t,o){return(0,tO.jsx)(An.Item,{ref:o,...t})})});var oO,nO,Ld,m0=a(()=>{"use strict";oO=c(we(),1);Od();nO=c(R(),1),Ld=(0,oO.forwardRef)(function(t,o){return(0,nO.jsx)(An.Trigger,{ref:o,...t})})});var rO,dn,Y$,iO,sO=a(()=>{"use strict";Ar();rO=c(we(),1);Od();f0();m0();dn=c(R(),1),Y$=(0,dn.jsx)(Ld,{}),iO=(0,rO.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:u="default",trigger:f,...h},g){let b=To({render:f??Y$,ref:g,props:{placeholder:d,size:u}});return(0,dn.jsxs)(Ps.Root,{className:t,children:[(0,dn.jsx)(Ps.Label,{hideFromVision:l,children:r}),(0,dn.jsxs)(An.Root,{items:n,...h,children:[b,(0,dn.jsx)(An.Popup,{width:p,children:o!==void 0?o:n?.map(w=>(0,dn.jsxs)(Nd,{value:w,label:w.label,disabled:w.disabled,children:[(0,dn.jsx)(An.ItemLabel,{children:w.label}),w.description?(0,dn.jsx)(An.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,dn.jsx)(Ps.Description,{children:i}),s&&(0,dn.jsx)(Ps.Details,{children:s})]})})});var ITe,aO=a(()=>{"use strict";sO();o0();r0();Rg();Cg();u0();f0();m0();Ld.displayName="SelectControl.Trigger";Md.displayName="SelectControl.Group";Ad.displayName="SelectControl.GroupLabel";Nd.displayName="SelectControl.Item";Ms.displayName="SelectControl.ItemLabel";Is.displayName="SelectControl.ItemDescription";ITe=Object.assign(iO,{Trigger:Ld,Group:Md,GroupLabel:Ad,Item:Nd,ItemLabel:Ms,ItemDescription:Is,Separator:Pg})});var cO=a(()=>{"use strict"});var lO=a(()=>{"use strict"});var dO=a(()=>{"use strict"});var pO=a(()=>{"use strict"});var uO=a(()=>{"use strict";dO();pO()});var fO=a(()=>{"use strict";Od();Z7();J7();Q7();aO();cO();lO();uO()});var mO=a(()=>{"use strict"});var kt=a(()=>{"use strict";BD();Dw();ND();zD();fO();bs();RD();A1();mO();kw();N1();Qa();Cd()});var Tt=Ye((lPe,gO)=>{"use strict";gO.exports=window.wp.components});var Ig=Ye((dPe,hO)=>{"use strict";hO.exports=window.wp.commands});var Mg=Ye((pPe,bO)=>{"use strict";bO.exports=window.wp.notices});var g0=Ye((uPe,xO)=>{"use strict";xO.exports=window.wp.plugins});var yO,ic,Ag=a(()=>{"use strict";yO=c(I(),1),ic=(0,yO.createContext)({})});function vO({title:e,...t}){let o=(0,wO.useMemo)(()=>({title:e}),[e]);return(0,h0.jsx)(ao.Root,{...t,children:(0,h0.jsx)(ic.Provider,{value:o,children:t.children})})}var wO,h0,_O=a(()=>{"use strict";yi();wO=c(I(),1);Ag();h0=c(R(),1)});var SO,CO,RO,EO=a(()=>{"use strict";SO=c(I(),1);yi();CO=c(R(),1),RO=(0,SO.forwardRef)(function(t,o){return(0,CO.jsx)(ao.Trigger,{ref:o,...t})})});var ar,Vd=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ar={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Dg,Fd,kO,TO=a(()=>{"use strict";Dg=c(I(),1);xe();yi();Vd();Ag();Fd=c(R(),1),kO=(0,Dg.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Dg.useContext)(ic);return(0,Fd.jsxs)(ao.Portal,{children:[(0,Fd.jsx)(ao.Backdrop,{className:ar.backdrop}),(0,Fd.jsx)(ao.Popup,{ref:i,className:Y(ar.popup,t,o&&ar[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var PO,MO,IO,AO=a(()=>{"use strict";PO=c(I(),1);xe();Vd();MO=c(R(),1),IO=(0,PO.forwardRef)(function({className:t,...o},n){return(0,MO.jsx)("div",{ref:n,className:Y(ar.header,t),...o})})});var Og,OO,DO,NO=a(()=>{"use strict";Og=c(I(),1);yi();Vd();Ag();OO=c(R(),1),DO=(0,Og.forwardRef)(function(t,o){let{title:n}=(0,Og.useContext)(ic);return(0,OO.jsx)(ao.Title,{ref:o,className:ar.heading,...t,children:n})})});var LO,VO,b0,FO,HO=a(()=>{"use strict";LO=c(I(),1);yi();rt();VO=c(We(),1);kt();b0=c(R(),1),FO=(0,LO.forwardRef)(function(t,o){return(0,b0.jsx)(ao.Close,{ref:o,render:(0,b0.jsx)(at,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:sv,label:(0,VO.__)("Close","wpds")})})})});var BO,x0,zO,jO=a(()=>{"use strict";BO=c(I(),1);yi();kt();x0=c(R(),1),zO=(0,BO.forwardRef)(function({render:t,...o},n){return(0,x0.jsx)(ao.Close,{ref:n,render:(0,x0.jsx)(Mn,{render:t}),...o})})});var UO,GO,WO,$O=a(()=>{"use strict";UO=c(I(),1);xe();Vd();GO=c(R(),1),WO=(0,UO.forwardRef)(function({className:t,children:o,...n},r){return(0,GO.jsx)("div",{ref:r,className:Y(ar.footer,t),...n,children:o})})});var Hr={};yt(Hr,{Action:()=>zO,CloseIcon:()=>FO,Footer:()=>WO,Header:()=>IO,Heading:()=>DO,Popup:()=>kO,Root:()=>vO,Trigger:()=>RO});var qO=a(()=>{"use strict";_O();EO();TO();AO();NO();HO();jO();$O()});var YO=a(()=>{"use strict"});var cr,sc=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}cr={"box-sizing":"kgxacW-box-sizing"}});var Ng,y0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ng={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var KO=a(()=>{"use strict"});var Br,w0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Br={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var XO,ZO=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}XO={input:"d-Zr1W-input"}});var zr,v0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}zr={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function QO(){return(0,Lg.useContext)(JO)}function _0({type:e,children:t}){return t==null?null:(0,eN.jsx)(JO.Provider,{value:e,children:t})}var Lg,eN,JO,S0=a(()=>{"use strict";Lg=c(I(),1),eN=c(R(),1),JO=(0,Lg.createContext)(null)});var tN,Hd,oN,nN=a(()=>{"use strict";xe();tN=c(I(),1);sc();v0();S0();Hd=c(R(),1),oN=(0,tN.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Hd.jsxs)("div",{ref:p,className:Y(cr["box-sizing"],zr["input-layout"],zr[`is-size-${r}`],n&&zr["is-disabled"],i&&zr["is-borderless"],t),...d,children:[(0,Hd.jsx)(_0,{type:"prefix",children:s}),o,(0,Hd.jsx)(_0,{type:"suffix",children:l})]})})});var rN,iN,R0,sN=a(()=>{"use strict";xe();rN=c(I(),1);v0();S0();iN=c(R(),1),R0=(0,rN.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=QO(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,iN.jsx)("div",{ref:i,className:Y(zr["input-layout-slot"],zr[`is-${l}`],o!=="default"&&zr[`is-padding-${o}`],n),...r})});R0.displayName="InputLayout.Slot"});var Vg,Fg=a(()=>{"use strict";nN();sN();Vg=Object.assign(oN,{Slot:R0})});var aN,C0,E0,cN=a(()=>{"use strict";Ky();xe();aN=c(I(),1);y0();ZO();Fg();C0=c(R(),1),E0=(0,aN.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,C0.jsx)(Vg,{className:Y(Ng["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,C0.jsx)(Yy,{ref:l,className:XO.input,...s})})})});var k0=a(()=>{"use strict";cN()});var lN,dN=a(()=>{"use strict";lN=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var ki,pN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ki={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var uN=a(()=>{"use strict"});var Hg,fN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Hg={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var mN,Z$,bo,gN=a(()=>{"use strict";mN=c(I(),1);Ar();xe();fN();Z$=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,bo=(0,mN.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=Y(Hg.stack,Hg[`is-direction-${t}`],Hg[`is-${i}`]),u={"--wp-ui-stack-gap":Z$(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return To({render:s,ref:d,props:Je({style:u,className:p},l)})})});var T0=a(()=>{"use strict";gN()});var hN,P0,J$,bN,xN=a(()=>{"use strict";xe();rn();hN=c(I(),1);sc();T0();P0=c(R(),1),J$=e=>(0,P0.jsx)(bo,{...e,direction:"column",gap:2}),bN=(0,hN.forwardRef)(function({className:t,render:o=J$,...n},r){return(0,P0.jsx)(vt.Root,{ref:r,className:Y(cr["box-sizing"],t),render:o,...n})})});var Bd,I0=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Bd={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var yN,vN,wN,_N=a(()=>{"use strict";xe();rn();yN=c(I(),1);I0();vN=c(R(),1),wN=(0,yN.forwardRef)(function({className:t,variant:o,...n},r){return(0,vN.jsx)(vt.Label,{ref:r,className:Y(Bd.label,o&&Bd[`is-${o}`],t),...n})})});var SN,CN,RN,EN=a(()=>{"use strict";xe();rn();SN=c(I(),1);I0();CN=c(R(),1),RN=(0,SN.forwardRef)(function({className:t,...o},n){return(0,CN.jsx)(vt.Description,{ref:n,className:Y(Bd.description,t),...o})})});var kN=a(()=>{"use strict"});var TN=a(()=>{"use strict"});var PN=a(()=>{"use strict"});var IN,MN,YIe,AN=a(()=>{"use strict";tw();IN=c(I(),1),MN=c(R(),1),YIe=(0,IN.forwardRef)(function(t,o){return(0,MN.jsx)(ew,{ref:o,...t})})});var DN,zd,ON,NN=a(()=>{"use strict";co();xe();DN=c(I(),1);rt();kt();w0();sc();zd=c(R(),1),ON=(0,DN.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,zd.jsxs)(He.Item,{className:Y(cr["box-sizing"],Br.item,Br["is-default"],Br[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,zd.jsx)(et,{icon:Gl,className:Y(Br["item-indicator-icon"]),size:n==="small"?20:24}),(0,zd.jsx)(He.ItemText,{children:r})]})})});var LN,VN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}LN={positioner:"wLaC4W-positioner"}});var FN,HN,As,BN,zN=a(()=>{"use strict";co();xe();FN=c(I(),1),HN=c(Ys(),1);w0();sc();VN();dN();As=c(R(),1),BN=(0,FN.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,As.jsx)(He.Portal,{children:(0,As.jsx)(He.Positioner,{...lN,alignItemWithTrigger:!1,style:n,className:Y(cr["box-sizing"],LN.positioner,t),children:(0,As.jsx)(HN.ThemeProvider,{children:(0,As.jsx)(He.Popup,{ref:i,className:Br.popup,...r,children:(0,As.jsx)(He.List,{className:Br.list,children:(0,As.jsx)("div",{className:Br["list-scrollable-container"],children:o})})})})})})})});function jN(e){return(0,UN.jsx)(He.Root,{...e})}var UN,WN=a(()=>{"use strict";co();UN=c(R(),1)});var GN,ac,$N,qN=a(()=>{"use strict";co();xe();GN=c(I(),1);rt();kt();y0();pN();Fg();ac=c(R(),1),$N=(0,GN.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,ac.jsx)(Vg,{className:Y(Ng["outset-ring--focus-within-except-active"],ki["trigger-wrapper"],n==="minimal"&&ki["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,ac.jsxs)(He.Trigger,{...i,className:Y(ki.trigger,n==="minimal"&&ki["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,ac.jsx)(He.Value,{className:l=>Y(ki["trigger-value"],l.value===""&&ki["is-placeholder"]),children:r}),(0,ac.jsx)(et,{className:ki["trigger-caret"],icon:ws,size:18})]})})})});var Ti={};yt(Ti,{Item:()=>ON,Popup:()=>BN,Root:()=>jN,Trigger:()=>$N});var YN=a(()=>{"use strict";NN();zN();WN();qN()});var M0,KN=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}M0={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Bg,A0,tq,I4e,XN=a(()=>{"use strict";xe();Bg=c(I(),1);Ar();KN();k0();A0=c(R(),1),tq=(e,t)=>function(n){return typeof e=="function"?e(Je(n,t)):(0,Bg.cloneElement)(e,Je(n,t))},I4e=(0,Bg.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},u){return(0,A0.jsx)(E0,{className:Y(M0.wrapper,t),style:l,render:tq(i||(f=>(0,A0.jsx)("textarea",{...f})),{className:M0.textarea,ref:u,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var zg=a(()=>{"use strict";KO();uN();kN();TN();k0();Fg();PN();AN();YN();XN()});var ZN=a(()=>{"use strict"});function JN({className:e,label:t,description:o,children:n}){return(0,jd.jsxs)(bN,{className:e,children:[(0,jd.jsx)(wN,{children:t}),n,o&&(0,jd.jsx)(RN,{children:o})]})}var jd,QN=a(()=>{"use strict";xN();_N();EN();jd=c(R(),1)});var e8=a(()=>{"use strict"});var t8=a(()=>{"use strict"});var jg,D0,o8,O0=a(()=>{"use strict";jg=c(I(),1),D0=(0,jg.createContext)(void 0),o8=()=>(0,jg.useContext)(D0)});var n8,r8,Ud,N0=a(()=>{"use strict";n8=c(I(),1);zg();O0();r8=c(R(),1),Ud=(0,n8.forwardRef)(function({size:t,...o},n){let r=o8(),i=t??r;return(0,r8.jsx)(Ti.Item,{size:i,ref:n,...o})})});var i8,Pi,s8,a8=a(()=>{"use strict";i8=c(I(),1);zg();QN();O0();N0();Pi=c(R(),1),s8=(0,i8.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,Pi.jsx)(JN,{className:t,label:r,description:i,children:(0,Pi.jsxs)(Ti.Root,{items:n,inputRef:p,...d,children:[(0,Pi.jsx)(Ti.Trigger,{size:s,children:l}),(0,Pi.jsx)(Ti.Popup,{children:(0,Pi.jsx)(D0.Provider,{value:s,children:o||n?.map(u=>(0,Pi.jsx)(Ud,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var nMe,c8=a(()=>{"use strict";a8();N0();Ud.displayName="SelectControl.Item";nMe=Object.assign(s8,{Item:Ud})});var l8=a(()=>{"use strict"});var d8=a(()=>{"use strict";zg();ZN();e8();t8();c8();l8()});var p8=a(()=>{"use strict"});var L0,u8=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}L0={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var f8,m8,Wd,g8,h8=a(()=>{"use strict";f8=c(I(),1);xe();In();m8=c(Ys(),1);sc();u8();Wd=c(R(),1),g8=(0,f8.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,Wd.jsx)(_t.Portal,{children:(0,Wd.jsx)(_t.Positioner,{align:t,side:o,sideOffset:n,style:s,className:Y(cr["box-sizing"],i,L0.positioner),children:(0,Wd.jsx)(m8.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Wd.jsx)(_t.Popup,{ref:d,className:L0.popup,...l,children:r})})})})})});var b8,y8,x8,w8=a(()=>{"use strict";b8=c(I(),1);In();y8=c(R(),1),x8=(0,b8.forwardRef)(function({children:t,...o},n){return(0,y8.jsx)(_t.Trigger,{ref:n,...o,children:t})})});function v8(e){return(0,_8.jsx)(_t.Root,{...e})}var _8,S8=a(()=>{"use strict";In();_8=c(R(),1)});function R8({children:e,...t}){return(0,C8.jsx)(_t.Provider,{...t,children:e})}var C8,E8=a(()=>{"use strict";In();C8=c(R(),1)});var Ds={};yt(Ds,{Popup:()=>g8,Provider:()=>R8,Root:()=>v8,Trigger:()=>x8});var k8=a(()=>{"use strict";h8();w8();S8();E8()});var Ii=a(()=>{"use strict";qO();YO();d8();T0();p8();k8()});function nq(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function rq(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function iq(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function sq(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function aq(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function cq(e=T8,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...T8,...t.context}}return e}function lq(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function dq(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function pq(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var P8,T8,I8,M8=a(()=>{"use strict";P8=c(Be(),1);T8={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};I8=(0,P8.combineReducers)({routes:nq,menuItems:rq,metaMenuItems:iq,dashboardWidgetTypes:sq,dashboardDefaultLayout:aq,dashboardContext:cq,nudges:lq,dashboardNotices:dq,modals:pq})});var V0={};yt(V0,{registerDashboardNotice:()=>_q,registerMenuItem:()=>mq,registerModal:()=>Eq,registerRoute:()=>uq,registerSiteHubHelpMenuItem:()=>gq,setDashboardContext:()=>wq,setDashboardDefaultLayout:()=>Cq,setDashboardWidgetTypes:()=>yq,setNudges:()=>vq,unregisterDashboardNotice:()=>Sq,unregisterMenuItem:()=>bq,unregisterModal:()=>kq,unregisterRoute:()=>fq,unregisterSiteHubHelpMenuItem:()=>hq,updateDashboardNotice:()=>Rq,updateMenuItem:()=>xq});function uq(e){return{type:"REGISTER_ROUTE",route:e}}function fq(e){return{type:"UNREGISTER_ROUTE",path:e}}function mq(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function gq(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function hq(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function bq(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function xq(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function yq(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function wq(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function vq(e){return{type:"SET_NUDGES",nudges:e}}function _q(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Sq(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Rq(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Cq(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Eq(e){return{type:"REGISTER_MODAL",modal:e}}function kq(e){return{type:"UNREGISTER_MODAL",id:e}}var A8=a(()=>{"use strict"});function D8(e){let t=new Map,o=[];return e.forEach(n=>{t.set(n.id,{id:n.id,to:n.to,icon:n.icon,label:n.label,badge:n.badge,parent_type:n.parent_type,section:n.section,sectionLabel:n.sectionLabel,callback:n.callback})}),e.forEach(n=>{let r=t.get(n.id);if(r)if(n.parent){let i=t.get(n.parent);i&&(i.children??=[]).push(r)}else o.push(r)}),o}var O8=a(()=>{"use strict"});var F0={};yt(F0,{getCurrentNudge:()=>Oq,getDashboardContext:()=>Mq,getDashboardDefaultLayout:()=>Aq,getDashboardNotices:()=>Hq,getDashboardWidgetTypes:()=>Iq,getMenuItems:()=>Pq,getMetaMenuItems:()=>Vq,getModals:()=>Bq,getNudgeByType:()=>Nq,getNudges:()=>Dq,getRoutes:()=>Tq,getSettingsRoute:()=>Fq});function Tq(e){return e.routes}function Pq(e){return e.menuItems}function Iq(e){return e.dashboardWidgetTypes}function Mq(e){return e.dashboardContext}function Aq(e){return e.dashboardDefaultLayout}function Dq(e){return e.nudges}function Oq(e){return e.nudges[0]??null}function Nq(e,t){return e.nudges?.find(n=>n.type===t)??null}function Fq(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function Hq(e){return e.dashboardNotices}function Bq(e){return e.modals}var N8,Lq,Vq,L8=a(()=>{"use strict";N8=c(Be(),1);O8();Lq=[],Vq=(0,N8.createSelector)((e,t)=>D8(e.metaMenuItems).find(({id:r})=>r===t)?.children??Lq,e=>[e.metaMenuItems])});var Ug,zq,jq,Re,Bo=a(()=>{"use strict";Ug=c(Be(),1);M8();A8();L8();zq="spacepress-admin",jq={reducer:I8,actions:V0,selectors:F0},Re=(0,Ug.createReduxStore)(zq,jq);(0,Ug.register)(Re)});var sL=Ye((MAe,iL)=>{"use strict";iL.exports=window.wp.htmlEntities});var cL=Ye((AAe,aL)=>{"use strict";aL.exports=window.wp.keycodes});function G0(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(lL);for(let n of Object.values(lL)){let r=document.createElement("span");r.style.color=`color(from ${n} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function $0(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function dL(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function Ur(e,t,o=4.5){let n=dL($0(e,t)),r=dL(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function pL(e){let t=G0();if(!t){e();return}let o=!1;for(let f of["primary","destructive"]){let h=t[f+"-fg"],g=t[f];((g[3]??1)<1||!Ur(h,g)||!Ur(h,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(o=!0))}let n=o?G0():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=f=>["field","muted","muted-hover"].filter(h=>r.some(g=>{let b=$0(f[h],g);return!Ur(f.fg,b)||!Ur(f["muted-fg"],b)})),s=i(n),l=f=>r.every(h=>Ur(f["muted-fg"],h)),d=r.every(f=>(f[3]??1)===1&&Ur(n.fg,f)&&Ur(n.ring,f,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let f=G0();d=!!f&&l(f)&&!i(f).length}let p=f=>r.every(h=>{let g=n[f+"-text"];return Ur(g,h)&&Ur(g,$0(n[f+"-soft"],h))}),u=!p("destructive");u&&e("destructive-text","destructive-soft"),(!d||!p("warning")||u&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var lL,uL=a(()=>{"use strict";lL={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as nY,setHostThemeColorSettings as rY}from"@spacepress-admin/admin-toolkit";function Dn(){return Di}function pc(e){return`${e.pathname}${e.search}${e.hash}`}function mL(e){return e==="light"||e==="dark"?e:void 0}function sY(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function gL(e,t){Y0=e,rY(e?nY[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";let n=r=>{let i=`--sp-admin-${r}`;q0.delete(i)&&o.style.removeProperty(i)};for(let r of fL){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;sY(s)?(o.style.setProperty(i,s),q0.add(i)):n(r)}q0.size&&pL((...r)=>{for(let i of r.length?r:fL)n(i)})}function K0(){let e=new URLSearchParams;return Di&&(e.set("embed","1"),Y0&&e.set("theme",Y0)),e}function bL(e){if(!Di)return e;let t=new URL(e,window.location.origin);for(let[o,n]of K0())t.searchParams.set(o,n);return pc(t)}function X0(e){let t=new URL(e,window.location.origin);for(let o of iY)t.searchParams.delete(o);return pc(t)}function Z0(e){window.parent!==window&&window.parent.postMessage(e,"*")}function xL(e){Di&&(Z0({type:hL?"spacepress:route":"spacepress:ready",route:e}),hL=!0)}function yL(e){Di&&Z0({type:"spacepress:title",title:e})}function wL(e){Di&&Z0({type:"spacepress:dirty",dirty:e})}function vL(e){Di=e.embed===!0,Di&&(document.documentElement.classList.add("is-embedded"),gL(mL(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=mL(n);i&&gL(i,r)}))}var iY,fL,Di,Y0,q0,hL,Wr=a(()=>{"use strict";uL();iY=["embed","theme"],fL=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Di=!1,q0=new Set;hL=!1});function SL(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function aY(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function RL(e){let t=SL();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=aY(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}_L=t}function qd(){return _L??SL()}var _L,Yd=a(()=>{"use strict"});function Q0(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function kL(e){try{return decodeURIComponent(e)}catch{return e}}function dY(e,t){let o=Q0(kL(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function pY(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=qd();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function TL(e){return pY().some(t=>dY(e,t))}function e_(e){return e&&typeof e=="object"?e:{}}function Kd(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>cY||!t.startsWith("/")||t.startsWith("//")||CL.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(lY.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}return EL.test(o)||EL.test(n)||CL.test(n)||TL(Q0(n))?null:t}function uY(e){let t=new URLSearchParams(e),o=Kd(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Kd(r.searchParams.get("return"))}catch{return null}return null}function fY(){return Kd(e_(window.history.state)[J0])}function Zg(e,t=uc){return t?{...e_(e),[J0]:t}:e}function mY(e=uc){if(e)try{let t=window.history.state;if(e_(t)[J0]===e)return;window.history.replaceState(Zg(t,e),"")}catch{}}function PL(e={}){if(Dn()){uc=null;return}let t=Kd(e.return_path)??uY(window.location.search);if(t){uc=t,mY(t);return}uc=fY()}function Ns(){return uc}function t_(e,t){let o=e??"/",n=Kd(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=Q0(kL(i.pathname));return TL(s)?o:i.href}catch{return o}}function o_(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),pc(t)):e}var J0,cY,CL,lY,EL,uc,Xd=a(()=>{"use strict";Wr();Yd();J0="spAdminReturnPath",cY=1024,CL=/[\\\x00-\x20\x7f]/,lY=/%(?![0-9a-fA-F]{2})/,EL=/(?:^|\/)\.\.(?:\/|$)/,uc=null});function FY(e){return d_.add(e),()=>d_.delete(e)}function rh(){return(0,KL.useSyncExternalStore)(FY,()=>Vi)}function Jd(e){Vi&&window.parent.postMessage({type:"spacepress:navigate",action:e},Vi.origin)}function p_(e){Vi&&window.parent.postMessage({type:"spacepress:editor",active:e},Vi.origin)}function XL(e){if(!Dn()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){Vi={origin:o.origin,compact:n.compact};for(let r of d_)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&Vi?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),Vi=void 0}}var KL,Vi,d_,u_=a(()=>{"use strict";KL=c(I(),1);Wr();d_=new Set});var ch=Ye((X9e,c3)=>{"use strict";c3.exports=window.wp.hooks});var Fi=Ye((n6e,p3)=>{"use strict";p3.exports=window.wp.editor});var f3=Ye((r6e,u3)=>{"use strict";u3.exports=window.wp.mediaUtils});var m3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as rK,viewToQuery as iK}from"@spacepress-admin/admin-toolkit";function sK(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function dK({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,lh.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,zo.useState)(e),u=(0,dh.useRegistry)(),{record:f,hasResolved:h}=(0,zs.useEntityRecord)("root","postType",t),g=(0,dh.useSelect)(N=>N(zs.store).canUser("create",{kind:"postType",name:t}),[t]),[b,w]=(0,zo.useState)();(0,zo.useEffect)(()=>{if(h&&!b){let N=f?.default_view??g3;w({...N,type:"pickerGrid",layout:{}})}},[f?.default_view,h,b]);let m=(0,zo.useMemo)(()=>b?iK(b,t):{},[t,b]),x=(0,zo.useMemo)(()=>({...m,...o}),[m,o]),{isLoading:y,fields:S}=s({postType:t}),{records:v,totalItems:_,totalPages:C,hasResolved:E}=cK("postType",t,x,{enabled:h&&!!b}),P=(0,zo.useMemo)(()=>[{id:"select",label:(0,lh.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let N={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},U=await u.resolveSelect(zs.store).getEntityRecords("postType",t,N),T=r?U:U?.[0];T&&n(T)},supportsBulk:!!r}],[r,n,u,d,t,o]),O=(0,zo.useCallback)(N=>{h&&w(N)},[w,h]);return(0,Hi.jsxs)(Hi.Fragment,{children:[g&&f&&"import_handler"in f&&(0,Hi.jsx)(h3.DropZone,{onFilesDrop:N=>{let A=N,U=o?.media_type;if(U){let T=Array.isArray(U)?U:U.split(",");A=N.filter(D=>T.some(M=>D.type===M||D.type.startsWith(M.replace("*",""))))}A.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(T=>{sK(T)&&T.default(u,A)}).catch(T=>{console.error("Error loading import handler:",T)})},label:(0,lh.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Hi.jsx)(l,{data:v??[],fields:S,view:b??g3,actions:P,defaultLayouts:{pickerGrid:{}},onChangeView:O,isLoading:!h||!E||y,paginationInfo:{totalItems:_??0,totalPages:C??0},selection:d,onChangeSelection:p,getItemId:lK,itemListLabel:i})]})}var zo,zs,lh,h3,dh,Hi,aK,cK,lK,g3,pK,b3,x3=a(()=>{"use strict";zo=c(I(),1),zs=c(Yt(),1),lh=c(We(),1),h3=c(Tt(),1),dh=c(Be(),1);m3();Hi=c(R(),1);aK=rK(zs.privateApis),cK=aK.useEntityRecordsWithPermissions,lK=e=>e.id.toString(),g3={type:"pickerGrid",page:1,search:""};pK=(0,zo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,Hi.jsx)(dK,{...n,usePostFields:e,DataViewsPicker:t})}}}),b3=pK});var y3=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function S_({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,ph.useState)(!1),l=(0,R3.useRegistry)(),d=(0,ph.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,pr.jsxs)(pr.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,pr.jsx)(yc.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,ep.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,pr.jsx)(yc.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let u=p.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:h})=>h(l,f)).catch(h=>{let g=h instanceof Error&&h.message?h.message:(0,ep.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(C3.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,pr.jsx)(yc.Button,{icon:s1,onClick:p,children:(0,ep.__)("Upload","spacepress-admin")})}),children:(0,pr.jsx)(v3.Suspense,{fallback:null,children:(0,pr.jsx)(b3,{currentSelection:d,onSelect:p=>{t(Array.isArray(p)?p.map(w3):w3(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,ep.__)("Media list","spacepress-admin")})})})]})}var v3,_3,yc,ph,S3,ep,R3,C3,pr,uK,w3,uh=a(()=>{"use strict";v3=c(I(),1),_3=c(ch(),1),yc=c(Tt(),1),ph=c(we(),1),S3=c(f3(),1),ep=c(We(),1);rt();R3=c(Be(),1),C3=c(Mg(),1);x3();y3();pr=c(R(),1),uK=e=>({...(0,S3.transformAttachment)(e),type:e.media_type}),w3=e=>uK(e);(0,_3.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>S_,10)});import{useEntityValidity as fK}from"@spacepress-admin/admin-toolkit";import{useParams as E3}from"@wordpress/route";function mK(){let e=E3({from:"/collections/$collection/$slug",shouldThrow:!1}),t=E3({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,wc.useSelect)(i=>{let s=i(tp.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,js.jsx)(ur.Suspense,{fallback:null,children:(0,js.jsx)(hK,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function gK({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:u,collectionSpec:f,defaults:h,fromNative:g,toNative:b,useLoad:w,object:m,map:x}=r,[y]=(0,ur.useState)(()=>new i),{setIsEntityValid:S}=fK(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:C,unlockPostAutosaving:E}=(0,wc.useDispatch)(tp.store),P=w(()=>f(e),[e]),{base:O,edited:N,pending:A}=(0,wc.useSelect)(B=>{let L=B(R_.store);return{base:L.getEntityRecord("postType",t,o),edited:L.getEditedEntityRecord("postType",t,o),pending:L.getEntityRecordEdits("postType",t,o)}},[t,o]),{editEntityRecord:U}=(0,wc.useDispatch)(R_.store),{record:T,values:D,omit:M}=(0,ur.useMemo)(()=>{let B=O&&N&&{...N,meta:{...x(m(O).meta??{}),...x(m(N).meta??{})}},L=P.kind==="ready"&&B?g(P.value,B):void 0;if(!n&&P.kind==="ready"&&L){let{role:q}=u(),W=h(P.value.columns,V=>p(V.create,q)),Q=g(P.value,A??{});for(let[V,$]of Object.entries(W))L[V]==null&&!(V in Q)&&(L[V]=$)}let F=P.kind==="ready"?[P.value.primaryKey,P.value.title??"",P.value.content??"",P.value.slug??"","status","publishedAt"]:[];return{record:B,values:L,omit:F}},[P,O,N,A,n,p,u,h,g,x,m]),H=l(P.kind==="ready"&&D?{fields:P.value.columns,values:D,objects:y,omit:M,editing:n}:void 0),Z=H.valid;return(0,ur.useEffect)(()=>{let B=`spacepress-fields:${e}/${o}`;return S(Z),Z||(v(B),C(B)),()=>{_(B),E(B),S(!0)}},[Z,e,o,S,v,_,C,E]),T?(0,js.jsx)(tp.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:P.kind!=="ready"?(0,js.jsx)(d,{state:P}):(0,js.jsx)(s,{fields:P.value.columns,editing:n,values:D??{},objects:y,jsonDrafts:H,omit:M,onChange:(B,L)=>{let F=b(P.value,{[B]:L});U("postType",t,o,{...F,...F.meta?{meta:{...x(m(A??{}).meta??{}),...m(F.meta??{})}}:{}})}})}):null}var ur,k3,tp,wc,R_,js,hK,T3=a(()=>{"use strict";ur=c(I(),1),k3=c(g0(),1),tp=c(Fi(),1),wc=c(Be(),1),R_=c(Yt(),1),js=c(R(),1);hK=(0,ur.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,js.jsx)(gK,{...o,collection:n,schemaMod:e})}}});(0,k3.registerPlugin)("spacepress-admin-content-fields",{render:mK})});import{unlock as bK}from"@spacepress-admin/admin-toolkit";var P3,I3=a(()=>{"use strict";P3=c(ch(),1);(0,P3.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=bK(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});function yK(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor");for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),n.append(i)}return n}function fh(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function M3(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return yK(e,o);if(!xK.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=fh(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=M3(e,s);l&&r.append(l)}return r}function wK(e,t){let o=t.querySelectorAll("h1[data-sp-title]");if(o.length!==1)return;let n=o[0],r=e.ownerDocument.createRange();r.selectNodeContents(t),r.setStartAfter(n);let i=e.ownerDocument.createElement("div");i.dataset.spLayout="middle",e.dataset.spPostLayout="",i.style.display="contents",i.inert=!0,i.append(r.extractContents()),n.remove(),t.after(i);let s=null,l=[];function d(){if(s)for(let h of l)s.classList.contains(h)||s.classList.add(h)}let p=new MutationObserver(d);function u(){if(s?.isConnected&&i.isConnected)return;let h=e.querySelector(".editor-visual-editor__post-title-wrapper > h1");h&&(s!==h&&(p.disconnect(),s?.classList.remove(...l),s=h,l=Array.from(n.classList).filter(g=>!h.classList.contains(g)),d(),p.observe(h,{attributeFilter:["class"]})),h.parentElement?.after(i))}let f=new MutationObserver(u);return f.observe(e,{childList:!0,subtree:!0}),u(),{middle:i,dispose(){f.disconnect(),p.disconnect(),s?.classList.remove(...l),delete e.dataset.spPostLayout,i.remove()}}}function vK(e,t){let o=[];for(let n of e){let r=new Set;for(let i of n.querySelectorAll("[data-sp-image-field]")){let s=i.dataset.spImageField;if(!s||!Object.hasOwn(t,s))continue;let l=i.ownerDocument.createElement("span");l.style.display="contents",i.replaceWith(l),o.push({target:l,field:s,kind:t[s],original:{src:i.getAttribute("src"),alt:i.getAttribute("alt")??"",className:i.className}});for(let d=l;d&&(r.add(d),d!==n);d=d.parentElement);}r.size&&(n.inert=!1);for(let i of r)for(let s of i.children)r.has(s)||s.setAttribute("inert","")}return o}function _K(e,t,o,n){let r=e.ownerDocument,i=r.createElement("template");i.innerHTML=t;let s=i.content.querySelectorAll("[data-sp-page-slot]");if(s.length!==1)return;let l=[],d=[],p=new Set(["spacepress-app"]);for(let w=s[0];w;w=w.parentElement){w!==s[0]&&w.classList.forEach(m=>p.add(m));for(let m=w.previousSibling;m;m=m.previousSibling)l.unshift(m);for(let m=w.nextSibling;m;m=m.nextSibling)d.push(m)}let u=Array.from(p).filter(w=>!e.classList.contains(w));if(e.classList.add(...u),o)return()=>e.classList.remove(...u);let f=(w,m)=>{let x=r.createElement("div");x.dataset.spLayout=m,x.inert=!0,x.style.display="contents";for(let y of w){let S=M3(r,y);S&&x.append(S)}return x},h=f(l,"before"),g=f(d,"after");e.prepend(h),e.append(g);let b=wK(e,h);return n&&n.mount(vK(b?[h,b.middle,g]:[h,g],n.fields)),()=>{b?.dispose(),h.remove(),g.remove(),e.classList.remove(...u)}}function mh(e,t,o,n=!1,r){let i=C_(e,o);return i?.render(t,n,r),i?.dispose}function C_(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(h,g=!1,b){i=()=>{n?.(),n=h?_K(e,h,g,b):void 0},r||i()}function l(){--r===0&&i?.()}let d=o.createElement("style");d.textContent=`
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
	`,o.head.append(d);let p=t.map(h=>{let g=o.createElement("link");return g.rel="stylesheet",g.href=h,g.onload=g.onerror=l,o.head.append(g),g});function u(){n?.(),d.remove();for(let h of p)h.onload=h.onerror=null,h.remove()}function f(h,g){return h===e&&g.length===t.length&&g.every((b,w)=>b===t[w])}return{matches:f,render:s,dispose:u}}function gh(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var xK,hh=a(()=>{"use strict";xK=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "))});function k_(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function op(e){return k_(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function SK(e){return k_(e)?op({...op(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function D3({postType:e,postId:t,slot:o,interact:n}){let r=(0,wh.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:u,writable:f,loaded:h}=(0,wh.useSelect)(m=>{let x=m(bh.store),y=x.getEntityRecord("postType",e,t),S=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&k_(y.meta)?y.meta:void 0,_=S&&Object.hasOwn(S,i)?S[i]:v?.[i],C=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:C,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=h?s==="media"?SK(u):op(p):op(d),b=fh(g.src),w=b&&(0,yh.jsx)("img",{className:d.className,src:b,alt:g.alt??"",width:g.width,height:g.height});return!f||n?(0,E_.createPortal)(w,l):(0,yh.jsx)(S_,{allowedTypes:["image"],render:({open:m})=>(0,E_.createPortal)((0,yh.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:m,"aria-label":b?(0,xh.__)("Replace image","spacepress-admin"):(0,xh.__)("Add image","spacepress-admin"),children:w||(0,xh.__)("Add image","spacepress-admin")}),l),onSelect:m=>{let x=Array.isArray(m)?m[0]:m;if(!x||x.media_type!=="image"||!fh(x.url))return;let y=r.select(A3.store),S=r.select(bh.store);if(!l.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||S.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=S.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:C}=op(x.media_details),E=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof C=="number"&&{height:C}};r.dispatch(bh.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:E}})}})}var E_,wh,bh,A3,xh,yh,O3=a(()=>{"use strict";E_=c(we(),1),wh=c(Be(),1),bh=c(Yt(),1),A3=c(Fi(),1),xh=c(We(),1);uh();hh();yh=c(R(),1)});var vc=Ye((y6e,N3)=>{"use strict";N3.exports=window.wp.blockEditor});import{speak as F3}from"@wordpress/a11y";function T_(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function L3(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!T_(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function RK({target:e,source:t,position:o,finish:n}){let r=(0,fn.useSelect)(fr.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,fn.useDispatch)(fr.store),{setIsInserterOpened:p}=(0,fn.useDispatch)(vh.store),u=(0,fn.useSelect)(w=>L3(w(fr.store),e,t,o),[e,t,o]);if(!u)return null;function f(){let w=L3(r,e,t,o);w&&(n(),t?(l([t],r.getBlockRootClientId(t),w.root,w.index),d(t),F3((0,Gt.__)("Block moved.","spacepress-admin"))):p({rootClientId:w.root,insertionIndex:w.index}))}let h=()=>void s(u.root,u.marker),g=()=>void i(),b={before:t?(0,Gt.__)("Move before","spacepress-admin"):(0,Gt.__)("Insert before","spacepress-admin"),inside:t?(0,Gt.__)("Move inside","spacepress-admin"):(0,Gt.__)("Insert inside","spacepress-admin"),after:t?(0,Gt.__)("Move after","spacepress-admin"):(0,Gt.__)("Insert after","spacepress-admin")};return(0,Qt.jsx)(Ln.MenuItem,{icon:{before:zw,inside:_v,after:Lw}[o],onFocus:h,onBlur:g,onMouseEnter:h,onMouseLeave:g,onClick:f,children:b[o]})}function V3({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,fn.useDispatch)(fr.store),i=(0,fn.useSelect)(d=>d(fr.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,_c.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,Qt.jsxs)(Ln.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Gt.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Qt.jsx)(fr.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function H3(){let[e,t]=(0,_c.useState)(null),[o,n]=(0,_c.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,fn.useDispatch)(fr.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,fn.useDispatch)(vh.store),d=(0,fn.useSelect)(x=>x(vh.store).isInserterOpened(),[]),{target:p,parent:u,children:f,canMove:h,validSource:g}=(0,fn.useSelect)(x=>{let y=x(fr.store),S=y.getSelectedBlockClientId(),v=C=>y.getBlockEditingMode(C)!=="disabled",_=S&&v(S)?S:null;return{target:_,parent:_&&y.getBlockParents(_,!0).find(v),children:_&&o&&!y.areInnerBlocksControlled(_)?y.getBlockOrder(_):null,canMove:o&&_&&T_(y,_),validSource:!e||T_(y,e)}},[e,o]);(0,_c.useEffect)(()=>{g?e&&p&&p!==e&&n(!0):t(null)},[e,p,g]);function b(){i(),n(!1)}function w(){t(null),b()}function m(x){b(),r(x)}return(0,Qt.jsx)(Ln.DropdownMenu,{label:e?(0,Gt.__)("Place block","spacepress-admin"):(0,Gt.__)("Block placement","spacepress-admin"),text:e?(0,Gt.__)("Place","spacepress-admin"):void 0,icon:Ym,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:x=>{if(!x)return b();d&&l(!1),n(!0)},children:()=>(0,Qt.jsxs)(Qt.Fragment,{children:[p&&p!==e&&(0,Qt.jsxs)(Ln.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Qt.jsx)(RK,{target:p,source:e,position:x,finish:w},x)),!e&&h&&(0,Qt.jsx)(Ln.MenuItem,{icon:Ym,info:(0,Gt.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),F3((0,Gt.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Gt.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Qt.jsx)(Ln.MenuItem,{onClick:()=>{w(),r(e)},children:(0,Gt.__)("Cancel move","spacepress-admin")}),(0,Qt.jsxs)(Ln.MenuGroup,{label:(0,Gt.__)("Select","spacepress-admin"),children:[u&&(0,Qt.jsx)(V3,{id:u,choose:m}),f?.map((x,y)=>(0,Qt.jsx)(V3,{id:x,index:y,choose:m},x)),(0,Qt.jsx)(Ln.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Gt.__)("Open List View","spacepress-admin")})]})]})})}var _c,fr,Ln,fn,vh,Gt,Qt,B3=a(()=>{"use strict";_c=c(I(),1),fr=c(vc(),1),Ln=c(Tt(),1),fn=c(Be(),1),vh=c(Fi(),1),Gt=c(We(),1);rt();Qt=c(R(),1)});var _h=Ye((S6e,z3)=>{"use strict";z3.exports=window.wp.blocks});function CK(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function j3({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,Sc.useState)(null),[s,l]=(0,Sc.useState)(null),d=(0,Rc.useSelect)(Sh.store),{selectBlock:p,duplicateBlocks:u,mergeBlocks:f}=(0,Rc.useDispatch)(Sh.store),{setIsListViewOpened:h}=(0,Rc.useDispatch)(P_.store),{order:g,current:b,multiple:w,canDuplicate:m,listOpen:x}=(0,Rc.useSelect)(v=>{let _=v(Sh.store),C=_.getBlockOrder(),E=_.getSelectedBlockClientId(),O=[E&&_.getBlockHierarchyRootClientId(E),s,C[o??0],C[0]].find(A=>A!=null&&C.includes(A)),N=O&&_.getBlockName(O);return{order:C,current:O,multiple:_.hasMultiSelection(),canDuplicate:N&&_.getBlockEditingMode(O)==="default"&&(0,Rh.hasBlockSupport)(N,"multiple",!0)&&_.canInsertBlockType(N,""),listOpen:v(P_.store).isListViewOpened()}},[s,o]),y=(r??t)&&!w;if((0,Sc.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,Sc.useLayoutEffect)(()=>{if(!y||!b)return;let v=e.ownerDocument,_=v.createElement("style"),C='[data-block="'+CSS.escape(b)+'"]';_.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			[data-sp-layout],
			.is-root-container:has(> ${C}) > [data-block]:not(${C}) { display: none !important }
			.is-root-container > ${C} { margin-block: 0 !important }
		`,t&&(_.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${C} ),
				.is-root-container:has(> ${C}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${C} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${C}) { min-height: 100dvh; align-content: center }
				.is-root-container > ${C} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(_);let E=P=>{if(P.defaultPrevented||P.isComposing||P.key!=="Backspace"&&P.key!=="Delete")return;let O=P.key==="Backspace",N=O?-1:1;if(!d.getAdjacentBlockClientId(b,N))return;let A=CK(v,O);if(!A||A!==b&&d.getBlockRootClientId(A)!==b)return;let U=A!==b&&d.getAdjacentBlockClientId(A,N);if(U&&O)return;P.preventDefault();let T=d.getBlockName(A);U&&T&&d.canRemoveBlock(A)&&d.canRemoveBlock(U)&&(0,Rh.getBlockType)(T)?.merge&&f(A,U)};return e.addEventListener("keydown",E,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",E,!0),_.remove(),e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,b,y,t,d,f]),!b||g.length<2&&!y&&!t)return null;let S=g.indexOf(b);return(0,mn.jsxs)("div",{className:"spacepress-section-focus",children:[(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:yv,label:t?(0,mr.__)("Focus slide","spacepress-admin"):(0,mr.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,mn.jsxs)(mn.Fragment,{children:[(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:$l,label:t?(0,mr.__)("Previous slide","spacepress-admin"):(0,mr.__)("Previous section","spacepress-admin"),disabled:S===0,onClick:()=>void p(g[S-1],null)}),(0,mn.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,mr.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void h(!x),children:(0,mn.jsxs)("span",{"aria-live":"polite",children:[S+1," / ",g.length]})}),(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:ql,label:t?(0,mr.__)("Next slide","spacepress-admin"):(0,mr.__)("Next section","spacepress-admin"),disabled:S===g.length-1,onClick:()=>void p(g[S+1],null)}),n&&m&&(0,mn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Wv,label:t?(0,mr.__)("Duplicate slide","spacepress-admin"):(0,mr.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([b])})]})]})}var Sc,Sh,Rh,Rc,P_,mr,mn,U3=a(()=>{"use strict";Sc=c(I(),1),Sh=c(vc(),1),Rh=c(_h(),1),Rc=c(Be(),1),P_=c(Fi(),1),mr=c(We(),1);rt();kt();mn=c(R(),1)});function W3(e,t,o,n){let[r,i]=(0,Us.useState)("design"),[s,l]=(0,Us.useState)(!1);(0,Us.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=s?"interact":r;function p(u){u!=="interact"&&i(u),l(u==="interact")}return(0,Us.useLayoutEffect)(()=>{if(!(!e||n))return e.dataset.spEditorMode=d,()=>{delete e.dataset.spEditorMode}},[e,n,d]),{mode:d,choose:p,exit:()=>l(!1)}}function G3({mode:e,choose:t}){let o={content:{icon:r1,title:(0,qr.__)("Content","spacepress-admin"),info:(0,qr.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Dr,title:(0,qr.__)("Design","spacepress-admin"),info:(0,qr.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:jv,title:(0,qr.__)("Interact","spacepress-admin"),info:(0,qr.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Cc.jsx)(Bi.DropdownMenu,{label:(0,qr.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:ws,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,Cc.jsx)(Bi.MenuGroup,{children:["content","design","interact"].map(r=>(0,Cc.jsx)(Bi.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function $3({body:e,exit:t}){return(0,Us.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,Cc.jsx)("div",{className:"spacepress-interact-exit",children:(0,Cc.jsx)(Bi.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,qr.__)("Back to editing","spacepress-admin")})})}var Us,Bi,qr,Cc,I_=a(()=>{"use strict";Us=c(I(),1),Bi=c(Tt(),1),qr=c(We(),1);rt();Cc=c(R(),1)});function M_(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function X3(e,t){return t.isValid&&M_(e,t.clientId)&&(0,Io.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>X3(e,o))}function q3(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>M_(e,i)))return{};let n=new Set(t.filter(i=>(0,Io.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,Io.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&X3(e,s)&&e.getBlockParents(i).every(l=>M_(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function Y3(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,Io.createBlock)(e,n)}function Z3(e){let[t,o]=(0,Ws.useState)(!1),[n]=(0,Ws.useState)(()=>Object.keys(window.spContentBlocks??{}));return n.length?(0,Ft.jsxs)(Ft.Fragment,{children:[(0,Ft.jsx)(at,{variant:"minimal",tone:"neutral",icon:Ua,label:(0,Yr.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,Ft.jsx)(EK,{names:n,...e,close:()=>o(!1)})]}):null}function EK({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,Ws.useState)(""),[s,l]=(0,Ws.useState)(),d=(0,np.useSelect)(Ec.store),{insertBlocks:p}=(0,np.useDispatch)(Ec.store),u=(0,np.useSelect)(m=>q3(m(Ec.store),e),[e]),f=Object.entries(u).flatMap(([m,x])=>{let y=(0,Io.getBlockType)(m);if(!y)return[];let S=x&&(Io.getBlockLabel??Io.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,S].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:m,title:v,label:S,block:x}]:[]}),h=f.find(m=>m.name===s)??f[0],g=(0,Ws.useMemo)(()=>h&&Y3(h.name,h.block),[h?.name,h?.block]),b=(0,K3.useRefEffect)(m=>gh(m,".block-editor-block-preview__content iframe",x=>mh(x,t,o,!0)),[t,o]);function w(){let m=q3(d,e);if(!h||!Object.hasOwn(m,h.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),S=Y3(h.name,m[h.name]);n(),p([(0,Io.cloneSanitizedBlock)(S)],x,y,!0,null)}return(0,Ft.jsx)(kc.Modal,{title:(0,Yr.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,Ft.jsxs)("div",{className:"spacepress-components",children:[(0,Ft.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Ft.jsx)(kc.SearchControl,{label:(0,Yr.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Ft.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:m,title:x,label:y})=>(0,Ft.jsxs)("button",{type:"button","aria-pressed":h.name===m,onClick:()=>l(m),children:[x,y&&y!==x&&(0,Ft.jsx)("span",{children:y})]},m))})]}),g?(0,Ft.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Ft.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Ft.jsx)(Ec.BlockPreview,{blocks:g},h.name)}),(0,Ft.jsx)(kc.Button,{variant:"primary",onClick:w,children:(0,Yr.sprintf)((0,Yr.__)("Insert %s","spacepress-admin"),h.title)})]}):(0,Ft.jsx)("p",{role:"status",children:r?(0,Yr.__)("No matching components.","spacepress-admin"):(0,Yr.__)("No components can be inserted here.","spacepress-admin")})]})})}var Ws,Ec,Io,K3,kc,np,Yr,Ft,J3=a(()=>{"use strict";Ws=c(I(),1),Ec=c(vc(),1),Io=c(_h(),1),K3=c(hs(),1);hh();kc=c(Tt(),1),np=c(Be(),1),Yr=c(We(),1);rt();kt();Ft=c(R(),1)});import{unlock as kK}from"@spacepress-admin/admin-toolkit";function eV({postId:e,current:t}){return(0,Vn.jsx)(hr.DropdownMenu,{icon:cv,label:(0,gr.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,Vn.jsx)(hr.MenuGroup,{label:(0,gr.sprintf)((0,gr.__)("Current build %s","spacepress-admin"),t),children:(0,Vn.jsx)(TK,{postId:e,onClose:o})})})}function TK({postId:e,onClose:t}){let[o,n]=(0,rp.useState)(null),[r,i]=(0,rp.useState)(!1),s=(0,Ch.useSelect)(d=>{let p=d(A_.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=kK((0,Ch.useDispatch)(A_.store));return(0,rp.useEffect)(()=>{let d=new AbortController;return(0,Q3.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,Vn.jsx)(hr.MenuItem,{disabled:!0,children:(0,gr.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,Vn.jsx)(Vn.Fragment,{children:o.map(d=>(0,Vn.jsx)(hr.MenuItem,{disabled:s,info:d.versionId?(0,gr.sprintf)((0,gr.__)("Build %s","spacepress-admin"),d.versionId):(0,gr.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,Vn.jsx)(hr.MenuItem,{disabled:!0,children:(0,gr.__)("No saved revisions yet.","spacepress-admin")}):(0,Vn.jsx)(hr.Spinner,{})}var rp,Q3,hr,Ch,A_,gr,Vn,tV=a(()=>{"use strict";rp=c(I(),1),Q3=c(Lc(),1),hr=c(Tt(),1),Ch=c(Be(),1),A_=c(Fi(),1),gr=c(We(),1);rt();Vn=c(R(),1)});import{errorMessage as PK}from"@spacepress-admin/admin-toolkit";function nV({postId:e,postType:t}){let[o,n]=(0,Gs.useState)(!1);return t!=="page"?null:(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)(at,{variant:"minimal",tone:"neutral",icon:uv,label:(0,gn.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,$t.jsx)(IK,{postId:e,close:()=>n(!1)},e)]})}function IK({postId:e,close:t}){let[o,n]=(0,Gs.useState)(""),[r,i]=(0,Gs.useState)(""),[s,l]=(0,Gs.useState)(!1),[d,p]=(0,Gs.useState)(""),[u,f]=(0,Gs.useState)("");async function h(){if(!(s||!o.trim())){l(!0),p("");try{let g=await(0,oV.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});f(g.edit)}catch(g){p(PK(g,(0,gn.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{l(!1)}}}return(0,$t.jsx)(br.Modal,{title:u?(0,gn.__)("Draft created","spacepress-admin"):(0,gn.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,$t.jsxs)($t.Fragment,{children:[(0,$t.jsx)("p",{children:(0,gn.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,$t.jsx)(br.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,gn.__)("Open draft in a new tab","spacepress-admin")})]}):(0,$t.jsxs)("form",{onSubmit:g=>{g.preventDefault(),h()},children:[(0,$t.jsx)("p",{children:(0,gn.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,$t.jsx)(br.Notice,{status:"error",isDismissible:!1,children:d}),(0,$t.jsx)(br.TextControl,{label:(0,gn.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,$t.jsx)(br.TextControl,{label:(0,gn.__)("Slug","spacepress-admin"),disabled:s,help:(0,gn.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,$t.jsx)(br.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,gn.__)("Create draft","spacepress-admin")})]})})}var Gs,oV,br,gn,$t,rV=a(()=>{"use strict";Gs=c(I(),1),oV=c(Lc(),1),br=c(Tt(),1);rt();gn=c(We(),1);kt();$t=c(R(),1)});function cV(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function iV(e,t){return cV(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function lV(e,t,o){let n=(0,Tc.useSelect)(T=>T(Re).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,eo.useState)(null),[l,d]=(0,eo.useState)(null),[p,u]=(0,eo.useState)(!0),[f,h]=(0,eo.useState)(null),g=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:w}=(0,Tc.useSelect)(T=>{let D=g&&T(aV.store).getEntityRecord("postType",e,t);return{status:D&&"status"in D?D.status:void 0,slug:D&&"slug"in D?D.slug:void 0}},[g,e,t]),m=g&&f?.postId===t&&f.postType===e?f:null,x=(0,eo.useMemo)(()=>m?.styles.length?m.styles:r?.styles??MK,[m,r]);(0,eo.useEffect)(()=>{if(!g)return;let T=new AbortController;return(0,sV.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:T.signal}).then(D=>{T.signal.aborted||h(D)}).catch(()=>{T.signal.aborted||h({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>T.abort()},[t,e,g,b,w]);let y=(0,eo.useRef)(null),S=(0,Tc.useSelect)(T=>{if(r?.block==null||y.current===r)return null;let D=T(Th.store);return D.getCurrentPostType()!==e||String(D.getCurrentPostId())!==t?null:T(D_.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:v}=(0,Tc.useDispatch)(D_.store),[_,C]=(0,eo.useState)([]),E=(0,eo.useRef)(void 0);(0,eo.useLayoutEffect)(()=>{if(C([]),!i||!p||!m&&!r){E.current?.dispose(),E.current=void 0;return}E.current?.matches(i,x)||(E.current?.dispose(),E.current=C_(i,x)),E.current?.render(m?.layout,!1,m?.imageFields?{fields:m.imageFields,mount:C}:void 0)},[i,r,m,p,x]);let P=(0,eo.useRef)(null),O=(0,eo.useRef)(null),N=(0,Eh.useRefEffect)(T=>()=>{E.current?.dispose(),E.current=void 0;let M=Array.from(T.querySelectorAll(".is-root-container > [data-block]")).findIndex(H=>H.matches(".is-selected, .has-child-selected"));O.current=M<0?null:M},[]),A=(0,Eh.useRefEffect)(T=>{if(!(!m&&!r))return gh(T,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',D=>{let M=p?mh(D,m?.layout,x):void 0,H=O.current??r?.block??null;P.current=H;let Z=H===null?void 0:iV(D,H);return()=>{Z?.(),M?.()}})},[p,r,m,x]),U=(0,Eh.useRefEffect)(T=>{let D=P.current;if(D!=null)return P.current=null,iV(T,D);if(r?.block==null||y.current===r)return;let M=()=>{y.current=r};return cV(T,()=>m&&S?T.querySelector('[data-block="'+S+'"]'):null,H=>{H.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),M(),S&&v(S,null)},M)},[r,m,S,v]);return{page:r,site:m,pageStyles:x,images:_,body:i,setBody:s,deck:l===r,styleRef:N,focusRef:U,revisionsRef:A,styled:p,setStyled:u}}function dV({page:e,site:t,pageStyles:o,styled:n,setStyled:r,body:i,deck:s,canvas:l,children:d}){function p(){if(Dn()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Ns()??"/")}}return(0,xo.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,kh.__)("Page editing","spacepress-admin"),children:[e?(0,xo.jsx)(at,{variant:"minimal",tone:"neutral",icon:Hl,label:(0,kh.__)("Back to page","spacepress-admin"),onClick:p}):d,i&&(0,xo.jsx)(G3,{...l}),t?.layout||o.length?(0,xo.jsx)(at,{variant:"minimal",tone:"neutral",icon:Ss,label:(0,kh.__)("Use page styles","spacepress-admin"),"aria-pressed":n,onClick:()=>r(!n)}):null,e&&i&&(0,xo.jsx)(j3,{body:i,deck:s,initial:e.block,design:l.mode==="design"},e.postId),l.mode==="design"&&(0,xo.jsxs)(xo.Fragment,{children:[i&&(0,xo.jsx)(Z3,{layout:t?.layout,styles:o}),(0,xo.jsx)(H3,{})]}),t?.canCopyPage&&(0,xo.jsx)(nV,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,xo.jsx)(eV,{postId:t.postId,current:t.versionId},t.postId),e?.history&&(0,xo.jsx)(Th.PostLastRevision,{})]})}var eo,sV,Th,D_,Tc,aV,Eh,kh,xo,MK,pV=a(()=>{"use strict";eo=c(I(),1),sV=c(Lc(),1);hh();B3();U3();I_();J3();tV();rV();kt();rt();Th=c(Fi(),1),D_=c(vc(),1),Tc=c(Be(),1),aV=c(Yt(),1),Eh=c(hs(),1),kh=c(We(),1);Bo();Wr();Xd();xo=c(R(),1);MK=[]});var uV=a(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='bd8686de8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","bd8686de8c"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as AK,privateApis as DK}from"@wordpress/route";import{unlock as OK,useRouter as NK}from"@spacepress-admin/admin-toolkit";function fV(e,t,o){let n=AK(),r=NK(),i=LK(),s=(0,zi.useRef)(t?null:e??null);(0,zi.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,zi.useCallback)(u=>{n({to:o(u.postType,u.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,zi.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var zi,LK,mV=a(()=>{"use strict";zi=c(I(),1),{useCanGoBack:LK}=OK(DK)});var hV=Ye((oDe,gV)=>{"use strict";gV.exports=window.wp.preferences});function VK(){let e=(0,xV.useSelect)(t=>t(yV.store).get("core","showIconLabels"),[]);(0,bV.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var bV,xV,yV,wV,vV=a(()=>{"use strict";bV=c(I(),1),xV=c(Be(),1),yV=c(hV(),1);wV=VK});import{useNavigate as FK}from"@wordpress/route";function RV(e,t,o){let n=FK(),r=(0,Ph.useRef)(null),i=(0,_V.useSelect)(s=>{let l=s(SV.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,Ph.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var Ph,_V,SV,CV=a(()=>{"use strict";Ph=c(I(),1),_V=c(Be(),1),SV=c(Yt(),1)});import{useNavigate as HK,useLinkProps as BK}from"@wordpress/route";import{unlock as zK,SiteIconBackButton as jK}from"@spacepress-admin/admin-toolkit";function EV(){let{permalink:e,label:t}=(0,ip.useSelect)(n=>{let r=n(Kr.store),i=r.getCurrentPostType(),s=i?n(kV.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,bt.jsx)(Kr.PluginMoreMenuItem,{icon:bv,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,Pc.__)("View post","spacepress-admin")}):null}function qK({to:e}){let t=rh(),o=(0,ji.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,hn.useEffect)(()=>{if(t)return p_(!0),()=>p_(!1)},[t]),t?.compact?(0,bt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,Pc.__)("Dashboard","spacepress-admin"),children:[(0,bt.jsx)(at,{variant:"minimal",tone:"neutral",icon:Hl,label:(0,Pc.__)("Go back","spacepress-admin"),onClick:()=>Jd("admin")}),(0,bt.jsx)(Kr.PluginMoreMenuItem,{icon:md,onClick:()=>Jd("palette"),children:(0,Pc.__)("Search","spacepress-admin")}),o&&(0,bt.jsx)(EV,{})]}):(0,bt.jsxs)(bt.Fragment,{children:[!t&&(0,bt.jsx)(jK,{to:e}),o&&(0,bt.jsx)(EV,{})]})}function YK(e,t,o){return e==="wp_template_part"?t.endsWith("//header")?"/design/navigation/list":"/":e==="wp_navigation"?"/design/navigation/list":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function KK({settings:e,postType:t,postId:o,templateId:n,isPreview:r=!1,editLink:i,entityEditorPath:s}){let l=i??s(t,o);wV(),RV(t,o,s);let d=HK(),p=(0,hn.useRef)(),u=(0,ji.useRefEffect)(Z=>{Z.inert=!0;function B(){i!==null&&d({to:l})}return Z.parentElement?.addEventListener("click",B),()=>{Z.parentElement?.removeEventListener("click",B),Z.inert=!1}},[d,l,i]),{page:f,site:h,pageStyles:g,images:b,body:w,setBody:m,deck:x,styleRef:y,focusRef:S,revisionsRef:v,styled:_,setStyled:C}=lV(t,o,r),E=W3(w,t,o,r),P=(0,ji.useMergeRefs)([y,S,r?u:null,p,m]),O=(0,hn.useRef)(null),N=BK({to:l}),A=(0,ji.usePrevious)(r)??r;(0,hn.useEffect)(()=>{r!==A&&(r?O.current?.focus():p.current?.focus())},[r,A]);let U=fV({postType:t,postId:o},r,s),T=!!(t&&o&&!r&&t!=="wp_template"),D=(0,ip.useSelect)(Z=>T&&Z(Kr.store).getRenderingMode()==="template-locked",[T]),{setRenderingMode:M}=(0,ip.useDispatch)(Kr.store);(0,hn.useLayoutEffect)(()=>{D&&M("post-only")},[D,M]);let H=(0,hn.useMemo)(()=>({...e,...U,...T&&{supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only"},templateLock:E.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:E.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:E.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:r||E.mode==="interact"}),[e,r,T,U,E.mode]);return!t||!o?null:(0,bt.jsxs)("div",{ref:v,className:"spacepress-admin-site-editor",children:[(0,bt.jsxs)(UK,{postType:t,postId:o,templateId:T?void 0:n,settings:H,styles:e.styles,forceDisableBlockTools:r,contentRef:P,iframeProps:{tabIndex:r?-1:0},children:[!r&&(0,bt.jsx)(GK,{children:(0,bt.jsx)(dV,{canvas:E,page:f,site:h,pageStyles:g,body:w,deck:x,styled:_,setStyled:C,children:(0,bt.jsx)(qK,{to:YK(t,o,l)})})}),h&&b.map((Z,B)=>(0,bt.jsx)(D3,{postId:o,postType:t,slot:Z,interact:E.mode==="interact"},o+":"+B)),(0,bt.jsx)($K,{})]}),E.mode==="interact"&&(0,bt.jsx)($3,{body:w,exit:E.exit}),(0,bt.jsx)(WK,{isActive:!r}),r&&i!==null&&(0,bt.jsx)("a",{...N,className:Y("spacepress-admin-site-editor__hyperlink",N.className),"aria-label":(0,Pc.__)("Edit","spacepress-admin"),ref:O})]})}var hn,kV,ip,Kr,Pc,ji,bt,UK,WK,GK,$K,XK,TV,PV=a(()=>{"use strict";xe();kt();rt();u_();hn=c(I(),1),kV=c(Yt(),1),ip=c(Be(),1),Kr=c(Fi(),1),Pc=c(We(),1),ji=c(hs(),1);uh();T3();I3();O3();pV();I_();uV();mV();vV();CV();bt=c(R(),1),{Editor:UK,FullscreenMode:WK,BackButton:GK,PreferencesModal:$K}=zK(Kr.privateApis);XK=(0,hn.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,bt.jsx)(KK,{...r,entityEditorPath:o})}return{default:t(e(n))}}),TV=XK});function sp({children:e}){return(0,IV.jsx)(bo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var IV,O_=a(()=>{"use strict";Ii();IV=c(R(),1)});import{unlock as ZK}from"@spacepress-admin/admin-toolkit";function QK({settings:e,template:t,postType:o,postId:n}){let r=(0,Ih.useRef)(null);return(0,Xr.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Xr.jsx)(xr.BlockContextProvider,{value:{postId:n,postType:o},children:(0,Xr.jsx)(JK,{value:t,settings:e,children:(0,Xr.jsx)(xr.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Xr.jsxs)(MV.Disabled,{children:[(0,Xr.jsx)(xr.__unstableEditorStyles,{styles:e.styles}),(0,Xr.jsx)(xr.BlockList,{renderAppender:!1})]})})})})})}var Ih,MV,xr,Xr,JK,eX,AV,DV=a(()=>{"use strict";Ih=c(I(),1),MV=c(Tt(),1),xr=c(vc(),1);uh();Xr=c(R(),1),{ExperimentalBlockEditorProvider:JK}=ZK(xr.privateApis);eX=(0,Ih.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(QK))}}),AV=eX});function N_({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,NV.jsx)("iframe",{src:t.toString(),title:(0,OV.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var OV,NV,LV=a(()=>{"use strict";OV=c(We(),1),NV=c(R(),1)});var FV=Ye((PDe,VV)=>{"use strict";VV.exports=window.wp.blockSerializationDefaultParser});function tX(e){let t=(0,Zr.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,Zr.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,Zr.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,Zr.createBlock)("core/html",{content:e})]}function HV(e,t,o){if(!lp(e))return;let n=(0,Mh.select)(L_.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,Zr.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?tX(s.originalContent):[s]);(0,Mh.dispatch)(L_.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Zr,L_,Mh,BV=a(()=>{"use strict";Zr=c(_h(),1),L_=c(Yt(),1),Mh=c(Be(),1);zh()});import{unlock as oX}from"@spacepress-admin/admin-toolkit";function*jV(e){for(let t of e)yield t,t.innerBlocks&&(yield*jV(t.innerBlocks))}function Ah(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function nX(e){if(e&&typeof e=="object"&&"styles_post_id"in e)return typeof e.styles_post_id=="string"?e.styles_post_id:void 0}function V_(e){return e?UV((0,F_.parse)(e)):void 0}async function UV(e){let t=[];for(let o of jV(e))if(o.blockName==="core/template-part"&&o.attrs){let n=o.attrs.theme,r=o.attrs.slug;typeof n=="string"&&typeof r=="string"&&t.push((0,Ht.resolveSelect)(Bt.store).getEntityRecord("postType","wp_template_part",`${n}//${r}`).then(i=>V_(Ah(i))))}else if(o.blockName==="core/navigation"){t.push((0,Ht.resolveSelect)(Bt.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ht.resolveSelect)(Bt.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ht.resolveSelect)(Bt.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let n=o.attrs?.ref;typeof n=="string"||typeof n=="number"?t.push((0,Ht.resolveSelect)(Bt.store).getEntityRecord("postType","wp_navigation",n,{context:"edit"}).then(r=>V_(Ah(r)))):t.push(oX((0,Ht.resolveSelect)(Bt.store)).getNavigationFallbackId().then(r=>(0,Ht.resolveSelect)(Bt.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>V_(Ah(i)))))}else o.blockName==="core/page-list"&&t.push((0,Ht.resolveSelect)(Bt.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function zV(e){if(e)return Promise.allSettled([(0,Ht.resolveSelect)(Bt.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ht.resolveSelect)(Bt.store).getEntityRecord("root","globalStyles",e)])}async function rX(e){let t=[];if("postId"in e){if(!(await(0,Ht.resolveSelect)(Bt.store).getCurrentTheme())?.is_block_theme)return null;e.postType&&e.postId&&t.push({postType:e.postType,postId:e.postId})}else{let[o,n,r]=await Promise.all([(0,Ht.resolveSelect)(Bt.store).getCurrentTheme(),(0,Ht.resolveSelect)(Bt.store).canUser("update",{kind:"root",name:"site"}),(0,Ht.resolveSelect)(Bt.store).getDefaultTemplateId({slug:"front-page"})]);if(!o?.is_block_theme||!n)return null;r&&t.push({postType:"wp_template",postId:r})}return t}async function ap(e){if(!e||"url"in e)return;try{let{editorPost:o,loadEditorAssets:n}=await import("@spacepress-admin/lazy-editor");await n("postType"in e?o(e.postType,e.postId):void 0)}catch(o){throw new Ic("Could not load editor assets",{cause:o})}let t;if("getTemplate"in e)e.postType&&e.postId?t=[{postType:e.postType,postId:e.postId}]:t=[];else{let o=await rX(e);if(o===null)return;t=o}await Promise.allSettled([...t.map(async({postType:o,postId:n})=>(0,Ht.resolveSelect)(Bt.store).getEntityRecord("postType",o,n).then(r=>{let i=Ah(r),s=i?(0,F_.parse)(i):[];return i&&s.some(l=>!l.blockName&&l.innerHTML.trim())&&HV(o,n,i),Promise.all([UV(s),zV(nX(r))])})),(0,Ht.resolveSelect)(Bt.store).canUser("update",{kind:"root",name:"site"}),(0,Ht.resolveSelect)(Bt.store).__experimentalGetCurrentGlobalStylesId().then(zV),(0,Ht.resolveSelect)(Bt.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ht,Bt,F_,Ic,H_=a(()=>{"use strict";Ht=c(Be(),1),Bt=c(Yt(),1),F_=c(FV(),1);BV();Ic=class extends Error{}});var $V={};yt($V,{default:()=>GV});import{privateApis as iX}from"@wordpress/route";import{unlock as j_}from"@spacepress-admin/admin-toolkit";function aX(e){let t="postType"in e?e.postType:void 0,o="postId"in e?e.postId:void 0,n=(0,B_.useSelect)(l=>{if(t||o)return null;let{getHomePage:d}=j_(l(z_.store));return d()},[t,o]),r=t||n?.postType,i=o||n?.postId,s=(0,B_.useSelect)(l=>{if(!(!r||!i))return r==="wp_template"?i:j_(l(z_.store)).getTemplateId(r,i)},[r,i]);return(0,Ui.jsx)(TV,{postType:r,postId:i,templateId:s,isPreview:e.isPreview,editLink:e.editLink})}function cX(e){return"url"in e?(0,Ui.jsx)(N_,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Ui.jsx)(AV,{template:e.template,postType:e.postType,postId:e.postId}):(0,Ui.jsx)(aX,{...e})}function GV({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=sX({from:e})??{},[n,r]=(0,cp.useState)(),[i,s]=(0,cp.useState)({isLoaded:!1,template:[]});if((0,cp.useEffect)(()=>{let u=!1;return t&&lX(t,o).then(f=>{u||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof Ic){u||r(f);return}u||s({isLoaded:!0,template:void 0})}),()=>{u=!0}},[t,o]),n)throw n;let{component:l,...d}=t??{},p=l??cX;return i.isLoaded?(0,Ui.jsx)(p,{...d,template:i.template??[]}):(0,Ui.jsx)(sp,{children:(0,Ui.jsx)(WV.ProgressBar,{})})}var B_,z_,cp,WV,Ui,sX,lX,qV=a(()=>{"use strict";B_=c(Be(),1),z_=c(Yt(),1),cp=c(we(),1),WV=c(Tt(),1);PV();O_();DV();LV();H_();Ui=c(R(),1),{useLoaderData:sX}=j_(iX);lX=async(e,t)=>{try{await(t??ap(e))}catch(n){if(!t||!(n instanceof Ic))throw n;await ap(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var uF=c(eS(),1),fF=c(Lc(),1);var iS=c(Yt(),1),sS=c(Be(),1),aS=c(Bh(),1);zh();var cS=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,sS.select)(iS.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&lp(p));return t(l?{...e,path:(0,aS.addQueryArgs)(o,{_embed:"author"})}:e)};var Lh=c(I(),1),Uo=c(Be(),1),T7e=c(Ys(),1);import{privateApis as FX}from"@wordpress/route";import{unlock as HX}from"@spacepress-admin/admin-toolkit";var X_=c(I(),1),nF=c(Ys(),1);xe();var rF=c(We(),1),q_=c(Be(),1),Y_=c(Yt(),1);import{privateApis as SX}from"@wordpress/route";import{Page as RX,useColorPreference as CX,unlock as EX}from"@spacepress-admin/admin-toolkit";xe();var xt=c(I(),1);kt();var Dh=c(Ys(),1);rt();var yr=c(Tt(),1),KV=c(Yt(),1),Mc=c(We(),1),Oh=c(hs(),1),XV=c(Ig(),1),Fn=c(Be(),1),Nh=c(Mg(),1),ZV=c(g0(),1);import{NavigableRegion as dX,useColorPreference as pX,Page as uX,unlock as fX,EntityValidityProvider as mX,formatDocumentTitle as YV,useRouterState as W_,useSiteName as gX}from"@spacepress-admin/admin-toolkit";import{speak as hX}from"@wordpress/a11y";import{privateApis as bX}from"@wordpress/route";var Vs=c(I(),1);Ii();var Li=c(We(),1),c_=c(Be(),1);rt();Bo();xe();kt();var q8=c(Tt(),1);rt();var V8=c(I(),1),F8=c(Tt(),1),H8=c(R(),1);import{privateApis as Uq}from"@wordpress/route";import{unlock as Wq}from"@spacepress-admin/admin-toolkit";var{createLink:Gq}=Wq(Uq);function $q(e,t){return(0,H8.jsx)(F8.__experimentalItem,{as:"a",ref:t,...e})}var qq=(0,V8.forwardRef)($q),Yq=Gq(qq),Wg=Yq;var W8=c(I(),1);kt();Ii();var $g=c(Tt(),1),G8=c(We(),1);rt();kt();var B8=c(R(),1);function H0({badge:e}){return e==null||e===""?null:(0,B8.jsx)(W1,{children:String(e)})}var $8=c(se(),1);rt();var Gg={home:Wa,dashboard:Wa,page:Ga,pages:Ga,post:Ja,verse:Ja,book:Ya,docs:Ya,postContent:Ya,postList:ig,list:ig,listView:Um,table:bd,database:bd,grid:Ua,image:vs,media:vs,brush:Dr,calendar:Gw,design:Dr,settings:Lr,cog:Lr,gear:Lr,clock:mg,location:Gm,star:dg,person:og,mail:Im,people:Ri,pin:Bv,users:Ri,plugins:qa,postAuthor:og,comment:Or,comments:Or,commentContent:Or,envelope:Im,store:_s,commerce:_s,cart:_s,products:_s,globe:Nr,globals:Nr,shield:Ka,starEmpty:dg,identity:Ka,lock:Dv,mapMarker:Gm,key:Tv,tool:Ci,tools:Ci,chartBar:Si,analytics:Si,layout:Iv,box:Uw,archive:Fl,bell:jl,tag:o1,time:mg,category:mm,code:km,file:Dm,wordpress:Rd,styles:Ss,navigation:ad,payment:$a,paragraph:Xm,"admin-home":Wa,"admin-page":Ga,"admin-post":Ja,"admin-media":vs,"admin-comments":Or,"admin-appearance":Dr,"admin-plugins":qa,"admin-users":Ri,"admin-tools":Ci,"admin-settings":Lr,"admin-generic":Lr,"admin-site":Nr,"admin-site-alt3":Nr,"admin-network":Nr,"admin-customizer":Ss,"admin-links":ad,"book-alt":Ya,"chart-bar":Si,"chart-area":Si,"chart-line":Si,"chart-pie":Si,"editor-code":km,"editor-table":bd,"grid-view":Ua,"list-view":Um,"media-document":Dm,"media-archive":Fl,"shield-alt":Ka,"wordpress-alt":Rd,groups:Ri,networking:Nr,"products-alt":_s,money:$a,"money-alt":$a,art:Dr,category_icon:mm};function z8(e){let t=e.trim();if(t){if(Object.hasOwn(Gg,t))return Gg[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Gg,o))return Gg[o]}}}var Kq={dashboard:Wa,settings:Lr,"settings-general":Lr,"settings-users":Ri,"settings-reading":Xm,"settings-discussion":Or,"settings-plugins":qa,"settings-tools":Ci,"settings-deployments":Fl,"settings-experiments":Ci,design:Dr,"design-styles":Ss,"design-navigation":ad,page:Ga,post:Ja,plugins:qa,attachment:vs,media:vs,comment:Or,comments:Or,globals:Nr,tools:Ci,users:Ri,"users-identity":Ka,classic:Rd,finance:$a};function j8(e){for(let[t,o]of Object.entries(Kq))e(t,{icon:o})}var lr=c(R(),1);function U8(e){return(0,W8.isValidElement)(e)&&(e.type===$8.SVG||e.type==="svg")}function B0(e){if(U8(e))return(0,lr.jsx)(et,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,lr.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=z8(e);if(U8(t))return(0,lr.jsx)(et,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,lr.jsx)($g.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}function qg(){return(0,lr.jsx)(et,{icon:(0,G8.isRTL)()?ev:nv})}function Mi({icon:e,badge:t,trailing:o,children:n}){return(0,lr.jsxs)(bo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[B0(e),(0,lr.jsx)($g.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,lr.jsx)(H0,{badge:t}),o]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var cc=c(R(),1);function Gd({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,cc.jsx)(Mi,{icon:t,badge:n,children:o});return s?(0,cc.jsxs)(q8.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:Y("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,cc.jsx)(et,{icon:Hw,size:20})]}):(0,cc.jsx)(Wg,{to:r,className:Y("spacepress-admin-sidebar-navigation-item",e),children:l})}xe();var Y8=c(Tt(),1);var Yg=c(R(),1);function z0({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,Yg.jsx)(Y8.__experimentalItem,{className:Y("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Yg.jsx)(Mi,{icon:o,badge:r,trailing:(0,Yg.jsx)(qg,{}),children:n})})}xe();var K8=c(I(),1);kt();var lc=c(Tt(),1);rt();var X8=c(hs(),1),Z8=c(Be(),1);Bo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var jr=c(R(),1),Xq=.2;function j0({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let l=(0,Z8.useSelect)(u=>u(Re).getMenuItems(),[]),d=(0,K8.useMemo)(()=>l.filter(u=>u.parent===t),[l,t]),p=(0,X8.useReducedMotion)();return(0,jr.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,jr.jsx)(lc.__experimentalItem,{className:Y("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,jr.jsx)(Mi,{icon:o,badge:r,trailing:(0,jr.jsx)(et,{icon:Zw,className:Y("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:n})}),(0,jr.jsx)(lc.__unstableAnimatePresence,{initial:!1,children:i&&(0,jr.jsx)(lc.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:Xq,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,jr.jsx)(Gd,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var Kg=c(R(),1);function U0({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){return(0,Kg.jsx)(Wg,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Kg.jsx)(Mi,{icon:o,badge:r,trailing:(0,Kg.jsx)(qg,{}),children:n})})}kt();Ii();var dc=c(Tt(),1),Xg=c(We(),1);rt();var Q8=c(hs(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Ai=c(R(),1);import{useNavigate as Zq}from"@wordpress/route";var Jq=.3,J8=e=>({x:e==="forward"?100:-100,opacity:0}),Qq={initial:J8,animate:{x:0,opacity:1},exit:J8};function W0({isRoot:e,title:t,content:o,animationDirection:n,backMenuItem:r,navigationKey:i,onNavigate:s}){let l=(0,Xg.isRTL)()?ql:$l,d=(0,Q8.useReducedMotion)(),p=Zq(),u=async f=>{f.preventDefault(),await p({to:r?.to??""}),s({id:r?.id,direction:"backward"})};return(0,Ai.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Ai.jsx)(dc.__unstableAnimatePresence,{initial:!1,children:(0,Ai.jsxs)(dc.__unstableMotion.div,{custom:n,variants:Qq,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:d?0:Jq,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Ai.jsxs)(bo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Ai.jsx)(at,{icon:l,onClick:u,label:(0,Xg.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Ai.jsx)(dc.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),o]},i)})})}kt();Ii();var eL=c(Tt(),1);rt();var $d=c(We(),1),tL=c(we(),1),oL=c(Be(),1),nL=c(Yt(),1);Bo();import{Link as eY}from"@wordpress/route";import{unlock as tY}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Wt=c(R(),1),{Menu:Os}=tY(eL.privateApis);function oY(){let{currentUser:e,logoutUrl:t}=(0,oL.useSelect)(i=>{let{getCurrentUser:s}=i(nL.store),{getDashboardContext:l}=i(Re);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,tL.useState)();return(0,Wt.jsx)(Ds.Provider,{delay:0,children:(0,Wt.jsxs)(Ds.Root,{children:[(0,Wt.jsxs)(Os,{onOpenChange:()=>{},children:[(0,Wt.jsx)(Os.TriggerButton,{render:(0,Wt.jsx)(Ds.Trigger,{"aria-label":(0,$d.__)("Account","spacepress-admin"),render:(0,Wt.jsx)(Mn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,Wt.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Wt.jsx)(et,{size:22,icon:dv})})}),(0,Wt.jsxs)(Os.Popover,{children:[(0,Wt.jsx)(Os.Item,{render:(0,Wt.jsx)(eY,{to:"/profile"}),children:(0,Wt.jsx)(Os.ItemLabel,{children:(0,$d.__)("Profile","spacepress-admin")})}),(0,Wt.jsx)(Os.Item,{render:(0,Wt.jsx)("a",{href:t}),children:(0,Wt.jsx)(Os.ItemLabel,{children:(0,$d.__)("Log out","spacepress-admin")})})]})]}),(0,Wt.jsx)(Ds.Popup,{children:(0,$d.__)("Account","spacepress-admin")})]})})}var rL=oY;xe();kt();var Jg=c(Be(),1),Oi=c(We(),1),IL=c(Yt(),1),ML=c(sL(),1);rt();var fc=c(cL(),1),AL=c(Ig(),1),n_=c(Bh(),1);Xd();import{SiteIconLink as gY}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var dr=c(R(),1),hY={displayShortcut:fc.displayShortcut.primary("k"),ariaKeyShortcut:fc.rawShortcut.primary("k"),label:fc.shortcutAriaLabel.primary("k")};function bY(){let{homeUrl:e,siteTitle:t}=(0,Jg.useSelect)(l=>{let{getEntityRecord:d}=l(IL.store),p=d("root","__unstableBase");return{homeUrl:p?.home,siteTitle:!p?.name&&p?.url?(0,n_.filterURLForDisplay)(p?.url):p?.name}},[]),{open:o}=(0,Jg.useDispatch)(AL.store),n=(0,Oi.__)("Open command palette","spacepress-admin"),r=Ns(),i,s;return r?r==="/"?(i={href:t_(e,r),"aria-label":(0,Oi.__)("Back to site","spacepress-admin")},s=(0,Oi.__)("\u2190 Back to site","spacepress-admin")):(i={href:t_(e,r),"aria-label":(0,Oi.sprintf)((0,Oi.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,n_.filterURLForDisplay)(e):"/"),(0,dr.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,dr.jsx)(gY,{to:"/","aria-label":(0,Oi.__)("Go to the Dashboard","spacepress-admin")}),(0,dr.jsx)(kd,{...i,className:Y("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,dr.jsxs)("span",{children:[(0,dr.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,ML.decodeEntities)(t)}),(0,dr.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,dr.jsx)(Fr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,dr.jsx)(at,{variant:"minimal",tone:"neutral",icon:md,onClick:()=>o(),size:"compact",label:n,shortcut:hY})})]})}var DL=bY;var Zd=c(I(),1),LL=c(Be(),1);Bo();import{useMatches as yY}from"@spacepress-admin/admin-toolkit";var OL=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},xY=(e,t,o)=>{if(!o||o===e)return!1;let n=OL(o);return t.startsWith(n)&&(t[n.length]==="/"||n==="/")},Qg=(e,t)=>{let o=t.find(s=>s.to===e);if(o)return o;let n=OL(e),r=null,i=0;for(let s of t)s.to&&xY(e,n,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},mc=(e,t)=>e?t.find(o=>o.id===e):void 0,r_=(e,t)=>{let o=mc(mc(e,t)?.parent,t);if(o)return o.parent_type==="drilldown"?o.id:r_(o.id,t)},NL=(e,t)=>{let o=mc(mc(e,t)?.parent,t);return o?.parent_type==="dropdown"?o.id:void 0},i_=(e,t)=>{let o=mc(e,t);if(o)return o.parent_type==="submenu"?o.id:i_(mc(o.parent,t)?.id,t)};var wY=(e,t)=>{if(e)return e.parent_type==="drilldown"?r_(e.id,t):i_(e.id,t)},s_=(e,t)=>{let o=Qg(e,t);return[wY(o,t),NL(o?.id,t)]};function VL(){let e=yY(),t=(0,LL.useSelect)(l=>l(Re).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",[n,r]=(0,Zd.useState)(()=>s_(o,t)[0]),[i,s]=(0,Zd.useState)(()=>s_(o,t)[1]);return(0,Zd.useEffect)(()=>{let[l,d]=s_(o,t);r(l),s(d)},[o,t]),[n,r,i,s]}kt();var HL=c(Tt(),1);rt();var Ni=c(We(),1);import{Link as vY}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var On=c(R(),1),_Y={info:Ev,warning:qw,star:Qv,bell:jl},FL={primary:"solid",secondary:"outline",link:"minimal"},SY={info:(0,Ni.__)("Information","spacepress-admin"),warning:(0,Ni.__)("Warning","spacepress-admin"),urgent:(0,Ni.__)("Urgent","spacepress-admin"),error:(0,Ni.__)("Error","spacepress-admin")},RY={info:"info",warning:"warning",urgent:"error",error:"error"};function BL({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?_Y[e.icon]:void 0,o=e.action?.style&&FL[e.action.style]?FL[e.action.style]:"outline";return(0,On.jsx)(HL.Notice,{status:RY[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,On.jsxs)(Fr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,On.jsx)(et,{icon:t,size:24,"aria-label":(0,Ni.sprintf)((0,Ni.__)("%s notification","spacepress-admin"),SY[e.severity]||e.severity)}),(0,On.jsxs)(Fr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,On.jsxs)(Fr,{direction:"column",children:[(0,On.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,On.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,On.jsx)(Mn,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,On.jsx)(vY,{to:e.action.url}),children:e.action.text})]})]})})}var zL=c(I(),1);Ii();var eh=c(We(),1),th=c(Tt(),1),Ls=c(R(),1);import{Page as CY}from"@spacepress-admin/admin-toolkit";var Gr=class extends zL.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,Ls.jsx)(CY,{title:(0,eh.__)("Something went wrong","spacepress-admin"),children:(0,Ls.jsxs)(bo,{direction:"column",gap:4,align:"flex-start",children:[(0,Ls.jsx)("div",{style:{width:"100%"},children:(0,Ls.jsx)(th.Notice,{status:"error",isDismissible:!1,children:(0,eh.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Ls.jsx)(th.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,eh.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var oh=c(I(),1);kt();var jL=c(Be(),1),nh=c(We(),1),UL=c(Tt(),1);Bo();var At=c(R(),1);import{Link as EY,useNavigate as kY}from"@wordpress/route";import{unlock as TY}from"@spacepress-admin/admin-toolkit";var{Menu:pn}=TY(UL.privateApis);function WL(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function GL(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!WL(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function PY(e){if(!(e.callback||!e.to))return WL(e)?(0,At.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,At.jsx)(EY,{to:e.to})}function IY(e,t){return(0,At.jsx)(pn.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:GL(e,t),children:e.label?(0,At.jsx)(pn.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function MY(e,t){return(0,At.jsxs)(oh.default.Fragment,{children:[(0,At.jsx)(pn.Separator,{}),(0,At.jsxs)(pn.Group,{children:[e.label&&(0,At.jsx)(pn.GroupLabel,{children:e.label}),a_(e.children,t)]})]},`group-${e.id}`)}function AY(e,t){return(0,At.jsxs)(pn,{children:[(0,At.jsx)(pn.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,At.jsx)(pn.ItemLabel,{children:e.label})}),(0,At.jsx)(pn.Popover,{children:a_(e.children,t)})]},`submenu-${e.id}`)}function a_(e,t){return!e||e.length===0?[]:e.map(o=>{let{children:n}=o;return n&&n.length>0?o.parent_type==="dropdown"?MY({...o,children:n},t):AY({...o,children:n},t):IY(o,t)})}function DY({icon:e,item:t}){let[o,n]=(0,oh.useState)(!1),r=GL(t),i=s=>{let l=r(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)})};return(0,At.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,nh.sprintf)((0,nh.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:PY(t)})}function OY({parent:e,icon:t,label:o}){let n=(0,jL.useSelect)(s=>s(Re).getMetaMenuItems(e),[e]),r=n.length,i=kY();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,At.jsx)(DY,{icon:t,item:n[0]}):(0,At.jsxs)(pn,{children:[(0,At.jsx)(pn.TriggerButton,{render:(0,At.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,At.jsx)(pn.Popover,{className:"spacepress-admin-site-hub_help-menu",children:a_(n,i)})]})}var $L=OY;var St=c(R(),1),qL=["home","content","commerce","data","site","extensions"],YL={content:(0,Li.__)("Content","spacepress-admin"),commerce:(0,Li.__)("Commerce","spacepress-admin"),data:(0,Li.__)("Data","spacepress-admin"),site:(0,Li.__)("Manage","spacepress-admin"),extensions:(0,Li.__)("Extensions","spacepress-admin"),system:(0,Li.__)("System","spacepress-admin")};function NY(e,t){return t||(e in YL?YL[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function LY(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:NY(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!qL.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...qL,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function VY(){let e=(0,c_.useSelect)(m=>m(Re).getCurrentNudge(),[]),[t,o]=(0,Vs.useState)(),[n,r,i,s]=VL(),l=(0,c_.useSelect)(m=>m(Re).getMenuItems(),[]),d=(0,Vs.useMemo)(()=>l.find(m=>m.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",u=({id:m,direction:x})=>{o(x),r(m)},f=m=>{s(i===m?void 0:m)},h=(0,Vs.useMemo)(()=>l.filter(m=>m.parent===n),[l,n]),g=(0,Vs.useMemo)(()=>d?.parent!==void 0?l.find(({id:m})=>m===d.parent):l[0],[d,l]),b=m=>m.parent_type==="dropdown"?(0,St.jsx)(j0,{id:m.id,className:"spacepress-admin-sidebar-navigation-item",icon:m.icon,badge:m.badge,isExpanded:i===m.id,onToggle:()=>f(m.id),children:m.label},m.id):m.parent_type==="drilldown"?(0,St.jsx)(z0,{id:m.id,icon:m.icon,badge:m.badge,onNavigate:u,children:m.label},m.id):m.parent_type==="submenu"?(0,St.jsx)(U0,{id:m.id,to:m.to,icon:m.icon,badge:m.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:m.label},m.id):(0,St.jsx)(Gd,{to:m.to,icon:m.icon,badge:m.badge,children:m.label},m.id),w=(0,Vs.useMemo)(()=>d?null:LY(h),[d,h]);return(0,St.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,St.jsx)(DL,{}),(0,St.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,St.jsx)(W0,{isRoot:!d,title:d?d.label:"",backMenuItem:g,animationDirection:t,navigationKey:p,onNavigate:u,content:w?(0,St.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(m=>(0,St.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":m.key,children:[m.label&&(0,St.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:m.label}),(0,St.jsx)("div",{role:"list",children:m.items.map(b)})]},m.key))}):(0,St.jsx)("div",{role:"list",children:h.map(b)})})}),e&&(0,St.jsx)(Gr,{children:(0,St.jsx)(BL,{nudge:e})}),(0,St.jsx)(bo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,St.jsxs)(bo,{direction:"row",align:"center",justify:"space-between",children:[(0,St.jsx)(rL,{}),(0,St.jsx)(bo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,St.jsx)($L,{parent:"wp-logo",icon:od,label:(0,Li.__)("Help","spacepress-admin")})})]})})]})}var l_=VY;var Fs=c(Ig(),1),Hs=c(we(),1),gc=c(We(),1);u_();var ih=c(Be(),1);import{useNavigate as HY}from"@wordpress/route";Bo();function BY(){let e=HY(),t=(0,ih.useSelect)(n=>n(Re).getMenuItems(),[]);return{commands:(0,Hs.useMemo)(()=>{let n=new Map,r=new Map;for(let l of t)n.has(l.id)||n.set(l.id,l),l.parent&&!l.parent_type&&!r.has(l.parent)&&r.set(l.parent,l);let i=l=>{let d=l.parent?n.get(l.parent):void 0;return d?i(d).concat([l.label]):[l.label]},s=" "+(0,gc._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(l=>!l.parent_type||r.has(l.id)).map(l=>({name:`spacepress-admin/navigate-${l.id}`,label:(0,gc.sprintf)((0,gc.__)("Go to %s","spacepress-admin"),i(l).join(s)),icon:B0(l.icon)??void 0,callback:({close:d})=>{let p=l.parent_type?r.get(l.id):void 0,u=p?p.to:l.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function ZL(){return(0,Fs.useCommandLoader)({name:"spacepress-admin/navigate",hook:BY}),null}function JL(){let e=(0,ih.useRegistry)(),t=rh(),o=(0,Hs.useRef)(!1);(0,Hs.useLayoutEffect)(()=>XL(()=>{o.current=!0,e.dispatch(Fs.store).open()}),[e]),(0,Hs.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Fs.store).isOpen()?o.current||(e.dispatch(Fs.store).close(),Jd("palette")):o.current=!1},Fs.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='f540dad1c5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f540dad1c5"),e.appendChild(document.createTextNode(`:root {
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

.spacepress-admin-layout.has-editor-target {
  --sp-admin-editor-target-height: 28px;
}

.spacepress-admin-layout.has-editor-target .spacepress-admin-layout__content {
  flex: 1 1 0;
  height: auto;
  min-height: 0;
}

.spacepress-admin-layout.has-editor-target .spacepress-admin-layout__canvas.is-full-canvas, .spacepress-admin-layout.has-editor-target .spacepress-admin-layout__sidebar.is-mobile, .spacepress-admin-layout.has-editor-target .spacepress-admin-layout__sidebar-backdrop {
  bottom: var(--sp-admin-editor-target-height);
}

.spacepress-admin-layout.has-editor-target.has-full-canvas .spacepress-admin-layout__sidebar-region {
  height: calc(100vh - var(--sp-admin-editor-target-height));
}

.spacepress-admin-layout.has-editor-target .spacepress-admin-layout__surface {
  bottom: var(--sp-admin-editor-target-height);
  height: calc(100vh - var(--sp-admin-editor-target-height));
}

@media (width >= 782px) {
  .spacepress-admin-layout.has-editor-target .spacepress-admin-layout__surface {
    height: auto;
    bottom: auto;
  }
}

.spacepress-admin-layout.has-editor-target .spacepress-admin-layout__canvas-container {
  bottom: var(--sp-admin-editor-target-height);
}

@media (width >= 782px) {
  .spacepress-admin-layout.has-editor-target .spacepress-admin-layout__canvas-container {
    bottom: auto;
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
`)),document.head.appendChild(e)}var sh=c(Be(),1),QL="core",f_=!1;async function m_(){if(!f_){f_=!0;try{await(0,sh.resolveSelect)(QL).getPostTypes({per_page:-1})}catch{f_=!1}}}function zY(){try{let t=(0,sh.select)(QL)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}var jY=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function UY(e,t){let o=t.filter(n=>n.slug!=="product");return jY.filter(({pattern:n})=>e.includes(n)).flatMap(({action:n,path:r,describe:i})=>o.map(s=>({path:r(e.replace("$type",s.slug)),action:n,entityType:s.slug,description:i(s.label)})))}function WY(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function GY(e,t){let o=new Map;for(let n of t){if(n.action==="view")continue;let r=o.get(n.entityType)??{};r[n.action]=n.path,o.set(n.entityType,r)}return e.map(n=>{let r={id:n.id,to:n.to,label:n.label,parent:n.parent||null},i=WY(n.to),s=i?o.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function g_(e,t){try{let o=zY(),n=e.flatMap(i=>UY(i.path,o));return{menuItems:GY(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Bo();var h_=c(we(),1);Wr();var e3=c(Be(),1),t3=c(Yt(),1);import{useEntityValidity as $Y}from"@spacepress-admin/admin-toolkit";function ah(){let{isEntityValid:e,documentChanges:t}=$Y(),o=(0,e3.useSelect)(i=>i(t3.store).__experimentalGetDirtyEntityRecords(),[]),n=e&&(t?.valid??!0),r=o.length>0||!!t?.dirty||!n;return{isValid:n,isDirty:r,documentChanges:t,dirtyEntityRecords:o}}function b_(){let{isDirty:e}=ah();return(0,h_.useEffect)(()=>{wL(e)},[e]),(0,h_.useEffect)(()=>{if(!e)return;let t=o=>{o.preventDefault(),o.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var hc=c(I(),1);import{unlock as qY}from"@spacepress-admin/admin-toolkit";import{privateApis as YY}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var x_=c(R(),1),{useRouterState:KY}=qY(YY),XY=150;function y_(){let{isLoading:e,isTransitioning:t}=KY({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,hc.useState)(0),[r,i]=(0,hc.useState)(!1);return(0,hc.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},XY);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,hc.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,x_.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,x_.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}Wr();var bc=c(We(),1),o3=new Set(["preview","draft","live"]),ZY=/[\x00-\x1F\x7F]+/g;function n3(e,t){if(typeof e!="string")return null;let o=e.replace(ZY," ").trim();return o?o.slice(0,t):null}function r3(e){return e==="preview"?(0,bc.__)("Editing Preview","spacepress-admin"):e==="draft"?(0,bc.__)("Editing Draft","spacepress-admin"):(0,bc.__)("Editing Live","spacepress-admin")}function i3(e){return e==="preview"?(0,bc.__)("Changes stay in this preview.","spacepress-admin"):e==="draft"?(0,bc.__)("Changes stay in this draft.","spacepress-admin"):null}function xc(e){if(typeof e=="string"){let i=e.trim().toLowerCase();return o3.has(i)?{kind:i,label:r3(i),detail:i3(i)}:null}if(!e||typeof e!="object")return null;let t=e,o=typeof t.kind=="string"?t.kind.trim().toLowerCase():null;if(!o||!o3.has(o))return null;let n=n3(t.label,120)??r3(o),r=Object.hasOwn(t,"detail")?n3(t.detail,240):i3(o);return{kind:o,label:n,detail:r}}function w_(e){return e?xc(e.editorTarget??e.editor_target):null}xe();if(!document.head.querySelector("style[data-wp-hash='33d1e95c9a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","33d1e95c9a"),e.appendChild(document.createTextNode(`.spacepress-admin-editor-target {
  z-index: 6;
  height: var(--sp-admin-editor-target-height, 28px);
  color: #fff;
  box-sizing: border-box;
  background: #23282d;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  font-size: 12px;
  line-height: 1.2;
  display: flex;
  position: relative;
}

.spacepress-admin-editor-target.is-preview {
  background: #164b74;
}

.spacepress-admin-editor-target.is-draft {
  background: #78350f;
}

.spacepress-admin-editor-target__label {
  white-space: nowrap;
  font-weight: 600;
}

.spacepress-admin-editor-target__detail {
  opacity: .92;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

@media (width <= 420px) {
  .spacepress-admin-editor-target__detail {
    display: none;
  }
}
`)),document.head.appendChild(e)}var Qd=c(R(),1);function s3({target:e}){let t=xc(e);return t?(0,Qd.jsxs)("div",{className:Y("spacepress-admin-editor-target",`is-${t.kind}`),role:"status","data-editor-target":t.kind,children:[(0,Qd.jsx)("strong",{className:"spacepress-admin-editor-target__label",children:t.label}),t.detail&&(0,Qd.jsx)("span",{className:"spacepress-admin-editor-target__detail",children:t.detail})]}):null}var a3=s3;kt();Ii();var v_=c(Yt(),1),Bs=c(Be(),1),l3=c(ch(),1),Nn=c(We(),1);rt();var d3=c(Mg(),1),$r=c(I(),1);import{errorMessage as JY,getNoticeFromSettledResults as QY,saveDirtyEntitiesSettled as eK,useBlocker as tK,useRouter as oK}from"@spacepress-admin/admin-toolkit";var un=c(R(),1),nK={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function __(){let e=oK(),t=(0,Bs.useRegistry)(),{isValid:o,isDirty:n,documentChanges:r,dirtyEntityRecords:i}=ah(),{clearEntityRecordEdits:s}=(0,Bs.useDispatch)(v_.store),{createErrorNotice:l}=(0,Bs.useDispatch)(d3.store),d=(0,Bs.useSelect)(E=>i.some(P=>E(v_.store).isSavingEntityRecord(P.kind,P.name,P.key)),[i]),[p,u]=(0,$r.useState)(!1),f=(0,$r.useRef)(!1),h=(0,$r.useRef)(!1),g=(0,$r.useRef)(i),b=(0,$r.useRef)(n);b.current=n;let w=p||d||!!r?.saving,m=tK({shouldBlockFn:({current:E,next:P})=>b.current&&E.pathname!==P.pathname,withResolver:!0,enableBeforeUnload:n})??{status:"idle",proceed:()=>{}};(0,$r.useEffect)(()=>e.subscribe("onResolved",()=>{if(h.current){for(let E of g.current)E.key!==void 0&&s(E.kind,E.name,E.key);h.current=!1,g.current=[]}}),[s,e]);let x=o?(0,Nn.__)("Save changes before leaving?","spacepress-admin"):(0,Nn.__)("Fix errors before leaving?","spacepress-admin"),y=o?(0,Nn.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Nn.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),S=(0,Nn.__)("Discard changes","spacepress-admin"),v=o?(0,Nn.__)("Save changes","spacepress-admin"):(0,Nn.__)("Continue editing","spacepress-admin"),_=E=>void l(E,{...nK,icon:(0,un.jsx)(et,{icon:gv})}),C=()=>{h.current=!1,g.current=[],m.reset?.()};return m.status==="blocked"?(0,un.jsx)(Hr.Root,{open:!0,title:x,onOpenChange:E=>{E||C()},children:(0,un.jsxs)(Hr.Popup,{children:[(0,un.jsxs)(Hr.Header,{children:[(0,un.jsx)(Hr.Heading,{}),(0,un.jsx)(Hr.CloseIcon,{})]}),(0,un.jsx)("p",{children:y}),(0,un.jsxs)(Hr.Footer,{children:[(0,un.jsx)(Mn,{variant:"minimal",tone:"neutral",disabled:w,onClick:()=>{h.current=!0,g.current=[...i],(0,l3.doAction)("spAdmin.unsavedChangesDiscarded"),m.proceed()},children:S}),(0,un.jsx)(Mn,{loading:o&&w,disabled:w,loadingAnnouncement:(0,Nn.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!o){C();return}if(!f.current){f.current=!0,u(!0),h.current=!1,g.current=[];try{let E=await eK({registry:t,dirtyEntityRecords:i});if(r?.dirty&&E.push(...await Promise.allSettled([r.save()])),E.every(O=>O.status==="fulfilled")){m.proceed();return}let P=QY({results:E,messages:{error:(0,Nn.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});P.kind==="error"&&_(P.message)}catch(E){_(JY(E,(0,Nn.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:v})]})]})}):null}var Me=c(R(),1),xX=(0,xt.lazy)(()=>import("@spacepress-admin/ai-agent")),yX=(0,xt.lazy)(()=>Promise.resolve().then(()=>(qV(),$V))),{Outlet:U_,useLoaderData:JV}=fX(bX),wX=.2,Ac=(0,xt.createContext)("");function vX(e){let t=(0,xt.useRef)(!1),o=W_({select:h=>h.location.pathname}),n=JV({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=gX(),l=typeof r=="string"?r:void 0,{labels:d,menuItems:p}=(0,Fn.useSelect)(h=>({labels:!l&&i?h(KV.store).getPostType(i)?.labels:void 0,menuItems:h(Re).getMenuItems()}),[l,i]),{fullTitle:u,leafTitle:f}=(0,xt.useMemo)(()=>{let h=l;!h&&i&&(h=o.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=Qg(o,p);if(h){let w=g?.label&&g.to!=="/"&&g.label!==h?g.label:void 0;return{fullTitle:YV(h,w,s),leafTitle:h}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let b=g.parent?p.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:YV(g.label,b,s),leafTitle:g.label}},[o,l,i,d,p,s]);(0,xt.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,xt.useEffect)(()=>{f&&yL(f)},[f]),(0,xt.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&hX(f,"assertive")},[f])}function _X({editorTarget:e}={}){let{agentEnabled:t,bootEditorTarget:o}=(0,Fn.useSelect)(S=>{let v=S(Re).getDashboardContext();return{agentEnabled:v.ai_agent_enabled===!0,bootEditorTarget:v.editorTarget??v.editor_target}},[]),n=(0,xt.useMemo)(()=>e!==void 0?xc(e):w_({editorTarget:o}),[e,o]),{themeColorSettings:r}=pX(),i=(0,Oh.useViewportMatch)("medium","<"),[s,l]=(0,xt.useState)(!1),d=(0,yr.__unstableUseNavigateRegions)(),p=(0,Oh.useReducedMotion)(),u=W_({select:S=>String(S.matches.at(-1)?.routeId??"")}),f=W_({select:S=>S.location.pathname});vX(u),ZL(),JL();let{createErrorNotice:h}=(0,Fn.useDispatch)(Nh.store);function g(S){h((0,Mc.sprintf)((0,Mc.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),S))}let{canvas:b}=JV({from:u})??{};(0,xt.useEffect)(()=>{l(!1)},[f,i]);let w=Dn(),m=b?.isPreview&&i&&!w;(0,xt.useEffect)(()=>{xL(f)},[f]),(0,xt.useEffect)(()=>{if(!t)return;let S=!0,v;return m_(),import("@spacepress-admin/ai-agent").then(({store:_})=>{S&&(v=_,(0,Fn.dispatch)(_).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>g_((0,Fn.select)(Re).getRoutes(),(0,Fn.select)(Re).getMenuItems())}))}).catch(()=>{}),()=>{S=!1,v&&(0,Fn.dispatch)(v).removeContextEntry("sitemap")}},[t]);let x=(0,Me.jsx)(at,{variant:"minimal",tone:"neutral",icon:Nv,onClick:()=>l(!0),label:(0,Mc.__)("Open sidebar","spacepress-admin"),size:"compact"}),y={type:"tween",duration:p?0:wX,ease:"easeOut"};return(0,Me.jsx)(yr.SlotFillProvider,{children:(0,Me.jsxs)(mX,{children:[(0,Me.jsxs)(Dh.ThemeProvider,{isRoot:!0,color:r.app,cornerRadius:"moderate",children:[(0,Me.jsx)(y_,{}),(0,Me.jsxs)(Dh.ThemeProvider,{color:r.sidebar,children:[i&&!w&&(0,Me.jsx)(uX.SidebarToggleFill,{children:x}),(0,Me.jsx)(b_,{}),(0,Me.jsx)(__,{}),(0,Me.jsx)(XV.CommandMenu,{}),(0,Me.jsx)(Nh.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Me.jsxs)("div",{...d,ref:d.ref,className:Y("spacepress-admin-layout",d.className,{"is-embedded":w,"has-editor-target":!!n,"has-full-canvas":b&&!b.isPreview,"is-canvas-compact":b?.size==="compact"}),children:[(0,Me.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Me.jsx)(yr.__unstableAnimatePresence,{children:i&&s&&(0,Me.jsx)(yr.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:y,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>l(!1),onKeyDown:S=>{S.key==="Escape"&&l(!1)}})}),(0,Me.jsx)(yr.__unstableAnimatePresence,{children:i&&s&&!w&&(0,Me.jsx)(yr.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:y,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Me.jsx)(l_,{})})}),!i&&!w&&(0,Me.jsx)(dX,{ariaLabel:(0,Mc.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Me.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Me.jsx)(l_,{})})}),(0,Me.jsx)(Ac.Provider,{value:"base",children:(0,Me.jsx)(U_,{})}),(0,Me.jsx)(Ac.Provider,{value:"stage",children:(0,Me.jsx)(U_,{})}),(0,Me.jsx)(Ac.Provider,{value:"inspector",children:(0,Me.jsx)(U_,{})}),b&&(0,Me.jsx)(Dh.ThemeProvider,{color:r.app,children:(0,Me.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[m&&(0,Me.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:x}),(0,Me.jsx)("div",{className:Y("spacepress-admin-layout__canvas",{"is-full-canvas":!b.isPreview,"has-mobile-drawer":m}),children:(0,Me.jsx)(Gr,{children:(0,Me.jsx)(xt.Suspense,{fallback:null,children:(0,Me.jsx)(yX,{currentRouteId:u})})})})]})})]}),(0,Me.jsx)(a3,{target:n})]})]})]}),(0,Me.jsx)(ZV.PluginArea,{onError:g}),t&&(0,Me.jsx)(Gr,{children:(0,Me.jsx)(xt.Suspense,{fallback:null,children:(0,Me.jsx)(xX,{})})})]})})}var G_=_X;O_();H_();function QV(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Yd();Wr();Xd();var jo=c(R(),1),{createRootRoute:kX,createRoute:eF,createRouter:TX,createLazyRoute:PX,createBrowserHistory:iF,useLoaderData:IX,parseHref:sF}=EX(SX),Dc=e=>import(e);function K_({children:e,wrapperClassname:t}){let{themeColorSettings:o}=CX();return(0,jo.jsx)(nF.ThemeProvider,{color:o.app,children:(0,jo.jsx)("div",{className:Y("spacepress-admin-layout__surface",t),children:(0,jo.jsx)(Gr,{children:e})})})}function MX(){let e=(0,X_.useContext)(Ac);if(!e)return(0,jo.jsx)(G_,{});if(e==="stage")return(0,jo.jsx)(K_,{wrapperClassname:"is-stage",children:(0,jo.jsx)(RX,{children:(0,jo.jsx)(sp,{children:(0,jo.jsx)("h1",{children:(0,rF.__)("Route not found","spacepress-admin")})})})})}var $_=kX({component:G_,loader:async()=>{await Promise.all([(0,q_.resolveSelect)(Y_.store).getEntityRecord("root","__unstableBase"),(0,q_.resolveSelect)(Y_.store).getCurrentUser()])}});function tF(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:o.search})),i.catch(()=>{}));let s,l;e.canvas&&(s=await e.canvas({params:t,search:o.search}),s&&(l=ap(s),l.catch(()=>{})));let d=i?await i:!0;await Promise.all(n);let p;if(r)try{p=await r}catch{}return{canvas:s,canvasLoaded:l,inspector:d,title:p}}}function AX(e,t){return function(){let{inspector:n}=IX({from:e})??{};switch((0,X_.useContext)(Ac)){case"inspector":return t.inspector&&n?(0,jo.jsx)(K_,{wrapperClassname:"is-inspector",children:(0,jo.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,jo.jsx)(K_,{wrapperClassname:"is-stage",children:(0,jo.jsx)(t.stage,{})}):null}return null}}var oF=({search:e})=>({search:e});function DX(e,t,o){return o?e.lazy(()=>Dc(o).then(n=>PX(t)({component:AX(t,n)}))):e}var OX=(e=[])=>{let t=e.map(o=>{let n=o.route_module,r=n&&!o.beforeLoad&&!o.loader?eF({getParentRoute:()=>$_,loaderDeps:oF,path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async i=>{let{route:s}=await Dc(n);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await Dc(n);if(s)return tF({...o,...s})(i)}}):eF({getParentRoute:()=>$_,loaderDeps:oF,path:o.path,loader:tF(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});return DX(r,o.path,o.content_module)});return $_.addChildren(t)};function aF(e){let t=Ns();if(!t)return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),pc(o)}function NX(e){return iF({parseLocation:()=>{let t=new URL(window.location.href),o=o_(X0(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return sF(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of K0())n.set(r,i);return aF(`${window.location.pathname}?${n}`)}})}function LX(){let e=Dn();return iF({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=o_(e?X0(t):t);return sF(o,window.history.state)},createHref:e?bL:aF})}function VX(e){if(!Ns())return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,Zg(i),s),e.replace=(r,i,s)=>n(r,Zg(i),s),e}var cF=(e=[])=>{let t=OX(e),{mountPath:o}=qd(),n=QV(window.location.pathname,o)==="browser"?LX():NX(o),r=VX(n);return TX({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:MX,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Yd();Wr();Xd();Bo();var lF=c(Be(),1);Bo();var pF=c(R(),1);function dF(){let t=(0,lF.useSelect)(r=>r(Re).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,pF.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var Oc=c(R(),1),{RouterProvider:BX}=HX(FX);fF.default.use(cS);function zX(){let e=(0,Uo.useSelect)(o=>o(Re).getRoutes(),[]),t=(0,Lh.useMemo)(()=>cF(e),[e]);return(0,Oc.jsx)(BX,{router:t})}async function jX(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let l=r??{};RL(l),vL(l),PL(l),e=await Promise.all(e.map(async p=>{if(p.route_module&&p.before_load){let{route:u}=await Dc(p.route_module);return{...p,...u}}return p})),e.forEach((0,Uo.dispatch)(Re).registerRoute),t.forEach(p=>{(0,Uo.dispatch)(Re).registerMenuItem(p.id,p)}),o.forEach(p=>{(0,Uo.dispatch)(Re).registerSiteHubHelpMenuItem(p.id,p)}),j8((0,Uo.dispatch)(Re).updateMenuItem),n?.length&&await Promise.all(n.map(async p=>{try{let u=await Dc(p);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${p}:`,u)}})),r?.dashboard_widget_types&&(0,Uo.dispatch)(Re).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Uo.dispatch)(Re).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Uo.dispatch)(Re).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,uF.createRoot)(s);return d.render((0,Oc.jsxs)(Lh.StrictMode,{children:[(0,Oc.jsx)(zX,{}),(0,Oc.jsx)(dF,{})]})),()=>{d.unmount();for(let p of e)(0,Uo.dispatch)(Re).unregisterRoute(p.path);for(let p of t)(0,Uo.dispatch)(Re).unregisterMenuItem(p.id);for(let p of o)(0,Uo.dispatch)(Re).unregisterSiteHubHelpMenuItem(p.id)}}var UX=jX;var wr=c(Be(),1);Bo();function WX(e,t){(0,wr.dispatch)(Re).updateMenuItem(e,t)}function GX(e){(0,wr.dispatch)(Re).unregisterSiteHubHelpMenuItem(e)}function $X(e){(0,wr.dispatch)(Re).setNudges(e)}function qX(e){(0,wr.dispatch)(Re).registerDashboardNotice(e)}function YX(e){(0,wr.dispatch)(Re).unregisterDashboardNotice(e)}function KX(e,t){(0,wr.dispatch)(Re).updateDashboardNotice(e,t)}function XX(e){(0,wr.dispatch)(Re).registerModal(e)}function ZX(e){(0,wr.dispatch)(Re).unregisterModal(e)}function JX(e){(0,wr.dispatch)(Re).setDashboardContext(e)}Bo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Yd();Wr();export{s3 as EditorTargetBanner,g_ as buildSitemapData,UX as init,Dn as isEmbedded,xc as parseEditorTarget,m_ as preloadSitemapData,qX as registerDashboardNotice,XX as registerModal,w_ as resolveEditorTarget,JX as setDashboardContext,$X as setNudges,qd as siteConfig,Re as store,YX as unregisterDashboardNotice,ZX as unregisterModal,GX as unregisterSiteHubHelpMenuItem,KX as updateDashboardNotice,WX as updateMenuItem};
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
