import '__i18n__';
var Jb=Object.create;var va=Object.defineProperty;var Zb=Object.getOwnPropertyDescriptor;var Qb=Object.getOwnPropertyNames;var ey=Object.getPrototypeOf,ty=Object.prototype.hasOwnProperty;var Qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),it=(e,t)=>{for(var n in t)va(e,n,{get:t[n],enumerable:!0})},ny=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Qb(t))!ty.call(e,r)&&r!==n&&va(e,r,{get:()=>t[r],enumerable:!(o=Zb(t,r))||o.enumerable});return e};var p=(e,t,n)=>(n=e!=null?Jb(ey(e)):{},ny(t||!e||!e.__esModule?va(n,"default",{value:e,enumerable:!0}):n,e));var _=Qe((b0,Du)=>{"use strict";Du.exports=window.ReactJSXRuntime});var E=Qe((y0,Mu)=>{"use strict";Mu.exports=window.React});var Vt=Qe((G0,ed)=>{"use strict";ed.exports=window.ReactDOM});var ce=Qe((vS,id)=>{"use strict";id.exports=window.wp.element});var hp=Qe(gp=>{"use strict";var bo=E();function mx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gx=typeof Object.is=="function"?Object.is:mx,hx=bo.useState,bx=bo.useEffect,yx=bo.useLayoutEffect,vx=bo.useDebugValue;function xx(e,t){var n=t(),o=hx({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return yx(function(){r.value=n,r.getSnapshot=t,Cc(r)&&i({inst:r})},[e,n,t]),bx(function(){return Cc(r)&&i({inst:r}),e(function(){Cc(r)&&i({inst:r})})},[e]),vx(n),n}function Cc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gx(e,n)}catch{return!0}}function wx(e,t){return t()}var Rx=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?wx:xx;gp.useSyncExternalStore=bo.useSyncExternalStore!==void 0?bo.useSyncExternalStore:Rx});var Ui=Qe((i1,bp)=>{"use strict";bp.exports=hp()});var vp=Qe(yp=>{"use strict";var Wi=E(),Sx=Ui();function Cx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ex=typeof Object.is=="function"?Object.is:Cx,Px=Sx.useSyncExternalStore,Tx=Wi.useRef,_x=Wi.useEffect,kx=Wi.useMemo,Ox=Wi.useDebugValue;yp.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Tx(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=kx(function(){function l(m){if(!c){if(c=!0,d=m,m=o(m),r!==void 0&&s.hasValue){var f=s.value;if(r(f,m))return u=f}return u=m}if(f=u,Ex(d,m))return f;var v=o(m);return r!==void 0&&r(f,v)?(d=m,f):(d=m,u=v)}var c=!1,d,u,g=n===void 0?null:n;return[function(){return l(t())},g===null?void 0:function(){return l(g())}]},[t,n,o,r]);var a=Px(e,i[0],i[1]);return _x(function(){s.hasValue=!0,s.value=a},[a]),Ox(a),a}});var wp=Qe((a1,xp)=>{"use strict";xp.exports=vp()});var Fs=Qe((QD,vg)=>{"use strict";vg.exports=window.wp.compose});var on=Qe((eM,xg)=>{"use strict";xg.exports=window.wp.i18n});var Et=Qe((yM,Tg)=>{"use strict";Tg.exports=window.wp.primitives});var gb=Qe((T8,mb)=>{"use strict";mb.exports=window.wp.coreData});var wu=Qe((_8,hb)=>{"use strict";hb.exports=window.wp.data});var yb=Qe((k8,bb)=>{"use strict";bb.exports=window.wp.components});var qb=Qe((BB,zb)=>{"use strict";zb.exports=window.wp.preferences});import{Dashboard as ba}from"@spacepress-admin/dashboard";import{useDashboardWidgetTypes as n0}from"@spacepress-admin/widgets";var ry=new Map([["published","publish"],["scheduled","future"]]),g0=new Map([...ry].map(([e,t])=>[t,e]));var rb=p(_(),1);var dn=p(E(),1);var Fu=p(E(),1),Lu={};function Le(e,t){let n=Fu.useRef(Lu);return n.current===Lu&&(n.current=e(t)),n}function to(e,t,n,o){let r=Le(Vu).current;return iy(r,e,t,n,o)&&Hu(r,[e,t,n,o]),r.callback}function Bu(e){let t=Le(Vu).current;return sy(t,e)&&Hu(t,e),t.callback}function Vu(){return{callback:null,cleanup:null,refs:[]}}function iy(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function sy(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function Hu(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var $u=p(E(),1);var ju=p(E(),1),ay=parseInt(ju.version,10);function no(e){return ay>=e}function Ra(e){if(!$u.isValidElement(e))return null;let t=e,n=t.props;return(no(19)?n?.ref:t.ref)??null}function $o(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function et(){}var Uu=Object.freeze([]),Se=Object.freeze({});function Wu(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}function zu(e,t){return typeof e=="function"?e(t):e}function qu(e,t){return typeof e=="function"?e(t):e}var Gu={};function tt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return oi(t);let i=oi(e);return t&&(i=Uo(i,t)),n&&(i=Uo(i,n)),o&&(i=Uo(i,o)),r&&(i=Uo(i,r)),i}function Yu(e){if(e.length===0)return Gu;if(e.length===1)return oi(e[0]);let t=oi(e[0]);for(let n=1;n<e.length;n+=1)t=Uo(t,e[n]);return t}function oi(e){return Xu(e)?{...e(Gu)}:cy(e)}function Uo(e,t){return Xu(t)?t(e):ly(e,t)}function cy(e){let t={...e};for(let n in t){let o=t[n];Ku(n,o)&&(t[n]=Ju(o))}return t}function ly(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=$o(e.style,o);break}case"className":{e[n]=Sa(e.className,o);break}default:Ku(n,o)?e[n]=uy(e[n],o):e[n]=o}}return e}function Ku(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function Xu(e){return typeof e=="function"}function uy(e,t){return t?e?(...n)=>{let o=n[0];if(Zu(o)){let i=o;Wo(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:Ju(t):e}function Ju(e){return e&&((...t)=>{let n=t[0];return Zu(n)&&Wo(n),e(...t)})}function Wo(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Sa(e,t){return t?e?t+" "+e:t:e}function Zu(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Ca=p(E(),1);function te(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=my(o));let r=dy(t,n,o);if(n.enabled===!1)return null;let i=n.state??Se;return gy(e,o,r,i)}function dy(e,t,n){let{className:o,style:r}=e,{state:i=Se,ref:s,props:a,stateAttributesMapping:l,enabled:c=!0}=t,d=c?zu(o,i):void 0,u=c?qu(r,i):void 0,g=c?Wu(i,l):Se,m=c&&a?py(a):void 0,f=c?$o(g,m)??{}:Se;return typeof document<"u"&&(c?Array.isArray(s)?f.ref=Bu([f.ref,Ra(n),...s]):f.ref=to(f.ref,Ra(n),s):to(null,null)),c?(d!==void 0&&(f.className=Sa(f.className,d)),u!==void 0&&(f.style=$o(f.style,u)),f):Se}function py(e){return Array.isArray(e)?Yu(e):tt(void 0,e)}var fy=Symbol.for("react.lazy");function my(e){if(e?.$$typeof!==fy)return e;let t=dn.Children.toArray(e)[0];return dn.isValidElement(t)?t:e}function gy(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=tt(n,t.props);return r.ref=n.ref,dn.cloneElement(t,r)}return hy(e,n)}function hy(e,t){return e==="button"?(0,Ca.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Ca.createElement)("img",{alt:"",...t,key:t.key}):dn.createElement(e,t)}function by(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var yy=by("https://base-ui.com/production-error","Base UI"),ye=yy;var vy=p(E(),1),zo={...vy};var Ea=zo.useInsertionEffect,xy=Ea&&Ea!==zo.useLayoutEffect?Ea:e=>e();function $(e){let t=Le(wy).current;return t.next=e,xy(t.effect),t.trampoline}function wy(){let e={next:void 0,callback:Ry,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Ry(){}var Qu=p(E(),1),Sy=()=>{},N=typeof document<"u"?Qu.useLayoutEffect:Sy;var nd=p(E(),1);var ka=p(Vt(),1);var td=p(E(),1);function oo(e){td.useEffect(e,Uu)}var ri=null,Z0=globalThis.requestAnimationFrame,Pa=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},ii=new Pa;var yt=class e{static create(){return new e}static request(t){return ii.request(t)}static cancel(t){return ii.cancel(t)}currentId=ri;request(t){this.cancel(),this.currentId=ii.request(()=>{this.currentId=ri,t()})}cancel=()=>{this.currentId!==ri&&(ii.cancel(this.currentId),this.currentId=ri)};disposeEffect=()=>this.cancel};function Ht(){let e=Le(yt.create).current;return oo(e.disposeEffect),e}function Nt(e){return e==null?e:"current"in e?e.current:e}function Ta(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var ro="data-starting-style",si="data-ending-style";var ai=null;function Cy(e){if(!ai){let t=[];ai=t,queueMicrotask(()=>{ai=null,ka.flushSync(()=>{for(let n of t)n()})})}ai.push(e)}function pn(e,t=!1,n=!1){let o=Ht();return $((r,i=null)=>{o.cancel();let s=Nt(e);if(s==null)return;let a=s,l=()=>{if(!n){ka.flushSync(r);return}Cy(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(Ta(a).map(d=>d.finished.then(et))).then(()=>{i?.aborted||l()},()=>{if(i?.aborted)return;if(Ta(a).some(u=>u.pending||u.playState!=="finished")){c();return}l()})}if(t){let d=ro;if(!a.hasAttribute(d)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(d)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[d]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}function fn(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=$(i),a=pn(o,n,r);nd.useEffect(()=>{if(!t)return;let l=new AbortController;return a(s,l.signal),()=>{l.abort()}},[t,n,s,a])}var Ey={[ro]:""},Py={[si]:""},ci={transitionStatus(e){return e==="starting"?Ey:e==="ending"?Py:null}};var Oa=p(E(),1);function od(e,t=!1,n=!1,o=!1){let[r,i]=Oa.useState(e&&t?"idle":void 0),[s,a]=Oa.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),N(()=>{if(!e&&s&&r!=="ending"&&n){let l=yt.request(()=>{i("ending")});return()=>{yt.cancel(l)}}},[e,s,r,n]),N(()=>{if(!e||t||r===void 0)return;let l=yt.request(()=>{i(void 0)});return()=>{yt.cancel(l)}},[t,e,r]),N(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let l=yt.request(()=>{i("idle")});return()=>{yt.cancel(l)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var qo=0,ze=class e{static create(){return new e}currentId=qo;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=qo,n()},t)}isStarted(){return this.currentId!==qo}clear=()=>{this.currentId!==qo&&(clearTimeout(this.currentId),this.currentId=qo)};disposeEffect=()=>this.clear};function qe(){let e=Le(ze.create).current;return oo(e.disposeEffect),e}function rd(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=rd(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function Ty(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=rd(e))&&(o&&(o+=" "),o+=t);return o}var ue=Ty;var Na="data-wp-hash";function Aa(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ky(document)),e.__wpStyleRuntime}function _y(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Na}]`))if(n.getAttribute(Na)===t)return!0;return!1}function sd(e,t,n){if(!e.head)return;let o=Aa(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_y(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Na,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ky(e){let t=Aa();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sd(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Oy(e,t){let n=Aa();n.styles.set(e,t);for(let o of n.documents.keys())sd(o,e,t)}typeof process>"u",Oy("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var mn={"box-sizing":"ccc29f9575c4c758__box-sizing"};var Ia="data-wp-hash";function Da(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ay(document)),e.__wpStyleRuntime}function Ny(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ia}]`))if(n.getAttribute(Ia)===t)return!0;return!1}function ad(e,t,n){if(!e.head)return;let o=Da(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ny(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ia,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ay(e){let t=Da();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ad(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Iy(e,t){let n=Da();n.styles.set(e,t);for(let o of n.documents.keys())ad(o,e,t)}typeof process>"u",Iy("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var In={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var di=p(E(),1);var li=p(E(),1);function ui(){let[,e]=li.useState({});return li.useCallback(()=>{e({})},[])}var cd=0;function Dy(e,t="mui"){let n=di.useRef(void 0),o=ui(),r=e??n.current;return di.useEffect(()=>{n.current==null&&(cd+=1,n.current=`${t}-${cd}`,e==null&&o())},[e,t,o]),r}var ld=zo.useId;function gn(e,t){if(ld!==void 0){let n=ld();return e??(t?`${t}-${n}`:n)}return Dy(e,t)}function st(e){return gn(e,"base-ui")}function X(e,t,n,o){let r=!1,i=!1,s=o??Se;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var M={};it(M,{cancelOpen:()=>lv,chipRemovePress:()=>Wy,clearPress:()=>Uy,closePress:()=>jy,closeWatcher:()=>tv,decrementPress:()=>Gy,disabled:()=>dv,drag:()=>iv,escapeKey:()=>ev,focusOut:()=>Qy,imperativeAction:()=>mv,incrementPress:()=>qy,initial:()=>fv,inputBlur:()=>Xy,inputChange:()=>Yy,inputClear:()=>Ky,inputPaste:()=>Jy,inputPress:()=>Zy,itemPress:()=>Hy,keyboard:()=>ov,linkPress:()=>$y,listNavigation:()=>nv,missing:()=>pv,none:()=>My,outsidePress:()=>Vy,pointer:()=>rv,popupClose:()=>cv,scrub:()=>av,siblingOpen:()=>uv,swipe:()=>gv,trackPress:()=>zy,triggerFocus:()=>By,triggerHover:()=>Fy,triggerPress:()=>Ly,wheel:()=>sv,windowResize:()=>hv});var My="none",Ly="trigger-press",Fy="trigger-hover",By="trigger-focus",Vy="outside-press",Hy="item-press",jy="close-press",$y="link-press",Uy="clear-press",Wy="chip-remove-press",zy="track-press",qy="increment-press",Gy="decrement-press",Yy="input-change",Ky="input-clear",Xy="input-blur",Jy="input-paste",Zy="input-press",Qy="focus-out",ev="escape-key",tv="close-watcher",nv="list-navigation",ov="keyboard",rv="pointer",iv="drag",sv="wheel",av="scrub",cv="popup-close",lv="cancel-open",uv="sibling-open",dv="disabled",pv="missing",fv="initial",mv="imperative-action",gv="swipe",hv="window-resize";var io=p(E(),1);function pi(){return typeof window<"u"}function Ae(e){return fi(e)?(e.nodeName||"").toLowerCase():"#document"}function de(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function $t(e){var t;return(t=(fi(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function fi(e){return pi()?e instanceof Node||e instanceof de(e).Node:!1}function re(e){return pi()?e instanceof Element||e instanceof de(e).Element:!1}function ae(e){return pi()?e instanceof HTMLElement||e instanceof de(e).HTMLElement:!1}function At(e){return!pi()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof de(e).ShadowRoot}function Mn(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=Ve(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function ud(e){return/^(table|td|th)$/.test(Ae(e))}function Go(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var bv=/transform|translate|scale|rotate|perspective|filter/,yv=/paint|layout|strict|content/,Dn=e=>!!e&&e!=="none",Ma;function mi(e){let t=re(e)?Ve(e):e;return Dn(t.transform)||Dn(t.translate)||Dn(t.scale)||Dn(t.rotate)||Dn(t.perspective)||!gi()&&(Dn(t.backdropFilter)||Dn(t.filter))||bv.test(t.willChange||"")||yv.test(t.contain||"")}function dd(e){let t=jt(e);for(;ae(t)&&!Ut(t);){if(mi(t))return t;if(Go(t))return null;t=jt(t)}return null}function gi(){return Ma==null&&(Ma=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Ma}function Ut(e){return/^(html|body|#document)$/.test(Ae(e))}function Ve(e){return de(e).getComputedStyle(e)}function Yo(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function jt(e){if(Ae(e)==="html")return e;let t=e.assignedSlot||e.parentNode||At(e)&&e.host||$t(e);return At(t)?t.host:t}function pd(e){let t=jt(e);return Ut(t)?(e.ownerDocument||e).body:ae(t)&&Mn(t)?t:pd(t)}function hn(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=pd(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=de(r);if(i){let a=hi(s);return t.concat(s,s.visualViewport||[],Mn(r)?r:[],a&&n?hn(a):[])}else return t.concat(r,hn(r,[],n))}function hi(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var bi=p(E(),1),vv=bi.createContext(void 0);function fd(e=!1){let t=bi.useContext(vv);if(t===void 0&&!e)throw new Error(ye(16));return t}var md=p(E(),1);function gd(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:md.useMemo(()=>{let c={onKeyDown(d){n&&t&&d.key!=="Tab"&&d.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}function ie(e){return e?.ownerDocument||document}function yi(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(de(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function It(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=io.useRef(null),a=fd(!0),l=i??a!==void 0,{props:c}=gd({focusableWhenDisabled:n,disabled:t,composite:l,tabIndex:o,isNativeButton:r}),d=io.useCallback(()=>{let m=s.current;La(m)&&l&&t&&c.disabled===void 0&&m.disabled&&(m.disabled=!1)},[t,c.disabled,l]);N(d,[d]);let u=io.useCallback((m={})=>{let{onClick:f,onMouseDown:v,onKeyUp:h,onKeyDown:b,onPointerDown:y,...w}=m;return tt({onClick(x){if(t){x.preventDefault();return}f?.(x)},onMouseDown(x){t||v?.(x)},onKeyDown(x){if(t||(Wo(x),b?.(x),x.baseUIHandlerPrevented))return;let R=x.target===x.currentTarget,S=x.currentTarget,C=La(S),T=!r&&xv(S),I=R&&(r?C:!T),O=x.key==="Enter",j=x.key===" ",Z=S.getAttribute("role"),B=Z?.startsWith("menuitem")||Z==="option"||Z==="gridcell";if(R&&l&&j){if(x.defaultPrevented&&B)return;x.preventDefault(),(!r||C)&&(x.preventBaseUIHandler(),yi(S,x));return}if(!I||r||!j&&!O){R&&T&&j&&x.preventDefault();return}x.defaultPrevented||(x.preventDefault(),O&&(x.preventBaseUIHandler(),yi(S,x)))},onKeyUp(x){if(!t){if(Wo(x),h?.(x),x.target===x.currentTarget&&r&&l&&La(x.currentTarget)&&x.key===" "){x.preventDefault();return}x.baseUIHandlerPrevented||x.target===x.currentTarget&&!r&&!l&&!x.defaultPrevented&&x.key===" "&&(x.preventBaseUIHandler(),yi(x.currentTarget,x))}},onPointerDown(x){if(t){x.preventDefault();return}y?.(x)}},r?{type:"button"}:{role:"button"},c,w)},[t,c,l,r]),g=$(m=>{s.current=m,d()});return{getButtonProps:u,buttonRef:g}}function La(e){return ae(e)&&e.tagName==="BUTTON"}function xv(e){return ae(e)&&e.tagName==="A"&&!!e.href}function ee(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}function Fe(e){let t=Le(wv,e).current;return t.next=e,N(t.effect),t}function wv(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var uf=p(E(),1);var $c=p(E(),1);var ke={};it(ke,{engine:()=>ja,env:()=>Ua,mediaQuery:()=>Wa,os:()=>Va,screenReader:()=>$a});var Va={};it(Va,{android:()=>yd,apple:()=>Ba,ios:()=>Fa,linux:()=>Pv,mac:()=>vd,windows:()=>Ev});function Rv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:Sv,platform:Cv,maxTouchPoints:hd}=Rv(),Ln=Sv.toLowerCase(),Fn=Cv.toLowerCase();var Fa=/^i(os$|p)/.test(Fn)||Fn==="macintel"&&hd>1,bd="android",yd=Fn===bd||Ln.includes(bd),vd=!Fa&&Fn.startsWith("mac"),Ev=Fn.startsWith("win"),Pv=!yd&&/^(linux|chrome os)/.test(Fn),Ba=vd||Fa;var ja={};it(ja,{blink:()=>_v,gecko:()=>Tv,webkit:()=>Ha});var Ha=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Tv=!Ha&&Ln.includes("firefox"),_v=!Ha&&Ln.includes("chrom");var $a={};it($a,{voiceOver:()=>kv});var kv=Ba;var Ua={};it(Ua,{jsdom:()=>Ov});var Ov=/jsdom|happydom/.test(Ln);var Wa={};it(Wa,{iOS:()=>Nv});var Nv="@supports (-webkit-touch-callout: none)";var xd={},wd={},Rd="";function vi(e,t){return Mn(e)?e:t}function Sd(e,t,n){return/hidden|clip/.test(e.getComputedStyle(vi(t,n)).overflowY)}function Av(e){if(typeof document>"u")return!1;let t=ie(e);return de(t).innerWidth-t.documentElement.clientWidth>0}function Iv(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=ie(e),o=n.documentElement,r=n.body,i=vi(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let l=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,l===c}function Dv(e){let t=ie(e),n=t.documentElement,o=t.body,r=vi(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Mv(e){let t=ie(e),n=t.documentElement,o=t.body,r=de(n),i=0,s=0,a=!1,l=yt.create();if(ke.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let m=r.getComputedStyle(n),f=r.getComputedStyle(o),b=(m.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,xd={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},Rd=n.style.scrollBehavior,wd={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,w=n.scrollWidth>n.clientWidth,x=m.overflowY==="scroll"||f.overflowY==="scroll",R=m.overflowX==="scroll"||f.overflowX==="scroll",S=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),T=parseFloat(f.marginTop)+parseFloat(f.marginBottom),I=parseFloat(f.marginLeft)+parseFloat(f.marginRight),O=vi(n,o);if(a=Iv(e),a){n.style.scrollbarGutter=b,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:b,overflowY:"hidden",overflowX:"hidden"}),(y||x)&&(n.style.overflowY="scroll"),(w||R)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:T||C?`calc(100dvh - ${T+C}px)`:"100dvh",width:I||S?`calc(100vw - ${I+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function d(){Object.assign(n.style,xd),Object.assign(o.style,wd),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=Rd)}function u(){d(),l.request(c)}c();let g=ee(r,"resize",u);return()=>{l.cancel(),d(),typeof r.removeEventListener=="function"&&g()}}var za=class{lockCount=0;restore=null;timeoutLock=ze.create();timeoutUnlock=ze.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=ie(t),o=n.documentElement,r=n.body,i=de(o);if(Sd(i,o,r)){let a=new i.MutationObserver(()=>{Sd(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),l={attributes:!0};a.observe(o,l),a.observe(r,l),this.restore=()=>a.disconnect();return}let s=ke.os.ios||!Av(t);this.restore=s?Dv(t):Mv(t)}},Lv=new za;function xi(e=!0,t=null){N(()=>{if(e)return Lv.acquire(t)},[e,t])}var ot=p(E(),1);function Cd(e){e.preventDefault(),e.stopPropagation()}function Ed(e){return"nativeEvent"in e}function so(e){return e.pointerType===""&&e.isTrusted?!0:ke.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function wi(e){return ke.env.jsdom?!1:!ke.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(ke.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function ft(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function Pd(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function nt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function U(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&At(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Zt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(At(n)?n.host:null)}return null}function Ce(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Ko="data-base-ui-focusable";var qa="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var Bn={};it(Bn,{align:()=>Hv,anchorHidden:()=>Ka,closed:()=>Ya,endingStyle:()=>Bv,open:()=>Ga,side:()=>Vv,startingStyle:()=>Fv});var Ga="data-open",Ya="data-closed",Fv=ro,Bv=si,Ka="data-anchor-hidden",Vv="data-side",Hv="data-align";var Si={};it(Si,{popupOpen:()=>Ri,pressed:()=>Xa});var Ri="data-popup-open",Xa="data-pressed";var jv={[Ri]:""},$v={[Ri]:"",[Xa]:""},Uv={[Ga]:""},Wv={[Ya]:""},zv={[Ka]:""},ao={open(e){return e?jv:null}},Td={open(e){return e?$v:null}},Qt={open(e){return e?Uv:Wv},anchorHidden(e){return e?zv:null}},bn={...Qt,...ci};var wC=Si.popupOpen,Xo="data-trigger-disabled";function yn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Xo);for(let[,o]of t.entries())if(U(o,n))return!o.hasAttribute(Xo);return!1}function Ci(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function _d(e){return e.matches("html,body")}function Vn(e){return ae(e)&&e.matches(qa)}function Za(e){return Zt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${qa}`)!=null}function Qa(e){return e?e.getAttribute("role")==="combobox"&&Vn(e):!1}function kd(e){if(!e||ke.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function ec(e){return e?e.hasAttribute(Ko)?e:e.querySelector(`[${Ko}]`)||e:null}function qv(e,t){return t!=null&&!ft(t)?0:typeof e=="function"?e():e}function Dt(e,t,n){let o=qv(e,n);return typeof o=="number"?o:o?.[t]}function tc(e){return typeof e=="function"?e():e}function Ei(e,t){return t||e==="click"||e==="mousedown"}function Od(e){return e?.includes("mouse")&&e!=="mousedown"}var Nd=p(_(),1),Ad=ot.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ze,currentIdRef:{current:null},currentContextRef:{current:null}});function Gv(e,t){e.current=t.current}function nc(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ot.useRef(n),i=ot.useRef(n),s=ot.useRef(null),a=ot.useRef(null),l=qe();return N(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:Dt(r.current,"open"),close:Dt(n,"close")}},[n,s,r,i]),(0,Nd.jsx)(Ad.Provider,{value:ot.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:l}),[o,l]),children:t})}function oc(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ot.useContext(Ad),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:l,currentContextRef:c,hasProvider:d,timeout:u}=r,[g,m]=ot.useState(!1),f=ot.useRef(n);return N(()=>{f.current=n},[n]),N(()=>{function v(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=l.current,u.clear()}if(i.current&&!n&&i.current===o){if(m(!1),a){let h=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==h||v()}),()=>{(f.current||i.current!==h)&&u.clear()}}v()}},[n,o,i,s,a,l,c,u,e]),N(()=>{if(!n)return;let v=c.current,h=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:m},i.current=o,s.current={open:0,close:Dt(l.current,"close")},h!==null&&h!==o?(m(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,X(M.none))):(m(!1),v?.setIsInstantPhase(!1))},[n,o,e,i,s,l,c,u]),N(()=>()=>{if(i.current===o){if(c.current=null,!f.current)return;i.current=null,Gv(s,l),u.clear()}},[c,i,s,o,l,u]),ot.useMemo(()=>({activeIdRef:i,hasProvider:d,delayRef:s,isInstantPhase:g}),[i,d,s,g])}var Ye=p(E(),1);function Xe(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Pi=p(E(),1);var Id={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Dd={...Id,position:"fixed",margin:0,top:0,left:0},FC={...Id,position:"absolute"};var Md=p(_(),1),en=Pi.forwardRef(function(t,n){let[o,r]=Pi.useState();return N(()=>{ke.screenReader.voiceOver&&ke.engine.webkit&&r("button")},[]),(0,Md.jsx)("span",{...t,ref:n,style:Dd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})});var vn=Math.min,Mt=Math.max,xn=Math.round,Zo=Math.floor,Wt=e=>({x:e,y:e}),Yv={left:"right",right:"left",bottom:"top",top:"bottom"};function _i(e,t,n){return Mt(e,vn(t,n))}function zt(e,t){return typeof e=="function"?e(t):e}function Ge(e){return e.split("-")[0]}function mt(e){return e.split("-")[1]}function ki(e){return e==="x"?"y":"x"}function Qo(e){return e==="y"?"height":"width"}function at(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function er(e){return ki(at(e))}function Bd(e,t,n){n===void 0&&(n=!1);let o=mt(e),r=er(e),i=Qo(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Jo(s)),[s,Jo(s)]}function Vd(e){let t=Jo(e);return[Ti(e),t,Ti(t)]}function Ti(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Ld=["left","right"],Fd=["right","left"],Kv=["top","bottom"],Xv=["bottom","top"];function Jv(e,t,n){switch(e){case"top":case"bottom":return n?t?Fd:Ld:t?Ld:Fd;case"left":case"right":return t?Kv:Xv;default:return[]}}function Hd(e,t,n,o){let r=mt(e),i=Jv(Ge(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ti)))),i}function Jo(e){let t=Ge(e);return Yv[t]+e.slice(t.length)}function Zv(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Oi(e){return typeof e!="number"?Zv(e):{top:e,right:e,bottom:e,left:e}}function Hn(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}function Qv(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Ni(e,t=e?Ve(e):null){return!e||!e.isConnected||!t||Qv(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var ex='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';function tx(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return At(n)?n.host:null}function ic(e){for(let t of Array.from(e.children))if(Ae(t)==="summary")return t;return null}function nx(e,t){let n=ic(t);return!!n&&(e===n||U(n,e))}function jd(e){let t=e?Ae(e):"";return e!=null&&e.matches(ex)&&(t!=="summary"||e.parentElement!=null&&Ae(e.parentElement)==="details"&&ic(e.parentElement)===e)&&(t!=="details"||ic(e)==null)&&(t!=="input"||e.type!=="hidden")}function sc(e){if(!jd(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=tx(t)){let n=t!==e,o=Ae(t)==="slot";if(t.hasAttribute("inert")||n&&Ae(t)==="details"&&!t.open&&!nx(e,t)||t.hasAttribute("hidden")||!o&&!ox(t,n))return!1}return!0}function ox(e,t){let n=Ve(e);return t?n.display!=="none":Ni(e,n)}function $d(e){let t=e.tabIndex;if(t<0){let n=Ae(e);if(n==="details"||n==="audio"||n==="video"||ae(e)&&e.isContentEditable)return 0}return t}function rc(e){if(Ae(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Ud(e,t){let n=rc(e);if(!n)return!0;let o=t.find(r=>{let i=rc(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=rc(r);return i?.name===n.name&&i.form===n.form})===n}function Wd(e){if(ae(e)&&Ae(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return ae(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function ac(e,t){Wd(e).forEach(n=>{jd(n)&&t.push(n),ac(n,t)})}function zd(e,t,n){Wd(e).forEach(o=>{ae(o)&&o.matches(t)&&n.push(o),zd(o,t,n)})}function tr(e){return sc(e)&&$d(e)>=0}function cc(e){let t=[];return ac(e,t),t.filter(sc)}function nr(e){let t=cc(e);return t.filter(n=>$d(n)>=0&&Ud(n,t))}function qd(e,t){let n=nr(e),o=n.length;if(o===0)return;let r=nt(ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Ai(e){return qd(ie(e).body,1)||e}function Ii(e){return qd(ie(e).body,-1)||e}function Gd(e,t,n){if(!e)return null;let o=[];ac(ie(e).body,o);let r=o.indexOf(e);if(r===-1)return null;let i=o.filter(sc);for(let s=1;s<o.length;s+=1){let a=o[(r+t*s+o.length)%o.length];if(!U(n,a)&&tr(a)&&Ud(a,i))return a}return o[r]}function tn(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!U(n,o)}function Yd(e){nr(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function lc(e){let t=[];zd(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}function vt(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...vt(e,r.id,n)])}function uc(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}function qt(e){return`data-base-ui-${e}`}var Di=0;function Mi(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Di);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),et;let s=requestAnimationFrame(i);return Di=s,()=>{Di===s&&(cancelAnimationFrame(s),Di=0)}}var Kd="data-base-ui-inert",or=new WeakMap,Li=new WeakSet,rr=new WeakMap,dc=0;function Qd(e){return e?At(e)?e.host:Qd(e.parentNode):null}var Xd=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=Qd(n);return e.contains(o)?o:null}).filter(n=>n!=null),Jd=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},Zd=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Ae(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o};function rx(e,t,n,{mark:o=!0}){let r=Xd(t,e),i=o?Zd(t,Jd(r),new Set(r)):[],s=[],a=[];if(n){let l=Xd(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(l);Zd(t,Jd(c),new Set(c)).forEach(u=>{let g=u.getAttribute("aria-hidden"),m=g!==null&&g!=="false",f=(or.get(u)||0)+1;or.set(u,f),s.push(u),f===1&&m&&Li.add(u),m||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(l=>{let c=(rr.get(l)||0)+1;rr.set(l,c),a.push(l),c===1&&l.setAttribute(Kd,"")}),dc+=1,()=>{s.forEach(l=>{let c=(or.get(l)||0)-1;or.set(l,c),c||(Li.has(l)||l.removeAttribute("aria-hidden"),Li.delete(l))}),o&&a.forEach(l=>{let c=(rr.get(l)||0)-1;rr.set(l,c),c||l.removeAttribute(Kd)}),dc-=1,dc||(or=new WeakMap,Li=new WeakSet,rr=new WeakMap)}}function pc(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=ie(e[0]).body;return rx(e,r,n,{mark:o})}var Ee=p(E(),1),fc=p(Vt(),1);var ep={style:{transition:"none"}},co="data-base-ui-click-trigger",ix="data-base-ui-swipe-ignore",sx="data-swipe-ignore",rE=`[${ix}]`,iE=`[${sx}]`;var Fi={fallbackAxisSide:"end"},tp={clipPath:"inset(50%)",position:"fixed",top:0,left:0};var jn=p(_(),1),np=Ee.createContext(null),mc=()=>Ee.useContext(np),ax=qt("portal");function Bi(e={}){let{ref:t,container:n,componentProps:o=Se,elementProps:r}=e,i=gn(),a=mc()?.portalNode,[l,c]=Ee.useState(null),[d,u]=Ee.useState(null),g=$(h=>{h!==null&&u(h)}),m=Ee.useRef(null);N(()=>{if(n===null){m.current&&(m.current=null,u(null),c(null));return}let h=(n&&(fi(n)?n:n.current))??a??document.body;if(h==null){m.current&&(m.current=null,u(null),c(null));return}m.current!==h&&(m.current=h,u(null),c(h))},[n,a]);let f=te("div",o,{ref:[t,g],props:[{id:i,[ax]:""},r]}),v=l&&f?fc.createPortal(f,l):null;return{node:d,nodeId:Ee.isValidElement(f)?f.props.id:void 0,subtree:v}}var ir=Ee.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:l,...c}=t,{node:d,nodeId:u,subtree:g}=Bi({container:a,ref:n,componentProps:t,elementProps:c}),m=Ee.useRef(null),f=Ee.useRef(null),v=Ee.useRef(null),h=Ee.useRef(null),[b,y]=Ee.useState(null),w=Ee.useRef(!1),x=b?.modal,R=b?.open,S=!!b&&!b.modal&&b.open&&!!d;Ee.useEffect(()=>{if(!d||x)return;function T(I){d&&I.relatedTarget&&tn(I)&&(I.type==="focusin"?w.current&&(lc(d),w.current=!1):(Yd(d),w.current=!0))}return Xe(ee(d,"focusin",T,!0),ee(d,"focusout",T,!0))},[d,x]),N(()=>{!d||R!==!0||!w.current||(lc(d),w.current=!1)},[R,d]);let C=Ee.useMemo(()=>({beforeOutsideRef:m,afterOutsideRef:f,beforeInsideRef:v,afterInsideRef:h,portalNode:d,setFocusManagerState:y}),[d]);return(0,jn.jsxs)(Ee.Fragment,{children:[g,(0,jn.jsxs)(np.Provider,{value:C,children:[S&&d&&(0,jn.jsx)(en,{"data-type":"outside",ref:m,onFocus:T=>{if(tn(T,d))v.current?.focus();else{let I=b?b.domReference:null;Ii(I)?.focus()}}}),S&&d&&(0,jn.jsx)("span",{role:l,"aria-owns":u,style:tp}),d&&fc.createPortal(s,d),S&&d&&(0,jn.jsx)(en,{"data-type":"outside",ref:f,onFocus:T=>{if(tn(T,d))h.current?.focus();else{let I=b?b.domReference:null;Ai(I)?.focus(),b?.closeOnFocusOut&&b?.onOpenChange(!1,X(M.focusOut,T.nativeEvent))}}})]})]})});var wn=p(E(),1);function Vi(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var Hi=class{nodesRef={current:[]};events=Vi();addNode(t){this.nodesRef.current.push(t)}removeNode(t){let n=this.nodesRef.current.findIndex(o=>o===t);n!==-1&&this.nodesRef.current.splice(n,1)}};var gc=p(_(),1),op=wn.createContext(null),rp=wn.createContext(null),$n=()=>wn.useContext(op)?.id||null,xt=e=>{let t=wn.useContext(rp);return e??t};function hc(e){let t=gn(),n=xt(e),o=$n();return N(()=>{if(!t)return;let r={id:t,parentId:o};return n?.addNode(r),()=>{n?.removeNode(r)}},[n,t,o]),t}function bc(e){let{children:t,id:n}=e,o=$n();return(0,gc.jsx)(op.Provider,{value:wn.useMemo(()=>({id:n,parentId:o}),[n,o]),children:t})}function yc(e){let{children:t,externalTree:n}=e,o=Le(()=>n??new Hi).current;return(0,gc.jsx)(rp.Provider,{value:o,children:t})}var sr=p(_(),1);function cx(e,t){let n=de(Ce(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(so(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}var ip=20,Rn=[];function vc(){Rn=Rn.filter(e=>e.deref()?.isConnected)}function sp(e){vc(),e&&Ae(e)!=="body"&&(Rn.push(new WeakRef(e)),Rn.length>ip&&(Rn=Rn.slice(-ip)))}function ap(){return vc(),Rn[Rn.length-1]?.deref()}function lx(e){return e?tr(e)?e:nr(e)[0]||e:null}function cp(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=cc(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return tr(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function ar(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:l=!0,closeOnFocusOut:c=!0,openInteractionType:d="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:m,externalTree:f,getInsideElements:v}=e,h=t.useState("open"),b=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:w,dataRef:x}=t.context,R=$(()=>x.current.floatingContext?.nodeId),S=r===!1,C=Qa(b)&&S,T=Fe(r),I=Fe(i),O=Fe(s),j=Fe(d),Z=Fe(h),B=xt(f),k=mc(),P=Ye.useRef(!1),A=Ye.useRef(!1),z=Ye.useRef(!1),D=Ye.useRef(null),L=Ye.useRef(""),ne=Ye.useRef(""),Y=Ye.useRef(null),ge=Ye.useRef(null),Re=to(Y,m,k?.beforeInsideRef),H=to(ge,k?.afterInsideRef),Q=qe(),W=qe(),J=Ht(),xe=k!=null,q=ec(y),he=$((G=q)=>G?nr(G):[]),Pe=$(()=>v?.().filter(G=>G!=null)??[]);Ye.useEffect(()=>{if(o||!l)return;function G(pe){pe.key==="Tab"&&U(q,nt(ie(q)))&&he().length===0&&!C&&Cd(pe)}let le=ie(q);return ee(le,"keydown",G)},[o,q,l,C,he]),Ye.useEffect(()=>{if(o||!h)return;let G=ie(q);function le(){z.current=!1}function pe(He){let K=Ce(He),we=Pe(),oe=U(y,K)||U(b,K)||U(k?.portalNode,K)||we.some(_e=>_e===K||U(_e,K));z.current=!oe,ne.current=He.pointerType||"keyboard",Zt(K,`[${co}]`)&&(A.current=!0,W.start(0,()=>{A.current=!1}))}function De(){ne.current="keyboard"}return Xe(ee(G,"pointerdown",pe,!0),ee(G,"pointerup",le,!0),ee(G,"pointercancel",le,!0),ee(G,"keydown",De,!0),le)},[o,y,b,q,h,k,W,Pe]),Ye.useEffect(()=>{if(o||!c)return;let G=ie(q);function le(){A.current=!0,W.start(0,()=>{A.current=!1})}function pe(we){let oe=Ce(we);tr(oe)&&(D.current=oe)}function De(we){let oe=we.relatedTarget,_e=we.currentTarget,je=Ce(we);l&&oe==null&&je!=null&&U(y,je)&&sp(je),queueMicrotask(()=>{let We=R(),F=t.context.triggerElements,V=Pe(),Me=oe?.hasAttribute(qt("focus-guard"))&&[Y.current,ge.current,k?.beforeInsideRef.current,k?.afterInsideRef.current,k?.beforeOutsideRef.current,k?.afterOutsideRef.current,Nt(g),Nt(u)].includes(oe),Ne=!(U(b,oe)||U(y,oe)||U(oe,y)||U(k?.portalNode,oe)||V.some(be=>be===oe||U(be,oe))||F.hasMatchingElement(be=>U(be,oe))||Me||B&&(vt(B.nodesRef.current,We).find(be=>U(be.context?.elements.floating,oe)||U(be.context?.elements.domReference,oe))||uc(B.nodesRef.current,We).find(be=>[be.context?.elements.floating,ec(be.context?.elements.floating)].includes(oe)||be.context?.elements.domReference===oe)));if(_e===b&&q&&cp(q),a&&_e!==b&&!Ni(je)&&nt(G)===G.body){if(ae(q)&&(q.focus(),a==="popup")){J.request(()=>{q.focus()});return}let be=he(),kt=D.current,ut=(kt&&be.includes(kt)?kt:null)||be[be.length-1]||q;ae(ut)&&ut.focus()}if(x.current.insideReactTree){x.current.insideReactTree=!1;return}(C||!l)&&oe&&Ne&&!A.current&&(C||oe!==ap())&&(P.current=!0,t.setOpen(!1,X(M.focusOut,we)))})}function He(){z.current||(x.current.insideReactTree=!0,Q.start(0,()=>{x.current.insideReactTree=!1}))}let K=ae(b)?b:null;if(!(!y&&!K))return Xe(K&&ee(K,"focusout",De),K&&ee(K,"pointerdown",le),y&&ee(y,"focusin",pe),y&&ee(y,"focusout",De),y&&k&&ee(y,"focusout",He,!0))},[o,b,y,q,l,B,k,t,c,a,he,C,R,x,Q,W,J,u,g,Pe]),Ye.useEffect(()=>{if(o||!y||!h)return;let G=Array.from(k?.portalNode?.querySelectorAll(`[${qt("portal")}]`)||[]),pe=(B?uc(B.nodesRef.current,R()):[]).find(_e=>Qa(_e.context?.elements.domReference||null))?.context?.elements.domReference,He=[...[y,...G,Y.current,ge.current,k?.beforeOutsideRef.current,k?.afterOutsideRef.current,...Pe()],pe,Nt(g),Nt(u),C?b:null].filter(_e=>_e!=null),K=pc(He,{ariaHidden:l||C,mark:!1}),we=[y,...G].filter(_e=>_e!=null),oe=pc(we);return()=>{oe(),K()}},[h,o,b,y,l,k,C,B,R,u,g,Pe]),N(()=>{if(!h||o||!ae(q))return;L.current="",ne.current="";let G=ie(q),le=nt(G);queueMicrotask(()=>{let pe=T.current,De=typeof pe=="function"?pe(j.current||""):pe;if(De===void 0||De===!1||U(q,le))return;let K=null,we=()=>(K==null&&(K=he(q)),K[0]||q),oe;De===!0||De===null?oe=we():oe=Nt(De),oe=oe||we();let _e=U(q,nt(G)),je=x.current.openEvent,We=je?.type==="mousedown"&&so(je);Mi(oe,{sync:We,preventScroll:oe===q,shouldFocus(){if(!Z.current)return!1;if(_e)return!0;let F=nt(G);return!(F!==oe&&U(q,F))}})})},[o,h,q,he,T,j,Z,x]);let se=Ye.useRef(null);N(()=>{if(o||!q){se.current=null;return}se.current&&(se.current.cancelled=!0,se.current=null);let G=ie(q),le=nt(G),pe=j.current==null;sp(le);function De(K){if(K.open||(L.current=cx(K.nativeEvent,ne.current)),(K.reason===M.focusOut&&K.triggerElement?.hasAttribute(qt("focus-guard"))||K.reason===M.triggerHover&&K.nativeEvent.type==="mouseleave")&&(P.current=!0),K.reason===M.outsidePress)if(K.nested)P.current=!1;else if(so(K.nativeEvent)||wi(K.nativeEvent))P.current=!1;else{let we=!1;ie(q).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?P.current=!1:P.current=!0}}w.on("openchange",De);function He(K){let we=I.current,oe=typeof we=="function"?we(K):we;if(oe===void 0||oe===!1)return null;oe===null&&(oe=!0);let _e=b?.isConnected?b:null,je=le?.isConnected&&Ae(le)!=="body"?le:null,We=pe?je||_e:_e||je;return We||(We=ap()||null),typeof oe=="boolean"?We:Nt(oe)||We||null}return()=>{w.off("openchange",De);let K=nt(G),we=Pe(),oe=U(y,K)||we.some(V=>V===K||U(V,K))||B&&vt(B.nodesRef.current,R(),!1).some(V=>U(V.context?.elements.floating,K)),_e=I.current,je=L.current,We=He(je),F={cancelled:!1};se.current=F,queueMicrotask(()=>{se.current===F&&(se.current=null);let V=lx(We),Me=O.current??typeof _e!="boolean";if(!F.cancelled&&_e&&!P.current&&ae(V)&&(!(!Me&&V!==K&&K!==G.body)||oe)){let Ne={preventScroll:!0};je==="keyboard"&&(Ne.focusVisible=!0),V.focus(Ne)}P.current=!1})}},[o,y,q,I,O,j,w,B,b,R,Pe]),N(()=>{if(!ke.engine.webkit||h||!y)return;let G=nt(ie(y));!ae(G)||!Vn(G)||U(y,G)&&G.blur()},[h,y]),N(()=>{if(!(o||!k))return k.setFocusManagerState({modal:l,closeOnFocusOut:c,open:h,onOpenChange:t.setOpen,domReference:b}),()=>{k.setFocusManagerState(null)}},[o,k,l,h,t,c,b]),N(()=>{if(!(o||!q))return cp(q),()=>{queueMicrotask(vc)}},[o,q]);let Te=!o&&(l?!C:!0)&&(xe||l);return(0,sr.jsxs)(Ye.Fragment,{children:[Te&&(0,sr.jsx)(en,{"data-type":"inside",ref:Re,onFocus:G=>{if(l){let le=he();Mi(le[le.length-1])}else k?.portalNode&&(P.current=!1,tn(G,k.portalNode)?Ai(b)?.focus():Nt(g??k.beforeOutsideRef)?.focus())}}),n,Te&&(0,sr.jsx)(en,{"data-type":"inside",ref:H,onFocus:G=>{l?Mi(he()[0]):k?.portalNode&&(c&&(P.current=!0),tn(G,k.portalNode)?Ii(b)?.focus():Nt(u??k.afterOutsideRef)?.focus())}})]})}var cr=p(E(),1);function lr(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:l=M.triggerPress}=t,c=e.context.dataRef,d=cr.useRef(void 0),u=Ht(),g=qe(),m=cr.useMemo(()=>{function f(h,b,y,w){let x=X(l,b,y);h&&w==="touch"&&a>0?g.start(a,()=>{e.setOpen(!0,x)}):e.setOpen(h,x)}function v(h,b,y){let w=c.current.openEvent,x=e.select("domReferenceElement")!==b;return h&&x||!h||!r?!0:w&&(typeof s=="function"?s():s)?!y(w.type):!1}return{onPointerDown(h){d.current=ft(h.pointerType,!0)&&wi(h.nativeEvent)?"virtual":h.pointerType},onMouseDown(h){let b=d.current,y=h.nativeEvent,w=e.select("open");if(h.button!==0||o==="click"||ft(b,!0)&&i)return;let x=v(w,h.currentTarget,T=>T==="click"||T==="mousedown"),R=Ce(y),S=Vn(R);if(S||b==="virtual"){f(x,y,S?R:h.currentTarget,b);return}let C=h.currentTarget;u.request(()=>{f(x,y,C,b)})},onClick(h){if(o==="mousedown-only")return;let b=d.current;if(o==="mousedown"&&b){d.current=void 0;return}if(ft(b,!0)&&i)return;let y=e.select("open"),w=v(y,h.currentTarget,x=>x==="click"||x==="mousedown"||x==="keydown"||x==="keyup");f(w,h.nativeEvent,h.currentTarget,b)},onKeyDown(){d.current=void 0}}},[c,o,i,l,e,s,r,u,g,a]);return cr.useMemo(()=>n?{reference:m}:Se,[n,m])}var ct=p(E(),1);function ux(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",l=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,d=t.axis==="x"?i.height:0,u=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,g-=o||0,(!r||l)&&(u=s&&t.x!=null?t.x:u,g=a&&t.y!=null?t.y:g),r=!0,{width:c,height:d,x:u,y:g,top:g,right:u+c,bottom:g+d,left:u}}}}function lp(e){return e!=null&&e.clientX!=null}function xc(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,l=ct.useRef(!1),c=ct.useRef(null),[d,u]=ct.useState(),[g,m]=ct.useState([]),f=$(w=>{e.set("positionReference",w)}),v=$((w,x,R)=>{l.current||a.current.openEvent&&!lp(a.current.openEvent)||e.set("positionReference",ux(R??s,{x:w,y:x,axis:o,dataRef:a,pointerType:d}))}),h=$(w=>{r?c.current||(v(w.clientX,w.clientY,w.currentTarget),m([])):v(w.clientX,w.clientY,w.currentTarget)}),b=ft(d)?i:r;ct.useEffect(()=>{if(!n){f(s);return}if(!b)return;function w(){c.current?.(),c.current=null}let x=de(i);function R(S){let C=Ce(S);U(i,C)?w():v(S.clientX,S.clientY)}return!a.current.openEvent||lp(a.current.openEvent)?c.current=ee(x,"mousemove",R):f(s),w},[b,n,i,a,s,e,v,f,g]),ct.useEffect(()=>()=>{e.set("positionReference",null)},[e]),ct.useEffect(()=>{n&&!i&&(l.current=!1)},[n,i]),ct.useEffect(()=>{!n&&r&&(l.current=!0)},[n,r]);let y=ct.useMemo(()=>{function w(x){u(x.pointerType)}return{onPointerDown:w,onPointerEnter:w,onMouseMove:h,onMouseEnter:h}},[h]);return ct.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Je=p(E(),1);function dx(){return!1}function px(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Un(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=dx,bubbles:a,externalTree:l}=t,c=e.useState("open"),d=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,m=xt(l),f=$(typeof r=="function"?r:()=>!1),v=typeof r=="function"?f:r,h=v!==!1,b=$(()=>i),{escapeKey:y,outsidePress:w}=px(a),x=Je.useRef(!1),R=Je.useRef(!1),S=Je.useRef(!1),C=Je.useRef(!1),T=Je.useRef(!1),I=Je.useRef(""),O=Je.useRef(null),j=qe(),Z=qe(),B=qe(),k=$(()=>{Z.clear(),u.current.insideReactTree=!1}),P=$(H=>{let Q=u.current.floatingContext?.nodeId;return(m?vt(m.nodesRef.current,Q):[]).some(J=>J.context?.open&&!J.context.dataRef.current[H])}),A=$(H=>Ci(H,e.select("floatingElement"))||Ci(H,e.select("domReferenceElement"))),z=$(H=>{s()&&e.setOpen(!1,X(M.triggerPress,H.nativeEvent))}),D=$(H=>{if(!c||!n||!o||H.key!=="Escape")return;let Q=Ed(H)?H.nativeEvent:H;if(T.current||Q.isComposing||!y&&P("__escapeKeyBubbles"))return;let W=X(M.escapeKey,Q);e.setOpen(!1,W),W.isCanceled||H.preventDefault(),!y&&!W.isPropagationAllowed&&H.stopPropagation()}),L=$(()=>{u.current.insideReactTree=!0,Z.start(0,k)}),ne=$(H=>{if(!c||!n||H.button!==0)return;let Q=Ce(H.nativeEvent);U(e.select("floatingElement"),Q)&&(x.current||(x.current=!0,R.current=!1))}),Y=$(H=>{!c||!n||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&x.current&&(R.current=!0)});Je.useEffect(()=>{function H(Q){Q.open||(C.current=!1)}return g.on("openchange",H),()=>{g.off("openchange",H)}},[g]),Je.useEffect(()=>k,[k]),Je.useEffect(()=>{if(!c||!n)return c||(C.current=!1,T.current=!1,I.current="",O.current=null),k;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=w;let H=new ze,Q=ie(d);function W(){B.clear(),T.current=!0}function J(){T.current=!0,B.start(ke.engine.webkit?5:0,()=>{T.current=!1})}function xe(){S.current=!0,H.start(0,()=>{S.current=!1})}function q(){x.current=!1,R.current=!1}function he(){let F=I.current,V=F==="pen"||!F?"mouse":F,Me=b(),Ne=typeof Me=="function"?Me():Me;return typeof Ne=="string"?Ne:Ne[V]}function Pe(F){let V=he();return V==="intentional"&&F.type!=="click"||V==="sloppy"&&F.type==="click"}function se(F){let V=u.current.floatingContext?.nodeId,Me=m&&vt(m.nodesRef.current,V).some(Ne=>Ci(F,Ne.context?.elements.floating));return A(F)||Me}function Te(F){if(Pe(F)){F.type!=="click"&&!A(F)&&(H.clear(),S.current=!1),k();return}if(u.current.insideReactTree){k();return}let V=Ce(F),Me=`[${qt("inert")}]`,Ne=re(V)?V.getRootNode():null,be=Array.from((At(Ne)?Ne:ie(e.select("floatingElement"))).querySelectorAll(Me)),kt=e.context.triggerElements;if(V&&(kt.hasElement(V)||kt.hasMatchingElement(dt=>U(dt,V))))return;let ut=re(V)?V:null;for(;ut&&!Ut(ut);){let dt=jt(ut);if(Ut(dt)||!re(dt))break;ut=dt}if(!(be.length&&re(V)&&!_d(V)&&!U(V,e.select("floatingElement"))&&be.every(dt=>!U(ut,dt)))){if(ae(V)&&!("touches"in F)){let dt=Ut(V),ht=Ve(V),Bo=/auto|scroll/,Kr=dt||Bo.test(ht.overflowX),Xr=dt||Bo.test(ht.overflowY),Zn=Kr&&V.clientWidth>0&&V.scrollWidth>V.clientWidth,Jr=Xr&&V.clientHeight>0&&V.scrollHeight>V.clientHeight,Qn=ht.direction==="rtl",An=Jr&&(Qn?F.offsetX<=V.offsetWidth-V.clientWidth:F.offsetX>V.clientWidth),Zr=Zn&&F.offsetY>V.clientHeight;if(An||Zr)return}if(!se(F)){if(he()==="intentional"){if(F.detail!==0&&!so(F)&&!C.current)return;if(S.current){H.clear(),S.current=!1;return}}typeof v=="function"&&!v(F)||P("__outsidePressBubbles")||(e.setOpen(!1,X(M.outsidePress,F)),k())}}}function G(F){he()!=="sloppy"||F.pointerType==="touch"||!e.select("open")||!n||A(F)||Te(F)}function le(F){if(he()!=="sloppy"||!e.select("open")||!n||A(F))return;let V=F.touches[0];V&&(O.current={startTime:Date.now(),startX:V.clientX,startY:V.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},j.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function pe(F,V){let Me=Ce(F);if(!Me)return;let Ne=ee(Me,F.type,()=>{V(F),Ne()})}function De(F){I.current="touch",pe(F,le)}function He(F){j.clear(),F.type==="pointerdown"&&(F.button===0&&(C.current=!0),I.current=F.pointerType),!(F.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&pe(F,V=>{V.type==="pointerdown"?G(V):Te(V)})}function K(F){if(F.type==="pointercancel"&&(C.current=!1),!x.current)return;let V=R.current;if(q(),he()==="intentional"){if(F.type==="pointercancel"){V&&xe();return}if(!se(F)){if(V){xe();return}typeof v=="function"&&!v(F)||(H.clear(),S.current=!0,k())}}}function we(F){if(he()!=="sloppy"||!O.current||A(F))return;let V=F.touches[0];if(!V)return;let Me=Math.abs(V.clientX-O.current.startX),Ne=Math.abs(V.clientY-O.current.startY),be=Math.sqrt(Me*Me+Ne*Ne);be>5&&(O.current.dismissOnTouchEnd=!0),be>10&&(Te(F),j.clear(),O.current=null)}function oe(F){pe(F,we)}function _e(F){he()!=="sloppy"||!O.current||A(F)||(O.current.dismissOnTouchEnd&&Te(F),j.clear(),O.current=null)}function je(F){pe(F,_e)}let We=Xe(o&&Xe(ee(Q,"keydown",D),ee(Q,"compositionstart",W),ee(Q,"compositionend",J)),h&&Xe(ee(Q,"click",He,!0),ee(Q,"pointerdown",He,!0),ee(Q,"pointerup",K,!0),ee(Q,"pointercancel",K,!0),ee(Q,"mousedown",He,!0),ee(Q,"mouseup",K,!0),ee(Q,"touchstart",De,{capture:!0,passive:!0}),ee(Q,"touchmove",oe,{capture:!0,passive:!0}),ee(Q,"touchend",je,{capture:!0,passive:!0})));return()=>{We(),H.clear(),q(),S.current=!1}},[u,d,o,h,v,c,n,y,w,D,k,b,P,A,m,e,j,B]);let ge=Je.useMemo(()=>({onKeyDown:D,onPointerDown:z,onClick:z}),[D,z]),Re=Je.useMemo(()=>({onKeyDown:D,onPointerDown:Y,onMouseDown:Y,onClickCapture:L,onMouseDownCapture(H){L(),ne(H)},onPointerDownCapture(H){L(),ne(H)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[D,L,ne,Y]);return Je.useMemo(()=>n?{reference:ge,floating:Re,trigger:ge}:{},[n,ge,Re])}var Sn=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(ye(99,this.componentName,t,this.componentName));n.setOpen(!0,X(M.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,X(M.imperativeAction))}};var Rc=p(E(),1),fp=p(Vt(),1);function up(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),l=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),d=s;return t.useSyncedValue("floatingId",r),N(()=>{let u={open:a,floatingId:r,referenceElement:l,floatingElement:c};re(l)&&(u.domReferenceElement=l),o.state.positionReference===o.state.referenceElement&&(u.positionReference=l),o.update(u)},[a,r,l,c,o]),o.context.onOpenChange=d,o.context.nested=i,o}var wc=p(E(),1);function dp(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=$(r),{mounted:l,setMounted:c,transitionStatus:d}=od(t,!1,!1,s),u=t?!1:o;N(()=>{t&&a(!1)},[t,a]);let g=wc.useRef(l),m=wc.useRef(!1),f=ui(),v=()=>{g.current=!1,c(!1),i()};N(()=>{g.current=l,m.current&&(m.current=!1,!t&&l&&v())});let h=$(()=>{if(g.current){if(t){m.current=!0,f();return}v()}});return fn({enabled:l&&!t&&!u,open:t,ref:n,onComplete(){t||h()}}),{mounted:l,transitionStatus:d,preventUnmountingOnClose:u,forceUnmount:h}}var lo={tabIndex:-1,[Ko]:""};function ji(e){return t=>t==="touch"?e.current:!0}function uo(e,t=!1){let n=gn(),o=$n()!=null,r=Le(()=>e(n,o)).current;return up({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function po({handle:e,store:t}){return N(()=>e.attachStore(t),[e,t]),null}function pp(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function fx(e,t){let n=Rc.useRef(null);return $(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),pp(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),pp(t))})}function ur(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function Sc(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function mp(e,t,n,o={}){let r=n.reason,i=r===M.triggerHover,s=t&&r===M.triggerFocus,a=!t&&(r===M.triggerPress||r===M.escapeKey),l=Sc(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let d=ur(e.state,t,n.trigger,l()),u={...o.extraState,...d};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?fp.flushSync(c):c()}function fo(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=fx(e,n),s=$(l=>{let c=n.select("open"),d=n.select("activeTriggerId");if(d===e){let u={activeTriggerElement:l,...c?o:null};n.update(u);return}if(d==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:l,...o};n.update(u)}}),a=$(l=>{i(l),l&&s(l)});return N(()=>(a(t.current),()=>a(null)),[a,t,n,e]),N(()=>{if(r){let l={activeTriggerElement:t.current,...o};n.update(l)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function mo(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=Rc.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");N(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let l=e.context.triggerElements.size,c={};e.state.triggerCount!==l&&(c.triggerCount=l);let d=e.select("activeTriggerId"),u=null;if(d){let g=e.context.triggerElements.getById(d);if(g)o.current=d,g!==e.state.activeTriggerElement&&(c.activeTriggerElement=g);else{for(let[m,f]of e.context.triggerElements.entries())if(f===e.state.activeTriggerElement){c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m;break}c.activeTriggerId===void 0&&(o.current===d?u=d:o.current=null)}}else o.current=null;if(!u&&!d&&!e.state.openedWithoutTrigger&&l===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[m,f]=g.value;c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=X(M.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function go(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=dp({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return Le(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function ho(e,t){e.useSyncedValues(t),N(()=>()=>{e.update({activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se})},[e])}function $i(e,t){N(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),N(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Lt=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var Ep=p(E(),1),Tc=p(Ui(),1),Pp=p(wp(),1);var Rp=p(E(),1);var Ec=[],Pc;function Sp(){return Pc}function Cp(e){Ec.push(e)}function Wn(e){let t=(n,o)=>{let r=Le(Nx).current,i;try{Pc=r;for(let s of Ec)s.before(r);i=e(n,o);for(let s of Ec)s.after(r);r.didInitialize=!0}finally{Pc=void 0}return i};return t.displayName=e.displayName||e.name,t}function yo(e){return Rp.forwardRef(Wn(e))}function Nx(){return{didInitialize:!1}}var Ax=no(19),Ix=Ax?Mx:Lx;function zi(e,t,n,o,r){return Ix(e,t,n,o,r)}function Dx(e,t,n,o,r){let i=Ep.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,Tc.useSyncExternalStore)(e.subscribe,i,i)}Cp({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,Tc.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function Mx(e,t,n,o,r){let i=Sp();if(!i)return Dx(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function Lx(e,t,n,o,r){return(0,Pp.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var qi=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return zi(this,t,n,o,r)}};var zn=p(E(),1);var wt=class extends qi{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){zn.useDebugValue(t);let o=this;N(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;N(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);N(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){zn.useDebugValue(t);let o=this,r=n!==void 0;N(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return zn.useDebugValue(t),zi(this,this.selectors[t],n,o,r)}useContextCallback(t,n){zn.useDebugValue(t);let o=$(n??et);this.context[t]=o}useStateSetter(t){let n=zn.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}};var Fx={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Gi=class extends wt{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:Vi(),nested:o,triggerElements:i},Fx),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&Pd(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function vo(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Gi({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se}}var dr=e=>e.triggerIdProp??e.activeTriggerId,Yi=e=>e.openProp??e.open,Tp=e=>(e.popupElement?.id??e.floatingId)||void 0;function _p(e,t){return t!==void 0&&Yi(e)&&dr(e)===t}function Bx(e,t){return _p(e,t)?!0:t!==void 0&&Yi(e)&&dr(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var nn={open:Yi,mounted:e=>e.mounted,transitionStatus:e=>Yi(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:dr,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:Tp,isTriggerActive:(e,t)=>t!==void 0&&dr(e)===t,isOpenedByTrigger:(e,t)=>_p(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&dr(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Bx(e,t)?Tp(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var _c=p(E(),1),kp=p(Ui(),1);function xo(e){let t=_c.useCallback(o=>e===void 0?et:e.subscribeStore(o),[e]),n=_c.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,kp.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Gt=p(E(),1);var kc=ke.os.mac&&ke.engine.webkit;function Oc(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Gt.useRef(!1),a=Gt.useRef(null),l=Gt.useRef(!0),c=qe();Gt.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let g=de(u);function m(){let h=e.select("domReferenceElement");!e.select("open")&&ae(h)&&h===nt(ie(h))&&(s.current=!0,a.current=h)}function f(){l.current=!0}function v(){l.current=!1}return Xe(ee(g,"blur",m),kc&&ee(g,"keydown",f,!0),kc&&ee(g,"pointerdown",v,!0))},[e,n]),Gt.useEffect(()=>{if(!n)return;function u(g){if(g.reason===M.triggerPress||g.reason===M.escapeKey){let m=e.select("domReferenceElement");re(m)&&(a.current=m,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let d=Gt.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(g){let m=g.currentTarget;if(s.current){if(a.current===m)return;u()}let f=Ce(g.nativeEvent);if(re(f)){if(kc&&!g.relatedTarget){if(!l.current&&!Vn(f))return}else if(!kd(f))return}let v=yn(g.relatedTarget,e.context.triggerElements),{nativeEvent:h,currentTarget:b}=g;if(e.select("open")&&v||!o){e.setOpen(!0,X(M.triggerFocus,h,b));return}c.start(o,()=>{s.current||e.setOpen(!0,X(M.triggerFocus,h,b))})},onBlur(g){u();let m=g.relatedTarget,f=g.nativeEvent,v=re(m)&&m.hasAttribute(qt("focus-guard"))&&m.getAttribute("data-type")==="outside";c.start(0,()=>{let h=e.select("domReferenceElement"),b=nt(ie(h));!m&&b===h||U(i.current.floatingContext?.refs.floating.current,b)||U(h,b)||v||yn(m??b,e.context.triggerElements)||e.setOpen(!1,X(M.triggerFocus,f))})}}},[i,o,e,c]);return Gt.useMemo(()=>n?{reference:d,trigger:d}:{},[n,d])}var Ac=p(E(),1);var Nc=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ze;restTimeout=new ze;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Ki=new WeakMap;function wo(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Ki.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Ki.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function Xi(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=Ki.get(n);i&&i!==e&&wo(i),wo(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,Ki.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ro(e){let t=e.context.dataRef.current,n=Le(()=>t.hoverInteractionState??Nc.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),oo(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function pr(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:l}=e.context,c=xt(),d=$n(),u=Ro(e),g=qe(),m=$(()=>Ei(l.current.openEvent?.type,u.interactedInside)),f=$(()=>Od(l.current.openEvent?.type)),v=$(()=>{wo(u)});N(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Ac.useEffect(()=>v,[v]),N(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&f()&&re(a)&&s){let h=a,b=s,y=ie(s),w=c?.nodesRef.current.find(C=>C.id===d)?.context?.elements.floating;w&&(w.style.pointerEvents="");let x=u.pointerEventsScopeElement!==b?u.pointerEventsScopeElement:null,R=w!==b?w:null,S=u.handleCloseOptions?.getScope?.()??x??R??Zt(h,"[data-rootownerid]")??y.body;return Xi(u,{scopeElement:S,referenceElement:h,floatingElement:b}),()=>{v()}}},[n,i,a,s,u,f,c,d,v]),Ac.useEffect(()=>{if(!n)return;function h(){return!!(c&&d&&vt(c.nodesRef.current,d).length>0)}function b(C){let T=Dt(o,"close",u.pointerType),I=()=>{e.setOpen(!1,X(M.triggerHover,C)),c?.events.emit("floating.closed",C)};T?u.openChangeTimeout.start(T,I):(u.openChangeTimeout.clear(),I())}function y(C){let T=Ce(C);if(!Za(T)){u.interactedInside=!1;return}u.interactedInside=Zt(T,"[aria-haspopup]")!=null}function w(){u.openChangeTimeout.clear(),g.clear(),c?.events.off("floating.closed",R),v()}function x(C){if(h()&&c){c.events.on("floating.closed",R);return}if(yn(C.relatedTarget,e.context.triggerElements))return;let T=l.current.floatingContext?.nodeId??r,I=C.relatedTarget;if(!(c&&T&&re(I)&&vt(c.nodesRef.current,T,!1).some(j=>U(j.context?.elements.floating,I)))){if(u.handler){u.handler(C);return}v(),f()&&!m()&&b(C)}}function R(C){!c||!d||h()||g.start(0,()=>{c.events.off("floating.closed",R),e.setOpen(!1,X(M.triggerHover,C)),c.events.emit("floating.closed",C)})}let S=s;return Xe(S&&ee(S,"mouseenter",w),S&&ee(S,"mouseleave",x),S&&ee(S,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",R)})},[n,s,e,l,o,r,f,m,v,u,c,d,g])}var Cn=p(E(),1),Op=p(Vt(),1);var Vx={current:null};function fr(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:l=Vx,externalTree:c,isActiveTrigger:d=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:m,guardStaleOpen:f=!1}=t,{dataRef:v,events:h}=e.context,b=xt(c),y=Ro(e),w=Cn.useRef(!1),x=Fe(r),R=Fe(o),S=Fe(s),C=Fe(n),T=Fe(m),I=Fe(g),O=$(()=>Ei(v.current.openEvent?.type,y.interactedInside)),j=$(()=>T.current?.()!==!1),Z=$((P,A,z)=>{let D=e.context.triggerElements;if(D.hasElement(A))return!P||!U(P,A);if(!re(z))return!1;let L=z;return D.hasMatchingElement(ne=>U(ne,L))&&(!P||!U(P,L))}),B=$(()=>{if(!y.handler)return;ie(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),k=$(()=>{wo(y)});return d&&(y.handleCloseOptions=r?.__options),Cn.useEffect(()=>B,[B]),Cn.useEffect(()=>{if(!n)return;function P(A){A.open?w.current=!1:(w.current=A.reason===M.triggerHover,B(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return h.on("openchange",P),()=>{h.off("openchange",P)}},[n,h,y,B]),Cn.useEffect(()=>{if(!n)return;function P(Y,ge=!0){let Re=Dt(R.current,"close",y.pointerType);Re?y.openChangeTimeout.start(Re,()=>{e.setOpen(!1,X(M.triggerHover,Y)),b?.events.emit("floating.closed",Y)}):ge&&(y.openChangeTimeout.clear(),e.setOpen(!1,X(M.triggerHover,Y)),b?.events.emit("floating.closed",Y))}let A=l.current??(d?e.select("domReferenceElement"):null);if(!re(A))return;function z(Y){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!ft(y.pointerType))return;let ge=tc(S.current),Re=Dt(R.current,"open",y.pointerType),H=Ce(Y),Q=Y.currentTarget??null,W=e.select("domReferenceElement"),J=Q;if(re(H)&&!e.context.triggerElements.hasElement(H)){for(let pe of e.context.triggerElements.elements())if(U(pe,H)){J=pe;break}}re(Q)&&re(W)&&!e.context.triggerElements.hasElement(Q)&&U(Q,W)&&(J=W);let xe=J==null?!1:Z(W,J,H),q=e.select("open"),he=I.current?.()??e.select("transitionStatus")==="ending",Pe=!q&&he&&w.current,se=!xe&&re(J)&&re(W)&&U(W,J)&&Pe,Te=ge>0&&!Re,G=xe&&(q||Pe)||se,le=!q||xe;if(G){j()&&e.setOpen(!0,X(M.triggerHover,Y,J));return}Te||(Re?y.openChangeTimeout.start(Re,()=>{le&&j()&&e.setOpen(!0,X(M.triggerHover,Y,J))}):le&&j()&&e.setOpen(!0,X(M.triggerHover,Y,J)))}function D(Y){if(O()){k();return}B();let ge=e.select("domReferenceElement"),Re=ie(ge);y.restTimeout.clear(),y.restTimeoutPending=!1;let H=v.current.floatingContext??u?.();if(yn(Y.relatedTarget,e.context.triggerElements))return;if(x.current&&H){e.select("open")||y.openChangeTimeout.clear();let W=l.current;y.handler=x.current({...H,tree:b,x:Y.clientX,y:Y.clientY,onClose(){k(),B(),C.current&&!O()&&W===e.select("domReferenceElement")&&P(Y,!0)}}),Re.addEventListener("mousemove",y.handler),y.handler(Y);return}(y.pointerType==="touch"?!U(e.select("floatingElement"),Y.relatedTarget):!0)&&P(Y)}function L(Y){U(A,Y.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let ne=f?ee(A,"mouseout",L):void 0;return a?Xe(ee(A,"mousemove",z,{once:!0}),ee(A,"mouseenter",z),ee(A,"mouseleave",D),ne):Xe(ee(A,"mouseenter",z),ee(A,"mouseleave",D),ne)},[B,k,v,R,e,n,x,y,d,Z,O,i,a,S,l,b,C,u,I,j,f]),Cn.useMemo(()=>{if(!n)return;function P(A){y.pointerType=A.pointerType}return{onPointerDown:P,onPointerEnter:P,onMouseMove(A){let{nativeEvent:z}=A,D=A.currentTarget,L=e.select("domReferenceElement"),ne=e.select("open"),Y=Z(L,D,A.target);if(i&&!ft(y.pointerType))return;if(ne&&Y&&y.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let Q=y.handleCloseOptions?.getScope?.()??D.ownerDocument.body;Xi(y,{scopeElement:Q,referenceElement:D,floatingElement:H})}}let ge=tc(S.current);if(ne&&!Y||ge===0||!Y&&y.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;y.restTimeout.clear();function Re(){if(y.restTimeoutPending=!1,O())return;let H=e.select("open");!y.blockMouseMove&&(!H||Y)&&j()&&e.setOpen(!0,X(M.triggerHover,z,D))}y.pointerType==="touch"?Op.flushSync(()=>{Re()}):Y&&ne?Re():(y.restTimeoutPending=!0,y.restTimeout.start(ge,Re))}}},[n,y,O,Z,i,e,S,j])}var Np=.1,Hx=Np*Np,ve=.5;function Ji(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Zi(e,t,n,o,r,i,s,a,l,c){let d=!1;return Ji(e,t,n,o,r,i)&&(d=!d),Ji(e,t,r,i,s,a)&&(d=!d),Ji(e,t,s,a,l,c)&&(d=!d),Ji(e,t,l,c,n,o)&&(d=!d),d}function jx(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Qi(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),l=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=l&&t<=c}function mr(e={}){let{blockPointerEvents:t=!1}=e,n=new ze,o=({x:r,y:i,placement:s,elements:a,onClose:l,nodeId:c,tree:d})=>{let u=s?.split("-")[0],g=!1,m=null,f=null,v=typeof performance<"u"?performance.now():0;function h(y,w){let x=performance.now(),R=x-v;if(m===null||f===null||R===0)return m=y,f=w,v=x,!1;let S=y-m,C=w-f,T=S*S+C*C,I=R*R*Hx;return m=y,f=w,v=x,T<I}function b(){n.clear(),l()}return function(w){n.clear();let x=a.domReference,R=a.floating;if(!x||!R||u==null||r==null||i==null)return;let{clientX:S,clientY:C}=w,T=Ce(w),I=w.type==="mouseleave",O=U(R,T),j=U(x,T);if(O&&(g=!0,!I))return;if(j&&(g=!1,!I)){g=!0;return}if(I&&re(w.relatedTarget)&&U(R,w.relatedTarget))return;function Z(){return!!(d&&vt(d.nodesRef.current,c).length>0)}function B(){Z()||b()}if(Z())return;let k=x.getBoundingClientRect(),P=R.getBoundingClientRect(),A=r>P.right-P.width/2,z=i>P.bottom-P.height/2,D=P.width>k.width,L=P.height>k.height,ne=(D?k:P).left,Y=(D?k:P).right,ge=(L?k:P).top,Re=(L?k:P).bottom;if(u==="top"&&i>=k.bottom-1||u==="bottom"&&i<=k.top+1||u==="left"&&r>=k.right-1||u==="right"&&r<=k.left+1){B();return}let H=!1;switch(u){case"top":H=Qi(S,C,ne,k.top+1,Y,P.bottom-1);break;case"bottom":H=Qi(S,C,ne,P.top+1,Y,k.bottom-1);break;case"left":H=Qi(S,C,P.right-1,Re,k.left+1,ge);break;case"right":H=Qi(S,C,k.right-1,Re,P.left+1,ge);break;default:}if(H)return;if(g&&!jx(S,C,k)){B();return}if(!I&&h(S,C)){B();return}let Q=!1;switch(u){case"top":{let W=D?ve/2:ve*4,J=D||A?r+W:r-W,xe=D?r-W:A?r+W:r-W,q=i+ve+1,he=A||D?P.bottom-ve:P.top,Pe=A?D?P.bottom-ve:P.top:P.bottom-ve;Q=Zi(S,C,J,q,xe,q,P.left,he,P.right,Pe);break}case"bottom":{let W=D?ve/2:ve*4,J=D||A?r+W:r-W,xe=D?r-W:A?r+W:r-W,q=i-ve,he=A||D?P.top+ve:P.bottom,Pe=A?D?P.top+ve:P.bottom:P.top+ve;Q=Zi(S,C,J,q,xe,q,P.left,he,P.right,Pe);break}case"left":{let W=L?ve/2:ve*4,J=L||z?i+W:i-W,xe=L?i-W:z?i+W:i-W,q=r+ve+1,he=z||L?P.right-ve:P.left,Pe=z?L?P.right-ve:P.left:P.right-ve;Q=Zi(S,C,he,P.top,Pe,P.bottom,q,J,q,xe);break}case"right":{let W=L?ve/2:ve*4,J=L||z?i+W:i-W,xe=L?i-W:z?i+W:i-W,q=r-ve,he=z||L?P.left+ve:P.right,Pe=z?L?P.left+ve:P.right:P.left+ve;Q=Zi(S,C,q,J,q,xe,he,P.top,Pe,P.bottom);break}default:}Q?g||n.start(40,B):B()}};return o.__options={...e,blockPointerEvents:t},o}function Ap(e,t,n){let{reference:o,floating:r}=e,i=at(t),s=er(t),a=Qo(s),l=Ge(t),c=i==="y",d=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,g=o[a]/2-r[a]/2,m;switch(l){case"top":m={x:d,y:o.y-r.height};break;case"bottom":m={x:d,y:o.y+o.height};break;case"right":m={x:o.x+o.width,y:u};break;case"left":m={x:o.x-r.width,y:u};break;default:m={x:o.x,y:o.y}}let f=mt(t);return f&&(m[s]+=g*(f==="end"?1:-1)*(n&&c?-1:1)),m}async function Ip(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:g=!1,padding:m=0}=zt(t,e),f=Oi(m),h=a[g?u==="floating"?"reference":"floating":u],b=Hn(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(h)))==null||n?h:h.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),y=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,w=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),x=await(i.isElement==null?void 0:i.isElement(w))&&await(i.getScale==null?void 0:i.getScale(w))||{x:1,y:1},R=Hn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:w,strategy:l}):y);return{top:(b.top-R.top+f.top)/x.y,bottom:(R.bottom-b.bottom+f.bottom)/x.y,left:(b.left-R.left+f.left)/x.x,right:(R.right-b.right+f.right)/x.x}}var $x=50,Dp=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:Ip},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:d,y:u}=Ap(c,o,l),g=o,m=0,f={};for(let v=0;v<i.length;v++){let h=i[v];if(!h)continue;let{name:b,fn:y}=h,{x:w,y:x,data:R,reset:S}=await y({x:d,y:u,initialPlacement:o,placement:g,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});d=w??d,u=x??u,f[b]={...f[b],...R},S&&m<$x&&(m++,typeof S=="object"&&(S.placement&&(g=S.placement),S.rects&&(c=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:d,y:u}=Ap(c,g,l)),v=-1)}return{x:d,y:u,placement:g,strategy:r,middlewareData:f}};var Mp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:v=!0,...h}=zt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let b=Ge(r),y=at(a),w=Ge(a)===a,x=await(l.isRTL==null?void 0:l.isRTL(c.floating)),R=g||(w||!v?[Jo(a)]:Vd(a)),S=f!=="none";!g&&S&&R.push(...Hd(a,v,f,x));let C=[a,...R],T=await l.detectOverflow(t,h),I=[],O=((o=i.flip)==null?void 0:o.overflows)||[];if(d&&I.push(T[b]),u){let k=Bd(r,s,x);I.push(T[k[0]],T[k[1]])}if(O=[...O,{placement:r,overflows:I}],!I.every(k=>k<=0)){var j,Z;let k=(((j=i.flip)==null?void 0:j.index)||0)+1,P=C[k];if(P&&(!(u==="alignment"?y!==at(P):!1)||O.every(D=>at(D.placement)===y?D.overflows[0]>0:!0)))return{data:{index:k,overflows:O},reset:{placement:P}};let A=(Z=O.filter(z=>z.overflows[0]<=0).sort((z,D)=>z.overflows[1]-D.overflows[1])[0])==null?void 0:Z.placement;if(!A)switch(m){case"bestFit":{var B;let z=(B=O.filter(D=>{if(S){let L=at(D.placement);return L===y||L==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(L=>L>0).reduce((L,ne)=>L+ne,0)]).sort((D,L)=>D[1]-L[1])[0])==null?void 0:B[0];z&&(A=z);break}case"initialPlacement":A=a;break}if(r!==A)return{reset:{placement:A}}}return{}}}};var Lp=new Set(["left","top"]);async function Ux(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Ge(n),a=mt(n),l=at(n)==="y",c=Lp.has(s)?-1:1,d=i&&l?-1:1,u=zt(t,e),{mainAxis:g,crossAxis:m,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof f=="number"&&(m=a==="end"?f*-1:f),l?{x:m*d,y:g*c}:{x:g*c,y:m*d}}var Fp=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await Ux(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Bp=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x:w,y:x}=y;return{x:w,y:x}}},...c}=zt(e,t),d={x:n,y:o},u=await i.detectOverflow(t,c),g=at(r),m=ki(g),f=d[m],v=d[g],h=(y,w)=>_i(w+u[y==="y"?"top":"left"],w,w-u[y==="y"?"bottom":"right"]);s&&(f=h(m,f)),a&&(v=h(g,v));let b=l.fn({...t,[m]:f,[g]:v});return{...b,data:{x:b.x-n,y:b.y-o,enabled:{[m]:s,[g]:a}}}}}},Vp=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:l}=t,{offset:c=0,mainAxis:d=!0,crossAxis:u=!0}=zt(e,t),g={x:r,y:i},m=at(s),f=ki(m),v=g[f],h=g[m],b=zt(c,t),y=typeof b=="number"?{mainAxis:b,crossAxis:0}:{mainAxis:(n=b.mainAxis)!=null?n:0,crossAxis:(o=b.crossAxis)!=null?o:0};if(d){let R=f==="y"?"height":"width",S=a.reference[f]-a.floating[R]+y.mainAxis,C=a.reference[f]+a.reference[R]-y.mainAxis;v<S?v=S:v>C&&(v=C)}if(u){var w,x;let R=f==="y"?"width":"height",S=Lp.has(Ge(s)),C=a.reference[m]-a.floating[R]+(S&&((w=l.offset)==null?void 0:w[m])||0)+(S?0:y.crossAxis),T=a.reference[m]+a.reference[R]+(S?0:((x=l.offset)==null?void 0:x[m])||0)-(S?y.crossAxis:0);h<C?h=C:h>T&&(h=T)}return{[f]:v,[m]:h}}}},Hp=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=zt(e,t),l=await r.detectOverflow(t,a),c=Ge(n),d=mt(n),u=at(n)==="y",{width:g,height:m}=o.floating,f,v;c==="top"||c==="bottom"?(f=c,v=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=c,f=d==="end"?"top":"bottom");let h=m-l.top-l.bottom,b=g-l.left-l.right,y=vn(m-l[f],h),w=vn(g-l[v],b),x=t.middlewareData.shift,R=!x,S=y,C=w;x!=null&&x.enabled.x&&(C=b),x!=null&&x.enabled.y&&(S=h),R&&!d&&(u?C=g-2*Mt(l.left,l.right):S=m-2*Mt(l.top,l.bottom)),await s({...t,availableWidth:C,availableHeight:S});let T=await r.getDimensions(i.floating);return g!==T.width||m!==T.height?{reset:{rects:!0}}:{}}}};function Up(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=xn(n)!==i||xn(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function Dc(e){return re(e)?e:e.contextElement}function So(e){let t=Dc(e);if(!ae(t))return Wt(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=Up(t),s=(i?xn(n.width):n.width)/o,a=(i?xn(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Wx=Wt(0);function Wp(e){let t=de(e);return!gi()||!t.visualViewport?Wx:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function zx(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===de(e)}function qn(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=Dc(e),s=Wt(1);t&&(o?re(o)&&(s=So(o)):s=So(e));let a=zx(i,n,o)?Wp(i):Wt(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,u=r.height/s.y;if(i&&o){let g=de(i),m=re(o)?de(o):o,f=g,v=hi(f);for(;v&&m!==f;){let h=So(v),b=v.getBoundingClientRect(),y=Ve(v),w=b.left+(v.clientLeft+parseFloat(y.paddingLeft))*h.x,x=b.top+(v.clientTop+parseFloat(y.paddingTop))*h.y;l*=h.x,c*=h.y,d*=h.x,u*=h.y,l+=w,c+=x,f=de(v),v=hi(f)}}return Hn({width:d,height:u,x:l,y:c})}function es(e,t){let n=Yo(e).scrollLeft;return t?t.left+n:qn($t(e)).left+n}function zp(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-es(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function qx(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=$t(o),a=t?Go(t.floating):!1;if(o===s||a&&i)return n;let l={scrollLeft:0,scrollTop:0},c=Wt(1),d=Wt(0),u=ae(o);if((u||!i)&&((Ae(o)!=="body"||Mn(s))&&(l=Yo(o)),u)){let m=qn(o);c=So(o),d.x=m.x+o.clientLeft,d.y=m.y+o.clientTop}let g=s&&!u&&!i?zp(s,l):Wt(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+d.x+g.x,y:n.y*c.y-l.scrollTop*c.y+d.y+g.y}}function Gx(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Yx(e){let t=Yo(e),n=e.ownerDocument.body,o=Mt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Mt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+es(e),s=-t.scrollTop;return Ve(n).direction==="rtl"&&(i+=Mt(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}var Kx=25;function Xx(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=de(e),i=$t(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let g=!gi()||t==="fixed";o?g||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,g&&(c=s.offsetLeft,d=s.offsetTop))}if(es(i)<=0){let g=i.ownerDocument,m=g.body,f=getComputedStyle(m),v=g.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,h=Math.abs(i.clientWidth-m.clientWidth-v),b=getComputedStyle(i).scrollbarGutter==="stable both-edges"?h/2:h;b<=Kx&&(a-=b)}return{width:a,height:l,x:c,y:d}}function Jx(e,t){let n=qn(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=So(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=o*i.y;return{width:s,height:a,x:l,y:c}}function jp(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Xx(e,n,t);else if(t==="document")o=Yx($t(e));else if(re(t))o=Jx(t,n);else{let r=Wp(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Hn(o)}function Zx(e,t){let n=t.get(e);if(n)return n;let o=hn(e,[],!1).filter(a=>re(a)&&Ae(a)!=="body"),r=null,i=Ve(e).position==="fixed",s=i?jt(e):e;for(;re(s)&&!Ut(s);){let a=Ve(s),l=mi(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=jt(s)}return t.set(e,o),o}function Qx(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Go(t)?[]:Zx(t,this._c):[].concat(n),o],a=jp(t,s[0],r),l=a.top,c=a.right,d=a.bottom,u=a.left;for(let g=1;g<s.length;g++){let m=jp(t,s[g],r);l=Mt(m.top,l),c=vn(m.right,c),d=vn(m.bottom,d),u=Mt(m.left,u)}return{width:c-u,height:d-l,x:u,y:l}}function ew(e){let{width:t,height:n}=Up(e);return{width:t,height:n}}function tw(e,t,n){let o=ae(t),r=$t(t),i=n==="fixed",s=qn(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Wt(0);if((o||!i)&&((Ae(t)!=="body"||Mn(r))&&(a=Yo(t)),o)){let g=qn(t,!0,i,t);l.x=g.x+t.clientLeft,l.y=g.y+t.clientTop}!o&&r&&(l.x=es(r));let c=r&&!o&&!i?zp(r,a):Wt(0),d=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:d,y:u,width:s.width,height:s.height}}function Ic(e){return Ve(e).position==="static"}function $p(e,t){if(!ae(e)||Ve(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return $t(e)===n&&(n=n.ownerDocument.body),n}function qp(e,t){let n=de(e);if(Go(e))return n;if(!ae(e)){let r=jt(e);for(;r&&!Ut(r);){if(re(r)&&!Ic(r))return r;r=jt(r)}return n}let o=$p(e,t);for(;o&&ud(o)&&Ic(o);)o=$p(o,t);return o&&Ut(o)&&Ic(o)&&!mi(o)?n:o||dd(e)||n}var nw=async function(e){let t=this.getOffsetParent||qp,n=this.getDimensions,o=await n(e.floating);return{reference:tw(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function ow(e){return Ve(e).direction==="rtl"}var Mc={convertOffsetParentRelativeRectToViewportRelativeRect:qx,getDocumentElement:$t,getClippingRect:Qx,getOffsetParent:qp,getElementRects:nw,getClientRects:Gx,getDimensions:ew,getScale:So,isElement:re,isRTL:ow};function Gp(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function rw(e,t,n){let o=null,r,i=$t(e);function s(){var d;clearTimeout(r),(d=o)==null||d.disconnect(),o=null}function a(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:m,top:f,width:v,height:h}=g;if(d||t(),!v||!h)return;let b=Zo(f),y=Zo(i.clientWidth-(m+v)),w=Zo(i.clientHeight-(f+h)),x=Zo(m),S={rootMargin:-b+"px "+-y+"px "+-w+"px "+-x+"px",threshold:Mt(0,vn(1,u))||1},C=!0;function T(I){let O=I[0].intersectionRatio;if(!Gp(g,e.getBoundingClientRect()))return a();if(O!==u){if(!C)return a();O?a(!1,O):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(T,{...S,root:i.ownerDocument})}catch{o=new IntersectionObserver(T,S)}o.observe(e)}let l=de(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function gr(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=Dc(e),d=r||i?[...c?hn(c):[],...t?hn(t):[]]:[];d.forEach(b=>{r&&b.addEventListener("scroll",n),i&&b.addEventListener("resize",n)});let u=c&&a?rw(c,n,i):null,g=-1,m=null;s&&(m=new ResizeObserver(b=>{let[y]=b;y&&y.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var w;(w=m)==null||w.observe(t)})),n()}),c&&!l&&m.observe(c),t&&m.observe(t));let f,v=l?qn(e):null;l&&h();function h(){let b=qn(e);v&&!Gp(v,b)&&n(),v=b,f=requestAnimationFrame(h)}return n(),()=>{var b;d.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),u?.(),(b=m)==null||b.disconnect(),m=null,l&&cancelAnimationFrame(f)}}var Yp=Fp;var Kp=Bp,Xp=Mp,Jp=Hp;var Zp=Vp,ts=(e,t,n)=>{let o=new Map,r=n??{},i={...Mc,...r.platform,_c:o};return Dp(e,t,{...r,platform:i})};var Be=p(E(),1),ef=p(E(),1),tf=p(Vt(),1),sw=typeof document<"u",aw=function(){},ns=sw?ef.useLayoutEffect:aw;function os(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!os(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!os(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function nf(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Qp(e,t){let n=nf(e);return Math.round(t*n)/n}function Lc(e){let t=Be.useRef(e);return ns(()=>{t.current=e}),t}function of(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:l,open:c}=e,[d,u]=Be.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,m]=Be.useState(o);os(g,o)||m(o);let[f,v]=Be.useState(null),[h,b]=Be.useState(null),y=Be.useCallback(D=>{D!==S.current&&(S.current=D,v(D))},[]),w=Be.useCallback(D=>{D!==C.current&&(C.current=D,b(D))},[]),x=i||f,R=s||h,S=Be.useRef(null),C=Be.useRef(null),T=Be.useRef(d),I=l!=null,O=Lc(l),j=Lc(r),Z=Lc(c),B=Be.useCallback(()=>{if(!S.current||!C.current)return;let D={placement:t,strategy:n,middleware:g};j.current&&(D.platform=j.current),ts(S.current,C.current,D).then(L=>{let ne={...L,isPositioned:Z.current!==!1};k.current&&!os(T.current,ne)&&(T.current=ne,tf.flushSync(()=>{u(ne)}))})},[g,t,n,j,Z]);ns(()=>{c===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(D=>({...D,isPositioned:!1})))},[c]);let k=Be.useRef(!1);ns(()=>(k.current=!0,()=>{k.current=!1}),[]),ns(()=>{if(x&&(S.current=x),R&&(C.current=R),x&&R){if(O.current)return O.current(x,R,B);B()}},[x,R,B,O,I]);let P=Be.useMemo(()=>({reference:S,floating:C,setReference:y,setFloating:w}),[y,w]),A=Be.useMemo(()=>({reference:x,floating:R}),[x,R]),z=Be.useMemo(()=>{let D={position:n,left:0,top:0};if(!A.floating)return D;let L=Qp(A.floating,d.x),ne=Qp(A.floating,d.y);return a?{...D,transform:"translate("+L+"px, "+ne+"px)",...nf(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:L,top:ne}},[n,a,A.floating,d.x,d.y]);return Be.useMemo(()=>({...d,update:B,refs:P,elements:A,floatingStyles:z}),[d,B,P,A,z])}var Fc=(e,t)=>{let n=Yp(e);return{name:n.name,fn:n.fn,options:[e,t]}},Bc=(e,t)=>{let n=Kp(e);return{name:n.name,fn:n.fn,options:[e,t]}},Vc=(e,t)=>({fn:Zp(e).fn,options:[e,t]}),Hc=(e,t)=>{let n=Xp(e);return{name:n.name,fn:n.fn,options:[e,t]}},jc=(e,t)=>{let n=Jp(e);return{name:n.name,fn:n.fn,options:[e,t]}};function rf({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),l=e.useState("floatingRootContext"),[c,d]=$c.useState(0),[u,g]=$c.useState(0),m=c===0,f=Un(l,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let h=Ce(v);if(m&&!i){if(s){let b=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return b||y?b===h||y===h||U(h,a)&&!h?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:m});return xi(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(v,h)=>{!e.select("open")&&!e.select("mounted")||(d(v),g(h))}),N(()=>{!o&&!r&&(d(0),g(0))},[o,r]),N(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),ho(e,{activeTriggerProps:f.reference,inactiveTriggerProps:f.trigger,popupProps:f.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var rs=p(E(),1),Uc=rs.createContext(void 0);function $e(e){let t=rs.useContext(Uc);if(!e&&t===void 0)throw new Error(ye(27));return t}var is=p(E(),1);var En=class extends wt{setState(t){}update(t){}set(t,n){}notifyAll(){}};var sf={...nn,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},ss=class extends wt{constructor(t,n,o){let r=new Lt,i=cf(t,r,n,o);super(i,lf(r),sf)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(ur(this.state,t,n.trigger)))}};function af(){let e=new Lt;return new En(Object.freeze(cf(void 0,e)),Object.freeze(lf(e)),sf)}function cf(e,t,n,o=!1){return{...vo(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function lf(e){return{popupRef:is.createRef(),backdropRef:is.createRef(),internalBackdropRef:is.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var hr=p(_(),1);function df(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:l=!0,actionsRef:c,handle:d,triggerId:u,defaultTriggerId:g=null}=t,m=e==="drawer",f=e==="alert-dialog",v=f?!0:l,h=f||a,b=f?"alertdialog":"dialog",y=$e(!0),w=y!=null,x={modal:v,disablePointerDismissal:h,nested:w,role:b},R=uo((j,Z)=>new ss({open:r,openProp:o,activeTriggerId:g,triggerIdProp:u,...x},j,Z),!0);R.useControlledProp("openProp",o),R.useControlledProp("triggerIdProp",u),R.useSyncedValues(x),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let S=R.useState("open"),C=R.useState("mounted"),T=R.useState("payload");$i(R,S),mo(R);let{forceUnmount:I}=go(S,R);uf.useImperativeHandle(c,()=>({unmount:I,close:()=>R.setOpen(!1,X(M.imperativeAction))}),[I,R]);let O=S||C||d!=null;return(0,hr.jsxs)(Uc.Provider,{value:R,children:[d&&(0,hr.jsx)(po,{handle:d,store:R}),O&&(0,hr.jsx)(rf,{store:R,parentContext:y?.context,isDrawer:m}),typeof n=="function"?n({payload:T}):n]})}var pf=p(E(),1);var ff=pf.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,l=$e(),c=l.useState("open"),d=l.useState("nested"),u=l.useState("mounted"),g=l.useState("transitionStatus");return te("div",t,{state:{open:c,transitionStatus:g},ref:[l.context.backdropRef,n],stateAttributesMapping:bn,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!d})});var mf=p(E(),1);var gf=mf.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,c=$e(),d=c.useState("open"),{getButtonProps:u,buttonRef:g}=It({disabled:s,native:a}),m={disabled:s};function f(v){d&&c.setOpen(!1,X(M.closePress,v.nativeEvent))}return te("button",t,{state:m,ref:[n,g],props:[{onClick:f},l,u]})});var hf=p(E(),1);var bf=hf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=$e(),c=st(s);return l.useSyncedValueWithCleanup("descriptionElementId",c),te("p",t,{ref:n,props:[{id:c},a]})});var Rf=p(E(),1);var as=p(E(),1),Wc=as.createContext(void 0);function cs(){let e=as.useContext(Wc);if(e===void 0)throw new Error(ye(26));return e}var cw="ArrowUp",lw="ArrowDown",uw="ArrowLeft",dw="ArrowRight",pw="Home",fw="End";var ls=new Set([cw,lw,uw,dw,pw,fw]);var yf="--nested-dialogs";var Y_=Bn.open,K_=Bn.closed,X_=Bn.startingStyle,J_=Bn.endingStyle;var xf="data-nested-dialog-open";var us={...Qt,...ci,nestedDialogOpen(e){return e?{[xf]:""}:null}};var Sf=p(_(),1),Cf=Rf.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...l}=t,c=$e(),d=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),g=c.useState("floatingRootContext"),m=c.useState("popupProps"),f=c.useState("modal"),v=c.useState("mounted"),h=c.useState("nested"),b=c.useState("nestedOpenDialogCount"),y=c.useState("open"),w=c.useState("openMethod"),x=c.useState("titleElementId"),R=c.useState("transitionStatus"),S=c.useState("role"),C=g.useState("floatingId");cs(),fn({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let T=a===void 0?ji(c.context.popupRef):a,I=b>0,O=c.useStateSetter("popupElement"),Z=te("div",t,{state:{open:y,nested:h,transitionStatus:R,nestedDialogOpen:I},props:[m,{id:C,"aria-labelledby":x,"aria-describedby":d,role:S,...lo,hidden:!v,onKeyDown(B){ls.has(B.key)&&B.stopPropagation()},style:{[yf]:b}},l],ref:[n,c.context.popupRef,O],stateAttributesMapping:us});return(0,Sf.jsx)(ar,{context:g,openInteractionType:w,disabled:!v,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:f!==!1,restoreFocus:"popup",children:Z})});var Tf=p(E(),1);function Co(e){return no(19)?e:e?"true":void 0}var Ef=p(E(),1),Pf=p(_(),1),ds=Ef.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,Pf.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})});var br=p(_(),1),_f=Tf.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=$e(),s=i.useState("mounted"),a=i.useState("modal"),l=i.useState("open");return s||o?(0,br.jsx)(Wc.Provider,{value:o,children:(0,br.jsxs)(ir,{ref:n,...r,children:[s&&a===!0&&(0,br.jsx)(ds,{ref:i.context.internalBackdropRef,inert:Co(!l)}),t.children]})}):null});var kf=p(E(),1);var Of=kf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=$e(),c=st(s);return l.useSyncedValueWithCleanup("titleElementId",c),te("h2",t,{ref:n,props:[{id:c},a]})});var Af=p(E(),1);var zc=p(E(),1);var yr=p(E(),1);function Nf(e){let t=yr.useRef(""),n=yr.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:yr.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}function ps(e,t){let n=$((i,s)=>{(typeof e=="function"?e():e)||t(s||(ke.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=Nf(n);return zc.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}var If=yo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:l,payload:c,handle:d,...u}=t,g=$e(!0),f=xo(d)??g;if(!f)throw new Error(ye(79));let v=st(l),h=f.useState("floatingRootContext"),b=f.useState("isOpenedByTrigger",v),y=f.useState("triggerPopupId",v),w=Af.useRef(null),{registerTrigger:x,isMountedByThisTrigger:R}=fo(v,w,f,{payload:c}),{getButtonProps:S,buttonRef:C}=It({disabled:s,native:a}),T=lr(h),I=ps(()=>f.select("open"),Z=>{f.set("openMethod",Z)}),O={disabled:s,open:b},j=f.useState("triggerProps",R);return te("button",t,{state:O,ref:[C,n,x,w],props:[T.reference,j,I,{[co]:"",id:v,"aria-haspopup":"dialog","aria-expanded":b,"aria-controls":y},u,S],stateAttributesMapping:ao})});var Df=p(E(),1);var Mf=Df.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=cs(),c=$e(),d=c.useState("open"),u=c.useState("nested"),g=c.useState("transitionStatus"),m=c.useState("nestedOpenDialogCount"),f=c.useState("mounted"),v=c.useStateSetter("viewportElement"),h=m>0;return te("div",t,{enabled:l||f,state:{open:d,nested:u,transitionStatus:g,nestedDialogOpen:h},ref:[n,v],stateAttributesMapping:us,props:[{role:"presentation",hidden:!f,style:{pointerEvents:d?void 0:"none"},children:s},a]})});var vr=class extends Sn{constructor(){super(af(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,X(M.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Lf(){return new vr}var fs=p(E(),1),qc=fs.createContext(void 0);function Eo(){return fs.useContext(qc)?.direction??"ltr"}var gt=p(E(),1);var Rt=p(E(),1);function Ff(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),l=o.useState("floatingId"),[c,d]=Rt.useState(null),u=Rt.useRef(null),g=xt(n),m=Rt.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),f=of({...e,elements:{...m,...c&&{reference:c}}}),v=Rt.useCallback(w=>{let x=re(w)?{getBoundingClientRect:()=>w.getBoundingClientRect(),getClientRects:()=>w.getClientRects(),contextElement:w}:w;d(x),f.refs.setReference(x)},[f.refs]),h=Rt.useMemo(()=>({...f.refs,setPositionReference:v,domReference:u}),[f.refs,v]),b=Rt.useMemo(()=>({...f.elements,domReference:s}),[f.elements,s]),y=Rt.useMemo(()=>({...f,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:l,refs:h,elements:b,nodeId:t,rootStore:o}),[f,h,b,t,o,a,l]);return N(()=>{s&&(u.current=s)},[s]),N(()=>{o.context.dataRef.current.floatingContext=y;let w=g?.nodesRef.current.find(x=>x.id===t);w&&(w.context=y)}),Rt.useMemo(()=>({...f,context:y,refs:h,elements:b,rootStore:o}),[f,h,b,y,o])}var mw=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=zt(e,t)||{};if(c==null)return{};let u=Oi(d),g={x:n,y:o},m=er(r),f=Qo(m),v=await s.getDimensions(c),h=m==="y",b=h?"top":"left",y=h?"bottom":"right",w=h?"clientHeight":"clientWidth",x=i.reference[f]+i.reference[m]-g[m]-i.floating[f],R=g[m]-i.reference[m],S=a.floating[w]||i.floating[f],C=x/2-R/2,T=S/2-v[f]/2-1,I=Math.min(u[b],T),O=Math.min(u[y],T),j=I,Z=S-v[f]-O,B=S/2-v[f]/2+C,k=_i(j,B,Z),P=!l.arrow&&mt(r)!=null&&B!==k&&i.reference[f]/2-(B<j?I:O)-v[f]/2<0,A=P?B<j?B-j:B-Z:0;return{[m]:g[m]+A,data:{[m]:k,centerOffset:B-k-A,...P&&{alignmentOffset:A}},reset:P}}}),Bf=(e,t)=>{let{name:n,fn:o}=mw(e);return{name:n,fn:o,options:[e,t]}};var Vf={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var Po={sideX:"left",sideY:"top"};var ms="--available-width",gs="--available-height",Hf="--anchor-width",jf="--anchor-height",$f="--transform-origin",Uf="--positioner-width",Wf="--positioner-height";var qf=ms,Gf=gs;function Xf(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function Yf(e,t,n){let{rects:o,placement:r}=e;return{side:Xf(t,Ge(r),n),align:mt(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function hs(e){return gw(e,Ff)}function gw(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:l,collisionPadding:c=5,sticky:d=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:m,keepMounted:f=!1,floatingRootContext:v,mounted:h,collisionAvoidance:b,shift:y,nodeId:w,adaptiveOrigin:x,lazyFlip:R=!1,externalTree:S}=e,C=b.side||"flip",T=b.align||"flip",I=b.fallbackAxisSide||"end",O=y?.crossAxis??!1,j=y?.rootBoundary,Z=typeof n=="function"?n:void 0,B=$(Z),k=Z?B:n,P=Fe(n),A=Fe(h),D=Eo()==="rtl",[L,ne]=gt.useState(null);!h&&L!==null&&ne(null);let Y=R==="placement",ge=L?Ge(L):null,Re=L&&Y?mt(L)||"center":null,H=ge||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],Q=Re||s,W=Q==="center"?H:`${H}-${Q}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let xe=1,q=r==="bottom"?xe:0,he=r==="top"?xe:0,Pe=r==="right"?xe:0,se=r==="left"?xe:0,Te={boundary:l==="clipping-ancestors"?"clippingAncestors":l,padding:J},G=gt.useRef(null),le=Fe(i),pe=Fe(a),De=typeof i!="function"?i:0,He=typeof a!="function"?a:0,K=[];m&&K.push(m),K.push(Fc(fe=>{let pt=Yf(fe,r,D),bt=typeof le.current=="function"?le.current(pt):le.current,rt=typeof pe.current=="function"?pe.current(pt):pe.current;return{mainAxis:bt,crossAxis:rt,alignmentAxis:rt}},[De,He,D,r]));let we=T==="none"&&C!=="shift",oe=!we&&(d||O||C==="shift"),_e=C==="none"?null:Hc({...Te,padding:{top:J.top+xe+q,right:J.right+xe+se,bottom:J.bottom+xe+he,left:J.left+xe+Pe},mainAxis:!O&&C==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),je=we?null:Bc({...Te,rootBoundary:j,mainAxis:T!=="none",crossAxis:oe,limiter:d||O?void 0:Vc(fe=>{if(!G.current)return{};let{width:pt,height:bt}=G.current.getBoundingClientRect(),rt=at(Ge(fe.placement)),ln=rt==="y"?pt:bt,Ot=rt==="y"?J.left+J.right:J.top+J.bottom;return{offset:ln/2+Ot/2}})},[Te,d,O,j,J,T]);C==="shift"||T==="shift"||Q==="center"?K.push(je,_e):K.push(_e,je),K.push(jc({...Te,apply({elements:{floating:fe},availableWidth:pt,availableHeight:bt,rects:rt}){if(!A.current)return;let ln=fe.style;ln.setProperty(qf,`${pt}px`),ln.setProperty(Gf,`${bt}px`);let Ot=de(fe).devicePixelRatio||1,{x:ei,y:eo,width:ti,height:un}=rt.reference,Vo=(Math.round((ei+ti)*Ot)-Math.round(ei*Ot))/Ot,Ho=(Math.round((eo+un)*Ot)-Math.round(eo*Ot))/Ot;ln.setProperty(Hf,`${Vo}px`),ln.setProperty(jf,`${Ho}px`)}}),Bf(fe=>({element:G.current||ie(fe.elements.floating).createElement("div"),padding:G.current?u:0}),[u]),{name:"transformOrigin",fn(fe){let{elements:{floating:pt},middlewareData:bt,placement:rt,platform:ln,rects:Ot,y:ei}=fe,eo=Ge(rt),ti=mt(rt),un=at(eo)==="y",Vo=G.current,Ho=typeof i=="function"?i(Yf(fe,r,D)):i,ni;if(!Vo&&ti&&Math.abs(un?bt.shift?.x||0:bt.shift?.y||0)<=1)ni=ti==="start"===(un&&ln.isRTL?.(pt)===!0)?"100%":"0%";else{let Kb=un?bt.arrow?.x||0:bt.arrow?.y||0,Xb=un?Vo?.clientWidth||0:Vo?.clientHeight||0;ni=`${Kb+Xb/2}px`}let ya=eo==="top"||eo==="left"?`calc(100% + ${Ho}px)`:`${-Ho}px`;return oe&&un&&Math.abs(bt.shift?.y||0)>Ho&&(ya=`${Ot.reference.y+Ot.reference.height/2-ei}px`),pt.style.setProperty($f,un?`${ni} ${ya}`:`${ya} ${ni}`),{}}},Vf,x),N(()=>{!h&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[h,v]);let We=gt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:F,elements:V,x:Me,y:Ne,middlewareData:be,update:kt,placement:ut,context:dt,isPositioned:ht,floatingStyles:Bo}=t({rootContext:v,open:f?h:void 0,placement:W,middleware:K,strategy:o,whileElementsMounted:f?void 0:(...fe)=>gr(...fe,We),nodeId:w,externalTree:S}),{sideX:Kr,sideY:Xr}=be.adaptiveOrigin||Po,Zn=ht?o:"fixed",Jr=gt.useMemo(()=>{let fe;return ht?x?fe={position:Zn,[Kr]:Me,[Xr]:Ne}:fe={...Bo,position:Zn}:fe={position:Zn,top:0,left:0},fe[qf]="100vw",fe[Gf]="100vh",ht||(fe.opacity=0),fe},[x,Zn,Kr,Me,Xr,Ne,Bo,ht]),Qn=gt.useRef(null);N(()=>{if(!h)return;let fe=P.current,pt=typeof fe=="function"?fe():fe,rt=(Kf(pt)?pt.current:pt)||null||null;rt!==Qn.current&&(F.setPositionReference(rt),Qn.current=rt)},[h,F,k,P]),gt.useEffect(()=>{if(!h)return;let fe=P.current;typeof fe!="function"&&Kf(fe)&&fe.current!==Qn.current&&(F.setPositionReference(fe.current),Qn.current=fe.current)},[h,F,k,P]),gt.useEffect(()=>{if(f&&h&&V.reference&&V.floating)return gr(V.reference,V.floating,kt,We)},[f,h,V,kt,We]);let An=Ge(ut),Zr=Xf(r,An,D),Qr=mt(ut)||"center",ku=!!be.hide?.referenceHidden;N(()=>{R&&h&&ht&&(An!==H||Y&&Qr!==Q)&&ne(ut)},[R,Y,h,ht,ut,An,Qr,H,Q]);let Ou=gt.useMemo(()=>({position:"absolute",top:be.arrow?.y,left:be.arrow?.x}),[be.arrow]),Nu=be.arrow?.centerOffset!==0;return gt.useMemo(()=>({positionerStyles:Jr,arrowStyles:Ou,arrowRef:G,arrowUncentered:Nu,side:Zr,align:Qr,physicalSide:An,anchorHidden:ku,refs:F,context:dt,isPositioned:ht,update:kt}),[Jr,Ou,G,Nu,Zr,Qr,An,ku,F,dt,ht,kt])}function Kf(e){return e!=null&&"current"in e}function To(e){return e==="starting"?ep:Se}function bs(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let l={...n};return a&&(l.pointerEvents="none"),te("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:l},To(o),r],stateAttributesMapping:Qt})}var Jf=p(E(),1);var hw=20;function Zf(e,t,n,o){let[r,i]=Jf.useState(!1);N(()=>{if(!e||!t||n==null){i(!1);return}let s=ie(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-hw)},[e,t,n]),xi(e&&(!t||r),o)}var Qf=p(E(),1);var xr=Qf.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:l,...c}=t,{getButtonProps:d,buttonRef:u}=It({disabled:i,focusableWhenDisabled:s,native:a});return te("button",t,{state:{disabled:i},ref:[n,u],props:[c,d]})});var ys=p(E(),1),bw=ys.createContext(void 0);function em(e){let t=ys.useContext(bw);if(t===void 0&&!e)throw new Error(ye(69));return t}var Gc=p(E(),1);function tm(e){let{store:t,domReference:n,positionerElement:o,open:r}=e,i=Gc.useRef(null),s=Gc.useRef(null),a=pn(o);N(()=>{r||(s.current?.abort(),s.current=null,t.state.instantType==="trigger-change"&&t.set("instantType",void 0))},[r,t]),N(()=>{let l=n,c=i.current;if(l&&(i.current=l),!c||!l||l===c||!t.select("open"))return;t.set("instantType",void 0);let d=new AbortController;return s.current=d,a(()=>{t.select("open")&&t.set("instantType","trigger-change")},d.signal),()=>{d.abort()}},[n,a,t])}var nm=p(Vt(),1);function om(e,t){function n(i,s,a){let l=i.currentTarget;nm.flushSync(()=>{e.setOpen(!1,X(M.focusOut,i.nativeEvent,l))}),Gd(l.isConnected?l:t.current,s,a)?.focus()}function o(i){n(i,-1,e.select("positionerElement"))}function r(i){let s=e.select("positionerElement");s&&tn(i,s)?e.context.beforeContentFocusGuardRef.current?.focus():n(i,1,s)}return{handlePreFocusGuardFocus:o,handleFocusTargetFocus:r}}var Ke=p(E(),1),mm=p(Vt(),1);var rm=p(E(),1);function im(e){let[t,n]=rm.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var ws=p(E(),1);function Yc(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(xn(n)!==i||xn(o)!==s)&&(n=i,o=s),{width:n,height:o}}var wr="--popup-width",Rr="--popup-height";function cm(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:l}=e,c=pn(t,!0),d=Ht(),u=ws.useRef(null),g=$(i),m=$(s),f=ws.useMemo(()=>yw(a,l),[a,l]);N(()=>{if(!r){u.current=null;return}if(!t||!n)return;let v=am(t,f);Kc(t,"auto");let h=xs(t,"position","static"),b=xs(t,"transform","none"),y=xs(t,"scale","1"),w=am(n,{[ms]:"max-content",[gs]:"max-content"});function x(){h(),b(),w(),y()}if(g?.(),u.current===null){vs(n,"max-content");let T=Yc(t);return u.current=T,vs(n,T),x(),m?.(null,T),v}vs(n,"max-content");let R=u.current,S=Yc(t);u.current=S,Kc(t,R),x(),m?.(R,S),vs(n,S);let C=new AbortController;return d.request(()=>{Kc(t,S),c(()=>{t.style.setProperty(wr,"auto"),t.style.setProperty(Rr,"auto")},C.signal)}),()=>{C.abort(),d.cancel(),v()}},[o,t,n,c,d,r,g,m,f])}function yw(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Se:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function xs(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function am(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(xs(e,o,r));return n.length?()=>{n.forEach(o=>o())}:et}function Kc(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(wr,n),e.style.setProperty(Rr,o)}function vs(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(Uf,n),e.style.setProperty(Wf,o)}var lm=p(E(),1);var um=p(_(),1),Rs=function(t){let{direction:n="ltr"}=t,o=lm.useMemo(()=>({direction:n}),[n]);return(0,um.jsx)(qc.Provider,{value:o,children:t.children})};var dm={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,l=de(r),c=l.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Po};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&l?.visualViewport)g={width:l.visualViewport.width,height:l.visualViewport.height};else if(u===l){let y=ie(r);g={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let m=Ge(a),f=t,v=n;m==="left"&&(f=g.width-(t+o.width)),m==="top"&&(v=g.height-(n+o.height));let h=m==="left"?"right":Po.sideX,b=m==="top"?"bottom":Po.sideY;return{x:f,y:v,data:{sideX:h,sideY:b}}}};var pm="data-activation-direction";var _o=p(_(),1),Ss={activationDirection:e=>e?{[pm]:e}:null};function Cs(e){let{store:t,side:n,children:o}=e,r=Eo(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),l=t.useState("payload"),c=t.useState("mounted"),d=t.useState("popupElement"),u=t.useState("positionerElement"),g=im(a?i:null),m=Rw(s,l),f=Ke.useRef(null),[v,h]=Ke.useState(null),[b,y]=Ke.useState(null),w=Ke.useRef(null),x=Ke.useRef(null),R=pn(w,!0),S=Ht(),C=Ke.useRef(null),[T,I]=Ke.useState(null),[O,j]=Ke.useState(!1);N(()=>(t.set("adaptiveOrigin",dm),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let Z=$(()=>{w.current?.style.setProperty("animation","none"),w.current?.style.setProperty("transition","none"),x.current?.style.setProperty("display","none")}),B=$(L=>{w.current?.style.removeProperty("animation"),w.current?.style.removeProperty("transition"),x.current?.style.removeProperty("display"),L&&I(L)}),k=$(()=>{C.current?.abort();let L=new AbortController;C.current=L,R(()=>{h(null),I(null),f.current=null},L.signal)}),P=Ke.useRef(null);N(()=>{(!a||!c)&&(P.current=null)},[a,c]),N(()=>{if(a&&i&&g&&i!==g&&P.current!==i&&f.current){h(f.current),j(!0);let L=ww(g,i);y(L),P.current=i}},[a,i,g]),N(()=>{v!=null&&(C.current?.abort(),j(!0),S.request(()=>{mm.flushSync(()=>{j(!1)}),k()}))},[m,v,k,S]),N(()=>{let L=w.current;if(!L)return;let ne=ie(L).createElement("div");for(let Y of Array.from(L.childNodes))ne.appendChild(Y.cloneNode(!0));f.current=ne});let A=v!=null,z;A?z=(0,_o.jsxs)(Ke.Fragment,{children:[(0,_o.jsx)("div",{"data-previous":!0,inert:Co(!0),ref:x,style:{...T?{[wr]:`${T.width}px`,[Rr]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,_o.jsx)("div",{"data-current":!0,ref:w,"data-starting-style":O?"":void 0,children:o},m)]}):z=(0,_o.jsx)("div",{"data-current":!0,ref:w,children:o},m),N(()=>{let L=x.current;!L||!v||L.replaceChildren(...Array.from(v.childNodes))},[v]),cm({popupElement:d,positionerElement:u,mounted:c,content:l,onMeasureLayout:Z,onMeasureLayoutComplete:B,side:n,direction:r});let D={activationDirection:xw(b),transitioning:A};return{children:z,state:D}}function xw(e){if(e)return`${fm(e.horizontal,5,"right","left")} ${fm(e.vertical,5,"down","up")}`}function fm(e,t,n,o){return e>t?n:e<-t?o:""}function ww(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Rw(e,t){let[n,o]=Ke.useState(0),r=Ke.useRef(e),i=Ke.useRef(t),s=Ke.useRef(!1);return N(()=>{let a=r.current,l=i.current,c=e!==a,d=t!==l;c?(o(u=>u+1),s.current=!d):s.current&&d&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Ze={};it(Ze,{Backdrop:()=>ff,Close:()=>gf,Description:()=>bf,Handle:()=>vr,Popup:()=>Cf,Portal:()=>_f,Root:()=>gm,Title:()=>Of,Trigger:()=>If,Viewport:()=>Mf,createHandle:()=>Lf});var gm=Wn(function(t){return df("dialog",t)});var Ie={};it(Ie,{Arrow:()=>Dm,Backdrop:()=>Lm,Close:()=>$m,Description:()=>Hm,Handle:()=>Tr,Popup:()=>Am,Portal:()=>Pm,Positioner:()=>_m,Root:()=>Rm,Title:()=>Bm,Trigger:()=>Sm,Viewport:()=>Wm,createHandle:()=>zm});var Cr=p(E(),1);var Es=p(E(),1),Xc=Es.createContext(void 0);function Oe(e){let t=Es.useContext(Xc);if(t===void 0&&!e)throw new Error(ye(47));return t}var Sr=p(E(),1),hm=p(Vt(),1);var bm={...nn,disabled:e=>e.disabled,instantType:e=>e.instantType==="trigger-change"&&!nn.open(e)?void 0:e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,isPressOpenedByTrigger:(e,t)=>e.openChangeReason===M.triggerPress&&nn.isOpenedByTrigger(e,t),isTouchPressOpen:(e,t)=>t&&e.openMethod==="touch"&&e.openChangeReason===M.triggerPress,hasTriggerFocusGuards:(e,t)=>nn.isOpenedByTrigger(e,t)&&!e.focusManagerModal,modal:e=>e.modal,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Ps=class extends wt{constructor(t,n,o){let r=new Lt;super(vm(t,r,n,o),xm(r),bm)}setOpen=(t,n)=>{let o=n.reason===M.triggerHover,r=n.reason===M.triggerPress&&n.event.detail===0,i=!t&&(n.reason===M.escapeKey||n.reason==null),s=Sc(n),a=this.select("activeTriggerId");if(!t&&n.reason===M.closePress&&n.trigger==null&&a!=null&&(n.trigger=this.context.triggerElements.getById(a)??this.select("activeTriggerElement")??void 0),this.context.onOpenChange?.(t,n),n.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let d=ur(this.state,t,n.trigger,s());d.openChangeReason=n.reason,this.update(d)};o?(this.context.stickIfOpen=!0,this.context.stickIfOpenTimeout.start(500,()=>{this.context.stickIfOpen=!1}),hm.flushSync(l)):l();let c;r?c="click":i?c="dismiss":n.reason===M.focusOut&&(c="focus"),this.set("instantType",c)}};function ym(){let e=new Lt,t=new En(Object.freeze(vm(void 0,e)),Object.freeze(xm(e)),bm);return Object.assign(t,{setOpen:et})}function vm(e,t,n,o=!1){let r={...vo(t,n,o),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return r.open&&e?.mounted===void 0&&(r.mounted=!0),r}function xm(e){return{popupRef:Sr.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:Sr.createRef(),beforeTriggerFocusGuardRef:Sr.createRef(),beforeContentFocusGuardRef:Sr.createRef(),stickIfOpenTimeout:new ze,stickIfOpen:!0,triggerElements:e}}var Pn=p(_(),1),wm=Wn(function({props:t}){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,modal:a=!1,handle:l,triggerId:c,defaultTriggerId:d=null}=t,u=Sw(l,{modal:a,open:r,openProp:o,activeTriggerId:d,triggerIdProp:c});u.useControlledProp("openProp",o),u.useControlledProp("triggerIdProp",c);let g=u.useState("open"),m=u.useState("mounted"),f=u.useState("payload");u.useContextCallback("onOpenChange",i),u.useContextCallback("onOpenChangeComplete",s),$i(u,g),mo(u);let{forceUnmount:v}=go(g,u,()=>{u.context.stickIfOpen=!0,u.set("openChangeReason",null)});u.useSyncedValues({modal:a}),Cr.useEffect(()=>{g||u.context.stickIfOpenTimeout.clear()},[u,g]),Cr.useImperativeHandle(t.actionsRef,()=>({unmount:v,close:()=>u.setOpen(!1,X(M.imperativeAction))}),[v,u]);let h=g||m||l!=null;return(0,Pn.jsxs)(Xc.Provider,{value:u,children:[l&&(0,Pn.jsx)(po,{handle:l,store:u}),h&&(0,Pn.jsx)(Cw,{store:u,modal:a}),typeof n=="function"?n({payload:f}):n]})});function Rm(e){return Oe(!0)?(0,Pn.jsx)(wm,{props:e}):(0,Pn.jsx)(yc,{children:(0,Pn.jsx)(wm,{props:e})})}function Sw(e,t){let n=uo((o,r)=>new Ps(t,o,r));return Cr.useEffect(()=>n.context.stickIfOpenTimeout.disposeEffect(),[n]),n}function Cw({store:e,modal:t}){let n=e.useState("floatingRootContext"),o=Un(n,{outsidePressEvent:{mouse:t==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}}),r=o.reference,i=o.floating;return ho(e,{activeTriggerProps:r,inactiveTriggerProps:r,popupProps:i}),null}var Er=p(E(),1);var ko=p(_(),1),Sm=yo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,handle:l,payload:c,openOnHover:d=!1,delay:u=300,closeDelay:g=0,id:m,...f}=t,v=Oe(!0),b=xo(l)??v;if(!b)throw new Error(ye(74));let y=st(m),w=b.useState("isTriggerActive",y),x=b.useState("floatingRootContext"),R=b.useState("isOpenedByTrigger",y),S=b.useState("triggerPopupId",y),C=Er.useRef(null),{registerTrigger:T,isMountedByThisTrigger:I}=fo(y,C,b,{payload:c,disabled:s,openOnHover:d,closeDelay:g}),O=b.useState("isPressOpenedByTrigger",y),j=b.useState("isTouchPressOpen",d),Z=b.useState("hasTriggerFocusGuards",y),B=fr(x,{enabled:!s&&d&&!j,mouseOnly:!0,move:!1,handleClose:mr(),restMs:u,delay:{close:g},triggerElementRef:C,isActiveTrigger:w,isClosing:()=>b.select("transitionStatus")==="ending"}),k=$(()=>b.context.stickIfOpen),P=lr(x,{stickIfOpen:k}),A=ps(()=>b.select("open"),W=>{b.set("openMethod",W)}),z=b.useState("triggerProps",I),{getButtonProps:D,buttonRef:L}=It({disabled:s,native:a}),ne={open(W){return O?Td.open(W):ao.open(W)}},{handlePreFocusGuardFocus:Y,handleFocusTargetFocus:ge}=om(b,C),H=te("button",t,{state:{disabled:s,open:R},ref:[L,n,T,C],props:[P.reference,B,z,A,{[co]:"",id:y,"aria-haspopup":"dialog","aria-expanded":R,"aria-controls":S},f,D],stateAttributesMapping:ne}),Q=(0,ko.jsx)(Er.Fragment,{children:H},y);return Z?(0,ko.jsxs)(Er.Fragment,{children:[(0,ko.jsx)(en,{ref:b.context.beforeTriggerFocusGuardRef,onFocus:Y}),Q,(0,ko.jsx)(en,{ref:b.context.triggerFocusTargetRef,onFocus:ge})]}):Q});var Em=p(E(),1);var Ts=p(E(),1),Jc=Ts.createContext(void 0);function Cm(){let e=Ts.useContext(Jc);if(e===void 0)throw new Error(ye(45));return e}var Zc=p(_(),1),Pm=Em.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Oe().useState("mounted")||o?(0,Zc.jsx)(Jc.Provider,{value:o,children:(0,Zc.jsx)(ir,{ref:n,...r})}):null});var Tm=p(E(),1);var _s=p(E(),1),Qc=_s.createContext(void 0);function Oo(){let e=_s.useContext(Qc);if(!e)throw new Error(ye(46));return e}var Pr=p(_(),1),_m=Tm.forwardRef(function(t,n){let{render:o,className:r,style:i,anchor:s,positionMethod:a,side:l,align:c,sideOffset:d,alignOffset:u,collisionBoundary:g="clipping-ancestors",collisionPadding:m,arrowPadding:f,sticky:v,disableAnchorTracking:h=!1,collisionAvoidance:b=Fi,...y}=t,w=Oe(),x=Cm(),R=hc(),S=w.useState("floatingRootContext"),C=w.useState("mounted"),T=w.useState("open"),I=w.useState("openChangeReason"),O=w.useState("activeTriggerElement"),j=w.useState("modal"),Z=w.useState("openMethod"),B=w.useState("positionerElement"),k=w.useState("instantType"),P=w.useState("transitionStatus"),A=w.useState("adaptiveOrigin"),z=hs({anchor:s,floatingRootContext:S,positionMethod:a,mounted:C,side:l,sideOffset:d,align:c,alignOffset:u,arrowPadding:f,collisionBoundary:g,collisionPadding:m,sticky:v,disableAnchorTracking:h,keepMounted:x,nodeId:R,collisionAvoidance:b,adaptiveOrigin:A}),D=S.useState("domReferenceElement");tm({store:w,domReference:D,positionerElement:B,open:T});let L=j===!0&&I!==M.triggerHover;Zf(T&&L,Z==="touch",B,O);let ne=w.useStateSetter("positionerElement"),Y={open:T,side:z.side,align:z.align,anchorHidden:z.anchorHidden,instant:k},ge=bs(t,Y,{styles:z.positionerStyles,transitionStatus:P,props:y,refs:[n,ne],hidden:!C,inert:!T});return(0,Pr.jsxs)(Qc.Provider,{value:z,children:[C&&L&&(0,Pr.jsx)(ds,{inert:Co(!T),cutout:O}),(0,Pr.jsx)(bc,{id:R,children:ge})]})});var Nm=p(E(),1);var Tn=p(E(),1);var el=Tn.createContext(void 0);function km(){let[e,t]=Tn.useState(0),n=$(()=>(t(r=>r+1),()=>{t(r=>Math.max(0,r-1))}));return{context:Tn.useMemo(()=>({register:n}),[n]),hasClosePart:e>0}}function Om(){let e=Tn.useContext(el);N(()=>e?.register(),[e])}var tl=p(_(),1),Am=Nm.forwardRef(function(t,n){let{render:o,className:r,style:i,initialFocus:s,finalFocus:a,...l}=t,c=Oe(),d=Oo(),u=em(!0)!=null,{context:g,hasClosePart:m}=km(),f=c.useState("open"),v=c.useState("openMethod"),h=c.useState("instantType"),b=c.useState("transitionStatus"),y=c.useState("popupProps"),w=c.useState("titleElementId"),x=c.useState("descriptionElementId"),R=c.useState("modal"),S=c.useState("mounted"),C=c.useState("openChangeReason"),T=c.useState("activeTriggerElement"),I=c.useState("floatingRootContext"),O=I.useState("floatingId"),j=c.useState("disabled"),Z=c.useState("openOnHover"),B=c.useState("closeDelay");fn({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}}),pr(I,{enabled:Z&&!j,closeDelay:B});let k=s===void 0?ji(c.context.popupRef):s,P=R!==!1&&m;c.useSyncedValue("focusManagerModal",P);let A=c.useStateSetter("popupElement"),z={open:f,side:d.side,align:d.align,instant:h,transitionStatus:b},D=te("div",t,{state:z,ref:[n,c.context.popupRef,A],props:[y,{id:O,role:"dialog",...lo,"aria-labelledby":w,"aria-describedby":x,onKeyDown(L){u&&ls.has(L.key)&&L.stopPropagation()}},To(b),l],stateAttributesMapping:bn});return(0,tl.jsx)(ar,{context:I,openInteractionType:v,modal:P,disabled:!S||C===M.triggerHover,initialFocus:k,returnFocus:a,restoreFocus:"popup",getInsideElements:()=>[c.context.beforeTriggerFocusGuardRef.current],previousFocusableElement:ae(T)?T:void 0,nextFocusableElement:c.context.triggerFocusTargetRef,beforeContentFocusGuardRef:c.context.beforeContentFocusGuardRef,children:(0,tl.jsx)(el.Provider,{value:g,children:D})})});var Im=p(E(),1);var Dm=Im.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=Oe().useState("open"),{arrowRef:c,side:d,align:u,arrowUncentered:g,arrowStyles:m}=Oo();return te("div",t,{state:{open:l,side:d,align:u,uncentered:g},ref:[n,c],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Qt})});var Mm=p(E(),1);var Lm=Mm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=a.useState("open"),c=a.useState("mounted"),d=a.useState("transitionStatus"),u=a.useState("openChangeReason");return te("div",t,{state:{open:l,transitionStatus:d},ref:n,props:[{role:"presentation",hidden:!c,style:{pointerEvents:u===M.triggerHover?"none":void 0,userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:bn})});var Fm=p(E(),1);var Bm=Fm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("titleElementId",l),te("h2",t,{ref:n,props:[{id:l},s]})});var Vm=p(E(),1);var Hm=Vm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("descriptionElementId",l),te("p",t,{ref:n,props:[{id:l},s]})});var jm=p(E(),1);var $m=jm.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,{buttonRef:c,getButtonProps:d}=It({disabled:s,focusableWhenDisabled:!1,native:a}),u=Oe();return Om(),te("button",t,{ref:[n,c],props:[{onClick(m){u.setOpen(!1,X(M.closePress,m.nativeEvent))}},l,d]})});var Um=p(E(),1);var Wm=Um.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=Oe(),{side:c}=Oo(),d=l.useState("instantType"),{children:u,state:g}=Cs({store:l,side:c,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:d};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:Ss})});var Tr=class extends Sn{constructor(){super(ym(),"Popover")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function zm(){return new Tr}var ks=p(E(),1),qm=p(Vt(),1);var Gm=p(_(),1),Ym=ks.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...l}=t,{node:c,subtree:d}=Bi({container:r,ref:n,componentProps:t,elementProps:l});return!d&&!c?null:(0,Gm.jsxs)(ks.Fragment,{children:[d,c&&qm.createPortal(o,c)]})});var Ct={};it(Ct,{Arrow:()=>fg,Handle:()=>kr,Popup:()=>dg,Portal:()=>ag,Positioner:()=>lg,Provider:()=>gg,Root:()=>eg,Trigger:()=>rg,Viewport:()=>bg,createHandle:()=>yg});var No=p(E(),1);var Os=p(E(),1),nl=Os.createContext(void 0);function St(e){let t=Os.useContext(nl);if(t===void 0&&!e)throw new Error(ye(72));return t}var Km=p(E(),1);var Xm={...nn,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Ns=class extends wt{constructor(t,n,o){let r=new Lt;super(Zm(t,r,n,o),Qm(r),Xm)}setOpen=(t,n)=>{mp(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,X(M.triggerPress,t))}};function Jm(){let e=new Lt,t=new En(Object.freeze(Zm(void 0,e)),Object.freeze(Qm(e)),Xm);return Object.assign(t,{setOpen:et,cancelPendingOpen:et})}function Zm(e,t,n,o=!1){return{...vo(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function Qm(e){return{popupRef:Km.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var _r=p(_(),1),eg=Wn(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:l,onOpenChangeComplete:c,handle:d,triggerId:u,defaultTriggerId:g=null,children:m}=t,f=uo((j,Z)=>new Ns({open:o,openProp:r,activeTriggerId:g,triggerIdProp:u},j,Z));f.useControlledProp("openProp",r),f.useControlledProp("triggerIdProp",u),f.useContextCallback("onOpenChange",l),f.useContextCallback("onOpenChangeComplete",c);let v=f.useState("open"),h=!n&&v,b=f.useState("activeTriggerId"),y=f.useState("mounted"),w=f.useState("payload");f.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),mo(f,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:x,transitionStatus:R}=go(h,f),S=f.useState("isInstantPhase"),C=f.useState("instantType"),T=f.useState("lastOpenChangeReason"),I=No.useRef(null);N(()=>{v&&n&&f.setOpen(!1,X(M.disabled))},[v,n,f]),N(()=>{R==="ending"&&T===M.none||R!=="ending"&&S?(C!=="delay"&&(I.current=C),f.set("instantType","delay")):I.current!==null&&(f.set("instantType",I.current),I.current=null)},[R,S,T,C,f]),N(()=>{h&&b==null&&f.set("payload",void 0)},[f,b,h]),No.useImperativeHandle(a,()=>({unmount:x,close:()=>f.setOpen(!1,X(M.imperativeAction))}),[x,f]);let O=h||y||!n&&s!=="none";return(0,_r.jsxs)(nl.Provider,{value:f,children:[d&&(0,_r.jsx)(po,{handle:d,store:f}),O&&(0,_r.jsx)(Ew,{store:f,disabled:n,trackCursorAxis:s}),typeof m=="function"?m({payload:w}):m]})});function Ew({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Un(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=xc(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=No.useMemo(()=>tt(i.reference,r.reference),[i.reference,r.reference]);return ho(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Se}),null}var Is=p(E(),1);var As=p(E(),1),ol=As.createContext(void 0);function tg(){return As.useContext(ol)}var ng="data-base-ui-tooltip-trigger";function og(e){let t=Ce(e);return re(t)?t:null}var rg=yo(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:l,delay:c,closeOnClick:d=!0,closeDelay:u,id:g,...m}=t,f=St(!0),h=xo(s)??f;if(!h)throw new Error(ye(82));let b=st(g),y=h.useState("isTriggerActive",b),w=h.useState("isOpenedByTrigger",b),x=h.useState("floatingRootContext"),R=Is.useRef(null),S=u??0,{registerTrigger:C,isMountedByThisTrigger:T}=fo(b,R,h,{payload:a,closeOnClick:d,closeDelay:S}),I=tg(),{activeIdRef:O,delayRef:j,isInstantPhase:Z,hasProvider:B}=oc(x,{open:w}),k=Ro(x);h.useSyncedValue("isInstantPhase",Z);let P=h.useState("disabled"),A=l??P,z=Fe(A),D=h.useState("trackCursorAxis"),L=h.useState("disableHoverablePopup"),ne=Is.useRef(!1),Y=qe(),ge=Is.useRef(void 0);function Re(){return B&&O.current!=null?0:c??I??600}function H(se){let Te=R.current;if(!Te||!se)return!1;let G=Zt(se,`[${ng}]`);return G!==null&&G!==Te&&U(Te,G)}function Q(se){let Te=H(se);return ne.current=Te,Te&&(k.openChangeTimeout.clear(),k.restTimeout.clear(),k.restTimeoutPending=!1,Y.clear()),Te}let W=fr(x,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!L&&D!=="both"?mr():null,restMs:Re,delay(){return u==null&&B?{close:Dt(j.current,"close")}:{close:S}},triggerElementRef:R,isActiveTrigger:y,isClosing:()=>h.select("transitionStatus")==="ending",shouldOpen(){return!ne.current}}),J=Oc(x,{enabled:!A}).reference,xe=se=>{let Te=ne.current,G=og(se),le=Q(G),pe=R.current,De=pe&&G&&U(pe,G);if(le&&h.select("open")&&h.select("lastOpenChangeReason")===M.triggerHover){h.setOpen(!1,X(M.triggerHover,se));return}if(Te&&!le&&De&&!z.current&&!h.select("open")&&pe&&ft(ge.current)){let He=()=>{!ne.current&&!z.current&&!h.select("open")&&h.setOpen(!0,X(M.triggerHover,se,pe))},K=Re();K===0?(Y.clear(),He()):Y.start(K,He)}},q=h.useState("appliedTriggerProps",T||D!=="none");return te("button",t,{state:{open:w},ref:[n,C,R],props:[W,J,q,{onMouseOver(se){xe(se.nativeEvent)},onFocus(se){H(og(se.nativeEvent))&&se.preventBaseUIHandler()},onMouseLeave(){ne.current=!1,Y.clear(),ge.current=void 0},onPointerEnter(se){ge.current=se.pointerType},onPointerDown(se){ge.current=se.pointerType,h.set("closeOnClick",d),d&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},onClick(se){d&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},id:b,[Xo]:A?"":void 0,[ng]:A?void 0:""},m],stateAttributesMapping:ao})});var sg=p(E(),1);var Ds=p(E(),1),rl=Ds.createContext(void 0);function ig(){let e=Ds.useContext(rl);if(e===void 0)throw new Error(ye(70));return e}var il=p(_(),1),ag=sg.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return St().useState("mounted")||o?(0,il.jsx)(rl.Provider,{value:o,children:(0,il.jsx)(Ym,{ref:n,...r})}):null});var Ls=p(E(),1);var Ms=p(E(),1),sl=Ms.createContext(void 0);function Ao(){let e=Ms.useContext(sl);if(e===void 0)throw new Error(ye(71));return e}var cg=p(_(),1),lg=Ls.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:l="center",sideOffset:c=0,alignOffset:d=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:m=5,sticky:f=!1,disableAnchorTracking:v=!1,collisionAvoidance:h=Fi,style:b,...y}=t,w=St(),x=ig(),R=w.useState("open"),S=w.useState("mounted"),C=w.useState("trackCursorAxis"),T=w.useState("disableHoverablePopup"),I=w.useState("floatingRootContext"),O=w.useState("instantType"),j=w.useState("transitionStatus"),Z=w.useState("adaptiveOrigin"),B=hs({anchor:i,positionMethod:s,floatingRootContext:I,mounted:S,side:a,sideOffset:c,align:l,alignOffset:d,collisionBoundary:u,collisionPadding:g,sticky:f,arrowPadding:m,disableAnchorTracking:v,keepMounted:x,collisionAvoidance:h,adaptiveOrigin:Z}),k=Ls.useMemo(()=>({open:R,side:B.side,align:B.align,anchorHidden:B.anchorHidden,instant:C!=="none"?"tracking-cursor":O}),[R,B.side,B.align,B.anchorHidden,C,O]),P=bs(t,k,{styles:B.positionerStyles,transitionStatus:j,props:y,refs:[n,w.useStateSetter("positionerElement")],hidden:!S,inert:!R||C==="both"||T});return(0,cg.jsx)(sl.Provider,{value:B,children:P})});var ug=p(E(),1);var dg=ug.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{side:l,align:c}=Ao(),d=a.useState("open"),u=a.useState("instantType"),g=a.useState("transitionStatus"),m=a.useState("popupProps"),f=a.useState("floatingRootContext"),v=a.useState("disabled"),h=a.useState("closeDelay");fn({open:d,ref:a.context.popupRef,onComplete(){d&&a.context.onOpenChangeComplete?.(!0)}}),pr(f,{enabled:!v,closeDelay:h});let b=a.useStateSetter("popupElement");return te("div",t,{state:{open:d,side:l,align:c,instant:u,transitionStatus:g},ref:[n,a.context.popupRef,b],props:[lo,m,To(g),s],stateAttributesMapping:bn})});var pg=p(E(),1);var fg=pg.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{arrowRef:l,side:c,align:d,arrowUncentered:u,arrowStyles:g}=Ao(),m=a.useState("open"),f=a.useState("instantType");return te("div",t,{state:{open:m,side:c,align:d,uncentered:u,instant:f},ref:[n,l],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Qt})});var mg=p(E(),1);var al=p(_(),1),gg=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=mg.useMemo(()=>({open:n,close:o}),[n,o]);return(0,al.jsx)(ol.Provider,{value:n,children:(0,al.jsx)(nc,{delay:i,timeoutMs:r,children:t.children})})};var hg=p(E(),1);var bg=hg.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=St(),c=Ao(),d=l.useState("instantType"),{children:u,state:g}=Cs({store:l,side:c.side,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:d};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:Ss})});var kr=class extends Sn{constructor(){super(Jm(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function yg(){return new kr}function _n(e){return te(e.defaultTagName??"div",e,e)}var Vs=p(ce(),1),Eg=p(on(),1);import{speak as Mw}from"@wordpress/a11y";var Rg=p(ce(),1);var cl="data-wp-hash";function ll(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tw(document)),e.__wpStyleRuntime}function Pw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${cl}]`))if(n.getAttribute(cl)===t)return!0;return!1}function wg(e,t,n){if(!e.head)return;let o=ll(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tw(e){let t=ll();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)wg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _w(e,t){let n=ll();n.styles.set(e,t);for(let o of n.documents.keys())wg(o,e,t)}typeof process>"u",_w("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var ul={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var dl=p(_(),1),pl=(0,Rg.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,dl.jsx)("svg",{className:ue(ul.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,dl.jsx)("path",{className:ul.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var fl="data-wp-hash";function ml(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ow(document)),e.__wpStyleRuntime}function kw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fl}]`))if(n.getAttribute(fl)===t)return!0;return!1}function Sg(e,t,n){if(!e.head)return;let o=ml(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ow(e){let t=ml();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Sg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nw(e,t){let n=ml();n.styles.set(e,t);for(let o of n.documents.keys())Sg(o,e,t)}typeof process>"u",Nw("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var lt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var gl="data-wp-hash";function hl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iw(document)),e.__wpStyleRuntime}function Aw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${gl}]`))if(n.getAttribute(gl)===t)return!0;return!1}function Cg(e,t,n){if(!e.head)return;let o=hl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Aw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(gl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Iw(e){let t=hl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Cg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Dw(e,t){let n=hl();n.styles.set(e,t);for(let o of n.documents.keys())Cg(o,e,t)}typeof process>"u",Dw("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Bs={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Hs=p(_(),1),Pg=(0,Vs.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:l=(0,Eg.__)("Loading"),children:c,...d},u){let g=ue(In.button,mn["box-sizing"],Bs["outset-ring--focus-except-active"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],a&&lt["is-loading"],r);return(0,Vs.useEffect)(()=>{a&&l&&Mw(l)},[a,l]),(0,Hs.jsxs)(xr,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??a,...d,children:[c,a&&n!=="unstyled"&&(0,Hs.jsx)(pl,{className:lt.spinner})]})});var Ng=p(ce(),1);var _g=p(ce(),1),kg=p(Et(),1),Og=p(_(),1),Yt=(0,_g.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,Og.jsx)(kg.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})});var Ag=p(_(),1),Or=(0,Ng.forwardRef)(function({className:t,icon:n,...o},r){return(0,Ag.jsx)(Yt,{ref:r,icon:n,className:ue(lt.icon,t),size:24,...o})});Or.displayName="Button.Icon";var js=Object.assign(Pg,{Icon:Or});var $s=p(ce(),1),bl=(0,$s.forwardRef)(({icon:e,size:t=24,style:n,...o},r)=>{let i=e.props.style,s=i||n?{...i,...n}:void 0;return(0,$s.cloneElement)(e,{width:t,height:t,...o,...s?{style:s}:{},ref:r})});var Us=p(Et(),1),yl=p(_(),1),vl=(0,yl.jsx)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yl.jsx)(Us.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})});var Ws=p(Et(),1),xl=p(_(),1),wl=(0,xl.jsx)(Ws.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xl.jsx)(Ws.Path,{d:"M10 6.5L15 12L10 17.5"})});var zs=p(Et(),1),Rl=p(_(),1),Sl=(0,Rl.jsx)(zs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Rl.jsx)(zs.Path,{d:"M5 19L19 5M19 19L5 5"})});var qs=p(Et(),1),Cl=p(_(),1),Gs=(0,Cl.jsx)(qs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Cl.jsx)(qs.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})});var rn=p(Et(),1),sn=p(_(),1),El=(0,sn.jsxs)(rn.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sn.jsx)(rn.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,sn.jsx)(rn.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,sn.jsx)(rn.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]});var Nr=p(Et(),1),Ar=p(_(),1),Pl=(0,Ar.jsxs)(Nr.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ar.jsx)(Nr.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Ar.jsx)(Nr.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]});var Ir=p(Et(),1),Dr=p(_(),1),Tl=(0,Dr.jsxs)(Ir.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Dr.jsx)(Ir.Path,{d:"M5 19.25H12"}),(0,Dr.jsx)(Ir.Path,{d:"M10 15L7.5 15.5L8 13L16 5L18 7L10 15Z",fill:"currentColor"})]});var Ys=p(Et(),1),_l=p(_(),1),Ks=(0,_l.jsx)(Ys.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_l.jsx)(Ys.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})});var Xs=p(Et(),1),kl=p(_(),1),Ol=(0,kl.jsx)(Xs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kl.jsx)(Xs.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var Js=p(Et(),1),Nl=p(_(),1),Al=(0,Nl.jsx)(Js.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Nl.jsx)(Js.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})});var Mr=p(ce(),1),Qs=p(on(),1);var Mg=p(ce(),1);var Il="data-wp-hash";function Dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fw(document)),e.__wpStyleRuntime}function Lw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Il}]`))if(n.getAttribute(Il)===t)return!0;return!1}function Ig(e,t,n){if(!e.head)return;let o=Dl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Il,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fw(e){let t=Dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ig(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bw(e,t){let n=Dl();n.styles.set(e,t);for(let o of n.documents.keys())Ig(o,e,t)}typeof process>"u",Bw("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var Dg={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var Ml=(0,Mg.forwardRef)(function({render:t,...n},o){return _n({render:t,ref:o,props:tt({className:Dg["visually-hidden"]},n,{"data-visually-hidden":""})})});var Zs=p(_(),1);function Lg({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Mr.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Fg=(0,Mr.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Zs.jsx)(Ml,{id:t,"aria-hidden":"true",render:(0,Zs.jsx)("span",{ref:o}),children:(0,Qs.sprintf)((0,Qs.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),Bg=(0,Mr.forwardRef)(function({className:t,shortcut:n},o){return(0,Zs.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var Hg=p(ce(),1);var Ll="data-wp-hash";function Fl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hw(document)),e.__wpStyleRuntime}function Vw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ll}]`))if(n.getAttribute(Ll)===t)return!0;return!1}function Vg(e,t,n){if(!e.head)return;let o=Fl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Vw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ll,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hw(e){let t=Fl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Vg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jw(e,t){let n=Fl();n.styles.set(e,t);for(let o of n.documents.keys())Vg(o,e,t)}typeof process>"u",jw("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Bl={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var Lr=(0,Hg.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return _n({render:n,defaultTagName:"span",ref:i,props:tt(r,{className:ue(Bl.text,In.heading,In.p,Bl[t],o)})})});var jg=p(ce(),1);function Io(e,t,n){return(0,jg.cloneElement)(e??t,{children:n})}var Vl="data-wp-hash";function Hl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uw(document)),e.__wpStyleRuntime}function $w(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Vl}]`))if(n.getAttribute(Vl)===t)return!0;return!1}function $g(e,t,n){if(!e.head)return;let o=Hl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($w(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Vl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Uw(e){let t=Hl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)$g(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ww(e,t){let n=Hl();n.styles.set(e,t);for(let o of n.documents.keys())$g(o,e,t)}typeof process>"u",Ww("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var jl={slot:"_9e7887c25dedb459__slot"};var Ug="data-wp-compat-overlay-slot";function zw(){return typeof document>"u"?null:document}function qw(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var Kt=null;function $l(e){return e.setAttribute("aria-hidden","false"),e}function Gw(e){let t=e.createElement("div");return t.setAttribute(Ug,""),jl.slot&&t.classList.add(jl.slot),e.body.appendChild(t),t}function ea(){if(typeof window>"u"||!qw()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=zw();if(!e||!e.body)return;if(Kt&&Kt.ownerDocument===e&&Kt.isConnected)return $l(Kt);let t=e.querySelector(`[${Ug}]`);return t instanceof HTMLDivElement?(Kt=$l(t),Kt):(Kt?.isConnected&&Kt.remove(),Kt=$l(Gw(e)),Kt)}var Wg=p(on(),1),zg=p(_(),1);function ta({children:e}){return(0,zg.jsx)(Rs,{direction:(0,Wg.isRTL)()?"rtl":"ltr",children:e})}var Do=p(ce(),1);function qg({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,Do.useRef)(null),i=e??r,[s,a]=(0,Do.useState)(t??!1),l=o??s;return(0,Do.useEffect)(()=>{if(!l)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[l,i]),{actionsRef:i,onOpenChange(c,d){n?.(c,d),d.isCanceled||a(c)}}}var eh=p(ce(),1);var Gg=p(ce(),1);var Yg=p(_(),1),Kg=(0,Gg.forwardRef)(function({container:t,...n},o){return(0,Yg.jsx)(Ct.Portal,{container:t===void 0?ea():t,...n,ref:o})});var Jg=p(ce(),1);var Ul="data-wp-hash";function Wl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kw(document)),e.__wpStyleRuntime}function Yw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ul}]`))if(n.getAttribute(Ul)===t)return!0;return!1}function Xg(e,t,n){if(!e.head)return;let o=Wl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ul,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kw(e){let t=Wl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Xg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xw(e,t){let n=Wl();n.styles.set(e,t);for(let o of n.documents.keys())Xg(o,e,t)}typeof process>"u",Xw("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var na={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var Zg=p(_(),1),Qg=(0,Jg.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,Zg.jsx)(Ct.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ue(mn["box-sizing"],na.positioner,n)})});var oa=p(_(),1),zl=(0,eh.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,oa.jsx)(Ct.Popup,{ref:s,className:ue(na.popup,r),...i,children:o}),l=Io(n,(0,oa.jsx)(Qg,{}),a);return Io(t,(0,oa.jsx)(Kg,{}),l)});var th=p(ce(),1),nh=p(_(),1),ql=(0,th.forwardRef)(function(t,n){return(0,nh.jsx)(Ct.Trigger,{ref:n,...t})});var Gl=p(_(),1);function Yl(e){return(0,Gl.jsx)(ta,{children:(0,Gl.jsx)(Ct.Root,{...e})})}var rh=p(ce(),1),ih=p(on(),1);var Kl="data-wp-hash";function Xl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qw(document)),e.__wpStyleRuntime}function Zw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Kl}]`))if(n.getAttribute(Kl)===t)return!0;return!1}function oh(e,t,n){if(!e.head)return;let o=Xl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Zw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Kl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qw(e){let t=Xl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function eR(e,t){let n=Xl();n.styles.set(e,t);for(let o of n.documents.keys())oh(o,e,t)}typeof process>"u",eR("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var Gn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Yn=p(_(),1),Fr=(0,rh.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...l},c){let d=r||/^_blank$/i.test(i??"");return _n({render:s,defaultTagName:"a",ref:c,props:tt(l,{className:ue(In.a,mn["box-sizing"],Bs["outset-ring--focus-except-active"],n!=="unstyled"&&Gn.link,n!=="unstyled"&&d&&Gn["link-with-icon"],n!=="unstyled"&&Gn[`is-${o}`],n==="unstyled"&&Gn["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Yn.jsxs)(Yn.Fragment,{children:[d&&n!=="unstyled"?(0,Yn.jsx)("span",{className:Gn["link-contents"],children:t}):t,d&&(0,Yn.jsx)("span",{className:Gn["link-icon"],role:"img","aria-label":(0,ih.__)("(opens in a new tab)")})]})})})});var gh=p(ce(),1);var tR=["input:not([inert]):not([inert] *)","select:not([inert]):not([inert] *)","textarea:not([inert]):not([inert] *)","a[href]:not([inert]):not([inert] *)","area[href]:not([inert]):not([inert] *)","button:not([inert]):not([inert] *)","[tabindex]:not(slot):not([inert]):not([inert] *)","audio[controls]:not([inert]):not([inert] *)","video[controls]:not([inert]):not([inert] *)",'[contenteditable=""]:not([inert]):not([inert] *)','[contenteditable="true" i]:not([inert]):not([inert] *)','[contenteditable="plaintext-only" i]:not([inert]):not([inert] *)',"details>summary:first-of-type:not([inert]):not([inert] *)","details:not([inert]):not([inert] *)"],Jl=tR.join(","),ch=typeof Element>"u",Br=ch?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,lh=!ch&&Element.prototype.getRootNode?function(e){return e==null||e.getRootNode==null?void 0:e.getRootNode()}:function(e){return e?.ownerDocument},ra=function(t,n){n===void 0&&(n=!0);var o=!!(t!=null&&t.hasAttribute!=null&&t.hasAttribute("inert")),r=o||n&&t&&(typeof t.closest=="function"?t.closest("[inert]"):ra(t.parentNode));return r};var nR=function(t){var n,o=t==null||t.getAttribute==null||(n=t.getAttribute("contenteditable"))==null?void 0:n.toLowerCase();return o===""||o==="true"||o==="plaintext-only"},oR=function(t,n,o){if(ra(t))return[];var r=Array.prototype.slice.apply(t.querySelectorAll(Jl));return n&&Br.call(t,Jl)&&r.unshift(t),r=r.filter(o),r},Zl=function(t,n,o){for(var r=[],i=Array.from(t);i.length;){var s=i.shift();if(!ra(s,!1))if(s.tagName==="SLOT"){var a=s.assignedElements(),l=a.length?a:s.children,c=Zl(l,!0,o);o.flatten?r.push.apply(r,c):r.push({scopeParent:s,candidates:c})}else{var d=Br.call(s,Jl);d&&o.filter(s)&&(n||!t.includes(s))&&r.push(s);var u=s.shadowRoot||typeof o.getShadowRoot=="function"&&o.getShadowRoot(s),g=!ra(u,!1)&&(!o.shadowRootFilter||o.shadowRootFilter(s));if(u&&g){var m=Zl(u===!0?s.children:u.children,!0,o);o.flatten?r.push.apply(r,m):r.push({scopeParent:s,candidates:m})}else i.unshift.apply(i,s.children)}}return r},uh=function(t){return!isNaN(parseInt(t.getAttribute("tabindex"),10))},dh=function(t){if(!t)throw new Error("No node provided");return t.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName)||nR(t))&&!uh(t)?0:t.tabIndex},rR=function(t,n){var o=dh(t);return o<0&&n&&!uh(t)?0:o},iR=function(t,n){return t.tabIndex===n.tabIndex?t.documentOrder-n.documentOrder:t.tabIndex-n.tabIndex},ph=function(t){return t.tagName==="INPUT"},sR=function(t){return ph(t)&&t.type==="hidden"},aR=function(t){var n=t.tagName==="DETAILS"&&Array.prototype.slice.apply(t.children).some(function(o){return o.tagName==="SUMMARY"});return n},cR=function(t,n){for(var o=0;o<t.length;o++)if(t[o].checked&&t[o].form===n)return t[o]},lR=function(t){if(!t.name)return!0;var n=t.form||lh(t),o=function(a){return n.querySelectorAll('input[type="radio"][name="'+a+'"]')},r;if(typeof window<"u"&&typeof window.CSS<"u"&&typeof window.CSS.escape=="function")r=o(window.CSS.escape(t.name));else try{r=o(t.name)}catch(s){return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",s.message),!1}var i=cR(r,t.form);return!i||i===t},uR=function(t){return ph(t)&&t.type==="radio"},dR=function(t){return uR(t)&&!lR(t)},sh=function(t){var n=t.getBoundingClientRect(),o=n.width,r=n.height;return o===0&&r===0},pR=function(t,n){var o=n.displayCheck,r=n.getShadowRoot;if(o==="full-native"&&"checkVisibility"in t){var i=t.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});return!i}var s=getComputedStyle(t),a=s.visibility;if(a==="hidden"||a==="collapse")return!0;var l=Br.call(t,"details>summary:first-of-type"),c=l?t.parentElement:t;if(Br.call(c,"details:not([open]) *"))return!0;if(!o||o==="full"||o==="full-native"||o==="legacy-full"){if(typeof r=="function"){for(var d=t;t;){var u=t.parentElement,g=lh(t);if(u&&!u.shadowRoot&&r(u)===!0)return sh(t);t.assignedSlot?t=t.assignedSlot:!u&&g!==t.ownerDocument?t=g.host:t=u}t=d}if(t.isConnected)return!t.getClientRects().length;if(o!=="legacy-full")return!0}else if(o==="non-zero-area")return sh(t);return!1},fR=function(t){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))for(var n=t.parentElement;n;){if(n.tagName==="FIELDSET"&&n.disabled){for(var o=0;o<n.children.length;o++){var r=n.children.item(o);if(r.tagName==="LEGEND")return Br.call(n,"fieldset[disabled] *")?!0:!r.contains(t)}return!0}n=n.parentElement}return!1},mR=function(t,n){return!(n.disabled||sR(n)||pR(n,t)||aR(n)||fR(n))},ah=function(t,n){return!(dR(n)||dh(n)<0||!mR(t,n))},gR=function(t){var n=parseInt(t.getAttribute("tabindex"),10);return!!(isNaN(n)||n>=0)},fh=function(t){var n=[],o=[];return t.forEach(function(r,i){var s=!!r.scopeParent,a=s?r.scopeParent:r,l=rR(a,s),c=s?fh(r.candidates):a;l===0?s?n.push.apply(n,c):n.push(a):o.push({documentOrder:i,tabIndex:l,item:r,isScope:s,content:c})}),o.sort(iR).reduce(function(r,i){return i.isScope?r.push.apply(r,i.content):r.push(i.content),r},[]).concat(n)},mh=function(t,n){n=n||{};var o;return n.getShadowRoot?o=Zl([t],n.includeContainer,{filter:ah.bind(null,n),flatten:!1,getShadowRoot:n.getShadowRoot,shadowRootFilter:gR}):o=oR(t,n.includeContainer,ah.bind(null,n)),fh(o)};var hR=()=>({getShadowRoot:!0,displayCheck:typeof ResizeObserver=="function"&&ResizeObserver.toString().includes("[native code]")?"full":"none"});function hh({initialFocus:e,deprioritizedAttributes:t}){let n=(0,gh.useRef)(null),o=e;return(e===void 0||e===!0)&&(o=r=>{if(r==="touch")return n.current??!0;let i=n.current;if(!i)return!0;let s=mh(i,hR());for(let a of s)if(a instanceof HTMLElement&&!t.some(l=>a.hasAttribute(l)))return a;return!0}),{resolvedInitialFocus:o,popupRef:n}}var vh=p(ce(),1);var Ql="data-wp-hash";function eu(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yR(document)),e.__wpStyleRuntime}function bR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ql}]`))if(n.getAttribute(Ql)===t)return!0;return!1}function bh(e,t,n){if(!e.head)return;let o=eu(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(bR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ql,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yR(e){let t=eu();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vR(e,t){let n=eu();n.styles.set(e,t);for(let o of n.documents.keys())bh(o,e,t)}typeof process>"u",vR("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var yh={stack:"_8e8e79c1a2eec43b__stack"};var xR={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},tu=(0,vh.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},l){let c={gap:n&&xR[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return _n({render:s,ref:l,props:tt(a,{style:c,className:yh.stack})})});var wh=p(ce(),1);var nu="data-wp-hash";function ou(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RR(document)),e.__wpStyleRuntime}function wR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nu}]`))if(n.getAttribute(nu)===t)return!0;return!1}function xh(e,t,n){if(!e.head)return;let o=ou(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nu,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function RR(e){let t=ou();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function SR(e,t){let n=ou();n.styles.set(e,t);for(let o of n.documents.keys())xh(o,e,t)}typeof process>"u",SR("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var ru={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var Pt=p(_(),1),iu=(0,wh.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:l,positioner:c,"aria-describedby":d,"aria-keyshortcuts":u,...g},m){let f=ue(ru["icon-button"],n),{descriptionId:v,targetProps:h}=Lg({"aria-describedby":d,"aria-keyshortcuts":u,shortcut:l});return(0,Pt.jsxs)(Yl,{children:[(0,Pt.jsxs)(ql,{ref:m,...h,disabled:r&&!i,render:(0,Pt.jsx)(js,{...g,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:f,children:[(0,Pt.jsx)(Yt,{icon:s,size:24,className:ru.icon}),l&&v&&(0,Pt.jsx)(Fg,{descriptionId:v,shortcut:l})]}),(0,Pt.jsxs)(zl,{positioner:c,children:[t,l&&(0,Pt.jsxs)(Pt.Fragment,{children:[" ",(0,Pt.jsx)(Bg,{shortcut:l})]})]})]})});var Tt=p(ce(),1);var Rh=p(Fs(),1),Kn=p(ce(),1);function Sh(e){let t=(0,Rh.useEvent)(e),n=(0,Kn.useRef)(null),o=(0,Kn.useRef)(!1),r=(0,Kn.useCallback)(()=>{o.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Kn.useEffect)(()=>(o.current=!1,()=>{o.current=!0,n.current&&clearTimeout(n.current)}),[]),r}var Vr=p(_(),1),su=!1;function Ch(e){let t=e.toLowerCase(),n=su?(0,Tt.createContext)(null):null;function o(){return(0,Tt.useContext)(n)}function r(){return null}let i=su?o:r;function s({children:l}){let c=(0,Tt.useRef)(null),d=Sh(()=>{let m=c.current;if(!m)throw new Error(`${e}: Missing <${e}.Title>. For accessibility, every ${t} requires a title. If needed, the title can be visually hidden but must not be omitted.`);if(!m.textContent?.trim())throw new Error(`${e}: <${e}.Title> cannot be empty. Provide meaningful text content for the ${t} title.`)}),u=(0,Tt.useCallback)(m=>(c.current=m,d(),()=>{c.current=null,d()}),[d]),g=(0,Tt.useMemo)(()=>({registerTitle:u}),[u]);return(0,Tt.useEffect)(()=>{d()},[d]),(0,Vr.jsx)(n.Provider,{value:g,children:l})}function a({children:l}){return(0,Vr.jsx)(Vr.Fragment,{children:l})}return{ValidationProvider:su?s:a,useValidationContext:i}}var Th=p(ce(),1);var au="data-wp-hash";function cu(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ER(document)),e.__wpStyleRuntime}function CR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${au}]`))if(n.getAttribute(au)===t)return!0;return!1}function Eh(e,t,n){if(!e.head)return;let o=cu(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(CR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(au,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ER(e){let t=cu();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Eh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function PR(e,t){let n=cu();n.styles.set(e,t);for(let o of n.documents.keys())Eh(o,e,t)}typeof process>"u",PR("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var Ph={"button-link":"_536f317cc24e88ad__button-link"};var _h=p(_(),1),kh=(0,Th.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,_h.jsx)(Fr,{ref:a,variant:"unstyled",className:ue(Ph["button-link"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],r),...s,children:i})});var Oh=p(ce(),1);var Nh=p(_(),1),lu=(0,Oh.forwardRef)(function(t,n){return(0,Nh.jsx)(Or,{ref:n,...t})});lu.displayName="ButtonLink.Icon";var Ah=Object.assign(kh,{Icon:lu});var kn={};it(kn,{Arrow:()=>Mh,Close:()=>Bh,Description:()=>Hh,Popup:()=>Xh,Portal:()=>ia,Positioner:()=>sa,Root:()=>Jh,Title:()=>Qh,Trigger:()=>nb});var Dh=p(ce(),1);var uu="data-wp-hash";function du(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_R(document)),e.__wpStyleRuntime}function TR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${uu}]`))if(n.getAttribute(uu)===t)return!0;return!1}function Ih(e,t,n){if(!e.head)return;let o=du(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(TR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(uu,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function _R(e){let t=du();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ih(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function kR(e,t){let n=du();n.styles.set(e,t);for(let o of n.documents.keys())Ih(o,e,t)}typeof process>"u",kR("950e758cb9",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e4155d16f29928dc__positioner{z-index:var(--wp-ui-popover-z-index,initial)}._7f0b28be41ea9dd1__popup{outline:0}.b8a710bfb82d4754__surface{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-md,24px);padding:var(--wpds-dimension-padding-lg,16px)}._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface{border-color:transparent}@media (forced-colors:active){._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface,.b8a710bfb82d4754__surface{border-color:CanvasText}}._6fb568f408c7abc7__arrow{display:flex}._6fb568f408c7abc7__arrow[data-side=top]{bottom:-8px;rotate:180deg}._6fb568f408c7abc7__arrow[data-side=bottom]{rotate:0deg;top:-8px}._6fb568f408c7abc7__arrow[data-side=left]{inset-inline-end:-13px;rotate:90deg}._6fb568f408c7abc7__arrow[data-side=right]{inset-inline-start:-13px;rotate:-90deg}.d747e3a0a44a8431__arrow-fill{fill:var(--wpds-color-background-surface-neutral-strong,#fff)}.b4cee12aa2aa5054__arrow-stroke{fill:var(--wpds-color-stroke-surface-neutral,#dbdbdb)}.f2df5ec0a907d0c1__title{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);color:var(--wpds-color-foreground-content-neutral,#1e1e1e)}._9f7b25a5b16665d7__backdrop{background-color:rgba(0,0,0,.15);inset:0;opacity:1;position:fixed;z-index:var(--wp-ui-popover-z-index,initial)}._9f7b25a5b16665d7__backdrop[data-ending-style],._9f7b25a5b16665d7__backdrop[data-starting-style]{opacity:0}@media not (prefers-reduced-motion){._9f7b25a5b16665d7__backdrop{transition:opacity var(--wpds-motion-duration-sm,.1s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}}}');var _t={positioner:"e4155d16f29928dc__positioner",popup:"_7f0b28be41ea9dd1__popup _069972d5e326bada__dropdown-motion",surface:"b8a710bfb82d4754__surface",backdrop:"_9f7b25a5b16665d7__backdrop",arrow:"_6fb568f408c7abc7__arrow","arrow-fill":"d747e3a0a44a8431__arrow-fill","arrow-stroke":"b4cee12aa2aa5054__arrow-stroke",title:"f2df5ec0a907d0c1__title"};var Xn=p(_(),1);function OR(e){return(0,Xn.jsxs)("svg",{width:"20",height:"10",viewBox:"0 0 20 10",fill:"none",...e,children:[(0,Xn.jsx)("path",{d:"M20 10H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20z",className:_t["arrow-fill"]}),(0,Xn.jsx)("path",{d:"M10 3.097 4.81 7.486A5 5 0 0 1 1.465 8.77H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20v.77h-1.465a5 5 0 0 1-3.345-1.284z",className:_t["arrow-stroke"]})]})}var Mh=(0,Dh.forwardRef)(function({children:t,className:n,...o},r){return(0,Xn.jsx)(Ie.Arrow,{ref:r,className:ue(_t.arrow,n),...o,children:t??(0,Xn.jsx)(OR,{})})});var Lh=p(ce(),1),Fh=p(_(),1),Bh=(0,Lh.forwardRef)(function(t,n){return(0,Fh.jsx)(Ie.Close,{ref:n,"data-wp-ui-popover-close":"",...t})});var Vh=p(ce(),1);var pu=p(_(),1),Hh=(0,Vh.forwardRef)(function({children:t,...n},o){return(0,pu.jsx)(Lr,{ref:o,variant:"body-md",render:(0,pu.jsx)(Ie.Description,{...n}),children:t})});var Yh=p(ce(),1),Kh=p(Fs(),1);var jh=Ch("Popover"),$h=jh.useValidationContext,Uh=jh.ValidationProvider;var Wh=p(ce(),1);var zh=p(_(),1),ia=(0,Wh.forwardRef)(function({container:t,...n},o){return(0,zh.jsx)(Ie.Portal,{container:t===void 0?ea():t,...n,ref:o})});var qh=p(ce(),1);var Gh=p(_(),1),sa=(0,qh.forwardRef)(function({align:t="center",arrowPadding:n=8,className:o,side:r="bottom",sideOffset:i=8,...s},a){return(0,Gh.jsx)(Ie.Positioner,{ref:a,align:t,arrowPadding:n,side:r,sideOffset:i,...s,className:ue(mn["box-sizing"],_t.positioner,o)})});var Ft=p(_(),1),NR="data-wp-ui-popover-close",Xh=(0,Yh.forwardRef)(function({backdrop:t=!1,children:n,className:o,portal:r,positioner:i,finalFocus:s,initialFocus:a,variant:l="default",...c},d){let{resolvedInitialFocus:u,popupRef:g}=hh({initialFocus:a,deprioritizedAttributes:[NR]}),m=(0,Kh.useMergeRefs)([d,g]),f=l!=="unstyled",v=(0,Ft.jsx)(Uh,{children:n}),h=f?(0,Ft.jsx)("div",{className:_t.surface,children:v}):v,b=t?(0,Ft.jsx)(Ie.Backdrop,{className:_t.backdrop}):null,y=(0,Ft.jsx)(Ie.Popup,{ref:m,initialFocus:u,finalFocus:s,className:ue(f&&_t.popup,o),...c,children:h}),w=Io(i,(0,Ft.jsx)(sa,{}),y);return Io(r,(0,Ft.jsx)(ia,{}),(0,Ft.jsxs)(Ft.Fragment,{children:[b,w]}))});var fu=p(_(),1);function Jh(e){let t=qg(e);return(0,fu.jsx)(ta,{children:(0,fu.jsx)(Ie.Root,{...e,...t})})}var Zh=p(Fs(),1),Mo=p(ce(),1);var mu=p(_(),1),Qh=(0,Mo.forwardRef)(function({children:t,...n},o){let r=$h(),i=(0,Mo.useRef)(null),s=(0,Zh.useMergeRefs)([i,o]);return(0,Mo.useEffect)(()=>{if(r)return r.registerTitle(i.current)},[r]),(0,mu.jsx)(Lr,{ref:s,variant:"heading-xl",render:(0,mu.jsx)(Ie.Title,{...n}),className:_t.title,children:t})});var eb=p(ce(),1),tb=p(_(),1),nb=(0,eb.forwardRef)(function(t,n){return(0,tb.jsx)(Ie.Trigger,{ref:n,...t})});var Lo=p(E(),1);var ob=p(_(),1);var AR=p(E(),1);function aa(e){return e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey}var G4=(0,Lo.createContext)(null);var IR={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Bt(e,t="default",n){return{...IR[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var hu=p(_(),1);var an=p(E(),1);var ib=p(_(),1);var sb=p(E(),1);var J4=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var aF=(0,an.createContext)(null);var cb=p(_(),1);var jr=p(E(),1);var bu=p(_(),1);var $r=p(E(),1);var yu=p(_(),1);var Ur=p(E(),1);var LF=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var xu=p(_(),1);var ua=p(E(),1);var vu=p(_(),1);var qR=p(E(),1);var me=p(_(),1);var GR={pages:"Space Pages",data:"Data",content:"Content",recent:"Recently Edited",design:"Design",manage:"Manage",collections:"Collections"},YR={pages:Pl,data:Gs,content:Ol,recent:Tl,design:vl,manage:Al,collections:Gs};function ub(e,{href:t,onNavigate:n}){return{href:t(e),onClick(o){!n||o.defaultPrevented||!aa(o)||(o.preventDefault(),n(e))}}}function db({item:e,...t}){return(0,me.jsx)("li",{children:(0,me.jsxs)(Fr,{variant:"unstyled",className:"sp-home-link",...ub(e.path,t),children:[(0,me.jsx)("span",{children:e.label}),(0,me.jsx)(Yt,{icon:wl,size:20,"aria-hidden":!0})]})})}function KR({section:e,title:t,children:n,nested:o}){let r=o?"h3":"h2",i=YR[e];return(0,me.jsxs)("section",{className:"sp-home-section","aria-label":t,children:[(0,me.jsxs)(r,{children:[i&&(0,me.jsx)(Yt,{icon:i,size:22,"aria-hidden":!0}),t]}),(0,me.jsx)("ul",{children:n})]})}function XR({label:e="There are no tools available for your account."}){return(0,me.jsx)("p",{children:e})}function JR({actions:e,label:t,...n}){let o=e[0];return o?e.length===1?(0,me.jsxs)(Ah,{...Bt("primary","default","sp-home-new"),...ub(o.path,n),children:[(0,me.jsx)(Yt,{icon:Ks,size:20,"aria-hidden":!0}),o.label]}):(0,me.jsxs)(kn.Root,{children:[(0,me.jsxs)(kn.Trigger,{render:(0,me.jsx)(js,{...Bt("primary","default","sp-home-new")}),children:[(0,me.jsx)(Yt,{icon:Ks,size:20,"aria-hidden":!0}),t]}),(0,me.jsxs)(kn.Popup,{className:"sp-ui-root sp-home-actions",positioner:(0,me.jsx)(kn.Positioner,{align:"end"}),children:[(0,me.jsx)(kn.Title,{className:"sp-ui-sr-only",children:t}),(0,me.jsx)("ul",{children:e.map(r=>(0,me.jsx)(db,{item:r,...n},r.path))})]})]}):null}function ZR({className:e,children:t,nested:n,title:o="SpacePress",actionSlot:r}){let i=n?"h2":"h1";return(0,me.jsxs)("div",{className:["sp-ui-root","sp-home",e].filter(Boolean).join(" "),children:[(0,me.jsxs)(tu,{direction:"row",justify:"space-between",align:"center",className:"sp-home-header",children:[(0,me.jsx)(i,{children:o}),r]}),(0,me.jsx)("nav",{className:"sp-home-sections","aria-label":o,children:t})]})}function pb({items:e,...t}){return(0,me.jsxs)(ZR,{...t,actionSlot:(0,me.jsx)(JR,{actions:t.actions??[],label:t.labels?.create??"Create",href:t.href,onNavigate:t.onNavigate}),children:[Object.entries(GR).map(([n,o])=>{let r=e.filter(s=>s.section===n),i=r[0];return i?(0,me.jsx)(KR,{section:n,title:t.labels?.[i.section]??o,nested:t.nested,children:r.map(s=>(0,me.jsx)(db,{item:s,href:t.href,onNavigate:t.onNavigate},s.path))},n):null}),!e.length&&(0,me.jsx)(XR,{label:t.labels?.empty})]})}var fb=p(_(),1);if(!document.head.querySelector("style[data-wp-hash='d5f83fd820']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d5f83fd820"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='46d413d2eb']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","46d413d2eb"),e.appendChild(document.createTextNode(`.sp-ui-root.sp-home {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--sp-admin-width, 58rem);
  padding: var(--sp-admin-padding, clamp(16px, 4vw, 40px));
  flex-shrink: 0;
  margin-inline: auto;
  container-type: inline-size;
}

.spacepress-admin-page__content.has-padding > .sp-home {
  --sp-admin-padding: 0;
  --sp-admin-width: 100%;
}

.sp-home .sp-home-header {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  display: flex;
}

.sp-home :is(h1, h2, h3) {
  font: 500 15px/1.4 var(--sp-font-sans);
  letter-spacing: normal;
  color: inherit;
  overflow-wrap: anywhere;
  margin: 0;
  padding: 0;
}

.sp-home-header h1 {
  font: 400 30px/1.2 var(--sp-font-sans);
}

.sp-home-header h2 {
  color: var(--sp-muted-fg);
  font-size: 14px;
}

.sp-home-section :is(h2, h3) {
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  display: flex;
}

:is(.sp-home, .sp-home-actions) svg {
  fill: currentColor;
  flex-shrink: 0;
}

:is(.sp-home, .sp-home-actions) .sp-home-link {
  box-sizing: border-box;
  border-radius: var(--sp-radius-md);
  overflow-wrap: anywhere;
  min-height: 44px;
  color: inherit;
  font: 500 14px/1.4 var(--sp-font-sans);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  text-decoration: none;
  display: flex;
}

:where(#spacepress-admin-app > .sp-home) .sp-home-new {
  background: var(--sp-primary);
  color: var(--sp-primary-fg);
  border-radius: var(--sp-button-radius);
  min-height: var(--sp-button-height);
  font: 500 13px/1.4 var(--sp-font-sans);
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  text-decoration: none;
  display: inline-flex;
}

:where(#spacepress-admin-app > .sp-home) .sp-home-new:is(:hover, :focus) {
  background: var(--sp-primary-hover);
}

.sp-home-sections {
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 20px;
  display: grid;
}

@container (width >= 39rem) {
  .sp-home-sections:has( > :nth-child(2)) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.sp-home-section ul, .sp-home-actions ul {
  margin: 0;
  list-style: none;
}

.sp-home-section ul {
  border-radius: calc(var(--sp-radius) + 6px);
  background: var(--sp-card);
  padding: 0;
  overflow: hidden;
}

.sp-home-section li, .sp-home-actions li {
  margin: 0;
}

.sp-home-section li + li {
  border-top: 1px solid var(--sp-border);
}

.sp-home .sp-home-section .sp-home-link {
  border-radius: 0;
  min-height: 56px;
  padding: 12px 20px;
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

.sp-home .sp-home-section .sp-home-link:focus-visible {
  outline-offset: -3px;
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
  border-radius: var(--sp-radius);
  max-height: min(60vh, 26rem);
  padding: 6px;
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
`)),document.head.appendChild(e)}var Yb=p(gb()),Tu=p(wu()),Nn=p(ce()),Yr=p(on());import{useNavigate as o0}from"@wordpress/route";import{Page as Pu,useRouter as r0}from"@spacepress-admin/admin-toolkit";import{store as i0}from"@spacepress-admin/boot";import{unlock as QR}from"@spacepress-admin/admin-toolkit";var vb=p(yb());var xb=p(on()),On=p(_()),{Menu:Wr}=QR(vb.privateApis);function da({items:e=[]}){return(0,On.jsxs)(Wr,{onOpenChange:()=>{},children:[(0,On.jsx)(Wr.TriggerButton,{render:(0,On.jsx)(iu,{icon:El,variant:"minimal",size:"compact",label:(0,xb.__)("More actions","spacepress-admin")})}),(0,On.jsx)(Wr.Popover,{children:e.map((t,n)=>(0,On.jsx)(Wr.Item,{disabled:t.disabled,onClick:t.onClick,children:(0,On.jsx)(Wr.ItemLabel,{children:t.label})},`${t.label}-${n}`))})]})}var Rb=p(E(),1);if(!document.head.querySelector("style[data-wp-hash='3e28689c5a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3e28689c5a"),e.appendChild(document.createTextNode(`@layer wp-ui-components {
  .co_nkW-action {
    box-sizing: border-box;
    height: var(--sp-button-height, 36px);
    border-radius: var(--sp-button-radius, 999px);
    background: var(--sp-primary, #1efe57);
    color: var(--sp-primary-fg, #141414);
    font: 500 14px/1.35 var(--sp-font-sans, system-ui);
    white-space: nowrap;
    cursor: pointer;
    border: 0;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 0 12px;
    text-decoration: none;
    display: inline-flex;

    &[data-size="sm"] {
      height: var(--sp-button-compact-height, 32px);
    }

    &[data-size="icon"] {
      width: var(--sp-button-height, 36px);
      padding: 0;
    }

    &[data-variant="ghost"], &[data-variant="tint"] {
      color: var(--sp-fg, #141414);
      background: none;
    }

    &[data-variant="tint"], &[data-variant="ghost"]:is(:hover, [aria-expanded="true"], [aria-pressed="true"]) {
      background: var(--sp-muted, #1414140f);
    }

    &[data-variant="destructive"] {
      color: var(--sp-destructive-text, #c21712);
      background: var(--sp-destructive-soft, #ffe7e5);
    }

    &[data-variant="tint"]:hover {
      background: var(--sp-muted-hover, #1414141a);
    }

    &[data-variant="default"]:hover {
      background: var(--sp-primary-hover, #1dea50);
    }

    &:focus-visible {
      outline: 2px solid var(--sp-ring, #14141480);
      outline-offset: 2px;
    }

    &:disabled {
      opacity: .5;
      cursor: default;
    }

    @media (pointer: coarse) {
      min-width: 44px;
      min-height: 44px;
    }
  }
}

a.co_nkW-action[data-variant] {
  border-radius: var(--sp-button-radius, 999px);
  color: var(--sp-fg, #141414);
  text-decoration: none;
}
`)),document.head.appendChild(e)}var wb={action:"co_nkW-action"};var Cb=p(_(),1),Sb=wb.action,Jn=(0,Rb.forwardRef)(function({variant:t="default",size:n="default",className:o,type:r="button",...i},s){return(0,Cb.jsx)(xr,{...i,ref:s,type:r,className:ue(Sb,o),"data-variant":t,"data-size":n})});var cn={};it(cn,{Action:()=>jb,CloseIcon:()=>Vb,Footer:()=>Ub,Header:()=>Ib,Heading:()=>Mb,Popup:()=>Nb,Root:()=>Tb,Trigger:()=>kb});var Pb=p(E(),1);var Eb=p(E(),1),Fo=(0,Eb.createContext)({});var Ru=p(_(),1);function Tb({title:e,...t}){let n=(0,Pb.useMemo)(()=>({title:e}),[e]);return(0,Ru.jsx)(Ze.Root,{...t,children:(0,Ru.jsx)(Fo.Provider,{value:n,children:t.children})})}var _b=p(E(),1);var Ob=p(_(),1),kb=(0,_b.forwardRef)(function(t,n){return(0,Ob.jsx)(Ze.Trigger,{ref:n,...t})});var pa=p(E(),1);if(!document.head.querySelector("style[data-wp-hash='d8fff8529e']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d8fff8529e"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._17dHRq-backdrop {
    z-index: var(--wp-ui-dialog-z-index, 100000);
    background-color: #0000003d;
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

  ._17dHRq-popup {
    z-index: var(--wp-ui-dialog-z-index, 100000);
    box-sizing: border-box;
    background: var(--sp-popover, #fff);
    border-radius: calc(var(--sp-radius, 10px) + 6px);
    min-width: 0;
    max-width: calc(100vw - 24px);
    max-height: calc(100dvh - 32px);
    box-shadow: var(--shadow-lg, 0 8px 32px #0002);
    overscroll-behavior: contain;
    font: 400 14px/1.5 var(--sp-font-sans, system-ui);
    color: var(--sp-fg, #141414);
    padding: clamp(16px, 4vw, 24px);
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

    &._17dHRq-is-small {
      width: 384px;
    }

    &._17dHRq-is-medium {
      width: 512px;
    }

    &._17dHRq-is-large {
      width: 840px;
    }
  }

  ._17dHRq-header {
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    display: flex;
  }

  ._17dHRq-heading {
    font: 600 18px/1.3 var(--sp-font-sans, system-ui);
    letter-spacing: -.02em;
    color: inherit;
    overflow-wrap: anywhere;
    margin: 0;
  }

  ._17dHRq-footer {
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    margin-block-start: 24px;
    display: flex;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var Xt={backdrop:"_17dHRq-backdrop",footer:"_17dHRq-footer",header:"_17dHRq-header",heading:"_17dHRq-heading","is-large":"_17dHRq-is-large","is-medium":"_17dHRq-is-medium","is-small":"_17dHRq-is-small",popup:"_17dHRq-popup"};var zr=p(_(),1),Nb=(0,pa.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,pa.useContext)(Fo);return(0,zr.jsxs)(Ze.Portal,{children:[(0,zr.jsx)(Ze.Backdrop,{className:Xt.backdrop}),(0,zr.jsx)(Ze.Popup,{ref:i,className:ue(Xt.popup,t,n&&Xt[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})});var Ab=p(E(),1);var Db=p(_(),1),Ib=(0,Ab.forwardRef)(function({className:t,...n},o){return(0,Db.jsx)("div",{ref:o,className:ue(Xt.header,t),...n})});var fa=p(E(),1);var Lb=p(_(),1),Mb=(0,fa.forwardRef)(function(t,n){let{title:o}=(0,fa.useContext)(Fo);return(0,Lb.jsx)(Ze.Title,{ref:n,className:Xt.heading,...t,children:o})});var Fb=p(E(),1);var Bb=p(on(),1);var ma=p(_(),1),Vb=(0,Fb.forwardRef)(function({label:t,icon:n,...o},r){return(0,ma.jsx)(Ze.Close,{ref:r,render:(0,ma.jsx)(Jn,{variant:"ghost",size:"icon","aria-label":t??(0,Bb.__)("Close","spacepress-admin"),...o,children:(0,ma.jsx)(bl,{icon:n??Sl,size:20})})})});var Hb=p(E(),1);var Su=p(_(),1),jb=(0,Hb.forwardRef)(function(t,n){return(0,Su.jsx)(Ze.Close,{ref:n,render:(0,Su.jsx)(Jn,{...t})})});var $b=p(E(),1);var Wb=p(_(),1),Ub=(0,$b.forwardRef)(function({className:t,children:n,...o},r){return(0,Wb.jsx)("div",{ref:r,className:ue(Xt.footer,t),...o,children:n})});var qr=p(on()),Jt=p(_());function ga({isOpen:e,onClose:t,onConfirm:n}){return(0,Jt.jsx)(cn.Root,{open:e,title:(0,qr.__)("Restore default widgets?","spacepress-admin"),children:(0,Jt.jsxs)(cn.Popup,{children:[(0,Jt.jsx)(cn.Header,{children:(0,Jt.jsx)(cn.Heading,{})}),(0,Jt.jsx)("p",{children:(0,qr.__)("All widgets will be reset to their default configuration. Any custom changes will be removed.","spacepress-admin")}),(0,Jt.jsxs)(cn.Footer,{children:[(0,Jt.jsx)(Jn,{variant:"ghost",onClick:t,children:(0,qr.__)("Cancel","spacepress-admin")}),(0,Jt.jsx)(cn.Action,{variant:"destructive",onClick:n,children:(0,qr.__)("Restore defaults","spacepress-admin")})]})]})})}var Gr=p(wu()),Cu=p(ce()),Eu=p(qb());import{store as e0}from"@spacepress-admin/boot";function t0(e="spDashboardLayout",t){let n=(0,Gr.useSelect)(c=>c(Eu.store).get("core/admin",e),[e]),{set:o}=(0,Gr.useDispatch)(Eu.store),r=(0,Cu.useCallback)(c=>{o("core/admin",e,c)},[o,e]),i=(0,Gr.useSelect)(c=>c(e0).getDashboardDefaultLayout(),[]),s=t??i,a=n??s,l=(0,Cu.useCallback)(()=>{o("core/admin",e,s)},[o,e,s]);return[a,r,l]}var ha=t0;var Ue=p(_());function Gb({nested:e=!1}){let t=o0(),n=r0(),{homeItems:o,homeActions:r,homeLabels:i,homeTitle:s}=window.spAdmin;return o?(0,Ue.jsx)(pb,{title:s,nested:e,items:o,actions:r,labels:i,href:a=>n.history.createHref(n.buildLocation({to:a}).href),onNavigate:a=>void t({to:a})}):null}function _u(){let[e,t,n]=ha(),{widgetTypes:o,dashboardContext:r}=n0(),i=(0,Nn.useMemo)(()=>r?.dashboards?.find(b=>b.home),[r]),[s,a]=(0,Nn.useState)(!1),[l,c]=(0,Nn.useState)(0),d=(0,Nn.useCallback)(()=>{n(),c(b=>b+1),a(!1)},[n]),u=(0,Tu.useSelect)(b=>b(i0).getDashboardNotices(),[]),g=(0,Nn.useMemo)(()=>[...new Set(u.flatMap(b=>(b.dataDependencies??[]).map(y=>JSON.stringify(y))))],[u]),m=JSON.stringify(g);(0,Tu.useSelect)(b=>g.map(y=>{let{kind:w,name:x,id:R}=JSON.parse(y);return b(Yb.store).getEntityRecord(w,x,R)}),[m]);let f=i?.title||(r?.embed?(0,Yr.__)("Widgets","spacepress-admin"):(0,Yr.__)("Home","spacepress-admin"));if(!o.length)return r?.embed?(0,Ue.jsx)(Pu,{title:f,children:(0,Ue.jsx)("p",{children:(0,Yr.__)("No widgets available.","spacepress-admin")})}):(0,Ue.jsx)(Pu,{children:(0,Ue.jsx)(Gb,{})});let v=u.filter(b=>!b.shouldShow||b.shouldShow()).sort((b,y)=>(y.priority||0)-(b.priority||0)).map(b=>({id:b.id,status:b.status,message:b.message,actions:b.actions?.map(y=>({id:y.id,label:y.label}))}));return(0,Ue.jsx)(ba,{layout:e,onChange:t,widgetTypes:o,notices:v,onNoticeAction:(b,y)=>{let w=u.find(R=>R.id===b);if(!w)return;let x=w.actions?.find(R=>R.id===y);x?.onClick&&x.onClick()},children:(0,Ue.jsxs)(Pu,{title:f,subTitle:i?.description||void 0,actions:(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)(ba.Actions,{}),(0,Ue.jsx)(da,{items:[{label:(0,Yr.__)("Restore default widgets","spacepress-admin"),onClick:()=>a(!0)}]})]}),hasBorder:!0,children:[(0,Ue.jsx)(ba.Notices,{}),!r?.embed&&(0,Ue.jsx)(Gb,{nested:!0}),(0,Ue.jsx)(ba.Widgets,{}),(0,Ue.jsx)(ga,{isOpen:s,onClose:()=>a(!1),onConfirm:d})]})},l)}var o6=_u,r6=void 0,i6="/";export{r6 as inspector,i6 as path,o6 as stage};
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
