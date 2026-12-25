import '__i18n__';
var MK=Object.create;var Ov=Object.defineProperty;var AK=Object.getOwnPropertyDescriptor;var OK=Object.getOwnPropertyNames;var LK=Object.getPrototypeOf,DK=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var ut=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),At=(e,t)=>{for(var n in t)Ov(e,n,{get:t[n],enumerable:!0})},VK=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of OK(t))!DK.call(e,r)&&r!==n&&Ov(e,r,{get:()=>t[r],enumerable:!(o=AK(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?MK(LK(e)):{},VK(t||!e||!e.__esModule?Ov(n,"default",{value:e,enumerable:!0}):n,e));var Pr=ut((Fde,sT)=>{"use strict";sT.exports=window.ReactDOM});var lT=ut(Lv=>{"use strict";var aT=Pr();Lv.createRoot=aT.createRoot,Lv.hydrateRoot=aT.hydrateRoot;var jde});var Ir=ut((Ude,cT)=>{"use strict";cT.exports=window.wp.apiFetch});var St=ut((Wde,dT)=>{"use strict";dT.exports=window.wp.coreData});var Ce=ut(($de,pT)=>{"use strict";pT.exports=window.wp.data});var Dv=ut((Gde,uT)=>{"use strict";uT.exports=window.wp.url});function jm(e){return e!=="attachment"&&!e.startsWith("wp_")}var Vv=p(()=>{"use strict"});var D=ut((Xde,bT)=>{"use strict";bT.exports=window.React});var bc=ut((Zde,xT)=>{"use strict";xT.exports=window.wp.theme});function yT(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=yT(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function HK(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=yT(e))&&(o&&(o+=" "),o+=t);return o}var X,Re=p(()=>{"use strict";X=HK});var ke=ut((Qde,wT)=>{"use strict";wT.exports=window.wp.i18n});function lt(e,t){let n=_T.useRef(vT);return n.current===vT&&(n.current=e(t)),n}var _T,vT,Nn=p(()=>{"use strict";"use client";_T=l(D(),1),vT={}});function po(e,t,n,o){let r=lt(RT).current;return BK(r,e,t,n,o)&&kT(r,[e,t,n,o]),r.callback}function ST(e){let t=lt(RT).current;return FK(t,e)&&kT(t,e),t.callback}function RT(){return{callback:null,cleanup:null,refs:[]}}function BK(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function FK(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function kT(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ja=p(()=>{"use strict";Nn()});function xc(e){return jK>=e}var CT,jK,zm=p(()=>{"use strict";CT=l(D(),1),jK=parseInt(CT.version,10)});function Hv(e){if(!ET.isValidElement(e))return null;let t=e,n=t.props;return(xc(19)?n?.ref:t.ref)??null}var ET,TT=p(()=>{"use strict";ET=l(D(),1);zm()});function kp(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Bv=p(()=>{"use strict"});function Ze(){}var Qo,Je,Ot=p(()=>{"use strict";Qo=Object.freeze([]),Je=Object.freeze({})});function PT(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var IT=p(()=>{"use strict"});function NT(e,t){return typeof e=="function"?e(t):e}var MT=p(()=>{"use strict"});function AT(e,t){return typeof e=="function"?e(t):e}var OT=p(()=>{"use strict"});function bt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Um(t);let i=Um(e);return t&&(i=Cp(i,t)),n&&(i=Cp(i,n)),o&&(i=Cp(i,o)),r&&(i=Cp(i,r)),i}function DT(e){if(e.length===0)return LT;if(e.length===1)return Um(e[0]);let t=Um(e[0]);for(let n=1;n<e.length;n+=1)t=Cp(t,e[n]);return t}function Um(e){return HT(e)?{...e(LT)}:zK(e)}function Cp(e,t){return HT(t)?t(e):UK(e,t)}function zK(e){let t={...e};for(let n in t){let o=t[n];VT(n,o)&&(t[n]=BT(o))}return t}function UK(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=kp(e.style,o);break}case"className":{e[n]=Fv(e.className,o);break}default:VT(n,o)?e[n]=WK(e[n],o):e[n]=o}}return e}function VT(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function HT(e){return typeof e=="function"}function WK(e,t){return t?e?(...n)=>{let o=n[0];if(FT(o)){let i=o;Ep(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:BT(t):e}function BT(e){return e&&((...t)=>{let n=t[0];return FT(n)&&Ep(n),e(...t)})}function Ep(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Fv(e,t){return t?e?t+" "+e:t:e}function FT(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var LT,jT=p(()=>{"use strict";Bv();LT={}});var $s=p(()=>{"use strict";jT()});function de(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=YK(o));let r=$K(t,n,o);if(n.enabled===!1)return null;let i=n.state??Je;return KK(e,o,r,i)}function $K(e,t,n){let{className:o,style:r}=e,{state:i=Je,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,f=c?NT(o,i):void 0,u=c?AT(r,i):void 0,g=c?PT(i,d):Je,m=c&&a?GK(a):void 0,h=c?kp(g,m)??{}:Je;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=ST([h.ref,Hv(n),...s]):h.ref=po(h.ref,Hv(n),s):po(null,null)),c?(f!==void 0&&(h.className=Fv(h.className,f)),u!==void 0&&(h.style=kp(h.style,u)),h):Je}function GK(e){return Array.isArray(e)?DT(e):bt(void 0,e)}function YK(e){if(e?.$$typeof!==qK)return e;let t=Gs.Children.toArray(e)[0];return Gs.isValidElement(t)?t:e}function KK(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=bt(n,t.props);return r.ref=n.ref,Gs.cloneElement(t,r)}return XK(e,n)}function XK(e,t){return e==="button"?(0,jv.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,jv.createElement)("img",{alt:"",...t,key:t.key}):Gs.createElement(e,t)}var Gs,jv,qK,qe=p(()=>{"use strict";Gs=l(D(),1);Ja();TT();Bv();Ot();IT();MT();OT();$s();jv=l(D(),1);qK=Symbol.for("react.lazy")});function ZK(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var JK,tt,on=p(()=>{"use strict";JK=ZK("https://base-ui.com/production-error","Base UI"),tt=JK});var k=ut((kpe,zT)=>{"use strict";zT.exports=window.ReactJSXRuntime});var QK,Tp,zv=p(()=>{"use strict";QK=l(D(),1),Tp={...QK}});function Z(e){let t=lt(tX).current;return t.next=e,eX(t.effect),t.trampoline}function tX(){let e={next:void 0,callback:nX,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function nX(){}var Uv,eX,rt=p(()=>{"use strict";"use client";zv();Nn();Uv=Tp.useInsertionEffect,eX=Uv&&Uv!==Tp.useLayoutEffect?Uv:e=>e()});var UT,oX,q,Ve=p(()=>{"use strict";"use client";UT=l(D(),1),oX=()=>{},q=typeof document<"u"?UT.useLayoutEffect:oX});function yc(e){WT.useEffect(e,Qo)}var WT,Wm=p(()=>{"use strict";"use client";WT=l(D(),1);Ot()});function Gn(){let e=lt(er.create).current;return yc(e.disposeEffect),e}var $m,Lpe,Wv,Gm,er,ni=p(()=>{"use strict";"use client";Nn();Wm();$m=null,Lpe=globalThis.requestAnimationFrame,Wv=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Gm=new Wv,er=class e{static create(){return new e}static request(t){return Gm.request(t)}static cancel(t){return Gm.cancel(t)}currentId=$m;request(t){this.cancel(),this.currentId=Gm.request(()=>{this.currentId=$m,t()})}cancel=()=>{this.currentId!==$m&&(Gm.cancel(this.currentId),this.currentId=$m)};disposeEffect=()=>this.cancel}});function Nr(e){return e==null?e:"current"in e?e.current:e}var $v=p(()=>{"use strict"});function Gv(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var $T=p(()=>{"use strict"});var je={};At(je,{endingStyle:()=>Pp,startingStyle:()=>Qa});var Qa,Pp,qm=p(()=>{"use strict";Qa="data-starting-style",Pp="data-ending-style"});function rX(e){if(!Ym){let t=[];Ym=t,queueMicrotask(()=>{Ym=null,qv.flushSync(()=>{for(let n of t)n()})})}Ym.push(e)}function wc(e,t=!1,n=!1){let o=Gn();return Z((r,i=null)=>{o.cancel();let s=Nr(e);if(s==null)return;let a=s,d=()=>{if(!n){qv.flushSync(r);return}rX(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(Gv(a).map(f=>f.finished.then(Ze))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(Gv(a).some(u=>u.pending||u.playState!=="finished")){c();return}d()})}if(t){let f=Qa;if(!a.hasAttribute(f)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(f)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[f]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}var qv,Ym,Km=p(()=>{"use strict";"use client";qv=l(Pr(),1);ni();rt();Ot();$v();$T();qm();Ym=null});function uo(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=Z(i),a=wc(o,n,r);GT.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var GT,qs=p(()=>{"use strict";"use client";GT=l(D(),1);rt();Km()});var iX,sX,fo,Xt=p(()=>{"use strict";qm();iX={[Qa]:""},sX={[Pp]:""},fo={transitionStatus(e){return e==="starting"?iX:e==="ending"?sX:null}}});function oi(e,t=!1,n=!1,o=!1){let[r,i]=Yv.useState(e&&t?"idle":void 0),[s,a]=Yv.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),q(()=>{if(!e&&s&&r!=="ending"&&n){let d=er.request(()=>{i("ending")});return()=>{er.cancel(d)}}},[e,s,r,n]),q(()=>{if(!e||t||r===void 0)return;let d=er.request(()=>{i(void 0)});return()=>{er.cancel(d)}},[t,e,r]),q(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=er.request(()=>{i("idle")});return()=>{er.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var Yv,vc=p(()=>{"use strict";"use client";Yv=l(D(),1);Ve();ni()});var _c=p(()=>{"use strict";Ot()});function xt(){let e=lt(qn.create).current;return yc(e.disposeEffect),e}var Ip,qn,Mn=p(()=>{"use strict";"use client";Nn();Wm();Ip=0,qn=class e{static create(){return new e}currentId=Ip;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ip,n()},t)}isStarted(){return this.currentId!==Ip}clear=()=>{this.currentId!==Ip&&(clearTimeout(this.currentId),this.currentId=Ip)};disposeEffect=()=>this.clear}});var qT=p(()=>{"use strict"});var rue,iue,YT=p(()=>{"use strict";Xt();rue=je.startingStyle,iue=je.endingStyle});var KT=p(()=>{"use strict";qT();YT()});var Se=ut((aue,XT)=>{"use strict";XT.exports=window.wp.element});function Xv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dX(document)),e.__wpStyleRuntime}function cX(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Kv}]`))if(n.getAttribute(Kv)===t)return!0;return!1}function ZT(e,t,n){if(!e.head)return;let o=Xv(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Kv,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dX(e){let t=Xv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ZT(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pX(e,t){let n=Xv();n.styles.set(e,t);for(let o of n.documents.keys())ZT(o,e,t)}var Kv,An,Ji=p(()=>{"use strict";Kv="data-wp-hash";typeof process>"u",pX("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");An={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function Jv(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fX(document)),e.__wpStyleRuntime}function uX(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Zv}]`))if(n.getAttribute(Zv)===t)return!0;return!1}function JT(e,t,n){if(!e.head)return;let o=Jv(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uX(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Zv,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fX(e){let t=Jv();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JT(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mX(e,t){let n=Jv();n.styles.set(e,t);for(let o of n.documents.keys())JT(o,e,t)}var Zv,rn,ri=p(()=>{"use strict";Zv="data-wp-hash";typeof process>"u",mX("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');rn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function tl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=el.useRef(e!==void 0),[i,s]=el.useState(()=>t),a=r&&e!==void 0?e:i,d=el.useCallback(c=>{r||s(c)},[]);return[a,d]}var el,Xm=p(()=>{"use strict";"use client";el=l(D(),1)});function QT(){return Zm.useContext(Qv)}var Zm,Qv,e1=p(()=>{"use strict";"use client";Zm=l(D(),1),Qv=Zm.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function Jm(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=Z(r),[,s]=Qi.useState(0),a=lt(hX).current,d=lt(gX).current,c=Qi.useRef(0),f=Qi.useRef(!0),u=Qi.useRef(null),g=Qi.useRef(null),m=Z(()=>{f.current||(f.current=!0,s(S=>S+1))}),h=Z((S,C)=>{d.set(S,C),m()}),w=Z(S=>{d.delete(S),m()}),b=Z(S=>{let C=new Map;return n.current.length=0,o&&(o.current.length=0),S.forEach(E=>{C.set(E.element,{...E.registration.metadata??{},index:E.index}),n.current[E.index]=E.element,o&&(o.current[E.index]=E.registration.label!==void 0?E.registration.label:E.registration.textRef?.current?.textContent??E.element.textContent)}),c.current=n.current.length,C});function x(S){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||S.length<2)return;let C=new MutationObserver(T=>{if(!yX(T))return;let I=null;for(let A of S)if(A.isConnected){if(I&&tP(I,A)>0){C.disconnect(),m();return}I=A}});g.current=C;let E=new Set;for(let T=1;T<S.length;T+=1){let I=xX(S[T-1],S[T]);I&&E.add(I)}E.forEach(T=>C.observe(T,{childList:!0}))}let y=Z(()=>{let[S,C]=bX(d),E=b(S),T=u.current,I=!T||T.length!==S.length||S.some((A,R)=>{let L=T[R];return A.index!==L.index||A.element!==L.element||A.registration.index!==L.registration.index||A.registration.metadata!==L.registration.metadata});x(C),u.current=S,f.current=!1,I&&(a.forEach(A=>A(E)),i(E))});q(()=>(!f.current&&u.current&&b(u.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),q(()=>{f.current&&y()}),q(()=>()=>{g.current?.disconnect(),f.current=!0},[]);let _=Z(S=>(a.add(S),()=>{a.delete(S)})),v=Qi.useMemo(()=>({register:h,unregister:w,subscribeMapChange:_,nextIndexRef:c}),[h,w,_,c]);return(0,eP.jsx)(Qv.Provider,{value:v,children:t})}function gX(){return new Map}function hX(){return new Set}function bX(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>tP(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function xX(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function yX(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function tP(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Qi,eP,t1=p(()=>{"use strict";"use client";Qi=l(D(),1);Nn();rt();Ve();e1();eP=l(k(),1)});function eg(){let[,e]=Qm.useState({});return Qm.useCallback(()=>{e({})},[])}var Qm,n1=p(()=>{"use strict";"use client";Qm=l(D(),1)});function wX(e,t="mui"){let n=tg.useRef(void 0),o=eg(),r=e??n.current;return tg.useEffect(()=>{n.current==null&&(nP+=1,n.current=`${t}-${nP}`,e==null&&o())},[e,t,o]),r}function Ys(e,t){if(oP!==void 0){let n=oP();return e??(t?`${t}-${n}`:n)}return wX(e,t)}var tg,nP,oP,Np=p(()=>{"use strict";"use client";tg=l(D(),1);zv();n1();nP=0;oP=Tp.useId});function Rt(e){return Ys(e,"base-ui")}var mo=p(()=>{"use strict";"use client";Np()});function me(e,t,n,o){let r=!1,i=!1,s=o??Je;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Tt=p(()=>{"use strict";Ot()});var ie={};At(ie,{cancelOpen:()=>KX,chipRemovePress:()=>IX,clearPress:()=>PX,closePress:()=>EX,closeWatcher:()=>jX,decrementPress:()=>AX,disabled:()=>ZX,drag:()=>$X,escapeKey:()=>FX,focusOut:()=>BX,imperativeAction:()=>eZ,incrementPress:()=>MX,initial:()=>QX,inputBlur:()=>DX,inputChange:()=>OX,inputClear:()=>LX,inputPaste:()=>VX,inputPress:()=>HX,itemPress:()=>CX,keyboard:()=>UX,linkPress:()=>TX,listNavigation:()=>zX,missing:()=>JX,none:()=>vX,outsidePress:()=>kX,pointer:()=>WX,popupClose:()=>YX,scrub:()=>qX,siblingOpen:()=>XX,swipe:()=>tZ,trackPress:()=>NX,triggerFocus:()=>RX,triggerHover:()=>SX,triggerPress:()=>_X,wheel:()=>GX,windowResize:()=>nZ});var vX,_X,SX,RX,kX,CX,EX,TX,PX,IX,NX,MX,AX,OX,LX,DX,VX,HX,BX,FX,jX,zX,UX,WX,$X,GX,qX,YX,KX,XX,ZX,JX,QX,eZ,tZ,nZ,rP=p(()=>{"use strict";vX="none",_X="trigger-press",SX="trigger-hover",RX="trigger-focus",kX="outside-press",CX="item-press",EX="close-press",TX="link-press",PX="clear-press",IX="chip-remove-press",NX="track-press",MX="increment-press",AX="decrement-press",OX="input-change",LX="input-clear",DX="input-blur",VX="input-paste",HX="input-press",BX="focus-out",FX="escape-key",jX="close-watcher",zX="list-navigation",UX="keyboard",WX="pointer",$X="drag",GX="wheel",qX="scrub",YX="popup-close",KX="cancel-open",XX="sibling-open",ZX="disabled",JX="missing",QX="initial",eZ="imperative-action",tZ="swipe",nZ="window-resize"});var Pt=p(()=>{"use strict";rP()});function iP(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=QT(),f=nl.useRef(-1),[u,g]=nl.useState(i==null&&t?()=>{if(f.current===-1){let b=c.current;c.current+=1,f.current=b}return f.current}:-1),m=i??u,h=nl.useRef(null),w=nl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return q(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&g(x)})},[i,d]),{ref:w,index:m}}var nl,sP=p(()=>{"use strict";"use client";nl=l(D(),1);Ve();e1()});var Iue,Nue,aP=p(()=>{"use strict";Xt();Iue=je.startingStyle,Nue=je.endingStyle});var lP=p(()=>{"use strict"});var cP=p(()=>{"use strict"});function ng(){return typeof window<"u"}function Zt(e){return og(e)?(e.nodeName||"").toLowerCase():"#document"}function Qe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function si(e){var t;return(t=(og(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function og(e){return ng()?e instanceof Node||e instanceof Qe(e).Node:!1}function Be(e){return ng()?e instanceof Element||e instanceof Qe(e).Element:!1}function Ye(e){return ng()?e instanceof HTMLElement||e instanceof Qe(e).HTMLElement:!1}function Io(e){return!ng()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Qe(e).ShadowRoot}function rl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=sn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function dP(e){return/^(table|td|th)$/.test(Zt(e))}function Mp(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function rg(e){let t=Be(e)?sn(e):e;return ol(t.transform)||ol(t.translate)||ol(t.scale)||ol(t.rotate)||ol(t.perspective)||!ig()&&(ol(t.backdropFilter)||ol(t.filter))||sZ.test(t.willChange||"")||aZ.test(t.contain||"")}function pP(e){let t=ii(e);for(;Ye(t)&&!ai(t);){if(rg(t))return t;if(Mp(t))return null;t=ii(t)}return null}function ig(){return o1==null&&(o1=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),o1}function ai(e){return/^(html|body|#document)$/.test(Zt(e))}function sn(e){return Qe(e).getComputedStyle(e)}function Ap(e){return Be(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function ii(e){if(Zt(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Io(e)&&e.host||si(e);return Io(t)?t.host:t}function uP(e){let t=ii(e);return ai(t)?(e.ownerDocument||e).body:Ye(t)&&rl(t)?t:uP(t)}function Ks(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=uP(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=Qe(r);if(i){let a=sg(s);return t.concat(s,s.visualViewport||[],rl(r)?r:[],a&&n?Ks(a):[])}else return t.concat(r,Ks(r,[],n))}function sg(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var sZ,aZ,ol,o1,kt=p(()=>{"use strict";sZ=/transform|translate|scale|rotate|perspective|filter/,aZ=/paint|layout|strict|content/,ol=e=>!!e&&e!=="none"});function fP(e=!1){let t=ag.useContext(r1);if(t===void 0&&!e)throw new Error(tt(16));return t}var ag,r1,i1=p(()=>{"use strict";"use client";on();ag=l(D(),1),r1=ag.createContext(void 0)});function gP(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:mP.useMemo(()=>{let c={onKeyDown(f){n&&t&&f.key!=="Tab"&&f.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var mP,hP=p(()=>{"use strict";"use client";mP=l(D(),1)});function Ie(e){return e?.ownerDocument||document}var an=p(()=>{"use strict";kt()});function Sc(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(Qe(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var s1=p(()=>{"use strict";an()});function No(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=Rc.useRef(null),a=fP(!0),d=i??a!==void 0,{props:c}=gP({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),f=Rc.useCallback(()=>{let m=s.current;a1(m)&&d&&t&&c.disabled===void 0&&m.disabled&&(m.disabled=!1)},[t,c.disabled,d]);q(f,[f]);let u=Rc.useCallback((m={})=>{let{onClick:h,onMouseDown:w,onKeyUp:b,onKeyDown:x,onPointerDown:y,..._}=m;return bt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(Ep(v),x?.(v),v.baseUIHandlerPrevented))return;let S=v.target===v.currentTarget,C=v.currentTarget,E=a1(C),T=!r&&lZ(C),I=S&&(r?E:!T),A=v.key==="Enter",R=v.key===" ",L=C.getAttribute("role"),M=L?.startsWith("menuitem")||L==="option"||L==="gridcell";if(S&&d&&R){if(v.defaultPrevented&&M)return;v.preventDefault(),(!r||E)&&(v.preventBaseUIHandler(),Sc(C,v));return}if(!I||r||!R&&!A){S&&T&&R&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),A&&(v.preventBaseUIHandler(),Sc(C,v)))},onKeyUp(v){if(!t){if(Ep(v),b?.(v),v.target===v.currentTarget&&r&&d&&a1(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),Sc(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},c,_)},[t,c,d,r]),g=Z(m=>{s.current=m,f()});return{getButtonProps:u,buttonRef:g}}function a1(e){return Ye(e)&&e.tagName==="BUTTON"}function lZ(e){return Ye(e)&&e.tagName==="A"&&!!e.href}var Rc,lg=p(()=>{"use strict";"use client";Rc=l(D(),1);kt();rt();Ve();$s();i1();hP();s1()});var Op=p(()=>{"use strict";lg()});function Ne(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var li=p(()=>{"use strict"});function ft(e){let t=lt(cZ,e).current;return t.next=e,q(t.effect),t}function cZ(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Xs=p(()=>{"use strict";"use client";Ve();Nn()});var bP=p(()=>{"use strict"});var xP=p(()=>{"use strict"});var yP=p(()=>{"use strict"});var wP=p(()=>{"use strict"});var vP=p(()=>{"use strict"});var tfe,nfe,_P=p(()=>{"use strict";Xt();tfe=je.startingStyle,nfe=je.endingStyle});var SP=p(()=>{"use strict";xP();yP();cP();wP();vP();bP();_P()});function hZ(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var bZ,xZ,RP,il,sl,cg=p(()=>{"use strict";({userAgent:bZ,platform:xZ,maxTouchPoints:RP}=hZ()),il=bZ.toLowerCase(),sl=xZ.toLowerCase()});var d1={};At(d1,{android:()=>CP,apple:()=>c1,ios:()=>l1,linux:()=>wZ,mac:()=>EP,windows:()=>yZ});var l1,kP,CP,EP,yZ,wZ,c1,p1=p(()=>{"use strict";cg();l1=/^i(os$|p)/.test(sl)||sl==="macintel"&&RP>1,kP="android",CP=sl===kP||il.includes(kP),EP=!l1&&sl.startsWith("mac"),yZ=sl.startsWith("win"),wZ=!CP&&/^(linux|chrome os)/.test(sl),c1=EP||l1});var f1={};At(f1,{blink:()=>_Z,gecko:()=>vZ,webkit:()=>u1});var u1,vZ,_Z,TP=p(()=>{"use strict";cg();u1=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),vZ=!u1&&il.includes("firefox"),_Z=!u1&&il.includes("chrom")});var m1={};At(m1,{voiceOver:()=>SZ});var SZ,PP=p(()=>{"use strict";p1();SZ=c1});var g1={};At(g1,{jsdom:()=>RZ});var RZ,IP=p(()=>{"use strict";cg();RZ=/jsdom|happydom/.test(il)});var h1={};At(h1,{iOS:()=>kZ});var kZ,NP=p(()=>{"use strict";kZ="@supports (-webkit-touch-callout: none)"});var mt={};At(mt,{engine:()=>f1,env:()=>g1,mediaQuery:()=>h1,os:()=>d1,screenReader:()=>m1});var MP=p(()=>{"use strict";p1();TP();PP();IP();NP()});var tr=p(()=>{"use strict";MP()});function dg(e,t){return rl(e)?e:t}function DP(e,t,n){return/hidden|clip/.test(e.getComputedStyle(dg(t,n)).overflowY)}function CZ(e){if(typeof document>"u")return!1;let t=Ie(e);return Qe(t).innerWidth-t.documentElement.clientWidth>0}function EZ(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Ie(e),o=n.documentElement,r=n.body,i=dg(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function TZ(e){let t=Ie(e),n=t.documentElement,o=t.body,r=dg(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function PZ(e){let t=Ie(e),n=t.documentElement,o=t.body,r=Qe(n),i=0,s=0,a=!1,d=er.create();if(mt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let m=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(m.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,AP={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},LP=n.style.scrollBehavior,OP={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,_=n.scrollWidth>n.clientWidth,v=m.overflowY==="scroll"||h.overflowY==="scroll",S=m.overflowX==="scroll"||h.overflowX==="scroll",C=Math.max(0,r.innerWidth-o.clientWidth),E=Math.max(0,r.innerHeight-o.clientHeight),T=parseFloat(h.marginTop)+parseFloat(h.marginBottom),I=parseFloat(h.marginLeft)+parseFloat(h.marginRight),A=dg(n,o);if(a=EZ(e),a){n.style.scrollbarGutter=x,A.style.overflowY="hidden",A.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(n.style.overflowY="scroll"),(_||S)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:T||E?`calc(100dvh - ${T+E}px)`:"100dvh",width:I||C?`calc(100vw - ${I+C}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function f(){Object.assign(n.style,AP),Object.assign(o.style,OP),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=LP)}function u(){f(),d.request(c)}c();let g=Ne(r,"resize",u);return()=>{d.cancel(),f(),typeof r.removeEventListener=="function"&&g()}}function pg(e=!0,t=null){q(()=>{if(e)return IZ.acquire(t)},[e,t])}var AP,OP,LP,b1,IZ,x1=p(()=>{"use strict";"use client";kt();li();tr();an();Ve();Mn();ni();AP={},OP={},LP="";b1=class{lockCount=0;restore=null;timeoutLock=qn.create();timeoutUnlock=qn.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Ie(t),o=n.documentElement,r=n.body,i=Qe(o);if(DP(i,o,r)){let a=new i.MutationObserver(()=>{DP(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=mt.os.ios||!CZ(t);this.restore=s?TZ(t):PZ(t)}},IZ=new b1});function go(e){e.preventDefault(),e.stopPropagation()}function VP(e){return"nativeEvent"in e}function ci(e){return e.pointerType===""&&e.isTrusted?!0:mt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function kc(e){return mt.env.jsdom?!1:!mt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(mt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Mo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function HP(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var nr=p(()=>{"use strict";tr()});function ln(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function fe(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Io(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Mr(e,t){let n=e;for(;n;){if(Be(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Io(n)?n.host:null)}return null}function ct(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var BP=p(()=>{"use strict";kt()});var Lp,y1,Dp,Vp,w1,ug,fg=p(()=>{"use strict";Lp="data-base-ui-focusable",y1="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Dp="ArrowLeft",Vp="ArrowRight",w1="ArrowUp",ug="ArrowDown"});var H={};At(H,{align:()=>OZ,anchorHidden:()=>S1,closed:()=>_1,endingStyle:()=>MZ,open:()=>v1,side:()=>AZ,startingStyle:()=>NZ});var v1,_1,NZ,MZ,S1,AZ,OZ,FP=p(()=>{"use strict";qm();v1="data-open",_1="data-closed",NZ=Qa,MZ=Pp,S1="data-anchor-hidden",AZ="data-side",OZ="data-align"});var ze={};At(ze,{popupOpen:()=>mg,pressed:()=>R1});var mg,R1,jP=p(()=>{"use strict";mg="data-popup-open",R1="data-pressed"});var LZ,DZ,VZ,HZ,BZ,Cc,zP,Ar,Ec,ge=p(()=>{"use strict";Xt();FP();jP();LZ={[mg]:""},DZ={[mg]:"",[R1]:""},VZ={[v1]:""},HZ={[_1]:""},BZ={[S1]:""},Cc={open(e){return e?LZ:null}},zP={open(e){return e?DZ:null}},Ar={open(e){return e?VZ:HZ},anchorHidden(e){return e?BZ:null}},Ec={...Ar,...fo}});var Cfe,Hp,gg=p(()=>{"use strict";ge();Cfe=ze.popupOpen,Hp="data-trigger-disabled"});function Zs(e,t){if(!Be(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Hp);for(let[,o]of t.entries())if(fe(o,n))return!o.hasAttribute(Hp);return!1}function hg(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function UP(e){return e.matches("html,body")}function es(e){return Ye(e)&&e.matches(y1)}function C1(e){return Mr(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${y1}`)!=null}function Bp(e){return e?e.getAttribute("role")==="combobox"&&es(e):!1}function WP(e){if(!e||mt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function al(e){return e?e.hasAttribute(Lp)?e:e.querySelector(`[${Lp}]`)||e:null}var Yn=p(()=>{"use strict";kt();tr();BP();fg();gg()});function FZ(e,t){return t!=null&&!Mo(t)?0:typeof e=="function"?e():e}function Or(e,t,n){let o=FZ(e,n);return typeof o=="number"?o:o?.[t]}function E1(e){return typeof e=="function"?e():e}function bg(e,t){return t||e==="click"||e==="mousedown"}function $P(e){return e?.includes("mouse")&&e!=="mousedown"}var Fp=p(()=>{"use strict";nr();Yn()});function jZ(e,t){e.current=t.current}function T1(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=Kn.useRef(n),i=Kn.useRef(n),s=Kn.useRef(null),a=Kn.useRef(null),d=xt();return q(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:Or(r.current,"open"),close:Or(n,"close")}},[n,s,r,i]),(0,GP.jsx)(qP.Provider,{value:Kn.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function P1(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=Kn.useContext(qP),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:f,timeout:u}=r,[g,m]=Kn.useState(!1),h=Kn.useRef(n);return q(()=>{h.current=n},[n]),q(()=>{function w(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,u.clear()}if(i.current&&!n&&i.current===o){if(m(!1),a){let b=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==b||w()}),()=>{(h.current||i.current!==b)&&u.clear()}}w()}},[n,o,i,s,a,d,c,u,e]),q(()=>{if(!n)return;let w=c.current,b=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:m},i.current=o,s.current={open:0,close:Or(d.current,"close")},b!==null&&b!==o?(m(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,me(ie.none))):(m(!1),w?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,u]),q(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,jZ(s,d),u.clear()}},[c,i,s,o,d,u]),Kn.useMemo(()=>({activeIdRef:i,hasProvider:f,delayRef:s,isInstantPhase:g}),[i,f,s,g])}var Kn,GP,qP,YP=p(()=>{"use strict";"use client";Kn=l(D(),1);Mn();Ve();Fp();Tt();Pt();GP=l(k(),1),qP=Kn.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new qn,currentIdRef:{current:null},currentContextRef:{current:null}})});function On(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var ll=p(()=>{"use strict"});var KP,Tc,xg,yg=p(()=>{"use strict";KP={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Tc={...KP,position:"fixed",margin:0,top:0,left:0},xg={...KP,position:"absolute"}});var wg,XP,Pc,I1=p(()=>{"use strict";"use client";wg=l(D(),1);Ve();tr();yg();XP=l(k(),1),Pc=wg.forwardRef(function(t,n){let[o,r]=wg.useState();return q(()=>{mt.screenReader.voiceOver&&mt.engine.webkit&&r("button")},[]),(0,XP.jsx)("span",{...t,ref:n,style:Tc,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function _g(e,t,n){return Lr(e,Js(t,n))}function pi(e,t){return typeof e=="function"?e(t):e}function vn(e){return e.split("-")[0]}function Ao(e){return e.split("-")[1]}function Sg(e){return e==="x"?"y":"x"}function Up(e){return e==="y"?"height":"width"}function ho(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Wp(e){return Sg(ho(e))}function QP(e,t,n){n===void 0&&(n=!1);let o=Ao(e),r=Wp(e),i=Up(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=jp(s)),[s,jp(s)]}function eI(e){let t=jp(e);return[vg(e),t,vg(t)]}function vg(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function $Z(e,t,n){switch(e){case"top":case"bottom":return n?t?JP:ZP:t?ZP:JP;case"left":case"right":return t?UZ:WZ;default:return[]}}function tI(e,t,n,o){let r=Ao(e),i=$Z(vn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(vg)))),i}function jp(e){let t=vn(e);return zZ[t]+e.slice(t.length)}function GZ(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Rg(e){return typeof e!="number"?GZ(e):{top:e,right:e,bottom:e,left:e}}function ts(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var Js,Lr,Qs,zp,di,zZ,ZP,JP,UZ,WZ,ns=p(()=>{"use strict";Js=Math.min,Lr=Math.max,Qs=Math.round,zp=Math.floor,di=e=>({x:e,y:e}),zZ={left:"right",right:"left",bottom:"top",top:"bottom"};ZP=["left","right"],JP=["right","left"],UZ=["top","bottom"],WZ=["bottom","top"]});function os(e,t){return t<0||t>=e.length}function cl(e,t){return ea(e.current,{disabledIndices:t})}function Ic(e,t){return ea(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function nI(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>ea(e,{startingIndex:t,decrement:o,disabledIndices:s}),f,u=!1;if(!r)f=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let g=o?-1:e.length;i&&t!==g?f=-1:(f=o?d:a,u=!0)}else f=c();return{index:os(e,f)?-1:f,wrapped:u}}function ea(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&rs(e,i,o));return i}function rs(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!dl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function qZ(e){return e.visibility==="hidden"||e.visibility==="collapse"}function dl(e,t=e?sn(e):null){return!e||!e.isConnected||!t||qZ(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Nc=p(()=>{"use strict";kt()});function KZ(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Io(n)?n.host:null}function M1(e){for(let t of Array.from(e.children))if(Zt(t)==="summary")return t;return null}function XZ(e,t){let n=M1(t);return!!n&&(e===n||fe(n,e))}function oI(e){let t=e?Zt(e):"";return e!=null&&e.matches(YZ)&&(t!=="summary"||e.parentElement!=null&&Zt(e.parentElement)==="details"&&M1(e.parentElement)===e)&&(t!=="details"||M1(e)==null)&&(t!=="input"||e.type!=="hidden")}function rI(e){if(!oI(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=KZ(t)){let n=t!==e,o=Zt(t)==="slot";if(t.hasAttribute("inert")||n&&Zt(t)==="details"&&!t.open&&!XZ(e,t)||t.hasAttribute("hidden")||!o&&!ZZ(t,n))return!1}return!0}function ZZ(e,t){let n=sn(e);return t?n.display!=="none":dl(e,n)}function iI(e){let t=e.tabIndex;if(t<0){let n=Zt(e);if(n==="details"||n==="audio"||n==="video"||Ye(e)&&e.isContentEditable)return 0}return t}function N1(e){if(Zt(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function JZ(e,t){let n=N1(e);if(!n)return!0;let o=t.find(r=>{let i=N1(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=N1(r);return i?.name===n.name&&i.form===n.form})===n}function sI(e){if(Ye(e)&&Zt(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ye(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function aI(e,t){sI(e).forEach(n=>{oI(n)&&t.push(n),aI(n,t)})}function lI(e,t,n){sI(e).forEach(o=>{Ye(o)&&o.matches(t)&&n.push(o),lI(o,t,n)})}function kg(e){return rI(e)&&iI(e)>=0}function A1(e){let t=[];return aI(e,t),t.filter(rI)}function $p(e){let t=A1(e);return t.filter(n=>iI(n)>=0&&JZ(n,t))}function cI(e,t){let n=$p(e),o=n.length;if(o===0)return;let r=ln(Ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Cg(e){return cI(Ie(e).body,1)||e}function Eg(e){return cI(Ie(e).body,-1)||e}function pl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!fe(n,o)}function dI(e){$p(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function O1(e){let t=[];lI(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var YZ,Tg=p(()=>{"use strict";kt();an();Yn();Nc();YZ='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function or(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...or(e,r.id,n)])}function L1(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var Mc=p(()=>{"use strict"});function ui(e){return`data-base-ui-${e}`}var Gp=p(()=>{"use strict"});function Ac(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Pg);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Ze;let s=requestAnimationFrame(i);return Pg=s,()=>{Pg===s&&(cancelAnimationFrame(s),Pg=0)}}var Pg,D1=p(()=>{"use strict";Ot();Pg=0});function gI(e){return e?Io(e)?e.host:gI(e.parentNode):null}function QZ(e,t,n,{mark:o=!0}){let r=uI(t,e),i=o?mI(t,fI(r),new Set(r)):[],s=[],a=[];if(n){let d=uI(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);mI(t,fI(c),new Set(c)).forEach(u=>{let g=u.getAttribute("aria-hidden"),m=g!==null&&g!=="false",h=(qp.get(u)||0)+1;qp.set(u,h),s.push(u),h===1&&m&&Ig.add(u),m||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Yp.get(d)||0)+1;Yp.set(d,c),a.push(d),c===1&&d.setAttribute(pI,"")}),V1+=1,()=>{s.forEach(d=>{let c=(qp.get(d)||0)-1;qp.set(d,c),c||(Ig.has(d)||d.removeAttribute("aria-hidden"),Ig.delete(d))}),o&&a.forEach(d=>{let c=(Yp.get(d)||0)-1;Yp.set(d,c),c||d.removeAttribute(pI)}),V1-=1,V1||(qp=new WeakMap,Ig=new WeakSet,Yp=new WeakMap)}}function H1(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Ie(e[0]).body;return QZ(e,r,n,{mark:o})}var pI,qp,Ig,Yp,V1,uI,fI,mI,hI=p(()=>{"use strict";kt();an();pI="data-base-ui-inert",qp=new WeakMap,Ig=new WeakSet,Yp=new WeakMap,V1=0;uI=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=gI(n);return e.contains(o)?o:null}).filter(n=>n!=null),fI=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},mI=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Zt(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var bI,Ng,eJ,tJ,lme,cme,xI,yI,wI,ul=p(()=>{"use strict";bI={style:{transition:"none"}},Ng="data-base-ui-click-trigger",eJ="data-base-ui-swipe-ignore",tJ="data-swipe-ignore",lme=`[${eJ}]`,cme=`[${tJ}]`,xI={fallbackAxisSide:"none"},yI={fallbackAxisSide:"end"},wI={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Mg(e={}){let{ref:t,container:n,componentProps:o=Je,elementProps:r}=e,i=Ys(),a=F1()?.portalNode,[d,c]=It.useState(null),[f,u]=It.useState(null),g=Z(b=>{b!==null&&u(b)}),m=It.useRef(null);q(()=>{if(n===null){m.current&&(m.current=null,u(null),c(null));return}let b=(n&&(og(n)?n:n.current))??a??document.body;if(b==null){m.current&&(m.current=null,u(null),c(null));return}m.current!==b&&(m.current=b,u(null),c(b))},[n,a]);let h=de("div",o,{ref:[t,g],props:[{id:i,[nJ]:""},r]}),w=d&&h?B1.createPortal(h,d):null;return{node:f,nodeId:It.isValidElement(h)?h.props.id:void 0,subtree:w}}var It,B1,fl,vI,F1,nJ,Kp,Ag=p(()=>{"use strict";"use client";It=l(D(),1),B1=l(Pr(),1);kt();li();ll();Np();Ve();rt();Ot();I1();Tg();Tt();Pt();Gp();qe();ul();fl=l(k(),1),vI=It.createContext(null),F1=()=>It.useContext(vI),nJ=ui("portal");Kp=It.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:f,nodeId:u,subtree:g}=Mg({container:a,ref:n,componentProps:t,elementProps:c}),m=It.useRef(null),h=It.useRef(null),w=It.useRef(null),b=It.useRef(null),[x,y]=It.useState(null),_=It.useRef(!1),v=x?.modal,S=x?.open,C=!!x&&!x.modal&&x.open&&!!f;It.useEffect(()=>{if(!f||v)return;function T(I){f&&I.relatedTarget&&pl(I)&&(I.type==="focusin"?_.current&&(O1(f),_.current=!1):(dI(f),_.current=!0))}return On(Ne(f,"focusin",T,!0),Ne(f,"focusout",T,!0))},[f,v]),q(()=>{!f||S!==!0||!_.current||(O1(f),_.current=!1)},[S,f]);let E=It.useMemo(()=>({beforeOutsideRef:m,afterOutsideRef:h,beforeInsideRef:w,afterInsideRef:b,portalNode:f,setFocusManagerState:y}),[f]);return(0,fl.jsxs)(It.Fragment,{children:[g,(0,fl.jsxs)(vI.Provider,{value:E,children:[C&&f&&(0,fl.jsx)(Pc,{"data-type":"outside",ref:m,onFocus:T=>{if(pl(T,f))w.current?.focus();else{let I=x?x.domReference:null;Eg(I)?.focus()}}}),C&&f&&(0,fl.jsx)("span",{role:d,"aria-owns":u,style:wI}),f&&B1.createPortal(s,f),C&&f&&(0,fl.jsx)(Pc,{"data-type":"outside",ref:h,onFocus:T=>{if(pl(T,f))b.current?.focus();else{let I=x?x.domReference:null;Cg(I)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,me(ie.focusOut,T.nativeEvent))}}})]})]})})});function _I(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var SI=p(()=>{"use strict"});var ml,oJ,rJ,iJ,ta,rr,is=p(()=>{"use strict";"use client";ml=l(D(),1),oJ=l(k(),1),rJ=ml.createContext(null),iJ=ml.createContext(null),ta=()=>ml.useContext(rJ)?.id||null,rr=e=>{let t=ml.useContext(iJ);return e??t}});function sJ(e,t){let n=Qe(ct(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(ci(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function j1(){na=na.filter(e=>e.deref()?.isConnected)}function kI(e){j1(),e&&Zt(e)!=="body"&&(na.push(new WeakRef(e)),na.length>RI&&(na=na.slice(-RI)))}function CI(){return j1(),na[na.length-1]?.deref()}function aJ(e){return e?kg(e)?e:$p(e)[0]||e:null}function EI(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=A1(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return kg(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Zp(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:f="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:m,externalTree:h,getInsideElements:w}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:_,dataRef:v}=t.context,S=Z(()=>v.current.floatingContext?.nodeId),C=r===!1,E=Bp(x)&&C,T=ft(r),I=ft(i),A=ft(s),R=ft(f),L=ft(b),M=rr(h),O=F1(),P=_n.useRef(!1),N=_n.useRef(!1),j=_n.useRef(!1),B=_n.useRef(null),V=_n.useRef(""),F=_n.useRef(""),G=_n.useRef(null),W=_n.useRef(null),Y=po(G,m,O?.beforeInsideRef),z=po(W,O?.afterInsideRef),U=xt(),K=xt(),J=Gn(),he=O!=null,re=al(y),ye=Z((ne=re)=>ne?$p(ne):[]),Te=Z(()=>w?.().filter(ne=>ne!=null)??[]);_n.useEffect(()=>{if(o||!d)return;function ne(le){le.key==="Tab"&&fe(re,ln(Ie(re)))&&ye().length===0&&!E&&go(le)}let be=Ie(re);return Ne(be,"keydown",ne)},[o,re,d,E,ye]),_n.useEffect(()=>{if(o||!b)return;let ne=Ie(re);function be(){j.current=!1}function le(at){let pe=ct(at),He=Te(),ae=fe(y,pe)||fe(x,pe)||fe(O?.portalNode,pe)||He.some(Me=>Me===pe||fe(Me,pe));j.current=!ae,F.current=at.pointerType||"keyboard",Mr(pe,`[${Ng}]`)&&(N.current=!0,K.start(0,()=>{N.current=!1}))}function Pe(){F.current="keyboard"}return On(Ne(ne,"pointerdown",le,!0),Ne(ne,"pointerup",be,!0),Ne(ne,"pointercancel",be,!0),Ne(ne,"keydown",Pe,!0),be)},[o,y,x,re,b,O,K,Te]),_n.useEffect(()=>{if(o||!c)return;let ne=Ie(re);function be(){N.current=!0,K.start(0,()=>{N.current=!1})}function le(He){let ae=ct(He);kg(ae)&&(B.current=ae)}function Pe(He){let ae=He.relatedTarget,Me=He.currentTarget,We=ct(He);d&&ae==null&&We!=null&&fe(y,We)&&kI(We),queueMicrotask(()=>{let ht=S(),$=t.context.triggerElements,Q=Te(),Ae=ae?.hasAttribute(ui("focus-guard"))&&[G.current,W.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,Nr(g),Nr(u)].includes(ae),oe=!(fe(x,ae)||fe(y,ae)||fe(ae,y)||fe(O?.portalNode,ae)||Q.some(ue=>ue===ae||fe(ue,ae))||$.hasMatchingElement(ue=>fe(ue,ae))||Ae||M&&(or(M.nodesRef.current,ht).find(ue=>fe(ue.context?.elements.floating,ae)||fe(ue.context?.elements.domReference,ae))||L1(M.nodesRef.current,ht).find(ue=>[ue.context?.elements.floating,al(ue.context?.elements.floating)].includes(ae)||ue.context?.elements.domReference===ae)));if(Me===x&&re&&EI(re),a&&Me!==x&&!dl(We)&&ln(ne)===ne.body){if(Ye(re)&&(re.focus(),a==="popup")){J.request(()=>{re.focus()});return}let ue=ye(),Xe=B.current,wt=(Xe&&ue.includes(Xe)?Xe:null)||ue[ue.length-1]||re;Ye(wt)&&wt.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(E||!d)&&ae&&oe&&!N.current&&(E||ae!==CI())&&(P.current=!0,t.setOpen(!1,me(ie.focusOut,He)))})}function at(){j.current||(v.current.insideReactTree=!0,U.start(0,()=>{v.current.insideReactTree=!1}))}let pe=Ye(x)?x:null;if(!(!y&&!pe))return On(pe&&Ne(pe,"focusout",Pe),pe&&Ne(pe,"pointerdown",be),y&&Ne(y,"focusin",le),y&&Ne(y,"focusout",Pe),y&&O&&Ne(y,"focusout",at,!0))},[o,x,y,re,d,M,O,t,c,a,ye,E,S,v,U,K,J,u,g,Te]),_n.useEffect(()=>{if(o||!y||!b)return;let ne=Array.from(O?.portalNode?.querySelectorAll(`[${ui("portal")}]`)||[]),le=(M?L1(M.nodesRef.current,S()):[]).find(Me=>Bp(Me.context?.elements.domReference||null))?.context?.elements.domReference,at=[...[y,...ne,G.current,W.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...Te()],le,Nr(g),Nr(u),E?x:null].filter(Me=>Me!=null),pe=H1(at,{ariaHidden:d||E,mark:!1}),He=[y,...ne].filter(Me=>Me!=null),ae=H1(He);return()=>{ae(),pe()}},[b,o,x,y,d,O,E,M,S,u,g,Te]),q(()=>{if(!b||o||!Ye(re))return;V.current="",F.current="";let ne=Ie(re),be=ln(ne);queueMicrotask(()=>{let le=T.current,Pe=typeof le=="function"?le(R.current||""):le;if(Pe===void 0||Pe===!1||fe(re,be))return;let pe=null,He=()=>(pe==null&&(pe=ye(re)),pe[0]||re),ae;Pe===!0||Pe===null?ae=He():ae=Nr(Pe),ae=ae||He();let Me=fe(re,ln(ne)),We=v.current.openEvent,ht=We?.type==="mousedown"&&ci(We);Ac(ae,{sync:ht,preventScroll:ae===re,shouldFocus(){if(!L.current)return!1;if(Me)return!0;let $=ln(ne);return!($!==ae&&fe(re,$))}})})},[o,b,re,ye,T,R,L,v]);let ce=_n.useRef(null);q(()=>{if(o||!re){ce.current=null;return}ce.current&&(ce.current.cancelled=!0,ce.current=null);let ne=Ie(re),be=ln(ne),le=R.current==null;kI(be);function Pe(pe){if(pe.open||(V.current=sJ(pe.nativeEvent,F.current)),(pe.reason===ie.focusOut&&pe.triggerElement?.hasAttribute(ui("focus-guard"))||pe.reason===ie.triggerHover&&pe.nativeEvent.type==="mouseleave")&&(P.current=!0),pe.reason===ie.outsidePress)if(pe.nested)P.current=!1;else if(ci(pe.nativeEvent)||kc(pe.nativeEvent))P.current=!1;else{let He=!1;Ie(re).createElement("div").focus({get preventScroll(){return He=!0,!1}}),He?P.current=!1:P.current=!0}}_.on("openchange",Pe);function at(pe){let He=I.current,ae=typeof He=="function"?He(pe):He;if(ae===void 0||ae===!1)return null;ae===null&&(ae=!0);let Me=x?.isConnected?x:null,We=be?.isConnected&&Zt(be)!=="body"?be:null,ht=le?We||Me:Me||We;return ht||(ht=CI()||null),typeof ae=="boolean"?ht:Nr(ae)||ht||null}return()=>{_.off("openchange",Pe);let pe=ln(ne),He=Te(),ae=fe(y,pe)||He.some(Q=>Q===pe||fe(Q,pe))||M&&or(M.nodesRef.current,S(),!1).some(Q=>fe(Q.context?.elements.floating,pe)),Me=I.current,We=V.current,ht=at(We),$={cancelled:!1};ce.current=$,queueMicrotask(()=>{ce.current===$&&(ce.current=null);let Q=aJ(ht),Ae=A.current??typeof Me!="boolean";if(!$.cancelled&&Me&&!P.current&&Ye(Q)&&(!(!Ae&&Q!==pe&&pe!==ne.body)||ae)){let oe={preventScroll:!0};We==="keyboard"&&(oe.focusVisible=!0),Q.focus(oe)}P.current=!1})}},[o,y,re,I,A,R,_,M,x,S,Te]),q(()=>{if(!mt.engine.webkit||b||!y)return;let ne=ln(Ie(y));!Ye(ne)||!es(ne)||fe(y,ne)&&ne.blur()},[b,y]),q(()=>{if(!(o||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[o,O,d,b,t,c,x]),q(()=>{if(!(o||!re))return EI(re),()=>{queueMicrotask(j1)}},[o,re]);let we=!o&&(d?!E:!0)&&(he||d);return(0,Xp.jsxs)(_n.Fragment,{children:[we&&(0,Xp.jsx)(Pc,{"data-type":"inside",ref:Y,onFocus:ne=>{if(d){let be=ye();Ac(be[be.length-1])}else O?.portalNode&&(P.current=!1,pl(ne,O.portalNode)?Cg(x)?.focus():Nr(g??O.beforeOutsideRef)?.focus())}}),n,we&&(0,Xp.jsx)(Pc,{"data-type":"inside",ref:z,onFocus:ne=>{d?Ac(ye()[0]):O?.portalNode&&(c&&(P.current=!0),pl(ne,O.portalNode)?Eg(x)?.focus():Nr(u??O.afterOutsideRef)?.focus())}})]})}var _n,Xp,RI,na,TI=p(()=>{"use strict";"use client";_n=l(D(),1);kt();li();ll();Ja();Xs();rt();Ve();Mn();tr();ni();an();I1();Yn();nr();Tg();Mc();Nc();Tt();Pt();Gp();D1();hI();Ag();is();ul();$v();Xp=l(k(),1);RI=20,na=[]});function Qp(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=ie.triggerPress}=t,c=e.context.dataRef,f=Jp.useRef(void 0),u=Gn(),g=xt(),m=Jp.useMemo(()=>{function h(b,x,y,_){let v=me(d,x,y);b&&_==="touch"&&a>0?g.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function w(b,x,y){let _=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:_&&(typeof s=="function"?s():s)?!y(_.type):!1}return{onPointerDown(b){f.current=Mo(b.pointerType,!0)&&kc(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=f.current,y=b.nativeEvent,_=e.select("open");if(b.button!==0||o==="click"||Mo(x,!0)&&i)return;let v=w(_,b.currentTarget,T=>T==="click"||T==="mousedown"),S=ct(y),C=es(S);if(C||x==="virtual"){h(v,y,C?S:b.currentTarget,x);return}let E=b.currentTarget;u.request(()=>{h(v,y,E,x)})},onClick(b){if(o==="mousedown-only")return;let x=f.current;if(o==="mousedown"&&x){f.current=void 0;return}if(Mo(x,!0)&&i)return;let y=e.select("open"),_=w(y,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(_,b.nativeEvent,b.currentTarget,x)},onKeyDown(){f.current=void 0}}},[c,o,i,d,e,s,r,u,g,a]);return Jp.useMemo(()=>n?{reference:m}:Je,[n,m])}var Jp,PI=p(()=>{"use strict";"use client";Jp=l(D(),1);ni();Mn();Ot();Yn();nr();Tt();Pt()});function lJ(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,f=t.axis==="x"?i.height:0,u=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,g-=o||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,g=a&&t.y!=null?t.y:g),r=!0,{width:c,height:f,x:u,y:g,top:g,right:u+c,bottom:g+f,left:u}}}}function II(e){return e!=null&&e.clientX!=null}function z1(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=bo.useRef(!1),c=bo.useRef(null),[f,u]=bo.useState(),[g,m]=bo.useState([]),h=Z(_=>{e.set("positionReference",_)}),w=Z((_,v,S)=>{d.current||a.current.openEvent&&!II(a.current.openEvent)||e.set("positionReference",lJ(S??s,{x:_,y:v,axis:o,dataRef:a,pointerType:f}))}),b=Z(_=>{r?c.current||(w(_.clientX,_.clientY,_.currentTarget),m([])):w(_.clientX,_.clientY,_.currentTarget)}),x=Mo(f)?i:r;bo.useEffect(()=>{if(!n){h(s);return}if(!x)return;function _(){c.current?.(),c.current=null}let v=Qe(i);function S(C){let E=ct(C);fe(i,E)?_():w(C.clientX,C.clientY)}return!a.current.openEvent||II(a.current.openEvent)?c.current=Ne(v,"mousemove",S):h(s),_},[x,n,i,a,s,e,w,h,g]),bo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),bo.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),bo.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=bo.useMemo(()=>{function _(v){u(v.pointerType)}return{onPointerDown:_,onPointerEnter:_,onMouseMove:b,onMouseEnter:b}},[b]);return bo.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var bo,NI=p(()=>{"use strict";"use client";bo=l(D(),1);li();rt();kt();Yn();nr()});function cJ(){return!1}function dJ(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function gl(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=cJ,bubbles:a,externalTree:d}=t,c=e.useState("open"),f=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,m=rr(d),h=Z(typeof r=="function"?r:()=>!1),w=typeof r=="function"?h:r,b=w!==!1,x=Z(()=>i),{escapeKey:y,outsidePress:_}=dJ(a),v=Ln.useRef(!1),S=Ln.useRef(!1),C=Ln.useRef(!1),E=Ln.useRef(!1),T=Ln.useRef(!1),I=Ln.useRef(""),A=Ln.useRef(null),R=xt(),L=xt(),M=xt(),O=Z(()=>{L.clear(),u.current.insideReactTree=!1}),P=Z(z=>{let U=u.current.floatingContext?.nodeId;return(m?or(m.nodesRef.current,U):[]).some(J=>J.context?.open&&!J.context.dataRef.current[z])}),N=Z(z=>hg(z,e.select("floatingElement"))||hg(z,e.select("domReferenceElement"))),j=Z(z=>{s()&&e.setOpen(!1,me(ie.triggerPress,z.nativeEvent))}),B=Z(z=>{if(!c||!n||!o||z.key!=="Escape")return;let U=VP(z)?z.nativeEvent:z;if(T.current||U.isComposing||!y&&P("__escapeKeyBubbles"))return;let K=me(ie.escapeKey,U);e.setOpen(!1,K),K.isCanceled||z.preventDefault(),!y&&!K.isPropagationAllowed&&z.stopPropagation()}),V=Z(()=>{u.current.insideReactTree=!0,L.start(0,O)}),F=Z(z=>{if(!c||!n||z.button!==0)return;let U=ct(z.nativeEvent);fe(e.select("floatingElement"),U)&&(v.current||(v.current=!0,S.current=!1))}),G=Z(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(S.current=!0)});Ln.useEffect(()=>{function z(U){U.open||(E.current=!1)}return g.on("openchange",z),()=>{g.off("openchange",z)}},[g]),Ln.useEffect(()=>O,[O]),Ln.useEffect(()=>{if(!c||!n)return c||(E.current=!1,T.current=!1,I.current="",A.current=null),O;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=_;let z=new qn,U=Ie(f);function K(){M.clear(),T.current=!0}function J(){T.current=!0,M.start(mt.engine.webkit?5:0,()=>{T.current=!1})}function he(){C.current=!0,z.start(0,()=>{C.current=!1})}function re(){v.current=!1,S.current=!1}function ye(){let $=I.current,Q=$==="pen"||!$?"mouse":$,Ae=x(),oe=typeof Ae=="function"?Ae():Ae;return typeof oe=="string"?oe:oe[Q]}function Te($){let Q=ye();return Q==="intentional"&&$.type!=="click"||Q==="sloppy"&&$.type==="click"}function ce($){let Q=u.current.floatingContext?.nodeId,Ae=m&&or(m.nodesRef.current,Q).some(oe=>hg($,oe.context?.elements.floating));return N($)||Ae}function we($){if(Te($)){$.type!=="click"&&!N($)&&(z.clear(),C.current=!1),O();return}if(u.current.insideReactTree){O();return}let Q=ct($),Ae=`[${ui("inert")}]`,oe=Be(Q)?Q.getRootNode():null,ue=Array.from((Io(oe)?oe:Ie(e.select("floatingElement"))).querySelectorAll(Ae)),Xe=e.context.triggerElements;if(Q&&(Xe.hasElement(Q)||Xe.hasMatchingElement(dt=>fe(dt,Q))))return;let wt=Be(Q)?Q:null;for(;wt&&!ai(wt);){let dt=ii(wt);if(ai(dt)||!Be(dt))break;wt=dt}if(!(ue.length&&Be(Q)&&!UP(Q)&&!fe(Q,e.select("floatingElement"))&&ue.every(dt=>!fe(wt,dt)))){if(Ye(Q)&&!("touches"in $)){let dt=ai(Q),Kt=sn(Q),Un=/auto|scroll/,ti=dt||Un.test(Kt.overflowX),ao=dt||Un.test(Kt.overflowY),Tn=ti&&Q.clientWidth>0&&Q.scrollWidth>Q.clientWidth,Pn=ao&&Q.clientHeight>0&&Q.scrollHeight>Q.clientHeight,Wn=Kt.direction==="rtl",lo=Pn&&(Wn?$.offsetX<=Q.offsetWidth-Q.clientWidth:$.offsetX>Q.clientWidth),Mt=Tn&&$.offsetY>Q.clientHeight;if(lo||Mt)return}if(!ce($)){if(ye()==="intentional"){if($.detail!==0&&!ci($)&&!E.current)return;if(C.current){z.clear(),C.current=!1;return}}typeof w=="function"&&!w($)||P("__outsidePressBubbles")||(e.setOpen(!1,me(ie.outsidePress,$)),O())}}}function ne($){ye()!=="sloppy"||$.pointerType==="touch"||!e.select("open")||!n||N($)||we($)}function be($){if(ye()!=="sloppy"||!e.select("open")||!n||N($))return;let Q=$.touches[0];Q&&(A.current={startTime:Date.now(),startX:Q.clientX,startY:Q.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},R.start(1e3,()=>{A.current&&(A.current.dismissOnTouchEnd=!1,A.current.dismissOnMouseDown=!1)}))}function le($,Q){let Ae=ct($);if(!Ae)return;let oe=Ne(Ae,$.type,()=>{Q($),oe()})}function Pe($){I.current="touch",le($,be)}function at($){R.clear(),$.type==="pointerdown"&&($.button===0&&(E.current=!0),I.current=$.pointerType),!($.type==="mousedown"&&A.current&&!A.current.dismissOnMouseDown)&&le($,Q=>{Q.type==="pointerdown"?ne(Q):we(Q)})}function pe($){if($.type==="pointercancel"&&(E.current=!1),!v.current)return;let Q=S.current;if(re(),ye()==="intentional"){if($.type==="pointercancel"){Q&&he();return}if(!ce($)){if(Q){he();return}typeof w=="function"&&!w($)||(z.clear(),C.current=!0,O())}}}function He($){if(ye()!=="sloppy"||!A.current||N($))return;let Q=$.touches[0];if(!Q)return;let Ae=Math.abs(Q.clientX-A.current.startX),oe=Math.abs(Q.clientY-A.current.startY),ue=Math.sqrt(Ae*Ae+oe*oe);ue>5&&(A.current.dismissOnTouchEnd=!0),ue>10&&(we($),R.clear(),A.current=null)}function ae($){le($,He)}function Me($){ye()!=="sloppy"||!A.current||N($)||(A.current.dismissOnTouchEnd&&we($),R.clear(),A.current=null)}function We($){le($,Me)}let ht=On(o&&On(Ne(U,"keydown",B),Ne(U,"compositionstart",K),Ne(U,"compositionend",J)),b&&On(Ne(U,"click",at,!0),Ne(U,"pointerdown",at,!0),Ne(U,"pointerup",pe,!0),Ne(U,"pointercancel",pe,!0),Ne(U,"mousedown",at,!0),Ne(U,"mouseup",pe,!0),Ne(U,"touchstart",Pe,{capture:!0,passive:!0}),Ne(U,"touchmove",ae,{capture:!0,passive:!0}),Ne(U,"touchend",We,{capture:!0,passive:!0})));return()=>{ht(),z.clear(),re(),C.current=!1}},[u,f,o,b,w,c,n,y,_,B,O,x,P,N,m,e,R,M]);let W=Ln.useMemo(()=>({onKeyDown:B,onPointerDown:j,onClick:j}),[B,j]),Y=Ln.useMemo(()=>({onKeyDown:B,onPointerDown:G,onMouseDown:G,onClickCapture:V,onMouseDownCapture(z){V(),F(z)},onPointerDownCapture(z){V(),F(z)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[B,V,F,G]);return Ln.useMemo(()=>n?{reference:W,floating:Y,trigger:W}:{},[n,W,Y])}var Ln,MI=p(()=>{"use strict";"use client";Ln=l(D(),1);li();ll();an();rt();Mn();kt();tr();is();Tt();Pt();Gp();Yn();nr();Mc()});var AI=p(()=>{"use strict"});var Oc,Og=p(()=>{"use strict";on();Tt();Pt();Oc=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(tt(99,this.componentName,t,this.componentName));n.setOpen(!0,me(ie.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,me(ie.imperativeAction))}}});function OI(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),f=s;return t.useSyncedValue("floatingId",r),q(()=>{let u={open:a,floatingId:r,referenceElement:d,floatingElement:c};Be(d)&&(u.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(u.positionReference=d),o.update(u)},[a,r,d,c,o]),o.context.onOpenChange=f,o.context.nested=i,o}var LI=p(()=>{"use strict";"use client";Ve();kt()});function Lg(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=Z(r),{mounted:d,setMounted:c,transitionStatus:f}=oi(t,!1,!1,s),u=t?!1:o;q(()=>{t&&a(!1)},[t,a]);let g=U1.useRef(d),m=U1.useRef(!1),h=eg(),w=()=>{g.current=!1,c(!1),i()};q(()=>{g.current=d,m.current&&(m.current=!1,!t&&d&&w())});let b=Z(()=>{if(g.current){if(t){m.current=!0,h();return}w()}});return uo({enabled:d&&!t&&!u,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:f,preventUnmountingOnClose:u,forceUnmount:b}}var U1,W1=p(()=>{"use strict";"use client";U1=l(D(),1);rt();Ve();n1();vc();qs()});function HI(e){return t=>t==="touch"?e.current:!0}function Dg(e,t=!1){let n=Ys(),o=ta()!=null,r=lt(()=>e(n,o)).current;return OI({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Vg({handle:e,store:t}){return q(()=>e.attachStore(t),[e,t]),null}function DI(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function pJ(e,t){let n=$1.useRef(null);return Z(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),DI(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),DI(t))})}function G1(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function q1(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function BI(e,t,n,o={}){let r=n.reason,i=r===ie.triggerHover,s=t&&r===ie.triggerFocus,a=!t&&(r===ie.triggerPress||r===ie.escapeKey),d=q1(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let f=G1(e.state,t,n.trigger,d()),u={...o.extraState,...f};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?VI.flushSync(c):c()}function Hg(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=pJ(e,n),s=Z(d=>{let c=n.select("open"),f=n.select("activeTriggerId");if(f===e){let u={activeTriggerElement:d,...c?o:null};n.update(u);return}if(f==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(u)}}),a=Z(d=>{i(d),d&&s(d)});return q(()=>(a(t.current),()=>a(null)),[a,t,n,e]),q(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Bg(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=$1.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");q(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let f=e.select("activeTriggerId"),u=null;if(f){let g=e.context.triggerElements.getById(f);if(g)o.current=f,g!==e.state.activeTriggerElement&&(c.activeTriggerElement=g);else{for(let[m,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=m,c.activeTriggerElement=h,o.current=m;break}c.activeTriggerId===void 0&&(o.current===f?u=f:o.current=null)}}else o.current=null;if(!u&&!f&&!e.state.openedWithoutTrigger&&d===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[m,h]=g.value;c.activeTriggerId=m,c.activeTriggerElement=h,o.current=m}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=me(ie.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function Fg(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=Lg({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return lt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function jg(e,t){e.useSyncedValues(t),q(()=>()=>{e.update({activeTriggerProps:Je,inactiveTriggerProps:Je,popupProps:Je})},[e])}function FI(e,t){q(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),q(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var $1,VI,Lc,Y1=p(()=>{"use strict";"use client";$1=l(D(),1),VI=l(Pr(),1);Ot();Np();rt();Ve();Nn();fg();is();LI();W1();Tt();Pt();Lc={tabIndex:-1,[Lp]:""}});var fi,jI=p(()=>{"use strict";fi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var zI=p(()=>{"use strict"});function eu(){return{s:mJ,v:void 0,o:null,p:null}}function gJ(e){return e instanceof WI?e.deref():e}function hJ(e,t={}){let n=eu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,f=!1;function u(){a>=r&&(s=n,n=eu(),a=0)}function g(){let m=n,{length:h}=arguments;for(let x=0,y=h;x<y;x++){let _=arguments[x];if(typeof _=="function"||typeof _=="object"&&_!==null){let v=m.o;v===null&&(m.o=v=new WeakMap);let S=v.get(_);S===void 0?(m=eu(),v.set(_,m)):m=S}else{let v=m.p;v===null&&(m.p=v=new Map);let S=v.get(_);S===void 0?(m=eu(),v.set(_,m),a++):m=S}}if(m.s===zg)return m.v;if(s!==null){let x=s;for(let y=0,_=h;y<_;y++){let v=arguments[y],S;if(typeof v=="function"||typeof v=="object"&&v!==null){let C=x.o;S=C!==null?C.get(v):void 0}else{let C=x.p;S=C!==null?C.get(v):void 0}if(S===void 0){x=null;break}x=S}if(x!==null&&x.s===zg){let y=m;return y.s=zg,y.v=x.v,u(),x.v}}let w=m,b=e.apply(null,arguments);if(c++,o){let x=gJ(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new WI(b):b}return w.s=zg,w.v=b,i&&u(),b}return g.clearCache=()=>{n=eu(),s=null,a=0,g.resetResultsCount()},g.resultsCount=()=>c,g.resetResultsCount=()=>{c=0},g}function bJ(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function xJ(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function yJ(e){let t=Array.isArray(e[0])?e[0]:e;return xJ(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function $I(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),bJ(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let f={...n,...d},{memoize:u,memoizeOptions:g=[],argsMemoize:m=hJ,argsMemoizeOptions:h=[]}=f,w=UI(g),b=UI(h),x=yJ(r),y=u(function(){return i++,c.apply(null,arguments)},...w),_=!0,v=m(function(){s++;let{length:C}=x,E=new Array(C);for(let T=0;T<C;T++)E[T]=x[T].apply(null,arguments);return a=y.apply(null,E),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:m})};return Object.assign(o,{withTypes:()=>o}),o}function wJ(e){let t;return{get(n){return t&&e(t.key,n)?t.value:K1},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function vJ(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return K1}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:f}=c;for(let u=0;u<f;u++){let g=c[u];if(d(g.value,a))return g}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function SJ(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function X1(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=_J,maxSize:r=1,resultEqualityCheck:i}=n,s=SJ(o),a=0,d=r<=1?wJ(s):vJ(r,s);function c(){let f=d.get(arguments);if(f===K1){if(f=e.apply(null,arguments),a++,i){let u=d.findMatchingEntry(f,i);u&&(f=u.value,a!==0&&a--)}d.put(arguments,f)}return f}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var uJ,fJ,WI,mJ,zg,K1,UI,_J,Z1=p(()=>{"use strict";uJ=class{constructor(e){this.value=e}deref(){return this.value}},fJ=()=>typeof WeakRef>"u"?uJ:WeakRef,WI=fJ(),mJ=0,zg=1;K1=Symbol("NOT_FOUND");UI=e=>Array.isArray(e)?e:[e];_J=(e,t)=>e===t});var GI=p(()=>{"use strict";Z1()});var qI,RJ,kJ,phe,YI=p(()=>{"use strict";on();Z1();GI();qI={maxSize:1,equalityCheck:Object.is},RJ=$I({memoize:X1,memoizeOptions:qI}),kJ=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...qI,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[u=>u,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(tt(2));return(u,g,m,h)=>{let w=u.__cacheKey__;w||(w={id:i},u.__cacheKey__=w,i+=1);let b=r.get(w);if(!b){let x=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>y[0],s];break}case 2:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(x=[...x,n]),b=RJ(...x),b.selectorArgs=y,r.set(w,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=m;case 1:b.selectorArgs[0]=g;case 0:default:}switch(c){case 0:return b(u);case 1:return b(u,g);case 2:return b(u,g,m);default:return b(u,g,m,h)}}}},phe=kJ()});var XI=ut(KI=>{"use strict";var Dc=D();function CJ(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var EJ=typeof Object.is=="function"?Object.is:CJ,TJ=Dc.useState,PJ=Dc.useEffect,IJ=Dc.useLayoutEffect,NJ=Dc.useDebugValue;function MJ(e,t){var n=t(),o=TJ({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return IJ(function(){r.value=n,r.getSnapshot=t,J1(r)&&i({inst:r})},[e,n,t]),PJ(function(){return J1(r)&&i({inst:r}),e(function(){J1(r)&&i({inst:r})})},[e]),NJ(n),n}function J1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!EJ(e,n)}catch{return!0}}function AJ(e,t){return t()}var OJ=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?AJ:MJ;KI.useSyncExternalStore=Dc.useSyncExternalStore!==void 0?Dc.useSyncExternalStore:OJ});var tu=ut((mhe,ZI)=>{"use strict";ZI.exports=XI()});var QI=ut(JI=>{"use strict";var Ug=D(),LJ=tu();function DJ(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var VJ=typeof Object.is=="function"?Object.is:DJ,HJ=LJ.useSyncExternalStore,BJ=Ug.useRef,FJ=Ug.useEffect,jJ=Ug.useMemo,zJ=Ug.useDebugValue;JI.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=BJ(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=jJ(function(){function d(m){if(!c){if(c=!0,f=m,m=o(m),r!==void 0&&s.hasValue){var h=s.value;if(r(h,m))return u=h}return u=m}if(h=u,VJ(f,m))return h;var w=o(m);return r!==void 0&&r(h,w)?(f=m,h):(f=m,u=w)}var c=!1,f,u,g=n===void 0?null:n;return[function(){return d(t())},g===null?void 0:function(){return d(g())}]},[t,n,o,r]);var a=HJ(e,i[0],i[1]);return FJ(function(){s.hasValue=!0,s.value=a},[a]),zJ(a),a}});var t4=ut((hhe,e4)=>{"use strict";e4.exports=QI()});function o4(){return e0}function r4(e){Q1.push(e)}function nu(e){let t=(n,o)=>{let r=lt(UJ).current,i;try{e0=r;for(let s of Q1)s.before(r);i=e(n,o);for(let s of Q1)s.after(r);r.didInitialize=!0}finally{e0=void 0}return i};return t.displayName=e.displayName||e.name,t}function Wg(e){return n4.forwardRef(nu(e))}function UJ(){return{didInitialize:!1}}var n4,Q1,e0,Vc=p(()=>{"use strict";n4=l(D(),1);Nn();Q1=[]});function $g(e,t,n,o,r){return $J(e,t,n,o,r)}function GJ(e,t,n,o,r){let i=i4.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,t0.useSyncExternalStore)(e.subscribe,i,i)}function qJ(e,t,n,o,r){let i=o4();if(!i)return GJ(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function YJ(e,t,n,o,r){return(0,s4.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var i4,t0,s4,WJ,$J,Gg=p(()=>{"use strict";i4=l(D(),1),t0=l(tu(),1),s4=l(t4(),1);zm();Vc();WJ=xc(19),$J=WJ?qJ:YJ;r4({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,t0.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var qg,n0=p(()=>{"use strict";Gg();qg=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return $g(this,t,n,o,r)}}});var hl,ir,a4=p(()=>{"use strict";"use client";hl=l(D(),1);n0();Gg();rt();Ve();Ot();ir=class extends qg{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){hl.useDebugValue(t);let o=this;q(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;q(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);q(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){hl.useDebugValue(t);let o=this,r=n!==void 0;q(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return hl.useDebugValue(t),$g(this,this.selectors[t],n,o,r)}useContextCallback(t,n){hl.useDebugValue(t);let o=Z(n??Ze);this.context[t]=o}useStateSetter(t){let n=hl.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var Yg,KJ,XJ,l4,c4=p(()=>{"use strict";"use client";Yg=l(D(),1),KJ=l(Pr(),1),XJ=l(tu(),1),l4=l(k(),1)});var Hc=p(()=>{"use strict";zI();YI();Gg();n0();a4();c4()});var ss=p(()=>{"use strict";Yn();Mc();nr();Nc();Tg()});var ZJ,Bc,o0=p(()=>{"use strict";Hc();SI();ss();ZJ={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Bc=class extends ir{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:_I(),nested:o,triggerElements:i},ZJ),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&HP(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function Xg(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Bc({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Je,inactiveTriggerProps:Je,popupProps:Je}}function p4(e,t){return t!==void 0&&Kg(e)&&ou(e)===t}function JJ(e,t){return p4(e,t)?!0:t!==void 0&&Kg(e)&&ou(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var ou,Kg,d4,Zg,u4=p(()=>{"use strict";Ot();o0();ou=e=>e.triggerIdProp??e.activeTriggerId,Kg=e=>e.openProp??e.open,d4=e=>(e.popupElement?.id??e.floatingId)||void 0;Zg={open:Kg,mounted:e=>e.mounted,transitionStatus:e=>Kg(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ou,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:d4,isTriggerActive:(e,t)=>t!==void 0&&ou(e)===t,isOpenedByTrigger:(e,t)=>p4(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ou(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>JJ(e,t)?d4(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function Jg(e){let t=r0.useCallback(o=>e===void 0?Ze:e.subscribeStore(o),[e]),n=r0.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,f4.useSyncExternalStore)(t,n,()=>e?.serverStore)}var r0,f4,m4=p(()=>{"use strict";"use client";r0=l(D(),1),f4=l(tu(),1);Ot()});var sr=p(()=>{"use strict";AI();Og();Y1();jI();u4();m4()});function i0(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Ys(),i=ta()!=null,s=lt(()=>new Bc({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new fi,floatingId:r,syncOnly:!1,nested:i})).current;return q(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=Be(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var g4=p(()=>{"use strict";"use client";kt();Np();Ve();Nn();sr();is();o0()});function a0(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=mi.useRef(!1),a=mi.useRef(null),d=mi.useRef(!0),c=xt();mi.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let g=Qe(u);function m(){let b=e.select("domReferenceElement");!e.select("open")&&Ye(b)&&b===ln(Ie(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function w(){d.current=!1}return On(Ne(g,"blur",m),s0&&Ne(g,"keydown",h,!0),s0&&Ne(g,"pointerdown",w,!0))},[e,n]),mi.useEffect(()=>{if(!n)return;function u(g){if(g.reason===ie.triggerPress||g.reason===ie.escapeKey){let m=e.select("domReferenceElement");Be(m)&&(a.current=m,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let f=mi.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(g){let m=g.currentTarget;if(s.current){if(a.current===m)return;u()}let h=ct(g.nativeEvent);if(Be(h)){if(s0&&!g.relatedTarget){if(!d.current&&!es(h))return}else if(!WP(h))return}let w=Zs(g.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=g;if(e.select("open")&&w||!o){e.setOpen(!0,me(ie.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,me(ie.triggerFocus,b,x))})},onBlur(g){u();let m=g.relatedTarget,h=g.nativeEvent,w=Be(m)&&m.hasAttribute(ui("focus-guard"))&&m.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=ln(Ie(b));!m&&x===b||fe(i.current.floatingContext?.refs.floating.current,x)||fe(b,x)||w||Zs(m??x,e.context.triggerElements)||e.setOpen(!1,me(ie.triggerFocus,h))})}}},[i,o,e,c]);return mi.useMemo(()=>n?{reference:f,trigger:f}:{},[n,f])}var mi,s0,h4=p(()=>{"use strict";"use client";mi=l(D(),1);li();tr();ll();an();Mn();kt();Gp();Yn();Tt();Pt();s0=mt.os.mac&&mt.engine.webkit});function Fc(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Qg.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Qg.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function eh(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=Qg.get(n);i&&i!==e&&Fc(i),Fc(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,Qg.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function jc(e){let t=e.context.dataRef.current,n=lt(()=>t.hoverInteractionState??l0.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),yc(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var l0,Qg,th=p(()=>{"use strict";"use client";Wm();Nn();Mn();ss();l0=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new qn;restTimeout=new qn;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Qg=new WeakMap});function d0(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=rr(),f=ta(),u=jc(e),g=xt(),m=Z(()=>bg(d.current.openEvent?.type,u.interactedInside)),h=Z(()=>$P(d.current.openEvent?.type)),w=Z(()=>{Fc(u)});q(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,w())},[i,u,w]),c0.useEffect(()=>w,[w]),q(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&h()&&Be(a)&&s){let b=a,x=s,y=Ie(s),_=c?.nodesRef.current.find(E=>E.id===f)?.context?.elements.floating;_&&(_.style.pointerEvents="");let v=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,S=_!==x?_:null,C=u.handleCloseOptions?.getScope?.()??v??S??Mr(b,"[data-rootownerid]")??y.body;return eh(u,{scopeElement:C,referenceElement:b,floatingElement:x}),()=>{w()}}},[n,i,a,s,u,h,c,f,w]),c0.useEffect(()=>{if(!n)return;function b(){return!!(c&&f&&or(c.nodesRef.current,f).length>0)}function x(E){let T=Or(o,"close",u.pointerType),I=()=>{e.setOpen(!1,me(ie.triggerHover,E)),c?.events.emit("floating.closed",E)};T?u.openChangeTimeout.start(T,I):(u.openChangeTimeout.clear(),I())}function y(E){let T=ct(E);if(!C1(T)){u.interactedInside=!1;return}u.interactedInside=Mr(T,"[aria-haspopup]")!=null}function _(){u.openChangeTimeout.clear(),g.clear(),c?.events.off("floating.closed",S),w()}function v(E){if(b()&&c){c.events.on("floating.closed",S);return}if(Zs(E.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,I=E.relatedTarget;if(!(c&&T&&Be(I)&&or(c.nodesRef.current,T,!1).some(R=>fe(R.context?.elements.floating,I)))){if(u.handler){u.handler(E);return}w(),h()&&!m()&&x(E)}}function S(E){!c||!f||b()||g.start(0,()=>{c.events.off("floating.closed",S),e.setOpen(!1,me(ie.triggerHover,E)),c.events.emit("floating.closed",E)})}let C=s;return On(C&&Ne(C,"mouseenter",_),C&&Ne(C,"mouseleave",v),C&&Ne(C,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",S)})},[n,s,e,d,o,r,h,m,w,u,c,f,g])}var c0,b4=p(()=>{"use strict";"use client";c0=l(D(),1);li();ll();Ve();an();rt();Mn();kt();Tt();Pt();is();Yn();Mc();th();Fp()});function p0(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=QJ,externalTree:c,isActiveTrigger:f=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:m,guardStaleOpen:h=!1}=t,{dataRef:w,events:b}=e.context,x=rr(c),y=jc(e),_=oa.useRef(!1),v=ft(r),S=ft(o),C=ft(s),E=ft(n),T=ft(m),I=ft(g),A=Z(()=>bg(w.current.openEvent?.type,y.interactedInside)),R=Z(()=>T.current?.()!==!1),L=Z((P,N,j)=>{let B=e.context.triggerElements;if(B.hasElement(N))return!P||!fe(P,N);if(!Be(j))return!1;let V=j;return B.hasMatchingElement(F=>fe(F,V))&&(!P||!fe(P,V))}),M=Z(()=>{if(!y.handler)return;Ie(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),O=Z(()=>{Fc(y)});return f&&(y.handleCloseOptions=r?.__options),oa.useEffect(()=>M,[M]),oa.useEffect(()=>{if(!n)return;function P(N){N.open?_.current=!1:(_.current=N.reason===ie.triggerHover,M(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",P),()=>{b.off("openchange",P)}},[n,b,y,M]),oa.useEffect(()=>{if(!n)return;function P(G,W=!0){let Y=Or(S.current,"close",y.pointerType);Y?y.openChangeTimeout.start(Y,()=>{e.setOpen(!1,me(ie.triggerHover,G)),x?.events.emit("floating.closed",G)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,me(ie.triggerHover,G)),x?.events.emit("floating.closed",G))}let N=d.current??(f?e.select("domReferenceElement"):null);if(!Be(N))return;function j(G){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Mo(y.pointerType))return;let W=E1(C.current),Y=Or(S.current,"open",y.pointerType),z=ct(G),U=G.currentTarget??null,K=e.select("domReferenceElement"),J=U;if(Be(z)&&!e.context.triggerElements.hasElement(z)){for(let le of e.context.triggerElements.elements())if(fe(le,z)){J=le;break}}Be(U)&&Be(K)&&!e.context.triggerElements.hasElement(U)&&fe(U,K)&&(J=K);let he=J==null?!1:L(K,J,z),re=e.select("open"),ye=I.current?.()??e.select("transitionStatus")==="ending",Te=!re&&ye&&_.current,ce=!he&&Be(J)&&Be(K)&&fe(K,J)&&Te,we=W>0&&!Y,ne=he&&(re||Te)||ce,be=!re||he;if(ne){R()&&e.setOpen(!0,me(ie.triggerHover,G,J));return}we||(Y?y.openChangeTimeout.start(Y,()=>{be&&R()&&e.setOpen(!0,me(ie.triggerHover,G,J))}):be&&R()&&e.setOpen(!0,me(ie.triggerHover,G,J)))}function B(G){if(A()){O();return}M();let W=e.select("domReferenceElement"),Y=Ie(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=w.current.floatingContext??u?.();if(Zs(G.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||y.openChangeTimeout.clear();let K=d.current;y.handler=v.current({...z,tree:x,x:G.clientX,y:G.clientY,onClose(){O(),M(),E.current&&!A()&&K===e.select("domReferenceElement")&&P(G,!0)}}),Y.addEventListener("mousemove",y.handler),y.handler(G);return}(y.pointerType==="touch"?!fe(e.select("floatingElement"),G.relatedTarget):!0)&&P(G)}function V(G){fe(N,G.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let F=h?Ne(N,"mouseout",V):void 0;return a?On(Ne(N,"mousemove",j,{once:!0}),Ne(N,"mouseenter",j),Ne(N,"mouseleave",B),F):On(Ne(N,"mouseenter",j),Ne(N,"mouseleave",B),F)},[M,O,w,S,e,n,v,y,f,L,A,i,a,C,d,x,E,u,I,R,h]),oa.useMemo(()=>{if(!n)return;function P(N){y.pointerType=N.pointerType}return{onPointerDown:P,onPointerEnter:P,onMouseMove(N){let{nativeEvent:j}=N,B=N.currentTarget,V=e.select("domReferenceElement"),F=e.select("open"),G=L(V,B,N.target);if(i&&!Mo(y.pointerType))return;if(F&&G&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let U=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;eh(y,{scopeElement:U,referenceElement:B,floatingElement:z})}}let W=E1(C.current);if(F&&!G||W===0||!G&&y.restTimeoutPending&&N.movementX**2+N.movementY**2<2)return;y.restTimeout.clear();function Y(){if(y.restTimeoutPending=!1,A())return;let z=e.select("open");!y.blockMouseMove&&(!z||G)&&R()&&e.setOpen(!0,me(ie.triggerHover,j,B))}y.pointerType==="touch"?x4.flushSync(()=>{Y()}):G&&F?Y():(y.restTimeoutPending=!0,y.restTimeout.start(W,Y))}}},[n,y,A,L,i,e,C,R])}var oa,x4,QJ,y4=p(()=>{"use strict";"use client";oa=l(D(),1),x4=l(Pr(),1);li();ll();an();rt();Xs();kt();Tt();Pt();is();Yn();nr();th();Fp();QJ={current:null}});function w4(e){return mt.engine.webkit&&e.movementX===0&&e.movementY===0}function oh(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function nh(e,t){return oh(t,e===w1||e===ug,e===Dp||e===Vp)}function u0(e,t,n){return oh(t,e===ug,n?e===Dp:e===Vp)||e==="Enter"||e===" "||e===""}function eQ(e,t,n){return oh(t,n?e===Dp:e===Vp,e===ug)}function tQ(e,t,n,o){let r=n?e===Vp:e===Dp,i=e===w1;return t==="both"||t==="horizontal"&&o?e==="Escape":oh(t,r,i)}function f0(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:f=!1,virtual:u=!1,focusItemOnOpen:g="auto",focusItemOnHover:m=!0,openOnArrowKeyDown:h=!0,disabledIndices:w=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:y,id:_,resetOnPointerLeave:v=!0,externalTree:S,nestedReturnFocusRef:C,grid:E}=t,T=E!=null,I=e.useState("open"),A=e.useState("floatingElement"),R=e.useState("domReferenceElement"),L=e.context.dataRef,M=al(A),O=Bp(R),P=ft(M),N=ta(),j=rr(S),B=Sn.useRef(g),V=Sn.useRef(s??-1),F=Sn.useRef(null),G=Sn.useRef(!0),W=Z($=>{r(V.current===-1?null:V.current,$)}),Y=Sn.useRef(!!A),z=Sn.useRef(I),U=Sn.useRef(!1),K=Sn.useRef(!1),J=Sn.useRef(null),he=ft(w),re=ft(I),ye=ft(s),Te=ft(v),ce=Gn(),we=Gn(),ne=Z(()=>{ce.cancel();function $(ue){u||(J.current=Ac(ue,{sync:U.current,preventScroll:!0}))}let Q=n.current[V.current],Ae=K.current;Q&&$(Q),(U.current?ue=>ue():ue=>ce.request(ue))(()=>{let ue=n.current[V.current]||Q;if(!ue)return;Q||$(ue),He&&(Ae||!G.current)&&ue.scrollIntoView?.({block:"nearest",inline:"nearest"})})});q(()=>{L.current.orientation=b},[L,b]),q(()=>{I||(F.current=null),(!I||g!=="auto")&&(B.current=g)},[I,g]),q(()=>{i&&(I&&A?(V.current=s??-1,B.current&&s!=null&&(K.current=!0,W())):Y.current&&(V.current=-1,W()))},[i,I,A,s,W]),q(()=>{if(i){if(!I){U.current=!1;return}if(A)if(o==null){if(U.current=!1,ye.current!=null)return;if(Y.current&&(V.current=-1,ne()),(!z.current||!Y.current)&&B.current&&(F.current!=null||B.current===!0&&F.current==null)){let $=0,Q=()=>{n.current[0]==null?($<2&&($?oe=>we.request(oe):queueMicrotask)(Q),$+=1):(V.current=F.current==null||u0(F.current,x,f)||c?cl(n):Ic(n),F.current=null,W())};Q()}}else os(n.current,o)||(V.current=o,ne(),K.current=!1)}},[i,I,A,o,ye,c,n,x,f,W,ne,we]),q(()=>{if(!i||A||!j||u||!Y.current)return;let $=j.nodesRef.current,Q=$.find(ue=>ue.id===N)?.context?.elements.floating,Ae=ln(Ie(R??Q??null)),oe=$.some(ue=>ue.context&&fe(ue.context.elements.floating,Ae));Q&&!oe&&G.current&&Q.focus({preventScroll:!0})},[i,A,R,j,N,u]),q(()=>{z.current=I,Y.current=!!A});let be=o!=null,le=Z($=>{if(!re.current)return;let Q=n.current.indexOf($.currentTarget);Q!==-1&&(V.current!==Q||o!==Q)&&(V.current=Q,W($))}),Pe=Z(()=>y??j?.nodesRef.current.find($=>$.id===N)?.context?.dataRef?.current.orientation),at=Z(()=>cl(n,he.current)),pe=Z($=>{if(G.current=!1,U.current=!0,$.which===229||!re.current&&$.currentTarget===P.current)return;if(c&&tQ($.key,b,f,T)){nh($.key,Pe())||go($),e.setOpen(!1,me(ie.listNavigation,$.nativeEvent));let ue=C?.current??R;Ye(ue)&&ue.focus();return}o!=null&&o!==V.current&&!os(n.current,o)&&(V.current=o);let Q=V.current,Ae=cl(n,w),oe=Ic(n,w);if(O||($.key==="Home"&&(go($),V.current=Ae,W($)),$.key==="End"&&(go($),V.current=oe,W($))),E!=null){let ue=E($,V.current,n,b,d,f,w,Ae,oe);if(ue!=null&&ue!==V.current&&(V.current=ue,W($)),b==="both")return}if(nh($.key,b)){go($);let ue=ln($.currentTarget.ownerDocument);if(I&&!u&&fe($.currentTarget,ue)&&!n.current.some(dt=>dt!=null&&fe(dt,ue))){V.current=u0($.key,b,f)?Ae:oe,W($),o===V.current&&ne();return}let{index:Xe,wrapped:wt}=nI(n.current,Q,{decrement:!u0($.key,b,f),loopFocus:d,allowEscape:a,disabledIndices:w,minIndex:Ae,maxIndex:oe});wt&&(U.current=!1),V.current=Xe,W($)}}),He=Sn.useMemo(()=>({onFocus(Q){U.current=!0,le(Q)},onClick({currentTarget:Q}){u||Q.focus({preventScroll:!0})},onMouseMove(Q){w4(Q)||(U.current=!0,K.current=!1,m&&le(Q))},onPointerLeave(Q){if(!re.current||!G.current||Q.pointerType==="touch")return;U.current=!0;let Ae=Q.relatedTarget;if(!(!m||n.current.includes(Ae))&&Te.current&&(J.current?.(),J.current=null,V.current=-1,W(Q),!u)){let oe=P.current,ue=ln(Ie(oe));oe&&fe(oe,ue)&&oe.focus({preventScroll:!0})}}}),[le,re,P,m,n,W,Te,u]),ae=Sn.useMemo(()=>u&&I&&be&&{"aria-activedescendant":`${_}-${o}`},[u,I,be,_,o]),Me=Sn.useMemo(()=>({...O?{}:ae,onKeyDown($){if($.key==="Tab"&&$.shiftKey&&I&&!u){let Q=ct($.nativeEvent);if(Q&&!fe(P.current,Q))return;go($);let Ae=me(ie.focusOut,$.nativeEvent);e.setOpen(!1,Ae);let oe=C?.current??R;!Ae.isCanceled&&Ye(oe)&&oe.focus();return}pe($)},onPointerMove($){w4($)||(G.current=!0)}}),[ae,pe,P,O,e,I,u,R,C]),We=Sn.useMemo(()=>{function $(oe){e.setOpen(!0,me(ie.listNavigation,oe.nativeEvent,oe.currentTarget))}function Q(oe){g==="auto"&&ci(oe.nativeEvent)&&(B.current=!u)}function Ae(oe){B.current=g,g==="auto"&&kc(oe.nativeEvent)&&(B.current=!0)}return{onKeyDown(oe){let ue=e.select("open");G.current=!1;let Xe=oe.key.startsWith("Arrow"),wt=eQ(oe.key,Pe(),f),dt=nh(oe.key,ue?b:x),Kt=(c?wt:dt)||oe.key==="Enter"||oe.key.trim()==="";if(u&&ue&&(!c||es(oe.currentTarget)))return pe(oe);if(!(!ue&&!h&&Xe)){if(Kt){let Un=nh(oe.key,Pe());F.current=c&&Un?null:oe.key}if(c){wt&&(go(oe),ue?(V.current=at(),W(oe),u&&P.current?.focus()):$(oe));return}dt&&(ye.current!=null&&(V.current=ye.current),go(oe),!ue&&h?$(oe):pe(oe),ue&&W(oe))}},onFocus(oe){oe.target===oe.currentTarget&&e.select("open")&&!u&&(V.current=-1,W(oe))},onPointerDown:Ae,onPointerEnter:Ae,onMouseDown:Q,onClick:Q}},[pe,g,at,c,W,e,h,b,x,Pe,f,ye,u,P]),ht=Sn.useMemo(()=>({...ae,...We}),[ae,We]);return Sn.useMemo(()=>i?{reference:ht,floating:Me,item:He,trigger:We}:{},[i,ht,Me,We,He])}var Sn,v4=p(()=>{"use strict";"use client";Sn=l(D(),1);ni();Ve();an();rt();Xs();tr();kt();Tt();Pt();is();Nc();fg();Yn();D1();nr()});function m0(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:f=null}=t,u=Z(a),g=e.useState("open"),m=xt(),h=bl.useRef(""),w=bl.useRef(f??r??-1),b=bl.useRef(null),x=Z(v=>{function S(O){return o?.current[O]}function C(O){let P=S(O);return P&&!dl(P)||P?.matches(":disabled")?!1:s==null||!rs(Qo,O,s)}function E(O,P,N=0){if(O.length===0)return-1;let j=(N%O.length+O.length)%O.length,B=P.toLowerCase();for(let V=0;V<O.length;V+=1){let F=(j+V)%O.length;if(!(!O[F]?.toLowerCase().startsWith(B)||!C(F)))return F}return-1}let T=n.current;if(h.current.length>0&&v.key===" "&&(go(v),u?.(!0)),h.current.length>0&&h.current[0]!==" "&&E(T,h.current)===-1&&v.key!==" "&&u?.(!1),T==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;g&&v.key!==" "&&(go(v),u?.(!0));let I=h.current==="";I&&(w.current=f??r??-1),T.every((O,P)=>O&&C(P)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",w.current=b.current),h.current+=v.key,m.start(c,()=>{h.current="",w.current=b.current,u?.(!1)});let L=((I?f??r??-1:w.current)??0)+1,M=E(T,h.current,L);M!==-1?(i?.(M,v),b.current=M):v.key!==" "&&(h.current="",u?.(!1))}),y=Z(v=>{let S=v.relatedTarget,C=e.select("domReferenceElement"),E=e.select("floatingElement");fe(C,S)||fe(E,S)||(m.clear(),h.current="",w.current=b.current,u?.(!1))});q(()=>{!g&&f!==null||(m.clear(),b.current=null,h.current!==""&&(h.current="",u?.(!1)))},[g,f,m,u]);let _=bl.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return bl.useMemo(()=>d?{reference:_,floating:_}:{},[d,_])}var bl,_4=p(()=>{"use strict";"use client";bl=l(D(),1);Ve();rt();Mn();Ot();Nc();Yn();nr()});function rh(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function ih(e,t,n,o,r,i,s,a,d,c){let f=!1;return rh(e,t,n,o,r,i)&&(f=!f),rh(e,t,r,i,s,a)&&(f=!f),rh(e,t,s,a,d,c)&&(f=!f),rh(e,t,d,c,n,o)&&(f=!f),f}function oQ(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function sh(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function g0(e={}){let{blockPointerEvents:t=!1}=e,n=new qn,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:f})=>{let u=s?.split("-")[0],g=!1,m=null,h=null,w=typeof performance<"u"?performance.now():0;function b(y,_){let v=performance.now(),S=v-w;if(m===null||h===null||S===0)return m=y,h=_,w=v,!1;let C=y-m,E=_-h,T=C*C+E*E,I=S*S*nQ;return m=y,h=_,w=v,T<I}function x(){n.clear(),d()}return function(_){n.clear();let v=a.domReference,S=a.floating;if(!v||!S||u==null||r==null||i==null)return;let{clientX:C,clientY:E}=_,T=ct(_),I=_.type==="mouseleave",A=fe(S,T),R=fe(v,T);if(A&&(g=!0,!I))return;if(R&&(g=!1,!I)){g=!0;return}if(I&&Be(_.relatedTarget)&&fe(S,_.relatedTarget))return;function L(){return!!(f&&or(f.nodesRef.current,c).length>0)}function M(){L()||x()}if(L())return;let O=v.getBoundingClientRect(),P=S.getBoundingClientRect(),N=r>P.right-P.width/2,j=i>P.bottom-P.height/2,B=P.width>O.width,V=P.height>O.height,F=(B?O:P).left,G=(B?O:P).right,W=(V?O:P).top,Y=(V?O:P).bottom;if(u==="top"&&i>=O.bottom-1||u==="bottom"&&i<=O.top+1||u==="left"&&r>=O.right-1||u==="right"&&r<=O.left+1){M();return}let z=!1;switch(u){case"top":z=sh(C,E,F,O.top+1,G,P.bottom-1);break;case"bottom":z=sh(C,E,F,P.top+1,G,O.bottom-1);break;case"left":z=sh(C,E,P.right-1,Y,O.left+1,W);break;case"right":z=sh(C,E,O.right-1,Y,P.left+1,W);break;default:}if(z)return;if(g&&!oQ(C,E,O)){M();return}if(!I&&b(C,E)){M();return}let U=!1;switch(u){case"top":{let K=B?vt/2:vt*4,J=B||N?r+K:r-K,he=B?r-K:N?r+K:r-K,re=i+vt+1,ye=N||B?P.bottom-vt:P.top,Te=N?B?P.bottom-vt:P.top:P.bottom-vt;U=ih(C,E,J,re,he,re,P.left,ye,P.right,Te);break}case"bottom":{let K=B?vt/2:vt*4,J=B||N?r+K:r-K,he=B?r-K:N?r+K:r-K,re=i-vt,ye=N||B?P.top+vt:P.bottom,Te=N?B?P.top+vt:P.bottom:P.top+vt;U=ih(C,E,J,re,he,re,P.left,ye,P.right,Te);break}case"left":{let K=V?vt/2:vt*4,J=V||j?i+K:i-K,he=V?i-K:j?i+K:i-K,re=r+vt+1,ye=j||V?P.right-vt:P.left,Te=j?V?P.right-vt:P.left:P.right-vt;U=ih(C,E,ye,P.top,Te,P.bottom,re,J,re,he);break}case"right":{let K=V?vt/2:vt*4,J=V||j?i+K:i-K,he=V?i-K:j?i+K:i-K,re=r-vt,ye=j||V?P.left+vt:P.right,Te=j?V?P.left+vt:P.right:P.left+vt;U=ih(C,E,re,J,re,he,ye,P.top,Te,P.bottom);break}default:}U?g||n.start(40,M):M()}};return o.__options={...e,blockPointerEvents:t},o}var S4,nQ,vt,R4=p(()=>{"use strict";kt();Mn();Yn();Mc();S4=.1,nQ=S4*S4,vt=.5});function k4(e,t,n){let{reference:o,floating:r}=e,i=ho(t),s=Wp(t),a=Up(s),d=vn(t),c=i==="y",f=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,g=o[a]/2-r[a]/2,m;switch(d){case"top":m={x:f,y:o.y-r.height};break;case"bottom":m={x:f,y:o.y+o.height};break;case"right":m={x:o.x+o.width,y:u};break;case"left":m={x:o.x-r.width,y:u};break;default:m={x:o.x,y:o.y}}let h=Ao(t);return h&&(m[s]+=g*(h==="end"?1:-1)*(n&&c?-1:1)),m}async function C4(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:f="viewport",elementContext:u="floating",altBoundary:g=!1,padding:m=0}=pi(t,e),h=Rg(m),b=a[g?u==="floating"?"reference":"floating":u],x=ts(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:f,strategy:d})),y=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},S=ts(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:_,strategy:d}):y);return{top:(x.top-S.top+h.top)/v.y,bottom:(S.bottom-x.bottom+h.bottom)/v.y,left:(x.left-S.left+h.left)/v.x,right:(S.right-x.right+h.right)/v.x}}async function iQ(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=vn(n),a=Ao(n),d=ho(n)==="y",c=P4.has(s)?-1:1,f=i&&d?-1:1,u=pi(t,e),{mainAxis:g,crossAxis:m,alignmentAxis:h}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof h=="number"&&(m=a==="end"?h*-1:h),d?{x:m*f,y:g*c}:{x:g*c,y:m*f}}var rQ,E4,T4,P4,I4,N4,M4,A4,O4=p(()=>{"use strict";ns();ns();rQ=50,E4=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:C4},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:f,y:u}=k4(c,o,d),g=o,m=0,h={};for(let w=0;w<i.length;w++){let b=i[w];if(!b)continue;let{name:x,fn:y}=b,{x:_,y:v,data:S,reset:C}=await y({x:f,y:u,initialPlacement:o,placement:g,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});f=_??f,u=v??u,h[x]={...h[x],...S},C&&m<rQ&&(m++,typeof C=="object"&&(C.placement&&(g=C.placement),C.rects&&(c=C.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):C.rects),{x:f,y:u}=k4(c,g,d)),w=-1)}return{x:f,y:u,placement:g,strategy:r,middlewareData:h}},T4=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:f=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:w=!0,...b}=pi(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=vn(r),y=ho(a),_=vn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),S=g||(_||!w?[jp(a)]:eI(a)),C=h!=="none";!g&&C&&S.push(...tI(a,w,h,v));let E=[a,...S],T=await d.detectOverflow(t,b),I=[],A=((o=i.flip)==null?void 0:o.overflows)||[];if(f&&I.push(T[x]),u){let O=QP(r,s,v);I.push(T[O[0]],T[O[1]])}if(A=[...A,{placement:r,overflows:I}],!I.every(O=>O<=0)){var R,L;let O=(((R=i.flip)==null?void 0:R.index)||0)+1,P=E[O];if(P&&(!(u==="alignment"?y!==ho(P):!1)||A.every(B=>ho(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:O,overflows:A},reset:{placement:P}};let N=(L=A.filter(j=>j.overflows[0]<=0).sort((j,B)=>j.overflows[1]-B.overflows[1])[0])==null?void 0:L.placement;if(!N)switch(m){case"bestFit":{var M;let j=(M=A.filter(B=>{if(C){let V=ho(B.placement);return V===y||V==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(V=>V>0).reduce((V,F)=>V+F,0)]).sort((B,V)=>B[1]-V[1])[0])==null?void 0:M[0];j&&(N=j);break}case"initialPlacement":N=a;break}if(r!==N)return{reset:{placement:N}}}return{}}}},P4=new Set(["left","top"]);I4=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await iQ(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},N4=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:_,y:v}=y;return{x:_,y:v}}},...c}=pi(e,t),f={x:n,y:o},u=await i.detectOverflow(t,c),g=ho(r),m=Sg(g),h=f[m],w=f[g],b=(y,_)=>_g(_+u[y==="y"?"top":"left"],_,_-u[y==="y"?"bottom":"right"]);s&&(h=b(m,h)),a&&(w=b(g,w));let x=d.fn({...t,[m]:h,[g]:w});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[m]:s,[g]:a}}}}}},M4=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:f=!0,crossAxis:u=!0}=pi(e,t),g={x:r,y:i},m=ho(s),h=Sg(m),w=g[h],b=g[m],x=pi(c,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(f){let S=h==="y"?"height":"width",C=a.reference[h]-a.floating[S]+y.mainAxis,E=a.reference[h]+a.reference[S]-y.mainAxis;w<C?w=C:w>E&&(w=E)}if(u){var _,v;let S=h==="y"?"width":"height",C=P4.has(vn(s)),E=a.reference[m]-a.floating[S]+(C&&((_=d.offset)==null?void 0:_[m])||0)+(C?0:y.crossAxis),T=a.reference[m]+a.reference[S]+(C?0:((v=d.offset)==null?void 0:v[m])||0)-(C?y.crossAxis:0);b<E?b=E:b>T&&(b=T)}return{[h]:w,[m]:b}}}},A4=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=pi(e,t),d=await r.detectOverflow(t,a),c=vn(n),f=Ao(n),u=ho(n)==="y",{width:g,height:m}=o.floating,h,w;c==="top"||c==="bottom"?(h=c,w=f===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=c,h=f==="end"?"top":"bottom");let b=m-d.top-d.bottom,x=g-d.left-d.right,y=Js(m-d[h],b),_=Js(g-d[w],x),v=t.middlewareData.shift,S=!v,C=y,E=_;v!=null&&v.enabled.x&&(E=x),v!=null&&v.enabled.y&&(C=b),S&&!f&&(u?E=g-2*Lr(d.left,d.right):C=m-2*Lr(d.top,d.bottom)),await s({...t,availableWidth:E,availableHeight:C});let T=await r.getDimensions(i.floating);return g!==T.width||m!==T.height?{reset:{rects:!0}}:{}}}}});function V4(e){let t=sn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ye(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Qs(n)!==i||Qs(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function b0(e){return Be(e)?e:e.contextElement}function zc(e){let t=b0(e);if(!Ye(t))return di(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=V4(t),s=(i?Qs(n.width):n.width)/o,a=(i?Qs(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function H4(e){let t=Qe(e);return!ig()||!t.visualViewport?sQ:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function aQ(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===Qe(e)}function xl(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=b0(e),s=di(1);t&&(o?Be(o)&&(s=zc(o)):s=zc(e));let a=aQ(i,n,o)?H4(i):di(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,f=r.width/s.x,u=r.height/s.y;if(i&&o){let g=Qe(i),m=Be(o)?Qe(o):o,h=g,w=sg(h);for(;w&&m!==h;){let b=zc(w),x=w.getBoundingClientRect(),y=sn(w),_=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*b.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,f*=b.x,u*=b.y,d+=_,c+=v,h=Qe(w),w=sg(h)}}return ts({width:f,height:u,x:d,y:c})}function ah(e,t){let n=Ap(e).scrollLeft;return t?t.left+n:xl(si(e)).left+n}function B4(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-ah(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function lQ(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=si(o),a=t?Mp(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=di(1),f=di(0),u=Ye(o);if((u||!i)&&((Zt(o)!=="body"||rl(s))&&(d=Ap(o)),u)){let m=xl(o);c=zc(o),f.x=m.x+o.clientLeft,f.y=m.y+o.clientTop}let g=s&&!u&&!i?B4(s,d):di(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+f.x+g.x,y:n.y*c.y-d.scrollTop*c.y+f.y+g.y}}function cQ(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function dQ(e){let t=Ap(e),n=e.ownerDocument.body,o=Lr(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Lr(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+ah(e),s=-t.scrollTop;return sn(n).direction==="rtl"&&(i+=Lr(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function uQ(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=Qe(e),i=si(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,f=0;if(s){let g=!ig()||t==="fixed";o?g||(c=-s.offsetLeft,f=-s.offsetTop):(a=s.width,d=s.height,g&&(c=s.offsetLeft,f=s.offsetTop))}if(ah(i)<=0){let g=i.ownerDocument,m=g.body,h=getComputedStyle(m),w=g.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-m.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=pQ&&(a-=x)}return{width:a,height:d,x:c,y:f}}function fQ(e,t){let n=xl(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=zc(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function L4(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=uQ(e,n,t);else if(t==="document")o=dQ(si(e));else if(Be(t))o=fQ(t,n);else{let r=H4(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return ts(o)}function mQ(e,t){let n=t.get(e);if(n)return n;let o=Ks(e,[],!1).filter(a=>Be(a)&&Zt(a)!=="body"),r=null,i=sn(e).position==="fixed",s=i?ii(e):e;for(;Be(s)&&!ai(s);){let a=sn(s),d=rg(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=ii(s)}return t.set(e,o),o}function gQ(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Mp(t)?[]:mQ(t,this._c):[].concat(n),o],a=L4(t,s[0],r),d=a.top,c=a.right,f=a.bottom,u=a.left;for(let g=1;g<s.length;g++){let m=L4(t,s[g],r);d=Lr(m.top,d),c=Js(m.right,c),f=Js(m.bottom,f),u=Lr(m.left,u)}return{width:c-u,height:f-d,x:u,y:d}}function hQ(e){let{width:t,height:n}=V4(e);return{width:t,height:n}}function bQ(e,t,n){let o=Ye(t),r=si(t),i=n==="fixed",s=xl(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=di(0);if((o||!i)&&((Zt(t)!=="body"||rl(r))&&(a=Ap(t)),o)){let g=xl(t,!0,i,t);d.x=g.x+t.clientLeft,d.y=g.y+t.clientTop}!o&&r&&(d.x=ah(r));let c=r&&!o&&!i?B4(r,a):di(0),f=s.left+a.scrollLeft-d.x-c.x,u=s.top+a.scrollTop-d.y-c.y;return{x:f,y:u,width:s.width,height:s.height}}function h0(e){return sn(e).position==="static"}function D4(e,t){if(!Ye(e)||sn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return si(e)===n&&(n=n.ownerDocument.body),n}function F4(e,t){let n=Qe(e);if(Mp(e))return n;if(!Ye(e)){let r=ii(e);for(;r&&!ai(r);){if(Be(r)&&!h0(r))return r;r=ii(r)}return n}let o=D4(e,t);for(;o&&dP(o)&&h0(o);)o=D4(o,t);return o&&ai(o)&&h0(o)&&!rg(o)?n:o||pP(e)||n}function yQ(e){return sn(e).direction==="rtl"}function j4(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function wQ(e,t,n){let o=null,r,i=si(e);function s(){var f;clearTimeout(r),(f=o)==null||f.disconnect(),o=null}function a(f,u){f===void 0&&(f=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:m,top:h,width:w,height:b}=g;if(f||t(),!w||!b)return;let x=zp(h),y=zp(i.clientWidth-(m+w)),_=zp(i.clientHeight-(h+b)),v=zp(m),C={rootMargin:-x+"px "+-y+"px "+-_+"px "+-v+"px",threshold:Lr(0,Js(1,u))||1},E=!0;function T(I){let A=I[0].intersectionRatio;if(!j4(g,e.getBoundingClientRect()))return a();if(A!==u){if(!E)return a();A?a(!1,A):r=setTimeout(()=>{a(!1,1e-7)},1e3)}E=!1}try{o=new IntersectionObserver(T,{...C,root:i.ownerDocument})}catch{o=new IntersectionObserver(T,C)}o.observe(e)}let d=Qe(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function iu(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=b0(e),f=r||i?[...c?Ks(c):[],...t?Ks(t):[]]:[];f.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let u=c&&a?wQ(c,n,i):null,g=-1,m=null;s&&(m=new ResizeObserver(x=>{let[y]=x;y&&y.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var _;(_=m)==null||_.observe(t)})),n()}),c&&!d&&m.observe(c),t&&m.observe(t));let h,w=d?xl(e):null;d&&b();function b(){let x=xl(e);w&&!j4(w,x)&&n(),w=x,h=requestAnimationFrame(b)}return n(),()=>{var x;f.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),u?.(),(x=m)==null||x.disconnect(),m=null,d&&cancelAnimationFrame(h)}}var sQ,pQ,xQ,ru,z4,U4,W4,$4,G4,lh,x0=p(()=>{"use strict";O4();ns();kt();sQ=di(0);pQ=25;xQ=async function(e){let t=this.getOffsetParent||F4,n=this.getDimensions,o=await n(e.floating);return{reference:bQ(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};ru={convertOffsetParentRelativeRectToViewportRelativeRect:lQ,getDocumentElement:si,getClippingRect:gQ,getOffsetParent:F4,getElementRects:xQ,getClientRects:cQ,getDimensions:hQ,getScale:zc,isElement:Be,isRTL:yQ};z4=I4,U4=N4,W4=T4,$4=A4,G4=M4,lh=(e,t,n)=>{let o=new Map,r=n??{},i={...ru,...r.platform,_c:o};return E4(e,t,{...r,platform:i})}});function dh(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!dh(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!dh(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function X4(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function q4(e,t){let n=X4(e);return Math.round(t*n)/n}function y0(e){let t=Qt.useRef(e);return ch(()=>{t.current=e}),t}function Z4(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[f,u]=Qt.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,m]=Qt.useState(o);dh(g,o)||m(o);let[h,w]=Qt.useState(null),[b,x]=Qt.useState(null),y=Qt.useCallback(B=>{B!==C.current&&(C.current=B,w(B))},[]),_=Qt.useCallback(B=>{B!==E.current&&(E.current=B,x(B))},[]),v=i||h,S=s||b,C=Qt.useRef(null),E=Qt.useRef(null),T=Qt.useRef(f),I=d!=null,A=y0(d),R=y0(r),L=y0(c),M=Qt.useCallback(()=>{if(!C.current||!E.current)return;let B={placement:t,strategy:n,middleware:g};R.current&&(B.platform=R.current),lh(C.current,E.current,B).then(V=>{let F={...V,isPositioned:L.current!==!1};O.current&&!dh(T.current,F)&&(T.current=F,K4.flushSync(()=>{u(F)}))})},[g,t,n,R,L]);ch(()=>{c===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[c]);let O=Qt.useRef(!1);ch(()=>(O.current=!0,()=>{O.current=!1}),[]),ch(()=>{if(v&&(C.current=v),S&&(E.current=S),v&&S){if(A.current)return A.current(v,S,M);M()}},[v,S,M,A,I]);let P=Qt.useMemo(()=>({reference:C,floating:E,setReference:y,setFloating:_}),[y,_]),N=Qt.useMemo(()=>({reference:v,floating:S}),[v,S]),j=Qt.useMemo(()=>{let B={position:n,left:0,top:0};if(!N.floating)return B;let V=q4(N.floating,f.x),F=q4(N.floating,f.y);return a?{...B,transform:"translate("+V+"px, "+F+"px)",...X4(N.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:V,top:F}},[n,a,N.floating,f.x,f.y]);return Qt.useMemo(()=>({...f,update:M,refs:P,elements:N,floatingStyles:j}),[f,M,P,N,j])}var Qt,Y4,K4,_Q,SQ,ch,w0,v0,_0,S0,R0,k0=p(()=>{"use strict";x0();x0();Qt=l(D(),1),Y4=l(D(),1),K4=l(Pr(),1),_Q=typeof document<"u",SQ=function(){},ch=_Q?Y4.useLayoutEffect:SQ;w0=(e,t)=>{let n=z4(e);return{name:n.name,fn:n.fn,options:[e,t]}},v0=(e,t)=>{let n=U4(e);return{name:n.name,fn:n.fn,options:[e,t]}},_0=(e,t)=>({fn:G4(e).fn,options:[e,t]}),S0=(e,t)=>{let n=W4(e);return{name:n.name,fn:n.fn,options:[e,t]}},R0=(e,t)=>{let n=$4(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Oo=p(()=>{"use strict";YP();TI();Ag();PI();NI();MI();g4();h4();b4();y4();v4();_4();R4();k0()});function J4({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,f]=C0.useState(0),[u,g]=C0.useState(0),m=c===0,h=gl(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let b=ct(w);if(m&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===b||y===b||fe(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:m});return pg(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(w,b)=>{!e.select("open")&&!e.select("mounted")||(f(w),g(b))}),q(()=>{!o&&!r&&(f(0),g(0))},[o,r]),q(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),jg(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var C0,Q4=p(()=>{"use strict";"use client";C0=l(D(),1);Ve();x1();Oo();ss();sr()});function fn(e){let t=ph.useContext(E0);if(!e&&t===void 0)throw new Error(tt(27));return t}var ph,E0,gi=p(()=>{"use strict";"use client";on();ph=l(D(),1),E0=ph.createContext(void 0)});var Uc,T0=p(()=>{"use strict";Hc();Uc=class extends ir{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function tN(){let e=new fi;return new Uc(Object.freeze(nN(void 0,e)),Object.freeze(oN(e)),eN)}function nN(e,t,n,o=!1){return{...Xg(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function oN(e){return{popupRef:uh.createRef(),backdropRef:uh.createRef(),internalBackdropRef:uh.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var uh,eN,fh,P0=p(()=>{"use strict";uh=l(D(),1);Hc();T0();sr();eN={...Zg,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},fh=class extends ir{constructor(t,n,o){let r=new fi,i=nN(t,r,n,o);super(i,oN(r),eN)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(G1(this.state,t,n.trigger)))}}});function iN(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:f,triggerId:u,defaultTriggerId:g=null}=t,m=e==="drawer",h=e==="alert-dialog",w=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",y=fn(!0),_=y!=null,v={modal:w,disablePointerDismissal:b,nested:_,role:x},S=Dg((R,L)=>new fh({open:r,openProp:o,activeTriggerId:g,triggerIdProp:u,...v},R,L),!0);S.useControlledProp("openProp",o),S.useControlledProp("triggerIdProp",u),S.useSyncedValues(v),S.useContextCallback("onOpenChange",i),S.useContextCallback("onOpenChangeComplete",s);let C=S.useState("open"),E=S.useState("mounted"),T=S.useState("payload");FI(S,C),Bg(S);let{forceUnmount:I}=Fg(C,S);rN.useImperativeHandle(c,()=>({unmount:I,close:()=>S.setOpen(!1,me(ie.imperativeAction))}),[I,S]);let A=C||E||f!=null;return(0,su.jsxs)(E0.Provider,{value:S,children:[f&&(0,su.jsx)(Vg,{handle:f,store:S}),A&&(0,su.jsx)(J4,{store:S,parentContext:y?.context,isDrawer:m}),typeof n=="function"?n({payload:T}):n]})}var rN,su,sN=p(()=>{"use strict";"use client";rN=l(D(),1);Q4();gi();P0();Tt();Pt();sr();su=l(k(),1)});var aN,lN,cN=p(()=>{"use strict";"use client";aN=l(D(),1);gi();qe();ge();lN=aN.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=fn(),c=d.useState("open"),f=d.useState("nested"),u=d.useState("mounted"),g=d.useState("transitionStatus");return de("div",t,{state:{open:c,transitionStatus:g},ref:[d.context.backdropRef,n],stateAttributesMapping:Ec,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!f})})});var dN,pN,uN=p(()=>{"use strict";"use client";dN=l(D(),1);gi();qe();Op();Tt();Pt();pN=dN.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=fn(),f=c.useState("open"),{getButtonProps:u,buttonRef:g}=No({disabled:s,native:a}),m={disabled:s};function h(w){f&&c.setOpen(!1,me(ie.closePress,w.nativeEvent))}return de("button",t,{state:m,ref:[n,g],props:[{onClick:h},d,u]})})});var fN,mN,gN=p(()=>{"use strict";"use client";fN=l(D(),1);gi();qe();mo();mN=fN.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=fn(),c=Rt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),de("p",t,{ref:n,props:[{id:c},a]})})});function gh(){let e=mh.useContext(I0);if(e===void 0)throw new Error(tt(26));return e}var mh,I0,hh=p(()=>{"use strict";"use client";on();mh=l(D(),1),I0=mh.createContext(void 0)});function RQ(e){return Ye(e)&&e.tagName==="INPUT"}function M0(e){return!!(RQ(e)&&e.selectionStart!=null||Ye(e)&&e.tagName==="TEXTAREA")}function A0(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=hN(e,t,"left"),c=bh(e),f=bh(t);n==="ltr"&&(d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-f.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-f.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-f.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-f.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+f.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+f.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=hN(e,t,"top"),c=bh(e),f=bh(t);d-f.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-f.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+f.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+f.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function hN(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function bh(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var xh,yh,wh,vh,_h,Sh,Wc,N0,bN,au=p(()=>{"use strict";kt();ss();xh="ArrowUp",yh="ArrowDown",wh="ArrowLeft",vh="ArrowRight",_h="Home",Sh="End",Wc=new Set([xh,yh,wh,vh,_h,Sh]),N0="Shift",bN=[N0,"Control","Alt","Meta"]});var xN,Rh=p(()=>{"use strict";xN="--nested-dialogs"});var swe,awe,lwe,cwe,yN,kh=p(()=>{"use strict";ge();swe=H.open,awe=H.closed,lwe=H.startingStyle,cwe=H.endingStyle,yN="data-nested-dialog-open"});var Ch,D0=p(()=>{"use strict";Xt();ge();kh();Ch={...Ar,...fo,nestedDialogOpen(e){return e?{[yN]:""}:null}}});var wN,vN,_N,SN=p(()=>{"use strict";"use client";wN=l(D(),1);Oo();gi();qe();hh();qs();au();sr();Rh();D0();vN=l(k(),1),_N=wN.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=fn(),f=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),g=c.useState("floatingRootContext"),m=c.useState("popupProps"),h=c.useState("modal"),w=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),y=c.useState("open"),_=c.useState("openMethod"),v=c.useState("titleElementId"),S=c.useState("transitionStatus"),C=c.useState("role"),E=g.useState("floatingId");gh(),uo({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let T=a===void 0?HI(c.context.popupRef):a,I=x>0,A=c.useStateSetter("popupElement"),L=de("div",t,{state:{open:y,nested:b,transitionStatus:S,nestedDialogOpen:I},props:[m,{id:E,"aria-labelledby":v,"aria-describedby":f,role:C,...Lc,hidden:!w,onKeyDown(M){Wc.has(M.key)&&M.stopPropagation()},style:{[xN]:x}},d],ref:[n,c.context.popupRef,A],stateAttributesMapping:Ch});return(0,vN.jsx)(Zp,{context:g,openInteractionType:_,disabled:!w,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:L})})});function $c(e){return xc(19)?e:e?"true":void 0}var Eh=p(()=>{"use strict";zm()});var RN,kN,Th,V0=p(()=>{"use strict";RN=l(D(),1),kN=l(k(),1),Th=RN.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,kN.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var CN,lu,EN,TN=p(()=>{"use strict";"use client";CN=l(D(),1);Eh();Oo();gi();hh();V0();lu=l(k(),1),EN=CN.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=fn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,lu.jsx)(I0.Provider,{value:o,children:(0,lu.jsxs)(Kp,{ref:n,...r,children:[s&&a===!0&&(0,lu.jsx)(Th,{ref:i.context.internalBackdropRef,inert:$c(!d)}),t.children]})}):null})});var PN,IN,NN=p(()=>{"use strict";"use client";PN=l(D(),1);gi();qe();mo();IN=PN.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=fn(),c=Rt(s);return d.useSyncedValueWithCleanup("titleElementId",c),de("h2",t,{ref:n,props:[{id:c},a]})})});function MN(e){let t=cu.useRef(""),n=cu.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:cu.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var cu,AN=p(()=>{"use strict";"use client";cu=l(D(),1)});function hi(e,t){let n=ON.useRef(e),o=Z(t);q(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var ON,Gc=p(()=>{"use strict";"use client";ON=l(D(),1);Ve();rt()});function H0(e,t){let n=Z((i,s)=>{(typeof e=="function"?e():e)||t(s||(mt.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=MN(n);return du.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function LN(e){let[t,n]=du.useState(null),o=H0(e,n);return hi(e,r=>{r&&!e&&n(null)}),du.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var du,B0=p(()=>{"use strict";"use client";du=l(D(),1);rt();AN();tr();Gc()});var DN,VN,HN=p(()=>{"use strict";"use client";on();DN=l(D(),1);Vc();gi();lg();qe();ge();ul();sr();mo();Oo();B0();VN=Wg(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:f,...u}=t,g=fn(!0),h=Jg(f)??g;if(!h)throw new Error(tt(79));let w=Rt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",w),y=h.useState("triggerPopupId",w),_=DN.useRef(null),{registerTrigger:v,isMountedByThisTrigger:S}=Hg(w,_,h,{payload:c}),{getButtonProps:C,buttonRef:E}=No({disabled:s,native:a}),T=Qp(b),I=H0(()=>h.select("open"),L=>{h.set("openMethod",L)}),A={disabled:s,open:x},R=h.useState("triggerProps",S);return de("button",t,{state:A,ref:[E,n,v,_],props:[T.reference,R,I,{[Ng]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,C],stateAttributesMapping:Cc})})});var BN,FN,jN=p(()=>{"use strict";"use client";BN=l(D(),1);qe();gi();hh();D0();FN=BN.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=gh(),c=fn(),f=c.useState("open"),u=c.useState("nested"),g=c.useState("transitionStatus"),m=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),w=c.useStateSetter("viewportElement"),b=m>0;return de("div",t,{enabled:d||h,state:{open:f,nested:u,transitionStatus:g,nestedDialogOpen:b},ref:[n,w],stateAttributesMapping:Ch,props:[{role:"presentation",hidden:!h,style:{pointerEvents:f?void 0:"none"},children:s},a]})})});function zN(){return new pu}var pu,UN=p(()=>{"use strict";P0();Tt();Pt();Og();pu=class extends Oc{constructor(){super(tN(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,me(ie.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var WN=p(()=>{"use strict"});var fve,mve,gve,hve,F0=p(()=>{"use strict";ge();fve=H.open,mve=H.closed,gve=H.startingStyle,hve=H.endingStyle});var Ph=p(()=>{"use strict"});var xve,GN=p(()=>{"use strict";ge();xve=ze.popupOpen});var wve,vve,_ve,Sve,z0=p(()=>{"use strict";ge();wve=H.open,vve=H.closed,_ve=H.startingStyle,Sve=H.endingStyle});var YN=p(()=>{"use strict";WN();F0();Ph();Rh();kh();GN();z0()});function XN(e){let t=KN.useRef(!0);t.current&&(t.current=!1,e())}var KN,ZN=p(()=>{"use strict";"use client";KN=l(D(),1)});function JN(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var QN=p(()=>{"use strict"});function as(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function eM(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!JN(e,t,(o,r)=>as(o,r,n)):e!==t}function U0(e,t,n){return e?e.some(o=>o===void 0?!1:as(t,o,n)):!1}function uu(e,t,n){return e?e.findIndex(o=>o===void 0?!1:as(o,t,n)):-1}function EQ(e,t){if(t!==W0)return o=>U0(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function $0(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(EQ(t,n)):uu(e,t,n);return r===-1?null:r}function tM(e,t,n,o,r,i){return U0(o,t,r)?i!=null&&e>i&&U0(o,n[i],r)?i:e:e===i?$0(n,o,r,!0):i}function nM(e,t,n){return e.filter(o=>!as(t,o,n))}var W0,fu=p(()=>{"use strict";QN();W0=(e,t)=>Object.is(e,t)});function Ih(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var oM=p(()=>{"use strict"});function TQ(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function sM(e){return TQ(e?.[0])}function PQ(e){return sM(e)?e.flatMap(t=>t.items):e}function aM(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(sM(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function G0(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Ih(e)}function ra(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Ih(e.value):Ih(e)}function q0(e,t,n){function o(){return G0(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=PQ(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function lM(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,iM.jsx)(rM.Fragment,{children:q0(r,t,n)},i)),o),[])}var rM,iM,Nh=p(()=>{"use strict";"use client";rM=l(D(),1);oM();iM=l(k(),1)});var cM,dM,Y0=p(()=>{"use strict";cM="data-valid",dM="data-invalid"});var yl,IQ,uM,en,Lo=p(()=>{"use strict";Y0();yl={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},IQ={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},uM={disabled:!1,...IQ},en={valid(e){return e===null?null:e?{[cM]:""}:{[dM]:""}}}});function Ct(e=!0){let t=Mh.useContext(K0);if(t.setValidityData===Ze&&!e)throw new Error(tt(28));return t}var Mh,NQ,K0,Xn=p(()=>{"use strict";"use client";on();Mh=l(D(),1);Ot();_c();Lo();NQ={invalid:void 0,name:void 0,validityData:{state:yl,errors:[],error:"",value:"",initialValue:null},setValidityData:Ze,disabled:void 0,setTouched:Ze,setDirty:Ze,setFilled:Ze,setFocused:Ze,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:uM,registerFieldControl:Ze,validation:{getValidationProps:(e,t=Je)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Ze,getInputControl:()=>null,commit:async()=>{},change:Ze}},K0=Mh.createContext(NQ)});function ia(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Ct(),a=lt(()=>Symbol());q(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),q(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var mu=p(()=>{"use strict";"use client";Ve();Nn();Xn()});function Dn(){return Ah.useContext(MQ)}var Ah,MQ,ls=p(()=>{"use strict";"use client";Ah=l(D(),1);_c();MQ=Ah.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Ze,validationMode:"onSubmit",submitCountRef:{current:0}})});function Ft(){return Oh.useContext(X0)}var Oh,X0,ar=p(()=>{"use strict";"use client";Oh=l(D(),1);_c();X0=Oh.createContext({controlId:void 0,registerControlId:Ze,resetControlId:Ze,labelId:void 0,setLabelId:Ze,messageIds:[],setMessageIds:Ze,getDescriptionProps:e=>e})});function sa(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Ft(),s=Rt(),a=lt(()=>Symbol()),d=Z0.useRef(!1),c=Z0.useRef(!1),f=Z(()=>{!d.current||r===Ze||(d.current=!1,r(a.current,void 0))});return q(()=>{if(!n||r===Ze){f();return}let u;if(t!==void 0)c.current=!0,u=t;else if(c.current)u=s;else{i();return}if(u===void 0){f();return}d.current=!0,r(a.current,u)},[t,n,r,i,s,a,f]),q(()=>f,[f]),(n?o:void 0)??t??s}var Z0,gu=p(()=>{"use strict";"use client";Z0=l(D(),1);Ve();rt();Nn();_c();mo();ar()});function bi(){return Lh.useContext(J0)?.direction??"ltr"}var Lh,J0,qc=p(()=>{"use strict";"use client";Lh=l(D(),1),J0=Lh.createContext(void 0)});var t1e,n1e,Q0=p(()=>{"use strict";ge();t1e=ze.popupOpen,n1e=ze.pressed});function Yc(e,t,n){let{setFocused:o,focusOwnerRef:r}=Ct(),i=Z(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return q(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Dh=p(()=>{"use strict";"use client";Ve();rt();Xn()});function mM(e,t){let n=AQ(t);return e.clientX>=n.left-Vh&&e.clientX<=n.right+Vh&&e.clientY>=n.top-Vh&&e.clientY<=n.bottom+Vh}function AQ(e){let t=e.getBoundingClientRect(),n=Qe(e);if(mt.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,f=Math.max(t.width,s,d),u=Math.max(t.height,a,c),g=f-t.width,m=u-t.height;return{left:t.left-g/2,right:t.right+g/2,top:t.top-m/2,bottom:t.bottom+m/2}}var Vh,gM=p(()=>{"use strict";an();tr();Vh=5});function hM(e){return e==null?void 0:`${e}-label`}function bM(e,t){return e??t}var e_=p(()=>{"use strict";"use client"});function xM(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,f]=lr.useState(null),u=lr.useRef(null),g=rr(n),m=lr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=Z4({...e,elements:{...m,...c&&{reference:c}}}),w=lr.useCallback(_=>{let v=Be(_)?{getBoundingClientRect:()=>_.getBoundingClientRect(),getClientRects:()=>_.getClientRects(),contextElement:_}:_;f(v),h.refs.setReference(v)},[h.refs]),b=lr.useMemo(()=>({...h.refs,setPositionReference:w,domReference:u}),[h.refs,w]),x=lr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=lr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return q(()=>{s&&(u.current=s)},[s]),q(()=>{o.context.dataRef.current.floatingContext=y;let _=g?.nodesRef.current.find(v=>v.id===t);_&&(_.context=y)}),lr.useMemo(()=>({...h,context:y,refs:b,elements:x,rootStore:o}),[h,b,x,y,o])}var lr,yM=p(()=>{"use strict";"use client";lr=l(D(),1);Ve();k0();kt();is()});var OQ,wM,vM=p(()=>{"use strict";ns();OQ=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:f=0}=pi(e,t)||{};if(c==null)return{};let u=Rg(f),g={x:n,y:o},m=Wp(r),h=Up(m),w=await s.getDimensions(c),b=m==="y",x=b?"top":"left",y=b?"bottom":"right",_=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[m]-g[m]-i.floating[h],S=g[m]-i.reference[m],C=a.floating[_]||i.floating[h],E=v/2-S/2,T=C/2-w[h]/2-1,I=Math.min(u[x],T),A=Math.min(u[y],T),R=I,L=C-w[h]-A,M=C/2-w[h]/2+E,O=_g(R,M,L),P=!d.arrow&&Ao(r)!=null&&M!==O&&i.reference[h]/2-(M<R?I:A)-w[h]/2<0,N=P?M<R?M-R:M-L:0;return{[m]:g[m]+N,data:{[m]:O,centerOffset:M-O-N,...P&&{alignmentOffset:N}},reset:P}}}),wM=(e,t)=>{let{name:n,fn:o}=OQ(e);return{name:n,fn:o,options:[e,t]}}});var _M,SM=p(()=>{"use strict";_M={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Kc,t_=p(()=>{"use strict";Kc={sideX:"left",sideY:"top"}});var Hh,Bh,RM,kM,CM,EM,TM,n_=p(()=>{"use strict";Hh="--available-width",Bh="--available-height",RM="--anchor-width",kM="--anchor-height",CM="--transform-origin",EM="--positioner-width",TM="--positioner-height"});function OM(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function MM(e,t,n){let{rects:o,placement:r}=e;return{side:OM(t,vn(r),n),align:Ao(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function Fh(e){return LQ(e,xM)}function LQ(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:f=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:m,keepMounted:h=!1,floatingRootContext:w,mounted:b,collisionAvoidance:x,shift:y,nodeId:_,adaptiveOrigin:v,lazyFlip:S=!1,externalTree:C}=e,E=x.side||"flip",T=x.align||"flip",I=x.fallbackAxisSide||"end",A=y?.crossAxis??!1,R=y?.rootBoundary,L=typeof n=="function"?n:void 0,M=Z(L),O=L?M:n,P=ft(n),N=ft(b),B=bi()==="rtl",[V,F]=Do.useState(null);!b&&V!==null&&F(null);let G=S==="placement",W=V?vn(V):null,Y=V&&G?Ao(V)||"center":null,z=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],U=Y||s,K=U==="center"?z:`${z}-${U}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let he=1,re=r==="bottom"?he:0,ye=r==="top"?he:0,Te=r==="right"?he:0,ce=r==="left"?he:0,we={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:J},ne=Do.useRef(null),be=ft(i),le=ft(a),Pe=typeof i!="function"?i:0,at=typeof a!="function"?a:0,pe=[];m&&pe.push(m),pe.push(w0(et=>{let Jt=MM(et,r,B),yn=typeof be.current=="function"?be.current(Jt):be.current,nn=typeof le.current=="function"?le.current(Jt):le.current;return{mainAxis:yn,crossAxis:nn,alignmentAxis:nn}},[Pe,at,B,r]));let He=T==="none"&&E!=="shift",ae=!He&&(f||A||E==="shift"),Me=E==="none"?null:S0({...we,padding:{top:J.top+he+re,right:J.right+he+ce,bottom:J.bottom+he+ye,left:J.left+he+Te},mainAxis:!A&&E==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),We=He?null:v0({...we,rootBoundary:R,mainAxis:T!=="none",crossAxis:ae,limiter:f||A?void 0:_0(et=>{if(!ne.current)return{};let{width:Jt,height:yn}=ne.current.getBoundingClientRect(),nn=ho(vn(et.placement)),Po=nn==="y"?Jt:yn,wn=nn==="y"?J.left+J.right:J.top+J.bottom;return{offset:Po/2+wn/2}})},[we,f,A,R,J,T]);E==="shift"||T==="shift"||U==="center"?pe.push(We,Me):pe.push(Me,We),pe.push(R0({...we,apply({elements:{floating:et},availableWidth:Jt,availableHeight:yn,rects:nn}){if(!N.current)return;let Po=et.style;Po.setProperty(IM,`${Jt}px`),Po.setProperty(NM,`${yn}px`);let wn=Qe(et).devicePixelRatio||1,{x:Ws,y:$e,width:ee,height:ve}=nn.reference,Oe=(Math.round((Ws+ee)*wn)-Math.round(Ws*wn))/wn,_t=(Math.round(($e+ve)*wn)-Math.round($e*wn))/wn;Po.setProperty(RM,`${Oe}px`),Po.setProperty(kM,`${_t}px`)}}),wM(et=>({element:ne.current||Ie(et.elements.floating).createElement("div"),padding:ne.current?u:0}),[u]),{name:"transformOrigin",fn(et){let{elements:{floating:Jt},middlewareData:yn,placement:nn,platform:Po,rects:wn,y:Ws}=et,$e=vn(nn),ee=Ao(nn),ve=ho($e)==="y",Oe=ne.current,_t=typeof i=="function"?i(MM(et,r,B)):i,In;if(!Oe&&ee&&Math.abs(ve?yn.shift?.x||0:yn.shift?.y||0)<=1)In=ee==="start"===(ve&&Po.isRTL?.(Jt)===!0)?"100%":"0%";else{let co=ve?yn.arrow?.x||0:yn.arrow?.y||0,hc=ve?Oe?.clientWidth||0:Oe?.clientHeight||0;In=`${co+hc/2}px`}let Jo=$e==="top"||$e==="left"?`calc(100% + ${_t}px)`:`${-_t}px`;return ae&&ve&&Math.abs(yn.shift?.y||0)>_t&&(Jo=`${wn.reference.y+wn.reference.height/2-Ws}px`),Jt.style.setProperty(CM,ve?`${In} ${Jo}`:`${Jo} ${In}`),{}}},_M,v),q(()=>{!b&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,w]);let ht=Do.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:$,elements:Q,x:Ae,y:oe,middlewareData:ue,update:Xe,placement:wt,context:dt,isPositioned:Kt,floatingStyles:Un}=t({rootContext:w,open:h?b:void 0,placement:K,middleware:pe,strategy:o,whileElementsMounted:h?void 0:(...et)=>iu(...et,ht),nodeId:_,externalTree:C}),{sideX:ti,sideY:ao}=ue.adaptiveOrigin||Kc,Tn=Kt?o:"fixed",Pn=Do.useMemo(()=>{let et;return Kt?v?et={position:Tn,[ti]:Ae,[ao]:oe}:et={...Un,position:Tn}:et={position:Tn,top:0,left:0},et[IM]="100vw",et[NM]="100vh",Kt||(et.opacity=0),et},[v,Tn,ti,Ae,ao,oe,Un,Kt]),Wn=Do.useRef(null);q(()=>{if(!b)return;let et=P.current,Jt=typeof et=="function"?et():et,nn=(AM(Jt)?Jt.current:Jt)||null||null;nn!==Wn.current&&($.setPositionReference(nn),Wn.current=nn)},[b,$,O,P]),Do.useEffect(()=>{if(!b)return;let et=P.current;typeof et!="function"&&AM(et)&&et.current!==Wn.current&&($.setPositionReference(et.current),Wn.current=et.current)},[b,$,O,P]),Do.useEffect(()=>{if(h&&b&&Q.reference&&Q.floating)return iu(Q.reference,Q.floating,Xe,ht)},[h,b,Q,Xe,ht]);let lo=vn(wt),Mt=OM(r,lo,B),$n=Ao(wt)||"center",To=!!ue.hide?.referenceHidden;q(()=>{S&&b&&Kt&&(lo!==z||G&&$n!==U)&&F(wt)},[S,G,b,Kt,wt,lo,$n,z,U]);let Zo=Do.useMemo(()=>({position:"absolute",top:ue.arrow?.y,left:ue.arrow?.x}),[ue.arrow]),Zi=ue.arrow?.centerOffset!==0;return Do.useMemo(()=>({positionerStyles:Pn,arrowStyles:Zo,arrowRef:ne,arrowUncentered:Zi,side:Mt,align:$n,physicalSide:lo,anchorHidden:To,refs:$,context:dt,isPositioned:Kt,update:Xe}),[Pn,Zo,ne,Zi,Mt,$n,lo,To,$,dt,Kt,Xe])}function AM(e){return e!=null&&"current"in e}var Do,IM,NM,o_=p(()=>{"use strict";"use client";Do=l(D(),1);ns();an();Ve();Xs();rt();Oo();yM();qc();vM();SM();t_();n_();IM=Hh,NM=Bh});function Xc(e){return e==="starting"?bI:Je}var jh=p(()=>{"use strict";Ot();ul()});function zh(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),de("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Xc(o),r],stateAttributesMapping:Ar})}var r_=p(()=>{"use strict";"use client";ge();qe();jh()});function DM(e,t,n,o){let[r,i]=LM.useState(!1);q(()=>{if(!e||!t||n==null){i(!1);return}let s=Ie(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-DQ)},[e,t,n]),pg(e&&(!t||r),o)}var LM,DQ,VM=p(()=>{"use strict";"use client";LM=l(D(),1);an();x1();Ve();DQ=20});var HM,BM,FM=p(()=>{"use strict";"use client";HM=l(D(),1);qe();BM=HM.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return de("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var jM=p(()=>{"use strict"});var G1e,q1e,zM=p(()=>{"use strict";ge();G1e=ze.popupOpen,q1e=ze.pressed});var UM=p(()=>{"use strict"});var K1e,X1e,Z1e,i_=p(()=>{"use strict";ge();K1e=ze.popupOpen,X1e=H.startingStyle,Z1e=H.endingStyle});var WM=p(()=>{"use strict";i_()});var e0e,t0e,n0e,o0e,s_=p(()=>{"use strict";ge();e0e=H.open,t0e=H.closed,n0e=H.startingStyle,o0e=H.endingStyle});var a_=p(()=>{"use strict"});var i0e,s0e,a0e,l0e,c0e,l_=p(()=>{"use strict";ge();i0e=H.open,s0e=H.closed,a0e=H.anchorHidden,l0e=H.side,c0e=H.align});var p0e,u0e,f0e,m0e,g0e,h0e,b0e,c_=p(()=>{"use strict";ge();p0e=H.open,u0e=H.closed,f0e=H.startingStyle,m0e=H.endingStyle,g0e=H.side,h0e=H.align,b0e=H.anchorHidden});var y0e,w0e,v0e,_0e,d_=p(()=>{"use strict";ge();y0e=H.open,w0e=H.closed,v0e=H.side,_0e=H.align});var XM=p(()=>{"use strict"});var ZM=p(()=>{"use strict"});var aa=p(()=>{"use strict"});var JM=p(()=>{"use strict";jM();zM();Q0();UM();WM();s_();a_();l_();c_();d_();ZM();aa()});var QM,p_,eA=p(()=>{"use strict";"use client";QM=l(D(),1);lg();qe();p_=QM.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:f,buttonRef:u}=No({disabled:i,focusableWhenDisabled:s,native:a});return de("button",t,{state:{disabled:i},ref:[n,u],props:[c,f]})})});var tA=p(()=>{"use strict"});var u_=p(()=>{"use strict";eA();tA()});var nA=p(()=>{"use strict"});function Wh(){return Uh.useContext(f_)}var Uh,f_,$h=p(()=>{"use strict";"use client";Uh=l(D(),1),f_=Uh.createContext({disabled:!1})});function rA(e,t,n,o=!0,r,i){let[s,a]=oA.useState(),d=Rt(r?`${r}-label`:void 0),c=!!i?.trim(),u=e??(c?void 0:t)??s;return q(()=>{let g=e||t||c||!o?void 0:GQ(n.current,d);s!==g&&a(g)}),u}function GQ(e,t){let n=qQ(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function qQ(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var oA,iA=p(()=>{"use strict";"use client";oA=l(D(),1);Ve();mo()});var sA=p(()=>{"use strict"});var O0e,L0e,aA=p(()=>{"use strict";Xt();O0e=je.startingStyle,L0e=je.endingStyle});var lA=p(()=>{"use strict";sA();nA();aA()});function vl(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Gh=p(()=>{"use strict"});function h_(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function cA(e,t){let n=null;for(let o of e.keys())if(h_(o,t)){if(!o.validity.valid)return o;n??=o}return n}function dA(e){return{...yl,valid:!e,customError:e}}function g_(e){return e&&e.validationMessage?[e.validationMessage]:[]}function pA(e){let{elementRef:t,formRef:n}=Dn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:f,validationMode:u,registeredFieldIdRef:g}=e,{controlId:m,getDescriptionProps:h}=Ft(),w=xt(),b=cs.useRef(null),x=lt(()=>new Map).current,y=cs.useRef(0),_=cs.useRef(null),v=cs.useCallback((I,A)=>(x.set(I,A),()=>{x.delete(I)}),[x]),S=Z(()=>{let I=cA(x,t.current);return I&&x.get(I)?.controlRef.current||null}),C=Z(async(I,A=!1)=>{y.current+=1;let R=y.current;function L(z,U=a){let K=g.current??m;if(K==null)return;let J=n.current.fields.get(K);if(!J)return;let he=vl(z,U);n.current.fields.set(K,{...J,validityData:he})}function M(z,U){let K=z.valid===!1?U:[];return{value:I,state:z,error:K[0]??"",errors:K,initialValue:i.initialValue}}function O(z,U){let K=z.validity.customError?z.validationMessage:"",J=U.replace(/\r\n?/g,`
`);z.setCustomValidity(J),_.current=[z,J,K]}function P(){let z=_.current;_.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function N(z,U,K){let J=M(z,U);L(J,K),o(J)}function j(z){let U=m_.reduce((J,he)=>(J[he]=z.validity[he],J),{}),K=!1;for(let J of m_)if(J!=="valid"){if(J==="valueMissing"&&U[J])K=!0;else if(U[J])return U}return K&&!d.current&&(U.valid=!0,U.valueMissing=!1),U}function B(){return x.size>0?cA(x,t.current):b.current}let V=B();function F(){return V=B(),V?.willValidate?j(V):dA(!1)}if(A){if(c.valid!==!1||!V)return;if(!V.validity.valueMissing){P();let z=B(),U=z?.validity.customError?g_(z):[];N(dA(U.length>0),U,!1);return}for(let z of m_)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&V.validity[z])return}w.clear(),P();let G=F(),W=g_(V),Y=f();if(W.length===0||Y){let z=Array.from(n.current.fields.values()).reduce((J,he)=>(he.name&&(J[he.name]=he.getValue()),J),{}),U=r(I,z),K;if(typeof U=="object"&&U!==null&&"then"in U){if(G.valid===!1?N(G,W):(u==="onSubmit"||!i.state.customError)&&(G.valid=null,N(G,W)),K=await U,R!==y.current)return;G=F()}else K=U;W=K?[].concat(K).filter(Boolean):[],W.length>0?(G.valid=!1,G.customError=!0,V?.willValidate&&O(V,W.join(`
`))):W=g_(V)}N(G,W)}),E=Z((I,A=!1)=>{if(w.clear(),y.current+=1,A)return;let R=f();R&&I!==""&&s?w.start(s,()=>{C(I)}):C(I,!R)}),T=cs.useCallback((I,A={})=>bt(h(A),c.valid===!1&&!c.disabled&&!I?{"aria-invalid":!0}:Je),[h,c.disabled,c.valid]);return cs.useMemo(()=>({getValidationProps:T,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:S,commit:C,change:E}),[T,x,v,S,C,E])}var cs,m_,b_=p(()=>{"use strict";"use client";cs=l(D(),1);Ot();Mn();rt();Nn();ar();$s();Lo();ls();Gh();m_=Object.keys(yl)});var uA=p(()=>{"use strict"});var fA=p(()=>{"use strict";uA()});var mA=p(()=>{"use strict"});var gA=p(()=>{"use strict"});var X0e,Z0e,hA=p(()=>{"use strict";Xt();X0e=je.startingStyle,Z0e=je.endingStyle});var bA=p(()=>{"use strict";gA();hA();lP();mA();aP()});function xA(e,t){let n=Rt(e);return q(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var yA=p(()=>{"use strict";"use client";Ve();mo()});function qh(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Ft(),d=Z(m=>{a(m),r?.(m)}),c=xA(t,d),f=s??n;function u(m){if(i){i(m,f);return}if(!f)return;let h=eee(m.currentTarget,f);Ye(h)&&tee(h)}function g(m){let h=ct(m.nativeEvent);Mr(h,"button,input,select,textarea")||(!m.defaultPrevented&&m.detail>1&&m.preventDefault(),!o&&u(m))}return o?{id:c,htmlFor:f,onMouseDown:g}:{id:c,onClick:g,onPointerDown(m){m.preventDefault()}}}function eee(e,t){let n=e.getRootNode();for(;Io(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Ie(e).getElementById(t)}function tee(e){e.focus({focusVisible:!0})}var x_=p(()=>{"use strict";"use client";kt();an();rt();ss();yA();ar()});var Zc,wA,vA=p(()=>{"use strict";"use client";Zc=l(D(),1);vc();qs();qe();Xt();wA=Zc.memo(Zc.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Zc.useRef(null),{transitionStatus:f,setMounted:u}=oi(a),m=de("span",t,{ref:[n,c],state:{selected:a,transitionStatus:f},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:fo});return uo({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||u(!1)}}),m}))});var _A=p(()=>{"use strict"});var SA=p(()=>{"use strict"});var g_e,h_e,RA=p(()=>{"use strict";ge();g_e=ze.popupOpen,h_e=ze.pressed});var x_e,y_e,kA=p(()=>{"use strict";Xt();x_e=je.startingStyle,y_e=je.endingStyle});var CA=p(()=>{"use strict";_A();Q0();SA();RA();s_();a_();l_();c_();d_();XM();kA();i_();aa()});var y_=p(()=>{"use strict"});function TA(e){let t=Yh.useContext(see);if(t===void 0&&!e)throw new Error(tt(69));return t}var Yh,see,PA=p(()=>{"use strict";"use client";on();Yh=l(D(),1),see=Yh.createContext(void 0)});function Kh(e){let[t,n]=IA.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var IA,w_=p(()=>{"use strict";"use client";IA=l(D(),1)});function v_(e){let t=sn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ye(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Qs(n)!==i||Qs(o)!==s)&&(n=i,o=s),{width:n,height:o}}var NA=p(()=>{"use strict";ns();kt()});var hu,bu,__=p(()=>{"use strict";hu="--popup-width",bu="--popup-height"});function OA(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=wc(t,!0),f=Gn(),u=Jh.useRef(null),g=Z(i),m=Z(s),h=Jh.useMemo(()=>aee(a,d),[a,d]);q(()=>{if(!r){u.current=null;return}if(!t||!n)return;let w=AA(t,h);S_(t,"auto");let b=Zh(t,"position","static"),x=Zh(t,"transform","none"),y=Zh(t,"scale","1"),_=AA(n,{[Hh]:"max-content",[Bh]:"max-content"});function v(){b(),x(),_(),y()}if(g?.(),u.current===null){Xh(n,"max-content");let T=v_(t);return u.current=T,Xh(n,T),v(),m?.(null,T),w}Xh(n,"max-content");let S=u.current,C=v_(t);u.current=C,S_(t,S),v(),m?.(S,C),Xh(n,C);let E=new AbortController;return f.request(()=>{S_(t,C),c(()=>{t.style.setProperty(hu,"auto"),t.style.setProperty(bu,"auto")},E.signal)}),()=>{E.abort(),f.cancel(),w()}},[o,t,n,c,f,r,g,m,h])}function aee(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Je:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function Zh(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function AA(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(Zh(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Ze}function S_(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(hu,n),e.style.setProperty(bu,o)}function Xh(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(EM,n),e.style.setProperty(TM,o)}var Jh,LA=p(()=>{"use strict";"use client";Jh=l(D(),1);ni();Ve();rt();Ot();Km();NA();__();n_()});var DA,VA,Qh,HA=p(()=>{"use strict";"use client";DA=l(D(),1);qc();VA=l(k(),1),Qh=function(t){let{direction:n="ltr"}=t,o=DA.useMemo(()=>({direction:n}),[n]);return(0,VA.jsx)(J0.Provider,{value:o,children:t.children})}});var BA=p(()=>{"use strict";HA();qc()});var eb=p(()=>{"use strict";BA()});var FA,jA=p(()=>{"use strict";an();ns();t_();FA={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=Qe(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Kc};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&d?.visualViewport)g={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=Ie(r);g={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let m=vn(a),h=t,w=n;m==="left"&&(h=g.width-(t+o.width)),m==="top"&&(w=g.height-(n+o.height));let b=m==="left"?"right":Kc.sideX,x=m==="top"?"bottom":Kc.sideY;return{x:h,y:w,data:{sideX:b,sideY:x}}}}});var zA,UA=p(()=>{"use strict";zA="data-activation-direction"});function qA(e){let{store:t,side:n,children:o}=e,r=bi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),f=t.useState("popupElement"),u=t.useState("positionerElement"),g=Kh(a?i:null),m=pee(s,d),h=Rn.useRef(null),[w,b]=Rn.useState(null),[x,y]=Rn.useState(null),_=Rn.useRef(null),v=Rn.useRef(null),S=wc(_,!0),C=Gn(),E=Rn.useRef(null),[T,I]=Rn.useState(null),[A,R]=Rn.useState(!1);q(()=>(t.set("adaptiveOrigin",FA),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let L=Z(()=>{_.current?.style.setProperty("animation","none"),_.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),M=Z(V=>{_.current?.style.removeProperty("animation"),_.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),V&&I(V)}),O=Z(()=>{E.current?.abort();let V=new AbortController;E.current=V,S(()=>{b(null),I(null),h.current=null},V.signal)}),P=Rn.useRef(null);q(()=>{(!a||!c)&&(P.current=null)},[a,c]),q(()=>{if(a&&i&&g&&i!==g&&P.current!==i&&h.current){b(h.current),R(!0);let V=dee(g,i);y(V),P.current=i}},[a,i,g]),q(()=>{w!=null&&(E.current?.abort(),R(!0),C.request(()=>{$A.flushSync(()=>{R(!1)}),O()}))},[m,w,O,C]),q(()=>{let V=_.current;if(!V)return;let F=Ie(V).createElement("div");for(let G of Array.from(V.childNodes))F.appendChild(G.cloneNode(!0));h.current=F});let N=w!=null,j;N?j=(0,Jc.jsxs)(Rn.Fragment,{children:[(0,Jc.jsx)("div",{"data-previous":!0,inert:$c(!0),ref:v,style:{...T?{[hu]:`${T.width}px`,[bu]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":A?void 0:""},"previous"),(0,Jc.jsx)("div",{"data-current":!0,ref:_,"data-starting-style":A?"":void 0,children:o},m)]}):j=(0,Jc.jsx)("div",{"data-current":!0,ref:_,children:o},m),q(()=>{let V=v.current;!V||!w||V.replaceChildren(...Array.from(w.childNodes))},[w]),OA({popupElement:f,positionerElement:u,mounted:c,content:d,onMeasureLayout:L,onMeasureLayoutComplete:M,side:n,direction:r});let B={activationDirection:cee(x),transitioning:N};return{children:j,state:B}}function cee(e){if(e)return`${WA(e.horizontal,5,"right","left")} ${WA(e.vertical,5,"down","up")}`}function WA(e,t,n,o){return e>t?n:e<-t?o:""}function dee(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function pee(e,t){let[n,o]=Rn.useState(0),r=Rn.useRef(e),i=Rn.useRef(t),s=Rn.useRef(!1);return q(()=>{let a=r.current,d=i.current,c=e!==a,f=t!==d;c?(o(u=>u+1),s.current=!f):s.current&&f&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Rn,$A,Jc,GA,YA=p(()=>{"use strict";"use client";Rn=l(D(),1),$A=l(Pr(),1);Eh();ni();w_();Ve();rt();an();Km();LA();eb();jA();__();UA();Jc=l(k(),1),GA={activationDirection:e=>e?{[zA]:e}:null}});function tb(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var R_=p(()=>{"use strict"});var KA=p(()=>{"use strict"});var rSe,iSe,sSe,aSe,k_=p(()=>{"use strict";ge();rSe=H.open,iSe=H.closed,sSe=H.side,aSe=H.align});var cSe,dSe,pSe,uSe,C_=p(()=>{"use strict";ge();cSe=H.open,dSe=H.closed,pSe=H.startingStyle,uSe=H.endingStyle});var mSe,gSe,E_=p(()=>{"use strict";Xt();mSe=je.startingStyle,gSe=je.endingStyle});var T_=p(()=>{"use strict"});var P_=p(()=>{"use strict"});var bSe,xSe,ySe,wSe,vSe,_Se,I_=p(()=>{"use strict";ge();bSe=H.open,xSe=H.closed,ySe=H.startingStyle,wSe=H.endingStyle,vSe=H.side,_Se=H.align});var N_=p(()=>{"use strict"});var RSe,kSe,CSe,ESe,TSe,M_=p(()=>{"use strict";ge();RSe=H.open,kSe=H.closed,CSe=H.anchorHidden,ESe=H.side,TSe=H.align});var A_=p(()=>{"use strict"});var ISe,NSe,O_=p(()=>{"use strict";Xt();ISe=je.startingStyle,NSe=je.endingStyle});var ASe,OSe,s6=p(()=>{"use strict";ge();ASe=ze.popupOpen,OSe=ze.pressed});var a6=p(()=>{"use strict"});var l6=p(()=>{"use strict"});var DSe,L_=p(()=>{"use strict";ge();DSe=ze.popupOpen});var d6=p(()=>{"use strict"});var p6=p(()=>{"use strict"});var u6=p(()=>{"use strict";KA();k_();C_();y_();E_();T_();P_();I_();N_();M_();A_();O_();s6();a6();l6();aa();L_();d6();p6()});var f6=p(()=>{"use strict"});var BSe,FSe,m6=p(()=>{"use strict";ge();BSe=ze.popupOpen,FSe=ze.pressed});var g6=p(()=>{"use strict";f6();m6();C_();N_();M_();I_();k_();T_();y_();E_();P_();A_();O_();L_();aa()});function h6(){return nb.useContext(wee)??vee}var nb,wee,vee,b6=p(()=>{"use strict";"use client";nb=l(D(),1),wee=nb.createContext(void 0),vee={disableStyleElements:!1}});var x6=p(()=>{"use strict"});var y6,w6=p(()=>{"use strict";"use client";Vc();sN();y6=nu(function(t){return iN("dialog",t)})});var Vn={};At(Vn,{Backdrop:()=>lN,Close:()=>pN,Description:()=>mN,Handle:()=>pu,Popup:()=>_N,Portal:()=>EN,Root:()=>y6,Title:()=>IN,Trigger:()=>VN,Viewport:()=>FN,createHandle:()=>zN});var v6=p(()=>{"use strict";cN();uN();gN();SN();TN();w6();jN();NN();HN();UN()});var rRe,D_=p(()=>{"use strict";ge();rRe=ze.popupOpen});var la=p(()=>{"use strict";v6();F0();Ph();Rh();kh();z0();D_()});var S6=p(()=>{"use strict"});var R6=p(()=>{"use strict"});var aRe,lRe,cRe,dRe,k6=p(()=>{"use strict";ge();aRe=H.open,lRe=H.closed,cRe=H.startingStyle,dRe=H.endingStyle});function _l(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var V_=p(()=>{"use strict"});var fRe,mRe,C6=p(()=>{"use strict";ge();fRe=H.open,mRe=H.closed});var E6=p(()=>{"use strict"});var T6=p(()=>{"use strict"});var hRe,bRe,xRe,yRe,P6=p(()=>{"use strict";ge();hRe=H.open,bRe=H.closed,xRe=H.startingStyle,yRe=H.endingStyle});var vRe,_Re,SRe,RRe,I6=p(()=>{"use strict";ge();vRe=H.open,_Re=H.closed,SRe=H.startingStyle,RRe=H.endingStyle});var N6=p(()=>{"use strict";T6();R6();P6();S6();k6();C6();E6();I6();D_();Ph()});function rb(e=!1){let t=ob.useContext(Iee);if(!t&&!e)throw new Error(tt(86));return t}var ob,Iee,H_=p(()=>{"use strict";"use client";on();ob=l(D(),1),Iee=ob.createContext(void 0)});var ca,M6,ib,A6=p(()=>{"use strict";"use client";ca=l(D(),1);rt();Nn();mo();ar();M6=l(k(),1),ib=function(t){let n=Rt(),[o,r]=ca.useState(n),[i,s]=ca.useState(),[a,d]=ca.useState([]),c=o===void 0?n:o,f=lt(()=>new Map),{messageIds:u}=Ft(),g=Z((b,x)=>{let y=f.current;x===void 0?y.delete(b):y.set(b,x),r(_=>{if(y.size===0)return _;let v;for(let S of y.values()){if(S===_)return _;v===void 0&&(v=S)}return v})}),m=Z(()=>{f.current.size===0&&r(n)}),h=ca.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...u,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,a]),w=ca.useMemo(()=>({controlId:c,registerControlId:g,resetControlId:m,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,g,m,i,s,a,d,h]);return(0,M6.jsx)(X0.Provider,{value:w,children:t.children})}});var B_=p(()=>{"use strict";A6()});function O6(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:f}=Dn(),u=sb.useRef(null),g=sb.useRef(null),m=sb.useRef(!1),h=Z(()=>{let S=g.current;if(S)return S.getValue?S.getValue():S.value});function w(S){return S.value===void 0?h():S.value}let b=Z(()=>{let S=g.current;if(r.current=!0,!S){n(c.value);return}n(w(S))});function x(){let S=g.current;!S||!S.id||f.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:vl(c,o),validate:b})}function y(S=g.current?.id){S&&f.current.fields.delete(S)}function _(S){if(m.current)return;m.current=!0;let C=w(S);d(E=>E.initialValue===C?E:{...E,initialValue:C})}q(()=>{let S=g.current;!S||!S.id||(s(i?void 0:S.name),f.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:vl(c,o),validate:b}))},[f,h,o,i,s,b,c]),q(()=>{let S=f.current.fields;return()=>{let C=g.current?.id;C&&S.delete(C)}},[f]);let v=Z((S,C)=>{if(!C){u.current===S&&(u.current=null,t(void 0,!0),y(),g.current=null,s(void 0),a.current=void 0);return}let E=g.current?.id,T=u.current;T&&T!==S&&t(void 0,!0),u.current=S,g.current=C,i||s(C.name),a.current=C.id,E&&E!==C.id&&y(E),_(C),x()});return[b,v]}var sb,L6=p(()=>{"use strict";"use client";sb=l(D(),1);Ve();rt();Gh();ls()});var cn,ab,Nee,D6,V6=p(()=>{"use strict";"use client";cn=l(D(),1);Ve();rt();Xn();Lo();H_();ls();B_();qe();b_();L6();ab=l(k(),1),Nee=cn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Dn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:f=r,name:u,disabled:g=!1,invalid:m,dirty:h,touched:w,actionsRef:b,style:x,...y}=t,_=rb(!0)?.disabled,v=Z(d||(()=>null)),S=_||g,[C,E]=cn.useState(!1),[T,I]=cn.useState(!1),[A,R]=cn.useState(!1),[L,M]=cn.useState(!1),O=cn.useRef(void 0),P=h??T,N=w??C,j=cn.useRef(P),B=cn.useRef(void 0),[V,F]=cn.useState(),G=u??V;q(()=>{h!==void 0&&(j.current=h)},[h]);let W=Z(Pe=>{h===void 0&&(Pe&&(j.current=!0),I(Pe))}),Y=Z(Pe=>{w===void 0&&E(Pe)}),z=Z(()=>f==="onChange"||f==="onSubmit"&&i.current>0),U=G&&Object.hasOwn(o,G)?o[G]:null,K=!!(Array.isArray(U)?U.length:U),J=m===!0||K,[he,re]=cn.useState({state:yl,error:"",errors:[],value:null,initialValue:null}),ye=!J&&(S?null:he.state.valid),Te=cn.useMemo(()=>({disabled:S,touched:N,dirty:P,valid:ye,filled:A,focused:L}),[S,N,P,ye,A,L]),ce=pA({setValidityData:re,validate:v,validityData:he,validationDebounceTime:c,invalid:J,markedDirtyRef:j,state:Te,shouldValidateOnChange:z,validationMode:f,registeredFieldIdRef:B}),[we,ne]=O6({change:ce.change,commit:ce.commit,invalid:J,markedDirtyRef:j,name:u,setRegisteredFieldName:F,registeredFieldIdRef:B,setValidityData:re,validityData:he});cn.useImperativeHandle(b,()=>({validate:we}),[we]);let be=cn.useMemo(()=>({invalid:J,name:G,validityData:he,setValidityData:re,disabled:S,setTouched:Y,setDirty:W,setFilled:R,setFocused:M,focusOwnerRef:O,validationMode:f,shouldValidateOnChange:z,state:Te,registerFieldControl:ne,validation:ce}),[J,G,he,S,Y,W,R,M,f,z,Te,ne,ce]),le=de("div",t,{ref:n,state:Te,props:y,stateAttributesMapping:en});return(0,ab.jsx)(K0.Provider,{value:be,children:le})}),D6=cn.forwardRef(function(t,n){return(0,ab.jsx)(ib,{children:(0,ab.jsx)(Nee,{...t,ref:n})})})});var xu,H6,B6=p(()=>{"use strict";"use client";xu=l(D(),1);Xn();Lo();qe();ar();x_();$h();H6=xu.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Ct(!1),f=Wh(),{labelId:u}=Ft(),g={...c.state,disabled:c.disabled||f.disabled},m=xu.useRef(null),h=qh({id:u??s,native:a});return de("label",t,{ref:[n,m],state:g,props:[h,d],stateAttributesMapping:en})})});var Sl,F_,Mee,F6,j6=p(()=>{"use strict";"use client";Sl=l(D(),1);Ve();Xn();ar();Lo();ls();qe();mo();qs();Xt();vc();F_=l(k(),1),Mee={...en,...fo},F6=Sl.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Rt(r),{validityData:f,state:u,name:g}=Ct(!1),{setMessageIds:m}=Ft(),{errors:h}=Dn(),w=g&&Object.hasOwn(h,g)?h[g]:null,b=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!f.state[s]:y=b||f.state.valid===!1;let{mounted:_,transitionStatus:v,setMounted:S}=oi(y);q(()=>{if(!(!y||!c))return m(N=>N.concat(c)),()=>{m(N=>N.filter(j=>j!==c))}},[y,c,m]);let C=Sl.useRef(null),[E,T]=Sl.useState(null),[I,A]=Sl.useState(null),R=f.error;!x&&b?R=w:f.errors.length>1&&(R=f.errors);let L=R;Array.isArray(R)&&(L=R.length>1?(0,F_.jsx)("ul",{children:R.map(N=>(0,F_.jsx)("li",{children:N},N))}):R[0]);let M=Array.isArray(R)?JSON.stringify(R):R;y&&M!==I&&(A(M),T(L)),uo({open:y,ref:C,onComplete(){y||S(!1)}});let O={...u,transitionStatus:v},P=de("div",t,{ref:[n,C],state:O,props:[{id:c,children:y?L:E},d],stateAttributesMapping:Mee,enabled:_});return _?P:null})});var z6,U6,W6=p(()=>{"use strict";"use client";z6=l(D(),1);Ve();Xn();ar();Lo();mo();qe();$h();U6=z6.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Rt(r),c=Ct(!1),f=Wh(),{setMessageIds:u}=Ft(),g={...c.state,disabled:c.disabled||f.disabled};return q(()=>{if(d)return u(h=>h.concat(d)),()=>{u(h=>h.filter(w=>w!==d))}},[d,u]),de("p",t,{ref:n,state:g,props:[{id:d},a],stateAttributesMapping:en})})});var lb,$6,G6=p(()=>{"use strict";"use client";lb=l(D(),1);Ve();rt();Mn();Xn();Dh();mu();ls();ar();gu();Lo();qe();Gc();Tt();Pt();$6=lb.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:f,autoFocus:u=!1,style:g,...m}=t,{state:h,name:w,disabled:b,setTouched:x,setDirty:y,validityData:_,setFilled:v,validationMode:S,validation:C}=Ct(),{clearErrors:E,elementRef:T,submitCountRef:I}=Dn(),A=b||d,R=w??s,L={...h,disabled:A},{labelId:M}=Ft(),O=sa({id:i}),P=a!==void 0,N=a==null?void 0:String(a),j=Z(()=>C.inputRef.current?.value);ia(C.inputRef,O,N,j,!A,s),q(()=>{let W=N??C.inputRef.current?.value;W!==void 0&&v(W!=="")},[N,f,C.inputRef,v]),hi(N,()=>{N!==void 0&&(E(R),y(N!==(_.initialValue??"")),C.change(N))});let B=lb.useRef(null),V=Yc(A,B),F=xt();return de("input",t,{ref:[n,B],state:L,props:[{id:O,disabled:A,name:R,ref:C.inputRef,"aria-labelledby":M,autoFocus:u,...P?{value:a}:{defaultValue:f},onChange(W){let Y=W.currentTarget.value,z=me(ie.none,W.nativeEvent);c?.(Y,z),!P&&(y(Y!==(_.initialValue??"")),v(Y!==""),!W.nativeEvent.defaultPrevented&&!z.isCanceled&&(E(R),C.change(Y)))},onFocus(){V(!0)},onBlur(W){if(x(!0),V(!1),S==="onBlur"){let Y=W.currentTarget.value;C.commit(Y),P&&queueMicrotask(()=>{let z=C.inputRef.current?.value;z!==void 0&&z!==Y&&z!==(_.initialValue??"")&&C.commit(z)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){x(!0);let Y=W.currentTarget.value,z=W.currentTarget.form;if(z&&z===T.current&&!W.defaultPrevented){let U=W.currentTarget,K=I.current;F.start(0,()=>{I.current===K&&C.commit(U.value)})}else C.commit(Y)}}},m,W=>C.getValidationProps(A,W)],stateAttributesMapping:en})})});var yu,q6,Y6,K6=p(()=>{"use strict";"use client";yu=l(D(),1);Xn();Gh();vc();q6=l(k(),1),Y6=function(t){let{children:n}=t,{validityData:o,invalid:r}=Ct(!1),i=yu.useMemo(()=>vl(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=oi(s),d=yu.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,q6.jsx)(yu.Fragment,{children:n(d)})}});var cb,j_,X6,Z6=p(()=>{"use strict";"use client";cb=l(D(),1);Xn();Lo();qe();$h();B_();j_=l(k(),1),X6=cb.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Ct(!1),f=c||s,u={...d,disabled:f},g=cb.useMemo(()=>({disabled:f}),[f]),m=de("div",t,{ref:n,state:u,props:a,stateAttributesMapping:en});return(0,j_.jsx)(ib,{children:(0,j_.jsx)(f_.Provider,{value:g,children:m})})})});var jt={};At(jt,{Control:()=>$6,Description:()=>U6,Error:()=>F6,Item:()=>X6,Label:()=>H6,Root:()=>D6,Validity:()=>Y6});var J6=p(()=>{"use strict";V6();B6();j6();W6();G6();K6();Z6()});var Q6=p(()=>{"use strict"});var e7=p(()=>{"use strict"});var nCe,oCe,t7=p(()=>{"use strict";Xt();nCe=je.startingStyle,oCe=je.endingStyle});var n7=p(()=>{"use strict"});var o7=p(()=>{"use strict"});var cr=p(()=>{"use strict";J6();Q6();e7();t7();n7();Y0();o7()});var r7=p(()=>{"use strict"});var i7=p(()=>{"use strict"});var s7=p(()=>{"use strict";r7();i7()});var a7=p(()=>{"use strict"});var l7,c7,wu,d7=p(()=>{"use strict";"use client";l7=l(D(),1);cr();c7=l(k(),1),wu=l7.forwardRef(function(t,n){return(0,c7.jsx)(jt.Control,{ref:n,...t})})});var p7=p(()=>{"use strict"});var db=p(()=>{"use strict";d7();p7()});var z_,u7=p(()=>{"use strict";z_="data-composite-item-active"});function f7(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:f,disabledIndices:u,modifierKeys:g=Qo}=e,[m,h]=Rl.useState(0),w=o!=null,b=Rl.useRef(null),x=po(b,d),y=Rl.useRef([]),_=Rl.useRef(!1),v=Rl.useRef(null),S=s??m,C=Z((R,L=!1)=>{if(v.current=y.current[R]??null,(a??h)(R),L){let M=y.current[R];A0(b.current,M,i,n)}}),E=Z(R=>{if(R.size===0)return;if(_.current){let P=y.current,N=P.indexOf(v.current);if(N===-1){let j=P[S];!j||rs(P,S,u)?C(jee(P,u)):v.current=j}else N!==S&&C(N);return}_.current=!0;let L=Array.from(R.keys()),M=L.find(P=>P?.hasAttribute(z_))??null,O=M?R.get(M)?.index??-1:-1;if(O!==-1)C(O);else if(rs(L,S,u)){let P=ea(L,{disabledIndices:u});os(L,P)||C(P)}A0(b.current,M,i,n)});q(()=>{if(u==null||s!=null||!_.current)return;let R=y.current;if(rs(R,S,u)){let L=ea(R,{disabledIndices:u});os(R,L)||C(L)}},[u,s,S,y,C]);let T=Z((R,L,M)=>r?r(R,L,M,y):M),I=Z(R=>{let L=R.key===_h||R.key===Sh;if(!Wc.has(R.key)||!c&&L||zee(R,g)||!b.current)return;let O=i==="rtl",P=O?wh:vh,N=O?vh:wh,j=n==="vertical"?yh:P,B=n==="vertical"?xh:N,V=ct(R.nativeEvent);if(V!=null&&M0(V)&&!tb(V)){let U=V.selectionStart,K=V.selectionEnd,J=V.value;if(U==null||R.shiftKey||U!==K||R.key!==B&&U<J.length||R.key!==j&&U>0)return}let F=S,G=cl(y,u),W=Ic(y,u);o!=null&&(F=o({disabledIndices:u,elementsRef:y,event:R,highlightedIndex:S,loopFocus:t,maxIndex:W,minIndex:G,onLoop:T,orientation:n,rtl:O}));let Y=n!=="vertical"&&R.key===P||n!=="horizontal"&&R.key===yh,z=n!=="vertical"&&R.key===N||n!=="horizontal"&&R.key===xh;c&&(R.key===_h?F=G:R.key===Sh&&(F=W)),F===S&&(Y||z)&&(t&&F===W&&Y?(F=G,r&&(F=r(R,S,F,y))):t&&F===G&&z?(F=W,r&&(F=r(R,S,F,y))):F=ea(y.current,{startingIndex:F,decrement:z,disabledIndices:u})),F!==S&&!os(y.current,F)&&(f&&R.stopPropagation(),(w||L||Y||z)&&R.preventDefault(),C(F,!0),queueMicrotask(()=>{y.current[F]?.focus()}))});return{props:{ref:x,onFocus(R){let L=b.current,M=ct(R.nativeEvent);!L||M==null||!M0(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:I},highlightedIndex:S,onHighlightedIndexChange:C,elementsRef:y,onMapChange:E,relayKeyboardEvent:I}}function jee(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||rs(e,o,t))){if(r.hasAttribute(z_))return o;n===-1&&(n=o)}}return Math.max(n,0)}function zee(e,t){for(let n of bN)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var Rl,m7=p(()=>{"use strict";"use client";Rl=l(D(),1);R_();rt();Ja();Ve();Ot();au();u7();ss()});function h7(e){let{render:t,className:n,style:o,refs:r=Qo,props:i=Qo,state:s=Je,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:f,grid:u,loopFocus:g,onLoop:m,enableHomeAndEndKeys:h,onMapChange:w,stopEventPropagation:b=!0,rootRef:x,disabledIndices:y,modifierKeys:_,highlightItemOnHover:v=!1,tag:S="div",...C}=e,E=bi(),{props:T,highlightedIndex:I,onHighlightedIndexChange:A,elementsRef:R,onMapChange:L,relayKeyboardEvent:M}=f7({grid:u,loopFocus:g,onLoop:m,orientation:f,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:E,disabledIndices:y,modifierKeys:_}),O=de(S,e,{state:s,ref:r,props:[T,...i,C],stateAttributesMapping:a}),P=g7.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:A,highlightItemOnHover:v,relayKeyboardEvent:M}),[I,A,v,M]);return(0,U_.jsx)(r1.Provider,{value:P,children:(0,U_.jsx)(Jm,{elementsRef:R,onMapChange:N=>{w?.(N),L(N)},children:O})})}var g7,U_,b7=p(()=>{"use strict";"use client";g7=l(D(),1);Ot();t1();m7();i1();qe();qc();U_=l(k(),1)});var x7=p(()=>{"use strict"});var y7=p(()=>{"use strict";x7()});var w7=p(()=>{"use strict"});var v7=p(()=>{"use strict";w7()});var _7=p(()=>{"use strict"});var S7=p(()=>{"use strict"});var NCe,MCe,ACe,OCe,R7=p(()=>{"use strict";ge();NCe=H.open,MCe=H.closed,ACe=H.startingStyle,OCe=H.endingStyle});var k7=p(()=>{"use strict"});var DCe,VCe,C7=p(()=>{"use strict";ge();DCe=ze.popupOpen,VCe=ze.pressed});var BCe,FCe,jCe,zCe,UCe,E7=p(()=>{"use strict";ge();BCe=H.open,FCe=H.closed,jCe=H.anchorHidden,zCe=H.side,UCe=H.align});var $Ce,GCe,qCe,YCe,T7=p(()=>{"use strict";ge();$Ce=H.open,GCe=H.closed,qCe=H.startingStyle,YCe=H.endingStyle});var XCe,ZCe,JCe,QCe,e5e,t5e,n5e,P7=p(()=>{"use strict";ge();XCe=H.open,ZCe=H.closed,JCe=H.startingStyle,QCe=H.endingStyle,e5e=H.anchorHidden,t5e=H.side,n5e=H.align});var r5e,i5e,s5e,a5e,I7=p(()=>{"use strict";ge();r5e=H.open,i5e=H.closed,s5e=H.side,a5e=H.align});var N7=p(()=>{"use strict"});var c5e,M7=p(()=>{"use strict";ge();c5e=ze.popupOpen});var A7=p(()=>{"use strict";k7();R7();C7();_7();E7();T7();S7();P7();I7();N7();M7()});var O7=p(()=>{"use strict"});var L7=p(()=>{"use strict"});var D7=p(()=>{"use strict"});var V7=p(()=>{"use strict"});var H7=p(()=>{"use strict"});var B7=p(()=>{"use strict"});var F7=p(()=>{"use strict"});var j7=p(()=>{"use strict"});var z7=p(()=>{"use strict";O7();L7();D7();V7();H7();B7();F7();j7()});var U7=p(()=>{"use strict"});var W7=p(()=>{"use strict"});var $7=p(()=>{"use strict"});var G7=p(()=>{"use strict";U7();W7();$7();aa()});var q7=p(()=>{"use strict"});var m5e,g5e,Y7=p(()=>{"use strict";ge();m5e=ze.popupOpen,g5e=ze.pressed});var K7=p(()=>{"use strict"});var b5e,x5e,y5e,w5e,v5e,X7=p(()=>{"use strict";ge();b5e=H.open,x5e=H.closed,y5e=H.anchorHidden,w5e=H.side,v5e=H.align});var Z7=p(()=>{"use strict"});var S5e,R5e,k5e,C5e,E5e,T5e,J7=p(()=>{"use strict";ge();S5e=H.open,R5e=H.closed,k5e=H.startingStyle,C5e=H.endingStyle,E5e=H.side,T5e=H.align});var I5e,N5e,M5e,A5e,Q7=p(()=>{"use strict";ge();I5e=H.open,N5e=H.closed,M5e=H.side,A5e=H.align});var L5e,D5e,V5e,H5e,e8=p(()=>{"use strict";ge();L5e=H.open,D5e=H.closed,V5e=H.startingStyle,H5e=H.endingStyle});var t8=p(()=>{"use strict"});var n8=p(()=>{"use strict"});var o8=p(()=>{"use strict";q7();Y7();K7();X7();Z7();J7();Q7();e8();t8();n8()});var pb,r8,i8,s8,a8=p(()=>{"use strict";"use client";pb=l(D(),1),r8=l(Pr(),1);Ag();i8=l(k(),1),s8=pb.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:f}=Mg({container:r,ref:n,componentProps:t,elementProps:d});return!f&&!c?null:(0,i8.jsxs)(pb.Fragment,{children:[f,c&&r8.createPortal(o,c)]})})});var l8=p(()=>{"use strict"});var U5e,c8=p(()=>{"use strict";ge();U5e=ze.popupOpen});var d8=p(()=>{"use strict"});var $5e,G5e,q5e,Y5e,K5e,p8=p(()=>{"use strict";ge();$5e=H.open,G5e=H.closed,q5e=H.anchorHidden,Y5e=H.side,K5e=H.align});var Z5e,J5e,Q5e,e2e,t2e,n2e,u8=p(()=>{"use strict";ge();Z5e=H.open,J5e=H.closed,Q5e=H.startingStyle,e2e=H.endingStyle,t2e=H.side,n2e=H.align});var r2e,i2e,s2e,a2e,f8=p(()=>{"use strict";ge();r2e=H.open,i2e=H.closed,s2e=H.side,a2e=H.align});var c2e,d2e,p2e,u2e,m8=p(()=>{"use strict";ge();c2e=H.open,d2e=H.closed,p2e=H.startingStyle,u2e=H.endingStyle});var g8=p(()=>{"use strict"});var h8=p(()=>{"use strict"});var b8=p(()=>{"use strict";l8();c8();d8();p8();u8();f8();m8();g8();h8()});var x8=p(()=>{"use strict"});var y8=p(()=>{"use strict"});var w8=p(()=>{"use strict"});var v8=p(()=>{"use strict"});var _8=p(()=>{"use strict"});var S8=p(()=>{"use strict"});var R8=p(()=>{"use strict";y8();x8();w8();v8();_8();S8()});var k8=p(()=>{"use strict"});var W_,C8,E8=p(()=>{"use strict";"use client";W_=l(D(),1),C8=W_.createContext(void 0)});var T8=p(()=>{"use strict"});var b2e,x2e,P8=p(()=>{"use strict";Xt();b2e=je.startingStyle,x2e=je.endingStyle});var I8=p(()=>{"use strict";T8();k8();P8()});var Dr,$_,jte,G_,N8=p(()=>{"use strict";"use client";Dr=l(D(),1);Xm();Ve();Ja();rt();mo();ss();au();b7();Xn();mu();Lo();b_();H_();ls();ar();Gc();E8();$_=l(k(),1),jte=[N0],G_=Dr.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:f,form:u,name:g,inputRef:m,id:h,style:w,...b}=t,{setTouched:x,setFocused:y,validationMode:_,name:v,disabled:S,state:C,validation:E,setDirty:T,setFilled:I,validityData:A}=Ct(),{labelId:R}=Ft(),{clearErrors:L,elementRef:M}=Dn(),O=rb(!0),P=S||i,N=v??g,j=Rt(h),[B,V]=tl({controlled:c,default:f,name:"RadioGroup",state:"value"}),[F,G]=Dr.useState(!1),W=Z((le,Pe)=>{d?.(le,Pe),!Pe.isCanceled&&V(le)}),Y=E.getInputControl,z=Dr.useMemo(()=>({get current(){return Y()}}),[Y]),U=Dr.useRef(null),K=Dr.useRef(null),J=po(U,m),he=Dr.useRef(J),re=Z(le=>{U.current===le&&he.current===J||(he.current=J,J?.(le))});q(()=>{re(U.current)},[J,re]);let ye=Z(le=>{if(le){if(!le.disabled){K.current||(K.current=le);let Pe=U.current;(le.checked||Pe==null||Pe.disabled)&&re(le)}return()=>{K.current===le&&(K.current=null),U.current===le&&re(null)}}}),Te=Z(()=>{let le=M.current;if(!le)return B??null;for(let Pe of E.registeredInputs.keys())if(Pe.checked&&h_(Pe,le))return B??null;return null});ia(z,j,B??null,Te,!P,g),hi(B,()=>{L(N),T(B!==A.initialValue),I(B!=null),E.change(B);let le=K.current;B==null&&le&&!le.disabled&&re(le)});let ce=R??O?.legendId,we={...C,disabled:P??!1,required:a??!1,readOnly:s??!1},ne=Dr.useMemo(()=>({checkedValue:B,disabled:P,form:u,validation:E,name:N,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:W,setTouched:G,touched:F}),[B,P,u,E,N,s,ye,a,W,G,F]),be={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":P||void 0,"aria-readonly":s||void 0,"aria-labelledby":ce,onBlur(le){fe(le.currentTarget,le.relatedTarget)||(G(!1),x(!0),y(!1),_==="onBlur"&&E.commit(B))},onKeyDownCapture(le){le.key.startsWith("Arrow")&&G(!0)}};return(0,$_.jsx)(C8.Provider,{value:ne,children:(0,$_.jsx)(h7,{render:o,className:r,style:w,state:we,props:[be,b,le=>E.getValidationProps(P??!1,le)],refs:[n],stateAttributesMapping:en,enableHomeAndEndKeys:!1,modifierKeys:jte})})})});var M8=p(()=>{"use strict"});var q_=p(()=>{"use strict";N8();M8()});var A8,ub,vu,Y_=p(()=>{"use strict";A8=l(k(),1),ub="base-ui-disable-scrollbar",vu={className:ub,getElement(e){return(0,A8.jsx)("style",{nonce:e,href:ub,precedence:"base-ui:low",children:`.${ub}{scrollbar-width:none}.${ub}::-webkit-scrollbar{display:none}`})}}});var O8=p(()=>{"use strict"});var L8=p(()=>{"use strict"});var D8=p(()=>{"use strict"});function Qc(e,t){return Math.max(0,e-t)}function ed(e,t){if(t<=0)return 0;let n=_l(e,0,t),o=n,r=t-n,i=o<=Vo,s=r<=Vo;return i&&s?o<=r?0:t:i?0:s?t:n}var Vo,fb=p(()=>{"use strict";V_();Vo=1});var V8=p(()=>{"use strict"});var H8=p(()=>{"use strict"});var B8=p(()=>{"use strict"});var F8=p(()=>{"use strict"});var j8=p(()=>{"use strict"});var z8=p(()=>{"use strict"});var U8=p(()=>{"use strict";B8();L8();O8();V8();F8();H8();D8();j8();z8()});function Et(){let e=td.useContext(K_);if(e===void 0)throw new Error(tt(60));return e}function mb(){let e=td.useContext(X_);if(e===void 0)throw new Error(tt(61));return e}var td,K_,X_,Zn=p(()=>{"use strict";"use client";on();td=l(D(),1),K_=td.createContext(void 0),X_=td.createContext(void 0)});var W8,$8=p(()=>{"use strict";fu();Nh();W8={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:ra(t,o)!==""},hasNullItemLabel:(e,t)=>t?aM(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>as(t,r,n)):as(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function G8(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:f,disabled:u=!1,readOnly:g=!1,required:m=!1,modal:h=!0,actionsRef:w,inputRef:b,onOpenChangeComplete:x,items:y,multiple:_=!1,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:C=W0,highlightItemOnHover:E=!0,children:T}=e,{clearErrors:I}=Dn(),{setDirty:A,setTouched:R,setFocused:L,validityData:M,setFilled:O,name:P,disabled:N,validation:j,validationMode:B}=Ct(),V=sa({id:t}),F=N||u,G=P??d,[W,Y]=tl({controlled:n,default:_?o??Qo:o,name:"Select",state:"value"}),[z,U]=tl({controlled:i,default:s,name:"Select",state:"open"}),K=Nt.useRef([]),J=Nt.useRef([]),he=Nt.useRef(null),re=Nt.useRef(null),ye=Nt.useRef(0),Te=Nt.useRef(null),ce=Nt.useRef([]),we=Nt.useRef(!1),ne=Nt.useRef(null),be=Nt.useRef(null),le=Nt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Pe=Nt.useRef(!1),at=Nt.useRef(W),{openMethod:pe,triggerProps:He}=LN(z),ae=lt(()=>new ir({id:V,labelId:void 0,modal:h,multiple:_,disabled:F,readOnly:g,required:m,highlightItemOnHover:E,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:C,value:W,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Je,triggerProps:Je,itemRoot:{props:Je,multiple:_,disabled:F,readOnly:g,isItemEqualToValue:C},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Ze,setOpen:Ze,handleScrollArrowVisibility:Ze,onOpenChangeComplete:Ze,listRef:K,popupRef:he,scrollHandlerRef:re,scrollArrowsMountedCountRef:ye,valueRef:Te,valuesRef:ce,labelsRef:J,typingRef:we,selectionRef:le,firstItemTextRef:ne,selectedItemTextRef:be,alignItemWithTriggerActiveRef:Pe,initialValueRef:at},W8)).current,[Me,We]=Nt.useState(!1),{mounted:ht,transitionStatus:$,forceUnmount:Q}=Lg({open:z,ref:he,preventUnmountOnClose:Me,setPreventUnmountOnClose:We,onUnmount(){ae.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),Ae=ae.useState("activeIndex"),oe=ae.useState("selectedIndex"),ue=ae.useState("triggerElement"),Xe=ae.useState("positionerElement"),wt=Kh(pe),dt=pe??wt,Kt=Nt.useMemo(()=>_?"":ra(W,S),[_,W,S]),Un=Nt.useMemo(()=>_&&Array.isArray(W)?W.map($e=>ra($e,S)):ra(W,S),[_,W,S]),ti=ft(ue),ao=Z(()=>Un);ia(ti,V,W,ao,!F,d);let Tn=_?Array.isArray(W)&&W.length>0:W!=null&&Kt!=="";q(()=>{O(Tn)},[Tn,O]),q(function(){let ee=$0(ce.current,W,C,_);ee===null&&(be.current=null),!z&&ae.set("selectedIndex",ee)},[_,z,W,C,ae]),hi(W,()=>{I(G),A(eM(W,M.initialValue,C)),j.change(W)});let Pn=Z(($e,ee)=>{let ve=ee,Oe=q1(ve);a?.($e,ve),!ee.isCanceled&&($e||We(Oe()),U($e),!$e&&(ee.reason===ie.focusOut||ee.reason===ie.outsidePress)&&(R(!0),L(!1),B==="onBlur"&&j.commit(W)))});Nt.useImperativeHandle(w,()=>({unmount:Q,close:()=>{ae.state.open&&Pn(!1,me(ie.imperativeAction))}}),[Q,Pn,ae]);let Wn=Z(($e,ee)=>{r?.($e,ee),!ee.isCanceled&&Y($e)}),lo=Z($e=>{let ee=Qc($e.scrollHeight,$e.clientHeight),ve=ed($e.scrollTop,ee),Oe=ve>0,_t=ve<ee;ae.set("scrollUpArrowVisible",Oe),ae.set("scrollDownArrowVisible",_t)}),Mt=i0({open:z,onOpenChange:Pn,elements:{reference:ue,floating:Xe}}),$n=Qp(Mt,{enabled:!F,event:"mousedown"}),To=gl(Mt),Zo=f0(Mt,{enabled:!F,listRef:K,activeIndex:Ae,selectedIndex:oe,disabledIndices:Qo,onNavigate($e){$e===null&&!z||ae.set("activeIndex",$e)},focusItemOnHover:E}),Zi=m0(Mt,{enabled:!F&&(z||!g&&!_),listRef:J,activeIndex:Ae,selectedIndex:oe,disabledIndices:$e=>tb(K.current[$e]),onMatch($e){z?ae.set("activeIndex",$e):Wn(ce.current[$e],me(ie.none))},onTyping($e){we.current=$e}}),et=Nt.useMemo(()=>bt(Zi.reference,Zo.reference,To.reference,$n.reference,He),[$n.reference,Zi.reference,Zo.reference,To.reference,He]),Jt=Nt.useMemo(()=>bt(Lc,Zi.floating,Zo.floating,To.floating),[Zi.floating,Zo.floating,To.floating]),yn=Zo.item??Je,nn=Nt.useMemo(()=>({props:yn,multiple:_,disabled:F,readOnly:g,isItemEqualToValue:C}),[yn,_,F,g,C]);ae.useContextCallback("setValue",Wn),ae.useContextCallback("setOpen",Pn),ae.useContextCallback("handleScrollArrowVisibility",lo),ae.useContextCallback("onOpenChangeComplete",x),XN(()=>{ae.update({popupProps:Jt,triggerProps:et,itemRoot:nn})}),ae.useSyncedValues({id:V,modal:h,multiple:_,disabled:F,readOnly:g,required:m,highlightItemOnHover:E,value:W,open:z,mounted:ht,transitionStatus:$,popupProps:Jt,triggerProps:et,itemRoot:nn,items:y,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:C,openMethod:dt});let Po=po(b,j.inputRef),wn=_?void 0:G,Ws=Nt.useMemo(()=>!_||!Array.isArray(W)||!G?null:W.map($e=>{let ee=ra($e,S);return(0,nd.jsx)("input",{type:"hidden",form:c,name:G,value:ee,disabled:F},ee)}),[_,W,c,G,S,F]);return(0,nd.jsxs)(K_.Provider,{value:ae,children:[(0,nd.jsx)(X_.Provider,{value:Mt,children:T}),(0,nd.jsx)("input",{...j.getValidationProps(F,{onFocus(){ae.state.triggerElement?.focus({focusVisible:!0})},onChange($e){if($e.nativeEvent.defaultPrevented||F||g)return;let ee=$e.currentTarget.value,ve=me(ie.none,$e.nativeEvent);function Oe(){if(_)return;let _t=ee.toLowerCase(),In=ce.current.findIndex(co=>ra(co,S).toLowerCase()===_t||G0(co,v).toLowerCase()===_t);In===-1&&(In=ce.current.findIndex((co,hc)=>{let iT=J.current[hc];return iT!=null&&iT.toLowerCase()===_t}));let Jo=ce.current[In];Jo!=null&&Wn(Jo,ve)}ae.set("forceMount",!0),queueMicrotask(Oe)}}),id:V&&wn==null?`${V}-hidden-input`:void 0,form:c,name:wn,autoComplete:f,value:Kt,disabled:F,required:m&&!(_&&Tn),readOnly:g,ref:Po,style:G?xg:Tc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ws]})}var Nt,nd,q8=p(()=>{"use strict";"use client";Nt=l(D(),1);yg();Ja();Nn();ZN();w_();R_();Xm();Ve();rt();Xs();Hc();Ot();Oo();Zn();Xn();mu();gu();W1();$8();Tt();Pt();Y1();ls();Nh();fu();Gc();B0();fb();sr();$s();_c();nd=l(k(),1)});var Y8,K8,X8=p(()=>{"use strict";"use client";Y8=l(D(),1);qe();Xn();Lo();x_();e_();Zn();K8=Y8.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Ct(),c=Et(),f=c.useState("triggerElement"),u=c.useState("id"),g=hM(u),m=qh({id:g,fallbackControlId:f?.id??u,setLabelId(h){let w=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",w)}});return de("div",t,{ref:n,state:d.state,props:[m,s],stateAttributesMapping:en})})});var LEe,DEe,Z8,Z_=p(()=>{"use strict";ge();LEe=ze.popupOpen,DEe=ze.pressed,Z8="data-popup-side"});var od,Jte,Qte,Q8,e9=p(()=>{"use strict";"use client";od=l(D(),1);an();Mn();Xs();Zn();Xn();Dh();ar();ge();Lo();qe();gM();ss();$s();Op();Tt();Pt();gu();e_();Z_();Jte=400,Qte={...zP,...en,popupSide:e=>e?{[Z8]:e}:null,value:()=>null},Q8=od.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:f,validationMode:u,validation:g,state:m,disabled:h}=Ct(),{labelId:w}=Ft(),b=Et(),x=b.useState("readOnly"),y=b.useState("required"),_=b.useState("disabled"),v=h||_||s,S=b.useState("open"),C=b.useState("mounted"),E=b.useState("value"),T=b.useState("triggerProps"),I=b.useState("positionerElement"),A=b.useState("listElement"),R=b.useState("popupSide"),L=b.useState("id"),M=b.useState("labelId"),O=b.useState("hasSelectedValue"),P=C&&I?R:null,N=i??L,j=bM(w,M);sa({id:i});let B=ft(I),V=od.useRef(null),F=Yc(v,V),{getButtonProps:G,buttonRef:W}=No({disabled:v,native:a}),Y=b.useStateSetter("triggerElement"),z=xt(),U=xt(),K=xt();od.useEffect(()=>{if(S)return K.start(Jte,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{K.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},U.clear()},[S,b,U,K]);let J=bt(T,{id:N,role:"combobox","aria-expanded":S,"aria-haspopup":"listbox","aria-controls":S?A?.id??al(I)?.id:void 0,"aria-labelledby":j,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ye){F(!0),S&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,me(ie.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){fe(I,ye.relatedTarget)||(f(!0),F(!1),u==="onBlur"&&g.commit(E))},onMouseDown(ye){if(S)return;let Te=Ie(ye.currentTarget);function ce(we){if(!V.current)return;let ne=we.target;fe(V.current,ne)||fe(B.current,ne)||mM(we,V.current)||b.context.setOpen(!1,me(ie.cancelOpen,we))}U.start(0,()=>{Te.addEventListener("mouseup",ce,{once:!0})})}},c,G),he=g.getValidationProps(v,J);he.role="combobox";let re={...m,open:S,disabled:v,value:E,readOnly:x,popupSide:P,placeholder:!O};return de("button",t,{ref:[n,V,W,Y],state:re,stateAttributesMapping:Qte,props:he})})});var t9,ene,n9,o9=p(()=>{"use strict";"use client";t9=l(D(),1);qe();Zn();Nh();ene={value:()=>null},n9=t9.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Et(),f=c.useState("value"),u=c.useState("items"),g=c.useState("itemToStringLabel"),m=c.useState("hasSelectedValue"),h=!m&&s!=null&&i==null,w=c.useState("hasNullItemLabel",h),b={value:f,placeholder:!m},x=null;return typeof i=="function"?x=i(f):i!=null?x=i:h&&!w?x=s:Array.isArray(f)?x=lM(f,u,g):x=q0(f,u,g),de("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:ene})})});var r9,i9,s9=p(()=>{"use strict";"use client";r9=l(D(),1);qe();Zn();ge();i9=r9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Et().useState("open")};return de("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:Cc})})});var a9,l9,c9,d9=p(()=>{"use strict";"use client";a9=l(D(),1);Oo();Zn();l9=l(k(),1),c9=a9.forwardRef(function(t,n){let o=Et(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,l9.jsx)(Kp,{ref:n,...t}):null})});var p9,tne,u9,f9=p(()=>{"use strict";"use client";p9=l(D(),1);Zn();ge();Xt();qe();tne={...Ar,...fo},u9=p9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Et(),d=a.useState("open"),c=a.useState("mounted"),f=a.useState("transitionStatus");return de("div",t,{state:{open:d,transitionStatus:f},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:tne})})});function da(){let e=gb.useContext(J_);if(!e)throw new Error(tt(59));return e}var gb,J_,rd=p(()=>{"use strict";"use client";on();gb=l(D(),1),J_=gb.createContext(void 0)});function id(e,t){e&&Object.assign(e.style,t)}var hb,bb=p(()=>{"use strict";hb={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var dr,_u,nne,m9,g9=p(()=>{"use strict";"use client";dr=l(D(),1);Eh();Ve();rt();Zn();t1();o_();rd();V0();ul();bb();Tt();Pt();fu();r_();VM();_u=l(k(),1),nne={position:"fixed"},m9=dr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:f,collisionBoundary:u="clipping-ancestors",collisionPadding:g,arrowPadding:m,sticky:h,disableAnchorTracking:w,alignItemWithTrigger:b=!0,collisionAvoidance:x=xI,style:y,..._}=t,v=Et(),S=mb(),C=v.useState("open"),E=v.useState("mounted"),T=v.useState("modal"),I=v.useState("value"),A=v.useState("openMethod"),R=v.useState("positionerElement"),L=v.useState("triggerElement"),M=v.useState("isItemEqualToValue"),O=v.useState("transitionStatus"),P=dr.useRef(null),N=dr.useRef(null),[j,B]=dr.useState(b),V=E&&j&&A!=="touch";!E&&j!==b&&B(b),dr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>V),DM((V||T)&&C,A==="touch",R,L);let F=Fh({anchor:o,floatingRootContext:S,positionMethod:s,mounted:E,side:a,sideOffset:c,align:d,alignOffset:f,arrowPadding:m,collisionBoundary:u,collisionPadding:g,sticky:h,disableAnchorTracking:w??V,collisionAvoidance:x,keepMounted:!0}),G=V?"none":F.side,W=V?nne:F.positionerStyles,Y={open:C,side:G,align:F.align,anchorHidden:F.anchorHidden};q(()=>{v.set("popupSide",F.side)},[v,F.side]);let z=v.useStateSetter("positionerElement"),U=zh(t,Y,{styles:W,transitionStatus:O,props:_,refs:[n,z],hidden:!E,inert:!C}),K=dr.useRef(0),J=Z(re=>{if(v.context.valuesRef.current.length===0)return;let ye=K.current;K.current=re.size;let Te=me(ie.none);if(ye!==0&&!v.state.multiple&&I!==null&&uu(v.context.valuesRef.current,I,M)===-1){let we=v.context.initialValueRef.current,be=we!=null&&uu(v.context.valuesRef.current,we,M)!==-1?we:null;v.context.setValue(be,Te),be===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(I)){let ce=I.filter(we=>uu(v.context.valuesRef.current,we,M)!==-1);ce.length!==I.length&&(v.context.setValue(ce,Te),ce.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(C&&V){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ce={height:""};id(R,ce),id(v.context.popupRef.current,ce)}}),he=dr.useMemo(()=>({...F,side:G,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:P,scrollDownArrowRef:N}),[F,G,V,B]);return(0,_u.jsx)(Jm,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:J,children:(0,_u.jsxs)(J_.Provider,{value:he,children:[E&&T&&(0,_u.jsx)(Th,{inert:$c(!C),cutout:L}),U]})})})});var Q_,eS=p(()=>{"use strict";Q_="--transform-origin"});function b9(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function xb(e){return Qc(e.scrollHeight,e.clientHeight)}function x9(e){return ru.getScale(e)}function Su(e,t,n){return e/n[t]}function yb(e,t){return ts({x:Su(e.x,"x",t),y:Su(e.y,"y",t),width:Su(e.width,"x",t),height:Su(e.height,"y",t)})}function rne(e){let{style:t}=e,n={};for(let[o,r]of y9)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of y9){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var pr,wb,one,w9,y9,v9=p(()=>{"use strict";"use client";pr=l(D(),1);ns();li();tr();rt();an();Ve();ni();V_();Oo();Zn();ge();rd();Y_();Xt();qs();qe();bb();Tt();Pt();PA();au();jh();fb();b6();qc();eS();wb=l(k(),1),one={...Ar,...fo},w9=pr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Et(),c=d.useState("multiple"),f=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),g=mb(),{side:m,align:h,alignItemWithTriggerActive:w,isPositioned:b,setControlledAlignItemWithTrigger:x}=da(),y=TA(!0)!=null,_=bi(),{nonce:v,disableStyleElements:S}=h6(),C=d.useState("id"),E=d.useState("open"),T=d.useState("openMethod"),I=d.useState("mounted"),A=d.useState("popupProps"),R=d.useState("transitionStatus"),L=d.useState("triggerElement"),M=d.useState("positionerElement"),O=d.useState("listElement"),P=pr.useRef(!1),N=pr.useRef(!1),j=pr.useRef({}),B=Gn(),V=Z(Y=>{if(!M||!d.context.popupRef.current||!N.current)return;let z=M.style.top==="0px",U=M.style.bottom==="0px";if(P.current||!w||!z&&!U){d.context.handleScrollArrowVisibility(Y);return}let K=x9(M),J=Su(M.getBoundingClientRect().height,"y",K),he=Ie(M),re=Qe(M),ye=re.getComputedStyle(M),Te=parseFloat(ye.marginTop),ce=parseFloat(ye.marginBottom),we=b9(re.getComputedStyle(d.context.popupRef.current)),ne=Math.min(he.documentElement.clientHeight-Te-ce,we),be=Y.scrollTop,le=xb(Y),Pe=null,at=Me=>{M.style.height=`${Me}px`},pe=z?le-be:be,He=Math.min(J+pe,ne);if(pe<=Vo){let Me=_l(pe,0,ne-J);Me>0&&at(J+Me),Y.scrollTop=z?le:0,ne-(J+Me)<=Vo&&(P.current=!0),d.context.handleScrollArrowVisibility(Y);return}if(ne-He>Vo)Pe=z?1/0:0;else if(U&&be<le){let Me=J+pe-ne;Pe=be-(pe-Me)}let ae=Math.ceil(He);if(ae!==0&&at(ae),Pe!=null){let Me=_l(Pe,0,xb(Y));Math.abs(Y.scrollTop-Me)>Vo&&(Y.scrollTop=Me)}ae>=ne-Vo&&(P.current=!0),d.context.handleScrollArrowVisibility(Y)});pr.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),uo({open:E,ref:d.context.popupRef,onComplete(){E&&d.context.onOpenChangeComplete(!0)}});let F={open:E,transitionStatus:R,side:m,align:h};q(()=>{!M||!d.context.popupRef.current||Object.keys(j.current).length||(j.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),q(()=>{E||w||(N.current=!1,P.current=!1,id(M,j.current))},[E,w,M]),q(()=>{let Y=d.context.popupRef.current;if(!E||!L||!M||!Y||w&&!b||d.state.transitionStatus==="ending")return;if(N.current=!0,Y.style.removeProperty(Q_),!w){B.request(()=>d.context.handleScrollArrowVisibility(O||Y));return}let z=rne(Y);try{let U=d.context.selectedItemTextRef.current;U?.isConnected||(U=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let K=d.context.valueRef.current,J=Qe(M),he=J.getComputedStyle(M),re=J.getComputedStyle(Y),ye=Ie(L),Te=x9(L),ce=yb(L.getBoundingClientRect(),Te),we=yb(M.getBoundingClientRect(),Te),ne=ce.height,be=O||Y,le=be.scrollHeight,Pe=parseFloat(re.borderBottomWidth),at=parseFloat(he.marginTop)||10,pe=parseFloat(he.marginBottom)||10,He=parseFloat(he.minHeight)||100,ae=b9(re),Me=5,We=5,ht=20,$=ye.documentElement.clientHeight-at-pe,Q=ye.documentElement.clientWidth,Ae=$-ce.bottom+ne,oe,ue=_==="rtl"?ce.right-we.width:ce.left,Xe=0;if(U&&K){let Mt=yb(K.getBoundingClientRect(),Te);oe=yb(U.getBoundingClientRect(),Te),ue=we.left+(_==="rtl"?Mt.right-oe.right:Mt.left-oe.left);let $n=Mt.top-ce.top+Mt.height/2;Xe=oe.top-we.top+oe.height/2-$n}let wt=Ae+Xe+pe+Pe,dt=Math.min($,wt),Kt=$-at-pe,Un=wt-dt,ti=Q-We;M.style.left=`${_l(ue,Me,ti-we.width)}px`,M.style.height=`${dt}px`,M.style.maxHeight="none",M.style.marginTop=`${at}px`,M.style.marginBottom=`${pe}px`,Y.style.height="100%";let ao=xb(be),Tn=Un>=ao-Vo;Tn&&(dt=Math.min($,we.height)-(Un-ao));let Pn=ce.top<ht||ce.bottom>$-ht||Math.ceil(dt)+Vo<Math.min(le,He),Wn=(J.visualViewport?.scale??1)!==1&&mt.engine.webkit;if(Pn||Wn){id(M,j.current),x(!1);return}let lo=Math.max(He,dt);if(Tn){let Mt=Math.max(0,$-wt);M.style.top=we.height>=Kt?"0":`${Mt}px`,M.style.height=`${dt}px`,be.scrollTop=xb(be)}else M.style.bottom="0",be.scrollTop=Un;if(oe){let Mt=we.top,$n=we.height,To=oe.top+oe.height/2,Zo=_l($n>0?(To-Mt)/$n*100:50,0,100);Y.style.setProperty(Q_,`50% ${Zo}%`)}(lo===$||dt>=ae)&&(P.current=!0),d.context.handleScrollArrowVisibility(be),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,E,M,L,w,x,B,O,u,_,b]),pr.useEffect(()=>{if(!w||!M||!E)return;let Y=Qe(M);function z(U){d.context.setOpen(!1,me(ie.windowResize,U))}return Ne(Y,"resize",z)},[d,w,M,E]);let G={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":f||void 0,id:`${C}-list`},onKeyDown(Y){y&&Wc.has(Y.key)&&Y.stopPropagation()},onScroll(Y){O||V(Y.currentTarget)},...w&&{style:O?{height:"100%"}:hb},className:!O&&w?vu.className:void 0},W=de("div",t,{ref:[n,d.context.popupRef],state:F,stateAttributesMapping:one,props:[A,G,Xc(R),a]});return(0,wb.jsxs)(pr.Fragment,{children:[!S&&vu.getElement(v),(0,wb.jsx)(Zp,{context:g,modal:!1,disabled:!I,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:W})]})});y9=[["transform","none"],["scale","1"],["translate","0 0"]]});var _9,S9,R9=p(()=>{"use strict";"use client";_9=l(D(),1);Zn();rd();qe();Y_();bb();S9=_9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Et(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:f}=da(),u=a.useState("hasScrollArrows"),g=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...f&&{style:hb},className:u&&g!=="touch"?vu.className:void 0},w=a.useStateSetter("listElement");return de("div",t,{ref:[n,w],props:[h,s]})})});function _b(){let e=vb.useContext(tS);if(!e)throw new Error(tt(57));return e}var vb,tS,Sb=p(()=>{"use strict";"use client";on();vb=l(D(),1),tS=vb.createContext(void 0)});var Vr,k9,C9,E9=p(()=>{"use strict";"use client";Vr=l(D(),1);Ve();Zn();sP();qe();Sb();Op();Tt();Pt();fu();nr();k9=l(k(),1),C9=Vr.memo(Vr.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...f}=t,u=Vr.useRef(null),g=iP({guess:!0,label:a,textRef:u}),m=Et(),{props:h,multiple:w,disabled:b,readOnly:x,isItemEqualToValue:y}=m.useState("itemRoot"),_=b||d,v=m.useState("isActive",g.index),S=m.useState("open"),C=m.useState("isSelected",s),E=m.useState("isSelectedByFocus",g.index),T=g.index,I=Vr.useRef(null);q(()=>{let F=m.context.valuesRef.current;return F[T]=s,()=>{delete F[T]}},[T,s,m]),q(()=>{let F=m.state.value,G=m.state.selectedIndex,W=G,Y;w&&Array.isArray(F)?(W=tM(T,s,m.context.valuesRef.current,F,y,G),Y=W===T,T===G&&!Y&&(m.context.selectedItemTextRef.current=null)):(Y=F!==void 0&&as(s,F,y),Y&&(W=T)),m.set("selectedIndex",W),Y&&u.current&&(m.context.selectedItemTextRef.current=u.current)},[T,w,y,m,s]);let A=Vr.useRef("mouse"),R=Vr.useRef(!1),{getButtonProps:L,buttonRef:M}=No({disabled:_,focusableWhenDisabled:!0,native:c,composite:!0}),O={disabled:_,selected:C,highlighted:v};function P(F){if(b||x)return;let G=m.state.value;if(w){let W=Array.isArray(G)?G:[],Y=C?nM(W,s,y):[...W,s];m.context.setValue(Y,me(ie.itemPress,F))}else m.context.setValue(s,me(ie.itemPress,F)),m.context.setOpen(!1,me(ie.itemPress,F))}function N(){m.context.selectionRef.current.dragY=0}let j={role:"option","aria-selected":C,tabIndex:S&&v?0:-1,onKeyDown(F){m.set("activeIndex",T),F.key===" "&&m.context.typingRef.current&&F.preventDefault()},onClick(F){let G=A.current!=="touch",W=F.nativeEvent.pointerType,Y=G&&ci(F.nativeEvent)&&(W!==void 0||v),z=G&&!Y&&!R.current;R.current=!1,!(_||z)&&P(F.nativeEvent)},onPointerEnter(F){A.current=F.pointerType},onPointerMove(F){if(F.pointerType==="mouse"&&F.buttons===1){let G=m.context.selectionRef.current;G.dragY+=F.movementY,G.dragY**2>=64&&(G.allowUnselectedMouseUp=!0)}},onPointerDown(F){A.current=F.pointerType,R.current=!0,N()},onMouseUp(){if(N(),_||A.current==="touch"||R.current)return;let F=!m.context.selectionRef.current.allowSelectedMouseUp&&C,G=!m.context.selectionRef.current.allowUnselectedMouseUp&&!C;F||G||(R.current=!0,I.current?.click(),R.current=!1)}},B=de("div",t,{ref:[M,n,g.ref,I],state:O,props:[h,j,f,L]}),V=Vr.useMemo(()=>({selected:C,index:T,textRef:u,selectedByFocus:E}),[C,T,u,E]);return(0,k9.jsx)(tS.Provider,{value:V,children:B})}))});var T9,P9,I9,N9=p(()=>{"use strict";"use client";T9=l(D(),1);Sb();vA();P9=l(k(),1),I9=T9.forwardRef(function(t,n){let{selected:o}=_b();return t.keepMounted||o?(0,P9.jsx)(wA,{...t,selected:o,ref:n}):null})});var sd,M9,A9=p(()=>{"use strict";"use client";sd=l(D(),1);Zn();Sb();qe();M9=sd.memo(sd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=_b(),s=Et(),{render:a,className:d,style:c,...f}=t,u=sd.useCallback(m=>{m&&(o===0&&(s.context.firstItemTextRef.current=m),i&&(s.context.selectedItemTextRef.current=m))},[s,o,i]);return de("div",t,{ref:[u,n,r],props:f})}))});var O9,L9,D9=p(()=>{"use strict";"use client";O9=l(D(),1);rd();Zn();ge();qe();L9=O9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Et(),{side:d,align:c,arrowRef:f,arrowStyles:u,arrowUncentered:g,alignItemWithTriggerActive:m}=da(),w={open:a.useState("open"),side:d,align:c,uncentered:g},b=de("div",t,{state:w,ref:[f,n],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:Ec});return m?null:b})});function ine(e,t,n,o,r,i){if(t){let f=0,u=n+r-Vo;for(let h=0;h<e.length;h+=1){let w=e[h];if(w&&w.offsetTop>=u){f=h;break}}let g=Math.max(0,f-1),m=e[g];return g<f&&m?ed(m.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+Vo;for(let f=0;f<e.length;f+=1){let u=e[f];if(u&&u.offsetTop+u.offsetHeight>a){s=Math.max(0,f-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?ed(c.offsetTop+c.offsetHeight-o+r,i):i}var V9,Rb,nS=p(()=>{"use strict";"use client";V9=l(D(),1);Mn();Ve();Zn();rd();vc();qs();qe();Xt();fb();Rb=V9.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",f=Et(),{side:u,scrollDownArrowRef:g,scrollUpArrowRef:m}=da(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",w=f.useState(h),b=f.useState("openMethod"),x=w&&b!=="touch",y=xt(),_=c?m:g,{mounted:v,transitionStatus:S,setMounted:C}=oi(x);q(()=>(f.context.scrollArrowsMountedCountRef.current+=1,f.set("hasScrollArrows",!0),()=>{f.context.scrollArrowsMountedCountRef.current=Math.max(0,f.context.scrollArrowsMountedCountRef.current-1),f.context.scrollArrowsMountedCountRef.current===0&&f.set("hasScrollArrows",!1)}),[f]),uo({open:x,ref:_,onComplete(){x||C(!1)}});let I=de("div",t,{ref:[n,_],state:{direction:s,visible:x,side:u,transitionStatus:S},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(R){if(R.movementX===0&&R.movementY===0||y.isStarted())return;f.set("activeIndex",null);function L(){let M=f.state.listElement??f.context.popupRef.current;if(!M)return;f.set("activeIndex",null),f.context.handleScrollArrowVisibility(M);let O=Qc(M.scrollHeight,M.clientHeight),P=ed(M.scrollTop,O),N=P===(c?0:O),j=f.context.listRef.current;if(P!==M.scrollTop&&(M.scrollTop=P),N){y.clear();return}if(j.length>0){let B=_.current?.offsetHeight||0;M.scrollTop=ine(j,c,P,M.clientHeight,B,O)}y.start(40,L)}y.start(40,L)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:fo});return v||a?I:null})});var H9,B9,F9,j9=p(()=>{"use strict";"use client";H9=l(D(),1);nS();B9=l(k(),1),F9=H9.forwardRef(function(t,n){return(0,B9.jsx)(Rb,{...t,ref:n,direction:"down"})})});var z9,U9,W9,$9=p(()=>{"use strict";"use client";z9=l(D(),1);nS();U9=l(k(),1),W9=z9.forwardRef(function(t,n){return(0,U9.jsx)(Rb,{...t,ref:n,direction:"up"})})});function G9(){let e=kb.useContext(oS);if(e===void 0)throw new Error(tt(56));return e}var kb,oS,rS=p(()=>{"use strict";"use client";on();kb=l(D(),1),oS=kb.createContext(void 0)});var ad,q9,Y9,K9=p(()=>{"use strict";"use client";ad=l(D(),1);rS();qe();q9=l(k(),1),Y9=ad.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=ad.useState(),c=ad.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),f=de("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,q9.jsx)(oS.Provider,{value:c,children:f})})});var X9,Z9,J9=p(()=>{"use strict";"use client";X9=l(D(),1);Ve();mo();rS();qe();Z9=X9.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=G9(),c=Rt(s);return q(()=>(d(c),()=>{d(u=>u===c?void 0:u)}),[c,d]),de("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var Q9,eO=p(()=>{"use strict";"use client";FM();Q9=BM});var nt={};At(nt,{Arrow:()=>L9,Backdrop:()=>u9,Group:()=>Y9,GroupLabel:()=>Z9,Icon:()=>i9,Item:()=>C9,ItemIndicator:()=>I9,ItemText:()=>M9,Label:()=>K8,List:()=>S9,Popup:()=>w9,Portal:()=>c9,Positioner:()=>m9,Root:()=>G8,ScrollDownArrow:()=>F9,ScrollUpArrow:()=>W9,Separator:()=>Q9,Trigger:()=>Q8,Value:()=>n9});var tO=p(()=>{"use strict";q8();X8();e9();o9();s9();d9();f9();g9();v9();R9();E9();N9();A9();D9();j9();$9();K9();J9();eO()});var nO=p(()=>{"use strict"});var MIe,oO=p(()=>{"use strict";ge();MIe=ze.popupOpen});var OIe,LIe,DIe,VIe,rO=p(()=>{"use strict";ge();OIe=H.open,LIe=H.closed,DIe=H.startingStyle,VIe=H.endingStyle});var BIe,FIe,jIe,zIe,UIe,iO=p(()=>{"use strict";ge();BIe=H.open,FIe=H.closed,jIe=H.anchorHidden,zIe=H.side,UIe=H.align});var $Ie,GIe,qIe,YIe,KIe,XIe,sO=p(()=>{"use strict";ge();$Ie=H.open,GIe=H.closed,qIe=H.startingStyle,YIe=H.endingStyle,KIe=H.side,XIe=H.align});var aO=p(()=>{"use strict"});var JIe,QIe,lO=p(()=>{"use strict";Xt();JIe=je.startingStyle,QIe=je.endingStyle});var t4e,n4e,o4e,r4e,cO=p(()=>{"use strict";ge();t4e=H.open,n4e=H.closed,o4e=H.side,r4e=H.align});var s4e,a4e,l4e,dO=p(()=>{"use strict";ge();s4e=H.startingStyle,a4e=H.endingStyle,l4e=H.side});var d4e,p4e,u4e,pO=p(()=>{"use strict";ge();d4e=H.startingStyle,p4e=H.endingStyle,u4e=H.side});var Hn=p(()=>{"use strict";tO();Z_();nO();oO();rO();eS();iO();sO();aO();lO();cO();dO();pO();aa()});var uO=p(()=>{"use strict";aa()});var fO=p(()=>{"use strict"});var mO=p(()=>{"use strict"});var gO=p(()=>{"use strict"});var hO=p(()=>{"use strict"});var bO=p(()=>{"use strict"});var xO=p(()=>{"use strict"});var yO=p(()=>{"use strict"});var wO=p(()=>{"use strict";mO();gO();hO();bO();xO();fO();yO()});function vO(){let e=Cb.useContext(iS);if(e===void 0)throw new Error(tt(63));return e}var Cb,iS,sS=p(()=>{"use strict";"use client";on();Cb=l(D(),1),iS=Cb.createContext(void 0)});var _O,SO,aS=p(()=>{"use strict";_O="data-checked",SO="data-unchecked"});var Eb,lS=p(()=>{"use strict";Lo();aS();Eb={...en,checked(e){return e?{[_O]:""}:{[SO]:""}}}});var kl,Ru,kO,CO=p(()=>{"use strict";"use client";kl=l(D(),1);Xm();Ja();Ve();yg();Ot();qe();mo();Op();sS();lS();s1();Xn();Dh();mu();ls();ar();iA();gu();Tt();Pt();Gc();Ru=l(k(),1),kO=kl.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:f,nativeButton:u=!1,onCheckedChange:g,readOnly:m=!1,required:h=!1,disabled:w=!1,render:b,uncheckedValue:x,value:y,style:_,...v}=t,{clearErrors:S}=Dn(),{state:C,setTouched:E,setDirty:T,validityData:I,setFilled:A,validationMode:R,disabled:L,name:M,validation:O}=Ct(),{labelId:P}=Ft(),N=L||w,j=M??f,B=kl.useRef(null),V=po(B,c,O.inputRef),F=kl.useRef(null),G=Yc(N,F),W=Rt(),Y=sa({id:d}),z=u?void 0:Y,[U,K]=tl({controlled:o,default:!!i,name:"Switch",state:"checked"});ia(F,W,U,void 0,!N,f),q(()=>{A(U)},[U,A]),hi(U,()=>{S(j),T(U!==I.initialValue),O.change(U)});let{getButtonProps:J,buttonRef:he}=No({disabled:N,native:u}),re=rA(s,P,B,!u,z,v["aria-label"]),ye={id:u?Y:W,role:"switch","aria-checked":U,"aria-readonly":m||void 0,"aria-required":h||void 0,"aria-labelledby":re,onFocus(){G(!0)},onBlur(){let ne=B.current;!ne||N||(E(!0),G(!1),R==="onBlur"&&O.commit(ne.checked))},onClick(ne){if(m||N)return;ne.preventDefault();let be=B.current;be&&Sc(be,ne)}},Te={...O.getValidationProps(N),checked:U,disabled:N,form:a,id:z,name:j,required:h,style:j?xg:Tc,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ne){if(ne.nativeEvent.defaultPrevented)return;if(m){ne.preventDefault();return}let be=ne.currentTarget.checked,le=me(ie.none,ne.nativeEvent);g?.(be,le),!le.isCanceled&&K(be)},onClick(ne){ne.stopPropagation()},onFocus(){F.current?.focus()},...y!==void 0?{value:y}:Je},ce=kl.useMemo(()=>({...C,checked:U,disabled:N,readOnly:m,required:h}),[C,U,N,m,h]),we=de("span",t,{state:ce,ref:[n,F,he],props:[ye,v,J,ne=>O.getValidationProps(N,ne)],stateAttributesMapping:Eb});return(0,Ru.jsxs)(iS.Provider,{value:ce,children:[we,!U&&j&&x!==void 0&&(0,Ru.jsx)("input",{type:"hidden",form:a,name:j,value:x,disabled:N}),(0,Ru.jsx)("input",{...Te,suppressHydrationWarning:!0})]})})});var EO,TO,PO=p(()=>{"use strict";"use client";EO=l(D(),1);sS();qe();lS();TO=EO.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=vO();return de("span",t,{state:a,ref:n,stateAttributesMapping:Eb,props:s})})});var ku={};At(ku,{Root:()=>kO,Thumb:()=>TO});var IO=p(()=>{"use strict";CO();PO()});var NO=p(()=>{"use strict"});var cS=p(()=>{"use strict";IO();aS();NO()});var MO=p(()=>{"use strict"});var AO=p(()=>{"use strict"});var X4e,Z4e,OO=p(()=>{"use strict";Xt();X4e=je.startingStyle,Z4e=je.endingStyle});var LO=p(()=>{"use strict"});var DO=p(()=>{"use strict"});var VO=p(()=>{"use strict"});var HO=p(()=>{"use strict"});var BO=p(()=>{"use strict";LO();MO();DO();AO();VO();OO();HO()});var FO=p(()=>{"use strict"});var jO=p(()=>{"use strict"});var eNe,tNe,zO=p(()=>{"use strict";Xt();eNe=je.startingStyle,tNe=je.endingStyle});var UO=p(()=>{"use strict"});var WO=p(()=>{"use strict"});var $O=p(()=>{"use strict"});var GO=p(()=>{"use strict"});var qO=p(()=>{"use strict"});var YO=p(()=>{"use strict"});var KO=p(()=>{"use strict"});var XO=p(()=>{"use strict"});var oNe,rNe,iNe,ZO=p(()=>{"use strict";ge();oNe=H.anchorHidden,rNe=H.side,iNe=H.align});var aNe,lNe,JO=p(()=>{"use strict";ge();aNe=H.side,lNe=H.align});var QO=p(()=>{"use strict";UO();FO();WO();jO();zO();$O();GO();qO();YO();KO();XO();ZO();JO()});var eL=p(()=>{"use strict"});var tL=p(()=>{"use strict";eL()});var nL=p(()=>{"use strict"});var oL=p(()=>{"use strict";nL()});var rL=p(()=>{"use strict"});var iL=p(()=>{"use strict"});var sL=p(()=>{"use strict"});var aL=p(()=>{"use strict"});var lL=p(()=>{"use strict"});var cL=p(()=>{"use strict"});var dL=p(()=>{"use strict"});var pL=p(()=>{"use strict";rL();iL();sL();aL();lL();cL();dL()});function ur(e){let t=Tb.useContext(dS);if(t===void 0&&!e)throw new Error(tt(72));return t}var Tb,dS,pa=p(()=>{"use strict";"use client";on();Tb=l(D(),1),dS=Tb.createContext(void 0)});function mL(){let e=new fi,t=new Uc(Object.freeze(gL(void 0,e)),Object.freeze(hL(e)),fL);return Object.assign(t,{setOpen:Ze,cancelPendingOpen:Ze})}function gL(e,t,n,o=!1){return{...Xg(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function hL(e){return{popupRef:uL.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var uL,fL,Pb,pS=p(()=>{"use strict";uL=l(D(),1);Hc();Ot();Tt();Pt();T0();sr();fL={...Zg,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Pb=class extends ir{constructor(t,n,o){let r=new fi;super(gL(t,r,n,o),hL(r),fL)}setOpen=(t,n)=>{BI(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,me(ie.triggerPress,t))}}});function Qne({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=gl(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=z1(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=ld.useMemo(()=>bt(i.reference,r.reference),[i.reference,r.reference]);return jg(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Je}),null}var ld,Cu,bL,xL=p(()=>{"use strict";"use client";ld=l(D(),1);Vc();Ot();Ve();pa();Oo();Tt();sr();$s();pS();Pt();Cu=l(k(),1),bL=nu(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:f,triggerId:u,defaultTriggerId:g=null,children:m}=t,h=Dg((R,L)=>new Pb({open:o,openProp:r,activeTriggerId:g,triggerIdProp:u},R,L));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",u),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let w=h.useState("open"),b=!n&&w,x=h.useState("activeTriggerId"),y=h.useState("mounted"),_=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Bg(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:S}=Fg(b,h),C=h.useState("isInstantPhase"),E=h.useState("instantType"),T=h.useState("lastOpenChangeReason"),I=ld.useRef(null);q(()=>{w&&n&&h.setOpen(!1,me(ie.disabled))},[w,n,h]),q(()=>{S==="ending"&&T===ie.none||S!=="ending"&&C?(E!=="delay"&&(I.current=E),h.set("instantType","delay")):I.current!==null&&(h.set("instantType",I.current),I.current=null)},[S,C,T,E,h]),q(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),ld.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,me(ie.imperativeAction))}),[v,h]);let A=b||y||!n&&s!=="none";return(0,Cu.jsxs)(dS.Provider,{value:h,children:[f&&(0,Cu.jsx)(Vg,{handle:f,store:h}),A&&(0,Cu.jsx)(Qne,{store:h,disabled:n,trackCursorAxis:s}),typeof m=="function"?m({payload:_}):m]})})});function yL(){return Ib.useContext(uS)}var Ib,uS,fS=p(()=>{"use strict";"use client";Ib=l(D(),1),uS=Ib.createContext(void 0)});function vL(e){let t=ct(e);return Be(t)?t:null}var Nb,wL,_L,SL=p(()=>{"use strict";"use client";on();Nb=l(D(),1);kt();Vc();Mn();Xs();pa();ge();qe();sr();mo();fS();Oo();Yn();nr();Tt();Pt();th();Fp();gg();wL="data-base-ui-tooltip-trigger";_L=Wg(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:f=!0,closeDelay:u,id:g,...m}=t,h=ur(!0),b=Jg(s)??h;if(!b)throw new Error(tt(82));let x=Rt(g),y=b.useState("isTriggerActive",x),_=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),S=Nb.useRef(null),C=u??0,{registerTrigger:E,isMountedByThisTrigger:T}=Hg(x,S,b,{payload:a,closeOnClick:f,closeDelay:C}),I=yL(),{activeIdRef:A,delayRef:R,isInstantPhase:L,hasProvider:M}=P1(v,{open:_}),O=jc(v);b.useSyncedValue("isInstantPhase",L);let P=b.useState("disabled"),N=d??P,j=ft(N),B=b.useState("trackCursorAxis"),V=b.useState("disableHoverablePopup"),F=Nb.useRef(!1),G=xt(),W=Nb.useRef(void 0);function Y(){return M&&A.current!=null?0:c??I??600}function z(ce){let we=S.current;if(!we||!ce)return!1;let ne=Mr(ce,`[${wL}]`);return ne!==null&&ne!==we&&fe(we,ne)}function U(ce){let we=z(ce);return F.current=we,we&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,G.clear()),we}let K=p0(v,{enabled:!N,mouseOnly:!0,move:!1,handleClose:!V&&B!=="both"?g0():null,restMs:Y,delay(){return u==null&&M?{close:Or(R.current,"close")}:{close:C}},triggerElementRef:S,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!F.current}}),J=a0(v,{enabled:!N}).reference,he=ce=>{let we=F.current,ne=vL(ce),be=U(ne),le=S.current,Pe=le&&ne&&fe(le,ne);if(be&&b.select("open")&&b.select("lastOpenChangeReason")===ie.triggerHover){b.setOpen(!1,me(ie.triggerHover,ce));return}if(we&&!be&&Pe&&!j.current&&!b.select("open")&&le&&Mo(W.current)){let at=()=>{!F.current&&!j.current&&!b.select("open")&&b.setOpen(!0,me(ie.triggerHover,ce,le))},pe=Y();pe===0?(G.clear(),at()):G.start(pe,at)}},re=b.useState("appliedTriggerProps",T||B!=="none");return de("button",t,{state:{open:_},ref:[n,E,S],props:[K,J,re,{onMouseOver(ce){he(ce.nativeEvent)},onFocus(ce){z(vL(ce.nativeEvent))&&ce.preventBaseUIHandler()},onMouseLeave(){F.current=!1,G.clear(),W.current=void 0},onPointerEnter(ce){W.current=ce.pointerType},onPointerDown(ce){W.current=ce.pointerType,b.set("closeOnClick",f),f&&!b.select("open")&&b.cancelPendingOpen(ce.nativeEvent)},onClick(ce){f&&!b.select("open")&&b.cancelPendingOpen(ce.nativeEvent)},id:x,[Hp]:N?"":void 0,[wL]:N?void 0:""},m],stateAttributesMapping:Cc})})});function RL(){let e=Mb.useContext(mS);if(e===void 0)throw new Error(tt(70));return e}var Mb,mS,gS=p(()=>{"use strict";"use client";on();Mb=l(D(),1),mS=Mb.createContext(void 0)});var kL,hS,CL,EL=p(()=>{"use strict";"use client";kL=l(D(),1);pa();gS();a8();hS=l(k(),1),CL=kL.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return ur().useState("mounted")||o?(0,hS.jsx)(mS.Provider,{value:o,children:(0,hS.jsx)(s8,{ref:n,...r})}):null})});function cd(){let e=Ab.useContext(bS);if(e===void 0)throw new Error(tt(71));return e}var Ab,bS,Eu=p(()=>{"use strict";"use client";on();Ab=l(D(),1),bS=Ab.createContext(void 0)});var Ob,TL,PL,IL=p(()=>{"use strict";"use client";Ob=l(D(),1);pa();Eu();o_();gS();ul();r_();TL=l(k(),1),PL=Ob.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:f=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:m=5,sticky:h=!1,disableAnchorTracking:w=!1,collisionAvoidance:b=yI,style:x,...y}=t,_=ur(),v=RL(),S=_.useState("open"),C=_.useState("mounted"),E=_.useState("trackCursorAxis"),T=_.useState("disableHoverablePopup"),I=_.useState("floatingRootContext"),A=_.useState("instantType"),R=_.useState("transitionStatus"),L=_.useState("adaptiveOrigin"),M=Fh({anchor:i,positionMethod:s,floatingRootContext:I,mounted:C,side:a,sideOffset:c,align:d,alignOffset:f,collisionBoundary:u,collisionPadding:g,sticky:h,arrowPadding:m,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:L}),O=Ob.useMemo(()=>({open:S,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:E!=="none"?"tracking-cursor":A}),[S,M.side,M.align,M.anchorHidden,E,A]),P=zh(t,O,{styles:M.positionerStyles,transitionStatus:R,props:y,refs:[n,_.useStateSetter("positionerElement")],hidden:!C,inert:!S||E==="both"||T});return(0,TL.jsx)(bS.Provider,{value:M,children:P})})});var NL,ML,AL=p(()=>{"use strict";"use client";NL=l(D(),1);pa();Eu();ge();qs();qe();jh();Oo();sr();ML=NL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=ur(),{side:d,align:c}=cd(),f=a.useState("open"),u=a.useState("instantType"),g=a.useState("transitionStatus"),m=a.useState("popupProps"),h=a.useState("floatingRootContext"),w=a.useState("disabled"),b=a.useState("closeDelay");uo({open:f,ref:a.context.popupRef,onComplete(){f&&a.context.onOpenChangeComplete?.(!0)}}),d0(h,{enabled:!w,closeDelay:b});let x=a.useStateSetter("popupElement");return de("div",t,{state:{open:f,side:d,align:c,instant:u,transitionStatus:g},ref:[n,a.context.popupRef,x],props:[Lc,m,Xc(g),s],stateAttributesMapping:Ec})})});var OL,LL,DL=p(()=>{"use strict";"use client";OL=l(D(),1);Eu();ge();qe();pa();LL=OL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=ur(),{arrowRef:d,side:c,align:f,arrowUncentered:u,arrowStyles:g}=cd(),m=a.useState("open"),h=a.useState("instantType");return de("div",t,{state:{open:m,side:c,align:f,uncentered:u,instant:h},ref:[n,d],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Ar})})});var VL,xS,HL,BL=p(()=>{"use strict";"use client";VL=l(D(),1);Oo();fS();xS=l(k(),1),HL=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=VL.useMemo(()=>({open:n,close:o}),[n,o]);return(0,xS.jsx)(uS.Provider,{value:n,children:(0,xS.jsx)(T1,{delay:i,timeoutMs:r,children:t.children})})}});var FL,jL,zL=p(()=>{"use strict";"use client";FL=l(D(),1);pa();Eu();qe();YA();jL=FL.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=ur(),c=cd(),f=d.useState("instantType"),{children:u,state:g}=qA({store:d,side:c.side,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:f};return de("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:GA})})});function UL(){return new Tu}var Tu,WL=p(()=>{"use strict";pS();Og();Tu=class extends Oc{constructor(){super(mL(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var zt={};At(zt,{Arrow:()=>LL,Handle:()=>Tu,Popup:()=>ML,Portal:()=>CL,Positioner:()=>PL,Provider:()=>HL,Root:()=>bL,Trigger:()=>_L,Viewport:()=>jL,createHandle:()=>UL});var $L=p(()=>{"use strict";xL();SL();EL();IL();AL();DL();BL();zL();WL()});var GL=p(()=>{"use strict"});var XMe,ZMe,JMe,QMe,eAe,qL=p(()=>{"use strict";ge();XMe=H.open,ZMe=H.closed,JMe=H.anchorHidden,QMe=H.side,eAe=H.align});var nAe,oAe,rAe,iAe,sAe,aAe,YL=p(()=>{"use strict";ge();nAe=H.open,oAe=H.closed,rAe=H.startingStyle,iAe=H.endingStyle,sAe=H.side,aAe=H.align});var cAe,dAe,pAe,uAe,KL=p(()=>{"use strict";ge();cAe=H.open,dAe=H.closed,pAe=H.side,uAe=H.align});var XL=p(()=>{"use strict"});var ZL=p(()=>{"use strict"});var Hr=p(()=>{"use strict";$L();gg();GL();qL();YL();KL();XL();ZL()});function Bn(e){return de(e.defaultTagName??"div",e,e)}var JL=p(()=>{"use strict";qe()});var QL=p(()=>{"use strict";JL()});var xi=p(()=>{"use strict";SP();YN();JM();KT();u_();lA();fA();bA();CA();g6();x6();la();eb();N6();cr();s7();a7();db();u6();y7();$s();v7();A7();z7();G7();o8();b8();R8();I8();q_();U8();Hn();uO();wO();cS();BO();QO();tL();oL();pL();Hr();QL();});var Ho=ut((a6e,eD)=>{"use strict";eD.exports=window.wp.compose});function wS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aoe(document)),e.__wpStyleRuntime}function soe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${yS}]`))if(n.getAttribute(yS)===t)return!0;return!1}function tD(e,t,n){if(!e.head)return;let o=wS(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(soe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yS,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function aoe(e){let t=wS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tD(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function loe(e,t){let n=wS();n.styles.set(e,t);for(let o of n.documents.keys())tD(o,e,t)}var yS,vS,nD=p(()=>{"use strict";yS="data-wp-hash";typeof process>"u",loe("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");vS={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var oD,_S,SS,rD=p(()=>{"use strict";Re();oD=l(Se(),1);nD();_S=l(k(),1),SS=(0,oD.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,_S.jsx)("svg",{className:X(vS.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,_S.jsx)("path",{className:vS.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var RS=p(()=>{"use strict";rD()});function CS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&doe(document)),e.__wpStyleRuntime}function coe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${kS}]`))if(n.getAttribute(kS)===t)return!0;return!1}function iD(e,t,n){if(!e.head)return;let o=CS(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(coe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(kS,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function doe(e){let t=CS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)iD(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function poe(e,t){let n=CS();n.styles.set(e,t);for(let o of n.documents.keys())iD(o,e,t)}var kS,xo,Lb=p(()=>{"use strict";kS="data-wp-hash";typeof process>"u",poe("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');xo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function TS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&foe(document)),e.__wpStyleRuntime}function uoe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ES}]`))if(n.getAttribute(ES)===t)return!0;return!1}function sD(e,t,n){if(!e.head)return;let o=TS(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uoe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ES,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function foe(e){let t=TS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sD(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function moe(e,t){let n=TS();n.styles.set(e,t);for(let o of n.documents.keys())sD(o,e,t)}var ES,ua,Pu=p(()=>{"use strict";ES="data-wp-hash";typeof process>"u",moe("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ua={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as goe}from"@wordpress/a11y";var Db,aD,Vb,lD,cD=p(()=>{"use strict";u_();Re();Db=l(Se(),1),aD=l(ke(),1);RS();Lb();Ji();Pu();ri();Vb=l(k(),1),lD=(0,Db.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,aD.__)("Loading"),children:c,...f},u){let g=X(rn.button,An["box-sizing"],ua["outset-ring--focus-except-active"],n!=="unstyled"&&xo.button,xo[`is-${t}`],xo[`is-${n}`],xo[`is-${o}`],a&&xo["is-loading"],r);return(0,Db.useEffect)(()=>{a&&d&&goe(d)},[a,d]),(0,Vb.jsxs)(p_,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??a,...f,children:[c,a&&n!=="unstyled"&&(0,Vb.jsx)(SS,{className:xo.spinner})]})})});var te=ut((k6e,dD)=>{"use strict";dD.exports=window.wp.primitives});var pD,uD,fD,it,mD=p(()=>{"use strict";pD=l(Se(),1),uD=l(te(),1),fD=l(k(),1),it=(0,pD.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,fD.jsx)(uD.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var fa=p(()=>{"use strict";mD()});var gD,hD,Iu,PS=p(()=>{"use strict";Re();gD=l(Se(),1);fa();Lb();hD=l(k(),1),Iu=(0,gD.forwardRef)(function({className:t,icon:n,...o},r){return(0,hD.jsx)(it,{ref:r,icon:n,className:X(xo.icon,t),size:24,...o})})});var Fn,IS=p(()=>{"use strict";cD();PS();Iu.displayName="Button.Icon";Fn=Object.assign(lD,{Icon:Iu})});var Hb,NS,MS,bD=p(()=>{"use strict";Hb=l(te(),1),NS=l(k(),1),MS=(0,NS.jsx)(Hb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NS.jsx)(Hb.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Bb,AS,OS,xD=p(()=>{"use strict";Bb=l(te(),1),AS=l(k(),1),OS=(0,AS.jsx)(Bb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AS.jsx)(Bb.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var Fb,LS,DS,yD=p(()=>{"use strict";Fb=l(te(),1),LS=l(k(),1),DS=(0,LS.jsx)(Fb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LS.jsx)(Fb.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var jb,VS,Nu,wD=p(()=>{"use strict";jb=l(te(),1),VS=l(k(),1),Nu=(0,VS.jsx)(jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VS.jsx)(jb.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var zb,HS,yi,vD=p(()=>{"use strict";zb=l(te(),1),HS=l(k(),1),yi=(0,HS.jsx)(zb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HS.jsx)(zb.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Ub,BS,wi,_D=p(()=>{"use strict";Ub=l(te(),1),BS=l(k(),1),wi=(0,BS.jsx)(Ub.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BS.jsx)(Ub.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Wb,FS,jS,SD=p(()=>{"use strict";Wb=l(te(),1),FS=l(k(),1),jS=(0,FS.jsx)(Wb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FS.jsx)(Wb.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var $b,zS,fr,RD=p(()=>{"use strict";$b=l(te(),1),zS=l(k(),1),fr=(0,zS.jsx)($b.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zS.jsx)($b.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Gb,US,WS,kD=p(()=>{"use strict";Gb=l(te(),1),US=l(k(),1),WS=(0,US.jsx)(Gb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,US.jsx)(Gb.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Mu,Au,Ou,CD=p(()=>{"use strict";Mu=l(te(),1),Au=l(k(),1),Ou=(0,Au.jsxs)(Mu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Au.jsx)(Mu.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Au.jsx)(Mu.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var qb,$S,GS,ED=p(()=>{"use strict";qb=l(te(),1),$S=l(k(),1),GS=(0,$S.jsx)(qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$S.jsx)(qb.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var Yb,qS,ma,TD=p(()=>{"use strict";Yb=l(te(),1),qS=l(k(),1),ma=(0,qS.jsx)(Yb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qS.jsx)(Yb.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Kb,YS,KS,PD=p(()=>{"use strict";Kb=l(te(),1),YS=l(k(),1),KS=(0,YS.jsx)(Kb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YS.jsx)(Kb.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Lu,Du,XS,ID=p(()=>{"use strict";Lu=l(te(),1),Du=l(k(),1),XS=(0,Du.jsxs)(Lu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Du.jsx)(Lu.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Du.jsx)(Lu.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Cl,El,Xb,ND=p(()=>{"use strict";Cl=l(te(),1),El=l(k(),1),Xb=(0,El.jsxs)(Cl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,El.jsx)(Cl.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,El.jsx)(Cl.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,El.jsx)(Cl.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,El.jsx)(Cl.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var Zb,ZS,JS,MD=p(()=>{"use strict";Zb=l(te(),1),ZS=l(k(),1),JS=(0,ZS.jsx)(Zb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZS.jsx)(Zb.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var Jb,QS,ga,AD=p(()=>{"use strict";Jb=l(te(),1),QS=l(k(),1),ga=(0,QS.jsx)(Jb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QS.jsx)(Jb.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var Qb,eR,Vu,OD=p(()=>{"use strict";Qb=l(te(),1),eR=l(k(),1),Vu=(0,eR.jsx)(Qb.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eR.jsx)(Qb.Path,{d:"M7 12L10 15L17 8"})})});var ex,tR,nR,LD=p(()=>{"use strict";ex=l(te(),1),tR=l(k(),1),nR=(0,tR.jsx)(ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tR.jsx)(ex.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var tx,oR,Bo,DD=p(()=>{"use strict";tx=l(te(),1),oR=l(k(),1),Bo=(0,oR.jsx)(tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oR.jsx)(tx.Path,{d:"M7 11L12 15L17 11"})})});var nx,rR,iR,VD=p(()=>{"use strict";nx=l(te(),1),rR=l(k(),1),iR=(0,rR.jsx)(nx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rR.jsx)(nx.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var ox,sR,Tl,HD=p(()=>{"use strict";ox=l(te(),1),sR=l(k(),1),Tl=(0,sR.jsx)(ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sR.jsx)(ox.Path,{d:"M14 6.5L9 12L14 17.5"})})});var rx,aR,lR,BD=p(()=>{"use strict";rx=l(te(),1),aR=l(k(),1),lR=(0,aR.jsx)(rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,aR.jsx)(rx.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var ix,cR,Hu,FD=p(()=>{"use strict";ix=l(te(),1),cR=l(k(),1),Hu=(0,cR.jsx)(ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cR.jsx)(ix.Path,{d:"M10 6.5L15 12L10 17.5"})})});var sx,dR,Pl,jD=p(()=>{"use strict";sx=l(te(),1),dR=l(k(),1),Pl=(0,dR.jsx)(sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dR.jsx)(sx.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var ax,pR,uR,zD=p(()=>{"use strict";ax=l(te(),1),pR=l(k(),1),uR=(0,pR.jsx)(ax.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pR.jsx)(ax.Path,{d:"M5 19L19 5M19 19L5 5"})})});var lx,fR,mR,UD=p(()=>{"use strict";lx=l(te(),1),fR=l(k(),1),mR=(0,fR.jsx)(lx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fR.jsx)(lx.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var cx,gR,dx,WD=p(()=>{"use strict";cx=l(te(),1),gR=l(k(),1),dx=(0,gR.jsx)(cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gR.jsx)(cx.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var dd,pd,hR,$D=p(()=>{"use strict";dd=l(te(),1),pd=l(k(),1),hR=(0,pd.jsxs)(dd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pd.jsx)(dd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,pd.jsx)(dd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,pd.jsx)(dd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var px,bR,ds,GD=p(()=>{"use strict";px=l(te(),1),bR=l(k(),1),ds=(0,bR.jsx)(px.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bR.jsx)(px.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Bu,Fu,ps,qD=p(()=>{"use strict";Bu=l(te(),1),Fu=l(k(),1),ps=(0,Fu.jsxs)(Bu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Fu.jsx)(Bu.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Fu.jsx)(Bu.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var Jn,Qn,xR,YD=p(()=>{"use strict";Jn=l(te(),1),Qn=l(k(),1),xR=(0,Qn.jsxs)(Jn.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qn.jsx)(Jn.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,Qn.jsx)(Jn.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var ux,yR,wR,KD=p(()=>{"use strict";ux=l(te(),1),yR=l(k(),1),wR=(0,yR.jsx)(ux.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(ux.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var fx,vR,mx,XD=p(()=>{"use strict";fx=l(te(),1),vR=l(k(),1),mx=(0,vR.jsx)(fx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(fx.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var gx,_R,SR,ZD=p(()=>{"use strict";gx=l(te(),1),_R=l(k(),1),SR=(0,_R.jsx)(gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(gx.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var hx,RR,ha,JD=p(()=>{"use strict";hx=l(te(),1),RR=l(k(),1),ha=(0,RR.jsx)(hx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RR.jsx)(hx.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var ju,zu,bx,QD=p(()=>{"use strict";ju=l(te(),1),zu=l(k(),1),bx=(0,zu.jsxs)(ju.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zu.jsx)(ju.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,zu.jsx)(ju.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Uu,Wu,kR,e3=p(()=>{"use strict";Uu=l(te(),1),Wu=l(k(),1),kR=(0,Wu.jsxs)(Uu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Wu.jsx)(Uu.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Wu.jsx)(Uu.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var $u,Gu,CR,t3=p(()=>{"use strict";$u=l(te(),1),Gu=l(k(),1),CR=(0,Gu.jsxs)($u.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gu.jsx)($u.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Gu.jsx)($u.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var xx,ER,TR,n3=p(()=>{"use strict";xx=l(te(),1),ER=l(k(),1),TR=(0,ER.jsx)(xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(xx.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var yx,PR,us,o3=p(()=>{"use strict";yx=l(te(),1),PR=l(k(),1),us=(0,PR.jsx)(yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PR.jsx)(yx.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var wx,IR,ud,r3=p(()=>{"use strict";wx=l(te(),1),IR=l(k(),1),ud=(0,IR.jsx)(wx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IR.jsx)(wx.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var qu,Yu,NR,i3=p(()=>{"use strict";qu=l(te(),1),Yu=l(k(),1),NR=(0,Yu.jsxs)(qu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yu.jsx)(qu.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Yu.jsx)(qu.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Ku,Xu,Zu,s3=p(()=>{"use strict";Ku=l(te(),1),Xu=l(k(),1),Zu=(0,Xu.jsxs)(Ku.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xu.jsx)(Ku.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Xu.jsx)(Ku.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var vx,MR,vi,a3=p(()=>{"use strict";vx=l(te(),1),MR=l(k(),1),vi=(0,MR.jsx)(vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(vx.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var _x,AR,fs,l3=p(()=>{"use strict";_x=l(te(),1),AR=l(k(),1),fs=(0,AR.jsx)(_x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(_x.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Sx,OR,LR,c3=p(()=>{"use strict";Sx=l(te(),1),OR=l(k(),1),LR=(0,OR.jsx)(Sx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(Sx.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Rx,DR,VR,d3=p(()=>{"use strict";Rx=l(te(),1),DR=l(k(),1),VR=(0,DR.jsx)(Rx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(Rx.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var kx,HR,BR,p3=p(()=>{"use strict";kx=l(te(),1),HR=l(k(),1),BR=(0,HR.jsx)(kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(kx.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Cx,FR,jR,u3=p(()=>{"use strict";Cx=l(te(),1),FR=l(k(),1),jR=(0,FR.jsx)(Cx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FR.jsx)(Cx.Path,{d:"M5 12H19"})})});var Ex,zR,Ju,f3=p(()=>{"use strict";Ex=l(te(),1),zR=l(k(),1),Ju=(0,zR.jsx)(Ex.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(Ex.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Tx,UR,Px,m3=p(()=>{"use strict";Tx=l(te(),1),UR=l(k(),1),Px=(0,UR.jsx)(Tx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(Tx.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ix,WR,$R,g3=p(()=>{"use strict";Ix=l(te(),1),WR=l(k(),1),$R=(0,WR.jsx)(Ix.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(Ix.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Qu,ef,Nx,h3=p(()=>{"use strict";Qu=l(te(),1),ef=l(k(),1),Nx=(0,ef.jsxs)(Qu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ef.jsx)(Qu.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,ef.jsx)(Qu.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Mx,GR,qR,b3=p(()=>{"use strict";Mx=l(te(),1),GR=l(k(),1),qR=(0,GR.jsx)(Mx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(Mx.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Ax,YR,KR,x3=p(()=>{"use strict";Ax=l(te(),1),YR=l(k(),1),KR=(0,YR.jsx)(Ax.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(Ax.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var ms,gs,XR,y3=p(()=>{"use strict";ms=l(te(),1),gs=l(k(),1),XR=(0,gs.jsxs)(ms.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gs.jsx)(ms.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,gs.jsx)(ms.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,gs.jsx)(ms.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,gs.jsx)(ms.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,gs.jsx)(ms.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,gs.jsx)(ms.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var Ox,ZR,Lx,w3=p(()=>{"use strict";Ox=l(te(),1),ZR=l(k(),1),Lx=(0,ZR.jsx)(Ox.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(Ox.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var tf,nf,Dx,v3=p(()=>{"use strict";tf=l(te(),1),nf=l(k(),1),Dx=(0,nf.jsxs)(tf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,nf.jsx)(tf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,nf.jsx)(tf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Vx,JR,ba,_3=p(()=>{"use strict";Vx=l(te(),1),JR=l(k(),1),ba=(0,JR.jsx)(Vx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(Vx.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var of,rf,sf,S3=p(()=>{"use strict";of=l(te(),1),rf=l(k(),1),sf=(0,rf.jsxs)(of.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rf.jsx)(of.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,rf.jsx)(of.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var af,lf,Hx,R3=p(()=>{"use strict";af=l(te(),1),lf=l(k(),1),Hx=(0,lf.jsxs)(af.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lf.jsx)(af.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,lf.jsx)(af.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var cf,df,fd,k3=p(()=>{"use strict";cf=l(te(),1),df=l(k(),1),fd=(0,df.jsxs)(cf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,df.jsx)(cf.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,df.jsx)(cf.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Bx,QR,xa,C3=p(()=>{"use strict";Bx=l(te(),1),QR=l(k(),1),xa=(0,QR.jsx)(Bx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(Bx.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Fx,ek,tk,E3=p(()=>{"use strict";Fx=l(te(),1),ek=l(k(),1),tk=(0,ek.jsx)(Fx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ek.jsx)(Fx.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var jx,nk,md,T3=p(()=>{"use strict";jx=l(te(),1),nk=l(k(),1),md=(0,nk.jsx)(jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nk.jsx)(jx.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var zx,ok,gd,P3=p(()=>{"use strict";zx=l(te(),1),ok=l(k(),1),gd=(0,ok.jsx)(zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ok.jsx)(zx.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var pf,uf,rk,I3=p(()=>{"use strict";pf=l(te(),1),uf=l(k(),1),rk=(0,uf.jsxs)(pf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uf.jsx)(pf.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,uf.jsx)(pf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Ux,ik,Il,N3=p(()=>{"use strict";Ux=l(te(),1),ik=l(k(),1),Il=(0,ik.jsx)(Ux.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ik.jsx)(Ux.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Wx,sk,$x,M3=p(()=>{"use strict";Wx=l(te(),1),sk=l(k(),1),$x=(0,sk.jsx)(Wx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sk.jsx)(Wx.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var Gx,ak,hd,A3=p(()=>{"use strict";Gx=l(te(),1),ak=l(k(),1),hd=(0,ak.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ak.jsx)(Gx.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var qx,lk,Yx,O3=p(()=>{"use strict";qx=l(te(),1),lk=l(k(),1),Yx=(0,lk.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lk.jsx)(qx.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Kx,ck,dk,L3=p(()=>{"use strict";Kx=l(te(),1),ck=l(k(),1),dk=(0,ck.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ck.jsx)(Kx.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var Xx,pk,Nl,D3=p(()=>{"use strict";Xx=l(te(),1),pk=l(k(),1),Nl=(0,pk.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pk.jsx)(Xx.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var bd,ff,uk,V3=p(()=>{"use strict";bd=l(te(),1),ff=l(k(),1),uk=(0,ff.jsxs)(bd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ff.jsx)(bd.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,ff.jsx)(bd.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var Zx,fk,Fo,H3=p(()=>{"use strict";Zx=l(te(),1),fk=l(k(),1),Fo=(0,fk.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fk.jsx)(Zx.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Jx,mk,gk,B3=p(()=>{"use strict";Jx=l(te(),1),mk=l(k(),1),gk=(0,mk.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mk.jsx)(Jx.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var Qx,hk,xd,F3=p(()=>{"use strict";Qx=l(te(),1),hk=l(k(),1),xd=(0,hk.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hk.jsx)(Qx.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var ey,bk,xk,j3=p(()=>{"use strict";ey=l(te(),1),bk=l(k(),1),xk=(0,bk.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bk.jsx)(ey.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var ty,yk,yd,z3=p(()=>{"use strict";ty=l(te(),1),yk=l(k(),1),yd=(0,yk.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yk.jsx)(ty.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var ny,wk,vk,U3=p(()=>{"use strict";ny=l(te(),1),wk=l(k(),1),vk=(0,wk.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wk.jsx)(ny.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var oy,_k,Ml,W3=p(()=>{"use strict";oy=l(te(),1),_k=l(k(),1),Ml=(0,_k.jsx)(oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_k.jsx)(oy.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var mf,gf,wd,$3=p(()=>{"use strict";mf=l(te(),1),gf=l(k(),1),wd=(0,gf.jsxs)(mf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gf.jsx)(mf.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,gf.jsx)(mf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var hf,bf,ry,G3=p(()=>{"use strict";hf=l(te(),1),bf=l(k(),1),ry=(0,bf.jsxs)(hf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bf.jsx)(hf.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,bf.jsx)(hf.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var iy,Sk,xf,q3=p(()=>{"use strict";iy=l(te(),1),Sk=l(k(),1),xf=(0,Sk.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Sk.jsx)(iy.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var yf,wf,Rk,Y3=p(()=>{"use strict";yf=l(te(),1),wf=l(k(),1),Rk=(0,wf.jsxs)(yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wf.jsx)(yf.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,wf.jsx)(yf.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var vf,_f,sy,K3=p(()=>{"use strict";vf=l(te(),1),_f=l(k(),1),sy=(0,_f.jsxs)(vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_f.jsx)(vf.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,_f.jsx)(vf.Path,{d:"M15 15L11.75 12.25V8"})]})});var ay,kk,ya,X3=p(()=>{"use strict";ay=l(te(),1),kk=l(k(),1),ya=(0,kk.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kk.jsx)(ay.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var ly,Ck,Al,Z3=p(()=>{"use strict";ly=l(te(),1),Ck=l(k(),1),Al=(0,Ck.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ck.jsx)(ly.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var Sf,Rf,Ek,J3=p(()=>{"use strict";Sf=l(te(),1),Rf=l(k(),1),Ek=(0,Rf.jsxs)(Sf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Rf.jsx)(Sf.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Rf.jsx)(Sf.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var cy,Tk,Pk,Q3=p(()=>{"use strict";cy=l(te(),1),Tk=l(k(),1),Pk=(0,Tk.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Tk.jsx)(cy.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var dy,Ik,Nk,eV=p(()=>{"use strict";dy=l(te(),1),Ik=l(k(),1),Nk=(0,Ik.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ik.jsx)(dy.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var vd,_d,Sd,tV=p(()=>{"use strict";vd=l(te(),1),_d=l(k(),1),Sd=(0,_d.jsxs)(vd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_d.jsx)(vd.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,_d.jsx)(vd.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,_d.jsx)(vd.Path,{d:"M5 19.25H12"})]})});var py,Mk,kf,nV=p(()=>{"use strict";py=l(te(),1),Mk=l(k(),1),kf=(0,Mk.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Mk.jsx)(py.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var oV=p(()=>{"use strict";bD();xD();yD();wD();vD();_D();SD();RD();kD();CD();ED();TD();PD();ID();ND();MD();AD();OD();LD();DD();VD();HD();BD();FD();jD();zD();UD();WD();$D();GD();qD();YD();KD();XD();ZD();JD();QD();e3();t3();n3();o3();r3();i3();s3();a3();l3();c3();d3();p3();u3();f3();m3();g3();h3();b3();x3();y3();w3();v3();_3();S3();R3();k3();C3();E3();T3();P3();I3();N3();M3();A3();O3();L3();D3();V3();H3();B3();F3();j3();z3();U3();W3();$3();G3();q3();Y3();K3();X3();Z3();J3();Q3();eV();tV();nV()});var Ge=p(()=>{"use strict";oV()});function Ok(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&boe(document)),e.__wpStyleRuntime}function hoe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ak}]`))if(n.getAttribute(Ak)===t)return!0;return!1}function rV(e,t,n){if(!e.head)return;let o=Ok(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hoe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ak,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function boe(e){let t=Ok();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xoe(e,t){let n=Ok();n.styles.set(e,t);for(let o of n.documents.keys())rV(o,e,t)}var Ak,iV,sV=p(()=>{"use strict";Ak="data-wp-hash";typeof process>"u",xoe("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");iV={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var aV,Ol,lV=p(()=>{"use strict";xi();aV=l(Se(),1);sV();Ol=(0,aV.forwardRef)(function({render:t,...n},o){return Bn({render:t,ref:o,props:bt({className:iV["visually-hidden"]},n,{"data-visually-hidden":""})})})});var Cf=p(()=>{"use strict";lV()});function cV({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Ef.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Ef,fy,uy,dV,pV,uV=p(()=>{"use strict";Ef=l(Se(),1),fy=l(ke(),1);Cf();uy=l(k(),1);dV=(0,Ef.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,uy.jsx)(Ol,{id:t,"aria-hidden":"true",render:(0,uy.jsx)("span",{ref:o}),children:(0,fy.sprintf)((0,fy.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),pV=(0,Ef.forwardRef)(function({className:t,shortcut:n},o){return(0,uy.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function fV(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=jo.Children.toArray(e),s=(0,jo.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,jo.isValidElement)(d)&&d.type===n);if(yoe&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function Lk(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,jo.useId)(),s=(0,jo.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=fV(e,t),f=d?c??i:void 0,u=a.map((x,y)=>x??`${s}-${y}`),g=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),m=0,{Label:h,Description:w,descriptionValidationToken:b}=t;return{contentChildren:jo.Children.map(e,x=>{if(!(0,jo.isValidElement)(x))return x;if(x.type===h)return x.props.id===f?x:(0,jo.cloneElement)(x,{id:f});if(x.type!==w)return x;let y=u[m++];return!b&&x.props.id===y?x:(0,jo.cloneElement)(x,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:f,itemAriaProps:{"aria-describedby":g||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:f)}}}var jo,yoe,mV=p(()=>{"use strict";jo=l(Se(),1),yoe=!1});var gV=p(()=>{"use strict";mV()});function Vk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&voe(document)),e.__wpStyleRuntime}function woe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Dk}]`))if(n.getAttribute(Dk)===t)return!0;return!1}function hV(e,t,n){if(!e.head)return;let o=Vk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(woe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Dk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function voe(e){let t=Vk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)hV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _oe(e,t){let n=Vk();n.styles.set(e,t);for(let o of n.documents.keys())hV(o,e,t)}var Dk,Hk,bV=p(()=>{"use strict";Dk="data-wp-hash";typeof process>"u",_oe("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');Hk={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var xV,hs,yV=p(()=>{"use strict";xi();Re();xV=l(Se(),1);bV();ri();hs=(0,xV.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Bn({render:n,defaultTagName:"span",ref:i,props:bt(r,{className:X(Hk.text,rn.heading,rn.p,Hk[t],o)})})})});var Rd=p(()=>{"use strict";yV()});function kd(e,t,n){return(0,wV.cloneElement)(e??t,{children:n})}var wV,Bk=p(()=>{"use strict";wV=l(Se(),1)});function jk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Roe(document)),e.__wpStyleRuntime}function Soe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Fk}]`))if(n.getAttribute(Fk)===t)return!0;return!1}function vV(e,t,n){if(!e.head)return;let o=jk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Soe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Fk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Roe(e){let t=jk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function koe(e,t){let n=jk();n.styles.set(e,t);for(let o of n.documents.keys())vV(o,e,t)}var Fk,yt,_i=p(()=>{"use strict";Fk="data-wp-hash";typeof process>"u",koe("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');yt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function _V(e="anchor"){switch(e){case"available":return yt["is-width-available"];case"content":return yt["is-width-content"];case"lg":return yt["is-width-lg"];case"md":return yt["is-width-md"];case"sm":return yt["is-width-sm"];case"anchor":return yt["is-width-anchor"];default:return!1}}var SV=p(()=>{"use strict";_i()});function Uk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Eoe(document)),e.__wpStyleRuntime}function Coe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${zk}]`))if(n.getAttribute(zk)===t)return!0;return!1}function RV(e,t,n){if(!e.head)return;let o=Uk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Coe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(zk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Eoe(e){let t=Uk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)RV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Toe(e,t){let n=Uk();n.styles.set(e,t);for(let o of n.documents.keys())RV(o,e,t)}var zk,Wk,kV=p(()=>{"use strict";zk="data-wp-hash";typeof process>"u",Toe("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");Wk={slot:"_9e7887c25dedb459__slot"}});function Poe(){return typeof document>"u"?null:document}function Ioe(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function $k(e){return e.setAttribute("aria-hidden","false"),e}function Noe(e){let t=e.createElement("div");return t.setAttribute(CV,""),Wk.slot&&t.classList.add(Wk.slot),e.body.appendChild(t),t}function my(){if(typeof window>"u"||!Ioe()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Poe();if(!e||!e.body)return;if(Si&&Si.ownerDocument===e&&Si.isConnected)return $k(Si);let t=e.querySelector(`[${CV}]`);return t instanceof HTMLDivElement?(Si=$k(t),Si):(Si?.isConnected&&Si.remove(),Si=$k(Noe(e)),Si)}var CV,Si,Gk=p(()=>{"use strict";kV();CV="data-wp-compat-overlay-slot";Si=null});var EV,TV=p(()=>{"use strict";EV={align:"start",sideOffset:8,collisionPadding:12}});function gy({children:e}){return(0,IV.jsx)(Qh,{direction:(0,PV.isRTL)()?"rtl":"ltr",children:e})}var PV,IV,qk=p(()=>{"use strict";eb();PV=l(ke(),1),IV=l(k(),1)});function NV({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,Cd.useRef)(null),i=e??r,[s,a]=(0,Cd.useState)(t??!1),d=o??s;return(0,Cd.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,f){n?.(c,f),f.isCanceled||a(c)}}}var Cd,MV=p(()=>{"use strict";Cd=l(Se(),1)});var AV,OV,LV,DV=p(()=>{"use strict";Hr();AV=l(Se(),1);Gk();OV=l(k(),1),LV=(0,AV.forwardRef)(function({container:t,...n},o){return(0,OV.jsx)(zt.Portal,{container:t===void 0?my():t,...n,ref:o})})});function Kk(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Aoe(document)),e.__wpStyleRuntime}function Moe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Yk}]`))if(n.getAttribute(Yk)===t)return!0;return!1}function VV(e,t,n){if(!e.head)return;let o=Kk(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Moe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Yk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Aoe(e){let t=Kk();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)VV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ooe(e,t){let n=Kk();n.styles.set(e,t);for(let o of n.documents.keys())VV(o,e,t)}var Yk,hy,Xk=p(()=>{"use strict";Yk="data-wp-hash";typeof process>"u",Ooe("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');hy={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var HV,BV,FV,jV=p(()=>{"use strict";Re();Hr();HV=l(Se(),1);Ji();Xk();BV=l(k(),1),FV=(0,HV.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,BV.jsx)(zt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:X(An["box-sizing"],hy.positioner,n)})})});var zV,by,Zk,UV=p(()=>{"use strict";Re();Hr();zV=l(Se(),1);DV();jV();Bk();Xk();by=l(k(),1),Zk=(0,zV.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,by.jsx)(zt.Popup,{ref:s,className:X(hy.popup,r),...i,children:o}),d=kd(n,(0,by.jsx)(FV,{}),a);return kd(t,(0,by.jsx)(LV,{}),d)})});var WV,$V,Jk,GV=p(()=>{"use strict";Hr();WV=l(Se(),1),$V=l(k(),1),Jk=(0,WV.forwardRef)(function(t,n){return(0,$V.jsx)(zt.Trigger,{ref:n,...t})})});function eC(e){return(0,Qk.jsx)(gy,{children:(0,Qk.jsx)(zt.Root,{...e})})}var Qk,qV=p(()=>{"use strict";Hr();qk();Qk=l(k(),1)});var YV=p(()=>{"use strict";UV();GV();qV()});function nC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Voe(document)),e.__wpStyleRuntime}function Doe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tC}]`))if(n.getAttribute(tC)===t)return!0;return!1}function KV(e,t,n){if(!e.head)return;let o=nC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Doe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Voe(e){let t=nC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)KV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hoe(e,t){let n=nC();n.styles.set(e,t);for(let o of n.documents.keys())KV(o,e,t)}var tC,Ll,XV=p(()=>{"use strict";tC="data-wp-hash";typeof process>"u",Hoe("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Ll={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var ZV,JV,Dl,Tf,QV=p(()=>{"use strict";xi();Re();ZV=l(Se(),1),JV=l(ke(),1);Ji();Pu();XV();ri();Dl=l(k(),1),Tf=(0,ZV.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let f=r||/^_blank$/i.test(i??"");return Bn({render:s,defaultTagName:"a",ref:c,props:bt(d,{className:X(rn.a,An["box-sizing"],ua["outset-ring--focus-except-active"],n!=="unstyled"&&Ll.link,n!=="unstyled"&&f&&Ll["link-with-icon"],n!=="unstyled"&&Ll[`is-${o}`],n==="unstyled"&&Ll["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Dl.jsxs)(Dl.Fragment,{children:[f&&n!=="unstyled"?(0,Dl.jsx)("span",{className:Ll["link-contents"],children:t}):t,f&&(0,Dl.jsx)("span",{className:Ll["link-icon"],role:"img","aria-label":(0,JV.__)("(opens in a new tab)")})]})})})})});var oC=p(()=>{"use strict";QV()});function iC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Foe(document)),e.__wpStyleRuntime}function Boe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${rC}]`))if(n.getAttribute(rC)===t)return!0;return!1}function eH(e,t,n){if(!e.head)return;let o=iC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Boe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(rC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Foe(e){let t=iC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)eH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function joe(e,t){let n=iC();n.styles.set(e,t);for(let o of n.documents.keys())eH(o,e,t)}var rC,tH,nH=p(()=>{"use strict";rC="data-wp-hash";typeof process>"u",joe("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");tH={stack:"_8e8e79c1a2eec43b__stack"}});var oH,zoe,mr,rH=p(()=>{"use strict";xi();oH=l(Se(),1);nH();zoe={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},mr=(0,oH.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&zoe[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Bn({render:s,ref:d,props:bt(a,{style:c,className:tH.stack})})})});var xy=p(()=>{"use strict";rH()});function aC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Woe(document)),e.__wpStyleRuntime}function Uoe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sC}]`))if(n.getAttribute(sC)===t)return!0;return!1}function iH(e,t,n){if(!e.head)return;let o=aC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Uoe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Woe(e){let t=aC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)iH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $oe(e,t){let n=aC();n.styles.set(e,t);for(let o of n.documents.keys())iH(o,e,t)}var sC,lC,sH=p(()=>{"use strict";sC="data-wp-hash";typeof process>"u",$oe("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");lC={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var aH,gr,ot,lH=p(()=>{"use strict";Re();aH=l(Se(),1);IS();fa();YV();uV();sH();gr=l(k(),1),ot=(0,aH.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":f,"aria-keyshortcuts":u,...g},m){let h=X(lC["icon-button"],n),{descriptionId:w,targetProps:b}=cV({"aria-describedby":f,"aria-keyshortcuts":u,shortcut:d});return(0,gr.jsxs)(eC,{children:[(0,gr.jsxs)(Jk,{ref:m,...b,disabled:r&&!i,render:(0,gr.jsx)(Fn,{...g,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,gr.jsx)(it,{icon:s,size:24,className:lC.icon}),d&&w&&(0,gr.jsx)(dV,{descriptionId:w,shortcut:d})]}),(0,gr.jsxs)(Zk,{positioner:c,children:[t,d&&(0,gr.jsxs)(gr.Fragment,{children:[" ",(0,gr.jsx)(pV,{shortcut:d})]})]})]})})});var cC=p(()=>{"use strict";lH()});function pC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qoe(document)),e.__wpStyleRuntime}function Goe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dC}]`))if(n.getAttribute(dC)===t)return!0;return!1}function cH(e,t,n){if(!e.head)return;let o=pC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Goe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function qoe(e){let t=pC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)cH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Yoe(e,t){let n=pC();n.styles.set(e,t);for(let o of n.documents.keys())cH(o,e,t)}var dC,dH,pH=p(()=>{"use strict";dC="data-wp-hash";typeof process>"u",Yoe("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");dH={"button-link":"_536f317cc24e88ad__button-link"}});var uH,fH,mH,gH=p(()=>{"use strict";Re();uH=l(Se(),1);oC();Lb();pH();fH=l(k(),1),mH=(0,uH.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,fH.jsx)(Tf,{ref:a,variant:"unstyled",className:X(dH["button-link"],n!=="unstyled"&&xo.button,xo[`is-${t}`],xo[`is-${n}`],xo[`is-${o}`],r),...s,children:i})})});var hH,bH,uC,xH=p(()=>{"use strict";hH=l(Se(),1);PS();bH=l(k(),1),uC=(0,hH.forwardRef)(function(t,n){return(0,bH.jsx)(Iu,{ref:n,...t})})});var GLe,yH=p(()=>{"use strict";gH();xH();uC.displayName="ButtonLink.Icon";GLe=Object.assign(mH,{Icon:uC})});function mC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xoe(document)),e.__wpStyleRuntime}function Koe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fC}]`))if(n.getAttribute(fC)===t)return!0;return!1}function wH(e,t,n){if(!e.head)return;let o=mC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Koe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Xoe(e){let t=mC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)wH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zoe(e,t){let n=mC();n.styles.set(e,t);for(let o of n.documents.keys())wH(o,e,t)}var fC,Ed,vH=p(()=>{"use strict";fC="data-wp-hash";typeof process>"u",Zoe("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');Ed={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var _H,Vl,gC,SH=p(()=>{"use strict";Re();_H=l(Se(),1);Ge();vH();Rd();fa();ri();Vl=l(k(),1),gC=(0,_H.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,Vl.jsxs)(hs,{ref:a,className:X(Ed.badge,Ed[`is-${t}-intent`],n),...s,render:r?(0,Vl.jsx)(r.popover.Trigger,{className:X(Ed["infotip-trigger"],rn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,Vl.jsx)("span",{className:Ed.label,children:o}),r&&(0,Vl.jsx)(it,{icon:Zu,size:16,"aria-hidden":"true",className:Ed["infotip-icon"]})]});return r?(0,Vl.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var RH=p(()=>{"use strict";SH()});var kH=p(()=>{"use strict"});function bC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qoe(document)),e.__wpStyleRuntime}function Joe(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${hC}]`))if(n.getAttribute(hC)===t)return!0;return!1}function CH(e,t,n){if(!e.head)return;let o=bC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Joe(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(hC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qoe(e){let t=bC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)CH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ere(e,t){let n=bC();n.styles.set(e,t);for(let o of n.documents.keys())CH(o,e,t)}var hC,xC,EH=p(()=>{"use strict";hC="data-wp-hash";typeof process>"u",ere("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");xC={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function wC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nre(document)),e.__wpStyleRuntime}function tre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${yC}]`))if(n.getAttribute(yC)===t)return!0;return!1}function TH(e,t,n){if(!e.head)return;let o=wC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(tre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function nre(e){let t=wC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ore(e,t){let n=wC();n.styles.set(e,t);for(let o of n.documents.keys())TH(o,e,t)}var yC,Ri,vC=p(()=>{"use strict";yC="data-wp-hash";typeof process>"u",ore("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Ri={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Pf,If,PH,IH=p(()=>{"use strict";Re();Pf=l(Se(),1);ri();Ji();vC();If=l(k(),1),PH=(0,Pf.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,If.jsxs)("div",{ref:c,className:X(rn.div,An["box-sizing"],Ri["input-layout"],Ri[`is-size-${r}`],o&&Ri["is-disabled"],i&&Ri["is-borderless"],t),...d,children:[Pf.Children.count(s)>0&&(0,If.jsx)("div",{className:Ri["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Pf.Children.count(a)>0&&(0,If.jsx)("div",{className:Ri["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var NH,MH,_C,AH=p(()=>{"use strict";Re();NH=l(Se(),1);vC();MH=l(k(),1),_C=(0,NH.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,MH.jsx)("div",{ref:r,className:X(Ri["input-layout-slot"],Ri[`is-padding-${t}`],n),...o})});_C.displayName="InputLayout.Slot"});var Br,Td=p(()=>{"use strict";IH();AH();Br=Object.assign(PH,{Slot:_C})});function OH(e){return e==null?"":String(e)}function LH(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,Pd.useRef)(null),[c,f]=(0,Pd.useState)(()=>OH(o));(0,Pd.useEffect)(()=>{let m=d.current;if(!a||!m)return;f(m.value);let h=b=>{b.target===m.form&&setTimeout(()=>f(m.value))},{ownerDocument:w}=m;return w.addEventListener("reset",h),()=>w.removeEventListener("reset",h)},[a]);let u=(m,h)=>{a&&f(m),i?.(m,h)},g=a?c:OH(n);return{ref:d,"aria-valuetext":s?g||void 0:r,onValueChange:u}}var Pd,DH=p(()=>{"use strict";Pd=l(Se(),1)});var VH,HH,SC,wa,BH=p(()=>{"use strict";db();Re();VH=l(Ho(),1),HH=l(Se(),1);ri();Pu();EH();Td();DH();SC=l(k(),1),wa=(0,HH.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:f,...u}=LH({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),g=(0,VH.useMergeRefs)([c,f]);return(0,SC.jsx)(Br,{className:X(xC.layout,ua["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,SC.jsx)(wu,{ref:g,className:X(rn.input,xC.input),...u,...d})})})});var yy=p(()=>{"use strict";BH()});function kC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ire(document)),e.__wpStyleRuntime}function rre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${RC}]`))if(n.getAttribute(RC)===t)return!0;return!1}function FH(e,t,n){if(!e.head)return;let o=kC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(RC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ire(e){let t=kC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)FH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sre(e,t){let n=kC();n.styles.set(e,t);for(let o of n.documents.keys())FH(o,e,t)}var RC,jH,zH=p(()=>{"use strict";RC="data-wp-hash";typeof process>"u",sre("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");jH={"search-icon":"c77daded24059704__search-icon"}});function EC(){return(0,CC.jsx)(Br.Slot,{padding:"minimal",children:(0,CC.jsx)(it,{icon:Nl,className:jH["search-icon"]})})}var CC,UH=p(()=>{"use strict";Ge();fa();Td();zH();CC=l(k(),1)});var WH=p(()=>{"use strict";UH()});function PC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lre(document)),e.__wpStyleRuntime}function are(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${TC}]`))if(n.getAttribute(TC)===t)return!0;return!1}function $H(e,t,n){if(!e.head)return;let o=PC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(are(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(TC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function lre(e){let t=PC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)$H(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cre(e,t){let n=PC();n.styles.set(e,t);for(let o of n.documents.keys())$H(o,e,t)}var TC,Hl,GH=p(()=>{"use strict";TC="data-wp-hash";typeof process>"u",cre("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Hl={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var qH,IC,dre,YH,KH=p(()=>{"use strict";Re();cr();qH=l(Se(),1);Ji();xy();IC=l(k(),1),dre=e=>(0,IC.jsx)(mr,{...e,direction:"column",gap:"sm"}),YH=(0,qH.forwardRef)(function({className:t,render:n=dre,...o},r){return(0,IC.jsx)(jt.Root,{ref:r,className:X(An["box-sizing"],t),render:n,...o})})});var XH,ZH,JH,QH=p(()=>{"use strict";cr();XH=l(Se(),1),ZH=l(k(),1),JH=(0,XH.forwardRef)(function(t,n){return(0,ZH.jsx)(jt.Item,{ref:n,...t})})});function MC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ure(document)),e.__wpStyleRuntime}function pre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${NC}]`))if(n.getAttribute(NC)===t)return!0;return!1}function eB(e,t,n){if(!e.head)return;let o=MC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(pre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(NC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ure(e){let t=MC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)eB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function fre(e,t){let n=MC();n.styles.set(e,t);for(let o of n.documents.keys())eB(o,e,t)}var NC,ki,Nf=p(()=>{"use strict";NC="data-wp-hash";typeof process>"u",fre("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');ki={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var tB,AC,nB,oB=p(()=>{"use strict";Re();cr();tB=l(Se(),1);Nf();Cf();AC=l(k(),1),nB=(0,tB.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,AC.jsx)(jt.Label,{ref:i,className:X(ki.label,o&&ki[`is-${o}`],t),...r});return n?(0,AC.jsx)(Ol,{render:s}):s})});var rB,iB,sB,aB=p(()=>{"use strict";Re();cr();rB=l(Se(),1);ri();Nf();iB=l(k(),1),sB=(0,rB.forwardRef)(function({className:t,...n},o){return(0,iB.jsx)(jt.Description,{ref:o,className:X(rn.p,ki.description,t),...n})})});var lB,cB,va,dB,pB=p(()=>{"use strict";Re();cr();lB=l(Se(),1),cB=l(ke(),1);Nf();Cf();va=l(k(),1),dB=(0,lB.forwardRef)(function({className:t,...n},o){return(0,va.jsxs)(va.Fragment,{children:[(0,va.jsx)(Ol,{render:(0,va.jsx)(jt.Description,{}),children:(0,cB.__)("More details follow the field.")}),(0,va.jsx)("div",{ref:o,className:X(ki.description,t),...n})]})})});var uB,fB,mB,gB=p(()=>{"use strict";cr();uB=l(Se(),1),fB=l(k(),1),mB=(0,uB.forwardRef)(function(t,n){return(0,fB.jsx)(jt.Control,{ref:n,...t})})});var hB,OC,bB=p(()=>{"use strict";xi();Re();hB=l(Se(),1);Nf();OC=(0,hB.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Bn({defaultTagName:"span",render:n,ref:i,props:bt(r,{className:X(ki.label,o&&ki[`is-${o}`],t)})})});OC.displayName="Field.VisualLabel"});var Ut={};At(Ut,{Control:()=>mB,Description:()=>sB,Details:()=>dB,Item:()=>JH,Label:()=>nB,Root:()=>YH,VisualLabel:()=>OC});var xB=p(()=>{"use strict";KH();QH();oB();aB();pB();gB();bB()});var yB,wB,Mf,LC=p(()=>{"use strict";Hn();Re();yB=l(Se(),1);_i();wB=l(k(),1),Mf=(0,yB.forwardRef)(function({className:t,children:n,...o},r){return(0,wB.jsx)(nt.Group,{className:X(yt.group,t),ref:r,...o,children:n})})});var vB,DC,Af,VC=p(()=>{"use strict";Hn();Re();vB=l(Se(),1);Rd();_i();DC=l(k(),1),Af=(0,vB.forwardRef)(function({className:t,children:n,...o},r){return(0,DC.jsx)(hs,{variant:"heading-sm",className:X(yt["group-label"],t),render:(0,DC.jsx)(nt.GroupLabel,{ref:r,...o}),children:n})})});var _B,SB,RB,Bl,wy=p(()=>{"use strict";Re();_B=l(Se(),1);Rd();_i();SB=l(k(),1),RB=Symbol(),Bl=(0,_B.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,SB.jsx)(hs,{ref:n,variant:"body-sm",className:X(yt["item-description"],o),...i})})});var kB,HC,Fl,vy=p(()=>{"use strict";Hn();Re();kB=l(Se(),1);Rd();_i();HC=l(k(),1),Fl=(0,kB.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,HC.jsx)(hs,{ref:i,variant:"body-md",render:(0,HC.jsx)(nt.ItemText,{render:o}),className:X(yt["item-label"],n),...r,children:t})})});var CB,Id,mre,EB,TB=p(()=>{"use strict";Hn();Re();CB=l(Se(),1);Ge();gV();ri();_i();Ji();fa();wy();vy();Id=l(k(),1),mre={Label:Fl,Description:Bl,descriptionValidationToken:RB,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},EB=(0,CB.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:f,itemAriaProps:u}=Lk(r,mre,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,Id.jsxs)(nt.Item,{className:X(rn.div,An["box-sizing"],yt.item,o==="small"&&yt["is-size-small"],t),value:n,ref:c,...u,...d,children:[(0,Id.jsx)("span",{className:yt["item-icon"],children:(0,Id.jsx)(it,{icon:Vu,className:yt["item-indicator-icon"],size:20})}),(0,Id.jsx)("div",{className:yt["item-text"],children:f})]})})});var PB,IB,_y,BC=p(()=>{"use strict";Hn();PB=l(Se(),1);Gk();IB=l(k(),1),_y=(0,PB.forwardRef)(function({container:t,...n},o){return(0,IB.jsx)(nt.Portal,{container:t===void 0?my():t,...n,ref:o})})});function jC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hre(document)),e.__wpStyleRuntime}function gre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${FC}]`))if(n.getAttribute(FC)===t)return!0;return!1}function NB(e,t,n){if(!e.head)return;let o=jC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(FC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hre(e){let t=jC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)NB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bre(e,t){let n=jC();n.styles.set(e,t);for(let o of n.documents.keys())NB(o,e,t)}var FC,Sy,zC=p(()=>{"use strict";FC="data-wp-hash";typeof process>"u",bre("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Sy={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var MB,AB,Ry,UC=p(()=>{"use strict";Re();Hn();MB=l(Se(),1);Ji();_i();zC();TV();AB=l(k(),1),Ry=(0,MB.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,AB.jsx)(nt.Positioner,{...EV,...o,alignItemWithTrigger:n,ref:r,className:X(An["box-sizing"],Sy.positioner,n&&yt["is-align-item-with-trigger"],t)})})});var OB,Of,LB,DB=p(()=>{"use strict";Hn();Re();OB=l(Se(),1);BC();UC();Bk();_i();SV();zC();Of=l(k(),1),LB=(0,OB.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Of.jsx)(nt.Popup,{ref:a,className:X(yt.popup,_V(r),t),...s,children:(0,Of.jsx)(nt.List,{className:X(yt["list-chrome"],yt["list-scroller"],Sy.list),children:i})}),c=kd(o,(0,Of.jsx)(Ry,{}),d);return kd(n,(0,Of.jsx)(_y,{}),c)})});function VB(e){let t=NV(e);return(0,WC.jsx)(gy,{children:(0,WC.jsx)(nt.Root,{...e,...t})})}var WC,HB=p(()=>{"use strict";Hn();qk();MV();WC=l(k(),1)});var BB,FB,ky,$C=p(()=>{"use strict";Hn();Re();BB=l(Se(),1);_i();FB=l(k(),1),ky=(0,BB.forwardRef)(function({className:t,orientation:n,...o},r){return(0,FB.jsx)(nt.Separator,{ref:r,className:X(yt.separator,t),...o})})});var jB,zB,Nd,UB,WB=p(()=>{"use strict";Hn();Re();jB=l(Se(),1);Ge();zB=l(ke(),1);Pu();GH();Td();fa();Nd=l(k(),1),UB=(0,jB.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,zB.__)("Select"),...s},a){return(0,Nd.jsx)(Br,{className:X(ua["outset-ring--focus-within-except-active"],Hl["trigger-wrapper"],o==="minimal"&&Hl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Nd.jsxs)(nt.Trigger,{...s,className:X(Hl.trigger,o==="minimal"&&Hl["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,Nd.jsx)(nt.Value,{placeholder:i,className:Hl["trigger-value"],children:r}),(0,Nd.jsx)(it,{className:Hl["trigger-caret"],icon:Bo,size:18})]})})})});var Fr={};At(Fr,{Group:()=>Mf,GroupLabel:()=>Af,Item:()=>EB,ItemDescription:()=>Bl,ItemLabel:()=>Fl,Popup:()=>LB,Portal:()=>_y,Positioner:()=>Ry,Root:()=>VB,Separator:()=>ky,Trigger:()=>UB});var $B=p(()=>{"use strict";LC();VC();TB();wy();vy();DB();BC();UC();HB();$C();WB()});function qC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yre(document)),e.__wpStyleRuntime}function xre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${GC}]`))if(n.getAttribute(GC)===t)return!0;return!1}function GB(e,t,n){if(!e.head)return;let o=qC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(GC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yre(e){let t=qC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)GB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wre(e,t){let n=qC();n.styles.set(e,t);for(let o of n.documents.keys())GB(o,e,t)}var GC,YC,qB=p(()=>{"use strict";GC="data-wp-hash";typeof process>"u",wre("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");YC={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function vre(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Ey,Md,Cy,Lf,Ty,YB=p(()=>{"use strict";Re();Ey=l(Ho(),1),Md=l(Se(),1),Cy=l(ke(),1);Ge();cC();yy();Td();WH();qB();Lf=l(k(),1);Ty=(0,Md.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Cy.__)("Search"),autoComplete:r="off",...i},s){let a=(0,Md.useRef)(null),d=(0,Ey.useMergeRefs)([a,s]),[c,f]=(0,Md.useState)(!1);(0,Ey.useIsomorphicLayoutEffect)(()=>{f(!!a.current?.labels?.length)});let u=()=>{let g=a.current;g&&(g.focus(),vre(g))};return(0,Lf.jsx)(wa,{ref:d,type:"search",className:X(YC["search-input"],t),"aria-label":n??(c?void 0:(0,Cy.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Lf.jsx)(EC,{}),suffix:(0,Lf.jsx)(Br.Slot,{padding:"minimal",className:YC["clear-slot"],children:(0,Lf.jsx)(ot,{icon:Pl,label:(0,Cy.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var KB=p(()=>{"use strict";YB()});function XC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sre(document)),e.__wpStyleRuntime}function _re(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${KC}]`))if(n.getAttribute(KC)===t)return!0;return!1}function XB(e,t,n){if(!e.head)return;let o=XC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_re(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(KC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sre(e){let t=XC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)XB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rre(e,t){let n=XC();n.styles.set(e,t);for(let o of n.documents.keys())XB(o,e,t)}var KC,_a,ZB=p(()=>{"use strict";KC="data-wp-hash";typeof process>"u",Rre("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');_a={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var JB,jl,bs,kre,Cre,Py,QB=p(()=>{"use strict";cS();Re();JB=l(Se(),1),jl=l(te(),1);Ji();ZB();bs=l(k(),1),kre=(0,bs.jsx)(jl.SVG,{className:X(_a.label,_a["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,bs.jsx)(jl.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Cre=(0,bs.jsx)(jl.SVG,{className:X(_a.label,_a["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,bs.jsx)(jl.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Py=(0,JB.forwardRef)(function({className:t,...n},o){return(0,bs.jsxs)(ku.Root,{ref:o,className:X(An["box-sizing"],_a.root,t),...n,children:[(0,bs.jsxs)("span",{className:_a.labels,children:[kre,Cre]}),(0,bs.jsx)(ku.Thumb,{className:_a.thumb})]})})});var eF=p(()=>{"use strict";QB()});function JC(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tre(document)),e.__wpStyleRuntime}function Ere(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ZC}]`))if(n.getAttribute(ZC)===t)return!0;return!1}function tF(e,t,n){if(!e.head)return;let o=JC(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ere(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ZC,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tre(e){let t=JC();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Pre(e,t){let n=JC();n.styles.set(e,t);for(let o of n.documents.keys())tF(o,e,t)}var ZC,QC,nF=p(()=>{"use strict";ZC="data-wp-hash";typeof process>"u",Pre("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");QC={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var t5,e5,Ire,Iy,oF=p(()=>{"use strict";xi();Re();t5=l(Se(),1);nF();yy();ri();e5=l(k(),1),Ire=(0,t5.forwardRef)(function({render:t,...n},o){return Bn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Iy=(0,t5.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},f){return(0,e5.jsx)(wa,{ref:f,className:X(QC.wrapper,t),style:a,render:(0,e5.jsx)(Ire,{className:X(rn.textarea,QC.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var rF=p(()=>{"use strict";oF()});var Sa=p(()=>{"use strict";xB();yy();Td();$B();KB();eF();rF()});var iF=p(()=>{"use strict"});function o5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mre(document)),e.__wpStyleRuntime}function Nre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${n5}]`))if(n.getAttribute(n5)===t)return!0;return!1}function sF(e,t,n){if(!e.head)return;let o=o5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(n5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mre(e){let t=o5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Are(e,t){let n=o5();n.styles.set(e,t);for(let o of n.documents.keys())sF(o,e,t)}var n5,aF,lF=p(()=>{"use strict";n5="data-wp-hash";typeof process>"u",Are("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");aF={root:"df5861c8fb684609__root"}});var cF,zl,Df,dF=p(()=>{"use strict";Re();cF=l(Se(),1);Sa();lF();zl=l(k(),1),Df=(0,cF.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,zl.jsxs)(Ut.Root,{className:X(aF.root,t),children:[(0,zl.jsx)(Ut.Label,{hideFromVision:i,children:n}),(0,zl.jsx)(wa,{ref:a,...s}),o&&(0,zl.jsx)(Ut.Description,{children:o}),r&&(0,zl.jsx)(Ut.Details,{children:r})]})})});var pF=p(()=>{"use strict";dF()});var uF=p(()=>{"use strict"});var fF,mF,Vf,r5=p(()=>{"use strict";fF=l(Se(),1);Sa();mF=l(k(),1),Vf=(0,fF.forwardRef)(function(t,n){return(0,mF.jsx)(Fr.Item,{ref:n,...t})})});var gF,hF,Hf,i5=p(()=>{"use strict";gF=l(Se(),1);Sa();hF=l(k(),1),Hf=(0,gF.forwardRef)(function(t,n){return(0,hF.jsx)(Fr.Trigger,{ref:n,...t})})});var bF,hr,Ore,xF,yF=p(()=>{"use strict";xi();bF=l(Se(),1);Sa();r5();i5();hr=l(k(),1),Ore=(0,hr.jsx)(Hf,{}),xF=(0,bF.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:f="default",trigger:u,...g},m){let h=Bn({render:u??Ore,ref:m,props:{placeholder:d,size:f}});return(0,hr.jsxs)(Ut.Root,{className:t,children:[(0,hr.jsx)(Ut.Label,{hideFromVision:a,children:r}),(0,hr.jsxs)(Fr.Root,{items:o,...g,children:[h,(0,hr.jsx)(Fr.Popup,{width:c,children:n!==void 0?n:o?.map(w=>(0,hr.jsxs)(Vf,{value:w,label:w.label,disabled:w.disabled,children:[(0,hr.jsx)(Fr.ItemLabel,{children:w.label}),w.description?(0,hr.jsx)(Fr.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,hr.jsx)(Ut.Description,{children:i}),s&&(0,hr.jsx)(Ut.Details,{children:s})]})})});var wF,vF=p(()=>{"use strict";yF();LC();VC();wy();vy();$C();r5();i5();Hf.displayName="SelectControl.Trigger";Mf.displayName="SelectControl.Group";Af.displayName="SelectControl.GroupLabel";Vf.displayName="SelectControl.Item";Fl.displayName="SelectControl.ItemLabel";Bl.displayName="SelectControl.ItemDescription";wF=Object.assign(xF,{Trigger:Hf,Group:Mf,GroupLabel:Af,Item:Vf,ItemLabel:Fl,ItemDescription:Bl,Separator:ky})});function a5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dre(document)),e.__wpStyleRuntime}function Lre(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${s5}]`))if(n.getAttribute(s5)===t)return!0;return!1}function _F(e,t,n){if(!e.head)return;let o=a5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lre(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(s5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dre(e){let t=a5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vre(e,t){let n=a5();n.styles.set(e,t);for(let o of n.documents.keys())_F(o,e,t)}var s5,Bf,SF=p(()=>{"use strict";s5="data-wp-hash";typeof process>"u",Vre("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Bf={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Ny,br,Hre,Bre,l5,RF=p(()=>{"use strict";Re();Ny=l(Se(),1);Sa();xy();SF();br=l(k(),1),Hre=(0,br.jsx)(mr,{gap:"sm",align:"start"}),Bre=({isStack:e,...t})=>e?(0,br.jsx)(mr,{direction:"column",gap:"xs",...t}):(0,br.jsx)(Ny.Fragment,{...t}),l5=(0,Ny.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,br.jsxs)(Ut.Root,{name:s,className:X(Bf.root,i),render:Hre,children:[(0,br.jsx)("div",{className:Bf["switch-wrapper"],children:(0,br.jsx)(Py,{ref:d,className:Bf.switch,...a})}),(0,br.jsxs)(Bre,{isStack:c,children:[(0,br.jsx)(Ut.Label,{variant:"plain",hideFromVision:r,className:Bf.label,children:t}),n&&(0,br.jsx)(Ut.Description,{children:n}),o&&(0,br.jsx)(Ut.Details,{children:o})]})]})})});var kF=p(()=>{"use strict";RF()});var CF,Ul,c5,EF=p(()=>{"use strict";CF=l(Se(),1);Sa();Ul=l(k(),1),c5=(0,CF.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Ul.jsxs)(Ut.Root,{className:t,children:[(0,Ul.jsx)(Ut.Label,{hideFromVision:i,children:n}),(0,Ul.jsx)(Iy,{ref:a,...s}),o&&(0,Ul.jsx)(Ut.Description,{children:o}),r&&(0,Ul.jsx)(Ut.Details,{children:r})]})})});var TF=p(()=>{"use strict";EF()});var PF=p(()=>{"use strict"});var IF=p(()=>{"use strict"});var NF=p(()=>{"use strict";PF();IF()});var MF=p(()=>{"use strict";Sa();iF();pF();uF();vF();kF();TF();NF()});var AF=p(()=>{"use strict"});var Ht=p(()=>{"use strict";RH();IS();yH();kH();MF();fa();cC();oC();AF();RS();xy();Rd();Cf()});var st=ut((DBe,OF)=>{"use strict";OF.exports=window.wp.components});var My=ut((VBe,LF)=>{"use strict";LF.exports=window.wp.commands});var xr=ut((HBe,DF)=>{"use strict";DF.exports=window.wp.notices});var d5=ut((BBe,VF)=>{"use strict";VF.exports=window.wp.plugins});var HF,Ad,Ay=p(()=>{"use strict";HF=l(D(),1),Ad=(0,HF.createContext)({})});function FF({title:e,...t}){let n=(0,BF.useMemo)(()=>({title:e}),[e]);return(0,p5.jsx)(Vn.Root,{...t,children:(0,p5.jsx)(Ad.Provider,{value:n,children:t.children})})}var BF,p5,jF=p(()=>{"use strict";la();BF=l(D(),1);Ay();p5=l(k(),1)});var zF,WF,UF,$F=p(()=>{"use strict";zF=l(D(),1);la();WF=l(k(),1),UF=(0,zF.forwardRef)(function(t,n){return(0,WF.jsx)(Vn.Trigger,{ref:n,...t})})});var Ci,Ff=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Ci={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Oy,jf,GF,qF=p(()=>{"use strict";Oy=l(D(),1);Re();la();Ff();Ay();jf=l(k(),1),GF=(0,Oy.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,Oy.useContext)(Ad);return(0,jf.jsxs)(Vn.Portal,{children:[(0,jf.jsx)(Vn.Backdrop,{className:Ci.backdrop}),(0,jf.jsx)(Vn.Popup,{ref:i,className:X(Ci.popup,t,n&&Ci[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var YF,XF,KF,ZF=p(()=>{"use strict";YF=l(D(),1);Re();Ff();XF=l(k(),1),KF=(0,YF.forwardRef)(function({className:t,...n},o){return(0,XF.jsx)("div",{ref:o,className:X(Ci.header,t),...n})})});var Ly,QF,JF,ej=p(()=>{"use strict";Ly=l(D(),1);la();Ff();Ay();QF=l(k(),1),JF=(0,Ly.forwardRef)(function(t,n){let{title:o}=(0,Ly.useContext)(Ad);return(0,QF.jsx)(Vn.Title,{ref:n,className:Ci.heading,...t,children:o})})});var tj,nj,u5,oj,rj=p(()=>{"use strict";tj=l(D(),1);la();Ge();nj=l(ke(),1);Ht();u5=l(k(),1),oj=(0,tj.forwardRef)(function(t,n){return(0,u5.jsx)(Vn.Close,{ref:n,render:(0,u5.jsx)(ot,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:uR,label:(0,nj.__)("Close","wpds")})})})});var ij,f5,sj,aj=p(()=>{"use strict";ij=l(D(),1);la();Ht();f5=l(k(),1),sj=(0,ij.forwardRef)(function({render:t,...n},o){return(0,f5.jsx)(Vn.Close,{ref:o,render:(0,f5.jsx)(Fn,{render:t}),...n})})});var lj,dj,cj,pj=p(()=>{"use strict";lj=l(D(),1);Re();Ff();dj=l(k(),1),cj=(0,lj.forwardRef)(function({className:t,children:n,...o},r){return(0,dj.jsx)("div",{ref:r,className:X(Ci.footer,t),...o,children:n})})});var xs={};At(xs,{Action:()=>sj,CloseIcon:()=>oj,Footer:()=>cj,Header:()=>KF,Heading:()=>JF,Popup:()=>GF,Root:()=>FF,Trigger:()=>UF});var uj=p(()=>{"use strict";jF();$F();qF();ZF();ej();rj();aj();pj()});var fj=p(()=>{"use strict"});var Ei,Od=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ei={"box-sizing":"kgxacW-box-sizing"}});var Dy,m5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Dy={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var mj=p(()=>{"use strict"});var ys,g5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ys={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var gj,hj=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}gj={input:"d-Zr1W-input"}});var ws,h5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ws={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function xj(){return(0,Vy.useContext)(bj)}function b5({type:e,children:t}){return t==null?null:(0,yj.jsx)(bj.Provider,{value:e,children:t})}var Vy,yj,bj,x5=p(()=>{"use strict";Vy=l(D(),1),yj=l(k(),1),bj=(0,Vy.createContext)(null)});var wj,zf,vj,_j=p(()=>{"use strict";Re();wj=l(D(),1);Od();h5();x5();zf=l(k(),1),vj=(0,wj.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,zf.jsxs)("div",{ref:c,className:X(Ei["box-sizing"],ws["input-layout"],ws[`is-size-${r}`],o&&ws["is-disabled"],i&&ws["is-borderless"],t),...d,children:[(0,zf.jsx)(b5,{type:"prefix",children:s}),n,(0,zf.jsx)(b5,{type:"suffix",children:a})]})})});var Sj,Rj,y5,kj=p(()=>{"use strict";Re();Sj=l(D(),1);h5();x5();Rj=l(k(),1),y5=(0,Sj.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=xj(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,Rj.jsx)("div",{ref:i,className:X(ws["input-layout-slot"],ws[`is-${a}`],n!=="default"&&ws[`is-padding-${n}`],o),...r})});y5.displayName="InputLayout.Slot"});var Hy,By=p(()=>{"use strict";_j();kj();Hy=Object.assign(vj,{Slot:y5})});var Cj,w5,v5,Ej=p(()=>{"use strict";db();Re();Cj=l(D(),1);m5();hj();By();w5=l(k(),1),v5=(0,Cj.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,w5.jsx)(Hy,{className:X(Dy["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,w5.jsx)(wu,{ref:a,className:gj.input,...s})})})});var _5=p(()=>{"use strict";Ej()});var Tj,Pj=p(()=>{"use strict";Tj=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var Ra,Ij=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ra={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var Nj=p(()=>{"use strict"});var Fy,Mj=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Fy={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var Aj,zre,eo,Oj=p(()=>{"use strict";Aj=l(D(),1);xi();Re();Mj();zre=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,eo=(0,Aj.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=X(Fy.stack,Fy[`is-direction-${t}`],Fy[`is-${i}`]),f={"--wp-ui-stack-gap":zre(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Bn({render:s,ref:d,props:bt({style:f,className:c},a)})})});var S5=p(()=>{"use strict";Oj()});var Lj,R5,Ure,Dj,Vj=p(()=>{"use strict";Re();cr();Lj=l(D(),1);Od();S5();R5=l(k(),1),Ure=e=>(0,R5.jsx)(eo,{...e,direction:"column",gap:2}),Dj=(0,Lj.forwardRef)(function({className:t,render:n=Ure,...o},r){return(0,R5.jsx)(jt.Root,{ref:r,className:X(Ei["box-sizing"],t),render:n,...o})})});var Uf,k5=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Uf={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var Hj,Fj,Bj,jj=p(()=>{"use strict";Re();cr();Hj=l(D(),1);k5();Fj=l(k(),1),Bj=(0,Hj.forwardRef)(function({className:t,variant:n,...o},r){return(0,Fj.jsx)(jt.Label,{ref:r,className:X(Uf.label,n&&Uf[`is-${n}`],t),...o})})});var zj,Wj,Uj,$j=p(()=>{"use strict";Re();cr();zj=l(D(),1);k5();Wj=l(k(),1),Uj=(0,zj.forwardRef)(function({className:t,...n},o){return(0,Wj.jsx)(jt.Description,{ref:o,className:X(Uf.description,t),...n})})});var Gj=p(()=>{"use strict"});var qj=p(()=>{"use strict"});var Yj=p(()=>{"use strict"});var Kj,Xj,vje,Zj=p(()=>{"use strict";q_();Kj=l(D(),1),Xj=l(k(),1),vje=(0,Kj.forwardRef)(function(t,n){return(0,Xj.jsx)(G_,{ref:n,...t})})});var Jj,Wf,Qj,ez=p(()=>{"use strict";Hn();Re();Jj=l(D(),1);Ge();Ht();g5();Od();Wf=l(k(),1),Qj=(0,Jj.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Wf.jsxs)(nt.Item,{className:X(Ei["box-sizing"],ys.item,ys["is-default"],ys[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Wf.jsx)(it,{icon:Vu,className:X(ys["item-indicator-icon"]),size:o==="small"?20:24}),(0,Wf.jsx)(nt.ItemText,{children:r})]})})});var tz,nz=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}tz={positioner:"wLaC4W-positioner"}});var oz,rz,Wl,iz,sz=p(()=>{"use strict";Hn();Re();oz=l(D(),1),rz=l(bc(),1);g5();Od();nz();Pj();Wl=l(k(),1),iz=(0,oz.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Wl.jsx)(nt.Portal,{children:(0,Wl.jsx)(nt.Positioner,{...Tj,alignItemWithTrigger:!1,style:o,className:X(Ei["box-sizing"],tz.positioner,t),children:(0,Wl.jsx)(rz.ThemeProvider,{children:(0,Wl.jsx)(nt.Popup,{ref:i,className:ys.popup,...r,children:(0,Wl.jsx)(nt.List,{className:ys.list,children:(0,Wl.jsx)("div",{className:ys["list-scrollable-container"],children:n})})})})})})})});function az(e){return(0,lz.jsx)(nt.Root,{...e})}var lz,cz=p(()=>{"use strict";Hn();lz=l(k(),1)});var dz,Ld,pz,uz=p(()=>{"use strict";Hn();Re();dz=l(D(),1);Ge();Ht();m5();Ij();By();Ld=l(k(),1),pz=(0,dz.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,Ld.jsx)(Hy,{className:X(Dy["outset-ring--focus-within-except-active"],Ra["trigger-wrapper"],o==="minimal"&&Ra["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Ld.jsxs)(nt.Trigger,{...i,className:X(Ra.trigger,o==="minimal"&&Ra["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Ld.jsx)(nt.Value,{className:a=>X(Ra["trigger-value"],a.value===""&&Ra["is-placeholder"]),children:r}),(0,Ld.jsx)(it,{className:Ra["trigger-caret"],icon:Bo,size:18})]})})})});var ka={};At(ka,{Item:()=>Qj,Popup:()=>iz,Root:()=>az,Trigger:()=>pz});var fz=p(()=>{"use strict";ez();sz();cz();uz()});var C5,mz=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}C5={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var jy,E5,Gre,oze,gz=p(()=>{"use strict";Re();jy=l(D(),1);xi();mz();_5();E5=l(k(),1),Gre=(e,t)=>function(o){return typeof e=="function"?e(bt(o,t)):(0,jy.cloneElement)(e,bt(o,t))},oze=(0,jy.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},f){return(0,E5.jsx)(v5,{className:X(C5.wrapper,t),style:a,render:Gre(i||(u=>(0,E5.jsx)("textarea",{...u})),{className:C5.textarea,ref:f,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var zy=p(()=>{"use strict";mj();Nj();Gj();qj();_5();By();Yj();Zj();fz();gz()});var hz=p(()=>{"use strict"});function bz({className:e,label:t,description:n,children:o}){return(0,$f.jsxs)(Dj,{className:e,children:[(0,$f.jsx)(Bj,{children:t}),o,n&&(0,$f.jsx)(Uj,{children:n})]})}var $f,xz=p(()=>{"use strict";Vj();jj();$j();$f=l(k(),1)});var yz=p(()=>{"use strict"});var wz=p(()=>{"use strict"});var Uy,T5,vz,P5=p(()=>{"use strict";Uy=l(D(),1),T5=(0,Uy.createContext)(void 0),vz=()=>(0,Uy.useContext)(T5)});var _z,Sz,Gf,I5=p(()=>{"use strict";_z=l(D(),1);zy();P5();Sz=l(k(),1),Gf=(0,_z.forwardRef)(function({size:t,...n},o){let r=vz(),i=t??r;return(0,Sz.jsx)(ka.Item,{size:i,ref:o,...n})})});var Rz,Ca,kz,Cz=p(()=>{"use strict";Rz=l(D(),1);zy();xz();P5();I5();Ca=l(k(),1),kz=(0,Rz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,Ca.jsx)(bz,{className:t,label:r,description:i,children:(0,Ca.jsxs)(ka.Root,{items:o,inputRef:c,...d,children:[(0,Ca.jsx)(ka.Trigger,{size:s,children:a}),(0,Ca.jsx)(ka.Popup,{children:(0,Ca.jsx)(T5.Provider,{value:s,children:n||o?.map(f=>(0,Ca.jsx)(Gf,{value:f.value,label:f.label,disabled:f.disabled,children:f.label},f.value))})})]})})})});var Ize,Ez=p(()=>{"use strict";Cz();I5();Gf.displayName="SelectControl.Item";Ize=Object.assign(kz,{Item:Gf})});var Tz=p(()=>{"use strict"});var Pz=p(()=>{"use strict";zy();hz();yz();wz();Ez();Tz()});var Iz=p(()=>{"use strict"});var N5,Nz=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}N5={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var Mz,Az,qf,Oz,Lz=p(()=>{"use strict";Mz=l(D(),1);Re();Hr();Az=l(bc(),1);Od();Nz();qf=l(k(),1),Oz=(0,Mz.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,qf.jsx)(zt.Portal,{children:(0,qf.jsx)(zt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:X(Ei["box-sizing"],i,N5.positioner),children:(0,qf.jsx)(Az.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,qf.jsx)(zt.Popup,{ref:d,className:N5.popup,...a,children:r})})})})})});var Dz,Hz,Vz,Bz=p(()=>{"use strict";Dz=l(D(),1);Hr();Hz=l(k(),1),Vz=(0,Dz.forwardRef)(function({children:t,...n},o){return(0,Hz.jsx)(zt.Trigger,{ref:o,...n,children:t})})});function Fz(e){return(0,jz.jsx)(zt.Root,{...e})}var jz,zz=p(()=>{"use strict";Hr();jz=l(k(),1)});function Uz({children:e,...t}){return(0,Wz.jsx)(zt.Provider,{...t,children:e})}var Wz,$z=p(()=>{"use strict";Hr();Wz=l(k(),1)});var $l={};At($l,{Popup:()=>Oz,Provider:()=>Uz,Root:()=>Fz,Trigger:()=>Vz});var Gz=p(()=>{"use strict";Lz();Bz();zz();$z()});var Ea=p(()=>{"use strict";uj();fj();Pz();S5();Iz();Gz()});function Yre(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function Kre(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Xre(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Zre(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Jre(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Qre(e=qz,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...qz,...t.context}}return e}function eie(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function tie(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function nie(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var Yz,qz,Kz,Xz=p(()=>{"use strict";Yz=l(Ce(),1);qz={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};Kz=(0,Yz.combineReducers)({routes:Yre,menuItems:Kre,metaMenuItems:Xre,dashboardWidgetTypes:Zre,dashboardDefaultLayout:Jre,dashboardContext:Qre,nudges:eie,dashboardNotices:tie,modals:nie})});var M5={};At(M5,{registerDashboardNotice:()=>fie,registerMenuItem:()=>iie,registerModal:()=>bie,registerRoute:()=>oie,registerSiteHubHelpMenuItem:()=>sie,setDashboardContext:()=>pie,setDashboardDefaultLayout:()=>hie,setDashboardWidgetTypes:()=>die,setNudges:()=>uie,unregisterDashboardNotice:()=>mie,unregisterMenuItem:()=>lie,unregisterModal:()=>xie,unregisterRoute:()=>rie,unregisterSiteHubHelpMenuItem:()=>aie,updateDashboardNotice:()=>gie,updateMenuItem:()=>cie});function oie(e){return{type:"REGISTER_ROUTE",route:e}}function rie(e){return{type:"UNREGISTER_ROUTE",path:e}}function iie(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function sie(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function aie(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function lie(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function cie(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function die(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function pie(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function uie(e){return{type:"SET_NUDGES",nudges:e}}function fie(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function mie(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function gie(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function hie(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function bie(e){return{type:"REGISTER_MODAL",modal:e}}function xie(e){return{type:"UNREGISTER_MODAL",id:e}}var Zz=p(()=>{"use strict"});function Jz(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var Qz=p(()=>{"use strict"});var A5={};At(A5,{getCurrentNudge:()=>kie,getDashboardContext:()=>_ie,getDashboardDefaultLayout:()=>Sie,getDashboardNotices:()=>Iie,getDashboardWidgetTypes:()=>vie,getMenuItems:()=>wie,getMetaMenuItems:()=>Tie,getModals:()=>Nie,getNudgeByType:()=>Cie,getNudges:()=>Rie,getRoutes:()=>yie,getSettingsRoute:()=>Pie});function yie(e){return e.routes}function wie(e){return e.menuItems}function vie(e){return e.dashboardWidgetTypes}function _ie(e){return e.dashboardContext}function Sie(e){return e.dashboardDefaultLayout}function Rie(e){return e.nudges}function kie(e){return e.nudges[0]??null}function Cie(e,t){return e.nudges?.find(o=>o.type===t)??null}function Pie(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function Iie(e){return e.dashboardNotices}function Nie(e){return e.modals}var eU,Eie,Tie,tU=p(()=>{"use strict";eU=l(Ce(),1);Qz();Eie=[],Tie=(0,eU.createSelector)((e,t)=>Jz(e.metaMenuItems).find(({id:r})=>r===t)?.children??Eie,e=>[e.metaMenuItems])});var Wy,Mie,Aie,Le,yo=p(()=>{"use strict";Wy=l(Ce(),1);Xz();Zz();tU();Mie="spacepress-admin",Aie={reducer:Kz,actions:M5,selectors:A5},Le=(0,Wy.createReduxStore)(Mie,Aie);(0,Wy.register)(Le)});var Jy=ut((rWe,RU)=>{"use strict";RU.exports=window.wp.htmlEntities});var CU=ut((iWe,kU)=>{"use strict";kU.exports=window.wp.keycodes});function F5(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(EU);for(let o of Object.values(EU)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function j5(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function TU(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function _s(e,t,n=4.5){let o=TU(j5(e,t)),r=TU(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function PU(e){let t=F5();if(!t){e();return}let n=!1;for(let u of["primary","destructive"]){let g=t[u+"-fg"],m=t[u];((m[3]??1)<1||!_s(g,m)||!_s(g,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(n=!0))}let o=n?F5():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=u=>["field","muted","muted-hover"].filter(g=>r.some(m=>{let h=j5(u[g],m);return!_s(u.fg,h)||!_s(u["muted-fg"],h)})),s=i(o),a=u=>r.every(g=>_s(u["muted-fg"],g)),d=r.every(u=>(u[3]??1)===1&&_s(o.fg,u)&&_s(o.ring,u,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let u=F5();d=!!u&&a(u)&&!i(u).length}let c=u=>r.every(g=>{let m=o[u+"-text"];return _s(m,g)&&_s(m,j5(o[u+"-soft"],g))}),f=!c("destructive");f&&e("destructive-text","destructive-soft"),(!d||!c("warning")||f&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var EU,IU=p(()=>{"use strict";EU={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as Yie,setHostThemeColorSettings as Kie}from"@spacepress-admin/admin-toolkit";function jr(){return Ia}function Bd(e){return`${e.pathname}${e.search}${e.hash}`}function MU(e){return e==="light"||e==="dark"?e:void 0}function Zie(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function AU(e,t){U5=e,Kie(e?Yie[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;z5.delete(i)&&n.style.removeProperty(i)};for(let r of NU){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Zie(s)?(n.style.setProperty(i,s),z5.add(i)):o(r)}z5.size&&PU((...r)=>{for(let i of r.length?r:NU)o(i)})}function W5(){let e=new URLSearchParams;return Ia&&(e.set("embed","1"),U5&&e.set("theme",U5)),e}function LU(e){if(!Ia)return e;let t=new URL(e,window.location.origin);for(let[n,o]of W5())t.searchParams.set(n,o);return Bd(t)}function $5(e){let t=new URL(e,window.location.origin);for(let n of Xie)t.searchParams.delete(n);return Bd(t)}function G5(e){window.parent!==window&&window.parent.postMessage(e,"*")}function DU(e){Ia&&(G5({type:OU?"spacepress:route":"spacepress:ready",route:e}),OU=!0)}function VU(e){Ia&&G5({type:"spacepress:title",title:e})}function HU(e){Ia&&G5({type:"spacepress:dirty",dirty:e})}function BU(e){Ia=e.embed===!0,Ia&&(document.documentElement.classList.add("is-embedded"),AU(MU(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=MU(o);i&&AU(i,r)}))}var Xie,NU,Ia,U5,z5,OU,Ss=p(()=>{"use strict";IU();Xie=["embed","theme"],NU=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],Ia=!1,z5=new Set;OU=!1});function jU(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Jie(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function zU(e){let t=jU();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Jie(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}FU=t}function Xf(){return FU??jU()}var FU,Zf=p(()=>{"use strict"});function Y5(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function $U(e){try{return decodeURIComponent(e)}catch{return e}}function tse(e,t){let n=Y5($U(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function nse(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Xf();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function GU(e){return nse().some(t=>tse(e,t))}function K5(e){return e&&typeof e=="object"?e:{}}function Jf(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Qie||!t.startsWith("/")||t.startsWith("//")||UU.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(ese.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return WU.test(n)||WU.test(o)||UU.test(o)||GU(Y5(o))?null:t}function ose(e){let t=new URLSearchParams(e),n=Jf(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Jf(r.searchParams.get("return"))}catch{return null}return null}function rse(){return Jf(K5(window.history.state)[q5])}function Qy(e,t=Fd){return t?{...K5(e),[q5]:t}:e}function ise(e=Fd){if(e)try{let t=window.history.state;if(K5(t)[q5]===e)return;window.history.replaceState(Qy(t,e),"")}catch{}}function qU(e={}){if(jr()){Fd=null;return}let t=Jf(e.return_path)??ose(window.location.search);if(t){Fd=t,ise(t);return}Fd=rse()}function Na(){return Fd}function X5(e,t){let n=e??"/",o=Jf(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=Y5($U(i.pathname));return GU(s)?n:i.href}catch{return n}}function Z5(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Bd(t)):e}var q5,Qie,UU,ese,WU,Fd,Qf=p(()=>{"use strict";Ss();Zf();q5="spAdminReturnPath",Qie=1024,UU=/[\\\x00-\x20\x7f]/,ese=/%(?![0-9a-fA-F]{2})/,WU=/(?:^|\/)\.\.(?:\/|$)/,Fd=null});function Pse(e){return i2.add(e),()=>i2.delete(e)}function Ud(){return(0,fW.useSyncExternalStore)(Pse,()=>La)}function Kl(e){La&&window.parent.postMessage({type:"spacepress:navigate",action:e},La.origin)}function s2(e){La&&window.parent.postMessage({type:"spacepress:editor",active:e},La.origin)}function mW(e){if(!jr()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){La={origin:n.origin,compact:o.compact};for(let r of i2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&La?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),La=void 0}}var fW,La,i2,sw=p(()=>{"use strict";fW=l(D(),1);Ss();i2=new Set});var Jl=ut((x$e,wW)=>{"use strict";wW.exports=window.wp.hooks});function zse(e){return g2.add(e),()=>g2.delete(e)}function _W(){return(0,vW.useSyncExternalStore)(zse,()=>m2)}function b2(e){m2={...m2,...e};for(let t of g2)t()}function SW(...e){for(let t of e)Gd.add(t)}function kW(e,t){if(!Gd.has(e)||!Gd.has(t))return!1;for(let n of h2)n();return!0}function uw(e){return h2.add(e),()=>{h2.delete(e)}}function CW(e){return dw=e,()=>{dw===e&&(dw=void 0)}}function EW(){Da.clear(),Gd.clear(),Ur.clear(),tm.clear(),b2({canvas:!1})}function PW(e,t){tm.get(e)?.edits!==t&&tm.delete(e)}function IW(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},f)=>{c?.disabled&&a[f].remove()});for(let c of i.querySelectorAll(Use))c.remove();for(let c of Wse)for(let f of i.querySelectorAll("."+c))f.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let f=o(c.getAttribute("data-block")??""),u=f&&c.querySelector(".wp-block-button__link");if(!u)continue;let g=r.createElement("a");for(let{name:m,value:h}of Array.from(u.attributes))g.setAttribute(m,h);g.setAttribute("href",f),g.append(...Array.from(u.childNodes)),u.replaceWith(g)}for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let f of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(f);for(let c of i.querySelectorAll("*"))for(let{name:f}of Array.from(c.attributes))(f==="contenteditable"||f==="inert"||f==="data-studio-chosen"||f==="draggable"||f==="tabindex"||f==="role"&&c.getAttribute(f)==="textbox"||f.startsWith("data-sp-edit")||f.startsWith("on"))&&c.removeAttribute(f);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),tm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var vW,Ii,m2,g2,Gd,h2,pw,RW,dw,x2,Ur,Da,tm,TW,Use,Wse,Ni=p(()=>{"use strict";vW=l(D(),1),Ii=(e,t)=>`${e}/${t}`,m2={canvas:!1},g2=new Set;Gd=new Set,h2=new Set;pw=()=>Gd.size>1,RW=e=>Gd.has(e);x2=()=>dw;Ur=new Map,Da=new Map;tm=new Map,TW=e=>tm.get(e)?.html;Use="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder]",Wse=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing"]});var Ai=ut((E$e,AW)=>{"use strict";AW.exports=window.wp.editor});var LW=ut((T$e,OW)=>{"use strict";OW.exports=window.wp.mediaUtils});var DW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Zse,viewToQuery as Jse}from"@spacepress-admin/admin-toolkit";function Qse(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function oae({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,fw.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,zo.useState)(e),f=(0,mw.useRegistry)(),{record:u,hasResolved:g}=(0,ec.useEntityRecord)("root","postType",t),m=(0,mw.useSelect)(A=>A(ec.store).canUser("create",{kind:"postType",name:t}),[t]),[h,w]=(0,zo.useState)();(0,zo.useEffect)(()=>{if(g&&!h){let A=u?.default_view??VW;w({...A,type:"pickerGrid",layout:{}})}},[u?.default_view,g,h]);let b=(0,zo.useMemo)(()=>h?Jse(h,t):{},[t,h]),x=(0,zo.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:_}=s({postType:t}),{records:v,totalItems:S,totalPages:C,hasResolved:E}=tae("postType",t,x,{enabled:g&&!!h}),T=(0,zo.useMemo)(()=>[{id:"select",label:(0,fw.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let A={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},L=await f.resolveSelect(ec.store).getEntityRecords("postType",t,A),M=r?L:L?.[0];M&&o(M)},supportsBulk:!!r}],[r,o,f,d,t,n]),I=(0,zo.useCallback)(A=>{g&&w(A)},[w,g]);return(0,Va.jsxs)(Va.Fragment,{children:[m&&u&&"import_handler"in u&&(0,Va.jsx)(HW.DropZone,{onFilesDrop:A=>{let R=A,L=n?.media_type;if(L){let M=Array.isArray(L)?L:L.split(",");R=A.filter(O=>M.some(P=>O.type===P||O.type.startsWith(P.replace("*",""))))}R.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(M=>{Qse(M)&&M.default(f,R)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,fw.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Va.jsx)(a,{data:v??[],fields:_,view:h??VW,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!g||!E||y,paginationInfo:{totalItems:S??0,totalPages:C??0},selection:d,onChangeSelection:c,getItemId:nae,itemListLabel:i})]})}var zo,ec,fw,HW,mw,Va,eae,tae,nae,VW,rae,BW,FW=p(()=>{"use strict";zo=l(D(),1),ec=l(St(),1),fw=l(ke(),1),HW=l(st(),1),mw=l(Ce(),1);DW();Va=l(k(),1);eae=Zse(ec.privateApis),tae=eae.useEntityRecordsWithPermissions,nae=e=>e.id.toString(),VW={type:"pickerGrid",page:1,search:""};rae=(0,zo.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,Va.jsx)(oae,{...o,usePostFields:e,DataViewsPicker:t})}}}),BW=rae});var jW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function v2({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,gw.useState)(!1),a=(0,GW.useRegistry)(),d=(0,gw.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,Oi.jsxs)(Oi.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,Oi.jsx)(qd.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,nm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,Oi.jsx)(qd.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let f=c.target.files;if(f){let u=Array.from(f);import("@spacepress-admin/attachment-importer").then(({default:g})=>g(a,u)).catch(g=>{let m=g instanceof Error&&g.message?g.message:(0,nm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(qW.store).createErrorNotice(m,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,Oi.jsx)(qd.Button,{icon:Nk,onClick:c,children:(0,nm.__)("Upload","spacepress-admin")})}),children:(0,Oi.jsx)(UW.Suspense,{fallback:null,children:(0,Oi.jsx)(BW,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(zW):zW(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,nm.__)("Media list","spacepress-admin")})})})]})}var UW,WW,qd,gw,$W,nm,GW,qW,Oi,iae,zW,hw=p(()=>{"use strict";UW=l(D(),1),WW=l(Jl(),1),qd=l(st(),1),gw=l(Se(),1),$W=l(LW(),1),nm=l(ke(),1);Ge();GW=l(Ce(),1),qW=l(xr(),1);FW();jW();Oi=l(k(),1),iae=e=>({...(0,$W.transformAttachment)(e),type:e.media_type}),zW=e=>iae(e);(0,WW.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>v2,10)});import{useEntityValidity as sae}from"@spacepress-admin/admin-toolkit";import{useParams as YW}from"@wordpress/route";function aae(){let e=YW({from:"/collections/$collection/$slug",shouldThrow:!1}),t=YW({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Yd.useSelect)(i=>{let s=i(om.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,tc.jsx)(Li.Suspense,{fallback:null,children:(0,tc.jsx)(cae,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function lae({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:f,collectionSpec:u,defaults:g,fromNative:m,toNative:h,useLoad:w,object:b,map:x}=r,[y]=(0,Li.useState)(()=>new i),{setIsEntityValid:_}=sae(),{lockPostSaving:v,unlockPostSaving:S,lockPostAutosaving:C,unlockPostAutosaving:E}=(0,Yd.useDispatch)(om.store),T=w(()=>u(e),[e]),{base:I,edited:A,pending:R}=(0,Yd.useSelect)(B=>{let V=B(_2.store);return{base:V.getEntityRecord("postType",t,n),edited:V.getEditedEntityRecord("postType",t,n),pending:V.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:L}=(0,Yd.useDispatch)(_2.store),{record:M,values:O,omit:P}=(0,Li.useMemo)(()=>{let B=I&&A&&{...A,meta:{...x(b(I).meta??{}),...x(b(A).meta??{})}},V=T.kind==="ready"&&B?m(T.value,B):void 0;if(!o&&T.kind==="ready"&&V){let{role:G}=f(),W=g(T.value.columns,z=>c(z.create,G)),Y=m(T.value,R??{});for(let[z,U]of Object.entries(W))V[z]==null&&!(z in Y)&&(V[z]=U)}let F=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:V,omit:F}},[T,I,A,R,o,c,f,g,m,x,b]),N=a(T.kind==="ready"&&O?{fields:T.value.columns,values:O,objects:y,omit:P,editing:o}:void 0),j=N.valid;return(0,Li.useEffect)(()=>{let B=`spacepress-fields:${e}/${n}`;return _(j),j||(v(B),C(B)),()=>{S(B),E(B),_(!0)}},[j,e,n,_,v,S,C,E]),M?(0,tc.jsx)(om.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,tc.jsx)(d,{state:T}):(0,tc.jsx)(s,{fields:T.value.columns,editing:o,values:O??{},objects:y,jsonDrafts:N,omit:P,onChange:(B,V)=>{let F=h(T.value,{[B]:V});L("postType",t,n,{...F,...F.meta?{meta:{...x(b(R??{}).meta??{}),...b(F.meta??{})}}:{}})}})}):null}var Li,KW,om,Yd,_2,tc,cae,XW=p(()=>{"use strict";Li=l(D(),1),KW=l(d5(),1),om=l(Ai(),1),Yd=l(Ce(),1),_2=l(St(),1),tc=l(k(),1);cae=(0,Li.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,tc.jsx)(lae,{...n,collection:o,schemaMod:e})}}});(0,KW.registerPlugin)("spacepress-admin-content-fields",{render:aae})});import{unlock as dae}from"@spacepress-admin/admin-toolkit";var ZW,JW=p(()=>{"use strict";ZW=l(Jl(),1);(0,ZW.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=dae(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as e$}from"@spacepress-admin/admin-toolkit";function r$({postId:e,current:t}){let n=(0,Kd.useSelect)(r=>{let i=r(bw.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=e$((0,Kd.useDispatch)(bw.store));return(0,to.jsx)(wo.DropdownMenu,{icon:mR,label:(0,gn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,to.jsx)(wo.MenuGroup,{label:(0,gn.sprintf)((0,gn.__)("Current build %s","spacepress-admin"),t),children:(0,to.jsx)(a$,{path:pae(e),infoOf:o$,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function i$(){return(0,Kd.useSelect)(t=>{let{getCurrentRevision:n}=e$(t(bw.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,to.jsx)(wo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,gn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function s$({id:e,name:t}){let{createInfoNotice:n}=(0,Kd.useDispatch)(n$.store),o=i=>!QW(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(QW(i))),n((0,gn.sprintf)((0,gn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,to.jsx)(wo.DropdownMenu,{icon:WS,label:(0,gn.sprintf)((0,gn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,to.jsx)(wo.MenuGroup,{label:(0,gn.__)("Bring back text from","spacepress-admin"),children:(0,to.jsx)(a$,{path:uae(e),isDisabled:o,infoOf:s=>s.textGone?(0,gn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,gn.__)("Made for earlier code","spacepress-admin"):s.versionId?o$(s):void 0,onChoose:s=>{i(),r(s)}})})})}function a$({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,rm.useState)(null),[s,a]=(0,rm.useState)(!1);return(0,rm.useEffect)(()=>{let d=new AbortController;return(0,t$.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,to.jsx)(wo.MenuItem,{disabled:!0,children:(0,gn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,to.jsx)(to.Fragment,{children:r.map(d=>(0,to.jsx)(wo.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,to.jsx)(wo.MenuItem,{disabled:!0,children:(0,gn.__)("No saved revisions yet.","spacepress-admin")}):(0,to.jsx)(wo.Spinner,{})}var rm,t$,wo,Kd,bw,gn,n$,to,o$,pae,uae,QW,xw=p(()=>{"use strict";rm=l(D(),1),t$=l(Ir(),1),wo=l(st(),1),Kd=l(Ce(),1),bw=l(Ai(),1),gn=l(ke(),1);Ge();n$=l(xr(),1),to=l(k(),1),o$=({versionId:e})=>e?(0,gn.sprintf)((0,gn.__)("Build %s","spacepress-admin"),e):(0,gn.__)("Build unknown","spacepress-admin"),pae=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",uae=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",QW=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var ks=p(()=>{"use strict"});var mae,X$e,Ha=p(()=>{"use strict";ks();mae=new Map([["published","publish"],["scheduled","future"]]),X$e=new Map([...mae].map(([e,t])=>[t,e]))});var d$,gae,Ba=p(()=>{"use strict";d$=l(k(),1),gae=l(D(),1)});var p$,Xd,tGe,nc=p(()=>{"use strict";p$=l(k(),1),Xd=l(D(),1);Ha();Ba();tGe=(0,Xd.createContext)(null)});function dn(e,t="default",n){return{...hae[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var hae,Wr=p(()=>{"use strict";hae={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var u$,f$,iGe,k2=p(()=>{"use strict";u$=l(k(),1),f$=l(D(),1);Wr();iGe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var E2,Cs,gGe,T2=p(()=>{"use strict";E2=l(k(),1),Cs=l(D(),1);Wr();Ha();ks();nc();k2();Ba();gGe=(0,Cs.createContext)(null)});function P2(e,t){return t?t.kind==="text"?Es(e).trim()?[Es(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>P2(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>P2(e[n],o)):[]:[]}function vw(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>P2(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function vae({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=u=>{let g=a.slice();u(g),r(e,g)},f=(u,g)=>c(m=>m.splice(g,0,...m.splice(u,1)));return(0,xe.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,xe.jsx)("legend",{children:t.label}),a.map((u,g)=>{let m=`${e}.${g}`,h=`${t.label??"Item"} ${g+1}`,w=s===m||s?.startsWith(m+".");return(0,xe.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,xe.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,xe.jsx)("span",{children:g+1}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:fr,label:`Move ${h} up`,disabled:g===0,onClick:()=>f(g,g-1)}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:yi,label:`Move ${h} down`,disabled:g===a.length-1,onClick:()=>f(g,g+1)}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:ps,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(g+1,0,structuredClone(u)))}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:Al,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(g,1))})]}),(0,xe.jsx)(I2,{...o,path:m,field:{...d,label:d.label||h},value:u,hideLabel:d.kind!=="object",required:!0})]},g)}),(0,xe.jsxs)(Fn,{...dn("secondary","compact"),onClick:()=>c(u=>u.push(i(d))),children:[(0,xe.jsx)(Fn.Icon,{icon:Il})," Add"]})]})}function I2({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,f={label:c,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,xe.jsx)(vae,{...i,path:e,field:t,value:n});case"object":return(0,xe.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([u,g])=>(0,xe.jsx)(I2,{...i,path:`${e}.${u}`,field:{...g,label:g.label||u},value:n?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,xe.jsx)(l5,{label:c,checked:!!n,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(h=>({label:h,value:h})),g=o?u:[{label:"Not set",value:null},...u],m=Es(n)||(o?t.options?.[0]:null)||null;return(0,xe.jsx)(wF,{...f,items:g,value:g.find(h=>h.value===m)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,xe.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:Es(n),label:c,onSelect:u=>s(e,u)}),(0,xe.jsx)(Df,{...f,label:`${c} address`,value:Es(n),onValueChange:u=>s(e,u)})]});case"number":return(0,xe.jsx)(Df,{...f,type:"number",value:Es(n),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,xe.jsx)(Df,{...f,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:Es(n),onValueChange:u=>s(e,u)});default:return(0,xe.jsx)(c5,{...f,rows:1,value:Es(n),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function _ae({keys:e,label:t,values:n,onChange:o,activePath:r}){let i=(0,no.useId)();return(0,xe.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,xe.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,xe.jsx)(Br,{role:"group","aria-labelledby":i,children:(0,xe.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,a)=>(0,xe.jsx)("textarea",{rows:1,value:Es(n[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${a+1} of ${e.length}`,onChange:d=>o(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function Sae({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,xe.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,xe.jsx)(_ae,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,xe.jsx)(I2,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function Rae(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function kae({shared:e,actions:t,children:n}){let o=(0,no.useId)(),{where:r,pages:i}=e.all??e;return(0,xe.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,xe.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,xe.jsx)(it,{icon:ry,size:20}),(0,xe.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,xe.jsxs)("details",{children:[(0,xe.jsx)("summary",{children:r}),(0,xe.jsx)("ul",{children:i.map(s=>(0,xe.jsx)("li",{children:s},s))})]}):(0,xe.jsx)("p",{children:r})]}),n]})}function _w({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onReveal:a,createItem:d,renderMedia:c,renderShared:f}){let u=(0,no.useMemo)(()=>{let I=(t??[]).map(L=>L.map(M=>M.filter(O=>e[O])).filter(M=>M.length)).filter(L=>L.length),A=new Set(I.flat(2)),R=Object.keys(e).filter(L=>!A.has(L)).map(L=>[L]);return R.length?[...I,R]:I},[e,t]),[g,m]=(0,no.useState)(null),[h,w]=(0,no.useState)(""),b=(0,no.useRef)(null),x=(0,no.useRef)(null),y=u.length<2,_=y?0:g;(0,no.useEffect)(()=>{i?.path===null&&m(null);let I=i?.path;if(!I)return;let A=u.findIndex(R=>R.flat().includes(wae(I)));A>=0&&m(A)},[i,u]),(0,no.useEffect)(()=>{i&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,_]),(0,no.useEffect)(()=>{x.current&&(b.current?.querySelector(x.current)?.focus(),x.current=null)},[_]);let v=r?.map(I=>(0,xe.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",I," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},I));if(!u.length)return v?.length?(0,xe.jsx)("div",{className:"sp-ui-content",children:v}):null;let S={onChange:s,createItem:d,renderMedia:c,activePath:i?.path??void 0},C=(0,xe.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function E(I){m(I),a?.(u[I].flat())}if(_===null||!u[_]){let I=h.trim().toLowerCase(),A=u.map((R,L)=>({index:L,shared:R.flat().every(M=>e[M]?.shared)&&R.flat().some(M=>!e[M].shared.alone),...vw(R,e,o,L)})).filter(R=>R.search.includes(I));return(0,xe.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,C,u.length>8&&(0,xe.jsx)(Ty,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:w}),(0,xe.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:A.map(R=>(0,xe.jsx)("li",{children:(0,xe.jsxs)("button",{type:"button","data-section":R.index,onClick:()=>{x.current="h2",E(R.index)},children:[(0,xe.jsx)("span",{children:R.title}),R.shared&&(0,xe.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,xe.jsx)(it,{icon:ry,size:20})}),R.summary&&(0,xe.jsx)("small",{children:R.summary})]})},R.index))}),!A.length&&(0,xe.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=u[_];return(0,xe.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,C,!y&&(0,xe.jsxs)("div",{className:"sp-ui-content-head",children:[(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:Tl,label:"All sections",onClick:()=>{x.current=`[data-section="${_}"]`,m(null)}}),(0,xe.jsx)("h2",{tabIndex:-1,children:vw(T,e,o,_).title}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:fr,label:"Previous section",disabled:_===0,onClick:()=>E(_-1)}),(0,xe.jsx)(ot,{...dn("ghost","compact"),icon:yi,label:"Next section",disabled:_===u.length-1,onClick:()=>E(_+1)})]}),(0,xe.jsx)("div",{className:"sp-ui-content-fields",children:Rae(T,e).map(I=>{let A=I.lines.map(R=>(0,xe.jsx)(Sae,{...S,keys:R,fields:e,values:o,required:n},R[0]));return I.shared?(0,xe.jsx)(kae,{shared:I.shared,actions:f?.(I.shared),children:A},I.lines[0][0]):A})},_)]})}var xe,no,wae,Es,g$=p(()=>{"use strict";xe=l(k(),1);Ht();Ge();no=l(D(),1);Wr();wae=e=>e.split(".")[0],Es=e=>typeof e=="string"||typeof e=="number"?String(e):""});var N2,am,Sw=p(()=>{"use strict";N2=l(k(),1),am=l(D(),1);Wr();Ha();ks();k2();T2();nc();Ba()});var M2=p(()=>{"use strict";ks()});var A2,lm,GGe,x$=p(()=>{"use strict";A2=l(k(),1),lm=l(D(),1);Wr();M2();Ha();ks();nc();Ba();GGe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var O2,Lae,L2=p(()=>{"use strict";O2=l(k(),1),Lae=l(D(),1);Ha();ks();Sw();Wr();M2();nc();Ba()});var D2,Rw,y$=p(()=>{"use strict";D2=l(k(),1),Rw=l(D(),1);Wr();Ha();ks();Sw();L2();nc();Ba()});var w$,v$=p(()=>{"use strict";w$=l(k(),1);Wr();Ba()});var _$,S$=p(()=>{"use strict";_$=l(k(),1);Wr()});var V2=p(()=>{"use strict";ks();Ha();nc();Wr();T2();g$();Sw();x$();y$();L2();v$();S$()});var kn=ut((Lqe,R$)=>{"use strict";R$.exports=window.wp.blockEditor});var kw,Dae,H2,oo,Ts=p(()=>{"use strict";kw=l(D(),1),Dae={on:!1,available:!1,body:null,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{}},H2=(0,kw.createContext)(Dae),oo=()=>(0,kw.useContext)(H2)});function Pw(e,t,n){if(!t.url)return t.alt||n.alt;if(Ps(t.url)===Ps(n.url))return t.alt;let o=P$.get(Ps(t.url));return t.alt&&t.alt===o?n.alt:(Cw(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function I$({at:e,url:t,alt:n,describe:o}){let r=(0,$r.useSyncExternalStore)(s=>(F2.add(s),()=>F2.delete(s)),()=>B2.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,pt.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,$t.__)("Description of the new picture","spacepress-admin"),children:[(0,pt.jsx)("p",{role:"status",children:n?(0,$t.sprintf)((0,$t.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,$t.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,pt.jsxs)("div",{children:[i&&(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Cw(e),o(i)},children:(0,$t.sprintf)((0,$t.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Cw(e),o("")},children:(0,$t.__)("Clear it","spacepress-admin")}),(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Cw(e),children:n?(0,$t.__)("Keep it","spacepress-admin"):(0,$t.__)("Leave it empty","spacepress-admin")})]})]})}function k$(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Hae(e){let[t,n]=(0,$r.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>k$(r.contentDocument,window.location.origin))),[o]=(0,$r.useState)(e);return(0,$r.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Vae).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?k$(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Iw({value:e,of:t,choose:n,back:o}){let r=Hae(oo().links),[i,s]=(0,$r.useState)(!1),{createErrorNotice:a}=(0,Tw.useDispatch)(T$.store),{library:d,upload:c}=(0,Tw.useSelect)(m=>({library:m(C$.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:m(E$.store).getSettings().mediaUpload}),[]);(0,$r.useEffect)(()=>{for(let m of d??[])P$.set(Ps(m.source_url),m.alt_text??"")},[d]);let f=(0,$r.useMemo)(()=>{let m=new Map;for(let h of d??[])m.set(Ps(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[Ps(h.url),m.get(Ps(h.url))??h]),...m]).values())},[r,d]),u=e&&Ps(e);function g(m){!m?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:m,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,$t.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,pt.jsxs)("div",{className:"studio-pictures",children:[(0,pt.jsxs)("header",{children:[(0,pt.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,$t.__)("Back","spacepress-admin"),onClick:o,children:(0,pt.jsx)(Ew.Icon,{icon:wi,size:18})}),(0,pt.jsx)("h2",{children:(0,$t.__)("Pictures","spacepress-admin")}),c&&(0,pt.jsx)(Ew.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:m=>g(m.currentTarget.files),children:i?(0,$t.__)("Uploading","spacepress-admin"):(0,$t.__)("Upload","spacepress-admin")})]}),t&&(0,pt.jsx)(I$,{...t,url:e}),(0,pt.jsx)("ul",{children:f.map(({thumb:m,...h})=>(0,pt.jsx)("li",{children:(0,pt.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":Ps(h.url)===u,onClick:()=>n(h),children:(0,pt.jsx)("img",{src:m,alt:"",loading:"lazy"})})},h.url))}),!f.length&&d!==null&&(0,pt.jsx)("p",{className:"studio-hint",children:(0,$t.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function cm({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,pt.jsxs)(pt.Fragment,{children:[t&&(0,pt.jsx)("div",{className:"studio-picture",children:(0,pt.jsx)("img",{src:t,alt:""})}),(0,pt.jsxs)("div",{className:"studio-pair",children:[(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,$t.__)("Replace","spacepress-admin"):(0,$t.__)("Choose picture","spacepress-admin")}),t&&r&&(0,pt.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,$t.__)("Remove","spacepress-admin")})]}),e&&i&&(0,pt.jsx)(I$,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,pt.jsxs)("label",{className:"studio-row",children:[(0,pt.jsx)("span",{children:(0,$t.__)("Describe","spacepress-admin")}),(0,pt.jsx)("input",{type:"text",value:n??"",placeholder:(0,$t.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var $r,Ew,C$,Tw,E$,$t,T$,pt,B2,F2,Cw,P$,Ps,Vae,j2=p(()=>{"use strict";$r=l(D(),1),Ew=l(st(),1),C$=l(St(),1),Tw=l(Ce(),1),E$=l(kn(),1),$t=l(ke(),1);Ge();T$=l(xr(),1);Ts();pt=l(k(),1),B2=new Map,F2=new Set,Cw=(e,t)=>{t?B2.set(e,t):B2.delete(e);for(let n of F2)n()},P$=new Map,Ps=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Vae=12});function Zd({label:e,className:t,children:n}){return(0,vo.jsx)("div",{role:"group","aria-label":e,className:X("studio-pill",t),children:n})}function oc({label:e,value:t,options:n,onChange:o,className:r}){return(0,vo.jsx)("div",{role:"group","aria-label":e,className:X("studio-segments",r),children:n.map(i=>(0,vo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var N$,Nw,vo,M$,A$,O$,gt,Is=p(()=>{"use strict";N$=l(D(),1);Re();Nw=l(st(),1),vo=l(k(),1),M$=(0,vo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),A$=(0,vo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),O$=(0,vo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,vo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,N$.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,vo.jsx)(Nw.Tooltip,{text:n,delay:500,children:(0,vo.jsxs)("button",{ref:d,type:"button",...a,className:X("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,vo.jsx)(Nw.Icon,{icon:t,size:o}),s]})})})});function L$({fields:e,values:t,sections:n},o){let r=window.spInline?.alt?.(e,o);if(r)return r;let i=n?.flat().find(c=>c.includes(o))?.filter(c=>e[c]?.kind==="text"&&/ alt$/i.test(e[c].label??""))??[];if(i.length===1)return i[0];let s=o.split(".").slice(0,-1).join("."),a=s?z2(e,s)?.fields:e,d=Object.entries(a??{}).filter(([c,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(c)&&typeof rc(t,[s,c].filter(Boolean).join("."))!="object");return d.length===1?[s,d[0][0]].filter(Boolean).join("."):null}function D$({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,ro.__)("On","spacepress-admin"),a=(0,ro.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(u=>({value:u,label:u})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),f=u=>o(t.kind==="boolean"?!!u:u);return(0,Ue.jsxs)("div",{className:"studio-row",children:[(0,Ue.jsx)("span",{"aria-hidden":"true",children:r}),(0,Ue.jsx)("div",{children:d.length<=3?(0,Ue.jsx)(oc,{label:r,value:c,onChange:f,options:d.map(u=>({...u,content:u.label}))}):(0,Ue.jsx)("select",{"aria-label":r,value:c,onChange:u=>f(u.target.value),children:d.map(u=>(0,Ue.jsx)("option",{value:u.value,children:u.label},u.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Ue.jsxs)("label",{className:"studio-row is-tall",children:[(0,Ue.jsx)("span",{children:r}),(0,Ue.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Ue.jsxs)("label",{className:"studio-row",children:[(0,Ue.jsx)("span",{children:r}),(0,Ue.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?Number(s.target.value)||0:s.target.value)})]})}function Bae({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Ue.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Ue.jsxs)("header",{children:[(0,Ue.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Ue.jsxs)("details",{children:[(0,Ue.jsx)("summary",{children:n}),(0,Ue.jsx)("ul",{children:o.map(r=>(0,Ue.jsx)("li",{children:r},r))})]}):(0,Ue.jsx)("p",{children:n})]})}function Fae({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(f=>/^\d+$/.test(f));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),s=rc(t.values,r);if(!Array.isArray(s)||!(i in s))return null;let a=z2(t.fields,r)?.minItems??0,d=f=>{let u=s.slice();f(u),t.onChange(r,u)},c=f=>d(u=>u.splice(f,0,...u.splice(i,1)));return(0,Ue.jsxs)("div",{className:"studio-row",children:[(0,Ue.jsx)("span",{"aria-hidden":"true",children:(0,ro.sprintf)((0,ro.__)("Item %1$d of %2$d","spacepress-admin"),i+1,s.length)}),(0,Ue.jsxs)("div",{role:"group","aria-label":(0,ro.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Ue.jsx)(gt,{icon:fr,label:(0,ro.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(i-1)}),(0,Ue.jsx)(gt,{icon:yi,label:(0,ro.__)("Move item down","spacepress-admin"),disabled:i===s.length-1,onClick:()=>c(i+1)}),(0,Ue.jsx)(gt,{icon:ps,label:(0,ro.__)("Duplicate item","spacepress-admin"),onClick:()=>d(f=>f.splice(i+1,0,structuredClone(f[i])))}),(0,Ue.jsx)(gt,{icon:Al,label:(0,ro.__)("Remove item","spacepress-admin"),disabled:s.length<=a,onClick:()=>d(f=>f.splice(i,1))})]})]})}function H$(e){let{body:t,active:n,fields:o,values:r,onChange:i,...s}=e,{setField:a,whole:d,setWhole:c}=oo(),f=(0,V$.useRegistry)(),u=d==="all"?null:n,[g,m]=(0,Ns.useState)(null),[h,w]=(0,Ns.useState)(!1),b=(0,Ns.useRef)(n);(0,Ns.useEffect)(()=>{b.current!==n&&(m(null),w(!1),c(null)),b.current=n},[n,c]);let x=u?.path??null,y=x?z2(o,x):void 0,_=y&&y.kind!=="list"&&y.kind!=="object"?y:void 0,v=_&&d!=="section"?_.label??null:null,S=(e.sections?.length??0)>1?e.sections.findIndex(N=>N.flat().includes(x?.split(".")[0]??"")):-1,C=S<0?void 0:vw(e.sections[S],o,r,S).title;(0,Ns.useEffect)(()=>(a(v===null?null:{label:v,section:C}),()=>a(null)),[a,v,C]),(0,Ns.useEffect)(()=>{if(!x||!t)return;let N=CSS.escape(x),j=()=>{let V=t.querySelector(`[data-sp-edit-media="${N}"], [data-sp-edit="${N}"], [data-sp-edit-url="${N}"]`);V&&!V.hasAttribute("data-studio-chosen")&&V.setAttribute("data-studio-chosen","")};j();let B=new MutationObserver(j);return B.observe(t,{childList:!0,subtree:!0}),()=>{B.disconnect();for(let V of t.querySelectorAll("[data-studio-chosen]"))V.removeAttribute("data-studio-chosen")}},[x,t]);let E=N=>window.location.search+N,T=N=>String(rc(r,N)??""),I=g&&L$(e,g.path);if(g)return(0,Ue.jsx)(Iw,{value:T(g.path)||g.value,back:()=>m(null),of:I?{at:E(g.path),alt:T(I),describe:N=>i(I,N)}:void 0,choose:({url:N,alt:j})=>{let B=I&&Pw(E(g.path),{url:T(g.path),alt:T(I)},{url:N,alt:j});if(!I||B===T(I))return g.choose(N);let V=g.path.split(".").slice(0,-1).join("."),F=G=>G.split(".").at(-1);if(V)return i(V,{...rc(r,V),[F(g.path)]:N,[F(I)]:B});f.batch(()=>{i(g.path,N),i(I,B)})}});let A=(N,j,B)=>m({path:B,choose:j,value:N}),R=(0,Ue.jsx)(_w,{...s,active:u,fields:o,values:r,onChange:i,renderMedia:({value:N,label:j,onSelect:B})=>(0,Ue.jsx)(cm,{url:N||void 0,replace:()=>A(N,B,j)})}),L=Object.entries(o).filter(([N,j])=>(j.kind==="choice"||j.kind==="boolean")&&N!==x),M=Object.keys(o).length-(_?1:L.length);if(d==="section"&&_||!_&&(u?.path===null||(e.sections?.length??0)>1))return R;let O=x&&_?.kind==="media"?L$(e,x):null,P=x&&_?.kind==="media"?String(rc(r,x)??""):"";return(0,Ue.jsxs)(Ue.Fragment,{children:[e.held?.length?(0,Ue.jsx)("p",{className:"studio-hint",children:(0,ro.sprintf)((0,ro.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,x&&_&&(_.kind==="media"?(0,Ue.jsx)(cm,{at:E(x),url:P||void 0,alt:O?String(rc(r,O)??""):void 0,replace:()=>A(P,N=>i(x,N),x),remove:()=>i(x,""),describe:O?N=>i(O,N):void 0}):(0,Ue.jsx)(D$,{path:x,field:_,value:rc(r,x),change:N=>i(x,N)})),x&&(0,Ue.jsx)(Fae,{path:x,props:e}),_?.shared&&!_.shared.alone&&(0,Ue.jsx)(Bae,{shared:_.shared,children:e.renderShared?.(_.shared)}),!_&&L.map(([N,j])=>(0,Ue.jsx)(D$,{path:N,field:j,value:r[N],change:B=>i(N,B)},N)),M>0&&(0,Ue.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":h,onClick:()=>w(!h),children:h?(0,ro.__)("Hide other fields","spacepress-admin"):(0,ro.__)("All fields of this section","spacepress-admin")}),h&&R]})}var Ns,V$,ro,Ue,rc,z2,B$=p(()=>{"use strict";Ns=l(D(),1);V2();V$=l(Ce(),1),ro=l(ke(),1);Ge();Ts();j2();Is();Ue=l(k(),1),rc=(e,t)=>t.split(".").reduce((n,o)=>n?.[o],e),z2=(e,t)=>t.split(".").reduce((n,o)=>n?.kind==="list"?n.item:n?.fields?.[o],{kind:"object",fields:e})});function Uae(e){let{on:t,body:n}=oo(),o={...e,renderMedia:jae,renderShared:zae};return t?(0,Uo.jsx)(H$,{...o,body:n}):(0,Uo.jsx)(_w,{...o})}var Aw,U2,Mw,F$,j$,Uo,jae,zae,z$=p(()=>{"use strict";V2();Aw=l(kn(),1),U2=l(Jl(),1),Mw=l(ke(),1),F$=l(Ce(),1),j$=l(Ai(),1);Ht();xw();B$();Ts();Uo=l(k(),1),jae=({value:e,onSelect:t})=>(0,Uo.jsxs)(Uo.Fragment,{children:[e&&(0,Uo.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,Uo.jsx)(Aw.MediaUploadCheck,{children:(0,Uo.jsx)(Aw.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,Uo.jsx)(Fn,{...dn("secondary","compact"),onClick:n,children:e?(0,Mw.__)("Replace image","spacepress-admin"):(0,Mw.__)("Choose image","spacepress-admin")})})})]}),zae=({id:e,name:t})=>e?(0,Uo.jsx)(s$,{id:e,name:t},e):null;(0,U2.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,F$.select)(j$.store).getCurrentPostType()==="sp_tsx_page"?(0,Mw.__)("Content","spacepress-admin"):e);(0,U2.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,Uo.jsx)(Uae,{...t}))});function U$(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function Wae(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),U$(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),U$(r,i),o.append(i)}return o}function Ow(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function q$(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return Wae(e,n);if(!G$.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=Ow(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=q$(e,a);d&&r.append(d)}return r}function Y$(e){return Array.from(e.attributes).filter(({name:t})=>$ae.test(t))}function W$(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:f}of Y$(d))c==="class"?d.classList.forEach(u=>o.add(u)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,f);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function W2(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function $$(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function $2(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function Gae(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function qae(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,f){for(let u of Array.from(c.childNodes))if(u===r[0])f.append(s);else if(a.has(u)){let g=u,m=e.createElement(G$.has(g.localName)?g.localName:"div");for(let{name:h,value:w}of Y$(g))m.setAttribute(h,w);f.append(m),d(g,m)}else if(!n){let g=q$(e,u);g&&f.append(g)}}return d(o.content,i),{root:i,page:s}}function Yae(e,t,n,o){let r=e.ownerDocument,i=qae(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),f=c.length===1?c[0]:null,u=r.createElement("div");u.hidden=!0,f?f.replaceWith(u):a.before(u),d.push(u);let g=W2(u,s),m=W2(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let S=v.dataset.spImageField;if(!S||!Object.hasOwn(o.fields,S))continue;let C=r.createElement("span");C.style.display="contents",v.replaceWith(C),h.push({target:C,field:S,kind:o.fields[S],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(C)}let w=new Set([s]);for(let v of d){w.add(v);for(let S of W2(v,s))w.add(S)}for(let v of w)if(!d.includes(v))for(let S of Array.from(v.children))w.has(S)||S.setAttribute("inert",""),S!==a&&S.setAttribute(S.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=Gae(e,b);function y(v,S,C){return $$(e,v,E=>{let T=r.createComment("");E.before(T),b.set(E,T),S===a?$2(E,a,null):$2(E,S.parentNode,S);let I=W$(E,C.slice(-1));return()=>{I(),b.delete(E),e.contains(E)&&$2(E,e,T),T.remove()}})}let _=[y(".is-root-container",a,m),y(".editor-visual-editor__post-title-wrapper",u,g)];return f&&_.push($$(e,".editor-visual-editor__post-title-wrapper > h1",v=>W$(v,[f],!1))),o&&o.mount(h),()=>{_.forEach(v=>v()),x(),s.remove()}}function Xae(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function Jae(e){let t=[];for(let{sheet:n}of e.querySelectorAll(Zae))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Lw(e,t,n,o=!1,r){let i=G2(e,n);return i?.render(t,o,r),i?.dispose}function G2(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(x,y=!1,_){i=()=>{o?.();let v=x?Yae(e,x,y,_):void 0,S=Xae(n);o=()=>{S(),v?.()}},d()}let a=!1;function d(){r||a||(i?.(),i=void 0)}function c(){r--,d()}function f(x){a=x.type==="compositionstart",a||setTimeout(d)}n.addEventListener("compositionstart",f),n.addEventListener("compositionend",f);let u=n.createElement("style");u.textContent=Kae+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(u);let g,m=t.map(x=>{let y=n.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{g??=Jae(n),c()},y.onerror=c,n.head.append(y),y}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",f),n.removeEventListener("compositionend",f),i=void 0,o?.(),u.remove(),g?.(),h&&e.classList.remove("spacepress-app");for(let x of m)x.onload=x.onerror=null,x.remove()}function b(x,y){return x===e&&y.length===t.length&&y.every((_,v)=>_===t[v])}return{matches:b,render:s,dispose:w}}function Dw(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var G$,$ae,Kae,Zae,Vw=p(()=>{"use strict";G$=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));$ae=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;Kae=`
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
`;Zae=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function Y2(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function dm(e){return Y2(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Qae(e){return Y2(e)?dm({...dm(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function X$({postType:e,postId:t,slot:n,interact:o}){let r=(0,jw.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:f,writable:u,loaded:g}=(0,jw.useSelect)(b=>{let x=b(Hw.store),y=x.getEntityRecord("postType",e,t),_=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&Y2(y.meta)?y.meta:void 0,S=_&&Object.hasOwn(_,i)?_[i]:v?.[i],C=s==="media"&&typeof S=="number"&&S>0?x.getEntityRecord("postType","attachment",S):null;return{loaded:!!v,value:S,attachment:C,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),m=g?s==="media"?Qae(f):dm(c):dm(d),h=Ow(m.src),w=h&&(0,Fw.jsx)("img",{className:d.className,src:h,alt:m.alt??"",width:m.width,height:m.height});return!u||o?(0,q2.createPortal)(w,a):(0,Fw.jsx)(v2,{allowedTypes:["image"],render:({open:b})=>(0,q2.createPortal)((0,Fw.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,Bw.__)("Replace image","spacepress-admin"):(0,Bw.__)("Add image","spacepress-admin"),children:w||(0,Bw.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!Ow(x.url))return;let y=r.select(K$.store),_=r.select(Hw.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||_.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=_.getEntityRecordEdits("postType",e,t)?.meta,{width:S,height:C}=dm(x.media_details),E=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof S=="number"&&{width:S},...typeof C=="number"&&{height:C}};r.dispatch(Hw.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:E}})}})}var q2,jw,Hw,K$,Bw,Fw,Z$=p(()=>{"use strict";q2=l(Se(),1),jw=l(Ce(),1),Hw=l(St(),1),K$=l(Ai(),1),Bw=l(ke(),1);hw();Vw();Fw=l(k(),1)});import{speak as Q$}from"@wordpress/a11y";function K2(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function pm(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!K2(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function ele({target:e,source:t,position:n,finish:o}){let r=(0,_r.useSelect)(Di.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,_r.useDispatch)(Di.store),{setIsInserterOpened:c}=(0,_r.useDispatch)(zw.store),f=(0,_r.useSelect)(w=>pm(w(Di.store),e,t,n),[e,t,n]);if(!f)return null;function u(){let w=pm(r,e,t,n);w&&(o(),t?(a([t],r.getBlockRootClientId(t),w.root,w.index),d(t),Q$((0,hn.__)("Block moved.","spacepress-admin"))):c({rootClientId:w.root,insertionIndex:w.index}))}let g=()=>void s(f.root,f.marker),m=()=>void i(),h={before:t?(0,hn.__)("Move before","spacepress-admin"):(0,hn.__)("Insert before","spacepress-admin"),inside:t?(0,hn.__)("Move inside","spacepress-admin"):(0,hn.__)("Insert inside","spacepress-admin"),after:t?(0,hn.__)("Move after","spacepress-admin"):(0,hn.__)("Insert after","spacepress-admin")};return(0,Cn.jsx)(Gr.MenuItem,{icon:{before:fr,inside:NR,after:yi}[n],onFocus:g,onBlur:m,onMouseEnter:g,onMouseLeave:m,onClick:u,children:h[n]})}function J$({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,_r.useDispatch)(Di.store),i=(0,_r.useSelect)(d=>d(Di.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Jd.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Cn.jsxs)(Gr.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,hn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Cn.jsx)(Di.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function eG(){let[e,t]=(0,Jd.useState)(null),[n,o]=(0,Jd.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,_r.useDispatch)(Di.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,_r.useDispatch)(zw.store),d=(0,_r.useSelect)(x=>x(zw.store).isInserterOpened(),[]),{target:c,parent:f,children:u,canMove:g,validSource:m}=(0,_r.useSelect)(x=>{let y=x(Di.store),_=y.getSelectedBlockClientId(),v=C=>y.getBlockEditingMode(C)!=="disabled",S=_&&v(_)?_:null;return{target:S,parent:S&&y.getBlockParents(S,!0).find(v),children:S&&n&&!y.areInnerBlocksControlled(S)?y.getBlockOrder(S):null,canMove:n&&S&&K2(y,S),validSource:!e||K2(y,e)}},[e,n]);(0,Jd.useEffect)(()=>{m?e&&c&&c!==e&&o(!0):t(null)},[e,c,m]);function h(){i(),o(!1)}function w(){t(null),h()}function b(x){h(),r(x)}return(0,Cn.jsx)(Gr.DropdownMenu,{label:e?(0,hn.__)("Place block","spacepress-admin"):(0,hn.__)("Block placement","spacepress-admin"),text:e?(0,hn.__)("Place","spacepress-admin"):void 0,icon:Lx,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Cn.jsxs)(Cn.Fragment,{children:[c&&c!==e&&(0,Cn.jsxs)(Gr.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Cn.jsx)(ele,{target:c,source:e,position:x,finish:w},x)),!e&&g&&(0,Cn.jsx)(Gr.MenuItem,{icon:Lx,info:(0,hn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),Q$((0,hn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,hn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Cn.jsx)(Gr.MenuItem,{onClick:()=>{w(),r(e)},children:(0,hn.__)("Cancel move","spacepress-admin")}),(0,Cn.jsxs)(Gr.MenuGroup,{label:(0,hn.__)("Select","spacepress-admin"),children:[f&&(0,Cn.jsx)(J$,{id:f,choose:b}),u?.map((x,y)=>(0,Cn.jsx)(J$,{id:x,index:y,choose:b},x)),(0,Cn.jsx)(Gr.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,hn.__)("Open List View","spacepress-admin")})]})]})})}var Jd,Di,Gr,_r,zw,hn,Cn,X2=p(()=>{"use strict";Jd=l(D(),1),Di=l(kn(),1),Gr=l(st(),1),_r=l(Ce(),1),zw=l(Ai(),1),hn=l(ke(),1);Ge();Cn=l(k(),1)});var Vi=ut((sYe,tG)=>{"use strict";tG.exports=window.wp.blocks});function tle(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function nG({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Qd.useState)(null),[s,a]=(0,Qd.useState)(null),d=(0,ep.useSelect)(Uw.store),{selectBlock:c,duplicateBlocks:f,mergeBlocks:u}=(0,ep.useDispatch)(Uw.store),{setIsListViewOpened:g}=(0,ep.useDispatch)(Z2.store),{order:m,current:h,multiple:w,canDuplicate:b,listOpen:x}=(0,ep.useSelect)(v=>{let S=v(Uw.store),C=S.getBlockOrder(),E=S.getSelectedBlockClientId(),I=[E&&S.getBlockHierarchyRootClientId(E),s,C[n??0],C[0]].find(R=>R!=null&&C.includes(R)),A=I&&S.getBlockName(I);return{order:C,current:I,multiple:S.hasMultiSelection(),canDuplicate:A&&S.getBlockEditingMode(I)==="default"&&(0,Ww.hasBlockSupport)(A,"multiple",!0)&&S.canInsertBlockType(A,""),listOpen:v(Z2.store).isListViewOpened()}},[s,n]),y=(r??t)&&!w;if((0,Qd.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Qd.useLayoutEffect)(()=>{if(!y||!h)return;let v=e.ownerDocument,S=v.createElement("style"),C='[data-block="'+CSS.escape(h)+'"]';S.textContent=`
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
			`),v.head.append(S),e.dataset.spFocus=t?"deck":"section";let E=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let I=T.key==="Backspace",A=I?-1:1;if(!d.getAdjacentBlockClientId(h,A))return;let R=tle(v,I);if(!R||R!==h&&d.getBlockRootClientId(R)!==h)return;let L=R!==h&&d.getAdjacentBlockClientId(R,A);if(L&&I)return;T.preventDefault();let M=d.getBlockName(R);L&&M&&d.canRemoveBlock(R)&&d.canRemoveBlock(L)&&(0,Ww.getBlockType)(M)?.merge&&u(R,L)};return e.addEventListener("keydown",E,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",E,!0),S.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+C)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,u]),!h||m.length<2&&!y&&!t)return null;let _=m.indexOf(h);return(0,Sr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:TR,label:t?(0,Hi.__)("Focus slide","spacepress-admin"):(0,Hi.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,Sr.jsxs)(Sr.Fragment,{children:[(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Tl,label:t?(0,Hi.__)("Previous slide","spacepress-admin"):(0,Hi.__)("Previous section","spacepress-admin"),disabled:_===0,onClick:()=>void c(m[_-1],null)}),(0,Sr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Hi.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void g(!x),children:(0,Sr.jsxs)("span",{"aria-live":"polite",children:[_+1," / ",m.length]})}),(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Hu,label:t?(0,Hi.__)("Next slide","spacepress-admin"):(0,Hi.__)("Next section","spacepress-admin"),disabled:_===m.length-1,onClick:()=>void c(m[_+1],null)}),o&&b&&(0,Sr.jsx)(ot,{variant:"minimal",tone:"neutral",icon:rk,label:t?(0,Hi.__)("Duplicate slide","spacepress-admin"):(0,Hi.__)("Duplicate section","spacepress-admin"),onClick:()=>void f([h])})]})]})}var Qd,Uw,Ww,ep,Z2,Hi,Sr,oG=p(()=>{"use strict";Qd=l(D(),1),Uw=l(kn(),1),Ww=l(Vi(),1),ep=l(Ce(),1),Z2=l(Ai(),1),Hi=l(ke(),1);Ge();Ht();Sr=l(k(),1)});var $w=ut((dYe,rG)=>{"use strict";rG.exports=window.wp.preferences});function Yw(e){return(0,qw.useSelect)(t=>!!t(J2.store).get(np,e),[e])}function aG(e,t,n,o){let[r,i]=(0,As.useState)("design"),[s,a]=(0,As.useState)(!1);(0,As.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function f(g){g!=="interact"&&i(g),a(g==="interact")}(0,As.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let g=d?e.ownerDocument.createElement("style"):null;return g&&(g.textContent=`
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
			`,e.ownerDocument.head.append(g)),()=>{g?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,As.useLayoutEffect)(()=>{if(!e||o)return;let g=e.ownerDocument.createElement("style");return g.textContent=nle,e.ownerDocument.head.append(g),()=>g.remove()},[e,o]);let u=Yw("markFields");return(0,As.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",u&&c==="content")},[e,o,u,c]),{mode:c,fixed:d,choose:f,exit:()=>a(!1)}}function lG({mode:e,choose:t}){let n={content:{icon:Ek,title:(0,Ms.__)("Content","spacepress-admin"),info:(0,Ms.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:ma,title:(0,Ms.__)("Design","spacepress-admin"),info:(0,Ms.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:md,title:(0,Ms.__)("Interact","spacepress-admin"),info:(0,Ms.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,tp.jsx)(Fa.DropdownMenu,{label:(0,Ms.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:Bo,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,tp.jsx)(Fa.MenuGroup,{children:["content","design","interact"].map(r=>(0,tp.jsx)(Fa.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function cG({body:e,exit:t}){return(0,As.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,tp.jsx)("div",{className:"spacepress-interact-exit",children:(0,tp.jsx)(Fa.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,Ms.__)("Back to editing","spacepress-admin")})})}var As,Fa,Ms,qw,J2,tp,np,ic,iG,sG,Gw,nle,Q2=p(()=>{"use strict";As=l(D(),1),Fa=l(st(),1),Ms=l(ke(),1);Ge();qw=l(Ce(),1),J2=l($w(),1),tp=l(k(),1),np="spacepress-admin";(0,qw.dispatch)(J2.store).setDefaults(np,{markFields:!0,pageStyles:!0});ic=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",iG="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",sG="[data-sp-shared][data-sp-shared]",Gw=":not(:focus-visible, :hover, [data-sp-revealed])",nle=`
	${ic} [data-sp-edit] { cursor: text }
	${ic} :is([data-sp-edit], [data-sp-edit-media], ${iG}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${ic} :is([data-sp-edit], [data-sp-edit-media])${Gw},
	body[data-sp-mark-fields] ${ic} ${iG}${Gw} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${ic} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Gw} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${ic} ${sG}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${ic} ${sG}${Gw} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function eE(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function fG(e,t){return t.isValid&&eE(e,t.clientId)&&(0,_o.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>fG(e,n))}function dG(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>eE(e,i)))return{};let o=new Set(t.filter(i=>(0,_o.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,_o.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&fG(e,s)&&e.getBlockParents(i).every(a=>eE(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function pG(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,_o.createBlock)(e,o)}function mG(e){let[t,n]=(0,sc.useState)(!1),[o]=(0,sc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,pn.jsxs)(pn.Fragment,{children:[(0,pn.jsx)(ot,{variant:"minimal",tone:"neutral",icon:ud,label:(0,Os.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,pn.jsx)(ole,{names:o,...e,close:()=>n(!1)})]}):null}function ole({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,sc.useState)(""),[s,a]=(0,sc.useState)(),d=(0,um.useSelect)(op.store),{insertBlocks:c}=(0,um.useDispatch)(op.store),f=(0,um.useSelect)(b=>dG(b(op.store),e),[e]),u=Object.entries(f).flatMap(([b,x])=>{let y=(0,_o.getBlockType)(b);if(!y)return[];let _=x&&(_o.getBlockLabel??_o.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,_].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:_,block:x}]:[]}),g=u.find(b=>b.name===s)??u[0],m=(0,sc.useMemo)(()=>g&&pG(g.name,g.block),[g?.name,g?.block]),h=(0,uG.useRefEffect)(b=>Dw(b,".block-editor-block-preview__content iframe",x=>Lw(x,t,n,!0)),[t,n]);function w(){let b=dG(d,e);if(!g||!Object.hasOwn(b,g.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),_=pG(g.name,b[g.name]);o(),c([(0,_o.cloneSanitizedBlock)(_)],x,y,!0,null)}return(0,pn.jsx)(rp.Modal,{title:(0,Os.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,pn.jsxs)("div",{className:"spacepress-components",children:[(0,pn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,pn.jsx)(rp.SearchControl,{label:(0,Os.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,pn.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:b,title:x,label:y})=>(0,pn.jsxs)("button",{type:"button","aria-pressed":g.name===b,onClick:()=>a(b),children:[x,y&&y!==x&&(0,pn.jsx)("span",{children:y})]},b))})]}),m?(0,pn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,pn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,pn.jsx)(op.BlockPreview,{blocks:m},g.name)}),(0,pn.jsx)(rp.Button,{variant:"primary",onClick:w,children:(0,Os.sprintf)((0,Os.__)("Insert %s","spacepress-admin"),g.title)})]}):(0,pn.jsx)("p",{role:"status",children:r?(0,Os.__)("No matching components.","spacepress-admin"):(0,Os.__)("No components can be inserted here.","spacepress-admin")})]})})}var sc,op,_o,uG,rp,um,Os,pn,gG=p(()=>{"use strict";sc=l(D(),1),op=l(kn(),1),_o=l(Vi(),1),uG=l(Ho(),1);Vw();rp=l(st(),1),um=l(Ce(),1),Os=l(ke(),1);Ge();Ht();pn=l(k(),1)});import{errorMessage as rle}from"@spacepress-admin/admin-toolkit";function bG({postId:e,postType:t}){let[n,o]=(0,ac.useState)(!1);return t!=="page"?null:(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)(ot,{variant:"minimal",tone:"neutral",icon:ps,label:(0,Rr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,bn.jsx)(ile,{postId:e,close:()=>o(!1)},e)]})}function ile({postId:e,close:t}){let[n,o]=(0,ac.useState)(""),[r,i]=(0,ac.useState)(""),[s,a]=(0,ac.useState)(!1),[d,c]=(0,ac.useState)(""),[f,u]=(0,ac.useState)("");async function g(){if(!(s||!n.trim())){a(!0),c("");try{let m=await(0,hG.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});u(m.edit)}catch(m){c(rle(m,(0,Rr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,bn.jsx)(Bi.Modal,{title:f?(0,Rr.__)("Draft created","spacepress-admin"):(0,Rr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:f?(0,bn.jsxs)(bn.Fragment,{children:[(0,bn.jsx)("p",{children:(0,Rr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,bn.jsx)(Bi.Button,{variant:"primary",href:f,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Rr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,bn.jsxs)("form",{onSubmit:m=>{m.preventDefault(),g()},children:[(0,bn.jsx)("p",{children:(0,Rr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,bn.jsx)(Bi.Notice,{status:"error",isDismissible:!1,children:d}),(0,bn.jsx)(Bi.TextControl,{label:(0,Rr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,bn.jsx)(Bi.TextControl,{label:(0,Rr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Rr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,bn.jsx)(Bi.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Rr.__)("Create draft","spacepress-admin")})]})})}var ac,hG,Bi,Rr,bn,xG=p(()=>{"use strict";ac=l(D(),1),hG=l(Ir(),1),Bi=l(st(),1);Ge();Rr=l(ke(),1);Ht();bn=l(k(),1)});import{SiteIconBackButton as sle}from"@spacepress-admin/admin-toolkit";function nE(){if(jr()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Na()??"/")}function wG({postType:e}){let t=Ud();return(0,yG.useSelect)(o=>!!o(Le).getDashboardContext().inplace,[])?(0,Kw.jsx)(gt,{icon:wi,label:(0,tE.__)("Back to page","spacepress-admin"),onClick:nE}):t?t.compact?(0,Kw.jsx)(gt,{icon:wi,label:(0,tE.__)("Go back","spacepress-admin"),onClick:()=>Kl("admin")}):null:(0,Kw.jsx)(sle,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!pw()})}var yG,tE,Kw,oE=p(()=>{"use strict";yG=l(Ce(),1),tE=l(ke(),1);Ge();Ss();sw();Qf();yo();Ni();Is();Kw=l(k(),1)});import{unlock as kG}from"@spacepress-admin/admin-toolkit";function TG(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function _G(e,t){return TG(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function PG(e,t,n){let o=(0,Fi.useSelect)(N=>N(Le).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,xn.useState)(null),[a,d]=(0,xn.useState)(null),c=Yw("pageStyles"),[f,u]=(0,xn.useState)(null),g=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:m,slug:h}=(0,Fi.useSelect)(N=>{let j=g&&N(CG.store).getEntityRecord("postType",e,t);return{status:j&&"status"in j?j.status:void 0,slug:j&&"slug"in j?j.slug:void 0}},[g,e,t]),w=g&&f?.postId===t&&f.postType===e?f:null,b=(0,xn.useMemo)(()=>w?.styles.length?w.styles:r?.styles??cle,[w,r]);(0,xn.useEffect)(()=>{if(!g)return;let N=new AbortController;return(0,SG.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:N.signal}).then(j=>{N.signal.aborted||u(j)}).catch(()=>{N.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>N.abort()},[t,e,g,m,h]);let x=(0,xn.useRef)(null),y=(0,Fi.useSelect)(N=>{if(r?.block==null||x.current===r)return null;let j=N(qr.store);return j.getCurrentPostType()!==e||String(j.getCurrentPostId())!==t?null:N(Xw.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:_}=(0,Fi.useDispatch)(Xw.store),v=(0,Fi.useSelect)(N=>{let j=N(Xw.store);return!n&&e==="sp_tsx_page"&&!j.hasSelectedBlock()?j.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:S}=(0,Fi.useDispatch)(ale),{on:C}=oo(),E=(0,xn.useRef)(null);(0,xn.useEffect)(()=>{!v||E.current===t||(E.current=t,_(v,null),!C&&window.matchMedia("(min-width: 782px)").matches&&S("core","edit-post/block"))},[v,t,_,S,C]);let[T,I]=(0,xn.useState)([]),A=(0,xn.useRef)(void 0);(0,xn.useLayoutEffect)(()=>{if(I([]),!i||!c||!w&&!r){A.current?.dispose(),A.current=void 0;return}A.current?.matches(i,b)||(A.current?.dispose(),A.current=G2(i,b)),A.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:I}:void 0)},[i,r,w,c,b]);let R=(0,xn.useRef)(null),L=(0,xn.useRef)(null),M=(0,ip.useRefEffect)(N=>()=>{A.current?.dispose(),A.current=void 0;let B=Array.from(N.querySelectorAll(".is-root-container > [data-block]")).findIndex(V=>V.matches(".is-selected, .has-child-selected"));L.current=B<0?null:B},[]),O=(0,ip.useRefEffect)(N=>{if(!(!w&&!r))return Dw(N,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',j=>{let B=c?Lw(j,w?.layout,b):void 0,V=L.current??r?.block??null;R.current=V;let F=V===null?void 0:_G(j,V);return()=>{F?.(),B?.()}})},[c,r,w,b]),P=(0,ip.useRefEffect)(N=>{let j=R.current;if(j!=null)return R.current=null,_G(N,j);if(r?.block==null||x.current===r)return;let B=()=>{x.current=r};return TG(N,()=>w&&y?N.querySelector('[data-block="'+y+'"]'):null,V=>{V.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),y&&_(y,null)},B)},[r,w,y,_]);return{page:r,site:w,pageStyles:b,images:T,body:i,setBody:s,deck:a===r,styleRef:M,focusRef:P,revisionsRef:O}}function IG({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=oo(),d=(0,ip.useViewportMatch)("medium"),c=(0,Fi.useSelect)(m=>kG(m(qr.store)).isRevisionsMode(),[]),f=Yw("pageStyles"),{toggle:u}=(0,Fi.useDispatch)(EG.store),g=!!t?.layout||n.length>0;return(0,Lt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,ja.__)("Page editing","spacepress-admin"),children:[e?(0,Lt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:wi,label:(0,ja.__)("Back to page","spacepress-admin"),onClick:nE}):s,a.available&&!c&&(d?(0,Lt.jsx)(RG.Button,{size:"compact",onClick:a.showStudio,children:(0,ja.__)("Close editing tools","spacepress-admin")}):(0,Lt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Pl,label:(0,ja.__)("Close editing tools","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Lt.jsx)(lG,{...i}),!d&&!c&&(0,Lt.jsxs)(Lt.Fragment,{children:[(0,Lt.jsx)(qr.EditorHistoryUndo,{size:"compact"}),(0,Lt.jsx)(qr.EditorHistoryRedo,{size:"compact"})]}),(0,Lt.jsxs)(lle,{children:[i.mode==="content"&&(0,Lt.jsx)(vG,{scope:np,name:"markFields",label:(0,ja.__)("Mark editable text","spacepress-admin")}),g&&(0,Lt.jsx)(vG,{scope:np,name:"pageStyles",label:(0,ja.__)("Use page styles","spacepress-admin")})]}),c&&g&&(0,Lt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:wd,label:(0,ja.__)("Use page styles","spacepress-admin"),"aria-pressed":f,onClick:()=>void u(np,"pageStyles")}),e&&o&&!i.fixed&&(0,Lt.jsx)(nG,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Lt.jsxs)(Lt.Fragment,{children:[o&&(0,Lt.jsx)(mG,{layout:t?.layout,styles:n}),(0,Lt.jsx)(eG,{})]}),t?.canCopyPage&&(0,Lt.jsx)(bG,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Lt.jsx)(r$,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Lt.jsx)(qr.PostLastRevision,{})]})}var xn,SG,RG,qr,Xw,Fi,CG,ip,ja,EG,Lt,ale,vG,lle,cle,NG=p(()=>{"use strict";xn=l(D(),1),SG=l(Ir(),1);Vw();X2();oG();Q2();gG();xw();xG();oE();Ts();RG=l(st(),1);Ht();Ge();qr=l(Ai(),1),Xw=l(kn(),1),Fi=l(Ce(),1),CG=l(St(),1),ip=l(Ho(),1),ja=l(ke(),1),EG=l($w(),1);yo();Lt=l(k(),1),{interfaceStore:ale,MoreMenuPreferenceItem:vG,ViewMoreMenuGroup:lle}=kG(qr.privateApis);cle=[]});import{useNavigate as dle}from"@wordpress/route";import{errorMessage as ple}from"@spacepress-admin/admin-toolkit";function OG({close:e}){let t=(0,sp.useRegistry)(),n=dle(),{clearEntityRecordEdits:o}=(0,sp.useDispatch)(Qw.store),r=(0,sp.useSelect)(h=>h(Qw.store).__experimentalGetDirtyEntityRecords(),[]),i=r.flatMap(({kind:h,name:w,key:b,title:x})=>h==="postType"&&b!==void 0&&Object.hasOwn(MG,w)?[{name:w,key:b,title:x||(0,kr.__)("(no title)","spacepress-admin")}]:[]),s=r.length-i.length,[a,d]=(0,Zw.useState)(""),[c,f]=(0,Zw.useState)(!1),[u,g]=(0,Zw.useState)("");async function m(){if(!(c||!i.length)){f(!0),g("");try{let h=t.select(Qw.store),{id:w}=await(0,Jw.default)({path:AG,method:"POST",data:{title:a.trim()}});for(let{name:b,key:x}of i){let y=h.getEntityRecordNonTransientEdits("postType",b,x),{content:_}=y,v=typeof _=="function"?{...y,content:_(h.getEditedEntityRecord("postType",b,x))}:y;await(0,Jw.default)({path:`/wp/v2/${MG[b]}/${x}`,method:"POST",data:{...v,sp_review:w}})}await(0,Jw.default)({path:`${AG}/${w}/seal`,method:"POST",data:{count:i.length}}),t.batch(()=>{for(let{name:b,key:x}of i)Ur.delete(b+"/"+x),o("postType",b,x)}),e(),await new Promise(b=>setTimeout(b)),await n({to:"/reviews/"+w})}catch(h){g(ple(h,(0,kr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,Yr.jsx)(za.Modal,{title:(0,kr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{c||e()},isDismissible:!c,children:(0,Yr.jsxs)("form",{className:"spacepress-share-review",onSubmit:h=>{h.preventDefault(),m()},children:[(0,Yr.jsx)("p",{children:(0,kr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,Yr.jsx)("ul",{children:i.map(h=>(0,Yr.jsx)("li",{children:h.title},h.name+h.key))}),s>0&&(0,Yr.jsx)("p",{children:(0,kr.sprintf)((0,kr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",s,"spacepress-admin"),s)}),u&&(0,Yr.jsx)(za.Notice,{status:"error",isDismissible:!1,children:u}),(0,Yr.jsx)(za.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,kr.__)("Name","spacepress-admin"),value:a,onChange:d,placeholder:(0,kr.__)("June programme","spacepress-admin"),disabled:c}),(0,Yr.jsx)(za.Button,{type:"submit",variant:"primary",isBusy:c,disabled:c||!i.length,children:(0,kr.__)("Share","spacepress-admin")})]})})}var Zw,Jw,za,Qw,sp,kr,Yr,MG,AG,LG=p(()=>{"use strict";Zw=l(D(),1),Jw=l(Ir(),1),za=l(st(),1),Qw=l(St(),1),sp=l(Ce(),1),kr=l(ke(),1);Ni();Yr=l(k(),1),MG={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},AG="/spacepress-admin/v1/reviews"});import{unlock as ule}from"@spacepress-admin/admin-toolkit";function FG(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function DG(e){let t=String(e.id);return{key:Ii("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,HG.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,BG.__)("(no title)","spacepress-admin"),path:FG(e.link,e.status),saved:e.modified_gmt??""}}function jG({postType:e,postId:t},n,o){let r=n&&lc(e),i=(0,ap.useRegistry)(),[s,a]=(0,Wo.useState)(1),[d,c]=(0,Wo.useState)(""),f=Ii(e,t),{records:u,more:g,loading:m}=(0,ap.useSelect)(E=>{let T=[];if(!r)return{records:T,more:!1,loading:!1};let I=E(fm.store),A=P=>["postType","page",P],R=rE,L=!1;for(let P=1;P<=s;P++)R={...rE,page:P,...d&&{search:d}},T.push(...I.getEntityRecords(...A(R))??[]),L||=!I.hasFinishedResolution("getEntityRecords",A(R));let M=new Set(T.map(({id:P})=>P));for(let P of[f,...o]){let N=P.startsWith("page/")?Number(P.slice(5)):0,j=N&&!M.has(N)&&I.getEntityRecord("postType","page",N);j&&T.push(j)}let O=ule(I).getEntityRecordsPermissions("postType","page",T.map(({id:P})=>P));return{records:T.filter((P,N)=>O[N]?.update),more:(I.getEntityRecordsTotalPages(...A(R))??1)>s,loading:L}},[r,s,d,f,o]),[{react:h,unused:w},b]=(0,Wo.useState)({react:[],unused:[]}),[x,y]=(0,Wo.useState)(0);(0,Wo.useEffect)(()=>{if(!r)return;let E=new AbortController;return(0,iE.default)({path:"/spacepress-admin/v1/pages",signal:E.signal}).then(({react:T,unused:I})=>b({react:T,unused:I}),()=>{}),()=>E.abort()},[r,x]);let _=(0,ap.useSelect)(E=>{let T=lc(e)&&E(fm.store).getEntityRecord("postType",e,t);return T&&"modified_gmt"in T?String(T.modified_gmt):""},[e,t]),v=(0,Wo.useMemo)(()=>{let E=[];for(let T of u)w.includes(T.id)||E.push(DG(T));for(let{path:T,title:I,id:A,link:R}of h)E.push({key:A===null?"route:"+T:Ii(ev,A),postType:ev,id:A===null?null:String(A),title:I,link:R,path:FG(R,"publish"),status:"publish",saved:""});return E.map(T=>T.key===f&&_?{...T,saved:_}:T).sort(mle)},[u,h,w,f,_]),S=(0,Wo.useCallback)(async E=>{if(E.id!==null)return{postType:E.postType,postId:E.id};let T=h.find(({link:A})=>A===E.link)?.path,I=await(0,iE.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:T}});return y(A=>A+1),{postType:I.postType,postId:String(I.id)}},[h]),C=(0,Wo.useCallback)(async E=>{let T=L=>L.path!==null&&mm(L.path)===mm(E),I=v.find(T),A=E.split("/").filter(Boolean).pop();return I||!A?I:(await i.resolveSelect(fm.store).getEntityRecords("postType","page",{...rE,slug:A}))?.map(DG).find(T)},[v,i]);return{pages:v,resolve:S,find:C,loading:m,more:g,loadMore:()=>a(E=>E+1),search:(0,VG.useDebounce)(E=>{c(E),a(1)},250)}}function zG(){let e=(0,ap.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(fm.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?Ii(ev,s):Ii(r,i))}return Array.from(n).sort().join("|")},[]);return(0,Wo.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var Wo,iE,fm,ap,VG,HG,BG,ev,lc,fle,rE,mm,mle,tv=p(()=>{"use strict";Wo=l(D(),1),iE=l(Ir(),1),fm=l(St(),1),ap=l(Ce(),1),VG=l(Ho(),1),HG=l(Jy(),1),BG=l(ke(),1);Ni();ev="sp_tsx_page",lc=e=>e==="page"||e===ev,fle=50,rE={per_page:fle,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};mm=e=>e.replace(/\/*$/,"/"),mle=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as gle}from"@wordpress/route";import{errorMessage as hle,useRouter as ble}from"@spacepress-admin/admin-toolkit";function xle(e,t,n){let o=(0,cc.useRegistry)(),r=(0,Kr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,Kr.useEffect)(()=>{if(!e)return;let i=o.select(gm.store),s=(c,f)=>Object.keys({...c,...f}).every(u=>c[u]===f[u]||typeof c[u]=="function"&&typeof f[u]=="string"),a=({name:c,id:f})=>{let{selection:u,...g}=i.getEntityRecordEdits("postType",c,f)??{};return{edits:g,saved:i.getRawEntityRecord("postType",c,f)}};for(let c of Ur.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:f,key:u}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||u===void 0||qG(f)||Ur.has(f+"/"+u))continue;let g={name:f,id:u},m=a(g);Ur.set(f+"/"+u,{record:g,...m,base:UG(m.saved)})}for(let c of Ur.values()){let{edits:f,saved:u}=c,g=a(c.record),m=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,g),(m||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=UG(g.saved)),!(s(f,g.edits)||u!==g.saved||m)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,gm.store)},[e,o])}function YG(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&lc(i),d=zG(),c=jG(e,a,d),{pages:f,resolve:u}=c,[g,m]=(0,Kr.useState)(null),h=(0,cc.useRegistry)(),w=ble(),b=gle(),{createErrorNotice:x,createInfoNotice:y}=(0,cc.useDispatch)(GG.store),_=Ii(i,s),v=(0,Kr.useCallback)(async I=>{let A=r(I.postType,I.postId);SW(w.state.location.pathname,w.buildLocation({to:A}).pathname),await b({to:A,viewTransition:!1})},[r,b,w]),S=(0,Kr.useCallback)(async I=>{if(I.key!==_){m(I.key);try{await v(await u(I))}catch(A){x(hle(A,(0,hm.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{m(null)}}},[_,v,u,x]),C=(0,Kr.useCallback)(()=>{let I=h.select(gm.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return PW(_,I);let A=h.select($G.store);IW(_,t,I,R=>{let L=A.getBlockAttributes(R)?.url;return typeof L=="string"?L:void 0})},[t,_,i,s,n,h]);(0,Kr.useEffect)(()=>a?uw(C):void 0,[a,C]);let E=({name:I,id:A})=>{if(I!=="sp_tsx_text")return lc(I)?{postType:I,postId:String(A)}:null;let R=window.spComponentText?.page?.(Number(A));return R?{postType:"sp_tsx_page",postId:String(R)}:null},T=(0,cc.useSelect)(I=>{let A=a&&I(gm.store).getEntityRecord("postType",i,s);return A&&typeof A=="object"&&"tsxShared"in A&&Array.isArray(A.tsxShared)?A.tsxShared:void 0},[a,i,s]);return xle(a,I=>{if(I.name==="sp_tsx_text"&&T?.some(({id:R})=>R===Number(I.id)))return!0;let A=E(I);return!A||Ii(A.postType,A.postId)===_},I=>{let A=E(I);if(!A)return;let R=f.find(L=>L.key===Ii(A.postType,A.postId))?.title;v(A).then(()=>{R&&y((0,hm.sprintf)((0,hm.__)("Showing the change on %s","spacepress-admin"),R),{type:"snackbar",id:"sp-undo-page"})})}),{...c,enabled:a,unsaved:d,key:_,opening:g,open:S,capture:C}}var Kr,WG,$G,gm,cc,hm,GG,UG,qG,KG=p(()=>{"use strict";Kr=l(D(),1),WG=l(Ir(),1),$G=l(kn(),1),gm=l(St(),1),cc=l(Ce(),1),hm=l(ke(),1),GG=l(xr(),1);tv();Ni();UG=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0,qG=e=>{let t=window._wpCollaborationDisabledPostTypes;return!!window.__experimentalEnableRealTimeCollaboration&&!(Array.isArray(t)&&t.includes(e))};WG.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!qG("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&Ur.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function QG(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(JG);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(nv)&&xm(o))?n:[]}function sE(e,t){let n=QG(e);if(n.length)return n.flatMap((r,i)=>sE(r,`${t}.${i}`));let o=Cr((xm(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function eq(e){for(;e?.children.length===1&&!e.children[0].matches(nv);)e=e.children[0];let t=Array.from(e?.children??[]).filter(JG),n=t.filter(xm);return e&&QG(e).length?sE(e,"drawn"):(n.length?n:t).flatMap((o,r)=>sE(o,"drawn"+r))}function vle(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&aE(o))?n:[]}function lE(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([u,g])=>wle.test(u)&&typeof g=="string"&&Cr(g))?.[1],s=u=>[{key:o,clientId:o,name:u}];if(i)return s(Cr(i));let a=vle(e);if(a.length)return a.flatMap(u=>lE(u,t));let d=Cr(aE(e)?.attributes.content)||tq(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),f=c&&xm(c);return s(Cr(f?.textContent)||Cr(n.alt)||ji(r,!0))}var XG,bm,yle,ji,Cr,nv,wle,xm,ZG,JG,aE,tq,ym=p(()=>{"use strict";XG=l(Vi(),1),bm=l(ke(),1),yle={"core/paragraph":()=>(0,bm.__)("Text","spacepress-admin"),"core/image":()=>(0,bm.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,bm.__)("Buttons","spacepress-admin")},ji=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,bm.__)("Section","spacepress-admin"):yle[e]?.()??(0,XG.getBlockType)(e)?.title??e,Cr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},nv="h1, h2, h3, h4",wle=/^(title|heading|headline|name)$/i,xm=e=>e.matches(nv)?e:e.querySelector(nv),ZG=e=>{let t=xm(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=Cr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},JG=e=>e.getBoundingClientRect().height>0;aE=e=>e.name==="core/heading"&&Cr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??aE(n),void 0),tq=e=>Cr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||tq(n),"")});function rq(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function ov(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?Ls(".studio-inspector",o):[];return i.push(...[...Ls(".studio-zoom",o),...Ls(_le)].filter(s=>s.left<t.right+lp&&s.right>t.left-lp)),{top:Math.max(r.top,...Ls(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+lp,bottom:Math.min(r.bottom,rq(),...i.map(({top:s})=>s))-lp,left:Math.max(r.left,...(n?[]:Ls(".studio-outline",o)).map(({right:s})=>s))+lp,right:Math.min(r.right,...(n?[]:Ls(".studio-inspector",o)).map(({left:s})=>s))-lp}}function cE(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function iq({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,oq.useSelect)(f=>f(nq.store).getSelectedBlockClientId(),[]),s=(0,Xr.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,Xr.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,follow:0,quiet:0,timer:0}),d=(0,Xr.useCallback)(()=>{let f=a.current,{clientId:u,narrow:g}=s.current,m=n?.ownerDocument.defaultView?.frameElement,h=u&&n?.querySelector(`[data-block="${u}"]`),w=h&&(h.querySelector("[data-studio-chosen]")??h);if(!n||!t||!m||!w||f.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let b=m.getBoundingClientRect(),x=b.width/(m.offsetWidth||1),y=({left:N,right:j,top:B,bottom:V})=>({left:b.left+N*x,right:b.left+j*x,top:b.top+B*x,bottom:b.top+V*x}),_=y(w.getBoundingClientRect()),v=Sle(n,h),{x:S,y:C}=f.point,E=v?y(v):f.mode==="pointer"?y({left:S-2,right:S+2,top:C-12,bottom:C+12}):null,T=Ls(".studio-block-tools",t),I={left:Math.min(_.left,...T.map(({left:N})=>N)),right:_.right,top:Math.min(_.top,...T.filter(({bottom:N})=>N<=_.top+2).map(({top:N})=>N)),bottom:_.bottom},A=ov(t,I,g);if(A.bottom-A.top<24)return;let R=f.mode==="pointer"&&E?cE(E.top,E.bottom,A.top,A.bottom,[E.top,E.bottom]):cE(I.top,I.bottom,A.top,A.bottom,E?[E.top,E.bottom]:[I.top,I.top+A.bottom-A.top]),L=I.right-I.left>A.right-A.left?_:I,M=f.mode==="pointer"&&E?E:L,O=cE(M.left,M.right,A.left,A.right,E?[E.left,E.right]:[M.left,M.left+A.right-A.left]);if(O>1&&s.current.makeRoom()&&(O=0),Math.abs(R)<1&&Math.abs(O)<1)return;let P=f.mode==="caret"||g||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:R,left:O,behavior:P?"instant":"smooth"})},[n,t]),c=(0,Xr.useCallback)((f,u)=>{let g=a.current;performance.now()<g.quiet||(g.mode=f,clearTimeout(g.timer),g.timer=window.setTimeout(d,u))},[d]);return(0,Xr.useEffect)(()=>{let f=a.current;f.follow=performance.now()+1500,!(!e||!i||f.down||performance.now()-f.pressed<cp)&&c("block",cp)},[e,i,c]),(0,Xr.useEffect)(()=>{if(!e||!n||!t)return;let f=n.ownerDocument,u=a.current,g=y=>{Object.assign(u,{down:!0,pressed:performance.now(),point:{x:y.clientX,y:y.clientY},follow:0}),clearTimeout(u.timer)},m=()=>{u.down&&(u.down=!1,c("pointer",cp))},h=()=>{u.follow=performance.now()+1500,u.pressed=-1/0},w=()=>{u.down||performance.now()>u.follow||performance.now()-u.pressed<cp||c("caret",0)},b=()=>{h(),w()},x=()=>{u.follow=0,clearTimeout(u.timer)};f.addEventListener("pointerdown",g,!0);for(let y of[f,window])y.addEventListener("pointerup",m,!0),y.addEventListener("pointercancel",m,!0);return f.addEventListener("keydown",h,!0),f.addEventListener("input",b,!0),f.addEventListener("selectionchange",w),f.addEventListener("wheel",x,{passive:!0}),t.addEventListener("wheel",x,{passive:!0}),()=>{clearTimeout(u.timer),f.removeEventListener("pointerdown",g,!0);for(let y of[f,window])y.removeEventListener("pointerup",m,!0),y.removeEventListener("pointercancel",m,!0);f.removeEventListener("keydown",h,!0),f.removeEventListener("input",b,!0),f.removeEventListener("selectionchange",w),f.removeEventListener("wheel",x),t.removeEventListener("wheel",x)}},[e,n,t,c]),(0,Xr.useEffect)(()=>{let f=t?.parentElement;if(!e||!t||!f)return;let u=document.documentElement,g=a.current,m=()=>{let{narrow:_}=s.current,v=_?Ls(".studio-inspector",f)[0]:void 0,S=Ls(".studio-zoom",f)[0],C=Math.max(0,window.innerHeight-rq());if(f.toggleAttribute("data-keyboard",C>80),u.style.setProperty("--studio-keyboard",C+"px"),u.style.setProperty("--studio-below",Math.round(C+(v?.height??(_&&S?S.height+10:0)))+"px"),g.down)return;let E=performance.now()-g.pressed<2*cp,T=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(E&&!_?"pointer":T&&!E?"caret":"block",E?cp:30)},h=new ResizeObserver(m),w=()=>{h.disconnect();for(let _ of f.querySelectorAll(":scope > .studio-inspector, :scope > .studio-zoom, :scope > .studio-header"))h.observe(_)},b=new MutationObserver(w);b.observe(f,{childList:!0}),w();let x=document.querySelector(".spacepress-admin-notices__snackbar"),y=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&m()});return x&&y.observe(x,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",m),window.visualViewport?.addEventListener("scroll",m),()=>{h.disconnect(),b.disconnect(),y.disconnect(),window.visualViewport?.removeEventListener("resize",m),window.visualViewport?.removeEventListener("scroll",m),u.style.removeProperty("--studio-keyboard"),u.style.removeProperty("--studio-below")}},[e,t,n,c]),(0,Xr.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[])}function Sle(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var Xr,nq,oq,lp,cp,_le,Ls,dE=p(()=>{"use strict";Xr=l(D(),1),nq=l(kn(),1),oq=l(Ce(),1),lp=8,cp=340,_le=".spacepress-admin-notices__snackbar .components-snackbar",Ls=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as pE}from"@wordpress/a11y";function sq(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let f=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return f?.width&&f.height?f:null},a=[],d=c=>{let f=e.getBlockOrder(c),u=e.getBlockListSettings(c)?.orientation==="horizontal",g=f.indexOf(n);if(c&&!f.length){let m=s(c),h=m&&pm(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:m.left,y:m.top+m.height/2,width:m.width,height:0}})}f.forEach((m,h)=>{let w=s(m),b=x=>{if(!w)return;let y=g>=0&&(h===g||(x==="before"?h===g+1:h===g-1)),_=y?null:pm(e,m,n,x);if(!y&&!_)return;let v=x==="after";a.push({to:_,beside:m,position:x,line:u?{x:v?w.right+4:w.left-4,y:w.top,width:0,height:w.height}:{x:w.left,y:Math.max(2,v?w.bottom+6:w.top-6),width:w.width,height:0}})};(h!==g+1||g<0)&&b("before"),m!==n&&!i&&d(m),h===f.length-1&&h!==g&&b("after")})};return d(""),a}function Rle(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function kle(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function lq({body:e,index:t,clientId:n,label:o}){let r=(0,rv.useSelect)(fE.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,rv.useDispatch)(fE.store),[c,f]=(0,Er.useState)(null),[u,g]=(0,Er.useState)(null),m=(0,Er.useRef)(null),h=(0,Er.useRef)(null),w=(0,Er.useRef)(null),b=(0,Er.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,y=R=>{b.current=R,g(R)},_=R=>{let L=R?b.current?.to:null;w.current=null,s(),f(null),y(null),L&&(a([n],r.getBlockRootClientId(n)??"",L.root,L.index),d(n,null),pE((0,Zr.__)("Block moved.","spacepress-admin")))},v=(0,Er.useRef)(_);v.current=_,(0,Er.useEffect)(()=>{if(!c)return;let R=document.querySelector(".studio");R?.setAttribute("data-dragging",c);let L=O=>{O.key==="Escape"&&(O.preventDefault(),O.stopImmediatePropagation(),v.current(!1),pE((0,Zr.__)("The block stays where it was.","spacepress-admin")))},M=e.ownerDocument;return window.addEventListener("keydown",L,!0),M.addEventListener("keydown",L,!0),()=>{R?.removeAttribute("data-dragging"),window.removeEventListener("keydown",L,!0),M.removeEventListener("keydown",L,!0)}},[c,e]),(0,Er.useEffect)(()=>{let R=document.querySelector(".studio-stage");if(c!=="pointer"||!R||!x)return;let L=!!R.closest("[data-narrow]"),M=[],O=-1/0,P=requestAnimationFrame(function N(j){let B=w.current;if(!B)return;let V=x.getBoundingClientRect(),F=V.width/(x.offsetWidth||1);j-O>300&&(M=sq(r,e,n),O=j);let G=(B.y-V.top)/F,W=kle(Rle(r,e,n,G)?M.filter(({to:J})=>J):M,(B.x-V.left)/F,G);if((W?.beside!==b.current?.beside||W?.position!==b.current?.position||W?.line.y!==b.current?.line.y||W?.line.x!==b.current?.line.x)&&y(W),m.current){let{offsetWidth:J,offsetHeight:he}=m.current;m.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-J-28))}px, ${Math.min(B.y,window.innerHeight-he-28)}px)`}let{top:Y,bottom:z}=ov(R,{left:B.x,right:B.x},L),U=Math.min(90,(z-Y)/6),K=B.y<Y+U?B.y-Y-U:B.y>z-U?B.y-z+U:0;K&&R.scrollBy(0,Math.max(-14,Math.min(14,K/4))),P=requestAnimationFrame(N)});return()=>cancelAnimationFrame(P)},[c,e,r,n,x]);function S(R){if(R.button!==0||!R.isPrimary)return;R.currentTarget.setPointerCapture(R.pointerId);let L={x:R.clientX,y:R.clientY};w.current={id:R.pointerId,...L,from:L}}function C(R){let L=w.current;L?.id===R.pointerId&&(Object.assign(L,{x:R.clientX,y:R.clientY}),!(c||Math.hypot(L.x-L.from.x,L.y-L.from.y)<4)&&(f("pointer"),i([n])))}function E(R,L){w.current?.id===R.pointerId&&(c?_(L):w.current=null)}function T(R){if(c==="pointer")return;let L={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[R.key];if(R.key==="Enter"||R.key===" "){if(R.preventDefault(),c)return _(!0)}else if(!L||!c)return;R.preventDefault(),R.stopPropagation();let M=sq(r,e,n),O=b.current?M.findIndex(({beside:N,position:j})=>N===b.current.beside&&j===b.current.position):M.findIndex(({to:N})=>!N),P=M[Math.min(M.length-1,Math.max(0,O+(L??0)))];P&&(f("keys"),y(P),A(P),pE(P.to?I(P):(0,Zr.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function I({beside:R,position:L}){let M=e.querySelector(`[data-block="${R}"]`),O=M&&ZG(M)||ji(r.getBlockName(R),!r.getBlockRootClientId(R));return(0,Zr.sprintf)({before:(0,Zr.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,Zr.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,Zr.__)("After \u201C%s\u201D","spacepress-admin")}[L],O)}function A({line:R}){let L=document.querySelector(".studio-stage");if(!L||!x)return;let M=x.getBoundingClientRect(),O=M.width/(x.offsetWidth||1),{top:P,bottom:N}=ov(L,{left:M.left,right:M.right},!!L.closest("[data-narrow]")),j=M.top+R.y*O;(j<P+20||j>N-20)&&L.scrollBy({top:j-(P+N)/2,behavior:"instant"})}return(0,zi.jsxs)(zi.Fragment,{children:[(0,zi.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,Zr.__)("Drag to move","spacepress-admin"),"aria-description":(0,Zr.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:S,onPointerMove:C,onPointerUp:R=>E(R,!0),onPointerCancel:R=>E(R,!1),onKeyDown:T,onBlur:()=>{c==="keys"&&_(!1)},children:(0,zi.jsx)(aq.Icon,{icon:xR,size:16})}),c==="pointer"&&(0,uE.createPortal)((0,zi.jsxs)("div",{ref:m,className:"studio-chip",children:[o,u?.to&&(0,zi.jsx)("small",{children:I(u)})]}),document.querySelector(".studio")??document.body),c&&u?.to&&(0,uE.createPortal)((0,zi.jsx)("div",{className:"studio-drop","data-upright":u.line.height>0||void 0,style:mE(t,u.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Er,uE,fE,aq,rv,Zr,zi,mE,cq=p(()=>{"use strict";Er=l(D(),1),uE=l(Pr(),1),fE=l(kn(),1),aq=l(st(),1),rv=l(Ce(),1),Zr=l(ke(),1);Ge();X2();ym();dE();zi=l(k(),1),mE=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Ele(e,t,n){let[o,r]=(0,iv.useState)(null),i=(0,dp.useSelect)(s=>t?s(wm.store).getBlocks():null,[t]);return(0,iv.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:f,top:u,width:g,height:m}=s.getBoundingClientRect();r(h=>h&&h.x===f&&h.y===u&&h.width===g&&h.height===m?h:{x:f,y:u,width:g,height:m})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Tle(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Ple({body:e,clientId:t,close:n}){let o=(0,dp.useSelect)(wm.store),{insertBlock:r}=(0,dp.useDispatch)(wm.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,Ds.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let f=window.spContentBlocks?.[c],u=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,Ds.createBlock)("core/buttons",{},[(0,Ds.createBlock)("core/button")]):c==="core/group"?(0,Ds.createBlock)(c,{layout:{type:"default"}},[(0,Ds.createBlock)("core/heading"),(0,Ds.createBlock)("core/paragraph")]):(0,Ds.createBlock)(c,f&&window.spInline?.empty({...f,kind:"object"}));r(u,o.getBlockIndex(t)+1,i,!0,0),Tle(e,u.innerBlocks[0]?.clientId??u.clientId)}return(0,$o.jsxs)(Tr.NavigableMenu,{role:"menu","aria-label":(0,Ui.__)("Add below","spacepress-admin"),children:[(0,$o.jsx)(Tr.MenuGroup,{children:Cle.filter(({name:c,top:f})=>s(c)&&(!f||!i)).map(({name:c,label:f,icon:u})=>(0,$o.jsx)(Tr.MenuItem,{icon:u,iconPosition:"left",onClick:()=>d(c),children:f()},c))}),a.length>0&&(0,$o.jsx)(Tr.MenuGroup,{label:(0,Ui.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,$o.jsx)(Tr.MenuItem,{onClick:()=>d(c),children:ji(c)},c))})]})}function sv({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,dp.useSelect)(u=>{let g=u(wm.store),m=g.getSelectedBlockClientId(),h=!!m&&g.getBlockEditingMode(m)==="default",w=m?g.getBlockRootClientId(m):null;return{clientId:m,root:w,name:m?g.getBlockName(m):null,movable:h&&g.canMoveBlock(m),addable:h&&g.hasInserterItems(w??void 0)}},[]),c=Ele(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let f=ji(s,i==="");return(0,$o.jsxs)("div",{role:"toolbar","aria-label":f,className:"studio-block-tools",style:c?mE(t,c):void 0,children:[d&&(0,$o.jsx)(Tr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:u,onToggle:g})=>(0,$o.jsx)("button",{type:"button","aria-label":(0,Ui.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":u,onClick:g,children:(0,$o.jsx)(Tr.Icon,{icon:Il,size:16})}),renderContent:({onClose:u})=>(0,$o.jsx)(Ple,{body:e,clientId:r,close:u})}),a&&(0,$o.jsx)(lq,{body:e,index:t,clientId:r,label:f},r)]})}var iv,wm,Ds,Tr,dp,Ui,$o,Cle,gE=p(()=>{"use strict";iv=l(D(),1),wm=l(kn(),1),Ds=l(Vi(),1),Tr=l(st(),1),dp=l(Ce(),1),Ui=l(ke(),1);Ge();cq();ym();Is();$o=l(k(),1),Cle=[{name:"core/heading",label:()=>(0,Ui.__)("Heading","spacepress-admin"),icon:A$,top:!1},{name:"core/paragraph",label:()=>(0,Ui.__)("Text","spacepress-admin"),icon:O$,top:!1},{name:"core/button",label:()=>(0,Ui.__)("Button","spacepress-admin"),icon:KS,top:!1},{name:"core/image",label:()=>(0,Ui.__)("Picture","spacepress-admin"),icon:fs,top:!1},{name:"core/group",label:()=>(0,Ui.__)("Section","spacepress-admin"),icon:xk,top:!0},{name:"core/icon",label:()=>(0,Ui.__)("Icon","spacepress-admin"),icon:yd,top:!1}]});function av(){return(0,pq.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,dq.__)("Unsaved changes","spacepress-admin")})}function Ile(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function lv({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,uq.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:Ile(e,t)},onLoad:i=>n?.(i.currentTarget)})}var dq,pq,uq,cv=p(()=>{"use strict";dq=l(ke(),1),pq=l(k(),1),uq=l(D(),1)});function Ale(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(Mle,(c,f)=>Number(f)*dv/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function Ole(e){let t=e.contentDocument?.documentElement;if(!t)return dv;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(Nle,Math.max(120,Math.ceil(o)))}function hE(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,Ale(n,i),t(Ole(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,f=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},u=new MutationObserver(f);u.observe(n.body,{childList:!0,subtree:!0}),f();let g=new MutationObserver(a);g.observe(n.head,{childList:!0});let m=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",m,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),g.disconnect(),u.disconnect(),n.removeEventListener("load",m,!0);for(let h of i.reverse())h()}}function fq(e,t,n,o){let[r,i]=(0,vm.useState)(null),[s,a]=(0,vm.useState)(null);return(0,vm.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,f=c.createElement("style");f.dataset.studio="",f.textContent=Lle,c.head.append(f);let u=hE(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),g=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),m=()=>{h.disconnect(),clearTimeout(w),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{g()&&m()}),w=setTimeout(m,6e3);return g()?m():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(w),u(),f.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var vm,dv,Nle,Mle,Ua,Lle,bE=p(()=>{"use strict";vm=l(D(),1),dv=640,Nle=2e4,Mle=/(-?\d*\.?\d+)[sld]?vh\b/g;Ua="var(--studio-line, 1.5px)",Lle=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${Ua} solid var(--studio-blue) !important; outline-offset: calc(${Ua} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${Ua} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${Ua} * 2);
	}
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${Ua} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${Ua} * 2) !important;
	}
	/* The page looks as visitors see it. What can be changed shows under the pointer. */
	.is-root-container :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]):not(:hover, :focus-visible, [data-sp-revealed], [data-studio-chosen]) { outline-color: transparent !important; }
	/* A React page is one block, so its frame says nothing. */
	body[data-sp-editor-mode="content"] .is-root-container > .block-editor-block-list__block:only-child:is(.is-selected, :hover) { outline: 0 !important; }
	.components-resizable-box__handle { display: none !important; }
	/* Its own button to add a block, except where a page or a section has none yet. */
	.block-list-appender:not(:only-child) { display: none !important; }
	.is-root-container [data-studio-chosen] { outline: ${Ua} solid var(--studio-blue) !important; outline-offset: calc(${Ua} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function Vle({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,gq.useDispatch)(hq.store),r=e.path===null?"":e.link,i=(0,mq.useCopyToClipboard)(r,()=>void o((0,jn.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Dt.jsxs)("div",{className:"studio-board__tools",children:[(0,Dt.jsx)(gt,{icon:md,size:16,label:(0,jn.sprintf)((0,jn.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Dt.jsx)(gt,{ref:i,icon:Ju,size:16,label:(0,jn.sprintf)((0,jn.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Dt.jsx)(Wi.DropdownMenu,{icon:XR,label:(0,jn.sprintf)((0,jn.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Dt.jsxs)(Wi.MenuGroup,{children:[r&&(0,Dt.jsx)(Wi.MenuItem,{icon:ha,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,jn.__)("Open live page","spacepress-admin")}),(0,Dt.jsx)(Wi.MenuItem,{icon:md,iconPosition:"left",onClick:()=>{s(),t()},children:(0,jn.__)("Preview","spacepress-admin")}),n&&(0,Dt.jsx)(Wi.MenuItem,{icon:Fo,iconPosition:"left",onClick:()=>{s(),n()},children:(0,jn.__)("Page settings","spacepress-admin")})]})})]})}function Hle({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,onHeight:c,open:f,preview:u,openTools:g}){let[m,h]=(0,Wa.useState)(dv),w=(0,Wa.useRef)(void 0);(0,Wa.useEffect)(()=>()=>w.current?.(),[]);let b=s??m;return(0,Wa.useEffect)(()=>c(e.key,b),[c,e.key,b]),(0,Dt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:Dle(t,b),"aria-label":e.title,children:[(0,Dt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Dt.jsx)(Wi.Icon,{icon:vi,size:15}),(0,Dt.jsx)("span",{className:"studio-board__name",children:e.title}),d&&(0,Dt.jsx)(av,{}),e.path===null&&(0,Dt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,jn.__)("Scheduled","spacepress-admin"):(0,jn.__)("Draft","spacepress-admin")}),(0,Dt.jsx)(Vle,{page:e,preview:u,openTools:i?g:void 0})]}),(0,Dt.jsxs)("div",{className:"studio-board__sheet",children:[(0,Dt.jsx)(lv,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:m},onLoad:x=>{w.current?.(),w.current=hE(x,h)}}),(!i||!a)&&(0,Dt.jsx)("button",{type:"button",onClick:x=>{let y=x.currentTarget.getBoundingClientRect();f(x.detail?(x.clientY-y.top)/y.height*b:0)},"aria-label":(0,jn.sprintf)((0,jn.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function bq({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,onHeight:d,open:c,preview:f,openTools:u}){let{pages:g,key:m,unsaved:h}=e,w=(0,Wa.useRef)(new Map),b=x=>((!i||x.key!==m||!w.current.has(x.key))&&w.current.set(x.key,a(x)),w.current.get(x.key)??null);return(0,Dt.jsx)(Dt.Fragment,{children:g.map((x,y)=>(o||x.key===m)&&(0,Dt.jsx)(Hle,{page:x,index:o?y:0,copy:b(x),home:x.path!==null&&x.path===t,width:r,active:x.key===m,editorHeight:x.key===m?s:void 0,editable:n.editable,unsaved:h.has(x.key),onHeight:d,open:_=>c(x,y,_),preview:()=>f(x),openTools:u},x.key))})}var Wa,Wi,mq,gq,jn,hq,Dt,Dle,xq=p(()=>{"use strict";Wa=l(D(),1),Wi=l(st(),1),mq=l(Ho(),1),gq=l(Ce(),1),jn=l(ke(),1);Ge();hq=l(xr(),1);cv();bE();Is();Dt=l(k(),1),Dle=(e,t)=>({"--i":e,"--h":t})});import{useNavigate as Ble}from"@wordpress/route";function vq({close:e}){let t=Ble(),[n,o]=(0,pv.useState)([]);return(0,pv.useEffect)(()=>{let r=new AbortController;return(0,yq.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,xE.jsx)(uv.MenuGroup,{label:(0,wq.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,xE.jsx)(uv.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var pv,yq,uv,wq,xE,_q=p(()=>{"use strict";pv=l(D(),1),yq=l(Ir(),1),uv=l(st(),1),wq=l(ke(),1),xE=l(k(),1)});import{useNavigate as Fle}from"@wordpress/route";function wE({label:e,children:t}){return(0,Ee.jsx)(Bt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function zle({versions:e,liveUrl:t,narrow:n}){let o=Fle(),{draft:r,live:i,unsaved:s,versions:a}=e,d=r?.number??i,c=s?"unsaved":r?"saved":"live",f={unsaved:(0,_e.__)("Unsaved","spacepress-admin"),saved:(0,_e.__)("Saved privately","spacepress-admin"),live:(0,_e.__)("Live","spacepress-admin")}[c],u={unsaved:r?(0,_e.sprintf)((0,_e.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),r.number):(0,_e.__)("Only you see these changes.","spacepress-admin"),saved:(0,_e.sprintf)((0,_e.__)("Version %d is private. Visitors see the live pages.","spacepress-admin"),d??0),live:d?(0,_e.sprintf)((0,_e.__)("Version %d is what visitors see.","spacepress-admin"),d):(0,_e.__)("This is what visitors see.","spacepress-admin")}[c],g=()=>window.open(t,"_blank","noopener");return(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ee.jsx)(Bt.Dropdown,{popoverProps:{...yE,placement:"bottom-end"},renderToggle:({isOpen:m,onToggle:h})=>(0,Ee.jsxs)("button",{type:"button",className:"studio-text",onClick:h,"aria-haspopup":"true","aria-expanded":m,"aria-label":`${f}. ${u}`,children:[(0,Ee.jsx)("i",{className:"studio-status","data-state":c}),(0,Ee.jsx)("span",{children:n&&c==="saved"?(0,_e.__)("Private","spacepress-admin"):f}),(0,Ee.jsx)(Bt.Icon,{icon:Bo,size:16})]}),renderContent:({onClose:m})=>(0,Ee.jsx)(wE,{label:(0,_e.__)("Page versions","spacepress-admin"),children:(0,Ee.jsxs)(Bt.MenuGroup,{label:u,children:[a.map(h=>(0,Ee.jsx)(Bt.MenuItem,{info:[h.number===i?(0,_e.__)("Live","spacepress-admin"):h.state==="published"?(0,_e.__)("Published earlier","spacepress-admin"):(0,_e.__)("Not published","spacepress-admin"),h.author,new Date(h.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})].filter(Boolean).join(", "),onClick:()=>{m(),o({to:"/reviews/"+h.id})},children:jle(h.number)},h.id)),n&&t&&(0,Ee.jsx)(Bt.MenuItem,{icon:ha,iconPosition:"left",onClick:()=>{m(),g()},children:(0,_e.__)("View live page","spacepress-admin")}),!a.length&&(0,Ee.jsx)("p",{className:"studio-hint",children:(0,_e.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),t&&!n&&(0,Ee.jsx)(gt,{icon:uk,label:(0,_e.__)("View live page","spacepress-admin"),onClick:g})]})}function Ule({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Rm.useDispatch)(_m.store),{hasUndo:r,hasRedo:i}=(0,Rm.useSelect)(x=>({hasUndo:x(_m.store).hasUndo(),hasRedo:x(_m.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:f,review:u,dismiss:g}=e,m=(0,Sm.useRef)(null),h=(0,Sm.useRef)(null);(0,Sm.useEffect)(()=>{c&&h.current?.focus({preventScroll:!0})},[c]);let w=a==="save"?(0,_e.__)("Saving","spacepress-admin"):a==="publish"?(0,_e.__)("Publishing","spacepress-admin"):s?(0,_e.__)("Save Version","spacepress-admin"):d?(0,_e.__)("Review & publish","spacepress-admin"):c?(0,_e.__)("Live","spacepress-admin"):(0,_e.__)("Save Version","spacepress-admin"),b=()=>t&&window.open(t,"_blank","noopener");return(0,Ee.jsxs)("div",{ref:m,className:"studio-save",children:[(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Changes","spacepress-admin"),children:[(0,Ee.jsx)(gt,{icon:Pk,label:(0,_e.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ee.jsx)(gt,{icon:dk,label:(0,_e.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ee.jsx)("span",{className:"studio-rule"}),(0,Ee.jsxs)("div",{className:"studio-split","data-state":a||s||d?"on":c?"live":void 0,children:[(0,Ee.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||!s&&!d&&!c,onClick:x=>{x.detail<2&&(s?f():d?u():b())},children:w}),(0,Ee.jsx)(Bt.Dropdown,{popoverProps:{...yE,placement:"bottom-end"},renderToggle:({isOpen:x,onToggle:y})=>(0,Ee.jsx)("button",{type:"button","aria-label":(0,_e.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":x,disabled:!!a,onClick:y,children:(0,Ee.jsx)(Bt.Icon,{icon:Bo,size:16})}),renderContent:({onClose:x})=>(0,Ee.jsxs)(wE,{label:(0,_e.__)("More ways to save","spacepress-admin"),children:[(0,Ee.jsx)(Bt.MenuItem,{icon:fr,iconPosition:"left",disabled:!s&&!d,onClick:()=>{x(),u()},children:s?(0,_e.__)("Save and review to publish","spacepress-admin"):(0,_e.__)("Review & publish","spacepress-admin")}),(0,Ee.jsx)(Bt.MenuItem,{icon:ha,iconPosition:"left",disabled:!t,onClick:()=>{x(),b()},children:(0,_e.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ee.jsxs)(Bt.Popover,{anchor:m.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:g,focusOnMount:!1,children:[(0,Ee.jsxs)("div",{role:"status",children:[(0,Ee.jsx)("strong",{children:(0,_e.sprintf)((0,_e.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ee.jsx)("p",{children:c.hidden.length?(0,_e.sprintf)((0,_e.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,_e.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ee.jsx)("button",{ref:h,type:"button",className:"studio-action",onClick:b,children:(0,_e.__)("Open","spacepress-admin")})]})]})}function Rq({back:e,previewing:t,setPreviewing:n,phone:o,setPhone:r,outline:i,setOutline:s,all:a,setAll:d,many:c,narrow:f,versions:u,liveUrl:g,shareable:m,share:h,openTools:w}){let b=(0,Rm.useSelect)(y=>y(_m.store).getEntityRecord("root","__unstableBase",void 0),[]),x=(0,Sq.decodeEntities)(b?.name??"")||(0,_e.__)("Pages","spacepress-admin");return(0,Ee.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,_e.__)("Page tools","spacepress-admin"),children:[(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Space","spacepress-admin"),className:"studio-space",children:[e,(0,Ee.jsx)(Bt.Dropdown,{popoverProps:yE,renderToggle:({isOpen:y,onToggle:_})=>(0,Ee.jsxs)("button",{type:"button",className:"studio-text",onClick:_,"aria-haspopup":"true","aria-expanded":y,children:[(0,Ee.jsx)("span",{children:x}),(0,Ee.jsx)(Bt.Icon,{icon:Bo,size:16})]}),renderContent:({onClose:y})=>{let _=v=>()=>{y(),v()};return(0,Ee.jsxs)(wE,{label:x,children:[(0,Ee.jsxs)(Bt.MenuGroup,{children:[c&&(0,Ee.jsx)(Bt.MenuItem,{icon:sf,iconPosition:"left",onClick:_(()=>d(!a)),children:a?(0,_e.__)("Edit one page","spacepress-admin"):(0,_e.__)("Show all pages","spacepress-admin")}),(0,Ee.jsx)(Bt.MenuItem,{icon:gk,iconPosition:"left",disabled:!m,onClick:_(h),children:(0,_e.__)("Share for review","spacepress-admin")}),(0,Ee.jsx)(Bt.MenuItem,{icon:Fo,iconPosition:"left",onClick:_(w),children:(0,_e.__)("Editing tools","spacepress-admin")})]}),(0,Ee.jsx)(vq,{close:y})]})}}),(0,Ee.jsx)(gt,{icon:wR,label:(0,_e.__)("Pages and sections","spacepress-admin"),pressed:i,"data-studio-outline":!0,disabled:t,onClick:()=>s(!i)})]}),(0,Ee.jsxs)("div",{className:"studio-modes",children:[(0,Ee.jsx)(Zd,{label:(0,_e.__)("Mode","spacepress-admin"),children:(0,Ee.jsx)(oc,{label:(0,_e.__)("Mode","spacepress-admin"),value:t?"preview":"edit",onChange:y=>n(y==="preview"),options:[{value:"edit",label:(0,_e.__)("Edit","spacepress-admin"),content:(0,_e.__)("Edit","spacepress-admin")},{value:"preview",label:(0,_e.__)("Preview","spacepress-admin"),content:(0,_e.__)("Preview","spacepress-admin")}]})}),(0,Ee.jsxs)(Zd,{label:(0,_e.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ee.jsx)(gt,{icon:M$,label:(0,_e.__)("Desktop","spacepress-admin"),pressed:!o,onClick:()=>r(!1)}),(0,Ee.jsx)(gt,{icon:KR,label:(0,_e.__)("Phone","spacepress-admin"),pressed:o,onClick:()=>r(!0)})]})]}),(0,Ee.jsx)("span",{className:"studio-space-between"}),u.supported&&(0,Ee.jsx)(zle,{versions:u,liveUrl:g,narrow:f}),(0,Ee.jsx)(Ule,{versions:u,homeUrl:b?.home})]})}var Sm,Bt,_m,Rm,Sq,_e,Ee,yE,jle,kq=p(()=>{"use strict";Sm=l(D(),1),Bt=l(st(),1),_m=l(St(),1),Rm=l(Ce(),1),Sq=l(Jy(),1),_e=l(ke(),1);Ge();_q();Is();Ee=l(k(),1),yE={placement:"bottom-start",offset:6,className:"studio-menu"};jle=e=>(0,_e.sprintf)((0,_e.__)("Version %d","spacepress-admin"),e)});function pp(e,t,n){let[o,...r]=t,i={...e},s=r.length?pp(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function Cq(e){let n=Object.values((0,Go.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,Go.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,Go.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,Go.hasBlockSupport)(e,"typography.textAlign"),color:(0,Go.hasBlockSupport)(e,"color")&&(0,Go.hasBlockSupport)(e,"color.text",!0),background:(0,Go.hasBlockSupport)(e,"color")&&(0,Go.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,Go.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,Go.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:vE(e,"spacing.padding","top"),sides:vE(e,"spacing.padding","left"),gap:vE(e,"spacing.margin","bottom")}}function Eq(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=SE.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function RE(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var Go,km,vE,_E,Vs,SE,Tq=p(()=>{"use strict";Go=l(Vi(),1);km=(e,t)=>t.reduce((n,o)=>n?.[o],e),vE=(e,t,n)=>{let o=(0,Go.hasBlockSupport)(e,t)&&km(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};_E=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,Vs={bold:"core/bold",italic:"core/italic",link:"core/link"},SE=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Cm(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function Iq(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Wle)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest($le))continue;let c=t.getComputedStyle(a);o(Cm(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(f=>f.nodeType===Node.TEXT_NODE&&f.nodeValue?.trim())&&o(Cm(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Cm(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,Pq);return s.includes("#ffffff")||s.splice(Pq-1,1,"#ffffff"),s}function CE({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,$a.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,$a.jsx)("button",{type:"button",className:"is-none","aria-label":(0,kE.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,$a.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,$a.jsx)(fv.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,$a.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,kE.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,$a.jsx)(fv.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var fv,kE,$a,Wle,$le,Pq,Nq=p(()=>{"use strict";fv=l(st(),1),kE=l(ke(),1),$a=l(k(),1),Wle=400,$le='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',Pq=5});function Ga({label:e,children:t}){return(0,se.jsxs)("div",{className:"studio-row",children:[(0,se.jsx)("span",{"aria-hidden":"true",children:e}),(0,se.jsx)("div",{children:t})]})}function Em({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,io.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,se.jsx)(Ga,{label:e,children:(0,se.jsxs)("div",{className:"studio-length",children:[(0,se.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,se.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,De.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Gle({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,dc.useSelect)(m=>{let h=m(Jr.store).getSelectionStart(),w=m(Jr.store).getSelectionEnd();return h.clientId===e&&w.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&w.offset!==void 0?{start:Math.min(h.offset,w.offset),end:Math.max(h.offset,w.offset)}:null},[e,r]),[s,a]=(0,io.useState)(null),d=String(n[r]??""),c=RE(d,i);if(!c||!Aq(t,r))return null;let f=t==="core/button",u=f?String(n.url??""):c.active(Vs.link)?.attributes?.url??"",g=m=>{if(f)return o({url:m});let h=RE(d,s);m?o({[r]:h.toggle(Vs.link,{url:m})}):h.active(Vs.link)&&o({[r]:h.toggle(Vs.link)})};return(0,se.jsx)(Ga,{label:(0,De.__)("Words","spacepress-admin"),children:(0,se.jsxs)("div",{role:"group","aria-label":(0,De.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:m=>m.preventDefault(),children:[(0,se.jsx)("button",{type:"button","aria-label":(0,De.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(Vs.bold),onClick:()=>o({[r]:c.toggle(Vs.bold)}),children:(0,se.jsx)($i.Icon,{icon:kR,size:18})}),(0,se.jsx)("button",{type:"button","aria-label":(0,De.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(Vs.italic),onClick:()=>o({[r]:c.toggle(Vs.italic)}),children:(0,se.jsx)($i.Icon,{icon:CR,size:18})}),(0,se.jsx)($i.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:m=>{m&&a(i)},renderToggle:({isOpen:m,onToggle:h})=>(0,se.jsx)("button",{type:"button","aria-label":(0,De.__)("Link","spacepress-admin"),"aria-pressed":!!u,"aria-expanded":m,onClick:h,children:(0,se.jsx)($i.Icon,{icon:Ju,size:17})}),renderContent:({onClose:m})=>(0,se.jsx)(Jr.LinkControl,{value:u?{url:u}:void 0,settings:[],forceIsEditingLink:!u,onChange:h=>{g(h?.url??void 0),m()},onRemove:()=>{g(void 0),m()}})})]})})}function qle({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=Aq(e,o)&&Eq(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,se.jsx)(Ga,{label:(0,De.__)("Icon","spacepress-admin"),children:(0,se.jsxs)("div",{className:"studio-pair is-small",children:[(0,se.jsx)($i.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,se.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,De.__)("Change icon","spacepress-admin"):(0,De.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,De.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,se.jsx)("div",{className:"studio-symbols",children:SE.map(a=>(0,se.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,se.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,De.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,De.__)("Remove","spacepress-admin")})]})})}function Yle({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,dc.useDispatch)(Jr.store),a=R=>void s(e,R),d=(0,io.useMemo)(()=>Cq(t),[t]),[c,f]=(0,io.useState)([]);(0,io.useEffect)(()=>f(Iq(o)),[o,e]);let[u,g]=(0,io.useState)({}),{style:m}=n;(0,io.useEffect)(()=>{let R=()=>{let M=o.querySelector(`[data-block="${e}"]`),O=o.ownerDocument.defaultView;if(!M||!O)return;let P=O.getComputedStyle(_E(M,t)),N=O.getComputedStyle(t==="core/image"||t==="core/button"?M:_E(M,t));g({size:P.fontSize,weight:P.fontWeight,align:P.textAlign,color:P.color,background:P.backgroundColor,corners:P.borderTopLeftRadius,vertical:P.paddingTop,sides:P.paddingLeft,gap:N.marginBottom})};R();let L=setTimeout(R,120);return()=>clearTimeout(L)},[o,e,t,n,r]);let h=(...R)=>a({style:R.reduce((L,[M,O])=>pp(L,M,O),m)}),w=R=>Math.max(0,Math.round(parseFloat(R??"")||0)),b=(...R)=>L=>h(...R.map(M=>[M,L+"px"])),x=(R,L)=>{let M=km(m,R);return typeof M=="string"&&/^#[\da-f]{6}$/i.test(M)?M.toLowerCase():Cm(L??"")},y=(R,L,M)=>a({[L]:void 0,style:pp(m,["color",R],M)}),_=Number(u.weight)<450?"400":Number(u.weight)<600?"500":"700",v=u.align==="center"?"center":u.align==="right"||u.align==="end"?"right":"left",S=km(m,["background","backgroundImage"]),C=!!m||!!n.textColor||!!n.backgroundColor||!!n.fontSize,E=d.align&&(0,se.jsx)(Ga,{label:(0,De.__)("Align","spacepress-admin"),children:(0,se.jsx)(oc,{label:(0,De.__)("Align","spacepress-admin"),value:v,onChange:R=>h([["typography","textAlign"],R]),options:[{value:"left",label:(0,De.__)("Left","spacepress-admin"),content:(0,se.jsx)($i.Icon,{icon:OS,size:18})},{value:"center",label:(0,De.__)("Center","spacepress-admin"),content:(0,se.jsx)($i.Icon,{icon:MS,size:18})},{value:"right",label:(0,De.__)("Right","spacepress-admin"),content:(0,se.jsx)($i.Icon,{icon:DS,size:18})}]})}),T=d.color&&(0,se.jsx)(Ga,{label:(0,De.__)("Color","spacepress-admin"),children:(0,se.jsx)(CE,{label:(0,De.__)("Color","spacepress-admin"),value:x(["color","text"],u.color),colors:c,onChange:R=>y("text","textColor",R)})}),{text:I}=d,A=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,se.jsxs)(se.Fragment,{children:[I&&(0,se.jsxs)("div",{className:"studio-group",children:[d.size&&(0,se.jsx)(Em,{label:(0,De.__)("Size","spacepress-admin"),min:10,max:120,value:w(u.size),onChange:R=>a({fontSize:void 0,style:pp(m,["typography","fontSize"],R+"px")})}),d.weight&&(0,se.jsx)(Ga,{label:(0,De.__)("Weight","spacepress-admin"),children:(0,se.jsx)(oc,{label:(0,De.__)("Weight","spacepress-admin"),value:_,onChange:R=>h([["typography","fontWeight"],R]),options:[{value:"400",label:(0,De.__)("Regular","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,De.__)("Medium","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,De.__)("Bold weight","spacepress-admin"),content:(0,se.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),E,(0,se.jsx)(Gle,{clientId:e,name:t,attributes:n,update:a}),T,(0,se.jsx)(qle,{name:t,attributes:n,update:a})]}),A&&(0,se.jsxs)("div",{className:"studio-group",children:[d.background&&(0,se.jsx)(Ga,{label:(0,De.__)("Background","spacepress-admin"),children:(0,se.jsx)(CE,{none:!0,label:(0,De.__)("Background","spacepress-admin"),value:x(["color","background"],u.background),colors:c,onChange:R=>y("background","backgroundColor",R)})}),d.picture&&(0,se.jsx)(Ga,{label:(0,De.__)("Picture","spacepress-admin"),children:(0,se.jsxs)("div",{className:"studio-pair is-small",children:[(0,se.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:S?.url?(0,De.__)("Replace","spacepress-admin"):(0,De.__)("Add","spacepress-admin")}),S?.url&&(0,se.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,De.__)("Remove","spacepress-admin")})]})}),!I&&T,!I&&E,d.corners&&(0,se.jsx)(Em,{label:(0,De.__)("Corners","spacepress-admin"),max:60,value:w(u.corners),onChange:b(["border","radius"])}),d.vertical&&(0,se.jsx)(Em,{label:(0,De.__)("Top, bottom","spacepress-admin"),max:160,value:w(u.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,se.jsx)(Em,{label:(0,De.__)("Sides","spacepress-admin"),max:160,value:w(u.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)(Em,{label:(0,De.__)("Gap below","spacepress-admin"),max:200,value:w(u.gap),onChange:b(["spacing","margin","bottom"])})}),C&&(I||A||d.gap)&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,De.__)("Reset Style","spacepress-admin")})})]})}function Oq({body:e,index:t,height:n,locked:o,field:r,narrow:i}){let{selectBlock:s,clearSelectedBlock:a,moveBlocksUp:d,moveBlocksDown:c,duplicateBlocks:f,removeBlock:u,updateBlockAttributes:g}=(0,dc.useDispatch)(Jr.store),m=(0,dc.useSelect)(M=>{let O=M(Jr.store),P=O.getSelectedBlockClientId(),N=P&&O.getBlock(P);if(!N)return null;let j=O.getBlockRootClientId(P),B=O.getBlockOrder(j??""),V=B.indexOf(P),F=O.getBlockEditingMode(P)==="default";return{clientId:P,block:N,free:F,up:F&&V>0&&O.canMoveBlock(P),down:F&&V<B.length-1&&O.canMoveBlock(P),remove:F&&O.canRemoveBlock(P),duplicate:F&&(0,mv.hasBlockSupport)(N.name,"multiple",!0)&&O.canInsertBlockType(N.name,j??void 0)}},[]),h=m?.clientId,w=(0,dc.useSelect)(M=>{let O=M(Jr.store);return h?O.getBlockParents(h).map(P=>P+"|"+O.getBlockName(P)).join(" "):""},[h]),[b,x]=(0,io.useState)(!1),[y,_]=(0,io.useState)(!i),{setWhole:v}=oo();if((0,io.useEffect)(()=>()=>v(null),[h,v]),(0,io.useEffect)(()=>x(!1),[h]),(0,io.useEffect)(()=>{r&&_(!0)},[r]),!m)return null;let{block:S}=m,{name:C}=S,E=S.attributes,T=w.split(" ").filter(Boolean).map(M=>M.split("|")),I=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,C),A=({id:M,url:O,alt:P})=>{g(S.clientId,C==="core/image"?{id:M,url:O,alt:Pw(S.clientId,{url:E.url,alt:Cr(E.alt)},{url:O,alt:P})}:{style:pp(E.style,["background","backgroundImage"],{id:M,url:O,source:"file"})})},R=M=>void g(S.clientId,{alt:M}),L=C==="core/image"?E.url:km(E.style,["background","backgroundImage"])?.url;return(0,se.jsx)("aside",{className:"studio-panel studio-inspector","data-open":y||void 0,"aria-label":(0,De.__)("Selected block","spacepress-admin"),children:b?(0,se.jsx)(Iw,{value:L,of:C==="core/image"?{at:S.clientId,alt:Cr(E.alt),describe:R}:void 0,choose:A,back:()=>x(!1)}):(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("div",{className:"studio-trail",children:[(0,se.jsx)("nav",{"aria-label":(0,De.__)("Where the block is","spacepress-admin"),children:(0,se.jsx)("ol",{children:[(0,se.jsx)("button",{type:"button",onClick:()=>void a(),children:(0,De.__)("Content","spacepress-admin")},"page"),...T.map(([M,O])=>(0,se.jsx)("button",{type:"button",onClick:()=>void s(M,null),children:ji(O,M===T[0][0])},M)),...r?[(0,se.jsx)("button",{type:"button",onClick:()=>v("all"),children:ji(C,!T.length)},"block"),...r.section?[(0,se.jsx)("button",{type:"button",title:r.section,onClick:()=>v("section"),children:r.section},"section")]:[],r.label]:[ji(C,!T.length)]].slice(-3).map((M,O,P)=>(0,se.jsx)("li",{"aria-current":O===P.length-1?"true":void 0,children:M},O))})}),i&&(0,se.jsx)(gt,{icon:Bo,className:"studio-sheet-toggle",label:y?(0,De.__)("Hide settings","spacepress-admin"):(0,De.__)("Show settings","spacepress-admin"),"aria-expanded":y,onClick:()=>_(!y)})]}),!o&&(i||m.up||m.down||m.remove||m.duplicate)&&(0,se.jsxs)("div",{role:"group","aria-label":(0,De.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,se.jsx)(sv,{body:e,index:t,docked:!0}),(0,se.jsx)(gt,{icon:fr,label:(0,De.__)("Move up","spacepress-admin"),disabled:!m.up,onClick:()=>void d([S.clientId],Mq(T))}),(0,se.jsx)(gt,{icon:yi,label:(0,De.__)("Move down","spacepress-admin"),disabled:!m.down,onClick:()=>void c([S.clientId],Mq(T))}),(0,se.jsx)(gt,{icon:ps,label:(0,De.__)("Duplicate","spacepress-admin"),disabled:!m.duplicate,onClick:()=>void f([S.clientId])}),(0,se.jsx)(gt,{icon:Al,label:(0,De.__)("Remove","spacepress-admin"),disabled:!m.remove,onClick:()=>void u(S.clientId)})]}),(0,se.jsxs)("div",{className:"studio-settings",children:[C==="core/image"&&(0,se.jsx)("div",{className:"studio-group",children:(0,se.jsx)(cm,{at:S.clientId,url:E.url,alt:E.alt,replace:()=>x(!0),remove:()=>void g(S.clientId,{id:void 0,url:void 0,alt:""}),describe:R})}),I&&(0,se.jsx)("div",{className:"studio-group studio-fields",children:(0,se.jsx)(Jr.InspectorControls.Slot,{})}),m.free&&!o&&!r&&(0,se.jsx)(Yle,{clientId:S.clientId,name:C,attributes:E,body:e,height:n,choosePicture:()=>x(!0)},S.clientId)]})]})})}var io,Jr,mv,$i,dc,De,se,Aq,Mq,Lq=p(()=>{"use strict";io=l(D(),1),Jr=l(kn(),1),mv=l(Vi(),1),$i=l(st(),1),dc=l(Ce(),1),De=l(ke(),1);Ge();Tq();gE();Nq();Ts();ym();j2();Is();se=l(k(),1);Aq=(e,t)=>(0,mv.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";Mq=e=>e.at(-1)?.[0]??""});function Vq(){let e=(0,gv.useSelect)(n=>n(EE.store).getNotices(),[]).filter(({type:n})=>n!=="snackbar").filter(({id:n},o,r)=>n!=="wpEditorAutosaveRestore"||!r.some(i=>i.id==="studio-recovery")),{removeNotice:t}=(0,gv.useDispatch)(EE.store);return e.length?(0,qa.jsx)("div",{className:"studio-notices",children:e.map(({id:n,status:o,content:r,actions:i,isDismissible:s})=>(0,qa.jsxs)("div",{role:o==="error"?"alert":"status","data-status":o,children:[(0,qa.jsx)("p",{children:r}),i?.map(({label:a,url:d,onClick:c})=>d?(0,qa.jsx)("a",{className:"studio-action",href:d,children:a},a):(0,qa.jsx)("button",{type:"button",className:"studio-action",onClick:c,children:a},a)),s!==!1&&(0,qa.jsx)(gt,{icon:Pl,label:(0,Dq.__)("Dismiss","spacepress-admin"),onClick:()=>void t(n)})]},n))}):null}var gv,Dq,EE,qa,Hq=p(()=>{"use strict";gv=l(Ce(),1),Dq=l(ke(),1);Ge();EE=l(xr(),1);Is();qa=l(k(),1)});function Kle(e,t){let n=(0,Pm.useSelect)(o=>o(hv.store).getBlocks(),[]);return(0,bv.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>Bq(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Tm.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?eq(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>lE(s,r))).map(s=>({...s,at:()=>Bq(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Tm.__)("Footer","spacepress-admin"))]},[e,n,t])}function jq({switcher:e,homePath:t,body:n,height:o,open:r,reveal:i,close:s,region:a}){let{pages:d,key:c,unsaved:f,opening:u,more:g,loading:m,loadMore:h}=e,{selectBlock:w,clearSelectedBlock:b}=(0,Pm.useDispatch)(hv.store),x=(0,Pm.useSelect)(C=>{let E=C(hv.store),T=E.getSelectedBlockClientId();return T?[T,...E.getBlockParents(T)].join(" "):""},[]).split(" "),[y,_]=(0,bv.useState)(""),v=Kle(n,o),{setWhole:S}=oo();return(0,qo.jsxs)("nav",{ref:a,className:"studio-panel studio-outline",onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),s())},"aria-label":(0,Tm.__)("Pages and sections","spacepress-admin"),children:[(0,qo.jsx)("ul",{children:d.map((C,E)=>(0,qo.jsxs)("li",{children:[(0,qo.jsxs)("button",{type:"button","aria-current":C.key===c?"page":void 0,"aria-busy":u===C.key,onClick:()=>r(C,E),children:[(0,qo.jsx)(Fq.Icon,{icon:C.path!==null&&C.path===t?vi:ba,size:16}),(0,qo.jsx)("span",{children:C.title}),f.has(C.key)&&(0,qo.jsx)(av,{})]}),C.key===c&&v.length>0&&(0,qo.jsx)("ul",{children:v.map(T=>(0,qo.jsx)("li",{children:(0,qo.jsx)("button",{type:"button","aria-current":(T.clientId?x.includes(T.clientId):T.key===y)?"true":void 0,onClick:()=>{S("all"),_(T.key),T.clientId?w(T.clientId,null):b(),i(T.at())},children:T.name})},T.key))})]},C.path??C.key))}),g&&(0,qo.jsx)("button",{type:"button",className:"studio-action",disabled:m,onClick:h,children:(0,Tm.__)("Show more pages","spacepress-admin")})]})}var bv,Fq,hv,Pm,Tm,qo,Bq,zq=p(()=>{"use strict";bv=l(D(),1),Fq=l(st(),1),hv=l(kn(),1),Pm=l(Ce(),1),Tm=l(ke(),1);Ge();Ts();ym();cv();qo=l(k(),1),Bq=e=>e?.getBoundingClientRect().top??0});function Uq(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function pc(e,t){let n=Uq(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??TE(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function up(e,t){let n=Uq(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,TE(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??TE(e))-r)}var TE,xv=p(()=>{"use strict";TE=e=>e.documentElement.scrollHeight});function Wq({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,So.useState)(t),[c,f]=(0,So.useState)(""),u=(0,So.useRef)(i);u.current=i;let g=(0,So.useRef)(null),m=(0,So.useRef)(n);(0,So.useEffect)(()=>{s.current=()=>{let _=g.current?.querySelector("iframe")?.contentDocument;return{page:a,place:_?.defaultView&&_.readyState==="complete"?pc(_,_.defaultView.scrollY):null}}},[s,a]),(0,So.useEffect)(()=>g.current?.focus({preventScroll:!0}),[]);async function h(_,v){let S=_.getAttribute("href"),C=new URL(v.link,window.location.origin);if(!S||!URL.canParse(S,C))return;let E=new URL(S,C),T=E.origin===window.location.origin?await e.find(E.pathname):void 0;T?(f(""),m.current=null,d(T)):f((0,Im.sprintf)((0,Im.__)("Links to %s open only on the live site.","spacepress-admin"),E.origin===window.location.origin?E.pathname:E.host||E.href))}function w(_){_.key==="Escape"&&!_.defaultPrevented&&u.current()}(0,So.useEffect)(()=>(document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)),[]);let b=(0,So.useRef)(a);b.current=a;let x=(0,So.useRef)(new WeakSet);function y(_){!_||x.current.has(_)||(x.current.add(_),_.addEventListener("click",v=>{let S=v.target.closest("a[href], area[href]");!S||S.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(S,b.current))},!0),_.addEventListener("auxclick",v=>v.preventDefault(),!0),_.addEventListener("keydown",w))}return(0,So.useEffect)(()=>{let _=requestAnimationFrame(function v(){let S=g.current?.querySelector("iframe")?.contentDocument;y(S),(!S||S.URL==="about:blank"||S.readyState!=="complete")&&(_=requestAnimationFrame(v))});return()=>cancelAnimationFrame(_)},[a]),(0,Nm.jsxs)("section",{ref:g,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Im.__)("Preview","spacepress-admin"),children:[(0,Nm.jsx)(lv,{page:a,copy:r(a),onLoad:({contentDocument:_})=>{y(_),_&&m.current&&_.defaultView?.scrollTo(0,up(_,m.current))}},a.key),(0,Nm.jsx)("p",{role:"status",hidden:!c,children:c})]})}var So,Im,Nm,$q=p(()=>{"use strict";So=l(D(),1),Im=l(ke(),1);cv();xv();Nm=l(k(),1)});import{ReviewItems as Xle,useReview as Zle}from"@spacepress-admin/admin-toolkit";function Gq({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:f}=Zle(String(e)),u=r&&!a?r:null,g=u?.state==="ready",m=r?(0,so.sprintf)((0,so.__)("Publish %s?","spacepress-admin"),r.title):(0,so.__)("Review & publish","spacepress-admin");return(0,zn.jsxs)(Qr.Modal,{title:m,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,zn.jsx)(Qr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,so.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,zn.jsx)(Qr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,so.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,so.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),u?.outdated&&(0,zn.jsx)(Qr.Notice,{status:"warning",isDismissible:!1,children:(0,so.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),u&&!g&&(0,zn.jsx)("p",{children:u.state==="published"?(0,so.__)("This version is already published.","spacepress-admin"):(0,so.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,zn.jsx)(Qr.Spinner,{}),r&&(g||a)&&(0,zn.jsxs)(zn.Fragment,{children:[(0,zn.jsx)("p",{className:"studio-publish__lead",children:(0,so.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),(0,zn.jsx)(Xle,{items:r.items,busy:s,open:h=>{n(),o(h)}})]}),(0,zn.jsxs)("footer",{children:[(0,zn.jsx)(Qr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,so.__)("Keep editing","spacepress-admin")}),g&&(0,zn.jsx)(Qr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d,onClick:()=>void f("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,so.__)("Publishing","spacepress-admin"):(0,so.__)("Publish","spacepress-admin")})]})]})}var Qr,so,zn,qq=p(()=>{"use strict";Qr=l(st(),1),so=l(ke(),1),zn=l(k(),1)});function uc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?Hs.get(Ro(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>uc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;for(let[i,s]of Object.entries(n.params))if(Xq.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Am(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Qle(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>Xq.includes(i)||i.startsWith("c_"))?Hs.set(Ro(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):Hs.delete(Ro(e,t.id))}function ME(e,t){Hs.clear();let n=e.select(fp.store);for(let o of t){if(!o.params||o.stale)continue;let r=mp(o);Hs.set(Ro(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(fp.store).receiveEntityRecords("postType",r,[uc(r,i)])}}function vv(e){let t=IE();if(Hs.clear(),!e)return;let n=e.select(fp.store);for(let o of t){let r=mp(o);n.hasEntityRecord("postType",r,o.id)&&(0,PE.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(fp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(fp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var PE,yv,fp,Mm,wv,Jle,Kq,Xq,Hs,Ro,IE,mp,Am,Yq,NE,AE=p(()=>{"use strict";PE=l(Ir(),1),yv=l(Vi(),1),fp=l(St(),1),Mm={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},wv=Object.fromEntries(Object.entries(Mm).map(([e,t])=>[t,e])),Jle=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,Kq=/"_rev":"(?:[^"\\]|\\.)*"/,Xq=["title","content","excerpt"],Hs=new Map,Ro=(e,t)=>e+"/"+t,IE=()=>Array.from(Hs.values()),mp=e=>wv[e.rest],Am=(e,t)=>typeof t=="string"?e.replace(Kq,()=>'"_rev":'+JSON.stringify(t)):e;Yq=e=>(0,yv.serialize)((0,yv.parse)(e.replace(Kq,'"_rev":""'))),NE=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||Yq(e)===Yq(t));PE.default.use((e,t)=>{let n=Hs.size?Jle.exec(e.path??""):null;if(!n)return t(e);let o=wv[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(f=>uc(o,f)):uc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(f=>uc(o,f)):uc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?Hs.get(Ro(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(NE(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(Qle(o,s,i,a),uc(o,a)))})});function oce(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function Zq(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Jq(e,{records:t,build:n},o){let r=e.resolveSelect(Gi.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),f=d?c?.tsxShared?.find(({id:g})=>Number(g)===a.id):c;if(f&&rce(f,a.data))continue;(!!f&&a.build===void 0&&n===o.build&&a.version===o.versionOf(HE(a))&&a.base===(d?f._rev:f.sp_base)&&!e.select(Gi.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function ice(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,BE.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([f,u])=>f.startsWith("_")||/^(style|className|url|id)$/.test(f)?[]:t(typeof u=="object"&&u&&"toHTMLString"in u?String(u):u)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function tY({ready:e,build:t,draft:n,collect:o}){let r=(0,gp.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,gp.useDispatch)(eY.store),c=(0,gp.useSelect)(h=>{let w=h(Gi.store).getCurrentUser()?.id,b=h(Gi.store).getEntityRecord("root","__unstableBase",void 0)?.home;return w&&b?[nce,w,new URL(b).pathname].join("-"):null},[]),f=(0,Ya.useRef)({build:t,draft:n,collect:o});f.current={build:t,draft:n,collect:o};let u=(0,Ya.useCallback)(h=>{let{draft:w}=f.current;return w?.items.some(b=>Ro(wv[b.rest],b.id)===h)?w.id:null},[]),g=(0,Ya.useCallback)(()=>{if(!c)return;if(DE)return Zq(c,null);let h=r.select(Gi.store),w=f.current.collect().flatMap(({name:_,id:v,data:S})=>{if(!Number(v))return[];let C=Ro(_,v),E=_==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,T=h.getEditedEntityRecord("postType",_,v);return[{name:_,id:Number(v),title:String(VE(T&&T.title)||(0,ko.__)("(no title)","spacepress-admin")),version:u(C),data:S,base:(_==="sp_tsx_text"?E?.rev:Ur.get(C)?.base)??null,...E?.page!==void 0&&{page:Number(E.page)}}]}),b=new Set(w.map(HE)),x=Om.get(c),y=(x?.records??[]).filter(_=>!b.has(HE(_))).map(_=>x.build===f.current.build?_:{..._,build:x.build});Zq(c,{at:w.length||!x?Date.now():x.at,build:f.current.build,records:[...w,...y]})},[c,r,u]),m=(0,Ya.useCallback)(async h=>{if(!c)return;let w=C=>C.length?Om.set(c,{...h,records:C}):Om.delete(c),{fresh:b,old:x}=await Jq(r,h,{build:f.current.build,versionOf:u});if(!b.length&&!x.length){w([]),d(OE),g();return}w([...b,...x]);let y=C=>{w(C),d(OE),d(ece),g(),C.length&&m({...h,records:C})},_=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let C=await Jq(r,h,{build:f.current.build,versionOf:u}),{editEntityRecord:E}=r.dispatch(Gi.store),T=[...C.old],I=!0;for(let R of C.fresh){let L=I?{}:{isCached:!0};if(R.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(R.id,R.page,R.base,R.data,L)){T.push(R);continue}}else{let M=r.select(Gi.store).getRawEntityRecord("postType",R.name,R.id),{content:O,...P}=R.data,N=typeof O=="string"?Am(O,M?._rev):void 0;await E("postType",R.name,R.id,{...P,...N!==void 0&&{content:N,blocks:(0,BE.parse)(N)}},L)}I=!1}y(T);let A=C.fresh.filter(R=>!T.includes(R));A.length&&s((0,ko.sprintf)((0,ko.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),LE(A)),{type:"snackbar",id:"studio-recovered"})},S=()=>navigator.clipboard.writeText(ice(x)).then(()=>void s((0,ko.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,ko.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,ko.sprintf)((0,ko.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),LE(b),_),x.length>0&&(0,ko.sprintf)((0,ko.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),LE(x),_)].filter(Boolean).join(" "),{id:OE,isDismissible:!1,actions:[...b.length?[{label:(0,ko.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,ko.__)("Copy text","spacepress-admin"),onClick:()=>void S()}]:[],{label:(0,ko.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:C}of[...b,...x])window.sessionStorage.removeItem(tce(C));y([])}}]})},[c,r,u,g,d,s,a,i]);(0,Ya.useEffect)(()=>{if(!e||!c)return;DE=!1;let h=Om.get(c)??(r.select(Gi.store).__experimentalGetDirtyEntityRecords().length?null:oce(c));h&&(Om.set(c,h),m(h));let w=0,b=()=>{w||=window.setTimeout(()=>{w=0,g()},400)},x=()=>{clearTimeout(w),w=0,g()},y=r.subscribe(b,Gi.store);return window.addEventListener("pagehide",x),()=>{y(),window.removeEventListener("pagehide",x),x()}},[e,c,r,m,g])}var Ya,BE,Gi,gp,Qq,ko,eY,OE,ece,tce,nce,Om,DE,VE,HE,LE,rce,nY=p(()=>{"use strict";Ya=l(D(),1),BE=l(Vi(),1),Gi=l(St(),1),gp=l(Ce(),1),Qq=l(Jl(),1),ko=l(ke(),1),eY=l(xr(),1);Ni();AE();OE="studio-recovery",ece="wpEditorAutosaveRestore",tce=e=>"wp-autosave-block-editor-post-"+e,nce="wp-autosave-spacepress-pages",Om=new Map,DE=!1;(0,Qq.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{DE=!0});VE=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,HE=({name:e,id:t})=>Ro(e,t),LE=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),rce=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?NE(VE(e.content),o):JSON.stringify(VE(e[n]))===JSON.stringify(o))});function oY({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Lm.useRef)(null);(0,Lm.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let f=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!f||c.button!==0||c.target.closest("button"))return;let u=f.getBoundingClientRect(),g=u.width/(f.querySelector("iframe")?.offsetWidth||u.width);i.current={page:n,x:(c.clientX-u.left)/g,y:(c.clientY-u.top)/g,keys:[]}},a=c=>{let f=i.current;if(!f||c.altKey||c.isComposing)return;let u=c.ctrlKey||c.metaKey;(u?c.key.toLowerCase()!=="a":c.key.length>1&&!ace.includes(c.key))||(f.keys.push(u?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Lm.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+sce,f=a.getSelection(),u=()=>{let b=f?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},g=!1,m=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(m++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&f?.collapse(y.offsetNode,y.offset)},w=requestAnimationFrame(function b(){if(i.current===s){if(g){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let y=(f?.anchorNode instanceof d.Element?f.anchorNode:f?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&f?.selectAllChildren(y)}else if(x==="End"||x==="Home")f?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let y=x;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(u())g=!0;else if(m<6&&performance.now()<c)h();else{i.current=null;return}w=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(w)},[t,n,r])}var Lm,sce,ace,rY=p(()=>{"use strict";Lm=l(D(),1),sce=2e3,ace=["End","Home","Backspace"]});function fce({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?cce:0,s=o?12:lce,a=e*t+(e-1)*Sv;return{inset:i,edge:s,overview:Math.min(.5,_v((r.width-i-s*2)/a)),focus:_v(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:_v(Math.min(1,(r.width-i-s-(o?s:dY))/t))}}function pY(e){let[t,n]=(0,En.useState)(null),[o,r]=(0,En.useState)({width:0,height:0}),[i,s]=(0,En.useState)(null),a=(0,aY.useReducedMotion)(),{width:d,all:c}=e,{inset:f,edge:u,overview:g,focus:m,single:h}=fce(e,o),w=i??(c?g:h),b=c?0:o.width-f-u-(e.aside&&!e.narrow?dY:u)-d*w,x=f+u+Math.max(0,b/2),y=(0,En.useRef)({zoom:0,start:0}),_=(0,En.useRef)(null),v=(0,En.useRef)(0),[S,C]=(0,En.useState)(0);(0,En.useEffect)(()=>{if(!t)return;let R=new ResizeObserver(()=>r({width:t.clientWidth,height:t.clientHeight}));R.observe(t);let L=()=>{_.current&&(cancelAnimationFrame(v.current),_.current=null,C(M=>M+1))};return t.addEventListener("wheel",L,{passive:!0}),()=>{R.disconnect(),t.removeEventListener("wheel",L)}},[t]);let E=(0,En.useCallback)((R,L)=>{y.current={zoom:R,start:L},t?.style.setProperty("--z",String(R)),t?.style.setProperty("--x",L+"px")},[t]);(0,En.useLayoutEffect)(()=>{if(!t||!o.width)return;let R={...y.current,left:t.scrollLeft,top:t.scrollTop},L=_.current;cancelAnimationFrame(v.current);let M=R.zoom===0;if(!M&&!L&&R.zoom===w&&R.start===x)return;let O=(j,B,V)=>{if(L&&"page"in L){let F=L.page*(d+Sv)*w,G=L.at===void 0?0:Math.max(0,L.top?L.at*w+Bs-sY:L.at*w-(o.height-Bs)/3);t.scrollTo(R.left+(F-R.left)*j,R.top+(G-R.top)*j)}else{let{x:F,y:G}=L?L.point:{x,y:Bs};t.scrollTo((R.left+F-R.start)/R.zoom*B+V-F,(R.top+G-Bs)/R.zoom*B+Bs-G)}};if(M||a||L?.now){E(w,x),(!M||L)&&O(1,w,x),_.current=null;return}let P=performance.now(),N=j=>{let B=Math.min(1,Math.max(0,(j-P)/uce)),V=1-(1-B)**3,F=R.zoom*(w/R.zoom)**V,G=R.start+(x-R.start)*V;E(F,G),O(V,F,G),B<1?v.current=requestAnimationFrame(N):_.current=null};return v.current=requestAnimationFrame(N),()=>cancelAnimationFrame(v.current)},[t,o.width,o.height,w,x,d,a,E,S]);let T=(0,En.useCallback)((R,L)=>{_.current=L,s(R),C(M=>M+1)},[]),I={x:o.width/2,y:o.height/2},A=(0,En.useCallback)((R,L)=>{if(!t||!R.ctrlKey&&!R.metaKey)return;R.preventDefault();let M=t.getBoundingClientRect(),O=L?.getBoundingClientRect(),P=O?O.left+R.clientX*y.current.zoom:R.clientX,N=O?O.top+R.clientY*y.current.zoom:R.clientY;T(_v(y.current.zoom*Math.exp(-R.deltaY/240)),{point:{x:P-M.left,y:N-M.top},now:!0})},[t,T]);return{setStage:n,stage:t,room:o,zoom:w,wheel:A,narrow:e.narrow,tail:c&&w>=FE?Math.max(u,o.width-x-d*w):u,editable:w>=FE,inFit:i===null,fit:()=>T(null,c?{page:0}:{point:{x,y:Bs}}),at:()=>Math.max(0,((t?.scrollTop??0)+sY-Bs)/(y.current.zoom||1)),step(R,L=I){let M=R>0?iY.find(O=>O>w+.01):iY.findLast(O=>O<w-.01);M&&T(M,{point:L})},show(R,L,M=!1){T(c?w>=FE?i:m:i,{page:c?R:0,at:L,top:M})},land:(R,L)=>T(i,{page:c?R:0,at:L,top:!0,now:!0}),reset:()=>T(null,{page:0,now:!0})}}var En,aY,lY,cY,Sv,Bs,lce,cce,dY,FE,dce,pce,iY,uce,sY,_v,uY=p(()=>{"use strict";En=l(D(),1),aY=l(Ho(),1),lY=994,cY=390,Sv=94,Bs=87,lce=19,cce=199,dY=247,FE=.4,dce=.1,pce=2,iY=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],uce=280,sY=52,_v=e=>Math.min(pce,Math.max(dce,e))});import{errorMessage as mce}from"@spacepress-admin/admin-toolkit";function gY(e){let t=(0,hp.useRegistry)(),{createErrorNotice:n,createSuccessNotice:o,createWarningNotice:r,removeNotice:i}=(0,hp.useDispatch)(mY.store),[s,a]=(0,Gt.useState)(null),[d,c]=(0,Gt.useState)(!0),[f,u]=(0,Gt.useState)(null),[g,m]=(0,Gt.useState)(null),h=(0,Gt.useRef)(!1),w=(0,hp.useSelect)(P=>P(Ka.store).__experimentalGetDirtyEntityRecords(),[]),b=w.filter(({kind:P,name:N,key:j})=>P==="postType"&&j!==void 0&&Object.hasOwn(Mm,N)),x=w.length-b.length,y=(0,Gt.useRef)(!1),_=(0,Gt.useRef)(new Set),v=(0,Gt.useCallback)(async()=>{let P=await(0,qi.default)({path:fc+"/versions"});return y.current&&(P.draft?ME(t,P.draft.items):vv(),a(P)),P},[t]);(0,Gt.useEffect)(()=>{if(!e)return;let P=!0;return y.current=!0,v().then(({draft:N})=>{let j=P&&jE(N);!N||!j||r((0,un.sprintf)((0,un.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),j,N.number),{id:"studio-stale"})}).catch(()=>{P&&(c(!1),a(gce))}),()=>{P=!1,y.current=!1,vv(t)}},[e,v,t,r]);let S=(0,Gt.useCallback)(()=>{let P=t.select(Ka.store);return P.__experimentalGetDirtyEntityRecords().flatMap(({kind:N,name:j,key:B})=>{if(N!=="postType"||B===void 0||!Object.hasOwn(Mm,j))return[];let V=P.getEntityRecordNonTransientEdits("postType",j,B),{content:F}=V,G=typeof F=="function"?{...V,content:F(P.getEditedEntityRecord("postType",j,B))}:V;return[{name:j,id:B,edits:V,data:G}]})},[t]),C=(0,Gt.useCallback)(async()=>{let P=t.select(Ka.store);t.dispatch(fY.store).__unstableMarkLastChangeAsPersistent();let N=S(),j=new Set(N.map(({name:Y,id:z})=>Ro(Y,z))),B=IE(),{id:V}=await(0,qi.default)({path:fc+"/reviews",method:"POST",data:{version:!0}}),F=(Y,z,U)=>(0,qi.default)({path:`/wp/v2/${Mm[Y]}/${z}`,method:"POST",data:{...U,sp_review:V}}),G=0;for(let Y of B){let z=mp(Y);if(j.has(Ro(z,Y.id)))continue;let{content:U,_rev:K,...J}=Y.params;await F(z,Y.id,{...J,...z==="page"&&{sp_base:Y.base},...K!==void 0&&{_rev:K},...U!==void 0&&{content:Am(String(U),K)}}),G++}for(let{name:Y,id:z,data:U}of N){let K=B.find(J=>Ro(mp(J),J.id)===Ro(Y,z))?.params;await F(Y,z,{...K,...U}),G++}await(0,qi.default)({path:`${fc}/reviews/${V}/seal`,method:"POST",data:{count:G}});let{draft:W}=await(0,qi.default)({path:fc+"/versions"});if(W?.id!==V)throw new Error((0,un.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return t.batch(()=>{ME(t,W.items);for(let{name:Y,id:z,edits:U}of N){let K=P.getEntityRecord("postType",Y,z);K&&t.dispatch(Ka.store).receiveEntityRecords("postType",Y,[K],void 0,!1,U)}}),await v(),W},[t,S,v]),[E,T]=(0,Gt.useState)(null),I=(0,Gt.useCallback)(async P=>{let N=t.select(Ka.store);for(let j of P){let B=mp(j),V=N.getEntityRecord("postType",B,j.id);if(!V)continue;let F=await(0,qi.default)({path:`/wp/v2/${j.rest}/${j.id}?context=edit`});typeof V._rev=="string"&&typeof F._rev=="string"&&(B==="sp_tsx_page"?window.spPageCopies?.became(V._rev,F._rev):window.spComponentText?.became?.(j.id,F._rev)),t.dispatch(Ka.store).receiveEntityRecords("postType",B,[F])}},[t]),A=(0,Gt.useCallback)(async(P,N,j)=>{if(h.current)return!1;h.current=!0,u(P),i("studio-save");try{return await N(),!0}catch(B){return n(mce(B,j),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{h.current=!1,u(null)}},[n,i]),R=(0,Gt.useCallback)(()=>A("save",async()=>{if(!S().length)return;let P=s?.draft&&jE(s.draft),{number:N}=await C();i("studio-stale"),o(P?(0,un.sprintf)((0,un.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),N,P,s.draft.number):(0,un.sprintf)((0,un.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),N),{id:"studio-save",type:"snackbar"})},(0,un.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[A,s,S,C,o,i]),L=(0,Gt.useCallback)(()=>A("save",async()=>{let P=s?.draft??null,N=await(0,qi.default)({path:fc+"/versions"}),j=N.draft&&N.draft.id!==P?.id?N.versions.find(({id:F})=>F===N.draft.id):void 0;if(j&&!_.current.has(j.id))throw _.current.add(j.id),a(F=>F&&{...F,versions:N.versions}),new Error((0,un.sprintf)((0,un.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),j.number,j.author));if(P&&N.draft?.id===P.id&&(P=N.draft),P&&N.versions.find(({id:F})=>F===P.id)?.state!=="ready"&&!S().length)throw await v(),new Error((0,un.sprintf)((0,un.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),P.number));let V=jE(P);if(V)throw new Error((0,un.sprintf)((0,un.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),V,P.number));(!P||P.outdated||S().length)&&(P=await C()),i("studio-stale"),T(P.id)},(0,un.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[A,s,v,S,C,i]),M=(0,Gt.useCallback)(async P=>{let N=s?.draft;if(h.current||N?.id!==P)throw new Error((0,un.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));h.current=!0,u("publish");try{let j;await(0,qi.default)({path:`${fc}/reviews/${P}/publish`,method:"POST"}).catch(Y=>{j=Y});let B=await(0,qi.default)({path:fc+"/versions"}),V=B.versions.find(Y=>Y.id===P)?.state==="ready",F={...B,draft:V?N:null};if(B.live!==N.number)throw a(F),j??new Error((0,un.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));vv(),await I(N.items),a(F);let G=t.select(Ka.store),W=N.items.flatMap(Y=>(Y.rest==="pages"?G.getEntityRecord("postType","page",Y.id)?.status:"publish")==="publish"?[]:[Y.title]);m({number:N.number,hidden:W})}finally{h.current=!1,u(null)}},[s,I,t]),O=b.length>0;return(0,Gt.useEffect)(()=>{O&&m(null)},[O]),{ready:s!==null,supported:d,busy:f,unsaved:O,others:x,save:R,review:L,reviewing:E,closeReview:()=>T(null),publish:M,announced:g,reload:v,collect:S,build:s?.build??null,draft:s?.draft??null,live:s?.live??null,versions:s?.versions??[],dismiss:()=>m(null)}}var Gt,qi,fY,Ka,hp,un,mY,fc,jE,gce,hY=p(()=>{"use strict";Gt=l(D(),1),qi=l(Ir(),1),fY=l(kn(),1),Ka=l(St(),1),hp=l(Ce(),1),un=l(ke(),1),mY=l(xr(),1);AE();fc="/spacepress-admin/v1",jE=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",gce={draft:null,live:null,versions:[]}});function xY({on:e,live:t,page:n,body:o,stage:r}){let i=(0,bY.useRegistry)(),{at:s}=r,a=(0,Dm.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(Rv.store),f=c.getSelectedBlockClientId(),u=c.getSelectionStart(),g=c.getSelectionEnd(),m={place:pc(o.ownerDocument,s())};f&&(m.block={name:c.getBlockName(f)??"",path:[...c.getBlockParents(f),f].map(h=>c.getBlockIndex(h)),...u.clientId===f&&g.clientId===f&&u.attributeKey&&u.attributeKey===g.attributeKey&&u.offset!==void 0&&g.offset!==void 0&&{text:{key:u.attributeKey,start:u.offset,end:g.offset}}}),Da.set(n,m)},[e,t,o,r.editable,s,i,n]);(0,Dm.useEffect)(()=>e?uw(a):void 0,[e,a]);let d=(0,Dm.useCallback)(({block:c})=>{let f=i.select(Rv.store);if(!c||f.getSelectedBlockClientId())return;let u="";for(let h of c.path)u=f.getBlockOrder(u)[h]??"gone";if(f.getBlockName(u)!==c.name)return;let{selectBlock:g,selectionChange:m}=i.dispatch(Rv.store);c.text?m(u,c.text.key,c.text.start,c.text.end):g(u,null)},[i]);return{remember:a,reselect:d}}var Dm,Rv,bY,yY=p(()=>{"use strict";Dm=l(D(),1),Rv=l(kn(),1),bY=l(Ce(),1);Ni();xv()});var wY=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='58241acb7c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","58241acb7c"),e.appendChild(document.createTextNode(`.studio-off {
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

  .studio-inspector .studio-trail, .studio-inspector .studio-arrange {
    align-items: center;
  }

  .studio-inspector .studio-block-tools {
    height: auto;
    box-shadow: none;
    background: none;
    position: static;
    transform: none;
  }

  .studio-inspector .studio-block-tools button {
    width: 42px;
    height: 40px;
  }

  .studio-inspector .studio-arrange .studio-tool {
    height: 40px;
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
`)),document.head.appendChild(e)}});var SY={};At(SY,{Studio:()=>bce});import{unlock as hce}from"@spacepress-admin/admin-toolkit";function bce({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Fs.useRegistry)(),s=(0,_Y.useViewportMatch)("medium","<"),{canvas:a}=_W(),[d,c]=(0,Fe.useState)(null),f=d?.postType===e&&d.postId===t?d:null,u=f?.body??null,g=YG({postType:e,postId:t},u,!!f?.layout,n,o),m=gY(g.enabled),h=(0,Fs.useSelect)(ee=>{let ve=g.enabled&&ee(zE.store).getEntityRecord("postType",e,t);return!!ve&&ve.status==="auto-draft"},[g.enabled,e,t]),w=g.enabled&&m.supported&&!h,[b,x]=(0,Fe.useState)(null);(0,Fe.useEffect)(()=>{h&&x(!0)},[h]);let y=w&&!(b??!!f?.deck),{pages:_,key:v,capture:S}=g,C=_.findIndex(ee=>ee.key===v),E=Math.max(0,C),T=C>=0,I=_.find(ee=>ee.key===v),[A,R]=(0,Fe.useState)(s),[L,M]=(0,Fe.useState)(!1),[O,P]=(0,Fe.useState)(null),[N,j]=(0,Fe.useState)(!1),[B,V]=(0,Fe.useState)(null),[F,G]=(0,Fe.useState)(null),[W,Y]=(0,Fe.useState)(!1),z=A?cY:lY,U=pY({count:Math.max(1,_.length),width:z,all:a,outline:L&&!O,narrow:s,aside:W}),K=fq(u,v,!!f?.layout,y),[J,he]=(0,Fe.useState)({}),re=(0,Fe.useCallback)((ee,ve)=>he(Oe=>Oe[ee]===ve?Oe:{...Oe,[ee]:ve}),[]),ye=Math.max(...(a?_:_.filter(ee=>ee.key===v)).map(ee=>J[ee.key]??0),0),Te=(0,Fs.useSelect)(ee=>{let ve=ee(zE.store).getEntityRecord("root","__unstableBase",void 0);return ve?.home?new URL(ve.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:ce}=m,we=ce&&!ce.outdated&&!ce.items.some(({stale:ee})=>ee)?ce.id:null,ne=ee=>{let ve=g.unsaved.has(ee.key)?TW(ee.key):void 0;return ve?{html:ve}:we?{version:we}:null};(0,Fe.useLayoutEffect)(()=>{if(y)return(0,xp.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,xp.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,xp.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,xp.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[y,s]);let be=(0,Fs.useSelect)(ee=>ee(kv).getActiveComplementaryArea("core"),[]),le=(0,Fe.useRef)(null);(0,Fe.useLayoutEffect)(()=>{!y||!be||(le.current=be,i.dispatch(kv).disableComplementaryArea("core"))},[y,be,i]),(0,Fe.useEffect)(()=>{if(y)return()=>{le.current&&i.dispatch(kv).enableComplementaryArea("core",le.current),le.current=null}},[y,i]);let{enableComplementaryArea:Pe}=(0,Fs.useDispatch)(kv),at=ee=>{P(null),x(!0),s||setTimeout(()=>void Pe("core",ee))},{reload:pe,save:He}=m;tY({ready:y&&m.ready,build:m.build,draft:m.draft,collect:m.collect});let ae=(0,Fe.useCallback)(()=>{x(!1),pe()},[pe]);(0,Fe.useEffect)(()=>{if(!y)return;let ee=u?.ownerDocument,ve=Oe=>{Oe.key.toLowerCase()!=="s"||!(Oe.metaKey||Oe.ctrlKey)||Oe.shiftKey||Oe.altKey||(Oe.preventDefault(),Oe.stopImmediatePropagation(),He())};return window.addEventListener("keydown",ve,!0),ee?.defaultView?.addEventListener("keydown",ve,!0),()=>{window.removeEventListener("keydown",ve,!0),ee?.defaultView?.removeEventListener("keydown",ve,!0)}},[y,u,He]),(0,Fe.useEffect)(()=>y?CW(He):void 0,[y,He]);let{zoom:Me,stage:We,wheel:ht,show:$,land:Q}=U;(0,Fe.useEffect)(()=>{u?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Me+"px")},[u,Me]),(0,Fe.useEffect)(()=>{if(!y||!We)return;let ee=_t=>ht(_t),ve=u?.ownerDocument.defaultView?.frameElement,Oe=_t=>ht(_t,ve);return We.addEventListener("wheel",ee,{passive:!1}),u?.ownerDocument.addEventListener("wheel",Oe,{passive:!1}),()=>{We.removeEventListener("wheel",ee),u?.ownerDocument.removeEventListener("wheel",Oe)}},[y,We,u,ht]);let Ae=(0,Fe.useRef)(v),oe=(0,Fe.useRef)(null);(0,Fe.useLayoutEffect)(()=>{Ae.current===v||!T||(Ae.current=v,y&&$(E,oe.current?.key===v||a?void 0:Da.get(v)?.place.y,!0))},[v,E,T,y,$,a]);let ue=(0,Fe.useRef)(null),Xe=y&&K.ready&&K.height!==void 0&&(T||!a);(0,Fe.useLayoutEffect)(()=>{if(!Xe||!("activeViewTransition"in document))return;let ee=document.activeViewTransition;ee instanceof ViewTransition&&ee.skipTransition()},[Xe,v]),(0,Fe.useEffect)(()=>{if(!Xe||!u||ue.current)return;ue.current=v;let ee=i.select(bp.store),ve=ee.getSelectedBlockClientId(),Oe=ve&&ee.getBlockOrder().length>1?u.querySelector(`[data-block="${ve}"]`):null;Oe&&$(E,Oe.getBoundingClientRect().top)},[Xe,u,v,E,i,$]);let{remember:wt,reselect:dt}=xY({on:y,live:Xe,page:v,body:u,stage:U}),[Kt,Un]=(0,Fe.useState)(!1),ti=(0,Fe.useCallback)(()=>a||s||W?!1:(Y(!0),!0),[a,s,W]),ao=iq({on:Xe&&U.editable&&!O,stage:We,body:u,narrow:s,makeRoom:ti}),Tn=(0,Fs.useSelect)(ee=>!!ee(bp.store).getSelectedBlockClientId(),[]);(0,Fe.useEffect)(()=>{if(Tn||!W)return;let ee=setTimeout(()=>Y(!1),600);return()=>clearTimeout(ee)},[Tn,W]);let Pn=(0,Fe.useRef)(null);(0,Fe.useLayoutEffect)(()=>{if(!Xe||!u){Pn.current=null;return}if(Pn.current===v)return;Pn.current=v;let ee=oe.current?.key===v?oe.current.place:void 0;oe.current=null;let ve=Da.get(v);if(ee){ue.current??=v,ao(),Q(E,up(u.ownerDocument,ee));return}!ve||a||(ao(),Q(E,up(u.ownerDocument,ve.place)),dt(ve))},[Xe,u,v,E,a,Kt,Q,dt,ao]),oY({on:y&&U.editable&&!O,live:Xe,page:v,stage:We,body:u});let Wn=(ee,ve,Oe)=>{wt(),$(ve,Oe),s&&M(!1),ee.key!==v&&(Ae.current=ee.id===null||!a?Ae.current:ee.key,g.open(ee))},lo=ee=>{S(),wt();let ve=Xe&&u&&U.editable?pc(u.ownerDocument,U.at()):Da.get(v)?.place;U.reset(),b2({canvas:ee}),!ee&&ve&&(oe.current={key:v,place:ve},Pn.current=null,Un(Oe=>!Oe))},Mt=ee=>{ee&&(S(),wt(),$n.current=ee.key===v&&Xe&&u?pc(u.ownerDocument,U.at()):Da.get(ee.key)?.place??null,P(ee))},$n=(0,Fe.useRef)(null),To=(0,Fe.useRef)(null),Zo=()=>{let ee=To.current?.();if(P(null),!ee)return;let{page:ve,place:Oe}=ee;if(ve.key===v){Oe&&u&&Q(E,up(u.ownerDocument,Oe)),ao();return}Oe&&(oe.current={key:ve.key,place:Oe}),g.open(ve)},Zi=ee=>{let ve=new URL(ee,window.location.origin).pathname;Mt(_.find(Oe=>Oe.path!==null&&mm(Oe.path)===mm(ve))??I)},et=ee=>{let ve=i.select(bp.store).getSelectedBlockClientId(),Oe=Xe&&u?.ownerDocument.defaultView?.frameElement,_t=ve&&u?.querySelector(`[data-block="${ve}"]`)?.getBoundingClientRect(),In=We?.getBoundingClientRect();if(!Oe||!_t||!In)return U.step(ee);let Jo=Oe.getBoundingClientRect(),co={x:Jo.left-In.left+(_t.left+_t.width/2)*Me,y:Jo.top-In.top+(_t.top+Math.min(_t.height,80)/2)*Me};U.step(ee,co.x>0&&co.x<In.width&&co.y>0&&co.y<In.height?co:void 0)},Jt=(0,Fe.useRef)(null),yn=()=>{M(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,Fe.useEffect)(()=>{if(!L||!s)return;Jt.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ee=Oe=>{let _t=Oe.target;!Jt.current?.contains(_t)&&!_t.closest?.("[data-studio-outline]")&&M(!1)},ve=u?.ownerDocument;return document.addEventListener("pointerdown",ee,!0),ve?.addEventListener("pointerdown",ee,!0),()=>{document.removeEventListener("pointerdown",ee,!0),ve?.removeEventListener("pointerdown",ee,!0)}},[L,s,u]);let nn=ee=>{if(ee.button!==0||ee.pointerType==="touch"||!We||ee.target!==ee.currentTarget&&ee.target!==ee.currentTarget.firstElementChild)return;i.dispatch(bp.store).clearSelectedBlock();let{clientX:ve,clientY:Oe}=ee,{scrollLeft:_t,scrollTop:In}=We,Jo=hc=>We.scrollTo(_t-hc.clientX+ve,In-hc.clientY+Oe),co=()=>{We.removeAttribute("data-panning"),window.removeEventListener("pointermove",Jo),window.removeEventListener("pointerup",co)};We.setAttribute("data-panning",""),window.addEventListener("pointermove",Jo),window.addEventListener("pointerup",co)},Po=(0,Fe.useCallback)(ee=>c(ee),[]),wn=(0,Fe.useMemo)(()=>_.flatMap(ee=>ee.path===null?[]:[ee.link]),[_]),Ws=(0,Fe.useMemo)(()=>({on:y,available:w,body:u,links:wn,report:Po,showStudio:ae,setField:V,whole:F,setWhole:G}),[y,w,u,wn,Po,ae,F]),$e=Xe&&U.editable&&!O;return(0,qt.jsx)(H2.Provider,{value:Ws,children:(0,qt.jsxs)("div",{className:y?"studio":"studio-off","data-narrow":s||void 0,"data-previewing":O?"":void 0,style:{"--top":Bs+"px","--w":z,"--gap":Sv,"--count":a?Math.max(1,_.length):1,"--tall":ye,"--tail":U.tail+"px"},children:[y&&(0,qt.jsx)(Rq,{back:(0,qt.jsx)(wG,{postType:e}),previewing:!!O,setPreviewing:ee=>{ee!==!!O&&(ee?Mt(I):Zo())},phone:A,setPhone:R,outline:L,setOutline:M,all:a,setAll:lo,many:_.length>1,narrow:s,versions:m,liveUrl:I&&I.path!==null?I.link:void 0,shareable:m.unsaved,share:()=>j(!0),openTools:()=>at(i.select(bp.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,qt.jsx)("div",{ref:U.setStage,className:y?"studio-stage":"studio-off",inert:y&&O?"true":void 0,onPointerDown:y?nn:void 0,children:(0,qt.jsxs)("div",{className:y?"studio-row-of-pages":"studio-off",children:[y&&(0,qt.jsx)(bq,{switcher:g,homePath:Te,stage:U,all:a,width:z,live:Xe,editorHeight:Xe?K.height:void 0,copyOf:ne,onHeight:re,open:Wn,preview:Mt,openTools:()=>at("edit-post/document")}),(0,qt.jsx)("div",{className:y?"studio-editor":"studio-off","data-live":Xe||void 0,inert:y&&!$e?"true":void 0,style:y?{"--i":a?E:0,"--h":K.height??640}:void 0,children:(!g.enabled||m.ready)&&r}),$e&&u&&!s&&(0,qt.jsx)(sv,{body:u,index:a?E:0,height:K.height})]})}),y&&L&&!O&&(0,qt.jsx)(jq,{switcher:g,homePath:Te,body:Xe?u:null,height:K.height,region:Jt,close:yn,open:Wn,reveal:ee=>{$(E,ee),s&&M(!1)}}),$e&&u&&(0,qt.jsx)(Oq,{index:a?E:0,body:u,height:K.height,locked:!!f?.locked,field:B,narrow:s}),y&&O&&(0,qt.jsx)(Wq,{switcher:g,start:O,from:$n.current,shown:To,phone:A,copyOf:ne,exit:()=>P(null)},O.key),y&&!O&&(0,qt.jsxs)("div",{role:"group","aria-label":(0,mc.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,qt.jsx)(gt,{icon:jR,label:(0,mc.__)("Zoom out","spacepress-admin"),onClick:()=>et(-1)}),(0,qt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,mc.__)("Fit to the window","spacepress-admin"),onClick:U.fit,children:[Math.round(Me*100),"%"]}),(0,qt.jsx)(gt,{icon:Il,label:(0,mc.__)("Zoom in","spacepress-admin"),onClick:()=>et(1)}),_.length>1&&(0,qt.jsx)(gt,{icon:sf,label:a?(0,mc.__)("Edit one page","spacepress-admin"):(0,mc.__)("Show all pages","spacepress-admin"),pressed:a,onClick:()=>lo(!a)})]}),y&&(0,qt.jsx)(Vq,{}),y&&m.reviewing!==null&&(0,qt.jsx)(Gq,{id:m.reviewing,versions:m,close:m.closeReview,look:Zi},m.reviewing),N&&(0,qt.jsx)(OG,{close:()=>j(!1)})]})})}var Fe,bp,vY,_Y,zE,Fs,xp,mc,qt,kv,RY=p(()=>{"use strict";Fe=l(D(),1),bp=l(kn(),1),vY=l(Ai(),1),_Y=l(Ho(),1),zE=l(St(),1),Fs=l(Ce(),1),xp=l(Jl(),1),mc=l(ke(),1);Ge();LG();tv();KG();Ni();oE();gE();xq();bE();Ts();kq();Lq();Hq();zq();xv();$q();qq();nY();Is();dE();rY();uY();hY();yY();wY();qt=l(k(),1),{interfaceStore:kv}=hce(vY.privateApis)});function CY(e){return(0,kY.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(RY(),SY)),import("@spacepress-admin/schema")]);return{default:o=>(0,UE.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,UE.jsx)(e,{...o})})}})}var kY,UE,EY=p(()=>{"use strict";kY=l(D(),1),UE=l(k(),1)});var TY=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as xce,privateApis as yce}from"@wordpress/route";import{unlock as wce,useRouter as vce}from"@spacepress-admin/admin-toolkit";function PY(e,t,n){let o=xce(),r=vce(),i=_ce(),s=(0,Xa.useRef)(t?null:e??null);(0,Xa.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Xa.useCallback)(f=>{o({to:n(f.postType,f.postId)})},[o,n]),d=e&&!lc(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Xa.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Xa,_ce,IY=p(()=>{"use strict";Xa=l(D(),1);tv();({useCanGoBack:_ce}=wce(yce))});function Sce(){let e=(0,MY.useSelect)(t=>t(AY.store).get("core","showIconLabels"),[]);(0,NY.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var NY,MY,AY,OY,LY=p(()=>{"use strict";NY=l(D(),1),MY=l(Ce(),1),AY=l($w(),1);OY=Sce});import{useNavigate as Rce}from"@wordpress/route";function HY(e,t,n){let o=Rce(),r=(0,Cv.useRef)(null),i=(0,DY.useSelect)(s=>{let a=s(VY.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,Cv.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var Cv,DY,VY,BY=p(()=>{"use strict";Cv=l(D(),1),DY=l(Ce(),1),VY=l(St(),1)});function zY(e,t){let n=(0,Ev.useSelect)(r=>{let i=r(jY.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!kce.includes(i.code))return null;let s=r(WE.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,Ev.useDispatch)(WE.store);(0,FY.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var FY,Ev,jY,WE,kce,UY=p(()=>{"use strict";FY=l(D(),1),Ev=l(Ce(),1),jY=l(St(),1),WE=l(xr(),1),kce=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Cce,useLinkProps as Ece}from"@wordpress/route";import{unlock as Tce,SiteIconBackButton as Pce}from"@spacepress-admin/admin-toolkit";function WY(){let{permalink:e,label:t}=(0,Vm.useSelect)(o=>{let r=o(js.store),i=r.getCurrentPostType(),s=i?o($Y.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Vt.jsx)(js.PluginMoreMenuItem,{icon:ha,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,yp.__)("View post","spacepress-admin")}):null}function Oce({to:e}){let t=Ud(),n=(0,Za.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Yo.useEffect)(()=>{if(t)return s2(!0),()=>s2(!1)},[t]),t?.compact?(0,Vt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,yp.__)("Dashboard","spacepress-admin"),children:[(0,Vt.jsx)(ot,{variant:"minimal",tone:"neutral",icon:wi,label:(0,yp.__)("Go back","spacepress-admin"),onClick:()=>Kl("admin")}),(0,Vt.jsx)(js.PluginMoreMenuItem,{icon:Nl,onClick:()=>Kl("palette"),children:(0,yp.__)("Search","spacepress-admin")}),n&&(0,Vt.jsx)(WY,{})]}):(0,Vt.jsxs)(Vt.Fragment,{children:[!t&&(0,Vt.jsx)(Pce,{to:e,canRestore:()=>!pw()}),n&&(0,Vt.jsx)(WY,{})]})}function Lce(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Dce({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);OY(),HY(t,n,i),zY(t,n);let a=Cce(),d=(0,Yo.useRef)(),c=(0,Za.useRefEffect)(O=>{O.inert=!0;function P(){r!==null&&a({to:s})}return O.parentElement?.addEventListener("click",P),()=>{O.parentElement?.removeEventListener("click",P),O.inert=!1}},[a,s,r]),{page:f,site:u,pageStyles:g,images:m,body:h,setBody:w,deck:b,styleRef:x,focusRef:y,revisionsRef:_}=PG(t,n,o),v=aG(h,t,n,o),{report:S}=oo();(0,Yo.useEffect)(()=>S({postType:t,postId:n,body:u?h:null,layout:!!u?.layout,locked:v.mode==="content",deck:!!f&&b}),[S,t,n,h,u,f,v.mode,b]);let C=(0,Za.useMergeRefs)([x,y,o?c:null,d,w]),E=(0,Yo.useRef)(null),T=Ece({to:s}),I=(0,Za.usePrevious)(o)??o;(0,Yo.useEffect)(()=>{o!==I&&(o?E.current?.focus():d.current?.focus())},[o,I]);let A=PY({postType:t,postId:n},o,i),R=(0,Vm.useSelect)(O=>O(js.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:L}=(0,Vm.useDispatch)(js.store);(0,Yo.useLayoutEffect)(()=>{R&&L("post-only")},[R,L]);let M=(0,Yo.useMemo)(()=>({...e,...A,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,A,v.mode]);return!t||!n?null:(0,Vt.jsxs)("div",{ref:_,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Vt.jsxs)(Ice,{postType:t,postId:n,settings:M,styles:e.styles,forceDisableBlockTools:o,contentRef:C,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Vt.jsx)(Mce,{children:(0,Vt.jsx)(IG,{canvas:v,page:f,site:u,pageStyles:g,body:h,deck:b,children:(0,Vt.jsx)(Oce,{to:Lce(t,n,s)})})}),u&&m.map((O,P)=>(0,Vt.jsx)(X$,{postId:n,postType:t,slot:O,interact:v.mode==="interact"},n+":"+P)),(0,Vt.jsx)(Ace,{})]}),v.fixed&&(0,Vt.jsx)(i$,{}),v.mode==="interact"&&(0,Vt.jsx)(cG,{body:h,exit:v.exit}),(0,Vt.jsx)(Nce,{isActive:!o}),o&&r!==null&&(0,Vt.jsx)("a",{...T,className:X("spacepress-admin-site-editor__hyperlink",T.className),"aria-label":(0,yp.__)("Edit","spacepress-admin"),ref:E})]})}var Yo,$Y,Vm,js,yp,Za,Vt,Ice,Nce,Mce,Ace,Vce,GY,qY=p(()=>{"use strict";Re();Ht();Ge();sw();Yo=l(D(),1),$Y=l(St(),1),Vm=l(Ce(),1),js=l(Ai(),1),yp=l(ke(),1),Za=l(Ho(),1);hw();XW();JW();xw();z$();Z$();NG();Q2();Ni();EY();Ts();TY();IY();LY();BY();UY();Vt=l(k(),1),{Editor:Ice,FullscreenMode:Nce,BackButton:Mce,PreferencesModal:Ace}=Tce(js.privateApis);Vce=(0,Yo.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Vt.jsx)(Dce,{...r,entityEditorPath:n})}return{default:t(e(o))}}),GY=CY(Vce)});function Hm({children:e}){return(0,YY.jsx)(eo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var YY,$E=p(()=>{"use strict";Ea();YY=l(k(),1)});import{unlock as Hce}from"@spacepress-admin/admin-toolkit";function Fce({settings:e,template:t,postType:n,postId:o}){let r=(0,Tv.useRef)(null);return(0,zs.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,zs.jsx)(Yi.BlockContextProvider,{value:{postId:o,postType:n},children:(0,zs.jsx)(Bce,{value:t,settings:e,children:(0,zs.jsx)(Yi.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,zs.jsxs)(KY.Disabled,{children:[(0,zs.jsx)(Yi.__unstableEditorStyles,{styles:e.styles}),(0,zs.jsx)(Yi.BlockList,{renderAppender:!1})]})})})})})}var Tv,KY,Yi,zs,Bce,jce,XY,ZY=p(()=>{"use strict";Tv=l(D(),1),KY=l(st(),1),Yi=l(kn(),1);hw();zs=l(k(),1),{ExperimentalBlockEditorProvider:Bce}=Hce(Yi.privateApis);jce=(0,Tv.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Fce))}}),XY=jce});function GE({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,QY.jsx)("iframe",{src:t.toString(),title:(0,JY.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var JY,QY,eK=p(()=>{"use strict";JY=l(ke(),1),QY=l(k(),1)});var nK=ut((_Ze,tK)=>{"use strict";tK.exports=window.wp.blockSerializationDefaultParser});function zce(e){let t=(0,Us.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Us.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Us.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Us.createBlock)("core/html",{content:e})]}function oK(e,t,n){if(!jm(e))return;let o=(0,Pv.select)(qE.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Us.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?zce(s.originalContent):[s]);(0,Pv.dispatch)(qE.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Us,qE,Pv,rK=p(()=>{"use strict";Us=l(Vi(),1),qE=l(St(),1),Pv=l(Ce(),1);Vv()});import{unlock as Uce}from"@spacepress-admin/admin-toolkit";function*sK(e){for(let t of e)yield t,t.innerBlocks&&(yield*sK(t.innerBlocks))}function YE(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function iK(e){return e?aK((0,KE.parse)(e)):void 0}async function aK(e){let t=[];for(let n of sK(e))if(n.blockName==="core/navigation"){t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Co.resolveSelect)(Eo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>iK(YE(r)))):t.push(Uce((0,Co.resolveSelect)(Eo.store)).getNavigationFallbackId().then(r=>(0,Co.resolveSelect)(Eo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>iK(YE(i)))))}else n.blockName==="core/page-list"&&t.push((0,Co.resolveSelect)(Eo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Wce(e){if(e)return Promise.allSettled([(0,Co.resolveSelect)(Eo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Co.resolveSelect)(Eo.store).getEntityRecord("root","globalStyles",e)])}async function Bm(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new wp("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Co.resolveSelect)(Eo.store).getEntityRecord("postType",t,n).then(o=>{let r=YE(o),i=r?(0,KE.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&oK(t,n,r),aK(i)}),(0,Co.resolveSelect)(Eo.store).canUser("update",{kind:"root",name:"site"}),(0,Co.resolveSelect)(Eo.store).__experimentalGetCurrentGlobalStylesId().then(Wce),(0,Co.resolveSelect)(Eo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Co,Eo,KE,wp,XE=p(()=>{"use strict";Co=l(Ce(),1),Eo=l(St(),1),KE=l(nK(),1);rK();wp=class extends Error{}});var dK={};At(dK,{default:()=>cK});import{privateApis as $ce}from"@wordpress/route";import{unlock as Gce}from"@spacepress-admin/admin-toolkit";function Yce(e){return"url"in e?(0,gc.jsx)(GE,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,gc.jsx)(XY,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,gc.jsx)(GY,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function cK({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=qce({from:e})??{},[o,r]=(0,Fm.useState)(),[i,s]=(0,Fm.useState)({isLoaded:!1,template:[]});if((0,Fm.useEffect)(()=>{let c=!1;return t&&Kce(t,n).then(f=>{c||s({isLoaded:!0,template:f.template})}).catch(f=>{if(f instanceof wp){c||r(f);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Yce,...d}=t;return i.isLoaded?(0,gc.jsx)(a,{...d,template:i.template??[]}):(0,gc.jsx)(Hm,{children:(0,gc.jsx)(lK.ProgressBar,{})})}var Fm,lK,gc,qce,Kce,pK=p(()=>{"use strict";Fm=l(Se(),1),lK=l(st(),1);qY();$E();ZY();eK();XE();gc=l(k(),1),{useLoaderData:qce}=Gce($ce);Kce=async(e,t)=>{try{await(t??Bm(e))}catch(o){if(!t||!(o instanceof wp))throw o;await Bm(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var IK=l(lT(),1),NK=l(Ir(),1);var fT=l(St(),1),mT=l(Ce(),1),gT=l(Dv(),1);Vv();var hT=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,mT.select)(fT.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&jm(c));return t(a?{...e,path:(0,gT.addQueryArgs)(n,{_embed:"author"})}:e)};var Av=l(D(),1),Xo=l(Ce(),1),yJe=l(bc(),1);import{privateApis as Rde}from"@wordpress/route";import{unlock as kde}from"@spacepress-admin/admin-toolkit";var rT=l(D(),1),vK=l(bc(),1);Re();var _K=l(ke(),1),tT=l(Ce(),1),nT=l(St(),1);import{privateApis as cde}from"@wordpress/route";import{Page as dde,useColorPreference as pde,unlock as ude}from"@spacepress-admin/admin-toolkit";Re();var Yt=l(D(),1);Ht();var Iv=l(bc(),1);Ge();var Ki=l(st(),1),fK=l(St(),1),vp=l(ke(),1),Nv=l(Ho(),1),mK=l(My(),1),ei=l(Ce(),1),Mv=l(xr(),1),gK=l(d5(),1);import{NavigableRegion as Xce,useColorPreference as Zce,Page as Jce,unlock as Qce,EntityValidityProvider as ede,formatDocumentTitle as uK,useRouterState as JE,useSiteName as tde}from"@spacepress-admin/admin-toolkit";import{speak as nde}from"@wordpress/a11y";import{privateApis as ode}from"@wordpress/route";var Yl=l(D(),1);Ea();var Oa=l(ke(),1),o2=l(Ce(),1);Ge();yo();Re();Ht();var uU=l(st(),1);Ge();var nU=l(D(),1),oU=l(st(),1),rU=l(k(),1);import{privateApis as Oie}from"@wordpress/route";import{unlock as Lie}from"@spacepress-admin/admin-toolkit";var{createLink:Die}=Lie(Oie);function Vie(e,t){return(0,rU.jsx)(oU.__experimentalItem,{as:"a",ref:t,...e})}var Hie=(0,nU.forwardRef)(Vie),Bie=Die(Hie),$y=Bie;var cU=l(D(),1);Ht();Ea();var qy=l(st(),1),dU=l(ke(),1);Ge();Ht();var iU=l(k(),1);function O5({badge:e}){return e==null||e===""?null:(0,iU.jsx)(gC,{children:String(e)})}var pU=l(te(),1);Ge();var Gy={home:vi,dashboard:vi,page:ba,pages:ba,post:Sd,verse:Sd,book:hd,docs:hd,postContent:hd,postList:Yx,list:Yx,listView:Px,table:xf,database:xf,grid:ud,image:fs,media:fs,brush:ma,calendar:XS,design:ma,settings:Fo,cog:Fo,gear:Fo,clock:sy,location:Nx,star:yd,person:$x,mail:mx,people:xa,pin:tk,users:xa,plugins:gd,postAuthor:$x,comment:ds,comments:ds,commentContent:ds,envelope:mx,store:Ml,commerce:Ml,cart:Ml,products:Ml,globe:us,globals:us,shield:xd,starEmpty:yd,identity:xd,lock:$R,mapMarker:Nx,key:VR,tool:ya,tools:ya,chartBar:ga,analytics:ga,layout:BR,box:GS,archive:Nu,bell:Ou,tag:Rk,time:sy,category:Xb,code:dx,file:bx,wordpress:kf,styles:wd,navigation:Dx,payment:fd,paragraph:Hx,"admin-home":vi,"admin-page":ba,"admin-post":Sd,"admin-media":fs,"admin-comments":ds,"admin-appearance":ma,"admin-plugins":gd,"admin-users":xa,"admin-tools":ya,"admin-settings":Fo,"admin-generic":Fo,"admin-site":us,"admin-site-alt3":us,"admin-network":us,"admin-customizer":wd,"admin-links":Dx,"book-alt":hd,"chart-bar":ga,"chart-area":ga,"chart-line":ga,"chart-pie":ga,"editor-code":dx,"editor-table":xf,"grid-view":ud,"list-view":Px,"media-document":bx,"media-archive":Nu,"shield-alt":xd,"wordpress-alt":kf,groups:xa,networking:us,"products-alt":Ml,money:fd,"money-alt":fd,art:ma,category_icon:Xb};function sU(e){let t=e.trim();if(t){if(Object.hasOwn(Gy,t))return Gy[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(Gy,n))return Gy[n]}}}var Fie={dashboard:vi,settings:Fo,"settings-general":Fo,"settings-users":xa,"settings-reading":Hx,"settings-discussion":ds,"settings-plugins":gd,"settings-tools":ya,"settings-deployments":Nu,"settings-experiments":ya,page:ba,post:Sd,plugins:gd,attachment:fs,media:fs,comment:ds,comments:ds,globals:us,tools:ya,users:xa,"users-identity":xd,classic:kf,finance:fd};function aU(e){for(let[t,n]of Object.entries(Fie))e(t,{icon:n})}var Ti=l(k(),1);function lU(e){return(0,cU.isValidElement)(e)&&(e.type===pU.SVG||e.type==="svg")}function L5(e){if(lU(e))return(0,Ti.jsx)(it,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Ti.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=sU(e);if(lU(t))return(0,Ti.jsx)(it,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,Ti.jsx)(qy.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function Yy(){return(0,Ti.jsx)(it,{icon:(0,dU.isRTL)()?iR:lR})}function Ta({icon:e,badge:t,trailing:n,children:o}){return(0,Ti.jsxs)(eo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[L5(e),(0,Ti.jsx)(qy.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,Ti.jsx)(O5,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Dd=l(k(),1);function Yf({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,Dd.jsx)(Ta,{icon:t,badge:o,children:n});return s?(0,Dd.jsxs)(uU.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:X("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,Dd.jsx)(it,{icon:jS,size:20})]}):(0,Dd.jsx)($y,{to:r,className:X("spacepress-admin-sidebar-navigation-item",e),children:a})}Re();var fU=l(st(),1);var Ky=l(k(),1);function D5({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,Ky.jsx)(fU.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,Ky.jsx)(Ta,{icon:n,badge:r,trailing:(0,Ky.jsx)(Yy,{}),children:o})})}Re();var mU=l(D(),1);Ht();var Vd=l(st(),1);Ge();var gU=l(Ho(),1),hU=l(Ce(),1);yo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var vs=l(k(),1),jie=.2;function V5({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,hU.useSelect)(f=>f(Le).getMenuItems(),[]),d=(0,mU.useMemo)(()=>a.filter(f=>f.parent===t),[a,t]),c=(0,gU.useReducedMotion)();return(0,vs.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,vs.jsx)(Vd.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:f=>{f.preventDefault(),f.stopPropagation(),s()},onMouseDown:f=>f.preventDefault(),children:(0,vs.jsx)(Ta,{icon:n,badge:r,trailing:(0,vs.jsx)(it,{icon:nR,className:X("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,vs.jsx)(Vd.__unstableAnimatePresence,{initial:!1,children:i&&(0,vs.jsx)(Vd.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:jie,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((f,u)=>(0,vs.jsx)(Yf,{to:f.to,badge:f.badge,icon:f.icon,children:f.label},u))})})]})}var Xy=l(k(),1);function H5({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,Xy.jsx)($y,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,Xy.jsx)(Ta,{icon:n,badge:r,trailing:(0,Xy.jsx)(Yy,{}),children:o})})}Ht();Ea();var Hd=l(st(),1),Zy=l(ke(),1);Ge();var xU=l(Ho(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var Pa=l(k(),1);import{useNavigate as zie}from"@wordpress/route";var Uie=.3,bU=e=>({x:e==="forward"?100:-100,opacity:0}),Wie={initial:bU,animate:{x:0,opacity:1},exit:bU};function B5({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,Zy.isRTL)()?Hu:Tl,c=(0,xU.useReducedMotion)(),f=zie(),u=async g=>{g.preventDefault(),await f({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,Pa.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,Pa.jsx)(Hd.__unstableAnimatePresence,{initial:!1,children:(0,Pa.jsxs)(Hd.__unstableMotion.div,{custom:o,variants:Wie,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:Uie,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,Pa.jsxs)(eo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,Pa.jsx)(ot,{icon:d,onClick:u,label:(0,Zy.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,Pa.jsx)(Hd.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Ht();Ea();var yU=l(st(),1);Ge();var Kf=l(ke(),1),wU=l(Se(),1),vU=l(Ce(),1),_U=l(St(),1);yo();import{Link as $ie}from"@wordpress/route";import{unlock as Gie}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var mn=l(k(),1),{Menu:Gl}=Gie(yU.privateApis);function qie(){let{currentUser:e,logoutUrl:t}=(0,vU.useSelect)(i=>{let{getCurrentUser:s}=i(_U.store),{getDashboardContext:a}=i(Le);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,wU.useState)();return(0,mn.jsx)($l.Provider,{delay:0,children:(0,mn.jsxs)($l.Root,{children:[(0,mn.jsxs)(Gl,{onOpenChange:()=>{},children:[(0,mn.jsx)(Gl.TriggerButton,{render:(0,mn.jsx)($l.Trigger,{"aria-label":(0,Kf.__)("Account","spacepress-admin"),render:(0,mn.jsx)(Fn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,mn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,mn.jsx)(it,{size:22,icon:hR})})}),(0,mn.jsxs)(Gl.Popover,{children:[(0,mn.jsx)(Gl.Item,{render:(0,mn.jsx)($ie,{to:"/profile"}),children:(0,mn.jsx)(Gl.ItemLabel,{children:(0,Kf.__)("Profile","spacepress-admin")})}),(0,mn.jsx)(Gl.Item,{render:(0,mn.jsx)("a",{href:t}),children:(0,mn.jsx)(Gl.ItemLabel,{children:(0,Kf.__)("Log out","spacepress-admin")})})]})]}),(0,mn.jsx)($l.Popup,{children:(0,Kf.__)("Account","spacepress-admin")})]})})}var SU=qie;Re();Ht();var ew=l(Ce(),1),Ma=l(ke(),1),YU=l(St(),1),KU=l(Jy(),1);Ge();var jd=l(CU(),1),XU=l(My(),1),J5=l(Dv(),1);Qf();import{SiteIconLink as sse}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var Pi=l(k(),1),ase={displayShortcut:jd.displayShortcut.primary("k"),ariaKeyShortcut:jd.rawShortcut.primary("k"),label:jd.shortcutAriaLabel.primary("k")};function lse(){let{homeUrl:e,siteTitle:t}=(0,ew.useSelect)(a=>{let{getEntityRecord:d}=a(YU.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,J5.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,ew.useDispatch)(XU.store),o=(0,Ma.__)("Open command palette","spacepress-admin"),r=Na(),i,s;return r?r==="/"?(i={href:X5(e,r),"aria-label":(0,Ma.__)("Back to site","spacepress-admin")},s=(0,Ma.__)("\u2190 Back to site","spacepress-admin")):(i={href:X5(e,r),"aria-label":(0,Ma.sprintf)((0,Ma.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,J5.filterURLForDisplay)(e):"/"),(0,Pi.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Pi.jsx)(sse,{to:"/","aria-label":(0,Ma.__)("Go to the Dashboard","spacepress-admin")}),(0,Pi.jsx)(Tf,{...i,className:X("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,Pi.jsxs)("span",{children:[(0,Pi.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,KU.decodeEntities)(t)}),(0,Pi.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,Pi.jsx)(mr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Pi.jsx)(ot,{variant:"minimal",tone:"neutral",icon:Nl,onClick:()=>n(),size:"compact",label:o,shortcut:ase})})]})}var ZU=lse;var em=l(D(),1),eW=l(Ce(),1);yo();import{useMatches as dse}from"@spacepress-admin/admin-toolkit";var JU=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},cse=(e,t,n)=>{if(!n||n===e)return!1;let o=JU(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},tw=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=JU(e),r=null,i=0;for(let s of t)s.to&&cse(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},zd=(e,t)=>e?t.find(n=>n.id===e):void 0,Q5=(e,t)=>{let n=zd(zd(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:Q5(n.id,t)},QU=(e,t)=>{let n=zd(zd(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},e2=(e,t)=>{let n=zd(e,t);if(n)return n.parent_type==="submenu"?n.id:e2(zd(n.parent,t)?.id,t)};var pse=(e,t)=>{if(e)return e.parent_type==="drilldown"?Q5(e.id,t):e2(e.id,t)},t2=(e,t)=>{let n=tw(e,t);return[pse(n,t),QU(n?.id,t)]};function tW(){let e=dse(),t=(0,eW.useSelect)(a=>a(Le).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,em.useState)(()=>t2(n,t)[0]),[i,s]=(0,em.useState)(()=>t2(n,t)[1]);return(0,em.useEffect)(()=>{let[a,d]=t2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Ht();var oW=l(st(),1);Ge();var Aa=l(ke(),1);import{Link as use}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var zr=l(k(),1),fse={info:LR,warning:JS,star:vk,bell:Ou},nW={primary:"solid",secondary:"outline",link:"minimal"},mse={info:(0,Aa.__)("Information","spacepress-admin"),warning:(0,Aa.__)("Warning","spacepress-admin"),urgent:(0,Aa.__)("Urgent","spacepress-admin"),error:(0,Aa.__)("Error","spacepress-admin")},gse={info:"info",warning:"warning",urgent:"error",error:"error"};function rW({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?fse[e.icon]:void 0,n=e.action?.style&&nW[e.action.style]?nW[e.action.style]:"outline";return(0,zr.jsx)(oW.Notice,{status:gse[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,zr.jsxs)(mr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,zr.jsx)(it,{icon:t,size:24,"aria-label":(0,Aa.sprintf)((0,Aa.__)("%s notification","spacepress-admin"),mse[e.severity]||e.severity)}),(0,zr.jsxs)(mr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,zr.jsxs)(mr,{direction:"column",children:[(0,zr.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,zr.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,zr.jsx)(Fn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,zr.jsx)(use,{to:e.action.url}),children:e.action.text})]})]})})}var iW=l(D(),1);Ea();var nw=l(ke(),1),ow=l(st(),1),ql=l(k(),1);import{Page as hse}from"@spacepress-admin/admin-toolkit";var Rs=class extends iW.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,ql.jsx)(hse,{title:(0,nw.__)("Something went wrong","spacepress-admin"),children:(0,ql.jsxs)(eo,{direction:"column",gap:4,align:"flex-start",children:[(0,ql.jsx)("div",{style:{width:"100%"},children:(0,ql.jsx)(ow.Notice,{status:"error",isDismissible:!1,children:(0,nw.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,ql.jsx)(ow.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,nw.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var rw=l(D(),1);Ht();var sW=l(Ce(),1),iw=l(ke(),1),aW=l(st(),1);yo();var tn=l(k(),1);import{Link as bse,useNavigate as xse}from"@wordpress/route";import{unlock as yse}from"@spacepress-admin/admin-toolkit";var{Menu:yr}=yse(aW.privateApis);function lW(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function cW(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!lW(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function wse(e){if(!(e.callback||!e.to))return lW(e)?(0,tn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,tn.jsx)(bse,{to:e.to})}function vse(e,t){return(0,tn.jsx)(yr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:cW(e,t),children:e.label?(0,tn.jsx)(yr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function _se(e,t){return(0,tn.jsxs)(rw.default.Fragment,{children:[(0,tn.jsx)(yr.Separator,{}),(0,tn.jsxs)(yr.Group,{children:[e.label&&(0,tn.jsx)(yr.GroupLabel,{children:e.label}),n2(e.children,t)]})]},`group-${e.id}`)}function Sse(e,t){return(0,tn.jsxs)(yr,{children:[(0,tn.jsx)(yr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,tn.jsx)(yr.ItemLabel,{children:e.label})}),(0,tn.jsx)(yr.Popover,{children:n2(e.children,t)})]},`submenu-${e.id}`)}function n2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?_se({...n,children:o},t):Sse({...n,children:o},t):vse(n,t)})}function Rse({icon:e,item:t}){let[n,o]=(0,rw.useState)(!1),r=cW(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,tn.jsx)(ot,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,iw.sprintf)((0,iw.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:wse(t)})}function kse({parent:e,icon:t,label:n}){let o=(0,sW.useSelect)(s=>s(Le).getMetaMenuItems(e),[e]),r=o.length,i=xse();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,tn.jsx)(Rse,{icon:t,item:o[0]}):(0,tn.jsxs)(yr,{children:[(0,tn.jsx)(yr.TriggerButton,{render:(0,tn.jsx)(ot,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,tn.jsx)(yr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:n2(o,i)})]})}var dW=kse;var Wt=l(k(),1),pW=["home","content","commerce","data","site","extensions"],uW={content:(0,Oa.__)("Content","spacepress-admin"),commerce:(0,Oa.__)("Commerce","spacepress-admin"),data:(0,Oa.__)("Data","spacepress-admin"),site:(0,Oa.__)("Manage","spacepress-admin"),extensions:(0,Oa.__)("Extensions","spacepress-admin"),system:(0,Oa.__)("System","spacepress-admin")};function Cse(e,t){return t||(e in uW?uW[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Ese(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Cse(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!pW.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...pW,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Tse(){let e=(0,o2.useSelect)(b=>b(Le).getCurrentNudge(),[]),[t,n]=(0,Yl.useState)(),[o,r,i,s]=tW(),a=(0,o2.useSelect)(b=>b(Le).getMenuItems(),[]),d=(0,Yl.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",f=({id:b,direction:x})=>{n(x),r(b)},u=b=>{s(i===b?void 0:b)},g=(0,Yl.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),m=(0,Yl.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,Wt.jsx)(V5,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>u(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Wt.jsx)(D5,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:f,children:b.label},b.id):b.parent_type==="submenu"?(0,Wt.jsx)(H5,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:f,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Wt.jsx)(Yf,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),w=(0,Yl.useMemo)(()=>d?null:Ese(g),[d,g]);return(0,Wt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Wt.jsx)(ZU,{}),(0,Wt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Wt.jsx)(B5,{isRoot:!d,title:d?d.label:"",backMenuItem:m,backLevelId:d?.parent&&m?.id,animationDirection:t,navigationKey:c,onNavigate:f,content:w?(0,Wt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(b=>(0,Wt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Wt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Wt.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Wt.jsx)("div",{role:"list",children:g.map(h)})})}),e&&(0,Wt.jsx)(Rs,{children:(0,Wt.jsx)(rW,{nudge:e})}),(0,Wt.jsx)(eo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Wt.jsxs)(eo,{direction:"row",align:"center",justify:"space-between",children:[(0,Wt.jsx)(SU,{}),(0,Wt.jsx)(eo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Wt.jsx)(dW,{parent:"wp-logo",icon:Zu,label:(0,Oa.__)("Help","spacepress-admin")})})]})})]})}var r2=Tse;var Xl=l(My(),1),Zl=l(Se(),1),Wd=l(ke(),1);sw();var aw=l(Ce(),1);import{useNavigate as Ise}from"@wordpress/route";yo();function Nse(){let e=Ise(),t=(0,aw.useSelect)(o=>o(Le).getMenuItems(),[]);return{commands:(0,Zl.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Wd._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Wd.sprintf)((0,Wd.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:L5(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,f=c?c.to:a.to;/^https?:\/\//i.test(f)||f.startsWith("//")?window.location.assign(f):e({to:f}),d()}}))},[t,e])}}function gW(){return(0,Xl.useCommandLoader)({name:"spacepress-admin/navigate",hook:Nse}),null}function hW(){let e=(0,aw.useRegistry)(),t=Ud(),n=(0,Zl.useRef)(!1);(0,Zl.useLayoutEffect)(()=>mW(()=>{n.current=!0,e.dispatch(Xl.store).open()}),[e]),(0,Zl.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Xl.store).isOpen()?n.current||(e.dispatch(Xl.store).close(),Kl("palette")):n.current=!1},Xl.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var lw=l(Ce(),1),bW="core",a2=!1;async function l2(){if(!a2){a2=!0;try{await(0,lw.resolveSelect)(bW).getPostTypes({per_page:-1})}catch{a2=!1}}}function Mse(){try{let t=(0,lw.select)(bW)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Ase=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function Ose(e,t){let n=t.filter(o=>o.slug!=="product");return Ase.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Lse(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Dse(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Lse(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function c2(e,t){try{let n=Mse(),o=e.flatMap(i=>Ose(i.path,n));return{menuItems:Dse(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}yo();var d2=l(Se(),1);Ss();var xW=l(Ce(),1),yW=l(St(),1);import{useEntityValidity as Vse}from"@spacepress-admin/admin-toolkit";function cw(){let{isEntityValid:e,documentChanges:t}=Vse(),n=(0,xW.useSelect)(i=>i(yW.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function p2(){let{isDirty:e}=cw();return(0,d2.useEffect)(()=>{HU(e)},[e]),(0,d2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var $d=l(D(),1);import{unlock as Hse}from"@spacepress-admin/admin-toolkit";import{privateApis as Bse}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var u2=l(k(),1),{useRouterState:Fse}=Hse(Bse),jse=150;function f2(){let{isLoading:e,isTransitioning:t}=Fse({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,$d.useState)(0),[r,i]=(0,$d.useState)(!1);return(0,$d.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},jse);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,$d.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,u2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,u2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}Ss();Ht();Ea();var y2=l(St(),1),Ql=l(Ce(),1),NW=l(Jl(),1),wr=l(ke(),1);Ge();var MW=l(xr(),1),Mi=l(D(),1);import{errorMessage as $se,getNoticeFromSettledResults as Gse,saveDirtyEntitiesSettled as qse,useBlocker as Yse,useRouter as Kse}from"@spacepress-admin/admin-toolkit";Ni();var vr=l(k(),1),Xse={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function w2(){let e=Kse(),t=(0,Ql.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=cw(),{clearEntityRecordEdits:s}=(0,Ql.useDispatch)(y2.store),{createErrorNotice:a}=(0,Ql.useDispatch)(MW.store),d=(0,Ql.useSelect)(T=>i.some(I=>T(y2.store).isSavingEntityRecord(I.kind,I.name,I.key)),[i]),[c,f]=(0,Mi.useState)(!1),u=(0,Mi.useRef)(!1),g=(0,Mi.useRef)(!1),m=(0,Mi.useRef)(i),h=(0,Mi.useRef)(o);h.current=o;let w=(0,Mi.useRef)(!1);w.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=Yse({shouldBlockFn:({current:T,next:I})=>h.current&&T.pathname!==I.pathname&&!(w.current&&kW(T.pathname,I.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,Mi.useEffect)(()=>e.subscribe("onResolved",({toLocation:T})=>{if(RW(T.pathname)||EW(),!!g.current){for(let I of m.current)I.key!==void 0&&s(I.kind,I.name,I.key);g.current=!1,m.current=[]}}),[s,e]);let y=n?(0,wr.__)("Save changes before leaving?","spacepress-admin"):(0,wr.__)("Fix errors before leaving?","spacepress-admin"),_=n?(0,wr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,wr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,wr.__)("Discard changes","spacepress-admin"),S=n?x2()?(0,wr.__)("Save Version","spacepress-admin"):(0,wr.__)("Save changes","spacepress-admin"):(0,wr.__)("Continue editing","spacepress-admin"),C=T=>void a(T,{...Xse,icon:(0,vr.jsx)(it,{icon:SR})}),E=()=>{g.current=!1,m.current=[],x.reset?.()};return x.status==="blocked"?(0,vr.jsx)(xs.Root,{open:!0,title:y,onOpenChange:T=>{T||E()},children:(0,vr.jsxs)(xs.Popup,{children:[(0,vr.jsxs)(xs.Header,{children:[(0,vr.jsx)(xs.Heading,{}),(0,vr.jsx)(xs.CloseIcon,{})]}),(0,vr.jsx)("p",{children:_}),(0,vr.jsxs)(xs.Footer,{children:[(0,vr.jsx)(Fn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{g.current=!0,m.current=[...i],(0,NW.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,vr.jsx)(Fn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,wr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){E();return}if(!u.current){u.current=!0,f(!0),g.current=!1,m.current=[];try{let T=x2();if(T){await T()&&x.proceed();return}let I=await qse({registry:t,dirtyEntityRecords:i});if(r?.dirty&&I.push(...await Promise.allSettled([r.save()])),I.every(R=>R.status==="fulfilled")){x.proceed();return}let A=Gse({results:I,messages:{error:(0,wr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});A.kind==="error"&&C(A.message)}catch(T){C($se(T,(0,wr.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,f(!1)}}},children:S})]})]})}):null}var Ke=l(k(),1),rde=(0,Yt.lazy)(()=>import("@spacepress-admin/ai-agent")),ide=(0,Yt.lazy)(()=>Promise.resolve().then(()=>(pK(),dK))),{Outlet:ZE,useLoaderData:hK}=Qce(ode),sde=.2,_p=(0,Yt.createContext)("");function ade(e){let t=(0,Yt.useRef)(!1),n=JE({select:g=>g.location.pathname}),o=hK({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=tde(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,ei.useSelect)(g=>({labels:!a&&i?g(fK.store).getPostType(i)?.labels:void 0,menuItems:g(Le).getMenuItems()}),[a,i]),{fullTitle:f,leafTitle:u}=(0,Yt.useMemo)(()=>{let g=a;!g&&i&&(g=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let m=tw(n,c);if(g){let w=m?.label&&m.to!=="/"&&m.label!==g?m.label:void 0;return{fullTitle:uK(g,w,s),leafTitle:g}}if(!m?.label)return{fullTitle:void 0,leafTitle:void 0};let h=m.parent?c.find(w=>w.id===m.parent)?.label:void 0;return{fullTitle:uK(m.label,h,s),leafTitle:m.label}},[n,a,i,d,c,s]);(0,Yt.useLayoutEffect)(()=>{f&&(document.title=f)},[f]),(0,Yt.useEffect)(()=>{u&&VU(u)},[u]),(0,Yt.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&nde(u,"assertive")},[u])}function lde(){let e=(0,ei.useSelect)(b=>b(Le).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Zce(),n=(0,Nv.useViewportMatch)("medium","<"),[o,r]=(0,Yt.useState)(!1),i=(0,Ki.__unstableUseNavigateRegions)(),s=(0,Nv.useReducedMotion)(),a=JE({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=JE({select:b=>b.location.pathname});ade(a),gW(),hW();let{createErrorNotice:c}=(0,ei.useDispatch)(Mv.store);function f(b){c((0,vp.sprintf)((0,vp.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:u}=hK({from:a})??{};(0,Yt.useEffect)(()=>{r(!1)},[d,n]);let g=jr(),m=u?.isPreview&&n&&!g;(0,Yt.useEffect)(()=>{DU(d)},[d]),(0,Yt.useEffect)(()=>{if(!e)return;let b=!0,x;return l2(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(x=y,(0,ei.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>c2((0,ei.select)(Le).getRoutes(),(0,ei.select)(Le).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,ei.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Ke.jsx)(ot,{variant:"minimal",tone:"neutral",icon:qR,onClick:()=>r(!0),label:(0,vp.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:sde,ease:"easeOut"};return(0,Ke.jsx)(Ki.SlotFillProvider,{children:(0,Ke.jsxs)(ede,{children:[(0,Ke.jsxs)(Iv.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Ke.jsx)(f2,{}),(0,Ke.jsxs)(Iv.ThemeProvider,{color:t.sidebar,children:[n&&!g&&(0,Ke.jsx)(Jce.SidebarToggleFill,{children:h}),(0,Ke.jsx)(p2,{}),(0,Ke.jsx)(w2,{}),(0,Ke.jsx)(mK.CommandMenu,{}),(0,Ke.jsx)(Mv.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Ke.jsx)("div",{...i,ref:i.ref,className:X("spacepress-admin-layout",i.className,{"is-embedded":g,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,Ke.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Ke.jsx)(Ki.__unstableAnimatePresence,{children:n&&o&&(0,Ke.jsx)(Ki.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Ke.jsx)(Ki.__unstableAnimatePresence,{children:n&&o&&!g&&(0,Ke.jsx)(Ki.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Ke.jsx)(r2,{})})}),!n&&!g&&(0,Ke.jsx)(Xce,{ariaLabel:(0,vp.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Ke.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Ke.jsx)(r2,{})})}),(0,Ke.jsx)(_p.Provider,{value:"base",children:(0,Ke.jsx)(ZE,{})}),(0,Ke.jsx)(_p.Provider,{value:"stage",children:(0,Ke.jsx)(ZE,{})}),(0,Ke.jsx)(_p.Provider,{value:"inspector",children:(0,Ke.jsx)(ZE,{})}),u&&(0,Ke.jsx)(Iv.ThemeProvider,{color:t.app,children:(0,Ke.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[m&&(0,Ke.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Ke.jsx)("div",{className:X("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":m}),children:(0,Ke.jsx)(Rs,{children:(0,Ke.jsx)(Yt.Suspense,{fallback:null,children:(0,Ke.jsx)(ide,{currentRouteId:a})})})})]})})]})})]})]}),(0,Ke.jsx)(gK.PluginArea,{onError:f}),e&&(0,Ke.jsx)(Rs,{children:(0,Ke.jsx)(Yt.Suspense,{fallback:null,children:(0,Ke.jsx)(rde,{})})})]})})}var QE=lde;$E();XE();function bK(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Zf();Ss();Qf();var Ko=l(k(),1),{createRootRoute:fde,createRoute:xK,createRouter:mde,createLazyRoute:gde,createBrowserHistory:SK,useLoaderData:hde,parseHref:RK}=ude(cde),Sp=e=>import(e);function oT({children:e,wrapperClassname:t}){let{themeColorSettings:n}=pde();return(0,Ko.jsx)(vK.ThemeProvider,{color:n.app,children:(0,Ko.jsx)("div",{className:X("spacepress-admin-layout__surface",t),children:(0,Ko.jsx)(Rs,{children:e})})})}function bde(){let e=(0,rT.useContext)(_p);if(!e)return(0,Ko.jsx)(QE,{});if(e==="stage")return(0,Ko.jsx)(oT,{wrapperClassname:"is-stage",children:(0,Ko.jsx)(dde,{children:(0,Ko.jsx)(Hm,{children:(0,Ko.jsx)("h1",{children:(0,_K.__)("Route not found","spacepress-admin")})})})})}var eT=fde({component:QE,loader:async()=>{await Promise.all([(0,tT.resolveSelect)(nT.store).getEntityRecord("root","__unstableBase"),(0,tT.resolveSelect)(nT.store).getCurrentUser()])}});function yK(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=Bm(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function xde(e,t){return function(){let{inspector:o}=hde({from:e})??{};switch((0,rT.useContext)(_p)){case"inspector":return t.inspector&&o?(0,Ko.jsx)(oT,{wrapperClassname:"is-inspector",children:(0,Ko.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Ko.jsx)(oT,{wrapperClassname:"is-stage",children:(0,Ko.jsx)(t.stage,{})}):null}return null}}var wK=({search:e})=>({search:e});function yde(e,t,n){return n?e.lazy(()=>Sp(n).then(o=>gde(t)({component:xde(t,o)}))):e}var wde=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?xK({getParentRoute:()=>eT,loaderDeps:wK,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await Sp(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await Sp(o);if(s)return yK({...n,...s})(i)}}):xK({getParentRoute:()=>eT,loaderDeps:wK,path:n.path,loader:yK(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return yde(r,n.path,n.content_module)});return eT.addChildren(t)};function kK(e){let t=Na();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Bd(n)}function vde(e){return SK({parseLocation:()=>{let t=new URL(window.location.href),n=Z5($5(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return RK(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of W5())o.set(r,i);return kK(`${window.location.pathname}?${o}`)}})}function _de(){let e=jr();return SK({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=Z5(e?$5(t):t);return RK(n,window.history.state)},createHref:e?LU:kK})}function Sde(e){if(!Na())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,Qy(i),s),e.replace=(r,i,s)=>o(r,Qy(i),s),e}var CK=(e=[])=>{let t=wde(e),{mountPath:n}=Xf(),o=bK(window.location.pathname,n)==="browser"?_de():vde(n),r=Sde(o);return mde({context:{returnPath:Na()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:bde,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Zf();Ss();Qf();yo();var EK=l(Ce(),1);yo();var PK=l(k(),1);function TK(){let t=(0,EK.useSelect)(r=>r(Le).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,PK.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var Rp=l(k(),1),{RouterProvider:Cde}=kde(Rde);NK.default.use(hT);function Ede(){let e=(0,Xo.useSelect)(n=>n(Le).getRoutes(),[]),t=(0,Av.useMemo)(()=>CK(e),[e]);return(0,Rp.jsx)(Cde,{router:t})}async function Tde(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};zU(a),BU(a),qU(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:f}=await Sp(c.route_module);return{...c,...f}}return c})),e.forEach((0,Xo.dispatch)(Le).registerRoute),t.forEach(c=>{(0,Xo.dispatch)(Le).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,Xo.dispatch)(Le).registerSiteHubHelpMenuItem(c.id,c)}),aU((0,Xo.dispatch)(Le).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let f=await Sp(c);typeof f.init=="function"&&await f.init()}catch(f){console.error(`Failed to load init module ${c}:`,f)}})),r?.dashboard_widget_types&&(0,Xo.dispatch)(Le).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Xo.dispatch)(Le).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Xo.dispatch)(Le).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,IK.createRoot)(s);return d.render((0,Rp.jsxs)(Av.StrictMode,{children:[(0,Rp.jsx)(Ede,{}),(0,Rp.jsx)(TK,{})]})),()=>{d.unmount();for(let c of e)(0,Xo.dispatch)(Le).unregisterRoute(c.path);for(let c of t)(0,Xo.dispatch)(Le).unregisterMenuItem(c.id);for(let c of n)(0,Xo.dispatch)(Le).unregisterSiteHubHelpMenuItem(c.id)}}var Pde=Tde;var Xi=l(Ce(),1);yo();function Ide(e,t){(0,Xi.dispatch)(Le).updateMenuItem(e,t)}function Nde(e){(0,Xi.dispatch)(Le).unregisterSiteHubHelpMenuItem(e)}function Mde(e){(0,Xi.dispatch)(Le).setNudges(e)}function Ade(e){(0,Xi.dispatch)(Le).registerDashboardNotice(e)}function Ode(e){(0,Xi.dispatch)(Le).unregisterDashboardNotice(e)}function Lde(e,t){(0,Xi.dispatch)(Le).updateDashboardNotice(e,t)}function Dde(e){(0,Xi.dispatch)(Le).registerModal(e)}function Vde(e){(0,Xi.dispatch)(Le).unregisterModal(e)}function Hde(e){(0,Xi.dispatch)(Le).setDashboardContext(e)}yo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Zf();Ss();export{c2 as buildSitemapData,Pde as init,jr as isEmbedded,l2 as preloadSitemapData,Ade as registerDashboardNotice,Dde as registerModal,Hde as setDashboardContext,Mde as setNudges,Xf as siteConfig,Le as store,Ode as unregisterDashboardNotice,Vde as unregisterModal,Nde as unregisterSiteHubHelpMenuItem,Lde as updateDashboardNotice,Ide as updateMenuItem};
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
