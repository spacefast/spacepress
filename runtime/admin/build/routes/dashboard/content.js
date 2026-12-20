import '__i18n__';
var Lb=Object.create;var la=Object.defineProperty;var Fb=Object.getOwnPropertyDescriptor;var Bb=Object.getOwnPropertyNames;var Vb=Object.getPrototypeOf,Hb=Object.prototype.hasOwnProperty;var Qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),it=(e,t)=>{for(var n in t)la(e,n,{get:t[n],enumerable:!0})},jb=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Bb(t))!Hb.call(e,r)&&r!==n&&la(e,r,{get:()=>t[r],enumerable:!(o=Fb(t,r))||o.enumerable});return e};var d=(e,t,n)=>(n=e!=null?Lb(Vb(e)):{},jb(t||!e||!e.__esModule?la(n,"default",{value:e,enumerable:!0}):n,e));var k=Qe((JR,Cu)=>{"use strict";Cu.exports=window.ReactJSXRuntime});var E=Qe((ZR,Eu)=>{"use strict";Eu.exports=window.React});var Bt=Qe((TS,Wu)=>{"use strict";Wu.exports=window.ReactDOM});var le=Qe((QS,Ku)=>{"use strict";Ku.exports=window.wp.element});var sd=Qe(id=>{"use strict";var bo=E();function ew(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var tw=typeof Object.is=="function"?Object.is:ew,nw=bo.useState,ow=bo.useEffect,rw=bo.useLayoutEffect,iw=bo.useDebugValue;function sw(e,t){var n=t(),o=nw({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return rw(function(){r.value=n,r.getSnapshot=t,mc(r)&&i({inst:r})},[e,n,t]),ow(function(){return mc(r)&&i({inst:r}),e(function(){mc(r)&&i({inst:r})})},[e]),iw(n),n}function mc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!tw(e,n)}catch{return!0}}function aw(e,t){return t()}var cw=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?aw:sw;id.useSyncExternalStore=bo.useSyncExternalStore!==void 0?bo.useSyncExternalStore:cw});var Bi=Qe((VP,ad)=>{"use strict";ad.exports=sd()});var ld=Qe(cd=>{"use strict";var Vi=E(),lw=Bi();function uw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var pw=typeof Object.is=="function"?Object.is:uw,dw=lw.useSyncExternalStore,fw=Vi.useRef,mw=Vi.useEffect,gw=Vi.useMemo,hw=Vi.useDebugValue;cd.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=fw(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=gw(function(){function l(m){if(!c){if(c=!0,p=m,m=o(m),r!==void 0&&s.hasValue){var f=s.value;if(r(f,m))return u=f}return u=m}if(f=u,pw(p,m))return f;var v=o(m);return r!==void 0&&r(f,v)?(p=m,f):(p=m,u=v)}var c=!1,p,u,g=n===void 0?null:n;return[function(){return l(t())},g===null?void 0:function(){return l(g())}]},[t,n,o,r]);var a=dw(e,i[0],i[1]);return mw(function(){s.hasValue=!0,s.value=a},[a]),hw(a),a}});var pd=Qe((jP,ud)=>{"use strict";ud.exports=ld()});var As=Qe((I2,lg)=>{"use strict";lg.exports=window.wp.compose});var nn=Qe((D2,ug)=>{"use strict";ug.exports=window.wp.i18n});var Lt=Qe((Z2,bg)=>{"use strict";bg.exports=window.wp.primitives});var rb=Qe((M4,ob)=>{"use strict";ob.exports=window.wp.coreData});var uu=Qe((L4,ib)=>{"use strict";ib.exports=window.wp.data});var ab=Qe((F4,sb)=>{"use strict";sb.exports=window.wp.components});var Nb=Qe((j8,Ob)=>{"use strict";Ob.exports=window.wp.preferences});import{Dashboard as aa}from"@spacepress-admin/dashboard";import{useDashboardWidgetTypes as FR}from"@spacepress-admin/widgets";var Wb=new Map([["published","publish"],["scheduled","future"]]),KR=new Map([...Wb].map(([e,t])=>[t,e]));var qh=d(k(),1);var pn=d(E(),1);var Tu=d(E(),1),Pu={};function Le(e,t){let n=Tu.useRef(Pu);return n.current===Pu&&(n.current=e(t)),n}function to(e,t,n,o){let r=Le(ku).current;return zb(r,e,t,n,o)&&Ou(r,[e,t,n,o]),r.callback}function _u(e){let t=Le(ku).current;return Gb(t,e)&&Ou(t,e),t.callback}function ku(){return{callback:null,cleanup:null,refs:[]}}function zb(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function Gb(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function Ou(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Au=d(E(),1);var Nu=d(E(),1),Yb=parseInt(Nu.version,10);function no(e){return Yb>=e}function da(e){if(!Au.isValidElement(e))return null;let t=e,n=t.props;return(no(19)?n?.ref:t.ref)??null}function jo(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function et(){}var Iu=Object.freeze([]),Se=Object.freeze({});function Du(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}function Mu(e,t){return typeof e=="function"?e(t):e}function Lu(e,t){return typeof e=="function"?e(t):e}var Fu={};function tt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Zr(t);let i=Zr(e);return t&&(i=Uo(i,t)),n&&(i=Uo(i,n)),o&&(i=Uo(i,o)),r&&(i=Uo(i,r)),i}function Bu(e){if(e.length===0)return Fu;if(e.length===1)return Zr(e[0]);let t=Zr(e[0]);for(let n=1;n<e.length;n+=1)t=Uo(t,e[n]);return t}function Zr(e){return Hu(e)?{...e(Fu)}:qb(e)}function Uo(e,t){return Hu(t)?t(e):Kb(e,t)}function qb(e){let t={...e};for(let n in t){let o=t[n];Vu(n,o)&&(t[n]=ju(o))}return t}function Kb(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=jo(e.style,o);break}case"className":{e[n]=fa(e.className,o);break}default:Vu(n,o)?e[n]=Xb(e[n],o):e[n]=o}}return e}function Vu(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function Hu(e){return typeof e=="function"}function Xb(e,t){return t?e?(...n)=>{let o=n[0];if(Uu(o)){let i=o;$o(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:ju(t):e}function ju(e){return e&&((...t)=>{let n=t[0];return Uu(n)&&$o(n),e(...t)})}function $o(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function fa(e,t){return t?e?t+" "+e:t:e}function Uu(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var ma=d(E(),1);function te(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=ey(o));let r=Jb(t,n,o);if(n.enabled===!1)return null;let i=n.state??Se;return ty(e,o,r,i)}function Jb(e,t,n){let{className:o,style:r}=e,{state:i=Se,ref:s,props:a,stateAttributesMapping:l,enabled:c=!0}=t,p=c?Mu(o,i):void 0,u=c?Lu(r,i):void 0,g=c?Du(i,l):Se,m=c&&a?Zb(a):void 0,f=c?jo(g,m)??{}:Se;return typeof document<"u"&&(c?Array.isArray(s)?f.ref=_u([f.ref,da(n),...s]):f.ref=to(f.ref,da(n),s):to(null,null)),c?(p!==void 0&&(f.className=fa(f.className,p)),u!==void 0&&(f.style=jo(f.style,u)),f):Se}function Zb(e){return Array.isArray(e)?Bu(e):tt(void 0,e)}var Qb=Symbol.for("react.lazy");function ey(e){if(e?.$$typeof!==Qb)return e;let t=pn.Children.toArray(e)[0];return pn.isValidElement(t)?t:e}function ty(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=tt(n,t.props);return r.ref=n.ref,pn.cloneElement(t,r)}return ny(e,n)}function ny(e,t){return e==="button"?(0,ma.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,ma.createElement)("img",{alt:"",...t,key:t.key}):pn.createElement(e,t)}function oy(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var ry=oy("https://base-ui.com/production-error","Base UI"),ye=ry;var iy=d(E(),1),Wo={...iy};var ga=Wo.useInsertionEffect,sy=ga&&ga!==Wo.useLayoutEffect?ga:e=>e();function U(e){let t=Le(ay).current;return t.next=e,sy(t.effect),t.trampoline}function ay(){let e={next:void 0,callback:cy,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function cy(){}var $u=d(E(),1),ly=()=>{},N=typeof document<"u"?$u.useLayoutEffect:ly;var Gu=d(E(),1);var va=d(Bt(),1);var zu=d(E(),1);function oo(e){zu.useEffect(e,Iu)}var Qr=null,AS=globalThis.requestAnimationFrame,ha=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},ei=new ha;var yt=class e{static create(){return new e}static request(t){return ei.request(t)}static cancel(t){return ei.cancel(t)}currentId=Qr;request(t){this.cancel(),this.currentId=ei.request(()=>{this.currentId=Qr,t()})}cancel=()=>{this.currentId!==Qr&&(ei.cancel(this.currentId),this.currentId=Qr)};disposeEffect=()=>this.cancel};function Vt(){let e=Le(yt.create).current;return oo(e.disposeEffect),e}function Ot(e){return e==null?e:"current"in e?e.current:e}function ba(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var ro="data-starting-style",ti="data-ending-style";var ni=null;function uy(e){if(!ni){let t=[];ni=t,queueMicrotask(()=>{ni=null,va.flushSync(()=>{for(let n of t)n()})})}ni.push(e)}function dn(e,t=!1,n=!1){let o=Vt();return U((r,i=null)=>{o.cancel();let s=Ot(e);if(s==null)return;let a=s,l=()=>{if(!n){va.flushSync(r);return}uy(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(ba(a).map(p=>p.finished.then(et))).then(()=>{i?.aborted||l()},()=>{if(i?.aborted)return;if(ba(a).some(u=>u.pending||u.playState!=="finished")){c();return}l()})}if(t){let p=ro;if(!a.hasAttribute(p)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(p)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[p]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}function fn(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=U(i),a=dn(o,n,r);Gu.useEffect(()=>{if(!t)return;let l=new AbortController;return a(s,l.signal),()=>{l.abort()}},[t,n,s,a])}var py={[ro]:""},dy={[ti]:""},oi={transitionStatus(e){return e==="starting"?py:e==="ending"?dy:null}};var wa=d(E(),1);function Yu(e,t=!1,n=!1,o=!1){let[r,i]=wa.useState(e&&t?"idle":void 0),[s,a]=wa.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),N(()=>{if(!e&&s&&r!=="ending"&&n){let l=yt.request(()=>{i("ending")});return()=>{yt.cancel(l)}}},[e,s,r,n]),N(()=>{if(!e||t||r===void 0)return;let l=yt.request(()=>{i(void 0)});return()=>{yt.cancel(l)}},[t,e,r]),N(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let l=yt.request(()=>{i("idle")});return()=>{yt.cancel(l)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var zo=0,ze=class e{static create(){return new e}currentId=zo;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=zo,n()},t)}isStarted(){return this.currentId!==zo}clear=()=>{this.currentId!==zo&&(clearTimeout(this.currentId),this.currentId=zo)};disposeEffect=()=>this.clear};function Ge(){let e=Le(ze.create).current;return oo(e.disposeEffect),e}function qu(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=qu(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function fy(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=qu(e))&&(o&&(o+=" "),o+=t);return o}var ge=fy;var xa="data-wp-hash";function Ra(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gy(document)),e.__wpStyleRuntime}function my(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xa}]`))if(n.getAttribute(xa)===t)return!0;return!1}function Xu(e,t,n){if(!e.head)return;let o=Ra(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(my(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xa,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function gy(e){let t=Ra();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Xu(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function hy(e,t){let n=Ra();n.styles.set(e,t);for(let o of n.documents.keys())Xu(o,e,t)}typeof process>"u",hy("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var mn={"box-sizing":"ccc29f9575c4c758__box-sizing"};var Sa="data-wp-hash";function Ca(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yy(document)),e.__wpStyleRuntime}function by(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Sa}]`))if(n.getAttribute(Sa)===t)return!0;return!1}function Ju(e,t,n){if(!e.head)return;let o=Ca(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(by(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Sa,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yy(e){let t=Ca();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ju(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vy(e,t){let n=Ca();n.styles.set(e,t);for(let o of n.documents.keys())Ju(o,e,t)}typeof process>"u",vy("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Dn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var si=d(E(),1);var ri=d(E(),1);function ii(){let[,e]=ri.useState({});return ri.useCallback(()=>{e({})},[])}var Zu=0;function wy(e,t="mui"){let n=si.useRef(void 0),o=ii(),r=e??n.current;return si.useEffect(()=>{n.current==null&&(Zu+=1,n.current=`${t}-${Zu}`,e==null&&o())},[e,t,o]),r}var Qu=Wo.useId;function gn(e,t){if(Qu!==void 0){let n=Qu();return e??(t?`${t}-${n}`:n)}return wy(e,t)}function st(e){return gn(e,"base-ui")}function X(e,t,n,o){let r=!1,i=!1,s=o??Se;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var M={};it(M,{cancelOpen:()=>Ky,chipRemovePress:()=>Oy,clearPress:()=>ky,closePress:()=>Ty,closeWatcher:()=>jy,decrementPress:()=>Iy,disabled:()=>Jy,drag:()=>zy,escapeKey:()=>Hy,focusOut:()=>Vy,imperativeAction:()=>ev,incrementPress:()=>Ay,initial:()=>Qy,inputBlur:()=>Ly,inputChange:()=>Dy,inputClear:()=>My,inputPaste:()=>Fy,inputPress:()=>By,itemPress:()=>Py,keyboard:()=>$y,linkPress:()=>_y,listNavigation:()=>Uy,missing:()=>Zy,none:()=>xy,outsidePress:()=>Ey,pointer:()=>Wy,popupClose:()=>qy,scrub:()=>Yy,siblingOpen:()=>Xy,swipe:()=>tv,trackPress:()=>Ny,triggerFocus:()=>Cy,triggerHover:()=>Sy,triggerPress:()=>Ry,wheel:()=>Gy,windowResize:()=>nv});var xy="none",Ry="trigger-press",Sy="trigger-hover",Cy="trigger-focus",Ey="outside-press",Py="item-press",Ty="close-press",_y="link-press",ky="clear-press",Oy="chip-remove-press",Ny="track-press",Ay="increment-press",Iy="decrement-press",Dy="input-change",My="input-clear",Ly="input-blur",Fy="input-paste",By="input-press",Vy="focus-out",Hy="escape-key",jy="close-watcher",Uy="list-navigation",$y="keyboard",Wy="pointer",zy="drag",Gy="wheel",Yy="scrub",qy="popup-close",Ky="cancel-open",Xy="sibling-open",Jy="disabled",Zy="missing",Qy="initial",ev="imperative-action",tv="swipe",nv="window-resize";var io=d(E(),1);function ai(){return typeof window<"u"}function Ae(e){return ci(e)?(e.nodeName||"").toLowerCase():"#document"}function ue(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function jt(e){var t;return(t=(ci(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ci(e){return ai()?e instanceof Node||e instanceof ue(e).Node:!1}function re(e){return ai()?e instanceof Element||e instanceof ue(e).Element:!1}function ae(e){return ai()?e instanceof HTMLElement||e instanceof ue(e).HTMLElement:!1}function Nt(e){return!ai()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ue(e).ShadowRoot}function Ln(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=Ve(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function ep(e){return/^(table|td|th)$/.test(Ae(e))}function Go(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var ov=/transform|translate|scale|rotate|perspective|filter/,rv=/paint|layout|strict|content/,Mn=e=>!!e&&e!=="none",Ea;function li(e){let t=re(e)?Ve(e):e;return Mn(t.transform)||Mn(t.translate)||Mn(t.scale)||Mn(t.rotate)||Mn(t.perspective)||!ui()&&(Mn(t.backdropFilter)||Mn(t.filter))||ov.test(t.willChange||"")||rv.test(t.contain||"")}function tp(e){let t=Ht(e);for(;ae(t)&&!Ut(t);){if(li(t))return t;if(Go(t))return null;t=Ht(t)}return null}function ui(){return Ea==null&&(Ea=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Ea}function Ut(e){return/^(html|body|#document)$/.test(Ae(e))}function Ve(e){return ue(e).getComputedStyle(e)}function Yo(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ht(e){if(Ae(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Nt(e)&&e.host||jt(e);return Nt(t)?t.host:t}function np(e){let t=Ht(e);return Ut(t)?(e.ownerDocument||e).body:ae(t)&&Ln(t)?t:np(t)}function hn(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=np(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=ue(r);if(i){let a=pi(s);return t.concat(s,s.visualViewport||[],Ln(r)?r:[],a&&n?hn(a):[])}else return t.concat(r,hn(r,[],n))}function pi(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var di=d(E(),1),iv=di.createContext(void 0);function op(e=!1){let t=di.useContext(iv);if(t===void 0&&!e)throw new Error(ye(16));return t}var rp=d(E(),1);function ip(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:rp.useMemo(()=>{let c={onKeyDown(p){n&&t&&p.key!=="Tab"&&p.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}function ie(e){return e?.ownerDocument||document}function fi(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(ue(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function At(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=io.useRef(null),a=op(!0),l=i??a!==void 0,{props:c}=ip({focusableWhenDisabled:n,disabled:t,composite:l,tabIndex:o,isNativeButton:r}),p=io.useCallback(()=>{let m=s.current;Pa(m)&&l&&t&&c.disabled===void 0&&m.disabled&&(m.disabled=!1)},[t,c.disabled,l]);N(p,[p]);let u=io.useCallback((m={})=>{let{onClick:f,onMouseDown:v,onKeyUp:h,onKeyDown:b,onPointerDown:y,...x}=m;return tt({onClick(w){if(t){w.preventDefault();return}f?.(w)},onMouseDown(w){t||v?.(w)},onKeyDown(w){if(t||($o(w),b?.(w),w.baseUIHandlerPrevented))return;let R=w.target===w.currentTarget,S=w.currentTarget,C=Pa(S),T=!r&&sv(S),I=R&&(r?C:!T),O=w.key==="Enter",j=w.key===" ",Z=S.getAttribute("role"),B=Z?.startsWith("menuitem")||Z==="option"||Z==="gridcell";if(R&&l&&j){if(w.defaultPrevented&&B)return;w.preventDefault(),(!r||C)&&(w.preventBaseUIHandler(),fi(S,w));return}if(!I||r||!j&&!O){R&&T&&j&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),O&&(w.preventBaseUIHandler(),fi(S,w)))},onKeyUp(w){if(!t){if($o(w),h?.(w),w.target===w.currentTarget&&r&&l&&Pa(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!l&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),fi(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}y?.(w)}},r?{type:"button"}:{role:"button"},c,x)},[t,c,l,r]),g=U(m=>{s.current=m,p()});return{getButtonProps:u,buttonRef:g}}function Pa(e){return ae(e)&&e.tagName==="BUTTON"}function sv(e){return ae(e)&&e.tagName==="A"&&!!e.href}function ee(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}function Fe(e){let t=Le(av,e).current;return t.next=e,N(t.effect),t}function av(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Qd=d(E(),1);var Ac=d(E(),1);var ke={};it(ke,{engine:()=>Na,env:()=>Ia,mediaQuery:()=>Da,os:()=>ka,screenReader:()=>Aa});var ka={};it(ka,{android:()=>cp,apple:()=>_a,ios:()=>Ta,linux:()=>dv,mac:()=>lp,windows:()=>pv});function cv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:lv,platform:uv,maxTouchPoints:sp}=cv(),Fn=lv.toLowerCase(),Bn=uv.toLowerCase();var Ta=/^i(os$|p)/.test(Bn)||Bn==="macintel"&&sp>1,ap="android",cp=Bn===ap||Fn.includes(ap),lp=!Ta&&Bn.startsWith("mac"),pv=Bn.startsWith("win"),dv=!cp&&/^(linux|chrome os)/.test(Bn),_a=lp||Ta;var Na={};it(Na,{blink:()=>mv,gecko:()=>fv,webkit:()=>Oa});var Oa=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),fv=!Oa&&Fn.includes("firefox"),mv=!Oa&&Fn.includes("chrom");var Aa={};it(Aa,{voiceOver:()=>gv});var gv=_a;var Ia={};it(Ia,{jsdom:()=>hv});var hv=/jsdom|happydom/.test(Fn);var Da={};it(Da,{iOS:()=>bv});var bv="@supports (-webkit-touch-callout: none)";var up={},pp={},dp="";function mi(e,t){return Ln(e)?e:t}function fp(e,t,n){return/hidden|clip/.test(e.getComputedStyle(mi(t,n)).overflowY)}function yv(e){if(typeof document>"u")return!1;let t=ie(e);return ue(t).innerWidth-t.documentElement.clientWidth>0}function vv(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=ie(e),o=n.documentElement,r=n.body,i=mi(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let l=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,l===c}function wv(e){let t=ie(e),n=t.documentElement,o=t.body,r=mi(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function xv(e){let t=ie(e),n=t.documentElement,o=t.body,r=ue(n),i=0,s=0,a=!1,l=yt.create();if(ke.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let m=r.getComputedStyle(n),f=r.getComputedStyle(o),b=(m.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,up={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},dp=n.style.scrollBehavior,pp={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,x=n.scrollWidth>n.clientWidth,w=m.overflowY==="scroll"||f.overflowY==="scroll",R=m.overflowX==="scroll"||f.overflowX==="scroll",S=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),T=parseFloat(f.marginTop)+parseFloat(f.marginBottom),I=parseFloat(f.marginLeft)+parseFloat(f.marginRight),O=mi(n,o);if(a=vv(e),a){n.style.scrollbarGutter=b,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:b,overflowY:"hidden",overflowX:"hidden"}),(y||w)&&(n.style.overflowY="scroll"),(x||R)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:T||C?`calc(100dvh - ${T+C}px)`:"100dvh",width:I||S?`calc(100vw - ${I+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function p(){Object.assign(n.style,up),Object.assign(o.style,pp),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=dp)}function u(){p(),l.request(c)}c();let g=ee(r,"resize",u);return()=>{l.cancel(),p(),typeof r.removeEventListener=="function"&&g()}}var Ma=class{lockCount=0;restore=null;timeoutLock=ze.create();timeoutUnlock=ze.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=ie(t),o=n.documentElement,r=n.body,i=ue(o);if(fp(i,o,r)){let a=new i.MutationObserver(()=>{fp(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),l={attributes:!0};a.observe(o,l),a.observe(r,l),this.restore=()=>a.disconnect();return}let s=ke.os.ios||!yv(t);this.restore=s?wv(t):xv(t)}},Rv=new Ma;function gi(e=!0,t=null){N(()=>{if(e)return Rv.acquire(t)},[e,t])}var ot=d(E(),1);function mp(e){e.preventDefault(),e.stopPropagation()}function gp(e){return"nativeEvent"in e}function so(e){return e.pointerType===""&&e.isTrusted?!0:ke.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function hi(e){return ke.env.jsdom?!1:!ke.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(ke.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function ft(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function hp(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function nt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function $(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Nt(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Jt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Nt(n)?n.host:null)}return null}function Ce(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var qo="data-base-ui-focusable";var La="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var Vn={};it(Vn,{align:()=>Pv,anchorHidden:()=>Va,closed:()=>Ba,endingStyle:()=>Cv,open:()=>Fa,side:()=>Ev,startingStyle:()=>Sv});var Fa="data-open",Ba="data-closed",Sv=ro,Cv=ti,Va="data-anchor-hidden",Ev="data-side",Pv="data-align";var yi={};it(yi,{popupOpen:()=>bi,pressed:()=>Ha});var bi="data-popup-open",Ha="data-pressed";var Tv={[bi]:""},_v={[bi]:"",[Ha]:""},kv={[Fa]:""},Ov={[Ba]:""},Nv={[Va]:""},ao={open(e){return e?Tv:null}},bp={open(e){return e?_v:null}},Zt={open(e){return e?kv:Ov},anchorHidden(e){return e?Nv:null}},bn={...Zt,...oi};var t0=yi.popupOpen,Ko="data-trigger-disabled";function yn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Ko);for(let[,o]of t.entries())if($(o,n))return!o.hasAttribute(Ko);return!1}function vi(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function yp(e){return e.matches("html,body")}function Hn(e){return ae(e)&&e.matches(La)}function Ua(e){return Jt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${La}`)!=null}function $a(e){return e?e.getAttribute("role")==="combobox"&&Hn(e):!1}function vp(e){if(!e||ke.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Wa(e){return e?e.hasAttribute(qo)?e:e.querySelector(`[${qo}]`)||e:null}function Av(e,t){return t!=null&&!ft(t)?0:typeof e=="function"?e():e}function It(e,t,n){let o=Av(e,n);return typeof o=="number"?o:o?.[t]}function za(e){return typeof e=="function"?e():e}function wi(e,t){return t||e==="click"||e==="mousedown"}function wp(e){return e?.includes("mouse")&&e!=="mousedown"}var xp=d(k(),1),Rp=ot.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ze,currentIdRef:{current:null},currentContextRef:{current:null}});function Iv(e,t){e.current=t.current}function Ga(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ot.useRef(n),i=ot.useRef(n),s=ot.useRef(null),a=ot.useRef(null),l=Ge();return N(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:It(r.current,"open"),close:It(n,"close")}},[n,s,r,i]),(0,xp.jsx)(Rp.Provider,{value:ot.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:l}),[o,l]),children:t})}function Ya(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ot.useContext(Rp),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:l,currentContextRef:c,hasProvider:p,timeout:u}=r,[g,m]=ot.useState(!1),f=ot.useRef(n);return N(()=>{f.current=n},[n]),N(()=>{function v(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=l.current,u.clear()}if(i.current&&!n&&i.current===o){if(m(!1),a){let h=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==h||v()}),()=>{(f.current||i.current!==h)&&u.clear()}}v()}},[n,o,i,s,a,l,c,u,e]),N(()=>{if(!n)return;let v=c.current,h=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:m},i.current=o,s.current={open:0,close:It(l.current,"close")},h!==null&&h!==o?(m(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,X(M.none))):(m(!1),v?.setIsInstantPhase(!1))},[n,o,e,i,s,l,c,u]),N(()=>()=>{if(i.current===o){if(c.current=null,!f.current)return;i.current=null,Iv(s,l),u.clear()}},[c,i,s,o,l,u]),ot.useMemo(()=>({activeIdRef:i,hasProvider:p,delayRef:s,isInstantPhase:g}),[i,p,s,g])}var qe=d(E(),1);function Xe(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var xi=d(E(),1);var Sp={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Cp={...Sp,position:"fixed",margin:0,top:0,left:0},b0={...Sp,position:"absolute"};var Ep=d(k(),1),Qt=xi.forwardRef(function(t,n){let[o,r]=xi.useState();return N(()=>{ke.screenReader.voiceOver&&ke.engine.webkit&&r("button")},[]),(0,Ep.jsx)("span",{...t,ref:n,style:Cp,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})});var vn=Math.min,Dt=Math.max,wn=Math.round,Jo=Math.floor,$t=e=>({x:e,y:e}),Dv={left:"right",right:"left",bottom:"top",top:"bottom"};function Si(e,t,n){return Dt(e,vn(t,n))}function Wt(e,t){return typeof e=="function"?e(t):e}function Ye(e){return e.split("-")[0]}function mt(e){return e.split("-")[1]}function Ci(e){return e==="x"?"y":"x"}function Zo(e){return e==="y"?"height":"width"}function at(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Qo(e){return Ci(at(e))}function _p(e,t,n){n===void 0&&(n=!1);let o=mt(e),r=Qo(e),i=Zo(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Xo(s)),[s,Xo(s)]}function kp(e){let t=Xo(e);return[Ri(e),t,Ri(t)]}function Ri(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Pp=["left","right"],Tp=["right","left"],Mv=["top","bottom"],Lv=["bottom","top"];function Fv(e,t,n){switch(e){case"top":case"bottom":return n?t?Tp:Pp:t?Pp:Tp;case"left":case"right":return t?Mv:Lv;default:return[]}}function Op(e,t,n,o){let r=mt(e),i=Fv(Ye(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ri)))),i}function Xo(e){let t=Ye(e);return Dv[t]+e.slice(t.length)}function Bv(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Ei(e){return typeof e!="number"?Bv(e):{top:e,right:e,bottom:e,left:e}}function jn(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}function Vv(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Pi(e,t=e?Ve(e):null){return!e||!e.isConnected||!t||Vv(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Hv='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';function jv(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Nt(n)?n.host:null}function Ka(e){for(let t of Array.from(e.children))if(Ae(t)==="summary")return t;return null}function Uv(e,t){let n=Ka(t);return!!n&&(e===n||$(n,e))}function Np(e){let t=e?Ae(e):"";return e!=null&&e.matches(Hv)&&(t!=="summary"||e.parentElement!=null&&Ae(e.parentElement)==="details"&&Ka(e.parentElement)===e)&&(t!=="details"||Ka(e)==null)&&(t!=="input"||e.type!=="hidden")}function Xa(e){if(!Np(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=jv(t)){let n=t!==e,o=Ae(t)==="slot";if(t.hasAttribute("inert")||n&&Ae(t)==="details"&&!t.open&&!Uv(e,t)||t.hasAttribute("hidden")||!o&&!$v(t,n))return!1}return!0}function $v(e,t){let n=Ve(e);return t?n.display!=="none":Pi(e,n)}function Ap(e){let t=e.tabIndex;if(t<0){let n=Ae(e);if(n==="details"||n==="audio"||n==="video"||ae(e)&&e.isContentEditable)return 0}return t}function qa(e){if(Ae(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Ip(e,t){let n=qa(e);if(!n)return!0;let o=t.find(r=>{let i=qa(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=qa(r);return i?.name===n.name&&i.form===n.form})===n}function Dp(e){if(ae(e)&&Ae(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return ae(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function Ja(e,t){Dp(e).forEach(n=>{Np(n)&&t.push(n),Ja(n,t)})}function Mp(e,t,n){Dp(e).forEach(o=>{ae(o)&&o.matches(t)&&n.push(o),Mp(o,t,n)})}function er(e){return Xa(e)&&Ap(e)>=0}function Za(e){let t=[];return Ja(e,t),t.filter(Xa)}function tr(e){let t=Za(e);return t.filter(n=>Ap(n)>=0&&Ip(n,t))}function Lp(e,t){let n=tr(e),o=n.length;if(o===0)return;let r=nt(ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Ti(e){return Lp(ie(e).body,1)||e}function _i(e){return Lp(ie(e).body,-1)||e}function Fp(e,t,n){if(!e)return null;let o=[];Ja(ie(e).body,o);let r=o.indexOf(e);if(r===-1)return null;let i=o.filter(Xa);for(let s=1;s<o.length;s+=1){let a=o[(r+t*s+o.length)%o.length];if(!$(n,a)&&er(a)&&Ip(a,i))return a}return o[r]}function en(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!$(n,o)}function Bp(e){tr(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function Qa(e){let t=[];Mp(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}function vt(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...vt(e,r.id,n)])}function ec(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}function zt(e){return`data-base-ui-${e}`}var ki=0;function Oi(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(ki);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),et;let s=requestAnimationFrame(i);return ki=s,()=>{ki===s&&(cancelAnimationFrame(s),ki=0)}}var Vp="data-base-ui-inert",nr=new WeakMap,Ni=new WeakSet,or=new WeakMap,tc=0;function $p(e){return e?Nt(e)?e.host:$p(e.parentNode):null}var Hp=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=$p(n);return e.contains(o)?o:null}).filter(n=>n!=null),jp=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},Up=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Ae(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o};function Wv(e,t,n,{mark:o=!0}){let r=Hp(t,e),i=o?Up(t,jp(r),new Set(r)):[],s=[],a=[];if(n){let l=Hp(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(l);Up(t,jp(c),new Set(c)).forEach(u=>{let g=u.getAttribute("aria-hidden"),m=g!==null&&g!=="false",f=(nr.get(u)||0)+1;nr.set(u,f),s.push(u),f===1&&m&&Ni.add(u),m||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(l=>{let c=(or.get(l)||0)+1;or.set(l,c),a.push(l),c===1&&l.setAttribute(Vp,"")}),tc+=1,()=>{s.forEach(l=>{let c=(nr.get(l)||0)-1;nr.set(l,c),c||(Ni.has(l)||l.removeAttribute("aria-hidden"),Ni.delete(l))}),o&&a.forEach(l=>{let c=(or.get(l)||0)-1;or.set(l,c),c||l.removeAttribute(Vp)}),tc-=1,tc||(nr=new WeakMap,Ni=new WeakSet,or=new WeakMap)}}function nc(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=ie(e[0]).body;return Wv(e,r,n,{mark:o})}var Ee=d(E(),1),oc=d(Bt(),1);var Wp={style:{transition:"none"}},co="data-base-ui-click-trigger",zv="data-base-ui-swipe-ignore",Gv="data-swipe-ignore",B0=`[${zv}]`,V0=`[${Gv}]`;var Ai={fallbackAxisSide:"end"},zp={clipPath:"inset(50%)",position:"fixed",top:0,left:0};var Un=d(k(),1),Gp=Ee.createContext(null),rc=()=>Ee.useContext(Gp),Yv=zt("portal");function Ii(e={}){let{ref:t,container:n,componentProps:o=Se,elementProps:r}=e,i=gn(),a=rc()?.portalNode,[l,c]=Ee.useState(null),[p,u]=Ee.useState(null),g=U(h=>{h!==null&&u(h)}),m=Ee.useRef(null);N(()=>{if(n===null){m.current&&(m.current=null,u(null),c(null));return}let h=(n&&(ci(n)?n:n.current))??a??document.body;if(h==null){m.current&&(m.current=null,u(null),c(null));return}m.current!==h&&(m.current=h,u(null),c(h))},[n,a]);let f=te("div",o,{ref:[t,g],props:[{id:i,[Yv]:""},r]}),v=l&&f?oc.createPortal(f,l):null;return{node:p,nodeId:Ee.isValidElement(f)?f.props.id:void 0,subtree:v}}var rr=Ee.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:l,...c}=t,{node:p,nodeId:u,subtree:g}=Ii({container:a,ref:n,componentProps:t,elementProps:c}),m=Ee.useRef(null),f=Ee.useRef(null),v=Ee.useRef(null),h=Ee.useRef(null),[b,y]=Ee.useState(null),x=Ee.useRef(!1),w=b?.modal,R=b?.open,S=!!b&&!b.modal&&b.open&&!!p;Ee.useEffect(()=>{if(!p||w)return;function T(I){p&&I.relatedTarget&&en(I)&&(I.type==="focusin"?x.current&&(Qa(p),x.current=!1):(Bp(p),x.current=!0))}return Xe(ee(p,"focusin",T,!0),ee(p,"focusout",T,!0))},[p,w]),N(()=>{!p||R!==!0||!x.current||(Qa(p),x.current=!1)},[R,p]);let C=Ee.useMemo(()=>({beforeOutsideRef:m,afterOutsideRef:f,beforeInsideRef:v,afterInsideRef:h,portalNode:p,setFocusManagerState:y}),[p]);return(0,Un.jsxs)(Ee.Fragment,{children:[g,(0,Un.jsxs)(Gp.Provider,{value:C,children:[S&&p&&(0,Un.jsx)(Qt,{"data-type":"outside",ref:m,onFocus:T=>{if(en(T,p))v.current?.focus();else{let I=b?b.domReference:null;_i(I)?.focus()}}}),S&&p&&(0,Un.jsx)("span",{role:l,"aria-owns":u,style:zp}),p&&oc.createPortal(s,p),S&&p&&(0,Un.jsx)(Qt,{"data-type":"outside",ref:f,onFocus:T=>{if(en(T,p))h.current?.focus();else{let I=b?b.domReference:null;Ti(I)?.focus(),b?.closeOnFocusOut&&b?.onOpenChange(!1,X(M.focusOut,T.nativeEvent))}}})]})]})});var xn=d(E(),1);function Di(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var Mi=class{nodesRef={current:[]};events=Di();addNode(t){this.nodesRef.current.push(t)}removeNode(t){let n=this.nodesRef.current.findIndex(o=>o===t);n!==-1&&this.nodesRef.current.splice(n,1)}};var ic=d(k(),1),Yp=xn.createContext(null),qp=xn.createContext(null),$n=()=>xn.useContext(Yp)?.id||null,wt=e=>{let t=xn.useContext(qp);return e??t};function sc(e){let t=gn(),n=wt(e),o=$n();return N(()=>{if(!t)return;let r={id:t,parentId:o};return n?.addNode(r),()=>{n?.removeNode(r)}},[n,t,o]),t}function ac(e){let{children:t,id:n}=e,o=$n();return(0,ic.jsx)(Yp.Provider,{value:xn.useMemo(()=>({id:n,parentId:o}),[n,o]),children:t})}function cc(e){let{children:t,externalTree:n}=e,o=Le(()=>n??new Mi).current;return(0,ic.jsx)(qp.Provider,{value:o,children:t})}var ir=d(k(),1);function qv(e,t){let n=ue(Ce(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(so(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}var Kp=20,Rn=[];function lc(){Rn=Rn.filter(e=>e.deref()?.isConnected)}function Xp(e){lc(),e&&Ae(e)!=="body"&&(Rn.push(new WeakRef(e)),Rn.length>Kp&&(Rn=Rn.slice(-Kp)))}function Jp(){return lc(),Rn[Rn.length-1]?.deref()}function Kv(e){return e?er(e)?e:tr(e)[0]||e:null}function Zp(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=Za(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return er(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function sr(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:l=!0,closeOnFocusOut:c=!0,openInteractionType:p="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:m,externalTree:f,getInsideElements:v}=e,h=t.useState("open"),b=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:x,dataRef:w}=t.context,R=U(()=>w.current.floatingContext?.nodeId),S=r===!1,C=$a(b)&&S,T=Fe(r),I=Fe(i),O=Fe(s),j=Fe(p),Z=Fe(h),B=wt(f),_=rc(),P=qe.useRef(!1),A=qe.useRef(!1),z=qe.useRef(!1),D=qe.useRef(null),L=qe.useRef(""),ne=qe.useRef(""),q=qe.useRef(null),me=qe.useRef(null),Re=to(q,m,_?.beforeInsideRef),H=to(me,_?.afterInsideRef),Q=Ge(),W=Ge(),J=Vt(),we=_!=null,G=Wa(y),he=U((Y=G)=>Y?tr(Y):[]),Pe=U(()=>v?.().filter(Y=>Y!=null)??[]);qe.useEffect(()=>{if(o||!l)return;function Y(pe){pe.key==="Tab"&&$(G,nt(ie(G)))&&he().length===0&&!C&&mp(pe)}let ce=ie(G);return ee(ce,"keydown",Y)},[o,G,l,C,he]),qe.useEffect(()=>{if(o||!h)return;let Y=ie(G);function ce(){z.current=!1}function pe(He){let K=Ce(He),xe=Pe(),oe=$(y,K)||$(b,K)||$(_?.portalNode,K)||xe.some(_e=>_e===K||$(_e,K));z.current=!oe,ne.current=He.pointerType||"keyboard",Jt(K,`[${co}]`)&&(A.current=!0,W.start(0,()=>{A.current=!1}))}function De(){ne.current="keyboard"}return Xe(ee(Y,"pointerdown",pe,!0),ee(Y,"pointerup",ce,!0),ee(Y,"pointercancel",ce,!0),ee(Y,"keydown",De,!0),ce)},[o,y,b,G,h,_,W,Pe]),qe.useEffect(()=>{if(o||!c)return;let Y=ie(G);function ce(){A.current=!0,W.start(0,()=>{A.current=!1})}function pe(xe){let oe=Ce(xe);er(oe)&&(D.current=oe)}function De(xe){let oe=xe.relatedTarget,_e=xe.currentTarget,je=Ce(xe);l&&oe==null&&je!=null&&$(y,je)&&Xp(je),queueMicrotask(()=>{let We=R(),F=t.context.triggerElements,V=Pe(),Me=oe?.hasAttribute(zt("focus-guard"))&&[q.current,me.current,_?.beforeInsideRef.current,_?.afterInsideRef.current,_?.beforeOutsideRef.current,_?.afterOutsideRef.current,Ot(g),Ot(u)].includes(oe),Ne=!($(b,oe)||$(y,oe)||$(oe,y)||$(_?.portalNode,oe)||V.some(be=>be===oe||$(be,oe))||F.hasMatchingElement(be=>$(be,oe))||Me||B&&(vt(B.nodesRef.current,We).find(be=>$(be.context?.elements.floating,oe)||$(be.context?.elements.domReference,oe))||ec(B.nodesRef.current,We).find(be=>[be.context?.elements.floating,Wa(be.context?.elements.floating)].includes(oe)||be.context?.elements.domReference===oe)));if(_e===b&&G&&Zp(G),a&&_e!==b&&!Pi(je)&&nt(Y)===Y.body){if(ae(G)&&(G.focus(),a==="popup")){J.request(()=>{G.focus()});return}let be=he(),_t=D.current,ut=(_t&&be.includes(_t)?_t:null)||be[be.length-1]||G;ae(ut)&&ut.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(C||!l)&&oe&&Ne&&!A.current&&(C||oe!==Jp())&&(P.current=!0,t.setOpen(!1,X(M.focusOut,xe)))})}function He(){z.current||(w.current.insideReactTree=!0,Q.start(0,()=>{w.current.insideReactTree=!1}))}let K=ae(b)?b:null;if(!(!y&&!K))return Xe(K&&ee(K,"focusout",De),K&&ee(K,"pointerdown",ce),y&&ee(y,"focusin",pe),y&&ee(y,"focusout",De),y&&_&&ee(y,"focusout",He,!0))},[o,b,y,G,l,B,_,t,c,a,he,C,R,w,Q,W,J,u,g,Pe]),qe.useEffect(()=>{if(o||!y||!h)return;let Y=Array.from(_?.portalNode?.querySelectorAll(`[${zt("portal")}]`)||[]),pe=(B?ec(B.nodesRef.current,R()):[]).find(_e=>$a(_e.context?.elements.domReference||null))?.context?.elements.domReference,He=[...[y,...Y,q.current,me.current,_?.beforeOutsideRef.current,_?.afterOutsideRef.current,...Pe()],pe,Ot(g),Ot(u),C?b:null].filter(_e=>_e!=null),K=nc(He,{ariaHidden:l||C,mark:!1}),xe=[y,...Y].filter(_e=>_e!=null),oe=nc(xe);return()=>{oe(),K()}},[h,o,b,y,l,_,C,B,R,u,g,Pe]),N(()=>{if(!h||o||!ae(G))return;L.current="",ne.current="";let Y=ie(G),ce=nt(Y);queueMicrotask(()=>{let pe=T.current,De=typeof pe=="function"?pe(j.current||""):pe;if(De===void 0||De===!1||$(G,ce))return;let K=null,xe=()=>(K==null&&(K=he(G)),K[0]||G),oe;De===!0||De===null?oe=xe():oe=Ot(De),oe=oe||xe();let _e=$(G,nt(Y)),je=w.current.openEvent,We=je?.type==="mousedown"&&so(je);Oi(oe,{sync:We,preventScroll:oe===G,shouldFocus(){if(!Z.current)return!1;if(_e)return!0;let F=nt(Y);return!(F!==oe&&$(G,F))}})})},[o,h,G,he,T,j,Z,w]);let se=qe.useRef(null);N(()=>{if(o||!G){se.current=null;return}se.current&&(se.current.cancelled=!0,se.current=null);let Y=ie(G),ce=nt(Y),pe=j.current==null;Xp(ce);function De(K){if(K.open||(L.current=qv(K.nativeEvent,ne.current)),(K.reason===M.focusOut&&K.triggerElement?.hasAttribute(zt("focus-guard"))||K.reason===M.triggerHover&&K.nativeEvent.type==="mouseleave")&&(P.current=!0),K.reason===M.outsidePress)if(K.nested)P.current=!1;else if(so(K.nativeEvent)||hi(K.nativeEvent))P.current=!1;else{let xe=!1;ie(G).createElement("div").focus({get preventScroll(){return xe=!0,!1}}),xe?P.current=!1:P.current=!0}}x.on("openchange",De);function He(K){let xe=I.current,oe=typeof xe=="function"?xe(K):xe;if(oe===void 0||oe===!1)return null;oe===null&&(oe=!0);let _e=b?.isConnected?b:null,je=ce?.isConnected&&Ae(ce)!=="body"?ce:null,We=pe?je||_e:_e||je;return We||(We=Jp()||null),typeof oe=="boolean"?We:Ot(oe)||We||null}return()=>{x.off("openchange",De);let K=nt(Y),xe=Pe(),oe=$(y,K)||xe.some(V=>V===K||$(V,K))||B&&vt(B.nodesRef.current,R(),!1).some(V=>$(V.context?.elements.floating,K)),_e=I.current,je=L.current,We=He(je),F={cancelled:!1};se.current=F,queueMicrotask(()=>{se.current===F&&(se.current=null);let V=Kv(We),Me=O.current??typeof _e!="boolean";if(!F.cancelled&&_e&&!P.current&&ae(V)&&(!(!Me&&V!==K&&K!==Y.body)||oe)){let Ne={preventScroll:!0};je==="keyboard"&&(Ne.focusVisible=!0),V.focus(Ne)}P.current=!1})}},[o,y,G,I,O,j,x,B,b,R,Pe]),N(()=>{if(!ke.engine.webkit||h||!y)return;let Y=nt(ie(y));!ae(Y)||!Hn(Y)||$(y,Y)&&Y.blur()},[h,y]),N(()=>{if(!(o||!_))return _.setFocusManagerState({modal:l,closeOnFocusOut:c,open:h,onOpenChange:t.setOpen,domReference:b}),()=>{_.setFocusManagerState(null)}},[o,_,l,h,t,c,b]),N(()=>{if(!(o||!G))return Zp(G),()=>{queueMicrotask(lc)}},[o,G]);let Te=!o&&(l?!C:!0)&&(we||l);return(0,ir.jsxs)(qe.Fragment,{children:[Te&&(0,ir.jsx)(Qt,{"data-type":"inside",ref:Re,onFocus:Y=>{if(l){let ce=he();Oi(ce[ce.length-1])}else _?.portalNode&&(P.current=!1,en(Y,_.portalNode)?Ti(b)?.focus():Ot(g??_.beforeOutsideRef)?.focus())}}),n,Te&&(0,ir.jsx)(Qt,{"data-type":"inside",ref:H,onFocus:Y=>{l?Oi(he()[0]):_?.portalNode&&(c&&(P.current=!0),en(Y,_.portalNode)?_i(b)?.focus():Ot(u??_.afterOutsideRef)?.focus())}})]})}var ar=d(E(),1);function cr(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:l=M.triggerPress}=t,c=e.context.dataRef,p=ar.useRef(void 0),u=Vt(),g=Ge(),m=ar.useMemo(()=>{function f(h,b,y,x){let w=X(l,b,y);h&&x==="touch"&&a>0?g.start(a,()=>{e.setOpen(!0,w)}):e.setOpen(h,w)}function v(h,b,y){let x=c.current.openEvent,w=e.select("domReferenceElement")!==b;return h&&w||!h||!r?!0:x&&(typeof s=="function"?s():s)?!y(x.type):!1}return{onPointerDown(h){p.current=ft(h.pointerType,!0)&&hi(h.nativeEvent)?"virtual":h.pointerType},onMouseDown(h){let b=p.current,y=h.nativeEvent,x=e.select("open");if(h.button!==0||o==="click"||ft(b,!0)&&i)return;let w=v(x,h.currentTarget,T=>T==="click"||T==="mousedown"),R=Ce(y),S=Hn(R);if(S||b==="virtual"){f(w,y,S?R:h.currentTarget,b);return}let C=h.currentTarget;u.request(()=>{f(w,y,C,b)})},onClick(h){if(o==="mousedown-only")return;let b=p.current;if(o==="mousedown"&&b){p.current=void 0;return}if(ft(b,!0)&&i)return;let y=e.select("open"),x=v(y,h.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");f(x,h.nativeEvent,h.currentTarget,b)},onKeyDown(){p.current=void 0}}},[c,o,i,l,e,s,r,u,g,a]);return ar.useMemo(()=>n?{reference:m}:Se,[n,m])}var ct=d(E(),1);function Xv(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",l=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,p=t.axis==="x"?i.height:0,u=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,g-=o||0,(!r||l)&&(u=s&&t.x!=null?t.x:u,g=a&&t.y!=null?t.y:g),r=!0,{width:c,height:p,x:u,y:g,top:g,right:u+c,bottom:g+p,left:u}}}}function Qp(e){return e!=null&&e.clientX!=null}function uc(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,l=ct.useRef(!1),c=ct.useRef(null),[p,u]=ct.useState(),[g,m]=ct.useState([]),f=U(x=>{e.set("positionReference",x)}),v=U((x,w,R)=>{l.current||a.current.openEvent&&!Qp(a.current.openEvent)||e.set("positionReference",Xv(R??s,{x,y:w,axis:o,dataRef:a,pointerType:p}))}),h=U(x=>{r?c.current||(v(x.clientX,x.clientY,x.currentTarget),m([])):v(x.clientX,x.clientY,x.currentTarget)}),b=ft(p)?i:r;ct.useEffect(()=>{if(!n){f(s);return}if(!b)return;function x(){c.current?.(),c.current=null}let w=ue(i);function R(S){let C=Ce(S);$(i,C)?x():v(S.clientX,S.clientY)}return!a.current.openEvent||Qp(a.current.openEvent)?c.current=ee(w,"mousemove",R):f(s),x},[b,n,i,a,s,e,v,f,g]),ct.useEffect(()=>()=>{e.set("positionReference",null)},[e]),ct.useEffect(()=>{n&&!i&&(l.current=!1)},[n,i]),ct.useEffect(()=>{!n&&r&&(l.current=!0)},[n,r]);let y=ct.useMemo(()=>{function x(w){u(w.pointerType)}return{onPointerDown:x,onPointerEnter:x,onMouseMove:h,onMouseEnter:h}},[h]);return ct.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Je=d(E(),1);function Jv(){return!1}function Zv(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Wn(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=Jv,bubbles:a,externalTree:l}=t,c=e.useState("open"),p=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,m=wt(l),f=U(typeof r=="function"?r:()=>!1),v=typeof r=="function"?f:r,h=v!==!1,b=U(()=>i),{escapeKey:y,outsidePress:x}=Zv(a),w=Je.useRef(!1),R=Je.useRef(!1),S=Je.useRef(!1),C=Je.useRef(!1),T=Je.useRef(!1),I=Je.useRef(""),O=Je.useRef(null),j=Ge(),Z=Ge(),B=Ge(),_=U(()=>{Z.clear(),u.current.insideReactTree=!1}),P=U(H=>{let Q=u.current.floatingContext?.nodeId;return(m?vt(m.nodesRef.current,Q):[]).some(J=>J.context?.open&&!J.context.dataRef.current[H])}),A=U(H=>vi(H,e.select("floatingElement"))||vi(H,e.select("domReferenceElement"))),z=U(H=>{s()&&e.setOpen(!1,X(M.triggerPress,H.nativeEvent))}),D=U(H=>{if(!c||!n||!o||H.key!=="Escape")return;let Q=gp(H)?H.nativeEvent:H;if(T.current||Q.isComposing||!y&&P("__escapeKeyBubbles"))return;let W=X(M.escapeKey,Q);e.setOpen(!1,W),W.isCanceled||H.preventDefault(),!y&&!W.isPropagationAllowed&&H.stopPropagation()}),L=U(()=>{u.current.insideReactTree=!0,Z.start(0,_)}),ne=U(H=>{if(!c||!n||H.button!==0)return;let Q=Ce(H.nativeEvent);$(e.select("floatingElement"),Q)&&(w.current||(w.current=!0,R.current=!1))}),q=U(H=>{!c||!n||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&w.current&&(R.current=!0)});Je.useEffect(()=>{function H(Q){Q.open||(C.current=!1)}return g.on("openchange",H),()=>{g.off("openchange",H)}},[g]),Je.useEffect(()=>_,[_]),Je.useEffect(()=>{if(!c||!n)return c||(C.current=!1,T.current=!1,I.current="",O.current=null),_;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=x;let H=new ze,Q=ie(p);function W(){B.clear(),T.current=!0}function J(){T.current=!0,B.start(ke.engine.webkit?5:0,()=>{T.current=!1})}function we(){S.current=!0,H.start(0,()=>{S.current=!1})}function G(){w.current=!1,R.current=!1}function he(){let F=I.current,V=F==="pen"||!F?"mouse":F,Me=b(),Ne=typeof Me=="function"?Me():Me;return typeof Ne=="string"?Ne:Ne[V]}function Pe(F){let V=he();return V==="intentional"&&F.type!=="click"||V==="sloppy"&&F.type==="click"}function se(F){let V=u.current.floatingContext?.nodeId,Me=m&&vt(m.nodesRef.current,V).some(Ne=>vi(F,Ne.context?.elements.floating));return A(F)||Me}function Te(F){if(Pe(F)){F.type!=="click"&&!A(F)&&(H.clear(),S.current=!1),_();return}if(u.current.insideReactTree){_();return}let V=Ce(F),Me=`[${zt("inert")}]`,Ne=re(V)?V.getRootNode():null,be=Array.from((Nt(Ne)?Ne:ie(e.select("floatingElement"))).querySelectorAll(Me)),_t=e.context.triggerElements;if(V&&(_t.hasElement(V)||_t.hasMatchingElement(pt=>$(pt,V))))return;let ut=re(V)?V:null;for(;ut&&!Ut(ut);){let pt=Ht(ut);if(Ut(pt)||!re(pt))break;ut=pt}if(!(be.length&&re(V)&&!yp(V)&&!$(V,e.select("floatingElement"))&&be.every(pt=>!$(ut,pt)))){if(ae(V)&&!("touches"in F)){let pt=Ut(V),ht=Ve(V),Bo=/auto|scroll/,Wr=pt||Bo.test(ht.overflowX),zr=pt||Bo.test(ht.overflowY),Zn=Wr&&V.clientWidth>0&&V.scrollWidth>V.clientWidth,Gr=zr&&V.clientHeight>0&&V.scrollHeight>V.clientHeight,Qn=ht.direction==="rtl",In=Gr&&(Qn?F.offsetX<=V.offsetWidth-V.clientWidth:F.offsetX>V.clientWidth),Yr=Zn&&F.offsetY>V.clientHeight;if(In||Yr)return}if(!se(F)){if(he()==="intentional"){if(F.detail!==0&&!so(F)&&!C.current)return;if(S.current){H.clear(),S.current=!1;return}}typeof v=="function"&&!v(F)||P("__outsidePressBubbles")||(e.setOpen(!1,X(M.outsidePress,F)),_())}}}function Y(F){he()!=="sloppy"||F.pointerType==="touch"||!e.select("open")||!n||A(F)||Te(F)}function ce(F){if(he()!=="sloppy"||!e.select("open")||!n||A(F))return;let V=F.touches[0];V&&(O.current={startTime:Date.now(),startX:V.clientX,startY:V.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},j.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function pe(F,V){let Me=Ce(F);if(!Me)return;let Ne=ee(Me,F.type,()=>{V(F),Ne()})}function De(F){I.current="touch",pe(F,ce)}function He(F){j.clear(),F.type==="pointerdown"&&(F.button===0&&(C.current=!0),I.current=F.pointerType),!(F.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&pe(F,V=>{V.type==="pointerdown"?Y(V):Te(V)})}function K(F){if(F.type==="pointercancel"&&(C.current=!1),!w.current)return;let V=R.current;if(G(),he()==="intentional"){if(F.type==="pointercancel"){V&&we();return}if(!se(F)){if(V){we();return}typeof v=="function"&&!v(F)||(H.clear(),S.current=!0,_())}}}function xe(F){if(he()!=="sloppy"||!O.current||A(F))return;let V=F.touches[0];if(!V)return;let Me=Math.abs(V.clientX-O.current.startX),Ne=Math.abs(V.clientY-O.current.startY),be=Math.sqrt(Me*Me+Ne*Ne);be>5&&(O.current.dismissOnTouchEnd=!0),be>10&&(Te(F),j.clear(),O.current=null)}function oe(F){pe(F,xe)}function _e(F){he()!=="sloppy"||!O.current||A(F)||(O.current.dismissOnTouchEnd&&Te(F),j.clear(),O.current=null)}function je(F){pe(F,_e)}let We=Xe(o&&Xe(ee(Q,"keydown",D),ee(Q,"compositionstart",W),ee(Q,"compositionend",J)),h&&Xe(ee(Q,"click",He,!0),ee(Q,"pointerdown",He,!0),ee(Q,"pointerup",K,!0),ee(Q,"pointercancel",K,!0),ee(Q,"mousedown",He,!0),ee(Q,"mouseup",K,!0),ee(Q,"touchstart",De,{capture:!0,passive:!0}),ee(Q,"touchmove",oe,{capture:!0,passive:!0}),ee(Q,"touchend",je,{capture:!0,passive:!0})));return()=>{We(),H.clear(),G(),S.current=!1}},[u,p,o,h,v,c,n,y,x,D,_,b,P,A,m,e,j,B]);let me=Je.useMemo(()=>({onKeyDown:D,onPointerDown:z,onClick:z}),[D,z]),Re=Je.useMemo(()=>({onKeyDown:D,onPointerDown:q,onMouseDown:q,onClickCapture:L,onMouseDownCapture(H){L(),ne(H)},onPointerDownCapture(H){L(),ne(H)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[D,L,ne,q]);return Je.useMemo(()=>n?{reference:me,floating:Re,trigger:me}:{},[n,me,Re])}var Sn=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(ye(99,this.componentName,t,this.componentName));n.setOpen(!0,X(M.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,X(M.imperativeAction))}};var dc=d(E(),1),od=d(Bt(),1);function ed(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),l=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),p=s;return t.useSyncedValue("floatingId",r),N(()=>{let u={open:a,floatingId:r,referenceElement:l,floatingElement:c};re(l)&&(u.domReferenceElement=l),o.state.positionReference===o.state.referenceElement&&(u.positionReference=l),o.update(u)},[a,r,l,c,o]),o.context.onOpenChange=p,o.context.nested=i,o}var pc=d(E(),1);function td(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=U(r),{mounted:l,setMounted:c,transitionStatus:p}=Yu(t,!1,!1,s),u=t?!1:o;N(()=>{t&&a(!1)},[t,a]);let g=pc.useRef(l),m=pc.useRef(!1),f=ii(),v=()=>{g.current=!1,c(!1),i()};N(()=>{g.current=l,m.current&&(m.current=!1,!t&&l&&v())});let h=U(()=>{if(g.current){if(t){m.current=!0,f();return}v()}});return fn({enabled:l&&!t&&!u,open:t,ref:n,onComplete(){t||h()}}),{mounted:l,transitionStatus:p,preventUnmountingOnClose:u,forceUnmount:h}}var lo={tabIndex:-1,[qo]:""};function Li(e){return t=>t==="touch"?e.current:!0}function uo(e,t=!1){let n=gn(),o=$n()!=null,r=Le(()=>e(n,o)).current;return ed({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function po({handle:e,store:t}){return N(()=>e.attachStore(t),[e,t]),null}function nd(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function Qv(e,t){let n=dc.useRef(null);return U(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),nd(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),nd(t))})}function lr(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function fc(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function rd(e,t,n,o={}){let r=n.reason,i=r===M.triggerHover,s=t&&r===M.triggerFocus,a=!t&&(r===M.triggerPress||r===M.escapeKey),l=fc(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let p=lr(e.state,t,n.trigger,l()),u={...o.extraState,...p};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?od.flushSync(c):c()}function fo(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=Qv(e,n),s=U(l=>{let c=n.select("open"),p=n.select("activeTriggerId");if(p===e){let u={activeTriggerElement:l,...c?o:null};n.update(u);return}if(p==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:l,...o};n.update(u)}}),a=U(l=>{i(l),l&&s(l)});return N(()=>(a(t.current),()=>a(null)),[a,t,n,e]),N(()=>{if(r){let l={activeTriggerElement:t.current,...o};n.update(l)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function mo(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=dc.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");N(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let l=e.context.triggerElements.size,c={};e.state.triggerCount!==l&&(c.triggerCount=l);let p=e.select("activeTriggerId"),u=null;if(p){let g=e.context.triggerElements.getById(p);if(g)o.current=p,g!==e.state.activeTriggerElement&&(c.activeTriggerElement=g);else{for(let[m,f]of e.context.triggerElements.entries())if(f===e.state.activeTriggerElement){c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m;break}c.activeTriggerId===void 0&&(o.current===p?u=p:o.current=null)}}else o.current=null;if(!u&&!p&&!e.state.openedWithoutTrigger&&l===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[m,f]=g.value;c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=X(M.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function go(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=td({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return Le(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function ho(e,t){e.useSyncedValues(t),N(()=>()=>{e.update({activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se})},[e])}function Fi(e,t){N(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),N(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Mt=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var gd=d(E(),1),bc=d(Bi(),1),hd=d(pd(),1);var dd=d(E(),1);var gc=[],hc;function fd(){return hc}function md(e){gc.push(e)}function zn(e){let t=(n,o)=>{let r=Le(bw).current,i;try{hc=r;for(let s of gc)s.before(r);i=e(n,o);for(let s of gc)s.after(r);r.didInitialize=!0}finally{hc=void 0}return i};return t.displayName=e.displayName||e.name,t}function yo(e){return dd.forwardRef(zn(e))}function bw(){return{didInitialize:!1}}var yw=no(19),vw=yw?xw:Rw;function Hi(e,t,n,o,r){return vw(e,t,n,o,r)}function ww(e,t,n,o,r){let i=gd.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,bc.useSyncExternalStore)(e.subscribe,i,i)}md({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,bc.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function xw(e,t,n,o,r){let i=fd();if(!i)return ww(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function Rw(e,t,n,o,r){return(0,hd.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var ji=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Hi(this,t,n,o,r)}};var Gn=d(E(),1);var xt=class extends ji{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Gn.useDebugValue(t);let o=this;N(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;N(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);N(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Gn.useDebugValue(t);let o=this,r=n!==void 0;N(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Gn.useDebugValue(t),Hi(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Gn.useDebugValue(t);let o=U(n??et);this.context[t]=o}useStateSetter(t){let n=Gn.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}};var Sw={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ui=class extends xt{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:Di(),nested:o,triggerElements:i},Sw),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&hp(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function vo(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ui({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se}}var ur=e=>e.triggerIdProp??e.activeTriggerId,$i=e=>e.openProp??e.open,bd=e=>(e.popupElement?.id??e.floatingId)||void 0;function yd(e,t){return t!==void 0&&$i(e)&&ur(e)===t}function Cw(e,t){return yd(e,t)?!0:t!==void 0&&$i(e)&&ur(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var tn={open:$i,mounted:e=>e.mounted,transitionStatus:e=>$i(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ur,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:bd,isTriggerActive:(e,t)=>t!==void 0&&ur(e)===t,isOpenedByTrigger:(e,t)=>yd(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ur(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Cw(e,t)?bd(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var yc=d(E(),1),vd=d(Bi(),1);function wo(e){let t=yc.useCallback(o=>e===void 0?et:e.subscribeStore(o),[e]),n=yc.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,vd.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Gt=d(E(),1);var vc=ke.os.mac&&ke.engine.webkit;function wc(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Gt.useRef(!1),a=Gt.useRef(null),l=Gt.useRef(!0),c=Ge();Gt.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let g=ue(u);function m(){let h=e.select("domReferenceElement");!e.select("open")&&ae(h)&&h===nt(ie(h))&&(s.current=!0,a.current=h)}function f(){l.current=!0}function v(){l.current=!1}return Xe(ee(g,"blur",m),vc&&ee(g,"keydown",f,!0),vc&&ee(g,"pointerdown",v,!0))},[e,n]),Gt.useEffect(()=>{if(!n)return;function u(g){if(g.reason===M.triggerPress||g.reason===M.escapeKey){let m=e.select("domReferenceElement");re(m)&&(a.current=m,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let p=Gt.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(g){let m=g.currentTarget;if(s.current){if(a.current===m)return;u()}let f=Ce(g.nativeEvent);if(re(f)){if(vc&&!g.relatedTarget){if(!l.current&&!Hn(f))return}else if(!vp(f))return}let v=yn(g.relatedTarget,e.context.triggerElements),{nativeEvent:h,currentTarget:b}=g;if(e.select("open")&&v||!o){e.setOpen(!0,X(M.triggerFocus,h,b));return}c.start(o,()=>{s.current||e.setOpen(!0,X(M.triggerFocus,h,b))})},onBlur(g){u();let m=g.relatedTarget,f=g.nativeEvent,v=re(m)&&m.hasAttribute(zt("focus-guard"))&&m.getAttribute("data-type")==="outside";c.start(0,()=>{let h=e.select("domReferenceElement"),b=nt(ie(h));!m&&b===h||$(i.current.floatingContext?.refs.floating.current,b)||$(h,b)||v||yn(m??b,e.context.triggerElements)||e.setOpen(!1,X(M.triggerFocus,f))})}}},[i,o,e,c]);return Gt.useMemo(()=>n?{reference:p,trigger:p}:{},[n,p])}var Rc=d(E(),1);var xc=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ze;restTimeout=new ze;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Wi=new WeakMap;function xo(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Wi.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Wi.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function zi(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=Wi.get(n);i&&i!==e&&xo(i),xo(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,Wi.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ro(e){let t=e.context.dataRef.current,n=Le(()=>t.hoverInteractionState??xc.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),oo(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function pr(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:l}=e.context,c=wt(),p=$n(),u=Ro(e),g=Ge(),m=U(()=>wi(l.current.openEvent?.type,u.interactedInside)),f=U(()=>wp(l.current.openEvent?.type)),v=U(()=>{xo(u)});N(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Rc.useEffect(()=>v,[v]),N(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&f()&&re(a)&&s){let h=a,b=s,y=ie(s),x=c?.nodesRef.current.find(C=>C.id===p)?.context?.elements.floating;x&&(x.style.pointerEvents="");let w=u.pointerEventsScopeElement!==b?u.pointerEventsScopeElement:null,R=x!==b?x:null,S=u.handleCloseOptions?.getScope?.()??w??R??Jt(h,"[data-rootownerid]")??y.body;return zi(u,{scopeElement:S,referenceElement:h,floatingElement:b}),()=>{v()}}},[n,i,a,s,u,f,c,p,v]),Rc.useEffect(()=>{if(!n)return;function h(){return!!(c&&p&&vt(c.nodesRef.current,p).length>0)}function b(C){let T=It(o,"close",u.pointerType),I=()=>{e.setOpen(!1,X(M.triggerHover,C)),c?.events.emit("floating.closed",C)};T?u.openChangeTimeout.start(T,I):(u.openChangeTimeout.clear(),I())}function y(C){let T=Ce(C);if(!Ua(T)){u.interactedInside=!1;return}u.interactedInside=Jt(T,"[aria-haspopup]")!=null}function x(){u.openChangeTimeout.clear(),g.clear(),c?.events.off("floating.closed",R),v()}function w(C){if(h()&&c){c.events.on("floating.closed",R);return}if(yn(C.relatedTarget,e.context.triggerElements))return;let T=l.current.floatingContext?.nodeId??r,I=C.relatedTarget;if(!(c&&T&&re(I)&&vt(c.nodesRef.current,T,!1).some(j=>$(j.context?.elements.floating,I)))){if(u.handler){u.handler(C);return}v(),f()&&!m()&&b(C)}}function R(C){!c||!p||h()||g.start(0,()=>{c.events.off("floating.closed",R),e.setOpen(!1,X(M.triggerHover,C)),c.events.emit("floating.closed",C)})}let S=s;return Xe(S&&ee(S,"mouseenter",x),S&&ee(S,"mouseleave",w),S&&ee(S,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",R)})},[n,s,e,l,o,r,f,m,v,u,c,p,g])}var Cn=d(E(),1),wd=d(Bt(),1);var Ew={current:null};function dr(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:l=Ew,externalTree:c,isActiveTrigger:p=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:m,guardStaleOpen:f=!1}=t,{dataRef:v,events:h}=e.context,b=wt(c),y=Ro(e),x=Cn.useRef(!1),w=Fe(r),R=Fe(o),S=Fe(s),C=Fe(n),T=Fe(m),I=Fe(g),O=U(()=>wi(v.current.openEvent?.type,y.interactedInside)),j=U(()=>T.current?.()!==!1),Z=U((P,A,z)=>{let D=e.context.triggerElements;if(D.hasElement(A))return!P||!$(P,A);if(!re(z))return!1;let L=z;return D.hasMatchingElement(ne=>$(ne,L))&&(!P||!$(P,L))}),B=U(()=>{if(!y.handler)return;ie(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),_=U(()=>{xo(y)});return p&&(y.handleCloseOptions=r?.__options),Cn.useEffect(()=>B,[B]),Cn.useEffect(()=>{if(!n)return;function P(A){A.open?x.current=!1:(x.current=A.reason===M.triggerHover,B(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return h.on("openchange",P),()=>{h.off("openchange",P)}},[n,h,y,B]),Cn.useEffect(()=>{if(!n)return;function P(q,me=!0){let Re=It(R.current,"close",y.pointerType);Re?y.openChangeTimeout.start(Re,()=>{e.setOpen(!1,X(M.triggerHover,q)),b?.events.emit("floating.closed",q)}):me&&(y.openChangeTimeout.clear(),e.setOpen(!1,X(M.triggerHover,q)),b?.events.emit("floating.closed",q))}let A=l.current??(p?e.select("domReferenceElement"):null);if(!re(A))return;function z(q){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!ft(y.pointerType))return;let me=za(S.current),Re=It(R.current,"open",y.pointerType),H=Ce(q),Q=q.currentTarget??null,W=e.select("domReferenceElement"),J=Q;if(re(H)&&!e.context.triggerElements.hasElement(H)){for(let pe of e.context.triggerElements.elements())if($(pe,H)){J=pe;break}}re(Q)&&re(W)&&!e.context.triggerElements.hasElement(Q)&&$(Q,W)&&(J=W);let we=J==null?!1:Z(W,J,H),G=e.select("open"),he=I.current?.()??e.select("transitionStatus")==="ending",Pe=!G&&he&&x.current,se=!we&&re(J)&&re(W)&&$(W,J)&&Pe,Te=me>0&&!Re,Y=we&&(G||Pe)||se,ce=!G||we;if(Y){j()&&e.setOpen(!0,X(M.triggerHover,q,J));return}Te||(Re?y.openChangeTimeout.start(Re,()=>{ce&&j()&&e.setOpen(!0,X(M.triggerHover,q,J))}):ce&&j()&&e.setOpen(!0,X(M.triggerHover,q,J)))}function D(q){if(O()){_();return}B();let me=e.select("domReferenceElement"),Re=ie(me);y.restTimeout.clear(),y.restTimeoutPending=!1;let H=v.current.floatingContext??u?.();if(yn(q.relatedTarget,e.context.triggerElements))return;if(w.current&&H){e.select("open")||y.openChangeTimeout.clear();let W=l.current;y.handler=w.current({...H,tree:b,x:q.clientX,y:q.clientY,onClose(){_(),B(),C.current&&!O()&&W===e.select("domReferenceElement")&&P(q,!0)}}),Re.addEventListener("mousemove",y.handler),y.handler(q);return}(y.pointerType==="touch"?!$(e.select("floatingElement"),q.relatedTarget):!0)&&P(q)}function L(q){$(A,q.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let ne=f?ee(A,"mouseout",L):void 0;return a?Xe(ee(A,"mousemove",z,{once:!0}),ee(A,"mouseenter",z),ee(A,"mouseleave",D),ne):Xe(ee(A,"mouseenter",z),ee(A,"mouseleave",D),ne)},[B,_,v,R,e,n,w,y,p,Z,O,i,a,S,l,b,C,u,I,j,f]),Cn.useMemo(()=>{if(!n)return;function P(A){y.pointerType=A.pointerType}return{onPointerDown:P,onPointerEnter:P,onMouseMove(A){let{nativeEvent:z}=A,D=A.currentTarget,L=e.select("domReferenceElement"),ne=e.select("open"),q=Z(L,D,A.target);if(i&&!ft(y.pointerType))return;if(ne&&q&&y.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let Q=y.handleCloseOptions?.getScope?.()??D.ownerDocument.body;zi(y,{scopeElement:Q,referenceElement:D,floatingElement:H})}}let me=za(S.current);if(ne&&!q||me===0||!q&&y.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;y.restTimeout.clear();function Re(){if(y.restTimeoutPending=!1,O())return;let H=e.select("open");!y.blockMouseMove&&(!H||q)&&j()&&e.setOpen(!0,X(M.triggerHover,z,D))}y.pointerType==="touch"?wd.flushSync(()=>{Re()}):q&&ne?Re():(y.restTimeoutPending=!0,y.restTimeout.start(me,Re))}}},[n,y,O,Z,i,e,S,j])}var xd=.1,Pw=xd*xd,ve=.5;function Gi(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Yi(e,t,n,o,r,i,s,a,l,c){let p=!1;return Gi(e,t,n,o,r,i)&&(p=!p),Gi(e,t,r,i,s,a)&&(p=!p),Gi(e,t,s,a,l,c)&&(p=!p),Gi(e,t,l,c,n,o)&&(p=!p),p}function Tw(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function qi(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),l=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=l&&t<=c}function fr(e={}){let{blockPointerEvents:t=!1}=e,n=new ze,o=({x:r,y:i,placement:s,elements:a,onClose:l,nodeId:c,tree:p})=>{let u=s?.split("-")[0],g=!1,m=null,f=null,v=typeof performance<"u"?performance.now():0;function h(y,x){let w=performance.now(),R=w-v;if(m===null||f===null||R===0)return m=y,f=x,v=w,!1;let S=y-m,C=x-f,T=S*S+C*C,I=R*R*Pw;return m=y,f=x,v=w,T<I}function b(){n.clear(),l()}return function(x){n.clear();let w=a.domReference,R=a.floating;if(!w||!R||u==null||r==null||i==null)return;let{clientX:S,clientY:C}=x,T=Ce(x),I=x.type==="mouseleave",O=$(R,T),j=$(w,T);if(O&&(g=!0,!I))return;if(j&&(g=!1,!I)){g=!0;return}if(I&&re(x.relatedTarget)&&$(R,x.relatedTarget))return;function Z(){return!!(p&&vt(p.nodesRef.current,c).length>0)}function B(){Z()||b()}if(Z())return;let _=w.getBoundingClientRect(),P=R.getBoundingClientRect(),A=r>P.right-P.width/2,z=i>P.bottom-P.height/2,D=P.width>_.width,L=P.height>_.height,ne=(D?_:P).left,q=(D?_:P).right,me=(L?_:P).top,Re=(L?_:P).bottom;if(u==="top"&&i>=_.bottom-1||u==="bottom"&&i<=_.top+1||u==="left"&&r>=_.right-1||u==="right"&&r<=_.left+1){B();return}let H=!1;switch(u){case"top":H=qi(S,C,ne,_.top+1,q,P.bottom-1);break;case"bottom":H=qi(S,C,ne,P.top+1,q,_.bottom-1);break;case"left":H=qi(S,C,P.right-1,Re,_.left+1,me);break;case"right":H=qi(S,C,_.right-1,Re,P.left+1,me);break;default:}if(H)return;if(g&&!Tw(S,C,_)){B();return}if(!I&&h(S,C)){B();return}let Q=!1;switch(u){case"top":{let W=D?ve/2:ve*4,J=D||A?r+W:r-W,we=D?r-W:A?r+W:r-W,G=i+ve+1,he=A||D?P.bottom-ve:P.top,Pe=A?D?P.bottom-ve:P.top:P.bottom-ve;Q=Yi(S,C,J,G,we,G,P.left,he,P.right,Pe);break}case"bottom":{let W=D?ve/2:ve*4,J=D||A?r+W:r-W,we=D?r-W:A?r+W:r-W,G=i-ve,he=A||D?P.top+ve:P.bottom,Pe=A?D?P.top+ve:P.bottom:P.top+ve;Q=Yi(S,C,J,G,we,G,P.left,he,P.right,Pe);break}case"left":{let W=L?ve/2:ve*4,J=L||z?i+W:i-W,we=L?i-W:z?i+W:i-W,G=r+ve+1,he=z||L?P.right-ve:P.left,Pe=z?L?P.right-ve:P.left:P.right-ve;Q=Yi(S,C,he,P.top,Pe,P.bottom,G,J,G,we);break}case"right":{let W=L?ve/2:ve*4,J=L||z?i+W:i-W,we=L?i-W:z?i+W:i-W,G=r-ve,he=z||L?P.left+ve:P.right,Pe=z?L?P.left+ve:P.right:P.left+ve;Q=Yi(S,C,G,J,G,we,he,P.top,Pe,P.bottom);break}default:}Q?g||n.start(40,B):B()}};return o.__options={...e,blockPointerEvents:t},o}function Rd(e,t,n){let{reference:o,floating:r}=e,i=at(t),s=Qo(t),a=Zo(s),l=Ye(t),c=i==="y",p=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,g=o[a]/2-r[a]/2,m;switch(l){case"top":m={x:p,y:o.y-r.height};break;case"bottom":m={x:p,y:o.y+o.height};break;case"right":m={x:o.x+o.width,y:u};break;case"left":m={x:o.x-r.width,y:u};break;default:m={x:o.x,y:o.y}}let f=mt(t);return f&&(m[s]+=g*(f==="end"?1:-1)*(n&&c?-1:1)),m}async function Sd(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:u="floating",altBoundary:g=!1,padding:m=0}=Wt(t,e),f=Ei(m),h=a[g?u==="floating"?"reference":"floating":u],b=jn(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(h)))==null||n?h:h.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),y=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,x=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),w=await(i.isElement==null?void 0:i.isElement(x))&&await(i.getScale==null?void 0:i.getScale(x))||{x:1,y:1},R=jn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:x,strategy:l}):y);return{top:(b.top-R.top+f.top)/w.y,bottom:(R.bottom-b.bottom+f.bottom)/w.y,left:(b.left-R.left+f.left)/w.x,right:(R.right-b.right+f.right)/w.x}}var _w=50,Cd=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:Sd},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:u}=Rd(c,o,l),g=o,m=0,f={};for(let v=0;v<i.length;v++){let h=i[v];if(!h)continue;let{name:b,fn:y}=h,{x,y:w,data:R,reset:S}=await y({x:p,y:u,initialPlacement:o,placement:g,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});p=x??p,u=w??u,f[b]={...f[b],...R},S&&m<_w&&(m++,typeof S=="object"&&(S.placement&&(g=S.placement),S.rects&&(c=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:p,y:u}=Rd(c,g,l)),v=-1)}return{x:p,y:u,placement:g,strategy:r,middlewareData:f}};var Ed=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:p=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:v=!0,...h}=Wt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let b=Ye(r),y=at(a),x=Ye(a)===a,w=await(l.isRTL==null?void 0:l.isRTL(c.floating)),R=g||(x||!v?[Xo(a)]:kp(a)),S=f!=="none";!g&&S&&R.push(...Op(a,v,f,w));let C=[a,...R],T=await l.detectOverflow(t,h),I=[],O=((o=i.flip)==null?void 0:o.overflows)||[];if(p&&I.push(T[b]),u){let _=_p(r,s,w);I.push(T[_[0]],T[_[1]])}if(O=[...O,{placement:r,overflows:I}],!I.every(_=>_<=0)){var j,Z;let _=(((j=i.flip)==null?void 0:j.index)||0)+1,P=C[_];if(P&&(!(u==="alignment"?y!==at(P):!1)||O.every(D=>at(D.placement)===y?D.overflows[0]>0:!0)))return{data:{index:_,overflows:O},reset:{placement:P}};let A=(Z=O.filter(z=>z.overflows[0]<=0).sort((z,D)=>z.overflows[1]-D.overflows[1])[0])==null?void 0:Z.placement;if(!A)switch(m){case"bestFit":{var B;let z=(B=O.filter(D=>{if(S){let L=at(D.placement);return L===y||L==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(L=>L>0).reduce((L,ne)=>L+ne,0)]).sort((D,L)=>D[1]-L[1])[0])==null?void 0:B[0];z&&(A=z);break}case"initialPlacement":A=a;break}if(r!==A)return{reset:{placement:A}}}return{}}}};var Pd=new Set(["left","top"]);async function kw(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Ye(n),a=mt(n),l=at(n)==="y",c=Pd.has(s)?-1:1,p=i&&l?-1:1,u=Wt(t,e),{mainAxis:g,crossAxis:m,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof f=="number"&&(m=a==="end"?f*-1:f),l?{x:m*p,y:g*c}:{x:g*c,y:m*p}}var Td=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await kw(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},_d=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x,y:w}=y;return{x,y:w}}},...c}=Wt(e,t),p={x:n,y:o},u=await i.detectOverflow(t,c),g=at(r),m=Ci(g),f=p[m],v=p[g],h=(y,x)=>Si(x+u[y==="y"?"top":"left"],x,x-u[y==="y"?"bottom":"right"]);s&&(f=h(m,f)),a&&(v=h(g,v));let b=l.fn({...t,[m]:f,[g]:v});return{...b,data:{x:b.x-n,y:b.y-o,enabled:{[m]:s,[g]:a}}}}}},kd=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:l}=t,{offset:c=0,mainAxis:p=!0,crossAxis:u=!0}=Wt(e,t),g={x:r,y:i},m=at(s),f=Ci(m),v=g[f],h=g[m],b=Wt(c,t),y=typeof b=="number"?{mainAxis:b,crossAxis:0}:{mainAxis:(n=b.mainAxis)!=null?n:0,crossAxis:(o=b.crossAxis)!=null?o:0};if(p){let R=f==="y"?"height":"width",S=a.reference[f]-a.floating[R]+y.mainAxis,C=a.reference[f]+a.reference[R]-y.mainAxis;v<S?v=S:v>C&&(v=C)}if(u){var x,w;let R=f==="y"?"width":"height",S=Pd.has(Ye(s)),C=a.reference[m]-a.floating[R]+(S&&((x=l.offset)==null?void 0:x[m])||0)+(S?0:y.crossAxis),T=a.reference[m]+a.reference[R]+(S?0:((w=l.offset)==null?void 0:w[m])||0)-(S?y.crossAxis:0);h<C?h=C:h>T&&(h=T)}return{[f]:v,[m]:h}}}},Od=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Wt(e,t),l=await r.detectOverflow(t,a),c=Ye(n),p=mt(n),u=at(n)==="y",{width:g,height:m}=o.floating,f,v;c==="top"||c==="bottom"?(f=c,v=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=c,f=p==="end"?"top":"bottom");let h=m-l.top-l.bottom,b=g-l.left-l.right,y=vn(m-l[f],h),x=vn(g-l[v],b),w=t.middlewareData.shift,R=!w,S=y,C=x;w!=null&&w.enabled.x&&(C=b),w!=null&&w.enabled.y&&(S=h),R&&!p&&(u?C=g-2*Dt(l.left,l.right):S=m-2*Dt(l.top,l.bottom)),await s({...t,availableWidth:C,availableHeight:S});let T=await r.getDimensions(i.floating);return g!==T.width||m!==T.height?{reset:{rects:!0}}:{}}}};function Id(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=wn(n)!==i||wn(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function Cc(e){return re(e)?e:e.contextElement}function So(e){let t=Cc(e);if(!ae(t))return $t(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=Id(t),s=(i?wn(n.width):n.width)/o,a=(i?wn(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Ow=$t(0);function Dd(e){let t=ue(e);return!ui()||!t.visualViewport?Ow:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Nw(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ue(e)}function Yn(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=Cc(e),s=$t(1);t&&(o?re(o)&&(s=So(o)):s=So(e));let a=Nw(i,n,o)?Dd(i):$t(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,u=r.height/s.y;if(i&&o){let g=ue(i),m=re(o)?ue(o):o,f=g,v=pi(f);for(;v&&m!==f;){let h=So(v),b=v.getBoundingClientRect(),y=Ve(v),x=b.left+(v.clientLeft+parseFloat(y.paddingLeft))*h.x,w=b.top+(v.clientTop+parseFloat(y.paddingTop))*h.y;l*=h.x,c*=h.y,p*=h.x,u*=h.y,l+=x,c+=w,f=ue(v),v=pi(f)}}return jn({width:p,height:u,x:l,y:c})}function Ki(e,t){let n=Yo(e).scrollLeft;return t?t.left+n:Yn(jt(e)).left+n}function Md(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Ki(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Aw(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=jt(o),a=t?Go(t.floating):!1;if(o===s||a&&i)return n;let l={scrollLeft:0,scrollTop:0},c=$t(1),p=$t(0),u=ae(o);if((u||!i)&&((Ae(o)!=="body"||Ln(s))&&(l=Yo(o)),u)){let m=Yn(o);c=So(o),p.x=m.x+o.clientLeft,p.y=m.y+o.clientTop}let g=s&&!u&&!i?Md(s,l):$t(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+p.x+g.x,y:n.y*c.y-l.scrollTop*c.y+p.y+g.y}}function Iw(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Dw(e){let t=Yo(e),n=e.ownerDocument.body,o=Dt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Dt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Ki(e),s=-t.scrollTop;return Ve(n).direction==="rtl"&&(i+=Dt(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}var Mw=25;function Lw(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=ue(e),i=jt(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,p=0;if(s){let g=!ui()||t==="fixed";o?g||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,l=s.height,g&&(c=s.offsetLeft,p=s.offsetTop))}if(Ki(i)<=0){let g=i.ownerDocument,m=g.body,f=getComputedStyle(m),v=g.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,h=Math.abs(i.clientWidth-m.clientWidth-v),b=getComputedStyle(i).scrollbarGutter==="stable both-edges"?h/2:h;b<=Mw&&(a-=b)}return{width:a,height:l,x:c,y:p}}function Fw(e,t){let n=Yn(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=So(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=o*i.y;return{width:s,height:a,x:l,y:c}}function Nd(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Lw(e,n,t);else if(t==="document")o=Dw(jt(e));else if(re(t))o=Fw(t,n);else{let r=Dd(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return jn(o)}function Bw(e,t){let n=t.get(e);if(n)return n;let o=hn(e,[],!1).filter(a=>re(a)&&Ae(a)!=="body"),r=null,i=Ve(e).position==="fixed",s=i?Ht(e):e;for(;re(s)&&!Ut(s);){let a=Ve(s),l=li(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=Ht(s)}return t.set(e,o),o}function Vw(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Go(t)?[]:Bw(t,this._c):[].concat(n),o],a=Nd(t,s[0],r),l=a.top,c=a.right,p=a.bottom,u=a.left;for(let g=1;g<s.length;g++){let m=Nd(t,s[g],r);l=Dt(m.top,l),c=vn(m.right,c),p=vn(m.bottom,p),u=Dt(m.left,u)}return{width:c-u,height:p-l,x:u,y:l}}function Hw(e){let{width:t,height:n}=Id(e);return{width:t,height:n}}function jw(e,t,n){let o=ae(t),r=jt(t),i=n==="fixed",s=Yn(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=$t(0);if((o||!i)&&((Ae(t)!=="body"||Ln(r))&&(a=Yo(t)),o)){let g=Yn(t,!0,i,t);l.x=g.x+t.clientLeft,l.y=g.y+t.clientTop}!o&&r&&(l.x=Ki(r));let c=r&&!o&&!i?Md(r,a):$t(0),p=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:p,y:u,width:s.width,height:s.height}}function Sc(e){return Ve(e).position==="static"}function Ad(e,t){if(!ae(e)||Ve(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return jt(e)===n&&(n=n.ownerDocument.body),n}function Ld(e,t){let n=ue(e);if(Go(e))return n;if(!ae(e)){let r=Ht(e);for(;r&&!Ut(r);){if(re(r)&&!Sc(r))return r;r=Ht(r)}return n}let o=Ad(e,t);for(;o&&ep(o)&&Sc(o);)o=Ad(o,t);return o&&Ut(o)&&Sc(o)&&!li(o)?n:o||tp(e)||n}var Uw=async function(e){let t=this.getOffsetParent||Ld,n=this.getDimensions,o=await n(e.floating);return{reference:jw(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function $w(e){return Ve(e).direction==="rtl"}var Ec={convertOffsetParentRelativeRectToViewportRelativeRect:Aw,getDocumentElement:jt,getClippingRect:Vw,getOffsetParent:Ld,getElementRects:Uw,getClientRects:Iw,getDimensions:Hw,getScale:So,isElement:re,isRTL:$w};function Fd(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Ww(e,t,n){let o=null,r,i=jt(e);function s(){var p;clearTimeout(r),(p=o)==null||p.disconnect(),o=null}function a(p,u){p===void 0&&(p=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:m,top:f,width:v,height:h}=g;if(p||t(),!v||!h)return;let b=Jo(f),y=Jo(i.clientWidth-(m+v)),x=Jo(i.clientHeight-(f+h)),w=Jo(m),S={rootMargin:-b+"px "+-y+"px "+-x+"px "+-w+"px",threshold:Dt(0,vn(1,u))||1},C=!0;function T(I){let O=I[0].intersectionRatio;if(!Fd(g,e.getBoundingClientRect()))return a();if(O!==u){if(!C)return a();O?a(!1,O):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(T,{...S,root:i.ownerDocument})}catch{o=new IntersectionObserver(T,S)}o.observe(e)}let l=ue(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function mr(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=Cc(e),p=r||i?[...c?hn(c):[],...t?hn(t):[]]:[];p.forEach(b=>{r&&b.addEventListener("scroll",n),i&&b.addEventListener("resize",n)});let u=c&&a?Ww(c,n,i):null,g=-1,m=null;s&&(m=new ResizeObserver(b=>{let[y]=b;y&&y.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var x;(x=m)==null||x.observe(t)})),n()}),c&&!l&&m.observe(c),t&&m.observe(t));let f,v=l?Yn(e):null;l&&h();function h(){let b=Yn(e);v&&!Fd(v,b)&&n(),v=b,f=requestAnimationFrame(h)}return n(),()=>{var b;p.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),u?.(),(b=m)==null||b.disconnect(),m=null,l&&cancelAnimationFrame(f)}}var Bd=Td;var Vd=_d,Hd=Ed,jd=Od;var Ud=kd,Xi=(e,t,n)=>{let o=new Map,r=n??{},i={...Ec,...r.platform,_c:o};return Cd(e,t,{...r,platform:i})};var Be=d(E(),1),Wd=d(E(),1),zd=d(Bt(),1),Gw=typeof document<"u",Yw=function(){},Ji=Gw?Wd.useLayoutEffect:Yw;function Zi(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!Zi(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!Zi(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Gd(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function $d(e,t){let n=Gd(e);return Math.round(t*n)/n}function Pc(e){let t=Be.useRef(e);return Ji(()=>{t.current=e}),t}function Yd(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:l,open:c}=e,[p,u]=Be.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,m]=Be.useState(o);Zi(g,o)||m(o);let[f,v]=Be.useState(null),[h,b]=Be.useState(null),y=Be.useCallback(D=>{D!==S.current&&(S.current=D,v(D))},[]),x=Be.useCallback(D=>{D!==C.current&&(C.current=D,b(D))},[]),w=i||f,R=s||h,S=Be.useRef(null),C=Be.useRef(null),T=Be.useRef(p),I=l!=null,O=Pc(l),j=Pc(r),Z=Pc(c),B=Be.useCallback(()=>{if(!S.current||!C.current)return;let D={placement:t,strategy:n,middleware:g};j.current&&(D.platform=j.current),Xi(S.current,C.current,D).then(L=>{let ne={...L,isPositioned:Z.current!==!1};_.current&&!Zi(T.current,ne)&&(T.current=ne,zd.flushSync(()=>{u(ne)}))})},[g,t,n,j,Z]);Ji(()=>{c===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(D=>({...D,isPositioned:!1})))},[c]);let _=Be.useRef(!1);Ji(()=>(_.current=!0,()=>{_.current=!1}),[]),Ji(()=>{if(w&&(S.current=w),R&&(C.current=R),w&&R){if(O.current)return O.current(w,R,B);B()}},[w,R,B,O,I]);let P=Be.useMemo(()=>({reference:S,floating:C,setReference:y,setFloating:x}),[y,x]),A=Be.useMemo(()=>({reference:w,floating:R}),[w,R]),z=Be.useMemo(()=>{let D={position:n,left:0,top:0};if(!A.floating)return D;let L=$d(A.floating,p.x),ne=$d(A.floating,p.y);return a?{...D,transform:"translate("+L+"px, "+ne+"px)",...Gd(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:L,top:ne}},[n,a,A.floating,p.x,p.y]);return Be.useMemo(()=>({...p,update:B,refs:P,elements:A,floatingStyles:z}),[p,B,P,A,z])}var Tc=(e,t)=>{let n=Bd(e);return{name:n.name,fn:n.fn,options:[e,t]}},_c=(e,t)=>{let n=Vd(e);return{name:n.name,fn:n.fn,options:[e,t]}},kc=(e,t)=>({fn:Ud(e).fn,options:[e,t]}),Oc=(e,t)=>{let n=Hd(e);return{name:n.name,fn:n.fn,options:[e,t]}},Nc=(e,t)=>{let n=jd(e);return{name:n.name,fn:n.fn,options:[e,t]}};function qd({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),l=e.useState("floatingRootContext"),[c,p]=Ac.useState(0),[u,g]=Ac.useState(0),m=c===0,f=Wn(l,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let h=Ce(v);if(m&&!i){if(s){let b=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return b||y?b===h||y===h||$(h,a)&&!h?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:m});return gi(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(v,h)=>{!e.select("open")&&!e.select("mounted")||(p(v),g(h))}),N(()=>{!o&&!r&&(p(0),g(0))},[o,r]),N(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),ho(e,{activeTriggerProps:f.reference,inactiveTriggerProps:f.trigger,popupProps:f.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var Qi=d(E(),1),Ic=Qi.createContext(void 0);function Ue(e){let t=Qi.useContext(Ic);if(!e&&t===void 0)throw new Error(ye(27));return t}var es=d(E(),1);var En=class extends xt{setState(t){}update(t){}set(t,n){}notifyAll(){}};var Kd={...tn,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},ts=class extends xt{constructor(t,n,o){let r=new Mt,i=Jd(t,r,n,o);super(i,Zd(r),Kd)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(lr(this.state,t,n.trigger)))}};function Xd(){let e=new Mt;return new En(Object.freeze(Jd(void 0,e)),Object.freeze(Zd(e)),Kd)}function Jd(e,t,n,o=!1){return{...vo(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function Zd(e){return{popupRef:es.createRef(),backdropRef:es.createRef(),internalBackdropRef:es.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var gr=d(k(),1);function ef(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:l=!0,actionsRef:c,handle:p,triggerId:u,defaultTriggerId:g=null}=t,m=e==="drawer",f=e==="alert-dialog",v=f?!0:l,h=f||a,b=f?"alertdialog":"dialog",y=Ue(!0),x=y!=null,w={modal:v,disablePointerDismissal:h,nested:x,role:b},R=uo((j,Z)=>new ts({open:r,openProp:o,activeTriggerId:g,triggerIdProp:u,...w},j,Z),!0);R.useControlledProp("openProp",o),R.useControlledProp("triggerIdProp",u),R.useSyncedValues(w),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let S=R.useState("open"),C=R.useState("mounted"),T=R.useState("payload");Fi(R,S),mo(R);let{forceUnmount:I}=go(S,R);Qd.useImperativeHandle(c,()=>({unmount:I,close:()=>R.setOpen(!1,X(M.imperativeAction))}),[I,R]);let O=S||C||p!=null;return(0,gr.jsxs)(Ic.Provider,{value:R,children:[p&&(0,gr.jsx)(po,{handle:p,store:R}),O&&(0,gr.jsx)(qd,{store:R,parentContext:y?.context,isDrawer:m}),typeof n=="function"?n({payload:T}):n]})}var tf=d(E(),1);var nf=tf.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,l=Ue(),c=l.useState("open"),p=l.useState("nested"),u=l.useState("mounted"),g=l.useState("transitionStatus");return te("div",t,{state:{open:c,transitionStatus:g},ref:[l.context.backdropRef,n],stateAttributesMapping:bn,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!p})});var of=d(E(),1);var rf=of.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,c=Ue(),p=c.useState("open"),{getButtonProps:u,buttonRef:g}=At({disabled:s,native:a}),m={disabled:s};function f(v){p&&c.setOpen(!1,X(M.closePress,v.nativeEvent))}return te("button",t,{state:m,ref:[n,g],props:[{onClick:f},l,u]})});var sf=d(E(),1);var af=sf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=Ue(),c=st(s);return l.useSyncedValueWithCleanup("descriptionElementId",c),te("p",t,{ref:n,props:[{id:c},a]})});var df=d(E(),1);var ns=d(E(),1),Dc=ns.createContext(void 0);function os(){let e=ns.useContext(Dc);if(e===void 0)throw new Error(ye(26));return e}var qw="ArrowUp",Kw="ArrowDown",Xw="ArrowLeft",Jw="ArrowRight",Zw="Home",Qw="End";var rs=new Set([qw,Kw,Xw,Jw,Zw,Qw]);var cf="--nested-dialogs";var _1=Vn.open,k1=Vn.closed,O1=Vn.startingStyle,N1=Vn.endingStyle;var uf="data-nested-dialog-open";var is={...Zt,...oi,nestedDialogOpen(e){return e?{[uf]:""}:null}};var ff=d(k(),1),mf=df.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...l}=t,c=Ue(),p=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),g=c.useState("floatingRootContext"),m=c.useState("popupProps"),f=c.useState("modal"),v=c.useState("mounted"),h=c.useState("nested"),b=c.useState("nestedOpenDialogCount"),y=c.useState("open"),x=c.useState("openMethod"),w=c.useState("titleElementId"),R=c.useState("transitionStatus"),S=c.useState("role"),C=g.useState("floatingId");os(),fn({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let T=a===void 0?Li(c.context.popupRef):a,I=b>0,O=c.useStateSetter("popupElement"),Z=te("div",t,{state:{open:y,nested:h,transitionStatus:R,nestedDialogOpen:I},props:[m,{id:C,"aria-labelledby":w,"aria-describedby":p,role:S,...lo,hidden:!v,onKeyDown(B){rs.has(B.key)&&B.stopPropagation()},style:{[cf]:b}},l],ref:[n,c.context.popupRef,O],stateAttributesMapping:is});return(0,ff.jsx)(sr,{context:g,openInteractionType:x,disabled:!v,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:f!==!1,restoreFocus:"popup",children:Z})});var bf=d(E(),1);function Co(e){return no(19)?e:e?"true":void 0}var gf=d(E(),1),hf=d(k(),1),ss=gf.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,hf.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})});var hr=d(k(),1),yf=bf.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Ue(),s=i.useState("mounted"),a=i.useState("modal"),l=i.useState("open");return s||o?(0,hr.jsx)(Dc.Provider,{value:o,children:(0,hr.jsxs)(rr,{ref:n,...r,children:[s&&a===!0&&(0,hr.jsx)(ss,{ref:i.context.internalBackdropRef,inert:Co(!l)}),t.children]})}):null});var vf=d(E(),1);var wf=vf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=Ue(),c=st(s);return l.useSyncedValueWithCleanup("titleElementId",c),te("h2",t,{ref:n,props:[{id:c},a]})});var Rf=d(E(),1);var Mc=d(E(),1);var br=d(E(),1);function xf(e){let t=br.useRef(""),n=br.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:br.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}function as(e,t){let n=U((i,s)=>{(typeof e=="function"?e():e)||t(s||(ke.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=xf(n);return Mc.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}var Sf=yo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:l,payload:c,handle:p,...u}=t,g=Ue(!0),f=wo(p)??g;if(!f)throw new Error(ye(79));let v=st(l),h=f.useState("floatingRootContext"),b=f.useState("isOpenedByTrigger",v),y=f.useState("triggerPopupId",v),x=Rf.useRef(null),{registerTrigger:w,isMountedByThisTrigger:R}=fo(v,x,f,{payload:c}),{getButtonProps:S,buttonRef:C}=At({disabled:s,native:a}),T=cr(h),I=as(()=>f.select("open"),Z=>{f.set("openMethod",Z)}),O={disabled:s,open:b},j=f.useState("triggerProps",R);return te("button",t,{state:O,ref:[C,n,w,x],props:[T.reference,j,I,{[co]:"",id:v,"aria-haspopup":"dialog","aria-expanded":b,"aria-controls":y},u,S],stateAttributesMapping:ao})});var Cf=d(E(),1);var Ef=Cf.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=os(),c=Ue(),p=c.useState("open"),u=c.useState("nested"),g=c.useState("transitionStatus"),m=c.useState("nestedOpenDialogCount"),f=c.useState("mounted"),v=c.useStateSetter("viewportElement"),h=m>0;return te("div",t,{enabled:l||f,state:{open:p,nested:u,transitionStatus:g,nestedDialogOpen:h},ref:[n,v],stateAttributesMapping:is,props:[{role:"presentation",hidden:!f,style:{pointerEvents:p?void 0:"none"},children:s},a]})});var yr=class extends Sn{constructor(){super(Xd(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,X(M.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Pf(){return new yr}var cs=d(E(),1),Lc=cs.createContext(void 0);function Eo(){return cs.useContext(Lc)?.direction??"ltr"}var gt=d(E(),1);var Rt=d(E(),1);function Tf(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),l=o.useState("floatingId"),[c,p]=Rt.useState(null),u=Rt.useRef(null),g=wt(n),m=Rt.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),f=Yd({...e,elements:{...m,...c&&{reference:c}}}),v=Rt.useCallback(x=>{let w=re(x)?{getBoundingClientRect:()=>x.getBoundingClientRect(),getClientRects:()=>x.getClientRects(),contextElement:x}:x;p(w),f.refs.setReference(w)},[f.refs]),h=Rt.useMemo(()=>({...f.refs,setPositionReference:v,domReference:u}),[f.refs,v]),b=Rt.useMemo(()=>({...f.elements,domReference:s}),[f.elements,s]),y=Rt.useMemo(()=>({...f,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:l,refs:h,elements:b,nodeId:t,rootStore:o}),[f,h,b,t,o,a,l]);return N(()=>{s&&(u.current=s)},[s]),N(()=>{o.context.dataRef.current.floatingContext=y;let x=g?.nodesRef.current.find(w=>w.id===t);x&&(x.context=y)}),Rt.useMemo(()=>({...f,context:y,refs:h,elements:b,rootStore:o}),[f,h,b,y,o])}var ex=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:p=0}=Wt(e,t)||{};if(c==null)return{};let u=Ei(p),g={x:n,y:o},m=Qo(r),f=Zo(m),v=await s.getDimensions(c),h=m==="y",b=h?"top":"left",y=h?"bottom":"right",x=h?"clientHeight":"clientWidth",w=i.reference[f]+i.reference[m]-g[m]-i.floating[f],R=g[m]-i.reference[m],S=a.floating[x]||i.floating[f],C=w/2-R/2,T=S/2-v[f]/2-1,I=Math.min(u[b],T),O=Math.min(u[y],T),j=I,Z=S-v[f]-O,B=S/2-v[f]/2+C,_=Si(j,B,Z),P=!l.arrow&&mt(r)!=null&&B!==_&&i.reference[f]/2-(B<j?I:O)-v[f]/2<0,A=P?B<j?B-j:B-Z:0;return{[m]:g[m]+A,data:{[m]:_,centerOffset:B-_-A,...P&&{alignmentOffset:A}},reset:P}}}),_f=(e,t)=>{let{name:n,fn:o}=ex(e);return{name:n,fn:o,options:[e,t]}};var kf={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var Po={sideX:"left",sideY:"top"};var ls="--available-width",us="--available-height",Of="--anchor-width",Nf="--anchor-height",Af="--transform-origin",If="--positioner-width",Df="--positioner-height";var Lf=ls,Ff=us;function Hf(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function Bf(e,t,n){let{rects:o,placement:r}=e;return{side:Hf(t,Ye(r),n),align:mt(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function ps(e){return tx(e,Tf)}function tx(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:l,collisionPadding:c=5,sticky:p=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:m,keepMounted:f=!1,floatingRootContext:v,mounted:h,collisionAvoidance:b,shift:y,nodeId:x,adaptiveOrigin:w,lazyFlip:R=!1,externalTree:S}=e,C=b.side||"flip",T=b.align||"flip",I=b.fallbackAxisSide||"end",O=y?.crossAxis??!1,j=y?.rootBoundary,Z=typeof n=="function"?n:void 0,B=U(Z),_=Z?B:n,P=Fe(n),A=Fe(h),D=Eo()==="rtl",[L,ne]=gt.useState(null);!h&&L!==null&&ne(null);let q=R==="placement",me=L?Ye(L):null,Re=L&&q?mt(L)||"center":null,H=me||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],Q=Re||s,W=Q==="center"?H:`${H}-${Q}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let we=1,G=r==="bottom"?we:0,he=r==="top"?we:0,Pe=r==="right"?we:0,se=r==="left"?we:0,Te={boundary:l==="clipping-ancestors"?"clippingAncestors":l,padding:J},Y=gt.useRef(null),ce=Fe(i),pe=Fe(a),De=typeof i!="function"?i:0,He=typeof a!="function"?a:0,K=[];m&&K.push(m),K.push(Tc(de=>{let dt=Bf(de,r,D),bt=typeof ce.current=="function"?ce.current(dt):ce.current,rt=typeof pe.current=="function"?pe.current(dt):pe.current;return{mainAxis:bt,crossAxis:rt,alignmentAxis:rt}},[De,He,D,r]));let xe=T==="none"&&C!=="shift",oe=!xe&&(p||O||C==="shift"),_e=C==="none"?null:Oc({...Te,padding:{top:J.top+we+G,right:J.right+we+se,bottom:J.bottom+we+he,left:J.left+we+Pe},mainAxis:!O&&C==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),je=xe?null:_c({...Te,rootBoundary:j,mainAxis:T!=="none",crossAxis:oe,limiter:p||O?void 0:kc(de=>{if(!Y.current)return{};let{width:dt,height:bt}=Y.current.getBoundingClientRect(),rt=at(Ye(de.placement)),ln=rt==="y"?dt:bt,kt=rt==="y"?J.left+J.right:J.top+J.bottom;return{offset:ln/2+kt/2}})},[Te,p,O,j,J,T]);C==="shift"||T==="shift"||Q==="center"?K.push(je,_e):K.push(_e,je),K.push(Nc({...Te,apply({elements:{floating:de},availableWidth:dt,availableHeight:bt,rects:rt}){if(!A.current)return;let ln=de.style;ln.setProperty(Lf,`${dt}px`),ln.setProperty(Ff,`${bt}px`);let kt=ue(de).devicePixelRatio||1,{x:Kr,y:eo,width:Xr,height:un}=rt.reference,Vo=(Math.round((Kr+Xr)*kt)-Math.round(Kr*kt))/kt,Ho=(Math.round((eo+un)*kt)-Math.round(eo*kt))/kt;ln.setProperty(Of,`${Vo}px`),ln.setProperty(Nf,`${Ho}px`)}}),_f(de=>({element:Y.current||ie(de.elements.floating).createElement("div"),padding:Y.current?u:0}),[u]),{name:"transformOrigin",fn(de){let{elements:{floating:dt},middlewareData:bt,placement:rt,platform:ln,rects:kt,y:Kr}=de,eo=Ye(rt),Xr=mt(rt),un=at(eo)==="y",Vo=Y.current,Ho=typeof i=="function"?i(Bf(de,r,D)):i,Jr;if(!Vo&&Xr&&Math.abs(un?bt.shift?.x||0:bt.shift?.y||0)<=1)Jr=Xr==="start"===(un&&ln.isRTL?.(dt)===!0)?"100%":"0%";else{let Db=un?bt.arrow?.x||0:bt.arrow?.y||0,Mb=un?Vo?.clientWidth||0:Vo?.clientHeight||0;Jr=`${Db+Mb/2}px`}let ca=eo==="top"||eo==="left"?`calc(100% + ${Ho}px)`:`${-Ho}px`;return oe&&un&&Math.abs(bt.shift?.y||0)>Ho&&(ca=`${kt.reference.y+kt.reference.height/2-Kr}px`),dt.style.setProperty(Af,un?`${Jr} ${ca}`:`${ca} ${Jr}`),{}}},kf,w),N(()=>{!h&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[h,v]);let We=gt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:F,elements:V,x:Me,y:Ne,middlewareData:be,update:_t,placement:ut,context:pt,isPositioned:ht,floatingStyles:Bo}=t({rootContext:v,open:f?h:void 0,placement:W,middleware:K,strategy:o,whileElementsMounted:f?void 0:(...de)=>mr(...de,We),nodeId:x,externalTree:S}),{sideX:Wr,sideY:zr}=be.adaptiveOrigin||Po,Zn=ht?o:"fixed",Gr=gt.useMemo(()=>{let de;return ht?w?de={position:Zn,[Wr]:Me,[zr]:Ne}:de={...Bo,position:Zn}:de={position:Zn,top:0,left:0},de[Lf]="100vw",de[Ff]="100vh",ht||(de.opacity=0),de},[w,Zn,Wr,Me,zr,Ne,Bo,ht]),Qn=gt.useRef(null);N(()=>{if(!h)return;let de=P.current,dt=typeof de=="function"?de():de,rt=(Vf(dt)?dt.current:dt)||null||null;rt!==Qn.current&&(F.setPositionReference(rt),Qn.current=rt)},[h,F,_,P]),gt.useEffect(()=>{if(!h)return;let de=P.current;typeof de!="function"&&Vf(de)&&de.current!==Qn.current&&(F.setPositionReference(de.current),Qn.current=de.current)},[h,F,_,P]),gt.useEffect(()=>{if(f&&h&&V.reference&&V.floating)return mr(V.reference,V.floating,_t,We)},[f,h,V,_t,We]);let In=Ye(ut),Yr=Hf(r,In,D),qr=mt(ut)||"center",vu=!!be.hide?.referenceHidden;N(()=>{R&&h&&ht&&(In!==H||q&&qr!==Q)&&ne(ut)},[R,q,h,ht,ut,In,qr,H,Q]);let wu=gt.useMemo(()=>({position:"absolute",top:be.arrow?.y,left:be.arrow?.x}),[be.arrow]),xu=be.arrow?.centerOffset!==0;return gt.useMemo(()=>({positionerStyles:Gr,arrowStyles:wu,arrowRef:Y,arrowUncentered:xu,side:Yr,align:qr,physicalSide:In,anchorHidden:vu,refs:F,context:pt,isPositioned:ht,update:_t}),[Gr,wu,Y,xu,Yr,qr,In,vu,F,pt,ht,_t])}function Vf(e){return e!=null&&"current"in e}function To(e){return e==="starting"?Wp:Se}function ds(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let l={...n};return a&&(l.pointerEvents="none"),te("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:l},To(o),r],stateAttributesMapping:Zt})}var jf=d(E(),1);var nx=20;function Uf(e,t,n,o){let[r,i]=jf.useState(!1);N(()=>{if(!e||!t||n==null){i(!1);return}let s=ie(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-nx)},[e,t,n]),gi(e&&(!t||r),o)}var $f=d(E(),1);var Fc=$f.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:l,...c}=t,{getButtonProps:p,buttonRef:u}=At({disabled:i,focusableWhenDisabled:s,native:a});return te("button",t,{state:{disabled:i},ref:[n,u],props:[c,p]})});var fs=d(E(),1),ox=fs.createContext(void 0);function Wf(e){let t=fs.useContext(ox);if(t===void 0&&!e)throw new Error(ye(69));return t}var Bc=d(E(),1);function zf(e){let{store:t,domReference:n,positionerElement:o,open:r}=e,i=Bc.useRef(null),s=Bc.useRef(null),a=dn(o);N(()=>{r||(s.current?.abort(),s.current=null,t.state.instantType==="trigger-change"&&t.set("instantType",void 0))},[r,t]),N(()=>{let l=n,c=i.current;if(l&&(i.current=l),!c||!l||l===c||!t.select("open"))return;t.set("instantType",void 0);let p=new AbortController;return s.current=p,a(()=>{t.select("open")&&t.set("instantType","trigger-change")},p.signal),()=>{p.abort()}},[n,a,t])}var Gf=d(Bt(),1);function Yf(e,t){function n(i,s,a){let l=i.currentTarget;Gf.flushSync(()=>{e.setOpen(!1,X(M.focusOut,i.nativeEvent,l))}),Fp(l.isConnected?l:t.current,s,a)?.focus()}function o(i){n(i,-1,e.select("positionerElement"))}function r(i){let s=e.select("positionerElement");s&&en(i,s)?e.context.beforeContentFocusGuardRef.current?.focus():n(i,1,s)}return{handlePreFocusGuardFocus:o,handleFocusTargetFocus:r}}var Ke=d(E(),1),rm=d(Bt(),1);var qf=d(E(),1);function Kf(e){let[t,n]=qf.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var hs=d(E(),1);function Vc(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(wn(n)!==i||wn(o)!==s)&&(n=i,o=s),{width:n,height:o}}var vr="--popup-width",wr="--popup-height";function Zf(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:l}=e,c=dn(t,!0),p=Vt(),u=hs.useRef(null),g=U(i),m=U(s),f=hs.useMemo(()=>rx(a,l),[a,l]);N(()=>{if(!r){u.current=null;return}if(!t||!n)return;let v=Jf(t,f);Hc(t,"auto");let h=gs(t,"position","static"),b=gs(t,"transform","none"),y=gs(t,"scale","1"),x=Jf(n,{[ls]:"max-content",[us]:"max-content"});function w(){h(),b(),x(),y()}if(g?.(),u.current===null){ms(n,"max-content");let T=Vc(t);return u.current=T,ms(n,T),w(),m?.(null,T),v}ms(n,"max-content");let R=u.current,S=Vc(t);u.current=S,Hc(t,R),w(),m?.(R,S),ms(n,S);let C=new AbortController;return p.request(()=>{Hc(t,S),c(()=>{t.style.setProperty(vr,"auto"),t.style.setProperty(wr,"auto")},C.signal)}),()=>{C.abort(),p.cancel(),v()}},[o,t,n,c,p,r,g,m,f])}function rx(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Se:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function gs(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function Jf(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(gs(e,o,r));return n.length?()=>{n.forEach(o=>o())}:et}function Hc(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(vr,n),e.style.setProperty(wr,o)}function ms(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(If,n),e.style.setProperty(Df,o)}var Qf=d(E(),1);var em=d(k(),1),bs=function(t){let{direction:n="ltr"}=t,o=Qf.useMemo(()=>({direction:n}),[n]);return(0,em.jsx)(Lc.Provider,{value:o,children:t.children})};var tm={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,l=ue(r),c=l.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Po};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&l?.visualViewport)g={width:l.visualViewport.width,height:l.visualViewport.height};else if(u===l){let y=ie(r);g={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let m=Ye(a),f=t,v=n;m==="left"&&(f=g.width-(t+o.width)),m==="top"&&(v=g.height-(n+o.height));let h=m==="left"?"right":Po.sideX,b=m==="top"?"bottom":Po.sideY;return{x:f,y:v,data:{sideX:h,sideY:b}}}};var nm="data-activation-direction";var _o=d(k(),1),ys={activationDirection:e=>e?{[nm]:e}:null};function vs(e){let{store:t,side:n,children:o}=e,r=Eo(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),l=t.useState("payload"),c=t.useState("mounted"),p=t.useState("popupElement"),u=t.useState("positionerElement"),g=Kf(a?i:null),m=cx(s,l),f=Ke.useRef(null),[v,h]=Ke.useState(null),[b,y]=Ke.useState(null),x=Ke.useRef(null),w=Ke.useRef(null),R=dn(x,!0),S=Vt(),C=Ke.useRef(null),[T,I]=Ke.useState(null),[O,j]=Ke.useState(!1);N(()=>(t.set("adaptiveOrigin",tm),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let Z=U(()=>{x.current?.style.setProperty("animation","none"),x.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),B=U(L=>{x.current?.style.removeProperty("animation"),x.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),L&&I(L)}),_=U(()=>{C.current?.abort();let L=new AbortController;C.current=L,R(()=>{h(null),I(null),f.current=null},L.signal)}),P=Ke.useRef(null);N(()=>{(!a||!c)&&(P.current=null)},[a,c]),N(()=>{if(a&&i&&g&&i!==g&&P.current!==i&&f.current){h(f.current),j(!0);let L=ax(g,i);y(L),P.current=i}},[a,i,g]),N(()=>{v!=null&&(C.current?.abort(),j(!0),S.request(()=>{rm.flushSync(()=>{j(!1)}),_()}))},[m,v,_,S]),N(()=>{let L=x.current;if(!L)return;let ne=ie(L).createElement("div");for(let q of Array.from(L.childNodes))ne.appendChild(q.cloneNode(!0));f.current=ne});let A=v!=null,z;A?z=(0,_o.jsxs)(Ke.Fragment,{children:[(0,_o.jsx)("div",{"data-previous":!0,inert:Co(!0),ref:w,style:{...T?{[vr]:`${T.width}px`,[wr]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,_o.jsx)("div",{"data-current":!0,ref:x,"data-starting-style":O?"":void 0,children:o},m)]}):z=(0,_o.jsx)("div",{"data-current":!0,ref:x,children:o},m),N(()=>{let L=w.current;!L||!v||L.replaceChildren(...Array.from(v.childNodes))},[v]),Zf({popupElement:p,positionerElement:u,mounted:c,content:l,onMeasureLayout:Z,onMeasureLayoutComplete:B,side:n,direction:r});let D={activationDirection:sx(b),transitioning:A};return{children:z,state:D}}function sx(e){if(e)return`${om(e.horizontal,5,"right","left")} ${om(e.vertical,5,"down","up")}`}function om(e,t,n,o){return e>t?n:e<-t?o:""}function ax(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function cx(e,t){let[n,o]=Ke.useState(0),r=Ke.useRef(e),i=Ke.useRef(t),s=Ke.useRef(!1);return N(()=>{let a=r.current,l=i.current,c=e!==a,p=t!==l;c?(o(u=>u+1),s.current=!p):s.current&&p&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Ze={};it(Ze,{Backdrop:()=>nf,Close:()=>rf,Description:()=>af,Handle:()=>yr,Popup:()=>mf,Portal:()=>yf,Root:()=>im,Title:()=>wf,Trigger:()=>Sf,Viewport:()=>Ef,createHandle:()=>Pf});var im=zn(function(t){return ef("dialog",t)});var Ie={};it(Ie,{Arrow:()=>Cm,Backdrop:()=>Pm,Close:()=>Am,Description:()=>Om,Handle:()=>Er,Popup:()=>Rm,Portal:()=>hm,Positioner:()=>ym,Root:()=>dm,Title:()=>_m,Trigger:()=>fm,Viewport:()=>Dm,createHandle:()=>Mm});var Rr=d(E(),1);var ws=d(E(),1),jc=ws.createContext(void 0);function Oe(e){let t=ws.useContext(jc);if(t===void 0&&!e)throw new Error(ye(47));return t}var xr=d(E(),1),sm=d(Bt(),1);var am={...tn,disabled:e=>e.disabled,instantType:e=>e.instantType==="trigger-change"&&!tn.open(e)?void 0:e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,isPressOpenedByTrigger:(e,t)=>e.openChangeReason===M.triggerPress&&tn.isOpenedByTrigger(e,t),isTouchPressOpen:(e,t)=>t&&e.openMethod==="touch"&&e.openChangeReason===M.triggerPress,hasTriggerFocusGuards:(e,t)=>tn.isOpenedByTrigger(e,t)&&!e.focusManagerModal,modal:e=>e.modal,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},xs=class extends xt{constructor(t,n,o){let r=new Mt;super(lm(t,r,n,o),um(r),am)}setOpen=(t,n)=>{let o=n.reason===M.triggerHover,r=n.reason===M.triggerPress&&n.event.detail===0,i=!t&&(n.reason===M.escapeKey||n.reason==null),s=fc(n),a=this.select("activeTriggerId");if(!t&&n.reason===M.closePress&&n.trigger==null&&a!=null&&(n.trigger=this.context.triggerElements.getById(a)??this.select("activeTriggerElement")??void 0),this.context.onOpenChange?.(t,n),n.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let p=lr(this.state,t,n.trigger,s());p.openChangeReason=n.reason,this.update(p)};o?(this.context.stickIfOpen=!0,this.context.stickIfOpenTimeout.start(500,()=>{this.context.stickIfOpen=!1}),sm.flushSync(l)):l();let c;r?c="click":i?c="dismiss":n.reason===M.focusOut&&(c="focus"),this.set("instantType",c)}};function cm(){let e=new Mt,t=new En(Object.freeze(lm(void 0,e)),Object.freeze(um(e)),am);return Object.assign(t,{setOpen:et})}function lm(e,t,n,o=!1){let r={...vo(t,n,o),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return r.open&&e?.mounted===void 0&&(r.mounted=!0),r}function um(e){return{popupRef:xr.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:xr.createRef(),beforeTriggerFocusGuardRef:xr.createRef(),beforeContentFocusGuardRef:xr.createRef(),stickIfOpenTimeout:new ze,stickIfOpen:!0,triggerElements:e}}var Pn=d(k(),1),pm=zn(function({props:t}){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,modal:a=!1,handle:l,triggerId:c,defaultTriggerId:p=null}=t,u=lx(l,{modal:a,open:r,openProp:o,activeTriggerId:p,triggerIdProp:c});u.useControlledProp("openProp",o),u.useControlledProp("triggerIdProp",c);let g=u.useState("open"),m=u.useState("mounted"),f=u.useState("payload");u.useContextCallback("onOpenChange",i),u.useContextCallback("onOpenChangeComplete",s),Fi(u,g),mo(u);let{forceUnmount:v}=go(g,u,()=>{u.context.stickIfOpen=!0,u.set("openChangeReason",null)});u.useSyncedValues({modal:a}),Rr.useEffect(()=>{g||u.context.stickIfOpenTimeout.clear()},[u,g]),Rr.useImperativeHandle(t.actionsRef,()=>({unmount:v,close:()=>u.setOpen(!1,X(M.imperativeAction))}),[v,u]);let h=g||m||l!=null;return(0,Pn.jsxs)(jc.Provider,{value:u,children:[l&&(0,Pn.jsx)(po,{handle:l,store:u}),h&&(0,Pn.jsx)(ux,{store:u,modal:a}),typeof n=="function"?n({payload:f}):n]})});function dm(e){return Oe(!0)?(0,Pn.jsx)(pm,{props:e}):(0,Pn.jsx)(cc,{children:(0,Pn.jsx)(pm,{props:e})})}function lx(e,t){let n=uo((o,r)=>new xs(t,o,r));return Rr.useEffect(()=>n.context.stickIfOpenTimeout.disposeEffect(),[n]),n}function ux({store:e,modal:t}){let n=e.useState("floatingRootContext"),o=Wn(n,{outsidePressEvent:{mouse:t==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}}),r=o.reference,i=o.floating;return ho(e,{activeTriggerProps:r,inactiveTriggerProps:r,popupProps:i}),null}var Sr=d(E(),1);var ko=d(k(),1),fm=yo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,handle:l,payload:c,openOnHover:p=!1,delay:u=300,closeDelay:g=0,id:m,...f}=t,v=Oe(!0),b=wo(l)??v;if(!b)throw new Error(ye(74));let y=st(m),x=b.useState("isTriggerActive",y),w=b.useState("floatingRootContext"),R=b.useState("isOpenedByTrigger",y),S=b.useState("triggerPopupId",y),C=Sr.useRef(null),{registerTrigger:T,isMountedByThisTrigger:I}=fo(y,C,b,{payload:c,disabled:s,openOnHover:p,closeDelay:g}),O=b.useState("isPressOpenedByTrigger",y),j=b.useState("isTouchPressOpen",p),Z=b.useState("hasTriggerFocusGuards",y),B=dr(w,{enabled:!s&&p&&!j,mouseOnly:!0,move:!1,handleClose:fr(),restMs:u,delay:{close:g},triggerElementRef:C,isActiveTrigger:x,isClosing:()=>b.select("transitionStatus")==="ending"}),_=U(()=>b.context.stickIfOpen),P=cr(w,{stickIfOpen:_}),A=as(()=>b.select("open"),W=>{b.set("openMethod",W)}),z=b.useState("triggerProps",I),{getButtonProps:D,buttonRef:L}=At({disabled:s,native:a}),ne={open(W){return O?bp.open(W):ao.open(W)}},{handlePreFocusGuardFocus:q,handleFocusTargetFocus:me}=Yf(b,C),H=te("button",t,{state:{disabled:s,open:R},ref:[L,n,T,C],props:[P.reference,B,z,A,{[co]:"",id:y,"aria-haspopup":"dialog","aria-expanded":R,"aria-controls":S},f,D],stateAttributesMapping:ne}),Q=(0,ko.jsx)(Sr.Fragment,{children:H},y);return Z?(0,ko.jsxs)(Sr.Fragment,{children:[(0,ko.jsx)(Qt,{ref:b.context.beforeTriggerFocusGuardRef,onFocus:q}),Q,(0,ko.jsx)(Qt,{ref:b.context.triggerFocusTargetRef,onFocus:me})]}):Q});var gm=d(E(),1);var Rs=d(E(),1),Uc=Rs.createContext(void 0);function mm(){let e=Rs.useContext(Uc);if(e===void 0)throw new Error(ye(45));return e}var $c=d(k(),1),hm=gm.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Oe().useState("mounted")||o?(0,$c.jsx)(Uc.Provider,{value:o,children:(0,$c.jsx)(rr,{ref:n,...r})}):null});var bm=d(E(),1);var Ss=d(E(),1),Wc=Ss.createContext(void 0);function Oo(){let e=Ss.useContext(Wc);if(!e)throw new Error(ye(46));return e}var Cr=d(k(),1),ym=bm.forwardRef(function(t,n){let{render:o,className:r,style:i,anchor:s,positionMethod:a,side:l,align:c,sideOffset:p,alignOffset:u,collisionBoundary:g="clipping-ancestors",collisionPadding:m,arrowPadding:f,sticky:v,disableAnchorTracking:h=!1,collisionAvoidance:b=Ai,...y}=t,x=Oe(),w=mm(),R=sc(),S=x.useState("floatingRootContext"),C=x.useState("mounted"),T=x.useState("open"),I=x.useState("openChangeReason"),O=x.useState("activeTriggerElement"),j=x.useState("modal"),Z=x.useState("openMethod"),B=x.useState("positionerElement"),_=x.useState("instantType"),P=x.useState("transitionStatus"),A=x.useState("adaptiveOrigin"),z=ps({anchor:s,floatingRootContext:S,positionMethod:a,mounted:C,side:l,sideOffset:p,align:c,alignOffset:u,arrowPadding:f,collisionBoundary:g,collisionPadding:m,sticky:v,disableAnchorTracking:h,keepMounted:w,nodeId:R,collisionAvoidance:b,adaptiveOrigin:A}),D=S.useState("domReferenceElement");zf({store:x,domReference:D,positionerElement:B,open:T});let L=j===!0&&I!==M.triggerHover;Uf(T&&L,Z==="touch",B,O);let ne=x.useStateSetter("positionerElement"),q={open:T,side:z.side,align:z.align,anchorHidden:z.anchorHidden,instant:_},me=ds(t,q,{styles:z.positionerStyles,transitionStatus:P,props:y,refs:[n,ne],hidden:!C,inert:!T});return(0,Cr.jsxs)(Wc.Provider,{value:z,children:[C&&L&&(0,Cr.jsx)(ss,{inert:Co(!T),cutout:O}),(0,Cr.jsx)(ac,{id:R,children:me})]})});var xm=d(E(),1);var Tn=d(E(),1);var zc=Tn.createContext(void 0);function vm(){let[e,t]=Tn.useState(0),n=U(()=>(t(r=>r+1),()=>{t(r=>Math.max(0,r-1))}));return{context:Tn.useMemo(()=>({register:n}),[n]),hasClosePart:e>0}}function wm(){let e=Tn.useContext(zc);N(()=>e?.register(),[e])}var Gc=d(k(),1),Rm=xm.forwardRef(function(t,n){let{render:o,className:r,style:i,initialFocus:s,finalFocus:a,...l}=t,c=Oe(),p=Oo(),u=Wf(!0)!=null,{context:g,hasClosePart:m}=vm(),f=c.useState("open"),v=c.useState("openMethod"),h=c.useState("instantType"),b=c.useState("transitionStatus"),y=c.useState("popupProps"),x=c.useState("titleElementId"),w=c.useState("descriptionElementId"),R=c.useState("modal"),S=c.useState("mounted"),C=c.useState("openChangeReason"),T=c.useState("activeTriggerElement"),I=c.useState("floatingRootContext"),O=I.useState("floatingId"),j=c.useState("disabled"),Z=c.useState("openOnHover"),B=c.useState("closeDelay");fn({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}}),pr(I,{enabled:Z&&!j,closeDelay:B});let _=s===void 0?Li(c.context.popupRef):s,P=R!==!1&&m;c.useSyncedValue("focusManagerModal",P);let A=c.useStateSetter("popupElement"),z={open:f,side:p.side,align:p.align,instant:h,transitionStatus:b},D=te("div",t,{state:z,ref:[n,c.context.popupRef,A],props:[y,{id:O,role:"dialog",...lo,"aria-labelledby":x,"aria-describedby":w,onKeyDown(L){u&&rs.has(L.key)&&L.stopPropagation()}},To(b),l],stateAttributesMapping:bn});return(0,Gc.jsx)(sr,{context:I,openInteractionType:v,modal:P,disabled:!S||C===M.triggerHover,initialFocus:_,returnFocus:a,restoreFocus:"popup",getInsideElements:()=>[c.context.beforeTriggerFocusGuardRef.current],previousFocusableElement:ae(T)?T:void 0,nextFocusableElement:c.context.triggerFocusTargetRef,beforeContentFocusGuardRef:c.context.beforeContentFocusGuardRef,children:(0,Gc.jsx)(zc.Provider,{value:g,children:D})})});var Sm=d(E(),1);var Cm=Sm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=Oe().useState("open"),{arrowRef:c,side:p,align:u,arrowUncentered:g,arrowStyles:m}=Oo();return te("div",t,{state:{open:l,side:p,align:u,uncentered:g},ref:[n,c],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Zt})});var Em=d(E(),1);var Pm=Em.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=a.useState("open"),c=a.useState("mounted"),p=a.useState("transitionStatus"),u=a.useState("openChangeReason");return te("div",t,{state:{open:l,transitionStatus:p},ref:n,props:[{role:"presentation",hidden:!c,style:{pointerEvents:u===M.triggerHover?"none":void 0,userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:bn})});var Tm=d(E(),1);var _m=Tm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("titleElementId",l),te("h2",t,{ref:n,props:[{id:l},s]})});var km=d(E(),1);var Om=km.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("descriptionElementId",l),te("p",t,{ref:n,props:[{id:l},s]})});var Nm=d(E(),1);var Am=Nm.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,{buttonRef:c,getButtonProps:p}=At({disabled:s,focusableWhenDisabled:!1,native:a}),u=Oe();return wm(),te("button",t,{ref:[n,c],props:[{onClick(m){u.setOpen(!1,X(M.closePress,m.nativeEvent))}},l,p]})});var Im=d(E(),1);var Dm=Im.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=Oe(),{side:c}=Oo(),p=l.useState("instantType"),{children:u,state:g}=vs({store:l,side:c,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:p};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:ys})});var Er=class extends Sn{constructor(){super(cm(),"Popover")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Mm(){return new Er}var Cs=d(E(),1),Lm=d(Bt(),1);var Fm=d(k(),1),Bm=Cs.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...l}=t,{node:c,subtree:p}=Ii({container:r,ref:n,componentProps:t,elementProps:l});return!p&&!c?null:(0,Fm.jsxs)(Cs.Fragment,{children:[p,c&&Lm.createPortal(o,c)]})});var Ct={};it(Ct,{Arrow:()=>og,Handle:()=>Tr,Popup:()=>tg,Portal:()=>Jm,Positioner:()=>Qm,Provider:()=>ig,Root:()=>Wm,Trigger:()=>qm,Viewport:()=>ag,createHandle:()=>cg});var No=d(E(),1);var Es=d(E(),1),Yc=Es.createContext(void 0);function St(e){let t=Es.useContext(Yc);if(t===void 0&&!e)throw new Error(ye(72));return t}var Vm=d(E(),1);var Hm={...tn,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Ps=class extends xt{constructor(t,n,o){let r=new Mt;super(Um(t,r,n,o),$m(r),Hm)}setOpen=(t,n)=>{rd(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,X(M.triggerPress,t))}};function jm(){let e=new Mt,t=new En(Object.freeze(Um(void 0,e)),Object.freeze($m(e)),Hm);return Object.assign(t,{setOpen:et,cancelPendingOpen:et})}function Um(e,t,n,o=!1){return{...vo(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function $m(e){return{popupRef:Vm.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var Pr=d(k(),1),Wm=zn(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:l,onOpenChangeComplete:c,handle:p,triggerId:u,defaultTriggerId:g=null,children:m}=t,f=uo((j,Z)=>new Ps({open:o,openProp:r,activeTriggerId:g,triggerIdProp:u},j,Z));f.useControlledProp("openProp",r),f.useControlledProp("triggerIdProp",u),f.useContextCallback("onOpenChange",l),f.useContextCallback("onOpenChangeComplete",c);let v=f.useState("open"),h=!n&&v,b=f.useState("activeTriggerId"),y=f.useState("mounted"),x=f.useState("payload");f.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),mo(f,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:R}=go(h,f),S=f.useState("isInstantPhase"),C=f.useState("instantType"),T=f.useState("lastOpenChangeReason"),I=No.useRef(null);N(()=>{v&&n&&f.setOpen(!1,X(M.disabled))},[v,n,f]),N(()=>{R==="ending"&&T===M.none||R!=="ending"&&S?(C!=="delay"&&(I.current=C),f.set("instantType","delay")):I.current!==null&&(f.set("instantType",I.current),I.current=null)},[R,S,T,C,f]),N(()=>{h&&b==null&&f.set("payload",void 0)},[f,b,h]),No.useImperativeHandle(a,()=>({unmount:w,close:()=>f.setOpen(!1,X(M.imperativeAction))}),[w,f]);let O=h||y||!n&&s!=="none";return(0,Pr.jsxs)(Yc.Provider,{value:f,children:[p&&(0,Pr.jsx)(po,{handle:p,store:f}),O&&(0,Pr.jsx)(px,{store:f,disabled:n,trackCursorAxis:s}),typeof m=="function"?m({payload:x}):m]})});function px({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Wn(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=uc(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=No.useMemo(()=>tt(i.reference,r.reference),[i.reference,r.reference]);return ho(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Se}),null}var _s=d(E(),1);var Ts=d(E(),1),qc=Ts.createContext(void 0);function zm(){return Ts.useContext(qc)}var Gm="data-base-ui-tooltip-trigger";function Ym(e){let t=Ce(e);return re(t)?t:null}var qm=yo(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:l,delay:c,closeOnClick:p=!0,closeDelay:u,id:g,...m}=t,f=St(!0),h=wo(s)??f;if(!h)throw new Error(ye(82));let b=st(g),y=h.useState("isTriggerActive",b),x=h.useState("isOpenedByTrigger",b),w=h.useState("floatingRootContext"),R=_s.useRef(null),S=u??0,{registerTrigger:C,isMountedByThisTrigger:T}=fo(b,R,h,{payload:a,closeOnClick:p,closeDelay:S}),I=zm(),{activeIdRef:O,delayRef:j,isInstantPhase:Z,hasProvider:B}=Ya(w,{open:x}),_=Ro(w);h.useSyncedValue("isInstantPhase",Z);let P=h.useState("disabled"),A=l??P,z=Fe(A),D=h.useState("trackCursorAxis"),L=h.useState("disableHoverablePopup"),ne=_s.useRef(!1),q=Ge(),me=_s.useRef(void 0);function Re(){return B&&O.current!=null?0:c??I??600}function H(se){let Te=R.current;if(!Te||!se)return!1;let Y=Jt(se,`[${Gm}]`);return Y!==null&&Y!==Te&&$(Te,Y)}function Q(se){let Te=H(se);return ne.current=Te,Te&&(_.openChangeTimeout.clear(),_.restTimeout.clear(),_.restTimeoutPending=!1,q.clear()),Te}let W=dr(w,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!L&&D!=="both"?fr():null,restMs:Re,delay(){return u==null&&B?{close:It(j.current,"close")}:{close:S}},triggerElementRef:R,isActiveTrigger:y,isClosing:()=>h.select("transitionStatus")==="ending",shouldOpen(){return!ne.current}}),J=wc(w,{enabled:!A}).reference,we=se=>{let Te=ne.current,Y=Ym(se),ce=Q(Y),pe=R.current,De=pe&&Y&&$(pe,Y);if(ce&&h.select("open")&&h.select("lastOpenChangeReason")===M.triggerHover){h.setOpen(!1,X(M.triggerHover,se));return}if(Te&&!ce&&De&&!z.current&&!h.select("open")&&pe&&ft(me.current)){let He=()=>{!ne.current&&!z.current&&!h.select("open")&&h.setOpen(!0,X(M.triggerHover,se,pe))},K=Re();K===0?(q.clear(),He()):q.start(K,He)}},G=h.useState("appliedTriggerProps",T||D!=="none");return te("button",t,{state:{open:x},ref:[n,C,R],props:[W,J,G,{onMouseOver(se){we(se.nativeEvent)},onFocus(se){H(Ym(se.nativeEvent))&&se.preventBaseUIHandler()},onMouseLeave(){ne.current=!1,q.clear(),me.current=void 0},onPointerEnter(se){me.current=se.pointerType},onPointerDown(se){me.current=se.pointerType,h.set("closeOnClick",p),p&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},onClick(se){p&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},id:b,[Ko]:A?"":void 0,[Gm]:A?void 0:""},m],stateAttributesMapping:ao})});var Xm=d(E(),1);var ks=d(E(),1),Kc=ks.createContext(void 0);function Km(){let e=ks.useContext(Kc);if(e===void 0)throw new Error(ye(70));return e}var Xc=d(k(),1),Jm=Xm.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return St().useState("mounted")||o?(0,Xc.jsx)(Kc.Provider,{value:o,children:(0,Xc.jsx)(Bm,{ref:n,...r})}):null});var Ns=d(E(),1);var Os=d(E(),1),Jc=Os.createContext(void 0);function Ao(){let e=Os.useContext(Jc);if(e===void 0)throw new Error(ye(71));return e}var Zm=d(k(),1),Qm=Ns.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:l="center",sideOffset:c=0,alignOffset:p=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:m=5,sticky:f=!1,disableAnchorTracking:v=!1,collisionAvoidance:h=Ai,style:b,...y}=t,x=St(),w=Km(),R=x.useState("open"),S=x.useState("mounted"),C=x.useState("trackCursorAxis"),T=x.useState("disableHoverablePopup"),I=x.useState("floatingRootContext"),O=x.useState("instantType"),j=x.useState("transitionStatus"),Z=x.useState("adaptiveOrigin"),B=ps({anchor:i,positionMethod:s,floatingRootContext:I,mounted:S,side:a,sideOffset:c,align:l,alignOffset:p,collisionBoundary:u,collisionPadding:g,sticky:f,arrowPadding:m,disableAnchorTracking:v,keepMounted:w,collisionAvoidance:h,adaptiveOrigin:Z}),_=Ns.useMemo(()=>({open:R,side:B.side,align:B.align,anchorHidden:B.anchorHidden,instant:C!=="none"?"tracking-cursor":O}),[R,B.side,B.align,B.anchorHidden,C,O]),P=ds(t,_,{styles:B.positionerStyles,transitionStatus:j,props:y,refs:[n,x.useStateSetter("positionerElement")],hidden:!S,inert:!R||C==="both"||T});return(0,Zm.jsx)(Jc.Provider,{value:B,children:P})});var eg=d(E(),1);var tg=eg.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{side:l,align:c}=Ao(),p=a.useState("open"),u=a.useState("instantType"),g=a.useState("transitionStatus"),m=a.useState("popupProps"),f=a.useState("floatingRootContext"),v=a.useState("disabled"),h=a.useState("closeDelay");fn({open:p,ref:a.context.popupRef,onComplete(){p&&a.context.onOpenChangeComplete?.(!0)}}),pr(f,{enabled:!v,closeDelay:h});let b=a.useStateSetter("popupElement");return te("div",t,{state:{open:p,side:l,align:c,instant:u,transitionStatus:g},ref:[n,a.context.popupRef,b],props:[lo,m,To(g),s],stateAttributesMapping:bn})});var ng=d(E(),1);var og=ng.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{arrowRef:l,side:c,align:p,arrowUncentered:u,arrowStyles:g}=Ao(),m=a.useState("open"),f=a.useState("instantType");return te("div",t,{state:{open:m,side:c,align:p,uncentered:u,instant:f},ref:[n,l],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Zt})});var rg=d(E(),1);var Zc=d(k(),1),ig=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=rg.useMemo(()=>({open:n,close:o}),[n,o]);return(0,Zc.jsx)(qc.Provider,{value:n,children:(0,Zc.jsx)(Ga,{delay:i,timeoutMs:r,children:t.children})})};var sg=d(E(),1);var ag=sg.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=St(),c=Ao(),p=l.useState("instantType"),{children:u,state:g}=vs({store:l,side:c.side,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:p};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:ys})});var Tr=class extends Sn{constructor(){super(jm(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function cg(){return new Tr}function _n(e){return te(e.defaultTagName??"div",e,e)}var Ds=d(le(),1),gg=d(nn(),1);import{speak as xx}from"@wordpress/a11y";var dg=d(le(),1);var Qc="data-wp-hash";function el(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fx(document)),e.__wpStyleRuntime}function dx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Qc}]`))if(n.getAttribute(Qc)===t)return!0;return!1}function pg(e,t,n){if(!e.head)return;let o=el(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(dx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Qc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fx(e){let t=el();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)pg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mx(e,t){let n=el();n.styles.set(e,t);for(let o of n.documents.keys())pg(o,e,t)}typeof process>"u",mx("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var tl={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var nl=d(k(),1),ol=(0,dg.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,nl.jsx)("svg",{className:ge(tl.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,nl.jsx)("path",{className:tl.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var rl="data-wp-hash";function il(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hx(document)),e.__wpStyleRuntime}function gx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${rl}]`))if(n.getAttribute(rl)===t)return!0;return!1}function fg(e,t,n){if(!e.head)return;let o=il(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(rl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hx(e){let t=il();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)fg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bx(e,t){let n=il();n.styles.set(e,t);for(let o of n.documents.keys())fg(o,e,t)}typeof process>"u",bx("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var lt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var sl="data-wp-hash";function al(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vx(document)),e.__wpStyleRuntime}function yx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sl}]`))if(n.getAttribute(sl)===t)return!0;return!1}function mg(e,t,n){if(!e.head)return;let o=al(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vx(e){let t=al();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)mg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wx(e,t){let n=al();n.styles.set(e,t);for(let o of n.documents.keys())mg(o,e,t)}typeof process>"u",wx("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Is={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Ms=d(k(),1),hg=(0,Ds.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:l=(0,gg.__)("Loading"),children:c,...p},u){let g=ge(Dn.button,mn["box-sizing"],Is["outset-ring--focus-except-active"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],a&&lt["is-loading"],r);return(0,Ds.useEffect)(()=>{a&&l&&xx(l)},[a,l]),(0,Ms.jsxs)(Fc,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??a,...p,children:[c,a&&n!=="unstyled"&&(0,Ms.jsx)(ol,{className:lt.spinner})]})});var xg=d(le(),1);var yg=d(le(),1),vg=d(Lt(),1),wg=d(k(),1),Yt=(0,yg.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,wg.jsx)(vg.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})});var Rg=d(k(),1),_r=(0,xg.forwardRef)(function({className:t,icon:n,...o},r){return(0,Rg.jsx)(Yt,{ref:r,icon:n,className:ge(lt.icon,t),size:24,...o})});_r.displayName="Button.Icon";var kn=Object.assign(hg,{Icon:_r});var Ls=d(Lt(),1),cl=d(k(),1),ll=(0,cl.jsx)(Ls.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cl.jsx)(Ls.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})});var Fs=d(Lt(),1),ul=d(k(),1),pl=(0,ul.jsx)(Fs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ul.jsx)(Fs.Path,{d:"M10 6.5L15 12L10 17.5"})});var Bs=d(Lt(),1),dl=d(k(),1),fl=(0,dl.jsx)(Bs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dl.jsx)(Bs.Path,{d:"M5 19L19 5M19 19L5 5"})});var Vs=d(Lt(),1),ml=d(k(),1),gl=(0,ml.jsx)(Vs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ml.jsx)(Vs.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})});var on=d(Lt(),1),rn=d(k(),1),hl=(0,rn.jsxs)(on.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rn.jsx)(on.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,rn.jsx)(on.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,rn.jsx)(on.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,rn.jsx)(on.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,rn.jsx)(on.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,rn.jsx)(on.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]});var kr=d(Lt(),1),Or=d(k(),1),bl=(0,Or.jsxs)(kr.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Or.jsx)(kr.Path,{d:"M5 19.25H12"}),(0,Or.jsx)(kr.Path,{d:"M10 15L7.5 15.5L8 13L16 5L18 7L10 15Z",fill:"currentColor"})]});var Hs=d(Lt(),1),yl=d(k(),1),js=(0,yl.jsx)(Hs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yl.jsx)(Hs.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})});var Us=d(Lt(),1),vl=d(k(),1),wl=(0,vl.jsx)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vl.jsx)(Us.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var $s=d(Lt(),1),xl=d(k(),1),Rl=(0,xl.jsx)($s.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xl.jsx)($s.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})});var Nr=d(le(),1),zs=d(nn(),1);var Eg=d(le(),1);var Sl="data-wp-hash";function Cl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sx(document)),e.__wpStyleRuntime}function Rx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Sl}]`))if(n.getAttribute(Sl)===t)return!0;return!1}function Sg(e,t,n){if(!e.head)return;let o=Cl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Rx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Sl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sx(e){let t=Cl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Sg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cx(e,t){let n=Cl();n.styles.set(e,t);for(let o of n.documents.keys())Sg(o,e,t)}typeof process>"u",Cx("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var Cg={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var El=(0,Eg.forwardRef)(function({render:t,...n},o){return _n({render:t,ref:o,props:tt({className:Cg["visually-hidden"]},n,{"data-visually-hidden":""})})});var Ws=d(k(),1);function Pg({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Nr.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Tg=(0,Nr.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Ws.jsx)(El,{id:t,"aria-hidden":"true",render:(0,Ws.jsx)("span",{ref:o}),children:(0,zs.sprintf)((0,zs.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),_g=(0,Nr.forwardRef)(function({className:t,shortcut:n},o){return(0,Ws.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var Og=d(le(),1);var Pl="data-wp-hash";function Tl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Px(document)),e.__wpStyleRuntime}function Ex(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Pl}]`))if(n.getAttribute(Pl)===t)return!0;return!1}function kg(e,t,n){if(!e.head)return;let o=Tl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ex(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Pl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Px(e){let t=Tl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tx(e,t){let n=Tl();n.styles.set(e,t);for(let o of n.documents.keys())kg(o,e,t)}typeof process>"u",Tx("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var _l={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var Ar=(0,Og.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return _n({render:n,defaultTagName:"span",ref:i,props:tt(r,{className:ge(_l.text,Dn.heading,Dn.p,_l[t],o)})})});var Ng=d(le(),1);function Io(e,t,n){return(0,Ng.cloneElement)(e??t,{children:n})}var kl="data-wp-hash";function Ol(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kx(document)),e.__wpStyleRuntime}function _x(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${kl}]`))if(n.getAttribute(kl)===t)return!0;return!1}function Ag(e,t,n){if(!e.head)return;let o=Ol(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_x(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(kl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kx(e){let t=Ol();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ag(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ox(e,t){let n=Ol();n.styles.set(e,t);for(let o of n.documents.keys())Ag(o,e,t)}typeof process>"u",Ox("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var Nl={slot:"_9e7887c25dedb459__slot"};var Ig="data-wp-compat-overlay-slot";function Nx(){return typeof document>"u"?null:document}function Ax(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var qt=null;function Al(e){return e.setAttribute("aria-hidden","false"),e}function Ix(e){let t=e.createElement("div");return t.setAttribute(Ig,""),Nl.slot&&t.classList.add(Nl.slot),e.body.appendChild(t),t}function Gs(){if(typeof window>"u"||!Ax()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Nx();if(!e||!e.body)return;if(qt&&qt.ownerDocument===e&&qt.isConnected)return Al(qt);let t=e.querySelector(`[${Ig}]`);return t instanceof HTMLDivElement?(qt=Al(t),qt):(qt?.isConnected&&qt.remove(),qt=Al(Ix(e)),qt)}var Dg=d(nn(),1),Mg=d(k(),1);function Ys({children:e}){return(0,Mg.jsx)(bs,{direction:(0,Dg.isRTL)()?"rtl":"ltr",children:e})}var Do=d(le(),1);function Lg({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,Do.useRef)(null),i=e??r,[s,a]=(0,Do.useState)(t??!1),l=o??s;return(0,Do.useEffect)(()=>{if(!l)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[l,i]),{actionsRef:i,onOpenChange(c,p){n?.(c,p),p.isCanceled||a(c)}}}var Wg=d(le(),1);var Fg=d(le(),1);var Bg=d(k(),1),Vg=(0,Fg.forwardRef)(function({container:t,...n},o){return(0,Bg.jsx)(Ct.Portal,{container:t===void 0?Gs():t,...n,ref:o})});var jg=d(le(),1);var Il="data-wp-hash";function Dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mx(document)),e.__wpStyleRuntime}function Dx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Il}]`))if(n.getAttribute(Il)===t)return!0;return!1}function Hg(e,t,n){if(!e.head)return;let o=Dl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Dx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Il,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mx(e){let t=Dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Hg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Lx(e,t){let n=Dl();n.styles.set(e,t);for(let o of n.documents.keys())Hg(o,e,t)}typeof process>"u",Lx("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var qs={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var Ug=d(k(),1),$g=(0,jg.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,Ug.jsx)(Ct.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ge(mn["box-sizing"],qs.positioner,n)})});var Ks=d(k(),1),Ml=(0,Wg.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Ks.jsx)(Ct.Popup,{ref:s,className:ge(qs.popup,r),...i,children:o}),l=Io(n,(0,Ks.jsx)($g,{}),a);return Io(t,(0,Ks.jsx)(Vg,{}),l)});var zg=d(le(),1),Gg=d(k(),1),Ll=(0,zg.forwardRef)(function(t,n){return(0,Gg.jsx)(Ct.Trigger,{ref:n,...t})});var Fl=d(k(),1);function Bl(e){return(0,Fl.jsx)(Ys,{children:(0,Fl.jsx)(Ct.Root,{...e})})}var qg=d(le(),1),Kg=d(nn(),1);var Vl="data-wp-hash";function Hl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Vx(document)),e.__wpStyleRuntime}function Bx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Vl}]`))if(n.getAttribute(Vl)===t)return!0;return!1}function Yg(e,t,n){if(!e.head)return;let o=Hl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bx(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Vl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Vx(e){let t=Hl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Yg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hx(e,t){let n=Hl();n.styles.set(e,t);for(let o of n.documents.keys())Yg(o,e,t)}typeof process>"u",Hx("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var qn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Kn=d(k(),1),Ir=(0,qg.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...l},c){let p=r||/^_blank$/i.test(i??"");return _n({render:s,defaultTagName:"a",ref:c,props:tt(l,{className:ge(Dn.a,mn["box-sizing"],Is["outset-ring--focus-except-active"],n!=="unstyled"&&qn.link,n!=="unstyled"&&p&&qn["link-with-icon"],n!=="unstyled"&&qn[`is-${o}`],n==="unstyled"&&qn["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Kn.jsxs)(Kn.Fragment,{children:[p&&n!=="unstyled"?(0,Kn.jsx)("span",{className:qn["link-contents"],children:t}):t,p&&(0,Kn.jsx)("span",{className:qn["link-icon"],role:"img","aria-label":(0,Kg.__)("(opens in a new tab)")})]})})})});var ih=d(le(),1);var jx=["input:not([inert]):not([inert] *)","select:not([inert]):not([inert] *)","textarea:not([inert]):not([inert] *)","a[href]:not([inert]):not([inert] *)","area[href]:not([inert]):not([inert] *)","button:not([inert]):not([inert] *)","[tabindex]:not(slot):not([inert]):not([inert] *)","audio[controls]:not([inert]):not([inert] *)","video[controls]:not([inert]):not([inert] *)",'[contenteditable=""]:not([inert]):not([inert] *)','[contenteditable="true" i]:not([inert]):not([inert] *)','[contenteditable="plaintext-only" i]:not([inert]):not([inert] *)',"details>summary:first-of-type:not([inert]):not([inert] *)","details:not([inert]):not([inert] *)"],jl=jx.join(","),Zg=typeof Element>"u",Dr=Zg?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,Qg=!Zg&&Element.prototype.getRootNode?function(e){return e==null||e.getRootNode==null?void 0:e.getRootNode()}:function(e){return e?.ownerDocument},Xs=function(t,n){n===void 0&&(n=!0);var o=!!(t!=null&&t.hasAttribute!=null&&t.hasAttribute("inert")),r=o||n&&t&&(typeof t.closest=="function"?t.closest("[inert]"):Xs(t.parentNode));return r};var Ux=function(t){var n,o=t==null||t.getAttribute==null||(n=t.getAttribute("contenteditable"))==null?void 0:n.toLowerCase();return o===""||o==="true"||o==="plaintext-only"},$x=function(t,n,o){if(Xs(t))return[];var r=Array.prototype.slice.apply(t.querySelectorAll(jl));return n&&Dr.call(t,jl)&&r.unshift(t),r=r.filter(o),r},Ul=function(t,n,o){for(var r=[],i=Array.from(t);i.length;){var s=i.shift();if(!Xs(s,!1))if(s.tagName==="SLOT"){var a=s.assignedElements(),l=a.length?a:s.children,c=Ul(l,!0,o);o.flatten?r.push.apply(r,c):r.push({scopeParent:s,candidates:c})}else{var p=Dr.call(s,jl);p&&o.filter(s)&&(n||!t.includes(s))&&r.push(s);var u=s.shadowRoot||typeof o.getShadowRoot=="function"&&o.getShadowRoot(s),g=!Xs(u,!1)&&(!o.shadowRootFilter||o.shadowRootFilter(s));if(u&&g){var m=Ul(u===!0?s.children:u.children,!0,o);o.flatten?r.push.apply(r,m):r.push({scopeParent:s,candidates:m})}else i.unshift.apply(i,s.children)}}return r},eh=function(t){return!isNaN(parseInt(t.getAttribute("tabindex"),10))},th=function(t){if(!t)throw new Error("No node provided");return t.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName)||Ux(t))&&!eh(t)?0:t.tabIndex},Wx=function(t,n){var o=th(t);return o<0&&n&&!eh(t)?0:o},zx=function(t,n){return t.tabIndex===n.tabIndex?t.documentOrder-n.documentOrder:t.tabIndex-n.tabIndex},nh=function(t){return t.tagName==="INPUT"},Gx=function(t){return nh(t)&&t.type==="hidden"},Yx=function(t){var n=t.tagName==="DETAILS"&&Array.prototype.slice.apply(t.children).some(function(o){return o.tagName==="SUMMARY"});return n},qx=function(t,n){for(var o=0;o<t.length;o++)if(t[o].checked&&t[o].form===n)return t[o]},Kx=function(t){if(!t.name)return!0;var n=t.form||Qg(t),o=function(a){return n.querySelectorAll('input[type="radio"][name="'+a+'"]')},r;if(typeof window<"u"&&typeof window.CSS<"u"&&typeof window.CSS.escape=="function")r=o(window.CSS.escape(t.name));else try{r=o(t.name)}catch(s){return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",s.message),!1}var i=qx(r,t.form);return!i||i===t},Xx=function(t){return nh(t)&&t.type==="radio"},Jx=function(t){return Xx(t)&&!Kx(t)},Xg=function(t){var n=t.getBoundingClientRect(),o=n.width,r=n.height;return o===0&&r===0},Zx=function(t,n){var o=n.displayCheck,r=n.getShadowRoot;if(o==="full-native"&&"checkVisibility"in t){var i=t.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});return!i}var s=getComputedStyle(t),a=s.visibility;if(a==="hidden"||a==="collapse")return!0;var l=Dr.call(t,"details>summary:first-of-type"),c=l?t.parentElement:t;if(Dr.call(c,"details:not([open]) *"))return!0;if(!o||o==="full"||o==="full-native"||o==="legacy-full"){if(typeof r=="function"){for(var p=t;t;){var u=t.parentElement,g=Qg(t);if(u&&!u.shadowRoot&&r(u)===!0)return Xg(t);t.assignedSlot?t=t.assignedSlot:!u&&g!==t.ownerDocument?t=g.host:t=u}t=p}if(t.isConnected)return!t.getClientRects().length;if(o!=="legacy-full")return!0}else if(o==="non-zero-area")return Xg(t);return!1},Qx=function(t){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))for(var n=t.parentElement;n;){if(n.tagName==="FIELDSET"&&n.disabled){for(var o=0;o<n.children.length;o++){var r=n.children.item(o);if(r.tagName==="LEGEND")return Dr.call(n,"fieldset[disabled] *")?!0:!r.contains(t)}return!0}n=n.parentElement}return!1},eR=function(t,n){return!(n.disabled||Gx(n)||Zx(n,t)||Yx(n)||Qx(n))},Jg=function(t,n){return!(Jx(n)||th(n)<0||!eR(t,n))},tR=function(t){var n=parseInt(t.getAttribute("tabindex"),10);return!!(isNaN(n)||n>=0)},oh=function(t){var n=[],o=[];return t.forEach(function(r,i){var s=!!r.scopeParent,a=s?r.scopeParent:r,l=Wx(a,s),c=s?oh(r.candidates):a;l===0?s?n.push.apply(n,c):n.push(a):o.push({documentOrder:i,tabIndex:l,item:r,isScope:s,content:c})}),o.sort(zx).reduce(function(r,i){return i.isScope?r.push.apply(r,i.content):r.push(i.content),r},[]).concat(n)},rh=function(t,n){n=n||{};var o;return n.getShadowRoot?o=Ul([t],n.includeContainer,{filter:Jg.bind(null,n),flatten:!1,getShadowRoot:n.getShadowRoot,shadowRootFilter:tR}):o=$x(t,n.includeContainer,Jg.bind(null,n)),oh(o)};var nR=()=>({getShadowRoot:!0,displayCheck:typeof ResizeObserver=="function"&&ResizeObserver.toString().includes("[native code]")?"full":"none"});function sh({initialFocus:e,deprioritizedAttributes:t}){let n=(0,ih.useRef)(null),o=e;return(e===void 0||e===!0)&&(o=r=>{if(r==="touch")return n.current??!0;let i=n.current;if(!i)return!0;let s=rh(i,nR());for(let a of s)if(a instanceof HTMLElement&&!t.some(l=>a.hasAttribute(l)))return a;return!0}),{resolvedInitialFocus:o,popupRef:n}}var lh=d(le(),1);var $l="data-wp-hash";function Wl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rR(document)),e.__wpStyleRuntime}function oR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$l}]`))if(n.getAttribute($l)===t)return!0;return!1}function ah(e,t,n){if(!e.head)return;let o=Wl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(oR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($l,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function rR(e){let t=Wl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ah(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function iR(e,t){let n=Wl();n.styles.set(e,t);for(let o of n.documents.keys())ah(o,e,t)}typeof process>"u",iR("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var ch={stack:"_8e8e79c1a2eec43b__stack"};var sR={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},zl=(0,lh.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},l){let c={gap:n&&sR[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return _n({render:s,ref:l,props:tt(a,{style:c,className:ch.stack})})});var ph=d(le(),1);var Gl="data-wp-hash";function Yl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cR(document)),e.__wpStyleRuntime}function aR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Gl}]`))if(n.getAttribute(Gl)===t)return!0;return!1}function uh(e,t,n){if(!e.head)return;let o=Yl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(aR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Gl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cR(e){let t=Yl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function lR(e,t){let n=Yl();n.styles.set(e,t);for(let o of n.documents.keys())uh(o,e,t)}typeof process>"u",lR("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var ql={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var Et=d(k(),1),Mr=(0,ph.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:l,positioner:c,"aria-describedby":p,"aria-keyshortcuts":u,...g},m){let f=ge(ql["icon-button"],n),{descriptionId:v,targetProps:h}=Pg({"aria-describedby":p,"aria-keyshortcuts":u,shortcut:l});return(0,Et.jsxs)(Bl,{children:[(0,Et.jsxs)(Ll,{ref:m,...h,disabled:r&&!i,render:(0,Et.jsx)(kn,{...g,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:f,children:[(0,Et.jsx)(Yt,{icon:s,size:24,className:ql.icon}),l&&v&&(0,Et.jsx)(Tg,{descriptionId:v,shortcut:l})]}),(0,Et.jsxs)(Ml,{positioner:c,children:[t,l&&(0,Et.jsxs)(Et.Fragment,{children:[" ",(0,Et.jsx)(_g,{shortcut:l})]})]})]})});var Pt=d(le(),1);var dh=d(As(),1),Xn=d(le(),1);function fh(e){let t=(0,dh.useEvent)(e),n=(0,Xn.useRef)(null),o=(0,Xn.useRef)(!1),r=(0,Xn.useCallback)(()=>{o.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Xn.useEffect)(()=>(o.current=!1,()=>{o.current=!0,n.current&&clearTimeout(n.current)}),[]),r}var Lr=d(k(),1),Kl=!1;function mh(e){let t=e.toLowerCase(),n=Kl?(0,Pt.createContext)(null):null;function o(){return(0,Pt.useContext)(n)}function r(){return null}let i=Kl?o:r;function s({children:l}){let c=(0,Pt.useRef)(null),p=fh(()=>{let m=c.current;if(!m)throw new Error(`${e}: Missing <${e}.Title>. For accessibility, every ${t} requires a title. If needed, the title can be visually hidden but must not be omitted.`);if(!m.textContent?.trim())throw new Error(`${e}: <${e}.Title> cannot be empty. Provide meaningful text content for the ${t} title.`)}),u=(0,Pt.useCallback)(m=>(c.current=m,p(),()=>{c.current=null,p()}),[p]),g=(0,Pt.useMemo)(()=>({registerTitle:u}),[u]);return(0,Pt.useEffect)(()=>{p()},[p]),(0,Lr.jsx)(n.Provider,{value:g,children:l})}function a({children:l}){return(0,Lr.jsx)(Lr.Fragment,{children:l})}return{ValidationProvider:Kl?s:a,useValidationContext:i}}var bh=d(le(),1);var Xl="data-wp-hash";function Jl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pR(document)),e.__wpStyleRuntime}function uR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Xl}]`))if(n.getAttribute(Xl)===t)return!0;return!1}function gh(e,t,n){if(!e.head)return;let o=Jl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Xl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function pR(e){let t=Jl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)gh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dR(e,t){let n=Jl();n.styles.set(e,t);for(let o of n.documents.keys())gh(o,e,t)}typeof process>"u",dR("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var hh={"button-link":"_536f317cc24e88ad__button-link"};var yh=d(k(),1),vh=(0,bh.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,yh.jsx)(Ir,{ref:a,variant:"unstyled",className:ge(hh["button-link"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],r),...s,children:i})});var wh=d(le(),1);var xh=d(k(),1),Zl=(0,wh.forwardRef)(function(t,n){return(0,xh.jsx)(_r,{ref:n,...t})});Zl.displayName="ButtonLink.Icon";var Rh=Object.assign(vh,{Icon:Zl});var On={};it(On,{Arrow:()=>Eh,Close:()=>_h,Description:()=>Oh,Popup:()=>Hh,Portal:()=>Js,Positioner:()=>Zs,Root:()=>jh,Title:()=>$h,Trigger:()=>Gh});var Ch=d(le(),1);var Ql="data-wp-hash";function eu(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mR(document)),e.__wpStyleRuntime}function fR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ql}]`))if(n.getAttribute(Ql)===t)return!0;return!1}function Sh(e,t,n){if(!e.head)return;let o=eu(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ql,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mR(e){let t=eu();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Sh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gR(e,t){let n=eu();n.styles.set(e,t);for(let o of n.documents.keys())Sh(o,e,t)}typeof process>"u",gR("950e758cb9",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e4155d16f29928dc__positioner{z-index:var(--wp-ui-popover-z-index,initial)}._7f0b28be41ea9dd1__popup{outline:0}.b8a710bfb82d4754__surface{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-md,24px);padding:var(--wpds-dimension-padding-lg,16px)}._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface{border-color:transparent}@media (forced-colors:active){._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface,.b8a710bfb82d4754__surface{border-color:CanvasText}}._6fb568f408c7abc7__arrow{display:flex}._6fb568f408c7abc7__arrow[data-side=top]{bottom:-8px;rotate:180deg}._6fb568f408c7abc7__arrow[data-side=bottom]{rotate:0deg;top:-8px}._6fb568f408c7abc7__arrow[data-side=left]{inset-inline-end:-13px;rotate:90deg}._6fb568f408c7abc7__arrow[data-side=right]{inset-inline-start:-13px;rotate:-90deg}.d747e3a0a44a8431__arrow-fill{fill:var(--wpds-color-background-surface-neutral-strong,#fff)}.b4cee12aa2aa5054__arrow-stroke{fill:var(--wpds-color-stroke-surface-neutral,#dbdbdb)}.f2df5ec0a907d0c1__title{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);color:var(--wpds-color-foreground-content-neutral,#1e1e1e)}._9f7b25a5b16665d7__backdrop{background-color:rgba(0,0,0,.15);inset:0;opacity:1;position:fixed;z-index:var(--wp-ui-popover-z-index,initial)}._9f7b25a5b16665d7__backdrop[data-ending-style],._9f7b25a5b16665d7__backdrop[data-starting-style]{opacity:0}@media not (prefers-reduced-motion){._9f7b25a5b16665d7__backdrop{transition:opacity var(--wpds-motion-duration-sm,.1s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}}}');var Tt={positioner:"e4155d16f29928dc__positioner",popup:"_7f0b28be41ea9dd1__popup _069972d5e326bada__dropdown-motion",surface:"b8a710bfb82d4754__surface",backdrop:"_9f7b25a5b16665d7__backdrop",arrow:"_6fb568f408c7abc7__arrow","arrow-fill":"d747e3a0a44a8431__arrow-fill","arrow-stroke":"b4cee12aa2aa5054__arrow-stroke",title:"f2df5ec0a907d0c1__title"};var Jn=d(k(),1);function hR(e){return(0,Jn.jsxs)("svg",{width:"20",height:"10",viewBox:"0 0 20 10",fill:"none",...e,children:[(0,Jn.jsx)("path",{d:"M20 10H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20z",className:Tt["arrow-fill"]}),(0,Jn.jsx)("path",{d:"M10 3.097 4.81 7.486A5 5 0 0 1 1.465 8.77H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20v.77h-1.465a5 5 0 0 1-3.345-1.284z",className:Tt["arrow-stroke"]})]})}var Eh=(0,Ch.forwardRef)(function({children:t,className:n,...o},r){return(0,Jn.jsx)(Ie.Arrow,{ref:r,className:ge(Tt.arrow,n),...o,children:t??(0,Jn.jsx)(hR,{})})});var Ph=d(le(),1),Th=d(k(),1),_h=(0,Ph.forwardRef)(function(t,n){return(0,Th.jsx)(Ie.Close,{ref:n,"data-wp-ui-popover-close":"",...t})});var kh=d(le(),1);var tu=d(k(),1),Oh=(0,kh.forwardRef)(function({children:t,...n},o){return(0,tu.jsx)(Ar,{ref:o,variant:"body-md",render:(0,tu.jsx)(Ie.Description,{...n}),children:t})});var Bh=d(le(),1),Vh=d(As(),1);var Nh=mh("Popover"),Ah=Nh.useValidationContext,Ih=Nh.ValidationProvider;var Dh=d(le(),1);var Mh=d(k(),1),Js=(0,Dh.forwardRef)(function({container:t,...n},o){return(0,Mh.jsx)(Ie.Portal,{container:t===void 0?Gs():t,...n,ref:o})});var Lh=d(le(),1);var Fh=d(k(),1),Zs=(0,Lh.forwardRef)(function({align:t="center",arrowPadding:n=8,className:o,side:r="bottom",sideOffset:i=8,...s},a){return(0,Fh.jsx)(Ie.Positioner,{ref:a,align:t,arrowPadding:n,side:r,sideOffset:i,...s,className:ge(mn["box-sizing"],Tt.positioner,o)})});var Ft=d(k(),1),bR="data-wp-ui-popover-close",Hh=(0,Bh.forwardRef)(function({backdrop:t=!1,children:n,className:o,portal:r,positioner:i,finalFocus:s,initialFocus:a,variant:l="default",...c},p){let{resolvedInitialFocus:u,popupRef:g}=sh({initialFocus:a,deprioritizedAttributes:[bR]}),m=(0,Vh.useMergeRefs)([p,g]),f=l!=="unstyled",v=(0,Ft.jsx)(Ih,{children:n}),h=f?(0,Ft.jsx)("div",{className:Tt.surface,children:v}):v,b=t?(0,Ft.jsx)(Ie.Backdrop,{className:Tt.backdrop}):null,y=(0,Ft.jsx)(Ie.Popup,{ref:m,initialFocus:u,finalFocus:s,className:ge(f&&Tt.popup,o),...c,children:h}),x=Io(i,(0,Ft.jsx)(Zs,{}),y);return Io(r,(0,Ft.jsx)(Js,{}),(0,Ft.jsxs)(Ft.Fragment,{children:[b,x]}))});var nu=d(k(),1);function jh(e){let t=Lg(e);return(0,nu.jsx)(Ys,{children:(0,nu.jsx)(Ie.Root,{...e,...t})})}var Uh=d(As(),1),Mo=d(le(),1);var ou=d(k(),1),$h=(0,Mo.forwardRef)(function({children:t,...n},o){let r=Ah(),i=(0,Mo.useRef)(null),s=(0,Uh.useMergeRefs)([i,o]);return(0,Mo.useEffect)(()=>{if(r)return r.registerTitle(i.current)},[r]),(0,ou.jsx)(Ar,{ref:s,variant:"heading-xl",render:(0,ou.jsx)(Ie.Title,{...n}),className:Tt.title,children:t})});var Wh=d(le(),1),zh=d(k(),1),Gh=(0,Wh.forwardRef)(function(t,n){return(0,zh.jsx)(Ie.Trigger,{ref:n,...t})});var Lo=d(E(),1);var Yh=d(k(),1);var yR=d(E(),1);function Qs(e){return e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey}var xF=(0,Lo.createContext)(null);var vR={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function sn(e,t="default",n){return{...vR[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var su=d(k(),1);var an=d(E(),1);var Kh=d(k(),1);var Xh=d(E(),1);var EF=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var MF=(0,an.createContext)(null);var au=d(k(),1);var Fr=d(E(),1);var cu=d(k(),1);var Br=d(E(),1);var r4=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var lu=d(k(),1);var ta=d(E(),1);var fe=d(k(),1);var _R={content:"Content",recent:"Recently Edited",design:"Design",manage:"Manage",collections:"Collections"},kR={content:wl,recent:bl,design:ll,manage:Rl,collections:gl};function Qh(e,{href:t,onNavigate:n}){return{href:t(e),onClick(o){!n||o.defaultPrevented||!Qs(o)||(o.preventDefault(),n(e))}}}function eb({item:e,...t}){return(0,fe.jsx)("li",{children:(0,fe.jsxs)(Ir,{variant:"unstyled",className:"sp-home-link",...Qh(e.path,t),children:[(0,fe.jsx)("span",{children:e.label}),(0,fe.jsx)(Yt,{icon:pl,size:20,"aria-hidden":!0})]})})}function OR({section:e,title:t,children:n,nested:o}){let r=o?"h3":"h2",i=kR[e];return(0,fe.jsxs)("section",{className:"sp-home-section","aria-label":t,children:[(0,fe.jsxs)(r,{children:[i&&(0,fe.jsx)(Yt,{icon:i,size:22,"aria-hidden":!0}),t]}),(0,fe.jsx)("ul",{children:n})]})}function NR({label:e="There are no tools available for your account."}){return(0,fe.jsx)("p",{children:e})}function AR({actions:e,label:t,...n}){let o=e[0];return o?e.length===1?(0,fe.jsxs)(Rh,{...sn("primary","default","sp-home-new"),...Qh(o.path,n),children:[(0,fe.jsx)(Yt,{icon:js,size:20,"aria-hidden":!0}),o.label]}):(0,fe.jsxs)(On.Root,{children:[(0,fe.jsxs)(On.Trigger,{render:(0,fe.jsx)(kn,{...sn("primary","default","sp-home-new")}),children:[(0,fe.jsx)(Yt,{icon:js,size:20,"aria-hidden":!0}),t]}),(0,fe.jsxs)(On.Popup,{className:"sp-ui-root sp-home-actions",positioner:(0,fe.jsx)(On.Positioner,{align:"end"}),children:[(0,fe.jsx)(On.Title,{className:"sp-ui-sr-only",children:t}),(0,fe.jsx)("ul",{children:e.map(r=>(0,fe.jsx)(eb,{item:r,...n},r.path))})]})]}):null}function IR({className:e,children:t,nested:n,title:o="SpacePress",actionSlot:r}){let i=n?"h2":"h1";return(0,fe.jsxs)("div",{className:["sp-ui-root","sp-home",e].filter(Boolean).join(" "),children:[(0,fe.jsxs)(zl,{direction:"row",justify:"space-between",align:"center",className:"sp-home-header",children:[(0,fe.jsx)(i,{children:o}),r]}),(0,fe.jsx)("nav",{className:"sp-home-sections","aria-label":o,children:t})]})}function tb({items:e,...t}){return(0,fe.jsxs)(IR,{...t,actionSlot:(0,fe.jsx)(AR,{actions:t.actions??[],label:t.labels?.create??"Create",href:t.href,onNavigate:t.onNavigate}),children:[Object.entries(_R).map(([n,o])=>{let r=e.filter(s=>s.section===n),i=r[0];return i?(0,fe.jsx)(OR,{section:n,title:t.labels?.[i.section]??o,nested:t.nested,children:r.map(s=>(0,fe.jsx)(eb,{item:s,href:t.href,onNavigate:t.onNavigate},s.path))},n):null}),!e.length&&(0,fe.jsx)(NR,{label:t.labels?.empty})]})}var nb=d(k(),1);if(!document.head.querySelector("style[data-wp-hash='752e17ed52']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","752e17ed52"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var Ib=d(rb()),bu=d(uu()),An=d(le()),$r=d(nn());import{useNavigate as BR}from"@wordpress/route";import{Page as hu,useRouter as VR}from"@spacepress-admin/admin-toolkit";import{store as HR}from"@spacepress-admin/boot";import{unlock as DR}from"@spacepress-admin/admin-toolkit";var cb=d(ab());var lb=d(nn()),Nn=d(k()),{Menu:Vr}=DR(cb.privateApis);function na({items:e=[]}){return(0,Nn.jsxs)(Vr,{onOpenChange:()=>{},children:[(0,Nn.jsx)(Vr.TriggerButton,{render:(0,Nn.jsx)(Mr,{icon:hl,variant:"minimal",size:"compact",label:(0,lb.__)("More actions","spacepress-admin")})}),(0,Nn.jsx)(Vr.Popover,{children:e.map((t,n)=>(0,Nn.jsx)(Vr.Item,{disabled:t.disabled,onClick:t.onClick,children:(0,Nn.jsx)(Vr.ItemLabel,{children:t.label})},`${t.label}-${n}`))})]})}var cn={};it(cn,{Action:()=>Pb,CloseIcon:()=>Cb,Footer:()=>_b,Header:()=>yb,Heading:()=>wb,Popup:()=>hb,Root:()=>db,Trigger:()=>mb});var pb=d(E(),1);var ub=d(E(),1),Fo=(0,ub.createContext)({});var pu=d(k(),1);function db({title:e,...t}){let n=(0,pb.useMemo)(()=>({title:e}),[e]);return(0,pu.jsx)(Ze.Root,{...t,children:(0,pu.jsx)(Fo.Provider,{value:n,children:t.children})})}var fb=d(E(),1);var gb=d(k(),1),mb=(0,fb.forwardRef)(function(t,n){return(0,gb.jsx)(Ze.Trigger,{ref:n,...t})});var oa=d(E(),1);if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var Kt={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"};var Hr=d(k(),1),hb=(0,oa.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,oa.useContext)(Fo);return(0,Hr.jsxs)(Ze.Portal,{children:[(0,Hr.jsx)(Ze.Backdrop,{className:Kt.backdrop}),(0,Hr.jsx)(Ze.Popup,{ref:i,className:ge(Kt.popup,t,n&&Kt[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})});var bb=d(E(),1);var vb=d(k(),1),yb=(0,bb.forwardRef)(function({className:t,...n},o){return(0,vb.jsx)("div",{ref:o,className:ge(Kt.header,t),...n})});var ra=d(E(),1);var xb=d(k(),1),wb=(0,ra.forwardRef)(function(t,n){let{title:o}=(0,ra.useContext)(Fo);return(0,xb.jsx)(Ze.Title,{ref:n,className:Kt.heading,...t,children:o})});var Rb=d(E(),1);var Sb=d(nn(),1);var du=d(k(),1),Cb=(0,Rb.forwardRef)(function(t,n){return(0,du.jsx)(Ze.Close,{ref:n,render:(0,du.jsx)(Mr,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:fl,label:(0,Sb.__)("Close","wpds")})})});var Eb=d(E(),1);var fu=d(k(),1),Pb=(0,Eb.forwardRef)(function({render:t,...n},o){return(0,fu.jsx)(Ze.Close,{ref:o,render:(0,fu.jsx)(kn,{render:t}),...n})});var Tb=d(E(),1);var kb=d(k(),1),_b=(0,Tb.forwardRef)(function({className:t,children:n,...o},r){return(0,kb.jsx)("div",{ref:r,className:ge(Kt.footer,t),...o,children:n})});var jr=d(nn()),Xt=d(k());function ia({isOpen:e,onClose:t,onConfirm:n}){return(0,Xt.jsx)(cn.Root,{open:e,title:(0,jr.__)("Restore default widgets?","spacepress-admin"),children:(0,Xt.jsxs)(cn.Popup,{children:[(0,Xt.jsx)(cn.Header,{children:(0,Xt.jsx)(cn.Heading,{})}),(0,Xt.jsx)("p",{children:(0,jr.__)("All widgets will be reset to their default configuration. Any custom changes will be removed.","spacepress-admin")}),(0,Xt.jsxs)(cn.Footer,{children:[(0,Xt.jsx)(kn,{variant:"minimal",onClick:t,children:(0,jr.__)("Cancel","spacepress-admin")}),(0,Xt.jsx)(cn.Action,{onClick:n,children:(0,jr.__)("Restore defaults","spacepress-admin")})]})]})})}var Ur=d(uu()),mu=d(le()),gu=d(Nb());import{store as MR}from"@spacepress-admin/boot";function LR(e="spDashboardLayout",t){let n=(0,Ur.useSelect)(c=>c(gu.store).get("core/admin",e),[e]),{set:o}=(0,Ur.useDispatch)(gu.store),r=(0,mu.useCallback)(c=>{o("core/admin",e,c)},[o,e]),i=(0,Ur.useSelect)(c=>c(MR).getDashboardDefaultLayout(),[]),s=t??i,a=n??s,l=(0,mu.useCallback)(()=>{o("core/admin",e,s)},[o,e,s]);return[a,r,l]}var sa=LR;var $e=d(k());function Ab({nested:e=!1}){let t=BR(),n=VR(),{homeItems:o,homeActions:r,homeLabels:i,homeTitle:s}=window.spAdmin;return o?(0,$e.jsx)(tb,{title:s,nested:e,items:o,actions:r,labels:i,href:a=>n.history.createHref(n.buildLocation({to:a}).href),onNavigate:a=>void t({to:a})}):null}function yu(){let[e,t,n]=sa(),{widgetTypes:o,dashboardContext:r}=FR(),i=(0,An.useMemo)(()=>r?.dashboards?.find(b=>b.home),[r]),[s,a]=(0,An.useState)(!1),[l,c]=(0,An.useState)(0),p=(0,An.useCallback)(()=>{n(),c(b=>b+1),a(!1)},[n]),u=(0,bu.useSelect)(b=>b(HR).getDashboardNotices(),[]),g=(0,An.useMemo)(()=>[...new Set(u.flatMap(b=>(b.dataDependencies??[]).map(y=>JSON.stringify(y))))],[u]),m=JSON.stringify(g);(0,bu.useSelect)(b=>g.map(y=>{let{kind:x,name:w,id:R}=JSON.parse(y);return b(Ib.store).getEntityRecord(x,w,R)}),[m]);let f=i?.title||(r?.embed?(0,$r.__)("Widgets","spacepress-admin"):(0,$r.__)("Home","spacepress-admin"));if(!o.length)return r?.embed?(0,$e.jsx)(hu,{title:f,children:(0,$e.jsx)("p",{children:(0,$r.__)("No widgets available.","spacepress-admin")})}):(0,$e.jsx)(hu,{children:(0,$e.jsx)(Ab,{})});let v=u.filter(b=>!b.shouldShow||b.shouldShow()).sort((b,y)=>(y.priority||0)-(b.priority||0)).map(b=>({id:b.id,status:b.status,message:b.message,actions:b.actions?.map(y=>({id:y.id,label:y.label}))}));return(0,$e.jsx)(aa,{layout:e,onChange:t,widgetTypes:o,notices:v,onNoticeAction:(b,y)=>{let x=u.find(R=>R.id===b);if(!x)return;let w=x.actions?.find(R=>R.id===y);w?.onClick&&w.onClick()},children:(0,$e.jsxs)(hu,{title:f,subTitle:i?.description||void 0,actions:(0,$e.jsxs)($e.Fragment,{children:[(0,$e.jsx)(aa.Actions,{}),(0,$e.jsx)(na,{items:[{label:(0,$r.__)("Restore default widgets","spacepress-admin"),onClick:()=>a(!0)}]})]}),hasBorder:!0,children:[(0,$e.jsx)(aa.Notices,{}),!r?.embed&&(0,$e.jsx)(Ab,{nested:!0}),(0,$e.jsx)(aa.Widgets,{}),(0,$e.jsx)(ia,{isOpen:s,onClose:()=>a(!1),onConfirm:p})]})},l)}var sB=yu,aB=void 0,cB="/";export{aB as inspector,cB as path,sB as stage};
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
