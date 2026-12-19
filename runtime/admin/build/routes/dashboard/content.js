import '__i18n__';
var Ub=Object.create;var da=Object.defineProperty;var Wb=Object.getOwnPropertyDescriptor;var $b=Object.getOwnPropertyNames;var zb=Object.getPrototypeOf,Gb=Object.prototype.hasOwnProperty;var Qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),it=(e,t)=>{for(var n in t)da(e,n,{get:t[n],enumerable:!0})},Yb=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of $b(t))!Gb.call(e,r)&&r!==n&&da(e,r,{get:()=>t[r],enumerable:!(o=Wb(t,r))||o.enumerable});return e};var d=(e,t,n)=>(n=e!=null?Ub(zb(e)):{},Yb(t||!e||!e.__esModule?da(n,"default",{value:e,enumerable:!0}):n,e));var k=Qe((rS,Pu)=>{"use strict";Pu.exports=window.ReactJSXRuntime});var E=Qe((iS,Tu)=>{"use strict";Tu.exports=window.React});var Bt=Qe((DS,Gu)=>{"use strict";Gu.exports=window.ReactDOM});var de=Qe((sC,Ju)=>{"use strict";Ju.exports=window.wp.element});var cd=Qe(ad=>{"use strict";var yo=E();function sw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var aw=typeof Object.is=="function"?Object.is:sw,cw=yo.useState,lw=yo.useEffect,uw=yo.useLayoutEffect,pw=yo.useDebugValue;function dw(e,t){var n=t(),o=cw({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return uw(function(){r.value=n,r.getSnapshot=t,bc(r)&&i({inst:r})},[e,n,t]),lw(function(){return bc(r)&&i({inst:r}),e(function(){bc(r)&&i({inst:r})})},[e]),pw(n),n}function bc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!aw(e,n)}catch{return!0}}function fw(e,t){return t()}var mw=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?fw:dw;ad.useSyncExternalStore=yo.useSyncExternalStore!==void 0?yo.useSyncExternalStore:mw});var Hi=Qe((GP,ld)=>{"use strict";ld.exports=cd()});var pd=Qe(ud=>{"use strict";var ji=E(),gw=Hi();function hw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var bw=typeof Object.is=="function"?Object.is:hw,yw=gw.useSyncExternalStore,vw=ji.useRef,ww=ji.useEffect,xw=ji.useMemo,Rw=ji.useDebugValue;ud.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=vw(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=xw(function(){function l(m){if(!c){if(c=!0,p=m,m=o(m),r!==void 0&&s.hasValue){var f=s.value;if(r(f,m))return u=f}return u=m}if(f=u,bw(p,m))return f;var v=o(m);return r!==void 0&&r(f,v)?(p=m,f):(p=m,u=v)}var c=!1,p,u,g=n===void 0?null:n;return[function(){return l(t())},g===null?void 0:function(){return l(g())}]},[t,n,o,r]);var a=yw(e,i[0],i[1]);return ww(function(){s.hasValue=!0,s.value=a},[a]),Rw(a),a}});var fd=Qe((qP,dd)=>{"use strict";dd.exports=pd()});var Ds=Qe((H2,pg)=>{"use strict";pg.exports=window.wp.compose});var on=Qe((j2,dg)=>{"use strict";dg.exports=window.wp.i18n});var Lt=Qe((iM,vg)=>{"use strict";vg.exports=window.wp.primitives});var sb=Qe((U4,ib)=>{"use strict";ib.exports=window.wp.coreData});var fu=Qe((W4,ab)=>{"use strict";ab.exports=window.wp.data});var db=Qe((G4,pb)=>{"use strict";pb.exports=window.wp.components});var Lb=Qe((Q8,Mb)=>{"use strict";Mb.exports=window.wp.preferences});import{Dashboard as la}from"@spacepress-admin/dashboard";import{useSpacePressWidgetTypes as $R}from"@spacepress-admin/widgets";var Xb=new Map([["published","publish"],["scheduled","future"]]),nS=new Map([...Xb].map(([e,t])=>[t,e]));var Xh=d(k(),1);var fn=d(E(),1);var ku=d(E(),1),_u={};function Le(e,t){let n=ku.useRef(_u);return n.current===_u&&(n.current=e(t)),n}function no(e,t,n,o){let r=Le(Nu).current;return Jb(r,e,t,n,o)&&Au(r,[e,t,n,o]),r.callback}function Ou(e){let t=Le(Nu).current;return Zb(t,e)&&Au(t,e),t.callback}function Nu(){return{callback:null,cleanup:null,refs:[]}}function Jb(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function Zb(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function Au(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Du=d(E(),1);var Iu=d(E(),1),Qb=parseInt(Iu.version,10);function oo(e){return Qb>=e}function ga(e){if(!Du.isValidElement(e))return null;let t=e,n=t.props;return(oo(19)?n?.ref:t.ref)??null}function Wo(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function et(){}var Mu=Object.freeze([]),Se=Object.freeze({});function Lu(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}function Fu(e,t){return typeof e=="function"?e(t):e}function Bu(e,t){return typeof e=="function"?e(t):e}var Vu={};function tt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return ei(t);let i=ei(e);return t&&(i=$o(i,t)),n&&(i=$o(i,n)),o&&(i=$o(i,o)),r&&(i=$o(i,r)),i}function Hu(e){if(e.length===0)return Vu;if(e.length===1)return ei(e[0]);let t=ei(e[0]);for(let n=1;n<e.length;n+=1)t=$o(t,e[n]);return t}function ei(e){return Uu(e)?{...e(Vu)}:ey(e)}function $o(e,t){return Uu(t)?t(e):ty(e,t)}function ey(e){let t={...e};for(let n in t){let o=t[n];ju(n,o)&&(t[n]=Wu(o))}return t}function ty(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=Wo(e.style,o);break}case"className":{e[n]=ha(e.className,o);break}default:ju(n,o)?e[n]=ny(e[n],o):e[n]=o}}return e}function ju(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function Uu(e){return typeof e=="function"}function ny(e,t){return t?e?(...n)=>{let o=n[0];if($u(o)){let i=o;zo(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:Wu(t):e}function Wu(e){return e&&((...t)=>{let n=t[0];return $u(n)&&zo(n),e(...t)})}function zo(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function ha(e,t){return t?e?t+" "+e:t:e}function $u(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var ba=d(E(),1);function te(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=sy(o));let r=oy(t,n,o);if(n.enabled===!1)return null;let i=n.state??Se;return ay(e,o,r,i)}function oy(e,t,n){let{className:o,style:r}=e,{state:i=Se,ref:s,props:a,stateAttributesMapping:l,enabled:c=!0}=t,p=c?Fu(o,i):void 0,u=c?Bu(r,i):void 0,g=c?Lu(i,l):Se,m=c&&a?ry(a):void 0,f=c?Wo(g,m)??{}:Se;return typeof document<"u"&&(c?Array.isArray(s)?f.ref=Ou([f.ref,ga(n),...s]):f.ref=no(f.ref,ga(n),s):no(null,null)),c?(p!==void 0&&(f.className=ha(f.className,p)),u!==void 0&&(f.style=Wo(f.style,u)),f):Se}function ry(e){return Array.isArray(e)?Hu(e):tt(void 0,e)}var iy=Symbol.for("react.lazy");function sy(e){if(e?.$$typeof!==iy)return e;let t=fn.Children.toArray(e)[0];return fn.isValidElement(t)?t:e}function ay(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=tt(n,t.props);return r.ref=n.ref,fn.cloneElement(t,r)}return cy(e,n)}function cy(e,t){return e==="button"?(0,ba.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,ba.createElement)("img",{alt:"",...t,key:t.key}):fn.createElement(e,t)}function ly(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var uy=ly("https://base-ui.com/production-error","Base UI"),ye=uy;var py=d(E(),1),Go={...py};var ya=Go.useInsertionEffect,dy=ya&&ya!==Go.useLayoutEffect?ya:e=>e();function U(e){let t=Le(fy).current;return t.next=e,dy(t.effect),t.trampoline}function fy(){let e={next:void 0,callback:my,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function my(){}var zu=d(E(),1),gy=()=>{},A=typeof document<"u"?zu.useLayoutEffect:gy;var qu=d(E(),1);var Ra=d(Bt(),1);var Yu=d(E(),1);function ro(e){Yu.useEffect(e,Mu)}var ti=null,VS=globalThis.requestAnimationFrame,va=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},ni=new va;var yt=class e{static create(){return new e}static request(t){return ni.request(t)}static cancel(t){return ni.cancel(t)}currentId=ti;request(t){this.cancel(),this.currentId=ni.request(()=>{this.currentId=ti,t()})}cancel=()=>{this.currentId!==ti&&(ni.cancel(this.currentId),this.currentId=ti)};disposeEffect=()=>this.cancel};function Vt(){let e=Le(yt.create).current;return ro(e.disposeEffect),e}function Ot(e){return e==null?e:"current"in e?e.current:e}function wa(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var io="data-starting-style",oi="data-ending-style";var ri=null;function hy(e){if(!ri){let t=[];ri=t,queueMicrotask(()=>{ri=null,Ra.flushSync(()=>{for(let n of t)n()})})}ri.push(e)}function mn(e,t=!1,n=!1){let o=Vt();return U((r,i=null)=>{o.cancel();let s=Ot(e);if(s==null)return;let a=s,l=()=>{if(!n){Ra.flushSync(r);return}hy(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(wa(a).map(p=>p.finished.then(et))).then(()=>{i?.aborted||l()},()=>{if(i?.aborted)return;if(wa(a).some(u=>u.pending||u.playState!=="finished")){c();return}l()})}if(t){let p=io;if(!a.hasAttribute(p)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(p)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[p]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}function gn(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=U(i),a=mn(o,n,r);qu.useEffect(()=>{if(!t)return;let l=new AbortController;return a(s,l.signal),()=>{l.abort()}},[t,n,s,a])}var by={[io]:""},yy={[oi]:""},ii={transitionStatus(e){return e==="starting"?by:e==="ending"?yy:null}};var Sa=d(E(),1);function Ku(e,t=!1,n=!1,o=!1){let[r,i]=Sa.useState(e&&t?"idle":void 0),[s,a]=Sa.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),A(()=>{if(!e&&s&&r!=="ending"&&n){let l=yt.request(()=>{i("ending")});return()=>{yt.cancel(l)}}},[e,s,r,n]),A(()=>{if(!e||t||r===void 0)return;let l=yt.request(()=>{i(void 0)});return()=>{yt.cancel(l)}},[t,e,r]),A(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let l=yt.request(()=>{i("idle")});return()=>{yt.cancel(l)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var Yo=0,ze=class e{static create(){return new e}currentId=Yo;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Yo,n()},t)}isStarted(){return this.currentId!==Yo}clear=()=>{this.currentId!==Yo&&(clearTimeout(this.currentId),this.currentId=Yo)};disposeEffect=()=>this.clear};function Ge(){let e=Le(ze.create).current;return ro(e.disposeEffect),e}function Xu(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=Xu(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function vy(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=Xu(e))&&(o&&(o+=" "),o+=t);return o}var ge=vy;var Ca="data-wp-hash";function Ea(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xy(document)),e.__wpStyleRuntime}function wy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ca}]`))if(n.getAttribute(Ca)===t)return!0;return!1}function Zu(e,t,n){if(!e.head)return;let o=Ea(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wy(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ca,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function xy(e){let t=Ea();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Zu(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ry(e,t){let n=Ea();n.styles.set(e,t);for(let o of n.documents.keys())Zu(o,e,t)}typeof process>"u",Ry("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var hn={"box-sizing":"ccc29f9575c4c758__box-sizing"};var Pa="data-wp-hash";function Ta(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Cy(document)),e.__wpStyleRuntime}function Sy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Pa}]`))if(n.getAttribute(Pa)===t)return!0;return!1}function Qu(e,t,n){if(!e.head)return;let o=Ta(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Sy(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Pa,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Cy(e){let t=Ta();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Qu(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ey(e,t){let n=Ta();n.styles.set(e,t);for(let o of n.documents.keys())Qu(o,e,t)}typeof process>"u",Ey("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Mn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var ci=d(E(),1);var si=d(E(),1);function ai(){let[,e]=si.useState({});return si.useCallback(()=>{e({})},[])}var ep=0;function Py(e,t="mui"){let n=ci.useRef(void 0),o=ai(),r=e??n.current;return ci.useEffect(()=>{n.current==null&&(ep+=1,n.current=`${t}-${ep}`,e==null&&o())},[e,t,o]),r}var tp=Go.useId;function bn(e,t){if(tp!==void 0){let n=tp();return e??(t?`${t}-${n}`:n)}return Py(e,t)}function st(e){return bn(e,"base-ui")}function X(e,t,n,o){let r=!1,i=!1,s=o??Se;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var M={};it(M,{cancelOpen:()=>tv,chipRemovePress:()=>Ly,clearPress:()=>My,closePress:()=>Iy,closeWatcher:()=>Yy,decrementPress:()=>Vy,disabled:()=>ov,drag:()=>Jy,escapeKey:()=>Gy,focusOut:()=>zy,imperativeAction:()=>sv,incrementPress:()=>By,initial:()=>iv,inputBlur:()=>Uy,inputChange:()=>Hy,inputClear:()=>jy,inputPaste:()=>Wy,inputPress:()=>$y,itemPress:()=>Ay,keyboard:()=>Ky,linkPress:()=>Dy,listNavigation:()=>qy,missing:()=>rv,none:()=>Ty,outsidePress:()=>Ny,pointer:()=>Xy,popupClose:()=>ev,scrub:()=>Qy,siblingOpen:()=>nv,swipe:()=>av,trackPress:()=>Fy,triggerFocus:()=>Oy,triggerHover:()=>ky,triggerPress:()=>_y,wheel:()=>Zy,windowResize:()=>cv});var Ty="none",_y="trigger-press",ky="trigger-hover",Oy="trigger-focus",Ny="outside-press",Ay="item-press",Iy="close-press",Dy="link-press",My="clear-press",Ly="chip-remove-press",Fy="track-press",By="increment-press",Vy="decrement-press",Hy="input-change",jy="input-clear",Uy="input-blur",Wy="input-paste",$y="input-press",zy="focus-out",Gy="escape-key",Yy="close-watcher",qy="list-navigation",Ky="keyboard",Xy="pointer",Jy="drag",Zy="wheel",Qy="scrub",ev="popup-close",tv="cancel-open",nv="sibling-open",ov="disabled",rv="missing",iv="initial",sv="imperative-action",av="swipe",cv="window-resize";var so=d(E(),1);function li(){return typeof window<"u"}function Ae(e){return ui(e)?(e.nodeName||"").toLowerCase():"#document"}function le(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function jt(e){var t;return(t=(ui(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ui(e){return li()?e instanceof Node||e instanceof le(e).Node:!1}function re(e){return li()?e instanceof Element||e instanceof le(e).Element:!1}function ae(e){return li()?e instanceof HTMLElement||e instanceof le(e).HTMLElement:!1}function Nt(e){return!li()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof le(e).ShadowRoot}function Fn(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=Ve(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function np(e){return/^(table|td|th)$/.test(Ae(e))}function qo(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var lv=/transform|translate|scale|rotate|perspective|filter/,uv=/paint|layout|strict|content/,Ln=e=>!!e&&e!=="none",_a;function pi(e){let t=re(e)?Ve(e):e;return Ln(t.transform)||Ln(t.translate)||Ln(t.scale)||Ln(t.rotate)||Ln(t.perspective)||!di()&&(Ln(t.backdropFilter)||Ln(t.filter))||lv.test(t.willChange||"")||uv.test(t.contain||"")}function op(e){let t=Ht(e);for(;ae(t)&&!Ut(t);){if(pi(t))return t;if(qo(t))return null;t=Ht(t)}return null}function di(){return _a==null&&(_a=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),_a}function Ut(e){return/^(html|body|#document)$/.test(Ae(e))}function Ve(e){return le(e).getComputedStyle(e)}function Ko(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ht(e){if(Ae(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Nt(e)&&e.host||jt(e);return Nt(t)?t.host:t}function rp(e){let t=Ht(e);return Ut(t)?(e.ownerDocument||e).body:ae(t)&&Fn(t)?t:rp(t)}function yn(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=rp(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=le(r);if(i){let a=fi(s);return t.concat(s,s.visualViewport||[],Fn(r)?r:[],a&&n?yn(a):[])}else return t.concat(r,yn(r,[],n))}function fi(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var mi=d(E(),1),pv=mi.createContext(void 0);function ip(e=!1){let t=mi.useContext(pv);if(t===void 0&&!e)throw new Error(ye(16));return t}var sp=d(E(),1);function ap(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:sp.useMemo(()=>{let c={onKeyDown(p){n&&t&&p.key!=="Tab"&&p.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}function ie(e){return e?.ownerDocument||document}function gi(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(le(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function At(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=so.useRef(null),a=ip(!0),l=i??a!==void 0,{props:c}=ap({focusableWhenDisabled:n,disabled:t,composite:l,tabIndex:o,isNativeButton:r}),p=so.useCallback(()=>{let m=s.current;ka(m)&&l&&t&&c.disabled===void 0&&m.disabled&&(m.disabled=!1)},[t,c.disabled,l]);A(p,[p]);let u=so.useCallback((m={})=>{let{onClick:f,onMouseDown:v,onKeyUp:h,onKeyDown:y,onPointerDown:b,...R}=m;return tt({onClick(w){if(t){w.preventDefault();return}f?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||(zo(w),y?.(w),w.baseUIHandlerPrevented))return;let C=w.target===w.currentTarget,x=w.currentTarget,S=ka(x),P=!r&&dv(x),N=C&&(r?S:!P),O=w.key==="Enter",j=w.key===" ",Z=x.getAttribute("role"),B=Z?.startsWith("menuitem")||Z==="option"||Z==="gridcell";if(C&&l&&j){if(w.defaultPrevented&&B)return;w.preventDefault(),(!r||S)&&(w.preventBaseUIHandler(),gi(x,w));return}if(!N||r||!j&&!O){C&&P&&j&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),gi(x,w)))},onKeyUp(w){if(!t){if(zo(w),h?.(w),w.target===w.currentTarget&&r&&l&&ka(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!l&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),gi(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}b?.(w)}},r?{type:"button"}:{role:"button"},c,R)},[t,c,l,r]),g=U(m=>{s.current=m,p()});return{getButtonProps:u,buttonRef:g}}function ka(e){return ae(e)&&e.tagName==="BUTTON"}function dv(e){return ae(e)&&e.tagName==="A"&&!!e.href}function ee(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}function Fe(e){let t=Le(fv,e).current;return t.next=e,A(t.effect),t}function fv(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var tf=d(E(),1);var Mc=d(E(),1);var ke={};it(ke,{engine:()=>Da,env:()=>La,mediaQuery:()=>Fa,os:()=>Aa,screenReader:()=>Ma});var Aa={};it(Aa,{android:()=>up,apple:()=>Na,ios:()=>Oa,linux:()=>yv,mac:()=>pp,windows:()=>bv});function mv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:gv,platform:hv,maxTouchPoints:cp}=mv(),Bn=gv.toLowerCase(),Vn=hv.toLowerCase();var Oa=/^i(os$|p)/.test(Vn)||Vn==="macintel"&&cp>1,lp="android",up=Vn===lp||Bn.includes(lp),pp=!Oa&&Vn.startsWith("mac"),bv=Vn.startsWith("win"),yv=!up&&/^(linux|chrome os)/.test(Vn),Na=pp||Oa;var Da={};it(Da,{blink:()=>wv,gecko:()=>vv,webkit:()=>Ia});var Ia=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),vv=!Ia&&Bn.includes("firefox"),wv=!Ia&&Bn.includes("chrom");var Ma={};it(Ma,{voiceOver:()=>xv});var xv=Na;var La={};it(La,{jsdom:()=>Rv});var Rv=/jsdom|happydom/.test(Bn);var Fa={};it(Fa,{iOS:()=>Sv});var Sv="@supports (-webkit-touch-callout: none)";var dp={},fp={},mp="";function hi(e,t){return Fn(e)?e:t}function gp(e,t,n){return/hidden|clip/.test(e.getComputedStyle(hi(t,n)).overflowY)}function Cv(e){if(typeof document>"u")return!1;let t=ie(e);return le(t).innerWidth-t.documentElement.clientWidth>0}function Ev(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=ie(e),o=n.documentElement,r=n.body,i=hi(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let l=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,l===c}function Pv(e){let t=ie(e),n=t.documentElement,o=t.body,r=hi(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Tv(e){let t=ie(e),n=t.documentElement,o=t.body,r=le(n),i=0,s=0,a=!1,l=yt.create();if(ke.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let m=r.getComputedStyle(n),f=r.getComputedStyle(o),y=(m.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,dp={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},mp=n.style.scrollBehavior,fp={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let b=n.scrollHeight>n.clientHeight,R=n.scrollWidth>n.clientWidth,w=m.overflowY==="scroll"||f.overflowY==="scroll",C=m.overflowX==="scroll"||f.overflowX==="scroll",x=Math.max(0,r.innerWidth-o.clientWidth),S=Math.max(0,r.innerHeight-o.clientHeight),P=parseFloat(f.marginTop)+parseFloat(f.marginBottom),N=parseFloat(f.marginLeft)+parseFloat(f.marginRight),O=hi(n,o);if(a=Ev(e),a){n.style.scrollbarGutter=y,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:y,overflowY:"hidden",overflowX:"hidden"}),(b||w)&&(n.style.overflowY="scroll"),(R||C)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:P||S?`calc(100dvh - ${P+S}px)`:"100dvh",width:N||x?`calc(100vw - ${N+x}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function p(){Object.assign(n.style,dp),Object.assign(o.style,fp),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=mp)}function u(){p(),l.request(c)}c();let g=ee(r,"resize",u);return()=>{l.cancel(),p(),typeof r.removeEventListener=="function"&&g()}}var Ba=class{lockCount=0;restore=null;timeoutLock=ze.create();timeoutUnlock=ze.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=ie(t),o=n.documentElement,r=n.body,i=le(o);if(gp(i,o,r)){let a=new i.MutationObserver(()=>{gp(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),l={attributes:!0};a.observe(o,l),a.observe(r,l),this.restore=()=>a.disconnect();return}let s=ke.os.ios||!Cv(t);this.restore=s?Pv(t):Tv(t)}},_v=new Ba;function bi(e=!0,t=null){A(()=>{if(e)return _v.acquire(t)},[e,t])}var ot=d(E(),1);function hp(e){e.preventDefault(),e.stopPropagation()}function bp(e){return"nativeEvent"in e}function ao(e){return e.pointerType===""&&e.isTrusted?!0:ke.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function yi(e){return ke.env.jsdom?!1:!ke.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(ke.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function ft(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function yp(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function nt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function W(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Nt(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Zt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Nt(n)?n.host:null)}return null}function Ce(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Xo="data-base-ui-focusable";var Va="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var Hn={};it(Hn,{align:()=>Av,anchorHidden:()=>Ua,closed:()=>ja,endingStyle:()=>Ov,open:()=>Ha,side:()=>Nv,startingStyle:()=>kv});var Ha="data-open",ja="data-closed",kv=io,Ov=oi,Ua="data-anchor-hidden",Nv="data-side",Av="data-align";var wi={};it(wi,{popupOpen:()=>vi,pressed:()=>Wa});var vi="data-popup-open",Wa="data-pressed";var Iv={[vi]:""},Dv={[vi]:"",[Wa]:""},Mv={[Ha]:""},Lv={[ja]:""},Fv={[Ua]:""},co={open(e){return e?Iv:null}},vp={open(e){return e?Dv:null}},Qt={open(e){return e?Mv:Lv},anchorHidden(e){return e?Fv:null}},vn={...Qt,...ii};var c0=wi.popupOpen,Jo="data-trigger-disabled";function wn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Jo);for(let[,o]of t.entries())if(W(o,n))return!o.hasAttribute(Jo);return!1}function xi(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function wp(e){return e.matches("html,body")}function jn(e){return ae(e)&&e.matches(Va)}function za(e){return Zt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Va}`)!=null}function Ga(e){return e?e.getAttribute("role")==="combobox"&&jn(e):!1}function xp(e){if(!e||ke.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Ya(e){return e?e.hasAttribute(Xo)?e:e.querySelector(`[${Xo}]`)||e:null}function Bv(e,t){return t!=null&&!ft(t)?0:typeof e=="function"?e():e}function It(e,t,n){let o=Bv(e,n);return typeof o=="number"?o:o?.[t]}function qa(e){return typeof e=="function"?e():e}function Ri(e,t){return t||e==="click"||e==="mousedown"}function Rp(e){return e?.includes("mouse")&&e!=="mousedown"}var Sp=d(k(),1),Cp=ot.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ze,currentIdRef:{current:null},currentContextRef:{current:null}});function Vv(e,t){e.current=t.current}function Ka(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ot.useRef(n),i=ot.useRef(n),s=ot.useRef(null),a=ot.useRef(null),l=Ge();return A(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:It(r.current,"open"),close:It(n,"close")}},[n,s,r,i]),(0,Sp.jsx)(Cp.Provider,{value:ot.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:l}),[o,l]),children:t})}function Xa(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ot.useContext(Cp),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:l,currentContextRef:c,hasProvider:p,timeout:u}=r,[g,m]=ot.useState(!1),f=ot.useRef(n);return A(()=>{f.current=n},[n]),A(()=>{function v(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=l.current,u.clear()}if(i.current&&!n&&i.current===o){if(m(!1),a){let h=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==h||v()}),()=>{(f.current||i.current!==h)&&u.clear()}}v()}},[n,o,i,s,a,l,c,u,e]),A(()=>{if(!n)return;let v=c.current,h=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:m},i.current=o,s.current={open:0,close:It(l.current,"close")},h!==null&&h!==o?(m(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,X(M.none))):(m(!1),v?.setIsInstantPhase(!1))},[n,o,e,i,s,l,c,u]),A(()=>()=>{if(i.current===o){if(c.current=null,!f.current)return;i.current=null,Vv(s,l),u.clear()}},[c,i,s,o,l,u]),ot.useMemo(()=>({activeIdRef:i,hasProvider:p,delayRef:s,isInstantPhase:g}),[i,p,s,g])}var qe=d(E(),1);function Xe(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Si=d(E(),1);var Ep={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Pp={...Ep,position:"fixed",margin:0,top:0,left:0},C0={...Ep,position:"absolute"};var Tp=d(k(),1),en=Si.forwardRef(function(t,n){let[o,r]=Si.useState();return A(()=>{ke.screenReader.voiceOver&&ke.engine.webkit&&r("button")},[]),(0,Tp.jsx)("span",{...t,ref:n,style:Pp,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})});var xn=Math.min,Dt=Math.max,Rn=Math.round,Qo=Math.floor,Wt=e=>({x:e,y:e}),Hv={left:"right",right:"left",bottom:"top",top:"bottom"};function Ei(e,t,n){return Dt(e,xn(t,n))}function $t(e,t){return typeof e=="function"?e(t):e}function Ye(e){return e.split("-")[0]}function mt(e){return e.split("-")[1]}function Pi(e){return e==="x"?"y":"x"}function er(e){return e==="y"?"height":"width"}function at(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function tr(e){return Pi(at(e))}function Op(e,t,n){n===void 0&&(n=!1);let o=mt(e),r=tr(e),i=er(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Zo(s)),[s,Zo(s)]}function Np(e){let t=Zo(e);return[Ci(e),t,Ci(t)]}function Ci(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var _p=["left","right"],kp=["right","left"],jv=["top","bottom"],Uv=["bottom","top"];function Wv(e,t,n){switch(e){case"top":case"bottom":return n?t?kp:_p:t?_p:kp;case"left":case"right":return t?jv:Uv;default:return[]}}function Ap(e,t,n,o){let r=mt(e),i=Wv(Ye(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ci)))),i}function Zo(e){let t=Ye(e);return Hv[t]+e.slice(t.length)}function $v(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Ti(e){return typeof e!="number"?$v(e):{top:e,right:e,bottom:e,left:e}}function Un(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}function zv(e){return e.visibility==="hidden"||e.visibility==="collapse"}function _i(e,t=e?Ve(e):null){return!e||!e.isConnected||!t||zv(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Gv='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';function Yv(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Nt(n)?n.host:null}function Za(e){for(let t of Array.from(e.children))if(Ae(t)==="summary")return t;return null}function qv(e,t){let n=Za(t);return!!n&&(e===n||W(n,e))}function Ip(e){let t=e?Ae(e):"";return e!=null&&e.matches(Gv)&&(t!=="summary"||e.parentElement!=null&&Ae(e.parentElement)==="details"&&Za(e.parentElement)===e)&&(t!=="details"||Za(e)==null)&&(t!=="input"||e.type!=="hidden")}function Qa(e){if(!Ip(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=Yv(t)){let n=t!==e,o=Ae(t)==="slot";if(t.hasAttribute("inert")||n&&Ae(t)==="details"&&!t.open&&!qv(e,t)||t.hasAttribute("hidden")||!o&&!Kv(t,n))return!1}return!0}function Kv(e,t){let n=Ve(e);return t?n.display!=="none":_i(e,n)}function Dp(e){let t=e.tabIndex;if(t<0){let n=Ae(e);if(n==="details"||n==="audio"||n==="video"||ae(e)&&e.isContentEditable)return 0}return t}function Ja(e){if(Ae(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Mp(e,t){let n=Ja(e);if(!n)return!0;let o=t.find(r=>{let i=Ja(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=Ja(r);return i?.name===n.name&&i.form===n.form})===n}function Lp(e){if(ae(e)&&Ae(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return ae(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function ec(e,t){Lp(e).forEach(n=>{Ip(n)&&t.push(n),ec(n,t)})}function Fp(e,t,n){Lp(e).forEach(o=>{ae(o)&&o.matches(t)&&n.push(o),Fp(o,t,n)})}function nr(e){return Qa(e)&&Dp(e)>=0}function tc(e){let t=[];return ec(e,t),t.filter(Qa)}function or(e){let t=tc(e);return t.filter(n=>Dp(n)>=0&&Mp(n,t))}function Bp(e,t){let n=or(e),o=n.length;if(o===0)return;let r=nt(ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function ki(e){return Bp(ie(e).body,1)||e}function Oi(e){return Bp(ie(e).body,-1)||e}function Vp(e,t,n){if(!e)return null;let o=[];ec(ie(e).body,o);let r=o.indexOf(e);if(r===-1)return null;let i=o.filter(Qa);for(let s=1;s<o.length;s+=1){let a=o[(r+t*s+o.length)%o.length];if(!W(n,a)&&nr(a)&&Mp(a,i))return a}return o[r]}function tn(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!W(n,o)}function Hp(e){or(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function nc(e){let t=[];Fp(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}function vt(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...vt(e,r.id,n)])}function oc(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}function zt(e){return`data-base-ui-${e}`}var Ni=0;function Ai(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Ni);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),et;let s=requestAnimationFrame(i);return Ni=s,()=>{Ni===s&&(cancelAnimationFrame(s),Ni=0)}}var jp="data-base-ui-inert",rr=new WeakMap,Ii=new WeakSet,ir=new WeakMap,rc=0;function zp(e){return e?Nt(e)?e.host:zp(e.parentNode):null}var Up=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=zp(n);return e.contains(o)?o:null}).filter(n=>n!=null),Wp=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},$p=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Ae(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o};function Xv(e,t,n,{mark:o=!0}){let r=Up(t,e),i=o?$p(t,Wp(r),new Set(r)):[],s=[],a=[];if(n){let l=Up(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(l);$p(t,Wp(c),new Set(c)).forEach(u=>{let g=u.getAttribute("aria-hidden"),m=g!==null&&g!=="false",f=(rr.get(u)||0)+1;rr.set(u,f),s.push(u),f===1&&m&&Ii.add(u),m||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(l=>{let c=(ir.get(l)||0)+1;ir.set(l,c),a.push(l),c===1&&l.setAttribute(jp,"")}),rc+=1,()=>{s.forEach(l=>{let c=(rr.get(l)||0)-1;rr.set(l,c),c||(Ii.has(l)||l.removeAttribute("aria-hidden"),Ii.delete(l))}),o&&a.forEach(l=>{let c=(ir.get(l)||0)-1;ir.set(l,c),c||l.removeAttribute(jp)}),rc-=1,rc||(rr=new WeakMap,Ii=new WeakSet,ir=new WeakMap)}}function ic(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=ie(e[0]).body;return Xv(e,r,n,{mark:o})}var Ee=d(E(),1),sc=d(Bt(),1);var Gp={style:{transition:"none"}},lo="data-base-ui-click-trigger",Jv="data-base-ui-swipe-ignore",Zv="data-swipe-ignore",z0=`[${Jv}]`,G0=`[${Zv}]`;var Di={fallbackAxisSide:"end"},Yp={clipPath:"inset(50%)",position:"fixed",top:0,left:0};var Wn=d(k(),1),qp=Ee.createContext(null),ac=()=>Ee.useContext(qp),Qv=zt("portal");function Mi(e={}){let{ref:t,container:n,componentProps:o=Se,elementProps:r}=e,i=bn(),a=ac()?.portalNode,[l,c]=Ee.useState(null),[p,u]=Ee.useState(null),g=U(h=>{h!==null&&u(h)}),m=Ee.useRef(null);A(()=>{if(n===null){m.current&&(m.current=null,u(null),c(null));return}let h=(n&&(ui(n)?n:n.current))??a??document.body;if(h==null){m.current&&(m.current=null,u(null),c(null));return}m.current!==h&&(m.current=h,u(null),c(h))},[n,a]);let f=te("div",o,{ref:[t,g],props:[{id:i,[Qv]:""},r]}),v=l&&f?sc.createPortal(f,l):null;return{node:p,nodeId:Ee.isValidElement(f)?f.props.id:void 0,subtree:v}}var sr=Ee.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:l,...c}=t,{node:p,nodeId:u,subtree:g}=Mi({container:a,ref:n,componentProps:t,elementProps:c}),m=Ee.useRef(null),f=Ee.useRef(null),v=Ee.useRef(null),h=Ee.useRef(null),[y,b]=Ee.useState(null),R=Ee.useRef(!1),w=y?.modal,C=y?.open,x=!!y&&!y.modal&&y.open&&!!p;Ee.useEffect(()=>{if(!p||w)return;function P(N){p&&N.relatedTarget&&tn(N)&&(N.type==="focusin"?R.current&&(nc(p),R.current=!1):(Hp(p),R.current=!0))}return Xe(ee(p,"focusin",P,!0),ee(p,"focusout",P,!0))},[p,w]),A(()=>{!p||C!==!0||!R.current||(nc(p),R.current=!1)},[C,p]);let S=Ee.useMemo(()=>({beforeOutsideRef:m,afterOutsideRef:f,beforeInsideRef:v,afterInsideRef:h,portalNode:p,setFocusManagerState:b}),[p]);return(0,Wn.jsxs)(Ee.Fragment,{children:[g,(0,Wn.jsxs)(qp.Provider,{value:S,children:[x&&p&&(0,Wn.jsx)(en,{"data-type":"outside",ref:m,onFocus:P=>{if(tn(P,p))v.current?.focus();else{let N=y?y.domReference:null;Oi(N)?.focus()}}}),x&&p&&(0,Wn.jsx)("span",{role:l,"aria-owns":u,style:Yp}),p&&sc.createPortal(s,p),x&&p&&(0,Wn.jsx)(en,{"data-type":"outside",ref:f,onFocus:P=>{if(tn(P,p))h.current?.focus();else{let N=y?y.domReference:null;ki(N)?.focus(),y?.closeOnFocusOut&&y?.onOpenChange(!1,X(M.focusOut,P.nativeEvent))}}})]})]})});var Sn=d(E(),1);function Li(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var Fi=class{nodesRef={current:[]};events=Li();addNode(t){this.nodesRef.current.push(t)}removeNode(t){let n=this.nodesRef.current.findIndex(o=>o===t);n!==-1&&this.nodesRef.current.splice(n,1)}};var cc=d(k(),1),Kp=Sn.createContext(null),Xp=Sn.createContext(null),$n=()=>Sn.useContext(Kp)?.id||null,wt=e=>{let t=Sn.useContext(Xp);return e??t};function lc(e){let t=bn(),n=wt(e),o=$n();return A(()=>{if(!t)return;let r={id:t,parentId:o};return n?.addNode(r),()=>{n?.removeNode(r)}},[n,t,o]),t}function uc(e){let{children:t,id:n}=e,o=$n();return(0,cc.jsx)(Kp.Provider,{value:Sn.useMemo(()=>({id:n,parentId:o}),[n,o]),children:t})}function pc(e){let{children:t,externalTree:n}=e,o=Le(()=>n??new Fi).current;return(0,cc.jsx)(Xp.Provider,{value:o,children:t})}var ar=d(k(),1);function ew(e,t){let n=le(Ce(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(ao(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}var Jp=20,Cn=[];function dc(){Cn=Cn.filter(e=>e.deref()?.isConnected)}function Zp(e){dc(),e&&Ae(e)!=="body"&&(Cn.push(new WeakRef(e)),Cn.length>Jp&&(Cn=Cn.slice(-Jp)))}function Qp(){return dc(),Cn[Cn.length-1]?.deref()}function tw(e){return e?nr(e)?e:or(e)[0]||e:null}function ed(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=tc(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return nr(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function cr(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:l=!0,closeOnFocusOut:c=!0,openInteractionType:p="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:m,externalTree:f,getInsideElements:v}=e,h=t.useState("open"),y=t.useState("domReferenceElement"),b=t.useState("floatingElement"),{events:R,dataRef:w}=t.context,C=U(()=>w.current.floatingContext?.nodeId),x=r===!1,S=Ga(y)&&x,P=Fe(r),N=Fe(i),O=Fe(s),j=Fe(p),Z=Fe(h),B=wt(f),_=ac(),T=qe.useRef(!1),I=qe.useRef(!1),z=qe.useRef(!1),D=qe.useRef(null),L=qe.useRef(""),ne=qe.useRef(""),q=qe.useRef(null),me=qe.useRef(null),Re=no(q,m,_?.beforeInsideRef),H=no(me,_?.afterInsideRef),Q=Ge(),$=Ge(),J=Vt(),we=_!=null,G=Ya(b),he=U((Y=G)=>Y?or(Y):[]),Pe=U(()=>v?.().filter(Y=>Y!=null)??[]);qe.useEffect(()=>{if(o||!l)return;function Y(ue){ue.key==="Tab"&&W(G,nt(ie(G)))&&he().length===0&&!S&&hp(ue)}let ce=ie(G);return ee(ce,"keydown",Y)},[o,G,l,S,he]),qe.useEffect(()=>{if(o||!h)return;let Y=ie(G);function ce(){z.current=!1}function ue(He){let K=Ce(He),xe=Pe(),oe=W(b,K)||W(y,K)||W(_?.portalNode,K)||xe.some(_e=>_e===K||W(_e,K));z.current=!oe,ne.current=He.pointerType||"keyboard",Zt(K,`[${lo}]`)&&(I.current=!0,$.start(0,()=>{I.current=!1}))}function De(){ne.current="keyboard"}return Xe(ee(Y,"pointerdown",ue,!0),ee(Y,"pointerup",ce,!0),ee(Y,"pointercancel",ce,!0),ee(Y,"keydown",De,!0),ce)},[o,b,y,G,h,_,$,Pe]),qe.useEffect(()=>{if(o||!c)return;let Y=ie(G);function ce(){I.current=!0,$.start(0,()=>{I.current=!1})}function ue(xe){let oe=Ce(xe);nr(oe)&&(D.current=oe)}function De(xe){let oe=xe.relatedTarget,_e=xe.currentTarget,je=Ce(xe);l&&oe==null&&je!=null&&W(b,je)&&Zp(je),queueMicrotask(()=>{let $e=C(),F=t.context.triggerElements,V=Pe(),Me=oe?.hasAttribute(zt("focus-guard"))&&[q.current,me.current,_?.beforeInsideRef.current,_?.afterInsideRef.current,_?.beforeOutsideRef.current,_?.afterOutsideRef.current,Ot(g),Ot(u)].includes(oe),Ne=!(W(y,oe)||W(b,oe)||W(oe,b)||W(_?.portalNode,oe)||V.some(be=>be===oe||W(be,oe))||F.hasMatchingElement(be=>W(be,oe))||Me||B&&(vt(B.nodesRef.current,$e).find(be=>W(be.context?.elements.floating,oe)||W(be.context?.elements.domReference,oe))||oc(B.nodesRef.current,$e).find(be=>[be.context?.elements.floating,Ya(be.context?.elements.floating)].includes(oe)||be.context?.elements.domReference===oe)));if(_e===y&&G&&ed(G),a&&_e!==y&&!_i(je)&&nt(Y)===Y.body){if(ae(G)&&(G.focus(),a==="popup")){J.request(()=>{G.focus()});return}let be=he(),_t=D.current,ut=(_t&&be.includes(_t)?_t:null)||be[be.length-1]||G;ae(ut)&&ut.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(S||!l)&&oe&&Ne&&!I.current&&(S||oe!==Qp())&&(T.current=!0,t.setOpen(!1,X(M.focusOut,xe)))})}function He(){z.current||(w.current.insideReactTree=!0,Q.start(0,()=>{w.current.insideReactTree=!1}))}let K=ae(y)?y:null;if(!(!b&&!K))return Xe(K&&ee(K,"focusout",De),K&&ee(K,"pointerdown",ce),b&&ee(b,"focusin",ue),b&&ee(b,"focusout",De),b&&_&&ee(b,"focusout",He,!0))},[o,y,b,G,l,B,_,t,c,a,he,S,C,w,Q,$,J,u,g,Pe]),qe.useEffect(()=>{if(o||!b||!h)return;let Y=Array.from(_?.portalNode?.querySelectorAll(`[${zt("portal")}]`)||[]),ue=(B?oc(B.nodesRef.current,C()):[]).find(_e=>Ga(_e.context?.elements.domReference||null))?.context?.elements.domReference,He=[...[b,...Y,q.current,me.current,_?.beforeOutsideRef.current,_?.afterOutsideRef.current,...Pe()],ue,Ot(g),Ot(u),S?y:null].filter(_e=>_e!=null),K=ic(He,{ariaHidden:l||S,mark:!1}),xe=[b,...Y].filter(_e=>_e!=null),oe=ic(xe);return()=>{oe(),K()}},[h,o,y,b,l,_,S,B,C,u,g,Pe]),A(()=>{if(!h||o||!ae(G))return;L.current="",ne.current="";let Y=ie(G),ce=nt(Y);queueMicrotask(()=>{let ue=P.current,De=typeof ue=="function"?ue(j.current||""):ue;if(De===void 0||De===!1||W(G,ce))return;let K=null,xe=()=>(K==null&&(K=he(G)),K[0]||G),oe;De===!0||De===null?oe=xe():oe=Ot(De),oe=oe||xe();let _e=W(G,nt(Y)),je=w.current.openEvent,$e=je?.type==="mousedown"&&ao(je);Ai(oe,{sync:$e,preventScroll:oe===G,shouldFocus(){if(!Z.current)return!1;if(_e)return!0;let F=nt(Y);return!(F!==oe&&W(G,F))}})})},[o,h,G,he,P,j,Z,w]);let se=qe.useRef(null);A(()=>{if(o||!G){se.current=null;return}se.current&&(se.current.cancelled=!0,se.current=null);let Y=ie(G),ce=nt(Y),ue=j.current==null;Zp(ce);function De(K){if(K.open||(L.current=ew(K.nativeEvent,ne.current)),(K.reason===M.focusOut&&K.triggerElement?.hasAttribute(zt("focus-guard"))||K.reason===M.triggerHover&&K.nativeEvent.type==="mouseleave")&&(T.current=!0),K.reason===M.outsidePress)if(K.nested)T.current=!1;else if(ao(K.nativeEvent)||yi(K.nativeEvent))T.current=!1;else{let xe=!1;ie(G).createElement("div").focus({get preventScroll(){return xe=!0,!1}}),xe?T.current=!1:T.current=!0}}R.on("openchange",De);function He(K){let xe=N.current,oe=typeof xe=="function"?xe(K):xe;if(oe===void 0||oe===!1)return null;oe===null&&(oe=!0);let _e=y?.isConnected?y:null,je=ce?.isConnected&&Ae(ce)!=="body"?ce:null,$e=ue?je||_e:_e||je;return $e||($e=Qp()||null),typeof oe=="boolean"?$e:Ot(oe)||$e||null}return()=>{R.off("openchange",De);let K=nt(Y),xe=Pe(),oe=W(b,K)||xe.some(V=>V===K||W(V,K))||B&&vt(B.nodesRef.current,C(),!1).some(V=>W(V.context?.elements.floating,K)),_e=N.current,je=L.current,$e=He(je),F={cancelled:!1};se.current=F,queueMicrotask(()=>{se.current===F&&(se.current=null);let V=tw($e),Me=O.current??typeof _e!="boolean";if(!F.cancelled&&_e&&!T.current&&ae(V)&&(!(!Me&&V!==K&&K!==Y.body)||oe)){let Ne={preventScroll:!0};je==="keyboard"&&(Ne.focusVisible=!0),V.focus(Ne)}T.current=!1})}},[o,b,G,N,O,j,R,B,y,C,Pe]),A(()=>{if(!ke.engine.webkit||h||!b)return;let Y=nt(ie(b));!ae(Y)||!jn(Y)||W(b,Y)&&Y.blur()},[h,b]),A(()=>{if(!(o||!_))return _.setFocusManagerState({modal:l,closeOnFocusOut:c,open:h,onOpenChange:t.setOpen,domReference:y}),()=>{_.setFocusManagerState(null)}},[o,_,l,h,t,c,y]),A(()=>{if(!(o||!G))return ed(G),()=>{queueMicrotask(dc)}},[o,G]);let Te=!o&&(l?!S:!0)&&(we||l);return(0,ar.jsxs)(qe.Fragment,{children:[Te&&(0,ar.jsx)(en,{"data-type":"inside",ref:Re,onFocus:Y=>{if(l){let ce=he();Ai(ce[ce.length-1])}else _?.portalNode&&(T.current=!1,tn(Y,_.portalNode)?ki(y)?.focus():Ot(g??_.beforeOutsideRef)?.focus())}}),n,Te&&(0,ar.jsx)(en,{"data-type":"inside",ref:H,onFocus:Y=>{l?Ai(he()[0]):_?.portalNode&&(c&&(T.current=!0),tn(Y,_.portalNode)?Oi(y)?.focus():Ot(u??_.afterOutsideRef)?.focus())}})]})}var lr=d(E(),1);function ur(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:l=M.triggerPress}=t,c=e.context.dataRef,p=lr.useRef(void 0),u=Vt(),g=Ge(),m=lr.useMemo(()=>{function f(h,y,b,R){let w=X(l,y,b);h&&R==="touch"&&a>0?g.start(a,()=>{e.setOpen(!0,w)}):e.setOpen(h,w)}function v(h,y,b){let R=c.current.openEvent,w=e.select("domReferenceElement")!==y;return h&&w||!h||!r?!0:R&&(typeof s=="function"?s():s)?!b(R.type):!1}return{onPointerDown(h){p.current=ft(h.pointerType,!0)&&yi(h.nativeEvent)?"virtual":h.pointerType},onMouseDown(h){let y=p.current,b=h.nativeEvent,R=e.select("open");if(h.button!==0||o==="click"||ft(y,!0)&&i)return;let w=v(R,h.currentTarget,P=>P==="click"||P==="mousedown"),C=Ce(b),x=jn(C);if(x||y==="virtual"){f(w,b,x?C:h.currentTarget,y);return}let S=h.currentTarget;u.request(()=>{f(w,b,S,y)})},onClick(h){if(o==="mousedown-only")return;let y=p.current;if(o==="mousedown"&&y){p.current=void 0;return}if(ft(y,!0)&&i)return;let b=e.select("open"),R=v(b,h.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");f(R,h.nativeEvent,h.currentTarget,y)},onKeyDown(){p.current=void 0}}},[c,o,i,l,e,s,r,u,g,a]);return lr.useMemo(()=>n?{reference:m}:Se,[n,m])}var ct=d(E(),1);function nw(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",l=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,p=t.axis==="x"?i.height:0,u=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,g-=o||0,(!r||l)&&(u=s&&t.x!=null?t.x:u,g=a&&t.y!=null?t.y:g),r=!0,{width:c,height:p,x:u,y:g,top:g,right:u+c,bottom:g+p,left:u}}}}function td(e){return e!=null&&e.clientX!=null}function fc(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,l=ct.useRef(!1),c=ct.useRef(null),[p,u]=ct.useState(),[g,m]=ct.useState([]),f=U(R=>{e.set("positionReference",R)}),v=U((R,w,C)=>{l.current||a.current.openEvent&&!td(a.current.openEvent)||e.set("positionReference",nw(C??s,{x:R,y:w,axis:o,dataRef:a,pointerType:p}))}),h=U(R=>{r?c.current||(v(R.clientX,R.clientY,R.currentTarget),m([])):v(R.clientX,R.clientY,R.currentTarget)}),y=ft(p)?i:r;ct.useEffect(()=>{if(!n){f(s);return}if(!y)return;function R(){c.current?.(),c.current=null}let w=le(i);function C(x){let S=Ce(x);W(i,S)?R():v(x.clientX,x.clientY)}return!a.current.openEvent||td(a.current.openEvent)?c.current=ee(w,"mousemove",C):f(s),R},[y,n,i,a,s,e,v,f,g]),ct.useEffect(()=>()=>{e.set("positionReference",null)},[e]),ct.useEffect(()=>{n&&!i&&(l.current=!1)},[n,i]),ct.useEffect(()=>{!n&&r&&(l.current=!0)},[n,r]);let b=ct.useMemo(()=>{function R(w){u(w.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:h,onMouseEnter:h}},[h]);return ct.useMemo(()=>n?{reference:b,trigger:b}:{},[n,b])}var Je=d(E(),1);function ow(){return!1}function rw(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function zn(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=ow,bubbles:a,externalTree:l}=t,c=e.useState("open"),p=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,m=wt(l),f=U(typeof r=="function"?r:()=>!1),v=typeof r=="function"?f:r,h=v!==!1,y=U(()=>i),{escapeKey:b,outsidePress:R}=rw(a),w=Je.useRef(!1),C=Je.useRef(!1),x=Je.useRef(!1),S=Je.useRef(!1),P=Je.useRef(!1),N=Je.useRef(""),O=Je.useRef(null),j=Ge(),Z=Ge(),B=Ge(),_=U(()=>{Z.clear(),u.current.insideReactTree=!1}),T=U(H=>{let Q=u.current.floatingContext?.nodeId;return(m?vt(m.nodesRef.current,Q):[]).some(J=>J.context?.open&&!J.context.dataRef.current[H])}),I=U(H=>xi(H,e.select("floatingElement"))||xi(H,e.select("domReferenceElement"))),z=U(H=>{s()&&e.setOpen(!1,X(M.triggerPress,H.nativeEvent))}),D=U(H=>{if(!c||!n||!o||H.key!=="Escape")return;let Q=bp(H)?H.nativeEvent:H;if(P.current||Q.isComposing||!b&&T("__escapeKeyBubbles"))return;let $=X(M.escapeKey,Q);e.setOpen(!1,$),$.isCanceled||H.preventDefault(),!b&&!$.isPropagationAllowed&&H.stopPropagation()}),L=U(()=>{u.current.insideReactTree=!0,Z.start(0,_)}),ne=U(H=>{if(!c||!n||H.button!==0)return;let Q=Ce(H.nativeEvent);W(e.select("floatingElement"),Q)&&(w.current||(w.current=!0,C.current=!1))}),q=U(H=>{!c||!n||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&w.current&&(C.current=!0)});Je.useEffect(()=>{function H(Q){Q.open||(S.current=!1)}return g.on("openchange",H),()=>{g.off("openchange",H)}},[g]),Je.useEffect(()=>_,[_]),Je.useEffect(()=>{if(!c||!n)return c||(S.current=!1,P.current=!1,N.current="",O.current=null),_;u.current.__escapeKeyBubbles=b,u.current.__outsidePressBubbles=R;let H=new ze,Q=ie(p);function $(){B.clear(),P.current=!0}function J(){P.current=!0,B.start(ke.engine.webkit?5:0,()=>{P.current=!1})}function we(){x.current=!0,H.start(0,()=>{x.current=!1})}function G(){w.current=!1,C.current=!1}function he(){let F=N.current,V=F==="pen"||!F?"mouse":F,Me=y(),Ne=typeof Me=="function"?Me():Me;return typeof Ne=="string"?Ne:Ne[V]}function Pe(F){let V=he();return V==="intentional"&&F.type!=="click"||V==="sloppy"&&F.type==="click"}function se(F){let V=u.current.floatingContext?.nodeId,Me=m&&vt(m.nodesRef.current,V).some(Ne=>xi(F,Ne.context?.elements.floating));return I(F)||Me}function Te(F){if(Pe(F)){F.type!=="click"&&!I(F)&&(H.clear(),x.current=!1),_();return}if(u.current.insideReactTree){_();return}let V=Ce(F),Me=`[${zt("inert")}]`,Ne=re(V)?V.getRootNode():null,be=Array.from((Nt(Ne)?Ne:ie(e.select("floatingElement"))).querySelectorAll(Me)),_t=e.context.triggerElements;if(V&&(_t.hasElement(V)||_t.hasMatchingElement(pt=>W(pt,V))))return;let ut=re(V)?V:null;for(;ut&&!Ut(ut);){let pt=Ht(ut);if(Ut(pt)||!re(pt))break;ut=pt}if(!(be.length&&re(V)&&!wp(V)&&!W(V,e.select("floatingElement"))&&be.every(pt=>!W(ut,pt)))){if(ae(V)&&!("touches"in F)){let pt=Ut(V),ht=Ve(V),Ho=/auto|scroll/,Gr=pt||Ho.test(ht.overflowX),Yr=pt||Ho.test(ht.overflowY),Qn=Gr&&V.clientWidth>0&&V.scrollWidth>V.clientWidth,qr=Yr&&V.clientHeight>0&&V.scrollHeight>V.clientHeight,eo=ht.direction==="rtl",Dn=qr&&(eo?F.offsetX<=V.offsetWidth-V.clientWidth:F.offsetX>V.clientWidth),Kr=Qn&&F.offsetY>V.clientHeight;if(Dn||Kr)return}if(!se(F)){if(he()==="intentional"){if(F.detail!==0&&!ao(F)&&!S.current)return;if(x.current){H.clear(),x.current=!1;return}}typeof v=="function"&&!v(F)||T("__outsidePressBubbles")||(e.setOpen(!1,X(M.outsidePress,F)),_())}}}function Y(F){he()!=="sloppy"||F.pointerType==="touch"||!e.select("open")||!n||I(F)||Te(F)}function ce(F){if(he()!=="sloppy"||!e.select("open")||!n||I(F))return;let V=F.touches[0];V&&(O.current={startTime:Date.now(),startX:V.clientX,startY:V.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},j.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function ue(F,V){let Me=Ce(F);if(!Me)return;let Ne=ee(Me,F.type,()=>{V(F),Ne()})}function De(F){N.current="touch",ue(F,ce)}function He(F){j.clear(),F.type==="pointerdown"&&(F.button===0&&(S.current=!0),N.current=F.pointerType),!(F.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&ue(F,V=>{V.type==="pointerdown"?Y(V):Te(V)})}function K(F){if(F.type==="pointercancel"&&(S.current=!1),!w.current)return;let V=C.current;if(G(),he()==="intentional"){if(F.type==="pointercancel"){V&&we();return}if(!se(F)){if(V){we();return}typeof v=="function"&&!v(F)||(H.clear(),x.current=!0,_())}}}function xe(F){if(he()!=="sloppy"||!O.current||I(F))return;let V=F.touches[0];if(!V)return;let Me=Math.abs(V.clientX-O.current.startX),Ne=Math.abs(V.clientY-O.current.startY),be=Math.sqrt(Me*Me+Ne*Ne);be>5&&(O.current.dismissOnTouchEnd=!0),be>10&&(Te(F),j.clear(),O.current=null)}function oe(F){ue(F,xe)}function _e(F){he()!=="sloppy"||!O.current||I(F)||(O.current.dismissOnTouchEnd&&Te(F),j.clear(),O.current=null)}function je(F){ue(F,_e)}let $e=Xe(o&&Xe(ee(Q,"keydown",D),ee(Q,"compositionstart",$),ee(Q,"compositionend",J)),h&&Xe(ee(Q,"click",He,!0),ee(Q,"pointerdown",He,!0),ee(Q,"pointerup",K,!0),ee(Q,"pointercancel",K,!0),ee(Q,"mousedown",He,!0),ee(Q,"mouseup",K,!0),ee(Q,"touchstart",De,{capture:!0,passive:!0}),ee(Q,"touchmove",oe,{capture:!0,passive:!0}),ee(Q,"touchend",je,{capture:!0,passive:!0})));return()=>{$e(),H.clear(),G(),x.current=!1}},[u,p,o,h,v,c,n,b,R,D,_,y,T,I,m,e,j,B]);let me=Je.useMemo(()=>({onKeyDown:D,onPointerDown:z,onClick:z}),[D,z]),Re=Je.useMemo(()=>({onKeyDown:D,onPointerDown:q,onMouseDown:q,onClickCapture:L,onMouseDownCapture(H){L(),ne(H)},onPointerDownCapture(H){L(),ne(H)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[D,L,ne,q]);return Je.useMemo(()=>n?{reference:me,floating:Re,trigger:me}:{},[n,me,Re])}var En=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(ye(99,this.componentName,t,this.componentName));n.setOpen(!0,X(M.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,X(M.imperativeAction))}};var gc=d(E(),1),id=d(Bt(),1);function nd(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),l=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),p=s;return t.useSyncedValue("floatingId",r),A(()=>{let u={open:a,floatingId:r,referenceElement:l,floatingElement:c};re(l)&&(u.domReferenceElement=l),o.state.positionReference===o.state.referenceElement&&(u.positionReference=l),o.update(u)},[a,r,l,c,o]),o.context.onOpenChange=p,o.context.nested=i,o}var mc=d(E(),1);function od(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=U(r),{mounted:l,setMounted:c,transitionStatus:p}=Ku(t,!1,!1,s),u=t?!1:o;A(()=>{t&&a(!1)},[t,a]);let g=mc.useRef(l),m=mc.useRef(!1),f=ai(),v=()=>{g.current=!1,c(!1),i()};A(()=>{g.current=l,m.current&&(m.current=!1,!t&&l&&v())});let h=U(()=>{if(g.current){if(t){m.current=!0,f();return}v()}});return gn({enabled:l&&!t&&!u,open:t,ref:n,onComplete(){t||h()}}),{mounted:l,transitionStatus:p,preventUnmountingOnClose:u,forceUnmount:h}}var uo={tabIndex:-1,[Xo]:""};function Bi(e){return t=>t==="touch"?e.current:!0}function po(e,t=!1){let n=bn(),o=$n()!=null,r=Le(()=>e(n,o)).current;return nd({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function fo({handle:e,store:t}){return A(()=>e.attachStore(t),[e,t]),null}function rd(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function iw(e,t){let n=gc.useRef(null);return U(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),rd(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),rd(t))})}function pr(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function hc(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function sd(e,t,n,o={}){let r=n.reason,i=r===M.triggerHover,s=t&&r===M.triggerFocus,a=!t&&(r===M.triggerPress||r===M.escapeKey),l=hc(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let p=pr(e.state,t,n.trigger,l()),u={...o.extraState,...p};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?id.flushSync(c):c()}function mo(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=iw(e,n),s=U(l=>{let c=n.select("open"),p=n.select("activeTriggerId");if(p===e){let u={activeTriggerElement:l,...c?o:null};n.update(u);return}if(p==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:l,...o};n.update(u)}}),a=U(l=>{i(l),l&&s(l)});return A(()=>(a(t.current),()=>a(null)),[a,t,n,e]),A(()=>{if(r){let l={activeTriggerElement:t.current,...o};n.update(l)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function go(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=gc.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");A(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let l=e.context.triggerElements.size,c={};e.state.triggerCount!==l&&(c.triggerCount=l);let p=e.select("activeTriggerId"),u=null;if(p){let g=e.context.triggerElements.getById(p);if(g)o.current=p,g!==e.state.activeTriggerElement&&(c.activeTriggerElement=g);else{for(let[m,f]of e.context.triggerElements.entries())if(f===e.state.activeTriggerElement){c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m;break}c.activeTriggerId===void 0&&(o.current===p?u=p:o.current=null)}}else o.current=null;if(!u&&!p&&!e.state.openedWithoutTrigger&&l===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[m,f]=g.value;c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=X(M.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function ho(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=od({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return Le(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function bo(e,t){e.useSyncedValues(t),A(()=>()=>{e.update({activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se})},[e])}function Vi(e,t){A(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),A(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Mt=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var bd=d(E(),1),wc=d(Hi(),1),yd=d(fd(),1);var md=d(E(),1);var yc=[],vc;function gd(){return vc}function hd(e){yc.push(e)}function Gn(e){let t=(n,o)=>{let r=Le(Sw).current,i;try{vc=r;for(let s of yc)s.before(r);i=e(n,o);for(let s of yc)s.after(r);r.didInitialize=!0}finally{vc=void 0}return i};return t.displayName=e.displayName||e.name,t}function vo(e){return md.forwardRef(Gn(e))}function Sw(){return{didInitialize:!1}}var Cw=oo(19),Ew=Cw?Tw:_w;function Ui(e,t,n,o,r){return Ew(e,t,n,o,r)}function Pw(e,t,n,o,r){let i=bd.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,wc.useSyncExternalStore)(e.subscribe,i,i)}hd({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,wc.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function Tw(e,t,n,o,r){let i=gd();if(!i)return Pw(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function _w(e,t,n,o,r){return(0,yd.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var Wi=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Ui(this,t,n,o,r)}};var Yn=d(E(),1);var xt=class extends Wi{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Yn.useDebugValue(t);let o=this;A(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;A(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);A(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Yn.useDebugValue(t);let o=this,r=n!==void 0;A(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Yn.useDebugValue(t),Ui(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Yn.useDebugValue(t);let o=U(n??et);this.context[t]=o}useStateSetter(t){let n=Yn.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}};var kw={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},$i=class extends xt{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:Li(),nested:o,triggerElements:i},kw),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&yp(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function wo(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new $i({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se}}var dr=e=>e.triggerIdProp??e.activeTriggerId,zi=e=>e.openProp??e.open,vd=e=>(e.popupElement?.id??e.floatingId)||void 0;function wd(e,t){return t!==void 0&&zi(e)&&dr(e)===t}function Ow(e,t){return wd(e,t)?!0:t!==void 0&&zi(e)&&dr(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var nn={open:zi,mounted:e=>e.mounted,transitionStatus:e=>zi(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:dr,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:vd,isTriggerActive:(e,t)=>t!==void 0&&dr(e)===t,isOpenedByTrigger:(e,t)=>wd(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&dr(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Ow(e,t)?vd(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var xc=d(E(),1),xd=d(Hi(),1);function xo(e){let t=xc.useCallback(o=>e===void 0?et:e.subscribeStore(o),[e]),n=xc.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,xd.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Gt=d(E(),1);var Rc=ke.os.mac&&ke.engine.webkit;function Sc(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Gt.useRef(!1),a=Gt.useRef(null),l=Gt.useRef(!0),c=Ge();Gt.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let g=le(u);function m(){let h=e.select("domReferenceElement");!e.select("open")&&ae(h)&&h===nt(ie(h))&&(s.current=!0,a.current=h)}function f(){l.current=!0}function v(){l.current=!1}return Xe(ee(g,"blur",m),Rc&&ee(g,"keydown",f,!0),Rc&&ee(g,"pointerdown",v,!0))},[e,n]),Gt.useEffect(()=>{if(!n)return;function u(g){if(g.reason===M.triggerPress||g.reason===M.escapeKey){let m=e.select("domReferenceElement");re(m)&&(a.current=m,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let p=Gt.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(g){let m=g.currentTarget;if(s.current){if(a.current===m)return;u()}let f=Ce(g.nativeEvent);if(re(f)){if(Rc&&!g.relatedTarget){if(!l.current&&!jn(f))return}else if(!xp(f))return}let v=wn(g.relatedTarget,e.context.triggerElements),{nativeEvent:h,currentTarget:y}=g;if(e.select("open")&&v||!o){e.setOpen(!0,X(M.triggerFocus,h,y));return}c.start(o,()=>{s.current||e.setOpen(!0,X(M.triggerFocus,h,y))})},onBlur(g){u();let m=g.relatedTarget,f=g.nativeEvent,v=re(m)&&m.hasAttribute(zt("focus-guard"))&&m.getAttribute("data-type")==="outside";c.start(0,()=>{let h=e.select("domReferenceElement"),y=nt(ie(h));!m&&y===h||W(i.current.floatingContext?.refs.floating.current,y)||W(h,y)||v||wn(m??y,e.context.triggerElements)||e.setOpen(!1,X(M.triggerFocus,f))})}}},[i,o,e,c]);return Gt.useMemo(()=>n?{reference:p,trigger:p}:{},[n,p])}var Ec=d(E(),1);var Cc=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ze;restTimeout=new ze;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Gi=new WeakMap;function Ro(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Gi.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Gi.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function Yi(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=Gi.get(n);i&&i!==e&&Ro(i),Ro(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,Gi.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function So(e){let t=e.context.dataRef.current,n=Le(()=>t.hoverInteractionState??Cc.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),ro(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function fr(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:l}=e.context,c=wt(),p=$n(),u=So(e),g=Ge(),m=U(()=>Ri(l.current.openEvent?.type,u.interactedInside)),f=U(()=>Rp(l.current.openEvent?.type)),v=U(()=>{Ro(u)});A(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Ec.useEffect(()=>v,[v]),A(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&f()&&re(a)&&s){let h=a,y=s,b=ie(s),R=c?.nodesRef.current.find(S=>S.id===p)?.context?.elements.floating;R&&(R.style.pointerEvents="");let w=u.pointerEventsScopeElement!==y?u.pointerEventsScopeElement:null,C=R!==y?R:null,x=u.handleCloseOptions?.getScope?.()??w??C??Zt(h,"[data-rootownerid]")??b.body;return Yi(u,{scopeElement:x,referenceElement:h,floatingElement:y}),()=>{v()}}},[n,i,a,s,u,f,c,p,v]),Ec.useEffect(()=>{if(!n)return;function h(){return!!(c&&p&&vt(c.nodesRef.current,p).length>0)}function y(S){let P=It(o,"close",u.pointerType),N=()=>{e.setOpen(!1,X(M.triggerHover,S)),c?.events.emit("floating.closed",S)};P?u.openChangeTimeout.start(P,N):(u.openChangeTimeout.clear(),N())}function b(S){let P=Ce(S);if(!za(P)){u.interactedInside=!1;return}u.interactedInside=Zt(P,"[aria-haspopup]")!=null}function R(){u.openChangeTimeout.clear(),g.clear(),c?.events.off("floating.closed",C),v()}function w(S){if(h()&&c){c.events.on("floating.closed",C);return}if(wn(S.relatedTarget,e.context.triggerElements))return;let P=l.current.floatingContext?.nodeId??r,N=S.relatedTarget;if(!(c&&P&&re(N)&&vt(c.nodesRef.current,P,!1).some(j=>W(j.context?.elements.floating,N)))){if(u.handler){u.handler(S);return}v(),f()&&!m()&&y(S)}}function C(S){!c||!p||h()||g.start(0,()=>{c.events.off("floating.closed",C),e.setOpen(!1,X(M.triggerHover,S)),c.events.emit("floating.closed",S)})}let x=s;return Xe(x&&ee(x,"mouseenter",R),x&&ee(x,"mouseleave",w),x&&ee(x,"pointerdown",b,!0),()=>{c?.events.off("floating.closed",C)})},[n,s,e,l,o,r,f,m,v,u,c,p,g])}var Pn=d(E(),1),Rd=d(Bt(),1);var Nw={current:null};function mr(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:l=Nw,externalTree:c,isActiveTrigger:p=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:m,guardStaleOpen:f=!1}=t,{dataRef:v,events:h}=e.context,y=wt(c),b=So(e),R=Pn.useRef(!1),w=Fe(r),C=Fe(o),x=Fe(s),S=Fe(n),P=Fe(m),N=Fe(g),O=U(()=>Ri(v.current.openEvent?.type,b.interactedInside)),j=U(()=>P.current?.()!==!1),Z=U((T,I,z)=>{let D=e.context.triggerElements;if(D.hasElement(I))return!T||!W(T,I);if(!re(z))return!1;let L=z;return D.hasMatchingElement(ne=>W(ne,L))&&(!T||!W(T,L))}),B=U(()=>{if(!b.handler)return;ie(e.select("domReferenceElement")).removeEventListener("mousemove",b.handler),b.handler=void 0}),_=U(()=>{Ro(b)});return p&&(b.handleCloseOptions=r?.__options),Pn.useEffect(()=>B,[B]),Pn.useEffect(()=>{if(!n)return;function T(I){I.open?R.current=!1:(R.current=I.reason===M.triggerHover,B(),b.openChangeTimeout.clear(),b.restTimeout.clear(),b.blockMouseMove=!0,b.restTimeoutPending=!1)}return h.on("openchange",T),()=>{h.off("openchange",T)}},[n,h,b,B]),Pn.useEffect(()=>{if(!n)return;function T(q,me=!0){let Re=It(C.current,"close",b.pointerType);Re?b.openChangeTimeout.start(Re,()=>{e.setOpen(!1,X(M.triggerHover,q)),y?.events.emit("floating.closed",q)}):me&&(b.openChangeTimeout.clear(),e.setOpen(!1,X(M.triggerHover,q)),y?.events.emit("floating.closed",q))}let I=l.current??(p?e.select("domReferenceElement"):null);if(!re(I))return;function z(q){if(b.openChangeTimeout.clear(),b.blockMouseMove=!1,i&&!ft(b.pointerType))return;let me=qa(x.current),Re=It(C.current,"open",b.pointerType),H=Ce(q),Q=q.currentTarget??null,$=e.select("domReferenceElement"),J=Q;if(re(H)&&!e.context.triggerElements.hasElement(H)){for(let ue of e.context.triggerElements.elements())if(W(ue,H)){J=ue;break}}re(Q)&&re($)&&!e.context.triggerElements.hasElement(Q)&&W(Q,$)&&(J=$);let we=J==null?!1:Z($,J,H),G=e.select("open"),he=N.current?.()??e.select("transitionStatus")==="ending",Pe=!G&&he&&R.current,se=!we&&re(J)&&re($)&&W($,J)&&Pe,Te=me>0&&!Re,Y=we&&(G||Pe)||se,ce=!G||we;if(Y){j()&&e.setOpen(!0,X(M.triggerHover,q,J));return}Te||(Re?b.openChangeTimeout.start(Re,()=>{ce&&j()&&e.setOpen(!0,X(M.triggerHover,q,J))}):ce&&j()&&e.setOpen(!0,X(M.triggerHover,q,J)))}function D(q){if(O()){_();return}B();let me=e.select("domReferenceElement"),Re=ie(me);b.restTimeout.clear(),b.restTimeoutPending=!1;let H=v.current.floatingContext??u?.();if(wn(q.relatedTarget,e.context.triggerElements))return;if(w.current&&H){e.select("open")||b.openChangeTimeout.clear();let $=l.current;b.handler=w.current({...H,tree:y,x:q.clientX,y:q.clientY,onClose(){_(),B(),S.current&&!O()&&$===e.select("domReferenceElement")&&T(q,!0)}}),Re.addEventListener("mousemove",b.handler),b.handler(q);return}(b.pointerType==="touch"?!W(e.select("floatingElement"),q.relatedTarget):!0)&&T(q)}function L(q){W(I,q.relatedTarget)||(b.openChangeTimeout.clear(),b.restTimeout.clear(),b.restTimeoutPending=!1)}let ne=f?ee(I,"mouseout",L):void 0;return a?Xe(ee(I,"mousemove",z,{once:!0}),ee(I,"mouseenter",z),ee(I,"mouseleave",D),ne):Xe(ee(I,"mouseenter",z),ee(I,"mouseleave",D),ne)},[B,_,v,C,e,n,w,b,p,Z,O,i,a,x,l,y,S,u,N,j,f]),Pn.useMemo(()=>{if(!n)return;function T(I){b.pointerType=I.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(I){let{nativeEvent:z}=I,D=I.currentTarget,L=e.select("domReferenceElement"),ne=e.select("open"),q=Z(L,D,I.target);if(i&&!ft(b.pointerType))return;if(ne&&q&&b.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let Q=b.handleCloseOptions?.getScope?.()??D.ownerDocument.body;Yi(b,{scopeElement:Q,referenceElement:D,floatingElement:H})}}let me=qa(x.current);if(ne&&!q||me===0||!q&&b.restTimeoutPending&&I.movementX**2+I.movementY**2<2)return;b.restTimeout.clear();function Re(){if(b.restTimeoutPending=!1,O())return;let H=e.select("open");!b.blockMouseMove&&(!H||q)&&j()&&e.setOpen(!0,X(M.triggerHover,z,D))}b.pointerType==="touch"?Rd.flushSync(()=>{Re()}):q&&ne?Re():(b.restTimeoutPending=!0,b.restTimeout.start(me,Re))}}},[n,b,O,Z,i,e,x,j])}var Sd=.1,Aw=Sd*Sd,ve=.5;function qi(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Ki(e,t,n,o,r,i,s,a,l,c){let p=!1;return qi(e,t,n,o,r,i)&&(p=!p),qi(e,t,r,i,s,a)&&(p=!p),qi(e,t,s,a,l,c)&&(p=!p),qi(e,t,l,c,n,o)&&(p=!p),p}function Iw(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Xi(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),l=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=l&&t<=c}function gr(e={}){let{blockPointerEvents:t=!1}=e,n=new ze,o=({x:r,y:i,placement:s,elements:a,onClose:l,nodeId:c,tree:p})=>{let u=s?.split("-")[0],g=!1,m=null,f=null,v=typeof performance<"u"?performance.now():0;function h(b,R){let w=performance.now(),C=w-v;if(m===null||f===null||C===0)return m=b,f=R,v=w,!1;let x=b-m,S=R-f,P=x*x+S*S,N=C*C*Aw;return m=b,f=R,v=w,P<N}function y(){n.clear(),l()}return function(R){n.clear();let w=a.domReference,C=a.floating;if(!w||!C||u==null||r==null||i==null)return;let{clientX:x,clientY:S}=R,P=Ce(R),N=R.type==="mouseleave",O=W(C,P),j=W(w,P);if(O&&(g=!0,!N))return;if(j&&(g=!1,!N)){g=!0;return}if(N&&re(R.relatedTarget)&&W(C,R.relatedTarget))return;function Z(){return!!(p&&vt(p.nodesRef.current,c).length>0)}function B(){Z()||y()}if(Z())return;let _=w.getBoundingClientRect(),T=C.getBoundingClientRect(),I=r>T.right-T.width/2,z=i>T.bottom-T.height/2,D=T.width>_.width,L=T.height>_.height,ne=(D?_:T).left,q=(D?_:T).right,me=(L?_:T).top,Re=(L?_:T).bottom;if(u==="top"&&i>=_.bottom-1||u==="bottom"&&i<=_.top+1||u==="left"&&r>=_.right-1||u==="right"&&r<=_.left+1){B();return}let H=!1;switch(u){case"top":H=Xi(x,S,ne,_.top+1,q,T.bottom-1);break;case"bottom":H=Xi(x,S,ne,T.top+1,q,_.bottom-1);break;case"left":H=Xi(x,S,T.right-1,Re,_.left+1,me);break;case"right":H=Xi(x,S,_.right-1,Re,T.left+1,me);break;default:}if(H)return;if(g&&!Iw(x,S,_)){B();return}if(!N&&h(x,S)){B();return}let Q=!1;switch(u){case"top":{let $=D?ve/2:ve*4,J=D||I?r+$:r-$,we=D?r-$:I?r+$:r-$,G=i+ve+1,he=I||D?T.bottom-ve:T.top,Pe=I?D?T.bottom-ve:T.top:T.bottom-ve;Q=Ki(x,S,J,G,we,G,T.left,he,T.right,Pe);break}case"bottom":{let $=D?ve/2:ve*4,J=D||I?r+$:r-$,we=D?r-$:I?r+$:r-$,G=i-ve,he=I||D?T.top+ve:T.bottom,Pe=I?D?T.top+ve:T.bottom:T.top+ve;Q=Ki(x,S,J,G,we,G,T.left,he,T.right,Pe);break}case"left":{let $=L?ve/2:ve*4,J=L||z?i+$:i-$,we=L?i-$:z?i+$:i-$,G=r+ve+1,he=z||L?T.right-ve:T.left,Pe=z?L?T.right-ve:T.left:T.right-ve;Q=Ki(x,S,he,T.top,Pe,T.bottom,G,J,G,we);break}case"right":{let $=L?ve/2:ve*4,J=L||z?i+$:i-$,we=L?i-$:z?i+$:i-$,G=r-ve,he=z||L?T.left+ve:T.right,Pe=z?L?T.left+ve:T.right:T.left+ve;Q=Ki(x,S,G,J,G,we,he,T.top,Pe,T.bottom);break}default:}Q?g||n.start(40,B):B()}};return o.__options={...e,blockPointerEvents:t},o}function Cd(e,t,n){let{reference:o,floating:r}=e,i=at(t),s=tr(t),a=er(s),l=Ye(t),c=i==="y",p=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,g=o[a]/2-r[a]/2,m;switch(l){case"top":m={x:p,y:o.y-r.height};break;case"bottom":m={x:p,y:o.y+o.height};break;case"right":m={x:o.x+o.width,y:u};break;case"left":m={x:o.x-r.width,y:u};break;default:m={x:o.x,y:o.y}}let f=mt(t);return f&&(m[s]+=g*(f==="end"?1:-1)*(n&&c?-1:1)),m}async function Ed(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:u="floating",altBoundary:g=!1,padding:m=0}=$t(t,e),f=Ti(m),h=a[g?u==="floating"?"reference":"floating":u],y=Un(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(h)))==null||n?h:h.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),b=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),w=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},C=Un(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:b,offsetParent:R,strategy:l}):b);return{top:(y.top-C.top+f.top)/w.y,bottom:(C.bottom-y.bottom+f.bottom)/w.y,left:(y.left-C.left+f.left)/w.x,right:(C.right-y.right+f.right)/w.x}}var Dw=50,Pd=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:Ed},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:u}=Cd(c,o,l),g=o,m=0,f={};for(let v=0;v<i.length;v++){let h=i[v];if(!h)continue;let{name:y,fn:b}=h,{x:R,y:w,data:C,reset:x}=await b({x:p,y:u,initialPlacement:o,placement:g,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});p=R??p,u=w??u,f[y]={...f[y],...C},x&&m<Dw&&(m++,typeof x=="object"&&(x.placement&&(g=x.placement),x.rects&&(c=x.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):x.rects),{x:p,y:u}=Cd(c,g,l)),v=-1)}return{x:p,y:u,placement:g,strategy:r,middlewareData:f}};var Td=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:v=!0,...h}=$t(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let y=Ye(r),b=at(a),R=Ye(a)===a,w=await(l.isRTL==null?void 0:l.isRTL(c.floating)),C=g||(R||!v?[Zo(a)]:Np(a)),x=f!=="none";!g&&x&&C.push(...Ap(a,v,f,w));let S=[a,...C],P=await l.detectOverflow(t,h),N=[],O=((o=i.flip)==null?void 0:o.overflows)||[];if(p&&N.push(P[y]),u){let _=Op(r,s,w);N.push(P[_[0]],P[_[1]])}if(O=[...O,{placement:r,overflows:N}],!N.every(_=>_<=0)){var j,Z;let _=(((j=i.flip)==null?void 0:j.index)||0)+1,T=S[_];if(T&&(!(u==="alignment"?b!==at(T):!1)||O.every(D=>at(D.placement)===b?D.overflows[0]>0:!0)))return{data:{index:_,overflows:O},reset:{placement:T}};let I=(Z=O.filter(z=>z.overflows[0]<=0).sort((z,D)=>z.overflows[1]-D.overflows[1])[0])==null?void 0:Z.placement;if(!I)switch(m){case"bestFit":{var B;let z=(B=O.filter(D=>{if(x){let L=at(D.placement);return L===b||L==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(L=>L>0).reduce((L,ne)=>L+ne,0)]).sort((D,L)=>D[1]-L[1])[0])==null?void 0:B[0];z&&(I=z);break}case"initialPlacement":I=a;break}if(r!==I)return{reset:{placement:I}}}return{}}}};var _d=new Set(["left","top"]);async function Mw(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Ye(n),a=mt(n),l=at(n)==="y",c=_d.has(s)?-1:1,p=i&&l?-1:1,u=$t(t,e),{mainAxis:g,crossAxis:m,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof f=="number"&&(m=a==="end"?f*-1:f),l?{x:m*p,y:g*c}:{x:g*c,y:m*p}}var kd=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await Mw(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Od=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:b=>{let{x:R,y:w}=b;return{x:R,y:w}}},...c}=$t(e,t),p={x:n,y:o},u=await i.detectOverflow(t,c),g=at(r),m=Pi(g),f=p[m],v=p[g],h=(b,R)=>Ei(R+u[b==="y"?"top":"left"],R,R-u[b==="y"?"bottom":"right"]);s&&(f=h(m,f)),a&&(v=h(g,v));let y=l.fn({...t,[m]:f,[g]:v});return{...y,data:{x:y.x-n,y:y.y-o,enabled:{[m]:s,[g]:a}}}}}},Nd=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:l}=t,{offset:c=0,mainAxis:p=!0,crossAxis:u=!0}=$t(e,t),g={x:r,y:i},m=at(s),f=Pi(m),v=g[f],h=g[m],y=$t(c,t),b=typeof y=="number"?{mainAxis:y,crossAxis:0}:{mainAxis:(n=y.mainAxis)!=null?n:0,crossAxis:(o=y.crossAxis)!=null?o:0};if(p){let C=f==="y"?"height":"width",x=a.reference[f]-a.floating[C]+b.mainAxis,S=a.reference[f]+a.reference[C]-b.mainAxis;v<x?v=x:v>S&&(v=S)}if(u){var R,w;let C=f==="y"?"width":"height",x=_d.has(Ye(s)),S=a.reference[m]-a.floating[C]+(x&&((R=l.offset)==null?void 0:R[m])||0)+(x?0:b.crossAxis),P=a.reference[m]+a.reference[C]+(x?0:((w=l.offset)==null?void 0:w[m])||0)-(x?b.crossAxis:0);h<S?h=S:h>P&&(h=P)}return{[f]:v,[m]:h}}}},Ad=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=$t(e,t),l=await r.detectOverflow(t,a),c=Ye(n),p=mt(n),u=at(n)==="y",{width:g,height:m}=o.floating,f,v;c==="top"||c==="bottom"?(f=c,v=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=c,f=p==="end"?"top":"bottom");let h=m-l.top-l.bottom,y=g-l.left-l.right,b=xn(m-l[f],h),R=xn(g-l[v],y),w=t.middlewareData.shift,C=!w,x=b,S=R;w!=null&&w.enabled.x&&(S=y),w!=null&&w.enabled.y&&(x=h),C&&!p&&(u?S=g-2*Dt(l.left,l.right):x=m-2*Dt(l.top,l.bottom)),await s({...t,availableWidth:S,availableHeight:x});let P=await r.getDimensions(i.floating);return g!==P.width||m!==P.height?{reset:{rects:!0}}:{}}}};function Md(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Rn(n)!==i||Rn(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function Tc(e){return re(e)?e:e.contextElement}function Co(e){let t=Tc(e);if(!ae(t))return Wt(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=Md(t),s=(i?Rn(n.width):n.width)/o,a=(i?Rn(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Lw=Wt(0);function Ld(e){let t=le(e);return!di()||!t.visualViewport?Lw:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Fw(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===le(e)}function qn(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=Tc(e),s=Wt(1);t&&(o?re(o)&&(s=Co(o)):s=Co(e));let a=Fw(i,n,o)?Ld(i):Wt(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,u=r.height/s.y;if(i&&o){let g=le(i),m=re(o)?le(o):o,f=g,v=fi(f);for(;v&&m!==f;){let h=Co(v),y=v.getBoundingClientRect(),b=Ve(v),R=y.left+(v.clientLeft+parseFloat(b.paddingLeft))*h.x,w=y.top+(v.clientTop+parseFloat(b.paddingTop))*h.y;l*=h.x,c*=h.y,p*=h.x,u*=h.y,l+=R,c+=w,f=le(v),v=fi(f)}}return Un({width:p,height:u,x:l,y:c})}function Ji(e,t){let n=Ko(e).scrollLeft;return t?t.left+n:qn(jt(e)).left+n}function Fd(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Ji(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Bw(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=jt(o),a=t?qo(t.floating):!1;if(o===s||a&&i)return n;let l={scrollLeft:0,scrollTop:0},c=Wt(1),p=Wt(0),u=ae(o);if((u||!i)&&((Ae(o)!=="body"||Fn(s))&&(l=Ko(o)),u)){let m=qn(o);c=Co(o),p.x=m.x+o.clientLeft,p.y=m.y+o.clientTop}let g=s&&!u&&!i?Fd(s,l):Wt(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+p.x+g.x,y:n.y*c.y-l.scrollTop*c.y+p.y+g.y}}function Vw(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Hw(e){let t=Ko(e),n=e.ownerDocument.body,o=Dt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Dt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Ji(e),s=-t.scrollTop;return Ve(n).direction==="rtl"&&(i+=Dt(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}var jw=25;function Uw(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=le(e),i=jt(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,p=0;if(s){let g=!di()||t==="fixed";o?g||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,l=s.height,g&&(c=s.offsetLeft,p=s.offsetTop))}if(Ji(i)<=0){let g=i.ownerDocument,m=g.body,f=getComputedStyle(m),v=g.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,h=Math.abs(i.clientWidth-m.clientWidth-v),y=getComputedStyle(i).scrollbarGutter==="stable both-edges"?h/2:h;y<=jw&&(a-=y)}return{width:a,height:l,x:c,y:p}}function Ww(e,t){let n=qn(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Co(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=o*i.y;return{width:s,height:a,x:l,y:c}}function Id(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Uw(e,n,t);else if(t==="document")o=Hw(jt(e));else if(re(t))o=Ww(t,n);else{let r=Ld(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Un(o)}function $w(e,t){let n=t.get(e);if(n)return n;let o=yn(e,[],!1).filter(a=>re(a)&&Ae(a)!=="body"),r=null,i=Ve(e).position==="fixed",s=i?Ht(e):e;for(;re(s)&&!Ut(s);){let a=Ve(s),l=pi(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=Ht(s)}return t.set(e,o),o}function zw(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?qo(t)?[]:$w(t,this._c):[].concat(n),o],a=Id(t,s[0],r),l=a.top,c=a.right,p=a.bottom,u=a.left;for(let g=1;g<s.length;g++){let m=Id(t,s[g],r);l=Dt(m.top,l),c=xn(m.right,c),p=xn(m.bottom,p),u=Dt(m.left,u)}return{width:c-u,height:p-l,x:u,y:l}}function Gw(e){let{width:t,height:n}=Md(e);return{width:t,height:n}}function Yw(e,t,n){let o=ae(t),r=jt(t),i=n==="fixed",s=qn(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Wt(0);if((o||!i)&&((Ae(t)!=="body"||Fn(r))&&(a=Ko(t)),o)){let g=qn(t,!0,i,t);l.x=g.x+t.clientLeft,l.y=g.y+t.clientTop}!o&&r&&(l.x=Ji(r));let c=r&&!o&&!i?Fd(r,a):Wt(0),p=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:p,y:u,width:s.width,height:s.height}}function Pc(e){return Ve(e).position==="static"}function Dd(e,t){if(!ae(e)||Ve(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return jt(e)===n&&(n=n.ownerDocument.body),n}function Bd(e,t){let n=le(e);if(qo(e))return n;if(!ae(e)){let r=Ht(e);for(;r&&!Ut(r);){if(re(r)&&!Pc(r))return r;r=Ht(r)}return n}let o=Dd(e,t);for(;o&&np(o)&&Pc(o);)o=Dd(o,t);return o&&Ut(o)&&Pc(o)&&!pi(o)?n:o||op(e)||n}var qw=async function(e){let t=this.getOffsetParent||Bd,n=this.getDimensions,o=await n(e.floating);return{reference:Yw(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function Kw(e){return Ve(e).direction==="rtl"}var _c={convertOffsetParentRelativeRectToViewportRelativeRect:Bw,getDocumentElement:jt,getClippingRect:zw,getOffsetParent:Bd,getElementRects:qw,getClientRects:Vw,getDimensions:Gw,getScale:Co,isElement:re,isRTL:Kw};function Vd(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Xw(e,t,n){let o=null,r,i=jt(e);function s(){var p;clearTimeout(r),(p=o)==null||p.disconnect(),o=null}function a(p,u){p===void 0&&(p=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:m,top:f,width:v,height:h}=g;if(p||t(),!v||!h)return;let y=Qo(f),b=Qo(i.clientWidth-(m+v)),R=Qo(i.clientHeight-(f+h)),w=Qo(m),x={rootMargin:-y+"px "+-b+"px "+-R+"px "+-w+"px",threshold:Dt(0,xn(1,u))||1},S=!0;function P(N){let O=N[0].intersectionRatio;if(!Vd(g,e.getBoundingClientRect()))return a();if(O!==u){if(!S)return a();O?a(!1,O):r=setTimeout(()=>{a(!1,1e-7)},1e3)}S=!1}try{o=new IntersectionObserver(P,{...x,root:i.ownerDocument})}catch{o=new IntersectionObserver(P,x)}o.observe(e)}let l=le(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function hr(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=Tc(e),p=r||i?[...c?yn(c):[],...t?yn(t):[]]:[];p.forEach(y=>{r&&y.addEventListener("scroll",n),i&&y.addEventListener("resize",n)});let u=c&&a?Xw(c,n,i):null,g=-1,m=null;s&&(m=new ResizeObserver(y=>{let[b]=y;b&&b.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var R;(R=m)==null||R.observe(t)})),n()}),c&&!l&&m.observe(c),t&&m.observe(t));let f,v=l?qn(e):null;l&&h();function h(){let y=qn(e);v&&!Vd(v,y)&&n(),v=y,f=requestAnimationFrame(h)}return n(),()=>{var y;p.forEach(b=>{r&&b.removeEventListener("scroll",n),i&&b.removeEventListener("resize",n)}),u?.(),(y=m)==null||y.disconnect(),m=null,l&&cancelAnimationFrame(f)}}var Hd=kd;var jd=Od,Ud=Td,Wd=Ad;var $d=Nd,Zi=(e,t,n)=>{let o=new Map,r=n??{},i={..._c,...r.platform,_c:o};return Pd(e,t,{...r,platform:i})};var Be=d(E(),1),Gd=d(E(),1),Yd=d(Bt(),1),Zw=typeof document<"u",Qw=function(){},Qi=Zw?Gd.useLayoutEffect:Qw;function es(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!es(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!es(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function qd(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function zd(e,t){let n=qd(e);return Math.round(t*n)/n}function kc(e){let t=Be.useRef(e);return Qi(()=>{t.current=e}),t}function Kd(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:l,open:c}=e,[p,u]=Be.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,m]=Be.useState(o);es(g,o)||m(o);let[f,v]=Be.useState(null),[h,y]=Be.useState(null),b=Be.useCallback(D=>{D!==x.current&&(x.current=D,v(D))},[]),R=Be.useCallback(D=>{D!==S.current&&(S.current=D,y(D))},[]),w=i||f,C=s||h,x=Be.useRef(null),S=Be.useRef(null),P=Be.useRef(p),N=l!=null,O=kc(l),j=kc(r),Z=kc(c),B=Be.useCallback(()=>{if(!x.current||!S.current)return;let D={placement:t,strategy:n,middleware:g};j.current&&(D.platform=j.current),Zi(x.current,S.current,D).then(L=>{let ne={...L,isPositioned:Z.current!==!1};_.current&&!es(P.current,ne)&&(P.current=ne,Yd.flushSync(()=>{u(ne)}))})},[g,t,n,j,Z]);Qi(()=>{c===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,u(D=>({...D,isPositioned:!1})))},[c]);let _=Be.useRef(!1);Qi(()=>(_.current=!0,()=>{_.current=!1}),[]),Qi(()=>{if(w&&(x.current=w),C&&(S.current=C),w&&C){if(O.current)return O.current(w,C,B);B()}},[w,C,B,O,N]);let T=Be.useMemo(()=>({reference:x,floating:S,setReference:b,setFloating:R}),[b,R]),I=Be.useMemo(()=>({reference:w,floating:C}),[w,C]),z=Be.useMemo(()=>{let D={position:n,left:0,top:0};if(!I.floating)return D;let L=zd(I.floating,p.x),ne=zd(I.floating,p.y);return a?{...D,transform:"translate("+L+"px, "+ne+"px)",...qd(I.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:L,top:ne}},[n,a,I.floating,p.x,p.y]);return Be.useMemo(()=>({...p,update:B,refs:T,elements:I,floatingStyles:z}),[p,B,T,I,z])}var Oc=(e,t)=>{let n=Hd(e);return{name:n.name,fn:n.fn,options:[e,t]}},Nc=(e,t)=>{let n=jd(e);return{name:n.name,fn:n.fn,options:[e,t]}},Ac=(e,t)=>({fn:$d(e).fn,options:[e,t]}),Ic=(e,t)=>{let n=Ud(e);return{name:n.name,fn:n.fn,options:[e,t]}},Dc=(e,t)=>{let n=Wd(e);return{name:n.name,fn:n.fn,options:[e,t]}};function Xd({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),l=e.useState("floatingRootContext"),[c,p]=Mc.useState(0),[u,g]=Mc.useState(0),m=c===0,f=zn(l,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let h=Ce(v);if(m&&!i){if(s){let y=e.context.internalBackdropRef.current,b=e.context.backdropRef.current;return y||b?y===h||b===h||W(h,a)&&!h?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:m});return bi(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(v,h)=>{!e.select("open")&&!e.select("mounted")||(p(v),g(h))}),A(()=>{!o&&!r&&(p(0),g(0))},[o,r]),A(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),bo(e,{activeTriggerProps:f.reference,inactiveTriggerProps:f.trigger,popupProps:f.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var ts=d(E(),1),Lc=ts.createContext(void 0);function Ue(e){let t=ts.useContext(Lc);if(!e&&t===void 0)throw new Error(ye(27));return t}var ns=d(E(),1);var Tn=class extends xt{setState(t){}update(t){}set(t,n){}notifyAll(){}};var Jd={...nn,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},os=class extends xt{constructor(t,n,o){let r=new Mt,i=Qd(t,r,n,o);super(i,ef(r),Jd)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(pr(this.state,t,n.trigger)))}};function Zd(){let e=new Mt;return new Tn(Object.freeze(Qd(void 0,e)),Object.freeze(ef(e)),Jd)}function Qd(e,t,n,o=!1){return{...wo(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function ef(e){return{popupRef:ns.createRef(),backdropRef:ns.createRef(),internalBackdropRef:ns.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var br=d(k(),1);function nf(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:l=!0,actionsRef:c,handle:p,triggerId:u,defaultTriggerId:g=null}=t,m=e==="drawer",f=e==="alert-dialog",v=f?!0:l,h=f||a,y=f?"alertdialog":"dialog",b=Ue(!0),R=b!=null,w={modal:v,disablePointerDismissal:h,nested:R,role:y},C=po((j,Z)=>new os({open:r,openProp:o,activeTriggerId:g,triggerIdProp:u,...w},j,Z),!0);C.useControlledProp("openProp",o),C.useControlledProp("triggerIdProp",u),C.useSyncedValues(w),C.useContextCallback("onOpenChange",i),C.useContextCallback("onOpenChangeComplete",s);let x=C.useState("open"),S=C.useState("mounted"),P=C.useState("payload");Vi(C,x),go(C);let{forceUnmount:N}=ho(x,C);tf.useImperativeHandle(c,()=>({unmount:N,close:()=>C.setOpen(!1,X(M.imperativeAction))}),[N,C]);let O=x||S||p!=null;return(0,br.jsxs)(Lc.Provider,{value:C,children:[p&&(0,br.jsx)(fo,{handle:p,store:C}),O&&(0,br.jsx)(Xd,{store:C,parentContext:b?.context,isDrawer:m}),typeof n=="function"?n({payload:P}):n]})}var of=d(E(),1);var rf=of.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,l=Ue(),c=l.useState("open"),p=l.useState("nested"),u=l.useState("mounted"),g=l.useState("transitionStatus");return te("div",t,{state:{open:c,transitionStatus:g},ref:[l.context.backdropRef,n],stateAttributesMapping:vn,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!p})});var sf=d(E(),1);var af=sf.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,c=Ue(),p=c.useState("open"),{getButtonProps:u,buttonRef:g}=At({disabled:s,native:a}),m={disabled:s};function f(v){p&&c.setOpen(!1,X(M.closePress,v.nativeEvent))}return te("button",t,{state:m,ref:[n,g],props:[{onClick:f},l,u]})});var cf=d(E(),1);var lf=cf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=Ue(),c=st(s);return l.useSyncedValueWithCleanup("descriptionElementId",c),te("p",t,{ref:n,props:[{id:c},a]})});var mf=d(E(),1);var rs=d(E(),1),Fc=rs.createContext(void 0);function is(){let e=rs.useContext(Fc);if(e===void 0)throw new Error(ye(26));return e}var ex="ArrowUp",tx="ArrowDown",nx="ArrowLeft",ox="ArrowRight",rx="Home",ix="End";var ss=new Set([ex,tx,nx,ox,rx,ix]);var uf="--nested-dialogs";var Mk=Hn.open,Lk=Hn.closed,Fk=Hn.startingStyle,Bk=Hn.endingStyle;var df="data-nested-dialog-open";var as={...Qt,...ii,nestedDialogOpen(e){return e?{[df]:""}:null}};var gf=d(k(),1),hf=mf.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...l}=t,c=Ue(),p=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),g=c.useState("floatingRootContext"),m=c.useState("popupProps"),f=c.useState("modal"),v=c.useState("mounted"),h=c.useState("nested"),y=c.useState("nestedOpenDialogCount"),b=c.useState("open"),R=c.useState("openMethod"),w=c.useState("titleElementId"),C=c.useState("transitionStatus"),x=c.useState("role"),S=g.useState("floatingId");is(),gn({open:b,ref:c.context.popupRef,onComplete(){b&&c.context.onOpenChangeComplete?.(!0)}});let P=a===void 0?Bi(c.context.popupRef):a,N=y>0,O=c.useStateSetter("popupElement"),Z=te("div",t,{state:{open:b,nested:h,transitionStatus:C,nestedDialogOpen:N},props:[m,{id:S,"aria-labelledby":w,"aria-describedby":p,role:x,...uo,hidden:!v,onKeyDown(B){ss.has(B.key)&&B.stopPropagation()},style:{[uf]:y}},l],ref:[n,c.context.popupRef,O],stateAttributesMapping:as});return(0,gf.jsx)(cr,{context:g,openInteractionType:R,disabled:!v,closeOnFocusOut:!u,initialFocus:P,returnFocus:s,modal:f!==!1,restoreFocus:"popup",children:Z})});var vf=d(E(),1);function Eo(e){return oo(19)?e:e?"true":void 0}var bf=d(E(),1),yf=d(k(),1),cs=bf.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,yf.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})});var yr=d(k(),1),wf=vf.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Ue(),s=i.useState("mounted"),a=i.useState("modal"),l=i.useState("open");return s||o?(0,yr.jsx)(Fc.Provider,{value:o,children:(0,yr.jsxs)(sr,{ref:n,...r,children:[s&&a===!0&&(0,yr.jsx)(cs,{ref:i.context.internalBackdropRef,inert:Eo(!l)}),t.children]})}):null});var xf=d(E(),1);var Rf=xf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=Ue(),c=st(s);return l.useSyncedValueWithCleanup("titleElementId",c),te("h2",t,{ref:n,props:[{id:c},a]})});var Cf=d(E(),1);var Bc=d(E(),1);var vr=d(E(),1);function Sf(e){let t=vr.useRef(""),n=vr.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:vr.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}function ls(e,t){let n=U((i,s)=>{(typeof e=="function"?e():e)||t(s||(ke.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=Sf(n);return Bc.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}var Ef=vo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:l,payload:c,handle:p,...u}=t,g=Ue(!0),f=xo(p)??g;if(!f)throw new Error(ye(79));let v=st(l),h=f.useState("floatingRootContext"),y=f.useState("isOpenedByTrigger",v),b=f.useState("triggerPopupId",v),R=Cf.useRef(null),{registerTrigger:w,isMountedByThisTrigger:C}=mo(v,R,f,{payload:c}),{getButtonProps:x,buttonRef:S}=At({disabled:s,native:a}),P=ur(h),N=ls(()=>f.select("open"),Z=>{f.set("openMethod",Z)}),O={disabled:s,open:y},j=f.useState("triggerProps",C);return te("button",t,{state:O,ref:[S,n,w,R],props:[P.reference,j,N,{[lo]:"",id:v,"aria-haspopup":"dialog","aria-expanded":y,"aria-controls":b},u,x],stateAttributesMapping:co})});var Pf=d(E(),1);var Tf=Pf.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=is(),c=Ue(),p=c.useState("open"),u=c.useState("nested"),g=c.useState("transitionStatus"),m=c.useState("nestedOpenDialogCount"),f=c.useState("mounted"),v=c.useStateSetter("viewportElement"),h=m>0;return te("div",t,{enabled:l||f,state:{open:p,nested:u,transitionStatus:g,nestedDialogOpen:h},ref:[n,v],stateAttributesMapping:as,props:[{role:"presentation",hidden:!f,style:{pointerEvents:p?void 0:"none"},children:s},a]})});var wr=class extends En{constructor(){super(Zd(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,X(M.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function _f(){return new wr}var us=d(E(),1),Vc=us.createContext(void 0);function Po(){return us.useContext(Vc)?.direction??"ltr"}var gt=d(E(),1);var Rt=d(E(),1);function kf(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),l=o.useState("floatingId"),[c,p]=Rt.useState(null),u=Rt.useRef(null),g=wt(n),m=Rt.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),f=Kd({...e,elements:{...m,...c&&{reference:c}}}),v=Rt.useCallback(R=>{let w=re(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;p(w),f.refs.setReference(w)},[f.refs]),h=Rt.useMemo(()=>({...f.refs,setPositionReference:v,domReference:u}),[f.refs,v]),y=Rt.useMemo(()=>({...f.elements,domReference:s}),[f.elements,s]),b=Rt.useMemo(()=>({...f,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:l,refs:h,elements:y,nodeId:t,rootStore:o}),[f,h,y,t,o,a,l]);return A(()=>{s&&(u.current=s)},[s]),A(()=>{o.context.dataRef.current.floatingContext=b;let R=g?.nodesRef.current.find(w=>w.id===t);R&&(R.context=b)}),Rt.useMemo(()=>({...f,context:b,refs:h,elements:y,rootStore:o}),[f,h,y,b,o])}var sx=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=$t(e,t)||{};if(c==null)return{};let u=Ti(p),g={x:n,y:o},m=tr(r),f=er(m),v=await s.getDimensions(c),h=m==="y",y=h?"top":"left",b=h?"bottom":"right",R=h?"clientHeight":"clientWidth",w=i.reference[f]+i.reference[m]-g[m]-i.floating[f],C=g[m]-i.reference[m],x=a.floating[R]||i.floating[f],S=w/2-C/2,P=x/2-v[f]/2-1,N=Math.min(u[y],P),O=Math.min(u[b],P),j=N,Z=x-v[f]-O,B=x/2-v[f]/2+S,_=Ei(j,B,Z),T=!l.arrow&&mt(r)!=null&&B!==_&&i.reference[f]/2-(B<j?N:O)-v[f]/2<0,I=T?B<j?B-j:B-Z:0;return{[m]:g[m]+I,data:{[m]:_,centerOffset:B-_-I,...T&&{alignmentOffset:I}},reset:T}}}),Of=(e,t)=>{let{name:n,fn:o}=sx(e);return{name:n,fn:o,options:[e,t]}};var Nf={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var To={sideX:"left",sideY:"top"};var ps="--available-width",ds="--available-height",Af="--anchor-width",If="--anchor-height",Df="--transform-origin",Mf="--positioner-width",Lf="--positioner-height";var Bf=ps,Vf=ds;function Uf(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function Hf(e,t,n){let{rects:o,placement:r}=e;return{side:Uf(t,Ye(r),n),align:mt(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function fs(e){return ax(e,kf)}function ax(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:l,collisionPadding:c=5,sticky:p=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:m,keepMounted:f=!1,floatingRootContext:v,mounted:h,collisionAvoidance:y,shift:b,nodeId:R,adaptiveOrigin:w,lazyFlip:C=!1,externalTree:x}=e,S=y.side||"flip",P=y.align||"flip",N=y.fallbackAxisSide||"end",O=b?.crossAxis??!1,j=b?.rootBoundary,Z=typeof n=="function"?n:void 0,B=U(Z),_=Z?B:n,T=Fe(n),I=Fe(h),D=Po()==="rtl",[L,ne]=gt.useState(null);!h&&L!==null&&ne(null);let q=C==="placement",me=L?Ye(L):null,Re=L&&q?mt(L)||"center":null,H=me||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],Q=Re||s,$=Q==="center"?H:`${H}-${Q}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let we=1,G=r==="bottom"?we:0,he=r==="top"?we:0,Pe=r==="right"?we:0,se=r==="left"?we:0,Te={boundary:l==="clipping-ancestors"?"clippingAncestors":l,padding:J},Y=gt.useRef(null),ce=Fe(i),ue=Fe(a),De=typeof i!="function"?i:0,He=typeof a!="function"?a:0,K=[];m&&K.push(m),K.push(Oc(pe=>{let dt=Hf(pe,r,D),bt=typeof ce.current=="function"?ce.current(dt):ce.current,rt=typeof ue.current=="function"?ue.current(dt):ue.current;return{mainAxis:bt,crossAxis:rt,alignmentAxis:rt}},[De,He,D,r]));let xe=P==="none"&&S!=="shift",oe=!xe&&(p||O||S==="shift"),_e=S==="none"?null:Ic({...Te,padding:{top:J.top+we+G,right:J.right+we+se,bottom:J.bottom+we+he,left:J.left+we+Pe},mainAxis:!O&&S==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:N}),je=xe?null:Nc({...Te,rootBoundary:j,mainAxis:P!=="none",crossAxis:oe,limiter:p||O?void 0:Ac(pe=>{if(!Y.current)return{};let{width:dt,height:bt}=Y.current.getBoundingClientRect(),rt=at(Ye(pe.placement)),pn=rt==="y"?dt:bt,kt=rt==="y"?J.left+J.right:J.top+J.bottom;return{offset:pn/2+kt/2}})},[Te,p,O,j,J,P]);S==="shift"||P==="shift"||Q==="center"?K.push(je,_e):K.push(_e,je),K.push(Dc({...Te,apply({elements:{floating:pe},availableWidth:dt,availableHeight:bt,rects:rt}){if(!I.current)return;let pn=pe.style;pn.setProperty(Bf,`${dt}px`),pn.setProperty(Vf,`${bt}px`);let kt=le(pe).devicePixelRatio||1,{x:Jr,y:to,width:Zr,height:dn}=rt.reference,jo=(Math.round((Jr+Zr)*kt)-Math.round(Jr*kt))/kt,Uo=(Math.round((to+dn)*kt)-Math.round(to*kt))/kt;pn.setProperty(Af,`${jo}px`),pn.setProperty(If,`${Uo}px`)}}),Of(pe=>({element:Y.current||ie(pe.elements.floating).createElement("div"),padding:Y.current?u:0}),[u]),{name:"transformOrigin",fn(pe){let{elements:{floating:dt},middlewareData:bt,placement:rt,platform:pn,rects:kt,y:Jr}=pe,to=Ye(rt),Zr=mt(rt),dn=at(to)==="y",jo=Y.current,Uo=typeof i=="function"?i(Hf(pe,r,D)):i,Qr;if(!jo&&Zr&&Math.abs(dn?bt.shift?.x||0:bt.shift?.y||0)<=1)Qr=Zr==="start"===(dn&&pn.isRTL?.(dt)===!0)?"100%":"0%";else{let Hb=dn?bt.arrow?.x||0:bt.arrow?.y||0,jb=dn?jo?.clientWidth||0:jo?.clientHeight||0;Qr=`${Hb+jb/2}px`}let pa=to==="top"||to==="left"?`calc(100% + ${Uo}px)`:`${-Uo}px`;return oe&&dn&&Math.abs(bt.shift?.y||0)>Uo&&(pa=`${kt.reference.y+kt.reference.height/2-Jr}px`),dt.style.setProperty(Df,dn?`${Qr} ${pa}`:`${pa} ${Qr}`),{}}},Nf,w),A(()=>{!h&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[h,v]);let $e=gt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:F,elements:V,x:Me,y:Ne,middlewareData:be,update:_t,placement:ut,context:pt,isPositioned:ht,floatingStyles:Ho}=t({rootContext:v,open:f?h:void 0,placement:$,middleware:K,strategy:o,whileElementsMounted:f?void 0:(...pe)=>hr(...pe,$e),nodeId:R,externalTree:x}),{sideX:Gr,sideY:Yr}=be.adaptiveOrigin||To,Qn=ht?o:"fixed",qr=gt.useMemo(()=>{let pe;return ht?w?pe={position:Qn,[Gr]:Me,[Yr]:Ne}:pe={...Ho,position:Qn}:pe={position:Qn,top:0,left:0},pe[Bf]="100vw",pe[Vf]="100vh",ht||(pe.opacity=0),pe},[w,Qn,Gr,Me,Yr,Ne,Ho,ht]),eo=gt.useRef(null);A(()=>{if(!h)return;let pe=T.current,dt=typeof pe=="function"?pe():pe,rt=(jf(dt)?dt.current:dt)||null||null;rt!==eo.current&&(F.setPositionReference(rt),eo.current=rt)},[h,F,_,T]),gt.useEffect(()=>{if(!h)return;let pe=T.current;typeof pe!="function"&&jf(pe)&&pe.current!==eo.current&&(F.setPositionReference(pe.current),eo.current=pe.current)},[h,F,_,T]),gt.useEffect(()=>{if(f&&h&&V.reference&&V.floating)return hr(V.reference,V.floating,_t,$e)},[f,h,V,_t,$e]);let Dn=Ye(ut),Kr=Uf(r,Dn,D),Xr=mt(ut)||"center",xu=!!be.hide?.referenceHidden;A(()=>{C&&h&&ht&&(Dn!==H||q&&Xr!==Q)&&ne(ut)},[C,q,h,ht,ut,Dn,Xr,H,Q]);let Ru=gt.useMemo(()=>({position:"absolute",top:be.arrow?.y,left:be.arrow?.x}),[be.arrow]),Su=be.arrow?.centerOffset!==0;return gt.useMemo(()=>({positionerStyles:qr,arrowStyles:Ru,arrowRef:Y,arrowUncentered:Su,side:Kr,align:Xr,physicalSide:Dn,anchorHidden:xu,refs:F,context:pt,isPositioned:ht,update:_t}),[qr,Ru,Y,Su,Kr,Xr,Dn,xu,F,pt,ht,_t])}function jf(e){return e!=null&&"current"in e}function _o(e){return e==="starting"?Gp:Se}function ms(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let l={...n};return a&&(l.pointerEvents="none"),te("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:l},_o(o),r],stateAttributesMapping:Qt})}var Wf=d(E(),1);var cx=20;function $f(e,t,n,o){let[r,i]=Wf.useState(!1);A(()=>{if(!e||!t||n==null){i(!1);return}let s=ie(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-cx)},[e,t,n]),bi(e&&(!t||r),o)}var zf=d(E(),1);var Hc=zf.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:l,...c}=t,{getButtonProps:p,buttonRef:u}=At({disabled:i,focusableWhenDisabled:s,native:a});return te("button",t,{state:{disabled:i},ref:[n,u],props:[c,p]})});var gs=d(E(),1),lx=gs.createContext(void 0);function Gf(e){let t=gs.useContext(lx);if(t===void 0&&!e)throw new Error(ye(69));return t}var jc=d(E(),1);function Yf(e){let{store:t,domReference:n,positionerElement:o,open:r}=e,i=jc.useRef(null),s=jc.useRef(null),a=mn(o);A(()=>{r||(s.current?.abort(),s.current=null,t.state.instantType==="trigger-change"&&t.set("instantType",void 0))},[r,t]),A(()=>{let l=n,c=i.current;if(l&&(i.current=l),!c||!l||l===c||!t.select("open"))return;t.set("instantType",void 0);let p=new AbortController;return s.current=p,a(()=>{t.select("open")&&t.set("instantType","trigger-change")},p.signal),()=>{p.abort()}},[n,a,t])}var qf=d(Bt(),1);function Kf(e,t){function n(i,s,a){let l=i.currentTarget;qf.flushSync(()=>{e.setOpen(!1,X(M.focusOut,i.nativeEvent,l))}),Vp(l.isConnected?l:t.current,s,a)?.focus()}function o(i){n(i,-1,e.select("positionerElement"))}function r(i){let s=e.select("positionerElement");s&&tn(i,s)?e.context.beforeContentFocusGuardRef.current?.focus():n(i,1,s)}return{handlePreFocusGuardFocus:o,handleFocusTargetFocus:r}}var Ke=d(E(),1),sm=d(Bt(),1);var Xf=d(E(),1);function Jf(e){let[t,n]=Xf.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var ys=d(E(),1);function Uc(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Rn(n)!==i||Rn(o)!==s)&&(n=i,o=s),{width:n,height:o}}var xr="--popup-width",Rr="--popup-height";function em(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:l}=e,c=mn(t,!0),p=Vt(),u=ys.useRef(null),g=U(i),m=U(s),f=ys.useMemo(()=>ux(a,l),[a,l]);A(()=>{if(!r){u.current=null;return}if(!t||!n)return;let v=Qf(t,f);Wc(t,"auto");let h=bs(t,"position","static"),y=bs(t,"transform","none"),b=bs(t,"scale","1"),R=Qf(n,{[ps]:"max-content",[ds]:"max-content"});function w(){h(),y(),R(),b()}if(g?.(),u.current===null){hs(n,"max-content");let P=Uc(t);return u.current=P,hs(n,P),w(),m?.(null,P),v}hs(n,"max-content");let C=u.current,x=Uc(t);u.current=x,Wc(t,C),w(),m?.(C,x),hs(n,x);let S=new AbortController;return p.request(()=>{Wc(t,x),c(()=>{t.style.setProperty(xr,"auto"),t.style.setProperty(Rr,"auto")},S.signal)}),()=>{S.abort(),p.cancel(),v()}},[o,t,n,c,p,r,g,m,f])}function ux(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Se:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function bs(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function Qf(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(bs(e,o,r));return n.length?()=>{n.forEach(o=>o())}:et}function Wc(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(xr,n),e.style.setProperty(Rr,o)}function hs(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(Mf,n),e.style.setProperty(Lf,o)}var tm=d(E(),1);var nm=d(k(),1),vs=function(t){let{direction:n="ltr"}=t,o=tm.useMemo(()=>({direction:n}),[n]);return(0,nm.jsx)(Vc.Provider,{value:o,children:t.children})};var om={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,l=le(r),c=l.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:To};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&l?.visualViewport)g={width:l.visualViewport.width,height:l.visualViewport.height};else if(u===l){let b=ie(r);g={width:b.documentElement.clientWidth,height:b.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let m=Ye(a),f=t,v=n;m==="left"&&(f=g.width-(t+o.width)),m==="top"&&(v=g.height-(n+o.height));let h=m==="left"?"right":To.sideX,y=m==="top"?"bottom":To.sideY;return{x:f,y:v,data:{sideX:h,sideY:y}}}};var rm="data-activation-direction";var ko=d(k(),1),ws={activationDirection:e=>e?{[rm]:e}:null};function xs(e){let{store:t,side:n,children:o}=e,r=Po(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),l=t.useState("payload"),c=t.useState("mounted"),p=t.useState("popupElement"),u=t.useState("positionerElement"),g=Jf(a?i:null),m=mx(s,l),f=Ke.useRef(null),[v,h]=Ke.useState(null),[y,b]=Ke.useState(null),R=Ke.useRef(null),w=Ke.useRef(null),C=mn(R,!0),x=Vt(),S=Ke.useRef(null),[P,N]=Ke.useState(null),[O,j]=Ke.useState(!1);A(()=>(t.set("adaptiveOrigin",om),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let Z=U(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),B=U(L=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),L&&N(L)}),_=U(()=>{S.current?.abort();let L=new AbortController;S.current=L,C(()=>{h(null),N(null),f.current=null},L.signal)}),T=Ke.useRef(null);A(()=>{(!a||!c)&&(T.current=null)},[a,c]),A(()=>{if(a&&i&&g&&i!==g&&T.current!==i&&f.current){h(f.current),j(!0);let L=fx(g,i);b(L),T.current=i}},[a,i,g]),A(()=>{v!=null&&(S.current?.abort(),j(!0),x.request(()=>{sm.flushSync(()=>{j(!1)}),_()}))},[m,v,_,x]),A(()=>{let L=R.current;if(!L)return;let ne=ie(L).createElement("div");for(let q of Array.from(L.childNodes))ne.appendChild(q.cloneNode(!0));f.current=ne});let I=v!=null,z;I?z=(0,ko.jsxs)(Ke.Fragment,{children:[(0,ko.jsx)("div",{"data-previous":!0,inert:Eo(!0),ref:w,style:{...P?{[xr]:`${P.width}px`,[Rr]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,ko.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":O?"":void 0,children:o},m)]}):z=(0,ko.jsx)("div",{"data-current":!0,ref:R,children:o},m),A(()=>{let L=w.current;!L||!v||L.replaceChildren(...Array.from(v.childNodes))},[v]),em({popupElement:p,positionerElement:u,mounted:c,content:l,onMeasureLayout:Z,onMeasureLayoutComplete:B,side:n,direction:r});let D={activationDirection:dx(y),transitioning:I};return{children:z,state:D}}function dx(e){if(e)return`${im(e.horizontal,5,"right","left")} ${im(e.vertical,5,"down","up")}`}function im(e,t,n,o){return e>t?n:e<-t?o:""}function fx(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function mx(e,t){let[n,o]=Ke.useState(0),r=Ke.useRef(e),i=Ke.useRef(t),s=Ke.useRef(!1);return A(()=>{let a=r.current,l=i.current,c=e!==a,p=t!==l;c?(o(u=>u+1),s.current=!p):s.current&&p&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Ze={};it(Ze,{Backdrop:()=>rf,Close:()=>af,Description:()=>lf,Handle:()=>wr,Popup:()=>hf,Portal:()=>wf,Root:()=>am,Title:()=>Rf,Trigger:()=>Ef,Viewport:()=>Tf,createHandle:()=>_f});var am=Gn(function(t){return nf("dialog",t)});var Ie={};it(Ie,{Arrow:()=>Pm,Backdrop:()=>_m,Close:()=>Dm,Description:()=>Am,Handle:()=>Tr,Popup:()=>Cm,Portal:()=>ym,Positioner:()=>wm,Root:()=>mm,Title:()=>Om,Trigger:()=>gm,Viewport:()=>Lm,createHandle:()=>Fm});var Cr=d(E(),1);var Rs=d(E(),1),$c=Rs.createContext(void 0);function Oe(e){let t=Rs.useContext($c);if(t===void 0&&!e)throw new Error(ye(47));return t}var Sr=d(E(),1),cm=d(Bt(),1);var lm={...nn,disabled:e=>e.disabled,instantType:e=>e.instantType==="trigger-change"&&!nn.open(e)?void 0:e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,isPressOpenedByTrigger:(e,t)=>e.openChangeReason===M.triggerPress&&nn.isOpenedByTrigger(e,t),isTouchPressOpen:(e,t)=>t&&e.openMethod==="touch"&&e.openChangeReason===M.triggerPress,hasTriggerFocusGuards:(e,t)=>nn.isOpenedByTrigger(e,t)&&!e.focusManagerModal,modal:e=>e.modal,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Ss=class extends xt{constructor(t,n,o){let r=new Mt;super(pm(t,r,n,o),dm(r),lm)}setOpen=(t,n)=>{let o=n.reason===M.triggerHover,r=n.reason===M.triggerPress&&n.event.detail===0,i=!t&&(n.reason===M.escapeKey||n.reason==null),s=hc(n),a=this.select("activeTriggerId");if(!t&&n.reason===M.closePress&&n.trigger==null&&a!=null&&(n.trigger=this.context.triggerElements.getById(a)??this.select("activeTriggerElement")??void 0),this.context.onOpenChange?.(t,n),n.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let p=pr(this.state,t,n.trigger,s());p.openChangeReason=n.reason,this.update(p)};o?(this.context.stickIfOpen=!0,this.context.stickIfOpenTimeout.start(500,()=>{this.context.stickIfOpen=!1}),cm.flushSync(l)):l();let c;r?c="click":i?c="dismiss":n.reason===M.focusOut&&(c="focus"),this.set("instantType",c)}};function um(){let e=new Mt,t=new Tn(Object.freeze(pm(void 0,e)),Object.freeze(dm(e)),lm);return Object.assign(t,{setOpen:et})}function pm(e,t,n,o=!1){let r={...wo(t,n,o),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return r.open&&e?.mounted===void 0&&(r.mounted=!0),r}function dm(e){return{popupRef:Sr.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:Sr.createRef(),beforeTriggerFocusGuardRef:Sr.createRef(),beforeContentFocusGuardRef:Sr.createRef(),stickIfOpenTimeout:new ze,stickIfOpen:!0,triggerElements:e}}var _n=d(k(),1),fm=Gn(function({props:t}){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,modal:a=!1,handle:l,triggerId:c,defaultTriggerId:p=null}=t,u=gx(l,{modal:a,open:r,openProp:o,activeTriggerId:p,triggerIdProp:c});u.useControlledProp("openProp",o),u.useControlledProp("triggerIdProp",c);let g=u.useState("open"),m=u.useState("mounted"),f=u.useState("payload");u.useContextCallback("onOpenChange",i),u.useContextCallback("onOpenChangeComplete",s),Vi(u,g),go(u);let{forceUnmount:v}=ho(g,u,()=>{u.context.stickIfOpen=!0,u.set("openChangeReason",null)});u.useSyncedValues({modal:a}),Cr.useEffect(()=>{g||u.context.stickIfOpenTimeout.clear()},[u,g]),Cr.useImperativeHandle(t.actionsRef,()=>({unmount:v,close:()=>u.setOpen(!1,X(M.imperativeAction))}),[v,u]);let h=g||m||l!=null;return(0,_n.jsxs)($c.Provider,{value:u,children:[l&&(0,_n.jsx)(fo,{handle:l,store:u}),h&&(0,_n.jsx)(hx,{store:u,modal:a}),typeof n=="function"?n({payload:f}):n]})});function mm(e){return Oe(!0)?(0,_n.jsx)(fm,{props:e}):(0,_n.jsx)(pc,{children:(0,_n.jsx)(fm,{props:e})})}function gx(e,t){let n=po((o,r)=>new Ss(t,o,r));return Cr.useEffect(()=>n.context.stickIfOpenTimeout.disposeEffect(),[n]),n}function hx({store:e,modal:t}){let n=e.useState("floatingRootContext"),o=zn(n,{outsidePressEvent:{mouse:t==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}}),r=o.reference,i=o.floating;return bo(e,{activeTriggerProps:r,inactiveTriggerProps:r,popupProps:i}),null}var Er=d(E(),1);var Oo=d(k(),1),gm=vo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,handle:l,payload:c,openOnHover:p=!1,delay:u=300,closeDelay:g=0,id:m,...f}=t,v=Oe(!0),y=xo(l)??v;if(!y)throw new Error(ye(74));let b=st(m),R=y.useState("isTriggerActive",b),w=y.useState("floatingRootContext"),C=y.useState("isOpenedByTrigger",b),x=y.useState("triggerPopupId",b),S=Er.useRef(null),{registerTrigger:P,isMountedByThisTrigger:N}=mo(b,S,y,{payload:c,disabled:s,openOnHover:p,closeDelay:g}),O=y.useState("isPressOpenedByTrigger",b),j=y.useState("isTouchPressOpen",p),Z=y.useState("hasTriggerFocusGuards",b),B=mr(w,{enabled:!s&&p&&!j,mouseOnly:!0,move:!1,handleClose:gr(),restMs:u,delay:{close:g},triggerElementRef:S,isActiveTrigger:R,isClosing:()=>y.select("transitionStatus")==="ending"}),_=U(()=>y.context.stickIfOpen),T=ur(w,{stickIfOpen:_}),I=ls(()=>y.select("open"),$=>{y.set("openMethod",$)}),z=y.useState("triggerProps",N),{getButtonProps:D,buttonRef:L}=At({disabled:s,native:a}),ne={open($){return O?vp.open($):co.open($)}},{handlePreFocusGuardFocus:q,handleFocusTargetFocus:me}=Kf(y,S),H=te("button",t,{state:{disabled:s,open:C},ref:[L,n,P,S],props:[T.reference,B,z,I,{[lo]:"",id:b,"aria-haspopup":"dialog","aria-expanded":C,"aria-controls":x},f,D],stateAttributesMapping:ne}),Q=(0,Oo.jsx)(Er.Fragment,{children:H},b);return Z?(0,Oo.jsxs)(Er.Fragment,{children:[(0,Oo.jsx)(en,{ref:y.context.beforeTriggerFocusGuardRef,onFocus:q}),Q,(0,Oo.jsx)(en,{ref:y.context.triggerFocusTargetRef,onFocus:me})]}):Q});var bm=d(E(),1);var Cs=d(E(),1),zc=Cs.createContext(void 0);function hm(){let e=Cs.useContext(zc);if(e===void 0)throw new Error(ye(45));return e}var Gc=d(k(),1),ym=bm.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Oe().useState("mounted")||o?(0,Gc.jsx)(zc.Provider,{value:o,children:(0,Gc.jsx)(sr,{ref:n,...r})}):null});var vm=d(E(),1);var Es=d(E(),1),Yc=Es.createContext(void 0);function No(){let e=Es.useContext(Yc);if(!e)throw new Error(ye(46));return e}var Pr=d(k(),1),wm=vm.forwardRef(function(t,n){let{render:o,className:r,style:i,anchor:s,positionMethod:a,side:l,align:c,sideOffset:p,alignOffset:u,collisionBoundary:g="clipping-ancestors",collisionPadding:m,arrowPadding:f,sticky:v,disableAnchorTracking:h=!1,collisionAvoidance:y=Di,...b}=t,R=Oe(),w=hm(),C=lc(),x=R.useState("floatingRootContext"),S=R.useState("mounted"),P=R.useState("open"),N=R.useState("openChangeReason"),O=R.useState("activeTriggerElement"),j=R.useState("modal"),Z=R.useState("openMethod"),B=R.useState("positionerElement"),_=R.useState("instantType"),T=R.useState("transitionStatus"),I=R.useState("adaptiveOrigin"),z=fs({anchor:s,floatingRootContext:x,positionMethod:a,mounted:S,side:l,sideOffset:p,align:c,alignOffset:u,arrowPadding:f,collisionBoundary:g,collisionPadding:m,sticky:v,disableAnchorTracking:h,keepMounted:w,nodeId:C,collisionAvoidance:y,adaptiveOrigin:I}),D=x.useState("domReferenceElement");Yf({store:R,domReference:D,positionerElement:B,open:P});let L=j===!0&&N!==M.triggerHover;$f(P&&L,Z==="touch",B,O);let ne=R.useStateSetter("positionerElement"),q={open:P,side:z.side,align:z.align,anchorHidden:z.anchorHidden,instant:_},me=ms(t,q,{styles:z.positionerStyles,transitionStatus:T,props:b,refs:[n,ne],hidden:!S,inert:!P});return(0,Pr.jsxs)(Yc.Provider,{value:z,children:[S&&L&&(0,Pr.jsx)(cs,{inert:Eo(!P),cutout:O}),(0,Pr.jsx)(uc,{id:C,children:me})]})});var Sm=d(E(),1);var kn=d(E(),1);var qc=kn.createContext(void 0);function xm(){let[e,t]=kn.useState(0),n=U(()=>(t(r=>r+1),()=>{t(r=>Math.max(0,r-1))}));return{context:kn.useMemo(()=>({register:n}),[n]),hasClosePart:e>0}}function Rm(){let e=kn.useContext(qc);A(()=>e?.register(),[e])}var Kc=d(k(),1),Cm=Sm.forwardRef(function(t,n){let{render:o,className:r,style:i,initialFocus:s,finalFocus:a,...l}=t,c=Oe(),p=No(),u=Gf(!0)!=null,{context:g,hasClosePart:m}=xm(),f=c.useState("open"),v=c.useState("openMethod"),h=c.useState("instantType"),y=c.useState("transitionStatus"),b=c.useState("popupProps"),R=c.useState("titleElementId"),w=c.useState("descriptionElementId"),C=c.useState("modal"),x=c.useState("mounted"),S=c.useState("openChangeReason"),P=c.useState("activeTriggerElement"),N=c.useState("floatingRootContext"),O=N.useState("floatingId"),j=c.useState("disabled"),Z=c.useState("openOnHover"),B=c.useState("closeDelay");gn({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}}),fr(N,{enabled:Z&&!j,closeDelay:B});let _=s===void 0?Bi(c.context.popupRef):s,T=C!==!1&&m;c.useSyncedValue("focusManagerModal",T);let I=c.useStateSetter("popupElement"),z={open:f,side:p.side,align:p.align,instant:h,transitionStatus:y},D=te("div",t,{state:z,ref:[n,c.context.popupRef,I],props:[b,{id:O,role:"dialog",...uo,"aria-labelledby":R,"aria-describedby":w,onKeyDown(L){u&&ss.has(L.key)&&L.stopPropagation()}},_o(y),l],stateAttributesMapping:vn});return(0,Kc.jsx)(cr,{context:N,openInteractionType:v,modal:T,disabled:!x||S===M.triggerHover,initialFocus:_,returnFocus:a,restoreFocus:"popup",getInsideElements:()=>[c.context.beforeTriggerFocusGuardRef.current],previousFocusableElement:ae(P)?P:void 0,nextFocusableElement:c.context.triggerFocusTargetRef,beforeContentFocusGuardRef:c.context.beforeContentFocusGuardRef,children:(0,Kc.jsx)(qc.Provider,{value:g,children:D})})});var Em=d(E(),1);var Pm=Em.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=Oe().useState("open"),{arrowRef:c,side:p,align:u,arrowUncentered:g,arrowStyles:m}=No();return te("div",t,{state:{open:l,side:p,align:u,uncentered:g},ref:[n,c],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Qt})});var Tm=d(E(),1);var _m=Tm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=a.useState("open"),c=a.useState("mounted"),p=a.useState("transitionStatus"),u=a.useState("openChangeReason");return te("div",t,{state:{open:l,transitionStatus:p},ref:n,props:[{role:"presentation",hidden:!c,style:{pointerEvents:u===M.triggerHover?"none":void 0,userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:vn})});var km=d(E(),1);var Om=km.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("titleElementId",l),te("h2",t,{ref:n,props:[{id:l},s]})});var Nm=d(E(),1);var Am=Nm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("descriptionElementId",l),te("p",t,{ref:n,props:[{id:l},s]})});var Im=d(E(),1);var Dm=Im.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,{buttonRef:c,getButtonProps:p}=At({disabled:s,focusableWhenDisabled:!1,native:a}),u=Oe();return Rm(),te("button",t,{ref:[n,c],props:[{onClick(m){u.setOpen(!1,X(M.closePress,m.nativeEvent))}},l,p]})});var Mm=d(E(),1);var Lm=Mm.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=Oe(),{side:c}=No(),p=l.useState("instantType"),{children:u,state:g}=xs({store:l,side:c,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:p};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:ws})});var Tr=class extends En{constructor(){super(um(),"Popover")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Fm(){return new Tr}var Ps=d(E(),1),Bm=d(Bt(),1);var Vm=d(k(),1),Hm=Ps.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...l}=t,{node:c,subtree:p}=Mi({container:r,ref:n,componentProps:t,elementProps:l});return!p&&!c?null:(0,Vm.jsxs)(Ps.Fragment,{children:[p,c&&Bm.createPortal(o,c)]})});var Ct={};it(Ct,{Arrow:()=>ig,Handle:()=>kr,Popup:()=>og,Portal:()=>Qm,Positioner:()=>tg,Provider:()=>ag,Root:()=>Gm,Trigger:()=>Xm,Viewport:()=>lg,createHandle:()=>ug});var Ao=d(E(),1);var Ts=d(E(),1),Xc=Ts.createContext(void 0);function St(e){let t=Ts.useContext(Xc);if(t===void 0&&!e)throw new Error(ye(72));return t}var jm=d(E(),1);var Um={...nn,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},_s=class extends xt{constructor(t,n,o){let r=new Mt;super($m(t,r,n,o),zm(r),Um)}setOpen=(t,n)=>{sd(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,X(M.triggerPress,t))}};function Wm(){let e=new Mt,t=new Tn(Object.freeze($m(void 0,e)),Object.freeze(zm(e)),Um);return Object.assign(t,{setOpen:et,cancelPendingOpen:et})}function $m(e,t,n,o=!1){return{...wo(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function zm(e){return{popupRef:jm.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var _r=d(k(),1),Gm=Gn(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:l,onOpenChangeComplete:c,handle:p,triggerId:u,defaultTriggerId:g=null,children:m}=t,f=po((j,Z)=>new _s({open:o,openProp:r,activeTriggerId:g,triggerIdProp:u},j,Z));f.useControlledProp("openProp",r),f.useControlledProp("triggerIdProp",u),f.useContextCallback("onOpenChange",l),f.useContextCallback("onOpenChangeComplete",c);let v=f.useState("open"),h=!n&&v,y=f.useState("activeTriggerId"),b=f.useState("mounted"),R=f.useState("payload");f.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),go(f,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:C}=ho(h,f),x=f.useState("isInstantPhase"),S=f.useState("instantType"),P=f.useState("lastOpenChangeReason"),N=Ao.useRef(null);A(()=>{v&&n&&f.setOpen(!1,X(M.disabled))},[v,n,f]),A(()=>{C==="ending"&&P===M.none||C!=="ending"&&x?(S!=="delay"&&(N.current=S),f.set("instantType","delay")):N.current!==null&&(f.set("instantType",N.current),N.current=null)},[C,x,P,S,f]),A(()=>{h&&y==null&&f.set("payload",void 0)},[f,y,h]),Ao.useImperativeHandle(a,()=>({unmount:w,close:()=>f.setOpen(!1,X(M.imperativeAction))}),[w,f]);let O=h||b||!n&&s!=="none";return(0,_r.jsxs)(Xc.Provider,{value:f,children:[p&&(0,_r.jsx)(fo,{handle:p,store:f}),O&&(0,_r.jsx)(bx,{store:f,disabled:n,trackCursorAxis:s}),typeof m=="function"?m({payload:R}):m]})});function bx({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=zn(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=fc(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Ao.useMemo(()=>tt(i.reference,r.reference),[i.reference,r.reference]);return bo(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Se}),null}var Os=d(E(),1);var ks=d(E(),1),Jc=ks.createContext(void 0);function Ym(){return ks.useContext(Jc)}var qm="data-base-ui-tooltip-trigger";function Km(e){let t=Ce(e);return re(t)?t:null}var Xm=vo(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:l,delay:c,closeOnClick:p=!0,closeDelay:u,id:g,...m}=t,f=St(!0),h=xo(s)??f;if(!h)throw new Error(ye(82));let y=st(g),b=h.useState("isTriggerActive",y),R=h.useState("isOpenedByTrigger",y),w=h.useState("floatingRootContext"),C=Os.useRef(null),x=u??0,{registerTrigger:S,isMountedByThisTrigger:P}=mo(y,C,h,{payload:a,closeOnClick:p,closeDelay:x}),N=Ym(),{activeIdRef:O,delayRef:j,isInstantPhase:Z,hasProvider:B}=Xa(w,{open:R}),_=So(w);h.useSyncedValue("isInstantPhase",Z);let T=h.useState("disabled"),I=l??T,z=Fe(I),D=h.useState("trackCursorAxis"),L=h.useState("disableHoverablePopup"),ne=Os.useRef(!1),q=Ge(),me=Os.useRef(void 0);function Re(){return B&&O.current!=null?0:c??N??600}function H(se){let Te=C.current;if(!Te||!se)return!1;let Y=Zt(se,`[${qm}]`);return Y!==null&&Y!==Te&&W(Te,Y)}function Q(se){let Te=H(se);return ne.current=Te,Te&&(_.openChangeTimeout.clear(),_.restTimeout.clear(),_.restTimeoutPending=!1,q.clear()),Te}let $=mr(w,{enabled:!I,mouseOnly:!0,move:!1,handleClose:!L&&D!=="both"?gr():null,restMs:Re,delay(){return u==null&&B?{close:It(j.current,"close")}:{close:x}},triggerElementRef:C,isActiveTrigger:b,isClosing:()=>h.select("transitionStatus")==="ending",shouldOpen(){return!ne.current}}),J=Sc(w,{enabled:!I}).reference,we=se=>{let Te=ne.current,Y=Km(se),ce=Q(Y),ue=C.current,De=ue&&Y&&W(ue,Y);if(ce&&h.select("open")&&h.select("lastOpenChangeReason")===M.triggerHover){h.setOpen(!1,X(M.triggerHover,se));return}if(Te&&!ce&&De&&!z.current&&!h.select("open")&&ue&&ft(me.current)){let He=()=>{!ne.current&&!z.current&&!h.select("open")&&h.setOpen(!0,X(M.triggerHover,se,ue))},K=Re();K===0?(q.clear(),He()):q.start(K,He)}},G=h.useState("appliedTriggerProps",P||D!=="none");return te("button",t,{state:{open:R},ref:[n,S,C],props:[$,J,G,{onMouseOver(se){we(se.nativeEvent)},onFocus(se){H(Km(se.nativeEvent))&&se.preventBaseUIHandler()},onMouseLeave(){ne.current=!1,q.clear(),me.current=void 0},onPointerEnter(se){me.current=se.pointerType},onPointerDown(se){me.current=se.pointerType,h.set("closeOnClick",p),p&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},onClick(se){p&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},id:y,[Jo]:I?"":void 0,[qm]:I?void 0:""},m],stateAttributesMapping:co})});var Zm=d(E(),1);var Ns=d(E(),1),Zc=Ns.createContext(void 0);function Jm(){let e=Ns.useContext(Zc);if(e===void 0)throw new Error(ye(70));return e}var Qc=d(k(),1),Qm=Zm.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return St().useState("mounted")||o?(0,Qc.jsx)(Zc.Provider,{value:o,children:(0,Qc.jsx)(Hm,{ref:n,...r})}):null});var Is=d(E(),1);var As=d(E(),1),el=As.createContext(void 0);function Io(){let e=As.useContext(el);if(e===void 0)throw new Error(ye(71));return e}var eg=d(k(),1),tg=Is.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:l="center",sideOffset:c=0,alignOffset:p=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:m=5,sticky:f=!1,disableAnchorTracking:v=!1,collisionAvoidance:h=Di,style:y,...b}=t,R=St(),w=Jm(),C=R.useState("open"),x=R.useState("mounted"),S=R.useState("trackCursorAxis"),P=R.useState("disableHoverablePopup"),N=R.useState("floatingRootContext"),O=R.useState("instantType"),j=R.useState("transitionStatus"),Z=R.useState("adaptiveOrigin"),B=fs({anchor:i,positionMethod:s,floatingRootContext:N,mounted:x,side:a,sideOffset:c,align:l,alignOffset:p,collisionBoundary:u,collisionPadding:g,sticky:f,arrowPadding:m,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:h,adaptiveOrigin:Z}),_=Is.useMemo(()=>({open:C,side:B.side,align:B.align,anchorHidden:B.anchorHidden,instant:S!=="none"?"tracking-cursor":O}),[C,B.side,B.align,B.anchorHidden,S,O]),T=ms(t,_,{styles:B.positionerStyles,transitionStatus:j,props:b,refs:[n,R.useStateSetter("positionerElement")],hidden:!x,inert:!C||S==="both"||P});return(0,eg.jsx)(el.Provider,{value:B,children:T})});var ng=d(E(),1);var og=ng.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{side:l,align:c}=Io(),p=a.useState("open"),u=a.useState("instantType"),g=a.useState("transitionStatus"),m=a.useState("popupProps"),f=a.useState("floatingRootContext"),v=a.useState("disabled"),h=a.useState("closeDelay");gn({open:p,ref:a.context.popupRef,onComplete(){p&&a.context.onOpenChangeComplete?.(!0)}}),fr(f,{enabled:!v,closeDelay:h});let y=a.useStateSetter("popupElement");return te("div",t,{state:{open:p,side:l,align:c,instant:u,transitionStatus:g},ref:[n,a.context.popupRef,y],props:[uo,m,_o(g),s],stateAttributesMapping:vn})});var rg=d(E(),1);var ig=rg.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{arrowRef:l,side:c,align:p,arrowUncentered:u,arrowStyles:g}=Io(),m=a.useState("open"),f=a.useState("instantType");return te("div",t,{state:{open:m,side:c,align:p,uncentered:u,instant:f},ref:[n,l],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Qt})});var sg=d(E(),1);var tl=d(k(),1),ag=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=sg.useMemo(()=>({open:n,close:o}),[n,o]);return(0,tl.jsx)(Jc.Provider,{value:n,children:(0,tl.jsx)(Ka,{delay:i,timeoutMs:r,children:t.children})})};var cg=d(E(),1);var lg=cg.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=St(),c=Io(),p=l.useState("instantType"),{children:u,state:g}=xs({store:l,side:c.side,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:p};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:ws})});var kr=class extends En{constructor(){super(Wm(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function ug(){return new kr}function On(e){return te(e.defaultTagName??"div",e,e)}var Ls=d(de(),1),bg=d(on(),1);import{speak as Tx}from"@wordpress/a11y";var mg=d(de(),1);var nl="data-wp-hash";function ol(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vx(document)),e.__wpStyleRuntime}function yx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nl}]`))if(n.getAttribute(nl)===t)return!0;return!1}function fg(e,t,n){if(!e.head)return;let o=ol(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vx(e){let t=ol();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)fg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wx(e,t){let n=ol();n.styles.set(e,t);for(let o of n.documents.keys())fg(o,e,t)}typeof process>"u",wx("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var rl={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var il=d(k(),1),sl=(0,mg.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,il.jsx)("svg",{className:ge(rl.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,il.jsx)("path",{className:rl.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var al="data-wp-hash";function cl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rx(document)),e.__wpStyleRuntime}function xx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${al}]`))if(n.getAttribute(al)===t)return!0;return!1}function gg(e,t,n){if(!e.head)return;let o=cl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(al,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rx(e){let t=cl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)gg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Sx(e,t){let n=cl();n.styles.set(e,t);for(let o of n.documents.keys())gg(o,e,t)}typeof process>"u",Sx("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var lt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var ll="data-wp-hash";function ul(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ex(document)),e.__wpStyleRuntime}function Cx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ll}]`))if(n.getAttribute(ll)===t)return!0;return!1}function hg(e,t,n){if(!e.head)return;let o=ul(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Cx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ll,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ex(e){let t=ul();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)hg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Px(e,t){let n=ul();n.styles.set(e,t);for(let o of n.documents.keys())hg(o,e,t)}typeof process>"u",Px("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Ms={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Fs=d(k(),1),yg=(0,Ls.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:l=(0,bg.__)("Loading"),children:c,...p},u){let g=ge(Mn.button,hn["box-sizing"],Ms["outset-ring--focus-except-active"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],a&&lt["is-loading"],r);return(0,Ls.useEffect)(()=>{a&&l&&Tx(l)},[a,l]),(0,Fs.jsxs)(Hc,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??a,...p,children:[c,a&&n!=="unstyled"&&(0,Fs.jsx)(sl,{className:lt.spinner})]})});var Sg=d(de(),1);var wg=d(de(),1),xg=d(Lt(),1),Rg=d(k(),1),Yt=(0,wg.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,Rg.jsx)(xg.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})});var Cg=d(k(),1),Or=(0,Sg.forwardRef)(function({className:t,icon:n,...o},r){return(0,Cg.jsx)(Yt,{ref:r,icon:n,className:ge(lt.icon,t),size:24,...o})});Or.displayName="Button.Icon";var Nn=Object.assign(yg,{Icon:Or});var Bs=d(Lt(),1),pl=d(k(),1),dl=(0,pl.jsx)(Bs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pl.jsx)(Bs.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})});var Vs=d(Lt(),1),fl=d(k(),1),ml=(0,fl.jsx)(Vs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fl.jsx)(Vs.Path,{d:"M10 6.5L15 12L10 17.5"})});var Hs=d(Lt(),1),gl=d(k(),1),hl=(0,gl.jsx)(Hs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gl.jsx)(Hs.Path,{d:"M5 19L19 5M19 19L5 5"})});var js=d(Lt(),1),bl=d(k(),1),yl=(0,bl.jsx)(js.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bl.jsx)(js.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})});var rn=d(Lt(),1),sn=d(k(),1),vl=(0,sn.jsxs)(rn.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sn.jsx)(rn.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,sn.jsx)(rn.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,sn.jsx)(rn.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]});var Nr=d(Lt(),1),Ar=d(k(),1),wl=(0,Ar.jsxs)(Nr.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ar.jsx)(Nr.Path,{d:"M5 19.25H12"}),(0,Ar.jsx)(Nr.Path,{d:"M10 15L7.5 15.5L8 13L16 5L18 7L10 15Z",fill:"currentColor"})]});var Us=d(Lt(),1),xl=d(k(),1),Ws=(0,xl.jsx)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xl.jsx)(Us.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})});var $s=d(Lt(),1),Rl=d(k(),1),Sl=(0,Rl.jsx)($s.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Rl.jsx)($s.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var zs=d(Lt(),1),Cl=d(k(),1),El=(0,Cl.jsx)(zs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Cl.jsx)(zs.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})});var Ir=d(de(),1),Ys=d(on(),1);var Tg=d(de(),1);var Pl="data-wp-hash";function Tl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kx(document)),e.__wpStyleRuntime}function _x(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Pl}]`))if(n.getAttribute(Pl)===t)return!0;return!1}function Eg(e,t,n){if(!e.head)return;let o=Tl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_x(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Pl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kx(e){let t=Tl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Eg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ox(e,t){let n=Tl();n.styles.set(e,t);for(let o of n.documents.keys())Eg(o,e,t)}typeof process>"u",Ox("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var Pg={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var _l=(0,Tg.forwardRef)(function({render:t,...n},o){return On({render:t,ref:o,props:tt({className:Pg["visually-hidden"]},n,{"data-visually-hidden":""})})});var Gs=d(k(),1);function _g({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Ir.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var kg=(0,Ir.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Gs.jsx)(_l,{id:t,"aria-hidden":"true",render:(0,Gs.jsx)("span",{ref:o}),children:(0,Ys.sprintf)((0,Ys.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),Og=(0,Ir.forwardRef)(function({className:t,shortcut:n},o){return(0,Gs.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var Ag=d(de(),1);var kl="data-wp-hash";function Ol(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ax(document)),e.__wpStyleRuntime}function Nx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${kl}]`))if(n.getAttribute(kl)===t)return!0;return!1}function Ng(e,t,n){if(!e.head)return;let o=Ol(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(kl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ax(e){let t=Ol();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ng(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ix(e,t){let n=Ol();n.styles.set(e,t);for(let o of n.documents.keys())Ng(o,e,t)}typeof process>"u",Ix("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Nl={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var Dr=(0,Ag.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return On({render:n,defaultTagName:"span",ref:i,props:tt(r,{className:ge(Nl.text,Mn.heading,Mn.p,Nl[t],o)})})});var Ig=d(de(),1);function Do(e,t,n){return(0,Ig.cloneElement)(e??t,{children:n})}var Al="data-wp-hash";function Il(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mx(document)),e.__wpStyleRuntime}function Dx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Al}]`))if(n.getAttribute(Al)===t)return!0;return!1}function Dg(e,t,n){if(!e.head)return;let o=Il(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Dx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Al,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mx(e){let t=Il();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Dg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Lx(e,t){let n=Il();n.styles.set(e,t);for(let o of n.documents.keys())Dg(o,e,t)}typeof process>"u",Lx("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var Dl={slot:"_9e7887c25dedb459__slot"};var Mg="data-wp-compat-overlay-slot";function Fx(){return typeof document>"u"?null:document}function Bx(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var qt=null;function Ml(e){return e.setAttribute("aria-hidden","false"),e}function Vx(e){let t=e.createElement("div");return t.setAttribute(Mg,""),Dl.slot&&t.classList.add(Dl.slot),e.body.appendChild(t),t}function qs(){if(typeof window>"u"||!Bx()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Fx();if(!e||!e.body)return;if(qt&&qt.ownerDocument===e&&qt.isConnected)return Ml(qt);let t=e.querySelector(`[${Mg}]`);return t instanceof HTMLDivElement?(qt=Ml(t),qt):(qt?.isConnected&&qt.remove(),qt=Ml(Vx(e)),qt)}var Lg=d(on(),1),Fg=d(k(),1);function Ks({children:e}){return(0,Fg.jsx)(vs,{direction:(0,Lg.isRTL)()?"rtl":"ltr",children:e})}var Mo=d(de(),1);function Bg({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,Mo.useRef)(null),i=e??r,[s,a]=(0,Mo.useState)(t??!1),l=o??s;return(0,Mo.useEffect)(()=>{if(!l)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[l,i]),{actionsRef:i,onOpenChange(c,p){n?.(c,p),p.isCanceled||a(c)}}}var Gg=d(de(),1);var Vg=d(de(),1);var Hg=d(k(),1),jg=(0,Vg.forwardRef)(function({container:t,...n},o){return(0,Hg.jsx)(Ct.Portal,{container:t===void 0?qs():t,...n,ref:o})});var Wg=d(de(),1);var Ll="data-wp-hash";function Fl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jx(document)),e.__wpStyleRuntime}function Hx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ll}]`))if(n.getAttribute(Ll)===t)return!0;return!1}function Ug(e,t,n){if(!e.head)return;let o=Fl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ll,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function jx(e){let t=Fl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ug(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ux(e,t){let n=Fl();n.styles.set(e,t);for(let o of n.documents.keys())Ug(o,e,t)}typeof process>"u",Ux("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var Xs={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var $g=d(k(),1),zg=(0,Wg.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,$g.jsx)(Ct.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ge(hn["box-sizing"],Xs.positioner,n)})});var Js=d(k(),1),Bl=(0,Gg.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Js.jsx)(Ct.Popup,{ref:s,className:ge(Xs.popup,r),...i,children:o}),l=Do(n,(0,Js.jsx)(zg,{}),a);return Do(t,(0,Js.jsx)(jg,{}),l)});var Yg=d(de(),1),qg=d(k(),1),Vl=(0,Yg.forwardRef)(function(t,n){return(0,qg.jsx)(Ct.Trigger,{ref:n,...t})});var Hl=d(k(),1);function jl(e){return(0,Hl.jsx)(Ks,{children:(0,Hl.jsx)(Ct.Root,{...e})})}var Xg=d(de(),1),Jg=d(on(),1);var Ul="data-wp-hash";function Wl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zx(document)),e.__wpStyleRuntime}function $x(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ul}]`))if(n.getAttribute(Ul)===t)return!0;return!1}function Kg(e,t,n){if(!e.head)return;let o=Wl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($x(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ul,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function zx(e){let t=Wl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Kg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gx(e,t){let n=Wl();n.styles.set(e,t);for(let o of n.documents.keys())Kg(o,e,t)}typeof process>"u",Gx("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var Kn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Xn=d(k(),1),Mr=(0,Xg.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...l},c){let p=r||/^_blank$/i.test(i??"");return On({render:s,defaultTagName:"a",ref:c,props:tt(l,{className:ge(Mn.a,hn["box-sizing"],Ms["outset-ring--focus-except-active"],n!=="unstyled"&&Kn.link,n!=="unstyled"&&p&&Kn["link-with-icon"],n!=="unstyled"&&Kn[`is-${o}`],n==="unstyled"&&Kn["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Xn.jsxs)(Xn.Fragment,{children:[p&&n!=="unstyled"?(0,Xn.jsx)("span",{className:Kn["link-contents"],children:t}):t,p&&(0,Xn.jsx)("span",{className:Kn["link-icon"],role:"img","aria-label":(0,Jg.__)("(opens in a new tab)")})]})})})});var ah=d(de(),1);var Yx=["input:not([inert]):not([inert] *)","select:not([inert]):not([inert] *)","textarea:not([inert]):not([inert] *)","a[href]:not([inert]):not([inert] *)","area[href]:not([inert]):not([inert] *)","button:not([inert]):not([inert] *)","[tabindex]:not(slot):not([inert]):not([inert] *)","audio[controls]:not([inert]):not([inert] *)","video[controls]:not([inert]):not([inert] *)",'[contenteditable=""]:not([inert]):not([inert] *)','[contenteditable="true" i]:not([inert]):not([inert] *)','[contenteditable="plaintext-only" i]:not([inert]):not([inert] *)',"details>summary:first-of-type:not([inert]):not([inert] *)","details:not([inert]):not([inert] *)"],$l=Yx.join(","),eh=typeof Element>"u",Lr=eh?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,th=!eh&&Element.prototype.getRootNode?function(e){return e==null||e.getRootNode==null?void 0:e.getRootNode()}:function(e){return e?.ownerDocument},Zs=function(t,n){n===void 0&&(n=!0);var o=!!(t!=null&&t.hasAttribute!=null&&t.hasAttribute("inert")),r=o||n&&t&&(typeof t.closest=="function"?t.closest("[inert]"):Zs(t.parentNode));return r};var qx=function(t){var n,o=t==null||t.getAttribute==null||(n=t.getAttribute("contenteditable"))==null?void 0:n.toLowerCase();return o===""||o==="true"||o==="plaintext-only"},Kx=function(t,n,o){if(Zs(t))return[];var r=Array.prototype.slice.apply(t.querySelectorAll($l));return n&&Lr.call(t,$l)&&r.unshift(t),r=r.filter(o),r},zl=function(t,n,o){for(var r=[],i=Array.from(t);i.length;){var s=i.shift();if(!Zs(s,!1))if(s.tagName==="SLOT"){var a=s.assignedElements(),l=a.length?a:s.children,c=zl(l,!0,o);o.flatten?r.push.apply(r,c):r.push({scopeParent:s,candidates:c})}else{var p=Lr.call(s,$l);p&&o.filter(s)&&(n||!t.includes(s))&&r.push(s);var u=s.shadowRoot||typeof o.getShadowRoot=="function"&&o.getShadowRoot(s),g=!Zs(u,!1)&&(!o.shadowRootFilter||o.shadowRootFilter(s));if(u&&g){var m=zl(u===!0?s.children:u.children,!0,o);o.flatten?r.push.apply(r,m):r.push({scopeParent:s,candidates:m})}else i.unshift.apply(i,s.children)}}return r},nh=function(t){return!isNaN(parseInt(t.getAttribute("tabindex"),10))},oh=function(t){if(!t)throw new Error("No node provided");return t.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName)||qx(t))&&!nh(t)?0:t.tabIndex},Xx=function(t,n){var o=oh(t);return o<0&&n&&!nh(t)?0:o},Jx=function(t,n){return t.tabIndex===n.tabIndex?t.documentOrder-n.documentOrder:t.tabIndex-n.tabIndex},rh=function(t){return t.tagName==="INPUT"},Zx=function(t){return rh(t)&&t.type==="hidden"},Qx=function(t){var n=t.tagName==="DETAILS"&&Array.prototype.slice.apply(t.children).some(function(o){return o.tagName==="SUMMARY"});return n},eR=function(t,n){for(var o=0;o<t.length;o++)if(t[o].checked&&t[o].form===n)return t[o]},tR=function(t){if(!t.name)return!0;var n=t.form||th(t),o=function(a){return n.querySelectorAll('input[type="radio"][name="'+a+'"]')},r;if(typeof window<"u"&&typeof window.CSS<"u"&&typeof window.CSS.escape=="function")r=o(window.CSS.escape(t.name));else try{r=o(t.name)}catch(s){return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",s.message),!1}var i=eR(r,t.form);return!i||i===t},nR=function(t){return rh(t)&&t.type==="radio"},oR=function(t){return nR(t)&&!tR(t)},Zg=function(t){var n=t.getBoundingClientRect(),o=n.width,r=n.height;return o===0&&r===0},rR=function(t,n){var o=n.displayCheck,r=n.getShadowRoot;if(o==="full-native"&&"checkVisibility"in t){var i=t.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});return!i}var s=getComputedStyle(t),a=s.visibility;if(a==="hidden"||a==="collapse")return!0;var l=Lr.call(t,"details>summary:first-of-type"),c=l?t.parentElement:t;if(Lr.call(c,"details:not([open]) *"))return!0;if(!o||o==="full"||o==="full-native"||o==="legacy-full"){if(typeof r=="function"){for(var p=t;t;){var u=t.parentElement,g=th(t);if(u&&!u.shadowRoot&&r(u)===!0)return Zg(t);t.assignedSlot?t=t.assignedSlot:!u&&g!==t.ownerDocument?t=g.host:t=u}t=p}if(t.isConnected)return!t.getClientRects().length;if(o!=="legacy-full")return!0}else if(o==="non-zero-area")return Zg(t);return!1},iR=function(t){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))for(var n=t.parentElement;n;){if(n.tagName==="FIELDSET"&&n.disabled){for(var o=0;o<n.children.length;o++){var r=n.children.item(o);if(r.tagName==="LEGEND")return Lr.call(n,"fieldset[disabled] *")?!0:!r.contains(t)}return!0}n=n.parentElement}return!1},sR=function(t,n){return!(n.disabled||Zx(n)||rR(n,t)||Qx(n)||iR(n))},Qg=function(t,n){return!(oR(n)||oh(n)<0||!sR(t,n))},aR=function(t){var n=parseInt(t.getAttribute("tabindex"),10);return!!(isNaN(n)||n>=0)},ih=function(t){var n=[],o=[];return t.forEach(function(r,i){var s=!!r.scopeParent,a=s?r.scopeParent:r,l=Xx(a,s),c=s?ih(r.candidates):a;l===0?s?n.push.apply(n,c):n.push(a):o.push({documentOrder:i,tabIndex:l,item:r,isScope:s,content:c})}),o.sort(Jx).reduce(function(r,i){return i.isScope?r.push.apply(r,i.content):r.push(i.content),r},[]).concat(n)},sh=function(t,n){n=n||{};var o;return n.getShadowRoot?o=zl([t],n.includeContainer,{filter:Qg.bind(null,n),flatten:!1,getShadowRoot:n.getShadowRoot,shadowRootFilter:aR}):o=Kx(t,n.includeContainer,Qg.bind(null,n)),ih(o)};var cR=()=>({getShadowRoot:!0,displayCheck:typeof ResizeObserver=="function"&&ResizeObserver.toString().includes("[native code]")?"full":"none"});function ch({initialFocus:e,deprioritizedAttributes:t}){let n=(0,ah.useRef)(null),o=e;return(e===void 0||e===!0)&&(o=r=>{if(r==="touch")return n.current??!0;let i=n.current;if(!i)return!0;let s=sh(i,cR());for(let a of s)if(a instanceof HTMLElement&&!t.some(l=>a.hasAttribute(l)))return a;return!0}),{resolvedInitialFocus:o,popupRef:n}}var ph=d(de(),1);var Gl="data-wp-hash";function Yl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uR(document)),e.__wpStyleRuntime}function lR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Gl}]`))if(n.getAttribute(Gl)===t)return!0;return!1}function lh(e,t,n){if(!e.head)return;let o=Yl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(lR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Gl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function uR(e){let t=Yl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pR(e,t){let n=Yl();n.styles.set(e,t);for(let o of n.documents.keys())lh(o,e,t)}typeof process>"u",pR("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var uh={stack:"_8e8e79c1a2eec43b__stack"};var dR={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},ql=(0,ph.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},l){let c={gap:n&&dR[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return On({render:s,ref:l,props:tt(a,{style:c,className:uh.stack})})});var fh=d(de(),1);var Kl="data-wp-hash";function Xl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mR(document)),e.__wpStyleRuntime}function fR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Kl}]`))if(n.getAttribute(Kl)===t)return!0;return!1}function dh(e,t,n){if(!e.head)return;let o=Xl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Kl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mR(e){let t=Xl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)dh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gR(e,t){let n=Xl();n.styles.set(e,t);for(let o of n.documents.keys())dh(o,e,t)}typeof process>"u",gR("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var Jl={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var Et=d(k(),1),Fr=(0,fh.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:l,positioner:c,"aria-describedby":p,"aria-keyshortcuts":u,...g},m){let f=ge(Jl["icon-button"],n),{descriptionId:v,targetProps:h}=_g({"aria-describedby":p,"aria-keyshortcuts":u,shortcut:l});return(0,Et.jsxs)(jl,{children:[(0,Et.jsxs)(Vl,{ref:m,...h,disabled:r&&!i,render:(0,Et.jsx)(Nn,{...g,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:f,children:[(0,Et.jsx)(Yt,{icon:s,size:24,className:Jl.icon}),l&&v&&(0,Et.jsx)(kg,{descriptionId:v,shortcut:l})]}),(0,Et.jsxs)(Bl,{positioner:c,children:[t,l&&(0,Et.jsxs)(Et.Fragment,{children:[" ",(0,Et.jsx)(Og,{shortcut:l})]})]})]})});var Pt=d(de(),1);var mh=d(Ds(),1),Jn=d(de(),1);function gh(e){let t=(0,mh.useEvent)(e),n=(0,Jn.useRef)(null),o=(0,Jn.useRef)(!1),r=(0,Jn.useCallback)(()=>{o.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Jn.useEffect)(()=>(o.current=!1,()=>{o.current=!0,n.current&&clearTimeout(n.current)}),[]),r}var Br=d(k(),1),Zl=!1;function hh(e){let t=e.toLowerCase(),n=Zl?(0,Pt.createContext)(null):null;function o(){return(0,Pt.useContext)(n)}function r(){return null}let i=Zl?o:r;function s({children:l}){let c=(0,Pt.useRef)(null),p=gh(()=>{let m=c.current;if(!m)throw new Error(`${e}: Missing <${e}.Title>. For accessibility, every ${t} requires a title. If needed, the title can be visually hidden but must not be omitted.`);if(!m.textContent?.trim())throw new Error(`${e}: <${e}.Title> cannot be empty. Provide meaningful text content for the ${t} title.`)}),u=(0,Pt.useCallback)(m=>(c.current=m,p(),()=>{c.current=null,p()}),[p]),g=(0,Pt.useMemo)(()=>({registerTitle:u}),[u]);return(0,Pt.useEffect)(()=>{p()},[p]),(0,Br.jsx)(n.Provider,{value:g,children:l})}function a({children:l}){return(0,Br.jsx)(Br.Fragment,{children:l})}return{ValidationProvider:Zl?s:a,useValidationContext:i}}var vh=d(de(),1);var Ql="data-wp-hash";function eu(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bR(document)),e.__wpStyleRuntime}function hR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ql}]`))if(n.getAttribute(Ql)===t)return!0;return!1}function bh(e,t,n){if(!e.head)return;let o=eu(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ql,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function bR(e){let t=eu();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function yR(e,t){let n=eu();n.styles.set(e,t);for(let o of n.documents.keys())bh(o,e,t)}typeof process>"u",yR("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var yh={"button-link":"_536f317cc24e88ad__button-link"};var wh=d(k(),1),xh=(0,vh.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,wh.jsx)(Mr,{ref:a,variant:"unstyled",className:ge(yh["button-link"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],r),...s,children:i})});var Rh=d(de(),1);var Sh=d(k(),1),tu=(0,Rh.forwardRef)(function(t,n){return(0,Sh.jsx)(Or,{ref:n,...t})});tu.displayName="ButtonLink.Icon";var Ch=Object.assign(xh,{Icon:tu});var An={};it(An,{Arrow:()=>Th,Close:()=>Oh,Description:()=>Ah,Popup:()=>Uh,Portal:()=>Qs,Positioner:()=>ea,Root:()=>Wh,Title:()=>zh,Trigger:()=>qh});var Ph=d(de(),1);var nu="data-wp-hash";function ou(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wR(document)),e.__wpStyleRuntime}function vR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nu}]`))if(n.getAttribute(nu)===t)return!0;return!1}function Eh(e,t,n){if(!e.head)return;let o=ou(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nu,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wR(e){let t=ou();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Eh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xR(e,t){let n=ou();n.styles.set(e,t);for(let o of n.documents.keys())Eh(o,e,t)}typeof process>"u",xR("950e758cb9",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e4155d16f29928dc__positioner{z-index:var(--wp-ui-popover-z-index,initial)}._7f0b28be41ea9dd1__popup{outline:0}.b8a710bfb82d4754__surface{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-md,24px);padding:var(--wpds-dimension-padding-lg,16px)}._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface{border-color:transparent}@media (forced-colors:active){._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface,.b8a710bfb82d4754__surface{border-color:CanvasText}}._6fb568f408c7abc7__arrow{display:flex}._6fb568f408c7abc7__arrow[data-side=top]{bottom:-8px;rotate:180deg}._6fb568f408c7abc7__arrow[data-side=bottom]{rotate:0deg;top:-8px}._6fb568f408c7abc7__arrow[data-side=left]{inset-inline-end:-13px;rotate:90deg}._6fb568f408c7abc7__arrow[data-side=right]{inset-inline-start:-13px;rotate:-90deg}.d747e3a0a44a8431__arrow-fill{fill:var(--wpds-color-background-surface-neutral-strong,#fff)}.b4cee12aa2aa5054__arrow-stroke{fill:var(--wpds-color-stroke-surface-neutral,#dbdbdb)}.f2df5ec0a907d0c1__title{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);color:var(--wpds-color-foreground-content-neutral,#1e1e1e)}._9f7b25a5b16665d7__backdrop{background-color:rgba(0,0,0,.15);inset:0;opacity:1;position:fixed;z-index:var(--wp-ui-popover-z-index,initial)}._9f7b25a5b16665d7__backdrop[data-ending-style],._9f7b25a5b16665d7__backdrop[data-starting-style]{opacity:0}@media not (prefers-reduced-motion){._9f7b25a5b16665d7__backdrop{transition:opacity var(--wpds-motion-duration-sm,.1s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}}}');var Tt={positioner:"e4155d16f29928dc__positioner",popup:"_7f0b28be41ea9dd1__popup _069972d5e326bada__dropdown-motion",surface:"b8a710bfb82d4754__surface",backdrop:"_9f7b25a5b16665d7__backdrop",arrow:"_6fb568f408c7abc7__arrow","arrow-fill":"d747e3a0a44a8431__arrow-fill","arrow-stroke":"b4cee12aa2aa5054__arrow-stroke",title:"f2df5ec0a907d0c1__title"};var Zn=d(k(),1);function RR(e){return(0,Zn.jsxs)("svg",{width:"20",height:"10",viewBox:"0 0 20 10",fill:"none",...e,children:[(0,Zn.jsx)("path",{d:"M20 10H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20z",className:Tt["arrow-fill"]}),(0,Zn.jsx)("path",{d:"M10 3.097 4.81 7.486A5 5 0 0 1 1.465 8.77H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20v.77h-1.465a5 5 0 0 1-3.345-1.284z",className:Tt["arrow-stroke"]})]})}var Th=(0,Ph.forwardRef)(function({children:t,className:n,...o},r){return(0,Zn.jsx)(Ie.Arrow,{ref:r,className:ge(Tt.arrow,n),...o,children:t??(0,Zn.jsx)(RR,{})})});var _h=d(de(),1),kh=d(k(),1),Oh=(0,_h.forwardRef)(function(t,n){return(0,kh.jsx)(Ie.Close,{ref:n,"data-wp-ui-popover-close":"",...t})});var Nh=d(de(),1);var ru=d(k(),1),Ah=(0,Nh.forwardRef)(function({children:t,...n},o){return(0,ru.jsx)(Dr,{ref:o,variant:"body-md",render:(0,ru.jsx)(Ie.Description,{...n}),children:t})});var Hh=d(de(),1),jh=d(Ds(),1);var Ih=hh("Popover"),Dh=Ih.useValidationContext,Mh=Ih.ValidationProvider;var Lh=d(de(),1);var Fh=d(k(),1),Qs=(0,Lh.forwardRef)(function({container:t,...n},o){return(0,Fh.jsx)(Ie.Portal,{container:t===void 0?qs():t,...n,ref:o})});var Bh=d(de(),1);var Vh=d(k(),1),ea=(0,Bh.forwardRef)(function({align:t="center",arrowPadding:n=8,className:o,side:r="bottom",sideOffset:i=8,...s},a){return(0,Vh.jsx)(Ie.Positioner,{ref:a,align:t,arrowPadding:n,side:r,sideOffset:i,...s,className:ge(hn["box-sizing"],Tt.positioner,o)})});var Ft=d(k(),1),SR="data-wp-ui-popover-close",Uh=(0,Hh.forwardRef)(function({backdrop:t=!1,children:n,className:o,portal:r,positioner:i,finalFocus:s,initialFocus:a,variant:l="default",...c},p){let{resolvedInitialFocus:u,popupRef:g}=ch({initialFocus:a,deprioritizedAttributes:[SR]}),m=(0,jh.useMergeRefs)([p,g]),f=l!=="unstyled",v=(0,Ft.jsx)(Mh,{children:n}),h=f?(0,Ft.jsx)("div",{className:Tt.surface,children:v}):v,y=t?(0,Ft.jsx)(Ie.Backdrop,{className:Tt.backdrop}):null,b=(0,Ft.jsx)(Ie.Popup,{ref:m,initialFocus:u,finalFocus:s,className:ge(f&&Tt.popup,o),...c,children:h}),R=Do(i,(0,Ft.jsx)(ea,{}),b);return Do(r,(0,Ft.jsx)(Qs,{}),(0,Ft.jsxs)(Ft.Fragment,{children:[y,R]}))});var iu=d(k(),1);function Wh(e){let t=Bg(e);return(0,iu.jsx)(Ks,{children:(0,iu.jsx)(Ie.Root,{...e,...t})})}var $h=d(Ds(),1),Lo=d(de(),1);var su=d(k(),1),zh=(0,Lo.forwardRef)(function({children:t,...n},o){let r=Dh(),i=(0,Lo.useRef)(null),s=(0,$h.useMergeRefs)([i,o]);return(0,Lo.useEffect)(()=>{if(r)return r.registerTitle(i.current)},[r]),(0,su.jsx)(Dr,{ref:s,variant:"heading-xl",render:(0,su.jsx)(Ie.Title,{...n}),className:Tt.title,children:t})});var Gh=d(de(),1),Yh=d(k(),1),qh=(0,Gh.forwardRef)(function(t,n){return(0,Yh.jsx)(Ie.Trigger,{ref:n,...t})});var Fo=d(E(),1);var Kh=d(k(),1);var CR=d(E(),1);function ta(e){return e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey}var _F=(0,Fo.createContext)(null);var ER={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function an(e,t="default",n){return{...ER[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var lu=d(k(),1);var cn=d(E(),1);var Jh=d(k(),1);var Zh=d(E(),1);var AF=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var UF=(0,cn.createContext)(null);var uu=d(k(),1);var Vr=d(E(),1);var pu=d(k(),1);var Hr=d(E(),1);var p4=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var du=d(k(),1);var oa=d(E(),1);var fe=d(k(),1);var DR={content:"Content",recent:"Recently Edited",design:"Design",manage:"Manage",collections:"Collections"},MR={content:Sl,recent:wl,design:dl,manage:El,collections:yl};function tb(e,{href:t,onNavigate:n}){return{href:t(e),onClick(o){!n||o.defaultPrevented||!ta(o)||(o.preventDefault(),n(e))}}}function nb({item:e,...t}){return(0,fe.jsx)("li",{children:(0,fe.jsxs)(Mr,{variant:"unstyled",className:"sp-home-link",...tb(e.path,t),children:[(0,fe.jsx)("span",{children:e.label}),(0,fe.jsx)(Yt,{icon:ml,size:20,"aria-hidden":!0})]})})}function LR({section:e,title:t,children:n,nested:o}){let r=o?"h3":"h2",i=MR[e];return(0,fe.jsxs)("section",{className:"sp-home-section","aria-label":t,children:[(0,fe.jsxs)(r,{children:[i&&(0,fe.jsx)(Yt,{icon:i,size:22,"aria-hidden":!0}),t]}),(0,fe.jsx)("ul",{children:n})]})}function FR({label:e="There are no tools available for your account."}){return(0,fe.jsx)("p",{children:e})}function BR({actions:e,label:t,...n}){let o=e[0];return o?e.length===1?(0,fe.jsxs)(Ch,{...an("primary","default","sp-home-new"),...tb(o.path,n),children:[(0,fe.jsx)(Yt,{icon:Ws,size:20,"aria-hidden":!0}),o.label]}):(0,fe.jsxs)(An.Root,{children:[(0,fe.jsxs)(An.Trigger,{render:(0,fe.jsx)(Nn,{...an("primary","default","sp-home-new")}),children:[(0,fe.jsx)(Yt,{icon:Ws,size:20,"aria-hidden":!0}),t]}),(0,fe.jsxs)(An.Popup,{className:"sp-ui-root sp-home-actions",positioner:(0,fe.jsx)(An.Positioner,{align:"end"}),children:[(0,fe.jsx)(An.Title,{className:"sp-ui-sr-only",children:t}),(0,fe.jsx)("ul",{children:e.map(r=>(0,fe.jsx)(nb,{item:r,...n},r.path))})]})]}):null}function VR({className:e,children:t,nested:n,title:o="SpacePress",actionSlot:r}){let i=n?"h2":"h1";return(0,fe.jsxs)("div",{className:["sp-ui-root","sp-home",e].filter(Boolean).join(" "),children:[(0,fe.jsxs)(ql,{direction:"row",justify:"space-between",align:"center",className:"sp-home-header",children:[(0,fe.jsx)(i,{children:o}),r]}),(0,fe.jsx)("nav",{className:"sp-home-sections","aria-label":o,children:t})]})}function ob({items:e,...t}){return(0,fe.jsxs)(VR,{...t,actionSlot:(0,fe.jsx)(BR,{actions:t.actions??[],label:t.labels?.create??"Create",href:t.href,onNavigate:t.onNavigate}),children:[Object.entries(DR).map(([n,o])=>{let r=e.filter(s=>s.section===n),i=r[0];return i?(0,fe.jsx)(LR,{section:n,title:t.labels?.[i.section]??o,nested:t.nested,children:r.map(s=>(0,fe.jsx)(nb,{item:s,href:t.href,onNavigate:t.onNavigate},s.path))},n):null}),!e.length&&(0,fe.jsx)(FR,{label:t.labels?.empty})]})}var rb=d(k(),1);if(!document.head.querySelector("style[data-wp-hash='752e17ed52']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","752e17ed52"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='ec42cd2e3c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ec42cd2e3c"),e.appendChild(document.createTextNode(`.sp-ui-root.sp-home {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--sp-admin-width, 58rem);
  padding: var(--sp-admin-padding, clamp(16px, 4vw, 40px));
  flex-shrink: 0;
  margin-inline: auto;
  container-type: inline-size;
}

.sp-home .sp-home-header {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 32px;
  display: flex;
}

.sp-home :is(h1, h2, h3) {
  font: 600 26px/1.2 var(--sp-font-sans);
  letter-spacing: -.035em;
  color: inherit;
  margin: 0;
  padding: 0;
}

.sp-home-section :is(h2, h3) {
  letter-spacing: -.02em;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 17px;
  display: flex;
}

:is(.sp-home, .sp-home-actions) svg {
  fill: currentColor;
  flex-shrink: 0;
}

:is(.sp-home, .sp-home-actions) .sp-home-link {
  color: inherit;
  font: 500 14px/1.4 var(--sp-font-sans);
  align-items: center;
  gap: 8px;
  text-decoration: none;
  display: flex;
}

:where(#spacepress-admin-app > .sp-home) .sp-home-new {
  background: var(--wpds-color-background-interactive-brand-strong);
  color: var(--wpds-color-foreground-interactive-brand-strong);
  border-radius: var(--sp-button-radius);
  min-height: var(--sp-button-height);
  font: var(--wpds-typography-font-weight-emphasis) 13px/1.4 var(--sp-font-sans);
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  text-decoration: none;
  display: inline-flex;
}

:where(#spacepress-admin-app > .sp-home) .sp-home-new:is(:hover, :focus) {
  background: var(--wpds-color-background-interactive-brand-strong-active);
}

.sp-home-sections {
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 28px;
  display: grid;
}

@container (width >= 39rem) {
  .sp-home-sections:has( > :nth-child(2)) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sp-home-section ul, .sp-home-actions ul {
  border-radius: var(--sp-radius);
  margin: 0;
  padding: 6px;
  list-style: none;
}

.sp-home-section ul {
  background: var(--sp-card);
}

.sp-home-section li, .sp-home-actions li {
  margin: 0;
}

:is(.sp-home, .sp-home-actions) .sp-home-link {
  border-radius: var(--sp-radius);
  overflow-wrap: anywhere;
  justify-content: space-between;
  padding: 12px;
}

:is(.sp-home, .sp-home-actions) .sp-home-link svg {
  color: var(--sp-muted-fg);
}

:is(.sp-home, .sp-home-actions) .sp-home-link:hover {
  background: var(--sp-muted);
}

:is(.sp-home, .sp-home-actions) :is(a, summary):focus-visible {
  outline: 2px solid var(--sp-ring);
  outline-offset: 2px;
}

@container (width >= 39rem) {
  .sp-home-section:has(li:nth-child(7)) {
    grid-column: 1 / -1;
  }

  .sp-home-section ul:has(li:nth-child(7)) {
    columns: 2;
    column-gap: 16px;
  }

  .sp-home-section li {
    break-inside: avoid;
  }
}

.sp-ui-root.sp-home-actions, .sp-home-header .sp-home-actions {
  --wpds-dimension-padding-lg: 0px;
  box-sizing: border-box;
  background: none;
  min-width: min(15rem, 80vw);
  max-width: min(24rem, 90vw);
}

.sp-home-actions ul {
  max-height: min(60vh, 26rem);
  overflow: auto;
}

.sp-home-header details {
  position: relative;
}

.sp-home-header summary {
  cursor: pointer;
  list-style: none;
}

.sp-home-header details .sp-home-actions {
  z-index: 1;
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-popover);
  position: absolute;
  inset-inline-end: 0;
  box-shadow: 0 4px 20px #0002;
}
`)),document.head.appendChild(e)}var Vb=d(sb()),ua=d(fu()),un=d(de()),zr=d(on());import{useNavigate as zR}from"@wordpress/route";import{Page as vu,useRouter as GR}from"@spacepress-admin/admin-toolkit";import{store as Fb}from"@spacepress-admin/boot";var Kt=()=>{};var mu=Kt,cb=Kt;var $4=Object.freeze({buttonClick:Kt,buttonSuccess:Kt,buttonError:Kt,linkClick:Kt,tabClick:Kt,widgetView:Kt});var lb=Kt;var HR={trackLayoutChange:Kt};function ub(...e){return HR}import{unlock as jR}from"@spacepress-admin/admin-toolkit";var fb=d(db());var mb=d(on()),In=d(k()),{Menu:jr}=jR(fb.privateApis);function ra({items:e=[]}){return(0,In.jsxs)(jr,{onOpenChange:()=>{},children:[(0,In.jsx)(jr.TriggerButton,{render:(0,In.jsx)(Fr,{icon:vl,variant:"minimal",size:"compact",label:(0,mb.__)("More actions","spacepress-admin")})}),(0,In.jsx)(jr.Popover,{children:e.map((t,n)=>(0,In.jsx)(jr.Item,{disabled:t.disabled,onClick:t.onClick,children:(0,In.jsx)(jr.ItemLabel,{children:t.label})},`${t.label}-${n}`))})]})}var ln={};it(ln,{Action:()=>Nb,CloseIcon:()=>kb,Footer:()=>Ib,Header:()=>Sb,Heading:()=>Eb,Popup:()=>xb,Root:()=>bb,Trigger:()=>vb});var hb=d(E(),1);var gb=d(E(),1),Bo=(0,gb.createContext)({});var gu=d(k(),1);function bb({title:e,...t}){let n=(0,hb.useMemo)(()=>({title:e}),[e]);return(0,gu.jsx)(Ze.Root,{...t,children:(0,gu.jsx)(Bo.Provider,{value:n,children:t.children})})}var yb=d(E(),1);var wb=d(k(),1),vb=(0,yb.forwardRef)(function(t,n){return(0,wb.jsx)(Ze.Trigger,{ref:n,...t})});var ia=d(E(),1);if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var Xt={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"};var Ur=d(k(),1),xb=(0,ia.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,ia.useContext)(Bo);return(0,Ur.jsxs)(Ze.Portal,{children:[(0,Ur.jsx)(Ze.Backdrop,{className:Xt.backdrop}),(0,Ur.jsx)(Ze.Popup,{ref:i,className:ge(Xt.popup,t,n&&Xt[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})});var Rb=d(E(),1);var Cb=d(k(),1),Sb=(0,Rb.forwardRef)(function({className:t,...n},o){return(0,Cb.jsx)("div",{ref:o,className:ge(Xt.header,t),...n})});var sa=d(E(),1);var Pb=d(k(),1),Eb=(0,sa.forwardRef)(function(t,n){let{title:o}=(0,sa.useContext)(Bo);return(0,Pb.jsx)(Ze.Title,{ref:n,className:Xt.heading,...t,children:o})});var Tb=d(E(),1);var _b=d(on(),1);var hu=d(k(),1),kb=(0,Tb.forwardRef)(function(t,n){return(0,hu.jsx)(Ze.Close,{ref:n,render:(0,hu.jsx)(Fr,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:hl,label:(0,_b.__)("Close","wpds")})})});var Ob=d(E(),1);var bu=d(k(),1),Nb=(0,Ob.forwardRef)(function({render:t,...n},o){return(0,bu.jsx)(Ze.Close,{ref:o,render:(0,bu.jsx)(Nn,{render:t}),...n})});var Ab=d(E(),1);var Db=d(k(),1),Ib=(0,Ab.forwardRef)(function({className:t,children:n,...o},r){return(0,Db.jsx)("div",{ref:r,className:ge(Xt.footer,t),...o,children:n})});var Wr=d(on()),Jt=d(k());function aa({isOpen:e,onClose:t,onConfirm:n}){return(0,Jt.jsx)(ln.Root,{open:e,title:(0,Wr.__)("Restore default widgets?","spacepress-admin"),children:(0,Jt.jsxs)(ln.Popup,{children:[(0,Jt.jsx)(ln.Header,{children:(0,Jt.jsx)(ln.Heading,{})}),(0,Jt.jsx)("p",{children:(0,Wr.__)("All widgets will be reset to their default configuration. Any custom changes will be removed.","spacepress-admin")}),(0,Jt.jsxs)(ln.Footer,{children:[(0,Jt.jsx)(Nn,{variant:"minimal",onClick:t,children:(0,Wr.__)("Cancel","spacepress-admin")}),(0,Jt.jsx)(ln.Action,{onClick:n,children:(0,Wr.__)("Restore defaults","spacepress-admin")})]})]})})}var $r=d(fu()),yu=d(Lb());import{store as UR}from"@spacepress-admin/boot";function WR(e="spDashboardLayout",t){let n=(0,$r.useSelect)(c=>c(yu.store).get("core/admin",e),[e]),{set:o}=(0,$r.useDispatch)(yu.store);function r(c){o("core/admin",e,c)}let i=(0,$r.useSelect)(c=>c(UR).getDashboardDefaultLayout(),[]),s=t??i,a=n??s;function l(){o("core/admin",e,s)}return[a,r,l]}var ca=WR;var We=d(k());function Vo(e){return typeof e=="object"&&e!==null}function YR(e,t){for(let n of t){let o=e.find(s=>s.uid===n.uid);if(!o||o.attributes===n.attributes)continue;let r=Vo(o.attributes)?o.attributes:void 0,i=Vo(n.attributes)?n.attributes:void 0;if(r?.reportParams!==i?.reportParams){let s=Vo(r?.reportParams)?r.reportParams:void 0,a=Vo(i?.reportParams)?i.reportParams:void 0,l=typeof a?.preset=="string"?a.preset:"custom",c=typeof s?.preset=="string"?s.preset:"custom";mu("date_range_apply",{widget_name:n.type,filter:"date_range",selected_value:l,previous_value:c})}if(r?.metrics!==i?.metrics){let s=a=>(Array.isArray(a)?a:[]).filter(l=>Vo(l)&&l.enabled===!0).map(l=>Vo(l)?String(l.id):"").join(",");mu("widget_filter_apply",{widget_name:n.type,filter:"metrics",selected_value:s(i?.metrics),previous_value:s(r?.metrics)})}}}function Bb({nested:e=!1}){let t=zR(),n=GR(),{homeItems:o,homeActions:r,homeLabels:i,homeTitle:s}=window.spAdmin;return o?(0,We.jsx)(ob,{title:s,nested:e,items:o,actions:r,labels:i,href:a=>n.history.createHref(n.buildLocation({to:a}).href),onNavigate:a=>void t({to:a})}):null}function wu(){let[e,t,n]=ca(),{registeredWidgetTypes:o,dashboardContext:r}=(0,ua.useSelect)(x=>{let S=x(Fb);return{registeredWidgetTypes:S.getDashboardWidgetTypes(),dashboardContext:S.getDashboardContext()}},[]),i=$R(o,r?.declarative_widgets??[],r),s=(0,un.useMemo)(()=>r?.dashboards?.find(x=>x.home),[r]),a=!i.length,l=new Set(i.map(x=>x.name)),c=e.filter(x=>!x.__meta?.deleted&&l.has(x.type)).map(x=>x.type);lb(a,{widget_list:JSON.stringify(c)});let{trackLayoutChange:p}=ub(e),[u,g]=(0,un.useState)(!1),[m,f]=(0,un.useState)(0),v=(0,un.useCallback)(()=>{cb("restore_defaults"),n(),f(x=>x+1),g(!1)},[n]),h=(0,ua.useSelect)(x=>x(Fb).getDashboardNotices(),[]),y=(0,un.useMemo)(()=>{let x=new Set;return h.forEach(S=>{S.dataDependencies?.forEach(P=>{x.add(JSON.stringify(P))})}),Array.from(x).map(S=>JSON.parse(S))},[h]),b=(0,un.useMemo)(()=>JSON.stringify(y),[y]);(0,ua.useSelect)(x=>y.map(({kind:S,name:P,id:N})=>x(Vb.store).getEntityRecord(S,P,N)),[b]);let R=s?.title||(r?.embed?(0,zr.__)("Widgets","spacepress-admin"):(0,zr.__)("Home","spacepress-admin"));if(!i.length)return r?.embed?(0,We.jsx)(vu,{title:R,children:(0,We.jsx)("p",{children:(0,zr.__)("No widgets available.","spacepress-admin")})}):(0,We.jsx)(vu,{children:(0,We.jsx)(Bb,{})});let w=h.filter(x=>!x.shouldShow||x.shouldShow()).sort((x,S)=>(S.priority||0)-(x.priority||0)).map(x=>({id:x.id,status:x.status,message:x.message,actions:x.actions?.map(S=>({id:S.id,label:S.label}))}));return(0,We.jsx)(la,{layout:e,onChange:(x,S)=>{p(x,S),YR(e,x),t(x)},widgetTypes:i,notices:w,onNoticeAction:(x,S)=>{let P=h.find(O=>O.id===x);if(!P)return;let N=P.actions?.find(O=>O.id===S);N?.onClick&&N.onClick()},children:(0,We.jsxs)(vu,{title:R,subTitle:s?.description||void 0,actions:(0,We.jsxs)(We.Fragment,{children:[(0,We.jsx)(la.Actions,{}),(0,We.jsx)(ra,{items:[{label:(0,zr.__)("Restore default widgets","spacepress-admin"),onClick:()=>g(!0)}]})]}),hasBorder:!0,children:[(0,We.jsx)(la.Notices,{}),!r?.embed&&(0,We.jsx)(Bb,{nested:!0}),(0,We.jsx)(la.Widgets,{}),(0,We.jsx)(aa,{isOpen:u,onClose:()=>g(!1),onConfirm:v})]})},m)}var vB=wu,wB=void 0,xB="/";export{wB as inspector,xB as path,vB as stage};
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

tabbable/dist/index.esm.js:
  (*!
  * tabbable 6.5.3
  * @license MIT, https://github.com/focus-trap/tabbable/blob/master/LICENSE
  *)
*/
