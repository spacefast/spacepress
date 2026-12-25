import '__i18n__';
var MK=Object.create;var Av=Object.defineProperty;var AK=Object.getOwnPropertyDescriptor;var OK=Object.getOwnPropertyNames;var LK=Object.getPrototypeOf,DK=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var ut=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),At=(e,t)=>{for(var n in t)Av(e,n,{get:t[n],enumerable:!0})},VK=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of OK(t))!DK.call(e,r)&&r!==n&&Av(e,r,{get:()=>t[r],enumerable:!(o=AK(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?MK(LK(e)):{},VK(t||!e||!e.__esModule?Av(n,"default",{value:e,enumerable:!0}):n,e));var Pr=ut((Fde,rT)=>{"use strict";rT.exports=window.ReactDOM});var sT=ut(Ov=>{"use strict";var iT=Pr();Ov.createRoot=iT.createRoot,Ov.hydrateRoot=iT.hydrateRoot;var jde});var Ir=ut((Ude,aT)=>{"use strict";aT.exports=window.wp.apiFetch});var St=ut((Wde,lT)=>{"use strict";lT.exports=window.wp.coreData});var Ce=ut(($de,cT)=>{"use strict";cT.exports=window.wp.data});var Lv=ut((Gde,dT)=>{"use strict";dT.exports=window.wp.url});function jm(e){return e!=="attachment"&&!e.startsWith("wp_")}var Dv=p(()=>{"use strict"});var D=ut((Xde,gT)=>{"use strict";gT.exports=window.React});var bc=ut((Zde,hT)=>{"use strict";hT.exports=window.wp.theme});function bT(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=bT(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function HK(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=bT(e))&&(o&&(o+=" "),o+=t);return o}var X,Re=p(()=>{"use strict";X=HK});var ke=ut((Qde,xT)=>{"use strict";xT.exports=window.wp.i18n});function lt(e,t){let n=wT.useRef(yT);return n.current===yT&&(n.current=e(t)),n}var wT,yT,Nn=p(()=>{"use strict";"use client";wT=l(D(),1),yT={}});function po(e,t,n,o){let r=lt(_T).current;return BK(r,e,t,n,o)&&ST(r,[e,t,n,o]),r.callback}function vT(e){let t=lt(_T).current;return FK(t,e)&&ST(t,e),t.callback}function _T(){return{callback:null,cleanup:null,refs:[]}}function BK(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function FK(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function ST(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Za=p(()=>{"use strict";Nn()});function xc(e){return jK>=e}var RT,jK,zm=p(()=>{"use strict";RT=l(D(),1),jK=parseInt(RT.version,10)});function Vv(e){if(!kT.isValidElement(e))return null;let t=e,n=t.props;return(xc(19)?n?.ref:t.ref)??null}var kT,CT=p(()=>{"use strict";kT=l(D(),1);zm()});function kp(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Hv=p(()=>{"use strict"});function Ze(){}var Qo,Je,Ot=p(()=>{"use strict";Qo=Object.freeze([]),Je=Object.freeze({})});function ET(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var TT=p(()=>{"use strict"});function PT(e,t){return typeof e=="function"?e(t):e}var IT=p(()=>{"use strict"});function NT(e,t){return typeof e=="function"?e(t):e}var MT=p(()=>{"use strict"});function bt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Um(t);let i=Um(e);return t&&(i=Cp(i,t)),n&&(i=Cp(i,n)),o&&(i=Cp(i,o)),r&&(i=Cp(i,r)),i}function OT(e){if(e.length===0)return AT;if(e.length===1)return Um(e[0]);let t=Um(e[0]);for(let n=1;n<e.length;n+=1)t=Cp(t,e[n]);return t}function Um(e){return DT(e)?{...e(AT)}:zK(e)}function Cp(e,t){return DT(t)?t(e):UK(e,t)}function zK(e){let t={...e};for(let n in t){let o=t[n];LT(n,o)&&(t[n]=VT(o))}return t}function UK(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=kp(e.style,o);break}case"className":{e[n]=Bv(e.className,o);break}default:LT(n,o)?e[n]=WK(e[n],o):e[n]=o}}return e}function LT(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function DT(e){return typeof e=="function"}function WK(e,t){return t?e?(...n)=>{let o=n[0];if(HT(o)){let i=o;Ep(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:VT(t):e}function VT(e){return e&&((...t)=>{let n=t[0];return HT(n)&&Ep(n),e(...t)})}function Ep(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Bv(e,t){return t?e?t+" "+e:t:e}function HT(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var AT,BT=p(()=>{"use strict";Hv();AT={}});var $s=p(()=>{"use strict";BT()});function de(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=YK(o));let r=$K(t,n,o);if(n.enabled===!1)return null;let i=n.state??Je;return KK(e,o,r,i)}function $K(e,t,n){let{className:o,style:r}=e,{state:i=Je,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,f=c?PT(o,i):void 0,u=c?NT(r,i):void 0,m=c?ET(i,d):Je,g=c&&a?GK(a):void 0,h=c?kp(m,g)??{}:Je;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=vT([h.ref,Vv(n),...s]):h.ref=po(h.ref,Vv(n),s):po(null,null)),c?(f!==void 0&&(h.className=Bv(h.className,f)),u!==void 0&&(h.style=kp(h.style,u)),h):Je}function GK(e){return Array.isArray(e)?OT(e):bt(void 0,e)}function YK(e){if(e?.$$typeof!==qK)return e;let t=Gs.Children.toArray(e)[0];return Gs.isValidElement(t)?t:e}function KK(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=bt(n,t.props);return r.ref=n.ref,Gs.cloneElement(t,r)}return XK(e,n)}function XK(e,t){return e==="button"?(0,Fv.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Fv.createElement)("img",{alt:"",...t,key:t.key}):Gs.createElement(e,t)}var Gs,Fv,qK,qe=p(()=>{"use strict";Gs=l(D(),1);Za();CT();Hv();Ot();TT();IT();MT();$s();Fv=l(D(),1);qK=Symbol.for("react.lazy")});function ZK(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var JK,tt,on=p(()=>{"use strict";JK=ZK("https://base-ui.com/production-error","Base UI"),tt=JK});var k=ut((kpe,FT)=>{"use strict";FT.exports=window.ReactJSXRuntime});var QK,Tp,jv=p(()=>{"use strict";QK=l(D(),1),Tp={...QK}});function Z(e){let t=lt(tX).current;return t.next=e,eX(t.effect),t.trampoline}function tX(){let e={next:void 0,callback:nX,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function nX(){}var zv,eX,rt=p(()=>{"use strict";"use client";jv();Nn();zv=Tp.useInsertionEffect,eX=zv&&zv!==Tp.useLayoutEffect?zv:e=>e()});var jT,oX,q,Ve=p(()=>{"use strict";"use client";jT=l(D(),1),oX=()=>{},q=typeof document<"u"?jT.useLayoutEffect:oX});function yc(e){zT.useEffect(e,Qo)}var zT,Wm=p(()=>{"use strict";"use client";zT=l(D(),1);Ot()});function Gn(){let e=lt(er.create).current;return yc(e.disposeEffect),e}var $m,Lpe,Uv,Gm,er,ni=p(()=>{"use strict";"use client";Nn();Wm();$m=null,Lpe=globalThis.requestAnimationFrame,Uv=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Gm=new Uv,er=class e{static create(){return new e}static request(t){return Gm.request(t)}static cancel(t){return Gm.cancel(t)}currentId=$m;request(t){this.cancel(),this.currentId=Gm.request(()=>{this.currentId=$m,t()})}cancel=()=>{this.currentId!==$m&&(Gm.cancel(this.currentId),this.currentId=$m)};disposeEffect=()=>this.cancel}});function Nr(e){return e==null?e:"current"in e?e.current:e}var Wv=p(()=>{"use strict"});function $v(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var UT=p(()=>{"use strict"});var je={};At(je,{endingStyle:()=>Pp,startingStyle:()=>Ja});var Ja,Pp,qm=p(()=>{"use strict";Ja="data-starting-style",Pp="data-ending-style"});function rX(e){if(!Ym){let t=[];Ym=t,queueMicrotask(()=>{Ym=null,Gv.flushSync(()=>{for(let n of t)n()})})}Ym.push(e)}function wc(e,t=!1,n=!1){let o=Gn();return Z((r,i=null)=>{o.cancel();let s=Nr(e);if(s==null)return;let a=s,d=()=>{if(!n){Gv.flushSync(r);return}rX(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all($v(a).map(f=>f.finished.then(Ze))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if($v(a).some(u=>u.pending||u.playState!=="finished")){c();return}d()})}if(t){let f=Ja;if(!a.hasAttribute(f)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(f)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}var Gv,Ym,Km=p(()=>{"use strict";"use client";Gv=l(Pr(),1);ni();rt();Ot();Wv();UT();qm();Ym=null});function uo(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=Z(i),a=wc(o,n,r);WT.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var WT,qs=p(()=>{"use strict";"use client";WT=l(D(),1);rt();Km()});var iX,sX,fo,Xt=p(()=>{"use strict";qm();iX={[Ja]:""},sX={[Pp]:""},fo={transitionStatus(e){return e==="starting"?iX:e==="ending"?sX:null}}});function oi(e,t=!1,n=!1,o=!1){let[r,i]=qv.useState(e&&t?"idle":void 0),[s,a]=qv.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),q(()=>{if(!e&&s&&r!=="ending"&&n){let d=er.request(()=>{i("ending")});return()=>{er.cancel(d)}}},[e,s,r,n]),q(()=>{if(!e||t||r===void 0)return;let d=er.request(()=>{i(void 0)});return()=>{er.cancel(d)}},[t,e,r]),q(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=er.request(()=>{i("idle")});return()=>{er.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var qv,vc=p(()=>{"use strict";"use client";qv=l(D(),1);Ve();ni()});var _c=p(()=>{"use strict";Ot()});function xt(){let e=lt(qn.create).current;return yc(e.disposeEffect),e}var Ip,qn,Mn=p(()=>{"use strict";"use client";Nn();Wm();Ip=0,qn=class e{static create(){return new e}currentId=Ip;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ip,n()},t)}isStarted(){return this.currentId!==Ip}clear=()=>{this.currentId!==Ip&&(clearTimeout(this.currentId),this.currentId=Ip)};disposeEffect=()=>this.clear}});var $T=p(()=>{"use strict"});var rue,iue,GT=p(()=>{"use strict";Xt();rue=je.startingStyle,iue=je.endingStyle});var qT=p(()=>{"use strict";$T();GT()});var Se=ut((aue,YT)=>{"use strict";YT.exports=window.wp.element});function Kv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dX(document)),e.__wpStyleRuntime}function cX(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Yv}]`))if(n.getAttribute(Yv)===t)return!0;return!1}function KT(e,t,n){if(!e.head)return;let o=Kv(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Yv,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dX(e){let t=Kv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)KT(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pX(e,t){let n=Kv();n.styles.set(e,t);for(let o of n.documents.keys())KT(o,e,t)}var Yv,An,Ji=p(()=>{"use strict";Yv="data-wp-hash";typeof process>"u",pX("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");An={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function Zv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fX(document)),e.__wpStyleRuntime}function uX(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Xv}]`))if(n.getAttribute(Xv)===t)return!0;return!1}function XT(e,t,n){if(!e.head)return;let o=Zv(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Xv,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fX(e){let t=Zv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)XT(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mX(e,t){let n=Zv();n.styles.set(e,t);for(let o of n.documents.keys())XT(o,e,t)}var Xv,rn,ri=p(()=>{"use strict";Xv="data-wp-hash";typeof process>"u",mX("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');rn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function el({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=Qa.useRef(e!==void 0),[i,s]=Qa.useState(()=>t),a=r&&e!==void 0?e:i,d=Qa.useCallback(c=>{r||s(c)},[]);return[a,d]}var Qa,Xm=p(()=>{"use strict";"use client";Qa=l(D(),1)});function ZT(){return Zm.useContext(Jv)}var Zm,Jv,Qv=p(()=>{"use strict";"use client";Zm=l(D(),1),Jv=Zm.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function Jm(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=Z(r),[,s]=Qi.useState(0),a=lt(hX).current,d=lt(gX).current,c=Qi.useRef(0),f=Qi.useRef(!0),u=Qi.useRef(null),m=Qi.useRef(null),g=Z(()=>{f.current||(f.current=!0,s(S=>S+1))}),h=Z((S,C)=>{d.set(S,C),g()}),w=Z(S=>{d.delete(S),g()}),b=Z(S=>{let C=new Map;return n.current.length=0,o&&(o.current.length=0),S.forEach(E=>{C.set(E.element,{...E.registration.metadata??{},index:E.index}),n.current[E.index]=E.element,o&&(o.current[E.index]=E.registration.label!==void 0?E.registration.label:E.registration.textRef?.current?.textContent??E.element.textContent)}),c.current=n.current.length,C});function x(S){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||S.length<2)return;let C=new MutationObserver(T=>{if(!yX(T))return;let P=null;for(let A of S)if(A.isConnected){if(P&&QT(P,A)>0){C.disconnect(),g();return}P=A}});m.current=C;let E=new Set;for(let T=1;T<S.length;T+=1){let P=xX(S[T-1],S[T]);P&&E.add(P)}E.forEach(T=>C.observe(T,{childList:!0}))}let y=Z(()=>{let[S,C]=bX(d),E=b(S),T=u.current,P=!T||T.length!==S.length||S.some((A,R)=>{let O=T[R];return A.index!==O.index||A.element!==O.element||A.registration.index!==O.registration.index||A.registration.metadata!==O.registration.metadata});x(C),u.current=S,f.current=!1,P&&(a.forEach(A=>A(E)),i(E))});q(()=>(!f.current&&u.current&&b(u.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),q(()=>{f.current&&y()}),q(()=>()=>{m.current?.disconnect(),f.current=!0},[]);let _=Z(S=>(a.add(S),()=>{a.delete(S)})),v=Qi.useMemo(()=>({register:h,unregister:w,subscribeMapChange:_,nextIndexRef:c}),[h,w,_,c]);return(0,JT.jsx)(Jv.Provider,{value:v,children:t})}function gX(){return new Map}function hX(){return new Set}function bX(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>QT(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function xX(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function yX(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function QT(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Qi,JT,e1=p(()=>{"use strict";"use client";Qi=l(D(),1);Nn();rt();Ve();Qv();JT=l(k(),1)});function eg(){let[,e]=Qm.useState({});return Qm.useCallback(()=>{e({})},[])}var Qm,t1=p(()=>{"use strict";"use client";Qm=l(D(),1)});function wX(e,t="mui"){let n=tg.useRef(void 0),o=eg(),r=e??n.current;return tg.useEffect(()=>{n.current==null&&(eP+=1,n.current=`${t}-${eP}`,e==null&&o())},[e,t,o]),r}function Ys(e,t){if(tP!==void 0){let n=tP();return e??(t?`${t}-${n}`:n)}return wX(e,t)}var tg,eP,tP,Np=p(()=>{"use strict";"use client";tg=l(D(),1);jv();t1();eP=0;tP=Tp.useId});function Rt(e){return Ys(e,"base-ui")}var mo=p(()=>{"use strict";"use client";Np()});function me(e,t,n,o){let r=!1,i=!1,s=o??Je;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Tt=p(()=>{"use strict";Ot()});var ie={};At(ie,{cancelOpen:()=>KX,chipRemovePress:()=>IX,clearPress:()=>PX,closePress:()=>EX,closeWatcher:()=>jX,decrementPress:()=>AX,disabled:()=>ZX,drag:()=>$X,escapeKey:()=>FX,focusOut:()=>BX,imperativeAction:()=>eZ,incrementPress:()=>MX,initial:()=>QX,inputBlur:()=>DX,inputChange:()=>OX,inputClear:()=>LX,inputPaste:()=>VX,inputPress:()=>HX,itemPress:()=>CX,keyboard:()=>UX,linkPress:()=>TX,listNavigation:()=>zX,missing:()=>JX,none:()=>vX,outsidePress:()=>kX,pointer:()=>WX,popupClose:()=>YX,scrub:()=>qX,siblingOpen:()=>XX,swipe:()=>tZ,trackPress:()=>NX,triggerFocus:()=>RX,triggerHover:()=>SX,triggerPress:()=>_X,wheel:()=>GX,windowResize:()=>nZ});var vX,_X,SX,RX,kX,CX,EX,TX,PX,IX,NX,MX,AX,OX,LX,DX,VX,HX,BX,FX,jX,zX,UX,WX,$X,GX,qX,YX,KX,XX,ZX,JX,QX,eZ,tZ,nZ,nP=p(()=>{"use strict";vX="none",_X="trigger-press",SX="trigger-hover",RX="trigger-focus",kX="outside-press",CX="item-press",EX="close-press",TX="link-press",PX="clear-press",IX="chip-remove-press",NX="track-press",MX="increment-press",AX="decrement-press",OX="input-change",LX="input-clear",DX="input-blur",VX="input-paste",HX="input-press",BX="focus-out",FX="escape-key",jX="close-watcher",zX="list-navigation",UX="keyboard",WX="pointer",$X="drag",GX="wheel",qX="scrub",YX="popup-close",KX="cancel-open",XX="sibling-open",ZX="disabled",JX="missing",QX="initial",eZ="imperative-action",tZ="swipe",nZ="window-resize"});var Pt=p(()=>{"use strict";nP()});function oP(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=ZT(),f=tl.useRef(-1),[u,m]=tl.useState(i==null&&t?()=>{if(f.current===-1){let b=c.current;c.current+=1,f.current=b}return f.current}:-1),g=i??u,h=tl.useRef(null),w=tl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return q(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:w,index:g}}var tl,rP=p(()=>{"use strict";"use client";tl=l(D(),1);Ve();Qv()});var Iue,Nue,iP=p(()=>{"use strict";Xt();Iue=je.startingStyle,Nue=je.endingStyle});var sP=p(()=>{"use strict"});var aP=p(()=>{"use strict"});function ng(){return typeof window<"u"}function Zt(e){return og(e)?(e.nodeName||"").toLowerCase():"#document"}function Qe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function si(e){var t;return(t=(og(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function og(e){return ng()?e instanceof Node||e instanceof Qe(e).Node:!1}function Be(e){return ng()?e instanceof Element||e instanceof Qe(e).Element:!1}function Ye(e){return ng()?e instanceof HTMLElement||e instanceof Qe(e).HTMLElement:!1}function Io(e){return!ng()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Qe(e).ShadowRoot}function ol(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=sn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function lP(e){return/^(table|td|th)$/.test(Zt(e))}function Mp(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function rg(e){let t=Be(e)?sn(e):e;return nl(t.transform)||nl(t.translate)||nl(t.scale)||nl(t.rotate)||nl(t.perspective)||!ig()&&(nl(t.backdropFilter)||nl(t.filter))||sZ.test(t.willChange||"")||aZ.test(t.contain||"")}function cP(e){let t=ii(e);for(;Ye(t)&&!ai(t);){if(rg(t))return t;if(Mp(t))return null;t=ii(t)}return null}function ig(){return n1==null&&(n1=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),n1}function ai(e){return/^(html|body|#document)$/.test(Zt(e))}function sn(e){return Qe(e).getComputedStyle(e)}function Ap(e){return Be(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function ii(e){if(Zt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Io(e)&&e.host||si(e);return Io(t)?t.host:t}function dP(e){let t=ii(e);return ai(t)?(e.ownerDocument||e).body:Ye(t)&&ol(t)?t:dP(t)}function Ks(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=dP(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=Qe(r);if(i){let a=sg(s);return t.concat(s,s.visualViewport||[],ol(r)?r:[],a&&n?Ks(a):[])}else return t.concat(r,Ks(r,[],n))}function sg(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var sZ,aZ,nl,n1,kt=p(()=>{"use strict";sZ=/transform|translate|scale|rotate|perspective|filter/,aZ=/paint|layout|strict|content/,nl=e=>!!e&&e!=="none"});function pP(e=!1){let t=ag.useContext(o1);if(t===void 0&&!e)throw new Error(tt(16));return t}var ag,o1,r1=p(()=>{"use strict";"use client";on();ag=l(D(),1),o1=ag.createContext(void 0)});function fP(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:uP.useMemo(()=>{let c={onKeyDown(f){n&&t&&f.key!=="Tab"&&f.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var uP,mP=p(()=>{"use strict";"use client";uP=l(D(),1)});function Ie(e){return e?.ownerDocument||document}var an=p(()=>{"use strict";kt()});function Sc(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(Qe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var i1=p(()=>{"use strict";an()});function No(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=Rc.useRef(null),a=pP(!0),d=i??a!==void 0,{props:c}=fP({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),f=Rc.useCallback(()=>{let g=s.current;s1(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);q(f,[f]);let u=Rc.useCallback((g={})=>{let{onClick:h,onMouseDown:w,onKeyUp:b,onKeyDown:x,onPointerDown:y,..._}=g;return bt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(Ep(v),x?.(v),v.baseUIHandlerPrevented))return;let S=v.target===v.currentTarget,C=v.currentTarget,E=s1(C),T=!r&&lZ(C),P=S&&(r?E:!T),A=v.key==="Enter",R=v.key===" ",O=C.getAttribute("role"),N=O?.startsWith("menuitem")||O==="option"||O==="gridcell";if(S&&d&&R){if(v.defaultPrevented&&N)return;v.preventDefault(),(!r||E)&&(v.preventBaseUIHandler(),Sc(C,v));return}if(!P||r||!R&&!A){S&&T&&R&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),A&&(v.preventBaseUIHandler(),Sc(C,v)))},onKeyUp(v){if(!t){if(Ep(v),b?.(v),v.target===v.currentTarget&&r&&d&&s1(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Sc(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},c,_)},[t,c,d,r]),m=Z(g=>{s.current=g,f()});return{getButtonProps:u,buttonRef:m}}function s1(e){return Ye(e)&&e.tagName==="BUTTON"}function lZ(e){return Ye(e)&&e.tagName==="A"&&!!e.href}var Rc,lg=p(()=>{"use strict";"use client";Rc=l(D(),1);kt();rt();Ve();$s();r1();mP();i1()});var Op=p(()=>{"use strict";lg()});function Ne(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var li=p(()=>{"use strict"});function ft(e){let t=lt(cZ,e).current;return t.next=e,q(t.effect),t}function cZ(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Xs=p(()=>{"use strict";"use client";Ve();Nn()});var gP=p(()=>{"use strict"});var hP=p(()=>{"use strict"});var bP=p(()=>{"use strict"});var xP=p(()=>{"use strict"});var yP=p(()=>{"use strict"});var tfe,nfe,wP=p(()=>{"use strict";Xt();tfe=je.startingStyle,nfe=je.endingStyle});var vP=p(()=>{"use strict";hP();bP();aP();xP();yP();gP();wP()});function hZ(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var bZ,xZ,_P,rl,il,cg=p(()=>{"use strict";({userAgent:bZ,platform:xZ,maxTouchPoints:_P}=hZ()),rl=bZ.toLowerCase(),il=xZ.toLowerCase()});var c1={};At(c1,{android:()=>RP,apple:()=>l1,ios:()=>a1,linux:()=>wZ,mac:()=>kP,windows:()=>yZ});var a1,SP,RP,kP,yZ,wZ,l1,d1=p(()=>{"use strict";cg();a1=/^i(os$|p)/.test(il)||il==="macintel"&&_P>1,SP="android",RP=il===SP||rl.includes(SP),kP=!a1&&il.startsWith("mac"),yZ=il.startsWith("win"),wZ=!RP&&/^(linux|chrome os)/.test(il),l1=kP||a1});var u1={};At(u1,{blink:()=>_Z,gecko:()=>vZ,webkit:()=>p1});var p1,vZ,_Z,CP=p(()=>{"use strict";cg();p1=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),vZ=!p1&&rl.includes("firefox"),_Z=!p1&&rl.includes("chrom")});var f1={};At(f1,{voiceOver:()=>SZ});var SZ,EP=p(()=>{"use strict";d1();SZ=l1});var m1={};At(m1,{jsdom:()=>RZ});var RZ,TP=p(()=>{"use strict";cg();RZ=/jsdom|happydom/.test(rl)});var g1={};At(g1,{iOS:()=>kZ});var kZ,PP=p(()=>{"use strict";kZ="@supports (-webkit-touch-callout: none)"});var mt={};At(mt,{engine:()=>u1,env:()=>m1,mediaQuery:()=>g1,os:()=>c1,screenReader:()=>f1});var IP=p(()=>{"use strict";d1();CP();EP();TP();PP()});var tr=p(()=>{"use strict";IP()});function dg(e,t){return ol(e)?e:t}function OP(e,t,n){return/hidden|clip/.test(e.getComputedStyle(dg(t,n)).overflowY)}function CZ(e){if(typeof document>"u")return!1;let t=Ie(e);return Qe(t).innerWidth-t.documentElement.clientWidth>0}function EZ(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Ie(e),o=n.documentElement,r=n.body,i=dg(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function TZ(e){let t=Ie(e),n=t.documentElement,o=t.body,r=dg(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function PZ(e){let t=Ie(e),n=t.documentElement,o=t.body,r=Qe(n),i=0,s=0,a=!1,d=er.create();if(mt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,NP={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},AP=n.style.scrollBehavior,MP={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,_=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",S=g.overflowX==="scroll"||h.overflowX==="scroll",C=Math.max(0,r.innerWidth-o.clientWidth),E=Math.max(0,r.innerHeight-o.clientHeight),T=parseFloat(h.marginTop)+parseFloat(h.marginBottom),P=parseFloat(h.marginLeft)+parseFloat(h.marginRight),A=dg(n,o);if(a=EZ(e),a){n.style.scrollbarGutter=x,A.style.overflowY="hidden",A.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(n.style.overflowY="scroll"),(_||S)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:T||E?`calc(100dvh - ${T+E}px)`:"100dvh",width:P||C?`calc(100vw - ${P+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function f(){Object.assign(n.style,NP),Object.assign(o.style,MP),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=AP)}function u(){f(),d.request(c)}c();let m=Ne(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&m()}}function pg(e=!0,t=null){q(()=>{if(e)return IZ.acquire(t)},[e,t])}var NP,MP,AP,h1,IZ,b1=p(()=>{"use strict";"use client";kt();li();tr();an();Ve();Mn();ni();NP={},MP={},AP="";h1=class{lockCount=0;restore=null;timeoutLock=qn.create();timeoutUnlock=qn.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Ie(t),o=n.documentElement,r=n.body,i=Qe(o);if(OP(i,o,r)){let a=new i.MutationObserver(()=>{OP(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=mt.os.ios||!CZ(t);this.restore=s?TZ(t):PZ(t)}},IZ=new h1});function go(e){e.preventDefault(),e.stopPropagation()}function LP(e){return"nativeEvent"in e}function ci(e){return e.pointerType===""&&e.isTrusted?!0:mt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function kc(e){return mt.env.jsdom?!1:!mt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(mt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Mo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function DP(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var nr=p(()=>{"use strict";tr()});function ln(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function fe(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Io(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Mr(e,t){let n=e;for(;n;){if(Be(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Io(n)?n.host:null)}return null}function ct(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var VP=p(()=>{"use strict";kt()});var Lp,x1,Dp,Vp,y1,ug,fg=p(()=>{"use strict";Lp="data-base-ui-focusable",x1="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Dp="ArrowLeft",Vp="ArrowRight",y1="ArrowUp",ug="ArrowDown"});var H={};At(H,{align:()=>OZ,anchorHidden:()=>_1,closed:()=>v1,endingStyle:()=>MZ,open:()=>w1,side:()=>AZ,startingStyle:()=>NZ});var w1,v1,NZ,MZ,_1,AZ,OZ,HP=p(()=>{"use strict";qm();w1="data-open",v1="data-closed",NZ=Ja,MZ=Pp,_1="data-anchor-hidden",AZ="data-side",OZ="data-align"});var ze={};At(ze,{popupOpen:()=>mg,pressed:()=>S1});var mg,S1,BP=p(()=>{"use strict";mg="data-popup-open",S1="data-pressed"});var LZ,DZ,VZ,HZ,BZ,Cc,FP,Ar,Ec,ge=p(()=>{"use strict";Xt();HP();BP();LZ={[mg]:""},DZ={[mg]:"",[S1]:""},VZ={[w1]:""},HZ={[v1]:""},BZ={[_1]:""},Cc={open(e){return e?LZ:null}},FP={open(e){return e?DZ:null}},Ar={open(e){return e?VZ:HZ},anchorHidden(e){return e?BZ:null}},Ec={...Ar,...fo}});var Cfe,Hp,gg=p(()=>{"use strict";ge();Cfe=ze.popupOpen,Hp="data-trigger-disabled"});function Zs(e,t){if(!Be(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Hp);for(let[,o]of t.entries())if(fe(o,n))return!o.hasAttribute(Hp);return!1}function hg(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function jP(e){return e.matches("html,body")}function es(e){return Ye(e)&&e.matches(x1)}function k1(e){return Mr(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${x1}`)!=null}function Bp(e){return e?e.getAttribute("role")==="combobox"&&es(e):!1}function zP(e){if(!e||mt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function sl(e){return e?e.hasAttribute(Lp)?e:e.querySelector(`[${Lp}]`)||e:null}var Yn=p(()=>{"use strict";kt();tr();VP();fg();gg()});function FZ(e,t){return t!=null&&!Mo(t)?0:typeof e=="function"?e():e}function Or(e,t,n){let o=FZ(e,n);return typeof o=="number"?o:o?.[t]}function C1(e){return typeof e=="function"?e():e}function bg(e,t){return t||e==="click"||e==="mousedown"}function UP(e){return e?.includes("mouse")&&e!=="mousedown"}var Fp=p(()=>{"use strict";nr();Yn()});function jZ(e,t){e.current=t.current}function E1(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=Kn.useRef(n),i=Kn.useRef(n),s=Kn.useRef(null),a=Kn.useRef(null),d=xt();return q(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:Or(r.current,"open"),close:Or(n,"close")}},[n,s,r,i]),(0,WP.jsx)($P.Provider,{value:Kn.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function T1(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=Kn.useContext($P),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:f,timeout:u}=r,[m,g]=Kn.useState(!1),h=Kn.useRef(n);return q(()=>{h.current=n},[n]),q(()=>{function w(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,u.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==b||w()}),()=>{(h.current||i.current!==b)&&u.clear()}}w()}},[n,o,i,s,a,d,c,u,e]),q(()=>{if(!n)return;let w=c.current,b=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:Or(d.current,"close")},b!==null&&b!==o?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,me(ie.none))):(g(!1),w?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,u]),q(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,jZ(s,d),u.clear()}},[c,i,s,o,d,u]),Kn.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:m}),[i,f,s,m])}var Kn,WP,$P,GP=p(()=>{"use strict";"use client";Kn=l(D(),1);Mn();Ve();Fp();Tt();Pt();WP=l(k(),1),$P=Kn.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new qn,currentIdRef:{current:null},currentContextRef:{current:null}})});function On(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var al=p(()=>{"use strict"});var qP,Tc,xg,yg=p(()=>{"use strict";qP={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Tc={...qP,position:"fixed",margin:0,top:0,left:0},xg={...qP,position:"absolute"}});var wg,YP,Pc,P1=p(()=>{"use strict";"use client";wg=l(D(),1);Ve();tr();yg();YP=l(k(),1),Pc=wg.forwardRef(function(t,n){let[o,r]=wg.useState();return q(()=>{mt.screenReader.voiceOver&&mt.engine.webkit&&r("button")},[]),(0,YP.jsx)("span",{...t,ref:n,style:Tc,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function _g(e,t,n){return Lr(e,Js(t,n))}function pi(e,t){return typeof e=="function"?e(t):e}function vn(e){return e.split("-")[0]}function Ao(e){return e.split("-")[1]}function Sg(e){return e==="x"?"y":"x"}function Up(e){return e==="y"?"height":"width"}function ho(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Wp(e){return Sg(ho(e))}function ZP(e,t,n){n===void 0&&(n=!1);let o=Ao(e),r=Wp(e),i=Up(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=jp(s)),[s,jp(s)]}function JP(e){let t=jp(e);return[vg(e),t,vg(t)]}function vg(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function $Z(e,t,n){switch(e){case"top":case"bottom":return n?t?XP:KP:t?KP:XP;case"left":case"right":return t?UZ:WZ;default:return[]}}function QP(e,t,n,o){let r=Ao(e),i=$Z(vn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(vg)))),i}function jp(e){let t=vn(e);return zZ[t]+e.slice(t.length)}function GZ(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Rg(e){return typeof e!="number"?GZ(e):{top:e,right:e,bottom:e,left:e}}function ts(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var Js,Lr,Qs,zp,di,zZ,KP,XP,UZ,WZ,ns=p(()=>{"use strict";Js=Math.min,Lr=Math.max,Qs=Math.round,zp=Math.floor,di=e=>({x:e,y:e}),zZ={left:"right",right:"left",bottom:"top",top:"bottom"};KP=["left","right"],XP=["right","left"],UZ=["top","bottom"],WZ=["bottom","top"]});function os(e,t){return t<0||t>=e.length}function ll(e,t){return ea(e.current,{disabledIndices:t})}function Ic(e,t){return ea(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function eI(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>ea(e,{startingIndex:t,decrement:o,disabledIndices:s}),f,u=!1;if(!r)f=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?f=-1:(f=o?d:a,u=!0)}else f=c();return{index:os(e,f)?-1:f,wrapped:u}}function ea(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&rs(e,i,o));return i}function rs(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!cl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function qZ(e){return e.visibility==="hidden"||e.visibility==="collapse"}function cl(e,t=e?sn(e):null){return!e||!e.isConnected||!t||qZ(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Nc=p(()=>{"use strict";kt()});function KZ(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Io(n)?n.host:null}function N1(e){for(let t of Array.from(e.children))if(Zt(t)==="summary")return t;return null}function XZ(e,t){let n=N1(t);return!!n&&(e===n||fe(n,e))}function tI(e){let t=e?Zt(e):"";return e!=null&&e.matches(YZ)&&(t!=="summary"||e.parentElement!=null&&Zt(e.parentElement)==="details"&&N1(e.parentElement)===e)&&(t!=="details"||N1(e)==null)&&(t!=="input"||e.type!=="hidden")}function nI(e){if(!tI(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=KZ(t)){let n=t!==e,o=Zt(t)==="slot";if(t.hasAttribute("inert")||n&&Zt(t)==="details"&&!t.open&&!XZ(e,t)||t.hasAttribute("hidden")||!o&&!ZZ(t,n))return!1}return!0}function ZZ(e,t){let n=sn(e);return t?n.display!=="none":cl(e,n)}function oI(e){let t=e.tabIndex;if(t<0){let n=Zt(e);if(n==="details"||n==="audio"||n==="video"||Ye(e)&&e.isContentEditable)return 0}return t}function I1(e){if(Zt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function JZ(e,t){let n=I1(e);if(!n)return!0;let o=t.find(r=>{let i=I1(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=I1(r);return i?.name===n.name&&i.form===n.form})===n}function rI(e){if(Ye(e)&&Zt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ye(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function iI(e,t){rI(e).forEach(n=>{tI(n)&&t.push(n),iI(n,t)})}function sI(e,t,n){rI(e).forEach(o=>{Ye(o)&&o.matches(t)&&n.push(o),sI(o,t,n)})}function kg(e){return nI(e)&&oI(e)>=0}function M1(e){let t=[];return iI(e,t),t.filter(nI)}function $p(e){let t=M1(e);return t.filter(n=>oI(n)>=0&&JZ(n,t))}function aI(e,t){let n=$p(e),o=n.length;if(o===0)return;let r=ln(Ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Cg(e){return aI(Ie(e).body,1)||e}function Eg(e){return aI(Ie(e).body,-1)||e}function dl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!fe(n,o)}function lI(e){$p(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function A1(e){let t=[];sI(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var YZ,Tg=p(()=>{"use strict";kt();an();Yn();Nc();YZ='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function or(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...or(e,r.id,n)])}function O1(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var Mc=p(()=>{"use strict"});function ui(e){return`data-base-ui-${e}`}var Gp=p(()=>{"use strict"});function Ac(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Pg);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Ze;let s=requestAnimationFrame(i);return Pg=s,()=>{Pg===s&&(cancelAnimationFrame(s),Pg=0)}}var Pg,L1=p(()=>{"use strict";Ot();Pg=0});function fI(e){return e?Io(e)?e.host:fI(e.parentNode):null}function QZ(e,t,n,{mark:o=!0}){let r=dI(t,e),i=o?uI(t,pI(r),new Set(r)):[],s=[],a=[];if(n){let d=dI(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);uI(t,pI(c),new Set(c)).forEach(u=>{let m=u.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(qp.get(u)||0)+1;qp.set(u,h),s.push(u),h===1&&g&&Ig.add(u),g||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Yp.get(d)||0)+1;Yp.set(d,c),a.push(d),c===1&&d.setAttribute(cI,"")}),D1+=1,()=>{s.forEach(d=>{let c=(qp.get(d)||0)-1;qp.set(d,c),c||(Ig.has(d)||d.removeAttribute("aria-hidden"),Ig.delete(d))}),o&&a.forEach(d=>{let c=(Yp.get(d)||0)-1;Yp.set(d,c),c||d.removeAttribute(cI)}),D1-=1,D1||(qp=new WeakMap,Ig=new WeakSet,Yp=new WeakMap)}}function V1(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Ie(e[0]).body;return QZ(e,r,n,{mark:o})}var cI,qp,Ig,Yp,D1,dI,pI,uI,mI=p(()=>{"use strict";kt();an();cI="data-base-ui-inert",qp=new WeakMap,Ig=new WeakSet,Yp=new WeakMap,D1=0;dI=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=fI(n);return e.contains(o)?o:null}).filter(n=>n!=null),pI=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},uI=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Zt(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var gI,Ng,eJ,tJ,lme,cme,hI,bI,xI,pl=p(()=>{"use strict";gI={style:{transition:"none"}},Ng="data-base-ui-click-trigger",eJ="data-base-ui-swipe-ignore",tJ="data-swipe-ignore",lme=`[${eJ}]`,cme=`[${tJ}]`,hI={fallbackAxisSide:"none"},bI={fallbackAxisSide:"end"},xI={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Mg(e={}){let{ref:t,container:n,componentProps:o=Je,elementProps:r}=e,i=Ys(),a=B1()?.portalNode,[d,c]=It.useState(null),[f,u]=It.useState(null),m=Z(b=>{b!==null&&u(b)}),g=It.useRef(null);q(()=>{if(n===null){g.current&&(g.current=null,u(null),c(null));return}let b=(n&&(og(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,u(null),c(null));return}g.current!==b&&(g.current=b,u(null),c(b))},[n,a]);let h=de("div",o,{ref:[t,m],props:[{id:i,[nJ]:""},r]}),w=d&&h?H1.createPortal(h,d):null;return{node:f,nodeId:It.isValidElement(h)?h.props.id:void 0,subtree:w}}var It,H1,ul,yI,B1,nJ,Kp,Ag=p(()=>{"use strict";"use client";It=l(D(),1),H1=l(Pr(),1);kt();li();al();Np();Ve();rt();Ot();P1();Tg();Tt();Pt();Gp();qe();pl();ul=l(k(),1),yI=It.createContext(null),B1=()=>It.useContext(yI),nJ=ui("portal");Kp=It.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:f,nodeId:u,subtree:m}=Mg({container:a,ref:n,componentProps:t,elementProps:c}),g=It.useRef(null),h=It.useRef(null),w=It.useRef(null),b=It.useRef(null),[x,y]=It.useState(null),_=It.useRef(!1),v=x?.modal,S=x?.open,C=!!x&&!x.modal&&x.open&&!!f;It.useEffect(()=>{if(!f||v)return;function T(P){f&&P.relatedTarget&&dl(P)&&(P.type==="focusin"?_.current&&(A1(f),_.current=!1):(lI(f),_.current=!0))}return On(Ne(f,"focusin",T,!0),Ne(f,"focusout",T,!0))},[f,v]),q(()=>{!f||S!==!0||!_.current||(A1(f),_.current=!1)},[S,f]);let E=It.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:w,afterInsideRef:b,portalNode:f,setFocusManagerState:y}),[f]);return(0,ul.jsxs)(It.Fragment,{children:[m,(0,ul.jsxs)(yI.Provider,{value:E,children:[C&&f&&(0,ul.jsx)(Pc,{"data-type":"outside",ref:g,onFocus:T=>{if(dl(T,f))w.current?.focus();else{let P=x?x.domReference:null;Eg(P)?.focus()}}}),C&&f&&(0,ul.jsx)("span",{role:d,"aria-owns":u,style:xI}),f&&H1.createPortal(s,f),C&&f&&(0,ul.jsx)(Pc,{"data-type":"outside",ref:h,onFocus:T=>{if(dl(T,f))b.current?.focus();else{let P=x?x.domReference:null;Cg(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,me(ie.focusOut,T.nativeEvent))}}})]})]})})});function wI(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var vI=p(()=>{"use strict"});var fl,oJ,rJ,iJ,ta,rr,is=p(()=>{"use strict";"use client";fl=l(D(),1),oJ=l(k(),1),rJ=fl.createContext(null),iJ=fl.createContext(null),ta=()=>fl.useContext(rJ)?.id||null,rr=e=>{let t=fl.useContext(iJ);return e??t}});function sJ(e,t){let n=Qe(ct(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(ci(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function F1(){na=na.filter(e=>e.deref()?.isConnected)}function SI(e){F1(),e&&Zt(e)!=="body"&&(na.push(new WeakRef(e)),na.length>_I&&(na=na.slice(-_I)))}function RI(){return F1(),na[na.length-1]?.deref()}function aJ(e){return e?kg(e)?e:$p(e)[0]||e:null}function kI(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=M1(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return kg(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Zp(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:w}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:_,dataRef:v}=t.context,S=Z(()=>v.current.floatingContext?.nodeId),C=r===!1,E=Bp(x)&&C,T=ft(r),P=ft(i),A=ft(s),R=ft(f),O=ft(b),N=rr(h),L=B1(),I=_n.useRef(!1),M=_n.useRef(!1),j=_n.useRef(!1),B=_n.useRef(null),V=_n.useRef(""),F=_n.useRef(""),G=_n.useRef(null),W=_n.useRef(null),Y=po(G,g,L?.beforeInsideRef),z=po(W,L?.afterInsideRef),U=xt(),K=xt(),J=Gn(),he=L!=null,re=sl(y),ye=Z((ne=re)=>ne?$p(ne):[]),Te=Z(()=>w?.().filter(ne=>ne!=null)??[]);_n.useEffect(()=>{if(o||!d)return;function ne(le){le.key==="Tab"&&fe(re,ln(Ie(re)))&&ye().length===0&&!E&&go(le)}let be=Ie(re);return Ne(be,"keydown",ne)},[o,re,d,E,ye]),_n.useEffect(()=>{if(o||!b)return;let ne=Ie(re);function be(){j.current=!1}function le(at){let pe=ct(at),He=Te(),ae=fe(y,pe)||fe(x,pe)||fe(L?.portalNode,pe)||He.some(Me=>Me===pe||fe(Me,pe));j.current=!ae,F.current=at.pointerType||"keyboard",Mr(pe,`[${Ng}]`)&&(M.current=!0,K.start(0,()=>{M.current=!1}))}function Pe(){F.current="keyboard"}return On(Ne(ne,"pointerdown",le,!0),Ne(ne,"pointerup",be,!0),Ne(ne,"pointercancel",be,!0),Ne(ne,"keydown",Pe,!0),be)},[o,y,x,re,b,L,K,Te]),_n.useEffect(()=>{if(o||!c)return;let ne=Ie(re);function be(){M.current=!0,K.start(0,()=>{M.current=!1})}function le(He){let ae=ct(He);kg(ae)&&(B.current=ae)}function Pe(He){let ae=He.relatedTarget,Me=He.currentTarget,We=ct(He);d&&ae==null&&We!=null&&fe(y,We)&&SI(We),queueMicrotask(()=>{let ht=S(),$=t.context.triggerElements,Q=Te(),Ae=ae?.hasAttribute(ui("focus-guard"))&&[G.current,W.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,Nr(m),Nr(u)].includes(ae),oe=!(fe(x,ae)||fe(y,ae)||fe(ae,y)||fe(L?.portalNode,ae)||Q.some(ue=>ue===ae||fe(ue,ae))||$.hasMatchingElement(ue=>fe(ue,ae))||Ae||N&&(or(N.nodesRef.current,ht).find(ue=>fe(ue.context?.elements.floating,ae)||fe(ue.context?.elements.domReference,ae))||O1(N.nodesRef.current,ht).find(ue=>[ue.context?.elements.floating,sl(ue.context?.elements.floating)].includes(ae)||ue.context?.elements.domReference===ae)));if(Me===x&&re&&kI(re),a&&Me!==x&&!cl(We)&&ln(ne)===ne.body){if(Ye(re)&&(re.focus(),a==="popup")){J.request(()=>{re.focus()});return}let ue=ye(),Xe=B.current,wt=(Xe&&ue.includes(Xe)?Xe:null)||ue[ue.length-1]||re;Ye(wt)&&wt.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(E||!d)&&ae&&oe&&!M.current&&(E||ae!==RI())&&(I.current=!0,t.setOpen(!1,me(ie.focusOut,He)))})}function at(){j.current||(v.current.insideReactTree=!0,U.start(0,()=>{v.current.insideReactTree=!1}))}let pe=Ye(x)?x:null;if(!(!y&&!pe))return On(pe&&Ne(pe,"focusout",Pe),pe&&Ne(pe,"pointerdown",be),y&&Ne(y,"focusin",le),y&&Ne(y,"focusout",Pe),y&&L&&Ne(y,"focusout",at,!0))},[o,x,y,re,d,N,L,t,c,a,ye,E,S,v,U,K,J,u,m,Te]),_n.useEffect(()=>{if(o||!y||!b)return;let ne=Array.from(L?.portalNode?.querySelectorAll(`[${ui("portal")}]`)||[]),le=(N?O1(N.nodesRef.current,S()):[]).find(Me=>Bp(Me.context?.elements.domReference||null))?.context?.elements.domReference,at=[...[y,...ne,G.current,W.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...Te()],le,Nr(m),Nr(u),E?x:null].filter(Me=>Me!=null),pe=V1(at,{ariaHidden:d||E,mark:!1}),He=[y,...ne].filter(Me=>Me!=null),ae=V1(He);return()=>{ae(),pe()}},[b,o,x,y,d,L,E,N,S,u,m,Te]),q(()=>{if(!b||o||!Ye(re))return;V.current="",F.current="";let ne=Ie(re),be=ln(ne);queueMicrotask(()=>{let le=T.current,Pe=typeof le=="function"?le(R.current||""):le;if(Pe===void 0||Pe===!1||fe(re,be))return;let pe=null,He=()=>(pe==null&&(pe=ye(re)),pe[0]||re),ae;Pe===!0||Pe===null?ae=He():ae=Nr(Pe),ae=ae||He();let Me=fe(re,ln(ne)),We=v.current.openEvent,ht=We?.type==="mousedown"&&ci(We);Ac(ae,{sync:ht,preventScroll:ae===re,shouldFocus(){if(!O.current)return!1;if(Me)return!0;let $=ln(ne);return!($!==ae&&fe(re,$))}})})},[o,b,re,ye,T,R,O,v]);let ce=_n.useRef(null);q(()=>{if(o||!re){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ne=Ie(re),be=ln(ne),le=R.current==null;SI(be);function Pe(pe){if(pe.open||(V.current=sJ(pe.nativeEvent,F.current)),(pe.reason===ie.focusOut&&pe.triggerElement?.hasAttribute(ui("focus-guard"))||pe.reason===ie.triggerHover&&pe.nativeEvent.type==="mouseleave")&&(I.current=!0),pe.reason===ie.outsidePress)if(pe.nested)I.current=!1;else if(ci(pe.nativeEvent)||kc(pe.nativeEvent))I.current=!1;else{let He=!1;Ie(re).createElement("div").focus({get preventScroll(){return He=!0,!1}}),He?I.current=!1:I.current=!0}}_.on("openchange",Pe);function at(pe){let He=P.current,ae=typeof He=="function"?He(pe):He;if(ae===void 0||ae===!1)return null;ae===null&&(ae=!0);let Me=x?.isConnected?x:null,We=be?.isConnected&&Zt(be)!=="body"?be:null,ht=le?We||Me:Me||We;return ht||(ht=RI()||null),typeof ae=="boolean"?ht:Nr(ae)||ht||null}return()=>{_.off("openchange",Pe);let pe=ln(ne),He=Te(),ae=fe(y,pe)||He.some(Q=>Q===pe||fe(Q,pe))||N&&or(N.nodesRef.current,S(),!1).some(Q=>fe(Q.context?.elements.floating,pe)),Me=P.current,We=V.current,ht=at(We),$={cancelled:!1};ce.current=$,queueMicrotask(()=>{ce.current===$&&(ce.current=null);let Q=aJ(ht),Ae=A.current??typeof Me!="boolean";if(!$.cancelled&&Me&&!I.current&&Ye(Q)&&(!(!Ae&&Q!==pe&&pe!==ne.body)||ae)){let oe={preventScroll:!0};We==="keyboard"&&(oe.focusVisible=!0),Q.focus(oe)}I.current=!1})}},[o,y,re,P,A,R,_,N,x,S,Te]),q(()=>{if(!mt.engine.webkit||b||!y)return;let ne=ln(Ie(y));!Ye(ne)||!es(ne)||fe(y,ne)&&ne.blur()},[b,y]),q(()=>{if(!(o||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{L.setFocusManagerState(null)}},[o,L,d,b,t,c,x]),q(()=>{if(!(o||!re))return kI(re),()=>{queueMicrotask(F1)}},[o,re]);let we=!o&&(d?!E:!0)&&(he||d);return(0,Xp.jsxs)(_n.Fragment,{children:[we&&(0,Xp.jsx)(Pc,{"data-type":"inside",ref:Y,onFocus:ne=>{if(d){let be=ye();Ac(be[be.length-1])}else L?.portalNode&&(I.current=!1,dl(ne,L.portalNode)?Cg(x)?.focus():Nr(m??L.beforeOutsideRef)?.focus())}}),n,we&&(0,Xp.jsx)(Pc,{"data-type":"inside",ref:z,onFocus:ne=>{d?Ac(ye()[0]):L?.portalNode&&(c&&(I.current=!0),dl(ne,L.portalNode)?Eg(x)?.focus():Nr(u??L.afterOutsideRef)?.focus())}})]})}var _n,Xp,_I,na,CI=p(()=>{"use strict";"use client";_n=l(D(),1);kt();li();al();Za();Xs();rt();Ve();Mn();tr();ni();an();P1();Yn();nr();Tg();Mc();Nc();Tt();Pt();Gp();L1();mI();Ag();is();pl();Wv();Xp=l(k(),1);_I=20,na=[]});function Qp(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=ie.triggerPress}=t,c=e.context.dataRef,f=Jp.useRef(void 0),u=Gn(),m=xt(),g=Jp.useMemo(()=>{function h(b,x,y,_){let v=me(d,x,y);b&&_==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function w(b,x,y){let _=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:_&&(typeof s=="function"?s():s)?!y(_.type):!1}return{onPointerDown(b){f.current=Mo(b.pointerType,!0)&&kc(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=f.current,y=b.nativeEvent,_=e.select("open");if(b.button!==0||o==="click"||Mo(x,!0)&&i)return;let v=w(_,b.currentTarget,T=>T==="click"||T==="mousedown"),S=ct(y),C=es(S);if(C||x==="virtual"){h(v,y,C?S:b.currentTarget,x);return}let E=b.currentTarget;u.request(()=>{h(v,y,E,x)})},onClick(b){if(o==="mousedown-only")return;let x=f.current;if(o==="mousedown"&&x){f.current=void 0;return}if(Mo(x,!0)&&i)return;let y=e.select("open"),_=w(y,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(_,b.nativeEvent,b.currentTarget,x)},onKeyDown(){f.current=void 0}}},[c,o,i,d,e,s,r,u,m,a]);return Jp.useMemo(()=>n?{reference:g}:Je,[n,g])}var Jp,EI=p(()=>{"use strict";"use client";Jp=l(D(),1);ni();Mn();Ot();Yn();nr();Tt();Pt()});function lJ(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,m-=o||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:f,x:u,y:m,top:m,right:u+c,bottom:m+f,left:u}}}}function TI(e){return e!=null&&e.clientX!=null}function j1(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=bo.useRef(!1),c=bo.useRef(null),[f,u]=bo.useState(),[m,g]=bo.useState([]),h=Z(_=>{e.set("positionReference",_)}),w=Z((_,v,S)=>{d.current||a.current.openEvent&&!TI(a.current.openEvent)||e.set("positionReference",lJ(S??s,{x:_,y:v,axis:o,dataRef:a,pointerType:f}))}),b=Z(_=>{r?c.current||(w(_.clientX,_.clientY,_.currentTarget),g([])):w(_.clientX,_.clientY,_.currentTarget)}),x=Mo(f)?i:r;bo.useEffect(()=>{if(!n){h(s);return}if(!x)return;function _(){c.current?.(),c.current=null}let v=Qe(i);function S(C){let E=ct(C);fe(i,E)?_():w(C.clientX,C.clientY)}return!a.current.openEvent||TI(a.current.openEvent)?c.current=Ne(v,"mousemove",S):h(s),_},[x,n,i,a,s,e,w,h,m]),bo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),bo.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),bo.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=bo.useMemo(()=>{function _(v){u(v.pointerType)}return{onPointerDown:_,onPointerEnter:_,onMouseMove:b,onMouseEnter:b}},[b]);return bo.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var bo,PI=p(()=>{"use strict";"use client";bo=l(D(),1);li();rt();kt();Yn();nr()});function cJ(){return!1}function dJ(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function ml(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=cJ,bubbles:a,externalTree:d}=t,c=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,g=rr(d),h=Z(typeof r=="function"?r:()=>!1),w=typeof r=="function"?h:r,b=w!==!1,x=Z(()=>i),{escapeKey:y,outsidePress:_}=dJ(a),v=Ln.useRef(!1),S=Ln.useRef(!1),C=Ln.useRef(!1),E=Ln.useRef(!1),T=Ln.useRef(!1),P=Ln.useRef(""),A=Ln.useRef(null),R=xt(),O=xt(),N=xt(),L=Z(()=>{O.clear(),u.current.insideReactTree=!1}),I=Z(z=>{let U=u.current.floatingContext?.nodeId;return(g?or(g.nodesRef.current,U):[]).some(J=>J.context?.open&&!J.context.dataRef.current[z])}),M=Z(z=>hg(z,e.select("floatingElement"))||hg(z,e.select("domReferenceElement"))),j=Z(z=>{s()&&e.setOpen(!1,me(ie.triggerPress,z.nativeEvent))}),B=Z(z=>{if(!c||!n||!o||z.key!=="Escape")return;let U=LP(z)?z.nativeEvent:z;if(T.current||U.isComposing||!y&&I("__escapeKeyBubbles"))return;let K=me(ie.escapeKey,U);e.setOpen(!1,K),K.isCanceled||z.preventDefault(),!y&&!K.isPropagationAllowed&&z.stopPropagation()}),V=Z(()=>{u.current.insideReactTree=!0,O.start(0,L)}),F=Z(z=>{if(!c||!n||z.button!==0)return;let U=ct(z.nativeEvent);fe(e.select("floatingElement"),U)&&(v.current||(v.current=!0,S.current=!1))}),G=Z(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(S.current=!0)});Ln.useEffect(()=>{function z(U){U.open||(E.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Ln.useEffect(()=>L,[L]),Ln.useEffect(()=>{if(!c||!n)return c||(E.current=!1,T.current=!1,P.current="",A.current=null),L;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=_;let z=new qn,U=Ie(f);function K(){N.clear(),T.current=!0}function J(){T.current=!0,N.start(mt.engine.webkit?5:0,()=>{T.current=!1})}function he(){C.current=!0,z.start(0,()=>{C.current=!1})}function re(){v.current=!1,S.current=!1}function ye(){let $=P.current,Q=$==="pen"||!$?"mouse":$,Ae=x(),oe=typeof Ae=="function"?Ae():Ae;return typeof oe=="string"?oe:oe[Q]}function Te($){let Q=ye();return Q==="intentional"&&$.type!=="click"||Q==="sloppy"&&$.type==="click"}function ce($){let Q=u.current.floatingContext?.nodeId,Ae=g&&or(g.nodesRef.current,Q).some(oe=>hg($,oe.context?.elements.floating));return M($)||Ae}function we($){if(Te($)){$.type!=="click"&&!M($)&&(z.clear(),C.current=!1),L();return}if(u.current.insideReactTree){L();return}let Q=ct($),Ae=`[${ui("inert")}]`,oe=Be(Q)?Q.getRootNode():null,ue=Array.from((Io(oe)?oe:Ie(e.select("floatingElement"))).querySelectorAll(Ae)),Xe=e.context.triggerElements;if(Q&&(Xe.hasElement(Q)||Xe.hasMatchingElement(dt=>fe(dt,Q))))return;let wt=Be(Q)?Q:null;for(;wt&&!ai(wt);){let dt=ii(wt);if(ai(dt)||!Be(dt))break;wt=dt}if(!(ue.length&&Be(Q)&&!jP(Q)&&!fe(Q,e.select("floatingElement"))&&ue.every(dt=>!fe(wt,dt)))){if(Ye(Q)&&!("touches"in $)){let dt=ai(Q),Kt=sn(Q),Un=/auto|scroll/,ti=dt||Un.test(Kt.overflowX),ao=dt||Un.test(Kt.overflowY),Tn=ti&&Q.clientWidth>0&&Q.scrollWidth>Q.clientWidth,Pn=ao&&Q.clientHeight>0&&Q.scrollHeight>Q.clientHeight,Wn=Kt.direction==="rtl",lo=Pn&&(Wn?$.offsetX<=Q.offsetWidth-Q.clientWidth:$.offsetX>Q.clientWidth),Mt=Tn&&$.offsetY>Q.clientHeight;if(lo||Mt)return}if(!ce($)){if(ye()==="intentional"){if($.detail!==0&&!ci($)&&!E.current)return;if(C.current){z.clear(),C.current=!1;return}}typeof w=="function"&&!w($)||I("__outsidePressBubbles")||(e.setOpen(!1,me(ie.outsidePress,$)),L())}}}function ne($){ye()!=="sloppy"||$.pointerType==="touch"||!e.select("open")||!n||M($)||we($)}function be($){if(ye()!=="sloppy"||!e.select("open")||!n||M($))return;let Q=$.touches[0];Q&&(A.current={startTime:Date.now(),startX:Q.clientX,startY:Q.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},R.start(1e3,()=>{A.current&&(A.current.dismissOnTouchEnd=!1,A.current.dismissOnMouseDown=!1)}))}function le($,Q){let Ae=ct($);if(!Ae)return;let oe=Ne(Ae,$.type,()=>{Q($),oe()})}function Pe($){P.current="touch",le($,be)}function at($){R.clear(),$.type==="pointerdown"&&($.button===0&&(E.current=!0),P.current=$.pointerType),!($.type==="mousedown"&&A.current&&!A.current.dismissOnMouseDown)&&le($,Q=>{Q.type==="pointerdown"?ne(Q):we(Q)})}function pe($){if($.type==="pointercancel"&&(E.current=!1),!v.current)return;let Q=S.current;if(re(),ye()==="intentional"){if($.type==="pointercancel"){Q&&he();return}if(!ce($)){if(Q){he();return}typeof w=="function"&&!w($)||(z.clear(),C.current=!0,L())}}}function He($){if(ye()!=="sloppy"||!A.current||M($))return;let Q=$.touches[0];if(!Q)return;let Ae=Math.abs(Q.clientX-A.current.startX),oe=Math.abs(Q.clientY-A.current.startY),ue=Math.sqrt(Ae*Ae+oe*oe);ue>5&&(A.current.dismissOnTouchEnd=!0),ue>10&&(we($),R.clear(),A.current=null)}function ae($){le($,He)}function Me($){ye()!=="sloppy"||!A.current||M($)||(A.current.dismissOnTouchEnd&&we($),R.clear(),A.current=null)}function We($){le($,Me)}let ht=On(o&&On(Ne(U,"keydown",B),Ne(U,"compositionstart",K),Ne(U,"compositionend",J)),b&&On(Ne(U,"click",at,!0),Ne(U,"pointerdown",at,!0),Ne(U,"pointerup",pe,!0),Ne(U,"pointercancel",pe,!0),Ne(U,"mousedown",at,!0),Ne(U,"mouseup",pe,!0),Ne(U,"touchstart",Pe,{capture:!0,passive:!0}),Ne(U,"touchmove",ae,{capture:!0,passive:!0}),Ne(U,"touchend",We,{capture:!0,passive:!0})));return()=>{ht(),z.clear(),re(),C.current=!1}},[u,f,o,b,w,c,n,y,_,B,L,x,I,M,g,e,R,N]);let W=Ln.useMemo(()=>({onKeyDown:B,onPointerDown:j,onClick:j}),[B,j]),Y=Ln.useMemo(()=>({onKeyDown:B,onPointerDown:G,onMouseDown:G,onClickCapture:V,onMouseDownCapture(z){V(),F(z)},onPointerDownCapture(z){V(),F(z)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,F,G]);return Ln.useMemo(()=>n?{reference:W,floating:Y,trigger:W}:{},[n,W,Y])}var Ln,II=p(()=>{"use strict";"use client";Ln=l(D(),1);li();al();an();rt();Mn();kt();tr();is();Tt();Pt();Gp();Yn();nr();Mc()});var NI=p(()=>{"use strict"});var Oc,Og=p(()=>{"use strict";on();Tt();Pt();Oc=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(tt(99,this.componentName,t,this.componentName));n.setOpen(!0,me(ie.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,me(ie.imperativeAction))}}});function MI(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),q(()=>{let u={open:a,floatingId:r,referenceElement:d,floatingElement:c};Be(d)&&(u.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(u.positionReference=d),o.update(u)},[a,r,d,c,o]),o.context.onOpenChange=f,o.context.nested=i,o}var AI=p(()=>{"use strict";"use client";Ve();kt()});function Lg(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=Z(r),{mounted:d,setMounted:c,transitionStatus:f}=oi(t,!1,!1,s),u=t?!1:o;q(()=>{t&&a(!1)},[t,a]);let m=z1.useRef(d),g=z1.useRef(!1),h=eg(),w=()=>{m.current=!1,c(!1),i()};q(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&w())});let b=Z(()=>{if(m.current){if(t){g.current=!0,h();return}w()}});return uo({enabled:d&&!t&&!u,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:b}}var z1,U1=p(()=>{"use strict";"use client";z1=l(D(),1);rt();Ve();t1();vc();qs()});function DI(e){return t=>t==="touch"?e.current:!0}function Dg(e,t=!1){let n=Ys(),o=ta()!=null,r=lt(()=>e(n,o)).current;return MI({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Vg({handle:e,store:t}){return q(()=>e.attachStore(t),[e,t]),null}function OI(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function pJ(e,t){let n=W1.useRef(null);return Z(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),OI(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),OI(t))})}function $1(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function G1(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function VI(e,t,n,o={}){let r=n.reason,i=r===ie.triggerHover,s=t&&r===ie.triggerFocus,a=!t&&(r===ie.triggerPress||r===ie.escapeKey),d=G1(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let f=$1(e.state,t,n.trigger,d()),u={...o.extraState,...f};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?LI.flushSync(c):c()}function Hg(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=pJ(e,n),s=Z(d=>{let c=n.select("open"),f=n.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...c?o:null};n.update(u);return}if(f==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(u)}}),a=Z(d=>{i(d),d&&s(d)});return q(()=>(a(t.current),()=>a(null)),[a,t,n,e]),q(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Bg(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=W1.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");q(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let m=e.context.triggerElements.getById(f);if(m)o.current=f,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===f?u=f:o.current=null)}}else o.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=me(ie.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function Fg(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=Lg({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return lt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function jg(e,t){e.useSyncedValues(t),q(()=>()=>{e.update({activeTriggerProps:Je,inactiveTriggerProps:Je,popupProps:Je})},[e])}function HI(e,t){q(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),q(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var W1,LI,Lc,q1=p(()=>{"use strict";"use client";W1=l(D(),1),LI=l(Pr(),1);Ot();Np();rt();Ve();Nn();fg();is();AI();U1();Tt();Pt();Lc={tabIndex:-1,[Lp]:""}});var fi,BI=p(()=>{"use strict";fi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var FI=p(()=>{"use strict"});function eu(){return{s:mJ,v:void 0,o:null,p:null}}function gJ(e){return e instanceof zI?e.deref():e}function hJ(e,t={}){let n=eu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,f=!1;function u(){a>=r&&(s=n,n=eu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,y=h;x<y;x++){let _=arguments[x];if(typeof _=="function"||typeof _=="object"&&_!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let S=v.get(_);S===void 0?(g=eu(),v.set(_,g)):g=S}else{let v=g.p;v===null&&(g.p=v=new Map);let S=v.get(_);S===void 0?(g=eu(),v.set(_,g),a++):g=S}}if(g.s===zg)return g.v;if(s!==null){let x=s;for(let y=0,_=h;y<_;y++){let v=arguments[y],S;if(typeof v=="function"||typeof v=="object"&&v!==null){let C=x.o;S=C!==null?C.get(v):void 0}else{let C=x.p;S=C!==null?C.get(v):void 0}if(S===void 0){x=null;break}x=S}if(x!==null&&x.s===zg){let y=g;return y.s=zg,y.v=x.v,u(),x.v}}let w=g,b=e.apply(null,arguments);if(c++,o){let x=gJ(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new zI(b):b}return w.s=zg,w.v=b,i&&u(),b}return m.clearCache=()=>{n=eu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function bJ(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function xJ(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function yJ(e){let t=Array.isArray(e[0])?e[0]:e;return xJ(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function UI(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),bJ(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let f={...n,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:g=hJ,argsMemoizeOptions:h=[]}=f,w=jI(m),b=jI(h),x=yJ(r),y=u(function(){return i++,c.apply(null,arguments)},...w),_=!0,v=g(function(){s++;let{length:C}=x,E=new Array(C);for(let T=0;T<C;T++)E[T]=x[T].apply(null,arguments);return a=y.apply(null,E),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function wJ(e){let t;return{get(n){return t&&e(t.key,n)?t.value:Y1},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function vJ(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return Y1}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:f}=c;for(let u=0;u<f;u++){let m=c[u];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function SJ(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function K1(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=_J,maxSize:r=1,resultEqualityCheck:i}=n,s=SJ(o),a=0,d=r<=1?wJ(s):vJ(r,s);function c(){let f=d.get(arguments);if(f===Y1){if(f=e.apply(null,arguments),a++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,a!==0&&a--)}d.put(arguments,f)}return f}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var uJ,fJ,zI,mJ,zg,Y1,jI,_J,X1=p(()=>{"use strict";uJ=class{constructor(e){this.value=e}deref(){return this.value}},fJ=()=>typeof WeakRef>"u"?uJ:WeakRef,zI=fJ(),mJ=0,zg=1;Y1=Symbol("NOT_FOUND");jI=e=>Array.isArray(e)?e:[e];_J=(e,t)=>e===t});var WI=p(()=>{"use strict";X1()});var $I,RJ,kJ,phe,GI=p(()=>{"use strict";on();X1();WI();$I={maxSize:1,equalityCheck:Object.is},RJ=UI({memoize:K1,memoizeOptions:$I}),kJ=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...$I,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[u=>u,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(tt(2));return(u,m,g,h)=>{let w=u.__cacheKey__;w||(w={id:i},u.__cacheKey__=w,i+=1);let b=r.get(w);if(!b){let x=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>y[0],s];break}case 2:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(x=[...x,n]),b=RJ(...x),b.selectorArgs=y,r.set(w,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(u);case 1:return b(u,m);case 2:return b(u,m,g);default:return b(u,m,g,h)}}}},phe=kJ()});var YI=ut(qI=>{"use strict";var Dc=D();function CJ(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var EJ=typeof Object.is=="function"?Object.is:CJ,TJ=Dc.useState,PJ=Dc.useEffect,IJ=Dc.useLayoutEffect,NJ=Dc.useDebugValue;function MJ(e,t){var n=t(),o=TJ({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return IJ(function(){r.value=n,r.getSnapshot=t,Z1(r)&&i({inst:r})},[e,n,t]),PJ(function(){return Z1(r)&&i({inst:r}),e(function(){Z1(r)&&i({inst:r})})},[e]),NJ(n),n}function Z1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!EJ(e,n)}catch{return!0}}function AJ(e,t){return t()}var OJ=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?AJ:MJ;qI.useSyncExternalStore=Dc.useSyncExternalStore!==void 0?Dc.useSyncExternalStore:OJ});var tu=ut((mhe,KI)=>{"use strict";KI.exports=YI()});var ZI=ut(XI=>{"use strict";var Ug=D(),LJ=tu();function DJ(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var VJ=typeof Object.is=="function"?Object.is:DJ,HJ=LJ.useSyncExternalStore,BJ=Ug.useRef,FJ=Ug.useEffect,jJ=Ug.useMemo,zJ=Ug.useDebugValue;XI.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=BJ(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=jJ(function(){function d(g){if(!c){if(c=!0,f=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return u=h}return u=g}if(h=u,VJ(f,g))return h;var w=o(g);return r!==void 0&&r(h,w)?(f=g,h):(f=g,u=w)}var c=!1,f,u,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=HJ(e,i[0],i[1]);return FJ(function(){s.hasValue=!0,s.value=a},[a]),zJ(a),a}});var QI=ut((hhe,JI)=>{"use strict";JI.exports=ZI()});function t4(){return Q1}function n4(e){J1.push(e)}function nu(e){let t=(n,o)=>{let r=lt(UJ).current,i;try{Q1=r;for(let s of J1)s.before(r);i=e(n,o);for(let s of J1)s.after(r);r.didInitialize=!0}finally{Q1=void 0}return i};return t.displayName=e.displayName||e.name,t}function Wg(e){return e4.forwardRef(nu(e))}function UJ(){return{didInitialize:!1}}var e4,J1,Q1,Vc=p(()=>{"use strict";e4=l(D(),1);Nn();J1=[]});function $g(e,t,n,o,r){return $J(e,t,n,o,r)}function GJ(e,t,n,o,r){let i=o4.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,e0.useSyncExternalStore)(e.subscribe,i,i)}function qJ(e,t,n,o,r){let i=t4();if(!i)return GJ(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function YJ(e,t,n,o,r){return(0,r4.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var o4,e0,r4,WJ,$J,Gg=p(()=>{"use strict";o4=l(D(),1),e0=l(tu(),1),r4=l(QI(),1);zm();Vc();WJ=xc(19),$J=WJ?qJ:YJ;n4({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,e0.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var qg,t0=p(()=>{"use strict";Gg();qg=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return $g(this,t,n,o,r)}}});var gl,ir,i4=p(()=>{"use strict";"use client";gl=l(D(),1);t0();Gg();rt();Ve();Ot();ir=class extends qg{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){gl.useDebugValue(t);let o=this;q(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;q(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);q(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){gl.useDebugValue(t);let o=this,r=n!==void 0;q(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return gl.useDebugValue(t),$g(this,this.selectors[t],n,o,r)}useContextCallback(t,n){gl.useDebugValue(t);let o=Z(n??Ze);this.context[t]=o}useStateSetter(t){let n=gl.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var Yg,KJ,XJ,s4,a4=p(()=>{"use strict";"use client";Yg=l(D(),1),KJ=l(Pr(),1),XJ=l(tu(),1),s4=l(k(),1)});var Hc=p(()=>{"use strict";FI();GI();Gg();t0();i4();a4()});var ss=p(()=>{"use strict";Yn();Mc();nr();Nc();Tg()});var ZJ,Bc,n0=p(()=>{"use strict";Hc();vI();ss();ZJ={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Bc=class extends ir{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:wI(),nested:o,triggerElements:i},ZJ),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&DP(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function Xg(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Bc({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Je,inactiveTriggerProps:Je,popupProps:Je}}function c4(e,t){return t!==void 0&&Kg(e)&&ou(e)===t}function JJ(e,t){return c4(e,t)?!0:t!==void 0&&Kg(e)&&ou(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var ou,Kg,l4,Zg,d4=p(()=>{"use strict";Ot();n0();ou=e=>e.triggerIdProp??e.activeTriggerId,Kg=e=>e.openProp??e.open,l4=e=>(e.popupElement?.id??e.floatingId)||void 0;Zg={open:Kg,mounted:e=>e.mounted,transitionStatus:e=>Kg(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ou,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:l4,isTriggerActive:(e,t)=>t!==void 0&&ou(e)===t,isOpenedByTrigger:(e,t)=>c4(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ou(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>JJ(e,t)?l4(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function Jg(e){let t=o0.useCallback(o=>e===void 0?Ze:e.subscribeStore(o),[e]),n=o0.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,p4.useSyncExternalStore)(t,n,()=>e?.serverStore)}var o0,p4,u4=p(()=>{"use strict";"use client";o0=l(D(),1),p4=l(tu(),1);Ot()});var sr=p(()=>{"use strict";NI();Og();q1();BI();d4();u4()});function r0(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Ys(),i=ta()!=null,s=lt(()=>new Bc({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new fi,floatingId:r,syncOnly:!1,nested:i})).current;return q(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=Be(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var f4=p(()=>{"use strict";"use client";kt();Np();Ve();Nn();sr();is();n0()});function s0(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=mi.useRef(!1),a=mi.useRef(null),d=mi.useRef(!0),c=xt();mi.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let m=Qe(u);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ye(b)&&b===ln(Ie(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function w(){d.current=!1}return On(Ne(m,"blur",g),i0&&Ne(m,"keydown",h,!0),i0&&Ne(m,"pointerdown",w,!0))},[e,n]),mi.useEffect(()=>{if(!n)return;function u(m){if(m.reason===ie.triggerPress||m.reason===ie.escapeKey){let g=e.select("domReferenceElement");Be(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let f=mi.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;u()}let h=ct(m.nativeEvent);if(Be(h)){if(i0&&!m.relatedTarget){if(!d.current&&!es(h))return}else if(!zP(h))return}let w=Zs(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&w||!o){e.setOpen(!0,me(ie.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,me(ie.triggerFocus,b,x))})},onBlur(m){u();let g=m.relatedTarget,h=m.nativeEvent,w=Be(g)&&g.hasAttribute(ui("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=ln(Ie(b));!g&&x===b||fe(i.current.floatingContext?.refs.floating.current,x)||fe(b,x)||w||Zs(g??x,e.context.triggerElements)||e.setOpen(!1,me(ie.triggerFocus,h))})}}},[i,o,e,c]);return mi.useMemo(()=>n?{reference:f,trigger:f}:{},[n,f])}var mi,i0,m4=p(()=>{"use strict";"use client";mi=l(D(),1);li();tr();al();an();Mn();kt();Gp();Yn();Tt();Pt();i0=mt.os.mac&&mt.engine.webkit});function Fc(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Qg.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Qg.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function eh(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=Qg.get(n);i&&i!==e&&Fc(i),Fc(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,Qg.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function jc(e){let t=e.context.dataRef.current,n=lt(()=>t.hoverInteractionState??a0.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),yc(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var a0,Qg,th=p(()=>{"use strict";"use client";Wm();Nn();Mn();ss();a0=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new qn;restTimeout=new qn;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Qg=new WeakMap});function c0(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=rr(),f=ta(),u=jc(e),m=xt(),g=Z(()=>bg(d.current.openEvent?.type,u.interactedInside)),h=Z(()=>UP(d.current.openEvent?.type)),w=Z(()=>{Fc(u)});q(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,w())},[i,u,w]),l0.useEffect(()=>w,[w]),q(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&h()&&Be(a)&&s){let b=a,x=s,y=Ie(s),_=c?.nodesRef.current.find(E=>E.id===f)?.context?.elements.floating;_&&(_.style.pointerEvents="");let v=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,S=_!==x?_:null,C=u.handleCloseOptions?.getScope?.()??v??S??Mr(b,"[data-rootownerid]")??y.body;return eh(u,{scopeElement:C,referenceElement:b,floatingElement:x}),()=>{w()}}},[n,i,a,s,u,h,c,f,w]),l0.useEffect(()=>{if(!n)return;function b(){return!!(c&&f&&or(c.nodesRef.current,f).length>0)}function x(E){let T=Or(o,"close",u.pointerType),P=()=>{e.setOpen(!1,me(ie.triggerHover,E)),c?.events.emit("floating.closed",E)};T?u.openChangeTimeout.start(T,P):(u.openChangeTimeout.clear(),P())}function y(E){let T=ct(E);if(!k1(T)){u.interactedInside=!1;return}u.interactedInside=Mr(T,"[aria-haspopup]")!=null}function _(){u.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",S),w()}function v(E){if(b()&&c){c.events.on("floating.closed",S);return}if(Zs(E.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,P=E.relatedTarget;if(!(c&&T&&Be(P)&&or(c.nodesRef.current,T,!1).some(R=>fe(R.context?.elements.floating,P)))){if(u.handler){u.handler(E);return}w(),h()&&!g()&&x(E)}}function S(E){!c||!f||b()||m.start(0,()=>{c.events.off("floating.closed",S),e.setOpen(!1,me(ie.triggerHover,E)),c.events.emit("floating.closed",E)})}let C=s;return On(C&&Ne(C,"mouseenter",_),C&&Ne(C,"mouseleave",v),C&&Ne(C,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",S)})},[n,s,e,d,o,r,h,g,w,u,c,f,m])}var l0,g4=p(()=>{"use strict";"use client";l0=l(D(),1);li();al();Ve();an();rt();Mn();kt();Tt();Pt();is();Yn();Mc();th();Fp()});function d0(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=QJ,externalTree:c,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:w,events:b}=e.context,x=rr(c),y=jc(e),_=oa.useRef(!1),v=ft(r),S=ft(o),C=ft(s),E=ft(n),T=ft(g),P=ft(m),A=Z(()=>bg(w.current.openEvent?.type,y.interactedInside)),R=Z(()=>T.current?.()!==!1),O=Z((I,M,j)=>{let B=e.context.triggerElements;if(B.hasElement(M))return!I||!fe(I,M);if(!Be(j))return!1;let V=j;return B.hasMatchingElement(F=>fe(F,V))&&(!I||!fe(I,V))}),N=Z(()=>{if(!y.handler)return;Ie(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),L=Z(()=>{Fc(y)});return f&&(y.handleCloseOptions=r?.__options),oa.useEffect(()=>N,[N]),oa.useEffect(()=>{if(!n)return;function I(M){M.open?_.current=!1:(_.current=M.reason===ie.triggerHover,N(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",I),()=>{b.off("openchange",I)}},[n,b,y,N]),oa.useEffect(()=>{if(!n)return;function I(G,W=!0){let Y=Or(S.current,"close",y.pointerType);Y?y.openChangeTimeout.start(Y,()=>{e.setOpen(!1,me(ie.triggerHover,G)),x?.events.emit("floating.closed",G)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,me(ie.triggerHover,G)),x?.events.emit("floating.closed",G))}let M=d.current??(f?e.select("domReferenceElement"):null);if(!Be(M))return;function j(G){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Mo(y.pointerType))return;let W=C1(C.current),Y=Or(S.current,"open",y.pointerType),z=ct(G),U=G.currentTarget??null,K=e.select("domReferenceElement"),J=U;if(Be(z)&&!e.context.triggerElements.hasElement(z)){for(let le of e.context.triggerElements.elements())if(fe(le,z)){J=le;break}}Be(U)&&Be(K)&&!e.context.triggerElements.hasElement(U)&&fe(U,K)&&(J=K);let he=J==null?!1:O(K,J,z),re=e.select("open"),ye=P.current?.()??e.select("transitionStatus")==="ending",Te=!re&&ye&&_.current,ce=!he&&Be(J)&&Be(K)&&fe(K,J)&&Te,we=W>0&&!Y,ne=he&&(re||Te)||ce,be=!re||he;if(ne){R()&&e.setOpen(!0,me(ie.triggerHover,G,J));return}we||(Y?y.openChangeTimeout.start(Y,()=>{be&&R()&&e.setOpen(!0,me(ie.triggerHover,G,J))}):be&&R()&&e.setOpen(!0,me(ie.triggerHover,G,J)))}function B(G){if(A()){L();return}N();let W=e.select("domReferenceElement"),Y=Ie(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=w.current.floatingContext??u?.();if(Zs(G.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||y.openChangeTimeout.clear();let K=d.current;y.handler=v.current({...z,tree:x,x:G.clientX,y:G.clientY,onClose(){L(),N(),E.current&&!A()&&K===e.select("domReferenceElement")&&I(G,!0)}}),Y.addEventListener("mousemove",y.handler),y.handler(G);return}(y.pointerType==="touch"?!fe(e.select("floatingElement"),G.relatedTarget):!0)&&I(G)}function V(G){fe(M,G.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let F=h?Ne(M,"mouseout",V):void 0;return a?On(Ne(M,"mousemove",j,{once:!0}),Ne(M,"mouseenter",j),Ne(M,"mouseleave",B),F):On(Ne(M,"mouseenter",j),Ne(M,"mouseleave",B),F)},[N,L,w,S,e,n,v,y,f,O,A,i,a,C,d,x,E,u,P,R,h]),oa.useMemo(()=>{if(!n)return;function I(M){y.pointerType=M.pointerType}return{onPointerDown:I,onPointerEnter:I,onMouseMove(M){let{nativeEvent:j}=M,B=M.currentTarget,V=e.select("domReferenceElement"),F=e.select("open"),G=O(V,B,M.target);if(i&&!Mo(y.pointerType))return;if(F&&G&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let U=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;eh(y,{scopeElement:U,referenceElement:B,floatingElement:z})}}let W=C1(C.current);if(F&&!G||W===0||!G&&y.restTimeoutPending&&M.movementX**2+M.movementY**2<2)return;y.restTimeout.clear();function Y(){if(y.restTimeoutPending=!1,A())return;let z=e.select("open");!y.blockMouseMove&&(!z||G)&&R()&&e.setOpen(!0,me(ie.triggerHover,j,B))}y.pointerType==="touch"?h4.flushSync(()=>{Y()}):G&&F?Y():(y.restTimeoutPending=!0,y.restTimeout.start(W,Y))}}},[n,y,A,O,i,e,C,R])}var oa,h4,QJ,b4=p(()=>{"use strict";"use client";oa=l(D(),1),h4=l(Pr(),1);li();al();an();rt();Xs();kt();Tt();Pt();is();Yn();nr();th();Fp();QJ={current:null}});function x4(e){return mt.engine.webkit&&e.movementX===0&&e.movementY===0}function oh(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function nh(e,t){return oh(t,e===y1||e===ug,e===Dp||e===Vp)}function p0(e,t,n){return oh(t,e===ug,n?e===Dp:e===Vp)||e==="Enter"||e===" "||e===""}function eQ(e,t,n){return oh(t,n?e===Dp:e===Vp,e===ug)}function tQ(e,t,n,o){let r=n?e===Vp:e===Dp,i=e===y1;return t==="both"||t==="horizontal"&&o?e==="Escape":oh(t,r,i)}function u0(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:w=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:y,id:_,resetOnPointerLeave:v=!0,externalTree:S,nestedReturnFocusRef:C,grid:E}=t,T=E!=null,P=e.useState("open"),A=e.useState("floatingElement"),R=e.useState("domReferenceElement"),O=e.context.dataRef,N=sl(A),L=Bp(R),I=ft(N),M=ta(),j=rr(S),B=Sn.useRef(m),V=Sn.useRef(s??-1),F=Sn.useRef(null),G=Sn.useRef(!0),W=Z($=>{r(V.current===-1?null:V.current,$)}),Y=Sn.useRef(!!A),z=Sn.useRef(P),U=Sn.useRef(!1),K=Sn.useRef(!1),J=Sn.useRef(null),he=ft(w),re=ft(P),ye=ft(s),Te=ft(v),ce=Gn(),we=Gn(),ne=Z(()=>{ce.cancel();function $(ue){u||(J.current=Ac(ue,{sync:U.current,preventScroll:!0}))}let Q=n.current[V.current],Ae=K.current;Q&&$(Q),(U.current?ue=>ue():ue=>ce.request(ue))(()=>{let ue=n.current[V.current]||Q;if(!ue)return;Q||$(ue),He&&(Ae||!G.current)&&ue.scrollIntoView?.({block:"nearest",inline:"nearest"})})});q(()=>{O.current.orientation=b},[O,b]),q(()=>{P||(F.current=null),(!P||m!=="auto")&&(B.current=m)},[P,m]),q(()=>{i&&(P&&A?(V.current=s??-1,B.current&&s!=null&&(K.current=!0,W())):Y.current&&(V.current=-1,W()))},[i,P,A,s,W]),q(()=>{if(i){if(!P){U.current=!1;return}if(A)if(o==null){if(U.current=!1,ye.current!=null)return;if(Y.current&&(V.current=-1,ne()),(!z.current||!Y.current)&&B.current&&(F.current!=null||B.current===!0&&F.current==null)){let $=0,Q=()=>{n.current[0]==null?($<2&&($?oe=>we.request(oe):queueMicrotask)(Q),$+=1):(V.current=F.current==null||p0(F.current,x,f)||c?ll(n):Ic(n),F.current=null,W())};Q()}}else os(n.current,o)||(V.current=o,ne(),K.current=!1)}},[i,P,A,o,ye,c,n,x,f,W,ne,we]),q(()=>{if(!i||A||!j||u||!Y.current)return;let $=j.nodesRef.current,Q=$.find(ue=>ue.id===M)?.context?.elements.floating,Ae=ln(Ie(R??Q??null)),oe=$.some(ue=>ue.context&&fe(ue.context.elements.floating,Ae));Q&&!oe&&G.current&&Q.focus({preventScroll:!0})},[i,A,R,j,M,u]),q(()=>{z.current=P,Y.current=!!A});let be=o!=null,le=Z($=>{if(!re.current)return;let Q=n.current.indexOf($.currentTarget);Q!==-1&&(V.current!==Q||o!==Q)&&(V.current=Q,W($))}),Pe=Z(()=>y??j?.nodesRef.current.find($=>$.id===M)?.context?.dataRef?.current.orientation),at=Z(()=>ll(n,he.current)),pe=Z($=>{if(G.current=!1,U.current=!0,$.which===229||!re.current&&$.currentTarget===I.current)return;if(c&&tQ($.key,b,f,T)){nh($.key,Pe())||go($),e.setOpen(!1,me(ie.listNavigation,$.nativeEvent));let ue=C?.current??R;Ye(ue)&&ue.focus();return}o!=null&&o!==V.current&&!os(n.current,o)&&(V.current=o);let Q=V.current,Ae=ll(n,w),oe=Ic(n,w);if(L||($.key==="Home"&&(go($),V.current=Ae,W($)),$.key==="End"&&(go($),V.current=oe,W($))),E!=null){let ue=E($,V.current,n,b,d,f,w,Ae,oe);if(ue!=null&&ue!==V.current&&(V.current=ue,W($)),b==="both")return}if(nh($.key,b)){go($);let ue=ln($.currentTarget.ownerDocument);if(P&&!u&&fe($.currentTarget,ue)&&!n.current.some(dt=>dt!=null&&fe(dt,ue))){V.current=p0($.key,b,f)?Ae:oe,W($),o===V.current&&ne();return}let{index:Xe,wrapped:wt}=eI(n.current,Q,{decrement:!p0($.key,b,f),loopFocus:d,allowEscape:a,disabledIndices:w,minIndex:Ae,maxIndex:oe});wt&&(U.current=!1),V.current=Xe,W($)}}),He=Sn.useMemo(()=>({onFocus(Q){U.current=!0,le(Q)},onClick({currentTarget:Q}){u||Q.focus({preventScroll:!0})},onMouseMove(Q){x4(Q)||(U.current=!0,K.current=!1,g&&le(Q))},onPointerLeave(Q){if(!re.current||!G.current||Q.pointerType==="touch")return;U.current=!0;let Ae=Q.relatedTarget;if(!(!g||n.current.includes(Ae))&&Te.current&&(J.current?.(),J.current=null,V.current=-1,W(Q),!u)){let oe=I.current,ue=ln(Ie(oe));oe&&fe(oe,ue)&&oe.focus({preventScroll:!0})}}}),[le,re,I,g,n,W,Te,u]),ae=Sn.useMemo(()=>u&&P&&be&&{"aria-activedescendant":`${_}-${o}`},[u,P,be,_,o]),Me=Sn.useMemo(()=>({...L?{}:ae,onKeyDown($){if($.key==="Tab"&&$.shiftKey&&P&&!u){let Q=ct($.nativeEvent);if(Q&&!fe(I.current,Q))return;go($);let Ae=me(ie.focusOut,$.nativeEvent);e.setOpen(!1,Ae);let oe=C?.current??R;!Ae.isCanceled&&Ye(oe)&&oe.focus();return}pe($)},onPointerMove($){x4($)||(G.current=!0)}}),[ae,pe,I,L,e,P,u,R,C]),We=Sn.useMemo(()=>{function $(oe){e.setOpen(!0,me(ie.listNavigation,oe.nativeEvent,oe.currentTarget))}function Q(oe){m==="auto"&&ci(oe.nativeEvent)&&(B.current=!u)}function Ae(oe){B.current=m,m==="auto"&&kc(oe.nativeEvent)&&(B.current=!0)}return{onKeyDown(oe){let ue=e.select("open");G.current=!1;let Xe=oe.key.startsWith("Arrow"),wt=eQ(oe.key,Pe(),f),dt=nh(oe.key,ue?b:x),Kt=(c?wt:dt)||oe.key==="Enter"||oe.key.trim()==="";if(u&&ue&&(!c||es(oe.currentTarget)))return pe(oe);if(!(!ue&&!h&&Xe)){if(Kt){let Un=nh(oe.key,Pe());F.current=c&&Un?null:oe.key}if(c){wt&&(go(oe),ue?(V.current=at(),W(oe),u&&I.current?.focus()):$(oe));return}dt&&(ye.current!=null&&(V.current=ye.current),go(oe),!ue&&h?$(oe):pe(oe),ue&&W(oe))}},onFocus(oe){oe.target===oe.currentTarget&&e.select("open")&&!u&&(V.current=-1,W(oe))},onPointerDown:Ae,onPointerEnter:Ae,onMouseDown:Q,onClick:Q}},[pe,m,at,c,W,e,h,b,x,Pe,f,ye,u,I]),ht=Sn.useMemo(()=>({...ae,...We}),[ae,We]);return Sn.useMemo(()=>i?{reference:ht,floating:Me,item:He,trigger:We}:{},[i,ht,Me,We,He])}var Sn,y4=p(()=>{"use strict";"use client";Sn=l(D(),1);ni();Ve();an();rt();Xs();tr();kt();Tt();Pt();is();Nc();fg();Yn();L1();nr()});function f0(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:f=null}=t,u=Z(a),m=e.useState("open"),g=xt(),h=hl.useRef(""),w=hl.useRef(f??r??-1),b=hl.useRef(null),x=Z(v=>{function S(L){return o?.current[L]}function C(L){let I=S(L);return I&&!cl(I)||I?.matches(":disabled")?!1:s==null||!rs(Qo,L,s)}function E(L,I,M=0){if(L.length===0)return-1;let j=(M%L.length+L.length)%L.length,B=I.toLowerCase();for(let V=0;V<L.length;V+=1){let F=(j+V)%L.length;if(!(!L[F]?.toLowerCase().startsWith(B)||!C(F)))return F}return-1}let T=n.current;if(h.current.length>0&&v.key===" "&&(go(v),u?.(!0)),h.current.length>0&&h.current[0]!==" "&&E(T,h.current)===-1&&v.key!==" "&&u?.(!1),T==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(go(v),u?.(!0));let P=h.current==="";P&&(w.current=f??r??-1),T.every((L,I)=>L&&C(I)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",w.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",w.current=b.current,u?.(!1)});let O=((P?f??r??-1:w.current)??0)+1,N=E(T,h.current,O);N!==-1?(i?.(N,v),b.current=N):v.key!==" "&&(h.current="",u?.(!1))}),y=Z(v=>{let S=v.relatedTarget,C=e.select("domReferenceElement"),E=e.select("floatingElement");fe(C,S)||fe(E,S)||(g.clear(),h.current="",w.current=b.current,u?.(!1))});q(()=>{!m&&f!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",u?.(!1)))},[m,f,g,u]);let _=hl.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return hl.useMemo(()=>d?{reference:_,floating:_}:{},[d,_])}var hl,w4=p(()=>{"use strict";"use client";hl=l(D(),1);Ve();rt();Mn();Ot();Nc();Yn();nr()});function rh(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function ih(e,t,n,o,r,i,s,a,d,c){let f=!1;return rh(e,t,n,o,r,i)&&(f=!f),rh(e,t,r,i,s,a)&&(f=!f),rh(e,t,s,a,d,c)&&(f=!f),rh(e,t,d,c,n,o)&&(f=!f),f}function oQ(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function sh(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function m0(e={}){let{blockPointerEvents:t=!1}=e,n=new qn,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:f})=>{let u=s?.split("-")[0],m=!1,g=null,h=null,w=typeof performance<"u"?performance.now():0;function b(y,_){let v=performance.now(),S=v-w;if(g===null||h===null||S===0)return g=y,h=_,w=v,!1;let C=y-g,E=_-h,T=C*C+E*E,P=S*S*nQ;return g=y,h=_,w=v,T<P}function x(){n.clear(),d()}return function(_){n.clear();let v=a.domReference,S=a.floating;if(!v||!S||u==null||r==null||i==null)return;let{clientX:C,clientY:E}=_,T=ct(_),P=_.type==="mouseleave",A=fe(S,T),R=fe(v,T);if(A&&(m=!0,!P))return;if(R&&(m=!1,!P)){m=!0;return}if(P&&Be(_.relatedTarget)&&fe(S,_.relatedTarget))return;function O(){return!!(f&&or(f.nodesRef.current,c).length>0)}function N(){O()||x()}if(O())return;let L=v.getBoundingClientRect(),I=S.getBoundingClientRect(),M=r>I.right-I.width/2,j=i>I.bottom-I.height/2,B=I.width>L.width,V=I.height>L.height,F=(B?L:I).left,G=(B?L:I).right,W=(V?L:I).top,Y=(V?L:I).bottom;if(u==="top"&&i>=L.bottom-1||u==="bottom"&&i<=L.top+1||u==="left"&&r>=L.right-1||u==="right"&&r<=L.left+1){N();return}let z=!1;switch(u){case"top":z=sh(C,E,F,L.top+1,G,I.bottom-1);break;case"bottom":z=sh(C,E,F,I.top+1,G,L.bottom-1);break;case"left":z=sh(C,E,I.right-1,Y,L.left+1,W);break;case"right":z=sh(C,E,L.right-1,Y,I.left+1,W);break;default:}if(z)return;if(m&&!oQ(C,E,L)){N();return}if(!P&&b(C,E)){N();return}let U=!1;switch(u){case"top":{let K=B?vt/2:vt*4,J=B||M?r+K:r-K,he=B?r-K:M?r+K:r-K,re=i+vt+1,ye=M||B?I.bottom-vt:I.top,Te=M?B?I.bottom-vt:I.top:I.bottom-vt;U=ih(C,E,J,re,he,re,I.left,ye,I.right,Te);break}case"bottom":{let K=B?vt/2:vt*4,J=B||M?r+K:r-K,he=B?r-K:M?r+K:r-K,re=i-vt,ye=M||B?I.top+vt:I.bottom,Te=M?B?I.top+vt:I.bottom:I.top+vt;U=ih(C,E,J,re,he,re,I.left,ye,I.right,Te);break}case"left":{let K=V?vt/2:vt*4,J=V||j?i+K:i-K,he=V?i-K:j?i+K:i-K,re=r+vt+1,ye=j||V?I.right-vt:I.left,Te=j?V?I.right-vt:I.left:I.right-vt;U=ih(C,E,ye,I.top,Te,I.bottom,re,J,re,he);break}case"right":{let K=V?vt/2:vt*4,J=V||j?i+K:i-K,he=V?i-K:j?i+K:i-K,re=r-vt,ye=j||V?I.left+vt:I.right,Te=j?V?I.left+vt:I.right:I.left+vt;U=ih(C,E,re,J,re,he,ye,I.top,Te,I.bottom);break}default:}U?m||n.start(40,N):N()}};return o.__options={...e,blockPointerEvents:t},o}var v4,nQ,vt,_4=p(()=>{"use strict";kt();Mn();Yn();Mc();v4=.1,nQ=v4*v4,vt=.5});function S4(e,t,n){let{reference:o,floating:r}=e,i=ho(t),s=Wp(t),a=Up(s),d=vn(t),c=i==="y",f=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:f,y:o.y-r.height};break;case"bottom":g={x:f,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:u};break;case"left":g={x:o.x-r.width,y:u};break;default:g={x:o.x,y:o.y}}let h=Ao(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function R4(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:m=!1,padding:g=0}=pi(t,e),h=Rg(g),b=a[m?u==="floating"?"reference":"floating":u],x=ts(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:f,strategy:d})),y=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},S=ts(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:_,strategy:d}):y);return{top:(x.top-S.top+h.top)/v.y,bottom:(S.bottom-x.bottom+h.bottom)/v.y,left:(x.left-S.left+h.left)/v.x,right:(S.right-x.right+h.right)/v.x}}async function iQ(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=vn(n),a=Ao(n),d=ho(n)==="y",c=E4.has(s)?-1:1,f=i&&d?-1:1,u=pi(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*f,y:m*c}:{x:m*c,y:g*f}}var rQ,k4,C4,E4,T4,P4,I4,N4,M4=p(()=>{"use strict";ns();ns();rQ=50,k4=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:R4},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=S4(c,o,d),m=o,g=0,h={};for(let w=0;w<i.length;w++){let b=i[w];if(!b)continue;let{name:x,fn:y}=b,{x:_,y:v,data:S,reset:C}=await y({x:f,y:u,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});f=_??f,u=v??u,h[x]={...h[x],...S},C&&g<rQ&&(g++,typeof C=="object"&&(C.placement&&(m=C.placement),C.rects&&(c=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=S4(c,m,d)),w=-1)}return{x:f,y:u,placement:m,strategy:r,middlewareData:h}},C4=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:w=!0,...b}=pi(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=vn(r),y=ho(a),_=vn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),S=m||(_||!w?[jp(a)]:JP(a)),C=h!=="none";!m&&C&&S.push(...QP(a,w,h,v));let E=[a,...S],T=await d.detectOverflow(t,b),P=[],A=((o=i.flip)==null?void 0:o.overflows)||[];if(f&&P.push(T[x]),u){let L=ZP(r,s,v);P.push(T[L[0]],T[L[1]])}if(A=[...A,{placement:r,overflows:P}],!P.every(L=>L<=0)){var R,O;let L=(((R=i.flip)==null?void 0:R.index)||0)+1,I=E[L];if(I&&(!(u==="alignment"?y!==ho(I):!1)||A.every(B=>ho(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:L,overflows:A},reset:{placement:I}};let M=(O=A.filter(j=>j.overflows[0]<=0).sort((j,B)=>j.overflows[1]-B.overflows[1])[0])==null?void 0:O.placement;if(!M)switch(g){case"bestFit":{var N;let j=(N=A.filter(B=>{if(C){let V=ho(B.placement);return V===y||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,F)=>V+F,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:N[0];j&&(M=j);break}case"initialPlacement":M=a;break}if(r!==M)return{reset:{placement:M}}}return{}}}},E4=new Set(["left","top"]);T4=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await iQ(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},P4=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:_,y:v}=y;return{x:_,y:v}}},...c}=pi(e,t),f={x:n,y:o},u=await i.detectOverflow(t,c),m=ho(r),g=Sg(m),h=f[g],w=f[m],b=(y,_)=>_g(_+u[y==="y"?"top":"left"],_,_-u[y==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(w=b(m,w));let x=d.fn({...t,[g]:h,[m]:w});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},I4=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:f=!0,crossAxis:u=!0}=pi(e,t),m={x:r,y:i},g=ho(s),h=Sg(g),w=m[h],b=m[g],x=pi(c,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(f){let S=h==="y"?"height":"width",C=a.reference[h]-a.floating[S]+y.mainAxis,E=a.reference[h]+a.reference[S]-y.mainAxis;w<C?w=C:w>E&&(w=E)}if(u){var _,v;let S=h==="y"?"width":"height",C=E4.has(vn(s)),E=a.reference[g]-a.floating[S]+(C&&((_=d.offset)==null?void 0:_[g])||0)+(C?0:y.crossAxis),T=a.reference[g]+a.reference[S]+(C?0:((v=d.offset)==null?void 0:v[g])||0)-(C?y.crossAxis:0);b<E?b=E:b>T&&(b=T)}return{[h]:w,[g]:b}}}},N4=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=pi(e,t),d=await r.detectOverflow(t,a),c=vn(n),f=Ao(n),u=ho(n)==="y",{width:m,height:g}=o.floating,h,w;c==="top"||c==="bottom"?(h=c,w=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=c,h=f==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,y=Js(g-d[h],b),_=Js(m-d[w],x),v=t.middlewareData.shift,S=!v,C=y,E=_;v!=null&&v.enabled.x&&(E=x),v!=null&&v.enabled.y&&(C=b),S&&!f&&(u?E=m-2*Lr(d.left,d.right):C=g-2*Lr(d.top,d.bottom)),await s({...t,availableWidth:E,availableHeight:C});let T=await r.getDimensions(i.floating);return m!==T.width||g!==T.height?{reset:{rects:!0}}:{}}}}});function L4(e){let t=sn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ye(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Qs(n)!==i||Qs(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function h0(e){return Be(e)?e:e.contextElement}function zc(e){let t=h0(e);if(!Ye(t))return di(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=L4(t),s=(i?Qs(n.width):n.width)/o,a=(i?Qs(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function D4(e){let t=Qe(e);return!ig()||!t.visualViewport?sQ:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function aQ(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Qe(e)}function bl(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=h0(e),s=di(1);t&&(o?Be(o)&&(s=zc(o)):s=zc(e));let a=aQ(i,n,o)?D4(i):di(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&o){let m=Qe(i),g=Be(o)?Qe(o):o,h=m,w=sg(h);for(;w&&g!==h;){let b=zc(w),x=w.getBoundingClientRect(),y=sn(w),_=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*b.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,f*=b.x,u*=b.y,d+=_,c+=v,h=Qe(w),w=sg(h)}}return ts({width:f,height:u,x:d,y:c})}function ah(e,t){let n=Ap(e).scrollLeft;return t?t.left+n:bl(si(e)).left+n}function V4(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-ah(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function lQ(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=si(o),a=t?Mp(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=di(1),f=di(0),u=Ye(o);if((u||!i)&&((Zt(o)!=="body"||ol(s))&&(d=Ap(o)),u)){let g=bl(o);c=zc(o),f.x=g.x+o.clientLeft,f.y=g.y+o.clientTop}let m=s&&!u&&!i?V4(s,d):di(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+f.x+m.x,y:n.y*c.y-d.scrollTop*c.y+f.y+m.y}}function cQ(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function dQ(e){let t=Ap(e),n=e.ownerDocument.body,o=Lr(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Lr(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+ah(e),s=-t.scrollTop;return sn(n).direction==="rtl"&&(i+=Lr(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function uQ(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=Qe(e),i=si(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,f=0;if(s){let m=!ig()||t==="fixed";o?m||(c=-s.offsetLeft,f=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,f=s.offsetTop))}if(ah(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),w=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=pQ&&(a-=x)}return{width:a,height:d,x:c,y:f}}function fQ(e,t){let n=bl(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=zc(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function A4(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=uQ(e,n,t);else if(t==="document")o=dQ(si(e));else if(Be(t))o=fQ(t,n);else{let r=D4(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return ts(o)}function mQ(e,t){let n=t.get(e);if(n)return n;let o=Ks(e,[],!1).filter(a=>Be(a)&&Zt(a)!=="body"),r=null,i=sn(e).position==="fixed",s=i?ii(e):e;for(;Be(s)&&!ai(s);){let a=sn(s),d=rg(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=ii(s)}return t.set(e,o),o}function gQ(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Mp(t)?[]:mQ(t,this._c):[].concat(n),o],a=A4(t,s[0],r),d=a.top,c=a.right,f=a.bottom,u=a.left;for(let m=1;m<s.length;m++){let g=A4(t,s[m],r);d=Lr(g.top,d),c=Js(g.right,c),f=Js(g.bottom,f),u=Lr(g.left,u)}return{width:c-u,height:f-d,x:u,y:d}}function hQ(e){let{width:t,height:n}=L4(e);return{width:t,height:n}}function bQ(e,t,n){let o=Ye(t),r=si(t),i=n==="fixed",s=bl(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=di(0);if((o||!i)&&((Zt(t)!=="body"||ol(r))&&(a=Ap(t)),o)){let m=bl(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=ah(r));let c=r&&!o&&!i?V4(r,a):di(0),f=s.left+a.scrollLeft-d.x-c.x,u=s.top+a.scrollTop-d.y-c.y;return{x:f,y:u,width:s.width,height:s.height}}function g0(e){return sn(e).position==="static"}function O4(e,t){if(!Ye(e)||sn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return si(e)===n&&(n=n.ownerDocument.body),n}function H4(e,t){let n=Qe(e);if(Mp(e))return n;if(!Ye(e)){let r=ii(e);for(;r&&!ai(r);){if(Be(r)&&!g0(r))return r;r=ii(r)}return n}let o=O4(e,t);for(;o&&lP(o)&&g0(o);)o=O4(o,t);return o&&ai(o)&&g0(o)&&!rg(o)?n:o||cP(e)||n}function yQ(e){return sn(e).direction==="rtl"}function B4(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function wQ(e,t,n){let o=null,r,i=si(e);function s(){var f;clearTimeout(r),(f=o)==null||f.disconnect(),o=null}function a(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:w,height:b}=m;if(f||t(),!w||!b)return;let x=zp(h),y=zp(i.clientWidth-(g+w)),_=zp(i.clientHeight-(h+b)),v=zp(g),C={rootMargin:-x+"px "+-y+"px "+-_+"px "+-v+"px",threshold:Lr(0,Js(1,u))||1},E=!0;function T(P){let A=P[0].intersectionRatio;if(!B4(m,e.getBoundingClientRect()))return a();if(A!==u){if(!E)return a();A?a(!1,A):r=setTimeout(()=>{a(!1,1e-7)},1e3)}E=!1}try{o=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{o=new IntersectionObserver(T,C)}o.observe(e)}let d=Qe(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function iu(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=h0(e),f=r||i?[...c?Ks(c):[],...t?Ks(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let u=c&&a?wQ(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var _;(_=g)==null||_.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,w=d?bl(e):null;d&&b();function b(){let x=bl(e);w&&!B4(w,x)&&n(),w=x,h=requestAnimationFrame(b)}return n(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),u?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var sQ,pQ,xQ,ru,F4,j4,z4,U4,W4,lh,b0=p(()=>{"use strict";M4();ns();kt();sQ=di(0);pQ=25;xQ=async function(e){let t=this.getOffsetParent||H4,n=this.getDimensions,o=await n(e.floating);return{reference:bQ(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};ru={convertOffsetParentRelativeRectToViewportRelativeRect:lQ,getDocumentElement:si,getClippingRect:gQ,getOffsetParent:H4,getElementRects:xQ,getClientRects:cQ,getDimensions:hQ,getScale:zc,isElement:Be,isRTL:yQ};F4=T4,j4=P4,z4=C4,U4=N4,W4=I4,lh=(e,t,n)=>{let o=new Map,r=n??{},i={...ru,...r.platform,_c:o};return k4(e,t,{...r,platform:i})}});function dh(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!dh(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!dh(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Y4(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function $4(e,t){let n=Y4(e);return Math.round(t*n)/n}function x0(e){let t=Qt.useRef(e);return ch(()=>{t.current=e}),t}function K4(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[f,u]=Qt.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=Qt.useState(o);dh(m,o)||g(o);let[h,w]=Qt.useState(null),[b,x]=Qt.useState(null),y=Qt.useCallback(B=>{B!==C.current&&(C.current=B,w(B))},[]),_=Qt.useCallback(B=>{B!==E.current&&(E.current=B,x(B))},[]),v=i||h,S=s||b,C=Qt.useRef(null),E=Qt.useRef(null),T=Qt.useRef(f),P=d!=null,A=x0(d),R=x0(r),O=x0(c),N=Qt.useCallback(()=>{if(!C.current||!E.current)return;let B={placement:t,strategy:n,middleware:m};R.current&&(B.platform=R.current),lh(C.current,E.current,B).then(V=>{let F={...V,isPositioned:O.current!==!1};L.current&&!dh(T.current,F)&&(T.current=F,q4.flushSync(()=>{u(F)}))})},[m,t,n,R,O]);ch(()=>{c===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[c]);let L=Qt.useRef(!1);ch(()=>(L.current=!0,()=>{L.current=!1}),[]),ch(()=>{if(v&&(C.current=v),S&&(E.current=S),v&&S){if(A.current)return A.current(v,S,N);N()}},[v,S,N,A,P]);let I=Qt.useMemo(()=>({reference:C,floating:E,setReference:y,setFloating:_}),[y,_]),M=Qt.useMemo(()=>({reference:v,floating:S}),[v,S]),j=Qt.useMemo(()=>{let B={position:n,left:0,top:0};if(!M.floating)return B;let V=$4(M.floating,f.x),F=$4(M.floating,f.y);return a?{...B,transform:"translate("+V+"px, "+F+"px)",...Y4(M.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:V,top:F}},[n,a,M.floating,f.x,f.y]);return Qt.useMemo(()=>({...f,update:N,refs:I,elements:M,floatingStyles:j}),[f,N,I,M,j])}var Qt,G4,q4,_Q,SQ,ch,y0,w0,v0,_0,S0,R0=p(()=>{"use strict";b0();b0();Qt=l(D(),1),G4=l(D(),1),q4=l(Pr(),1),_Q=typeof document<"u",SQ=function(){},ch=_Q?G4.useLayoutEffect:SQ;y0=(e,t)=>{let n=F4(e);return{name:n.name,fn:n.fn,options:[e,t]}},w0=(e,t)=>{let n=j4(e);return{name:n.name,fn:n.fn,options:[e,t]}},v0=(e,t)=>({fn:W4(e).fn,options:[e,t]}),_0=(e,t)=>{let n=z4(e);return{name:n.name,fn:n.fn,options:[e,t]}},S0=(e,t)=>{let n=U4(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Oo=p(()=>{"use strict";GP();CI();Ag();EI();PI();II();f4();m4();g4();b4();y4();w4();_4();R0()});function X4({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,f]=k0.useState(0),[u,m]=k0.useState(0),g=c===0,h=ml(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let b=ct(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===b||y===b||fe(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return pg(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(w,b)=>{!e.select("open")&&!e.select("mounted")||(f(w),m(b))}),q(()=>{!o&&!r&&(f(0),m(0))},[o,r]),q(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),jg(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var k0,Z4=p(()=>{"use strict";"use client";k0=l(D(),1);Ve();b1();Oo();ss();sr()});function fn(e){let t=ph.useContext(C0);if(!e&&t===void 0)throw new Error(tt(27));return t}var ph,C0,gi=p(()=>{"use strict";"use client";on();ph=l(D(),1),C0=ph.createContext(void 0)});var Uc,E0=p(()=>{"use strict";Hc();Uc=class extends ir{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function Q4(){let e=new fi;return new Uc(Object.freeze(eN(void 0,e)),Object.freeze(tN(e)),J4)}function eN(e,t,n,o=!1){return{...Xg(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function tN(e){return{popupRef:uh.createRef(),backdropRef:uh.createRef(),internalBackdropRef:uh.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var uh,J4,fh,T0=p(()=>{"use strict";uh=l(D(),1);Hc();E0();sr();J4={...Zg,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},fh=class extends ir{constructor(t,n,o){let r=new fi,i=eN(t,r,n,o);super(i,tN(r),J4)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update($1(this.state,t,n.trigger)))}}});function oN(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:f,triggerId:u,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",w=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",y=fn(!0),_=y!=null,v={modal:w,disablePointerDismissal:b,nested:_,role:x},S=Dg((R,O)=>new fh({open:r,openProp:o,activeTriggerId:m,triggerIdProp:u,...v},R,O),!0);S.useControlledProp("openProp",o),S.useControlledProp("triggerIdProp",u),S.useSyncedValues(v),S.useContextCallback("onOpenChange",i),S.useContextCallback("onOpenChangeComplete",s);let C=S.useState("open"),E=S.useState("mounted"),T=S.useState("payload");HI(S,C),Bg(S);let{forceUnmount:P}=Fg(C,S);nN.useImperativeHandle(c,()=>({unmount:P,close:()=>S.setOpen(!1,me(ie.imperativeAction))}),[P,S]);let A=C||E||f!=null;return(0,su.jsxs)(C0.Provider,{value:S,children:[f&&(0,su.jsx)(Vg,{handle:f,store:S}),A&&(0,su.jsx)(X4,{store:S,parentContext:y?.context,isDrawer:g}),typeof n=="function"?n({payload:T}):n]})}var nN,su,rN=p(()=>{"use strict";"use client";nN=l(D(),1);Z4();gi();T0();Tt();Pt();sr();su=l(k(),1)});var iN,sN,aN=p(()=>{"use strict";"use client";iN=l(D(),1);gi();qe();ge();sN=iN.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=fn(),c=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return de("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:Ec,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!f})})});var lN,cN,dN=p(()=>{"use strict";"use client";lN=l(D(),1);gi();qe();Op();Tt();Pt();cN=lN.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=fn(),f=c.useState("open"),{getButtonProps:u,buttonRef:m}=No({disabled:s,native:a}),g={disabled:s};function h(w){f&&c.setOpen(!1,me(ie.closePress,w.nativeEvent))}return de("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,u]})})});var pN,uN,fN=p(()=>{"use strict";"use client";pN=l(D(),1);gi();qe();mo();uN=pN.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=fn(),c=Rt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),de("p",t,{ref:n,props:[{id:c},a]})})});function gh(){let e=mh.useContext(P0);if(e===void 0)throw new Error(tt(26));return e}var mh,P0,hh=p(()=>{"use strict";"use client";on();mh=l(D(),1),P0=mh.createContext(void 0)});function RQ(e){return Ye(e)&&e.tagName==="INPUT"}function N0(e){return!!(RQ(e)&&e.selectionStart!=null||Ye(e)&&e.tagName==="TEXTAREA")}function M0(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=mN(e,t,"left"),c=bh(e),f=bh(t);n==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-f.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=mN(e,t,"top"),c=bh(e),f=bh(t);d-f.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-f.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function mN(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function bh(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var xh,yh,wh,vh,_h,Sh,Wc,I0,gN,au=p(()=>{"use strict";kt();ss();xh="ArrowUp",yh="ArrowDown",wh="ArrowLeft",vh="ArrowRight",_h="Home",Sh="End",Wc=new Set([xh,yh,wh,vh,_h,Sh]),I0="Shift",gN=[I0,"Control","Alt","Meta"]});var hN,Rh=p(()=>{"use strict";hN="--nested-dialogs"});var swe,awe,lwe,cwe,bN,kh=p(()=>{"use strict";ge();swe=H.open,awe=H.closed,lwe=H.startingStyle,cwe=H.endingStyle,bN="data-nested-dialog-open"});var Ch,L0=p(()=>{"use strict";Xt();ge();kh();Ch={...Ar,...fo,nestedDialogOpen(e){return e?{[bN]:""}:null}}});var xN,yN,wN,vN=p(()=>{"use strict";"use client";xN=l(D(),1);Oo();gi();qe();hh();qs();au();sr();Rh();L0();yN=l(k(),1),wN=xN.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=fn(),f=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),w=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),y=c.useState("open"),_=c.useState("openMethod"),v=c.useState("titleElementId"),S=c.useState("transitionStatus"),C=c.useState("role"),E=m.useState("floatingId");gh(),uo({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let T=a===void 0?DI(c.context.popupRef):a,P=x>0,A=c.useStateSetter("popupElement"),O=de("div",t,{state:{open:y,nested:b,transitionStatus:S,nestedDialogOpen:P},props:[g,{id:E,"aria-labelledby":v,"aria-describedby":f,role:C,...Lc,hidden:!w,onKeyDown(N){Wc.has(N.key)&&N.stopPropagation()},style:{[hN]:x}},d],ref:[n,c.context.popupRef,A],stateAttributesMapping:Ch});return(0,yN.jsx)(Zp,{context:m,openInteractionType:_,disabled:!w,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:O})})});function $c(e){return xc(19)?e:e?"true":void 0}var Eh=p(()=>{"use strict";zm()});var _N,SN,Th,D0=p(()=>{"use strict";_N=l(D(),1),SN=l(k(),1),Th=_N.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,SN.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var RN,lu,kN,CN=p(()=>{"use strict";"use client";RN=l(D(),1);Eh();Oo();gi();hh();D0();lu=l(k(),1),kN=RN.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=fn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,lu.jsx)(P0.Provider,{value:o,children:(0,lu.jsxs)(Kp,{ref:n,...r,children:[s&&a===!0&&(0,lu.jsx)(Th,{ref:i.context.internalBackdropRef,inert:$c(!d)}),t.children]})}):null})});var EN,TN,PN=p(()=>{"use strict";"use client";EN=l(D(),1);gi();qe();mo();TN=EN.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=fn(),c=Rt(s);return d.useSyncedValueWithCleanup("titleElementId",c),de("h2",t,{ref:n,props:[{id:c},a]})})});function IN(e){let t=cu.useRef(""),n=cu.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:cu.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var cu,NN=p(()=>{"use strict";"use client";cu=l(D(),1)});function hi(e,t){let n=MN.useRef(e),o=Z(t);q(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var MN,Gc=p(()=>{"use strict";"use client";MN=l(D(),1);Ve();rt()});function V0(e,t){let n=Z((i,s)=>{(typeof e=="function"?e():e)||t(s||(mt.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=IN(n);return du.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function AN(e){let[t,n]=du.useState(null),o=V0(e,n);return hi(e,r=>{r&&!e&&n(null)}),du.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var du,H0=p(()=>{"use strict";"use client";du=l(D(),1);rt();NN();tr();Gc()});var ON,LN,DN=p(()=>{"use strict";"use client";on();ON=l(D(),1);Vc();gi();lg();qe();ge();pl();sr();mo();Oo();H0();LN=Wg(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:f,...u}=t,m=fn(!0),h=Jg(f)??m;if(!h)throw new Error(tt(79));let w=Rt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",w),y=h.useState("triggerPopupId",w),_=ON.useRef(null),{registerTrigger:v,isMountedByThisTrigger:S}=Hg(w,_,h,{payload:c}),{getButtonProps:C,buttonRef:E}=No({disabled:s,native:a}),T=Qp(b),P=V0(()=>h.select("open"),O=>{h.set("openMethod",O)}),A={disabled:s,open:x},R=h.useState("triggerProps",S);return de("button",t,{state:A,ref:[E,n,v,_],props:[T.reference,R,P,{[Ng]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:Cc})})});var VN,HN,BN=p(()=>{"use strict";"use client";VN=l(D(),1);qe();gi();hh();L0();HN=VN.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=gh(),c=fn(),f=c.useState("open"),u=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),w=c.useStateSetter("viewportElement"),b=g>0;return de("div",t,{enabled:d||h,state:{open:f,nested:u,transitionStatus:m,nestedDialogOpen:b},ref:[n,w],stateAttributesMapping:Ch,props:[{role:"presentation",hidden:!h,style:{pointerEvents:f?void 0:"none"},children:s},a]})})});function FN(){return new pu}var pu,jN=p(()=>{"use strict";T0();Tt();Pt();Og();pu=class extends Oc{constructor(){super(Q4(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,me(ie.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var zN=p(()=>{"use strict"});var fve,mve,gve,hve,B0=p(()=>{"use strict";ge();fve=H.open,mve=H.closed,gve=H.startingStyle,hve=H.endingStyle});var Ph=p(()=>{"use strict"});var xve,WN=p(()=>{"use strict";ge();xve=ze.popupOpen});var wve,vve,_ve,Sve,j0=p(()=>{"use strict";ge();wve=H.open,vve=H.closed,_ve=H.startingStyle,Sve=H.endingStyle});var GN=p(()=>{"use strict";zN();B0();Ph();Rh();kh();WN();j0()});function YN(e){let t=qN.useRef(!0);t.current&&(t.current=!1,e())}var qN,KN=p(()=>{"use strict";"use client";qN=l(D(),1)});function XN(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var ZN=p(()=>{"use strict"});function as(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function JN(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!XN(e,t,(o,r)=>as(o,r,n)):e!==t}function z0(e,t,n){return e?e.some(o=>o===void 0?!1:as(t,o,n)):!1}function uu(e,t,n){return e?e.findIndex(o=>o===void 0?!1:as(o,t,n)):-1}function EQ(e,t){if(t!==U0)return o=>z0(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function W0(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(EQ(t,n)):uu(e,t,n);return r===-1?null:r}function QN(e,t,n,o,r,i){return z0(o,t,r)?i!=null&&e>i&&z0(o,n[i],r)?i:e:e===i?W0(n,o,r,!0):i}function eM(e,t,n){return e.filter(o=>!as(t,o,n))}var U0,fu=p(()=>{"use strict";ZN();U0=(e,t)=>Object.is(e,t)});function Ih(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var tM=p(()=>{"use strict"});function TQ(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function rM(e){return TQ(e?.[0])}function PQ(e){return rM(e)?e.flatMap(t=>t.items):e}function iM(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(rM(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function $0(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Ih(e)}function ra(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Ih(e.value):Ih(e)}function G0(e,t,n){function o(){return $0(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=PQ(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function sM(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,oM.jsx)(nM.Fragment,{children:G0(r,t,n)},i)),o),[])}var nM,oM,Nh=p(()=>{"use strict";"use client";nM=l(D(),1);tM();oM=l(k(),1)});var aM,lM,q0=p(()=>{"use strict";aM="data-valid",lM="data-invalid"});var xl,IQ,dM,en,Lo=p(()=>{"use strict";q0();xl={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},IQ={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},dM={disabled:!1,...IQ},en={valid(e){return e===null?null:e?{[aM]:""}:{[lM]:""}}}});function Ct(e=!0){let t=Mh.useContext(Y0);if(t.setValidityData===Ze&&!e)throw new Error(tt(28));return t}var Mh,NQ,Y0,Xn=p(()=>{"use strict";"use client";on();Mh=l(D(),1);Ot();_c();Lo();NQ={invalid:void 0,name:void 0,validityData:{state:xl,errors:[],error:"",value:"",initialValue:null},setValidityData:Ze,disabled:void 0,setTouched:Ze,setDirty:Ze,setFilled:Ze,setFocused:Ze,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:dM,registerFieldControl:Ze,validation:{getValidationProps:(e,t=Je)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Ze,getInputControl:()=>null,commit:async()=>{},change:Ze}},Y0=Mh.createContext(NQ)});function ia(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Ct(),a=lt(()=>Symbol());q(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),q(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var mu=p(()=>{"use strict";"use client";Ve();Nn();Xn()});function Dn(){return Ah.useContext(MQ)}var Ah,MQ,ls=p(()=>{"use strict";"use client";Ah=l(D(),1);_c();MQ=Ah.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Ze,validationMode:"onSubmit",submitCountRef:{current:0}})});function Ft(){return Oh.useContext(K0)}var Oh,K0,ar=p(()=>{"use strict";"use client";Oh=l(D(),1);_c();K0=Oh.createContext({controlId:void 0,registerControlId:Ze,resetControlId:Ze,labelId:void 0,setLabelId:Ze,messageIds:[],setMessageIds:Ze,getDescriptionProps:e=>e})});function sa(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Ft(),s=Rt(),a=lt(()=>Symbol()),d=X0.useRef(!1),c=X0.useRef(!1),f=Z(()=>{!d.current||r===Ze||(d.current=!1,r(a.current,void 0))});return q(()=>{if(!n||r===Ze){f();return}let u;if(t!==void 0)c.current=!0,u=t;else if(c.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(a.current,u)},[t,n,r,i,s,a,f]),q(()=>f,[f]),(n?o:void 0)??t??s}var X0,gu=p(()=>{"use strict";"use client";X0=l(D(),1);Ve();rt();Nn();_c();mo();ar()});function bi(){return Lh.useContext(Z0)?.direction??"ltr"}var Lh,Z0,qc=p(()=>{"use strict";"use client";Lh=l(D(),1),Z0=Lh.createContext(void 0)});var t1e,n1e,J0=p(()=>{"use strict";ge();t1e=ze.popupOpen,n1e=ze.pressed});function Yc(e,t,n){let{setFocused:o,focusOwnerRef:r}=Ct(),i=Z(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return q(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Dh=p(()=>{"use strict";"use client";Ve();rt();Xn()});function uM(e,t){let n=AQ(t);return e.clientX>=n.left-Vh&&e.clientX<=n.right+Vh&&e.clientY>=n.top-Vh&&e.clientY<=n.bottom+Vh}function AQ(e){let t=e.getBoundingClientRect(),n=Qe(e);if(mt.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,a,c),m=f-t.width,g=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Vh,fM=p(()=>{"use strict";an();tr();Vh=5});function mM(e){return e==null?void 0:`${e}-label`}function gM(e,t){return e??t}var Q0=p(()=>{"use strict";"use client"});function hM(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,f]=lr.useState(null),u=lr.useRef(null),m=rr(n),g=lr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=K4({...e,elements:{...g,...c&&{reference:c}}}),w=lr.useCallback(_=>{let v=Be(_)?{getBoundingClientRect:()=>_.getBoundingClientRect(),getClientRects:()=>_.getClientRects(),contextElement:_}:_;f(v),h.refs.setReference(v)},[h.refs]),b=lr.useMemo(()=>({...h.refs,setPositionReference:w,domReference:u}),[h.refs,w]),x=lr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=lr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return q(()=>{s&&(u.current=s)},[s]),q(()=>{o.context.dataRef.current.floatingContext=y;let _=m?.nodesRef.current.find(v=>v.id===t);_&&(_.context=y)}),lr.useMemo(()=>({...h,context:y,refs:b,elements:x,rootStore:o}),[h,b,x,y,o])}var lr,bM=p(()=>{"use strict";"use client";lr=l(D(),1);Ve();R0();kt();is()});var OQ,xM,yM=p(()=>{"use strict";ns();OQ=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:f=0}=pi(e,t)||{};if(c==null)return{};let u=Rg(f),m={x:n,y:o},g=Wp(r),h=Up(g),w=await s.getDimensions(c),b=g==="y",x=b?"top":"left",y=b?"bottom":"right",_=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],S=m[g]-i.reference[g],C=a.floating[_]||i.floating[h],E=v/2-S/2,T=C/2-w[h]/2-1,P=Math.min(u[x],T),A=Math.min(u[y],T),R=P,O=C-w[h]-A,N=C/2-w[h]/2+E,L=_g(R,N,O),I=!d.arrow&&Ao(r)!=null&&N!==L&&i.reference[h]/2-(N<R?P:A)-w[h]/2<0,M=I?N<R?N-R:N-O:0;return{[g]:m[g]+M,data:{[g]:L,centerOffset:N-L-M,...I&&{alignmentOffset:M}},reset:I}}}),xM=(e,t)=>{let{name:n,fn:o}=OQ(e);return{name:n,fn:o,options:[e,t]}}});var wM,vM=p(()=>{"use strict";wM={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Kc,e_=p(()=>{"use strict";Kc={sideX:"left",sideY:"top"}});var Hh,Bh,_M,SM,RM,kM,CM,t_=p(()=>{"use strict";Hh="--available-width",Bh="--available-height",_M="--anchor-width",SM="--anchor-height",RM="--transform-origin",kM="--positioner-width",CM="--positioner-height"});function MM(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function IM(e,t,n){let{rects:o,placement:r}=e;return{side:MM(t,vn(r),n),align:Ao(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function Fh(e){return LQ(e,hM)}function LQ(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:w,mounted:b,collisionAvoidance:x,shift:y,nodeId:_,adaptiveOrigin:v,lazyFlip:S=!1,externalTree:C}=e,E=x.side||"flip",T=x.align||"flip",P=x.fallbackAxisSide||"end",A=y?.crossAxis??!1,R=y?.rootBoundary,O=typeof n=="function"?n:void 0,N=Z(O),L=O?N:n,I=ft(n),M=ft(b),B=bi()==="rtl",[V,F]=Do.useState(null);!b&&V!==null&&F(null);let G=S==="placement",W=V?vn(V):null,Y=V&&G?Ao(V)||"center":null,z=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],U=Y||s,K=U==="center"?z:`${z}-${U}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let he=1,re=r==="bottom"?he:0,ye=r==="top"?he:0,Te=r==="right"?he:0,ce=r==="left"?he:0,we={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:J},ne=Do.useRef(null),be=ft(i),le=ft(a),Pe=typeof i!="function"?i:0,at=typeof a!="function"?a:0,pe=[];g&&pe.push(g),pe.push(y0(et=>{let Jt=IM(et,r,B),yn=typeof be.current=="function"?be.current(Jt):be.current,nn=typeof le.current=="function"?le.current(Jt):le.current;return{mainAxis:yn,crossAxis:nn,alignmentAxis:nn}},[Pe,at,B,r]));let He=T==="none"&&E!=="shift",ae=!He&&(f||A||E==="shift"),Me=E==="none"?null:_0({...we,padding:{top:J.top+he+re,right:J.right+he+ce,bottom:J.bottom+he+ye,left:J.left+he+Te},mainAxis:!A&&E==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),We=He?null:w0({...we,rootBoundary:R,mainAxis:T!=="none",crossAxis:ae,limiter:f||A?void 0:v0(et=>{if(!ne.current)return{};let{width:Jt,height:yn}=ne.current.getBoundingClientRect(),nn=ho(vn(et.placement)),Po=nn==="y"?Jt:yn,wn=nn==="y"?J.left+J.right:J.top+J.bottom;return{offset:Po/2+wn/2}})},[we,f,A,R,J,T]);E==="shift"||T==="shift"||U==="center"?pe.push(We,Me):pe.push(Me,We),pe.push(S0({...we,apply({elements:{floating:et},availableWidth:Jt,availableHeight:yn,rects:nn}){if(!M.current)return;let Po=et.style;Po.setProperty(TM,`${Jt}px`),Po.setProperty(PM,`${yn}px`);let wn=Qe(et).devicePixelRatio||1,{x:Ws,y:$e,width:ee,height:ve}=nn.reference,Oe=(Math.round((Ws+ee)*wn)-Math.round(Ws*wn))/wn,_t=(Math.round(($e+ve)*wn)-Math.round($e*wn))/wn;Po.setProperty(_M,`${Oe}px`),Po.setProperty(SM,`${_t}px`)}}),xM(et=>({element:ne.current||Ie(et.elements.floating).createElement("div"),padding:ne.current?u:0}),[u]),{name:"transformOrigin",fn(et){let{elements:{floating:Jt},middlewareData:yn,placement:nn,platform:Po,rects:wn,y:Ws}=et,$e=vn(nn),ee=Ao(nn),ve=ho($e)==="y",Oe=ne.current,_t=typeof i=="function"?i(IM(et,r,B)):i,In;if(!Oe&&ee&&Math.abs(ve?yn.shift?.x||0:yn.shift?.y||0)<=1)In=ee==="start"===(ve&&Po.isRTL?.(Jt)===!0)?"100%":"0%";else{let co=ve?yn.arrow?.x||0:yn.arrow?.y||0,hc=ve?Oe?.clientWidth||0:Oe?.clientHeight||0;In=`${co+hc/2}px`}let Jo=$e==="top"||$e==="left"?`calc(100% + ${_t}px)`:`${-_t}px`;return ae&&ve&&Math.abs(yn.shift?.y||0)>_t&&(Jo=`${wn.reference.y+wn.reference.height/2-Ws}px`),Jt.style.setProperty(RM,ve?`${In} ${Jo}`:`${Jo} ${In}`),{}}},wM,v),q(()=>{!b&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,w]);let ht=Do.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:$,elements:Q,x:Ae,y:oe,middlewareData:ue,update:Xe,placement:wt,context:dt,isPositioned:Kt,floatingStyles:Un}=t({rootContext:w,open:h?b:void 0,placement:K,middleware:pe,strategy:o,whileElementsMounted:h?void 0:(...et)=>iu(...et,ht),nodeId:_,externalTree:C}),{sideX:ti,sideY:ao}=ue.adaptiveOrigin||Kc,Tn=Kt?o:"fixed",Pn=Do.useMemo(()=>{let et;return Kt?v?et={position:Tn,[ti]:Ae,[ao]:oe}:et={...Un,position:Tn}:et={position:Tn,top:0,left:0},et[TM]="100vw",et[PM]="100vh",Kt||(et.opacity=0),et},[v,Tn,ti,Ae,ao,oe,Un,Kt]),Wn=Do.useRef(null);q(()=>{if(!b)return;let et=I.current,Jt=typeof et=="function"?et():et,nn=(NM(Jt)?Jt.current:Jt)||null||null;nn!==Wn.current&&($.setPositionReference(nn),Wn.current=nn)},[b,$,L,I]),Do.useEffect(()=>{if(!b)return;let et=I.current;typeof et!="function"&&NM(et)&&et.current!==Wn.current&&($.setPositionReference(et.current),Wn.current=et.current)},[b,$,L,I]),Do.useEffect(()=>{if(h&&b&&Q.reference&&Q.floating)return iu(Q.reference,Q.floating,Xe,ht)},[h,b,Q,Xe,ht]);let lo=vn(wt),Mt=MM(r,lo,B),$n=Ao(wt)||"center",To=!!ue.hide?.referenceHidden;q(()=>{S&&b&&Kt&&(lo!==z||G&&$n!==U)&&F(wt)},[S,G,b,Kt,wt,lo,$n,z,U]);let Zo=Do.useMemo(()=>({position:"absolute",top:ue.arrow?.y,left:ue.arrow?.x}),[ue.arrow]),Zi=ue.arrow?.centerOffset!==0;return Do.useMemo(()=>({positionerStyles:Pn,arrowStyles:Zo,arrowRef:ne,arrowUncentered:Zi,side:Mt,align:$n,physicalSide:lo,anchorHidden:To,refs:$,context:dt,isPositioned:Kt,update:Xe}),[Pn,Zo,ne,Zi,Mt,$n,lo,To,$,dt,Kt,Xe])}function NM(e){return e!=null&&"current"in e}var Do,TM,PM,n_=p(()=>{"use strict";"use client";Do=l(D(),1);ns();an();Ve();Xs();rt();Oo();bM();qc();yM();vM();e_();t_();TM=Hh,PM=Bh});function Xc(e){return e==="starting"?gI:Je}var jh=p(()=>{"use strict";Ot();pl()});function zh(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),de("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Xc(o),r],stateAttributesMapping:Ar})}var o_=p(()=>{"use strict";"use client";ge();qe();jh()});function OM(e,t,n,o){let[r,i]=AM.useState(!1);q(()=>{if(!e||!t||n==null){i(!1);return}let s=Ie(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-DQ)},[e,t,n]),pg(e&&(!t||r),o)}var AM,DQ,LM=p(()=>{"use strict";"use client";AM=l(D(),1);an();b1();Ve();DQ=20});var DM,VM,HM=p(()=>{"use strict";"use client";DM=l(D(),1);qe();VM=DM.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return de("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var BM=p(()=>{"use strict"});var G1e,q1e,FM=p(()=>{"use strict";ge();G1e=ze.popupOpen,q1e=ze.pressed});var jM=p(()=>{"use strict"});var K1e,X1e,Z1e,r_=p(()=>{"use strict";ge();K1e=ze.popupOpen,X1e=H.startingStyle,Z1e=H.endingStyle});var zM=p(()=>{"use strict";r_()});var e0e,t0e,n0e,o0e,i_=p(()=>{"use strict";ge();e0e=H.open,t0e=H.closed,n0e=H.startingStyle,o0e=H.endingStyle});var s_=p(()=>{"use strict"});var i0e,s0e,a0e,l0e,c0e,a_=p(()=>{"use strict";ge();i0e=H.open,s0e=H.closed,a0e=H.anchorHidden,l0e=H.side,c0e=H.align});var p0e,u0e,f0e,m0e,g0e,h0e,b0e,l_=p(()=>{"use strict";ge();p0e=H.open,u0e=H.closed,f0e=H.startingStyle,m0e=H.endingStyle,g0e=H.side,h0e=H.align,b0e=H.anchorHidden});var y0e,w0e,v0e,_0e,c_=p(()=>{"use strict";ge();y0e=H.open,w0e=H.closed,v0e=H.side,_0e=H.align});var YM=p(()=>{"use strict"});var KM=p(()=>{"use strict"});var aa=p(()=>{"use strict"});var XM=p(()=>{"use strict";BM();FM();J0();jM();zM();i_();s_();a_();l_();c_();KM();aa()});var ZM,d_,JM=p(()=>{"use strict";"use client";ZM=l(D(),1);lg();qe();d_=ZM.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:f,buttonRef:u}=No({disabled:i,focusableWhenDisabled:s,native:a});return de("button",t,{state:{disabled:i},ref:[n,u],props:[c,f]})})});var QM=p(()=>{"use strict"});var p_=p(()=>{"use strict";JM();QM()});var eA=p(()=>{"use strict"});function Wh(){return Uh.useContext(u_)}var Uh,u_,$h=p(()=>{"use strict";"use client";Uh=l(D(),1),u_=Uh.createContext({disabled:!1})});function nA(e,t,n,o=!0,r,i){let[s,a]=tA.useState(),d=Rt(r?`${r}-label`:void 0),c=!!i?.trim(),u=e??(c?void 0:t)??s;return q(()=>{let m=e||t||c||!o?void 0:GQ(n.current,d);s!==m&&a(m)}),u}function GQ(e,t){let n=qQ(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function qQ(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var tA,oA=p(()=>{"use strict";"use client";tA=l(D(),1);Ve();mo()});var rA=p(()=>{"use strict"});var O0e,L0e,iA=p(()=>{"use strict";Xt();O0e=je.startingStyle,L0e=je.endingStyle});var sA=p(()=>{"use strict";rA();eA();iA()});function wl(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Gh=p(()=>{"use strict"});function g_(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function aA(e,t){let n=null;for(let o of e.keys())if(g_(o,t)){if(!o.validity.valid)return o;n??=o}return n}function lA(e){return{...xl,valid:!e,customError:e}}function m_(e){return e&&e.validationMessage?[e.validationMessage]:[]}function cA(e){let{elementRef:t,formRef:n}=Dn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Ft(),w=xt(),b=cs.useRef(null),x=lt(()=>new Map).current,y=cs.useRef(0),_=cs.useRef(null),v=cs.useCallback((P,A)=>(x.set(P,A),()=>{x.delete(P)}),[x]),S=Z(()=>{let P=aA(x,t.current);return P&&x.get(P)?.controlRef.current||null}),C=Z(async(P,A=!1)=>{y.current+=1;let R=y.current;function O(z,U=a){let K=m.current??g;if(K==null)return;let J=n.current.fields.get(K);if(!J)return;let he=wl(z,U);n.current.fields.set(K,{...J,validityData:he})}function N(z,U){let K=z.valid===!1?U:[];return{value:P,state:z,error:K[0]??"",errors:K,initialValue:i.initialValue}}function L(z,U){let K=z.validity.customError?z.validationMessage:"",J=U.replace(/\r\n?/g,`
`);z.setCustomValidity(J),_.current=[z,J,K]}function I(){let z=_.current;_.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function M(z,U,K){let J=N(z,U);O(J,K),o(J)}function j(z){let U=f_.reduce((J,he)=>(J[he]=z.validity[he],J),{}),K=!1;for(let J of f_)if(J!=="valid"){if(J==="valueMissing"&&U[J])K=!0;else if(U[J])return U}return K&&!d.current&&(U.valid=!0,U.valueMissing=!1),U}function B(){return x.size>0?aA(x,t.current):b.current}let V=B();function F(){return V=B(),V?.willValidate?j(V):lA(!1)}if(A){if(c.valid!==!1||!V)return;if(!V.validity.valueMissing){I();let z=B(),U=z?.validity.customError?m_(z):[];M(lA(U.length>0),U,!1);return}for(let z of f_)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&V.validity[z])return}w.clear(),I();let G=F(),W=m_(V),Y=f();if(W.length===0||Y){let z=Array.from(n.current.fields.values()).reduce((J,he)=>(he.name&&(J[he.name]=he.getValue()),J),{}),U=r(P,z),K;if(typeof U=="object"&&U!==null&&"then"in U){if(G.valid===!1?M(G,W):(u==="onSubmit"||!i.state.customError)&&(G.valid=null,M(G,W)),K=await U,R!==y.current)return;G=F()}else K=U;W=K?[].concat(K).filter(Boolean):[],W.length>0?(G.valid=!1,G.customError=!0,V?.willValidate&&L(V,W.join(`
`))):W=m_(V)}M(G,W)}),E=Z((P,A=!1)=>{if(w.clear(),y.current+=1,A)return;let R=f();R&&P!==""&&s?w.start(s,()=>{C(P)}):C(P,!R)}),T=cs.useCallback((P,A={})=>bt(h(A),c.valid===!1&&!c.disabled&&!P?{"aria-invalid":!0}:Je),[h,c.disabled,c.valid]);return cs.useMemo(()=>({getValidationProps:T,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:S,commit:C,change:E}),[T,x,v,S,C,E])}var cs,f_,h_=p(()=>{"use strict";"use client";cs=l(D(),1);Ot();Mn();rt();Nn();ar();$s();Lo();ls();Gh();f_=Object.keys(xl)});var dA=p(()=>{"use strict"});var pA=p(()=>{"use strict";dA()});var uA=p(()=>{"use strict"});var fA=p(()=>{"use strict"});var X0e,Z0e,mA=p(()=>{"use strict";Xt();X0e=je.startingStyle,Z0e=je.endingStyle});var gA=p(()=>{"use strict";fA();mA();sP();uA();iP()});function hA(e,t){let n=Rt(e);return q(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var bA=p(()=>{"use strict";"use client";Ve();mo()});function qh(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Ft(),d=Z(g=>{a(g),r?.(g)}),c=hA(t,d),f=s??n;function u(g){if(i){i(g,f);return}if(!f)return;let h=eee(g.currentTarget,f);Ye(h)&&tee(h)}function m(g){let h=ct(g.nativeEvent);Mr(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&u(g))}return o?{id:c,htmlFor:f,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function eee(e,t){let n=e.getRootNode();for(;Io(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Ie(e).getElementById(t)}function tee(e){e.focus({focusVisible:!0})}var b_=p(()=>{"use strict";"use client";kt();an();rt();ss();bA();ar()});var Zc,xA,yA=p(()=>{"use strict";"use client";Zc=l(D(),1);vc();qs();qe();Xt();xA=Zc.memo(Zc.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Zc.useRef(null),{transitionStatus:f,setMounted:u}=oi(a),g=de("span",t,{ref:[n,c],state:{selected:a,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:fo});return uo({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||u(!1)}}),g}))});var wA=p(()=>{"use strict"});var vA=p(()=>{"use strict"});var g_e,h_e,_A=p(()=>{"use strict";ge();g_e=ze.popupOpen,h_e=ze.pressed});var x_e,y_e,SA=p(()=>{"use strict";Xt();x_e=je.startingStyle,y_e=je.endingStyle});var RA=p(()=>{"use strict";wA();J0();vA();_A();i_();s_();a_();l_();c_();YM();SA();r_();aa()});var x_=p(()=>{"use strict"});function CA(e){let t=Yh.useContext(see);if(t===void 0&&!e)throw new Error(tt(69));return t}var Yh,see,EA=p(()=>{"use strict";"use client";on();Yh=l(D(),1),see=Yh.createContext(void 0)});function Kh(e){let[t,n]=TA.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var TA,y_=p(()=>{"use strict";"use client";TA=l(D(),1)});function w_(e){let t=sn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ye(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Qs(n)!==i||Qs(o)!==s)&&(n=i,o=s),{width:n,height:o}}var PA=p(()=>{"use strict";ns();kt()});var hu,bu,v_=p(()=>{"use strict";hu="--popup-width",bu="--popup-height"});function MA(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=wc(t,!0),f=Gn(),u=Jh.useRef(null),m=Z(i),g=Z(s),h=Jh.useMemo(()=>aee(a,d),[a,d]);q(()=>{if(!r){u.current=null;return}if(!t||!n)return;let w=NA(t,h);__(t,"auto");let b=Zh(t,"position","static"),x=Zh(t,"transform","none"),y=Zh(t,"scale","1"),_=NA(n,{[Hh]:"max-content",[Bh]:"max-content"});function v(){b(),x(),_(),y()}if(m?.(),u.current===null){Xh(n,"max-content");let T=w_(t);return u.current=T,Xh(n,T),v(),g?.(null,T),w}Xh(n,"max-content");let S=u.current,C=w_(t);u.current=C,__(t,S),v(),g?.(S,C),Xh(n,C);let E=new AbortController;return f.request(()=>{__(t,C),c(()=>{t.style.setProperty(hu,"auto"),t.style.setProperty(bu,"auto")},E.signal)}),()=>{E.abort(),f.cancel(),w()}},[o,t,n,c,f,r,m,g,h])}function aee(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Je:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function Zh(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function NA(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(Zh(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Ze}function __(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(hu,n),e.style.setProperty(bu,o)}function Xh(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(kM,n),e.style.setProperty(CM,o)}var Jh,AA=p(()=>{"use strict";"use client";Jh=l(D(),1);ni();Ve();rt();Ot();Km();PA();v_();t_()});var OA,LA,Qh,DA=p(()=>{"use strict";"use client";OA=l(D(),1);qc();LA=l(k(),1),Qh=function(t){let{direction:n="ltr"}=t,o=OA.useMemo(()=>({direction:n}),[n]);return(0,LA.jsx)(Z0.Provider,{value:o,children:t.children})}});var VA=p(()=>{"use strict";DA();qc()});var eb=p(()=>{"use strict";VA()});var HA,BA=p(()=>{"use strict";an();ns();e_();HA={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=Qe(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Kc};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=Ie(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let g=vn(a),h=t,w=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(w=m.height-(n+o.height));let b=g==="left"?"right":Kc.sideX,x=g==="top"?"bottom":Kc.sideY;return{x:h,y:w,data:{sideX:b,sideY:x}}}}});var FA,jA=p(()=>{"use strict";FA="data-activation-direction"});function $A(e){let{store:t,side:n,children:o}=e,r=bi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),m=Kh(a?i:null),g=pee(s,d),h=Rn.useRef(null),[w,b]=Rn.useState(null),[x,y]=Rn.useState(null),_=Rn.useRef(null),v=Rn.useRef(null),S=wc(_,!0),C=Gn(),E=Rn.useRef(null),[T,P]=Rn.useState(null),[A,R]=Rn.useState(!1);q(()=>(t.set("adaptiveOrigin",HA),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let O=Z(()=>{_.current?.style.setProperty("animation","none"),_.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),N=Z(V=>{_.current?.style.removeProperty("animation"),_.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),V&&P(V)}),L=Z(()=>{E.current?.abort();let V=new AbortController;E.current=V,S(()=>{b(null),P(null),h.current=null},V.signal)}),I=Rn.useRef(null);q(()=>{(!a||!c)&&(I.current=null)},[a,c]),q(()=>{if(a&&i&&m&&i!==m&&I.current!==i&&h.current){b(h.current),R(!0);let V=dee(m,i);y(V),I.current=i}},[a,i,m]),q(()=>{w!=null&&(E.current?.abort(),R(!0),C.request(()=>{UA.flushSync(()=>{R(!1)}),L()}))},[g,w,L,C]),q(()=>{let V=_.current;if(!V)return;let F=Ie(V).createElement("div");for(let G of Array.from(V.childNodes))F.appendChild(G.cloneNode(!0));h.current=F});let M=w!=null,j;M?j=(0,Jc.jsxs)(Rn.Fragment,{children:[(0,Jc.jsx)("div",{"data-previous":!0,inert:$c(!0),ref:v,style:{...T?{[hu]:`${T.width}px`,[bu]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":A?void 0:""},"previous"),(0,Jc.jsx)("div",{"data-current":!0,ref:_,"data-starting-style":A?"":void 0,children:o},g)]}):j=(0,Jc.jsx)("div",{"data-current":!0,ref:_,children:o},g),q(()=>{let V=v.current;!V||!w||V.replaceChildren(...Array.from(w.childNodes))},[w]),MA({popupElement:f,positionerElement:u,mounted:c,content:d,onMeasureLayout:O,onMeasureLayoutComplete:N,side:n,direction:r});let B={activationDirection:cee(x),transitioning:M};return{children:j,state:B}}function cee(e){if(e)return`${zA(e.horizontal,5,"right","left")} ${zA(e.vertical,5,"down","up")}`}function zA(e,t,n,o){return e>t?n:e<-t?o:""}function dee(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function pee(e,t){let[n,o]=Rn.useState(0),r=Rn.useRef(e),i=Rn.useRef(t),s=Rn.useRef(!1);return q(()=>{let a=r.current,d=i.current,c=e!==a,f=t!==d;c?(o(u=>u+1),s.current=!f):s.current&&f&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Rn,UA,Jc,WA,GA=p(()=>{"use strict";"use client";Rn=l(D(),1),UA=l(Pr(),1);Eh();ni();y_();Ve();rt();an();Km();AA();eb();BA();v_();jA();Jc=l(k(),1),WA={activationDirection:e=>e?{[FA]:e}:null}});function tb(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var S_=p(()=>{"use strict"});var qA=p(()=>{"use strict"});var rSe,iSe,sSe,aSe,R_=p(()=>{"use strict";ge();rSe=H.open,iSe=H.closed,sSe=H.side,aSe=H.align});var cSe,dSe,pSe,uSe,k_=p(()=>{"use strict";ge();cSe=H.open,dSe=H.closed,pSe=H.startingStyle,uSe=H.endingStyle});var mSe,gSe,C_=p(()=>{"use strict";Xt();mSe=je.startingStyle,gSe=je.endingStyle});var E_=p(()=>{"use strict"});var T_=p(()=>{"use strict"});var bSe,xSe,ySe,wSe,vSe,_Se,P_=p(()=>{"use strict";ge();bSe=H.open,xSe=H.closed,ySe=H.startingStyle,wSe=H.endingStyle,vSe=H.side,_Se=H.align});var I_=p(()=>{"use strict"});var RSe,kSe,CSe,ESe,TSe,N_=p(()=>{"use strict";ge();RSe=H.open,kSe=H.closed,CSe=H.anchorHidden,ESe=H.side,TSe=H.align});var M_=p(()=>{"use strict"});var ISe,NSe,A_=p(()=>{"use strict";Xt();ISe=je.startingStyle,NSe=je.endingStyle});var ASe,OSe,r6=p(()=>{"use strict";ge();ASe=ze.popupOpen,OSe=ze.pressed});var i6=p(()=>{"use strict"});var s6=p(()=>{"use strict"});var DSe,O_=p(()=>{"use strict";ge();DSe=ze.popupOpen});var l6=p(()=>{"use strict"});var c6=p(()=>{"use strict"});var d6=p(()=>{"use strict";qA();R_();k_();x_();C_();E_();T_();P_();I_();N_();M_();A_();r6();i6();s6();aa();O_();l6();c6()});var p6=p(()=>{"use strict"});var BSe,FSe,u6=p(()=>{"use strict";ge();BSe=ze.popupOpen,FSe=ze.pressed});var f6=p(()=>{"use strict";p6();u6();k_();I_();N_();P_();R_();E_();x_();C_();T_();M_();A_();O_();aa()});function m6(){return nb.useContext(wee)??vee}var nb,wee,vee,g6=p(()=>{"use strict";"use client";nb=l(D(),1),wee=nb.createContext(void 0),vee={disableStyleElements:!1}});var h6=p(()=>{"use strict"});var b6,x6=p(()=>{"use strict";"use client";Vc();rN();b6=nu(function(t){return oN("dialog",t)})});var Vn={};At(Vn,{Backdrop:()=>sN,Close:()=>cN,Description:()=>uN,Handle:()=>pu,Popup:()=>wN,Portal:()=>kN,Root:()=>b6,Title:()=>TN,Trigger:()=>LN,Viewport:()=>HN,createHandle:()=>FN});var y6=p(()=>{"use strict";aN();dN();fN();vN();CN();x6();BN();PN();DN();jN()});var rRe,L_=p(()=>{"use strict";ge();rRe=ze.popupOpen});var la=p(()=>{"use strict";y6();B0();Ph();Rh();kh();j0();L_()});var v6=p(()=>{"use strict"});var _6=p(()=>{"use strict"});var aRe,lRe,cRe,dRe,S6=p(()=>{"use strict";ge();aRe=H.open,lRe=H.closed,cRe=H.startingStyle,dRe=H.endingStyle});function vl(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var D_=p(()=>{"use strict"});var fRe,mRe,R6=p(()=>{"use strict";ge();fRe=H.open,mRe=H.closed});var k6=p(()=>{"use strict"});var C6=p(()=>{"use strict"});var hRe,bRe,xRe,yRe,E6=p(()=>{"use strict";ge();hRe=H.open,bRe=H.closed,xRe=H.startingStyle,yRe=H.endingStyle});var vRe,_Re,SRe,RRe,T6=p(()=>{"use strict";ge();vRe=H.open,_Re=H.closed,SRe=H.startingStyle,RRe=H.endingStyle});var P6=p(()=>{"use strict";C6();_6();E6();v6();S6();R6();k6();T6();L_();Ph()});function rb(e=!1){let t=ob.useContext(Iee);if(!t&&!e)throw new Error(tt(86));return t}var ob,Iee,V_=p(()=>{"use strict";"use client";on();ob=l(D(),1),Iee=ob.createContext(void 0)});var ca,I6,ib,N6=p(()=>{"use strict";"use client";ca=l(D(),1);rt();Nn();mo();ar();I6=l(k(),1),ib=function(t){let n=Rt(),[o,r]=ca.useState(n),[i,s]=ca.useState(),[a,d]=ca.useState([]),c=o===void 0?n:o,f=lt(()=>new Map),{messageIds:u}=Ft(),m=Z((b,x)=>{let y=f.current;x===void 0?y.delete(b):y.set(b,x),r(_=>{if(y.size===0)return _;let v;for(let S of y.values()){if(S===_)return _;v===void 0&&(v=S)}return v})}),g=Z(()=>{f.current.size===0&&r(n)}),h=ca.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...u,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,a]),w=ca.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,I6.jsx)(K0.Provider,{value:w,children:t.children})}});var H_=p(()=>{"use strict";N6()});function M6(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:f}=Dn(),u=sb.useRef(null),m=sb.useRef(null),g=sb.useRef(!1),h=Z(()=>{let S=m.current;if(S)return S.getValue?S.getValue():S.value});function w(S){return S.value===void 0?h():S.value}let b=Z(()=>{let S=m.current;if(r.current=!0,!S){n(c.value);return}n(w(S))});function x(){let S=m.current;!S||!S.id||f.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:wl(c,o),validate:b})}function y(S=m.current?.id){S&&f.current.fields.delete(S)}function _(S){if(g.current)return;g.current=!0;let C=w(S);d(E=>E.initialValue===C?E:{...E,initialValue:C})}q(()=>{let S=m.current;!S||!S.id||(s(i?void 0:S.name),f.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:wl(c,o),validate:b}))},[f,h,o,i,s,b,c]),q(()=>{let S=f.current.fields;return()=>{let C=m.current?.id;C&&S.delete(C)}},[f]);let v=Z((S,C)=>{if(!C){u.current===S&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),a.current=void 0);return}let E=m.current?.id,T=u.current;T&&T!==S&&t(void 0,!0),u.current=S,m.current=C,i||s(C.name),a.current=C.id,E&&E!==C.id&&y(E),_(C),x()});return[b,v]}var sb,A6=p(()=>{"use strict";"use client";sb=l(D(),1);Ve();rt();Gh();ls()});var cn,ab,Nee,O6,L6=p(()=>{"use strict";"use client";cn=l(D(),1);Ve();rt();Xn();Lo();V_();ls();H_();qe();h_();A6();ab=l(k(),1),Nee=cn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Dn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:f=r,name:u,disabled:m=!1,invalid:g,dirty:h,touched:w,actionsRef:b,style:x,...y}=t,_=rb(!0)?.disabled,v=Z(d||(()=>null)),S=_||m,[C,E]=cn.useState(!1),[T,P]=cn.useState(!1),[A,R]=cn.useState(!1),[O,N]=cn.useState(!1),L=cn.useRef(void 0),I=h??T,M=w??C,j=cn.useRef(I),B=cn.useRef(void 0),[V,F]=cn.useState(),G=u??V;q(()=>{h!==void 0&&(j.current=h)},[h]);let W=Z(Pe=>{h===void 0&&(Pe&&(j.current=!0),P(Pe))}),Y=Z(Pe=>{w===void 0&&E(Pe)}),z=Z(()=>f==="onChange"||f==="onSubmit"&&i.current>0),U=G&&Object.hasOwn(o,G)?o[G]:null,K=!!(Array.isArray(U)?U.length:U),J=g===!0||K,[he,re]=cn.useState({state:xl,error:"",errors:[],value:null,initialValue:null}),ye=!J&&(S?null:he.state.valid),Te=cn.useMemo(()=>({disabled:S,touched:M,dirty:I,valid:ye,filled:A,focused:O}),[S,M,I,ye,A,O]),ce=cA({setValidityData:re,validate:v,validityData:he,validationDebounceTime:c,invalid:J,markedDirtyRef:j,state:Te,shouldValidateOnChange:z,validationMode:f,registeredFieldIdRef:B}),[we,ne]=M6({change:ce.change,commit:ce.commit,invalid:J,markedDirtyRef:j,name:u,setRegisteredFieldName:F,registeredFieldIdRef:B,setValidityData:re,validityData:he});cn.useImperativeHandle(b,()=>({validate:we}),[we]);let be=cn.useMemo(()=>({invalid:J,name:G,validityData:he,setValidityData:re,disabled:S,setTouched:Y,setDirty:W,setFilled:R,setFocused:N,focusOwnerRef:L,validationMode:f,shouldValidateOnChange:z,state:Te,registerFieldControl:ne,validation:ce}),[J,G,he,S,Y,W,R,N,f,z,Te,ne,ce]),le=de("div",t,{ref:n,state:Te,props:y,stateAttributesMapping:en});return(0,ab.jsx)(Y0.Provider,{value:be,children:le})}),O6=cn.forwardRef(function(t,n){return(0,ab.jsx)(ib,{children:(0,ab.jsx)(Nee,{...t,ref:n})})})});var xu,D6,V6=p(()=>{"use strict";"use client";xu=l(D(),1);Xn();Lo();qe();ar();b_();$h();D6=xu.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Ct(!1),f=Wh(),{labelId:u}=Ft(),m={...c.state,disabled:c.disabled||f.disabled},g=xu.useRef(null),h=qh({id:u??s,native:a});return de("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:en})})});var _l,B_,Mee,H6,B6=p(()=>{"use strict";"use client";_l=l(D(),1);Ve();Xn();ar();Lo();ls();qe();mo();qs();Xt();vc();B_=l(k(),1),Mee={...en,...fo},H6=_l.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Rt(r),{validityData:f,state:u,name:m}=Ct(!1),{setMessageIds:g}=Ft(),{errors:h}=Dn(),w=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=b||f.state.valid===!1;let{mounted:_,transitionStatus:v,setMounted:S}=oi(y);q(()=>{if(!(!y||!c))return g(M=>M.concat(c)),()=>{g(M=>M.filter(j=>j!==c))}},[y,c,g]);let C=_l.useRef(null),[E,T]=_l.useState(null),[P,A]=_l.useState(null),R=f.error;!x&&b?R=w:f.errors.length>1&&(R=f.errors);let O=R;Array.isArray(R)&&(O=R.length>1?(0,B_.jsx)("ul",{children:R.map(M=>(0,B_.jsx)("li",{children:M},M))}):R[0]);let N=Array.isArray(R)?JSON.stringify(R):R;y&&N!==P&&(A(N),T(O)),uo({open:y,ref:C,onComplete(){y||S(!1)}});let L={...u,transitionStatus:v},I=de("div",t,{ref:[n,C],state:L,props:[{id:c,children:y?O:E},d],stateAttributesMapping:Mee,enabled:_});return _?I:null})});var F6,j6,z6=p(()=>{"use strict";"use client";F6=l(D(),1);Ve();Xn();ar();Lo();mo();qe();$h();j6=F6.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Rt(r),c=Ct(!1),f=Wh(),{setMessageIds:u}=Ft(),m={...c.state,disabled:c.disabled||f.disabled};return q(()=>{if(d)return u(h=>h.concat(d)),()=>{u(h=>h.filter(w=>w!==d))}},[d,u]),de("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:en})})});var lb,U6,W6=p(()=>{"use strict";"use client";lb=l(D(),1);Ve();rt();Mn();Xn();Dh();mu();ls();ar();gu();Lo();qe();Gc();Tt();Pt();U6=lb.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:f,autoFocus:u=!1,style:m,...g}=t,{state:h,name:w,disabled:b,setTouched:x,setDirty:y,validityData:_,setFilled:v,validationMode:S,validation:C}=Ct(),{clearErrors:E,elementRef:T,submitCountRef:P}=Dn(),A=b||d,R=w??s,O={...h,disabled:A},{labelId:N}=Ft(),L=sa({id:i}),I=a!==void 0,M=a==null?void 0:String(a),j=Z(()=>C.inputRef.current?.value);ia(C.inputRef,L,M,j,!A,s),q(()=>{let W=M??C.inputRef.current?.value;W!==void 0&&v(W!=="")},[M,f,C.inputRef,v]),hi(M,()=>{M!==void 0&&(E(R),y(M!==(_.initialValue??"")),C.change(M))});let B=lb.useRef(null),V=Yc(A,B),F=xt();return de("input",t,{ref:[n,B],state:O,props:[{id:L,disabled:A,name:R,ref:C.inputRef,"aria-labelledby":N,autoFocus:u,...I?{value:a}:{defaultValue:f},onChange(W){let Y=W.currentTarget.value,z=me(ie.none,W.nativeEvent);c?.(Y,z),!I&&(y(Y!==(_.initialValue??"")),v(Y!==""),!W.nativeEvent.defaultPrevented&&!z.isCanceled&&(E(R),C.change(Y)))},onFocus(){V(!0)},onBlur(W){if(x(!0),V(!1),S==="onBlur"){let Y=W.currentTarget.value;C.commit(Y),I&&queueMicrotask(()=>{let z=C.inputRef.current?.value;z!==void 0&&z!==Y&&z!==(_.initialValue??"")&&C.commit(z)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){x(!0);let Y=W.currentTarget.value,z=W.currentTarget.form;if(z&&z===T.current&&!W.defaultPrevented){let U=W.currentTarget,K=P.current;F.start(0,()=>{P.current===K&&C.commit(U.value)})}else C.commit(Y)}}},g,W=>C.getValidationProps(A,W)],stateAttributesMapping:en})})});var yu,$6,G6,q6=p(()=>{"use strict";"use client";yu=l(D(),1);Xn();Gh();vc();$6=l(k(),1),G6=function(t){let{children:n}=t,{validityData:o,invalid:r}=Ct(!1),i=yu.useMemo(()=>wl(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=oi(s),d=yu.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,$6.jsx)(yu.Fragment,{children:n(d)})}});var cb,F_,Y6,K6=p(()=>{"use strict";"use client";cb=l(D(),1);Xn();Lo();qe();$h();H_();F_=l(k(),1),Y6=cb.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Ct(!1),f=c||s,u={...d,disabled:f},m=cb.useMemo(()=>({disabled:f}),[f]),g=de("div",t,{ref:n,state:u,props:a,stateAttributesMapping:en});return(0,F_.jsx)(ib,{children:(0,F_.jsx)(u_.Provider,{value:m,children:g})})})});var jt={};At(jt,{Control:()=>U6,Description:()=>j6,Error:()=>H6,Item:()=>Y6,Label:()=>D6,Root:()=>O6,Validity:()=>G6});var X6=p(()=>{"use strict";L6();V6();B6();z6();W6();q6();K6()});var Z6=p(()=>{"use strict"});var J6=p(()=>{"use strict"});var nCe,oCe,Q6=p(()=>{"use strict";Xt();nCe=je.startingStyle,oCe=je.endingStyle});var e7=p(()=>{"use strict"});var t7=p(()=>{"use strict"});var cr=p(()=>{"use strict";X6();Z6();J6();Q6();e7();q0();t7()});var n7=p(()=>{"use strict"});var o7=p(()=>{"use strict"});var r7=p(()=>{"use strict";n7();o7()});var i7=p(()=>{"use strict"});var s7,a7,wu,l7=p(()=>{"use strict";"use client";s7=l(D(),1);cr();a7=l(k(),1),wu=s7.forwardRef(function(t,n){return(0,a7.jsx)(jt.Control,{ref:n,...t})})});var c7=p(()=>{"use strict"});var db=p(()=>{"use strict";l7();c7()});var j_,d7=p(()=>{"use strict";j_="data-composite-item-active"});function p7(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:m=Qo}=e,[g,h]=Sl.useState(0),w=o!=null,b=Sl.useRef(null),x=po(b,d),y=Sl.useRef([]),_=Sl.useRef(!1),v=Sl.useRef(null),S=s??g,C=Z((R,O=!1)=>{if(v.current=y.current[R]??null,(a??h)(R),O){let N=y.current[R];M0(b.current,N,i,n)}}),E=Z(R=>{if(R.size===0)return;if(_.current){let I=y.current,M=I.indexOf(v.current);if(M===-1){let j=I[S];!j||rs(I,S,u)?C(jee(I,u)):v.current=j}else M!==S&&C(M);return}_.current=!0;let O=Array.from(R.keys()),N=O.find(I=>I?.hasAttribute(j_))??null,L=N?R.get(N)?.index??-1:-1;if(L!==-1)C(L);else if(rs(O,S,u)){let I=ea(O,{disabledIndices:u});os(O,I)||C(I)}M0(b.current,N,i,n)});q(()=>{if(u==null||s!=null||!_.current)return;let R=y.current;if(rs(R,S,u)){let O=ea(R,{disabledIndices:u});os(R,O)||C(O)}},[u,s,S,y,C]);let T=Z((R,O,N)=>r?r(R,O,N,y):N),P=Z(R=>{let O=R.key===_h||R.key===Sh;if(!Wc.has(R.key)||!c&&O||zee(R,m)||!b.current)return;let L=i==="rtl",I=L?wh:vh,M=L?vh:wh,j=n==="vertical"?yh:I,B=n==="vertical"?xh:M,V=ct(R.nativeEvent);if(V!=null&&N0(V)&&!tb(V)){let U=V.selectionStart,K=V.selectionEnd,J=V.value;if(U==null||R.shiftKey||U!==K||R.key!==B&&U<J.length||R.key!==j&&U>0)return}let F=S,G=ll(y,u),W=Ic(y,u);o!=null&&(F=o({disabledIndices:u,elementsRef:y,event:R,highlightedIndex:S,loopFocus:t,maxIndex:W,minIndex:G,onLoop:T,orientation:n,rtl:L}));let Y=n!=="vertical"&&R.key===I||n!=="horizontal"&&R.key===yh,z=n!=="vertical"&&R.key===M||n!=="horizontal"&&R.key===xh;c&&(R.key===_h?F=G:R.key===Sh&&(F=W)),F===S&&(Y||z)&&(t&&F===W&&Y?(F=G,r&&(F=r(R,S,F,y))):t&&F===G&&z?(F=W,r&&(F=r(R,S,F,y))):F=ea(y.current,{startingIndex:F,decrement:z,disabledIndices:u})),F!==S&&!os(y.current,F)&&(f&&R.stopPropagation(),(w||O||Y||z)&&R.preventDefault(),C(F,!0),queueMicrotask(()=>{y.current[F]?.focus()}))});return{props:{ref:x,onFocus(R){let O=b.current,N=ct(R.nativeEvent);!O||N==null||!N0(N)||N.setSelectionRange(0,N.value.length)},onKeyDown:P},highlightedIndex:S,onHighlightedIndexChange:C,elementsRef:y,onMapChange:E,relayKeyboardEvent:P}}function jee(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||rs(e,o,t))){if(r.hasAttribute(j_))return o;n===-1&&(n=o)}}return Math.max(n,0)}function zee(e,t){for(let n of gN)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var Sl,u7=p(()=>{"use strict";"use client";Sl=l(D(),1);S_();rt();Za();Ve();Ot();au();d7();ss()});function m7(e){let{render:t,className:n,style:o,refs:r=Qo,props:i=Qo,state:s=Je,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:f,grid:u,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:w,stopEventPropagation:b=!0,rootRef:x,disabledIndices:y,modifierKeys:_,highlightItemOnHover:v=!1,tag:S="div",...C}=e,E=bi(),{props:T,highlightedIndex:P,onHighlightedIndexChange:A,elementsRef:R,onMapChange:O,relayKeyboardEvent:N}=p7({grid:u,loopFocus:m,onLoop:g,orientation:f,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:E,disabledIndices:y,modifierKeys:_}),L=de(S,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:a}),I=f7.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:A,highlightItemOnHover:v,relayKeyboardEvent:N}),[P,A,v,N]);return(0,z_.jsx)(o1.Provider,{value:I,children:(0,z_.jsx)(Jm,{elementsRef:R,onMapChange:M=>{w?.(M),O(M)},children:L})})}var f7,z_,g7=p(()=>{"use strict";"use client";f7=l(D(),1);Ot();e1();u7();r1();qe();qc();z_=l(k(),1)});var h7=p(()=>{"use strict"});var b7=p(()=>{"use strict";h7()});var x7=p(()=>{"use strict"});var y7=p(()=>{"use strict";x7()});var w7=p(()=>{"use strict"});var v7=p(()=>{"use strict"});var NCe,MCe,ACe,OCe,_7=p(()=>{"use strict";ge();NCe=H.open,MCe=H.closed,ACe=H.startingStyle,OCe=H.endingStyle});var S7=p(()=>{"use strict"});var DCe,VCe,R7=p(()=>{"use strict";ge();DCe=ze.popupOpen,VCe=ze.pressed});var BCe,FCe,jCe,zCe,UCe,k7=p(()=>{"use strict";ge();BCe=H.open,FCe=H.closed,jCe=H.anchorHidden,zCe=H.side,UCe=H.align});var $Ce,GCe,qCe,YCe,C7=p(()=>{"use strict";ge();$Ce=H.open,GCe=H.closed,qCe=H.startingStyle,YCe=H.endingStyle});var XCe,ZCe,JCe,QCe,e5e,t5e,n5e,E7=p(()=>{"use strict";ge();XCe=H.open,ZCe=H.closed,JCe=H.startingStyle,QCe=H.endingStyle,e5e=H.anchorHidden,t5e=H.side,n5e=H.align});var r5e,i5e,s5e,a5e,T7=p(()=>{"use strict";ge();r5e=H.open,i5e=H.closed,s5e=H.side,a5e=H.align});var P7=p(()=>{"use strict"});var c5e,I7=p(()=>{"use strict";ge();c5e=ze.popupOpen});var N7=p(()=>{"use strict";S7();_7();R7();w7();k7();C7();v7();E7();T7();P7();I7()});var M7=p(()=>{"use strict"});var A7=p(()=>{"use strict"});var O7=p(()=>{"use strict"});var L7=p(()=>{"use strict"});var D7=p(()=>{"use strict"});var V7=p(()=>{"use strict"});var H7=p(()=>{"use strict"});var B7=p(()=>{"use strict"});var F7=p(()=>{"use strict";M7();A7();O7();L7();D7();V7();H7();B7()});var j7=p(()=>{"use strict"});var z7=p(()=>{"use strict"});var U7=p(()=>{"use strict"});var W7=p(()=>{"use strict";j7();z7();U7();aa()});var $7=p(()=>{"use strict"});var m5e,g5e,G7=p(()=>{"use strict";ge();m5e=ze.popupOpen,g5e=ze.pressed});var q7=p(()=>{"use strict"});var b5e,x5e,y5e,w5e,v5e,Y7=p(()=>{"use strict";ge();b5e=H.open,x5e=H.closed,y5e=H.anchorHidden,w5e=H.side,v5e=H.align});var K7=p(()=>{"use strict"});var S5e,R5e,k5e,C5e,E5e,T5e,X7=p(()=>{"use strict";ge();S5e=H.open,R5e=H.closed,k5e=H.startingStyle,C5e=H.endingStyle,E5e=H.side,T5e=H.align});var I5e,N5e,M5e,A5e,Z7=p(()=>{"use strict";ge();I5e=H.open,N5e=H.closed,M5e=H.side,A5e=H.align});var L5e,D5e,V5e,H5e,J7=p(()=>{"use strict";ge();L5e=H.open,D5e=H.closed,V5e=H.startingStyle,H5e=H.endingStyle});var Q7=p(()=>{"use strict"});var e8=p(()=>{"use strict"});var t8=p(()=>{"use strict";$7();G7();q7();Y7();K7();X7();Z7();J7();Q7();e8()});var pb,n8,o8,r8,i8=p(()=>{"use strict";"use client";pb=l(D(),1),n8=l(Pr(),1);Ag();o8=l(k(),1),r8=pb.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:f}=Mg({container:r,ref:n,componentProps:t,elementProps:d});return!f&&!c?null:(0,o8.jsxs)(pb.Fragment,{children:[f,c&&n8.createPortal(o,c)]})})});var s8=p(()=>{"use strict"});var U5e,a8=p(()=>{"use strict";ge();U5e=ze.popupOpen});var l8=p(()=>{"use strict"});var $5e,G5e,q5e,Y5e,K5e,c8=p(()=>{"use strict";ge();$5e=H.open,G5e=H.closed,q5e=H.anchorHidden,Y5e=H.side,K5e=H.align});var Z5e,J5e,Q5e,e2e,t2e,n2e,d8=p(()=>{"use strict";ge();Z5e=H.open,J5e=H.closed,Q5e=H.startingStyle,e2e=H.endingStyle,t2e=H.side,n2e=H.align});var r2e,i2e,s2e,a2e,p8=p(()=>{"use strict";ge();r2e=H.open,i2e=H.closed,s2e=H.side,a2e=H.align});var c2e,d2e,p2e,u2e,u8=p(()=>{"use strict";ge();c2e=H.open,d2e=H.closed,p2e=H.startingStyle,u2e=H.endingStyle});var f8=p(()=>{"use strict"});var m8=p(()=>{"use strict"});var g8=p(()=>{"use strict";s8();a8();l8();c8();d8();p8();u8();f8();m8()});var h8=p(()=>{"use strict"});var b8=p(()=>{"use strict"});var x8=p(()=>{"use strict"});var y8=p(()=>{"use strict"});var w8=p(()=>{"use strict"});var v8=p(()=>{"use strict"});var _8=p(()=>{"use strict";b8();h8();x8();y8();w8();v8()});var S8=p(()=>{"use strict"});var U_,R8,k8=p(()=>{"use strict";"use client";U_=l(D(),1),R8=U_.createContext(void 0)});var C8=p(()=>{"use strict"});var b2e,x2e,E8=p(()=>{"use strict";Xt();b2e=je.startingStyle,x2e=je.endingStyle});var T8=p(()=>{"use strict";C8();S8();E8()});var Dr,W_,jte,$_,P8=p(()=>{"use strict";"use client";Dr=l(D(),1);Xm();Ve();Za();rt();mo();ss();au();g7();Xn();mu();Lo();h_();V_();ls();ar();Gc();k8();W_=l(k(),1),jte=[I0],$_=Dr.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:f,form:u,name:m,inputRef:g,id:h,style:w,...b}=t,{setTouched:x,setFocused:y,validationMode:_,name:v,disabled:S,state:C,validation:E,setDirty:T,setFilled:P,validityData:A}=Ct(),{labelId:R}=Ft(),{clearErrors:O,elementRef:N}=Dn(),L=rb(!0),I=S||i,M=v??m,j=Rt(h),[B,V]=el({controlled:c,default:f,name:"RadioGroup",state:"value"}),[F,G]=Dr.useState(!1),W=Z((le,Pe)=>{d?.(le,Pe),!Pe.isCanceled&&V(le)}),Y=E.getInputControl,z=Dr.useMemo(()=>({get current(){return Y()}}),[Y]),U=Dr.useRef(null),K=Dr.useRef(null),J=po(U,g),he=Dr.useRef(J),re=Z(le=>{U.current===le&&he.current===J||(he.current=J,J?.(le))});q(()=>{re(U.current)},[J,re]);let ye=Z(le=>{if(le){if(!le.disabled){K.current||(K.current=le);let Pe=U.current;(le.checked||Pe==null||Pe.disabled)&&re(le)}return()=>{K.current===le&&(K.current=null),U.current===le&&re(null)}}}),Te=Z(()=>{let le=N.current;if(!le)return B??null;for(let Pe of E.registeredInputs.keys())if(Pe.checked&&g_(Pe,le))return B??null;return null});ia(z,j,B??null,Te,!I,m),hi(B,()=>{O(M),T(B!==A.initialValue),P(B!=null),E.change(B);let le=K.current;B==null&&le&&!le.disabled&&re(le)});let ce=R??L?.legendId,we={...C,disabled:I??!1,required:a??!1,readOnly:s??!1},ne=Dr.useMemo(()=>({checkedValue:B,disabled:I,form:u,validation:E,name:M,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:W,setTouched:G,touched:F}),[B,I,u,E,M,s,ye,a,W,G,F]),be={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":I||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(le){fe(le.currentTarget,le.relatedTarget)||(G(!1),x(!0),y(!1),_==="onBlur"&&E.commit(B))},onKeyDownCapture(le){le.key.startsWith("Arrow")&&G(!0)}};return(0,W_.jsx)(R8.Provider,{value:ne,children:(0,W_.jsx)(m7,{render:o,className:r,style:w,state:we,props:[be,b,le=>E.getValidationProps(I??!1,le)],refs:[n],stateAttributesMapping:en,enableHomeAndEndKeys:!1,modifierKeys:jte})})})});var I8=p(()=>{"use strict"});var G_=p(()=>{"use strict";P8();I8()});var N8,ub,vu,q_=p(()=>{"use strict";N8=l(k(),1),ub="base-ui-disable-scrollbar",vu={className:ub,getElement(e){return(0,N8.jsx)("style",{nonce:e,href:ub,precedence:"base-ui:low",children:`.${ub}{scrollbar-width:none}.${ub}::-webkit-scrollbar{display:none}`})}}});var M8=p(()=>{"use strict"});var A8=p(()=>{"use strict"});var O8=p(()=>{"use strict"});function Qc(e,t){return Math.max(0,e-t)}function ed(e,t){if(t<=0)return 0;let n=vl(e,0,t),o=n,r=t-n,i=o<=Vo,s=r<=Vo;return i&&s?o<=r?0:t:i?0:s?t:n}var Vo,fb=p(()=>{"use strict";D_();Vo=1});var L8=p(()=>{"use strict"});var D8=p(()=>{"use strict"});var V8=p(()=>{"use strict"});var H8=p(()=>{"use strict"});var B8=p(()=>{"use strict"});var F8=p(()=>{"use strict"});var j8=p(()=>{"use strict";V8();A8();M8();L8();H8();D8();O8();B8();F8()});function Et(){let e=td.useContext(Y_);if(e===void 0)throw new Error(tt(60));return e}function mb(){let e=td.useContext(K_);if(e===void 0)throw new Error(tt(61));return e}var td,Y_,K_,Zn=p(()=>{"use strict";"use client";on();td=l(D(),1),Y_=td.createContext(void 0),K_=td.createContext(void 0)});var z8,U8=p(()=>{"use strict";fu();Nh();z8={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:ra(t,o)!==""},hasNullItemLabel:(e,t)=>t?iM(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>as(t,r,n)):as(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function W8(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:f,disabled:u=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:w,inputRef:b,onOpenChangeComplete:x,items:y,multiple:_=!1,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:C=U0,highlightItemOnHover:E=!0,children:T}=e,{clearErrors:P}=Dn(),{setDirty:A,setTouched:R,setFocused:O,validityData:N,setFilled:L,name:I,disabled:M,validation:j,validationMode:B}=Ct(),V=sa({id:t}),F=M||u,G=I??d,[W,Y]=el({controlled:n,default:_?o??Qo:o,name:"Select",state:"value"}),[z,U]=el({controlled:i,default:s,name:"Select",state:"open"}),K=Nt.useRef([]),J=Nt.useRef([]),he=Nt.useRef(null),re=Nt.useRef(null),ye=Nt.useRef(0),Te=Nt.useRef(null),ce=Nt.useRef([]),we=Nt.useRef(!1),ne=Nt.useRef(null),be=Nt.useRef(null),le=Nt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Pe=Nt.useRef(!1),at=Nt.useRef(W),{openMethod:pe,triggerProps:He}=AN(z),ae=lt(()=>new ir({id:V,labelId:void 0,modal:h,multiple:_,disabled:F,readOnly:m,required:g,highlightItemOnHover:E,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:C,value:W,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Je,triggerProps:Je,itemRoot:{props:Je,multiple:_,disabled:F,readOnly:m,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Ze,setOpen:Ze,handleScrollArrowVisibility:Ze,onOpenChangeComplete:Ze,listRef:K,popupRef:he,scrollHandlerRef:re,scrollArrowsMountedCountRef:ye,valueRef:Te,valuesRef:ce,labelsRef:J,typingRef:we,selectionRef:le,firstItemTextRef:ne,selectedItemTextRef:be,alignItemWithTriggerActiveRef:Pe,initialValueRef:at},z8)).current,[Me,We]=Nt.useState(!1),{mounted:ht,transitionStatus:$,forceUnmount:Q}=Lg({open:z,ref:he,preventUnmountOnClose:Me,setPreventUnmountOnClose:We,onUnmount(){ae.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Ae=ae.useState("activeIndex"),oe=ae.useState("selectedIndex"),ue=ae.useState("triggerElement"),Xe=ae.useState("positionerElement"),wt=Kh(pe),dt=pe??wt,Kt=Nt.useMemo(()=>_?"":ra(W,S),[_,W,S]),Un=Nt.useMemo(()=>_&&Array.isArray(W)?W.map($e=>ra($e,S)):ra(W,S),[_,W,S]),ti=ft(ue),ao=Z(()=>Un);ia(ti,V,W,ao,!F,d);let Tn=_?Array.isArray(W)&&W.length>0:W!=null&&Kt!=="";q(()=>{L(Tn)},[Tn,L]),q(function(){let ee=W0(ce.current,W,C,_);ee===null&&(be.current=null),!z&&ae.set("selectedIndex",ee)},[_,z,W,C,ae]),hi(W,()=>{P(G),A(JN(W,N.initialValue,C)),j.change(W)});let Pn=Z(($e,ee)=>{let ve=ee,Oe=G1(ve);a?.($e,ve),!ee.isCanceled&&($e||We(Oe()),U($e),!$e&&(ee.reason===ie.focusOut||ee.reason===ie.outsidePress)&&(R(!0),O(!1),B==="onBlur"&&j.commit(W)))});Nt.useImperativeHandle(w,()=>({unmount:Q,close:()=>{ae.state.open&&Pn(!1,me(ie.imperativeAction))}}),[Q,Pn,ae]);let Wn=Z(($e,ee)=>{r?.($e,ee),!ee.isCanceled&&Y($e)}),lo=Z($e=>{let ee=Qc($e.scrollHeight,$e.clientHeight),ve=ed($e.scrollTop,ee),Oe=ve>0,_t=ve<ee;ae.set("scrollUpArrowVisible",Oe),ae.set("scrollDownArrowVisible",_t)}),Mt=r0({open:z,onOpenChange:Pn,elements:{reference:ue,floating:Xe}}),$n=Qp(Mt,{enabled:!F,event:"mousedown"}),To=ml(Mt),Zo=u0(Mt,{enabled:!F,listRef:K,activeIndex:Ae,selectedIndex:oe,disabledIndices:Qo,onNavigate($e){$e===null&&!z||ae.set("activeIndex",$e)},focusItemOnHover:E}),Zi=f0(Mt,{enabled:!F&&(z||!m&&!_),listRef:J,activeIndex:Ae,selectedIndex:oe,disabledIndices:$e=>tb(K.current[$e]),onMatch($e){z?ae.set("activeIndex",$e):Wn(ce.current[$e],me(ie.none))},onTyping($e){we.current=$e}}),et=Nt.useMemo(()=>bt(Zi.reference,Zo.reference,To.reference,$n.reference,He),[$n.reference,Zi.reference,Zo.reference,To.reference,He]),Jt=Nt.useMemo(()=>bt(Lc,Zi.floating,Zo.floating,To.floating),[Zi.floating,Zo.floating,To.floating]),yn=Zo.item??Je,nn=Nt.useMemo(()=>({props:yn,multiple:_,disabled:F,readOnly:m,isItemEqualToValue:C}),[yn,_,F,m,C]);ae.useContextCallback("setValue",Wn),ae.useContextCallback("setOpen",Pn),ae.useContextCallback("handleScrollArrowVisibility",lo),ae.useContextCallback("onOpenChangeComplete",x),YN(()=>{ae.update({popupProps:Jt,triggerProps:et,itemRoot:nn})}),ae.useSyncedValues({id:V,modal:h,multiple:_,disabled:F,readOnly:m,required:g,highlightItemOnHover:E,value:W,open:z,mounted:ht,transitionStatus:$,popupProps:Jt,triggerProps:et,itemRoot:nn,items:y,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:C,openMethod:dt});let Po=po(b,j.inputRef),wn=_?void 0:G,Ws=Nt.useMemo(()=>!_||!Array.isArray(W)||!G?null:W.map($e=>{let ee=ra($e,S);return(0,nd.jsx)("input",{type:"hidden",form:c,name:G,value:ee,disabled:F},ee)}),[_,W,c,G,S,F]);return(0,nd.jsxs)(Y_.Provider,{value:ae,children:[(0,nd.jsx)(K_.Provider,{value:Mt,children:T}),(0,nd.jsx)("input",{...j.getValidationProps(F,{onFocus(){ae.state.triggerElement?.focus({focusVisible:!0})},onChange($e){if($e.nativeEvent.defaultPrevented||F||m)return;let ee=$e.currentTarget.value,ve=me(ie.none,$e.nativeEvent);function Oe(){if(_)return;let _t=ee.toLowerCase(),In=ce.current.findIndex(co=>ra(co,S).toLowerCase()===_t||$0(co,v).toLowerCase()===_t);In===-1&&(In=ce.current.findIndex((co,hc)=>{let oT=J.current[hc];return oT!=null&&oT.toLowerCase()===_t}));let Jo=ce.current[In];Jo!=null&&Wn(Jo,ve)}ae.set("forceMount",!0),queueMicrotask(Oe)}}),id:V&&wn==null?`${V}-hidden-input`:void 0,form:c,name:wn,autoComplete:f,value:Kt,disabled:F,required:g&&!(_&&Tn),readOnly:m,ref:Po,style:G?xg:Tc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ws]})}var Nt,nd,$8=p(()=>{"use strict";"use client";Nt=l(D(),1);yg();Za();Nn();KN();y_();S_();Xm();Ve();rt();Xs();Hc();Ot();Oo();Zn();Xn();mu();gu();U1();U8();Tt();Pt();q1();ls();Nh();fu();Gc();H0();fb();sr();$s();_c();nd=l(k(),1)});var G8,q8,Y8=p(()=>{"use strict";"use client";G8=l(D(),1);qe();Xn();Lo();b_();Q0();Zn();q8=G8.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Ct(),c=Et(),f=c.useState("triggerElement"),u=c.useState("id"),m=mM(u),g=qh({id:m,fallbackControlId:f?.id??u,setLabelId(h){let w=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",w)}});return de("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:en})})});var LEe,DEe,K8,X_=p(()=>{"use strict";ge();LEe=ze.popupOpen,DEe=ze.pressed,K8="data-popup-side"});var od,Jte,Qte,Z8,J8=p(()=>{"use strict";"use client";od=l(D(),1);an();Mn();Xs();Zn();Xn();Dh();ar();ge();Lo();qe();fM();ss();$s();Op();Tt();Pt();gu();Q0();X_();Jte=400,Qte={...FP,...en,popupSide:e=>e?{[K8]:e}:null,value:()=>null},Z8=od.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:f,validationMode:u,validation:m,state:g,disabled:h}=Ct(),{labelId:w}=Ft(),b=Et(),x=b.useState("readOnly"),y=b.useState("required"),_=b.useState("disabled"),v=h||_||s,S=b.useState("open"),C=b.useState("mounted"),E=b.useState("value"),T=b.useState("triggerProps"),P=b.useState("positionerElement"),A=b.useState("listElement"),R=b.useState("popupSide"),O=b.useState("id"),N=b.useState("labelId"),L=b.useState("hasSelectedValue"),I=C&&P?R:null,M=i??O,j=gM(w,N);sa({id:i});let B=ft(P),V=od.useRef(null),F=Yc(v,V),{getButtonProps:G,buttonRef:W}=No({disabled:v,native:a}),Y=b.useStateSetter("triggerElement"),z=xt(),U=xt(),K=xt();od.useEffect(()=>{if(S)return K.start(Jte,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{K.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},U.clear()},[S,b,U,K]);let J=bt(T,{id:M,role:"combobox","aria-expanded":S,"aria-haspopup":"listbox","aria-controls":S?A?.id??sl(P)?.id:void 0,"aria-labelledby":j,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ye){F(!0),S&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,me(ie.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){fe(P,ye.relatedTarget)||(f(!0),F(!1),u==="onBlur"&&m.commit(E))},onMouseDown(ye){if(S)return;let Te=Ie(ye.currentTarget);function ce(we){if(!V.current)return;let ne=we.target;fe(V.current,ne)||fe(B.current,ne)||uM(we,V.current)||b.context.setOpen(!1,me(ie.cancelOpen,we))}U.start(0,()=>{Te.addEventListener("mouseup",ce,{once:!0})})}},c,G),he=m.getValidationProps(v,J);he.role="combobox";let re={...g,open:S,disabled:v,value:E,readOnly:x,popupSide:I,placeholder:!L};return de("button",t,{ref:[n,V,W,Y],state:re,stateAttributesMapping:Qte,props:he})})});var Q8,ene,e9,t9=p(()=>{"use strict";"use client";Q8=l(D(),1);qe();Zn();Nh();ene={value:()=>null},e9=Q8.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Et(),f=c.useState("value"),u=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,w=c.useState("hasNullItemLabel",h),b={value:f,placeholder:!g},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:h&&!w?x=s:Array.isArray(f)?x=sM(f,u,m):x=G0(f,u,m),de("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:ene})})});var n9,o9,r9=p(()=>{"use strict";"use client";n9=l(D(),1);qe();Zn();ge();o9=n9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Et().useState("open")};return de("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Cc})})});var i9,s9,a9,l9=p(()=>{"use strict";"use client";i9=l(D(),1);Oo();Zn();s9=l(k(),1),a9=i9.forwardRef(function(t,n){let o=Et(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,s9.jsx)(Kp,{ref:n,...t}):null})});var c9,tne,d9,p9=p(()=>{"use strict";"use client";c9=l(D(),1);Zn();ge();Xt();qe();tne={...Ar,...fo},d9=c9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Et(),d=a.useState("open"),c=a.useState("mounted"),f=a.useState("transitionStatus");return de("div",t,{state:{open:d,transitionStatus:f},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:tne})})});function da(){let e=gb.useContext(Z_);if(!e)throw new Error(tt(59));return e}var gb,Z_,rd=p(()=>{"use strict";"use client";on();gb=l(D(),1),Z_=gb.createContext(void 0)});function id(e,t){e&&Object.assign(e.style,t)}var hb,bb=p(()=>{"use strict";hb={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var dr,_u,nne,u9,f9=p(()=>{"use strict";"use client";dr=l(D(),1);Eh();Ve();rt();Zn();e1();n_();rd();D0();pl();bb();Tt();Pt();fu();o_();LM();_u=l(k(),1),nne={position:"fixed"},u9=dr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:w,alignItemWithTrigger:b=!0,collisionAvoidance:x=hI,style:y,..._}=t,v=Et(),S=mb(),C=v.useState("open"),E=v.useState("mounted"),T=v.useState("modal"),P=v.useState("value"),A=v.useState("openMethod"),R=v.useState("positionerElement"),O=v.useState("triggerElement"),N=v.useState("isItemEqualToValue"),L=v.useState("transitionStatus"),I=dr.useRef(null),M=dr.useRef(null),[j,B]=dr.useState(b),V=E&&j&&A!=="touch";!E&&j!==b&&B(b),dr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>V),OM((V||T)&&C,A==="touch",R,O);let F=Fh({anchor:o,floatingRootContext:S,positionMethod:s,mounted:E,side:a,sideOffset:c,align:d,alignOffset:f,arrowPadding:g,collisionBoundary:u,collisionPadding:m,sticky:h,disableAnchorTracking:w??V,collisionAvoidance:x,keepMounted:!0}),G=V?"none":F.side,W=V?nne:F.positionerStyles,Y={open:C,side:G,align:F.align,anchorHidden:F.anchorHidden};q(()=>{v.set("popupSide",F.side)},[v,F.side]);let z=v.useStateSetter("positionerElement"),U=zh(t,Y,{styles:W,transitionStatus:L,props:_,refs:[n,z],hidden:!E,inert:!C}),K=dr.useRef(0),J=Z(re=>{if(v.context.valuesRef.current.length===0)return;let ye=K.current;K.current=re.size;let Te=me(ie.none);if(ye!==0&&!v.state.multiple&&P!==null&&uu(v.context.valuesRef.current,P,N)===-1){let we=v.context.initialValueRef.current,be=we!=null&&uu(v.context.valuesRef.current,we,N)!==-1?we:null;v.context.setValue(be,Te),be===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(P)){let ce=P.filter(we=>uu(v.context.valuesRef.current,we,N)!==-1);ce.length!==P.length&&(v.context.setValue(ce,Te),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(C&&V){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};id(R,ce),id(v.context.popupRef.current,ce)}}),he=dr.useMemo(()=>({...F,side:G,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:I,scrollDownArrowRef:M}),[F,G,V,B]);return(0,_u.jsx)(Jm,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:J,children:(0,_u.jsxs)(Z_.Provider,{value:he,children:[E&&T&&(0,_u.jsx)(Th,{inert:$c(!C),cutout:O}),U]})})})});var J_,Q_=p(()=>{"use strict";J_="--transform-origin"});function g9(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function xb(e){return Qc(e.scrollHeight,e.clientHeight)}function h9(e){return ru.getScale(e)}function Su(e,t,n){return e/n[t]}function yb(e,t){return ts({x:Su(e.x,"x",t),y:Su(e.y,"y",t),width:Su(e.width,"x",t),height:Su(e.height,"y",t)})}function rne(e){let{style:t}=e,n={};for(let[o,r]of b9)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of b9){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var pr,wb,one,x9,b9,y9=p(()=>{"use strict";"use client";pr=l(D(),1);ns();li();tr();rt();an();Ve();ni();D_();Oo();Zn();ge();rd();q_();Xt();qs();qe();bb();Tt();Pt();EA();au();jh();fb();g6();qc();Q_();wb=l(k(),1),one={...Ar,...fo},x9=pr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Et(),c=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=mb(),{side:g,align:h,alignItemWithTriggerActive:w,isPositioned:b,setControlledAlignItemWithTrigger:x}=da(),y=CA(!0)!=null,_=bi(),{nonce:v,disableStyleElements:S}=m6(),C=d.useState("id"),E=d.useState("open"),T=d.useState("openMethod"),P=d.useState("mounted"),A=d.useState("popupProps"),R=d.useState("transitionStatus"),O=d.useState("triggerElement"),N=d.useState("positionerElement"),L=d.useState("listElement"),I=pr.useRef(!1),M=pr.useRef(!1),j=pr.useRef({}),B=Gn(),V=Z(Y=>{if(!N||!d.context.popupRef.current||!M.current)return;let z=N.style.top==="0px",U=N.style.bottom==="0px";if(I.current||!w||!z&&!U){d.context.handleScrollArrowVisibility(Y);return}let K=h9(N),J=Su(N.getBoundingClientRect().height,"y",K),he=Ie(N),re=Qe(N),ye=re.getComputedStyle(N),Te=parseFloat(ye.marginTop),ce=parseFloat(ye.marginBottom),we=g9(re.getComputedStyle(d.context.popupRef.current)),ne=Math.min(he.documentElement.clientHeight-Te-ce,we),be=Y.scrollTop,le=xb(Y),Pe=null,at=Me=>{N.style.height=`${Me}px`},pe=z?le-be:be,He=Math.min(J+pe,ne);if(pe<=Vo){let Me=vl(pe,0,ne-J);Me>0&&at(J+Me),Y.scrollTop=z?le:0,ne-(J+Me)<=Vo&&(I.current=!0),d.context.handleScrollArrowVisibility(Y);return}if(ne-He>Vo)Pe=z?1/0:0;else if(U&&be<le){let Me=J+pe-ne;Pe=be-(pe-Me)}let ae=Math.ceil(He);if(ae!==0&&at(ae),Pe!=null){let Me=vl(Pe,0,xb(Y));Math.abs(Y.scrollTop-Me)>Vo&&(Y.scrollTop=Me)}ae>=ne-Vo&&(I.current=!0),d.context.handleScrollArrowVisibility(Y)});pr.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),uo({open:E,ref:d.context.popupRef,onComplete(){E&&d.context.onOpenChangeComplete(!0)}});let F={open:E,transitionStatus:R,side:g,align:h};q(()=>{!N||!d.context.popupRef.current||Object.keys(j.current).length||(j.current={top:N.style.top||"0",left:N.style.left||"0",right:N.style.right,height:N.style.height,bottom:N.style.bottom,minHeight:N.style.minHeight,maxHeight:N.style.maxHeight,marginTop:N.style.marginTop,marginBottom:N.style.marginBottom})},[d,N]),q(()=>{E||w||(M.current=!1,I.current=!1,id(N,j.current))},[E,w,N]),q(()=>{let Y=d.context.popupRef.current;if(!E||!O||!N||!Y||w&&!b||d.state.transitionStatus==="ending")return;if(M.current=!0,Y.style.removeProperty(J_),!w){B.request(()=>d.context.handleScrollArrowVisibility(L||Y));return}let z=rne(Y);try{let U=d.context.selectedItemTextRef.current;U?.isConnected||(U=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let K=d.context.valueRef.current,J=Qe(N),he=J.getComputedStyle(N),re=J.getComputedStyle(Y),ye=Ie(O),Te=h9(O),ce=yb(O.getBoundingClientRect(),Te),we=yb(N.getBoundingClientRect(),Te),ne=ce.height,be=L||Y,le=be.scrollHeight,Pe=parseFloat(re.borderBottomWidth),at=parseFloat(he.marginTop)||10,pe=parseFloat(he.marginBottom)||10,He=parseFloat(he.minHeight)||100,ae=g9(re),Me=5,We=5,ht=20,$=ye.documentElement.clientHeight-at-pe,Q=ye.documentElement.clientWidth,Ae=$-ce.bottom+ne,oe,ue=_==="rtl"?ce.right-we.width:ce.left,Xe=0;if(U&&K){let Mt=yb(K.getBoundingClientRect(),Te);oe=yb(U.getBoundingClientRect(),Te),ue=we.left+(_==="rtl"?Mt.right-oe.right:Mt.left-oe.left);let $n=Mt.top-ce.top+Mt.height/2;Xe=oe.top-we.top+oe.height/2-$n}let wt=Ae+Xe+pe+Pe,dt=Math.min($,wt),Kt=$-at-pe,Un=wt-dt,ti=Q-We;N.style.left=`${vl(ue,Me,ti-we.width)}px`,N.style.height=`${dt}px`,N.style.maxHeight="none",N.style.marginTop=`${at}px`,N.style.marginBottom=`${pe}px`,Y.style.height="100%";let ao=xb(be),Tn=Un>=ao-Vo;Tn&&(dt=Math.min($,we.height)-(Un-ao));let Pn=ce.top<ht||ce.bottom>$-ht||Math.ceil(dt)+Vo<Math.min(le,He),Wn=(J.visualViewport?.scale??1)!==1&&mt.engine.webkit;if(Pn||Wn){id(N,j.current),x(!1);return}let lo=Math.max(He,dt);if(Tn){let Mt=Math.max(0,$-wt);N.style.top=we.height>=Kt?"0":`${Mt}px`,N.style.height=`${dt}px`,be.scrollTop=xb(be)}else N.style.bottom="0",be.scrollTop=Un;if(oe){let Mt=we.top,$n=we.height,To=oe.top+oe.height/2,Zo=vl($n>0?(To-Mt)/$n*100:50,0,100);Y.style.setProperty(J_,`50% ${Zo}%`)}(lo===$||dt>=ae)&&(I.current=!0),d.context.handleScrollArrowVisibility(be),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,E,N,O,w,x,B,L,u,_,b]),pr.useEffect(()=>{if(!w||!N||!E)return;let Y=Qe(N);function z(U){d.context.setOpen(!1,me(ie.windowResize,U))}return Ne(Y,"resize",z)},[d,w,N,E]);let G={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Y){y&&Wc.has(Y.key)&&Y.stopPropagation()},onScroll(Y){L||V(Y.currentTarget)},...w&&{style:L?{height:"100%"}:hb},className:!L&&w?vu.className:void 0},W=de("div",t,{ref:[n,d.context.popupRef],state:F,stateAttributesMapping:one,props:[A,G,Xc(R),a]});return(0,wb.jsxs)(pr.Fragment,{children:[!S&&vu.getElement(v),(0,wb.jsx)(Zp,{context:m,modal:!1,disabled:!P,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:W})]})});b9=[["transform","none"],["scale","1"],["translate","0 0"]]});var w9,v9,_9=p(()=>{"use strict";"use client";w9=l(D(),1);Zn();rd();qe();q_();bb();v9=w9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Et(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:f}=da(),u=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...f&&{style:hb},className:u&&m!=="touch"?vu.className:void 0},w=a.useStateSetter("listElement");return de("div",t,{ref:[n,w],props:[h,s]})})});function _b(){let e=vb.useContext(eS);if(!e)throw new Error(tt(57));return e}var vb,eS,Sb=p(()=>{"use strict";"use client";on();vb=l(D(),1),eS=vb.createContext(void 0)});var Vr,S9,R9,k9=p(()=>{"use strict";"use client";Vr=l(D(),1);Ve();Zn();rP();qe();Sb();Op();Tt();Pt();fu();nr();S9=l(k(),1),R9=Vr.memo(Vr.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...f}=t,u=Vr.useRef(null),m=oP({guess:!0,label:a,textRef:u}),g=Et(),{props:h,multiple:w,disabled:b,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),_=b||d,v=g.useState("isActive",m.index),S=g.useState("open"),C=g.useState("isSelected",s),E=g.useState("isSelectedByFocus",m.index),T=m.index,P=Vr.useRef(null);q(()=>{let F=g.context.valuesRef.current;return F[T]=s,()=>{delete F[T]}},[T,s,g]),q(()=>{let F=g.state.value,G=g.state.selectedIndex,W=G,Y;w&&Array.isArray(F)?(W=QN(T,s,g.context.valuesRef.current,F,y,G),Y=W===T,T===G&&!Y&&(g.context.selectedItemTextRef.current=null)):(Y=F!==void 0&&as(s,F,y),Y&&(W=T)),g.set("selectedIndex",W),Y&&u.current&&(g.context.selectedItemTextRef.current=u.current)},[T,w,y,g,s]);let A=Vr.useRef("mouse"),R=Vr.useRef(!1),{getButtonProps:O,buttonRef:N}=No({disabled:_,focusableWhenDisabled:!0,native:c,composite:!0}),L={disabled:_,selected:C,highlighted:v};function I(F){if(b||x)return;let G=g.state.value;if(w){let W=Array.isArray(G)?G:[],Y=C?eM(W,s,y):[...W,s];g.context.setValue(Y,me(ie.itemPress,F))}else g.context.setValue(s,me(ie.itemPress,F)),g.context.setOpen(!1,me(ie.itemPress,F))}function M(){g.context.selectionRef.current.dragY=0}let j={role:"option","aria-selected":C,tabIndex:S&&v?0:-1,onKeyDown(F){g.set("activeIndex",T),F.key===" "&&g.context.typingRef.current&&F.preventDefault()},onClick(F){let G=A.current!=="touch",W=F.nativeEvent.pointerType,Y=G&&ci(F.nativeEvent)&&(W!==void 0||v),z=G&&!Y&&!R.current;R.current=!1,!(_||z)&&I(F.nativeEvent)},onPointerEnter(F){A.current=F.pointerType},onPointerMove(F){if(F.pointerType==="mouse"&&F.buttons===1){let G=g.context.selectionRef.current;G.dragY+=F.movementY,G.dragY**2>=64&&(G.allowUnselectedMouseUp=!0)}},onPointerDown(F){A.current=F.pointerType,R.current=!0,M()},onMouseUp(){if(M(),_||A.current==="touch"||R.current)return;let F=!g.context.selectionRef.current.allowSelectedMouseUp&&C,G=!g.context.selectionRef.current.allowUnselectedMouseUp&&!C;F||G||(R.current=!0,P.current?.click(),R.current=!1)}},B=de("div",t,{ref:[N,n,m.ref,P],state:L,props:[h,j,f,O]}),V=Vr.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:E}),[C,T,u,E]);return(0,S9.jsx)(eS.Provider,{value:V,children:B})}))});var C9,E9,T9,P9=p(()=>{"use strict";"use client";C9=l(D(),1);Sb();yA();E9=l(k(),1),T9=C9.forwardRef(function(t,n){let{selected:o}=_b();return t.keepMounted||o?(0,E9.jsx)(xA,{...t,selected:o,ref:n}):null})});var sd,I9,N9=p(()=>{"use strict";"use client";sd=l(D(),1);Zn();Sb();qe();I9=sd.memo(sd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=_b(),s=Et(),{render:a,className:d,style:c,...f}=t,u=sd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return de("div",t,{ref:[u,n,r],props:f})}))});var M9,A9,O9=p(()=>{"use strict";"use client";M9=l(D(),1);rd();Zn();ge();qe();A9=M9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Et(),{side:d,align:c,arrowRef:f,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:g}=da(),w={open:a.useState("open"),side:d,align:c,uncentered:m},b=de("div",t,{state:w,ref:[f,n],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Ec});return g?null:b})});function ine(e,t,n,o,r,i){if(t){let f=0,u=n+r-Vo;for(let h=0;h<e.length;h+=1){let w=e[h];if(w&&w.offsetTop>=u){f=h;break}}let m=Math.max(0,f-1),g=e[m];return m<f&&g?ed(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+Vo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>a){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?ed(c.offsetTop+c.offsetHeight-o+r,i):i}var L9,Rb,tS=p(()=>{"use strict";"use client";L9=l(D(),1);Mn();Ve();Zn();rd();vc();qs();qe();Xt();fb();Rb=L9.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",f=Et(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:g}=da(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",w=f.useState(h),b=f.useState("openMethod"),x=w&&b!=="touch",y=xt(),_=c?g:m,{mounted:v,transitionStatus:S,setMounted:C}=oi(x);q(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),uo({open:x,ref:_,onComplete(){x||C(!1)}});let P=de("div",t,{ref:[n,_],state:{direction:s,visible:x,side:u,transitionStatus:S},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(R){if(R.movementX===0&&R.movementY===0||y.isStarted())return;f.set("activeIndex",null);function O(){let N=f.state.listElement??f.context.popupRef.current;if(!N)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(N);let L=Qc(N.scrollHeight,N.clientHeight),I=ed(N.scrollTop,L),M=I===(c?0:L),j=f.context.listRef.current;if(I!==N.scrollTop&&(N.scrollTop=I),M){y.clear();return}if(j.length>0){let B=_.current?.offsetHeight||0;N.scrollTop=ine(j,c,I,N.clientHeight,B,L)}y.start(40,O)}y.start(40,O)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:fo});return v||a?P:null})});var D9,V9,H9,B9=p(()=>{"use strict";"use client";D9=l(D(),1);tS();V9=l(k(),1),H9=D9.forwardRef(function(t,n){return(0,V9.jsx)(Rb,{...t,ref:n,direction:"down"})})});var F9,j9,z9,U9=p(()=>{"use strict";"use client";F9=l(D(),1);tS();j9=l(k(),1),z9=F9.forwardRef(function(t,n){return(0,j9.jsx)(Rb,{...t,ref:n,direction:"up"})})});function W9(){let e=kb.useContext(nS);if(e===void 0)throw new Error(tt(56));return e}var kb,nS,oS=p(()=>{"use strict";"use client";on();kb=l(D(),1),nS=kb.createContext(void 0)});var ad,$9,G9,q9=p(()=>{"use strict";"use client";ad=l(D(),1);oS();qe();$9=l(k(),1),G9=ad.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=ad.useState(),c=ad.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),f=de("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,$9.jsx)(nS.Provider,{value:c,children:f})})});var Y9,K9,X9=p(()=>{"use strict";"use client";Y9=l(D(),1);Ve();mo();oS();qe();K9=Y9.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=W9(),c=Rt(s);return q(()=>(d(c),()=>{d(u=>u===c?void 0:u)}),[c,d]),de("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var Z9,J9=p(()=>{"use strict";"use client";HM();Z9=VM});var nt={};At(nt,{Arrow:()=>A9,Backdrop:()=>d9,Group:()=>G9,GroupLabel:()=>K9,Icon:()=>o9,Item:()=>R9,ItemIndicator:()=>T9,ItemText:()=>I9,Label:()=>q8,List:()=>v9,Popup:()=>x9,Portal:()=>a9,Positioner:()=>u9,Root:()=>W8,ScrollDownArrow:()=>H9,ScrollUpArrow:()=>z9,Separator:()=>Z9,Trigger:()=>Z8,Value:()=>e9});var Q9=p(()=>{"use strict";$8();Y8();J8();t9();r9();l9();p9();f9();y9();_9();k9();P9();N9();O9();B9();U9();q9();X9();J9()});var eO=p(()=>{"use strict"});var MIe,tO=p(()=>{"use strict";ge();MIe=ze.popupOpen});var OIe,LIe,DIe,VIe,nO=p(()=>{"use strict";ge();OIe=H.open,LIe=H.closed,DIe=H.startingStyle,VIe=H.endingStyle});var BIe,FIe,jIe,zIe,UIe,oO=p(()=>{"use strict";ge();BIe=H.open,FIe=H.closed,jIe=H.anchorHidden,zIe=H.side,UIe=H.align});var $Ie,GIe,qIe,YIe,KIe,XIe,rO=p(()=>{"use strict";ge();$Ie=H.open,GIe=H.closed,qIe=H.startingStyle,YIe=H.endingStyle,KIe=H.side,XIe=H.align});var iO=p(()=>{"use strict"});var JIe,QIe,sO=p(()=>{"use strict";Xt();JIe=je.startingStyle,QIe=je.endingStyle});var t4e,n4e,o4e,r4e,aO=p(()=>{"use strict";ge();t4e=H.open,n4e=H.closed,o4e=H.side,r4e=H.align});var s4e,a4e,l4e,lO=p(()=>{"use strict";ge();s4e=H.startingStyle,a4e=H.endingStyle,l4e=H.side});var d4e,p4e,u4e,cO=p(()=>{"use strict";ge();d4e=H.startingStyle,p4e=H.endingStyle,u4e=H.side});var Hn=p(()=>{"use strict";Q9();X_();eO();tO();nO();Q_();oO();rO();iO();sO();aO();lO();cO();aa()});var dO=p(()=>{"use strict";aa()});var pO=p(()=>{"use strict"});var uO=p(()=>{"use strict"});var fO=p(()=>{"use strict"});var mO=p(()=>{"use strict"});var gO=p(()=>{"use strict"});var hO=p(()=>{"use strict"});var bO=p(()=>{"use strict"});var xO=p(()=>{"use strict";uO();fO();mO();gO();hO();pO();bO()});function yO(){let e=Cb.useContext(rS);if(e===void 0)throw new Error(tt(63));return e}var Cb,rS,iS=p(()=>{"use strict";"use client";on();Cb=l(D(),1),rS=Cb.createContext(void 0)});var wO,vO,sS=p(()=>{"use strict";wO="data-checked",vO="data-unchecked"});var Eb,aS=p(()=>{"use strict";Lo();sS();Eb={...en,checked(e){return e?{[wO]:""}:{[vO]:""}}}});var Rl,Ru,SO,RO=p(()=>{"use strict";"use client";Rl=l(D(),1);Xm();Za();Ve();yg();Ot();qe();mo();Op();iS();aS();i1();Xn();Dh();mu();ls();ar();oA();gu();Tt();Pt();Gc();Ru=l(k(),1),SO=Rl.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:f,nativeButton:u=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:w=!1,render:b,uncheckedValue:x,value:y,style:_,...v}=t,{clearErrors:S}=Dn(),{state:C,setTouched:E,setDirty:T,validityData:P,setFilled:A,validationMode:R,disabled:O,name:N,validation:L}=Ct(),{labelId:I}=Ft(),M=O||w,j=N??f,B=Rl.useRef(null),V=po(B,c,L.inputRef),F=Rl.useRef(null),G=Yc(M,F),W=Rt(),Y=sa({id:d}),z=u?void 0:Y,[U,K]=el({controlled:o,default:!!i,name:"Switch",state:"checked"});ia(F,W,U,void 0,!M,f),q(()=>{A(U)},[U,A]),hi(U,()=>{S(j),T(U!==P.initialValue),L.change(U)});let{getButtonProps:J,buttonRef:he}=No({disabled:M,native:u}),re=nA(s,I,B,!u,z,v["aria-label"]),ye={id:u?Y:W,role:"switch","aria-checked":U,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":re,onFocus(){G(!0)},onBlur(){let ne=B.current;!ne||M||(E(!0),G(!1),R==="onBlur"&&L.commit(ne.checked))},onClick(ne){if(g||M)return;ne.preventDefault();let be=B.current;be&&Sc(be,ne)}},Te={...L.getValidationProps(M),checked:U,disabled:M,form:a,id:z,name:j,required:h,style:j?xg:Tc,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ne){if(ne.nativeEvent.defaultPrevented)return;if(g){ne.preventDefault();return}let be=ne.currentTarget.checked,le=me(ie.none,ne.nativeEvent);m?.(be,le),!le.isCanceled&&K(be)},onClick(ne){ne.stopPropagation()},onFocus(){F.current?.focus()},...y!==void 0?{value:y}:Je},ce=Rl.useMemo(()=>({...C,checked:U,disabled:M,readOnly:g,required:h}),[C,U,M,g,h]),we=de("span",t,{state:ce,ref:[n,F,he],props:[ye,v,J,ne=>L.getValidationProps(M,ne)],stateAttributesMapping:Eb});return(0,Ru.jsxs)(rS.Provider,{value:ce,children:[we,!U&&j&&x!==void 0&&(0,Ru.jsx)("input",{type:"hidden",form:a,name:j,value:x,disabled:M}),(0,Ru.jsx)("input",{...Te,suppressHydrationWarning:!0})]})})});var kO,CO,EO=p(()=>{"use strict";"use client";kO=l(D(),1);iS();qe();aS();CO=kO.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=yO();return de("span",t,{state:a,ref:n,stateAttributesMapping:Eb,props:s})})});var ku={};At(ku,{Root:()=>SO,Thumb:()=>CO});var TO=p(()=>{"use strict";RO();EO()});var PO=p(()=>{"use strict"});var lS=p(()=>{"use strict";TO();sS();PO()});var IO=p(()=>{"use strict"});var NO=p(()=>{"use strict"});var X4e,Z4e,MO=p(()=>{"use strict";Xt();X4e=je.startingStyle,Z4e=je.endingStyle});var AO=p(()=>{"use strict"});var OO=p(()=>{"use strict"});var LO=p(()=>{"use strict"});var DO=p(()=>{"use strict"});var VO=p(()=>{"use strict";AO();IO();OO();NO();LO();MO();DO()});var HO=p(()=>{"use strict"});var BO=p(()=>{"use strict"});var eNe,tNe,FO=p(()=>{"use strict";Xt();eNe=je.startingStyle,tNe=je.endingStyle});var jO=p(()=>{"use strict"});var zO=p(()=>{"use strict"});var UO=p(()=>{"use strict"});var WO=p(()=>{"use strict"});var $O=p(()=>{"use strict"});var GO=p(()=>{"use strict"});var qO=p(()=>{"use strict"});var YO=p(()=>{"use strict"});var oNe,rNe,iNe,KO=p(()=>{"use strict";ge();oNe=H.anchorHidden,rNe=H.side,iNe=H.align});var aNe,lNe,XO=p(()=>{"use strict";ge();aNe=H.side,lNe=H.align});var ZO=p(()=>{"use strict";jO();HO();zO();BO();FO();UO();WO();$O();GO();qO();YO();KO();XO()});var JO=p(()=>{"use strict"});var QO=p(()=>{"use strict";JO()});var eL=p(()=>{"use strict"});var tL=p(()=>{"use strict";eL()});var nL=p(()=>{"use strict"});var oL=p(()=>{"use strict"});var rL=p(()=>{"use strict"});var iL=p(()=>{"use strict"});var sL=p(()=>{"use strict"});var aL=p(()=>{"use strict"});var lL=p(()=>{"use strict"});var cL=p(()=>{"use strict";nL();oL();rL();iL();sL();aL();lL()});function ur(e){let t=Tb.useContext(cS);if(t===void 0&&!e)throw new Error(tt(72));return t}var Tb,cS,pa=p(()=>{"use strict";"use client";on();Tb=l(D(),1),cS=Tb.createContext(void 0)});function uL(){let e=new fi,t=new Uc(Object.freeze(fL(void 0,e)),Object.freeze(mL(e)),pL);return Object.assign(t,{setOpen:Ze,cancelPendingOpen:Ze})}function fL(e,t,n,o=!1){return{...Xg(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function mL(e){return{popupRef:dL.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var dL,pL,Pb,dS=p(()=>{"use strict";dL=l(D(),1);Hc();Ot();Tt();Pt();E0();sr();pL={...Zg,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Pb=class extends ir{constructor(t,n,o){let r=new fi;super(fL(t,r,n,o),mL(r),pL)}setOpen=(t,n)=>{VI(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,me(ie.triggerPress,t))}}});function Qne({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=ml(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=j1(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=ld.useMemo(()=>bt(i.reference,r.reference),[i.reference,r.reference]);return jg(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Je}),null}var ld,Cu,gL,hL=p(()=>{"use strict";"use client";ld=l(D(),1);Vc();Ot();Ve();pa();Oo();Tt();sr();$s();dS();Pt();Cu=l(k(),1),gL=nu(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:f,triggerId:u,defaultTriggerId:m=null,children:g}=t,h=Dg((R,O)=>new Pb({open:o,openProp:r,activeTriggerId:m,triggerIdProp:u},R,O));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",u),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let w=h.useState("open"),b=!n&&w,x=h.useState("activeTriggerId"),y=h.useState("mounted"),_=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Bg(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:S}=Fg(b,h),C=h.useState("isInstantPhase"),E=h.useState("instantType"),T=h.useState("lastOpenChangeReason"),P=ld.useRef(null);q(()=>{w&&n&&h.setOpen(!1,me(ie.disabled))},[w,n,h]),q(()=>{S==="ending"&&T===ie.none||S!=="ending"&&C?(E!=="delay"&&(P.current=E),h.set("instantType","delay")):P.current!==null&&(h.set("instantType",P.current),P.current=null)},[S,C,T,E,h]),q(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),ld.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,me(ie.imperativeAction))}),[v,h]);let A=b||y||!n&&s!=="none";return(0,Cu.jsxs)(cS.Provider,{value:h,children:[f&&(0,Cu.jsx)(Vg,{handle:f,store:h}),A&&(0,Cu.jsx)(Qne,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:_}):g]})})});function bL(){return Ib.useContext(pS)}var Ib,pS,uS=p(()=>{"use strict";"use client";Ib=l(D(),1),pS=Ib.createContext(void 0)});function yL(e){let t=ct(e);return Be(t)?t:null}var Nb,xL,wL,vL=p(()=>{"use strict";"use client";on();Nb=l(D(),1);kt();Vc();Mn();Xs();pa();ge();qe();sr();mo();uS();Oo();Yn();nr();Tt();Pt();th();Fp();gg();xL="data-base-ui-tooltip-trigger";wL=Wg(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:f=!0,closeDelay:u,id:m,...g}=t,h=ur(!0),b=Jg(s)??h;if(!b)throw new Error(tt(82));let x=Rt(m),y=b.useState("isTriggerActive",x),_=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),S=Nb.useRef(null),C=u??0,{registerTrigger:E,isMountedByThisTrigger:T}=Hg(x,S,b,{payload:a,closeOnClick:f,closeDelay:C}),P=bL(),{activeIdRef:A,delayRef:R,isInstantPhase:O,hasProvider:N}=T1(v,{open:_}),L=jc(v);b.useSyncedValue("isInstantPhase",O);let I=b.useState("disabled"),M=d??I,j=ft(M),B=b.useState("trackCursorAxis"),V=b.useState("disableHoverablePopup"),F=Nb.useRef(!1),G=xt(),W=Nb.useRef(void 0);function Y(){return N&&A.current!=null?0:c??P??600}function z(ce){let we=S.current;if(!we||!ce)return!1;let ne=Mr(ce,`[${xL}]`);return ne!==null&&ne!==we&&fe(we,ne)}function U(ce){let we=z(ce);return F.current=we,we&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,G.clear()),we}let K=d0(v,{enabled:!M,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?m0():null,restMs:Y,delay(){return u==null&&N?{close:Or(R.current,"close")}:{close:C}},triggerElementRef:S,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!F.current}}),J=s0(v,{enabled:!M}).reference,he=ce=>{let we=F.current,ne=yL(ce),be=U(ne),le=S.current,Pe=le&&ne&&fe(le,ne);if(be&&b.select("open")&&b.select("lastOpenChangeReason")===ie.triggerHover){b.setOpen(!1,me(ie.triggerHover,ce));return}if(we&&!be&&Pe&&!j.current&&!b.select("open")&&le&&Mo(W.current)){let at=()=>{!F.current&&!j.current&&!b.select("open")&&b.setOpen(!0,me(ie.triggerHover,ce,le))},pe=Y();pe===0?(G.clear(),at()):G.start(pe,at)}},re=b.useState("appliedTriggerProps",T||B!=="none");return de("button",t,{state:{open:_},ref:[n,E,S],props:[K,J,re,{onMouseOver(ce){he(ce.nativeEvent)},onFocus(ce){z(yL(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){F.current=!1,G.clear(),W.current=void 0},onPointerEnter(ce){W.current=ce.pointerType},onPointerDown(ce){W.current=ce.pointerType,b.set("closeOnClick",f),f&&!b.select("open")&&b.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!b.select("open")&&b.cancelPendingOpen(ce.nativeEvent)},id:x,[Hp]:M?"":void 0,[xL]:M?void 0:""},g],stateAttributesMapping:Cc})})});function _L(){let e=Mb.useContext(fS);if(e===void 0)throw new Error(tt(70));return e}var Mb,fS,mS=p(()=>{"use strict";"use client";on();Mb=l(D(),1),fS=Mb.createContext(void 0)});var SL,gS,RL,kL=p(()=>{"use strict";"use client";SL=l(D(),1);pa();mS();i8();gS=l(k(),1),RL=SL.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return ur().useState("mounted")||o?(0,gS.jsx)(fS.Provider,{value:o,children:(0,gS.jsx)(r8,{ref:n,...r})}):null})});function cd(){let e=Ab.useContext(hS);if(e===void 0)throw new Error(tt(71));return e}var Ab,hS,Eu=p(()=>{"use strict";"use client";on();Ab=l(D(),1),hS=Ab.createContext(void 0)});var Ob,CL,EL,TL=p(()=>{"use strict";"use client";Ob=l(D(),1);pa();Eu();n_();mS();pl();o_();CL=l(k(),1),EL=Ob.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:w=!1,collisionAvoidance:b=bI,style:x,...y}=t,_=ur(),v=_L(),S=_.useState("open"),C=_.useState("mounted"),E=_.useState("trackCursorAxis"),T=_.useState("disableHoverablePopup"),P=_.useState("floatingRootContext"),A=_.useState("instantType"),R=_.useState("transitionStatus"),O=_.useState("adaptiveOrigin"),N=Fh({anchor:i,positionMethod:s,floatingRootContext:P,mounted:C,side:a,sideOffset:c,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:O}),L=Ob.useMemo(()=>({open:S,side:N.side,align:N.align,anchorHidden:N.anchorHidden,instant:E!=="none"?"tracking-cursor":A}),[S,N.side,N.align,N.anchorHidden,E,A]),I=zh(t,L,{styles:N.positionerStyles,transitionStatus:R,props:y,refs:[n,_.useStateSetter("positionerElement")],hidden:!C,inert:!S||E==="both"||T});return(0,CL.jsx)(hS.Provider,{value:N,children:I})})});var PL,IL,NL=p(()=>{"use strict";"use client";PL=l(D(),1);pa();Eu();ge();qs();qe();jh();Oo();sr();IL=PL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=ur(),{side:d,align:c}=cd(),f=a.useState("open"),u=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),w=a.useState("disabled"),b=a.useState("closeDelay");uo({open:f,ref:a.context.popupRef,onComplete(){f&&a.context.onOpenChangeComplete?.(!0)}}),c0(h,{enabled:!w,closeDelay:b});let x=a.useStateSetter("popupElement");return de("div",t,{state:{open:f,side:d,align:c,instant:u,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[Lc,g,Xc(m),s],stateAttributesMapping:Ec})})});var ML,AL,OL=p(()=>{"use strict";"use client";ML=l(D(),1);Eu();ge();qe();pa();AL=ML.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=ur(),{arrowRef:d,side:c,align:f,arrowUncentered:u,arrowStyles:m}=cd(),g=a.useState("open"),h=a.useState("instantType");return de("div",t,{state:{open:g,side:c,align:f,uncentered:u,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Ar})})});var LL,bS,DL,VL=p(()=>{"use strict";"use client";LL=l(D(),1);Oo();uS();bS=l(k(),1),DL=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=LL.useMemo(()=>({open:n,close:o}),[n,o]);return(0,bS.jsx)(pS.Provider,{value:n,children:(0,bS.jsx)(E1,{delay:i,timeoutMs:r,children:t.children})})}});var HL,BL,FL=p(()=>{"use strict";"use client";HL=l(D(),1);pa();Eu();qe();GA();BL=HL.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=ur(),c=cd(),f=d.useState("instantType"),{children:u,state:m}=$A({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:f};return de("div",t,{state:g,ref:n,props:[a,{children:u}],stateAttributesMapping:WA})})});function jL(){return new Tu}var Tu,zL=p(()=>{"use strict";dS();Og();Tu=class extends Oc{constructor(){super(uL(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var zt={};At(zt,{Arrow:()=>AL,Handle:()=>Tu,Popup:()=>IL,Portal:()=>RL,Positioner:()=>EL,Provider:()=>DL,Root:()=>gL,Trigger:()=>wL,Viewport:()=>BL,createHandle:()=>jL});var UL=p(()=>{"use strict";hL();vL();kL();TL();NL();OL();VL();FL();zL()});var WL=p(()=>{"use strict"});var XMe,ZMe,JMe,QMe,eAe,$L=p(()=>{"use strict";ge();XMe=H.open,ZMe=H.closed,JMe=H.anchorHidden,QMe=H.side,eAe=H.align});var nAe,oAe,rAe,iAe,sAe,aAe,GL=p(()=>{"use strict";ge();nAe=H.open,oAe=H.closed,rAe=H.startingStyle,iAe=H.endingStyle,sAe=H.side,aAe=H.align});var cAe,dAe,pAe,uAe,qL=p(()=>{"use strict";ge();cAe=H.open,dAe=H.closed,pAe=H.side,uAe=H.align});var YL=p(()=>{"use strict"});var KL=p(()=>{"use strict"});var Hr=p(()=>{"use strict";UL();gg();WL();$L();GL();qL();YL();KL()});function Bn(e){return de(e.defaultTagName??"div",e,e)}var XL=p(()=>{"use strict";qe()});var ZL=p(()=>{"use strict";XL()});var xi=p(()=>{"use strict";vP();GN();XM();qT();p_();sA();pA();gA();RA();f6();h6();la();eb();P6();cr();r7();i7();db();d6();b7();$s();y7();N7();F7();W7();t8();g8();_8();T8();G_();j8();Hn();dO();xO();lS();VO();ZO();QO();tL();cL();Hr();ZL();});var Ho=ut((a6e,JL)=>{"use strict";JL.exports=window.wp.compose});function yS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aoe(document)),e.__wpStyleRuntime}function soe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xS}]`))if(n.getAttribute(xS)===t)return!0;return!1}function QL(e,t,n){if(!e.head)return;let o=yS(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(soe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xS,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function aoe(e){let t=yS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QL(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function loe(e,t){let n=yS();n.styles.set(e,t);for(let o of n.documents.keys())QL(o,e,t)}var xS,wS,eD=p(()=>{"use strict";xS="data-wp-hash";typeof process>"u",loe("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");wS={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var tD,vS,_S,nD=p(()=>{"use strict";Re();tD=l(Se(),1);eD();vS=l(k(),1),_S=(0,tD.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,vS.jsx)("svg",{className:X(wS.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,vS.jsx)("path",{className:wS.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var SS=p(()=>{"use strict";nD()});function kS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&doe(document)),e.__wpStyleRuntime}function coe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${RS}]`))if(n.getAttribute(RS)===t)return!0;return!1}function oD(e,t,n){if(!e.head)return;let o=kS(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(coe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(RS,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function doe(e){let t=kS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oD(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function poe(e,t){let n=kS();n.styles.set(e,t);for(let o of n.documents.keys())oD(o,e,t)}var RS,xo,Lb=p(()=>{"use strict";RS="data-wp-hash";typeof process>"u",poe("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');xo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function ES(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&foe(document)),e.__wpStyleRuntime}function uoe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${CS}]`))if(n.getAttribute(CS)===t)return!0;return!1}function rD(e,t,n){if(!e.head)return;let o=ES(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uoe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(CS,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function foe(e){let t=ES();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rD(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function moe(e,t){let n=ES();n.styles.set(e,t);for(let o of n.documents.keys())rD(o,e,t)}var CS,ua,Pu=p(()=>{"use strict";CS="data-wp-hash";typeof process>"u",moe("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ua={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as goe}from"@wordpress/a11y";var Db,iD,Vb,sD,aD=p(()=>{"use strict";p_();Re();Db=l(Se(),1),iD=l(ke(),1);SS();Lb();Ji();Pu();ri();Vb=l(k(),1),sD=(0,Db.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,iD.__)("Loading"),children:c,...f},u){let m=X(rn.button,An["box-sizing"],ua["outset-ring--focus-except-active"],n!=="unstyled"&&xo.button,xo[`is-${t}`],xo[`is-${n}`],xo[`is-${o}`],a&&xo["is-loading"],r);return(0,Db.useEffect)(()=>{a&&d&&goe(d)},[a,d]),(0,Vb.jsxs)(d_,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??a,...f,children:[c,a&&n!=="unstyled"&&(0,Vb.jsx)(_S,{className:xo.spinner})]})})});var te=ut((k6e,lD)=>{"use strict";lD.exports=window.wp.primitives});var cD,dD,pD,it,uD=p(()=>{"use strict";cD=l(Se(),1),dD=l(te(),1),pD=l(k(),1),it=(0,cD.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,pD.jsx)(dD.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var fa=p(()=>{"use strict";uD()});var fD,mD,Iu,TS=p(()=>{"use strict";Re();fD=l(Se(),1);fa();Lb();mD=l(k(),1),Iu=(0,fD.forwardRef)(function({className:t,icon:n,...o},r){return(0,mD.jsx)(it,{ref:r,icon:n,className:X(xo.icon,t),size:24,...o})})});var Fn,PS=p(()=>{"use strict";aD();TS();Iu.displayName="Button.Icon";Fn=Object.assign(sD,{Icon:Iu})});var Hb,IS,NS,gD=p(()=>{"use strict";Hb=l(te(),1),IS=l(k(),1),NS=(0,IS.jsx)(Hb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IS.jsx)(Hb.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Bb,MS,AS,hD=p(()=>{"use strict";Bb=l(te(),1),MS=l(k(),1),AS=(0,MS.jsx)(Bb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MS.jsx)(Bb.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var Fb,OS,LS,bD=p(()=>{"use strict";Fb=l(te(),1),OS=l(k(),1),LS=(0,OS.jsx)(Fb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OS.jsx)(Fb.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var jb,DS,Nu,xD=p(()=>{"use strict";jb=l(te(),1),DS=l(k(),1),Nu=(0,DS.jsx)(jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DS.jsx)(jb.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var zb,VS,yi,yD=p(()=>{"use strict";zb=l(te(),1),VS=l(k(),1),yi=(0,VS.jsx)(zb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VS.jsx)(zb.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Ub,HS,wi,wD=p(()=>{"use strict";Ub=l(te(),1),HS=l(k(),1),wi=(0,HS.jsx)(Ub.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HS.jsx)(Ub.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Wb,BS,FS,vD=p(()=>{"use strict";Wb=l(te(),1),BS=l(k(),1),FS=(0,BS.jsx)(Wb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BS.jsx)(Wb.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var $b,jS,fr,_D=p(()=>{"use strict";$b=l(te(),1),jS=l(k(),1),fr=(0,jS.jsx)($b.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jS.jsx)($b.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Gb,zS,US,SD=p(()=>{"use strict";Gb=l(te(),1),zS=l(k(),1),US=(0,zS.jsx)(Gb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zS.jsx)(Gb.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Mu,Au,Ou,RD=p(()=>{"use strict";Mu=l(te(),1),Au=l(k(),1),Ou=(0,Au.jsxs)(Mu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Au.jsx)(Mu.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Au.jsx)(Mu.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var qb,WS,$S,kD=p(()=>{"use strict";qb=l(te(),1),WS=l(k(),1),$S=(0,WS.jsx)(qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WS.jsx)(qb.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var Yb,GS,ma,CD=p(()=>{"use strict";Yb=l(te(),1),GS=l(k(),1),ma=(0,GS.jsx)(Yb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GS.jsx)(Yb.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Kb,qS,YS,ED=p(()=>{"use strict";Kb=l(te(),1),qS=l(k(),1),YS=(0,qS.jsx)(Kb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qS.jsx)(Kb.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Lu,Du,KS,TD=p(()=>{"use strict";Lu=l(te(),1),Du=l(k(),1),KS=(0,Du.jsxs)(Lu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Du.jsx)(Lu.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Du.jsx)(Lu.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var kl,Cl,Xb,PD=p(()=>{"use strict";kl=l(te(),1),Cl=l(k(),1),Xb=(0,Cl.jsxs)(kl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cl.jsx)(kl.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Cl.jsx)(kl.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Cl.jsx)(kl.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Cl.jsx)(kl.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var Zb,XS,ZS,ID=p(()=>{"use strict";Zb=l(te(),1),XS=l(k(),1),ZS=(0,XS.jsx)(Zb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XS.jsx)(Zb.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var Jb,JS,ga,ND=p(()=>{"use strict";Jb=l(te(),1),JS=l(k(),1),ga=(0,JS.jsx)(Jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JS.jsx)(Jb.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var Qb,QS,Vu,MD=p(()=>{"use strict";Qb=l(te(),1),QS=l(k(),1),Vu=(0,QS.jsx)(Qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QS.jsx)(Qb.Path,{d:"M7 12L10 15L17 8"})})});var ex,eR,tR,AD=p(()=>{"use strict";ex=l(te(),1),eR=l(k(),1),tR=(0,eR.jsx)(ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eR.jsx)(ex.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var tx,nR,Bo,OD=p(()=>{"use strict";tx=l(te(),1),nR=l(k(),1),Bo=(0,nR.jsx)(tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nR.jsx)(tx.Path,{d:"M7 11L12 15L17 11"})})});var nx,oR,rR,LD=p(()=>{"use strict";nx=l(te(),1),oR=l(k(),1),rR=(0,oR.jsx)(nx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oR.jsx)(nx.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var ox,iR,El,DD=p(()=>{"use strict";ox=l(te(),1),iR=l(k(),1),El=(0,iR.jsx)(ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iR.jsx)(ox.Path,{d:"M14 6.5L9 12L14 17.5"})})});var rx,sR,aR,VD=p(()=>{"use strict";rx=l(te(),1),sR=l(k(),1),aR=(0,sR.jsx)(rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sR.jsx)(rx.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var ix,lR,Hu,HD=p(()=>{"use strict";ix=l(te(),1),lR=l(k(),1),Hu=(0,lR.jsx)(ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lR.jsx)(ix.Path,{d:"M10 6.5L15 12L10 17.5"})})});var sx,cR,Tl,BD=p(()=>{"use strict";sx=l(te(),1),cR=l(k(),1),Tl=(0,cR.jsx)(sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cR.jsx)(sx.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var ax,dR,pR,FD=p(()=>{"use strict";ax=l(te(),1),dR=l(k(),1),pR=(0,dR.jsx)(ax.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dR.jsx)(ax.Path,{d:"M5 19L19 5M19 19L5 5"})})});var lx,uR,fR,jD=p(()=>{"use strict";lx=l(te(),1),uR=l(k(),1),fR=(0,uR.jsx)(lx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uR.jsx)(lx.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var cx,mR,dx,zD=p(()=>{"use strict";cx=l(te(),1),mR=l(k(),1),dx=(0,mR.jsx)(cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mR.jsx)(cx.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var dd,pd,gR,UD=p(()=>{"use strict";dd=l(te(),1),pd=l(k(),1),gR=(0,pd.jsxs)(dd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pd.jsx)(dd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,pd.jsx)(dd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,pd.jsx)(dd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var px,hR,ds,WD=p(()=>{"use strict";px=l(te(),1),hR=l(k(),1),ds=(0,hR.jsx)(px.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hR.jsx)(px.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Bu,Fu,ps,$D=p(()=>{"use strict";Bu=l(te(),1),Fu=l(k(),1),ps=(0,Fu.jsxs)(Bu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Fu.jsx)(Bu.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Fu.jsx)(Bu.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Jn,Qn,bR,GD=p(()=>{"use strict";Jn=l(te(),1),Qn=l(k(),1),bR=(0,Qn.jsxs)(Jn.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qn.jsx)(Jn.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var ux,xR,yR,qD=p(()=>{"use strict";ux=l(te(),1),xR=l(k(),1),yR=(0,xR.jsx)(ux.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(ux.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var fx,wR,mx,YD=p(()=>{"use strict";fx=l(te(),1),wR=l(k(),1),mx=(0,wR.jsx)(fx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(fx.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var gx,vR,_R,KD=p(()=>{"use strict";gx=l(te(),1),vR=l(k(),1),_R=(0,vR.jsx)(gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(gx.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var hx,SR,ha,XD=p(()=>{"use strict";hx=l(te(),1),SR=l(k(),1),ha=(0,SR.jsx)(hx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(hx.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var ju,zu,bx,ZD=p(()=>{"use strict";ju=l(te(),1),zu=l(k(),1),bx=(0,zu.jsxs)(ju.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zu.jsx)(ju.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,zu.jsx)(ju.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Uu,Wu,RR,JD=p(()=>{"use strict";Uu=l(te(),1),Wu=l(k(),1),RR=(0,Wu.jsxs)(Uu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wu.jsx)(Uu.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Wu.jsx)(Uu.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var $u,Gu,kR,QD=p(()=>{"use strict";$u=l(te(),1),Gu=l(k(),1),kR=(0,Gu.jsxs)($u.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gu.jsx)($u.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Gu.jsx)($u.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var xx,CR,ER,e3=p(()=>{"use strict";xx=l(te(),1),CR=l(k(),1),ER=(0,CR.jsx)(xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(xx.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var yx,TR,us,t3=p(()=>{"use strict";yx=l(te(),1),TR=l(k(),1),us=(0,TR.jsx)(yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(yx.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var wx,PR,ud,n3=p(()=>{"use strict";wx=l(te(),1),PR=l(k(),1),ud=(0,PR.jsx)(wx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PR.jsx)(wx.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var qu,Yu,IR,o3=p(()=>{"use strict";qu=l(te(),1),Yu=l(k(),1),IR=(0,Yu.jsxs)(qu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yu.jsx)(qu.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Yu.jsx)(qu.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Ku,Xu,Zu,r3=p(()=>{"use strict";Ku=l(te(),1),Xu=l(k(),1),Zu=(0,Xu.jsxs)(Ku.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xu.jsx)(Ku.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Xu.jsx)(Ku.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var vx,NR,vi,i3=p(()=>{"use strict";vx=l(te(),1),NR=l(k(),1),vi=(0,NR.jsx)(vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NR.jsx)(vx.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var _x,MR,fs,s3=p(()=>{"use strict";_x=l(te(),1),MR=l(k(),1),fs=(0,MR.jsx)(_x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(_x.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Sx,AR,OR,a3=p(()=>{"use strict";Sx=l(te(),1),AR=l(k(),1),OR=(0,AR.jsx)(Sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(Sx.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Rx,LR,DR,l3=p(()=>{"use strict";Rx=l(te(),1),LR=l(k(),1),DR=(0,LR.jsx)(Rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(Rx.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var kx,VR,HR,c3=p(()=>{"use strict";kx=l(te(),1),VR=l(k(),1),HR=(0,VR.jsx)(kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(kx.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Cx,BR,FR,d3=p(()=>{"use strict";Cx=l(te(),1),BR=l(k(),1),FR=(0,BR.jsx)(Cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(Cx.Path,{d:"M5 12H19"})})});var Ex,jR,Ju,p3=p(()=>{"use strict";Ex=l(te(),1),jR=l(k(),1),Ju=(0,jR.jsx)(Ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(Ex.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Tx,zR,Px,u3=p(()=>{"use strict";Tx=l(te(),1),zR=l(k(),1),Px=(0,zR.jsx)(Tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(Tx.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ix,UR,WR,f3=p(()=>{"use strict";Ix=l(te(),1),UR=l(k(),1),WR=(0,UR.jsx)(Ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(Ix.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Qu,ef,Nx,m3=p(()=>{"use strict";Qu=l(te(),1),ef=l(k(),1),Nx=(0,ef.jsxs)(Qu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ef.jsx)(Qu.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,ef.jsx)(Qu.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Mx,$R,GR,g3=p(()=>{"use strict";Mx=l(te(),1),$R=l(k(),1),GR=(0,$R.jsx)(Mx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(Mx.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Ax,qR,YR,h3=p(()=>{"use strict";Ax=l(te(),1),qR=l(k(),1),YR=(0,qR.jsx)(Ax.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qR.jsx)(Ax.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var ms,gs,KR,b3=p(()=>{"use strict";ms=l(te(),1),gs=l(k(),1),KR=(0,gs.jsxs)(ms.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gs.jsx)(ms.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,gs.jsx)(ms.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,gs.jsx)(ms.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,gs.jsx)(ms.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,gs.jsx)(ms.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,gs.jsx)(ms.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var Ox,XR,Lx,x3=p(()=>{"use strict";Ox=l(te(),1),XR=l(k(),1),Lx=(0,XR.jsx)(Ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(Ox.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var tf,nf,Dx,y3=p(()=>{"use strict";tf=l(te(),1),nf=l(k(),1),Dx=(0,nf.jsxs)(tf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,nf.jsx)(tf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,nf.jsx)(tf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Vx,ZR,ba,w3=p(()=>{"use strict";Vx=l(te(),1),ZR=l(k(),1),ba=(0,ZR.jsx)(Vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(Vx.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var of,rf,sf,v3=p(()=>{"use strict";of=l(te(),1),rf=l(k(),1),sf=(0,rf.jsxs)(of.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rf.jsx)(of.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,rf.jsx)(of.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var af,lf,Hx,_3=p(()=>{"use strict";af=l(te(),1),lf=l(k(),1),Hx=(0,lf.jsxs)(af.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lf.jsx)(af.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,lf.jsx)(af.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var cf,df,fd,S3=p(()=>{"use strict";cf=l(te(),1),df=l(k(),1),fd=(0,df.jsxs)(cf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,df.jsx)(cf.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,df.jsx)(cf.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Bx,JR,xa,R3=p(()=>{"use strict";Bx=l(te(),1),JR=l(k(),1),xa=(0,JR.jsx)(Bx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(Bx.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Fx,QR,ek,k3=p(()=>{"use strict";Fx=l(te(),1),QR=l(k(),1),ek=(0,QR.jsx)(Fx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(Fx.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var jx,tk,md,C3=p(()=>{"use strict";jx=l(te(),1),tk=l(k(),1),md=(0,tk.jsx)(jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tk.jsx)(jx.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var zx,nk,gd,E3=p(()=>{"use strict";zx=l(te(),1),nk=l(k(),1),gd=(0,nk.jsx)(zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nk.jsx)(zx.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var pf,uf,ok,T3=p(()=>{"use strict";pf=l(te(),1),uf=l(k(),1),ok=(0,uf.jsxs)(pf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uf.jsx)(pf.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,uf.jsx)(pf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Ux,rk,Pl,P3=p(()=>{"use strict";Ux=l(te(),1),rk=l(k(),1),Pl=(0,rk.jsx)(Ux.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rk.jsx)(Ux.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Wx,ik,$x,I3=p(()=>{"use strict";Wx=l(te(),1),ik=l(k(),1),$x=(0,ik.jsx)(Wx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ik.jsx)(Wx.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var Gx,sk,hd,N3=p(()=>{"use strict";Gx=l(te(),1),sk=l(k(),1),hd=(0,sk.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sk.jsx)(Gx.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var qx,ak,Yx,M3=p(()=>{"use strict";qx=l(te(),1),ak=l(k(),1),Yx=(0,ak.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ak.jsx)(qx.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Kx,lk,ck,A3=p(()=>{"use strict";Kx=l(te(),1),lk=l(k(),1),ck=(0,lk.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lk.jsx)(Kx.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var Xx,dk,Il,O3=p(()=>{"use strict";Xx=l(te(),1),dk=l(k(),1),Il=(0,dk.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dk.jsx)(Xx.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var bd,ff,pk,L3=p(()=>{"use strict";bd=l(te(),1),ff=l(k(),1),pk=(0,ff.jsxs)(bd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ff.jsx)(bd.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,ff.jsx)(bd.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var Zx,uk,Fo,D3=p(()=>{"use strict";Zx=l(te(),1),uk=l(k(),1),Fo=(0,uk.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uk.jsx)(Zx.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Jx,fk,mk,V3=p(()=>{"use strict";Jx=l(te(),1),fk=l(k(),1),mk=(0,fk.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fk.jsx)(Jx.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var Qx,gk,xd,H3=p(()=>{"use strict";Qx=l(te(),1),gk=l(k(),1),xd=(0,gk.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gk.jsx)(Qx.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var ey,hk,bk,B3=p(()=>{"use strict";ey=l(te(),1),hk=l(k(),1),bk=(0,hk.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hk.jsx)(ey.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var ty,xk,yd,F3=p(()=>{"use strict";ty=l(te(),1),xk=l(k(),1),yd=(0,xk.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xk.jsx)(ty.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var ny,yk,wk,j3=p(()=>{"use strict";ny=l(te(),1),yk=l(k(),1),wk=(0,yk.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yk.jsx)(ny.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var oy,vk,Nl,z3=p(()=>{"use strict";oy=l(te(),1),vk=l(k(),1),Nl=(0,vk.jsx)(oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vk.jsx)(oy.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var mf,gf,wd,U3=p(()=>{"use strict";mf=l(te(),1),gf=l(k(),1),wd=(0,gf.jsxs)(mf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gf.jsx)(mf.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,gf.jsx)(mf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var hf,bf,ry,W3=p(()=>{"use strict";hf=l(te(),1),bf=l(k(),1),ry=(0,bf.jsxs)(hf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bf.jsx)(hf.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,bf.jsx)(hf.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var iy,_k,xf,$3=p(()=>{"use strict";iy=l(te(),1),_k=l(k(),1),xf=(0,_k.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_k.jsx)(iy.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var yf,wf,Sk,G3=p(()=>{"use strict";yf=l(te(),1),wf=l(k(),1),Sk=(0,wf.jsxs)(yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wf.jsx)(yf.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,wf.jsx)(yf.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var vf,_f,sy,q3=p(()=>{"use strict";vf=l(te(),1),_f=l(k(),1),sy=(0,_f.jsxs)(vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_f.jsx)(vf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,_f.jsx)(vf.Path,{d:"M15 15L11.75 12.25V8"})]})});var ay,Rk,ya,Y3=p(()=>{"use strict";ay=l(te(),1),Rk=l(k(),1),ya=(0,Rk.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Rk.jsx)(ay.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var ly,kk,Ml,K3=p(()=>{"use strict";ly=l(te(),1),kk=l(k(),1),Ml=(0,kk.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kk.jsx)(ly.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var Sf,Rf,Ck,X3=p(()=>{"use strict";Sf=l(te(),1),Rf=l(k(),1),Ck=(0,Rf.jsxs)(Sf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Rf.jsx)(Sf.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Rf.jsx)(Sf.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var cy,Ek,Tk,Z3=p(()=>{"use strict";cy=l(te(),1),Ek=l(k(),1),Tk=(0,Ek.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ek.jsx)(cy.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var dy,Pk,Ik,J3=p(()=>{"use strict";dy=l(te(),1),Pk=l(k(),1),Ik=(0,Pk.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Pk.jsx)(dy.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var vd,_d,Sd,Q3=p(()=>{"use strict";vd=l(te(),1),_d=l(k(),1),Sd=(0,_d.jsxs)(vd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_d.jsx)(vd.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,_d.jsx)(vd.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,_d.jsx)(vd.Path,{d:"M5 19.25H12"})]})});var py,Nk,kf,eV=p(()=>{"use strict";py=l(te(),1),Nk=l(k(),1),kf=(0,Nk.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Nk.jsx)(py.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var tV=p(()=>{"use strict";gD();hD();bD();xD();yD();wD();vD();_D();SD();RD();kD();CD();ED();TD();PD();ID();ND();MD();AD();OD();LD();DD();VD();HD();BD();FD();jD();zD();UD();WD();$D();GD();qD();YD();KD();XD();ZD();JD();QD();e3();t3();n3();o3();r3();i3();s3();a3();l3();c3();d3();p3();u3();f3();m3();g3();h3();b3();x3();y3();w3();v3();_3();S3();R3();k3();C3();E3();T3();P3();I3();N3();M3();A3();O3();L3();D3();V3();H3();B3();F3();j3();z3();U3();W3();$3();G3();q3();Y3();K3();X3();Z3();J3();Q3();eV()});var Ge=p(()=>{"use strict";tV()});function Ak(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&boe(document)),e.__wpStyleRuntime}function hoe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Mk}]`))if(n.getAttribute(Mk)===t)return!0;return!1}function nV(e,t,n){if(!e.head)return;let o=Ak(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hoe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Mk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function boe(e){let t=Ak();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xoe(e,t){let n=Ak();n.styles.set(e,t);for(let o of n.documents.keys())nV(o,e,t)}var Mk,oV,rV=p(()=>{"use strict";Mk="data-wp-hash";typeof process>"u",xoe("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");oV={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var iV,Al,sV=p(()=>{"use strict";xi();iV=l(Se(),1);rV();Al=(0,iV.forwardRef)(function({render:t,...n},o){return Bn({render:t,ref:o,props:bt({className:oV["visually-hidden"]},n,{"data-visually-hidden":""})})})});var Cf=p(()=>{"use strict";sV()});function aV({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Ef.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Ef,fy,uy,lV,cV,dV=p(()=>{"use strict";Ef=l(Se(),1),fy=l(ke(),1);Cf();uy=l(k(),1);lV=(0,Ef.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,uy.jsx)(Al,{id:t,"aria-hidden":"true",render:(0,uy.jsx)("span",{ref:o}),children:(0,fy.sprintf)((0,fy.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),cV=(0,Ef.forwardRef)(function({className:t,shortcut:n},o){return(0,uy.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function pV(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=jo.Children.toArray(e),s=(0,jo.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,jo.isValidElement)(d)&&d.type===n);if(yoe&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function Ok(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,jo.useId)(),s=(0,jo.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=pV(e,t),f=d?c??i:void 0,u=a.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),g=0,{Label:h,Description:w,descriptionValidationToken:b}=t;return{contentChildren:jo.Children.map(e,x=>{if(!(0,jo.isValidElement)(x))return x;if(x.type===h)return x.props.id===f?x:(0,jo.cloneElement)(x,{id:f});if(x.type!==w)return x;let y=u[g++];return!b&&x.props.id===y?x:(0,jo.cloneElement)(x,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:f)}}}var jo,yoe,uV=p(()=>{"use strict";jo=l(Se(),1),yoe=!1});var fV=p(()=>{"use strict";uV()});function Dk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&voe(document)),e.__wpStyleRuntime}function woe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Lk}]`))if(n.getAttribute(Lk)===t)return!0;return!1}function mV(e,t,n){if(!e.head)return;let o=Dk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(woe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Lk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function voe(e){let t=Dk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)mV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _oe(e,t){let n=Dk();n.styles.set(e,t);for(let o of n.documents.keys())mV(o,e,t)}var Lk,Vk,gV=p(()=>{"use strict";Lk="data-wp-hash";typeof process>"u",_oe("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');Vk={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var hV,hs,bV=p(()=>{"use strict";xi();Re();hV=l(Se(),1);gV();ri();hs=(0,hV.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Bn({render:n,defaultTagName:"span",ref:i,props:bt(r,{className:X(Vk.text,rn.heading,rn.p,Vk[t],o)})})})});var Rd=p(()=>{"use strict";bV()});function kd(e,t,n){return(0,xV.cloneElement)(e??t,{children:n})}var xV,Hk=p(()=>{"use strict";xV=l(Se(),1)});function Fk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Roe(document)),e.__wpStyleRuntime}function Soe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Bk}]`))if(n.getAttribute(Bk)===t)return!0;return!1}function yV(e,t,n){if(!e.head)return;let o=Fk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Soe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Bk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Roe(e){let t=Fk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function koe(e,t){let n=Fk();n.styles.set(e,t);for(let o of n.documents.keys())yV(o,e,t)}var Bk,yt,_i=p(()=>{"use strict";Bk="data-wp-hash";typeof process>"u",koe("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');yt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function wV(e="anchor"){switch(e){case"available":return yt["is-width-available"];case"content":return yt["is-width-content"];case"lg":return yt["is-width-lg"];case"md":return yt["is-width-md"];case"sm":return yt["is-width-sm"];case"anchor":return yt["is-width-anchor"];default:return!1}}var vV=p(()=>{"use strict";_i()});function zk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Eoe(document)),e.__wpStyleRuntime}function Coe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${jk}]`))if(n.getAttribute(jk)===t)return!0;return!1}function _V(e,t,n){if(!e.head)return;let o=zk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Coe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(jk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Eoe(e){let t=zk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_V(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Toe(e,t){let n=zk();n.styles.set(e,t);for(let o of n.documents.keys())_V(o,e,t)}var jk,Uk,SV=p(()=>{"use strict";jk="data-wp-hash";typeof process>"u",Toe("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");Uk={slot:"_9e7887c25dedb459__slot"}});function Poe(){return typeof document>"u"?null:document}function Ioe(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function Wk(e){return e.setAttribute("aria-hidden","false"),e}function Noe(e){let t=e.createElement("div");return t.setAttribute(RV,""),Uk.slot&&t.classList.add(Uk.slot),e.body.appendChild(t),t}function my(){if(typeof window>"u"||!Ioe()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Poe();if(!e||!e.body)return;if(Si&&Si.ownerDocument===e&&Si.isConnected)return Wk(Si);let t=e.querySelector(`[${RV}]`);return t instanceof HTMLDivElement?(Si=Wk(t),Si):(Si?.isConnected&&Si.remove(),Si=Wk(Noe(e)),Si)}var RV,Si,$k=p(()=>{"use strict";SV();RV="data-wp-compat-overlay-slot";Si=null});var kV,CV=p(()=>{"use strict";kV={align:"start",sideOffset:8,collisionPadding:12}});function gy({children:e}){return(0,TV.jsx)(Qh,{direction:(0,EV.isRTL)()?"rtl":"ltr",children:e})}var EV,TV,Gk=p(()=>{"use strict";eb();EV=l(ke(),1),TV=l(k(),1)});function PV({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,Cd.useRef)(null),i=e??r,[s,a]=(0,Cd.useState)(t??!1),d=o??s;return(0,Cd.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,f){n?.(c,f),f.isCanceled||a(c)}}}var Cd,IV=p(()=>{"use strict";Cd=l(Se(),1)});var NV,MV,AV,OV=p(()=>{"use strict";Hr();NV=l(Se(),1);$k();MV=l(k(),1),AV=(0,NV.forwardRef)(function({container:t,...n},o){return(0,MV.jsx)(zt.Portal,{container:t===void 0?my():t,...n,ref:o})})});function Yk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Aoe(document)),e.__wpStyleRuntime}function Moe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${qk}]`))if(n.getAttribute(qk)===t)return!0;return!1}function LV(e,t,n){if(!e.head)return;let o=Yk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Moe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(qk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Aoe(e){let t=Yk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)LV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ooe(e,t){let n=Yk();n.styles.set(e,t);for(let o of n.documents.keys())LV(o,e,t)}var qk,hy,Kk=p(()=>{"use strict";qk="data-wp-hash";typeof process>"u",Ooe("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');hy={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var DV,VV,HV,BV=p(()=>{"use strict";Re();Hr();DV=l(Se(),1);Ji();Kk();VV=l(k(),1),HV=(0,DV.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,VV.jsx)(zt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:X(An["box-sizing"],hy.positioner,n)})})});var FV,by,Xk,jV=p(()=>{"use strict";Re();Hr();FV=l(Se(),1);OV();BV();Hk();Kk();by=l(k(),1),Xk=(0,FV.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,by.jsx)(zt.Popup,{ref:s,className:X(hy.popup,r),...i,children:o}),d=kd(n,(0,by.jsx)(HV,{}),a);return kd(t,(0,by.jsx)(AV,{}),d)})});var zV,UV,Zk,WV=p(()=>{"use strict";Hr();zV=l(Se(),1),UV=l(k(),1),Zk=(0,zV.forwardRef)(function(t,n){return(0,UV.jsx)(zt.Trigger,{ref:n,...t})})});function Qk(e){return(0,Jk.jsx)(gy,{children:(0,Jk.jsx)(zt.Root,{...e})})}var Jk,$V=p(()=>{"use strict";Hr();Gk();Jk=l(k(),1)});var GV=p(()=>{"use strict";jV();WV();$V()});function tC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Voe(document)),e.__wpStyleRuntime}function Doe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eC}]`))if(n.getAttribute(eC)===t)return!0;return!1}function qV(e,t,n){if(!e.head)return;let o=tC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Doe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Voe(e){let t=tC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)qV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hoe(e,t){let n=tC();n.styles.set(e,t);for(let o of n.documents.keys())qV(o,e,t)}var eC,Ol,YV=p(()=>{"use strict";eC="data-wp-hash";typeof process>"u",Hoe("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Ol={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var KV,XV,Ll,Tf,ZV=p(()=>{"use strict";xi();Re();KV=l(Se(),1),XV=l(ke(),1);Ji();Pu();YV();ri();Ll=l(k(),1),Tf=(0,KV.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let f=r||/^_blank$/i.test(i??"");return Bn({render:s,defaultTagName:"a",ref:c,props:bt(d,{className:X(rn.a,An["box-sizing"],ua["outset-ring--focus-except-active"],n!=="unstyled"&&Ol.link,n!=="unstyled"&&f&&Ol["link-with-icon"],n!=="unstyled"&&Ol[`is-${o}`],n==="unstyled"&&Ol["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Ll.jsxs)(Ll.Fragment,{children:[f&&n!=="unstyled"?(0,Ll.jsx)("span",{className:Ol["link-contents"],children:t}):t,f&&(0,Ll.jsx)("span",{className:Ol["link-icon"],role:"img","aria-label":(0,XV.__)("(opens in a new tab)")})]})})})})});var nC=p(()=>{"use strict";ZV()});function rC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Foe(document)),e.__wpStyleRuntime}function Boe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oC}]`))if(n.getAttribute(oC)===t)return!0;return!1}function JV(e,t,n){if(!e.head)return;let o=rC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Boe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(oC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Foe(e){let t=rC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function joe(e,t){let n=rC();n.styles.set(e,t);for(let o of n.documents.keys())JV(o,e,t)}var oC,QV,eH=p(()=>{"use strict";oC="data-wp-hash";typeof process>"u",joe("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");QV={stack:"_8e8e79c1a2eec43b__stack"}});var tH,zoe,mr,nH=p(()=>{"use strict";xi();tH=l(Se(),1);eH();zoe={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},mr=(0,tH.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&zoe[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Bn({render:s,ref:d,props:bt(a,{style:c,className:QV.stack})})})});var xy=p(()=>{"use strict";nH()});function sC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Woe(document)),e.__wpStyleRuntime}function Uoe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${iC}]`))if(n.getAttribute(iC)===t)return!0;return!1}function oH(e,t,n){if(!e.head)return;let o=sC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Uoe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(iC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Woe(e){let t=sC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $oe(e,t){let n=sC();n.styles.set(e,t);for(let o of n.documents.keys())oH(o,e,t)}var iC,aC,rH=p(()=>{"use strict";iC="data-wp-hash";typeof process>"u",$oe("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");aC={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var iH,gr,ot,sH=p(()=>{"use strict";Re();iH=l(Se(),1);PS();fa();GV();dV();rH();gr=l(k(),1),ot=(0,iH.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":f,"aria-keyshortcuts":u,...m},g){let h=X(aC["icon-button"],n),{descriptionId:w,targetProps:b}=aV({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,gr.jsxs)(Qk,{children:[(0,gr.jsxs)(Zk,{ref:g,...b,disabled:r&&!i,render:(0,gr.jsx)(Fn,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,gr.jsx)(it,{icon:s,size:24,className:aC.icon}),d&&w&&(0,gr.jsx)(lV,{descriptionId:w,shortcut:d})]}),(0,gr.jsxs)(Xk,{positioner:c,children:[t,d&&(0,gr.jsxs)(gr.Fragment,{children:[" ",(0,gr.jsx)(cV,{shortcut:d})]})]})]})})});var lC=p(()=>{"use strict";sH()});function dC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qoe(document)),e.__wpStyleRuntime}function Goe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${cC}]`))if(n.getAttribute(cC)===t)return!0;return!1}function aH(e,t,n){if(!e.head)return;let o=dC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Goe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function qoe(e){let t=dC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Yoe(e,t){let n=dC();n.styles.set(e,t);for(let o of n.documents.keys())aH(o,e,t)}var cC,lH,cH=p(()=>{"use strict";cC="data-wp-hash";typeof process>"u",Yoe("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");lH={"button-link":"_536f317cc24e88ad__button-link"}});var dH,pH,uH,fH=p(()=>{"use strict";Re();dH=l(Se(),1);nC();Lb();cH();pH=l(k(),1),uH=(0,dH.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,pH.jsx)(Tf,{ref:a,variant:"unstyled",className:X(lH["button-link"],n!=="unstyled"&&xo.button,xo[`is-${t}`],xo[`is-${n}`],xo[`is-${o}`],r),...s,children:i})})});var mH,gH,pC,hH=p(()=>{"use strict";mH=l(Se(),1);TS();gH=l(k(),1),pC=(0,mH.forwardRef)(function(t,n){return(0,gH.jsx)(Iu,{ref:n,...t})})});var GLe,bH=p(()=>{"use strict";fH();hH();pC.displayName="ButtonLink.Icon";GLe=Object.assign(uH,{Icon:pC})});function fC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xoe(document)),e.__wpStyleRuntime}function Koe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${uC}]`))if(n.getAttribute(uC)===t)return!0;return!1}function xH(e,t,n){if(!e.head)return;let o=fC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Koe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(uC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Xoe(e){let t=fC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zoe(e,t){let n=fC();n.styles.set(e,t);for(let o of n.documents.keys())xH(o,e,t)}var uC,Ed,yH=p(()=>{"use strict";uC="data-wp-hash";typeof process>"u",Zoe("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Ed={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var wH,Dl,mC,vH=p(()=>{"use strict";Re();wH=l(Se(),1);Ge();yH();Rd();fa();ri();Dl=l(k(),1),mC=(0,wH.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,Dl.jsxs)(hs,{ref:a,className:X(Ed.badge,Ed[`is-${t}-intent`],n),...s,render:r?(0,Dl.jsx)(r.popover.Trigger,{className:X(Ed["infotip-trigger"],rn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Dl.jsx)("span",{className:Ed.label,children:o}),r&&(0,Dl.jsx)(it,{icon:Zu,size:16,"aria-hidden":"true",className:Ed["infotip-icon"]})]});return r?(0,Dl.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var _H=p(()=>{"use strict";vH()});var SH=p(()=>{"use strict"});function hC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qoe(document)),e.__wpStyleRuntime}function Joe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${gC}]`))if(n.getAttribute(gC)===t)return!0;return!1}function RH(e,t,n){if(!e.head)return;let o=hC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Joe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(gC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qoe(e){let t=hC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)RH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ere(e,t){let n=hC();n.styles.set(e,t);for(let o of n.documents.keys())RH(o,e,t)}var gC,bC,kH=p(()=>{"use strict";gC="data-wp-hash";typeof process>"u",ere("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");bC={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function yC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nre(document)),e.__wpStyleRuntime}function tre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xC}]`))if(n.getAttribute(xC)===t)return!0;return!1}function CH(e,t,n){if(!e.head)return;let o=yC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(tre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function nre(e){let t=yC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)CH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ore(e,t){let n=yC();n.styles.set(e,t);for(let o of n.documents.keys())CH(o,e,t)}var xC,Ri,wC=p(()=>{"use strict";xC="data-wp-hash";typeof process>"u",ore("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Ri={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Pf,If,EH,TH=p(()=>{"use strict";Re();Pf=l(Se(),1);ri();Ji();wC();If=l(k(),1),EH=(0,Pf.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,If.jsxs)("div",{ref:c,className:X(rn.div,An["box-sizing"],Ri["input-layout"],Ri[`is-size-${r}`],o&&Ri["is-disabled"],i&&Ri["is-borderless"],t),...d,children:[Pf.Children.count(s)>0&&(0,If.jsx)("div",{className:Ri["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Pf.Children.count(a)>0&&(0,If.jsx)("div",{className:Ri["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var PH,IH,vC,NH=p(()=>{"use strict";Re();PH=l(Se(),1);wC();IH=l(k(),1),vC=(0,PH.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,IH.jsx)("div",{ref:r,className:X(Ri["input-layout-slot"],Ri[`is-padding-${t}`],n),...o})});vC.displayName="InputLayout.Slot"});var Br,Td=p(()=>{"use strict";TH();NH();Br=Object.assign(EH,{Slot:vC})});function MH(e){return e==null?"":String(e)}function AH(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,Pd.useRef)(null),[c,f]=(0,Pd.useState)(()=>MH(o));(0,Pd.useEffect)(()=>{let g=d.current;if(!a||!g)return;f(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>f(g.value))},{ownerDocument:w}=g;return w.addEventListener("reset",h),()=>w.removeEventListener("reset",h)},[a]);let u=(g,h)=>{a&&f(g),i?.(g,h)},m=a?c:MH(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var Pd,OH=p(()=>{"use strict";Pd=l(Se(),1)});var LH,DH,_C,wa,VH=p(()=>{"use strict";db();Re();LH=l(Ho(),1),DH=l(Se(),1);ri();Pu();kH();Td();OH();_C=l(k(),1),wa=(0,DH.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:f,...u}=AH({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,LH.useMergeRefs)([c,f]);return(0,_C.jsx)(Br,{className:X(bC.layout,ua["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,_C.jsx)(wu,{ref:m,className:X(rn.input,bC.input),...u,...d})})})});var yy=p(()=>{"use strict";VH()});function RC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ire(document)),e.__wpStyleRuntime}function rre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${SC}]`))if(n.getAttribute(SC)===t)return!0;return!1}function HH(e,t,n){if(!e.head)return;let o=RC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(SC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ire(e){let t=RC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)HH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sre(e,t){let n=RC();n.styles.set(e,t);for(let o of n.documents.keys())HH(o,e,t)}var SC,BH,FH=p(()=>{"use strict";SC="data-wp-hash";typeof process>"u",sre("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");BH={"search-icon":"c77daded24059704__search-icon"}});function CC(){return(0,kC.jsx)(Br.Slot,{padding:"minimal",children:(0,kC.jsx)(it,{icon:Il,className:BH["search-icon"]})})}var kC,jH=p(()=>{"use strict";Ge();fa();Td();FH();kC=l(k(),1)});var zH=p(()=>{"use strict";jH()});function TC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lre(document)),e.__wpStyleRuntime}function are(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${EC}]`))if(n.getAttribute(EC)===t)return!0;return!1}function UH(e,t,n){if(!e.head)return;let o=TC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(are(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(EC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function lre(e){let t=TC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)UH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cre(e,t){let n=TC();n.styles.set(e,t);for(let o of n.documents.keys())UH(o,e,t)}var EC,Vl,WH=p(()=>{"use strict";EC="data-wp-hash";typeof process>"u",cre("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Vl={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var $H,PC,dre,GH,qH=p(()=>{"use strict";Re();cr();$H=l(Se(),1);Ji();xy();PC=l(k(),1),dre=e=>(0,PC.jsx)(mr,{...e,direction:"column",gap:"sm"}),GH=(0,$H.forwardRef)(function({className:t,render:n=dre,...o},r){return(0,PC.jsx)(jt.Root,{ref:r,className:X(An["box-sizing"],t),render:n,...o})})});var YH,KH,XH,ZH=p(()=>{"use strict";cr();YH=l(Se(),1),KH=l(k(),1),XH=(0,YH.forwardRef)(function(t,n){return(0,KH.jsx)(jt.Item,{ref:n,...t})})});function NC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ure(document)),e.__wpStyleRuntime}function pre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${IC}]`))if(n.getAttribute(IC)===t)return!0;return!1}function JH(e,t,n){if(!e.head)return;let o=NC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(pre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(IC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ure(e){let t=NC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function fre(e,t){let n=NC();n.styles.set(e,t);for(let o of n.documents.keys())JH(o,e,t)}var IC,ki,Nf=p(()=>{"use strict";IC="data-wp-hash";typeof process>"u",fre("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');ki={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var QH,MC,eB,tB=p(()=>{"use strict";Re();cr();QH=l(Se(),1);Nf();Cf();MC=l(k(),1),eB=(0,QH.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,MC.jsx)(jt.Label,{ref:i,className:X(ki.label,o&&ki[`is-${o}`],t),...r});return n?(0,MC.jsx)(Al,{render:s}):s})});var nB,oB,rB,iB=p(()=>{"use strict";Re();cr();nB=l(Se(),1);ri();Nf();oB=l(k(),1),rB=(0,nB.forwardRef)(function({className:t,...n},o){return(0,oB.jsx)(jt.Description,{ref:o,className:X(rn.p,ki.description,t),...n})})});var sB,aB,va,lB,cB=p(()=>{"use strict";Re();cr();sB=l(Se(),1),aB=l(ke(),1);Nf();Cf();va=l(k(),1),lB=(0,sB.forwardRef)(function({className:t,...n},o){return(0,va.jsxs)(va.Fragment,{children:[(0,va.jsx)(Al,{render:(0,va.jsx)(jt.Description,{}),children:(0,aB.__)("More details follow the field.")}),(0,va.jsx)("div",{ref:o,className:X(ki.description,t),...n})]})})});var dB,pB,uB,fB=p(()=>{"use strict";cr();dB=l(Se(),1),pB=l(k(),1),uB=(0,dB.forwardRef)(function(t,n){return(0,pB.jsx)(jt.Control,{ref:n,...t})})});var mB,AC,gB=p(()=>{"use strict";xi();Re();mB=l(Se(),1);Nf();AC=(0,mB.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Bn({defaultTagName:"span",render:n,ref:i,props:bt(r,{className:X(ki.label,o&&ki[`is-${o}`],t)})})});AC.displayName="Field.VisualLabel"});var Ut={};At(Ut,{Control:()=>uB,Description:()=>rB,Details:()=>lB,Item:()=>XH,Label:()=>eB,Root:()=>GH,VisualLabel:()=>AC});var hB=p(()=>{"use strict";qH();ZH();tB();iB();cB();fB();gB()});var bB,xB,Mf,OC=p(()=>{"use strict";Hn();Re();bB=l(Se(),1);_i();xB=l(k(),1),Mf=(0,bB.forwardRef)(function({className:t,children:n,...o},r){return(0,xB.jsx)(nt.Group,{className:X(yt.group,t),ref:r,...o,children:n})})});var yB,LC,Af,DC=p(()=>{"use strict";Hn();Re();yB=l(Se(),1);Rd();_i();LC=l(k(),1),Af=(0,yB.forwardRef)(function({className:t,children:n,...o},r){return(0,LC.jsx)(hs,{variant:"heading-sm",className:X(yt["group-label"],t),render:(0,LC.jsx)(nt.GroupLabel,{ref:r,...o}),children:n})})});var wB,vB,_B,Hl,wy=p(()=>{"use strict";Re();wB=l(Se(),1);Rd();_i();vB=l(k(),1),_B=Symbol(),Hl=(0,wB.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,vB.jsx)(hs,{ref:n,variant:"body-sm",className:X(yt["item-description"],o),...i})})});var SB,VC,Bl,vy=p(()=>{"use strict";Hn();Re();SB=l(Se(),1);Rd();_i();VC=l(k(),1),Bl=(0,SB.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,VC.jsx)(hs,{ref:i,variant:"body-md",render:(0,VC.jsx)(nt.ItemText,{render:o}),className:X(yt["item-label"],n),...r,children:t})})});var RB,Id,mre,kB,CB=p(()=>{"use strict";Hn();Re();RB=l(Se(),1);Ge();fV();ri();_i();Ji();fa();wy();vy();Id=l(k(),1),mre={Label:Bl,Description:Hl,descriptionValidationToken:_B,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},kB=(0,RB.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:f,itemAriaProps:u}=Ok(r,mre,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,Id.jsxs)(nt.Item,{className:X(rn.div,An["box-sizing"],yt.item,o==="small"&&yt["is-size-small"],t),value:n,ref:c,...u,...d,children:[(0,Id.jsx)("span",{className:yt["item-icon"],children:(0,Id.jsx)(it,{icon:Vu,className:yt["item-indicator-icon"],size:20})}),(0,Id.jsx)("div",{className:yt["item-text"],children:f})]})})});var EB,TB,_y,HC=p(()=>{"use strict";Hn();EB=l(Se(),1);$k();TB=l(k(),1),_y=(0,EB.forwardRef)(function({container:t,...n},o){return(0,TB.jsx)(nt.Portal,{container:t===void 0?my():t,...n,ref:o})})});function FC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hre(document)),e.__wpStyleRuntime}function gre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${BC}]`))if(n.getAttribute(BC)===t)return!0;return!1}function PB(e,t,n){if(!e.head)return;let o=FC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hre(e){let t=FC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)PB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bre(e,t){let n=FC();n.styles.set(e,t);for(let o of n.documents.keys())PB(o,e,t)}var BC,Sy,jC=p(()=>{"use strict";BC="data-wp-hash";typeof process>"u",bre("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Sy={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var IB,NB,Ry,zC=p(()=>{"use strict";Re();Hn();IB=l(Se(),1);Ji();_i();jC();CV();NB=l(k(),1),Ry=(0,IB.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,NB.jsx)(nt.Positioner,{...kV,...o,alignItemWithTrigger:n,ref:r,className:X(An["box-sizing"],Sy.positioner,n&&yt["is-align-item-with-trigger"],t)})})});var MB,Of,AB,OB=p(()=>{"use strict";Hn();Re();MB=l(Se(),1);HC();zC();Hk();_i();vV();jC();Of=l(k(),1),AB=(0,MB.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Of.jsx)(nt.Popup,{ref:a,className:X(yt.popup,wV(r),t),...s,children:(0,Of.jsx)(nt.List,{className:X(yt["list-chrome"],yt["list-scroller"],Sy.list),children:i})}),c=kd(o,(0,Of.jsx)(Ry,{}),d);return kd(n,(0,Of.jsx)(_y,{}),c)})});function LB(e){let t=PV(e);return(0,UC.jsx)(gy,{children:(0,UC.jsx)(nt.Root,{...e,...t})})}var UC,DB=p(()=>{"use strict";Hn();Gk();IV();UC=l(k(),1)});var VB,HB,ky,WC=p(()=>{"use strict";Hn();Re();VB=l(Se(),1);_i();HB=l(k(),1),ky=(0,VB.forwardRef)(function({className:t,orientation:n,...o},r){return(0,HB.jsx)(nt.Separator,{ref:r,className:X(yt.separator,t),...o})})});var BB,FB,Nd,jB,zB=p(()=>{"use strict";Hn();Re();BB=l(Se(),1);Ge();FB=l(ke(),1);Pu();WH();Td();fa();Nd=l(k(),1),jB=(0,BB.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,FB.__)("Select"),...s},a){return(0,Nd.jsx)(Br,{className:X(ua["outset-ring--focus-within-except-active"],Vl["trigger-wrapper"],o==="minimal"&&Vl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Nd.jsxs)(nt.Trigger,{...s,className:X(Vl.trigger,o==="minimal"&&Vl["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,Nd.jsx)(nt.Value,{placeholder:i,className:Vl["trigger-value"],children:r}),(0,Nd.jsx)(it,{className:Vl["trigger-caret"],icon:Bo,size:18})]})})})});var Fr={};At(Fr,{Group:()=>Mf,GroupLabel:()=>Af,Item:()=>kB,ItemDescription:()=>Hl,ItemLabel:()=>Bl,Popup:()=>AB,Portal:()=>_y,Positioner:()=>Ry,Root:()=>LB,Separator:()=>ky,Trigger:()=>jB});var UB=p(()=>{"use strict";OC();DC();CB();wy();vy();OB();HC();zC();DB();WC();zB()});function GC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yre(document)),e.__wpStyleRuntime}function xre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$C}]`))if(n.getAttribute($C)===t)return!0;return!1}function WB(e,t,n){if(!e.head)return;let o=GC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($C,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yre(e){let t=GC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)WB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wre(e,t){let n=GC();n.styles.set(e,t);for(let o of n.documents.keys())WB(o,e,t)}var $C,qC,$B=p(()=>{"use strict";$C="data-wp-hash";typeof process>"u",wre("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");qC={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function vre(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Ey,Md,Cy,Lf,Ty,GB=p(()=>{"use strict";Re();Ey=l(Ho(),1),Md=l(Se(),1),Cy=l(ke(),1);Ge();lC();yy();Td();zH();$B();Lf=l(k(),1);Ty=(0,Md.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Cy.__)("Search"),autoComplete:r="off",...i},s){let a=(0,Md.useRef)(null),d=(0,Ey.useMergeRefs)([a,s]),[c,f]=(0,Md.useState)(!1);(0,Ey.useIsomorphicLayoutEffect)(()=>{f(!!a.current?.labels?.length)});let u=()=>{let m=a.current;m&&(m.focus(),vre(m))};return(0,Lf.jsx)(wa,{ref:d,type:"search",className:X(qC["search-input"],t),"aria-label":n??(c?void 0:(0,Cy.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Lf.jsx)(CC,{}),suffix:(0,Lf.jsx)(Br.Slot,{padding:"minimal",className:qC["clear-slot"],children:(0,Lf.jsx)(ot,{icon:Tl,label:(0,Cy.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var qB=p(()=>{"use strict";GB()});function KC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sre(document)),e.__wpStyleRuntime}function _re(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${YC}]`))if(n.getAttribute(YC)===t)return!0;return!1}function YB(e,t,n){if(!e.head)return;let o=KC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_re(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(YC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sre(e){let t=KC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)YB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rre(e,t){let n=KC();n.styles.set(e,t);for(let o of n.documents.keys())YB(o,e,t)}var YC,_a,KB=p(()=>{"use strict";YC="data-wp-hash";typeof process>"u",Rre("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');_a={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var XB,Fl,bs,kre,Cre,Py,ZB=p(()=>{"use strict";lS();Re();XB=l(Se(),1),Fl=l(te(),1);Ji();KB();bs=l(k(),1),kre=(0,bs.jsx)(Fl.SVG,{className:X(_a.label,_a["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,bs.jsx)(Fl.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Cre=(0,bs.jsx)(Fl.SVG,{className:X(_a.label,_a["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,bs.jsx)(Fl.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Py=(0,XB.forwardRef)(function({className:t,...n},o){return(0,bs.jsxs)(ku.Root,{ref:o,className:X(An["box-sizing"],_a.root,t),...n,children:[(0,bs.jsxs)("span",{className:_a.labels,children:[kre,Cre]}),(0,bs.jsx)(ku.Thumb,{className:_a.thumb})]})})});var JB=p(()=>{"use strict";ZB()});function ZC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tre(document)),e.__wpStyleRuntime}function Ere(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${XC}]`))if(n.getAttribute(XC)===t)return!0;return!1}function QB(e,t,n){if(!e.head)return;let o=ZC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ere(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(XC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tre(e){let t=ZC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Pre(e,t){let n=ZC();n.styles.set(e,t);for(let o of n.documents.keys())QB(o,e,t)}var XC,JC,eF=p(()=>{"use strict";XC="data-wp-hash";typeof process>"u",Pre("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");JC={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var e5,QC,Ire,Iy,tF=p(()=>{"use strict";xi();Re();e5=l(Se(),1);eF();yy();ri();QC=l(k(),1),Ire=(0,e5.forwardRef)(function({render:t,...n},o){return Bn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Iy=(0,e5.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},f){return(0,QC.jsx)(wa,{ref:f,className:X(JC.wrapper,t),style:a,render:(0,QC.jsx)(Ire,{className:X(rn.textarea,JC.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var nF=p(()=>{"use strict";tF()});var Sa=p(()=>{"use strict";hB();yy();Td();UB();qB();JB();nF()});var oF=p(()=>{"use strict"});function n5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mre(document)),e.__wpStyleRuntime}function Nre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${t5}]`))if(n.getAttribute(t5)===t)return!0;return!1}function rF(e,t,n){if(!e.head)return;let o=n5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(t5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mre(e){let t=n5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Are(e,t){let n=n5();n.styles.set(e,t);for(let o of n.documents.keys())rF(o,e,t)}var t5,iF,sF=p(()=>{"use strict";t5="data-wp-hash";typeof process>"u",Are("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");iF={root:"df5861c8fb684609__root"}});var aF,jl,Df,lF=p(()=>{"use strict";Re();aF=l(Se(),1);Sa();sF();jl=l(k(),1),Df=(0,aF.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,jl.jsxs)(Ut.Root,{className:X(iF.root,t),children:[(0,jl.jsx)(Ut.Label,{hideFromVision:i,children:n}),(0,jl.jsx)(wa,{ref:a,...s}),o&&(0,jl.jsx)(Ut.Description,{children:o}),r&&(0,jl.jsx)(Ut.Details,{children:r})]})})});var cF=p(()=>{"use strict";lF()});var dF=p(()=>{"use strict"});var pF,uF,Vf,o5=p(()=>{"use strict";pF=l(Se(),1);Sa();uF=l(k(),1),Vf=(0,pF.forwardRef)(function(t,n){return(0,uF.jsx)(Fr.Item,{ref:n,...t})})});var fF,mF,Hf,r5=p(()=>{"use strict";fF=l(Se(),1);Sa();mF=l(k(),1),Hf=(0,fF.forwardRef)(function(t,n){return(0,mF.jsx)(Fr.Trigger,{ref:n,...t})})});var gF,hr,Ore,hF,bF=p(()=>{"use strict";xi();gF=l(Se(),1);Sa();o5();r5();hr=l(k(),1),Ore=(0,hr.jsx)(Hf,{}),hF=(0,gF.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:f="default",trigger:u,...m},g){let h=Bn({render:u??Ore,ref:g,props:{placeholder:d,size:f}});return(0,hr.jsxs)(Ut.Root,{className:t,children:[(0,hr.jsx)(Ut.Label,{hideFromVision:a,children:r}),(0,hr.jsxs)(Fr.Root,{items:o,...m,children:[h,(0,hr.jsx)(Fr.Popup,{width:c,children:n!==void 0?n:o?.map(w=>(0,hr.jsxs)(Vf,{value:w,label:w.label,disabled:w.disabled,children:[(0,hr.jsx)(Fr.ItemLabel,{children:w.label}),w.description?(0,hr.jsx)(Fr.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,hr.jsx)(Ut.Description,{children:i}),s&&(0,hr.jsx)(Ut.Details,{children:s})]})})});var xF,yF=p(()=>{"use strict";bF();OC();DC();wy();vy();WC();o5();r5();Hf.displayName="SelectControl.Trigger";Mf.displayName="SelectControl.Group";Af.displayName="SelectControl.GroupLabel";Vf.displayName="SelectControl.Item";Bl.displayName="SelectControl.ItemLabel";Hl.displayName="SelectControl.ItemDescription";xF=Object.assign(hF,{Trigger:Hf,Group:Mf,GroupLabel:Af,Item:Vf,ItemLabel:Bl,ItemDescription:Hl,Separator:ky})});function s5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dre(document)),e.__wpStyleRuntime}function Lre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${i5}]`))if(n.getAttribute(i5)===t)return!0;return!1}function wF(e,t,n){if(!e.head)return;let o=s5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(i5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dre(e){let t=s5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)wF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vre(e,t){let n=s5();n.styles.set(e,t);for(let o of n.documents.keys())wF(o,e,t)}var i5,Bf,vF=p(()=>{"use strict";i5="data-wp-hash";typeof process>"u",Vre("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Bf={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Ny,br,Hre,Bre,a5,_F=p(()=>{"use strict";Re();Ny=l(Se(),1);Sa();xy();vF();br=l(k(),1),Hre=(0,br.jsx)(mr,{gap:"sm",align:"start"}),Bre=({isStack:e,...t})=>e?(0,br.jsx)(mr,{direction:"column",gap:"xs",...t}):(0,br.jsx)(Ny.Fragment,{...t}),a5=(0,Ny.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,br.jsxs)(Ut.Root,{name:s,className:X(Bf.root,i),render:Hre,children:[(0,br.jsx)("div",{className:Bf["switch-wrapper"],children:(0,br.jsx)(Py,{ref:d,className:Bf.switch,...a})}),(0,br.jsxs)(Bre,{isStack:c,children:[(0,br.jsx)(Ut.Label,{variant:"plain",hideFromVision:r,className:Bf.label,children:t}),n&&(0,br.jsx)(Ut.Description,{children:n}),o&&(0,br.jsx)(Ut.Details,{children:o})]})]})})});var SF=p(()=>{"use strict";_F()});var RF,zl,l5,kF=p(()=>{"use strict";RF=l(Se(),1);Sa();zl=l(k(),1),l5=(0,RF.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,zl.jsxs)(Ut.Root,{className:t,children:[(0,zl.jsx)(Ut.Label,{hideFromVision:i,children:n}),(0,zl.jsx)(Iy,{ref:a,...s}),o&&(0,zl.jsx)(Ut.Description,{children:o}),r&&(0,zl.jsx)(Ut.Details,{children:r})]})})});var CF=p(()=>{"use strict";kF()});var EF=p(()=>{"use strict"});var TF=p(()=>{"use strict"});var PF=p(()=>{"use strict";EF();TF()});var IF=p(()=>{"use strict";Sa();oF();cF();dF();yF();SF();CF();PF()});var NF=p(()=>{"use strict"});var Ht=p(()=>{"use strict";_H();PS();bH();SH();IF();fa();lC();nC();NF();SS();xy();Rd();Cf()});var st=ut((DBe,MF)=>{"use strict";MF.exports=window.wp.components});var My=ut((VBe,AF)=>{"use strict";AF.exports=window.wp.commands});var xr=ut((HBe,OF)=>{"use strict";OF.exports=window.wp.notices});var c5=ut((BBe,LF)=>{"use strict";LF.exports=window.wp.plugins});var DF,Ad,Ay=p(()=>{"use strict";DF=l(D(),1),Ad=(0,DF.createContext)({})});function HF({title:e,...t}){let n=(0,VF.useMemo)(()=>({title:e}),[e]);return(0,d5.jsx)(Vn.Root,{...t,children:(0,d5.jsx)(Ad.Provider,{value:n,children:t.children})})}var VF,d5,BF=p(()=>{"use strict";la();VF=l(D(),1);Ay();d5=l(k(),1)});var FF,zF,jF,UF=p(()=>{"use strict";FF=l(D(),1);la();zF=l(k(),1),jF=(0,FF.forwardRef)(function(t,n){return(0,zF.jsx)(Vn.Trigger,{ref:n,...t})})});var Ci,Ff=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Ci={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Oy,jf,WF,$F=p(()=>{"use strict";Oy=l(D(),1);Re();la();Ff();Ay();jf=l(k(),1),WF=(0,Oy.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,Oy.useContext)(Ad);return(0,jf.jsxs)(Vn.Portal,{children:[(0,jf.jsx)(Vn.Backdrop,{className:Ci.backdrop}),(0,jf.jsx)(Vn.Popup,{ref:i,className:X(Ci.popup,t,n&&Ci[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var GF,YF,qF,KF=p(()=>{"use strict";GF=l(D(),1);Re();Ff();YF=l(k(),1),qF=(0,GF.forwardRef)(function({className:t,...n},o){return(0,YF.jsx)("div",{ref:o,className:X(Ci.header,t),...n})})});var Ly,ZF,XF,JF=p(()=>{"use strict";Ly=l(D(),1);la();Ff();Ay();ZF=l(k(),1),XF=(0,Ly.forwardRef)(function(t,n){let{title:o}=(0,Ly.useContext)(Ad);return(0,ZF.jsx)(Vn.Title,{ref:n,className:Ci.heading,...t,children:o})})});var QF,ej,p5,tj,nj=p(()=>{"use strict";QF=l(D(),1);la();Ge();ej=l(ke(),1);Ht();p5=l(k(),1),tj=(0,QF.forwardRef)(function(t,n){return(0,p5.jsx)(Vn.Close,{ref:n,render:(0,p5.jsx)(ot,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:pR,label:(0,ej.__)("Close","wpds")})})})});var oj,u5,rj,ij=p(()=>{"use strict";oj=l(D(),1);la();Ht();u5=l(k(),1),rj=(0,oj.forwardRef)(function({render:t,...n},o){return(0,u5.jsx)(Vn.Close,{ref:o,render:(0,u5.jsx)(Fn,{render:t}),...n})})});var sj,lj,aj,cj=p(()=>{"use strict";sj=l(D(),1);Re();Ff();lj=l(k(),1),aj=(0,sj.forwardRef)(function({className:t,children:n,...o},r){return(0,lj.jsx)("div",{ref:r,className:X(Ci.footer,t),...o,children:n})})});var xs={};At(xs,{Action:()=>rj,CloseIcon:()=>tj,Footer:()=>aj,Header:()=>qF,Heading:()=>XF,Popup:()=>WF,Root:()=>HF,Trigger:()=>jF});var dj=p(()=>{"use strict";BF();UF();$F();KF();JF();nj();ij();cj()});var pj=p(()=>{"use strict"});var Ei,Od=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ei={"box-sizing":"kgxacW-box-sizing"}});var Dy,f5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Dy={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var uj=p(()=>{"use strict"});var ys,m5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ys={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var fj,mj=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}fj={input:"d-Zr1W-input"}});var ws,g5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ws={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function hj(){return(0,Vy.useContext)(gj)}function h5({type:e,children:t}){return t==null?null:(0,bj.jsx)(gj.Provider,{value:e,children:t})}var Vy,bj,gj,b5=p(()=>{"use strict";Vy=l(D(),1),bj=l(k(),1),gj=(0,Vy.createContext)(null)});var xj,zf,yj,wj=p(()=>{"use strict";Re();xj=l(D(),1);Od();g5();b5();zf=l(k(),1),yj=(0,xj.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,zf.jsxs)("div",{ref:c,className:X(Ei["box-sizing"],ws["input-layout"],ws[`is-size-${r}`],o&&ws["is-disabled"],i&&ws["is-borderless"],t),...d,children:[(0,zf.jsx)(h5,{type:"prefix",children:s}),n,(0,zf.jsx)(h5,{type:"suffix",children:a})]})})});var vj,_j,x5,Sj=p(()=>{"use strict";Re();vj=l(D(),1);g5();b5();_j=l(k(),1),x5=(0,vj.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=hj(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,_j.jsx)("div",{ref:i,className:X(ws["input-layout-slot"],ws[`is-${a}`],n!=="default"&&ws[`is-padding-${n}`],o),...r})});x5.displayName="InputLayout.Slot"});var Hy,By=p(()=>{"use strict";wj();Sj();Hy=Object.assign(yj,{Slot:x5})});var Rj,y5,w5,kj=p(()=>{"use strict";db();Re();Rj=l(D(),1);f5();mj();By();y5=l(k(),1),w5=(0,Rj.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,y5.jsx)(Hy,{className:X(Dy["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,y5.jsx)(wu,{ref:a,className:fj.input,...s})})})});var v5=p(()=>{"use strict";kj()});var Cj,Ej=p(()=>{"use strict";Cj=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Ra,Tj=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ra={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var Pj=p(()=>{"use strict"});var Fy,Ij=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Fy={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var Nj,zre,eo,Mj=p(()=>{"use strict";Nj=l(D(),1);xi();Re();Ij();zre=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,eo=(0,Nj.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=X(Fy.stack,Fy[`is-direction-${t}`],Fy[`is-${i}`]),f={"--wp-ui-stack-gap":zre(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Bn({render:s,ref:d,props:bt({style:f,className:c},a)})})});var _5=p(()=>{"use strict";Mj()});var Aj,S5,Ure,Oj,Lj=p(()=>{"use strict";Re();cr();Aj=l(D(),1);Od();_5();S5=l(k(),1),Ure=e=>(0,S5.jsx)(eo,{...e,direction:"column",gap:2}),Oj=(0,Aj.forwardRef)(function({className:t,render:n=Ure,...o},r){return(0,S5.jsx)(jt.Root,{ref:r,className:X(Ei["box-sizing"],t),render:n,...o})})});var Uf,R5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Uf={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var Dj,Hj,Vj,Bj=p(()=>{"use strict";Re();cr();Dj=l(D(),1);R5();Hj=l(k(),1),Vj=(0,Dj.forwardRef)(function({className:t,variant:n,...o},r){return(0,Hj.jsx)(jt.Label,{ref:r,className:X(Uf.label,n&&Uf[`is-${n}`],t),...o})})});var Fj,zj,jj,Uj=p(()=>{"use strict";Re();cr();Fj=l(D(),1);R5();zj=l(k(),1),jj=(0,Fj.forwardRef)(function({className:t,...n},o){return(0,zj.jsx)(jt.Description,{ref:o,className:X(Uf.description,t),...n})})});var Wj=p(()=>{"use strict"});var $j=p(()=>{"use strict"});var Gj=p(()=>{"use strict"});var qj,Yj,vje,Kj=p(()=>{"use strict";G_();qj=l(D(),1),Yj=l(k(),1),vje=(0,qj.forwardRef)(function(t,n){return(0,Yj.jsx)($_,{ref:n,...t})})});var Xj,Wf,Zj,Jj=p(()=>{"use strict";Hn();Re();Xj=l(D(),1);Ge();Ht();m5();Od();Wf=l(k(),1),Zj=(0,Xj.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Wf.jsxs)(nt.Item,{className:X(Ei["box-sizing"],ys.item,ys["is-default"],ys[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Wf.jsx)(it,{icon:Vu,className:X(ys["item-indicator-icon"]),size:o==="small"?20:24}),(0,Wf.jsx)(nt.ItemText,{children:r})]})})});var Qj,ez=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Qj={positioner:"wLaC4W-positioner"}});var tz,nz,Ul,oz,rz=p(()=>{"use strict";Hn();Re();tz=l(D(),1),nz=l(bc(),1);m5();Od();ez();Ej();Ul=l(k(),1),oz=(0,tz.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Ul.jsx)(nt.Portal,{children:(0,Ul.jsx)(nt.Positioner,{...Cj,alignItemWithTrigger:!1,style:o,className:X(Ei["box-sizing"],Qj.positioner,t),children:(0,Ul.jsx)(nz.ThemeProvider,{children:(0,Ul.jsx)(nt.Popup,{ref:i,className:ys.popup,...r,children:(0,Ul.jsx)(nt.List,{className:ys.list,children:(0,Ul.jsx)("div",{className:ys["list-scrollable-container"],children:n})})})})})})})});function iz(e){return(0,sz.jsx)(nt.Root,{...e})}var sz,az=p(()=>{"use strict";Hn();sz=l(k(),1)});var lz,Ld,cz,dz=p(()=>{"use strict";Hn();Re();lz=l(D(),1);Ge();Ht();f5();Tj();By();Ld=l(k(),1),cz=(0,lz.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,Ld.jsx)(Hy,{className:X(Dy["outset-ring--focus-within-except-active"],Ra["trigger-wrapper"],o==="minimal"&&Ra["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Ld.jsxs)(nt.Trigger,{...i,className:X(Ra.trigger,o==="minimal"&&Ra["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Ld.jsx)(nt.Value,{className:a=>X(Ra["trigger-value"],a.value===""&&Ra["is-placeholder"]),children:r}),(0,Ld.jsx)(it,{className:Ra["trigger-caret"],icon:Bo,size:18})]})})})});var ka={};At(ka,{Item:()=>Zj,Popup:()=>oz,Root:()=>iz,Trigger:()=>cz});var pz=p(()=>{"use strict";Jj();rz();az();dz()});var k5,uz=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}k5={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var jy,C5,Gre,oze,fz=p(()=>{"use strict";Re();jy=l(D(),1);xi();uz();v5();C5=l(k(),1),Gre=(e,t)=>function(o){return typeof e=="function"?e(bt(o,t)):(0,jy.cloneElement)(e,bt(o,t))},oze=(0,jy.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},f){return(0,C5.jsx)(w5,{className:X(k5.wrapper,t),style:a,render:Gre(i||(u=>(0,C5.jsx)("textarea",{...u})),{className:k5.textarea,ref:f,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var zy=p(()=>{"use strict";uj();Pj();Wj();$j();v5();By();Gj();Kj();pz();fz()});var mz=p(()=>{"use strict"});function gz({className:e,label:t,description:n,children:o}){return(0,$f.jsxs)(Oj,{className:e,children:[(0,$f.jsx)(Vj,{children:t}),o,n&&(0,$f.jsx)(jj,{children:n})]})}var $f,hz=p(()=>{"use strict";Lj();Bj();Uj();$f=l(k(),1)});var bz=p(()=>{"use strict"});var xz=p(()=>{"use strict"});var Uy,E5,yz,T5=p(()=>{"use strict";Uy=l(D(),1),E5=(0,Uy.createContext)(void 0),yz=()=>(0,Uy.useContext)(E5)});var wz,vz,Gf,P5=p(()=>{"use strict";wz=l(D(),1);zy();T5();vz=l(k(),1),Gf=(0,wz.forwardRef)(function({size:t,...n},o){let r=yz(),i=t??r;return(0,vz.jsx)(ka.Item,{size:i,ref:o,...n})})});var _z,Ca,Sz,Rz=p(()=>{"use strict";_z=l(D(),1);zy();hz();T5();P5();Ca=l(k(),1),Sz=(0,_z.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,Ca.jsx)(gz,{className:t,label:r,description:i,children:(0,Ca.jsxs)(ka.Root,{items:o,inputRef:c,...d,children:[(0,Ca.jsx)(ka.Trigger,{size:s,children:a}),(0,Ca.jsx)(ka.Popup,{children:(0,Ca.jsx)(E5.Provider,{value:s,children:n||o?.map(f=>(0,Ca.jsx)(Gf,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var Ize,kz=p(()=>{"use strict";Rz();P5();Gf.displayName="SelectControl.Item";Ize=Object.assign(Sz,{Item:Gf})});var Cz=p(()=>{"use strict"});var Ez=p(()=>{"use strict";zy();mz();bz();xz();kz();Cz()});var Tz=p(()=>{"use strict"});var I5,Pz=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}I5={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var Iz,Nz,qf,Mz,Az=p(()=>{"use strict";Iz=l(D(),1);Re();Hr();Nz=l(bc(),1);Od();Pz();qf=l(k(),1),Mz=(0,Iz.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,qf.jsx)(zt.Portal,{children:(0,qf.jsx)(zt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:X(Ei["box-sizing"],i,I5.positioner),children:(0,qf.jsx)(Nz.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,qf.jsx)(zt.Popup,{ref:d,className:I5.popup,...a,children:r})})})})})});var Oz,Dz,Lz,Vz=p(()=>{"use strict";Oz=l(D(),1);Hr();Dz=l(k(),1),Lz=(0,Oz.forwardRef)(function({children:t,...n},o){return(0,Dz.jsx)(zt.Trigger,{ref:o,...n,children:t})})});function Hz(e){return(0,Bz.jsx)(zt.Root,{...e})}var Bz,Fz=p(()=>{"use strict";Hr();Bz=l(k(),1)});function jz({children:e,...t}){return(0,zz.jsx)(zt.Provider,{...t,children:e})}var zz,Uz=p(()=>{"use strict";Hr();zz=l(k(),1)});var Wl={};At(Wl,{Popup:()=>Mz,Provider:()=>jz,Root:()=>Hz,Trigger:()=>Lz});var Wz=p(()=>{"use strict";Az();Vz();Fz();Uz()});var Ea=p(()=>{"use strict";dj();pj();Ez();_5();Tz();Wz()});function Yre(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function Kre(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Xre(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Zre(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Jre(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Qre(e=$z,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...$z,...t.context}}return e}function eie(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function tie(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function nie(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var Gz,$z,qz,Yz=p(()=>{"use strict";Gz=l(Ce(),1);$z={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};qz=(0,Gz.combineReducers)({routes:Yre,menuItems:Kre,metaMenuItems:Xre,dashboardWidgetTypes:Zre,dashboardDefaultLayout:Jre,dashboardContext:Qre,nudges:eie,dashboardNotices:tie,modals:nie})});var N5={};At(N5,{registerDashboardNotice:()=>fie,registerMenuItem:()=>iie,registerModal:()=>bie,registerRoute:()=>oie,registerSiteHubHelpMenuItem:()=>sie,setDashboardContext:()=>pie,setDashboardDefaultLayout:()=>hie,setDashboardWidgetTypes:()=>die,setNudges:()=>uie,unregisterDashboardNotice:()=>mie,unregisterMenuItem:()=>lie,unregisterModal:()=>xie,unregisterRoute:()=>rie,unregisterSiteHubHelpMenuItem:()=>aie,updateDashboardNotice:()=>gie,updateMenuItem:()=>cie});function oie(e){return{type:"REGISTER_ROUTE",route:e}}function rie(e){return{type:"UNREGISTER_ROUTE",path:e}}function iie(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function sie(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function aie(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function lie(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function cie(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function die(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function pie(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function uie(e){return{type:"SET_NUDGES",nudges:e}}function fie(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function mie(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function gie(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function hie(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function bie(e){return{type:"REGISTER_MODAL",modal:e}}function xie(e){return{type:"UNREGISTER_MODAL",id:e}}var Kz=p(()=>{"use strict"});function Xz(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var Zz=p(()=>{"use strict"});var M5={};At(M5,{getCurrentNudge:()=>kie,getDashboardContext:()=>_ie,getDashboardDefaultLayout:()=>Sie,getDashboardNotices:()=>Iie,getDashboardWidgetTypes:()=>vie,getMenuItems:()=>wie,getMetaMenuItems:()=>Tie,getModals:()=>Nie,getNudgeByType:()=>Cie,getNudges:()=>Rie,getRoutes:()=>yie,getSettingsRoute:()=>Pie});function yie(e){return e.routes}function wie(e){return e.menuItems}function vie(e){return e.dashboardWidgetTypes}function _ie(e){return e.dashboardContext}function Sie(e){return e.dashboardDefaultLayout}function Rie(e){return e.nudges}function kie(e){return e.nudges[0]??null}function Cie(e,t){return e.nudges?.find(o=>o.type===t)??null}function Pie(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function Iie(e){return e.dashboardNotices}function Nie(e){return e.modals}var Jz,Eie,Tie,Qz=p(()=>{"use strict";Jz=l(Ce(),1);Zz();Eie=[],Tie=(0,Jz.createSelector)((e,t)=>Xz(e.metaMenuItems).find(({id:r})=>r===t)?.children??Eie,e=>[e.metaMenuItems])});var Wy,Mie,Aie,Le,yo=p(()=>{"use strict";Wy=l(Ce(),1);Yz();Kz();Qz();Mie="spacepress-admin",Aie={reducer:qz,actions:N5,selectors:M5},Le=(0,Wy.createReduxStore)(Mie,Aie);(0,Wy.register)(Le)});var Jy=ut((rWe,_U)=>{"use strict";_U.exports=window.wp.htmlEntities});var RU=ut((iWe,SU)=>{"use strict";SU.exports=window.wp.keycodes});function B5(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(kU);for(let o of Object.values(kU)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function F5(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function CU(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function _s(e,t,n=4.5){let o=CU(F5(e,t)),r=CU(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function EU(e){let t=B5();if(!t){e();return}let n=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],g=t[u];((g[3]??1)<1||!_s(m,g)||!_s(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(n=!0))}let o=n?B5():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=F5(u[m],g);return!_s(u.fg,h)||!_s(u["muted-fg"],h)})),s=i(o),a=u=>r.every(m=>_s(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&_s(o.fg,u)&&_s(o.ring,u,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let u=B5();d=!!u&&a(u)&&!i(u).length}let c=u=>r.every(m=>{let g=o[u+"-text"];return _s(g,m)&&_s(g,F5(o[u+"-soft"],m))}),f=!c("destructive");f&&e("destructive-text","destructive-soft"),(!d||!c("warning")||f&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var kU,TU=p(()=>{"use strict";kU={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as Yie,setHostThemeColorSettings as Kie}from"@spacepress-admin/admin-toolkit";function jr(){return Ia}function Bd(e){return`${e.pathname}${e.search}${e.hash}`}function IU(e){return e==="light"||e==="dark"?e:void 0}function Zie(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function NU(e,t){z5=e,Kie(e?Yie[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;j5.delete(i)&&n.style.removeProperty(i)};for(let r of PU){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Zie(s)?(n.style.setProperty(i,s),j5.add(i)):o(r)}j5.size&&EU((...r)=>{for(let i of r.length?r:PU)o(i)})}function U5(){let e=new URLSearchParams;return Ia&&(e.set("embed","1"),z5&&e.set("theme",z5)),e}function AU(e){if(!Ia)return e;let t=new URL(e,window.location.origin);for(let[n,o]of U5())t.searchParams.set(n,o);return Bd(t)}function W5(e){let t=new URL(e,window.location.origin);for(let n of Xie)t.searchParams.delete(n);return Bd(t)}function $5(e){window.parent!==window&&window.parent.postMessage(e,"*")}function OU(e){Ia&&($5({type:MU?"spacepress:route":"spacepress:ready",route:e}),MU=!0)}function LU(e){Ia&&$5({type:"spacepress:title",title:e})}function DU(e){Ia&&$5({type:"spacepress:dirty",dirty:e})}function VU(e){Ia=e.embed===!0,Ia&&(document.documentElement.classList.add("is-embedded"),NU(IU(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=IU(o);i&&NU(i,r)}))}var Xie,PU,Ia,z5,j5,MU,Ss=p(()=>{"use strict";TU();Xie=["embed","theme"],PU=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Ia=!1,j5=new Set;MU=!1});function BU(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Jie(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function FU(e){let t=BU();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Jie(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}HU=t}function Xf(){return HU??BU()}var HU,Zf=p(()=>{"use strict"});function q5(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function UU(e){try{return decodeURIComponent(e)}catch{return e}}function tse(e,t){let n=q5(UU(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function nse(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Xf();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function WU(e){return nse().some(t=>tse(e,t))}function Y5(e){return e&&typeof e=="object"?e:{}}function Jf(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Qie||!t.startsWith("/")||t.startsWith("//")||jU.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(ese.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return zU.test(n)||zU.test(o)||jU.test(o)||WU(q5(o))?null:t}function ose(e){let t=new URLSearchParams(e),n=Jf(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Jf(r.searchParams.get("return"))}catch{return null}return null}function rse(){return Jf(Y5(window.history.state)[G5])}function Qy(e,t=Fd){return t?{...Y5(e),[G5]:t}:e}function ise(e=Fd){if(e)try{let t=window.history.state;if(Y5(t)[G5]===e)return;window.history.replaceState(Qy(t,e),"")}catch{}}function $U(e={}){if(jr()){Fd=null;return}let t=Jf(e.return_path)??ose(window.location.search);if(t){Fd=t,ise(t);return}Fd=rse()}function Gl(){return Fd}function K5(e,t){let n=e??"/",o=Jf(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=q5(UU(i.pathname));return WU(s)?n:i.href}catch{return n}}function X5(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Bd(t)):e}var G5,Qie,jU,ese,zU,Fd,Qf=p(()=>{"use strict";Ss();Zf();G5="spAdminReturnPath",Qie=1024,jU=/[\\\x00-\x20\x7f]/,ese=/%(?![0-9a-fA-F]{2})/,zU=/(?:^|\/)\.\.(?:\/|$)/,Fd=null});function Pse(e){return r2.add(e),()=>r2.delete(e)}function Ud(){return(0,pW.useSyncExternalStore)(Pse,()=>Oa)}function Kl(e){Oa&&window.parent.postMessage({type:"spacepress:navigate",action:e},Oa.origin)}function i2(e){Oa&&window.parent.postMessage({type:"spacepress:editor",active:e},Oa.origin)}function uW(e){if(!jr()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){Oa={origin:n.origin,compact:o.compact};for(let r of r2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&Oa?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),Oa=void 0}}var pW,Oa,r2,sw=p(()=>{"use strict";pW=l(D(),1);Ss();r2=new Set});var Jl=ut((x$e,xW)=>{"use strict";xW.exports=window.wp.hooks});function zse(e){return m2.add(e),()=>m2.delete(e)}function wW(){return(0,yW.useSyncExternalStore)(zse,()=>f2)}function h2(e){f2={...f2,...e};for(let t of m2)t()}function vW(...e){for(let t of e)Gd.add(t)}function SW(e,t){if(!Gd.has(e)||!Gd.has(t))return!1;for(let n of g2)n();return!0}function uw(e){return g2.add(e),()=>{g2.delete(e)}}function RW(e){return dw=e,()=>{dw===e&&(dw=void 0)}}function kW(){La.clear(),Gd.clear(),Ur.clear(),tm.clear(),h2({canvas:!1})}function EW(e,t){tm.get(e)?.edits!==t&&tm.delete(e)}function TW(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},f)=>{c?.disabled&&a[f].remove()});for(let c of i.querySelectorAll(Use))c.remove();for(let c of Wse)for(let f of i.querySelectorAll("."+c))f.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let f=o(c.getAttribute("data-block")??""),u=f&&c.querySelector(".wp-block-button__link");if(!u)continue;let m=r.createElement("a");for(let{name:g,value:h}of Array.from(u.attributes))m.setAttribute(g,h);m.setAttribute("href",f),m.append(...Array.from(u.childNodes)),u.replaceWith(m)}for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let f of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(f);for(let c of i.querySelectorAll("*"))for(let{name:f}of Array.from(c.attributes))(f==="contenteditable"||f==="inert"||f==="data-studio-chosen"||f==="draggable"||f==="tabindex"||f==="role"&&c.getAttribute(f)==="textbox"||f.startsWith("data-sp-edit")||f.startsWith("on"))&&c.removeAttribute(f);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),tm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var yW,Ii,f2,m2,Gd,g2,pw,_W,dw,b2,Ur,La,tm,CW,Use,Wse,Ni=p(()=>{"use strict";yW=l(D(),1),Ii=(e,t)=>`${e}/${t}`,f2={canvas:!1},m2=new Set;Gd=new Set,g2=new Set;pw=()=>Gd.size>1,_W=e=>Gd.has(e);b2=()=>dw;Ur=new Map,La=new Map;tm=new Map,CW=e=>tm.get(e)?.html;Use="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder]",Wse=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing"]});var Ai=ut((E$e,NW)=>{"use strict";NW.exports=window.wp.editor});var AW=ut((T$e,MW)=>{"use strict";MW.exports=window.wp.mediaUtils});var OW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Zse,viewToQuery as Jse}from"@spacepress-admin/admin-toolkit";function Qse(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function oae({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,fw.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,zo.useState)(e),f=(0,mw.useRegistry)(),{record:u,hasResolved:m}=(0,ec.useEntityRecord)("root","postType",t),g=(0,mw.useSelect)(A=>A(ec.store).canUser("create",{kind:"postType",name:t}),[t]),[h,w]=(0,zo.useState)();(0,zo.useEffect)(()=>{if(m&&!h){let A=u?.default_view??LW;w({...A,type:"pickerGrid",layout:{}})}},[u?.default_view,m,h]);let b=(0,zo.useMemo)(()=>h?Jse(h,t):{},[t,h]),x=(0,zo.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:_}=s({postType:t}),{records:v,totalItems:S,totalPages:C,hasResolved:E}=tae("postType",t,x,{enabled:m&&!!h}),T=(0,zo.useMemo)(()=>[{id:"select",label:(0,fw.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let A={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},O=await f.resolveSelect(ec.store).getEntityRecords("postType",t,A),N=r?O:O?.[0];N&&o(N)},supportsBulk:!!r}],[r,o,f,d,t,n]),P=(0,zo.useCallback)(A=>{m&&w(A)},[w,m]);return(0,Da.jsxs)(Da.Fragment,{children:[g&&u&&"import_handler"in u&&(0,Da.jsx)(DW.DropZone,{onFilesDrop:A=>{let R=A,O=n?.media_type;if(O){let N=Array.isArray(O)?O:O.split(",");R=A.filter(L=>N.some(I=>L.type===I||L.type.startsWith(I.replace("*",""))))}R.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(N=>{Qse(N)&&N.default(f,R)}).catch(N=>{console.error("Error loading import handler:",N)})},label:(0,fw.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Da.jsx)(a,{data:v??[],fields:_,view:h??LW,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!E||y,paginationInfo:{totalItems:S??0,totalPages:C??0},selection:d,onChangeSelection:c,getItemId:nae,itemListLabel:i})]})}var zo,ec,fw,DW,mw,Da,eae,tae,nae,LW,rae,VW,HW=p(()=>{"use strict";zo=l(D(),1),ec=l(St(),1),fw=l(ke(),1),DW=l(st(),1),mw=l(Ce(),1);OW();Da=l(k(),1);eae=Zse(ec.privateApis),tae=eae.useEntityRecordsWithPermissions,nae=e=>e.id.toString(),LW={type:"pickerGrid",page:1,search:""};rae=(0,zo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,Da.jsx)(oae,{...o,usePostFields:e,DataViewsPicker:t})}}}),VW=rae});var BW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function w2({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,gw.useState)(!1),a=(0,WW.useRegistry)(),d=(0,gw.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,Oi.jsxs)(Oi.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,Oi.jsx)(qd.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,nm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,Oi.jsx)(qd.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let f=c.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,u)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,nm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch($W.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,Oi.jsx)(qd.Button,{icon:Ik,onClick:c,children:(0,nm.__)("Upload","spacepress-admin")})}),children:(0,Oi.jsx)(jW.Suspense,{fallback:null,children:(0,Oi.jsx)(VW,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(FW):FW(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,nm.__)("Media list","spacepress-admin")})})})]})}var jW,zW,qd,gw,UW,nm,WW,$W,Oi,iae,FW,hw=p(()=>{"use strict";jW=l(D(),1),zW=l(Jl(),1),qd=l(st(),1),gw=l(Se(),1),UW=l(AW(),1),nm=l(ke(),1);Ge();WW=l(Ce(),1),$W=l(xr(),1);HW();BW();Oi=l(k(),1),iae=e=>({...(0,UW.transformAttachment)(e),type:e.media_type}),FW=e=>iae(e);(0,zW.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>w2,10)});import{useEntityValidity as sae}from"@spacepress-admin/admin-toolkit";import{useParams as GW}from"@wordpress/route";function aae(){let e=GW({from:"/collections/$collection/$slug",shouldThrow:!1}),t=GW({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Yd.useSelect)(i=>{let s=i(om.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,tc.jsx)(Li.Suspense,{fallback:null,children:(0,tc.jsx)(cae,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function lae({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:f,collectionSpec:u,defaults:m,fromNative:g,toNative:h,useLoad:w,object:b,map:x}=r,[y]=(0,Li.useState)(()=>new i),{setIsEntityValid:_}=sae(),{lockPostSaving:v,unlockPostSaving:S,lockPostAutosaving:C,unlockPostAutosaving:E}=(0,Yd.useDispatch)(om.store),T=w(()=>u(e),[e]),{base:P,edited:A,pending:R}=(0,Yd.useSelect)(B=>{let V=B(v2.store);return{base:V.getEntityRecord("postType",t,n),edited:V.getEditedEntityRecord("postType",t,n),pending:V.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:O}=(0,Yd.useDispatch)(v2.store),{record:N,values:L,omit:I}=(0,Li.useMemo)(()=>{let B=P&&A&&{...A,meta:{...x(b(P).meta??{}),...x(b(A).meta??{})}},V=T.kind==="ready"&&B?g(T.value,B):void 0;if(!o&&T.kind==="ready"&&V){let{role:G}=f(),W=m(T.value.columns,z=>c(z.create,G)),Y=g(T.value,R??{});for(let[z,U]of Object.entries(W))V[z]==null&&!(z in Y)&&(V[z]=U)}let F=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:F}},[T,P,A,R,o,c,f,m,g,x,b]),M=a(T.kind==="ready"&&L?{fields:T.value.columns,values:L,objects:y,omit:I,editing:o}:void 0),j=M.valid;return(0,Li.useEffect)(()=>{let B=`spacepress-fields:${e}/${n}`;return _(j),j||(v(B),C(B)),()=>{S(B),E(B),_(!0)}},[j,e,n,_,v,S,C,E]),N?(0,tc.jsx)(om.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,tc.jsx)(d,{state:T}):(0,tc.jsx)(s,{fields:T.value.columns,editing:o,values:L??{},objects:y,jsonDrafts:M,omit:I,onChange:(B,V)=>{let F=h(T.value,{[B]:V});O("postType",t,n,{...F,...F.meta?{meta:{...x(b(R??{}).meta??{}),...b(F.meta??{})}}:{}})}})}):null}var Li,qW,om,Yd,v2,tc,cae,YW=p(()=>{"use strict";Li=l(D(),1),qW=l(c5(),1),om=l(Ai(),1),Yd=l(Ce(),1),v2=l(St(),1),tc=l(k(),1);cae=(0,Li.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,tc.jsx)(lae,{...n,collection:o,schemaMod:e})}}});(0,qW.registerPlugin)("spacepress-admin-content-fields",{render:aae})});import{unlock as dae}from"@spacepress-admin/admin-toolkit";var KW,XW=p(()=>{"use strict";KW=l(Jl(),1);(0,KW.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=dae(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as JW}from"@spacepress-admin/admin-toolkit";function n$({postId:e,current:t}){let n=(0,Kd.useSelect)(r=>{let i=r(bw.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=JW((0,Kd.useDispatch)(bw.store));return(0,to.jsx)(wo.DropdownMenu,{icon:fR,label:(0,gn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,to.jsx)(wo.MenuGroup,{label:(0,gn.sprintf)((0,gn.__)("Current build %s","spacepress-admin"),t),children:(0,to.jsx)(i$,{path:pae(e),infoOf:t$,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function o$(){return(0,Kd.useSelect)(t=>{let{getCurrentRevision:n}=JW(t(bw.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,to.jsx)(wo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,gn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function r$({id:e,name:t}){let{createInfoNotice:n}=(0,Kd.useDispatch)(e$.store),o=i=>!ZW(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(ZW(i))),n((0,gn.sprintf)((0,gn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,to.jsx)(wo.DropdownMenu,{icon:US,label:(0,gn.sprintf)((0,gn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,to.jsx)(wo.MenuGroup,{label:(0,gn.__)("Bring back text from","spacepress-admin"),children:(0,to.jsx)(i$,{path:uae(e),isDisabled:o,infoOf:s=>s.textGone?(0,gn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,gn.__)("Made for earlier code","spacepress-admin"):s.versionId?t$(s):void 0,onChoose:s=>{i(),r(s)}})})})}function i$({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,rm.useState)(null),[s,a]=(0,rm.useState)(!1);return(0,rm.useEffect)(()=>{let d=new AbortController;return(0,QW.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,to.jsx)(wo.MenuItem,{disabled:!0,children:(0,gn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,to.jsx)(to.Fragment,{children:r.map(d=>(0,to.jsx)(wo.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,to.jsx)(wo.MenuItem,{disabled:!0,children:(0,gn.__)("No saved revisions yet.","spacepress-admin")}):(0,to.jsx)(wo.Spinner,{})}var rm,QW,wo,Kd,bw,gn,e$,to,t$,pae,uae,ZW,xw=p(()=>{"use strict";rm=l(D(),1),QW=l(Ir(),1),wo=l(st(),1),Kd=l(Ce(),1),bw=l(Ai(),1),gn=l(ke(),1);Ge();e$=l(xr(),1),to=l(k(),1),t$=({versionId:e})=>e?(0,gn.sprintf)((0,gn.__)("Build %s","spacepress-admin"),e):(0,gn.__)("Build unknown","spacepress-admin"),pae=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",uae=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",ZW=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var ks=p(()=>{"use strict"});var mae,X$e,Va=p(()=>{"use strict";ks();mae=new Map([["published","publish"],["scheduled","future"]]),X$e=new Map([...mae].map(([e,t])=>[t,e]))});var l$,gae,Ha=p(()=>{"use strict";l$=l(k(),1),gae=l(D(),1)});var c$,Xd,tGe,nc=p(()=>{"use strict";c$=l(k(),1),Xd=l(D(),1);Va();Ha();tGe=(0,Xd.createContext)(null)});function dn(e,t="default",n){return{...hae[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var hae,Wr=p(()=>{"use strict";hae={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var d$,p$,iGe,R2=p(()=>{"use strict";d$=l(k(),1),p$=l(D(),1);Wr();iGe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var C2,Cs,gGe,E2=p(()=>{"use strict";C2=l(k(),1),Cs=l(D(),1);Wr();Va();ks();nc();R2();Ha();gGe=(0,Cs.createContext)(null)});function T2(e,t){return t?t.kind==="text"?Es(e).trim()?[Es(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>T2(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>T2(e[n],o)):[]:[]}function vw(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>T2(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function vae({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=u=>{let m=a.slice();u(m),r(e,m)},f=(u,m)=>c(g=>g.splice(m,0,...g.splice(u,1)));return(0,xe.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,xe.jsx)("legend",{children:t.label}),a.map((u,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,w=s===g||s?.startsWith(g+".");return(0,xe.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,xe.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,xe.jsx)("span",{children:m+1}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:fr,label:`Move ${h} up`,disabled:m===0,onClick:()=>f(m,m-1)}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:yi,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>f(m,m+1)}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:ps,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(u)))}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:Ml,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,xe.jsx)(P2,{...o,path:g,field:{...d,label:d.label||h},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,xe.jsxs)(Fn,{...dn("secondary","compact"),onClick:()=>c(u=>u.push(i(d))),children:[(0,xe.jsx)(Fn.Icon,{icon:Pl})," Add"]})]})}function P2({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,f={label:c,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,xe.jsx)(vae,{...i,path:e,field:t,value:n});case"object":return(0,xe.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([u,m])=>(0,xe.jsx)(P2,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:n?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,xe.jsx)(a5,{label:c,checked:!!n,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(h=>({label:h,value:h})),m=o?u:[{label:"Not set",value:null},...u],g=Es(n)||(o?t.options?.[0]:null)||null;return(0,xe.jsx)(xF,{...f,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,xe.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:Es(n),label:c,onSelect:u=>s(e,u)}),(0,xe.jsx)(Df,{...f,label:`${c} address`,value:Es(n),onValueChange:u=>s(e,u)})]});case"number":return(0,xe.jsx)(Df,{...f,type:"number",value:Es(n),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,xe.jsx)(Df,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:Es(n),onValueChange:u=>s(e,u)});default:return(0,xe.jsx)(l5,{...f,rows:1,value:Es(n),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function _ae({keys:e,label:t,values:n,onChange:o,activePath:r}){let i=(0,no.useId)();return(0,xe.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,xe.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,xe.jsx)(Br,{role:"group","aria-labelledby":i,children:(0,xe.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,a)=>(0,xe.jsx)("textarea",{rows:1,value:Es(n[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${a+1} of ${e.length}`,onChange:d=>o(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function Sae({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,xe.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,xe.jsx)(_ae,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,xe.jsx)(P2,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function Rae(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function kae({shared:e,actions:t,children:n}){let o=(0,no.useId)(),{where:r,pages:i}=e.all??e;return(0,xe.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,xe.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,xe.jsx)(it,{icon:ry,size:20}),(0,xe.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,xe.jsxs)("details",{children:[(0,xe.jsx)("summary",{children:r}),(0,xe.jsx)("ul",{children:i.map(s=>(0,xe.jsx)("li",{children:s},s))})]}):(0,xe.jsx)("p",{children:r})]}),n]})}function _w({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onReveal:a,createItem:d,renderMedia:c,renderShared:f}){let u=(0,no.useMemo)(()=>{let P=(t??[]).map(O=>O.map(N=>N.filter(L=>e[L])).filter(N=>N.length)).filter(O=>O.length),A=new Set(P.flat(2)),R=Object.keys(e).filter(O=>!A.has(O)).map(O=>[O]);return R.length?[...P,R]:P},[e,t]),[m,g]=(0,no.useState)(null),[h,w]=(0,no.useState)(""),b=(0,no.useRef)(null),x=(0,no.useRef)(null),y=u.length<2,_=y?0:m;(0,no.useEffect)(()=>{i?.path===null&&g(null);let P=i?.path;if(!P)return;let A=u.findIndex(R=>R.flat().includes(wae(P)));A>=0&&g(A)},[i,u]),(0,no.useEffect)(()=>{i&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,_]),(0,no.useEffect)(()=>{x.current&&(b.current?.querySelector(x.current)?.focus(),x.current=null)},[_]);let v=r?.map(P=>(0,xe.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",P," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},P));if(!u.length)return v?.length?(0,xe.jsx)("div",{className:"sp-ui-content",children:v}):null;let S={onChange:s,createItem:d,renderMedia:c,activePath:i?.path??void 0},C=(0,xe.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function E(P){g(P),a?.(u[P].flat())}if(_===null||!u[_]){let P=h.trim().toLowerCase(),A=u.map((R,O)=>({index:O,shared:R.flat().every(N=>e[N]?.shared)&&R.flat().some(N=>!e[N].shared.alone),...vw(R,e,o,O)})).filter(R=>R.search.includes(P));return(0,xe.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,C,u.length>8&&(0,xe.jsx)(Ty,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:w}),(0,xe.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:A.map(R=>(0,xe.jsx)("li",{children:(0,xe.jsxs)("button",{type:"button","data-section":R.index,onClick:()=>{x.current="h2",E(R.index)},children:[(0,xe.jsx)("span",{children:R.title}),R.shared&&(0,xe.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,xe.jsx)(it,{icon:ry,size:20})}),R.summary&&(0,xe.jsx)("small",{children:R.summary})]})},R.index))}),!A.length&&(0,xe.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[_];return(0,xe.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,C,!y&&(0,xe.jsxs)("div",{className:"sp-ui-content-head",children:[(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:El,label:"All sections",onClick:()=>{x.current=`[data-section="${_}"]`,g(null)}}),(0,xe.jsx)("h2",{tabIndex:-1,children:vw(T,e,o,_).title}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:fr,label:"Previous section",disabled:_===0,onClick:()=>E(_-1)}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:yi,label:"Next section",disabled:_===u.length-1,onClick:()=>E(_+1)})]}),(0,xe.jsx)("div",{className:"sp-ui-content-fields",children:Rae(T,e).map(P=>{let A=P.lines.map(R=>(0,xe.jsx)(Sae,{...S,keys:R,fields:e,values:o,required:n},R[0]));return P.shared?(0,xe.jsx)(kae,{shared:P.shared,actions:f?.(P.shared),children:A},P.lines[0][0]):A})},_)]})}var xe,no,wae,Es,f$=p(()=>{"use strict";xe=l(k(),1);Ht();Ge();no=l(D(),1);Wr();wae=e=>e.split(".")[0],Es=e=>typeof e=="string"||typeof e=="number"?String(e):""});var I2,am,Sw=p(()=>{"use strict";I2=l(k(),1),am=l(D(),1);Wr();Va();ks();R2();E2();nc();Ha()});var N2=p(()=>{"use strict";ks()});var M2,lm,GGe,h$=p(()=>{"use strict";M2=l(k(),1),lm=l(D(),1);Wr();N2();Va();ks();nc();Ha();GGe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var A2,Lae,O2=p(()=>{"use strict";A2=l(k(),1),Lae=l(D(),1);Va();ks();Sw();Wr();N2();nc();Ha()});var L2,Rw,b$=p(()=>{"use strict";L2=l(k(),1),Rw=l(D(),1);Wr();Va();ks();Sw();O2();nc();Ha()});var x$,y$=p(()=>{"use strict";x$=l(k(),1);Wr();Ha()});var w$,v$=p(()=>{"use strict";w$=l(k(),1);Wr()});var D2=p(()=>{"use strict";ks();Va();nc();Wr();E2();f$();Sw();h$();b$();O2();y$();v$()});var kn=ut((Lqe,_$)=>{"use strict";_$.exports=window.wp.blockEditor});var kw,Dae,V2,oo,Ts=p(()=>{"use strict";kw=l(D(),1),Dae={on:!1,available:!1,body:null,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{}},V2=(0,kw.createContext)(Dae),oo=()=>(0,kw.useContext)(V2)});function Pw(e,t,n){if(!t.url)return t.alt||n.alt;if(Ps(t.url)===Ps(n.url))return t.alt;let o=E$.get(Ps(t.url));return t.alt&&t.alt===o?n.alt:(Cw(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function T$({at:e,url:t,alt:n,describe:o}){let r=(0,$r.useSyncExternalStore)(s=>(B2.add(s),()=>B2.delete(s)),()=>H2.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,pt.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,$t.__)("Description of the new picture","spacepress-admin"),children:[(0,pt.jsx)("p",{role:"status",children:n?(0,$t.sprintf)((0,$t.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,$t.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,pt.jsxs)("div",{children:[i&&(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Cw(e),o(i)},children:(0,$t.sprintf)((0,$t.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Cw(e),o("")},children:(0,$t.__)("Clear it","spacepress-admin")}),(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Cw(e),children:n?(0,$t.__)("Keep it","spacepress-admin"):(0,$t.__)("Leave it empty","spacepress-admin")})]})]})}function S$(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Hae(e){let[t,n]=(0,$r.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>S$(r.contentDocument,window.location.origin))),[o]=(0,$r.useState)(e);return(0,$r.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Vae).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?S$(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Iw({value:e,of:t,choose:n,back:o}){let r=Hae(oo().links),[i,s]=(0,$r.useState)(!1),{createErrorNotice:a}=(0,Tw.useDispatch)(C$.store),{library:d,upload:c}=(0,Tw.useSelect)(g=>({library:g(R$.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(k$.store).getSettings().mediaUpload}),[]);(0,$r.useEffect)(()=>{for(let g of d??[])E$.set(Ps(g.source_url),g.alt_text??"")},[d]);let f=(0,$r.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(Ps(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[Ps(h.url),g.get(Ps(h.url))??h]),...g]).values())},[r,d]),u=e&&Ps(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,$t.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,pt.jsxs)("div",{className:"studio-pictures",children:[(0,pt.jsxs)("header",{children:[(0,pt.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,$t.__)("Back","spacepress-admin"),onClick:o,children:(0,pt.jsx)(Ew.Icon,{icon:wi,size:18})}),(0,pt.jsx)("h2",{children:(0,$t.__)("Pictures","spacepress-admin")}),c&&(0,pt.jsx)(Ew.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,$t.__)("Uploading","spacepress-admin"):(0,$t.__)("Upload","spacepress-admin")})]}),t&&(0,pt.jsx)(T$,{...t,url:e}),(0,pt.jsx)("ul",{children:f.map(({thumb:g,...h})=>(0,pt.jsx)("li",{children:(0,pt.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":Ps(h.url)===u,onClick:()=>n(h),children:(0,pt.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!f.length&&d!==null&&(0,pt.jsx)("p",{className:"studio-hint",children:(0,$t.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function cm({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,pt.jsxs)(pt.Fragment,{children:[t&&(0,pt.jsx)("div",{className:"studio-picture",children:(0,pt.jsx)("img",{src:t,alt:""})}),(0,pt.jsxs)("div",{className:"studio-pair",children:[(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,$t.__)("Replace","spacepress-admin"):(0,$t.__)("Choose picture","spacepress-admin")}),t&&r&&(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,$t.__)("Remove","spacepress-admin")})]}),e&&i&&(0,pt.jsx)(T$,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,pt.jsxs)("label",{className:"studio-row",children:[(0,pt.jsx)("span",{children:(0,$t.__)("Describe","spacepress-admin")}),(0,pt.jsx)("input",{type:"text",value:n??"",placeholder:(0,$t.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var $r,Ew,R$,Tw,k$,$t,C$,pt,H2,B2,Cw,E$,Ps,Vae,F2=p(()=>{"use strict";$r=l(D(),1),Ew=l(st(),1),R$=l(St(),1),Tw=l(Ce(),1),k$=l(kn(),1),$t=l(ke(),1);Ge();C$=l(xr(),1);Ts();pt=l(k(),1),H2=new Map,B2=new Set,Cw=(e,t)=>{t?H2.set(e,t):H2.delete(e);for(let n of B2)n()},E$=new Map,Ps=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Vae=12});function Zd({label:e,className:t,children:n}){return(0,vo.jsx)("div",{role:"group","aria-label":e,className:X("studio-pill",t),children:n})}function oc({label:e,value:t,options:n,onChange:o,className:r}){return(0,vo.jsx)("div",{role:"group","aria-label":e,className:X("studio-segments",r),children:n.map(i=>(0,vo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var P$,Nw,vo,I$,N$,M$,gt,Is=p(()=>{"use strict";P$=l(D(),1);Re();Nw=l(st(),1),vo=l(k(),1),I$=(0,vo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),N$=(0,vo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),M$=(0,vo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,P$.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,vo.jsx)(Nw.Tooltip,{text:n,delay:500,children:(0,vo.jsxs)("button",{ref:d,type:"button",...a,className:X("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,vo.jsx)(Nw.Icon,{icon:t,size:o}),s]})})})});function A$({fields:e,values:t,sections:n},o){let r=window.spInline?.alt?.(e,o);if(r)return r;let i=n?.flat().find(c=>c.includes(o))?.filter(c=>e[c]?.kind==="text"&&/ alt$/i.test(e[c].label??""))??[];if(i.length===1)return i[0];let s=o.split(".").slice(0,-1).join("."),a=s?j2(e,s)?.fields:e,d=Object.entries(a??{}).filter(([c,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(c)&&typeof rc(t,[s,c].filter(Boolean).join("."))!="object");return d.length===1?[s,d[0][0]].filter(Boolean).join("."):null}function O$({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,ro.__)("On","spacepress-admin"),a=(0,ro.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(u=>({value:u,label:u})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),f=u=>o(t.kind==="boolean"?!!u:u);return(0,Ue.jsxs)("div",{className:"studio-row",children:[(0,Ue.jsx)("span",{"aria-hidden":"true",children:r}),(0,Ue.jsx)("div",{children:d.length<=3?(0,Ue.jsx)(oc,{label:r,value:c,onChange:f,options:d.map(u=>({...u,content:u.label}))}):(0,Ue.jsx)("select",{"aria-label":r,value:c,onChange:u=>f(u.target.value),children:d.map(u=>(0,Ue.jsx)("option",{value:u.value,children:u.label},u.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Ue.jsxs)("label",{className:"studio-row is-tall",children:[(0,Ue.jsx)("span",{children:r}),(0,Ue.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Ue.jsxs)("label",{className:"studio-row",children:[(0,Ue.jsx)("span",{children:r}),(0,Ue.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?Number(s.target.value)||0:s.target.value)})]})}function Bae({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Ue.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Ue.jsxs)("header",{children:[(0,Ue.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Ue.jsxs)("details",{children:[(0,Ue.jsx)("summary",{children:n}),(0,Ue.jsx)("ul",{children:o.map(r=>(0,Ue.jsx)("li",{children:r},r))})]}):(0,Ue.jsx)("p",{children:n})]})}function Fae({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(f=>/^\d+$/.test(f));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),s=rc(t.values,r);if(!Array.isArray(s)||!(i in s))return null;let a=j2(t.fields,r)?.minItems??0,d=f=>{let u=s.slice();f(u),t.onChange(r,u)},c=f=>d(u=>u.splice(f,0,...u.splice(i,1)));return(0,Ue.jsxs)("div",{className:"studio-row",children:[(0,Ue.jsx)("span",{"aria-hidden":"true",children:(0,ro.sprintf)((0,ro.__)("Item %1$d of %2$d","spacepress-admin"),i+1,s.length)}),(0,Ue.jsxs)("div",{role:"group","aria-label":(0,ro.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Ue.jsx)(gt,{icon:fr,label:(0,ro.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(i-1)}),(0,Ue.jsx)(gt,{icon:yi,label:(0,ro.__)("Move item down","spacepress-admin"),disabled:i===s.length-1,onClick:()=>c(i+1)}),(0,Ue.jsx)(gt,{icon:ps,label:(0,ro.__)("Duplicate item","spacepress-admin"),onClick:()=>d(f=>f.splice(i+1,0,structuredClone(f[i])))}),(0,Ue.jsx)(gt,{icon:Ml,label:(0,ro.__)("Remove item","spacepress-admin"),disabled:s.length<=a,onClick:()=>d(f=>f.splice(i,1))})]})]})}function D$(e){let{body:t,active:n,fields:o,values:r,onChange:i,...s}=e,{setField:a,whole:d,setWhole:c}=oo(),f=(0,L$.useRegistry)(),u=d==="all"?null:n,[m,g]=(0,Ns.useState)(null),[h,w]=(0,Ns.useState)(!1),b=(0,Ns.useRef)(n);(0,Ns.useEffect)(()=>{b.current!==n&&(g(null),w(!1),c(null)),b.current=n},[n,c]);let x=u?.path??null,y=x?j2(o,x):void 0,_=y&&y.kind!=="list"&&y.kind!=="object"?y:void 0,v=_&&d!=="section"?_.label??null:null,S=(e.sections?.length??0)>1?e.sections.findIndex(M=>M.flat().includes(x?.split(".")[0]??"")):-1,C=S<0?void 0:vw(e.sections[S],o,r,S).title;(0,Ns.useEffect)(()=>(a(v===null?null:{label:v,section:C}),()=>a(null)),[a,v,C]),(0,Ns.useEffect)(()=>{if(!x||!t)return;let M=CSS.escape(x),j=()=>{let V=t.querySelector(`[data-sp-edit-media="${M}"], [data-sp-edit="${M}"], [data-sp-edit-url="${M}"]`);V&&!V.hasAttribute("data-studio-chosen")&&V.setAttribute("data-studio-chosen","")};j();let B=new MutationObserver(j);return B.observe(t,{childList:!0,subtree:!0}),()=>{B.disconnect();for(let V of t.querySelectorAll("[data-studio-chosen]"))V.removeAttribute("data-studio-chosen")}},[x,t]);let E=M=>window.location.search+M,T=M=>String(rc(r,M)??""),P=m&&A$(e,m.path);if(m)return(0,Ue.jsx)(Iw,{value:T(m.path)||m.value,back:()=>g(null),of:P?{at:E(m.path),alt:T(P),describe:M=>i(P,M)}:void 0,choose:({url:M,alt:j})=>{let B=P&&Pw(E(m.path),{url:T(m.path),alt:T(P)},{url:M,alt:j});if(!P||B===T(P))return m.choose(M);let V=m.path.split(".").slice(0,-1).join("."),F=G=>G.split(".").at(-1);if(V)return i(V,{...rc(r,V),[F(m.path)]:M,[F(P)]:B});f.batch(()=>{i(m.path,M),i(P,B)})}});let A=(M,j,B)=>g({path:B,choose:j,value:M}),R=(0,Ue.jsx)(_w,{...s,active:u,fields:o,values:r,onChange:i,renderMedia:({value:M,label:j,onSelect:B})=>(0,Ue.jsx)(cm,{url:M||void 0,replace:()=>A(M,B,j)})}),O=Object.entries(o).filter(([M,j])=>(j.kind==="choice"||j.kind==="boolean")&&M!==x),N=Object.keys(o).length-(_?1:O.length);if(d==="section"&&_||!_&&(u?.path===null||(e.sections?.length??0)>1))return R;let L=x&&_?.kind==="media"?A$(e,x):null,I=x&&_?.kind==="media"?String(rc(r,x)??""):"";return(0,Ue.jsxs)(Ue.Fragment,{children:[e.held?.length?(0,Ue.jsx)("p",{className:"studio-hint",children:(0,ro.sprintf)((0,ro.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,x&&_&&(_.kind==="media"?(0,Ue.jsx)(cm,{at:E(x),url:I||void 0,alt:L?String(rc(r,L)??""):void 0,replace:()=>A(I,M=>i(x,M),x),remove:()=>i(x,""),describe:L?M=>i(L,M):void 0}):(0,Ue.jsx)(O$,{path:x,field:_,value:rc(r,x),change:M=>i(x,M)})),x&&(0,Ue.jsx)(Fae,{path:x,props:e}),_?.shared&&!_.shared.alone&&(0,Ue.jsx)(Bae,{shared:_.shared,children:e.renderShared?.(_.shared)}),!_&&O.map(([M,j])=>(0,Ue.jsx)(O$,{path:M,field:j,value:r[M],change:B=>i(M,B)},M)),N>0&&(0,Ue.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":h,onClick:()=>w(!h),children:h?(0,ro.__)("Hide other fields","spacepress-admin"):(0,ro.__)("All fields of this section","spacepress-admin")}),h&&R]})}var Ns,L$,ro,Ue,rc,j2,V$=p(()=>{"use strict";Ns=l(D(),1);D2();L$=l(Ce(),1),ro=l(ke(),1);Ge();Ts();F2();Is();Ue=l(k(),1),rc=(e,t)=>t.split(".").reduce((n,o)=>n?.[o],e),j2=(e,t)=>t.split(".").reduce((n,o)=>n?.kind==="list"?n.item:n?.fields?.[o],{kind:"object",fields:e})});function Uae(e){let{on:t,body:n}=oo(),o={...e,renderMedia:jae,renderShared:zae};return t?(0,Uo.jsx)(D$,{...o,body:n}):(0,Uo.jsx)(_w,{...o})}var Aw,z2,Mw,H$,B$,Uo,jae,zae,F$=p(()=>{"use strict";D2();Aw=l(kn(),1),z2=l(Jl(),1),Mw=l(ke(),1),H$=l(Ce(),1),B$=l(Ai(),1);Ht();xw();V$();Ts();Uo=l(k(),1),jae=({value:e,onSelect:t})=>(0,Uo.jsxs)(Uo.Fragment,{children:[e&&(0,Uo.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Uo.jsx)(Aw.MediaUploadCheck,{children:(0,Uo.jsx)(Aw.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,Uo.jsx)(Fn,{...dn("secondary","compact"),onClick:n,children:e?(0,Mw.__)("Replace image","spacepress-admin"):(0,Mw.__)("Choose image","spacepress-admin")})})})]}),zae=({id:e,name:t})=>e?(0,Uo.jsx)(r$,{id:e,name:t},e):null;(0,z2.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,H$.select)(B$.store).getCurrentPostType()==="sp_tsx_page"?(0,Mw.__)("Content","spacepress-admin"):e);(0,z2.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Uo.jsx)(Uae,{...t}))});function j$(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function Wae(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),j$(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),j$(r,i),o.append(i)}return o}function Ow(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function $$(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return Wae(e,n);if(!W$.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=Ow(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=$$(e,a);d&&r.append(d)}return r}function G$(e){return Array.from(e.attributes).filter(({name:t})=>$ae.test(t))}function z$(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:f}of G$(d))c==="class"?d.classList.forEach(u=>o.add(u)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,f);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function U2(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function U$(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function W2(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function Gae(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function qae(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,f){for(let u of Array.from(c.childNodes))if(u===r[0])f.append(s);else if(a.has(u)){let m=u,g=e.createElement(W$.has(m.localName)?m.localName:"div");for(let{name:h,value:w}of G$(m))g.setAttribute(h,w);f.append(g),d(m,g)}else if(!n){let m=$$(e,u);m&&f.append(m)}}return d(o.content,i),{root:i,page:s}}function Yae(e,t,n,o){let r=e.ownerDocument,i=qae(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),f=c.length===1?c[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):a.before(u),d.push(u);let m=U2(u,s),g=U2(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let S=v.dataset.spImageField;if(!S||!Object.hasOwn(o.fields,S))continue;let C=r.createElement("span");C.style.display="contents",v.replaceWith(C),h.push({target:C,field:S,kind:o.fields[S],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(C)}let w=new Set([s]);for(let v of d){w.add(v);for(let S of U2(v,s))w.add(S)}for(let v of w)if(!d.includes(v))for(let S of Array.from(v.children))w.has(S)||S.setAttribute("inert",""),S!==a&&S.setAttribute(S.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=Gae(e,b);function y(v,S,C){return U$(e,v,E=>{let T=r.createComment("");E.before(T),b.set(E,T),S===a?W2(E,a,null):W2(E,S.parentNode,S);let P=z$(E,C.slice(-1));return()=>{P(),b.delete(E),e.contains(E)&&W2(E,e,T),T.remove()}})}let _=[y(".is-root-container",a,g),y(".editor-visual-editor__post-title-wrapper",u,m)];return f&&_.push(U$(e,".editor-visual-editor__post-title-wrapper > h1",v=>z$(v,[f],!1))),o&&o.mount(h),()=>{_.forEach(v=>v()),x(),s.remove()}}function Xae(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function Jae(e){let t=[];for(let{sheet:n}of e.querySelectorAll(Zae))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Lw(e,t,n,o=!1,r){let i=$2(e,n);return i?.render(t,o,r),i?.dispose}function $2(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(x,y=!1,_){i=()=>{o?.();let v=x?Yae(e,x,y,_):void 0,S=Xae(n);o=()=>{S(),v?.()}},d()}let a=!1;function d(){r||a||(i?.(),i=void 0)}function c(){r--,d()}function f(x){a=x.type==="compositionstart",a||setTimeout(d)}n.addEventListener("compositionstart",f),n.addEventListener("compositionend",f);let u=n.createElement("style");u.textContent=Kae+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(u);let m,g=t.map(x=>{let y=n.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=Jae(n),c()},y.onerror=c,n.head.append(y),y}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",f),n.removeEventListener("compositionend",f),i=void 0,o?.(),u.remove(),m?.(),h&&e.classList.remove("spacepress-app");for(let x of g)x.onload=x.onerror=null,x.remove()}function b(x,y){return x===e&&y.length===t.length&&y.every((_,v)=>_===t[v])}return{matches:b,render:s,dispose:w}}function Dw(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var W$,$ae,Kae,Zae,Vw=p(()=>{"use strict";W$=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));$ae=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;Kae=`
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
`;Zae=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function q2(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function dm(e){return q2(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Qae(e){return q2(e)?dm({...dm(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function Y$({postType:e,postId:t,slot:n,interact:o}){let r=(0,jw.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:f,writable:u,loaded:m}=(0,jw.useSelect)(b=>{let x=b(Hw.store),y=x.getEntityRecord("postType",e,t),_=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&q2(y.meta)?y.meta:void 0,S=_&&Object.hasOwn(_,i)?_[i]:v?.[i],C=s==="media"&&typeof S=="number"&&S>0?x.getEntityRecord("postType","attachment",S):null;return{loaded:!!v,value:S,attachment:C,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?Qae(f):dm(c):dm(d),h=Ow(g.src),w=h&&(0,Fw.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!u||o?(0,G2.createPortal)(w,a):(0,Fw.jsx)(w2,{allowedTypes:["image"],render:({open:b})=>(0,G2.createPortal)((0,Fw.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,Bw.__)("Replace image","spacepress-admin"):(0,Bw.__)("Add image","spacepress-admin"),children:w||(0,Bw.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!Ow(x.url))return;let y=r.select(q$.store),_=r.select(Hw.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||_.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=_.getEntityRecordEdits("postType",e,t)?.meta,{width:S,height:C}=dm(x.media_details),E=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof S=="number"&&{width:S},...typeof C=="number"&&{height:C}};r.dispatch(Hw.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:E}})}})}var G2,jw,Hw,q$,Bw,Fw,K$=p(()=>{"use strict";G2=l(Se(),1),jw=l(Ce(),1),Hw=l(St(),1),q$=l(Ai(),1),Bw=l(ke(),1);hw();Vw();Fw=l(k(),1)});import{speak as Z$}from"@wordpress/a11y";function Y2(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function pm(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!Y2(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function ele({target:e,source:t,position:n,finish:o}){let r=(0,_r.useSelect)(Di.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,_r.useDispatch)(Di.store),{setIsInserterOpened:c}=(0,_r.useDispatch)(zw.store),f=(0,_r.useSelect)(w=>pm(w(Di.store),e,t,n),[e,t,n]);if(!f)return null;function u(){let w=pm(r,e,t,n);w&&(o(),t?(a([t],r.getBlockRootClientId(t),w.root,w.index),d(t),Z$((0,hn.__)("Block moved.","spacepress-admin"))):c({rootClientId:w.root,insertionIndex:w.index}))}let m=()=>void s(f.root,f.marker),g=()=>void i(),h={before:t?(0,hn.__)("Move before","spacepress-admin"):(0,hn.__)("Insert before","spacepress-admin"),inside:t?(0,hn.__)("Move inside","spacepress-admin"):(0,hn.__)("Insert inside","spacepress-admin"),after:t?(0,hn.__)("Move after","spacepress-admin"):(0,hn.__)("Insert after","spacepress-admin")};return(0,Cn.jsx)(Gr.MenuItem,{icon:{before:fr,inside:IR,after:yi}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:u,children:h[n]})}function X$({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,_r.useDispatch)(Di.store),i=(0,_r.useSelect)(d=>d(Di.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Jd.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Cn.jsxs)(Gr.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,hn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Cn.jsx)(Di.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function J$(){let[e,t]=(0,Jd.useState)(null),[n,o]=(0,Jd.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,_r.useDispatch)(Di.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,_r.useDispatch)(zw.store),d=(0,_r.useSelect)(x=>x(zw.store).isInserterOpened(),[]),{target:c,parent:f,children:u,canMove:m,validSource:g}=(0,_r.useSelect)(x=>{let y=x(Di.store),_=y.getSelectedBlockClientId(),v=C=>y.getBlockEditingMode(C)!=="disabled",S=_&&v(_)?_:null;return{target:S,parent:S&&y.getBlockParents(S,!0).find(v),children:S&&n&&!y.areInnerBlocksControlled(S)?y.getBlockOrder(S):null,canMove:n&&S&&Y2(y,S),validSource:!e||Y2(y,e)}},[e,n]);(0,Jd.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function w(){t(null),h()}function b(x){h(),r(x)}return(0,Cn.jsx)(Gr.DropdownMenu,{label:e?(0,hn.__)("Place block","spacepress-admin"):(0,hn.__)("Block placement","spacepress-admin"),text:e?(0,hn.__)("Place","spacepress-admin"):void 0,icon:Lx,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Cn.jsxs)(Cn.Fragment,{children:[c&&c!==e&&(0,Cn.jsxs)(Gr.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Cn.jsx)(ele,{target:c,source:e,position:x,finish:w},x)),!e&&m&&(0,Cn.jsx)(Gr.MenuItem,{icon:Lx,info:(0,hn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),Z$((0,hn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,hn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Cn.jsx)(Gr.MenuItem,{onClick:()=>{w(),r(e)},children:(0,hn.__)("Cancel move","spacepress-admin")}),(0,Cn.jsxs)(Gr.MenuGroup,{label:(0,hn.__)("Select","spacepress-admin"),children:[f&&(0,Cn.jsx)(X$,{id:f,choose:b}),u?.map((x,y)=>(0,Cn.jsx)(X$,{id:x,index:y,choose:b},x)),(0,Cn.jsx)(Gr.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,hn.__)("Open List View","spacepress-admin")})]})]})})}var Jd,Di,Gr,_r,zw,hn,Cn,K2=p(()=>{"use strict";Jd=l(D(),1),Di=l(kn(),1),Gr=l(st(),1),_r=l(Ce(),1),zw=l(Ai(),1),hn=l(ke(),1);Ge();Cn=l(k(),1)});var Vi=ut((sYe,Q$)=>{"use strict";Q$.exports=window.wp.blocks});function tle(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function eG({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Qd.useState)(null),[s,a]=(0,Qd.useState)(null),d=(0,ep.useSelect)(Uw.store),{selectBlock:c,duplicateBlocks:f,mergeBlocks:u}=(0,ep.useDispatch)(Uw.store),{setIsListViewOpened:m}=(0,ep.useDispatch)(X2.store),{order:g,current:h,multiple:w,canDuplicate:b,listOpen:x}=(0,ep.useSelect)(v=>{let S=v(Uw.store),C=S.getBlockOrder(),E=S.getSelectedBlockClientId(),P=[E&&S.getBlockHierarchyRootClientId(E),s,C[n??0],C[0]].find(R=>R!=null&&C.includes(R)),A=P&&S.getBlockName(P);return{order:C,current:P,multiple:S.hasMultiSelection(),canDuplicate:A&&S.getBlockEditingMode(P)==="default"&&(0,Ww.hasBlockSupport)(A,"multiple",!0)&&S.canInsertBlockType(A,""),listOpen:v(X2.store).isListViewOpened()}},[s,n]),y=(r??t)&&!w;if((0,Qd.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Qd.useLayoutEffect)(()=>{if(!y||!h)return;let v=e.ownerDocument,S=v.createElement("style"),C='[data-block="'+CSS.escape(h)+'"]';S.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${C}) > [data-block]:not(${C}) { display: none !important }
			.is-root-container > ${C} { margin-block: 0 !important }
		`,t&&(S.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${C} ),
				.is-root-container:has(> ${C}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${C} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${C}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${C} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(S),e.dataset.spFocus=t?"deck":"section";let E=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let P=T.key==="Backspace",A=P?-1:1;if(!d.getAdjacentBlockClientId(h,A))return;let R=tle(v,P);if(!R||R!==h&&d.getBlockRootClientId(R)!==h)return;let O=R!==h&&d.getAdjacentBlockClientId(R,A);if(O&&P)return;T.preventDefault();let N=d.getBlockName(R);O&&N&&d.canRemoveBlock(R)&&d.canRemoveBlock(O)&&(0,Ww.getBlockType)(N)?.merge&&u(R,O)};return e.addEventListener("keydown",E,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",E,!0),S.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,u]),!h||g.length<2&&!y&&!t)return null;let _=g.indexOf(h);return(0,Sr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:ER,label:t?(0,Hi.__)("Focus slide","spacepress-admin"):(0,Hi.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,Sr.jsxs)(Sr.Fragment,{children:[(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:El,label:t?(0,Hi.__)("Previous slide","spacepress-admin"):(0,Hi.__)("Previous section","spacepress-admin"),disabled:_===0,onClick:()=>void c(g[_-1],null)}),(0,Sr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Hi.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,Sr.jsxs)("span",{"aria-live":"polite",children:[_+1," / ",g.length]})}),(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Hu,label:t?(0,Hi.__)("Next slide","spacepress-admin"):(0,Hi.__)("Next section","spacepress-admin"),disabled:_===g.length-1,onClick:()=>void c(g[_+1],null)}),o&&b&&(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:ok,label:t?(0,Hi.__)("Duplicate slide","spacepress-admin"):(0,Hi.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([h])})]})]})}var Qd,Uw,Ww,ep,X2,Hi,Sr,tG=p(()=>{"use strict";Qd=l(D(),1),Uw=l(kn(),1),Ww=l(Vi(),1),ep=l(Ce(),1),X2=l(Ai(),1),Hi=l(ke(),1);Ge();Ht();Sr=l(k(),1)});var $w=ut((dYe,nG)=>{"use strict";nG.exports=window.wp.preferences});function Yw(e){return(0,qw.useSelect)(t=>!!t(Z2.store).get(np,e),[e])}function iG(e,t,n,o){let[r,i]=(0,As.useState)("design"),[s,a]=(0,As.useState)(!1);(0,As.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function f(m){m!=="interact"&&i(m),a(m==="interact")}(0,As.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,As.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=nle,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let u=Yw("markFields");return(0,As.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",u&&c==="content")},[e,o,u,c]),{mode:c,fixed:d,choose:f,exit:()=>a(!1)}}function sG({mode:e,choose:t}){let n={content:{icon:Ck,title:(0,Ms.__)("Content","spacepress-admin"),info:(0,Ms.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:ma,title:(0,Ms.__)("Design","spacepress-admin"),info:(0,Ms.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:md,title:(0,Ms.__)("Interact","spacepress-admin"),info:(0,Ms.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,tp.jsx)(Ba.DropdownMenu,{label:(0,Ms.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:Bo,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,tp.jsx)(Ba.MenuGroup,{children:["content","design","interact"].map(r=>(0,tp.jsx)(Ba.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function aG({body:e,exit:t}){return(0,As.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,tp.jsx)("div",{className:"spacepress-interact-exit",children:(0,tp.jsx)(Ba.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,Ms.__)("Back to editing","spacepress-admin")})})}var As,Ba,Ms,qw,Z2,tp,np,ic,oG,rG,Gw,nle,J2=p(()=>{"use strict";As=l(D(),1),Ba=l(st(),1),Ms=l(ke(),1);Ge();qw=l(Ce(),1),Z2=l($w(),1),tp=l(k(),1),np="spacepress-admin";(0,qw.dispatch)(Z2.store).setDefaults(np,{markFields:!0,pageStyles:!0});ic=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",oG="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",rG="[data-sp-shared][data-sp-shared]",Gw=":not(:focus-visible, :hover, [data-sp-revealed])",nle=`
	${ic} [data-sp-edit] { cursor: text }
	${ic} :is([data-sp-edit], [data-sp-edit-media], ${oG}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${ic} :is([data-sp-edit], [data-sp-edit-media])${Gw},
	body[data-sp-mark-fields] ${ic} ${oG}${Gw} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${ic} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Gw} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${ic} ${rG}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${ic} ${rG}${Gw} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function Q2(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function pG(e,t){return t.isValid&&Q2(e,t.clientId)&&(0,_o.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>pG(e,n))}function lG(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>Q2(e,i)))return{};let o=new Set(t.filter(i=>(0,_o.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,_o.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&pG(e,s)&&e.getBlockParents(i).every(a=>Q2(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function cG(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,_o.createBlock)(e,o)}function uG(e){let[t,n]=(0,sc.useState)(!1),[o]=(0,sc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,pn.jsxs)(pn.Fragment,{children:[(0,pn.jsx)(ot,{variant:"minimal",tone:"neutral",icon:ud,label:(0,Os.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,pn.jsx)(ole,{names:o,...e,close:()=>n(!1)})]}):null}function ole({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,sc.useState)(""),[s,a]=(0,sc.useState)(),d=(0,um.useSelect)(op.store),{insertBlocks:c}=(0,um.useDispatch)(op.store),f=(0,um.useSelect)(b=>lG(b(op.store),e),[e]),u=Object.entries(f).flatMap(([b,x])=>{let y=(0,_o.getBlockType)(b);if(!y)return[];let _=x&&(_o.getBlockLabel??_o.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,_].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:_,block:x}]:[]}),m=u.find(b=>b.name===s)??u[0],g=(0,sc.useMemo)(()=>m&&cG(m.name,m.block),[m?.name,m?.block]),h=(0,dG.useRefEffect)(b=>Dw(b,".block-editor-block-preview__content iframe",x=>Lw(x,t,n,!0)),[t,n]);function w(){let b=lG(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),_=cG(m.name,b[m.name]);o(),c([(0,_o.cloneSanitizedBlock)(_)],x,y,!0,null)}return(0,pn.jsx)(rp.Modal,{title:(0,Os.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,pn.jsxs)("div",{className:"spacepress-components",children:[(0,pn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,pn.jsx)(rp.SearchControl,{label:(0,Os.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,pn.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:b,title:x,label:y})=>(0,pn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,y&&y!==x&&(0,pn.jsx)("span",{children:y})]},b))})]}),g?(0,pn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,pn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,pn.jsx)(op.BlockPreview,{blocks:g},m.name)}),(0,pn.jsx)(rp.Button,{variant:"primary",onClick:w,children:(0,Os.sprintf)((0,Os.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,pn.jsx)("p",{role:"status",children:r?(0,Os.__)("No matching components.","spacepress-admin"):(0,Os.__)("No components can be inserted here.","spacepress-admin")})]})})}var sc,op,_o,dG,rp,um,Os,pn,fG=p(()=>{"use strict";sc=l(D(),1),op=l(kn(),1),_o=l(Vi(),1),dG=l(Ho(),1);Vw();rp=l(st(),1),um=l(Ce(),1),Os=l(ke(),1);Ge();Ht();pn=l(k(),1)});import{errorMessage as rle}from"@spacepress-admin/admin-toolkit";function gG({postId:e,postType:t}){let[n,o]=(0,ac.useState)(!1);return t!=="page"?null:(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)(ot,{variant:"minimal",tone:"neutral",icon:ps,label:(0,Rr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,bn.jsx)(ile,{postId:e,close:()=>o(!1)},e)]})}function ile({postId:e,close:t}){let[n,o]=(0,ac.useState)(""),[r,i]=(0,ac.useState)(""),[s,a]=(0,ac.useState)(!1),[d,c]=(0,ac.useState)(""),[f,u]=(0,ac.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,mG.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});u(g.edit)}catch(g){c(rle(g,(0,Rr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,bn.jsx)(Bi.Modal,{title:f?(0,Rr.__)("Draft created","spacepress-admin"):(0,Rr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)("p",{children:(0,Rr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,bn.jsx)(Bi.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Rr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,bn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,bn.jsx)("p",{children:(0,Rr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,bn.jsx)(Bi.Notice,{status:"error",isDismissible:!1,children:d}),(0,bn.jsx)(Bi.TextControl,{label:(0,Rr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,bn.jsx)(Bi.TextControl,{label:(0,Rr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Rr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,bn.jsx)(Bi.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Rr.__)("Create draft","spacepress-admin")})]})})}var ac,mG,Bi,Rr,bn,hG=p(()=>{"use strict";ac=l(D(),1),mG=l(Ir(),1),Bi=l(st(),1);Ge();Rr=l(ke(),1);Ht();bn=l(k(),1)});import{SiteIconBackButton as sle}from"@spacepress-admin/admin-toolkit";function tE(){if(jr()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Gl()??"/")}function xG({postType:e}){let t=Ud();return(0,bG.useSelect)(o=>!!o(Le).getDashboardContext().inplace,[])?(0,Kw.jsx)(gt,{icon:wi,label:(0,eE.__)("Back to page","spacepress-admin"),onClick:tE}):t?t.compact?(0,Kw.jsx)(gt,{icon:wi,label:(0,eE.__)("Go back","spacepress-admin"),onClick:()=>Kl("admin")}):null:(0,Kw.jsx)(sle,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!pw()})}var bG,eE,Kw,nE=p(()=>{"use strict";bG=l(Ce(),1),eE=l(ke(),1);Ge();Ss();sw();Qf();yo();Ni();Is();Kw=l(k(),1)});import{unlock as SG}from"@spacepress-admin/admin-toolkit";function CG(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function wG(e,t){return CG(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function EG(e,t,n){let o=(0,Fi.useSelect)(M=>M(Le).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,xn.useState)(null),[a,d]=(0,xn.useState)(null),c=Yw("pageStyles"),[f,u]=(0,xn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,Fi.useSelect)(M=>{let j=m&&M(RG.store).getEntityRecord("postType",e,t);return{status:j&&"status"in j?j.status:void 0,slug:j&&"slug"in j?j.slug:void 0}},[m,e,t]),w=m&&f?.postId===t&&f.postType===e?f:null,b=(0,xn.useMemo)(()=>w?.styles.length?w.styles:r?.styles??cle,[w,r]);(0,xn.useEffect)(()=>{if(!m)return;let M=new AbortController;return(0,vG.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:M.signal}).then(j=>{M.signal.aborted||u(j)}).catch(()=>{M.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>M.abort()},[t,e,m,g,h]);let x=(0,xn.useRef)(null),y=(0,Fi.useSelect)(M=>{if(r?.block==null||x.current===r)return null;let j=M(qr.store);return j.getCurrentPostType()!==e||String(j.getCurrentPostId())!==t?null:M(Xw.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:_}=(0,Fi.useDispatch)(Xw.store),v=(0,Fi.useSelect)(M=>{let j=M(Xw.store);return!n&&e==="sp_tsx_page"&&!j.hasSelectedBlock()?j.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:S}=(0,Fi.useDispatch)(ale),{on:C}=oo(),E=(0,xn.useRef)(null);(0,xn.useEffect)(()=>{!v||E.current===t||(E.current=t,_(v,null),!C&&window.matchMedia("(min-width: 782px)").matches&&S("core","edit-post/block"))},[v,t,_,S,C]);let[T,P]=(0,xn.useState)([]),A=(0,xn.useRef)(void 0);(0,xn.useLayoutEffect)(()=>{if(P([]),!i||!c||!w&&!r){A.current?.dispose(),A.current=void 0;return}A.current?.matches(i,b)||(A.current?.dispose(),A.current=$2(i,b)),A.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:P}:void 0)},[i,r,w,c,b]);let R=(0,xn.useRef)(null),O=(0,xn.useRef)(null),N=(0,ip.useRefEffect)(M=>()=>{A.current?.dispose(),A.current=void 0;let B=Array.from(M.querySelectorAll(".is-root-container > [data-block]")).findIndex(V=>V.matches(".is-selected, .has-child-selected"));O.current=B<0?null:B},[]),L=(0,ip.useRefEffect)(M=>{if(!(!w&&!r))return Dw(M,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',j=>{let B=c?Lw(j,w?.layout,b):void 0,V=O.current??r?.block??null;R.current=V;let F=V===null?void 0:wG(j,V);return()=>{F?.(),B?.()}})},[c,r,w,b]),I=(0,ip.useRefEffect)(M=>{let j=R.current;if(j!=null)return R.current=null,wG(M,j);if(r?.block==null||x.current===r)return;let B=()=>{x.current=r};return CG(M,()=>w&&y?M.querySelector('[data-block="'+y+'"]'):null,V=>{V.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),y&&_(y,null)},B)},[r,w,y,_]);return{page:r,site:w,pageStyles:b,images:T,body:i,setBody:s,deck:a===r,styleRef:N,focusRef:I,revisionsRef:L}}function TG({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=oo(),d=(0,ip.useViewportMatch)("medium"),c=(0,Fi.useSelect)(g=>SG(g(qr.store)).isRevisionsMode(),[]),f=Yw("pageStyles"),{toggle:u}=(0,Fi.useDispatch)(kG.store),m=!!t?.layout||n.length>0;return(0,Lt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Fa.__)("Page editing","spacepress-admin"),children:[e?(0,Lt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:wi,label:(0,Fa.__)("Back to page","spacepress-admin"),onClick:tE}):s,a.available&&!c&&(d?(0,Lt.jsx)(_G.Button,{size:"compact",onClick:a.showStudio,children:(0,Fa.__)("Close editing tools","spacepress-admin")}):(0,Lt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Tl,label:(0,Fa.__)("Close editing tools","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Lt.jsx)(sG,{...i}),!d&&!c&&(0,Lt.jsxs)(Lt.Fragment,{children:[(0,Lt.jsx)(qr.EditorHistoryUndo,{size:"compact"}),(0,Lt.jsx)(qr.EditorHistoryRedo,{size:"compact"})]}),(0,Lt.jsxs)(lle,{children:[i.mode==="content"&&(0,Lt.jsx)(yG,{scope:np,name:"markFields",label:(0,Fa.__)("Mark editable text","spacepress-admin")}),m&&(0,Lt.jsx)(yG,{scope:np,name:"pageStyles",label:(0,Fa.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Lt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:wd,label:(0,Fa.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(np,"pageStyles")}),e&&o&&!i.fixed&&(0,Lt.jsx)(eG,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Lt.jsxs)(Lt.Fragment,{children:[o&&(0,Lt.jsx)(uG,{layout:t?.layout,styles:n}),(0,Lt.jsx)(J$,{})]}),t?.canCopyPage&&(0,Lt.jsx)(gG,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Lt.jsx)(n$,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Lt.jsx)(qr.PostLastRevision,{})]})}var xn,vG,_G,qr,Xw,Fi,RG,ip,Fa,kG,Lt,ale,yG,lle,cle,PG=p(()=>{"use strict";xn=l(D(),1),vG=l(Ir(),1);Vw();K2();tG();J2();fG();xw();hG();nE();Ts();_G=l(st(),1);Ht();Ge();qr=l(Ai(),1),Xw=l(kn(),1),Fi=l(Ce(),1),RG=l(St(),1),ip=l(Ho(),1),Fa=l(ke(),1),kG=l($w(),1);yo();Lt=l(k(),1),{interfaceStore:ale,MoreMenuPreferenceItem:yG,ViewMoreMenuGroup:lle}=SG(qr.privateApis);cle=[]});import{useNavigate as dle}from"@wordpress/route";import{errorMessage as ple}from"@spacepress-admin/admin-toolkit";function MG({close:e}){let t=(0,sp.useRegistry)(),n=dle(),{clearEntityRecordEdits:o}=(0,sp.useDispatch)(Qw.store),r=(0,sp.useSelect)(h=>h(Qw.store).__experimentalGetDirtyEntityRecords(),[]),i=r.flatMap(({kind:h,name:w,key:b,title:x})=>h==="postType"&&b!==void 0&&Object.hasOwn(IG,w)?[{name:w,key:b,title:x||(0,kr.__)("(no title)","spacepress-admin")}]:[]),s=r.length-i.length,[a,d]=(0,Zw.useState)(""),[c,f]=(0,Zw.useState)(!1),[u,m]=(0,Zw.useState)("");async function g(){if(!(c||!i.length)){f(!0),m("");try{let h=t.select(Qw.store),{id:w}=await(0,Jw.default)({path:NG,method:"POST",data:{title:a.trim()}});for(let{name:b,key:x}of i){let y=h.getEntityRecordNonTransientEdits("postType",b,x),{content:_}=y,v=typeof _=="function"?{...y,content:_(h.getEditedEntityRecord("postType",b,x))}:y;await(0,Jw.default)({path:`/wp/v2/${IG[b]}/${x}`,method:"POST",data:{...v,sp_review:w}})}await(0,Jw.default)({path:`${NG}/${w}/seal`,method:"POST",data:{count:i.length}}),t.batch(()=>{for(let{name:b,key:x}of i)Ur.delete(b+"/"+x),o("postType",b,x)}),e(),await new Promise(b=>setTimeout(b)),await n({to:"/reviews/"+w})}catch(h){m(ple(h,(0,kr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,Yr.jsx)(ja.Modal,{title:(0,kr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{c||e()},isDismissible:!c,children:(0,Yr.jsxs)("form",{className:"spacepress-share-review",onSubmit:h=>{h.preventDefault(),g()},children:[(0,Yr.jsx)("p",{children:(0,kr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,Yr.jsx)("ul",{children:i.map(h=>(0,Yr.jsx)("li",{children:h.title},h.name+h.key))}),s>0&&(0,Yr.jsx)("p",{children:(0,kr.sprintf)((0,kr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",s,"spacepress-admin"),s)}),u&&(0,Yr.jsx)(ja.Notice,{status:"error",isDismissible:!1,children:u}),(0,Yr.jsx)(ja.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,kr.__)("Name","spacepress-admin"),value:a,onChange:d,placeholder:(0,kr.__)("June programme","spacepress-admin"),disabled:c}),(0,Yr.jsx)(ja.Button,{type:"submit",variant:"primary",isBusy:c,disabled:c||!i.length,children:(0,kr.__)("Share","spacepress-admin")})]})})}var Zw,Jw,ja,Qw,sp,kr,Yr,IG,NG,AG=p(()=>{"use strict";Zw=l(D(),1),Jw=l(Ir(),1),ja=l(st(),1),Qw=l(St(),1),sp=l(Ce(),1),kr=l(ke(),1);Ni();Yr=l(k(),1),IG={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},NG="/spacepress-admin/v1/reviews"});import{unlock as ule}from"@spacepress-admin/admin-toolkit";function HG(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function OG(e){let t=String(e.id);return{key:Ii("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,DG.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,VG.__)("(no title)","spacepress-admin"),path:HG(e.link,e.status),saved:e.modified_gmt??""}}function BG({postType:e,postId:t},n,o){let r=n&&lc(e),i=(0,ap.useRegistry)(),[s,a]=(0,Wo.useState)(1),[d,c]=(0,Wo.useState)(""),f=Ii(e,t),{records:u,more:m,loading:g}=(0,ap.useSelect)(E=>{let T=[];if(!r)return{records:T,more:!1,loading:!1};let P=E(fm.store),A=I=>["postType","page",I],R=oE,O=!1;for(let I=1;I<=s;I++)R={...oE,page:I,...d&&{search:d}},T.push(...P.getEntityRecords(...A(R))??[]),O||=!P.hasFinishedResolution("getEntityRecords",A(R));let N=new Set(T.map(({id:I})=>I));for(let I of[f,...o]){let M=I.startsWith("page/")?Number(I.slice(5)):0,j=M&&!N.has(M)&&P.getEntityRecord("postType","page",M);j&&T.push(j)}let L=ule(P).getEntityRecordsPermissions("postType","page",T.map(({id:I})=>I));return{records:T.filter((I,M)=>L[M]?.update),more:(P.getEntityRecordsTotalPages(...A(R))??1)>s,loading:O}},[r,s,d,f,o]),[{react:h,unused:w},b]=(0,Wo.useState)({react:[],unused:[]}),[x,y]=(0,Wo.useState)(0);(0,Wo.useEffect)(()=>{if(!r)return;let E=new AbortController;return(0,rE.default)({path:"/spacepress-admin/v1/pages",signal:E.signal}).then(({react:T,unused:P})=>b({react:T,unused:P}),()=>{}),()=>E.abort()},[r,x]);let _=(0,ap.useSelect)(E=>{let T=lc(e)&&E(fm.store).getEntityRecord("postType",e,t);return T&&"modified_gmt"in T?String(T.modified_gmt):""},[e,t]),v=(0,Wo.useMemo)(()=>{let E=[];for(let T of u)w.includes(T.id)||E.push(OG(T));for(let{path:T,title:P,id:A,link:R}of h)E.push({key:A===null?"route:"+T:Ii(ev,A),postType:ev,id:A===null?null:String(A),title:P,link:R,path:HG(R,"publish"),status:"publish",saved:""});return E.map(T=>T.key===f&&_?{...T,saved:_}:T).sort(mle)},[u,h,w,f,_]),S=(0,Wo.useCallback)(async E=>{if(E.id!==null)return{postType:E.postType,postId:E.id};let T=h.find(({link:A})=>A===E.link)?.path,P=await(0,rE.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:T}});return y(A=>A+1),{postType:P.postType,postId:String(P.id)}},[h]),C=(0,Wo.useCallback)(async E=>{let T=O=>O.path!==null&&mm(O.path)===mm(E),P=v.find(T),A=E.split("/").filter(Boolean).pop();return P||!A?P:(await i.resolveSelect(fm.store).getEntityRecords("postType","page",{...oE,slug:A}))?.map(OG).find(T)},[v,i]);return{pages:v,resolve:S,find:C,loading:g,more:m,loadMore:()=>a(E=>E+1),search:(0,LG.useDebounce)(E=>{c(E),a(1)},250)}}function FG(){let e=(0,ap.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(fm.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?Ii(ev,s):Ii(r,i))}return Array.from(n).sort().join("|")},[]);return(0,Wo.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var Wo,rE,fm,ap,LG,DG,VG,ev,lc,fle,oE,mm,mle,tv=p(()=>{"use strict";Wo=l(D(),1),rE=l(Ir(),1),fm=l(St(),1),ap=l(Ce(),1),LG=l(Ho(),1),DG=l(Jy(),1),VG=l(ke(),1);Ni();ev="sp_tsx_page",lc=e=>e==="page"||e===ev,fle=50,oE={per_page:fle,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};mm=e=>e.replace(/\/*$/,"/"),mle=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as gle}from"@wordpress/route";import{errorMessage as hle,useRouter as ble}from"@spacepress-admin/admin-toolkit";function xle(e,t,n){let o=(0,cc.useRegistry)(),r=(0,Kr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,Kr.useEffect)(()=>{if(!e)return;let i=o.select(gm.store),s=(c,f)=>Object.keys({...c,...f}).every(u=>c[u]===f[u]||typeof c[u]=="function"&&typeof f[u]=="string"),a=({name:c,id:f})=>{let{selection:u,...m}=i.getEntityRecordEdits("postType",c,f)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,f)}};for(let c of Ur.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:f,key:u}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||u===void 0||$G(f)||Ur.has(f+"/"+u))continue;let m={name:f,id:u},g=a(m);Ur.set(f+"/"+u,{record:m,...g,base:jG(g.saved)})}for(let c of Ur.values()){let{edits:f,saved:u}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=jG(m.saved)),!(s(f,m.edits)||u!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,gm.store)},[e,o])}function GG(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&lc(i),d=FG(),c=BG(e,a,d),{pages:f,resolve:u}=c,[m,g]=(0,Kr.useState)(null),h=(0,cc.useRegistry)(),w=ble(),b=gle(),{createErrorNotice:x,createInfoNotice:y}=(0,cc.useDispatch)(WG.store),_=Ii(i,s),v=(0,Kr.useCallback)(async P=>{let A=r(P.postType,P.postId);vW(w.state.location.pathname,w.buildLocation({to:A}).pathname),await b({to:A,viewTransition:!1})},[r,b,w]),S=(0,Kr.useCallback)(async P=>{if(P.key!==_){g(P.key);try{await v(await u(P))}catch(A){x(hle(A,(0,hm.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[_,v,u,x]),C=(0,Kr.useCallback)(()=>{let P=h.select(gm.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return EW(_,P);let A=h.select(UG.store);TW(_,t,P,R=>{let O=A.getBlockAttributes(R)?.url;return typeof O=="string"?O:void 0})},[t,_,i,s,n,h]);(0,Kr.useEffect)(()=>a?uw(C):void 0,[a,C]);let E=({name:P,id:A})=>{if(P!=="sp_tsx_text")return lc(P)?{postType:P,postId:String(A)}:null;let R=window.spComponentText?.page?.(Number(A));return R?{postType:"sp_tsx_page",postId:String(R)}:null},T=(0,cc.useSelect)(P=>{let A=a&&P(gm.store).getEntityRecord("postType",i,s);return A&&typeof A=="object"&&"tsxShared"in A&&Array.isArray(A.tsxShared)?A.tsxShared:void 0},[a,i,s]);return xle(a,P=>{if(P.name==="sp_tsx_text"&&T?.some(({id:R})=>R===Number(P.id)))return!0;let A=E(P);return!A||Ii(A.postType,A.postId)===_},P=>{let A=E(P);if(!A)return;let R=f.find(O=>O.key===Ii(A.postType,A.postId))?.title;v(A).then(()=>{R&&y((0,hm.sprintf)((0,hm.__)("Showing the change on %s","spacepress-admin"),R),{type:"snackbar",id:"sp-undo-page"})})}),{...c,enabled:a,unsaved:d,key:_,opening:m,open:S,capture:C}}var Kr,zG,UG,gm,cc,hm,WG,jG,$G,qG=p(()=>{"use strict";Kr=l(D(),1),zG=l(Ir(),1),UG=l(kn(),1),gm=l(St(),1),cc=l(Ce(),1),hm=l(ke(),1),WG=l(xr(),1);tv();Ni();jG=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0,$G=e=>{let t=window._wpCollaborationDisabledPostTypes;return!!window.__experimentalEnableRealTimeCollaboration&&!(Array.isArray(t)&&t.includes(e))};zG.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!$G("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&Ur.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function ZG(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(XG);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(nv)&&xm(o))?n:[]}function iE(e,t){let n=ZG(e);if(n.length)return n.flatMap((r,i)=>iE(r,`${t}.${i}`));let o=Cr((xm(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function JG(e){for(;e?.children.length===1&&!e.children[0].matches(nv);)e=e.children[0];let t=Array.from(e?.children??[]).filter(XG),n=t.filter(xm);return e&&ZG(e).length?iE(e,"drawn"):(n.length?n:t).flatMap((o,r)=>iE(o,"drawn"+r))}function vle(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&sE(o))?n:[]}function aE(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([u,m])=>wle.test(u)&&typeof m=="string"&&Cr(m))?.[1],s=u=>[{key:o,clientId:o,name:u}];if(i)return s(Cr(i));let a=vle(e);if(a.length)return a.flatMap(u=>aE(u,t));let d=Cr(sE(e)?.attributes.content)||QG(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),f=c&&xm(c);return s(Cr(f?.textContent)||Cr(n.alt)||ji(r,!0))}var YG,bm,yle,ji,Cr,nv,wle,xm,KG,XG,sE,QG,ym=p(()=>{"use strict";YG=l(Vi(),1),bm=l(ke(),1),yle={"core/paragraph":()=>(0,bm.__)("Text","spacepress-admin"),"core/image":()=>(0,bm.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,bm.__)("Buttons","spacepress-admin")},ji=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,bm.__)("Section","spacepress-admin"):yle[e]?.()??(0,YG.getBlockType)(e)?.title??e,Cr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},nv="h1, h2, h3, h4",wle=/^(title|heading|headline|name)$/i,xm=e=>e.matches(nv)?e:e.querySelector(nv),KG=e=>{let t=xm(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=Cr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},XG=e=>e.getBoundingClientRect().height>0;sE=e=>e.name==="core/heading"&&Cr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??sE(n),void 0),QG=e=>Cr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||QG(n),"")});function nq(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function ov(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?Ls(".studio-inspector",o):[];return i.push(...[...Ls(".studio-zoom",o),...Ls(_le)].filter(s=>s.left<t.right+lp&&s.right>t.left-lp)),{top:Math.max(r.top,...Ls(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+lp,bottom:Math.min(r.bottom,nq(),...i.map(({top:s})=>s))-lp,left:Math.max(r.left,...(n?[]:Ls(".studio-outline",o)).map(({right:s})=>s))+lp,right:Math.min(r.right,...(n?[]:Ls(".studio-inspector",o)).map(({left:s})=>s))-lp}}function lE(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function oq({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,tq.useSelect)(f=>f(eq.store).getSelectedBlockClientId(),[]),s=(0,Xr.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,Xr.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,follow:0,quiet:0,timer:0}),d=(0,Xr.useCallback)(()=>{let f=a.current,{clientId:u,narrow:m}=s.current,g=n?.ownerDocument.defaultView?.frameElement,h=u&&n?.querySelector(`[data-block="${u}"]`),w=h&&(h.querySelector("[data-studio-chosen]")??h);if(!n||!t||!g||!w||f.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let b=g.getBoundingClientRect(),x=b.width/(g.offsetWidth||1),y=({left:M,right:j,top:B,bottom:V})=>({left:b.left+M*x,right:b.left+j*x,top:b.top+B*x,bottom:b.top+V*x}),_=y(w.getBoundingClientRect()),v=Sle(n,h),{x:S,y:C}=f.point,E=v?y(v):f.mode==="pointer"?y({left:S-2,right:S+2,top:C-12,bottom:C+12}):null,T=Ls(".studio-block-tools",t),P={left:Math.min(_.left,...T.map(({left:M})=>M)),right:_.right,top:Math.min(_.top,...T.filter(({bottom:M})=>M<=_.top+2).map(({top:M})=>M)),bottom:_.bottom},A=ov(t,P,m);if(A.bottom-A.top<24)return;let R=f.mode==="pointer"&&E?lE(E.top,E.bottom,A.top,A.bottom,[E.top,E.bottom]):lE(P.top,P.bottom,A.top,A.bottom,E?[E.top,E.bottom]:[P.top,P.top+A.bottom-A.top]),O=P.right-P.left>A.right-A.left?_:P,N=f.mode==="pointer"&&E?E:O,L=lE(N.left,N.right,A.left,A.right,E?[E.left,E.right]:[N.left,N.left+A.right-A.left]);if(L>1&&s.current.makeRoom()&&(L=0),Math.abs(R)<1&&Math.abs(L)<1)return;let I=f.mode==="caret"||m||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:R,left:L,behavior:I?"instant":"smooth"})},[n,t]),c=(0,Xr.useCallback)((f,u)=>{let m=a.current;performance.now()<m.quiet||(m.mode=f,clearTimeout(m.timer),m.timer=window.setTimeout(d,u))},[d]);return(0,Xr.useEffect)(()=>{let f=a.current;f.follow=performance.now()+1500,!(!e||!i||f.down||performance.now()-f.pressed<cp)&&c("block",cp)},[e,i,c]),(0,Xr.useEffect)(()=>{if(!e||!n||!t)return;let f=n.ownerDocument,u=a.current,m=y=>{Object.assign(u,{down:!0,pressed:performance.now(),point:{x:y.clientX,y:y.clientY},follow:0}),clearTimeout(u.timer)},g=()=>{u.down&&(u.down=!1,c("pointer",cp))},h=()=>{u.follow=performance.now()+1500,u.pressed=-1/0},w=()=>{u.down||performance.now()>u.follow||performance.now()-u.pressed<cp||c("caret",0)},b=()=>{h(),w()},x=()=>{u.follow=0,clearTimeout(u.timer)};f.addEventListener("pointerdown",m,!0);for(let y of[f,window])y.addEventListener("pointerup",g,!0),y.addEventListener("pointercancel",g,!0);return f.addEventListener("keydown",h,!0),f.addEventListener("input",b,!0),f.addEventListener("selectionchange",w),f.addEventListener("wheel",x,{passive:!0}),t.addEventListener("wheel",x,{passive:!0}),()=>{clearTimeout(u.timer),f.removeEventListener("pointerdown",m,!0);for(let y of[f,window])y.removeEventListener("pointerup",g,!0),y.removeEventListener("pointercancel",g,!0);f.removeEventListener("keydown",h,!0),f.removeEventListener("input",b,!0),f.removeEventListener("selectionchange",w),f.removeEventListener("wheel",x),t.removeEventListener("wheel",x)}},[e,n,t,c]),(0,Xr.useEffect)(()=>{let f=t?.parentElement;if(!e||!t||!f)return;let u=document.documentElement,m=a.current,g=()=>{let{narrow:_}=s.current,v=_?Ls(".studio-inspector",f)[0]:void 0,S=Ls(".studio-zoom",f)[0],C=Math.max(0,window.innerHeight-nq());if(f.toggleAttribute("data-keyboard",C>80),u.style.setProperty("--studio-keyboard",C+"px"),u.style.setProperty("--studio-below",Math.round(C+(v?.height??(_&&S?S.height+10:0)))+"px"),m.down)return;let E=performance.now()-m.pressed<2*cp,T=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(E&&!_?"pointer":T&&!E?"caret":"block",E?cp:30)},h=new ResizeObserver(g),w=()=>{h.disconnect();for(let _ of f.querySelectorAll(":scope > .studio-inspector, :scope > .studio-zoom, :scope > .studio-header"))h.observe(_)},b=new MutationObserver(w);b.observe(f,{childList:!0}),w();let x=document.querySelector(".spacepress-admin-notices__snackbar"),y=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&g()});return x&&y.observe(x,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",g),window.visualViewport?.addEventListener("scroll",g),()=>{h.disconnect(),b.disconnect(),y.disconnect(),window.visualViewport?.removeEventListener("resize",g),window.visualViewport?.removeEventListener("scroll",g),u.style.removeProperty("--studio-keyboard"),u.style.removeProperty("--studio-below")}},[e,t,n,c]),(0,Xr.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[])}function Sle(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var Xr,eq,tq,lp,cp,_le,Ls,cE=p(()=>{"use strict";Xr=l(D(),1),eq=l(kn(),1),tq=l(Ce(),1),lp=8,cp=340,_le=".spacepress-admin-notices__snackbar .components-snackbar",Ls=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as dE}from"@wordpress/a11y";function rq(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let f=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return f?.width&&f.height?f:null},a=[],d=c=>{let f=e.getBlockOrder(c),u=e.getBlockListSettings(c)?.orientation==="horizontal",m=f.indexOf(n);if(c&&!f.length){let g=s(c),h=g&&pm(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}f.forEach((g,h)=>{let w=s(g),b=x=>{if(!w)return;let y=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),_=y?null:pm(e,g,n,x);if(!y&&!_)return;let v=x==="after";a.push({to:_,beside:g,position:x,line:u?{x:v?w.right+4:w.left-4,y:w.top,width:0,height:w.height}:{x:w.left,y:Math.max(2,v?w.bottom+6:w.top-6),width:w.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===f.length-1&&h!==m&&b("after")})};return d(""),a}function Rle(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function kle(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function sq({body:e,index:t,clientId:n,label:o}){let r=(0,rv.useSelect)(uE.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,rv.useDispatch)(uE.store),[c,f]=(0,Er.useState)(null),[u,m]=(0,Er.useState)(null),g=(0,Er.useRef)(null),h=(0,Er.useRef)(null),w=(0,Er.useRef)(null),b=(0,Er.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,y=R=>{b.current=R,m(R)},_=R=>{let O=R?b.current?.to:null;w.current=null,s(),f(null),y(null),O&&(a([n],r.getBlockRootClientId(n)??"",O.root,O.index),d(n,null),dE((0,Zr.__)("Block moved.","spacepress-admin")))},v=(0,Er.useRef)(_);v.current=_,(0,Er.useEffect)(()=>{if(!c)return;let R=document.querySelector(".studio");R?.setAttribute("data-dragging",c);let O=L=>{L.key==="Escape"&&(L.preventDefault(),L.stopImmediatePropagation(),v.current(!1),dE((0,Zr.__)("The block stays where it was.","spacepress-admin")))},N=e.ownerDocument;return window.addEventListener("keydown",O,!0),N.addEventListener("keydown",O,!0),()=>{R?.removeAttribute("data-dragging"),window.removeEventListener("keydown",O,!0),N.removeEventListener("keydown",O,!0)}},[c,e]),(0,Er.useEffect)(()=>{let R=document.querySelector(".studio-stage");if(c!=="pointer"||!R||!x)return;let O=!!R.closest("[data-narrow]"),N=[],L=-1/0,I=requestAnimationFrame(function M(j){let B=w.current;if(!B)return;let V=x.getBoundingClientRect(),F=V.width/(x.offsetWidth||1);j-L>300&&(N=rq(r,e,n),L=j);let G=(B.y-V.top)/F,W=kle(Rle(r,e,n,G)?N.filter(({to:J})=>J):N,(B.x-V.left)/F,G);if((W?.beside!==b.current?.beside||W?.position!==b.current?.position||W?.line.y!==b.current?.line.y||W?.line.x!==b.current?.line.x)&&y(W),g.current){let{offsetWidth:J,offsetHeight:he}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-J-28))}px, ${Math.min(B.y,window.innerHeight-he-28)}px)`}let{top:Y,bottom:z}=ov(R,{left:B.x,right:B.x},O),U=Math.min(90,(z-Y)/6),K=B.y<Y+U?B.y-Y-U:B.y>z-U?B.y-z+U:0;K&&R.scrollBy(0,Math.max(-14,Math.min(14,K/4))),I=requestAnimationFrame(M)});return()=>cancelAnimationFrame(I)},[c,e,r,n,x]);function S(R){if(R.button!==0||!R.isPrimary)return;R.currentTarget.setPointerCapture(R.pointerId);let O={x:R.clientX,y:R.clientY};w.current={id:R.pointerId,...O,from:O}}function C(R){let O=w.current;O?.id===R.pointerId&&(Object.assign(O,{x:R.clientX,y:R.clientY}),!(c||Math.hypot(O.x-O.from.x,O.y-O.from.y)<4)&&(f("pointer"),i([n])))}function E(R,O){w.current?.id===R.pointerId&&(c?_(O):w.current=null)}function T(R){if(c==="pointer")return;let O={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[R.key];if(R.key==="Enter"||R.key===" "){if(R.preventDefault(),c)return _(!0)}else if(!O||!c)return;R.preventDefault(),R.stopPropagation();let N=rq(r,e,n),L=b.current?N.findIndex(({beside:M,position:j})=>M===b.current.beside&&j===b.current.position):N.findIndex(({to:M})=>!M),I=N[Math.min(N.length-1,Math.max(0,L+(O??0)))];I&&(f("keys"),y(I),A(I),dE(I.to?P(I):(0,Zr.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function P({beside:R,position:O}){let N=e.querySelector(`[data-block="${R}"]`),L=N&&KG(N)||ji(r.getBlockName(R),!r.getBlockRootClientId(R));return(0,Zr.sprintf)({before:(0,Zr.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,Zr.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,Zr.__)("After \u201C%s\u201D","spacepress-admin")}[O],L)}function A({line:R}){let O=document.querySelector(".studio-stage");if(!O||!x)return;let N=x.getBoundingClientRect(),L=N.width/(x.offsetWidth||1),{top:I,bottom:M}=ov(O,{left:N.left,right:N.right},!!O.closest("[data-narrow]")),j=N.top+R.y*L;(j<I+20||j>M-20)&&O.scrollBy({top:j-(I+M)/2,behavior:"instant"})}return(0,zi.jsxs)(zi.Fragment,{children:[(0,zi.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,Zr.__)("Drag to move","spacepress-admin"),"aria-description":(0,Zr.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:S,onPointerMove:C,onPointerUp:R=>E(R,!0),onPointerCancel:R=>E(R,!1),onKeyDown:T,onBlur:()=>{c==="keys"&&_(!1)},children:(0,zi.jsx)(iq.Icon,{icon:bR,size:16})}),c==="pointer"&&(0,pE.createPortal)((0,zi.jsxs)("div",{ref:g,className:"studio-chip",children:[o,u?.to&&(0,zi.jsx)("small",{children:P(u)})]}),document.querySelector(".studio")??document.body),c&&u?.to&&(0,pE.createPortal)((0,zi.jsx)("div",{className:"studio-drop","data-upright":u.line.height>0||void 0,style:fE(t,u.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Er,pE,uE,iq,rv,Zr,zi,fE,aq=p(()=>{"use strict";Er=l(D(),1),pE=l(Pr(),1),uE=l(kn(),1),iq=l(st(),1),rv=l(Ce(),1),Zr=l(ke(),1);Ge();K2();ym();cE();zi=l(k(),1),fE=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Ele(e,t,n){let[o,r]=(0,iv.useState)(null),i=(0,dp.useSelect)(s=>t?s(wm.store).getBlocks():null,[t]);return(0,iv.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:f,top:u,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===f&&h.y===u&&h.width===m&&h.height===g?h:{x:f,y:u,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Tle(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Ple({body:e,clientId:t,close:n}){let o=(0,dp.useSelect)(wm.store),{insertBlock:r}=(0,dp.useDispatch)(wm.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,Ds.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let f=window.spContentBlocks?.[c],u=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,Ds.createBlock)("core/buttons",{},[(0,Ds.createBlock)("core/button")]):c==="core/group"?(0,Ds.createBlock)(c,{layout:{type:"default"}},[(0,Ds.createBlock)("core/heading"),(0,Ds.createBlock)("core/paragraph")]):(0,Ds.createBlock)(c,f&&window.spInline?.empty({...f,kind:"object"}));r(u,o.getBlockIndex(t)+1,i,!0,0),Tle(e,u.innerBlocks[0]?.clientId??u.clientId)}return(0,$o.jsxs)(Tr.NavigableMenu,{role:"menu","aria-label":(0,Ui.__)("Add below","spacepress-admin"),children:[(0,$o.jsx)(Tr.MenuGroup,{children:Cle.filter(({name:c,top:f})=>s(c)&&(!f||!i)).map(({name:c,label:f,icon:u})=>(0,$o.jsx)(Tr.MenuItem,{icon:u,iconPosition:"left",onClick:()=>d(c),children:f()},c))}),a.length>0&&(0,$o.jsx)(Tr.MenuGroup,{label:(0,Ui.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,$o.jsx)(Tr.MenuItem,{onClick:()=>d(c),children:ji(c)},c))})]})}function lq({body:e,index:t,height:n}){let{clientId:o,root:r,name:i,movable:s,addable:a}=(0,dp.useSelect)(f=>{let u=f(wm.store),m=u.getSelectedBlockClientId(),g=!!m&&u.getBlockEditingMode(m)==="default",h=m?u.getBlockRootClientId(m):null;return{clientId:m,root:h,name:m?u.getBlockName(m):null,movable:g&&u.canMoveBlock(m),addable:g&&u.hasInserterItems(h??void 0)}},[]),d=Ele(e,o,n);if(!o||!d||!s&&!a)return null;let c=ji(i,r==="");return(0,$o.jsxs)("div",{role:"toolbar","aria-label":c,className:"studio-block-tools",style:fE(t,d),children:[a&&(0,$o.jsx)(Tr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:u})=>(0,$o.jsx)("button",{type:"button","aria-label":(0,Ui.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:u,children:(0,$o.jsx)(Tr.Icon,{icon:Pl,size:16})}),renderContent:({onClose:f})=>(0,$o.jsx)(Ple,{body:e,clientId:o,close:f})}),s&&(0,$o.jsx)(sq,{body:e,index:t,clientId:o,label:c},o)]})}var iv,wm,Ds,Tr,dp,Ui,$o,Cle,cq=p(()=>{"use strict";iv=l(D(),1),wm=l(kn(),1),Ds=l(Vi(),1),Tr=l(st(),1),dp=l(Ce(),1),Ui=l(ke(),1);Ge();aq();ym();Is();$o=l(k(),1),Cle=[{name:"core/heading",label:()=>(0,Ui.__)("Heading","spacepress-admin"),icon:N$,top:!1},{name:"core/paragraph",label:()=>(0,Ui.__)("Text","spacepress-admin"),icon:M$,top:!1},{name:"core/button",label:()=>(0,Ui.__)("Button","spacepress-admin"),icon:YS,top:!1},{name:"core/image",label:()=>(0,Ui.__)("Picture","spacepress-admin"),icon:fs,top:!1},{name:"core/group",label:()=>(0,Ui.__)("Section","spacepress-admin"),icon:bk,top:!0},{name:"core/icon",label:()=>(0,Ui.__)("Icon","spacepress-admin"),icon:yd,top:!1}]});function sv(){return(0,pq.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,dq.__)("Unsaved changes","spacepress-admin")})}function Ile(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function av({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,uq.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:Ile(e,t)},onLoad:i=>n?.(i.currentTarget)})}var dq,pq,uq,lv=p(()=>{"use strict";dq=l(ke(),1),pq=l(k(),1),uq=l(D(),1)});function Ale(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(Mle,(c,f)=>Number(f)*cv/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function Ole(e){let t=e.contentDocument?.documentElement;if(!t)return cv;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(Nle,Math.max(120,Math.ceil(o)))}function mE(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,Ale(n,i),t(Ole(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,f=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},u=new MutationObserver(f);u.observe(n.body,{childList:!0,subtree:!0}),f();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),u.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function fq(e,t,n,o){let[r,i]=(0,vm.useState)(null),[s,a]=(0,vm.useState)(null);return(0,vm.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,f=c.createElement("style");f.dataset.studio="",f.textContent=Lle,c.head.append(f);let u=mE(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(w),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),w=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(w),u(),f.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var vm,cv,Nle,Mle,za,Lle,gE=p(()=>{"use strict";vm=l(D(),1),cv=640,Nle=2e4,Mle=/(-?\d*\.?\d+)[sld]?vh\b/g;za="var(--studio-line, 1.5px)",Lle=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${za} solid var(--studio-blue) !important; outline-offset: calc(${za} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${za} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${za} * 2);
	}
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${za} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${za} * 2) !important;
	}
	/* The page looks as visitors see it. What can be changed shows under the pointer. */
	.is-root-container :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]):not(:hover, :focus-visible, [data-sp-revealed], [data-studio-chosen]) { outline-color: transparent !important; }
	/* A React page is one block, so its frame says nothing. */
	body[data-sp-editor-mode="content"] .is-root-container > .block-editor-block-list__block:only-child:is(.is-selected, :hover) { outline: 0 !important; }
	.components-resizable-box__handle { display: none !important; }
	/* Its own button to add a block, except where a page or a section has none yet. */
	.block-list-appender:not(:only-child) { display: none !important; }
	.is-root-container [data-studio-chosen] { outline: ${za} solid var(--studio-blue) !important; outline-offset: calc(${za} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function Vle({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,gq.useDispatch)(hq.store),r=e.path===null?"":e.link,i=(0,mq.useCopyToClipboard)(r,()=>void o((0,jn.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Dt.jsxs)("div",{className:"studio-board__tools",children:[(0,Dt.jsx)(gt,{icon:md,size:16,label:(0,jn.sprintf)((0,jn.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Dt.jsx)(gt,{ref:i,icon:Ju,size:16,label:(0,jn.sprintf)((0,jn.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Dt.jsx)(Wi.DropdownMenu,{icon:KR,label:(0,jn.sprintf)((0,jn.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Dt.jsxs)(Wi.MenuGroup,{children:[r&&(0,Dt.jsx)(Wi.MenuItem,{icon:ha,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,jn.__)("Open live page","spacepress-admin")}),(0,Dt.jsx)(Wi.MenuItem,{icon:md,iconPosition:"left",onClick:()=>{s(),t()},children:(0,jn.__)("Preview","spacepress-admin")}),n&&(0,Dt.jsx)(Wi.MenuItem,{icon:Fo,iconPosition:"left",onClick:()=>{s(),n()},children:(0,jn.__)("Page settings","spacepress-admin")})]})})]})}function Hle({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,onHeight:c,open:f,preview:u,openTools:m}){let[g,h]=(0,Ua.useState)(cv),w=(0,Ua.useRef)(void 0);(0,Ua.useEffect)(()=>()=>w.current?.(),[]);let b=s??g;return(0,Ua.useEffect)(()=>c(e.key,b),[c,e.key,b]),(0,Dt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:Dle(t,b),"aria-label":e.title,children:[(0,Dt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Dt.jsx)(Wi.Icon,{icon:vi,size:15}),(0,Dt.jsx)("span",{className:"studio-board__name",children:e.title}),d&&(0,Dt.jsx)(sv,{}),e.path===null&&(0,Dt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,jn.__)("Scheduled","spacepress-admin"):(0,jn.__)("Draft","spacepress-admin")}),(0,Dt.jsx)(Vle,{page:e,preview:u,openTools:i?m:void 0})]}),(0,Dt.jsxs)("div",{className:"studio-board__sheet",children:[(0,Dt.jsx)(av,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:g},onLoad:x=>{w.current?.(),w.current=mE(x,h)}}),(!i||!a)&&(0,Dt.jsx)("button",{type:"button",onClick:x=>{let y=x.currentTarget.getBoundingClientRect();f(x.detail?(x.clientY-y.top)/y.height*b:0)},"aria-label":(0,jn.sprintf)((0,jn.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function bq({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,onHeight:d,open:c,preview:f,openTools:u}){let{pages:m,key:g,unsaved:h}=e,w=(0,Ua.useRef)(new Map),b=x=>((!i||x.key!==g||!w.current.has(x.key))&&w.current.set(x.key,a(x)),w.current.get(x.key)??null);return(0,Dt.jsx)(Dt.Fragment,{children:m.map((x,y)=>(o||x.key===g)&&(0,Dt.jsx)(Hle,{page:x,index:o?y:0,copy:b(x),home:x.path!==null&&x.path===t,width:r,active:x.key===g,editorHeight:x.key===g?s:void 0,editable:n.editable,unsaved:h.has(x.key),onHeight:d,open:_=>c(x,y,_),preview:()=>f(x),openTools:u},x.key))})}var Ua,Wi,mq,gq,jn,hq,Dt,Dle,xq=p(()=>{"use strict";Ua=l(D(),1),Wi=l(st(),1),mq=l(Ho(),1),gq=l(Ce(),1),jn=l(ke(),1);Ge();hq=l(xr(),1);lv();gE();Is();Dt=l(k(),1),Dle=(e,t)=>({"--i":e,"--h":t})});import{useNavigate as Ble}from"@wordpress/route";function vq({close:e}){let t=Ble(),[n,o]=(0,dv.useState)([]);return(0,dv.useEffect)(()=>{let r=new AbortController;return(0,yq.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,hE.jsx)(pv.MenuGroup,{label:(0,wq.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,hE.jsx)(pv.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var dv,yq,pv,wq,hE,_q=p(()=>{"use strict";dv=l(D(),1),yq=l(Ir(),1),pv=l(st(),1),wq=l(ke(),1),hE=l(k(),1)});import{useNavigate as Fle}from"@wordpress/route";function xE({label:e,children:t}){return(0,Ee.jsx)(Bt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function zle({versions:e,liveUrl:t,narrow:n}){let o=Fle(),{draft:r,live:i,unsaved:s,versions:a}=e,d=r?.number??i,c=s?"unsaved":r?"saved":"live",f={unsaved:(0,_e.__)("Unsaved","spacepress-admin"),saved:(0,_e.__)("Saved privately","spacepress-admin"),live:(0,_e.__)("Live","spacepress-admin")}[c],u={unsaved:r?(0,_e.sprintf)((0,_e.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),r.number):(0,_e.__)("Only you see these changes.","spacepress-admin"),saved:(0,_e.sprintf)((0,_e.__)("Version %d is private. Visitors see the live pages.","spacepress-admin"),d??0),live:d?(0,_e.sprintf)((0,_e.__)("Version %d is what visitors see.","spacepress-admin"),d):(0,_e.__)("This is what visitors see.","spacepress-admin")}[c],m=()=>window.open(t,"_blank","noopener");return(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ee.jsx)(Bt.Dropdown,{popoverProps:{...bE,placement:"bottom-end"},renderToggle:({isOpen:g,onToggle:h})=>(0,Ee.jsxs)("button",{type:"button",className:"studio-text",onClick:h,"aria-haspopup":"true","aria-expanded":g,"aria-label":`${f}. ${u}`,children:[(0,Ee.jsx)("i",{className:"studio-status","data-state":c}),(0,Ee.jsx)("span",{children:n&&c==="saved"?(0,_e.__)("Private","spacepress-admin"):f}),(0,Ee.jsx)(Bt.Icon,{icon:Bo,size:16})]}),renderContent:({onClose:g})=>(0,Ee.jsx)(xE,{label:(0,_e.__)("Page versions","spacepress-admin"),children:(0,Ee.jsxs)(Bt.MenuGroup,{label:u,children:[a.map(h=>(0,Ee.jsx)(Bt.MenuItem,{info:[h.number===i?(0,_e.__)("Live","spacepress-admin"):h.state==="published"?(0,_e.__)("Published earlier","spacepress-admin"):(0,_e.__)("Not published","spacepress-admin"),h.author,new Date(h.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})].filter(Boolean).join(", "),onClick:()=>{g(),o({to:"/reviews/"+h.id})},children:jle(h.number)},h.id)),n&&t&&(0,Ee.jsx)(Bt.MenuItem,{icon:ha,iconPosition:"left",onClick:()=>{g(),m()},children:(0,_e.__)("View live page","spacepress-admin")}),!a.length&&(0,Ee.jsx)("p",{className:"studio-hint",children:(0,_e.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),t&&!n&&(0,Ee.jsx)(gt,{icon:pk,label:(0,_e.__)("View live page","spacepress-admin"),onClick:m})]})}function Ule({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Rm.useDispatch)(_m.store),{hasUndo:r,hasRedo:i}=(0,Rm.useSelect)(x=>({hasUndo:x(_m.store).hasUndo(),hasRedo:x(_m.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:f,review:u,dismiss:m}=e,g=(0,Sm.useRef)(null),h=(0,Sm.useRef)(null);(0,Sm.useEffect)(()=>{c&&h.current?.focus({preventScroll:!0})},[c]);let w=a==="save"?(0,_e.__)("Saving","spacepress-admin"):a==="publish"?(0,_e.__)("Publishing","spacepress-admin"):s?(0,_e.__)("Save Version","spacepress-admin"):d?(0,_e.__)("Review & publish","spacepress-admin"):c?(0,_e.__)("Live","spacepress-admin"):(0,_e.__)("Save Version","spacepress-admin"),b=()=>t&&window.open(t,"_blank","noopener");return(0,Ee.jsxs)("div",{ref:g,className:"studio-save",children:[(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Changes","spacepress-admin"),children:[(0,Ee.jsx)(gt,{icon:Tk,label:(0,_e.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ee.jsx)(gt,{icon:ck,label:(0,_e.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ee.jsx)("span",{className:"studio-rule"}),(0,Ee.jsxs)("div",{className:"studio-split","data-state":a||s||d?"on":c?"live":void 0,children:[(0,Ee.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||!s&&!d&&!c,onClick:x=>{x.detail<2&&(s?f():d?u():b())},children:w}),(0,Ee.jsx)(Bt.Dropdown,{popoverProps:{...bE,placement:"bottom-end"},renderToggle:({isOpen:x,onToggle:y})=>(0,Ee.jsx)("button",{type:"button","aria-label":(0,_e.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":x,disabled:!!a,onClick:y,children:(0,Ee.jsx)(Bt.Icon,{icon:Bo,size:16})}),renderContent:({onClose:x})=>(0,Ee.jsxs)(xE,{label:(0,_e.__)("More ways to save","spacepress-admin"),children:[(0,Ee.jsx)(Bt.MenuItem,{icon:fr,iconPosition:"left",disabled:!s&&!d,onClick:()=>{x(),u()},children:s?(0,_e.__)("Save and review to publish","spacepress-admin"):(0,_e.__)("Review & publish","spacepress-admin")}),(0,Ee.jsx)(Bt.MenuItem,{icon:ha,iconPosition:"left",disabled:!t,onClick:()=>{x(),b()},children:(0,_e.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ee.jsxs)(Bt.Popover,{anchor:g.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ee.jsxs)("div",{role:"status",children:[(0,Ee.jsx)("strong",{children:(0,_e.sprintf)((0,_e.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ee.jsx)("p",{children:c.hidden.length?(0,_e.sprintf)((0,_e.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,_e.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ee.jsx)("button",{ref:h,type:"button",className:"studio-action",onClick:b,children:(0,_e.__)("Open","spacepress-admin")})]})]})}function Rq({back:e,previewing:t,setPreviewing:n,phone:o,setPhone:r,outline:i,setOutline:s,all:a,setAll:d,many:c,narrow:f,versions:u,liveUrl:m,shareable:g,share:h,openTools:w}){let b=(0,Rm.useSelect)(y=>y(_m.store).getEntityRecord("root","__unstableBase",void 0),[]),x=(0,Sq.decodeEntities)(b?.name??"")||(0,_e.__)("Pages","spacepress-admin");return(0,Ee.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,_e.__)("Page tools","spacepress-admin"),children:[(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Space","spacepress-admin"),className:"studio-space",children:[e,(0,Ee.jsx)(Bt.Dropdown,{popoverProps:bE,renderToggle:({isOpen:y,onToggle:_})=>(0,Ee.jsxs)("button",{type:"button",className:"studio-text",onClick:_,"aria-haspopup":"true","aria-expanded":y,children:[(0,Ee.jsx)("span",{children:x}),(0,Ee.jsx)(Bt.Icon,{icon:Bo,size:16})]}),renderContent:({onClose:y})=>{let _=v=>()=>{y(),v()};return(0,Ee.jsxs)(xE,{label:x,children:[(0,Ee.jsxs)(Bt.MenuGroup,{children:[c&&(0,Ee.jsx)(Bt.MenuItem,{icon:sf,iconPosition:"left",onClick:_(()=>d(!a)),children:a?(0,_e.__)("Edit one page","spacepress-admin"):(0,_e.__)("Show all pages","spacepress-admin")}),(0,Ee.jsx)(Bt.MenuItem,{icon:mk,iconPosition:"left",disabled:!g,onClick:_(h),children:(0,_e.__)("Share for review","spacepress-admin")}),(0,Ee.jsx)(Bt.MenuItem,{icon:Fo,iconPosition:"left",onClick:_(w),children:(0,_e.__)("Editing tools","spacepress-admin")})]}),(0,Ee.jsx)(vq,{close:y})]})}}),(0,Ee.jsx)(gt,{icon:yR,label:(0,_e.__)("Pages and sections","spacepress-admin"),pressed:i,"data-studio-outline":!0,disabled:t,onClick:()=>s(!i)})]}),(0,Ee.jsxs)("div",{className:"studio-modes",children:[(0,Ee.jsx)(Zd,{label:(0,_e.__)("Mode","spacepress-admin"),children:(0,Ee.jsx)(oc,{label:(0,_e.__)("Mode","spacepress-admin"),value:t?"preview":"edit",onChange:y=>n(y==="preview"),options:[{value:"edit",label:(0,_e.__)("Edit","spacepress-admin"),content:(0,_e.__)("Edit","spacepress-admin")},{value:"preview",label:(0,_e.__)("Preview","spacepress-admin"),content:(0,_e.__)("Preview","spacepress-admin")}]})}),(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ee.jsx)(gt,{icon:I$,label:(0,_e.__)("Desktop","spacepress-admin"),pressed:!o,onClick:()=>r(!1)}),(0,Ee.jsx)(gt,{icon:YR,label:(0,_e.__)("Phone","spacepress-admin"),pressed:o,onClick:()=>r(!0)})]})]}),(0,Ee.jsx)("span",{className:"studio-space-between"}),u.supported&&(0,Ee.jsx)(zle,{versions:u,liveUrl:m,narrow:f}),(0,Ee.jsx)(Ule,{versions:u,homeUrl:b?.home})]})}var Sm,Bt,_m,Rm,Sq,_e,Ee,bE,jle,kq=p(()=>{"use strict";Sm=l(D(),1),Bt=l(st(),1),_m=l(St(),1),Rm=l(Ce(),1),Sq=l(Jy(),1),_e=l(ke(),1);Ge();_q();Is();Ee=l(k(),1),bE={placement:"bottom-start",offset:6,className:"studio-menu"};jle=e=>(0,_e.sprintf)((0,_e.__)("Version %d","spacepress-admin"),e)});function pp(e,t,n){let[o,...r]=t,i={...e},s=r.length?pp(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function Cq(e){let n=Object.values((0,Go.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,Go.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,Go.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,Go.hasBlockSupport)(e,"typography.textAlign"),color:(0,Go.hasBlockSupport)(e,"color")&&(0,Go.hasBlockSupport)(e,"color.text",!0),background:(0,Go.hasBlockSupport)(e,"color")&&(0,Go.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,Go.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,Go.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:yE(e,"spacing.padding","top"),sides:yE(e,"spacing.padding","left"),gap:yE(e,"spacing.margin","bottom")}}function Eq(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=vE.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function _E(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var Go,km,yE,wE,Vs,vE,Tq=p(()=>{"use strict";Go=l(Vi(),1);km=(e,t)=>t.reduce((n,o)=>n?.[o],e),yE=(e,t,n)=>{let o=(0,Go.hasBlockSupport)(e,t)&&km(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};wE=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,Vs={bold:"core/bold",italic:"core/italic",link:"core/link"},vE=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Cm(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function Iq(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Wle)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest($le))continue;let c=t.getComputedStyle(a);o(Cm(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(f=>f.nodeType===Node.TEXT_NODE&&f.nodeValue?.trim())&&o(Cm(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Cm(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,Pq);return s.includes("#ffffff")||s.splice(Pq-1,1,"#ffffff"),s}function RE({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Wa.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Wa.jsx)("button",{type:"button",className:"is-none","aria-label":(0,SE.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Wa.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Wa.jsx)(uv.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Wa.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,SE.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Wa.jsx)(uv.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var uv,SE,Wa,Wle,$le,Pq,Nq=p(()=>{"use strict";uv=l(st(),1),SE=l(ke(),1),Wa=l(k(),1),Wle=400,$le='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',Pq=5});function $a({label:e,children:t}){return(0,se.jsxs)("div",{className:"studio-row",children:[(0,se.jsx)("span",{"aria-hidden":"true",children:e}),(0,se.jsx)("div",{children:t})]})}function Em({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,io.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,se.jsx)($a,{label:e,children:(0,se.jsxs)("div",{className:"studio-length",children:[(0,se.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,se.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,De.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Gle({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,dc.useSelect)(g=>{let h=g(Jr.store).getSelectionStart(),w=g(Jr.store).getSelectionEnd();return h.clientId===e&&w.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&w.offset!==void 0?{start:Math.min(h.offset,w.offset),end:Math.max(h.offset,w.offset)}:null},[e,r]),[s,a]=(0,io.useState)(null),d=String(n[r]??""),c=_E(d,i);if(!c||!Aq(t,r))return null;let f=t==="core/button",u=f?String(n.url??""):c.active(Vs.link)?.attributes?.url??"",m=g=>{if(f)return o({url:g});let h=_E(d,s);g?o({[r]:h.toggle(Vs.link,{url:g})}):h.active(Vs.link)&&o({[r]:h.toggle(Vs.link)})};return(0,se.jsx)($a,{label:(0,De.__)("Words","spacepress-admin"),children:(0,se.jsxs)("div",{role:"group","aria-label":(0,De.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,se.jsx)("button",{type:"button","aria-label":(0,De.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(Vs.bold),onClick:()=>o({[r]:c.toggle(Vs.bold)}),children:(0,se.jsx)($i.Icon,{icon:RR,size:18})}),(0,se.jsx)("button",{type:"button","aria-label":(0,De.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(Vs.italic),onClick:()=>o({[r]:c.toggle(Vs.italic)}),children:(0,se.jsx)($i.Icon,{icon:kR,size:18})}),(0,se.jsx)($i.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,se.jsx)("button",{type:"button","aria-label":(0,De.__)("Link","spacepress-admin"),"aria-pressed":!!u,"aria-expanded":g,onClick:h,children:(0,se.jsx)($i.Icon,{icon:Ju,size:17})}),renderContent:({onClose:g})=>(0,se.jsx)(Jr.LinkControl,{value:u?{url:u}:void 0,settings:[],forceIsEditingLink:!u,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function qle({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=Aq(e,o)&&Eq(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,se.jsx)($a,{label:(0,De.__)("Icon","spacepress-admin"),children:(0,se.jsxs)("div",{className:"studio-pair is-small",children:[(0,se.jsx)($i.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,se.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,De.__)("Change icon","spacepress-admin"):(0,De.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,De.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,se.jsx)("div",{className:"studio-symbols",children:vE.map(a=>(0,se.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,se.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,De.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,De.__)("Remove","spacepress-admin")})]})})}function Yle({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,dc.useDispatch)(Jr.store),a=R=>void s(e,R),d=(0,io.useMemo)(()=>Cq(t),[t]),[c,f]=(0,io.useState)([]);(0,io.useEffect)(()=>f(Iq(o)),[o,e]);let[u,m]=(0,io.useState)({}),{style:g}=n;(0,io.useEffect)(()=>{let R=()=>{let N=o.querySelector(`[data-block="${e}"]`),L=o.ownerDocument.defaultView;if(!N||!L)return;let I=L.getComputedStyle(wE(N,t)),M=L.getComputedStyle(t==="core/image"||t==="core/button"?N:wE(N,t));m({size:I.fontSize,weight:I.fontWeight,align:I.textAlign,color:I.color,background:I.backgroundColor,corners:I.borderTopLeftRadius,vertical:I.paddingTop,sides:I.paddingLeft,gap:M.marginBottom})};R();let O=setTimeout(R,120);return()=>clearTimeout(O)},[o,e,t,n,r]);let h=(...R)=>a({style:R.reduce((O,[N,L])=>pp(O,N,L),g)}),w=R=>Math.max(0,Math.round(parseFloat(R??"")||0)),b=(...R)=>O=>h(...R.map(N=>[N,O+"px"])),x=(R,O)=>{let N=km(g,R);return typeof N=="string"&&/^#[\da-f]{6}$/i.test(N)?N.toLowerCase():Cm(O??"")},y=(R,O,N)=>a({[O]:void 0,style:pp(g,["color",R],N)}),_=Number(u.weight)<450?"400":Number(u.weight)<600?"500":"700",v=u.align==="center"?"center":u.align==="right"||u.align==="end"?"right":"left",S=km(g,["background","backgroundImage"]),C=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,E=d.align&&(0,se.jsx)($a,{label:(0,De.__)("Align","spacepress-admin"),children:(0,se.jsx)(oc,{label:(0,De.__)("Align","spacepress-admin"),value:v,onChange:R=>h([["typography","textAlign"],R]),options:[{value:"left",label:(0,De.__)("Left","spacepress-admin"),content:(0,se.jsx)($i.Icon,{icon:AS,size:18})},{value:"center",label:(0,De.__)("Center","spacepress-admin"),content:(0,se.jsx)($i.Icon,{icon:NS,size:18})},{value:"right",label:(0,De.__)("Right","spacepress-admin"),content:(0,se.jsx)($i.Icon,{icon:LS,size:18})}]})}),T=d.color&&(0,se.jsx)($a,{label:(0,De.__)("Color","spacepress-admin"),children:(0,se.jsx)(RE,{label:(0,De.__)("Color","spacepress-admin"),value:x(["color","text"],u.color),colors:c,onChange:R=>y("text","textColor",R)})}),{text:P}=d,A=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,se.jsxs)(se.Fragment,{children:[P&&(0,se.jsxs)("div",{className:"studio-group",children:[d.size&&(0,se.jsx)(Em,{label:(0,De.__)("Size","spacepress-admin"),min:10,max:120,value:w(u.size),onChange:R=>a({fontSize:void 0,style:pp(g,["typography","fontSize"],R+"px")})}),d.weight&&(0,se.jsx)($a,{label:(0,De.__)("Weight","spacepress-admin"),children:(0,se.jsx)(oc,{label:(0,De.__)("Weight","spacepress-admin"),value:_,onChange:R=>h([["typography","fontWeight"],R]),options:[{value:"400",label:(0,De.__)("Regular","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,De.__)("Medium","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,De.__)("Bold weight","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),E,(0,se.jsx)(Gle,{clientId:e,name:t,attributes:n,update:a}),T,(0,se.jsx)(qle,{name:t,attributes:n,update:a})]}),A&&(0,se.jsxs)("div",{className:"studio-group",children:[d.background&&(0,se.jsx)($a,{label:(0,De.__)("Background","spacepress-admin"),children:(0,se.jsx)(RE,{none:!0,label:(0,De.__)("Background","spacepress-admin"),value:x(["color","background"],u.background),colors:c,onChange:R=>y("background","backgroundColor",R)})}),d.picture&&(0,se.jsx)($a,{label:(0,De.__)("Picture","spacepress-admin"),children:(0,se.jsxs)("div",{className:"studio-pair is-small",children:[(0,se.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:S?.url?(0,De.__)("Replace","spacepress-admin"):(0,De.__)("Add","spacepress-admin")}),S?.url&&(0,se.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,De.__)("Remove","spacepress-admin")})]})}),!P&&T,!P&&E,d.corners&&(0,se.jsx)(Em,{label:(0,De.__)("Corners","spacepress-admin"),max:60,value:w(u.corners),onChange:b(["border","radius"])}),d.vertical&&(0,se.jsx)(Em,{label:(0,De.__)("Top, bottom","spacepress-admin"),max:160,value:w(u.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,se.jsx)(Em,{label:(0,De.__)("Sides","spacepress-admin"),max:160,value:w(u.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)(Em,{label:(0,De.__)("Gap below","spacepress-admin"),max:200,value:w(u.gap),onChange:b(["spacing","margin","bottom"])})}),C&&(P||A||d.gap)&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,De.__)("Reset Style","spacepress-admin")})})]})}function Oq({body:e,height:t,locked:n,field:o,narrow:r}){let{selectBlock:i,clearSelectedBlock:s,moveBlocksUp:a,moveBlocksDown:d,duplicateBlocks:c,removeBlock:f,updateBlockAttributes:u}=(0,dc.useDispatch)(Jr.store),m=(0,dc.useSelect)(O=>{let N=O(Jr.store),L=N.getSelectedBlockClientId(),I=L&&N.getBlock(L);if(!I)return null;let M=N.getBlockRootClientId(L),j=N.getBlockOrder(M??""),B=j.indexOf(L),V=N.getBlockEditingMode(L)==="default";return{clientId:L,block:I,free:V,up:V&&B>0&&N.canMoveBlock(L),down:V&&B<j.length-1&&N.canMoveBlock(L),remove:V&&N.canRemoveBlock(L),duplicate:V&&(0,fv.hasBlockSupport)(I.name,"multiple",!0)&&N.canInsertBlockType(I.name,M??void 0)}},[]),g=m?.clientId,h=(0,dc.useSelect)(O=>{let N=O(Jr.store);return g?N.getBlockParents(g).map(L=>L+"|"+N.getBlockName(L)).join(" "):""},[g]),[w,b]=(0,io.useState)(!1),[x,y]=(0,io.useState)(!r),{setWhole:_}=oo();if((0,io.useEffect)(()=>()=>_(null),[g,_]),(0,io.useEffect)(()=>b(!1),[g]),(0,io.useEffect)(()=>{o&&y(!0)},[o]),!m)return null;let{block:v}=m,{name:S}=v,C=v.attributes,E=h.split(" ").filter(Boolean).map(O=>O.split("|")),T=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,S),P=({id:O,url:N,alt:L})=>{u(v.clientId,S==="core/image"?{id:O,url:N,alt:Pw(v.clientId,{url:C.url,alt:Cr(C.alt)},{url:N,alt:L})}:{style:pp(C.style,["background","backgroundImage"],{id:O,url:N,source:"file"})})},A=O=>void u(v.clientId,{alt:O}),R=S==="core/image"?C.url:km(C.style,["background","backgroundImage"])?.url;return(0,se.jsx)("aside",{className:"studio-panel studio-inspector","data-open":x||void 0,"aria-label":(0,De.__)("Selected block","spacepress-admin"),children:w?(0,se.jsx)(Iw,{value:R,of:S==="core/image"?{at:v.clientId,alt:Cr(C.alt),describe:A}:void 0,choose:P,back:()=>b(!1)}):(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("div",{className:"studio-trail",children:[(0,se.jsx)("nav",{"aria-label":(0,De.__)("Where the block is","spacepress-admin"),children:(0,se.jsx)("ol",{children:[(0,se.jsx)("button",{type:"button",onClick:()=>void s(),children:(0,De.__)("Content","spacepress-admin")},"page"),...E.map(([O,N])=>(0,se.jsx)("button",{type:"button",onClick:()=>void i(O,null),children:ji(N,O===E[0][0])},O)),...o?[(0,se.jsx)("button",{type:"button",onClick:()=>_("all"),children:ji(S,!E.length)},"block"),...o.section?[(0,se.jsx)("button",{type:"button",title:o.section,onClick:()=>_("section"),children:o.section},"section")]:[],o.label]:[ji(S,!E.length)]].slice(-3).map((O,N,L)=>(0,se.jsx)("li",{"aria-current":N===L.length-1?"true":void 0,children:O},N))})}),r&&(0,se.jsx)(gt,{icon:Bo,className:"studio-sheet-toggle",label:x?(0,De.__)("Hide settings","spacepress-admin"):(0,De.__)("Show settings","spacepress-admin"),"aria-expanded":x,onClick:()=>y(!x)})]}),!n&&(m.up||m.down||m.remove||m.duplicate)&&(0,se.jsxs)("div",{role:"group","aria-label":(0,De.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[(0,se.jsx)(gt,{icon:fr,label:(0,De.__)("Move up","spacepress-admin"),disabled:!m.up,onClick:()=>void a([v.clientId],Mq(E))}),(0,se.jsx)(gt,{icon:yi,label:(0,De.__)("Move down","spacepress-admin"),disabled:!m.down,onClick:()=>void d([v.clientId],Mq(E))}),(0,se.jsx)(gt,{icon:ps,label:(0,De.__)("Duplicate","spacepress-admin"),disabled:!m.duplicate,onClick:()=>void c([v.clientId])}),(0,se.jsx)(gt,{icon:Ml,label:(0,De.__)("Remove","spacepress-admin"),disabled:!m.remove,onClick:()=>void f(v.clientId)})]}),(0,se.jsxs)("div",{className:"studio-settings",children:[S==="core/image"&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)(cm,{at:v.clientId,url:C.url,alt:C.alt,replace:()=>b(!0),remove:()=>void u(v.clientId,{id:void 0,url:void 0,alt:""}),describe:A})}),T&&(0,se.jsx)("div",{className:"studio-group studio-fields",children:(0,se.jsx)(Jr.InspectorControls.Slot,{})}),m.free&&!n&&!o&&(0,se.jsx)(Yle,{clientId:v.clientId,name:S,attributes:C,body:e,height:t,choosePicture:()=>b(!0)},v.clientId)]})]})})}var io,Jr,fv,$i,dc,De,se,Aq,Mq,Lq=p(()=>{"use strict";io=l(D(),1),Jr=l(kn(),1),fv=l(Vi(),1),$i=l(st(),1),dc=l(Ce(),1),De=l(ke(),1);Ge();Tq();Nq();Ts();ym();F2();Is();se=l(k(),1);Aq=(e,t)=>(0,fv.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";Mq=e=>e.at(-1)?.[0]??""});function Vq(){let e=(0,mv.useSelect)(n=>n(kE.store).getNotices(),[]).filter(({type:n})=>n!=="snackbar").filter(({id:n},o,r)=>n!=="wpEditorAutosaveRestore"||!r.some(i=>i.id==="studio-recovery")),{removeNotice:t}=(0,mv.useDispatch)(kE.store);return e.length?(0,Ga.jsx)("div",{className:"studio-notices",children:e.map(({id:n,status:o,content:r,actions:i,isDismissible:s})=>(0,Ga.jsxs)("div",{role:o==="error"?"alert":"status","data-status":o,children:[(0,Ga.jsx)("p",{children:r}),i?.map(({label:a,url:d,onClick:c})=>d?(0,Ga.jsx)("a",{className:"studio-action",href:d,children:a},a):(0,Ga.jsx)("button",{type:"button",className:"studio-action",onClick:c,children:a},a)),s!==!1&&(0,Ga.jsx)(gt,{icon:Tl,label:(0,Dq.__)("Dismiss","spacepress-admin"),onClick:()=>void t(n)})]},n))}):null}var mv,Dq,kE,Ga,Hq=p(()=>{"use strict";mv=l(Ce(),1),Dq=l(ke(),1);Ge();kE=l(xr(),1);Is();Ga=l(k(),1)});function Kle(e,t){let n=(0,Pm.useSelect)(o=>o(gv.store).getBlocks(),[]);return(0,hv.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>Bq(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Tm.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?JG(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>aE(s,r))).map(s=>({...s,at:()=>Bq(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Tm.__)("Footer","spacepress-admin"))]},[e,n,t])}function jq({switcher:e,homePath:t,body:n,height:o,open:r,reveal:i,close:s,region:a}){let{pages:d,key:c,unsaved:f,opening:u,more:m,loading:g,loadMore:h}=e,{selectBlock:w,clearSelectedBlock:b}=(0,Pm.useDispatch)(gv.store),x=(0,Pm.useSelect)(C=>{let E=C(gv.store),T=E.getSelectedBlockClientId();return T?[T,...E.getBlockParents(T)].join(" "):""},[]).split(" "),[y,_]=(0,hv.useState)(""),v=Kle(n,o),{setWhole:S}=oo();return(0,qo.jsxs)("nav",{ref:a,className:"studio-panel studio-outline",onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),s())},"aria-label":(0,Tm.__)("Pages and sections","spacepress-admin"),children:[(0,qo.jsx)("ul",{children:d.map((C,E)=>(0,qo.jsxs)("li",{children:[(0,qo.jsxs)("button",{type:"button","aria-current":C.key===c?"page":void 0,"aria-busy":u===C.key,onClick:()=>r(C,E),children:[(0,qo.jsx)(Fq.Icon,{icon:C.path!==null&&C.path===t?vi:ba,size:16}),(0,qo.jsx)("span",{children:C.title}),f.has(C.key)&&(0,qo.jsx)(sv,{})]}),C.key===c&&v.length>0&&(0,qo.jsx)("ul",{children:v.map(T=>(0,qo.jsx)("li",{children:(0,qo.jsx)("button",{type:"button","aria-current":(T.clientId?x.includes(T.clientId):T.key===y)?"true":void 0,onClick:()=>{S("all"),_(T.key),T.clientId?w(T.clientId,null):b(),i(T.at())},children:T.name})},T.key))})]},C.path??C.key))}),m&&(0,qo.jsx)("button",{type:"button",className:"studio-action",disabled:g,onClick:h,children:(0,Tm.__)("Show more pages","spacepress-admin")})]})}var hv,Fq,gv,Pm,Tm,qo,Bq,zq=p(()=>{"use strict";hv=l(D(),1),Fq=l(st(),1),gv=l(kn(),1),Pm=l(Ce(),1),Tm=l(ke(),1);Ge();Ts();ym();lv();qo=l(k(),1),Bq=e=>e?.getBoundingClientRect().top??0});function Uq(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function pc(e,t){let n=Uq(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??CE(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function up(e,t){let n=Uq(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,CE(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??CE(e))-r)}var CE,bv=p(()=>{"use strict";CE=e=>e.documentElement.scrollHeight});function Wq({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,So.useState)(t),[c,f]=(0,So.useState)(""),u=(0,So.useRef)(i);u.current=i;let m=(0,So.useRef)(null),g=(0,So.useRef)(n);(0,So.useEffect)(()=>{s.current=()=>{let _=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:_?.defaultView&&_.readyState==="complete"?pc(_,_.defaultView.scrollY):null}}},[s,a]),(0,So.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(_,v){let S=_.getAttribute("href"),C=new URL(v.link,window.location.origin);if(!S||!URL.canParse(S,C))return;let E=new URL(S,C),T=E.origin===window.location.origin?await e.find(E.pathname):void 0;T?(f(""),g.current=null,d(T)):f((0,Im.sprintf)((0,Im.__)("Links to %s open only on the live site.","spacepress-admin"),E.origin===window.location.origin?E.pathname:E.host||E.href))}function w(_){_.key==="Escape"&&!_.defaultPrevented&&u.current()}(0,So.useEffect)(()=>(document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)),[]);let b=(0,So.useRef)(a);b.current=a;let x=(0,So.useRef)(new WeakSet);function y(_){!_||x.current.has(_)||(x.current.add(_),_.addEventListener("click",v=>{let S=v.target.closest("a[href], area[href]");!S||S.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(S,b.current))},!0),_.addEventListener("auxclick",v=>v.preventDefault(),!0),_.addEventListener("keydown",w))}return(0,So.useEffect)(()=>{let _=requestAnimationFrame(function v(){let S=m.current?.querySelector("iframe")?.contentDocument;y(S),(!S||S.URL==="about:blank"||S.readyState!=="complete")&&(_=requestAnimationFrame(v))});return()=>cancelAnimationFrame(_)},[a]),(0,Nm.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Im.__)("Preview","spacepress-admin"),children:[(0,Nm.jsx)(av,{page:a,copy:r(a),onLoad:({contentDocument:_})=>{y(_),_&&g.current&&_.defaultView?.scrollTo(0,up(_,g.current))}},a.key),(0,Nm.jsx)("p",{role:"status",hidden:!c,children:c})]})}var So,Im,Nm,$q=p(()=>{"use strict";So=l(D(),1),Im=l(ke(),1);lv();bv();Nm=l(k(),1)});import{ReviewItems as Xle,useReview as Zle}from"@spacepress-admin/admin-toolkit";function Gq({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:f}=Zle(String(e)),u=r&&!a?r:null,m=u?.state==="ready",g=r?(0,so.sprintf)((0,so.__)("Publish %s?","spacepress-admin"),r.title):(0,so.__)("Review & publish","spacepress-admin");return(0,zn.jsxs)(Qr.Modal,{title:g,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,zn.jsx)(Qr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,so.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,zn.jsx)(Qr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,so.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,so.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),u?.outdated&&(0,zn.jsx)(Qr.Notice,{status:"warning",isDismissible:!1,children:(0,so.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),u&&!m&&(0,zn.jsx)("p",{children:u.state==="published"?(0,so.__)("This version is already published.","spacepress-admin"):(0,so.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,zn.jsx)(Qr.Spinner,{}),r&&(m||a)&&(0,zn.jsxs)(zn.Fragment,{children:[(0,zn.jsx)("p",{className:"studio-publish__lead",children:(0,so.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),(0,zn.jsx)(Xle,{items:r.items,busy:s,open:h=>{n(),o(h)}})]}),(0,zn.jsxs)("footer",{children:[(0,zn.jsx)(Qr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,so.__)("Keep editing","spacepress-admin")}),m&&(0,zn.jsx)(Qr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d,onClick:()=>void f("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,so.__)("Publishing","spacepress-admin"):(0,so.__)("Publish","spacepress-admin")})]})]})}var Qr,so,zn,qq=p(()=>{"use strict";Qr=l(st(),1),so=l(ke(),1),zn=l(k(),1)});function uc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?Hs.get(Ro(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>uc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;for(let[i,s]of Object.entries(n.params))if(Xq.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Am(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Qle(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>Xq.includes(i)||i.startsWith("c_"))?Hs.set(Ro(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):Hs.delete(Ro(e,t.id))}function IE(e,t){Hs.clear();let n=e.select(fp.store);for(let o of t){if(!o.params||o.stale)continue;let r=mp(o);Hs.set(Ro(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(fp.store).receiveEntityRecords("postType",r,[uc(r,i)])}}function wv(e){let t=TE();if(Hs.clear(),!e)return;let n=e.select(fp.store);for(let o of t){let r=mp(o);n.hasEntityRecord("postType",r,o.id)&&(0,EE.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(fp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(fp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var EE,xv,fp,Mm,yv,Jle,Kq,Xq,Hs,Ro,TE,mp,Am,Yq,PE,NE=p(()=>{"use strict";EE=l(Ir(),1),xv=l(Vi(),1),fp=l(St(),1),Mm={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},yv=Object.fromEntries(Object.entries(Mm).map(([e,t])=>[t,e])),Jle=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,Kq=/"_rev":"(?:[^"\\]|\\.)*"/,Xq=["title","content","excerpt"],Hs=new Map,Ro=(e,t)=>e+"/"+t,TE=()=>Array.from(Hs.values()),mp=e=>yv[e.rest],Am=(e,t)=>typeof t=="string"?e.replace(Kq,()=>'"_rev":'+JSON.stringify(t)):e;Yq=e=>(0,xv.serialize)((0,xv.parse)(e.replace(Kq,'"_rev":""'))),PE=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||Yq(e)===Yq(t));EE.default.use((e,t)=>{let n=Hs.size?Jle.exec(e.path??""):null;if(!n)return t(e);let o=yv[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(f=>uc(o,f)):uc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(f=>uc(o,f)):uc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?Hs.get(Ro(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(PE(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(Qle(o,s,i,a),uc(o,a)))})});function oce(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function Zq(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Jq(e,{records:t,build:n},o){let r=e.resolveSelect(Gi.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),f=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(f&&rce(f,a.data))continue;(!!f&&a.build===void 0&&n===o.build&&a.version===o.versionOf(DE(a))&&a.base===(d?f._rev:f.sp_base)&&!e.select(Gi.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function ice(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,VE.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([f,u])=>f.startsWith("_")||/^(style|className|url|id)$/.test(f)?[]:t(typeof u=="object"&&u&&"toHTMLString"in u?String(u):u)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function tY({ready:e,build:t,draft:n,collect:o}){let r=(0,gp.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,gp.useDispatch)(eY.store),c=(0,gp.useSelect)(h=>{let w=h(Gi.store).getCurrentUser()?.id,b=h(Gi.store).getEntityRecord("root","__unstableBase",void 0)?.home;return w&&b?[nce,w,new URL(b).pathname].join("-"):null},[]),f=(0,qa.useRef)({build:t,draft:n,collect:o});f.current={build:t,draft:n,collect:o};let u=(0,qa.useCallback)(h=>{let{draft:w}=f.current;return w?.items.some(b=>Ro(yv[b.rest],b.id)===h)?w.id:null},[]),m=(0,qa.useCallback)(()=>{if(!c)return;if(OE)return Zq(c,null);let h=r.select(Gi.store),w=f.current.collect().flatMap(({name:_,id:v,data:S})=>{if(!Number(v))return[];let C=Ro(_,v),E=_==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,T=h.getEditedEntityRecord("postType",_,v);return[{name:_,id:Number(v),title:String(LE(T&&T.title)||(0,ko.__)("(no title)","spacepress-admin")),version:u(C),data:S,base:(_==="sp_tsx_text"?E?.rev:Ur.get(C)?.base)??null,...E?.page!==void 0&&{page:Number(E.page)}}]}),b=new Set(w.map(DE)),x=Om.get(c),y=(x?.records??[]).filter(_=>!b.has(DE(_))).map(_=>x.build===f.current.build?_:{..._,build:x.build});Zq(c,{at:w.length||!x?Date.now():x.at,build:f.current.build,records:[...w,...y]})},[c,r,u]),g=(0,qa.useCallback)(async h=>{if(!c)return;let w=C=>C.length?Om.set(c,{...h,records:C}):Om.delete(c),{fresh:b,old:x}=await Jq(r,h,{build:f.current.build,versionOf:u});if(!b.length&&!x.length){w([]),d(ME),m();return}w([...b,...x]);let y=C=>{w(C),d(ME),d(ece),m(),C.length&&g({...h,records:C})},_=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let C=await Jq(r,h,{build:f.current.build,versionOf:u}),{editEntityRecord:E}=r.dispatch(Gi.store),T=[...C.old],P=!0;for(let R of C.fresh){let O=P?{}:{isCached:!0};if(R.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(R.id,R.page,R.base,R.data,O)){T.push(R);continue}}else{let N=r.select(Gi.store).getRawEntityRecord("postType",R.name,R.id),{content:L,...I}=R.data,M=typeof L=="string"?Am(L,N?._rev):void 0;await E("postType",R.name,R.id,{...I,...M!==void 0&&{content:M,blocks:(0,VE.parse)(M)}},O)}P=!1}y(T);let A=C.fresh.filter(R=>!T.includes(R));A.length&&s((0,ko.sprintf)((0,ko.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),AE(A)),{type:"snackbar",id:"studio-recovered"})},S=()=>navigator.clipboard.writeText(ice(x)).then(()=>void s((0,ko.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,ko.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,ko.sprintf)((0,ko.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),AE(b),_),x.length>0&&(0,ko.sprintf)((0,ko.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),AE(x),_)].filter(Boolean).join(" "),{id:ME,isDismissible:!1,actions:[...b.length?[{label:(0,ko.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,ko.__)("Copy text","spacepress-admin"),onClick:()=>void S()}]:[],{label:(0,ko.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:C}of[...b,...x])window.sessionStorage.removeItem(tce(C));y([])}}]})},[c,r,u,m,d,s,a,i]);(0,qa.useEffect)(()=>{if(!e||!c)return;OE=!1;let h=Om.get(c)??(r.select(Gi.store).__experimentalGetDirtyEntityRecords().length?null:oce(c));h&&(Om.set(c,h),g(h));let w=0,b=()=>{w||=window.setTimeout(()=>{w=0,m()},400)},x=()=>{clearTimeout(w),w=0,m()},y=r.subscribe(b,Gi.store);return window.addEventListener("pagehide",x),()=>{y(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var qa,VE,Gi,gp,Qq,ko,eY,ME,ece,tce,nce,Om,OE,LE,DE,AE,rce,nY=p(()=>{"use strict";qa=l(D(),1),VE=l(Vi(),1),Gi=l(St(),1),gp=l(Ce(),1),Qq=l(Jl(),1),ko=l(ke(),1),eY=l(xr(),1);Ni();NE();ME="studio-recovery",ece="wpEditorAutosaveRestore",tce=e=>"wp-autosave-block-editor-post-"+e,nce="wp-autosave-spacepress-pages",Om=new Map,OE=!1;(0,Qq.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{OE=!0});LE=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,DE=({name:e,id:t})=>Ro(e,t),AE=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),rce=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?PE(LE(e.content),o):JSON.stringify(LE(e[n]))===JSON.stringify(o))});function oY({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Lm.useRef)(null);(0,Lm.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let f=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!f||c.button!==0||c.target.closest("button"))return;let u=f.getBoundingClientRect(),m=u.width/(f.querySelector("iframe")?.offsetWidth||u.width);i.current={page:n,x:(c.clientX-u.left)/m,y:(c.clientY-u.top)/m,keys:[]}},a=c=>{let f=i.current;if(!f||c.altKey||c.isComposing)return;let u=c.ctrlKey||c.metaKey;(u?c.key.toLowerCase()!=="a":c.key.length>1&&!ace.includes(c.key))||(f.keys.push(u?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Lm.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+sce,f=a.getSelection(),u=()=>{let b=f?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&f?.collapse(y.offsetNode,y.offset)},w=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let y=(f?.anchorNode instanceof d.Element?f.anchorNode:f?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&f?.selectAllChildren(y)}else if(x==="End"||x==="Home")f?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let y=x;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(u())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}w=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(w)},[t,n,r])}var Lm,sce,ace,rY=p(()=>{"use strict";Lm=l(D(),1),sce=2e3,ace=["End","Home","Backspace"]});function fce({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?cce:0,s=o?12:lce,a=e*t+(e-1)*_v;return{inset:i,edge:s,overview:Math.min(.5,vv((r.width-i-s*2)/a)),focus:vv(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:vv(Math.min(1,(r.width-i-s-(o?s:dY))/t))}}function pY(e){let[t,n]=(0,En.useState)(null),[o,r]=(0,En.useState)({width:0,height:0}),[i,s]=(0,En.useState)(null),a=(0,aY.useReducedMotion)(),{width:d,all:c}=e,{inset:f,edge:u,overview:m,focus:g,single:h}=fce(e,o),w=i??(c?m:h),b=c?0:o.width-f-u-(e.aside&&!e.narrow?dY:u)-d*w,x=f+u+Math.max(0,b/2),y=(0,En.useRef)({zoom:0,start:0}),_=(0,En.useRef)(null),v=(0,En.useRef)(0),[S,C]=(0,En.useState)(0);(0,En.useEffect)(()=>{if(!t)return;let R=new ResizeObserver(()=>r({width:t.clientWidth,height:t.clientHeight}));R.observe(t);let O=()=>{_.current&&(cancelAnimationFrame(v.current),_.current=null,C(N=>N+1))};return t.addEventListener("wheel",O,{passive:!0}),()=>{R.disconnect(),t.removeEventListener("wheel",O)}},[t]);let E=(0,En.useCallback)((R,O)=>{y.current={zoom:R,start:O},t?.style.setProperty("--z",String(R)),t?.style.setProperty("--x",O+"px")},[t]);(0,En.useLayoutEffect)(()=>{if(!t||!o.width)return;let R={...y.current,left:t.scrollLeft,top:t.scrollTop},O=_.current;cancelAnimationFrame(v.current);let N=R.zoom===0;if(!N&&!O&&R.zoom===w&&R.start===x)return;let L=(j,B,V)=>{if(O&&"page"in O){let F=O.page*(d+_v)*w,G=O.at===void 0?0:Math.max(0,O.top?O.at*w+Bs-sY:O.at*w-(o.height-Bs)/3);t.scrollTo(R.left+(F-R.left)*j,R.top+(G-R.top)*j)}else{let{x:F,y:G}=O?O.point:{x,y:Bs};t.scrollTo((R.left+F-R.start)/R.zoom*B+V-F,(R.top+G-Bs)/R.zoom*B+Bs-G)}};if(N||a||O?.now){E(w,x),(!N||O)&&L(1,w,x),_.current=null;return}let I=performance.now(),M=j=>{let B=Math.min(1,Math.max(0,(j-I)/uce)),V=1-(1-B)**3,F=R.zoom*(w/R.zoom)**V,G=R.start+(x-R.start)*V;E(F,G),L(V,F,G),B<1?v.current=requestAnimationFrame(M):_.current=null};return v.current=requestAnimationFrame(M),()=>cancelAnimationFrame(v.current)},[t,o.width,o.height,w,x,d,a,E,S]);let T=(0,En.useCallback)((R,O)=>{_.current=O,s(R),C(N=>N+1)},[]),P={x:o.width/2,y:o.height/2},A=(0,En.useCallback)((R,O)=>{if(!t||!R.ctrlKey&&!R.metaKey)return;R.preventDefault();let N=t.getBoundingClientRect(),L=O?.getBoundingClientRect(),I=L?L.left+R.clientX*y.current.zoom:R.clientX,M=L?L.top+R.clientY*y.current.zoom:R.clientY;T(vv(y.current.zoom*Math.exp(-R.deltaY/240)),{point:{x:I-N.left,y:M-N.top},now:!0})},[t,T]);return{setStage:n,stage:t,room:o,zoom:w,wheel:A,narrow:e.narrow,tail:c&&w>=HE?Math.max(u,o.width-x-d*w):u,editable:w>=HE,inFit:i===null,fit:()=>T(null,c?{page:0}:{point:{x,y:Bs}}),at:()=>Math.max(0,((t?.scrollTop??0)+sY-Bs)/(y.current.zoom||1)),step(R,O=P){let N=R>0?iY.find(L=>L>w+.01):iY.findLast(L=>L<w-.01);N&&T(N,{point:O})},show(R,O,N=!1){T(c?w>=HE?i:g:i,{page:c?R:0,at:O,top:N})},land:(R,O)=>T(i,{page:c?R:0,at:O,top:!0,now:!0}),reset:()=>T(null,{page:0,now:!0})}}var En,aY,lY,cY,_v,Bs,lce,cce,dY,HE,dce,pce,iY,uce,sY,vv,uY=p(()=>{"use strict";En=l(D(),1),aY=l(Ho(),1),lY=994,cY=390,_v=94,Bs=87,lce=19,cce=199,dY=247,HE=.4,dce=.1,pce=2,iY=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],uce=280,sY=52,vv=e=>Math.min(pce,Math.max(dce,e))});import{errorMessage as mce}from"@spacepress-admin/admin-toolkit";function gY(e){let t=(0,hp.useRegistry)(),{createErrorNotice:n,createSuccessNotice:o,createWarningNotice:r,removeNotice:i}=(0,hp.useDispatch)(mY.store),[s,a]=(0,Gt.useState)(null),[d,c]=(0,Gt.useState)(!0),[f,u]=(0,Gt.useState)(null),[m,g]=(0,Gt.useState)(null),h=(0,Gt.useRef)(!1),w=(0,hp.useSelect)(I=>I(Ya.store).__experimentalGetDirtyEntityRecords(),[]),b=w.filter(({kind:I,name:M,key:j})=>I==="postType"&&j!==void 0&&Object.hasOwn(Mm,M)),x=w.length-b.length,y=(0,Gt.useRef)(!1),_=(0,Gt.useRef)(new Set),v=(0,Gt.useCallback)(async()=>{let I=await(0,qi.default)({path:fc+"/versions"});return y.current&&(I.draft?IE(t,I.draft.items):wv(),a(I)),I},[t]);(0,Gt.useEffect)(()=>{if(!e)return;let I=!0;return y.current=!0,v().then(({draft:M})=>{let j=I&&BE(M);!M||!j||r((0,un.sprintf)((0,un.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),j,M.number),{id:"studio-stale"})}).catch(()=>{I&&(c(!1),a(gce))}),()=>{I=!1,y.current=!1,wv(t)}},[e,v,t,r]);let S=(0,Gt.useCallback)(()=>{let I=t.select(Ya.store);return I.__experimentalGetDirtyEntityRecords().flatMap(({kind:M,name:j,key:B})=>{if(M!=="postType"||B===void 0||!Object.hasOwn(Mm,j))return[];let V=I.getEntityRecordNonTransientEdits("postType",j,B),{content:F}=V,G=typeof F=="function"?{...V,content:F(I.getEditedEntityRecord("postType",j,B))}:V;return[{name:j,id:B,edits:V,data:G}]})},[t]),C=(0,Gt.useCallback)(async()=>{let I=t.select(Ya.store);t.dispatch(fY.store).__unstableMarkLastChangeAsPersistent();let M=S(),j=new Set(M.map(({name:Y,id:z})=>Ro(Y,z))),B=TE(),{id:V}=await(0,qi.default)({path:fc+"/reviews",method:"POST",data:{version:!0}}),F=(Y,z,U)=>(0,qi.default)({path:`/wp/v2/${Mm[Y]}/${z}`,method:"POST",data:{...U,sp_review:V}}),G=0;for(let Y of B){let z=mp(Y);if(j.has(Ro(z,Y.id)))continue;let{content:U,_rev:K,...J}=Y.params;await F(z,Y.id,{...J,...z==="page"&&{sp_base:Y.base},...K!==void 0&&{_rev:K},...U!==void 0&&{content:Am(String(U),K)}}),G++}for(let{name:Y,id:z,data:U}of M){let K=B.find(J=>Ro(mp(J),J.id)===Ro(Y,z))?.params;await F(Y,z,{...K,...U}),G++}await(0,qi.default)({path:`${fc}/reviews/${V}/seal`,method:"POST",data:{count:G}});let{draft:W}=await(0,qi.default)({path:fc+"/versions"});if(W?.id!==V)throw new Error((0,un.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return t.batch(()=>{IE(t,W.items);for(let{name:Y,id:z,edits:U}of M){let K=I.getEntityRecord("postType",Y,z);K&&t.dispatch(Ya.store).receiveEntityRecords("postType",Y,[K],void 0,!1,U)}}),await v(),W},[t,S,v]),[E,T]=(0,Gt.useState)(null),P=(0,Gt.useCallback)(async I=>{let M=t.select(Ya.store);for(let j of I){let B=mp(j),V=M.getEntityRecord("postType",B,j.id);if(!V)continue;let F=await(0,qi.default)({path:`/wp/v2/${j.rest}/${j.id}?context=edit`});typeof V._rev=="string"&&typeof F._rev=="string"&&(B==="sp_tsx_page"?window.spPageCopies?.became(V._rev,F._rev):window.spComponentText?.became?.(j.id,F._rev)),t.dispatch(Ya.store).receiveEntityRecords("postType",B,[F])}},[t]),A=(0,Gt.useCallback)(async(I,M,j)=>{if(h.current)return!1;h.current=!0,u(I),i("studio-save");try{return await M(),!0}catch(B){return n(mce(B,j),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{h.current=!1,u(null)}},[n,i]),R=(0,Gt.useCallback)(()=>A("save",async()=>{if(!S().length)return;let I=s?.draft&&BE(s.draft),{number:M}=await C();i("studio-stale"),o(I?(0,un.sprintf)((0,un.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),M,I,s.draft.number):(0,un.sprintf)((0,un.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),M),{id:"studio-save",type:"snackbar"})},(0,un.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[A,s,S,C,o,i]),O=(0,Gt.useCallback)(()=>A("save",async()=>{let I=s?.draft??null,M=await(0,qi.default)({path:fc+"/versions"}),j=M.draft&&M.draft.id!==I?.id?M.versions.find(({id:F})=>F===M.draft.id):void 0;if(j&&!_.current.has(j.id))throw _.current.add(j.id),a(F=>F&&{...F,versions:M.versions}),new Error((0,un.sprintf)((0,un.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),j.number,j.author));if(I&&M.draft?.id===I.id&&(I=M.draft),I&&M.versions.find(({id:F})=>F===I.id)?.state!=="ready"&&!S().length)throw await v(),new Error((0,un.sprintf)((0,un.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),I.number));let V=BE(I);if(V)throw new Error((0,un.sprintf)((0,un.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),V,I.number));(!I||I.outdated||S().length)&&(I=await C()),i("studio-stale"),T(I.id)},(0,un.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[A,s,v,S,C,i]),N=(0,Gt.useCallback)(async I=>{let M=s?.draft;if(h.current||M?.id!==I)throw new Error((0,un.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));h.current=!0,u("publish");try{let j;await(0,qi.default)({path:`${fc}/reviews/${I}/publish`,method:"POST"}).catch(Y=>{j=Y});let B=await(0,qi.default)({path:fc+"/versions"}),V=B.versions.find(Y=>Y.id===I)?.state==="ready",F={...B,draft:V?M:null};if(B.live!==M.number)throw a(F),j??new Error((0,un.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));wv(),await P(M.items),a(F);let G=t.select(Ya.store),W=M.items.flatMap(Y=>(Y.rest==="pages"?G.getEntityRecord("postType","page",Y.id)?.status:"publish")==="publish"?[]:[Y.title]);g({number:M.number,hidden:W})}finally{h.current=!1,u(null)}},[s,P,t]),L=b.length>0;return(0,Gt.useEffect)(()=>{L&&g(null)},[L]),{ready:s!==null,supported:d,busy:f,unsaved:L,others:x,save:R,review:O,reviewing:E,closeReview:()=>T(null),publish:N,announced:m,reload:v,collect:S,build:s?.build??null,draft:s?.draft??null,live:s?.live??null,versions:s?.versions??[],dismiss:()=>g(null)}}var Gt,qi,fY,Ya,hp,un,mY,fc,BE,gce,hY=p(()=>{"use strict";Gt=l(D(),1),qi=l(Ir(),1),fY=l(kn(),1),Ya=l(St(),1),hp=l(Ce(),1),un=l(ke(),1),mY=l(xr(),1);NE();fc="/spacepress-admin/v1",BE=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",gce={draft:null,live:null,versions:[]}});function xY({on:e,live:t,page:n,body:o,stage:r}){let i=(0,bY.useRegistry)(),{at:s}=r,a=(0,Dm.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(Sv.store),f=c.getSelectedBlockClientId(),u=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:pc(o.ownerDocument,s())};f&&(g.block={name:c.getBlockName(f)??"",path:[...c.getBlockParents(f),f].map(h=>c.getBlockIndex(h)),...u.clientId===f&&m.clientId===f&&u.attributeKey&&u.attributeKey===m.attributeKey&&u.offset!==void 0&&m.offset!==void 0&&{text:{key:u.attributeKey,start:u.offset,end:m.offset}}}),La.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Dm.useEffect)(()=>e?uw(a):void 0,[e,a]);let d=(0,Dm.useCallback)(({block:c})=>{let f=i.select(Sv.store);if(!c||f.getSelectedBlockClientId())return;let u="";for(let h of c.path)u=f.getBlockOrder(u)[h]??"gone";if(f.getBlockName(u)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(Sv.store);c.text?g(u,c.text.key,c.text.start,c.text.end):m(u,null)},[i]);return{remember:a,reselect:d}}var Dm,Sv,bY,yY=p(()=>{"use strict";Dm=l(D(),1),Sv=l(kn(),1),bY=l(Ce(),1);Ni();bv()});var wY=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='7921189537']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","7921189537"),e.appendChild(document.createTextNode(`.studio-off {
  display: contents;
}

.studio, .studio-menu, .studio-live {
  --studio-blue: #2f62d6;
  --studio-paper: light-dark(#fff, #232323);
  --studio-quiet: light-dark(#f4f4f4, #323232);
  --studio-pressed: light-dark(#ebebeb, #3d3d3d);
  --studio-soft: light-dark(#6b6b6b, #b4b4b4);
  --studio-shadow: 0 0 0 .5px #0000000d, 0 1px 2px #0000000a, 0 6px 18px #00000014;
}

.studio {
  color: var(--sp-fg);
  font: 400 13px/1.35 var(--sp-font-sans);
  -webkit-font-smoothing: antialiased;
  background: light-dark(#ebebeb, #161616);
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.studio, .studio *, .studio :before, .studio :after {
  box-sizing: border-box;
}

.studio .spacepress-unsaved-dot {
  background: var(--studio-blue);
  width: 5px;
  height: 5px;
}

.studio .interface-interface-skeleton__header, .studio .interface-interface-skeleton__sidebar, .studio .interface-interface-skeleton__secondary-sidebar, .studio .interface-interface-skeleton__footer, .studio .interface-interface-skeleton__actions, .studio .interface-interface-skeleton__editor > .editor-notices, .studio .interface-interface-skeleton__content > :not(.editor-visual-editor), .studio .block-editor-block-contextual-toolbar {
  display: none !important;
}

.studio .interface-interface-skeleton, .studio .interface-interface-skeleton__editor, .studio .interface-interface-skeleton__body, .studio .interface-interface-skeleton__content, .studio .editor-visual-editor {
  background: none;
  width: auto;
  height: auto;
  max-height: none;
  margin: 0;
  padding: 0;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

body:has(.studio) .block-editor-block-popover {
  display: none !important;
}

.studio-tool {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-tool:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-tool:disabled {
  cursor: default;
  opacity: .32;
}

.studio-tool {
  border-radius: 50%;
  flex: none;
  width: 27px;
  height: 27px;
}

.studio-tool svg {
  fill: currentColor;
}

.studio-tool:hover:not(:disabled) {
  background: var(--studio-quiet);
}

.studio-tool[aria-pressed="true"] {
  background: var(--studio-pressed);
}

.studio-text {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-text:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-text:disabled {
  cursor: default;
  opacity: .32;
}

.studio-text {
  white-space: nowrap;
  border-radius: 14px;
  gap: 5px;
  height: 27px;
  padding-inline: 9px;
  font-weight: 500;
}

.studio-text:hover:not(:disabled), .studio-text[aria-expanded="true"] {
  background: var(--studio-quiet);
}

.studio-text svg {
  fill: currentColor;
}

.studio-pill {
  background: var(--studio-paper);
  height: 32px;
  box-shadow: var(--studio-shadow);
  pointer-events: auto;
  border-radius: 16px;
  align-items: center;
  padding-inline: 2px;
  display: flex;
}

.studio-rule {
  background: light-dark(#e4e4e4, #444);
  width: 1px;
  height: 13px;
  margin-inline: 5px;
}

.studio-header {
  z-index: 5;
  pointer-events: none;
  gap: 7px;
  display: flex;
  position: absolute;
  inset: 10px 10px auto;
}

.studio-header .spacepress-admin-site-icon-link {
  width: 27px;
  height: 27px;
  color: inherit;
  border-radius: 50%;
}

.studio-header .spacepress-admin-site-icon-link svg {
  fill: currentColor;
  width: 18px;
  height: 18px;
}

.studio-header .spacepress-admin-site-icon-link:hover {
  background: var(--studio-quiet);
}

.studio-space .studio-text > span {
  text-overflow: ellipsis;
  max-width: 170px;
  overflow: hidden;
}

.studio-modes {
  gap: 7px;
  display: flex;
}

.studio-space-between {
  flex: 1;
}

.studio-sizes {
  gap: 2px;
}

.studio-segments {
  display: flex;
}

.studio-segments button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-segments button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-segments button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-segments button {
  height: 27px;
  color: var(--studio-soft);
  border-radius: 14px;
  flex: 1;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-segments button svg {
  fill: currentColor;
}

.studio-segments button[aria-pressed="true"] {
  background: var(--studio-pressed);
  color: var(--sp-fg);
}

.studio-status {
  background: #22c04b;
  border-radius: 50%;
  width: 6px;
  height: 6px;
  margin-inline-end: 2px;
}

.studio-status:is([data-state="unsaved"], [data-state="saved"]) {
  background: #e39b18;
}

.studio-split {
  border-radius: 14px;
  gap: 1px;
  display: flex;
}

.studio-split button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-split button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-split button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-split button {
  background: var(--studio-quiet);
  height: 25px;
  color: var(--sp-fg);
  white-space: nowrap;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-split button svg {
  fill: currentColor;
}

.studio-split button:first-child {
  border-radius: 13px 3px 3px 13px;
}

.studio-split button:first-child:disabled {
  opacity: 1;
  color: light-dark(#a5a5a5, #7c7c7c);
}

.studio-split .components-dropdown button {
  border-radius: 3px 13px 13px 3px;
  padding-inline: 4px 6px;
}

.studio-split[data-state="on"] button {
  background: var(--sp-primary);
  color: var(--sp-primary-fg);
}

.studio-split[data-state="on"] button:disabled {
  color: var(--sp-primary-fg);
}

.studio-split[data-state="live"] button {
  color: var(--sp-fg);
  background: light-dark(#dff9e5, #1d4a2a);
}

.studio-split[data-state="live"] button:disabled {
  color: var(--sp-fg);
}

.studio-zoom {
  z-index: 5;
  position: absolute;
  inset-block-end: 10px;
  inset-inline-start: 10px;
}

.studio-zoom .studio-text {
  font-variant-numeric: tabular-nums;
  min-width: 46px;
}

.studio-zoom .studio-text + .studio-tool + .studio-tool {
  margin-inline-start: 6px;
}

.studio-stage {
  overscroll-behavior: contain;
  scrollbar-width: none;
  cursor: default;
  position: absolute;
  inset: 0;
  overflow: auto;
}

.studio-stage::-webkit-scrollbar {
  display: none;
}

.studio-stage[inert] {
  visibility: hidden;
}

.studio-stage[data-panning] {
  cursor: grabbing;
  user-select: none;
}

.studio-stage[data-panning] iframe {
  pointer-events: none;
}

.studio-row-of-pages {
  min-height: 100%;
  width: calc(var(--x, 0px) + (var(--count) * var(--w) + (var(--count) - 1) * var(--gap)) * var(--z, 1) * 1px + var(--tail));
  height: calc(var(--top) + 80px + var(--tall) * var(--z, 1) * 1px);
  position: relative;
}

.studio-board {
  width: calc(var(--w) * var(--z, 1) * 1px);
  position: absolute;
  inset-block-start: var(--top);
  inset-inline-start: calc(var(--x, 0px) + var(--i) * (var(--w) + var(--gap)) * var(--z, 1) * 1px);
}

.studio-board > header {
  height: 27px;
  color: var(--studio-soft);
  align-items: center;
  gap: 5px;
  padding-inline: 1px;
  font-size: 12px;
  display: flex;
  position: absolute;
  inset: auto 0 100%;
}

.studio-board > header svg {
  fill: currentColor;
  flex: none;
}

.studio-board > header[aria-current] {
  color: var(--sp-fg);
}

.studio-board > header .spacepress-unsaved-dot {
  margin: 0;
}

.studio-board__name {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.studio-board__status {
  color: var(--studio-soft);
}

.studio-board__tools {
  opacity: 0;
  margin-inline-start: auto;
  display: flex;
}

.studio-board__tools .studio-tool, .studio-board__tools .components-button.studio-tool {
  width: 22px;
  min-width: 22px;
  height: 22px;
  color: var(--studio-soft);
  border-radius: 50%;
  padding: 0;
}

.studio-board__tools .components-button.studio-tool svg {
  width: 16px;
}

.studio-board:is(:hover, :focus-within, [data-active]) .studio-board__tools {
  opacity: 1;
}

.studio-board__sheet {
  height: calc(var(--h) * var(--z, 1) * 1px);
  background: #fff;
  border-radius: 5px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 0 .5px #0000000f, 0 2px 10px #0000000d;
}

.studio-board__sheet iframe {
  transform: scale(var(--z, 1));
  transform-origin: 0 0;
  border: 0;
  display: block;
}

.studio-board__sheet > button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-board__sheet > button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-board__sheet > button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-board__sheet > button {
  border-radius: 5px;
  width: 100%;
  position: absolute;
  inset: 0;
}

.studio-board__sheet > button:hover {
  box-shadow: inset 0 0 0 1.5px #2f62d68c;
}

.studio-board__sheet > button:focus-visible {
  box-shadow: inset 0 0 0 2px var(--studio-blue);
  outline: 0;
}

.studio-editor {
  width: calc(var(--w) * 1px);
  height: calc(var(--h) * 1px);
  border-radius: calc(5px / var(--z, 1));
  transform: scale(var(--z, 1));
  transform-origin: 0 0;
  opacity: 0;
  pointer-events: none;
  background: #fff;
  position: absolute;
  inset-block-start: var(--top);
  inset-inline-start: calc(var(--x, 0px) + var(--i) * (var(--w) + var(--gap)) * var(--z, 1) * 1px);
  overflow: hidden;
}

.studio-editor:dir(rtl) {
  transform-origin: 100% 0;
}

.studio-editor[data-live] {
  opacity: 1;
}

.studio-editor[data-live]:not([inert]) {
  pointer-events: auto;
}

.studio-block-tools {
  z-index: 2;
  background: var(--studio-paper);
  height: 21px;
  box-shadow: var(--studio-shadow);
  transform: translateX(max(-100% - 8px, var(--bx) * var(--z, 1) * -1px - clamp(14px, var(--x, 0px) - 4px, 44px)));
  border-radius: 7px;
  display: flex;
  position: absolute;
  inset-block-start: calc(var(--top) + var(--by) * var(--z, 1) * 1px);
  inset-inline-start: calc(var(--x, 0px) + (var(--i) * (var(--w) + var(--gap)) + var(--bx)) * var(--z, 1) * 1px);
}

.studio-block-tools button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-block-tools button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-block-tools button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-block-tools button {
  border-radius: 7px;
  width: 20px;
  height: 21px;
}

.studio-block-tools button svg {
  fill: currentColor;
}

.studio-block-tools button:hover {
  background: var(--studio-quiet);
}

.studio-block-tools > .components-dropdown button {
  color: var(--studio-blue);
}

.studio-block-tools > .studio-drag {
  cursor: grab;
  touch-action: none;
}

.studio-block-tools > .studio-drag[aria-pressed] {
  background: var(--studio-blue);
  color: #fff;
}

[data-dragging="pointer"] .studio-block-tools {
  opacity: 0;
}

@media (pointer: coarse) {
  .studio-block-tools {
    height: 38px;
    border-radius: 12px;
    inset-inline-start: calc(var(--x, 0px) + (var(--i) * (var(--w) + var(--gap)) + var(--bx) + var(--bw)) * var(--z, 1) * 1px);
    transform: translate(-100%, calc(-100% - 7px));
  }

  .studio-block-tools:dir(rtl) {
    transform: translate(100%, calc(-100% - 7px));
  }

  .studio-block-tools button {
    border-radius: 12px;
    width: 42px;
    height: 38px;
  }

  .studio-block-tools button svg {
    width: 20px;
    height: 20px;
  }
}

.studio[data-dragging="pointer"] {
  cursor: grabbing;
  user-select: none;
}

.studio[data-dragging="pointer"] iframe {
  pointer-events: none;
}

.studio-drop {
  z-index: 2;
  width: calc(var(--bw) * var(--z, 1) * 1px);
  background: var(--studio-blue);
  pointer-events: none;
  border-radius: 2px;
  height: 3px;
  margin-block-start: -1.5px;
  position: absolute;
  inset-block-start: calc(var(--top) + var(--by) * var(--z, 1) * 1px);
  inset-inline-start: calc(var(--x, 0px) + (var(--i) * (var(--w) + var(--gap)) + var(--bx)) * var(--z, 1) * 1px);
}

.studio-drop[data-upright] {
  width: 3px;
  height: calc(var(--bh) * var(--z, 1) * 1px);
  margin-block-start: 0;
}

.studio-chip {
  z-index: 9;
  pointer-events: none;
  color: #fff;
  width: max-content;
  font: 500 12px/1.3 var(--sp-font-sans);
  background: #1b1b1b;
  border-radius: 11px;
  margin: 14px 0 0 14px;
  padding: 4px 10px;
  position: fixed;
  inset: 0 auto auto 0;
}

.studio-chip small {
  opacity: .75;
  max-width: 220px;
  font-size: 11px;
  font-weight: 400;
  display: block;
}

.studio-panel {
  z-index: 4;
  background: var(--studio-paper);
  max-height: calc(100% - 60px);
  box-shadow: var(--studio-shadow);
  scrollbar-width: none;
  border-radius: 14px;
  position: absolute;
  inset-block-start: 50px;
  overflow: auto;
}

.studio-panel::-webkit-scrollbar {
  display: none;
}

.studio-action {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-action:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-action:disabled {
  cursor: default;
  opacity: .32;
}

.studio-action {
  background: var(--studio-quiet);
  border-radius: 14px;
  min-height: 27px;
  padding-inline: 11px;
  font-weight: 500;
  text-decoration: none;
}

.studio-action:hover:not(:disabled) {
  background: var(--studio-pressed);
}

.studio-outline {
  width: 190px;
  max-height: calc(100% - 110px);
  padding: 5px;
  inset-inline-start: 10px;
}

.studio-outline ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.studio-outline li {
  margin: 0;
}

.studio-outline button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-outline button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-outline button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-outline button {
  text-align: start;
  border-radius: 8px;
  justify-content: flex-start;
  gap: 7px;
  width: 100%;
  min-height: 28px;
  padding-inline: 7px;
}

.studio-outline button svg {
  fill: currentColor;
  flex: none;
}

.studio-outline button span:not(.spacepress-unsaved-dot) {
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  overflow: hidden;
}

.studio-outline button:hover {
  background: var(--studio-quiet);
}

.studio-outline button[aria-current="page"] {
  background: var(--studio-pressed);
}

.studio-outline ul ul {
  border-inline-start: 1px solid light-dark(#e6e6e6, #444);
  margin: 2px 0 2px 14px;
  padding-inline-start: 6px;
}

.studio-outline ul ul button {
  min-height: 23px;
  color: var(--studio-soft);
  text-overflow: ellipsis;
  white-space: nowrap;
  padding-inline: 5px;
  font-size: 12px;
  display: block;
  overflow: hidden;
}

.studio-outline ul ul button[aria-current] {
  color: var(--sp-fg);
  font-weight: 500;
}

.studio-inspector {
  width: 227px;
  padding: 12px;
  font-size: 12px;
  inset-inline-end: 10px;
}

.studio-trail {
  display: flex;
}

.studio-trail ol {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  overflow: hidden;
}

.studio-trail nav {
  flex: 1;
  min-width: 0;
}

.studio-trail li {
  white-space: nowrap;
  min-width: 0;
  margin: 0;
  display: flex;
}

.studio-trail li:not(:last-child) button {
  text-overflow: ellipsis;
  text-align: start;
  min-width: 0;
  display: block;
  overflow: hidden;
}

.studio-trail li:last-child {
  text-overflow: ellipsis;
  flex: none;
  max-width: 60%;
  font-weight: 500;
  display: block;
  overflow: hidden;
}

.studio-trail li + li:before {
  content: "\u203A";
  color: var(--studio-soft);
  margin-inline: 7px;
  font-weight: 400;
}

.studio-trail button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-trail button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-trail button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-trail button {
  color: var(--studio-soft);
}

.studio-trail button:hover {
  color: var(--sp-fg);
}

.studio-arrange {
  background: var(--studio-quiet);
  border-radius: 10px;
  justify-content: space-around;
  margin-block-start: 6px;
  display: flex;
}

.studio-arrange .studio-tool {
  border-radius: 10px;
  flex: 1;
}

.studio-arrange .studio-tool:hover:not(:disabled) {
  background: var(--studio-pressed);
}

.studio-group {
  border-block-start: 1px solid light-dark(#ededed, #3a3a3a);
  gap: 10px;
  margin-block-start: 14px;
  padding-block-start: 14px;
  display: grid;
}

.studio-settings:empty {
  display: none;
}

.studio-row {
  grid-template-columns: 72px minmax(0, 1fr);
  align-items: center;
  gap: 4px;
  display: grid;
}

.studio-row.is-tall {
  align-items: start;
}

.studio-row.is-tall > span {
  padding-block-start: 5px;
}

.studio-row > span {
  color: var(--studio-soft);
}

.studio-row > input[type="text"] {
  width: 100%;
}

.studio-row .studio-segments {
  background: var(--studio-quiet);
  border-radius: 9px;
}

.studio-row .studio-segments button {
  height: 26px;
  color: var(--sp-fg);
  border-radius: 9px;
  padding-inline: 0;
}

.studio-row .studio-segments button[aria-pressed="true"] {
  background: var(--studio-paper);
  box-shadow: 0 0 0 .5px #0000000f, 0 1px 3px #0000001a;
}

.studio-row .studio-segments .components-dropdown {
  flex: 1;
  display: flex;
}

.studio-row .studio-segments .studio-tool {
  border-radius: 9px;
  flex: 1;
  width: auto;
}

.studio :is(.studio-row, .studio-length) input[type="text"] {
  box-sizing: border-box;
  background: var(--studio-quiet);
  min-width: 0;
  height: 26px;
  min-height: 26px;
  box-shadow: none;
  color: inherit;
  font: inherit;
  border: 0;
  border-radius: 8px;
  margin: 0;
  padding: 0 9px;
}

.studio :is(.studio-row, .studio-length) input[type="text"]:focus {
  outline: 1.5px solid var(--studio-blue);
}

.studio .studio-row :is(textarea, select) {
  field-sizing: content;
  box-sizing: border-box;
  resize: none;
  background-color: var(--studio-quiet);
  width: 100%;
  min-width: 0;
  min-height: 26px;
  max-height: 150px;
  box-shadow: none;
  color: inherit;
  font: 400 12px/1.35 var(--sp-font-sans);
  border: 0;
  border-radius: 8px;
  margin: 0;
  padding: 5px 9px;
}

.studio .studio-row :is(textarea, select):focus {
  outline: 1.5px solid var(--studio-blue);
}

.studio-shared {
  color: var(--studio-soft);
}

.studio-shared header {
  justify-content: space-between;
  align-items: center;
  display: flex;
}

.studio-shared strong {
  color: var(--wp-block-synced-color, #7a00df);
  font-weight: 500;
}

.studio-shared p, .studio-shared ul {
  margin: 0;
}

.studio-shared ul {
  padding: 4px 0 0;
  list-style: none;
}

.studio-shared summary {
  cursor: pointer;
}

.studio-length {
  grid-template-columns: minmax(0, 1fr) 38px;
  align-items: center;
  gap: 8px;
  display: grid;
}

.studio-length input[type="text"] {
  text-align: center;
  font-variant-numeric: tabular-nums;
  padding: 0 !important;
}

.studio-length input[type="range"] {
  --fill: calc(var(--at) * 100%);
  appearance: none;
  background: linear-gradient(to right, var(--sp-fg) var(--fill), light-dark(#e8e8e8, #4a4a4a) var(--fill)) center/100% 3px no-repeat;
  cursor: pointer;
  width: 100%;
  height: 16px;
  margin: 0;
}

.studio-length input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  background: #fff;
  border: 0;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  box-shadow: 0 0 0 .5px #00000024, 0 1px 3px #00000040;
}

.studio-length input[type="range"]::-moz-range-thumb {
  background: #fff;
  border: 0;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  box-shadow: 0 0 0 .5px #00000024, 0 1px 3px #00000040;
}

.studio-length input[type="range"]:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
  border-radius: 4px;
}

.studio-swatches {
  flex-wrap: wrap;
  gap: 6px;
  display: flex;
}

.studio-swatches button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-swatches button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-swatches button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-swatches button {
  border-radius: 50%;
  width: 18px;
  height: 18px;
  box-shadow: inset 0 0 0 1px #0000001a;
}

.studio-swatches button[aria-pressed="true"] {
  outline-offset: 1.5px;
  outline: 1.5px solid;
}

.studio-swatches .is-none {
  background: linear-gradient(to top right, #fff calc(50% - 1px), #c5303a calc(50% - 1px) calc(50% + 1px), #fff calc(50% + 1px));
}

.studio-swatches .is-custom {
  background: conic-gradient(#f55, #fb3, #5d5, #3cc, #56f, #d5d, #f55);
}

.studio-ask {
  background: var(--studio-quiet);
  overflow-wrap: anywhere;
  border-radius: 10px;
  gap: 8px;
  padding: 9px;
  display: grid;
}

.studio-ask p {
  margin: 0;
}

.studio-ask > div {
  flex-wrap: wrap;
  gap: 6px;
  display: flex;
}

.studio-ask .studio-action {
  background: var(--studio-paper);
  text-align: start;
  padding-block: 4px;
}

.studio-pictures .studio-ask {
  margin-block-start: 8px;
}

.studio-reset {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-reset:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-reset:disabled {
  cursor: default;
  opacity: .32;
}

.studio-reset {
  color: var(--studio-soft);
  justify-self: start;
  padding-block: 3px;
}

.studio-reset:hover {
  color: var(--sp-fg);
}

.studio-symbols {
  grid-template-columns: repeat(3, 32px);
  gap: 4px;
  display: grid;
}

.studio-symbols .studio-action {
  height: 32px;
  padding: 0;
  font-size: 17px;
}

.studio-pair {
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: 6px;
  display: grid;
}

.studio-pair.is-small {
  grid-auto-columns: auto;
  justify-content: start;
}

.studio-hint {
  max-width: 230px;
  color: var(--studio-soft);
  margin: 0;
  padding: 6px 8px;
  font-size: 12px;
}

.studio-picture {
  background: repeating-conic-gradient(#f3f3f3 0 25%, #fff 0 50%) 0 0/16px 16px;
  border-radius: 8px;
  place-items: center;
  height: 150px;
  display: grid;
  overflow: hidden;
}

.studio-picture img {
  max-width: 100%;
  max-height: 150px;
  display: block;
}

.studio-pictures header {
  align-items: center;
  gap: 6px;
  margin-inline-start: -5px;
  display: flex;
}

.studio-pictures h2 {
  color: inherit;
  font: 500 12px/1.3 var(--sp-font-sans);
  flex: 1;
  margin: 0;
}

.studio-pictures .components-form-file-upload .components-button {
  background: var(--studio-quiet);
  height: 27px;
  min-height: 27px;
  color: inherit;
  font: inherit;
  border-radius: 14px;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-pictures ul {
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
}

.studio-pictures li {
  margin: 0;
}

.studio-pictures li button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-pictures li button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-pictures li button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-pictures li button {
  aspect-ratio: 1;
  background: var(--studio-quiet);
  border-radius: 9px;
  width: 100%;
  padding: 9px;
}

.studio-pictures li button img {
  max-width: 100%;
  max-height: 100%;
}

.studio-pictures li button:hover {
  background: var(--studio-pressed);
}

.studio-pictures li button[aria-pressed="true"] {
  box-shadow: 0 0 0 1.5px var(--sp-fg);
}

.studio-fields > div {
  gap: 10px;
  min-width: 0;
  display: grid;
}

.studio-fields:has(.studio-pictures) {
  border: 0;
  margin-block-start: 0;
  padding-block-start: 0;
}

.studio-fields .sp-ui-content {
  gap: 10px;
  padding: 0;
  font-size: 12px;
}

.studio-fields .sp-ui-content :is(label, legend, .sp-ui-content-label) {
  color: var(--studio-soft);
  font: 400 12px/1.35 var(--sp-font-sans);
}

.studio-fields .sp-ui-content :is(input, textarea) {
  min-height: 26px;
  font: 400 12px/1.4 var(--sp-font-sans);
  padding: 5px 9px;
}

.studio-fields .sp-ui-content-outline span {
  font-weight: 500;
}

.studio-fields {
  --wpds-color-stroke-interactive-neutral: transparent;
  --wpds-color-background-interactive-neutral-weak: var(--studio-quiet);
}

.studio-inspector:has(.studio-pictures) :is(.studio-trail, .studio-arrange) {
  display: none;
}

.studio-preview {
  z-index: 3;
  outline: 0;
  justify-content: center;
  display: flex;
  position: absolute;
  inset: 50px 10px 10px;
}

.studio-preview iframe {
  width: 100%;
  height: 100%;
  box-shadow: var(--studio-shadow);
  background: #fff;
  border: 0;
  border-radius: 9px;
}

.studio-preview[data-phone] iframe {
  width: 390px;
  max-width: 100%;
}

.studio-preview p {
  color: #fff;
  background: #1b1b1b;
  border-radius: 16px;
  margin: 0;
  padding: 8px 14px;
  position: absolute;
  inset-block-end: 14px;
}

.studio-notices {
  z-index: 6;
  pointer-events: none;
  justify-items: center;
  gap: 6px;
  display: grid;
  position: absolute;
  inset: 50px 0 auto;
}

.studio-notices > div {
  background: var(--studio-paper);
  max-width: min(520px, 100% - 20px);
  box-shadow: var(--studio-shadow);
  pointer-events: auto;
  border-radius: 14px;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 14px;
  display: flex;
}

.studio-notices p {
  margin: 0;
}

.studio-notices .studio-action {
  white-space: nowrap;
  flex: none;
}

.studio-notices [data-status="error"] p {
  color: var(--sp-destructive-text);
}

@media (width <= 781px) {
  .studio-notices > div {
    flex-wrap: wrap;
  }

  .studio-notices > div p {
    flex: 100%;
  }
}

.studio-menu .components-popover__content, .studio-live .components-popover__content {
  background: var(--studio-paper);
  box-shadow: var(--studio-shadow);
  color: var(--sp-fg);
  font: 400 13px/1.35 var(--sp-font-sans);
  border-radius: 12px;
}

.studio-menu {
  --wpds-color-background-interactive-brand-strong-active: var(--studio-quiet);
  --wpds-color-background-interactive-brand-strong: var(--studio-quiet);
  --wpds-color-foreground-interactive-brand-strong: var(--sp-fg);
  --wpds-color-foreground-interactive-brand-strong-active: var(--sp-fg);
}

.studio-menu .components-popover__content {
  min-width: 0;
  padding: 5px;
}

.studio-menu .components-popover__content > [role="menu"], .studio-menu .components-dropdown-menu__menu {
  width: auto;
  min-width: 145px;
  padding: 0;
}

.studio-menu .components-menu-group {
  padding: 0;
}

.studio-menu .components-menu-group + .components-menu-group {
  border-color: light-dark(#ededed, #3a3a3a);
  margin-block-start: 5px;
  padding-block-start: 5px;
}

.studio-menu .components-menu-group__label {
  color: var(--studio-soft);
  font: 400 12px/1.3 var(--sp-font-sans);
  text-transform: none;
  padding: 4px 8px;
}

.studio-menu.studio-menu .components-button.components-menu-item__button {
  min-height: 28px;
  font: inherit;
  border-radius: 8px;
  gap: 4px;
  padding: 4px 8px;
  color: inherit !important;
  box-shadow: none !important;
  background: none !important;
}

.studio-menu.studio-menu .components-button.components-menu-item__button:is(:hover, :focus-visible):not(:disabled) {
  background: var(--studio-quiet) !important;
}

.studio-menu.studio-menu .components-button.components-menu-item__button:focus-visible {
  outline: 1.5px solid var(--studio-blue);
  outline-offset: -1.5px;
}

.studio-menu.studio-menu .components-button.components-menu-item__button svg {
  width: 18px;
  height: 18px;
  margin: 0 4px 0 0;
}

.studio-menu .components-menu-item__item {
  white-space: nowrap;
}

.studio-menu .components-menu-item__info-wrapper {
  margin: 0;
}

.studio-menu .components-menu-item__info {
  color: var(--studio-soft);
  margin: 1px 0 0;
  font-size: 11.5px;
}

.studio-live .components-popover__content {
  width: 243px;
  padding: 15px;
  animation: .18s ease-out studio-arrive;
}

.studio-live .components-popover__content strong {
  font-weight: 500;
}

.studio-live .components-popover__content p {
  color: var(--studio-soft);
  margin: 3px 0 13px;
}

.studio-live .components-popover__content .studio-action {
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .studio-live .components-popover__content {
    animation: none;
  }
}

@keyframes studio-arrive {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}

.studio-publish.components-modal__frame {
  width: min(480px, 100%);
}

.studio-publish .studio-publish__lead {
  margin-block: 0 4px;
}

.studio-publish .components-notice {
  margin: 0 0 12px;
}

.studio-publish .components-modal__content {
  padding-block-end: 0;
}

.studio-publish footer {
  background: var(--sp-bg, #fff);
  justify-content: flex-end;
  gap: 8px;
  margin-block-start: 12px;
  padding-block: 14px;
  display: flex;
  position: sticky;
  inset-block-end: 0;
}

.studio-publish li:last-child {
  border: 0;
}

body:has(.studio) .spacepress-admin-notices__snackbar {
  bottom: calc(var(--studio-below, 0px) + 12px);
}

@media (width >= 782px) {
  body:has(.studio) .spacepress-admin-notices__snackbar {
    padding-inline: 250px;
  }
}

@media (width <= 1000px) {
  .studio-space .studio-text > span {
    max-width: 96px;
  }
}

@media (width <= 781px) {
  .studio-header {
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 6px;
    inset-inline: 8px;
  }

  .studio-space .studio-text {
    padding-inline: 6px;
  }

  .studio-space .studio-text > span {
    max-width: 74px;
  }

  .studio-modes {
    order: 1;
  }

  .studio-space-between {
    flex: 0 0 100%;
    order: 2;
    margin-block-start: -6px;
  }

  .studio-version {
    flex: 1 1 0;
    order: 3;
    min-width: 0;
    max-width: max-content;
  }

  .studio-version .components-dropdown {
    min-width: 0;
  }

  .studio-version .studio-text {
    max-width: 100%;
  }

  .studio-version .studio-text > span {
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .studio-save {
    order: 4;
  }

  .studio-rule {
    margin-inline: 2px;
  }
}

@media (width <= 781px) and (width <= 350px) {
  .studio-space .studio-text > span, .studio-rule {
    display: none;
  }

  .studio-version .studio-text {
    gap: 3px;
    padding-inline: 6px;
  }
}

@media (width <= 781px) {
  .studio-split button {
    padding-inline: 9px;
  }

  .studio-sizes {
    display: none;
  }

  .studio-tool {
    width: 30px;
    height: 30px;
  }

  .studio-pill {
    border-radius: 18px;
    height: 36px;
  }

  .studio-segments button, .studio-text {
    height: 30px;
  }

  .studio-stage {
    padding-block-end: var(--studio-below, 0px);
    inset-block-start: 40px;
  }

  .studio-preview {
    inset: 92px 8px 8px;
  }

  .studio-panel, .studio-notices {
    inset-block-start: 92px;
  }

  .studio-outline {
    width: min(260px, 100% - 20px);
  }

  .studio-inspector {
    inset: auto 0 var(--studio-keyboard, 0px);
    width: auto;
    max-height: 52%;
    padding: 8px 14px calc(12px + env(safe-area-inset-bottom));
    z-index: 6;
    border-radius: 18px 18px 0 0;
  }

  .studio-inspector:not([data-open]) .studio-settings, [data-keyboard] .studio-inspector:not(:focus-within) .studio-settings {
    display: none;
  }

  [data-keyboard] .studio-inspector {
    max-height: 30dvh;
  }

  .studio-inspector .studio-trail {
    align-items: center;
  }

  .studio-inspector .studio-sheet-toggle {
    transform: rotate(180deg);
  }

  .studio-inspector[data-open] .studio-sheet-toggle {
    transform: none;
  }

  .studio:is(:has(.studio-inspector), [data-keyboard]) .studio-zoom {
    display: none;
  }
}
`)),document.head.appendChild(e)}});var SY={};At(SY,{Studio:()=>bce});import{unlock as hce}from"@spacepress-admin/admin-toolkit";function bce({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Fs.useRegistry)(),s=(0,_Y.useViewportMatch)("medium","<"),{canvas:a}=wW(),[d,c]=(0,Fe.useState)(null),f=d?.postType===e&&d.postId===t?d:null,u=f?.body??null,m=GG({postType:e,postId:t},u,!!f?.layout,n,o),g=gY(m.enabled),h=(0,Fs.useSelect)(ee=>{let ve=m.enabled&&ee(FE.store).getEntityRecord("postType",e,t);return!!ve&&ve.status==="auto-draft"},[m.enabled,e,t]),w=m.enabled&&g.supported&&!h,[b,x]=(0,Fe.useState)(null);(0,Fe.useEffect)(()=>{h&&x(!0)},[h]);let y=w&&!(b??!!f?.deck),{pages:_,key:v,capture:S}=m,C=_.findIndex(ee=>ee.key===v),E=Math.max(0,C),T=C>=0,P=_.find(ee=>ee.key===v),[A,R]=(0,Fe.useState)(s),[O,N]=(0,Fe.useState)(!1),[L,I]=(0,Fe.useState)(null),[M,j]=(0,Fe.useState)(!1),[B,V]=(0,Fe.useState)(null),[F,G]=(0,Fe.useState)(null),[W,Y]=(0,Fe.useState)(!1),z=A?cY:lY,U=pY({count:Math.max(1,_.length),width:z,all:a,outline:O&&!L,narrow:s,aside:W}),K=fq(u,v,!!f?.layout,y),[J,he]=(0,Fe.useState)({}),re=(0,Fe.useCallback)((ee,ve)=>he(Oe=>Oe[ee]===ve?Oe:{...Oe,[ee]:ve}),[]),ye=Math.max(...(a?_:_.filter(ee=>ee.key===v)).map(ee=>J[ee.key]??0),0),Te=(0,Fs.useSelect)(ee=>{let ve=ee(FE.store).getEntityRecord("root","__unstableBase",void 0);return ve?.home?new URL(ve.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:ce}=g,we=ce&&!ce.outdated&&!ce.items.some(({stale:ee})=>ee)?ce.id:null,ne=ee=>{let ve=m.unsaved.has(ee.key)?CW(ee.key):void 0;return ve?{html:ve}:we?{version:we}:null};(0,Fe.useLayoutEffect)(()=>{if(y)return(0,xp.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,xp.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,xp.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,xp.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[y,s]);let be=(0,Fs.useSelect)(ee=>ee(Rv).getActiveComplementaryArea("core"),[]),le=(0,Fe.useRef)(null);(0,Fe.useLayoutEffect)(()=>{!y||!be||(le.current=be,i.dispatch(Rv).disableComplementaryArea("core"))},[y,be,i]),(0,Fe.useEffect)(()=>{if(y)return()=>{le.current&&i.dispatch(Rv).enableComplementaryArea("core",le.current),le.current=null}},[y,i]);let{enableComplementaryArea:Pe}=(0,Fs.useDispatch)(Rv),at=ee=>{I(null),x(!0),s||setTimeout(()=>void Pe("core",ee))},{reload:pe,save:He}=g;tY({ready:y&&g.ready,build:g.build,draft:g.draft,collect:g.collect});let ae=(0,Fe.useCallback)(()=>{x(!1),pe()},[pe]);(0,Fe.useEffect)(()=>{if(!y)return;let ee=u?.ownerDocument,ve=Oe=>{Oe.key.toLowerCase()!=="s"||!(Oe.metaKey||Oe.ctrlKey)||Oe.shiftKey||Oe.altKey||(Oe.preventDefault(),Oe.stopImmediatePropagation(),He())};return window.addEventListener("keydown",ve,!0),ee?.defaultView?.addEventListener("keydown",ve,!0),()=>{window.removeEventListener("keydown",ve,!0),ee?.defaultView?.removeEventListener("keydown",ve,!0)}},[y,u,He]),(0,Fe.useEffect)(()=>y?RW(He):void 0,[y,He]);let{zoom:Me,stage:We,wheel:ht,show:$,land:Q}=U;(0,Fe.useEffect)(()=>{u?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Me+"px")},[u,Me]),(0,Fe.useEffect)(()=>{if(!y||!We)return;let ee=_t=>ht(_t),ve=u?.ownerDocument.defaultView?.frameElement,Oe=_t=>ht(_t,ve);return We.addEventListener("wheel",ee,{passive:!1}),u?.ownerDocument.addEventListener("wheel",Oe,{passive:!1}),()=>{We.removeEventListener("wheel",ee),u?.ownerDocument.removeEventListener("wheel",Oe)}},[y,We,u,ht]);let Ae=(0,Fe.useRef)(v),oe=(0,Fe.useRef)(null);(0,Fe.useLayoutEffect)(()=>{Ae.current===v||!T||(Ae.current=v,y&&$(E,oe.current?.key===v||a?void 0:La.get(v)?.place.y,!0))},[v,E,T,y,$,a]);let ue=(0,Fe.useRef)(null),Xe=y&&K.ready&&K.height!==void 0&&(T||!a);(0,Fe.useLayoutEffect)(()=>{if(!Xe||!("activeViewTransition"in document))return;let ee=document.activeViewTransition;ee instanceof ViewTransition&&ee.skipTransition()},[Xe,v]),(0,Fe.useEffect)(()=>{if(!Xe||!u||ue.current)return;ue.current=v;let ee=i.select(bp.store),ve=ee.getSelectedBlockClientId(),Oe=ve&&ee.getBlockOrder().length>1?u.querySelector(`[data-block="${ve}"]`):null;Oe&&$(E,Oe.getBoundingClientRect().top)},[Xe,u,v,E,i,$]);let{remember:wt,reselect:dt}=xY({on:y,live:Xe,page:v,body:u,stage:U}),[Kt,Un]=(0,Fe.useState)(!1),ti=(0,Fe.useCallback)(()=>a||s||W?!1:(Y(!0),!0),[a,s,W]),ao=oq({on:Xe&&U.editable&&!L,stage:We,body:u,narrow:s,makeRoom:ti}),Tn=(0,Fs.useSelect)(ee=>!!ee(bp.store).getSelectedBlockClientId(),[]);(0,Fe.useEffect)(()=>{if(Tn||!W)return;let ee=setTimeout(()=>Y(!1),600);return()=>clearTimeout(ee)},[Tn,W]);let Pn=(0,Fe.useRef)(null);(0,Fe.useLayoutEffect)(()=>{if(!Xe||!u){Pn.current=null;return}if(Pn.current===v)return;Pn.current=v;let ee=oe.current?.key===v?oe.current.place:void 0;oe.current=null;let ve=La.get(v);if(ee){ue.current??=v,ao(),Q(E,up(u.ownerDocument,ee));return}!ve||a||(ao(),Q(E,up(u.ownerDocument,ve.place)),dt(ve))},[Xe,u,v,E,a,Kt,Q,dt,ao]),oY({on:y&&U.editable&&!L,live:Xe,page:v,stage:We,body:u});let Wn=(ee,ve,Oe)=>{wt(),$(ve,Oe),s&&N(!1),ee.key!==v&&(Ae.current=ee.id===null||!a?Ae.current:ee.key,m.open(ee))},lo=ee=>{S(),wt();let ve=Xe&&u&&U.editable?pc(u.ownerDocument,U.at()):La.get(v)?.place;U.reset(),h2({canvas:ee}),!ee&&ve&&(oe.current={key:v,place:ve},Pn.current=null,Un(Oe=>!Oe))},Mt=ee=>{ee&&(S(),wt(),$n.current=ee.key===v&&Xe&&u?pc(u.ownerDocument,U.at()):La.get(ee.key)?.place??null,I(ee))},$n=(0,Fe.useRef)(null),To=(0,Fe.useRef)(null),Zo=()=>{let ee=To.current?.();if(I(null),!ee)return;let{page:ve,place:Oe}=ee;if(ve.key===v){Oe&&u&&Q(E,up(u.ownerDocument,Oe)),ao();return}Oe&&(oe.current={key:ve.key,place:Oe}),m.open(ve)},Zi=ee=>{let ve=new URL(ee,window.location.origin).pathname;Mt(_.find(Oe=>Oe.path!==null&&mm(Oe.path)===mm(ve))??P)},et=ee=>{let ve=i.select(bp.store).getSelectedBlockClientId(),Oe=Xe&&u?.ownerDocument.defaultView?.frameElement,_t=ve&&u?.querySelector(`[data-block="${ve}"]`)?.getBoundingClientRect(),In=We?.getBoundingClientRect();if(!Oe||!_t||!In)return U.step(ee);let Jo=Oe.getBoundingClientRect(),co={x:Jo.left-In.left+(_t.left+_t.width/2)*Me,y:Jo.top-In.top+(_t.top+Math.min(_t.height,80)/2)*Me};U.step(ee,co.x>0&&co.x<In.width&&co.y>0&&co.y<In.height?co:void 0)},Jt=(0,Fe.useRef)(null),yn=()=>{N(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,Fe.useEffect)(()=>{if(!O||!s)return;Jt.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ee=Oe=>{let _t=Oe.target;!Jt.current?.contains(_t)&&!_t.closest?.("[data-studio-outline]")&&N(!1)},ve=u?.ownerDocument;return document.addEventListener("pointerdown",ee,!0),ve?.addEventListener("pointerdown",ee,!0),()=>{document.removeEventListener("pointerdown",ee,!0),ve?.removeEventListener("pointerdown",ee,!0)}},[O,s,u]);let nn=ee=>{if(ee.button!==0||ee.pointerType==="touch"||!We||ee.target!==ee.currentTarget&&ee.target!==ee.currentTarget.firstElementChild)return;i.dispatch(bp.store).clearSelectedBlock();let{clientX:ve,clientY:Oe}=ee,{scrollLeft:_t,scrollTop:In}=We,Jo=hc=>We.scrollTo(_t-hc.clientX+ve,In-hc.clientY+Oe),co=()=>{We.removeAttribute("data-panning"),window.removeEventListener("pointermove",Jo),window.removeEventListener("pointerup",co)};We.setAttribute("data-panning",""),window.addEventListener("pointermove",Jo),window.addEventListener("pointerup",co)},Po=(0,Fe.useCallback)(ee=>c(ee),[]),wn=(0,Fe.useMemo)(()=>_.flatMap(ee=>ee.path===null?[]:[ee.link]),[_]),Ws=(0,Fe.useMemo)(()=>({on:y,available:w,body:u,links:wn,report:Po,showStudio:ae,setField:V,whole:F,setWhole:G}),[y,w,u,wn,Po,ae,F]),$e=Xe&&U.editable&&!L;return(0,qt.jsx)(V2.Provider,{value:Ws,children:(0,qt.jsxs)("div",{className:y?"studio":"studio-off","data-narrow":s||void 0,"data-previewing":L?"":void 0,style:{"--top":Bs+"px","--w":z,"--gap":_v,"--count":a?Math.max(1,_.length):1,"--tall":ye,"--tail":U.tail+"px"},children:[y&&(0,qt.jsx)(Rq,{back:(0,qt.jsx)(xG,{postType:e}),previewing:!!L,setPreviewing:ee=>{ee!==!!L&&(ee?Mt(P):Zo())},phone:A,setPhone:R,outline:O,setOutline:N,all:a,setAll:lo,many:_.length>1,narrow:s,versions:g,liveUrl:P&&P.path!==null?P.link:void 0,shareable:g.unsaved,share:()=>j(!0),openTools:()=>at(i.select(bp.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,qt.jsx)("div",{ref:U.setStage,className:y?"studio-stage":"studio-off",inert:y&&L?"true":void 0,onPointerDown:y?nn:void 0,children:(0,qt.jsxs)("div",{className:y?"studio-row-of-pages":"studio-off",children:[y&&(0,qt.jsx)(bq,{switcher:m,homePath:Te,stage:U,all:a,width:z,live:Xe,editorHeight:Xe?K.height:void 0,copyOf:ne,onHeight:re,open:Wn,preview:Mt,openTools:()=>at("edit-post/document")}),(0,qt.jsx)("div",{className:y?"studio-editor":"studio-off","data-live":Xe||void 0,inert:y&&!$e?"true":void 0,style:y?{"--i":a?E:0,"--h":K.height??640}:void 0,children:(!m.enabled||g.ready)&&r}),$e&&u&&(0,qt.jsx)(lq,{body:u,index:a?E:0,height:K.height})]})}),y&&O&&!L&&(0,qt.jsx)(jq,{switcher:m,homePath:Te,body:Xe?u:null,height:K.height,region:Jt,close:yn,open:Wn,reveal:ee=>{$(E,ee),s&&N(!1)}}),$e&&u&&(0,qt.jsx)(Oq,{body:u,height:K.height,locked:!!f?.locked,field:B,narrow:s}),y&&L&&(0,qt.jsx)(Wq,{switcher:m,start:L,from:$n.current,shown:To,phone:A,copyOf:ne,exit:()=>I(null)},L.key),y&&!L&&(0,qt.jsxs)("div",{role:"group","aria-label":(0,mc.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,qt.jsx)(gt,{icon:FR,label:(0,mc.__)("Zoom out","spacepress-admin"),onClick:()=>et(-1)}),(0,qt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,mc.__)("Fit to the window","spacepress-admin"),onClick:U.fit,children:[Math.round(Me*100),"%"]}),(0,qt.jsx)(gt,{icon:Pl,label:(0,mc.__)("Zoom in","spacepress-admin"),onClick:()=>et(1)}),_.length>1&&(0,qt.jsx)(gt,{icon:sf,label:a?(0,mc.__)("Edit one page","spacepress-admin"):(0,mc.__)("Show all pages","spacepress-admin"),pressed:a,onClick:()=>lo(!a)})]}),y&&(0,qt.jsx)(Vq,{}),y&&g.reviewing!==null&&(0,qt.jsx)(Gq,{id:g.reviewing,versions:g,close:g.closeReview,look:Zi},g.reviewing),M&&(0,qt.jsx)(MG,{close:()=>j(!1)})]})})}var Fe,bp,vY,_Y,FE,Fs,xp,mc,qt,Rv,RY=p(()=>{"use strict";Fe=l(D(),1),bp=l(kn(),1),vY=l(Ai(),1),_Y=l(Ho(),1),FE=l(St(),1),Fs=l(Ce(),1),xp=l(Jl(),1),mc=l(ke(),1);Ge();AG();tv();qG();Ni();nE();cq();xq();gE();Ts();kq();Lq();Hq();zq();bv();$q();qq();nY();Is();cE();rY();uY();hY();yY();wY();qt=l(k(),1),{interfaceStore:Rv}=hce(vY.privateApis)});function CY(e){return(0,kY.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(RY(),SY)),import("@spacepress-admin/schema")]);return{default:o=>(0,jE.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,jE.jsx)(e,{...o})})}})}var kY,jE,EY=p(()=>{"use strict";kY=l(D(),1),jE=l(k(),1)});var TY=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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

.spacepress-unsaved-dot {
  background: var(--wp-admin-theme-color);
  border-radius: 50%;
  flex: none;
  width: 8px;
  height: 8px;
  margin-inline-start: 6px;
  display: inline-block;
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
`)),document.head.appendChild(e)}});import{useNavigate as xce,privateApis as yce}from"@wordpress/route";import{unlock as wce,useRouter as vce}from"@spacepress-admin/admin-toolkit";function PY(e,t,n){let o=xce(),r=vce(),i=_ce(),s=(0,Ka.useRef)(t?null:e??null);(0,Ka.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Ka.useCallback)(f=>{o({to:n(f.postType,f.postId)})},[o,n]),d=e&&!lc(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Ka.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Ka,_ce,IY=p(()=>{"use strict";Ka=l(D(),1);tv();({useCanGoBack:_ce}=wce(yce))});function Sce(){let e=(0,MY.useSelect)(t=>t(AY.store).get("core","showIconLabels"),[]);(0,NY.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var NY,MY,AY,OY,LY=p(()=>{"use strict";NY=l(D(),1),MY=l(Ce(),1),AY=l($w(),1);OY=Sce});import{useNavigate as Rce}from"@wordpress/route";function HY(e,t,n){let o=Rce(),r=(0,kv.useRef)(null),i=(0,DY.useSelect)(s=>{let a=s(VY.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,kv.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var kv,DY,VY,BY=p(()=>{"use strict";kv=l(D(),1),DY=l(Ce(),1),VY=l(St(),1)});function zY(e,t){let n=(0,Cv.useSelect)(r=>{let i=r(jY.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!kce.includes(i.code))return null;let s=r(zE.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,Cv.useDispatch)(zE.store);(0,FY.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var FY,Cv,jY,zE,kce,UY=p(()=>{"use strict";FY=l(D(),1),Cv=l(Ce(),1),jY=l(St(),1),zE=l(xr(),1),kce=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Cce,useLinkProps as Ece}from"@wordpress/route";import{unlock as Tce,SiteIconBackButton as Pce}from"@spacepress-admin/admin-toolkit";function WY(){let{permalink:e,label:t}=(0,Vm.useSelect)(o=>{let r=o(js.store),i=r.getCurrentPostType(),s=i?o($Y.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Vt.jsx)(js.PluginMoreMenuItem,{icon:ha,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,yp.__)("View post","spacepress-admin")}):null}function Oce({to:e}){let t=Ud(),n=(0,Xa.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Yo.useEffect)(()=>{if(t)return i2(!0),()=>i2(!1)},[t]),t?.compact?(0,Vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,yp.__)("Dashboard","spacepress-admin"),children:[(0,Vt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:wi,label:(0,yp.__)("Go back","spacepress-admin"),onClick:()=>Kl("admin")}),(0,Vt.jsx)(js.PluginMoreMenuItem,{icon:Il,onClick:()=>Kl("palette"),children:(0,yp.__)("Search","spacepress-admin")}),n&&(0,Vt.jsx)(WY,{})]}):(0,Vt.jsxs)(Vt.Fragment,{children:[!t&&(0,Vt.jsx)(Pce,{to:e,canRestore:()=>!pw()}),n&&(0,Vt.jsx)(WY,{})]})}function Lce(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Dce({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);OY(),HY(t,n,i),zY(t,n);let a=Cce(),d=(0,Yo.useRef)(),c=(0,Xa.useRefEffect)(L=>{L.inert=!0;function I(){r!==null&&a({to:s})}return L.parentElement?.addEventListener("click",I),()=>{L.parentElement?.removeEventListener("click",I),L.inert=!1}},[a,s,r]),{page:f,site:u,pageStyles:m,images:g,body:h,setBody:w,deck:b,styleRef:x,focusRef:y,revisionsRef:_}=EG(t,n,o),v=iG(h,t,n,o),{report:S}=oo();(0,Yo.useEffect)(()=>S({postType:t,postId:n,body:u?h:null,layout:!!u?.layout,locked:v.mode==="content",deck:!!f&&b}),[S,t,n,h,u,f,v.mode,b]);let C=(0,Xa.useMergeRefs)([x,y,o?c:null,d,w]),E=(0,Yo.useRef)(null),T=Ece({to:s}),P=(0,Xa.usePrevious)(o)??o;(0,Yo.useEffect)(()=>{o!==P&&(o?E.current?.focus():d.current?.focus())},[o,P]);let A=PY({postType:t,postId:n},o,i),R=(0,Vm.useSelect)(L=>L(js.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:O}=(0,Vm.useDispatch)(js.store);(0,Yo.useLayoutEffect)(()=>{R&&O("post-only")},[R,O]);let N=(0,Yo.useMemo)(()=>({...e,...A,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,A,v.mode]);return!t||!n?null:(0,Vt.jsxs)("div",{ref:_,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Vt.jsxs)(Ice,{postType:t,postId:n,settings:N,styles:e.styles,forceDisableBlockTools:o,contentRef:C,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Vt.jsx)(Mce,{children:(0,Vt.jsx)(TG,{canvas:v,page:f,site:u,pageStyles:m,body:h,deck:b,children:(0,Vt.jsx)(Oce,{to:Lce(t,n,s)})})}),u&&g.map((L,I)=>(0,Vt.jsx)(Y$,{postId:n,postType:t,slot:L,interact:v.mode==="interact"},n+":"+I)),(0,Vt.jsx)(Ace,{})]}),v.fixed&&(0,Vt.jsx)(o$,{}),v.mode==="interact"&&(0,Vt.jsx)(aG,{body:h,exit:v.exit}),(0,Vt.jsx)(Nce,{isActive:!o}),o&&r!==null&&(0,Vt.jsx)("a",{...T,className:X("spacepress-admin-site-editor__hyperlink",T.className),"aria-label":(0,yp.__)("Edit","spacepress-admin"),ref:E})]})}var Yo,$Y,Vm,js,yp,Xa,Vt,Ice,Nce,Mce,Ace,Vce,GY,qY=p(()=>{"use strict";Re();Ht();Ge();sw();Yo=l(D(),1),$Y=l(St(),1),Vm=l(Ce(),1),js=l(Ai(),1),yp=l(ke(),1),Xa=l(Ho(),1);hw();YW();XW();xw();F$();K$();PG();J2();Ni();EY();Ts();TY();IY();LY();BY();UY();Vt=l(k(),1),{Editor:Ice,FullscreenMode:Nce,BackButton:Mce,PreferencesModal:Ace}=Tce(js.privateApis);Vce=(0,Yo.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Vt.jsx)(Dce,{...r,entityEditorPath:n})}return{default:t(e(o))}}),GY=CY(Vce)});function Hm({children:e}){return(0,YY.jsx)(eo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var YY,UE=p(()=>{"use strict";Ea();YY=l(k(),1)});import{unlock as Hce}from"@spacepress-admin/admin-toolkit";function Fce({settings:e,template:t,postType:n,postId:o}){let r=(0,Ev.useRef)(null);return(0,zs.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,zs.jsx)(Yi.BlockContextProvider,{value:{postId:o,postType:n},children:(0,zs.jsx)(Bce,{value:t,settings:e,children:(0,zs.jsx)(Yi.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,zs.jsxs)(KY.Disabled,{children:[(0,zs.jsx)(Yi.__unstableEditorStyles,{styles:e.styles}),(0,zs.jsx)(Yi.BlockList,{renderAppender:!1})]})})})})})}var Ev,KY,Yi,zs,Bce,jce,XY,ZY=p(()=>{"use strict";Ev=l(D(),1),KY=l(st(),1),Yi=l(kn(),1);hw();zs=l(k(),1),{ExperimentalBlockEditorProvider:Bce}=Hce(Yi.privateApis);jce=(0,Ev.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Fce))}}),XY=jce});function WE({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,QY.jsx)("iframe",{src:t.toString(),title:(0,JY.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var JY,QY,eK=p(()=>{"use strict";JY=l(ke(),1),QY=l(k(),1)});var nK=ut((vZe,tK)=>{"use strict";tK.exports=window.wp.blockSerializationDefaultParser});function zce(e){let t=(0,Us.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Us.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Us.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Us.createBlock)("core/html",{content:e})]}function oK(e,t,n){if(!jm(e))return;let o=(0,Tv.select)($E.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Us.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?zce(s.originalContent):[s]);(0,Tv.dispatch)($E.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Us,$E,Tv,rK=p(()=>{"use strict";Us=l(Vi(),1),$E=l(St(),1),Tv=l(Ce(),1);Dv()});import{unlock as Uce}from"@spacepress-admin/admin-toolkit";function*sK(e){for(let t of e)yield t,t.innerBlocks&&(yield*sK(t.innerBlocks))}function GE(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function iK(e){return e?aK((0,qE.parse)(e)):void 0}async function aK(e){let t=[];for(let n of sK(e))if(n.blockName==="core/navigation"){t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Co.resolveSelect)(Eo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>iK(GE(r)))):t.push(Uce((0,Co.resolveSelect)(Eo.store)).getNavigationFallbackId().then(r=>(0,Co.resolveSelect)(Eo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>iK(GE(i)))))}else n.blockName==="core/page-list"&&t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Wce(e){if(e)return Promise.allSettled([(0,Co.resolveSelect)(Eo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Co.resolveSelect)(Eo.store).getEntityRecord("root","globalStyles",e)])}async function Bm(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new wp("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Co.resolveSelect)(Eo.store).getEntityRecord("postType",t,n).then(o=>{let r=GE(o),i=r?(0,qE.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&oK(t,n,r),aK(i)}),(0,Co.resolveSelect)(Eo.store).canUser("update",{kind:"root",name:"site"}),(0,Co.resolveSelect)(Eo.store).__experimentalGetCurrentGlobalStylesId().then(Wce),(0,Co.resolveSelect)(Eo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Co,Eo,qE,wp,YE=p(()=>{"use strict";Co=l(Ce(),1),Eo=l(St(),1),qE=l(nK(),1);rK();wp=class extends Error{}});var dK={};At(dK,{default:()=>cK});import{privateApis as $ce}from"@wordpress/route";import{unlock as Gce}from"@spacepress-admin/admin-toolkit";function Yce(e){return"url"in e?(0,gc.jsx)(WE,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,gc.jsx)(XY,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,gc.jsx)(GY,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function cK({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=qce({from:e})??{},[o,r]=(0,Fm.useState)(),[i,s]=(0,Fm.useState)({isLoaded:!1,template:[]});if((0,Fm.useEffect)(()=>{let c=!1;return t&&Kce(t,n).then(f=>{c||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof wp){c||r(f);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Yce,...d}=t;return i.isLoaded?(0,gc.jsx)(a,{...d,template:i.template??[]}):(0,gc.jsx)(Hm,{children:(0,gc.jsx)(lK.ProgressBar,{})})}var Fm,lK,gc,qce,Kce,pK=p(()=>{"use strict";Fm=l(Se(),1),lK=l(st(),1);qY();UE();ZY();eK();YE();gc=l(k(),1),{useLoaderData:qce}=Gce($ce);Kce=async(e,t)=>{try{await(t??Bm(e))}catch(o){if(!t||!(o instanceof wp))throw o;await Bm(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var IK=l(sT(),1),NK=l(Ir(),1);var pT=l(St(),1),uT=l(Ce(),1),fT=l(Lv(),1);Dv();var mT=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,uT.select)(pT.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&jm(c));return t(a?{...e,path:(0,fT.addQueryArgs)(n,{_embed:"author"})}:e)};var Mv=l(D(),1),Xo=l(Ce(),1),xJe=l(bc(),1);import{privateApis as Rde}from"@wordpress/route";import{unlock as kde}from"@spacepress-admin/admin-toolkit";var nT=l(D(),1),vK=l(bc(),1);Re();var _K=l(ke(),1),QE=l(Ce(),1),eT=l(St(),1);import{privateApis as cde}from"@wordpress/route";import{Page as dde,useColorPreference as pde,unlock as ude}from"@spacepress-admin/admin-toolkit";Re();var Yt=l(D(),1);Ht();var Pv=l(bc(),1);Ge();var Ki=l(st(),1),fK=l(St(),1),vp=l(ke(),1),Iv=l(Ho(),1),mK=l(My(),1),ei=l(Ce(),1),Nv=l(xr(),1),gK=l(c5(),1);import{NavigableRegion as Xce,useColorPreference as Zce,Page as Jce,unlock as Qce,EntityValidityProvider as ede,formatDocumentTitle as uK,useRouterState as XE,useSiteName as tde}from"@spacepress-admin/admin-toolkit";import{speak as nde}from"@wordpress/a11y";import{privateApis as ode}from"@wordpress/route";var Yl=l(D(),1);Ea();var Aa=l(ke(),1),n2=l(Ce(),1);Ge();yo();Re();Ht();var dU=l(st(),1);Ge();var eU=l(D(),1),tU=l(st(),1),nU=l(k(),1);import{privateApis as Oie}from"@wordpress/route";import{unlock as Lie}from"@spacepress-admin/admin-toolkit";var{createLink:Die}=Lie(Oie);function Vie(e,t){return(0,nU.jsx)(tU.__experimentalItem,{as:"a",ref:t,...e})}var Hie=(0,eU.forwardRef)(Vie),Bie=Die(Hie),$y=Bie;var aU=l(D(),1);Ht();Ea();var qy=l(st(),1),lU=l(ke(),1);Ge();Ht();var oU=l(k(),1);function A5({badge:e}){return e==null||e===""?null:(0,oU.jsx)(mC,{children:String(e)})}var cU=l(te(),1);Ge();var Gy={home:vi,dashboard:vi,page:ba,pages:ba,post:Sd,verse:Sd,book:hd,docs:hd,postContent:hd,postList:Yx,list:Yx,listView:Px,table:xf,database:xf,grid:ud,image:fs,media:fs,brush:ma,calendar:KS,design:ma,settings:Fo,cog:Fo,gear:Fo,clock:sy,location:Nx,star:yd,person:$x,mail:mx,people:xa,pin:ek,users:xa,plugins:gd,postAuthor:$x,comment:ds,comments:ds,commentContent:ds,envelope:mx,store:Nl,commerce:Nl,cart:Nl,products:Nl,globe:us,globals:us,shield:xd,starEmpty:yd,identity:xd,lock:WR,mapMarker:Nx,key:DR,tool:ya,tools:ya,chartBar:ga,analytics:ga,layout:HR,box:$S,archive:Nu,bell:Ou,tag:Sk,time:sy,category:Xb,code:dx,file:bx,wordpress:kf,styles:wd,navigation:Dx,payment:fd,paragraph:Hx,"admin-home":vi,"admin-page":ba,"admin-post":Sd,"admin-media":fs,"admin-comments":ds,"admin-appearance":ma,"admin-plugins":gd,"admin-users":xa,"admin-tools":ya,"admin-settings":Fo,"admin-generic":Fo,"admin-site":us,"admin-site-alt3":us,"admin-network":us,"admin-customizer":wd,"admin-links":Dx,"book-alt":hd,"chart-bar":ga,"chart-area":ga,"chart-line":ga,"chart-pie":ga,"editor-code":dx,"editor-table":xf,"grid-view":ud,"list-view":Px,"media-document":bx,"media-archive":Nu,"shield-alt":xd,"wordpress-alt":kf,groups:xa,networking:us,"products-alt":Nl,money:fd,"money-alt":fd,art:ma,category_icon:Xb};function rU(e){let t=e.trim();if(t){if(Object.hasOwn(Gy,t))return Gy[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(Gy,n))return Gy[n]}}}var Fie={dashboard:vi,settings:Fo,"settings-general":Fo,"settings-users":xa,"settings-reading":Hx,"settings-discussion":ds,"settings-plugins":gd,"settings-tools":ya,"settings-deployments":Nu,"settings-experiments":ya,page:ba,post:Sd,plugins:gd,attachment:fs,media:fs,comment:ds,comments:ds,globals:us,tools:ya,users:xa,"users-identity":xd,classic:kf,finance:fd};function iU(e){for(let[t,n]of Object.entries(Fie))e(t,{icon:n})}var Ti=l(k(),1);function sU(e){return(0,aU.isValidElement)(e)&&(e.type===cU.SVG||e.type==="svg")}function O5(e){if(sU(e))return(0,Ti.jsx)(it,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Ti.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=rU(e);if(sU(t))return(0,Ti.jsx)(it,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,Ti.jsx)(qy.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function Yy(){return(0,Ti.jsx)(it,{icon:(0,lU.isRTL)()?rR:aR})}function Ta({icon:e,badge:t,trailing:n,children:o}){return(0,Ti.jsxs)(eo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[O5(e),(0,Ti.jsx)(qy.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,Ti.jsx)(A5,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Dd=l(k(),1);function Yf({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,Dd.jsx)(Ta,{icon:t,badge:o,children:n});return s?(0,Dd.jsxs)(dU.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:X("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,Dd.jsx)(it,{icon:FS,size:20})]}):(0,Dd.jsx)($y,{to:r,className:X("spacepress-admin-sidebar-navigation-item",e),children:a})}Re();var pU=l(st(),1);var Ky=l(k(),1);function L5({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,Ky.jsx)(pU.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Ky.jsx)(Ta,{icon:n,badge:r,trailing:(0,Ky.jsx)(Yy,{}),children:o})})}Re();var uU=l(D(),1);Ht();var Vd=l(st(),1);Ge();var fU=l(Ho(),1),mU=l(Ce(),1);yo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var vs=l(k(),1),jie=.2;function D5({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,mU.useSelect)(f=>f(Le).getMenuItems(),[]),d=(0,uU.useMemo)(()=>a.filter(f=>f.parent===t),[a,t]),c=(0,fU.useReducedMotion)();return(0,vs.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,vs.jsx)(Vd.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,vs.jsx)(Ta,{icon:n,badge:r,trailing:(0,vs.jsx)(it,{icon:tR,className:X("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,vs.jsx)(Vd.__unstableAnimatePresence,{initial:!1,children:i&&(0,vs.jsx)(Vd.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:jie,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,vs.jsx)(Yf,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Xy=l(k(),1);function V5({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,Xy.jsx)($y,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Xy.jsx)(Ta,{icon:n,badge:r,trailing:(0,Xy.jsx)(Yy,{}),children:o})})}Ht();Ea();var Hd=l(st(),1),Zy=l(ke(),1);Ge();var hU=l(Ho(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Pa=l(k(),1);import{useNavigate as zie}from"@wordpress/route";var Uie=.3,gU=e=>({x:e==="forward"?100:-100,opacity:0}),Wie={initial:gU,animate:{x:0,opacity:1},exit:gU};function H5({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,Zy.isRTL)()?Hu:El,c=(0,hU.useReducedMotion)(),f=zie(),u=async m=>{m.preventDefault(),await f({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,Pa.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Pa.jsx)(Hd.__unstableAnimatePresence,{initial:!1,children:(0,Pa.jsxs)(Hd.__unstableMotion.div,{custom:o,variants:Wie,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:Uie,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Pa.jsxs)(eo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Pa.jsx)(ot,{icon:d,onClick:u,label:(0,Zy.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Pa.jsx)(Hd.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Ht();Ea();var bU=l(st(),1);Ge();var Kf=l(ke(),1),xU=l(Se(),1),yU=l(Ce(),1),wU=l(St(),1);yo();import{Link as $ie}from"@wordpress/route";import{unlock as Gie}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var mn=l(k(),1),{Menu:$l}=Gie(bU.privateApis);function qie(){let{currentUser:e,logoutUrl:t}=(0,yU.useSelect)(i=>{let{getCurrentUser:s}=i(wU.store),{getDashboardContext:a}=i(Le);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,xU.useState)();return(0,mn.jsx)(Wl.Provider,{delay:0,children:(0,mn.jsxs)(Wl.Root,{children:[(0,mn.jsxs)($l,{onOpenChange:()=>{},children:[(0,mn.jsx)($l.TriggerButton,{render:(0,mn.jsx)(Wl.Trigger,{"aria-label":(0,Kf.__)("Account","spacepress-admin"),render:(0,mn.jsx)(Fn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,mn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,mn.jsx)(it,{size:22,icon:gR})})}),(0,mn.jsxs)($l.Popover,{children:[(0,mn.jsx)($l.Item,{render:(0,mn.jsx)($ie,{to:"/profile"}),children:(0,mn.jsx)($l.ItemLabel,{children:(0,Kf.__)("Profile","spacepress-admin")})}),(0,mn.jsx)($l.Item,{render:(0,mn.jsx)("a",{href:t}),children:(0,mn.jsx)($l.ItemLabel,{children:(0,Kf.__)("Log out","spacepress-admin")})})]})]}),(0,mn.jsx)(Wl.Popup,{children:(0,Kf.__)("Account","spacepress-admin")})]})})}var vU=qie;Re();Ht();var ew=l(Ce(),1),Na=l(ke(),1),GU=l(St(),1),qU=l(Jy(),1);Ge();var jd=l(RU(),1),YU=l(My(),1),Z5=l(Lv(),1);Qf();import{SiteIconLink as sse}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Pi=l(k(),1),ase={displayShortcut:jd.displayShortcut.primary("k"),ariaKeyShortcut:jd.rawShortcut.primary("k"),label:jd.shortcutAriaLabel.primary("k")};function lse(){let{homeUrl:e,siteTitle:t}=(0,ew.useSelect)(a=>{let{getEntityRecord:d}=a(GU.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,Z5.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,ew.useDispatch)(YU.store),o=(0,Na.__)("Open command palette","spacepress-admin"),r=Gl(),i,s;return r?r==="/"?(i={href:K5(e,r),"aria-label":(0,Na.__)("Back to site","spacepress-admin")},s=(0,Na.__)("\u2190 Back to site","spacepress-admin")):(i={href:K5(e,r),"aria-label":(0,Na.sprintf)((0,Na.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,Z5.filterURLForDisplay)(e):"/"),(0,Pi.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Pi.jsx)(sse,{to:"/","aria-label":(0,Na.__)("Go to the Dashboard","spacepress-admin")}),(0,Pi.jsx)(Tf,{...i,className:X("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,Pi.jsxs)("span",{children:[(0,Pi.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,qU.decodeEntities)(t)}),(0,Pi.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,Pi.jsx)(mr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Pi.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Il,onClick:()=>n(),size:"compact",label:o,shortcut:ase})})]})}var KU=lse;var em=l(D(),1),JU=l(Ce(),1);yo();import{useMatches as dse}from"@spacepress-admin/admin-toolkit";var XU=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},cse=(e,t,n)=>{if(!n||n===e)return!1;let o=XU(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},tw=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=XU(e),r=null,i=0;for(let s of t)s.to&&cse(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},zd=(e,t)=>e?t.find(n=>n.id===e):void 0,J5=(e,t)=>{let n=zd(zd(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:J5(n.id,t)},ZU=(e,t)=>{let n=zd(zd(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},Q5=(e,t)=>{let n=zd(e,t);if(n)return n.parent_type==="submenu"?n.id:Q5(zd(n.parent,t)?.id,t)};var pse=(e,t)=>{if(e)return e.parent_type==="drilldown"?J5(e.id,t):Q5(e.id,t)},e2=(e,t)=>{let n=tw(e,t);return[pse(n,t),ZU(n?.id,t)]};function QU(){let e=dse(),t=(0,JU.useSelect)(a=>a(Le).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,em.useState)(()=>e2(n,t)[0]),[i,s]=(0,em.useState)(()=>e2(n,t)[1]);return(0,em.useEffect)(()=>{let[a,d]=e2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Ht();var tW=l(st(),1);Ge();var Ma=l(ke(),1);import{Link as use}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var zr=l(k(),1),fse={info:OR,warning:ZS,star:wk,bell:Ou},eW={primary:"solid",secondary:"outline",link:"minimal"},mse={info:(0,Ma.__)("Information","spacepress-admin"),warning:(0,Ma.__)("Warning","spacepress-admin"),urgent:(0,Ma.__)("Urgent","spacepress-admin"),error:(0,Ma.__)("Error","spacepress-admin")},gse={info:"info",warning:"warning",urgent:"error",error:"error"};function nW({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?fse[e.icon]:void 0,n=e.action?.style&&eW[e.action.style]?eW[e.action.style]:"outline";return(0,zr.jsx)(tW.Notice,{status:gse[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,zr.jsxs)(mr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,zr.jsx)(it,{icon:t,size:24,"aria-label":(0,Ma.sprintf)((0,Ma.__)("%s notification","spacepress-admin"),mse[e.severity]||e.severity)}),(0,zr.jsxs)(mr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,zr.jsxs)(mr,{direction:"column",children:[(0,zr.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,zr.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,zr.jsx)(Fn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,zr.jsx)(use,{to:e.action.url}),children:e.action.text})]})]})})}var oW=l(D(),1);Ea();var nw=l(ke(),1),ow=l(st(),1),ql=l(k(),1);import{Page as hse}from"@spacepress-admin/admin-toolkit";var Rs=class extends oW.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,ql.jsx)(hse,{title:(0,nw.__)("Something went wrong","spacepress-admin"),children:(0,ql.jsxs)(eo,{direction:"column",gap:4,align:"flex-start",children:[(0,ql.jsx)("div",{style:{width:"100%"},children:(0,ql.jsx)(ow.Notice,{status:"error",isDismissible:!1,children:(0,nw.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,ql.jsx)(ow.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,nw.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var rw=l(D(),1);Ht();var rW=l(Ce(),1),iw=l(ke(),1),iW=l(st(),1);yo();var tn=l(k(),1);import{Link as bse,useNavigate as xse}from"@wordpress/route";import{unlock as yse}from"@spacepress-admin/admin-toolkit";var{Menu:yr}=yse(iW.privateApis);function sW(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function aW(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!sW(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function wse(e){if(!(e.callback||!e.to))return sW(e)?(0,tn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,tn.jsx)(bse,{to:e.to})}function vse(e,t){return(0,tn.jsx)(yr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:aW(e,t),children:e.label?(0,tn.jsx)(yr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function _se(e,t){return(0,tn.jsxs)(rw.default.Fragment,{children:[(0,tn.jsx)(yr.Separator,{}),(0,tn.jsxs)(yr.Group,{children:[e.label&&(0,tn.jsx)(yr.GroupLabel,{children:e.label}),t2(e.children,t)]})]},`group-${e.id}`)}function Sse(e,t){return(0,tn.jsxs)(yr,{children:[(0,tn.jsx)(yr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,tn.jsx)(yr.ItemLabel,{children:e.label})}),(0,tn.jsx)(yr.Popover,{children:t2(e.children,t)})]},`submenu-${e.id}`)}function t2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?_se({...n,children:o},t):Sse({...n,children:o},t):vse(n,t)})}function Rse({icon:e,item:t}){let[n,o]=(0,rw.useState)(!1),r=aW(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,tn.jsx)(ot,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,iw.sprintf)((0,iw.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:wse(t)})}function kse({parent:e,icon:t,label:n}){let o=(0,rW.useSelect)(s=>s(Le).getMetaMenuItems(e),[e]),r=o.length,i=xse();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,tn.jsx)(Rse,{icon:t,item:o[0]}):(0,tn.jsxs)(yr,{children:[(0,tn.jsx)(yr.TriggerButton,{render:(0,tn.jsx)(ot,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,tn.jsx)(yr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:t2(o,i)})]})}var lW=kse;var Wt=l(k(),1),cW=["home","content","commerce","data","site","extensions"],dW={content:(0,Aa.__)("Content","spacepress-admin"),commerce:(0,Aa.__)("Commerce","spacepress-admin"),data:(0,Aa.__)("Data","spacepress-admin"),site:(0,Aa.__)("Manage","spacepress-admin"),extensions:(0,Aa.__)("Extensions","spacepress-admin"),system:(0,Aa.__)("System","spacepress-admin")};function Cse(e,t){return t||(e in dW?dW[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Ese(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Cse(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!cW.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...cW,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Tse(){let e=(0,n2.useSelect)(b=>b(Le).getCurrentNudge(),[]),[t,n]=(0,Yl.useState)(),[o,r,i,s]=QU(),a=(0,n2.useSelect)(b=>b(Le).getMenuItems(),[]),d=(0,Yl.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",f=({id:b,direction:x})=>{n(x),r(b)},u=b=>{s(i===b?void 0:b)},m=(0,Yl.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Yl.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,Wt.jsx)(D5,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>u(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Wt.jsx)(L5,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:f,children:b.label},b.id):b.parent_type==="submenu"?(0,Wt.jsx)(V5,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Wt.jsx)(Yf,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),w=(0,Yl.useMemo)(()=>d?null:Ese(m),[d,m]);return(0,Wt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Wt.jsx)(KU,{}),(0,Wt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Wt.jsx)(H5,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:f,content:w?(0,Wt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(b=>(0,Wt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Wt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Wt.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Wt.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,Wt.jsx)(Rs,{children:(0,Wt.jsx)(nW,{nudge:e})}),(0,Wt.jsx)(eo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Wt.jsxs)(eo,{direction:"row",align:"center",justify:"space-between",children:[(0,Wt.jsx)(vU,{}),(0,Wt.jsx)(eo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Wt.jsx)(lW,{parent:"wp-logo",icon:Zu,label:(0,Aa.__)("Help","spacepress-admin")})})]})})]})}var o2=Tse;var Xl=l(My(),1),Zl=l(Se(),1),Wd=l(ke(),1);sw();var aw=l(Ce(),1);import{useNavigate as Ise}from"@wordpress/route";yo();function Nse(){let e=Ise(),t=(0,aw.useSelect)(o=>o(Le).getMenuItems(),[]);return{commands:(0,Zl.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Wd._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Wd.sprintf)((0,Wd.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:O5(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,f=c?c.to:a.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function fW(){return(0,Xl.useCommandLoader)({name:"spacepress-admin/navigate",hook:Nse}),null}function mW(){let e=(0,aw.useRegistry)(),t=Ud(),n=(0,Zl.useRef)(!1);(0,Zl.useLayoutEffect)(()=>uW(()=>{n.current=!0,e.dispatch(Xl.store).open()}),[e]),(0,Zl.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Xl.store).isOpen()?n.current||(e.dispatch(Xl.store).close(),Kl("palette")):n.current=!1},Xl.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var lw=l(Ce(),1),gW="core",s2=!1;async function a2(){if(!s2){s2=!0;try{await(0,lw.resolveSelect)(gW).getPostTypes({per_page:-1})}catch{s2=!1}}}function Mse(){try{let t=(0,lw.select)(gW)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Ase=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function Ose(e,t){let n=t.filter(o=>o.slug!=="product");return Ase.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Lse(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Dse(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Lse(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function l2(e,t){try{let n=Mse(),o=e.flatMap(i=>Ose(i.path,n));return{menuItems:Dse(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}yo();var c2=l(Se(),1);Ss();var hW=l(Ce(),1),bW=l(St(),1);import{useEntityValidity as Vse}from"@spacepress-admin/admin-toolkit";function cw(){let{isEntityValid:e,documentChanges:t}=Vse(),n=(0,hW.useSelect)(i=>i(bW.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function d2(){let{isDirty:e}=cw();return(0,c2.useEffect)(()=>{DU(e)},[e]),(0,c2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var $d=l(D(),1);import{unlock as Hse}from"@spacepress-admin/admin-toolkit";import{privateApis as Bse}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var p2=l(k(),1),{useRouterState:Fse}=Hse(Bse),jse=150;function u2(){let{isLoading:e,isTransitioning:t}=Fse({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,$d.useState)(0),[r,i]=(0,$d.useState)(!1);return(0,$d.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},jse);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,$d.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,p2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,p2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}Ss();Ht();Ea();var x2=l(St(),1),Ql=l(Ce(),1),PW=l(Jl(),1),wr=l(ke(),1);Ge();var IW=l(xr(),1),Mi=l(D(),1);import{errorMessage as $se,getNoticeFromSettledResults as Gse,saveDirtyEntitiesSettled as qse,useBlocker as Yse,useRouter as Kse}from"@spacepress-admin/admin-toolkit";Ni();var vr=l(k(),1),Xse={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function y2(){let e=Kse(),t=(0,Ql.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=cw(),{clearEntityRecordEdits:s}=(0,Ql.useDispatch)(x2.store),{createErrorNotice:a}=(0,Ql.useDispatch)(IW.store),d=(0,Ql.useSelect)(T=>i.some(P=>T(x2.store).isSavingEntityRecord(P.kind,P.name,P.key)),[i]),[c,f]=(0,Mi.useState)(!1),u=(0,Mi.useRef)(!1),m=(0,Mi.useRef)(!1),g=(0,Mi.useRef)(i),h=(0,Mi.useRef)(o);h.current=o;let w=(0,Mi.useRef)(!1);w.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=Yse({shouldBlockFn:({current:T,next:P})=>h.current&&T.pathname!==P.pathname&&!(w.current&&SW(T.pathname,P.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,Mi.useEffect)(()=>e.subscribe("onResolved",({toLocation:T})=>{if(_W(T.pathname)||kW(),!!m.current){for(let P of g.current)P.key!==void 0&&s(P.kind,P.name,P.key);m.current=!1,g.current=[]}}),[s,e]);let y=n?(0,wr.__)("Save changes before leaving?","spacepress-admin"):(0,wr.__)("Fix errors before leaving?","spacepress-admin"),_=n?(0,wr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,wr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,wr.__)("Discard changes","spacepress-admin"),S=n?b2()?(0,wr.__)("Save Version","spacepress-admin"):(0,wr.__)("Save changes","spacepress-admin"):(0,wr.__)("Continue editing","spacepress-admin"),C=T=>void a(T,{...Xse,icon:(0,vr.jsx)(it,{icon:_R})}),E=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,vr.jsx)(xs.Root,{open:!0,title:y,onOpenChange:T=>{T||E()},children:(0,vr.jsxs)(xs.Popup,{children:[(0,vr.jsxs)(xs.Header,{children:[(0,vr.jsx)(xs.Heading,{}),(0,vr.jsx)(xs.CloseIcon,{})]}),(0,vr.jsx)("p",{children:_}),(0,vr.jsxs)(xs.Footer,{children:[(0,vr.jsx)(Fn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,PW.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,vr.jsx)(Fn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,wr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){E();return}if(!u.current){u.current=!0,f(!0),m.current=!1,g.current=[];try{let T=b2();if(T){await T()&&x.proceed();return}let P=await qse({registry:t,dirtyEntityRecords:i});if(r?.dirty&&P.push(...await Promise.allSettled([r.save()])),P.every(R=>R.status==="fulfilled")){x.proceed();return}let A=Gse({results:P,messages:{error:(0,wr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});A.kind==="error"&&C(A.message)}catch(T){C($se(T,(0,wr.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:S})]})]})}):null}var Ke=l(k(),1),rde=(0,Yt.lazy)(()=>import("@spacepress-admin/ai-agent")),ide=(0,Yt.lazy)(()=>Promise.resolve().then(()=>(pK(),dK))),{Outlet:KE,useLoaderData:hK}=Qce(ode),sde=.2,_p=(0,Yt.createContext)("");function ade(e){let t=(0,Yt.useRef)(!1),n=XE({select:m=>m.location.pathname}),o=hK({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=tde(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,ei.useSelect)(m=>({labels:!a&&i?m(fK.store).getPostType(i)?.labels:void 0,menuItems:m(Le).getMenuItems()}),[a,i]),{fullTitle:f,leafTitle:u}=(0,Yt.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=tw(n,c);if(m){let w=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:uK(m,w,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:uK(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,Yt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Yt.useEffect)(()=>{u&&LU(u)},[u]),(0,Yt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&nde(u,"assertive")},[u])}function lde(){let e=(0,ei.useSelect)(b=>b(Le).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Zce(),n=(0,Iv.useViewportMatch)("medium","<"),[o,r]=(0,Yt.useState)(!1),i=(0,Ki.__unstableUseNavigateRegions)(),s=(0,Iv.useReducedMotion)(),a=XE({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=XE({select:b=>b.location.pathname});ade(a),fW(),mW();let{createErrorNotice:c}=(0,ei.useDispatch)(Nv.store);function f(b){c((0,vp.sprintf)((0,vp.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:u}=hK({from:a})??{};(0,Yt.useEffect)(()=>{r(!1)},[d,n]);let m=jr(),g=u?.isPreview&&n&&!m;(0,Yt.useEffect)(()=>{OU(d)},[d]),(0,Yt.useEffect)(()=>{if(!e)return;let b=!0,x;return a2(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(x=y,(0,ei.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>l2((0,ei.select)(Le).getRoutes(),(0,ei.select)(Le).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,ei.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Ke.jsx)(ot,{variant:"minimal",tone:"neutral",icon:GR,onClick:()=>r(!0),label:(0,vp.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:sde,ease:"easeOut"};return(0,Ke.jsx)(Ki.SlotFillProvider,{children:(0,Ke.jsxs)(ede,{children:[(0,Ke.jsxs)(Pv.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Ke.jsx)(u2,{}),(0,Ke.jsxs)(Pv.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Ke.jsx)(Jce.SidebarToggleFill,{children:h}),(0,Ke.jsx)(d2,{}),(0,Ke.jsx)(y2,{}),(0,Ke.jsx)(mK.CommandMenu,{}),(0,Ke.jsx)(Nv.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Ke.jsx)("div",{...i,ref:i.ref,className:X("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,Ke.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Ke.jsx)(Ki.__unstableAnimatePresence,{children:n&&o&&(0,Ke.jsx)(Ki.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Ke.jsx)(Ki.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Ke.jsx)(Ki.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Ke.jsx)(o2,{})})}),!n&&!m&&(0,Ke.jsx)(Xce,{ariaLabel:(0,vp.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Ke.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Ke.jsx)(o2,{})})}),(0,Ke.jsx)(_p.Provider,{value:"base",children:(0,Ke.jsx)(KE,{})}),(0,Ke.jsx)(_p.Provider,{value:"stage",children:(0,Ke.jsx)(KE,{})}),(0,Ke.jsx)(_p.Provider,{value:"inspector",children:(0,Ke.jsx)(KE,{})}),u&&(0,Ke.jsx)(Pv.ThemeProvider,{color:t.app,children:(0,Ke.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Ke.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Ke.jsx)("div",{className:X("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":g}),children:(0,Ke.jsx)(Rs,{children:(0,Ke.jsx)(Yt.Suspense,{fallback:null,children:(0,Ke.jsx)(ide,{currentRouteId:a})})})})]})})]})})]})]}),(0,Ke.jsx)(gK.PluginArea,{onError:f}),e&&(0,Ke.jsx)(Rs,{children:(0,Ke.jsx)(Yt.Suspense,{fallback:null,children:(0,Ke.jsx)(rde,{})})})]})})}var ZE=lde;UE();YE();function bK(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Zf();Ss();Qf();var Ko=l(k(),1),{createRootRoute:fde,createRoute:xK,createRouter:mde,createLazyRoute:gde,createBrowserHistory:SK,useLoaderData:hde,parseHref:RK}=ude(cde),Sp=e=>import(e);function tT({children:e,wrapperClassname:t}){let{themeColorSettings:n}=pde();return(0,Ko.jsx)(vK.ThemeProvider,{color:n.app,children:(0,Ko.jsx)("div",{className:X("spacepress-admin-layout__surface",t),children:(0,Ko.jsx)(Rs,{children:e})})})}function bde(){let e=(0,nT.useContext)(_p);if(!e)return(0,Ko.jsx)(ZE,{});if(e==="stage")return(0,Ko.jsx)(tT,{wrapperClassname:"is-stage",children:(0,Ko.jsx)(dde,{children:(0,Ko.jsx)(Hm,{children:(0,Ko.jsx)("h1",{children:(0,_K.__)("Route not found","spacepress-admin")})})})})}var JE=fde({component:ZE,loader:async()=>{await Promise.all([(0,QE.resolveSelect)(eT.store).getEntityRecord("root","__unstableBase"),(0,QE.resolveSelect)(eT.store).getCurrentUser()])}});function yK(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=Bm(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function xde(e,t){return function(){let{inspector:o}=hde({from:e})??{};switch((0,nT.useContext)(_p)){case"inspector":return t.inspector&&o?(0,Ko.jsx)(tT,{wrapperClassname:"is-inspector",children:(0,Ko.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Ko.jsx)(tT,{wrapperClassname:"is-stage",children:(0,Ko.jsx)(t.stage,{})}):null}return null}}var wK=({search:e})=>({search:e});function yde(e,t,n){return n?e.lazy(()=>Sp(n).then(o=>gde(t)({component:xde(t,o)}))):e}var wde=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?xK({getParentRoute:()=>JE,loaderDeps:wK,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await Sp(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await Sp(o);if(s)return yK({...n,...s})(i)}}):xK({getParentRoute:()=>JE,loaderDeps:wK,path:n.path,loader:yK(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return yde(r,n.path,n.content_module)});return JE.addChildren(t)};function kK(e){let t=Gl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Bd(n)}function vde(e){return SK({parseLocation:()=>{let t=new URL(window.location.href),n=X5(W5(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return RK(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of U5())o.set(r,i);return kK(`${window.location.pathname}?${o}`)}})}function _de(){let e=jr();return SK({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=X5(e?W5(t):t);return RK(n,window.history.state)},createHref:e?AU:kK})}function Sde(e){if(!Gl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,Qy(i),s),e.replace=(r,i,s)=>o(r,Qy(i),s),e}var CK=(e=[])=>{let t=wde(e),{mountPath:n}=Xf(),o=bK(window.location.pathname,n)==="browser"?_de():vde(n),r=Sde(o);return mde({history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:bde,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Zf();Ss();Qf();yo();var EK=l(Ce(),1);yo();var PK=l(k(),1);function TK(){let t=(0,EK.useSelect)(r=>r(Le).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,PK.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var Rp=l(k(),1),{RouterProvider:Cde}=kde(Rde);NK.default.use(mT);function Ede(){let e=(0,Xo.useSelect)(n=>n(Le).getRoutes(),[]),t=(0,Mv.useMemo)(()=>CK(e),[e]);return(0,Rp.jsx)(Cde,{router:t})}async function Tde(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};FU(a),VU(a),$U(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:f}=await Sp(c.route_module);return{...c,...f}}return c})),e.forEach((0,Xo.dispatch)(Le).registerRoute),t.forEach(c=>{(0,Xo.dispatch)(Le).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,Xo.dispatch)(Le).registerSiteHubHelpMenuItem(c.id,c)}),iU((0,Xo.dispatch)(Le).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let f=await Sp(c);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${c}:`,f)}})),r?.dashboard_widget_types&&(0,Xo.dispatch)(Le).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Xo.dispatch)(Le).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Xo.dispatch)(Le).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,IK.createRoot)(s);return d.render((0,Rp.jsxs)(Mv.StrictMode,{children:[(0,Rp.jsx)(Ede,{}),(0,Rp.jsx)(TK,{})]})),()=>{d.unmount();for(let c of e)(0,Xo.dispatch)(Le).unregisterRoute(c.path);for(let c of t)(0,Xo.dispatch)(Le).unregisterMenuItem(c.id);for(let c of n)(0,Xo.dispatch)(Le).unregisterSiteHubHelpMenuItem(c.id)}}var Pde=Tde;var Xi=l(Ce(),1);yo();function Ide(e,t){(0,Xi.dispatch)(Le).updateMenuItem(e,t)}function Nde(e){(0,Xi.dispatch)(Le).unregisterSiteHubHelpMenuItem(e)}function Mde(e){(0,Xi.dispatch)(Le).setNudges(e)}function Ade(e){(0,Xi.dispatch)(Le).registerDashboardNotice(e)}function Ode(e){(0,Xi.dispatch)(Le).unregisterDashboardNotice(e)}function Lde(e,t){(0,Xi.dispatch)(Le).updateDashboardNotice(e,t)}function Dde(e){(0,Xi.dispatch)(Le).registerModal(e)}function Vde(e){(0,Xi.dispatch)(Le).unregisterModal(e)}function Hde(e){(0,Xi.dispatch)(Le).setDashboardContext(e)}yo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Zf();Ss();export{l2 as buildSitemapData,Pde as init,jr as isEmbedded,a2 as preloadSitemapData,Ade as registerDashboardNotice,Dde as registerModal,Hde as setDashboardContext,Mde as setNudges,Xf as siteConfig,Le as store,Ode as unregisterDashboardNotice,Vde as unregisterModal,Nde as unregisterSiteHubHelpMenuItem,Lde as updateDashboardNotice,Ide as updateMenuItem};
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
