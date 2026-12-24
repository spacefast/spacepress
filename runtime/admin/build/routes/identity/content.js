import '__i18n__';
var cy=Object.create;var Ys=Object.defineProperty;var ly=Object.getOwnPropertyDescriptor;var uy=Object.getOwnPropertyNames;var dy=Object.getPrototypeOf,py=Object.prototype.hasOwnProperty;var Le=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ue=(e,t)=>{for(var n in t)Ys(e,n,{get:t[n],enumerable:!0})},fy=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of uy(t))!py.call(e,o)&&o!==n&&Ys(e,o,{get:()=>t[o],enumerable:!(r=ly(t,o))||r.enumerable});return e};var m=(e,t,n)=>(n=e!=null?cy(dy(e)):{},fy(t||!e||!e.__esModule?Ys(n,"default",{value:e,enumerable:!0}):n,e));var I=Le((GR,gu)=>{"use strict";gu.exports=window.React});var qs=Le((XR,hu)=>{"use strict";hu.exports=window.wp.apiFetch});var yu=Le((JR,bu)=>{"use strict";bu.exports=window.wp.components});var B=Le((w0,Mu)=>{"use strict";Mu.exports=window.ReactJSXRuntime});var dn=Le((T0,Fu)=>{"use strict";Fu.exports=window.ReactDOM});var J=Le((tS,Hu)=>{"use strict";Hu.exports=window.wp.element});var Wd=Le(zd=>{"use strict";var xr=I();function vx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var xx=typeof Object.is=="function"?Object.is:vx,wx=xr.useState,_x=xr.useEffect,Rx=xr.useLayoutEffect,Sx=xr.useDebugValue;function Cx(e,t){var n=t(),r=wx({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return Rx(function(){o.value=n,o.getSnapshot=t,La(o)&&i({inst:o})},[e,n,t]),_x(function(){return La(o)&&i({inst:o}),e(function(){La(o)&&i({inst:o})})},[e]),Sx(n),n}function La(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!xx(e,n)}catch{return!0}}function Ex(e,t){return t()}var Tx=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Ex:Cx;zd.useSyncExternalStore=xr.useSyncExternalStore!==void 0?xr.useSyncExternalStore:Tx});var so=Le((LE,Kd)=>{"use strict";Kd.exports=Wd()});var qd=Le(Yd=>{"use strict";var xi=I(),kx=so();function Nx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Px=typeof Object.is=="function"?Object.is:Nx,Ax=kx.useSyncExternalStore,Ox=xi.useRef,Ix=xi.useEffect,Lx=xi.useMemo,Mx=xi.useDebugValue;Yd.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=Ox(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Lx(function(){function c(f){if(!l){if(l=!0,u=f,f=r(f),o!==void 0&&s.hasValue){var p=s.value;if(o(p,f))return d=p}return d=f}if(p=d,Px(u,f))return p;var h=r(f);return o!==void 0&&o(p,h)?(u=f,p):(u=f,d=h)}var l=!1,u,d,g=n===void 0?null:n;return[function(){return c(t())},g===null?void 0:function(){return c(g())}]},[t,n,r,o]);var a=Ax(e,i[0],i[1]);return Ix(function(){s.hasValue=!0,s.value=a},[a]),Mx(a),a}});var Xd=Le((DE,Gd)=>{"use strict";Gd.exports=qd()});var qn=Le((kL,Xm)=>{"use strict";Xm.exports=window.wp.compose});var Rt=Le((NL,Jm)=>{"use strict";Jm.exports=window.wp.i18n});var Cn=Le((YL,og)=>{"use strict";og.exports=window.wp.primitives});var iu=Le((C9,$b)=>{"use strict";$b.exports=window.wp.coreData});var su=Le((E9,zb)=>{"use strict";zb.exports=window.wp.data});var Kb=Le((T9,Wb)=>{"use strict";Wb.exports=window.wp.htmlEntities});var Gb=Le((N9,qb)=>{"use strict";qb.exports=window.wp.notices});var ot=m(I()),iy=m(qs()),uu=m(yu());var un=m(I(),1);var xu=m(I(),1),vu={};function ye(e,t){let n=xu.useRef(vu);return n.current===vu&&(n.current=e(t)),n}function An(e,t,n,r){let o=ye(_u).current;return my(o,e,t,n,r)&&Ru(o,[e,t,n,r]),o.callback}function wu(e){let t=ye(_u).current;return gy(t,e)&&Ru(t,e),t.callback}function _u(){return{callback:null,cleanup:null,refs:[]}}function my(e,t,n,r,o){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==r||e.refs[3]!==o}function gy(e,t){return e.refs.length!==t.length||e.refs.some((n,r)=>n!==t[r])}function Ru(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let r=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(r[o]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=r[o];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Cu=m(I(),1);var Su=m(I(),1),hy=parseInt(Su.version,10);function ln(e){return hy>=e}function Gs(e){if(!Cu.isValidElement(e))return null;let t=e,n=t.props;return(ln(19)?n?.ref:t.ref)??null}function Hr(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function ue(){}var qt=Object.freeze([]),ge=Object.freeze({});function Eu(e,t){let n={};for(let r in e){let o=e[r];if(t?.hasOwnProperty(r)){let i=t[r](o);i!=null&&Object.assign(n,i);continue}o===!0?n[`data-${r.toLowerCase()}`]="":o&&(n[`data-${r.toLowerCase()}`]=o.toString())}return n}function Tu(e,t){return typeof e=="function"?e(t):e}function ku(e,t){return typeof e=="function"?e(t):e}var Nu={};function ve(e,t,n,r,o){if(!n&&!r&&!o&&!e)return qo(t);let i=qo(e);return t&&(i=$r(i,t)),n&&(i=$r(i,n)),r&&(i=$r(i,r)),o&&(i=$r(i,o)),i}function Pu(e){if(e.length===0)return Nu;if(e.length===1)return qo(e[0]);let t=qo(e[0]);for(let n=1;n<e.length;n+=1)t=$r(t,e[n]);return t}function qo(e){return Ou(e)?{...e(Nu)}:by(e)}function $r(e,t){return Ou(t)?t(e):yy(e,t)}function by(e){let t={...e};for(let n in t){let r=t[n];Au(n,r)&&(t[n]=Iu(r))}return t}function yy(e,t){if(!t)return e;for(let n in t){let r=t[n];switch(n){case"style":{e[n]=Hr(e.style,r);break}case"className":{e[n]=Xs(e.className,r);break}default:Au(n,r)?e[n]=vy(e[n],r):e[n]=r}}return e}function Au(e,t){let n=e.charCodeAt(0),r=e.charCodeAt(1),o=e.charCodeAt(2);return n===111&&r===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function Ou(e){return typeof e=="function"}function vy(e,t){return t?e?(...n)=>{let r=n[0];if(Lu(r)){let i=r;zr(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let o=t(...n);return e?.(...n),o}:Iu(t):e}function Iu(e){return e&&((...t)=>{let n=t[0];return Lu(n)&&zr(n),e(...t)})}function zr(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Xs(e,t){return t?e?t+" "+e:t:e}function Lu(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Js=m(I(),1);function se(e,t,n={}){let r=t.render;n.enabled!==!1&&(r=Ry(r));let o=xy(t,n,r);if(n.enabled===!1)return null;let i=n.state??ge;return Sy(e,r,o,i)}function xy(e,t,n){let{className:r,style:o}=e,{state:i=ge,ref:s,props:a,stateAttributesMapping:c,enabled:l=!0}=t,u=l?Tu(r,i):void 0,d=l?ku(o,i):void 0,g=l?Eu(i,c):ge,f=l&&a?wy(a):void 0,p=l?Hr(g,f)??{}:ge;return typeof document<"u"&&(l?Array.isArray(s)?p.ref=wu([p.ref,Gs(n),...s]):p.ref=An(p.ref,Gs(n),s):An(null,null)),l?(u!==void 0&&(p.className=Xs(p.className,u)),d!==void 0&&(p.style=Hr(p.style,d)),p):ge}function wy(e){return Array.isArray(e)?Pu(e):ve(void 0,e)}var _y=Symbol.for("react.lazy");function Ry(e){if(e?.$$typeof!==_y)return e;let t=un.Children.toArray(e)[0];return un.isValidElement(t)?t:e}function Sy(e,t,n,r){if(t){if(typeof t=="function")return t(n,r);let o=ve(n,t.props);return o.ref=n.ref,un.cloneElement(t,o)}return Cy(e,n)}function Cy(e,t){return e==="button"?(0,Js.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Js.createElement)("img",{alt:"",...t,key:t.key}):un.createElement(e,t)}function Ey(e,t){return function(r,...o){let i=new URL(e);return i.searchParams.set("code",r.toString()),o.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${r}; visit ${i} for the full message.`}}var Ty=Ey("https://base-ui.com/production-error","Base UI"),ke=Ty;var ky=m(I(),1),Wr={...ky};var Zs=Wr.useInsertionEffect,Ny=Zs&&Zs!==Wr.useLayoutEffect?Zs:e=>e();function F(e){let t=ye(Py).current;return t.next=e,Ny(t.effect),t.trampoline}function Py(){let e={next:void 0,callback:Ay,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Ay(){}var Du=m(I(),1),Oy=()=>{},j=typeof document<"u"?Du.useLayoutEffect:Oy;var Bu=m(I(),1);var na=m(dn(),1);var Vu=m(I(),1);function lr(e){Vu.useEffect(e,qt)}var Go=null,O0=globalThis.requestAnimationFrame,Qs=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,r=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,r>0)for(let o=0;o<n.length;o+=1)n[o]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Xo=new Qs;var Ft=class e{static create(){return new e}static request(t){return Xo.request(t)}static cancel(t){return Xo.cancel(t)}currentId=Go;request(t){this.cancel(),this.currentId=Xo.request(()=>{this.currentId=Go,t()})}cancel=()=>{this.currentId!==Go&&(Xo.cancel(this.currentId),this.currentId=Go)};disposeEffect=()=>this.cancel};function ur(){let e=ye(Ft.create).current;return lr(e.disposeEffect),e}function ju(e){return e==null?e:"current"in e?e.current:e}function ea(e,t){return e.getAnimations(t).filter(n=>{let r=n.effect?.getTiming();return r?.duration!==1/0&&r?.iterations!==1/0})}var dr={};Ue(dr,{endingStyle:()=>ta,startingStyle:()=>Kr});var Kr="data-starting-style",ta="data-ending-style";var Jo=null;function Iy(e){if(!Jo){let t=[];Jo=t,queueMicrotask(()=>{Jo=null,na.flushSync(()=>{for(let n of t)n()})})}Jo.push(e)}function pr(e,t=!1,n=!1){let r=ur();return F((o,i=null)=>{r.cancel();let s=ju(e);if(s==null)return;let a=s,c=()=>{if(!n){na.flushSync(o);return}Iy(()=>{i?.aborted||o()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function l(){Promise.all(ea(a).map(u=>u.finished.then(ue))).then(()=>{i?.aborted||c()},()=>{if(i?.aborted)return;if(ea(a).some(d=>d.pending||d.playState!=="finished")){l();return}c()})}if(t){let u=Kr;if(!a.hasAttribute(u)){r.request(l);return}let d=new MutationObserver(()=>{a.hasAttribute(u)||(d.disconnect(),l())});d.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>d.disconnect(),{once:!0});return}r.request(l)})}function pn(e){let{enabled:t=!0,open:n,ref:r,batch:o=!1,onComplete:i}=e,s=F(i),a=pr(r,n,o);Bu.useEffect(()=>{if(!t)return;let c=new AbortController;return a(s,c.signal),()=>{c.abort()}},[t,n,s,a])}var Ly={[Kr]:""},My={[ta]:""},fr={transitionStatus(e){return e==="starting"?Ly:e==="ending"?My:null}};var ra=m(I(),1);function fn(e,t=!1,n=!1,r=!1){let[o,i]=ra.useState(e&&t?"idle":void 0),[s,a]=ra.useState(e&&!r);return e&&!s&&(a(!0),i("starting")),!e&&s&&o!=="ending"&&!n&&i("ending"),!e&&!s&&o==="ending"&&i(void 0),j(()=>{if(!e&&s&&o!=="ending"&&n){let c=Ft.request(()=>{i("ending")});return()=>{Ft.cancel(c)}}},[e,s,o,n]),j(()=>{if(!e||t||o===void 0)return;let c=Ft.request(()=>{i(void 0)});return()=>{Ft.cancel(c)}},[t,e,o]),j(()=>{if(!e||!t)return;e&&s&&o!=="idle"&&i("starting");let c=Ft.request(()=>{i("idle")});return()=>{Ft.cancel(c)}},[t,e,s,o]),{mounted:s,setMounted:a,transitionStatus:o}}var Yr=0,ht=class e{static create(){return new e}currentId=Yr;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Yr,n()},t)}isStarted(){return this.currentId!==Yr}clear=()=>{this.currentId!==Yr&&(clearTimeout(this.currentId),this.currentId=Yr)};disposeEffect=()=>this.clear};function He(){let e=ye(ht.create).current;return lr(e.disposeEffect),e}function Uu(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=Uu(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function Dy(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=Uu(e))&&(r&&(r+=" "),r+=t);return r}var K=Dy;var oa="data-wp-hash";function ia(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Vy(document)),e.__wpStyleRuntime}function Fy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oa}]`))if(n.getAttribute(oa)===t)return!0;return!1}function $u(e,t,n){if(!e.head)return;let r=ia(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Fy(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(oa,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Vy(e){let t=ia();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)$u(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jy(e,t){let n=ia();n.styles.set(e,t);for(let r of n.documents.keys())$u(r,e,t)}typeof process>"u",jy("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var bt={"box-sizing":"ccc29f9575c4c758__box-sizing"};var sa="data-wp-hash";function aa(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uy(document)),e.__wpStyleRuntime}function By(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sa}]`))if(n.getAttribute(sa)===t)return!0;return!1}function zu(e,t,n){if(!e.head)return;let r=aa(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(By(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(sa,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Uy(e){let t=aa();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)zu(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hy(e,t){let n=aa();n.styles.set(e,t);for(let r of n.documents.keys())zu(r,e,t)}typeof process>"u",Hy("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Me={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var On=m(I(),1);function Wu({controlled:e,default:t,name:n,state:r="value"}){let{current:o}=On.useRef(e!==void 0),[i,s]=On.useState(()=>t),a=o&&e!==void 0?e:i,c=On.useCallback(l=>{o||s(l)},[]);return[a,c]}var Gt=m(I(),1);var Zo=m(I(),1),ca=Zo.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function Ku(){return Zo.useContext(ca)}var Yu=m(B(),1);function Qo(e){let{children:t,elementsRef:n,labelsRef:r,onMapChange:o}=e,i=F(o),[,s]=Gt.useState(0),a=ye(zy).current,c=ye($y).current,l=Gt.useRef(0),u=Gt.useRef(!0),d=Gt.useRef(null),g=Gt.useRef(null),f=F(()=>{u.current||(u.current=!0,s(y=>y+1))}),p=F((y,_)=>{c.set(y,_),f()}),h=F(y=>{c.delete(y),f()}),b=F(y=>{let _=new Map;return n.current.length=0,r&&(r.current.length=0),y.forEach(S=>{_.set(S.element,{...S.registration.metadata??{},index:S.index}),n.current[S.index]=S.element,r&&(r.current[S.index]=S.registration.label!==void 0?S.registration.label:S.registration.textRef?.current?.textContent??S.element.textContent)}),l.current=n.current.length,_});function R(y){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||y.length<2)return;let _=new MutationObserver(E=>{if(!Yy(E))return;let O=null;for(let k of y)if(k.isConnected){if(O&&qu(O,k)>0){_.disconnect(),f();return}O=k}});g.current=_;let S=new Set;for(let E=1;E<y.length;E+=1){let O=Ky(y[E-1],y[E]);O&&S.add(O)}S.forEach(E=>_.observe(E,{childList:!0}))}let v=F(()=>{let[y,_]=Wy(c),S=b(y),E=d.current,O=!E||E.length!==y.length||y.some((k,C)=>{let L=E[C];return k.index!==L.index||k.element!==L.element||k.registration.index!==L.registration.index||k.registration.metadata!==L.registration.metadata});R(_),d.current=y,u.current=!1,O&&(a.forEach(k=>k(S)),i(S))});j(()=>(!u.current&&d.current&&b(d.current),()=>{n.current=[],r&&(r.current=[])}),[n,r,b]),j(()=>{u.current&&v()}),j(()=>()=>{g.current?.disconnect(),u.current=!0},[]);let w=F(y=>(a.add(y),()=>{a.delete(y)})),x=Gt.useMemo(()=>({register:p,unregister:h,subscribeMapChange:w,nextIndexRef:l}),[p,h,w,l]);return(0,Yu.jsx)(ca.Provider,{value:x,children:t})}function $y(){return new Map}function zy(){return new Set}function Wy(e){let t=new Set,n=[],r=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,c={index:a??-1,element:s,registration:i};a===null?r.push(c):a>=0&&(t.add(a),n.push(c))});let o=0;return r.sort((i,s)=>qu(i.element,s.element)),r.forEach(i=>{for(;t.has(o);)o+=1;i.index=o,n.push(i),o+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,r.map(i=>i.element)]}function Ky(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function Yy(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function qu(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var ti=m(I(),1);var ei=m(I(),1);function mr(){let[,e]=ei.useState({});return ei.useCallback(()=>{e({})},[])}var Gu=0;function qy(e,t="mui"){let n=ti.useRef(void 0),r=mr(),o=e??n.current;return ti.useEffect(()=>{n.current==null&&(Gu+=1,n.current=`${t}-${Gu}`,e==null&&r())},[e,t,r]),o}var Xu=Wr.useId;function gr(e,t){if(Xu!==void 0){let n=Xu();return e??(t?`${t}-${n}`:n)}return qy(e,t)}function $e(e){return gr(e,"base-ui")}function ie(e,t,n,r){let o=!1,i=!1,s=r??ge;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:n,...s}}var Z={};Ue(Z,{cancelOpen:()=>Rv,chipRemovePress:()=>ov,clearPress:()=>rv,closePress:()=>tv,closeWatcher:()=>gv,decrementPress:()=>av,disabled:()=>Cv,drag:()=>vv,escapeKey:()=>mv,focusOut:()=>fv,imperativeAction:()=>kv,incrementPress:()=>sv,initial:()=>Tv,inputBlur:()=>uv,inputChange:()=>cv,inputClear:()=>lv,inputPaste:()=>dv,inputPress:()=>pv,itemPress:()=>ev,keyboard:()=>bv,linkPress:()=>nv,listNavigation:()=>hv,missing:()=>Ev,none:()=>Gy,outsidePress:()=>Qy,pointer:()=>yv,popupClose:()=>_v,scrub:()=>wv,siblingOpen:()=>Sv,swipe:()=>Nv,trackPress:()=>iv,triggerFocus:()=>Zy,triggerHover:()=>Jy,triggerPress:()=>Xy,wheel:()=>xv,windowResize:()=>Pv});var Gy="none",Xy="trigger-press",Jy="trigger-hover",Zy="trigger-focus",Qy="outside-press",ev="item-press",tv="close-press",nv="link-press",rv="clear-press",ov="chip-remove-press",iv="track-press",sv="increment-press",av="decrement-press",cv="input-change",lv="input-clear",uv="input-blur",dv="input-paste",pv="input-press",fv="focus-out",mv="escape-key",gv="close-watcher",hv="list-navigation",bv="keyboard",yv="pointer",vv="drag",xv="wheel",wv="scrub",_v="popup-close",Rv="cancel-open",Sv="sibling-open",Cv="disabled",Ev="missing",Tv="initial",kv="imperative-action",Nv="swipe",Pv="window-resize";var In=m(I(),1);function ni(e={}){let{guess:t,label:n,metadata:r,textRef:o,index:i}=e,{register:s,unregister:a,subscribeMapChange:c,nextIndexRef:l}=Ku(),u=In.useRef(-1),[d,g]=In.useState(i==null&&t?()=>{if(u.current===-1){let b=l.current;l.current+=1,u.current=b}return u.current}:-1),f=i??d,p=In.useRef(null),h=In.useCallback(b=>{let R=p.current;R&&a(R),p.current=b,b&&s(b,{metadata:r??null,index:i??null,label:n,textRef:o})},[i,s,a,r,n,o]);return j(()=>{if(i==null)return c(b=>{let R=p.current?b.get(p.current)?.index:null;R!=null&&g(R)})},[i,c]),{ref:h,index:f}}var br=m(I(),1);function ri(){return typeof window<"u"}function Mn(e){return oi(e)?(e.nodeName||"").toLowerCase():"#document"}function he(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Vt(e){var t;return(t=(oi(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function oi(e){return ri()?e instanceof Node||e instanceof he(e).Node:!1}function re(e){return ri()?e instanceof Element||e instanceof he(e).Element:!1}function we(e){return ri()?e instanceof HTMLElement||e instanceof he(e).HTMLElement:!1}function Xt(e){return!ri()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof he(e).ShadowRoot}function qr(e){let{overflow:t,overflowX:n,overflowY:r,display:o}=De(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&o!=="inline"&&o!=="contents"}function Ju(e){return/^(table|td|th)$/.test(Mn(e))}function Gr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Av=/transform|translate|scale|rotate|perspective|filter/,Ov=/paint|layout|strict|content/,Ln=e=>!!e&&e!=="none",la;function ii(e){let t=re(e)?De(e):e;return Ln(t.transform)||Ln(t.translate)||Ln(t.scale)||Ln(t.rotate)||Ln(t.perspective)||!si()&&(Ln(t.backdropFilter)||Ln(t.filter))||Av.test(t.willChange||"")||Ov.test(t.contain||"")}function Zu(e){let t=lt(e);for(;we(t)&&!yt(t);){if(ii(t))return t;if(Gr(t))return null;t=lt(t)}return null}function si(){return la==null&&(la=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),la}function yt(e){return/^(html|body|#document)$/.test(Mn(e))}function De(e){return he(e).getComputedStyle(e)}function Xr(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function lt(e){if(Mn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Xt(e)&&e.host||Vt(e);return Xt(t)?t.host:t}function Qu(e){let t=lt(e);return yt(t)?(e.ownerDocument||e).body:we(t)&&qr(t)?t:Qu(t)}function mn(e,t,n){var r;t===void 0&&(t=[]),n===void 0&&(n=!0);let o=Qu(e),i=o===((r=e.ownerDocument)==null?void 0:r.body),s=he(o);if(i){let a=ai(s);return t.concat(s,s.visualViewport||[],qr(o)?o:[],a&&n?mn(a):[])}else return t.concat(o,mn(o,[],n))}function ai(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var ci=m(I(),1),ua=ci.createContext(void 0);function hr(e=!1){let t=ci.useContext(ua);if(t===void 0&&!e)throw new Error(ke(16));return t}var ed=m(I(),1);function td(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:o=0,isNativeButton:i}=e,s=r&&t!==!1,a=r&&t===!1;return{props:ed.useMemo(()=>{let l={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return r||(l.tabIndex=o,!i&&n&&(l.tabIndex=t?o:-1)),(i&&(t||s)||!i&&n)&&(l["aria-disabled"]=n),i&&(!t||a)&&(l.disabled=n),l},[r,n,t,s,a,i,o])}}function Ce(e){return e?.ownerDocument||document}function li(e,t,{detail:n=0,pointerType:r=""}={}){e.dispatchEvent(new(he(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:r,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function Jr(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:r=0,native:o=!0,composite:i}=e,s=br.useRef(null),a=hr(!0),c=i??a!==void 0,{props:l}=td({focusableWhenDisabled:n,disabled:t,composite:c,tabIndex:r,isNativeButton:o}),u=br.useCallback(()=>{let f=s.current;da(f)&&c&&t&&l.disabled===void 0&&f.disabled&&(f.disabled=!1)},[t,l.disabled,c]);j(u,[u]);let d=br.useCallback((f={})=>{let{onClick:p,onMouseDown:h,onKeyUp:b,onKeyDown:R,onPointerDown:v,...w}=f;return ve({onClick(x){if(t){x.preventDefault();return}p?.(x)},onMouseDown(x){t||h?.(x)},onKeyDown(x){if(t||(zr(x),R?.(x),x.baseUIHandlerPrevented))return;let y=x.target===x.currentTarget,_=x.currentTarget,S=da(_),E=!o&&Iv(_),O=y&&(o?S:!E),k=x.key==="Enter",C=x.key===" ",L=_.getAttribute("role"),M=L?.startsWith("menuitem")||L==="option"||L==="gridcell";if(y&&c&&C){if(x.defaultPrevented&&M)return;x.preventDefault(),(!o||S)&&(x.preventBaseUIHandler(),li(_,x));return}if(!O||o||!C&&!k){y&&E&&C&&x.preventDefault();return}x.defaultPrevented||(x.preventDefault(),k&&(x.preventBaseUIHandler(),li(_,x)))},onKeyUp(x){if(!t){if(zr(x),b?.(x),x.target===x.currentTarget&&o&&c&&da(x.currentTarget)&&x.key===" "){x.preventDefault();return}x.baseUIHandlerPrevented||x.target===x.currentTarget&&!o&&!c&&!x.defaultPrevented&&x.key===" "&&(x.preventBaseUIHandler(),li(x.currentTarget,x))}},onPointerDown(x){if(t){x.preventDefault();return}v?.(x)}},o?{type:"button"}:{role:"button"},l,w)},[t,l,c,o]),g=F(f=>{s.current=f,u()});return{getButtonProps:d,buttonRef:g}}function da(e){return we(e)&&e.tagName==="BUTTON"}function Iv(e){return we(e)&&e.tagName==="A"&&!!e.href}function fe(e,t,n,r){return e.addEventListener(t,n,r),()=>{e.removeEventListener(t,n,r)}}function Qe(e){let t=ye(Lv,e).current;return t.next=e,j(t.effect),t}function Lv(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Tt={};Ue(Tt,{engine:()=>ha,env:()=>ya,mediaQuery:()=>va,os:()=>ma,screenReader:()=>ba});var ma={};Ue(ma,{android:()=>od,apple:()=>fa,ios:()=>pa,linux:()=>jv,mac:()=>id,windows:()=>Vv});function Mv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:Dv,platform:Fv,maxTouchPoints:nd}=Mv(),Dn=Dv.toLowerCase(),Fn=Fv.toLowerCase();var pa=/^i(os$|p)/.test(Fn)||Fn==="macintel"&&nd>1,rd="android",od=Fn===rd||Dn.includes(rd),id=!pa&&Fn.startsWith("mac"),Vv=Fn.startsWith("win"),jv=!od&&/^(linux|chrome os)/.test(Fn),fa=id||pa;var ha={};Ue(ha,{blink:()=>Uv,gecko:()=>Bv,webkit:()=>ga});var ga=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Bv=!ga&&Dn.includes("firefox"),Uv=!ga&&Dn.includes("chrom");var ba={};Ue(ba,{voiceOver:()=>Hv});var Hv=fa;var ya={};Ue(ya,{jsdom:()=>$v});var $v=/jsdom|happydom/.test(Dn);var va={};Ue(va,{iOS:()=>zv});var zv="@supports (-webkit-touch-callout: none)";var Ge=m(I(),1);function sd(e){return"nativeEvent"in e}function ad(e){return e.pointerType===""&&e.isTrusted?!0:Tt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Jt(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function cd(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function yr(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Xt(n)){let r=t;for(;r;){if(e===r)return!0;r=r.parentNode||r.host}}return!1}function Zt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Xt(n)?n.host:null)}return null}function Ee(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var xa="data-base-ui-focusable";var wa="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var ld="data-open",ud="data-closed";var dd="data-anchor-hidden";var di={};Ue(di,{popupOpen:()=>ui,pressed:()=>_a});var ui="data-popup-open",_a="data-pressed";var Kv={[ui]:""},rC={[ui]:"",[_a]:""},Yv={[ld]:""},qv={[ud]:""},Gv={[dd]:""},pd={open(e){return e?Kv:null}};var Zr={open(e){return e?Yv:qv},anchorHidden(e){return e?Gv:null}},fd={...Zr,...fr};var sC=di.popupOpen,Qr="data-trigger-disabled";function gn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Qr);for(let[,r]of t.entries())if(de(r,n))return!r.hasAttribute(Qr);return!1}function pi(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function md(e){return e.matches("html,body")}function gd(e){return we(e)&&e.matches(wa)}function Sa(e){return Zt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${wa}`)!=null}function hd(e){if(!e||Tt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Xv(e,t){return t!=null&&!Jt(t)?0:typeof e=="function"?e():e}function kt(e,t,n){let r=Xv(e,n);return typeof r=="number"?r:r?.[t]}function Ca(e){return typeof e=="function"?e():e}function fi(e,t){return t||e==="click"||e==="mousedown"}function bd(e){return e?.includes("mouse")&&e!=="mousedown"}var yd=m(B(),1),vd=Ge.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ht,currentIdRef:{current:null},currentContextRef:{current:null}});function Jv(e,t){e.current=t.current}function Ea(e){let{children:t,delay:n,timeoutMs:r=0}=e,o=Ge.useRef(n),i=Ge.useRef(n),s=Ge.useRef(null),a=Ge.useRef(null),c=He();return j(()=>{if(i.current=n,!s.current){o.current=n;return}o.current={open:kt(o.current,"open"),close:kt(n,"close")}},[n,s,o,i]),(0,yd.jsx)(vd.Provider,{value:Ge.useMemo(()=>({hasProvider:!0,delayRef:o,initialDelayRef:i,currentIdRef:s,timeoutMs:r,currentContextRef:a,timeout:c}),[r,c]),children:t})}function Ta(e,t={open:!1}){let{open:n}=t,r=e.useState("floatingId"),o=Ge.useContext(vd),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:c,currentContextRef:l,hasProvider:u,timeout:d}=o,[g,f]=Ge.useState(!1),p=Ge.useRef(n);return j(()=>{p.current=n},[n]),j(()=>{function h(){l.current?.setIsInstantPhase(!1),i.current=null,l.current=null,s.current=c.current,d.clear()}if(i.current&&!n&&i.current===r){if(f(!1),a){let b=r;return d.start(a,()=>{e.select("open")||i.current&&i.current!==b||h()}),()=>{(p.current||i.current!==b)&&d.clear()}}h()}},[n,r,i,s,a,c,l,d,e]),j(()=>{if(!n)return;let h=l.current,b=i.current;d.clear(),l.current={onOpenChange:e.setOpen,setIsInstantPhase:f},i.current=r,s.current={open:0,close:kt(c.current,"close")},b!==null&&b!==r?(f(!0),h?.setIsInstantPhase(!0),h?.onOpenChange(!1,ie(Z.none))):(f(!1),h?.setIsInstantPhase(!1))},[n,r,e,i,s,c,l,d]),j(()=>()=>{if(i.current===r){if(l.current=null,!p.current)return;i.current=null,Jv(s,c),d.clear()}},[l,i,s,r,c,d]),Ge.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:g}),[i,u,s,g])}function Nt(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var hn=Math.min,Pt=Math.max,bn=Math.round,to=Math.floor,jt=e=>({x:e,y:e}),Zv={left:"right",right:"left",bottom:"top",top:"bottom"};function gi(e,t,n){return Pt(e,hn(t,n))}function Bt(e,t){return typeof e=="function"?e(t):e}function Fe(e){return e.split("-")[0]}function ut(e){return e.split("-")[1]}function hi(e){return e==="x"?"y":"x"}function no(e){return e==="y"?"height":"width"}function et(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ro(e){return hi(et(e))}function _d(e,t,n){n===void 0&&(n=!1);let r=ut(e),o=ro(e),i=no(o),s=o==="x"?r===(n?"end":"start")?"right":"left":r==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=eo(s)),[s,eo(s)]}function Rd(e){let t=eo(e);return[mi(e),t,mi(t)]}function mi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var xd=["left","right"],wd=["right","left"],Qv=["top","bottom"],ex=["bottom","top"];function tx(e,t,n){switch(e){case"top":case"bottom":return n?t?wd:xd:t?xd:wd;case"left":case"right":return t?Qv:ex;default:return[]}}function Sd(e,t,n,r){let o=ut(e),i=tx(Fe(e),n==="start",r);return o&&(i=i.map(s=>s+"-"+o),t&&(i=i.concat(i.map(mi)))),i}function eo(e){let t=Fe(e);return Zv[t]+e.slice(t.length)}function nx(e){var t,n,r,o;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(r=e.bottom)!=null?r:0,left:(o=e.left)!=null?o:0}}function bi(e){return typeof e!="number"?nx(e):{top:e,right:e,bottom:e,left:e}}function Vn(e){let{x:t,y:n,width:r,height:o}=e;return{width:r,height:o,top:n,left:t,right:t+r,bottom:n+o,x:t,y:n}}function oo(e,t){return t<0||t>=e.length}function ka(e,t){return jn(e.current,{disabledIndices:t})}function Na(e,t){return jn(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function jn(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:r,amount:o=1}={}){let i=t;do i+=n?-o:o;while(i>=0&&i<=e.length-1&&Bn(e,i,r));return i}function Bn(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let o=e[t];return o?!ox(o)||o.matches(":disabled")?!0:!n&&(o.hasAttribute("disabled")||o.getAttribute("aria-disabled")==="true"):!1}function rx(e){return e.visibility==="hidden"||e.visibility==="collapse"}function ox(e,t=e?De(e):null){return!e||!e.isConnected||!t||rx(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}function Qt(e,t,n=!0){return e.filter(o=>o.parentId===t).flatMap(o=>[...!n||o.context?.open?[o]:[],...Qt(e,o.id,n)])}function vr(e){return`data-base-ui-${e}`}var Xe=m(I(),1),Td=m(dn(),1);var Cd={style:{transition:"none"}};var ix="data-base-ui-swipe-ignore",sx="data-swipe-ignore",TC=`[${ix}]`,kC=`[${sx}]`;var Ed={fallbackAxisSide:"end"};var kd=m(B(),1),ax=Xe.createContext(null),cx=()=>Xe.useContext(ax),lx=vr("portal");function Nd(e={}){let{ref:t,container:n,componentProps:r=ge,elementProps:o}=e,i=gr(),a=cx()?.portalNode,[c,l]=Xe.useState(null),[u,d]=Xe.useState(null),g=F(b=>{b!==null&&d(b)}),f=Xe.useRef(null);j(()=>{if(n===null){f.current&&(f.current=null,d(null),l(null));return}let b=(n&&(oi(n)?n:n.current))??a??document.body;if(b==null){f.current&&(f.current=null,d(null),l(null));return}f.current!==b&&(f.current=b,d(null),l(b))},[n,a]);let p=se("div",r,{ref:[t,g],props:[{id:i,[lx]:""},o]}),h=c&&p?Td.createPortal(p,c):null;return{node:u,nodeId:Xe.isValidElement(p)?p.props.id:void 0,subtree:h}}var Un=m(I(),1);function Pd(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(r=>r(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var ux=m(B(),1),dx=Un.createContext(null),px=Un.createContext(null),yi=()=>Un.useContext(dx)?.id||null,yn=e=>{let t=Un.useContext(px);return e??t};var tt=m(I(),1);function fx(e,t){let n=null,r=null,o=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",c=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",l=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,d=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),r==null&&t.y&&a&&(r=i.y-t.y),d-=n||0,g-=r||0,(!o||c)&&(d=s&&t.x!=null?t.x:d,g=a&&t.y!=null?t.y:g),o=!0,{width:l,height:u,x:d,y:g,top:g,right:d+l,bottom:g+u,left:d}}}}function Ad(e){return e!=null&&e.clientX!=null}function Pa(e,t={}){let{enabled:n=!0,axis:r="both"}=t,o=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,c=tt.useRef(!1),l=tt.useRef(null),[u,d]=tt.useState(),[g,f]=tt.useState([]),p=F(w=>{e.set("positionReference",w)}),h=F((w,x,y)=>{c.current||a.current.openEvent&&!Ad(a.current.openEvent)||e.set("positionReference",fx(y??s,{x:w,y:x,axis:r,dataRef:a,pointerType:u}))}),b=F(w=>{o?l.current||(h(w.clientX,w.clientY,w.currentTarget),f([])):h(w.clientX,w.clientY,w.currentTarget)}),R=Jt(u)?i:o;tt.useEffect(()=>{if(!n){p(s);return}if(!R)return;function w(){l.current?.(),l.current=null}let x=he(i);function y(_){let S=Ee(_);de(i,S)?w():h(_.clientX,_.clientY)}return!a.current.openEvent||Ad(a.current.openEvent)?l.current=fe(x,"mousemove",y):p(s),w},[R,n,i,a,s,e,h,p,g]),tt.useEffect(()=>()=>{e.set("positionReference",null)},[e]),tt.useEffect(()=>{n&&!i&&(c.current=!1)},[n,i]),tt.useEffect(()=>{!n&&o&&(c.current=!0)},[n,o]);let v=tt.useMemo(()=>{function w(x){d(x.pointerType)}return{onPointerDown:w,onPointerEnter:w,onMouseMove:b,onMouseEnter:b}},[b]);return tt.useMemo(()=>n?{reference:v,trigger:v}:{},[n,v])}var ze=m(I(),1);function mx(){return!1}function gx(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Aa(e,t={}){let{enabled:n=!0,escapeKey:r=!0,outsidePress:o=!0,outsidePressEvent:i="sloppy",referencePress:s=mx,bubbles:a,externalTree:c}=t,l=e.useState("open"),u=e.useState("floatingElement"),{dataRef:d,events:g}=e.context,f=yn(c),p=F(typeof o=="function"?o:()=>!1),h=typeof o=="function"?p:o,b=h!==!1,R=F(()=>i),{escapeKey:v,outsidePress:w}=gx(a),x=ze.useRef(!1),y=ze.useRef(!1),_=ze.useRef(!1),S=ze.useRef(!1),E=ze.useRef(!1),O=ze.useRef(""),k=ze.useRef(null),C=He(),L=He(),M=He(),U=F(()=>{L.clear(),d.current.insideReactTree=!1}),T=F(N=>{let V=d.current.floatingContext?.nodeId;return(f?Qt(f.nodesRef.current,V):[]).some(H=>H.context?.open&&!H.context.dataRef.current[N])}),A=F(N=>pi(N,e.select("floatingElement"))||pi(N,e.select("domReferenceElement"))),q=F(N=>{s()&&e.setOpen(!1,ie(Z.triggerPress,N.nativeEvent))}),P=F(N=>{if(!l||!n||!r||N.key!=="Escape")return;let V=sd(N)?N.nativeEvent:N;if(E.current||V.isComposing||!v&&T("__escapeKeyBubbles"))return;let $=ie(Z.escapeKey,V);e.setOpen(!1,$),$.isCanceled||N.preventDefault(),!v&&!$.isPropagationAllowed&&N.stopPropagation()}),D=F(()=>{d.current.insideReactTree=!0,L.start(0,U)}),W=F(N=>{if(!l||!n||N.button!==0)return;let V=Ee(N.nativeEvent);de(e.select("floatingElement"),V)&&(x.current||(x.current=!0,y.current=!1))}),z=F(N=>{!l||!n||(N.defaultPrevented||N.nativeEvent.defaultPrevented)&&x.current&&(y.current=!0)});ze.useEffect(()=>{function N(V){V.open||(S.current=!1)}return g.on("openchange",N),()=>{g.off("openchange",N)}},[g]),ze.useEffect(()=>U,[U]),ze.useEffect(()=>{if(!l||!n)return l||(S.current=!1,E.current=!1,O.current="",k.current=null),U;d.current.__escapeKeyBubbles=v,d.current.__outsidePressBubbles=w;let N=new ht,V=Ce(u);function $(){M.clear(),E.current=!0}function H(){E.current=!0,M.start(Tt.engine.webkit?5:0,()=>{E.current=!1})}function G(){_.current=!0,N.start(0,()=>{_.current=!1})}function ne(){x.current=!1,y.current=!1}function le(){let X=O.current,Q=X==="pen"||!X?"mouse":X,je=R(),Be=typeof je=="function"?je():je;return typeof Be=="string"?Be:Be[Q]}function be(X){let Q=le();return Q==="intentional"&&X.type!=="click"||Q==="sloppy"&&X.type==="click"}function oe(X){let Q=d.current.floatingContext?.nodeId,je=f&&Qt(f.nodesRef.current,Q).some(Be=>pi(X,Be.context?.elements.floating));return A(X)||je}function me(X){if(be(X)){X.type!=="click"&&!A(X)&&(N.clear(),_.current=!1),U();return}if(d.current.insideReactTree){U();return}let Q=Ee(X),je=`[${vr("inert")}]`,Be=re(Q)?Q.getRootNode():null,ft=Array.from((Xt(Be)?Be:Ce(e.select("floatingElement"))).querySelectorAll(je)),Nn=e.context.triggerElements;if(Q&&(Nn.hasElement(Q)||Nn.hasMatchingElement(at=>de(at,Q))))return;let Dt=re(Q)?Q:null;for(;Dt&&!yt(Dt);){let at=lt(Dt);if(yt(at)||!re(at))break;Dt=at}if(!(ft.length&&re(Q)&&!md(Q)&&!de(Q,e.select("floatingElement"))&&ft.every(at=>!de(Dt,at)))){if(we(Q)&&!("touches"in X)){let at=yt(Q),mt=De(Q),jr=/auto|scroll/,Bo=at||jr.test(mt.overflowX),Uo=at||jr.test(mt.overflowY),sr=Bo&&Q.clientWidth>0&&Q.scrollWidth>Q.clientWidth,Ho=Uo&&Q.clientHeight>0&&Q.scrollHeight>Q.clientHeight,ar=mt.direction==="rtl",Pn=Ho&&(ar?X.offsetX<=Q.offsetWidth-Q.clientWidth:X.offsetX>Q.clientWidth),$o=sr&&X.offsetY>Q.clientHeight;if(Pn||$o)return}if(!oe(X)){if(le()==="intentional"){if(X.detail!==0&&!ad(X)&&!S.current)return;if(_.current){N.clear(),_.current=!1;return}}typeof h=="function"&&!h(X)||T("__outsidePressBubbles")||(e.setOpen(!1,ie(Z.outsidePress,X)),U())}}}function Se(X){le()!=="sloppy"||X.pointerType==="touch"||!e.select("open")||!n||A(X)||me(X)}function it(X){if(le()!=="sloppy"||!e.select("open")||!n||A(X))return;let Q=X.touches[0];Q&&(k.current={startTime:Date.now(),startX:Q.clientX,startY:Q.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},C.start(1e3,()=>{k.current&&(k.current.dismissOnTouchEnd=!1,k.current.dismissOnMouseDown=!1)}))}function Oe(X,Q){let je=Ee(X);if(!je)return;let Be=fe(je,X.type,()=>{Q(X),Be()})}function Mt(X){O.current="touch",Oe(X,it)}function sn(X){C.clear(),X.type==="pointerdown"&&(X.button===0&&(S.current=!0),O.current=X.pointerType),!(X.type==="mousedown"&&k.current&&!k.current.dismissOnMouseDown)&&Oe(X,Q=>{Q.type==="pointerdown"?Se(Q):me(Q)})}function st(X){if(X.type==="pointercancel"&&(S.current=!1),!x.current)return;let Q=y.current;if(ne(),le()==="intentional"){if(X.type==="pointercancel"){Q&&G();return}if(!oe(X)){if(Q){G();return}typeof h=="function"&&!h(X)||(N.clear(),_.current=!0,U())}}}function Do(X){if(le()!=="sloppy"||!k.current||A(X))return;let Q=X.touches[0];if(!Q)return;let je=Math.abs(Q.clientX-k.current.startX),Be=Math.abs(Q.clientY-k.current.startY),ft=Math.sqrt(je*je+Be*Be);ft>5&&(k.current.dismissOnTouchEnd=!0),ft>10&&(me(X),C.clear(),k.current=null)}function Fo(X){Oe(X,Do)}function Vo(X){le()!=="sloppy"||!k.current||A(X)||(k.current.dismissOnTouchEnd&&me(X),C.clear(),k.current=null)}function jo(X){Oe(X,Vo)}let Vr=Nt(r&&Nt(fe(V,"keydown",P),fe(V,"compositionstart",$),fe(V,"compositionend",H)),b&&Nt(fe(V,"click",sn,!0),fe(V,"pointerdown",sn,!0),fe(V,"pointerup",st,!0),fe(V,"pointercancel",st,!0),fe(V,"mousedown",sn,!0),fe(V,"mouseup",st,!0),fe(V,"touchstart",Mt,{capture:!0,passive:!0}),fe(V,"touchmove",Fo,{capture:!0,passive:!0}),fe(V,"touchend",jo,{capture:!0,passive:!0})));return()=>{Vr(),N.clear(),ne(),_.current=!1}},[d,u,r,b,h,l,n,v,w,P,U,R,T,A,f,e,C,M]);let Y=ze.useMemo(()=>({onKeyDown:P,onPointerDown:q,onClick:q}),[P,q]),te=ze.useMemo(()=>({onKeyDown:P,onPointerDown:z,onMouseDown:z,onClickCapture:D,onMouseDownCapture(N){D(),W(N)},onPointerDownCapture(N){D(),W(N)},onMouseUpCapture:D,onTouchEndCapture:D,onTouchMoveCapture:D}),[P,D,W,z]);return ze.useMemo(()=>n?{reference:Y,floating:te,trigger:Y}:{},[n,Y,te])}var vi=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,r=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=r}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let r;if(t){for(let o=this.attachedStores.length-1;o>=0&&!r;o-=1)r=this.attachedStores[o].context.triggerElements.getById(t);r??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!r&&this.throwOnMissingTrigger)throw new Error(ke(99,this.componentName,t,this.componentName));n.setOpen(!0,ie(Z.imperativeAction,void 0,r))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ie(Z.imperativeAction))}};var Ia=m(I(),1),Md=m(dn(),1);function Od(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:r,floatingId:o,nested:i,onOpenChange:s}=e,a=t.useState("open"),c=t.useState("activeTriggerElement"),l=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",o),j(()=>{let d={open:a,floatingId:o,referenceElement:c,floatingElement:l};re(c)&&(d.domReferenceElement=c),r.state.positionReference===r.state.referenceElement&&(d.positionReference=c),r.update(d)},[a,o,c,l,r]),r.context.onOpenChange=u,r.context.nested=i,r}var Oa=m(I(),1);function Id(e){let{open:t,ref:n,preventUnmountOnClose:r,setPreventUnmountOnClose:o,onUnmount:i,animateInitialOpen:s}=e,a=F(o),{mounted:c,setMounted:l,transitionStatus:u}=fn(t,!1,!1,s),d=t?!1:r;j(()=>{t&&a(!1)},[t,a]);let g=Oa.useRef(c),f=Oa.useRef(!1),p=mr(),h=()=>{g.current=!1,l(!1),i()};j(()=>{g.current=c,f.current&&(f.current=!1,!t&&c&&h())});let b=F(()=>{if(g.current){if(t){f.current=!0,p();return}h()}});return pn({enabled:c&&!t&&!d,open:t,ref:n,onComplete(){t||b()}}),{mounted:c,transitionStatus:u,preventUnmountingOnClose:d,forceUnmount:b}}var Dd={tabIndex:-1,[xa]:""};function Fd(e,t=!1){let n=gr(),r=yi()!=null,o=ye(()=>e(n,r)).current;return Od({popupStore:o,treatPopupAsFloatingElement:t,floatingRootContext:o.state.floatingRootContext,floatingId:n,nested:r,onOpenChange:o.setOpen}),o}function Vd({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function Ld(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function hx(e,t){let n=Ia.useRef(null);return F(r=>{let o=n.current;if(o!==null){if(o.element===r&&o.store===t&&o.id===e)return;n.current=null;let i=o.store;i.context.triggerElements.getById(o.id)===o.element&&(i.context.triggerElements.delete(o.id),Ld(i))}r!==null&&e!==void 0&&(n.current={store:t,id:e,element:r},t.context.triggerElements.add(e,r),Ld(t))})}function bx(e,t,n,r=!1){let o=e.preventUnmountingOnClose;t?o=!1:r&&(o=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:o,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function yx(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function jd(e,t,n,r={}){let o=n.reason,i=o===Z.triggerHover,s=t&&o===Z.triggerFocus,a=!t&&(o===Z.triggerPress||o===Z.escapeKey),c=yx(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;r.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let u=bx(e.state,t,n.trigger,c()),d={...r.extraState,...u};s?d.instantType="focus":a?d.instantType="dismiss":i&&(d.instantType=void 0),e.update(d)};i?Md.flushSync(l):l()}function Bd(e,t,n,r){let o=n.useState("isMountedByTrigger",e),i=hx(e,n),s=F(c=>{let l=n.select("open"),u=n.select("activeTriggerId");if(u===e){let d={activeTriggerElement:c,...l?r:null};n.update(d);return}if(u==null&&l&&!n.state.openedWithoutTrigger){let d={activeTriggerId:e??null,activeTriggerElement:c,...r};n.update(d)}}),a=F(c=>{i(c),c&&s(c)});return j(()=>(a(t.current),()=>a(null)),[a,t,n,e]),j(()=>{if(o){let c={activeTriggerElement:t.current,...r};n.update(c)}},[o,n,t,...Object.values(r)]),{registerTrigger:a,isMountedByThisTrigger:o}}function Ud(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,r=Ia.useRef(null),o=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");j(()=>{if(!o){r.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let c=e.context.triggerElements.size,l={};e.state.triggerCount!==c&&(l.triggerCount=c);let u=e.select("activeTriggerId"),d=null;if(u){let g=e.context.triggerElements.getById(u);if(g)r.current=u,g!==e.state.activeTriggerElement&&(l.activeTriggerElement=g);else{for(let[f,p]of e.context.triggerElements.entries())if(p===e.state.activeTriggerElement){l.activeTriggerId=f,l.activeTriggerElement=p,r.current=f;break}l.activeTriggerId===void 0&&(r.current===u?d=u:r.current=null)}}else r.current=null;if(!d&&!u&&!e.state.openedWithoutTrigger&&c===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[f,p]=g.value;l.activeTriggerId=f,l.activeTriggerElement=p,r.current=f}}(l.triggerCount!==void 0||l.activeTriggerId!==void 0||l.activeTriggerElement!==void 0)&&e.update(l),d&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===d&&!e.context.triggerElements.getById(d)){let g=ie(Z.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[o,e,i,s,a,n])}function Hd(e,t,n,r){let{mounted:o,transitionStatus:i,forceUnmount:s}=Id({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:r,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ye(()=>(t.set("mounted",o),null)),t.useSyncedValues({mounted:o,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function $d(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:ge,inactiveTriggerProps:ge,popupProps:ge})},[e])}var io=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var tp=m(I(),1),Va=m(so(),1),np=m(Xd(),1);var Jd=m(I(),1);var Ma=[],Da;function Zd(){return Da}function Qd(e){Ma.push(e)}function Fa(e){let t=(n,r)=>{let o=ye(Dx).current,i;try{Da=o;for(let s of Ma)s.before(o);i=e(n,r);for(let s of Ma)s.after(o);o.didInitialize=!0}finally{Da=void 0}return i};return t.displayName=e.displayName||e.name,t}function ep(e){return Jd.forwardRef(Fa(e))}function Dx(){return{didInitialize:!1}}var Fx=ln(19),Vx=Fx?Bx:Ux;function wi(e,t,n,r,o){return Vx(e,t,n,r,o)}function jx(e,t,n,r,o){let i=tp.useCallback(()=>t(e.getSnapshot(),n,r,o),[e,t,n,r,o]);return(0,Va.useSyncExternalStore)(e.subscribe,i,i)}Qd({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let r=e.syncHooks[n],o=r.selector(r.store.state,r.a1,r.a2,r.a3);Object.is(r.value,o)||(t=!0,r.value=o)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let o of e.syncHooks)n.add(o.store);let r=[];for(let o of n)r.push(o.subscribe(t));return()=>{for(let o of r)o()}}),(0,Va.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function Bx(e,t,n,r,o){let i=Zd();if(!i)return jx(e,t,n,r,o);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,r)||!Object.is(a.a3,o))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=r,a.a3=o,a.value=t(e.getSnapshot(),n,r,o))):(a={store:e,selector:t,a1:n,a2:r,a3:o,value:t(e.getSnapshot(),n,r,o)},i.syncHooks.push(a)),a.value}function Ux(e,t,n,r,o){return(0,np.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,r,o))}var _i=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let r of this.listeners){if(n!==this.updateTick)return;r(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,r,o){return wi(this,t,n,r,o)}};var Hn=m(I(),1);var vn=class extends _i{constructor(t,n={},r){super(t),this.context=n,this.selectors=r}useSyncedValue(t,n){Hn.useDebugValue(t);let r=this;j(()=>{r.state[t]!==n&&r.set(t,n)},[r,t,n])}useSyncedValueWithCleanup(t,n){let r=this;j(()=>(r.state[t]!==n&&r.set(t,n),()=>{r.set(t,void 0)}),[r,t,n])}useSyncedValues(t){let n=this,r=Object.values(t);j(()=>{n.update(t)},[n,...r])}useControlledProp(t,n){Hn.useDebugValue(t);let r=this,o=n!==void 0;j(()=>{o&&!Object.is(r.state[t],n)&&r.setState({...r.state,[t]:n})},[r,t,n,o])}select(t,n,r,o){let i=this.selectors[t];return i(this.state,n,r,o)}useState(t,n,r,o){return Hn.useDebugValue(t),wi(this,this.selectors[t],n,r,o)}useContextCallback(t,n){Hn.useDebugValue(t);let r=F(n??ue);this.context[t]=r}useStateSetter(t){let n=Hn.useRef(void 0);return n.current===void 0&&(n.current=r=>{this.set(t,r)}),n.current}observe(t,n){let r;typeof t=="function"?r=t:r=this.selectors[t];let o=r(this.state);return n(o,o,this),this.subscribe(i=>{let s=r(i);if(!Object.is(o,s)){let a=o;o=s,n(s,a,this)}})}};var Hx={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ri=class extends vn{constructor(t){let{syncOnly:n,nested:r,onOpenChange:o,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:o,dataRef:{current:{}},events:Pd(),nested:r,triggerElements:i},Hx),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&cd(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let r={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",r)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function op(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ri({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:ge,inactiveTriggerProps:ge,popupProps:ge}}var ao=e=>e.triggerIdProp??e.activeTriggerId,Si=e=>e.openProp??e.open,rp=e=>(e.popupElement?.id??e.floatingId)||void 0;function ip(e,t){return t!==void 0&&Si(e)&&ao(e)===t}function $x(e,t){return ip(e,t)?!0:t!==void 0&&Si(e)&&ao(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var sp={open:Si,mounted:e=>e.mounted,transitionStatus:e=>Si(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ao,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:rp,isTriggerActive:(e,t)=>t!==void 0&&ao(e)===t,isOpenedByTrigger:(e,t)=>ip(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ao(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>$x(e,t)?rp(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var ja=m(I(),1),ap=m(so(),1);function cp(e){let t=ja.useCallback(r=>e===void 0?ue:e.subscribeStore(r),[e]),n=ja.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,ap.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Ut=m(I(),1);var Ba=Tt.os.mac&&Tt.engine.webkit;function Ua(e,t={}){let{enabled:n=!0,delay:r}=t,{events:o,dataRef:i}=e.context,s=Ut.useRef(!1),a=Ut.useRef(null),c=Ut.useRef(!0),l=He();Ut.useEffect(()=>{let d=e.select("domReferenceElement");if(!n)return;let g=he(d);function f(){let b=e.select("domReferenceElement");!e.select("open")&&we(b)&&b===yr(Ce(b))&&(s.current=!0,a.current=b)}function p(){c.current=!0}function h(){c.current=!1}return Nt(fe(g,"blur",f),Ba&&fe(g,"keydown",p,!0),Ba&&fe(g,"pointerdown",h,!0))},[e,n]),Ut.useEffect(()=>{if(!n)return;function d(g){if(g.reason===Z.triggerPress||g.reason===Z.escapeKey){let f=e.select("domReferenceElement");re(f)&&(a.current=f,s.current=!0)}}return o.on("openchange",d),()=>{o.off("openchange",d)}},[o,n,e]);let u=Ut.useMemo(()=>{function d(){s.current=!1,a.current=null}return{onMouseLeave(){d()},onFocus(g){let f=g.currentTarget;if(s.current){if(a.current===f)return;d()}let p=Ee(g.nativeEvent);if(re(p)){if(Ba&&!g.relatedTarget){if(!c.current&&!gd(p))return}else if(!hd(p))return}let h=gn(g.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:R}=g;if(e.select("open")&&h||!r){e.setOpen(!0,ie(Z.triggerFocus,b,R));return}l.start(r,()=>{s.current||e.setOpen(!0,ie(Z.triggerFocus,b,R))})},onBlur(g){d();let f=g.relatedTarget,p=g.nativeEvent,h=re(f)&&f.hasAttribute(vr("focus-guard"))&&f.getAttribute("data-type")==="outside";l.start(0,()=>{let b=e.select("domReferenceElement"),R=yr(Ce(b));!f&&R===b||de(i.current.floatingContext?.refs.floating.current,R)||de(b,R)||h||gn(f??R,e.context.triggerElements)||e.setOpen(!1,ie(Z.triggerFocus,p))})}}},[i,r,e,l]);return Ut.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var $a=m(I(),1);var Ha=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ht;restTimeout=new ht;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Ci=new WeakMap;function wr(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Ci.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Ci.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function Ei(e,t){let{scopeElement:n,referenceElement:r,floatingElement:o}=t,i=Ci.get(n);i&&i!==e&&wr(i),wr(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=r,e.pointerEventsFloatingElement=o,Ci.set(n,e),n.style.pointerEvents="none",r.style.pointerEvents="auto",o.style.pointerEvents="auto"}function _r(e){let t=e.context.dataRef.current,n=ye(()=>t.hoverInteractionState??Ha.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),lr(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function za(e,t={}){let{enabled:n=!0,closeDelay:r=0,nodeId:o}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:c}=e.context,l=yn(),u=yi(),d=_r(e),g=He(),f=F(()=>fi(c.current.openEvent?.type,d.interactedInside)),p=F(()=>bd(c.current.openEvent?.type)),h=F(()=>{wr(d)});j(()=>{i||(d.pointerType=void 0,d.restTimeoutPending=!1,d.interactedInside=!1,h())},[i,d,h]),$a.useEffect(()=>h,[h]),j(()=>{if(n&&i&&d.handleCloseOptions?.blockPointerEvents&&p()&&re(a)&&s){let b=a,R=s,v=Ce(s),w=l?.nodesRef.current.find(S=>S.id===u)?.context?.elements.floating;w&&(w.style.pointerEvents="");let x=d.pointerEventsScopeElement!==R?d.pointerEventsScopeElement:null,y=w!==R?w:null,_=d.handleCloseOptions?.getScope?.()??x??y??Zt(b,"[data-rootownerid]")??v.body;return Ei(d,{scopeElement:_,referenceElement:b,floatingElement:R}),()=>{h()}}},[n,i,a,s,d,p,l,u,h]),$a.useEffect(()=>{if(!n)return;function b(){return!!(l&&u&&Qt(l.nodesRef.current,u).length>0)}function R(S){let E=kt(r,"close",d.pointerType),O=()=>{e.setOpen(!1,ie(Z.triggerHover,S)),l?.events.emit("floating.closed",S)};E?d.openChangeTimeout.start(E,O):(d.openChangeTimeout.clear(),O())}function v(S){let E=Ee(S);if(!Sa(E)){d.interactedInside=!1;return}d.interactedInside=Zt(E,"[aria-haspopup]")!=null}function w(){d.openChangeTimeout.clear(),g.clear(),l?.events.off("floating.closed",y),h()}function x(S){if(b()&&l){l.events.on("floating.closed",y);return}if(gn(S.relatedTarget,e.context.triggerElements))return;let E=c.current.floatingContext?.nodeId??o,O=S.relatedTarget;if(!(l&&E&&re(O)&&Qt(l.nodesRef.current,E,!1).some(C=>de(C.context?.elements.floating,O)))){if(d.handler){d.handler(S);return}h(),p()&&!f()&&R(S)}}function y(S){!l||!u||b()||g.start(0,()=>{l.events.off("floating.closed",y),e.setOpen(!1,ie(Z.triggerHover,S)),l.events.emit("floating.closed",S)})}let _=s;return Nt(_&&fe(_,"mouseenter",w),_&&fe(_,"mouseleave",x),_&&fe(_,"pointerdown",v,!0),()=>{l?.events.off("floating.closed",y)})},[n,s,e,c,r,o,p,f,h,d,l,u,g])}var xn=m(I(),1),lp=m(dn(),1);var zx={current:null};function Wa(e,t={}){let{enabled:n=!0,delay:r=0,handleClose:o=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:c=zx,externalTree:l,isActiveTrigger:u=!0,getHandleCloseContext:d,isClosing:g,shouldOpen:f,guardStaleOpen:p=!1}=t,{dataRef:h,events:b}=e.context,R=yn(l),v=_r(e),w=xn.useRef(!1),x=Qe(o),y=Qe(r),_=Qe(s),S=Qe(n),E=Qe(f),O=Qe(g),k=F(()=>fi(h.current.openEvent?.type,v.interactedInside)),C=F(()=>E.current?.()!==!1),L=F((T,A,q)=>{let P=e.context.triggerElements;if(P.hasElement(A))return!T||!de(T,A);if(!re(q))return!1;let D=q;return P.hasMatchingElement(W=>de(W,D))&&(!T||!de(T,D))}),M=F(()=>{if(!v.handler)return;Ce(e.select("domReferenceElement")).removeEventListener("mousemove",v.handler),v.handler=void 0}),U=F(()=>{wr(v)});return u&&(v.handleCloseOptions=o?.__options),xn.useEffect(()=>M,[M]),xn.useEffect(()=>{if(!n)return;function T(A){A.open?w.current=!1:(w.current=A.reason===Z.triggerHover,M(),v.openChangeTimeout.clear(),v.restTimeout.clear(),v.blockMouseMove=!0,v.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,v,M]),xn.useEffect(()=>{if(!n)return;function T(z,Y=!0){let te=kt(y.current,"close",v.pointerType);te?v.openChangeTimeout.start(te,()=>{e.setOpen(!1,ie(Z.triggerHover,z)),R?.events.emit("floating.closed",z)}):Y&&(v.openChangeTimeout.clear(),e.setOpen(!1,ie(Z.triggerHover,z)),R?.events.emit("floating.closed",z))}let A=c.current??(u?e.select("domReferenceElement"):null);if(!re(A))return;function q(z){if(v.openChangeTimeout.clear(),v.blockMouseMove=!1,i&&!Jt(v.pointerType))return;let Y=Ca(_.current),te=kt(y.current,"open",v.pointerType),N=Ee(z),V=z.currentTarget??null,$=e.select("domReferenceElement"),H=V;if(re(N)&&!e.context.triggerElements.hasElement(N)){for(let Oe of e.context.triggerElements.elements())if(de(Oe,N)){H=Oe;break}}re(V)&&re($)&&!e.context.triggerElements.hasElement(V)&&de(V,$)&&(H=$);let G=H==null?!1:L($,H,N),ne=e.select("open"),le=O.current?.()??e.select("transitionStatus")==="ending",be=!ne&&le&&w.current,oe=!G&&re(H)&&re($)&&de($,H)&&be,me=Y>0&&!te,Se=G&&(ne||be)||oe,it=!ne||G;if(Se){C()&&e.setOpen(!0,ie(Z.triggerHover,z,H));return}me||(te?v.openChangeTimeout.start(te,()=>{it&&C()&&e.setOpen(!0,ie(Z.triggerHover,z,H))}):it&&C()&&e.setOpen(!0,ie(Z.triggerHover,z,H)))}function P(z){if(k()){U();return}M();let Y=e.select("domReferenceElement"),te=Ce(Y);v.restTimeout.clear(),v.restTimeoutPending=!1;let N=h.current.floatingContext??d?.();if(gn(z.relatedTarget,e.context.triggerElements))return;if(x.current&&N){e.select("open")||v.openChangeTimeout.clear();let $=c.current;v.handler=x.current({...N,tree:R,x:z.clientX,y:z.clientY,onClose(){U(),M(),S.current&&!k()&&$===e.select("domReferenceElement")&&T(z,!0)}}),te.addEventListener("mousemove",v.handler),v.handler(z);return}(v.pointerType==="touch"?!de(e.select("floatingElement"),z.relatedTarget):!0)&&T(z)}function D(z){de(A,z.relatedTarget)||(v.openChangeTimeout.clear(),v.restTimeout.clear(),v.restTimeoutPending=!1)}let W=p?fe(A,"mouseout",D):void 0;return a?Nt(fe(A,"mousemove",q,{once:!0}),fe(A,"mouseenter",q),fe(A,"mouseleave",P),W):Nt(fe(A,"mouseenter",q),fe(A,"mouseleave",P),W)},[M,U,h,y,e,n,x,v,u,L,k,i,a,_,c,R,S,d,O,C,p]),xn.useMemo(()=>{if(!n)return;function T(A){v.pointerType=A.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(A){let{nativeEvent:q}=A,P=A.currentTarget,D=e.select("domReferenceElement"),W=e.select("open"),z=L(D,P,A.target);if(i&&!Jt(v.pointerType))return;if(W&&z&&v.handleCloseOptions?.blockPointerEvents){let N=e.select("floatingElement");if(N){let V=v.handleCloseOptions?.getScope?.()??P.ownerDocument.body;Ei(v,{scopeElement:V,referenceElement:P,floatingElement:N})}}let Y=Ca(_.current);if(W&&!z||Y===0||!z&&v.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;v.restTimeout.clear();function te(){if(v.restTimeoutPending=!1,k())return;let N=e.select("open");!v.blockMouseMove&&(!N||z)&&C()&&e.setOpen(!0,ie(Z.triggerHover,q,P))}v.pointerType==="touch"?lp.flushSync(()=>{te()}):z&&W?te():(v.restTimeoutPending=!0,v.restTimeout.start(Y,te))}}},[n,v,k,L,i,e,_,C])}var up=.1,Wx=up*up,xe=.5;function Ti(e,t,n,r,o,i){return r>=t!=i>=t&&e<=(o-n)*(t-r)/(i-r)+n}function ki(e,t,n,r,o,i,s,a,c,l){let u=!1;return Ti(e,t,n,r,o,i)&&(u=!u),Ti(e,t,o,i,s,a)&&(u=!u),Ti(e,t,s,a,c,l)&&(u=!u),Ti(e,t,c,l,n,r)&&(u=!u),u}function Kx(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Ni(e,t,n,r,o,i){let s=Math.min(n,o),a=Math.max(n,o),c=Math.min(r,i),l=Math.max(r,i);return e>=s&&e<=a&&t>=c&&t<=l}function Ka(e={}){let{blockPointerEvents:t=!1}=e,n=new ht,r=({x:o,y:i,placement:s,elements:a,onClose:c,nodeId:l,tree:u})=>{let d=s?.split("-")[0],g=!1,f=null,p=null,h=typeof performance<"u"?performance.now():0;function b(v,w){let x=performance.now(),y=x-h;if(f===null||p===null||y===0)return f=v,p=w,h=x,!1;let _=v-f,S=w-p,E=_*_+S*S,O=y*y*Wx;return f=v,p=w,h=x,E<O}function R(){n.clear(),c()}return function(w){n.clear();let x=a.domReference,y=a.floating;if(!x||!y||d==null||o==null||i==null)return;let{clientX:_,clientY:S}=w,E=Ee(w),O=w.type==="mouseleave",k=de(y,E),C=de(x,E);if(k&&(g=!0,!O))return;if(C&&(g=!1,!O)){g=!0;return}if(O&&re(w.relatedTarget)&&de(y,w.relatedTarget))return;function L(){return!!(u&&Qt(u.nodesRef.current,l).length>0)}function M(){L()||R()}if(L())return;let U=x.getBoundingClientRect(),T=y.getBoundingClientRect(),A=o>T.right-T.width/2,q=i>T.bottom-T.height/2,P=T.width>U.width,D=T.height>U.height,W=(P?U:T).left,z=(P?U:T).right,Y=(D?U:T).top,te=(D?U:T).bottom;if(d==="top"&&i>=U.bottom-1||d==="bottom"&&i<=U.top+1||d==="left"&&o>=U.right-1||d==="right"&&o<=U.left+1){M();return}let N=!1;switch(d){case"top":N=Ni(_,S,W,U.top+1,z,T.bottom-1);break;case"bottom":N=Ni(_,S,W,T.top+1,z,U.bottom-1);break;case"left":N=Ni(_,S,T.right-1,te,U.left+1,Y);break;case"right":N=Ni(_,S,U.right-1,te,T.left+1,Y);break;default:}if(N)return;if(g&&!Kx(_,S,U)){M();return}if(!O&&b(_,S)){M();return}let V=!1;switch(d){case"top":{let $=P?xe/2:xe*4,H=P||A?o+$:o-$,G=P?o-$:A?o+$:o-$,ne=i+xe+1,le=A||P?T.bottom-xe:T.top,be=A?P?T.bottom-xe:T.top:T.bottom-xe;V=ki(_,S,H,ne,G,ne,T.left,le,T.right,be);break}case"bottom":{let $=P?xe/2:xe*4,H=P||A?o+$:o-$,G=P?o-$:A?o+$:o-$,ne=i-xe,le=A||P?T.top+xe:T.bottom,be=A?P?T.top+xe:T.bottom:T.top+xe;V=ki(_,S,H,ne,G,ne,T.left,le,T.right,be);break}case"left":{let $=D?xe/2:xe*4,H=D||q?i+$:i-$,G=D?i-$:q?i+$:i-$,ne=o+xe+1,le=q||D?T.right-xe:T.left,be=q?D?T.right-xe:T.left:T.right-xe;V=ki(_,S,le,T.top,be,T.bottom,ne,H,ne,G);break}case"right":{let $=D?xe/2:xe*4,H=D||q?i+$:i-$,G=D?i-$:q?i+$:i-$,ne=o-xe,le=q||D?T.left+xe:T.right,be=q?D?T.left+xe:T.right:T.left+xe;V=ki(_,S,ne,H,ne,G,le,T.top,be,T.bottom);break}default:}V?g||n.start(40,M):M()}};return r.__options={...e,blockPointerEvents:t},r}function dp(e,t,n){let{reference:r,floating:o}=e,i=et(t),s=ro(t),a=no(s),c=Fe(t),l=i==="y",u=r.x+r.width/2-o.width/2,d=r.y+r.height/2-o.height/2,g=r[a]/2-o[a]/2,f;switch(c){case"top":f={x:u,y:r.y-o.height};break;case"bottom":f={x:u,y:r.y+r.height};break;case"right":f={x:r.x+r.width,y:d};break;case"left":f={x:r.x-o.width,y:d};break;default:f={x:r.x,y:r.y}}let p=ut(t);return p&&(f[s]+=g*(p==="end"?1:-1)*(n&&l?-1:1)),f}async function pp(e,t){var n;t===void 0&&(t={});let{x:r,y:o,platform:i,rects:s,elements:a,strategy:c}=e,{boundary:l="clippingAncestors",rootBoundary:u="viewport",elementContext:d="floating",altBoundary:g=!1,padding:f=0}=Bt(t,e),p=bi(f),b=a[g?d==="floating"?"reference":"floating":d],R=Vn(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:l,rootBoundary:u,strategy:c})),v=d==="floating"?{x:r,y:o,width:s.floating.width,height:s.floating.height}:s.reference,w=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),x=await(i.isElement==null?void 0:i.isElement(w))&&await(i.getScale==null?void 0:i.getScale(w))||{x:1,y:1},y=Vn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:v,offsetParent:w,strategy:c}):v);return{top:(R.top-y.top+p.top)/x.y,bottom:(y.bottom-R.bottom+p.bottom)/x.y,left:(R.left-y.left+p.left)/x.x,right:(y.right-R.right+p.right)/x.x}}var Yx=50,fp=async(e,t,n)=>{let{placement:r="bottom",strategy:o="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:pp},c=await(s.isRTL==null?void 0:s.isRTL(t)),l=await s.getElementRects({reference:e,floating:t,strategy:o}),{x:u,y:d}=dp(l,r,c),g=r,f=0,p={};for(let h=0;h<i.length;h++){let b=i[h];if(!b)continue;let{name:R,fn:v}=b,{x:w,y:x,data:y,reset:_}=await v({x:u,y:d,initialPlacement:r,placement:g,strategy:o,middlewareData:p,rects:l,platform:a,elements:{reference:e,floating:t}});u=w??u,d=x??d,p[R]={...p[R],...y},_&&f<Yx&&(f++,typeof _=="object"&&(_.placement&&(g=_.placement),_.rects&&(l=_.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:o}):_.rects),{x:u,y:d}=dp(l,g,c)),h=-1)}return{x:u,y:d,placement:g,strategy:o,middlewareData:p}};var mp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,r;let{placement:o,middlewareData:i,rects:s,initialPlacement:a,platform:c,elements:l}=t,{mainAxis:u=!0,crossAxis:d=!0,fallbackPlacements:g,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:p="none",flipAlignment:h=!0,...b}=Bt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let R=Fe(o),v=et(a),w=Fe(a)===a,x=await(c.isRTL==null?void 0:c.isRTL(l.floating)),y=g||(w||!h?[eo(a)]:Rd(a)),_=p!=="none";!g&&_&&y.push(...Sd(a,h,p,x));let S=[a,...y],E=await c.detectOverflow(t,b),O=[],k=((r=i.flip)==null?void 0:r.overflows)||[];if(u&&O.push(E[R]),d){let U=_d(o,s,x);O.push(E[U[0]],E[U[1]])}if(k=[...k,{placement:o,overflows:O}],!O.every(U=>U<=0)){var C,L;let U=(((C=i.flip)==null?void 0:C.index)||0)+1,T=S[U];if(T&&(!(d==="alignment"?v!==et(T):!1)||k.every(P=>et(P.placement)===v?P.overflows[0]>0:!0)))return{data:{index:U,overflows:k},reset:{placement:T}};let A=(L=k.filter(q=>q.overflows[0]<=0).sort((q,P)=>q.overflows[1]-P.overflows[1])[0])==null?void 0:L.placement;if(!A)switch(f){case"bestFit":{var M;let q=(M=k.filter(P=>{if(_){let D=et(P.placement);return D===v||D==="y"}return!0}).map(P=>[P.placement,P.overflows.filter(D=>D>0).reduce((D,W)=>D+W,0)]).sort((P,D)=>P[1]-D[1])[0])==null?void 0:M[0];q&&(A=q);break}case"initialPlacement":A=a;break}if(o!==A)return{reset:{placement:A}}}return{}}}};var gp=new Set(["left","top"]);async function qx(e,t){let{placement:n,platform:r,elements:o}=e,i=await(r.isRTL==null?void 0:r.isRTL(o.floating)),s=Fe(n),a=ut(n),c=et(n)==="y",l=gp.has(s)?-1:1,u=i&&c?-1:1,d=Bt(t,e),{mainAxis:g,crossAxis:f,alignmentAxis:p}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof p=="number"&&(f=a==="end"?p*-1:p),c?{x:f*u,y:g*l}:{x:g*l,y:f*u}}var hp=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,r;let{x:o,y:i,placement:s,middlewareData:a}=t,c=await qx(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(r=a.arrow)!=null&&r.alignmentOffset?{}:{x:o+c.x,y:i+c.y,data:{...c,placement:s}}}}},bp=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:r,placement:o,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:c={fn:v=>{let{x:w,y:x}=v;return{x:w,y:x}}},...l}=Bt(e,t),u={x:n,y:r},d=await i.detectOverflow(t,l),g=et(o),f=hi(g),p=u[f],h=u[g],b=(v,w)=>gi(w+d[v==="y"?"top":"left"],w,w-d[v==="y"?"bottom":"right"]);s&&(p=b(f,p)),a&&(h=b(g,h));let R=c.fn({...t,[f]:p,[g]:h});return{...R,data:{x:R.x-n,y:R.y-r,enabled:{[f]:s,[g]:a}}}}}},yp=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,r;let{x:o,y:i,placement:s,rects:a,middlewareData:c}=t,{offset:l=0,mainAxis:u=!0,crossAxis:d=!0}=Bt(e,t),g={x:o,y:i},f=et(s),p=hi(f),h=g[p],b=g[f],R=Bt(l,t),v=typeof R=="number"?{mainAxis:R,crossAxis:0}:{mainAxis:(n=R.mainAxis)!=null?n:0,crossAxis:(r=R.crossAxis)!=null?r:0};if(u){let y=p==="y"?"height":"width",_=a.reference[p]-a.floating[y]+v.mainAxis,S=a.reference[p]+a.reference[y]-v.mainAxis;h<_?h=_:h>S&&(h=S)}if(d){var w,x;let y=p==="y"?"width":"height",_=gp.has(Fe(s)),S=a.reference[f]-a.floating[y]+(_&&((w=c.offset)==null?void 0:w[f])||0)+(_?0:v.crossAxis),E=a.reference[f]+a.reference[y]+(_?0:((x=c.offset)==null?void 0:x[f])||0)-(_?v.crossAxis:0);b<S?b=S:b>E&&(b=E)}return{[p]:h,[f]:b}}}},vp=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:r,platform:o,elements:i}=t,{apply:s=()=>{},...a}=Bt(e,t),c=await o.detectOverflow(t,a),l=Fe(n),u=ut(n),d=et(n)==="y",{width:g,height:f}=r.floating,p,h;l==="top"||l==="bottom"?(p=l,h=u===(await(o.isRTL==null?void 0:o.isRTL(i.floating))?"start":"end")?"left":"right"):(h=l,p=u==="end"?"top":"bottom");let b=f-c.top-c.bottom,R=g-c.left-c.right,v=hn(f-c[p],b),w=hn(g-c[h],R),x=t.middlewareData.shift,y=!x,_=v,S=w;x!=null&&x.enabled.x&&(S=R),x!=null&&x.enabled.y&&(_=b),y&&!u&&(d?S=g-2*Pt(c.left,c.right):_=f-2*Pt(c.top,c.bottom)),await s({...t,availableWidth:S,availableHeight:_});let E=await o.getDimensions(i.floating);return g!==E.width||f!==E.height?{reset:{rects:!0}}:{}}}};function _p(e){let t=De(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=we(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r,a=bn(n)!==i||bn(r)!==s;return a&&(n=i,r=s),{width:n,height:r,$:a}}function qa(e){return re(e)?e:e.contextElement}function Rr(e){let t=qa(e);if(!we(t))return jt(1);let n=t.getBoundingClientRect(),{width:r,height:o,$:i}=_p(t),s=(i?bn(n.width):n.width)/r,a=(i?bn(n.height):n.height)/o;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Gx=jt(0);function Rp(e){let t=he(e);return!si()||!t.visualViewport?Gx:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Xx(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===he(e)}function $n(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let o=e.getBoundingClientRect(),i=qa(e),s=jt(1);t&&(r?re(r)&&(s=Rr(r)):s=Rr(e));let a=Xx(i,n,r)?Rp(i):jt(0),c=(o.left+a.x)/s.x,l=(o.top+a.y)/s.y,u=o.width/s.x,d=o.height/s.y;if(i&&r){let g=he(i),f=re(r)?he(r):r,p=g,h=ai(p);for(;h&&f!==p;){let b=Rr(h),R=h.getBoundingClientRect(),v=De(h),w=R.left+(h.clientLeft+parseFloat(v.paddingLeft))*b.x,x=R.top+(h.clientTop+parseFloat(v.paddingTop))*b.y;c*=b.x,l*=b.y,u*=b.x,d*=b.y,c+=w,l+=x,p=he(h),h=ai(p)}}return Vn({width:u,height:d,x:c,y:l})}function Pi(e,t){let n=Xr(e).scrollLeft;return t?t.left+n:$n(Vt(e)).left+n}function Sp(e,t){let n=e.getBoundingClientRect(),r=n.left+t.scrollLeft-Pi(e,n),o=n.top+t.scrollTop;return{x:r,y:o}}function Jx(e){let{elements:t,rect:n,offsetParent:r,strategy:o}=e,i=o==="fixed",s=Vt(r),a=t?Gr(t.floating):!1;if(r===s||a&&i)return n;let c={scrollLeft:0,scrollTop:0},l=jt(1),u=jt(0),d=we(r);if((d||!i)&&((Mn(r)!=="body"||qr(s))&&(c=Xr(r)),d)){let f=$n(r);l=Rr(r),u.x=f.x+r.clientLeft,u.y=f.y+r.clientTop}let g=s&&!d&&!i?Sp(s,c):jt(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+g.x,y:n.y*l.y-c.scrollTop*l.y+u.y+g.y}}function Zx(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Qx(e){let t=Xr(e),n=e.ownerDocument.body,r=Pt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),o=Pt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Pi(e),s=-t.scrollTop;return De(n).direction==="rtl"&&(i+=Pt(e.clientWidth,n.clientWidth)-r),{width:r,height:o,x:i,y:s}}var ew=25;function tw(e,t,n){n===void 0&&(n="viewport");let r=n==="layoutViewport",o=he(e),i=Vt(e),s=o.visualViewport,a=i.clientWidth,c=i.clientHeight,l=0,u=0;if(s){let g=!si()||t==="fixed";r?g||(l=-s.offsetLeft,u=-s.offsetTop):(a=s.width,c=s.height,g&&(l=s.offsetLeft,u=s.offsetTop))}if(Pi(i)<=0){let g=i.ownerDocument,f=g.body,p=getComputedStyle(f),h=g.compatMode==="CSS1Compat"&&parseFloat(p.marginLeft)+parseFloat(p.marginRight)||0,b=Math.abs(i.clientWidth-f.clientWidth-h),R=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;R<=ew&&(a-=R)}return{width:a,height:c,x:l,y:u}}function nw(e,t){let n=$n(e,!0,t==="fixed"),r=n.top+e.clientTop,o=n.left+e.clientLeft,i=Rr(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,c=o*i.x,l=r*i.y;return{width:s,height:a,x:c,y:l}}function xp(e,t,n){let r;if(t==="viewport"||t==="layoutViewport")r=tw(e,n,t);else if(t==="document")r=Qx(Vt(e));else if(re(t))r=nw(t,n);else{let o=Rp(e);r={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Vn(r)}function rw(e,t){let n=t.get(e);if(n)return n;let r=mn(e,[],!1).filter(a=>re(a)&&Mn(a)!=="body"),o=null,i=De(e).position==="fixed",s=i?lt(e):e;for(;re(s)&&!yt(s);){let a=De(s),c=ii(s),l=o?o.position:i?"fixed":"";!c&&(l==="fixed"||l==="absolute"&&a.position==="static")?r=r.filter(d=>d!==s):o=a,s=lt(s)}return t.set(e,r),r}function ow(e){let{element:t,boundary:n,rootBoundary:r,strategy:o}=e,s=[...n==="clippingAncestors"?Gr(t)?[]:rw(t,this._c):[].concat(n),r],a=xp(t,s[0],o),c=a.top,l=a.right,u=a.bottom,d=a.left;for(let g=1;g<s.length;g++){let f=xp(t,s[g],o);c=Pt(f.top,c),l=hn(f.right,l),u=hn(f.bottom,u),d=Pt(f.left,d)}return{width:l-d,height:u-c,x:d,y:c}}function iw(e){let{width:t,height:n}=_p(e);return{width:t,height:n}}function sw(e,t,n){let r=we(t),o=Vt(t),i=n==="fixed",s=$n(e,!0,i,t),a={scrollLeft:0,scrollTop:0},c=jt(0);if((r||!i)&&((Mn(t)!=="body"||qr(o))&&(a=Xr(t)),r)){let g=$n(t,!0,i,t);c.x=g.x+t.clientLeft,c.y=g.y+t.clientTop}!r&&o&&(c.x=Pi(o));let l=o&&!r&&!i?Sp(o,a):jt(0),u=s.left+a.scrollLeft-c.x-l.x,d=s.top+a.scrollTop-c.y-l.y;return{x:u,y:d,width:s.width,height:s.height}}function Ya(e){return De(e).position==="static"}function wp(e,t){if(!we(e)||De(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Vt(e)===n&&(n=n.ownerDocument.body),n}function Cp(e,t){let n=he(e);if(Gr(e))return n;if(!we(e)){let o=lt(e);for(;o&&!yt(o);){if(re(o)&&!Ya(o))return o;o=lt(o)}return n}let r=wp(e,t);for(;r&&Ju(r)&&Ya(r);)r=wp(r,t);return r&&yt(r)&&Ya(r)&&!ii(r)?n:r||Zu(e)||n}var aw=async function(e){let t=this.getOffsetParent||Cp,n=this.getDimensions,r=await n(e.floating);return{reference:sw(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function cw(e){return De(e).direction==="rtl"}var Ga={convertOffsetParentRelativeRectToViewportRelativeRect:Jx,getDocumentElement:Vt,getClippingRect:ow,getOffsetParent:Cp,getElementRects:aw,getClientRects:Zx,getDimensions:iw,getScale:Rr,isElement:re,isRTL:cw};function Ep(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function lw(e,t,n){let r=null,o,i=Vt(e);function s(){var u;clearTimeout(o),(u=r)==null||u.disconnect(),r=null}function a(u,d){u===void 0&&(u=!1),d===void 0&&(d=1),s();let g=e.getBoundingClientRect(),{left:f,top:p,width:h,height:b}=g;if(u||t(),!h||!b)return;let R=to(p),v=to(i.clientWidth-(f+h)),w=to(i.clientHeight-(p+b)),x=to(f),_={rootMargin:-R+"px "+-v+"px "+-w+"px "+-x+"px",threshold:Pt(0,hn(1,d))||1},S=!0;function E(O){let k=O[0].intersectionRatio;if(!Ep(g,e.getBoundingClientRect()))return a();if(k!==d){if(!S)return a();k?a(!1,k):o=setTimeout(()=>{a(!1,1e-7)},1e3)}S=!1}try{r=new IntersectionObserver(E,{..._,root:i.ownerDocument})}catch{r=new IntersectionObserver(E,_)}r.observe(e)}let c=he(e),l=()=>a(n);return c.addEventListener("resize",l),a(!0),()=>{c.removeEventListener("resize",l),s()}}function co(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:o=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:c=!1}=r,l=qa(e),u=o||i?[...l?mn(l):[],...t?mn(t):[]]:[];u.forEach(R=>{o&&R.addEventListener("scroll",n),i&&R.addEventListener("resize",n)});let d=l&&a?lw(l,n,i):null,g=-1,f=null;s&&(f=new ResizeObserver(R=>{let[v]=R;v&&v.target===l&&f&&t&&(f.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var w;(w=f)==null||w.observe(t)})),n()}),l&&!c&&f.observe(l),t&&f.observe(t));let p,h=c?$n(e):null;c&&b();function b(){let R=$n(e);h&&!Ep(h,R)&&n(),h=R,p=requestAnimationFrame(b)}return n(),()=>{var R;u.forEach(v=>{o&&v.removeEventListener("scroll",n),i&&v.removeEventListener("resize",n)}),d?.(),(R=f)==null||R.disconnect(),f=null,c&&cancelAnimationFrame(p)}}var Tp=hp;var kp=bp,Np=mp,Pp=vp;var Ap=yp,Ai=(e,t,n)=>{let r=new Map,o=n??{},i={...Ga,...o.platform,_c:r};return fp(e,t,{...o,platform:i})};var Ne=m(I(),1),Ip=m(I(),1),Lp=m(dn(),1),dw=typeof document<"u",pw=function(){},Oi=dw?Ip.useLayoutEffect:pw;function Ii(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,r,o;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!Ii(e[r],t[r]))return!1;return!0}if(o=Object.keys(e),n=o.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,o[r]))return!1;for(r=n;r--!==0;){let i=o[r];if(!(i==="_owner"&&e.$$typeof)&&!Ii(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Mp(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Op(e,t){let n=Mp(e);return Math.round(t*n)/n}function Xa(e){let t=Ne.useRef(e);return Oi(()=>{t.current=e}),t}function Dp(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:r=[],platform:o,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:c,open:l}=e,[u,d]=Ne.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,f]=Ne.useState(r);Ii(g,r)||f(r);let[p,h]=Ne.useState(null),[b,R]=Ne.useState(null),v=Ne.useCallback(P=>{P!==_.current&&(_.current=P,h(P))},[]),w=Ne.useCallback(P=>{P!==S.current&&(S.current=P,R(P))},[]),x=i||p,y=s||b,_=Ne.useRef(null),S=Ne.useRef(null),E=Ne.useRef(u),O=c!=null,k=Xa(c),C=Xa(o),L=Xa(l),M=Ne.useCallback(()=>{if(!_.current||!S.current)return;let P={placement:t,strategy:n,middleware:g};C.current&&(P.platform=C.current),Ai(_.current,S.current,P).then(D=>{let W={...D,isPositioned:L.current!==!1};U.current&&!Ii(E.current,W)&&(E.current=W,Lp.flushSync(()=>{d(W)}))})},[g,t,n,C,L]);Oi(()=>{l===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,d(P=>({...P,isPositioned:!1})))},[l]);let U=Ne.useRef(!1);Oi(()=>(U.current=!0,()=>{U.current=!1}),[]),Oi(()=>{if(x&&(_.current=x),y&&(S.current=y),x&&y){if(k.current)return k.current(x,y,M);M()}},[x,y,M,k,O]);let T=Ne.useMemo(()=>({reference:_,floating:S,setReference:v,setFloating:w}),[v,w]),A=Ne.useMemo(()=>({reference:x,floating:y}),[x,y]),q=Ne.useMemo(()=>{let P={position:n,left:0,top:0};if(!A.floating)return P;let D=Op(A.floating,u.x),W=Op(A.floating,u.y);return a?{...P,transform:"translate("+D+"px, "+W+"px)",...Mp(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:D,top:W}},[n,a,A.floating,u.x,u.y]);return Ne.useMemo(()=>({...u,update:M,refs:T,elements:A,floatingStyles:q}),[u,M,T,A,q])}var Ja=(e,t)=>{let n=Tp(e);return{name:n.name,fn:n.fn,options:[e,t]}},Za=(e,t)=>{let n=kp(e);return{name:n.name,fn:n.fn,options:[e,t]}},Qa=(e,t)=>({fn:Ap(e).fn,options:[e,t]}),ec=(e,t)=>{let n=Np(e);return{name:n.name,fn:n.fn,options:[e,t]}},tc=(e,t)=>{let n=Pp(e);return{name:n.name,fn:n.fn,options:[e,t]}};var Li=class extends vn{setState(t){}update(t){}set(t,n){}notifyAll(){}};var Di="ArrowUp",Fi="ArrowDown",Vi="ArrowLeft",ji="ArrowRight",Bi="Home",Ui="End";var Vp=new Set([Di,Fi,Vi,ji,Bi,Ui]),fw="Shift",jp=[fw,"Control","Alt","Meta"];function mw(e){return we(e)&&e.tagName==="INPUT"}function nc(e){return!!(mw(e)&&e.selectionStart!=null||we(e)&&e.tagName==="TEXTAREA")}function rc(e,t,n,r){if(!e||!t||!t.scrollTo)return;let o=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&r!=="vertical"){let c=Fp(e,t,"left"),l=Mi(e),u=Mi(t);n==="ltr"&&(c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight?o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight:c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft&&(o=c-u.scrollMarginLeft-l.scrollPaddingLeft)),n==="rtl"&&(c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft?o=c-u.scrollMarginLeft-l.scrollPaddingLeft:c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight&&(o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight))}if(a&&r!=="horizontal"){let c=Fp(e,t,"top"),l=Mi(e),u=Mi(t);c-u.scrollMarginTop<e.scrollTop+l.scrollPaddingTop?i=c-u.scrollMarginTop-l.scrollPaddingTop:c+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-l.scrollPaddingBottom&&(i=c+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+l.scrollPaddingBottom)}e.scrollTo({left:o,top:i,behavior:"auto"})}function Fp(e,t,n){let r=n==="left"?"offsetLeft":"offsetTop",o=0;for(;t.offsetParent&&(o+=t[r],t.offsetParent!==e);)t=t.offsetParent;return o}function Mi(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}function Hi(e){return ln(19)?e:e?"true":void 0}var Bp=m(I(),1);function Up(e,t){let n=Bp.useRef(e),r=F(t);j(()=>{n.current!==e&&r(n.current),n.current=e},[e,r])}var $i=m(I(),1);var Hp="data-valid",$p="data-invalid";var zn={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},gw={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},Wp={disabled:!1,...gw},vt={valid(e){return e===null?null:e?{[Hp]:""}:{[$p]:""}}};var hw={invalid:void 0,name:void 0,validityData:{state:zn,errors:[],error:"",value:"",initialValue:null},setValidityData:ue,disabled:void 0,setTouched:ue,setDirty:ue,setFilled:ue,setFocused:ue,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:Wp,registerFieldControl:ue,validation:{getValidationProps:(e,t=ge)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:ue,getInputControl:()=>null,commit:async()=>{},change:ue}},oc=$i.createContext(hw);function We(e=!0){let t=$i.useContext(oc);if(t.setValidityData===ue&&!e)throw new Error(ke(28));return t}function Kp(e,t,n,r,o=!0,i){let{registerFieldControl:s}=We(),a=ye(()=>Symbol());j(()=>{let c=a.current;if(!o){s(c,void 0);return}s(c,{controlRef:e,getValue:r,id:t,name:i,value:n})},[e,o,r,t,i,s,a,n]),j(()=>{let c=a.current;return()=>{s(c,void 0)}},[s,a])}var zi=m(I(),1);var bw=zi.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:ue,validationMode:"onSubmit",submitCountRef:{current:0}});function Ht(){return zi.useContext(bw)}var sc=m(I(),1);var Wi=m(I(),1);var ic=Wi.createContext({controlId:void 0,registerControlId:ue,resetControlId:ue,labelId:void 0,setLabelId:ue,messageIds:[],setMessageIds:ue,getDescriptionProps:e=>e});function Ke(){return Wi.useContext(ic)}function Yp(e={}){let{id:t,enabled:n=!0}=e,{controlId:r,registerControlId:o,resetControlId:i}=Ke(),s=$e(),a=ye(()=>Symbol()),c=sc.useRef(!1),l=sc.useRef(!1),u=F(()=>{!c.current||o===ue||(c.current=!1,o(a.current,void 0))});return j(()=>{if(!n||o===ue){u();return}let d;if(t!==void 0)l.current=!0,d=t;else if(l.current)d=s;else{i();return}if(d===void 0){u();return}c.current=!0,o(a.current,d)},[t,n,o,i,s,a,u]),j(()=>u,[u]),(n?r:void 0)??t??s}var Ki=m(I(),1),ac=Ki.createContext(void 0);function wn(){return Ki.useContext(ac)?.direction??"ltr"}function qp(e,t,n){let{setFocused:r,focusOwnerRef:o}=We(),i=F(s=>{(s?!e:o.current===i)&&(o.current=s&&i,n?.(s),r(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var dt=m(I(),1);var xt=m(I(),1);function Gp(e){let{nodeId:t,externalTree:n,rootContext:r}=e,o=r.useState("referenceElement"),i=r.useState("floatingElement"),s=r.useState("domReferenceElement"),a=r.useState("open"),c=r.useState("floatingId"),[l,u]=xt.useState(null),d=xt.useRef(null),g=yn(n),f=xt.useMemo(()=>({reference:o,floating:i,domReference:s}),[o,i,s]),p=Dp({...e,elements:{...f,...l&&{reference:l}}}),h=xt.useCallback(w=>{let x=re(w)?{getBoundingClientRect:()=>w.getBoundingClientRect(),getClientRects:()=>w.getClientRects(),contextElement:w}:w;u(x),p.refs.setReference(x)},[p.refs]),b=xt.useMemo(()=>({...p.refs,setPositionReference:h,domReference:d}),[p.refs,h]),R=xt.useMemo(()=>({...p.elements,domReference:s}),[p.elements,s]),v=xt.useMemo(()=>({...p,dataRef:r.context.dataRef,open:a,onOpenChange:r.setOpen,events:r.context.events,floatingId:c,refs:b,elements:R,nodeId:t,rootStore:r}),[p,b,R,t,r,a,c]);return j(()=>{s&&(d.current=s)},[s]),j(()=>{r.context.dataRef.current.floatingContext=v;let w=g?.nodesRef.current.find(x=>x.id===t);w&&(w.context=v)}),xt.useMemo(()=>({...p,context:v,refs:b,elements:R,rootStore:r}),[p,b,R,v,r])}var yw=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:r,placement:o,rects:i,platform:s,elements:a,middlewareData:c}=t,{element:l,padding:u=0}=Bt(e,t)||{};if(l==null)return{};let d=bi(u),g={x:n,y:r},f=ro(o),p=no(f),h=await s.getDimensions(l),b=f==="y",R=b?"top":"left",v=b?"bottom":"right",w=b?"clientHeight":"clientWidth",x=i.reference[p]+i.reference[f]-g[f]-i.floating[p],y=g[f]-i.reference[f],_=a.floating[w]||i.floating[p],S=x/2-y/2,E=_/2-h[p]/2-1,O=Math.min(d[R],E),k=Math.min(d[v],E),C=O,L=_-h[p]-k,M=_/2-h[p]/2+S,U=gi(C,M,L),T=!c.arrow&&ut(o)!=null&&M!==U&&i.reference[p]/2-(M<C?O:k)-h[p]/2<0,A=T?M<C?M-C:M-L:0;return{[f]:g[f]+A,data:{[f]:U,centerOffset:M-U-A,...T&&{alignmentOffset:A}},reset:T}}}),Xp=(e,t)=>{let{name:n,fn:r}=yw(e);return{name:n,fn:r,options:[e,t]}};var Jp={name:"hide",async fn(e){let{width:t,height:n,x:r,y:o}=e.rects.reference,i=t===0&&n===0&&r===0&&o===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var Sr={sideX:"left",sideY:"top"};var Yi="--available-width",qi="--available-height",Zp="--anchor-width",Qp="--anchor-height",ef="--transform-origin",tf="--positioner-width",nf="--positioner-height";var of=Yi,sf=qi;function lf(e,t,n){let r=e==="inline-start"||e==="inline-end";return{top:"top",right:r?n?"inline-start":"inline-end":"right",bottom:"bottom",left:r?n?"inline-end":"inline-start":"left"}[t]}function af(e,t,n){let{rects:r,placement:o}=e;return{side:lf(t,Fe(o),n),align:ut(o)||"center",anchor:{width:r.reference.width,height:r.reference.height},positioner:{width:r.floating.width,height:r.floating.height}}}function uf(e){return vw(e,Gp)}function vw(e,t){let{anchor:n,positionMethod:r="absolute",side:o="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:c,collisionPadding:l=5,sticky:u=!1,arrowPadding:d=5,disableAnchorTracking:g=!1,inline:f,keepMounted:p=!1,floatingRootContext:h,mounted:b,collisionAvoidance:R,shift:v,nodeId:w,adaptiveOrigin:x,lazyFlip:y=!1,externalTree:_}=e,S=R.side||"flip",E=R.align||"flip",O=R.fallbackAxisSide||"end",k=v?.crossAxis??!1,C=v?.rootBoundary,L=typeof n=="function"?n:void 0,M=F(L),U=L?M:n,T=Qe(n),A=Qe(b),P=wn()==="rtl",[D,W]=dt.useState(null);!b&&D!==null&&W(null);let z=y==="placement",Y=D?Fe(D):null,te=D&&z?ut(D)||"center":null,N=Y||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":P?"left":"right","inline-start":P?"right":"left"}[o],V=te||s,$=V==="center"?N:`${N}-${V}`,H=l;typeof H=="number"?H={top:H,right:H,bottom:H,left:H}:H&&(H={top:H.top||0,right:H.right||0,bottom:H.bottom||0,left:H.left||0});let G=1,ne=o==="bottom"?G:0,le=o==="top"?G:0,be=o==="right"?G:0,oe=o==="left"?G:0,me={boundary:c==="clipping-ancestors"?"clippingAncestors":c,padding:H},Se=dt.useRef(null),it=Qe(i),Oe=Qe(a),Mt=typeof i!="function"?i:0,sn=typeof a!="function"?a:0,st=[];f&&st.push(f),st.push(Ja(pe=>{let ct=af(pe,o,P),gt=typeof it.current=="function"?it.current(ct):it.current,Ze=typeof Oe.current=="function"?Oe.current(ct):Oe.current;return{mainAxis:gt,crossAxis:Ze,alignmentAxis:Ze}},[Mt,sn,P,o]));let Do=E==="none"&&S!=="shift",Fo=!Do&&(u||k||S==="shift"),Vo=S==="none"?null:ec({...me,padding:{top:H.top+G+ne,right:H.right+G+oe,bottom:H.bottom+G+le,left:H.left+G+be},mainAxis:!k&&S==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:O}),jo=Do?null:Za({...me,rootBoundary:C,mainAxis:E!=="none",crossAxis:Fo,limiter:u||k?void 0:Qa(pe=>{if(!Se.current)return{};let{width:ct,height:gt}=Se.current.getBoundingClientRect(),Ze=et(Fe(pe.placement)),an=Ze==="y"?ct:gt,Et=Ze==="y"?H.left+H.right:H.top+H.bottom;return{offset:an/2+Et/2}})},[me,u,k,C,H,E]);S==="shift"||E==="shift"||V==="center"?st.push(jo,Vo):st.push(Vo,jo),st.push(tc({...me,apply({elements:{floating:pe},availableWidth:ct,availableHeight:gt,rects:Ze}){if(!A.current)return;let an=pe.style;an.setProperty(of,`${ct}px`),an.setProperty(sf,`${gt}px`);let Et=he(pe).devicePixelRatio||1,{x:Wo,y:cr,width:Ko,height:cn}=Ze.reference,Br=(Math.round((Wo+Ko)*Et)-Math.round(Wo*Et))/Et,Ur=(Math.round((cr+cn)*Et)-Math.round(cr*Et))/Et;an.setProperty(Zp,`${Br}px`),an.setProperty(Qp,`${Ur}px`)}}),Xp(pe=>({element:Se.current||Ce(pe.elements.floating).createElement("div"),padding:Se.current?d:0}),[d]),{name:"transformOrigin",fn(pe){let{elements:{floating:ct},middlewareData:gt,placement:Ze,platform:an,rects:Et,y:Wo}=pe,cr=Fe(Ze),Ko=ut(Ze),cn=et(cr)==="y",Br=Se.current,Ur=typeof i=="function"?i(af(pe,o,P)):i,Yo;if(!Br&&Ko&&Math.abs(cn?gt.shift?.x||0:gt.shift?.y||0)<=1)Yo=Ko==="start"===(cn&&an.isRTL?.(ct)===!0)?"100%":"0%";else{let sy=cn?gt.arrow?.x||0:gt.arrow?.y||0,ay=cn?Br?.clientWidth||0:Br?.clientHeight||0;Yo=`${sy+ay/2}px`}let Ks=cr==="top"||cr==="left"?`calc(100% + ${Ur}px)`:`${-Ur}px`;return Fo&&cn&&Math.abs(gt.shift?.y||0)>Ur&&(Ks=`${Et.reference.y+Et.reference.height/2-Wo}px`),ct.style.setProperty(ef,cn?`${Yo} ${Ks}`:`${Ks} ${Yo}`),{}}},Jp,x),j(()=>{!b&&h&&h.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,h]);let Vr=dt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:X,elements:Q,x:je,y:Be,middlewareData:ft,update:Nn,placement:Dt,context:at,isPositioned:mt,floatingStyles:jr}=t({rootContext:h,open:p?b:void 0,placement:$,middleware:st,strategy:r,whileElementsMounted:p?void 0:(...pe)=>co(...pe,Vr),nodeId:w,externalTree:_}),{sideX:Bo,sideY:Uo}=ft.adaptiveOrigin||Sr,sr=mt?r:"fixed",Ho=dt.useMemo(()=>{let pe;return mt?x?pe={position:sr,[Bo]:je,[Uo]:Be}:pe={...jr,position:sr}:pe={position:sr,top:0,left:0},pe[of]="100vw",pe[sf]="100vh",mt||(pe.opacity=0),pe},[x,sr,Bo,je,Uo,Be,jr,mt]),ar=dt.useRef(null);j(()=>{if(!b)return;let pe=T.current,ct=typeof pe=="function"?pe():pe,Ze=(cf(ct)?ct.current:ct)||null||null;Ze!==ar.current&&(X.setPositionReference(Ze),ar.current=Ze)},[b,X,U,T]),dt.useEffect(()=>{if(!b)return;let pe=T.current;typeof pe!="function"&&cf(pe)&&pe.current!==ar.current&&(X.setPositionReference(pe.current),ar.current=pe.current)},[b,X,U,T]),dt.useEffect(()=>{if(p&&b&&Q.reference&&Q.floating)return co(Q.reference,Q.floating,Nn,Vr)},[p,b,Q,Nn,Vr]);let Pn=Fe(Dt),$o=lf(o,Pn,P),zo=ut(Dt)||"center",pu=!!ft.hide?.referenceHidden;j(()=>{y&&b&&mt&&(Pn!==N||z&&zo!==V)&&W(Dt)},[y,z,b,mt,Dt,Pn,zo,N,V]);let fu=dt.useMemo(()=>({position:"absolute",top:ft.arrow?.y,left:ft.arrow?.x}),[ft.arrow]),mu=ft.arrow?.centerOffset!==0;return dt.useMemo(()=>({positionerStyles:Ho,arrowStyles:fu,arrowRef:Se,arrowUncentered:mu,side:$o,align:zo,physicalSide:Pn,anchorHidden:pu,refs:X,context:at,isPositioned:mt,update:Nn}),[Ho,fu,Se,mu,$o,zo,Pn,pu,X,at,mt,Nn])}function cf(e){return e!=null&&"current"in e}function Gi(e){return e==="starting"?Cd:ge}function df(e,t,{styles:n,transitionStatus:r,props:o,refs:i,hidden:s,inert:a=!1}){let c={...n};return a&&(c.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:c},Gi(r),o],stateAttributesMapping:Zr})}var pf=m(I(),1);var cc=pf.forwardRef(function(t,n){let{render:r,className:o,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:c,...l}=t,{getButtonProps:u,buttonRef:d}=Jr({disabled:i,focusableWhenDisabled:s,native:a});return se("button",t,{state:{disabled:i},ref:[n,d],props:[l,u]})});var Xi=m(I(),1),lc=Xi.createContext({disabled:!1});function Ji(){return Xi.useContext(lc)}var en=m(I(),1);function Wn(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var uc=Object.keys(zn);function xw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function ff(e,t){let n=null;for(let r of e.keys())if(xw(r,t)){if(!r.validity.valid)return r;n??=r}return n}function mf(e){return{...zn,valid:!e,customError:e}}function dc(e){return e&&e.validationMessage?[e.validationMessage]:[]}function gf(e){let{elementRef:t,formRef:n}=Ht(),{setValidityData:r,validate:o,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:c,state:l,shouldValidateOnChange:u,validationMode:d,registeredFieldIdRef:g}=e,{controlId:f,getDescriptionProps:p}=Ke(),h=He(),b=en.useRef(null),R=ye(()=>new Map).current,v=en.useRef(0),w=en.useRef(null),x=en.useCallback((O,k)=>(R.set(O,k),()=>{R.delete(O)}),[R]),y=F(()=>{let O=ff(R,t.current);return O&&R.get(O)?.controlRef.current||null}),_=F(async(O,k=!1)=>{v.current+=1;let C=v.current;function L(N,V=a){let $=g.current??f;if($==null)return;let H=n.current.fields.get($);if(!H)return;let G=Wn(N,V);n.current.fields.set($,{...H,validityData:G})}function M(N,V){let $=N.valid===!1?V:[];return{value:O,state:N,error:$[0]??"",errors:$,initialValue:i.initialValue}}function U(N,V){let $=N.validity.customError?N.validationMessage:"",H=V.replace(/\r\n?/g,`
`);N.setCustomValidity(H),w.current=[N,H,$]}function T(){let N=w.current;w.current=null,N&&(!N[0].willValidate||N[0].validationMessage===N[1])&&N[0].setCustomValidity(N[2])}function A(N,V,$){let H=M(N,V);L(H,$),r(H)}function q(N){let V=uc.reduce((H,G)=>(H[G]=N.validity[G],H),{}),$=!1;for(let H of uc)if(H!=="valid"){if(H==="valueMissing"&&V[H])$=!0;else if(V[H])return V}return $&&!c.current&&(V.valid=!0,V.valueMissing=!1),V}function P(){return R.size>0?ff(R,t.current):b.current}let D=P();function W(){return D=P(),D?.willValidate?q(D):mf(!1)}if(k){if(l.valid!==!1||!D)return;if(!D.validity.valueMissing){T();let N=P(),V=N?.validity.customError?dc(N):[];A(mf(V.length>0),V,!1);return}for(let N of uc)if(N!=="valid"&&N!=="valueMissing"&&N!=="customError"&&D.validity[N])return}h.clear(),T();let z=W(),Y=dc(D),te=u();if(Y.length===0||te){let N=Array.from(n.current.fields.values()).reduce((H,G)=>(G.name&&(H[G.name]=G.getValue()),H),{}),V=o(O,N),$;if(typeof V=="object"&&V!==null&&"then"in V){if(z.valid===!1?A(z,Y):(d==="onSubmit"||!i.state.customError)&&(z.valid=null,A(z,Y)),$=await V,C!==v.current)return;z=W()}else $=V;Y=$?[].concat($).filter(Boolean):[],Y.length>0?(z.valid=!1,z.customError=!0,D?.willValidate&&U(D,Y.join(`
`))):Y=dc(D)}A(z,Y)}),S=F((O,k=!1)=>{if(h.clear(),v.current+=1,k)return;let C=u();C&&O!==""&&s?h.start(s,()=>{_(O)}):_(O,!C)}),E=en.useCallback((O,k={})=>ve(p(k),l.valid===!1&&!l.disabled&&!O?{"aria-invalid":!0}:ge),[p,l.disabled,l.valid]);return en.useMemo(()=>({getValidationProps:E,inputRef:b,registeredInputs:R,registerInput:x,getInputControl:y,commit:_,change:S}),[E,R,x,y,_,S])}function hf(e,t){let n=$e(e);return j(()=>(t(n),()=>{t(r=>r===n?void 0:r)}),[n,t]),n}function bf(e={}){let{id:t,fallbackControlId:n,native:r=!1,setLabelId:o,focusControl:i}=e,{controlId:s,setLabelId:a}=Ke(),c=F(f=>{a(f),o?.(f)}),l=hf(t,c),u=s??n;function d(f){if(i){i(f,u);return}if(!u)return;let p=ww(f.currentTarget,u);we(p)&&_w(p)}function g(f){let p=Ee(f.nativeEvent);Zt(p,"button,input,select,textarea")||(!f.defaultPrevented&&f.detail>1&&f.preventDefault(),!r&&d(f))}return r?{id:l,htmlFor:u,onMouseDown:g}:{id:l,onClick:g,onPointerDown(f){f.preventDefault()}}}function ww(e,t){let n=e.getRootNode();for(;Xt(n);){let r=n.getElementById(t);if(r)return r;n=n.host.getRootNode()}return Ce(e).getElementById(t)}function _w(e){e.focus({focusVisible:!0})}var yf=m(I(),1);function vf(e={}){let{highlightItemOnHover:t,highlightedIndex:n,onHighlightedIndexChange:r}=hr(),{ref:o,index:i}=ni(e),s=n===i,a=yf.useRef(null),c=An(o,a);return{compositeProps:{tabIndex:s?0:-1,onFocus(){r(i)},onMouseMove(){let u=a.current;if(!t||!u)return;let d=u.hasAttribute("disabled")||u.ariaDisabled==="true";!s&&!d&&u.focus()}},compositeRef:c,index:i}}var Ve=m(I(),1),Pf=m(dn(),1);var xf=m(I(),1);function wf(e){let[t,n]=xf.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var es=m(I(),1);function Cr(e){let t=De(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=we(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r;return(bn(n)!==i||bn(r)!==s)&&(n=i,r=s),{width:n,height:r}}var lo="--popup-width",uo="--popup-height";function Sf(e){let{popupElement:t,positionerElement:n,content:r,mounted:o,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:c}=e,l=pr(t,!0),u=ur(),d=es.useRef(null),g=F(i),f=F(s),p=es.useMemo(()=>Rw(a,c),[a,c]);j(()=>{if(!o){d.current=null;return}if(!t||!n)return;let h=Rf(t,p);pc(t,"auto");let b=Qi(t,"position","static"),R=Qi(t,"transform","none"),v=Qi(t,"scale","1"),w=Rf(n,{[Yi]:"max-content",[qi]:"max-content"});function x(){b(),R(),w(),v()}if(g?.(),d.current===null){Zi(n,"max-content");let E=Cr(t);return d.current=E,Zi(n,E),x(),f?.(null,E),h}Zi(n,"max-content");let y=d.current,_=Cr(t);d.current=_,pc(t,y),x(),f?.(y,_),Zi(n,_);let S=new AbortController;return u.request(()=>{pc(t,_),l(()=>{t.style.setProperty(lo,"auto"),t.style.setProperty(uo,"auto")},S.signal)}),()=>{S.abort(),u.cancel(),h()}},[r,t,n,l,u,o,g,f,p])}function Rw(e,t){let n=e==="top",r=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!r?ge:{position:"absolute",[n?"bottom":"top"]:"0",[r?"right":"left"]:"0"}}function Qi(e,t,n){let r=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,r)}}function Rf(e,t){let n=[];for(let[r,o]of Object.entries(t))n.push(Qi(e,r,o));return n.length?()=>{n.forEach(r=>r())}:ue}function pc(e,t){let n=t==="auto"?"auto":`${t.width}px`,r=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(lo,n),e.style.setProperty(uo,r)}function Zi(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,r=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(tf,n),e.style.setProperty(nf,r)}var Cf=m(I(),1);var Ef=m(B(),1),ts=function(t){let{direction:n="ltr"}=t,r=Cf.useMemo(()=>({direction:n}),[n]);return(0,Ef.jsx)(ac.Provider,{value:r,children:t.children})};var Tf={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:r},elements:{floating:o},platform:i,strategy:s,placement:a}=e,c=he(o),l=c.getComputedStyle(o);if(!(l.transitionDuration!=="0s"&&l.transitionDuration!==""))return{x:t,y:n,data:Sr};let d=await i.getOffsetParent?.(o),g={width:0,height:0};if(s==="fixed"&&c?.visualViewport)g={width:c.visualViewport.width,height:c.visualViewport.height};else if(d===c){let v=Ce(o);g={width:v.documentElement.clientWidth,height:v.documentElement.clientHeight}}else await i.isElement?.(d)&&(g=await i.getDimensions(d));let f=Fe(a),p=t,h=n;f==="left"&&(p=g.width-(t+r.width)),f==="top"&&(h=g.height-(n+r.height));let b=f==="left"?"right":Sr.sideX,R=f==="top"?"bottom":Sr.sideY;return{x:p,y:h,data:{sideX:b,sideY:R}}}};var kf="data-activation-direction";var Er=m(B(),1),Af={activationDirection:e=>e?{[kf]:e}:null};function Of(e){let{store:t,side:n,children:r}=e,o=wn(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),c=t.useState("payload"),l=t.useState("mounted"),u=t.useState("popupElement"),d=t.useState("positionerElement"),g=wf(a?i:null),f=Tw(s,c),p=Ve.useRef(null),[h,b]=Ve.useState(null),[R,v]=Ve.useState(null),w=Ve.useRef(null),x=Ve.useRef(null),y=pr(w,!0),_=ur(),S=Ve.useRef(null),[E,O]=Ve.useState(null),[k,C]=Ve.useState(!1);j(()=>(t.set("adaptiveOrigin",Tf),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let L=F(()=>{w.current?.style.setProperty("animation","none"),w.current?.style.setProperty("transition","none"),x.current?.style.setProperty("display","none")}),M=F(D=>{w.current?.style.removeProperty("animation"),w.current?.style.removeProperty("transition"),x.current?.style.removeProperty("display"),D&&O(D)}),U=F(()=>{S.current?.abort();let D=new AbortController;S.current=D,y(()=>{b(null),O(null),p.current=null},D.signal)}),T=Ve.useRef(null);j(()=>{(!a||!l)&&(T.current=null)},[a,l]),j(()=>{if(a&&i&&g&&i!==g&&T.current!==i&&p.current){b(p.current),C(!0);let D=Ew(g,i);v(D),T.current=i}},[a,i,g]),j(()=>{h!=null&&(S.current?.abort(),C(!0),_.request(()=>{Pf.flushSync(()=>{C(!1)}),U()}))},[f,h,U,_]),j(()=>{let D=w.current;if(!D)return;let W=Ce(D).createElement("div");for(let z of Array.from(D.childNodes))W.appendChild(z.cloneNode(!0));p.current=W});let A=h!=null,q;A?q=(0,Er.jsxs)(Ve.Fragment,{children:[(0,Er.jsx)("div",{"data-previous":!0,inert:Hi(!0),ref:x,style:{...E?{[lo]:`${E.width}px`,[uo]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":k?void 0:""},"previous"),(0,Er.jsx)("div",{"data-current":!0,ref:w,"data-starting-style":k?"":void 0,children:r},f)]}):q=(0,Er.jsx)("div",{"data-current":!0,ref:w,children:r},f),j(()=>{let D=x.current;!D||!h||D.replaceChildren(...Array.from(h.childNodes))},[h]),Sf({popupElement:u,positionerElement:d,mounted:l,content:c,onMeasureLayout:L,onMeasureLayoutComplete:M,side:n,direction:o});let P={activationDirection:Cw(R),transitioning:A};return{children:q,state:P}}function Cw(e){if(e)return`${Nf(e.horizontal,5,"right","left")} ${Nf(e.vertical,5,"down","up")}`}function Nf(e,t,n,r){return e>t?n:e<-t?r:""}function Ew(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),o={x:n.left+n.width/2,y:n.top+n.height/2},i={x:r.left+r.width/2,y:r.top+r.height/2};return{horizontal:i.x-o.x,vertical:i.y-o.y}}function Tw(e,t){let[n,r]=Ve.useState(0),o=Ve.useRef(e),i=Ve.useRef(t),s=Ve.useRef(!1);return j(()=>{let a=o.current,c=i.current,l=e!==a,u=t!==c;l?(r(d=>d+1),s.current=!u):s.current&&u&&(r(d=>d+1),s.current=!1),o.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}function If(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var ns=m(I(),1),kw=ns.createContext(void 0),Nw={disableStyleElements:!1};function Lf(){return ns.useContext(kw)??Nw}function Mf(e,t){let n=(t??he(e).getComputedStyle(e)).transform,r=0,o=0,i=1;if(n&&n!=="none"){let s=n.match(/matrix(?:3d)?\(([^)]+)\)/);if(s){let a=s[1].split(", ").map(parseFloat);a.length===6?(r=a[4],o=a[5],i=Math.sqrt(a[0]*a[0]+a[1]*a[1])):a.length===16&&(r=a[12],o=a[13],i=a[0])}}return{x:r,y:o,scale:i}}var Ye={};Ue(Ye,{Control:()=>zf,Description:()=>$f,Error:()=>Uf,Item:()=>Yf,Label:()=>Bf,Root:()=>jf,Validity:()=>Kf});var Ae=m(I(),1);var rs=m(I(),1),Pw=rs.createContext(void 0);function Df(e=!1){let t=rs.useContext(Pw);if(!t&&!e)throw new Error(ke(86));return t}var _n=m(I(),1);var Ff=m(B(),1),os=function(t){let n=$e(),[r,o]=_n.useState(n),[i,s]=_n.useState(),[a,c]=_n.useState([]),l=r===void 0?n:r,u=ye(()=>new Map),{messageIds:d}=Ke(),g=F((b,R)=>{let v=u.current;R===void 0?v.delete(b):v.set(b,R),o(w=>{if(v.size===0)return w;let x;for(let y of v.values()){if(y===w)return w;x===void 0&&(x=y)}return x})}),f=F(()=>{u.current.size===0&&o(n)}),p=_n.useCallback(b=>{let R=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return R.push(...d,...a),{...b,"aria-describedby":Array.from(new Set(R)).join(" ")||void 0}},[d,a]),h=_n.useMemo(()=>({controlId:l,registerControlId:g,resetControlId:f,labelId:i,setLabelId:s,messageIds:a,setMessageIds:c,getDescriptionProps:p}),[l,g,f,i,s,a,c,p]);return(0,Ff.jsx)(ic.Provider,{value:h,children:t.children})};var is=m(I(),1);function Vf(e){let{change:t,commit:n,invalid:r,markedDirtyRef:o,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:c,validityData:l}=e,{formRef:u}=Ht(),d=is.useRef(null),g=is.useRef(null),f=is.useRef(!1),p=F(()=>{let y=g.current;if(y)return y.getValue?y.getValue():y.value});function h(y){return y.value===void 0?p():y.value}let b=F(()=>{let y=g.current;if(o.current=!0,!y){n(l.value);return}n(h(y))});function R(){let y=g.current;!y||!y.id||u.current.fields.set(y.id,{getValue:p,name:i??y.name,controlRef:y.controlRef,validityData:Wn(l,r),validate:b})}function v(y=g.current?.id){y&&u.current.fields.delete(y)}function w(y){if(f.current)return;f.current=!0;let _=h(y);c(S=>S.initialValue===_?S:{...S,initialValue:_})}j(()=>{let y=g.current;!y||!y.id||(s(i?void 0:y.name),u.current.fields.set(y.id,{getValue:p,name:i??y.name,controlRef:y.controlRef,validityData:Wn(l,r),validate:b}))},[u,p,r,i,s,b,l]),j(()=>{let y=u.current.fields;return()=>{let _=g.current?.id;_&&y.delete(_)}},[u]);let x=F((y,_)=>{if(!_){d.current===y&&(d.current=null,t(void 0,!0),v(),g.current=null,s(void 0),a.current=void 0);return}let S=g.current?.id,E=d.current;E&&E!==y&&t(void 0,!0),d.current=y,g.current=_,i||s(_.name),a.current=_.id,S&&S!==_.id&&v(S),w(_),R()});return[b,x]}var ss=m(B(),1),Aw=Ae.forwardRef(function(t,n){let{errors:r,validationMode:o,submitCountRef:i}=Ht(),{render:s,className:a,validate:c,validationDebounceTime:l=0,validationMode:u=o,name:d,disabled:g=!1,invalid:f,dirty:p,touched:h,actionsRef:b,style:R,...v}=t,w=Df(!0)?.disabled,x=F(c||(()=>null)),y=w||g,[_,S]=Ae.useState(!1),[E,O]=Ae.useState(!1),[k,C]=Ae.useState(!1),[L,M]=Ae.useState(!1),U=Ae.useRef(void 0),T=p??E,A=h??_,q=Ae.useRef(T),P=Ae.useRef(void 0),[D,W]=Ae.useState(),z=d??D;j(()=>{p!==void 0&&(q.current=p)},[p]);let Y=F(Mt=>{p===void 0&&(Mt&&(q.current=!0),O(Mt))}),te=F(Mt=>{h===void 0&&S(Mt)}),N=F(()=>u==="onChange"||u==="onSubmit"&&i.current>0),V=z&&Object.hasOwn(r,z)?r[z]:null,$=!!(Array.isArray(V)?V.length:V),H=f===!0||$,[G,ne]=Ae.useState({state:zn,error:"",errors:[],value:null,initialValue:null}),le=!H&&(y?null:G.state.valid),be=Ae.useMemo(()=>({disabled:y,touched:A,dirty:T,valid:le,filled:k,focused:L}),[y,A,T,le,k,L]),oe=gf({setValidityData:ne,validate:x,validityData:G,validationDebounceTime:l,invalid:H,markedDirtyRef:q,state:be,shouldValidateOnChange:N,validationMode:u,registeredFieldIdRef:P}),[me,Se]=Vf({change:oe.change,commit:oe.commit,invalid:H,markedDirtyRef:q,name:d,setRegisteredFieldName:W,registeredFieldIdRef:P,setValidityData:ne,validityData:G});Ae.useImperativeHandle(b,()=>({validate:me}),[me]);let it=Ae.useMemo(()=>({invalid:H,name:z,validityData:G,setValidityData:ne,disabled:y,setTouched:te,setDirty:Y,setFilled:C,setFocused:M,focusOwnerRef:U,validationMode:u,shouldValidateOnChange:N,state:be,registerFieldControl:Se,validation:oe}),[H,z,G,y,te,Y,C,M,u,N,be,Se,oe]),Oe=se("div",t,{ref:n,state:be,props:v,stateAttributesMapping:vt});return(0,ss.jsx)(oc.Provider,{value:it,children:Oe})}),jf=Ae.forwardRef(function(t,n){return(0,ss.jsx)(os,{children:(0,ss.jsx)(Aw,{...t,ref:n})})});var po=m(I(),1);var Bf=po.forwardRef(function(t,n){let{render:r,className:o,style:i,id:s,nativeLabel:a=!0,...c}=t,l=We(!1),u=Ji(),{labelId:d}=Ke(),g={...l.state,disabled:l.disabled||u.disabled},f=po.useRef(null),p=bf({id:d??s,native:a});return se("label",t,{ref:[n,f],state:g,props:[p,c],stateAttributesMapping:vt})});var Kn=m(I(),1);var fc=m(B(),1),Ow={...vt,...fr},Uf=Kn.forwardRef(function(t,n){let{render:r,id:o,className:i,match:s,style:a,...c}=t,l=$e(o),{validityData:u,state:d,name:g}=We(!1),{setMessageIds:f}=Ke(),{errors:p}=Ht(),h=g&&Object.hasOwn(p,g)?p[g]:null,b=!!(Array.isArray(h)?h.length:h),R=typeof s=="string",v=!1;s===!0?v=!0:d.disabled?v=!1:R?v=!!u.state[s]:v=b||u.state.valid===!1;let{mounted:w,transitionStatus:x,setMounted:y}=fn(v);j(()=>{if(!(!v||!l))return f(A=>A.concat(l)),()=>{f(A=>A.filter(q=>q!==l))}},[v,l,f]);let _=Kn.useRef(null),[S,E]=Kn.useState(null),[O,k]=Kn.useState(null),C=u.error;!R&&b?C=h:u.errors.length>1&&(C=u.errors);let L=C;Array.isArray(C)&&(L=C.length>1?(0,fc.jsx)("ul",{children:C.map(A=>(0,fc.jsx)("li",{children:A},A))}):C[0]);let M=Array.isArray(C)?JSON.stringify(C):C;v&&M!==O&&(k(M),E(L)),pn({open:v,ref:_,onComplete(){v||y(!1)}});let U={...d,transitionStatus:x},T=se("div",t,{ref:[n,_],state:U,props:[{id:l,children:v?L:S},c],stateAttributesMapping:Ow,enabled:w});return w?T:null});var Hf=m(I(),1);var $f=Hf.forwardRef(function(t,n){let{render:r,id:o,className:i,style:s,...a}=t,c=$e(o),l=We(!1),u=Ji(),{setMessageIds:d}=Ke(),g={...l.state,disabled:l.disabled||u.disabled};return j(()=>{if(c)return d(p=>p.concat(c)),()=>{d(p=>p.filter(h=>h!==c))}},[c,d]),se("p",t,{ref:n,state:g,props:[{id:c},a],stateAttributesMapping:vt})});var as=m(I(),1);var zf=as.forwardRef(function(t,n){let{render:r,className:o,id:i,name:s,value:a,disabled:c=!1,onValueChange:l,defaultValue:u,autoFocus:d=!1,style:g,...f}=t,{state:p,name:h,disabled:b,setTouched:R,setDirty:v,validityData:w,setFilled:x,validationMode:y,validation:_}=We(),{clearErrors:S,elementRef:E,submitCountRef:O}=Ht(),k=b||c,C=h??s,L={...p,disabled:k},{labelId:M}=Ke(),U=Yp({id:i}),T=a!==void 0,A=a==null?void 0:String(a),q=F(()=>_.inputRef.current?.value);Kp(_.inputRef,U,A,q,!k,s),j(()=>{let Y=A??_.inputRef.current?.value;Y!==void 0&&x(Y!=="")},[A,u,_.inputRef,x]),Up(A,()=>{A!==void 0&&(S(C),v(A!==(w.initialValue??"")),_.change(A))});let P=as.useRef(null),D=qp(k,P),W=He();return se("input",t,{ref:[n,P],state:L,props:[{id:U,disabled:k,name:C,ref:_.inputRef,"aria-labelledby":M,autoFocus:d,...T?{value:a}:{defaultValue:u},onChange(Y){let te=Y.currentTarget.value,N=ie(Z.none,Y.nativeEvent);l?.(te,N),!T&&(v(te!==(w.initialValue??"")),x(te!==""),!Y.nativeEvent.defaultPrevented&&!N.isCanceled&&(S(C),_.change(te)))},onFocus(){D(!0)},onBlur(Y){if(R(!0),D(!1),y==="onBlur"){let te=Y.currentTarget.value;_.commit(te),T&&queueMicrotask(()=>{let N=_.inputRef.current?.value;N!==void 0&&N!==te&&N!==(w.initialValue??"")&&_.commit(N)})}},onKeyDown(Y){if(Y.currentTarget.tagName==="INPUT"&&Y.key==="Enter"){R(!0);let te=Y.currentTarget.value,N=Y.currentTarget.form;if(N&&N===E.current&&!Y.defaultPrevented){let V=Y.currentTarget,$=O.current;W.start(0,()=>{O.current===$&&_.commit(V.value)})}else _.commit(te)}}},f,Y=>_.getValidationProps(k,Y)],stateAttributesMapping:vt})});var fo=m(I(),1);var Wf=m(B(),1),Kf=function(t){let{children:n}=t,{validityData:r,invalid:o}=We(!1),i=fo.useMemo(()=>Wn(r,o),[r,o]),s=i.state.valid===!1,{transitionStatus:a}=fn(s),c=fo.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,Wf.jsx)(fo.Fragment,{children:n(c)})};var cs=m(I(),1);var mc=m(B(),1),Yf=cs.forwardRef(function(t,n){let{render:r,className:o,style:i,disabled:s=!1,...a}=t,{state:c,disabled:l}=We(!1),u=l||s,d={...c,disabled:u},g=cs.useMemo(()=>({disabled:u}),[u]),f=se("div",t,{ref:n,state:d,props:a,stateAttributesMapping:vt});return(0,mc.jsx)(os,{children:(0,mc.jsx)(lc.Provider,{value:g,children:f})})});var qf=m(I(),1);var Gf=m(B(),1),gc=qf.forwardRef(function(t,n){return(0,Gf.jsx)(Ye.Control,{ref:n,...t})});var Jf=m(I(),1);var Yn=m(I(),1);var mo="data-composite-item-active";function Xf(e){let{loopFocus:t=!0,orientation:n="both",grid:r,onLoop:o,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:c,enableHomeAndEndKeys:l=!1,stopEventPropagation:u,disabledIndices:d,modifierKeys:g=qt}=e,[f,p]=Yn.useState(0),h=r!=null,b=Yn.useRef(null),R=An(b,c),v=Yn.useRef([]),w=Yn.useRef(!1),x=Yn.useRef(null),y=s??f,_=F((C,L=!1)=>{if(x.current=v.current[C]??null,(a??p)(C),L){let M=v.current[C];rc(b.current,M,i,n)}}),S=F(C=>{if(C.size===0)return;if(w.current){let T=v.current,A=T.indexOf(x.current);if(A===-1){let q=T[y];!q||Bn(T,y,d)?_(Iw(T,d)):x.current=q}else A!==y&&_(A);return}w.current=!0;let L=Array.from(C.keys()),M=L.find(T=>T?.hasAttribute(mo))??null,U=M?C.get(M)?.index??-1:-1;if(U!==-1)_(U);else if(Bn(L,y,d)){let T=jn(L,{disabledIndices:d});oo(L,T)||_(T)}rc(b.current,M,i,n)});j(()=>{if(d==null||s!=null||!w.current)return;let C=v.current;if(Bn(C,y,d)){let L=jn(C,{disabledIndices:d});oo(C,L)||_(L)}},[d,s,y,v,_]);let E=F((C,L,M)=>o?o(C,L,M,v):M),O=F(C=>{let L=C.key===Bi||C.key===Ui;if(!Vp.has(C.key)||!l&&L||Lw(C,g)||!b.current)return;let U=i==="rtl",T=U?Vi:ji,A=U?ji:Vi,q=n==="vertical"?Fi:T,P=n==="vertical"?Di:A,D=Ee(C.nativeEvent);if(D!=null&&nc(D)&&!If(D)){let V=D.selectionStart,$=D.selectionEnd,H=D.value;if(V==null||C.shiftKey||V!==$||C.key!==P&&V<H.length||C.key!==q&&V>0)return}let W=y,z=ka(v,d),Y=Na(v,d);r!=null&&(W=r({disabledIndices:d,elementsRef:v,event:C,highlightedIndex:y,loopFocus:t,maxIndex:Y,minIndex:z,onLoop:E,orientation:n,rtl:U}));let te=n!=="vertical"&&C.key===T||n!=="horizontal"&&C.key===Fi,N=n!=="vertical"&&C.key===A||n!=="horizontal"&&C.key===Di;l&&(C.key===Bi?W=z:C.key===Ui&&(W=Y)),W===y&&(te||N)&&(t&&W===Y&&te?(W=z,o&&(W=o(C,y,W,v))):t&&W===z&&N?(W=Y,o&&(W=o(C,y,W,v))):W=jn(v.current,{startingIndex:W,decrement:N,disabledIndices:d})),W!==y&&!oo(v.current,W)&&(u&&C.stopPropagation(),(h||L||te||N)&&C.preventDefault(),_(W,!0),queueMicrotask(()=>{v.current[W]?.focus()}))});return{props:{ref:R,onFocus(C){let L=b.current,M=Ee(C.nativeEvent);!L||M==null||!nc(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:O},highlightedIndex:y,onHighlightedIndexChange:_,elementsRef:v,onMapChange:S,relayKeyboardEvent:O}}function Iw(e,t){let n=-1;for(let r=0;r<e.length;r+=1){let o=e[r];if(!(!o||Bn(e,r,t))){if(o.hasAttribute(mo))return r;n===-1&&(n=r)}}return Math.max(n,0)}function Lw(e,t){for(let n of jp)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var hc=m(B(),1);function Zf(e){let{render:t,className:n,style:r,refs:o=qt,props:i=qt,state:s=ge,stateAttributesMapping:a,highlightedIndex:c,onHighlightedIndexChange:l,orientation:u,grid:d,loopFocus:g,onLoop:f,enableHomeAndEndKeys:p,onMapChange:h,stopEventPropagation:b=!0,rootRef:R,disabledIndices:v,modifierKeys:w,highlightItemOnHover:x=!1,tag:y="div",..._}=e,S=wn(),{props:E,highlightedIndex:O,onHighlightedIndexChange:k,elementsRef:C,onMapChange:L,relayKeyboardEvent:M}=Xf({grid:d,loopFocus:g,onLoop:f,orientation:u,highlightedIndex:c,onHighlightedIndexChange:l,rootRef:R,stopEventPropagation:b,enableHomeAndEndKeys:p,direction:S,disabledIndices:v,modifierKeys:w}),U=se(y,e,{state:s,ref:o,props:[E,...i,_],stateAttributesMapping:a}),T=Jf.useMemo(()=>({highlightedIndex:O,onHighlightedIndexChange:k,highlightItemOnHover:x,relayKeyboardEvent:M}),[O,k,x,M]);return(0,hc.jsx)(ua.Provider,{value:T,children:(0,hc.jsx)(Qo,{elementsRef:C,onMapChange:A=>{h?.(A),L(A)},children:U})})}var ls=m(I(),1),Qf=m(dn(),1);var em=m(B(),1),tm=ls.forwardRef(function(t,n){let{children:r,container:o,className:i,render:s,style:a,...c}=t,{node:l,subtree:u}=Nd({container:o,ref:n,componentProps:t,elementProps:c});return!u&&!l?null:(0,em.jsxs)(ls.Fragment,{children:[u,l&&Qf.createPortal(r,l)]})});var us=m(I(),1),nm=m(so(),1);var Mw=()=>()=>{},Dw=()=>!0,Fw=()=>!1;function Vw(){return(0,nm.useSyncExternalStore)(Mw,Dw,Fw)}function jw(){let[e,t]=us.useState(!1);return us.useEffect(()=>{t(!0)},[]),e}var Bw=ln(18)?Vw:jw;function bc(){return!Bw()}var fO=m(I(),1);var rm=m(B(),1);function om(e){let{script:t}=e,{nonce:n}=Lf();return bc()?(0,rm.jsx)("script",{nonce:n,dangerouslySetInnerHTML:{__html:t},suppressHydrationWarning:!0}):null}var Ot={};Ue(Ot,{Indicator:()=>wm,List:()=>Cm,Panel:()=>Sm,Root:()=>cm,Tab:()=>lm});var Te=m(I(),1);var ds=m(I(),1),yc=ds.createContext(void 0);function Rn(){let e=ds.useContext(yc);if(e===void 0)throw new Error(ke(64));return e}var im="data-activation-direction";var $t={tabActivationDirection:e=>({[im]:e})};var vc=m(B(),1),cm=Te.forwardRef(function(t,n){let{className:r,defaultValue:o=0,onValueChange:i,orientation:s="horizontal",render:a,value:c,style:l,...u}=t,d=t.defaultValue!==void 0,g=Te.useRef([]),[f,p]=Te.useState(()=>new Map),[h,b]=Wu({controlled:c,default:o,name:"Tabs",state:"value"}),R=c!==void 0,[v,w]=Te.useState(()=>new Map),x=Te.useRef(void 0),y=Te.useCallback(G=>xc(v,G),[v]),[_,S]=Te.useState(()=>({previousValue:h,tabActivationDirection:"none"})),{previousValue:E,tabActivationDirection:O}=_,k=O,C=!1;E!==h&&(k=am(E,h,s,v),C=E!=null&&h!=null&&y(h)==null);let L=C?E:h,M=E!==L||O!==k;j(()=>{M&&S({previousValue:L,tabActivationDirection:k})},[L,M,k]);let U=F((G,ne)=>{let le=am(h,G,s,v);ne.activationDirection=le,i?.(G,ne),!ne.isCanceled&&b(()=>G)}),T=F((G,ne)=>{i?.(G,ie(ne,void 0,void 0,{activationDirection:"none"}))}),A=F((G,ne)=>(p(le=>{let be=new Map(le);return be.set(G,ne),be}),()=>{p(le=>{if(le.get(G)!==ne)return le;let be=new Map(le);return be.delete(G),be})})),q=Te.useCallback(G=>f.get(G),[f]),P=Te.useCallback(G=>{for(let ne of v.values())if(G===ne.value)return ne.id},[v]),D=Te.useMemo(()=>({getTabElementBySelectedValue:y,getTabIdByPanelValue:P,getTabPanelIdByValue:q,onValueChange:U,orientation:s,registerMountedTabPanel:A,setTabMap:w,tabActivationDirection:k,value:h}),[y,P,q,U,s,A,w,k,h]),W=Te.useMemo(()=>{for(let G of v.values())if(G.value===h)return G},[v,h]),z=Te.useMemo(()=>{for(let G of v.values())if(!G.disabled)return G.value},[v]),Y=Te.useRef(!d),te=Te.useRef(o),N=Te.useRef(d),V=Te.useRef(!1);j(()=>{if(R)return;function G(oe,me){b(()=>oe),S({previousValue:oe,tabActivationDirection:"none"}),T(oe,me),Y.current=!1}if(v.size===0){V.current&&h!==null&&!x.current?.isConnected&&G(null,Z.missing);return}V.current=!0,x.current=v.keys().next().value;let ne=W?.disabled,le=W==null&&h!==null;if(!ne&&h===te.current&&(N.current=!1),N.current&&ne&&h===te.current)return;let be=Y.current;if(ne||le){let oe=z??null;if(h===oe){Y.current=!1;return}let me=Z.missing;be?me=Z.initial:ne&&(me=Z.disabled),G(oe,me);return}be&&W!=null&&(T(h,Z.initial),Y.current=!1)},[z,R,T,W,b,v,h]);let H=se("div",t,{state:{orientation:s,tabActivationDirection:k},ref:n,props:u,stateAttributesMapping:$t});return(0,vc.jsx)(yc.Provider,{value:D,children:(0,vc.jsx)(Qo,{elementsRef:g,children:H})})});function xc(e,t){for(let[n,r]of e.entries())if(t===r.value)return n;return null}function am(e,t,n,r){if(e==null||t==null)return"none";let[o,i,s]=n==="horizontal"?["left","left","right"]:["top","up","down"],a=xc(r,e),c=xc(r,t);if(a==null||c==null)return a!==c&&(typeof e=="number"||typeof e=="string")&&typeof e==typeof t?t>e?s:i:"none";let l=a.getBoundingClientRect()[o],u=c.getBoundingClientRect()[o];return u<l?i:u>l?s:"none"}var tn=m(I(),1);var ps=m(I(),1),wc=ps.createContext(void 0);function fs(){let e=ps.useContext(wc);if(e===void 0)throw new Error(ke(65));return e}var lm=tn.forwardRef(function(t,n){let{className:r,disabled:o=!1,render:i,value:s,id:a,nativeButton:c=!0,style:l,...u}=t,{value:d,getTabPanelIdByValue:g,onValueChange:f,orientation:p,tabActivationDirection:h}=Rn(),{activateOnFocus:b,registerTabResizeObserverElement:R,tabsListElement:v}=fs(),{highlightedIndex:w,onHighlightedIndexChange:x}=hr(),y=$e(a),_=tn.useMemo(()=>({disabled:o,id:y,value:s}),[o,y,s]),{compositeProps:S,compositeRef:E,index:O}=vf({metadata:_}),k=s===d,C=tn.useRef(!1),L=tn.useRef(null),M=F(V=>{L.current?.(),L.current=V?R(V):null});j(()=>{if(C.current){C.current=!1;return}if(!(k&&O>-1&&w!==O))return;let V=v;if(V!=null){let $=yr(Ce(V));if($&&de(V,$))return}o||x(O)},[k,O,w,x,o,v]);let{getButtonProps:U,buttonRef:T}=Jr({disabled:o,native:c,focusableWhenDisabled:!0}),A=g(s),q=tn.useRef(!1),P=tn.useRef(!1);function D(V){f(s,ie(Z.none,V.nativeEvent,void 0,{activationDirection:"none"}))}function W(V){k||o||D(V)}function z(V){k||o||b&&(!q.current||P.current)&&D(V)}function Y(V){if(k||o)return;q.current=!0,P.current=V.button===0;let $=Ce(V.currentTarget);function H(){q.current=!1,P.current=!1,$.removeEventListener("pointerup",H),$.removeEventListener("pointercancel",H)}$.addEventListener("pointerup",H),$.addEventListener("pointercancel",H)}return se("button",t,{state:{disabled:o,active:k,orientation:p,tabActivationDirection:h},ref:[n,T,E,M],props:[S,{role:"tab","aria-controls":A,"aria-selected":k,id:y,onClick:W,onFocus:z,onPointerDown:Y,[mo]:k?"":void 0,onKeyDownCapture(){C.current=!0}},u,U],stateAttributesMapping:$t})});var Tr=m(I(),1);var um="--active-tab-left",dm="--active-tab-right",pm="--active-tab-top",fm="--active-tab-bottom",mm="--active-tab-width",gm="--active-tab-height";var ms=m(B(),1),bm,Uw={...$t,activeTabPosition:()=>null,activeTabSize:()=>null},ym=2,wm=Tr.forwardRef(function(t,n){let{className:r,render:o,renderBeforeHydration:i=!1,style:s,...a}=t,{getTabElementBySelectedValue:c,orientation:l,tabActivationDirection:u,value:d}=Rn(),{tabsListElement:g,registerIndicatorUpdateListener:f}=fs(),p=mr();Tr.useEffect(()=>f(p),[f,p]);let h=0,b=0,R=0,v=0,w=0,x=0,y=!1;if(d!=null&&g!=null){let L=c(d);if(L!=null){y=!0;let{width:M,height:U}=Cr(L),{width:T,height:A}=Cr(g),q=L.getBoundingClientRect(),P=g.getBoundingClientRect(),D=T>0?P.width/T:1,W=A>0?P.height/A:1,z=Hw(L,g);h=z.left,R=z.top;let Y=(q.left-P.left)/D+g.scrollLeft-g.clientLeft,te=(q.top-P.top)/W+g.scrollTop-g.clientTop,N=$w(L);Math.abs(Y-N.x-h)<=ym&&Math.abs(te-N.y-R)<=ym&&(h=Y,R=te),w=M,x=U,b=g.scrollWidth-h-w,v=g.scrollHeight-R-x}}let _=y?{left:h,right:b,top:R,bottom:v}:null,S=y?{width:w,height:x}:null,E=y?{[um]:`${h}px`,[dm]:`${b}px`,[pm]:`${R}px`,[fm]:`${v}px`,[mm]:`${w}px`,[gm]:`${x}px`}:void 0,O=y&&w>0&&x>0,C=se("span",t,{state:{orientation:l,activeTabPosition:_,activeTabSize:S,tabActivationDirection:u},ref:n,props:[{role:"presentation",style:E,hidden:!O},a,{suppressHydrationWarning:!0}],stateAttributesMapping:Uw});return d==null?null:(0,ms.jsxs)(Tr.Fragment,{children:[C,i&&(bm||(bm=(0,ms.jsx)(om,{script:""})))]})});function Hw(e,t){let n=vm(e),r=vm(t),o=n.left-r.left-t.clientLeft,i=n.top-r.top-t.clientTop,s=lt(e);for(;we(s)&&s!==t&&!yt(s);)o-=s.scrollLeft,i-=s.scrollTop,s=lt(s);return{left:o,top:i}}function vm(e){let t=0,n=0,r=e;for(;r!=null;){t+=r.offsetLeft,n+=r.offsetTop;let o=r.offsetParent;o!=null&&(t+=o.clientLeft,n+=o.clientTop),r=o}return{left:t,top:n}}function $w(e){let t=he(e).getComputedStyle(e),{x:n,y:r}=Mf(e,t),o=n,i=r,{translate:s}=t;if(s&&s!=="none"){let a=s.split(" ");o+=xm(a[0],e.offsetWidth),i+=xm(a[1],e.offsetHeight)}return{x:o,y:i}}function xm(e,t){if(!e)return 0;let n=parseFloat(e);return Number.isFinite(n)?e.endsWith("%")?n/100*t:n:0}var gs=m(I(),1);var _m="data-index";var aI=dr.startingStyle,cI=dr.endingStyle;var zw={...$t,...fr},Sm=gs.forwardRef(function(t,n){let{className:r,value:o,render:i,keepMounted:s=!1,style:a,...c}=t,{value:l,getTabIdByPanelValue:u,orientation:d,tabActivationDirection:g,registerMountedTabPanel:f}=Rn(),p=$e(),{ref:h,index:b}=ni(),R=o===l,{mounted:v,transitionStatus:w,setMounted:x}=fn(R),y=!v,_=u(o),S={hidden:y,orientation:d,tabActivationDirection:g,transitionStatus:w},E=gs.useRef(null),O=se("div",t,{state:S,ref:[n,h,E],props:[{"aria-labelledby":_,hidden:y,id:p,role:"tabpanel",tabIndex:R?0:-1,inert:Hi(!R),[_m]:b},c],stateAttributesMapping:zw});return pn({open:R,ref:E,onComplete(){R||x(!1)}}),j(()=>{if(!(p==null||y&&!s))return f(o,p)},[y,s,o,p,f]),s||v?O:null});var At=m(I(),1);var _c=m(B(),1),Cm=At.forwardRef(function(t,n){let{activateOnFocus:r=!1,className:o,loopFocus:i=!0,render:s,style:a,...c}=t,{orientation:l,setTabMap:u,tabActivationDirection:d}=Rn(),[g,f]=At.useState(0),[p,h]=At.useState(null),b=At.useRef(new Set),R=At.useRef(new Set),v=At.useRef(null);j(()=>{if(typeof ResizeObserver>"u")return;let E=new ResizeObserver(()=>{b.current.forEach(O=>{O()})});return v.current=E,p&&E.observe(p),R.current.forEach(O=>{E.observe(O)}),()=>{E.disconnect(),v.current=null}},[p]);let w=F(E=>(b.current.add(E),()=>{b.current.delete(E)})),x=F(E=>(R.current.add(E),v.current?.observe(E),()=>{R.current.delete(E),v.current?.unobserve(E)})),y={orientation:l,tabActivationDirection:d},_={"aria-orientation":l==="vertical"?"vertical":void 0,role:"tablist"},S=At.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:w,registerTabResizeObserverElement:x,tabsListElement:p}),[r,w,x,p]);return(0,_c.jsx)(wc.Provider,{value:S,children:(0,_c.jsx)(Zf,{render:s,className:o,style:a,state:y,refs:[n,h],props:[_,c],stateAttributesMapping:$t,highlightedIndex:g,enableHomeAndEndKeys:!0,loopFocus:i,orientation:l,onHighlightedIndexChange:f,onMapChange:u,disabledIndices:qt})})});var _t={};Ue(_t,{Arrow:()=>zm,Handle:()=>ho,Popup:()=>Hm,Portal:()=>Vm,Positioner:()=>Bm,Provider:()=>Km,Root:()=>Am,Trigger:()=>Mm,Viewport:()=>qm,createHandle:()=>Gm});var kr=m(I(),1);var hs=m(I(),1),Rc=hs.createContext(void 0);function wt(e){let t=hs.useContext(Rc);if(t===void 0&&!e)throw new Error(ke(72));return t}var Em=m(I(),1);var Tm={...sp,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},bs=class extends vn{constructor(t,n,r){let o=new io;super(Nm(t,o,n,r),Pm(o),Tm)}setOpen=(t,n)=>{jd(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ie(Z.triggerPress,t))}};function km(){let e=new io,t=new Li(Object.freeze(Nm(void 0,e)),Object.freeze(Pm(e)),Tm);return Object.assign(t,{setOpen:ue,cancelPendingOpen:ue})}function Nm(e,t,n,r=!1){return{...op(t,n,r),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function Pm(e){return{popupRef:Em.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var go=m(B(),1),Am=Fa(function(t){let{disabled:n=!1,defaultOpen:r=!1,open:o,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:c,onOpenChangeComplete:l,handle:u,triggerId:d,defaultTriggerId:g=null,children:f}=t,p=Fd((C,L)=>new bs({open:r,openProp:o,activeTriggerId:g,triggerIdProp:d},C,L));p.useControlledProp("openProp",o),p.useControlledProp("triggerIdProp",d),p.useContextCallback("onOpenChange",c),p.useContextCallback("onOpenChangeComplete",l);let h=p.useState("open"),b=!n&&h,R=p.useState("activeTriggerId"),v=p.useState("mounted"),w=p.useState("payload");p.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Ud(p,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:x,transitionStatus:y}=Hd(b,p),_=p.useState("isInstantPhase"),S=p.useState("instantType"),E=p.useState("lastOpenChangeReason"),O=kr.useRef(null);j(()=>{h&&n&&p.setOpen(!1,ie(Z.disabled))},[h,n,p]),j(()=>{y==="ending"&&E===Z.none||y!=="ending"&&_?(S!=="delay"&&(O.current=S),p.set("instantType","delay")):O.current!==null&&(p.set("instantType",O.current),O.current=null)},[y,_,E,S,p]),j(()=>{b&&R==null&&p.set("payload",void 0)},[p,R,b]),kr.useImperativeHandle(a,()=>({unmount:x,close:()=>p.setOpen(!1,ie(Z.imperativeAction))}),[x,p]);let k=b||v||!n&&s!=="none";return(0,go.jsxs)(Rc.Provider,{value:p,children:[u&&(0,go.jsx)(Vd,{handle:u,store:p}),k&&(0,go.jsx)(Ww,{store:p,disabled:n,trackCursorAxis:s}),typeof f=="function"?f({payload:w}):f]})});function Ww({store:e,disabled:t,trackCursorAxis:n}){let r=e.useState("floatingRootContext"),o=Aa(r,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Pa(r,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=kr.useMemo(()=>ve(i.reference,o.reference),[i.reference,o.reference]);return $d(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:o.floating??ge}),null}var vs=m(I(),1);var ys=m(I(),1),Sc=ys.createContext(void 0);function Om(){return ys.useContext(Sc)}var Im="data-base-ui-tooltip-trigger";function Lm(e){let t=Ee(e);return re(t)?t:null}var Mm=ep(function(t,n){let{render:r,className:o,style:i,handle:s,payload:a,disabled:c,delay:l,closeOnClick:u=!0,closeDelay:d,id:g,...f}=t,p=wt(!0),b=cp(s)??p;if(!b)throw new Error(ke(82));let R=$e(g),v=b.useState("isTriggerActive",R),w=b.useState("isOpenedByTrigger",R),x=b.useState("floatingRootContext"),y=vs.useRef(null),_=d??0,{registerTrigger:S,isMountedByThisTrigger:E}=Bd(R,y,b,{payload:a,closeOnClick:u,closeDelay:_}),O=Om(),{activeIdRef:k,delayRef:C,isInstantPhase:L,hasProvider:M}=Ta(x,{open:w}),U=_r(x);b.useSyncedValue("isInstantPhase",L);let T=b.useState("disabled"),A=c??T,q=Qe(A),P=b.useState("trackCursorAxis"),D=b.useState("disableHoverablePopup"),W=vs.useRef(!1),z=He(),Y=vs.useRef(void 0);function te(){return M&&k.current!=null?0:l??O??600}function N(oe){let me=y.current;if(!me||!oe)return!1;let Se=Zt(oe,`[${Im}]`);return Se!==null&&Se!==me&&de(me,Se)}function V(oe){let me=N(oe);return W.current=me,me&&(U.openChangeTimeout.clear(),U.restTimeout.clear(),U.restTimeoutPending=!1,z.clear()),me}let $=Wa(x,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!D&&P!=="both"?Ka():null,restMs:te,delay(){return d==null&&M?{close:kt(C.current,"close")}:{close:_}},triggerElementRef:y,isActiveTrigger:v,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!W.current}}),H=Ua(x,{enabled:!A}).reference,G=oe=>{let me=W.current,Se=Lm(oe),it=V(Se),Oe=y.current,Mt=Oe&&Se&&de(Oe,Se);if(it&&b.select("open")&&b.select("lastOpenChangeReason")===Z.triggerHover){b.setOpen(!1,ie(Z.triggerHover,oe));return}if(me&&!it&&Mt&&!q.current&&!b.select("open")&&Oe&&Jt(Y.current)){let sn=()=>{!W.current&&!q.current&&!b.select("open")&&b.setOpen(!0,ie(Z.triggerHover,oe,Oe))},st=te();st===0?(z.clear(),sn()):z.start(st,sn)}},ne=b.useState("appliedTriggerProps",E||P!=="none");return se("button",t,{state:{open:w},ref:[n,S,y],props:[$,H,ne,{onMouseOver(oe){G(oe.nativeEvent)},onFocus(oe){N(Lm(oe.nativeEvent))&&oe.preventBaseUIHandler()},onMouseLeave(){W.current=!1,z.clear(),Y.current=void 0},onPointerEnter(oe){Y.current=oe.pointerType},onPointerDown(oe){Y.current=oe.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(oe.nativeEvent)},onClick(oe){u&&!b.select("open")&&b.cancelPendingOpen(oe.nativeEvent)},id:R,[Qr]:A?"":void 0,[Im]:A?void 0:""},f],stateAttributesMapping:pd})});var Fm=m(I(),1);var xs=m(I(),1),Cc=xs.createContext(void 0);function Dm(){let e=xs.useContext(Cc);if(e===void 0)throw new Error(ke(70));return e}var Ec=m(B(),1),Vm=Fm.forwardRef(function(t,n){let{keepMounted:r=!1,...o}=t;return wt().useState("mounted")||r?(0,Ec.jsx)(Cc.Provider,{value:r,children:(0,Ec.jsx)(tm,{ref:n,...o})}):null});var _s=m(I(),1);var ws=m(I(),1),Tc=ws.createContext(void 0);function Nr(){let e=ws.useContext(Tc);if(e===void 0)throw new Error(ke(71));return e}var jm=m(B(),1),Bm=_s.forwardRef(function(t,n){let{render:r,className:o,anchor:i,positionMethod:s="absolute",side:a="top",align:c="center",sideOffset:l=0,alignOffset:u=0,collisionBoundary:d="clipping-ancestors",collisionPadding:g=5,arrowPadding:f=5,sticky:p=!1,disableAnchorTracking:h=!1,collisionAvoidance:b=Ed,style:R,...v}=t,w=wt(),x=Dm(),y=w.useState("open"),_=w.useState("mounted"),S=w.useState("trackCursorAxis"),E=w.useState("disableHoverablePopup"),O=w.useState("floatingRootContext"),k=w.useState("instantType"),C=w.useState("transitionStatus"),L=w.useState("adaptiveOrigin"),M=uf({anchor:i,positionMethod:s,floatingRootContext:O,mounted:_,side:a,sideOffset:l,align:c,alignOffset:u,collisionBoundary:d,collisionPadding:g,sticky:p,arrowPadding:f,disableAnchorTracking:h,keepMounted:x,collisionAvoidance:b,adaptiveOrigin:L}),U=_s.useMemo(()=>({open:y,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:S!=="none"?"tracking-cursor":k}),[y,M.side,M.align,M.anchorHidden,S,k]),T=df(t,U,{styles:M.positionerStyles,transitionStatus:C,props:v,refs:[n,w.useStateSetter("positionerElement")],hidden:!_,inert:!y||S==="both"||E});return(0,jm.jsx)(Tc.Provider,{value:M,children:T})});var Um=m(I(),1);var Hm=Um.forwardRef(function(t,n){let{render:r,className:o,style:i,...s}=t,a=wt(),{side:c,align:l}=Nr(),u=a.useState("open"),d=a.useState("instantType"),g=a.useState("transitionStatus"),f=a.useState("popupProps"),p=a.useState("floatingRootContext"),h=a.useState("disabled"),b=a.useState("closeDelay");pn({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),za(p,{enabled:!h,closeDelay:b});let R=a.useStateSetter("popupElement");return se("div",t,{state:{open:u,side:c,align:l,instant:d,transitionStatus:g},ref:[n,a.context.popupRef,R],props:[Dd,f,Gi(g),s],stateAttributesMapping:fd})});var $m=m(I(),1);var zm=$m.forwardRef(function(t,n){let{render:r,className:o,style:i,...s}=t,a=wt(),{arrowRef:c,side:l,align:u,arrowUncentered:d,arrowStyles:g}=Nr(),f=a.useState("open"),p=a.useState("instantType");return se("div",t,{state:{open:f,side:l,align:u,uncentered:d,instant:p},ref:[n,c],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Zr})});var Wm=m(I(),1);var kc=m(B(),1),Km=function(t){let{delay:n,closeDelay:r,timeout:o=400}=t,i=Wm.useMemo(()=>({open:n,close:r}),[n,r]);return(0,kc.jsx)(Sc.Provider,{value:n,children:(0,kc.jsx)(Ea,{delay:i,timeoutMs:o,children:t.children})})};var Ym=m(I(),1);var qm=Ym.forwardRef(function(t,n){let{render:r,className:o,style:i,children:s,...a}=t,c=wt(),l=Nr(),u=c.useState("instantType"),{children:d,state:g}=Of({store:c,side:l.side,children:s}),f={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:u};return se("div",t,{state:f,ref:n,props:[a,{children:d}],stateAttributesMapping:Af})});var ho=class extends vi{constructor(){super(km(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Gm(){return new ho}function Pe(e){return se(e.defaultTagName??"div",e,e)}var Rs=m(J(),1),ng=m(Rt(),1);import{speak as t_}from"@wordpress/a11y";var Qm=m(J(),1);var Nc="data-wp-hash";function Pc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yw(document)),e.__wpStyleRuntime}function Kw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Nc}]`))if(n.getAttribute(Nc)===t)return!0;return!1}function Zm(e,t,n){if(!e.head)return;let r=Pc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Kw(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Nc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Yw(e){let t=Pc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Zm(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qw(e,t){let n=Pc();n.styles.set(e,t);for(let r of n.documents.keys())Zm(r,e,t)}typeof process>"u",qw("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var Ac={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var Oc=m(B(),1),Gn=(0,Qm.forwardRef)(function({className:t,color:n,style:r,...o},i){return(0,Oc.jsx)("svg",{className:K(Ac.spinner,t),style:n===void 0?r:{...r,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...o,ref:i,children:(0,Oc.jsx)("path",{className:Ac.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var Ic="data-wp-hash";function Lc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xw(document)),e.__wpStyleRuntime}function Gw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ic}]`))if(n.getAttribute(Ic)===t)return!0;return!1}function eg(e,t,n){if(!e.head)return;let r=Lc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Gw(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ic,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Xw(e){let t=Lc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)eg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jw(e,t){let n=Lc();n.styles.set(e,t);for(let r of n.documents.keys())eg(r,e,t)}typeof process>"u",Jw("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var nt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var Mc="data-wp-hash";function Dc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qw(document)),e.__wpStyleRuntime}function Zw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Mc}]`))if(n.getAttribute(Mc)===t)return!0;return!1}function tg(e,t,n){if(!e.head)return;let r=Dc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Zw(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Mc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Qw(e){let t=Dc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)tg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function e_(e,t){let n=Dc();n.styles.set(e,t);for(let r of n.documents.keys())tg(r,e,t)}typeof process>"u",e_("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Sn={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Ss=m(B(),1),rg=(0,Rs.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:c=(0,ng.__)("Loading"),children:l,...u},d){let g=K(Me.button,bt["box-sizing"],Sn["outset-ring--focus-except-active"],n!=="unstyled"&&nt.button,nt[`is-${t}`],nt[`is-${n}`],nt[`is-${r}`],a&&nt["is-loading"],o);return(0,Rs.useEffect)(()=>{a&&c&&t_(c)},[a,c]),(0,Ss.jsxs)(cc,{ref:d,className:g,focusableWhenDisabled:i,disabled:s??a,...u,children:[l,a&&n!=="unstyled"&&(0,Ss.jsx)(Gn,{className:nt.spinner})]})});var cg=m(J(),1);var ig=m(J(),1),sg=m(Cn(),1),ag=m(B(),1),It=(0,ig.forwardRef)(function({icon:t,size:n=24,style:r,...o},i){let s=t.props.style||r?{...t.props.style,...r}:void 0;return(0,ag.jsx)(sg.SVG,{ref:i,...t.props,...o,...s?{style:s}:{},width:n,height:n})});var lg=m(B(),1),bo=(0,cg.forwardRef)(function({className:t,icon:n,...r},o){return(0,lg.jsx)(It,{ref:o,icon:n,className:K(nt.icon,t),size:24,...r})});bo.displayName="Button.Icon";var rt=Object.assign(rg,{Icon:bo});var Cs=m(Cn(),1),Fc=m(B(),1),Vc=(0,Fc.jsx)(Cs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Fc.jsx)(Cs.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})});var Es=m(Cn(),1),jc=m(B(),1),Bc=(0,jc.jsx)(Es.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jc.jsx)(Es.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})});var Ts=m(Cn(),1),Uc=m(B(),1),Hc=(0,Uc.jsx)(Ts.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Uc.jsx)(Ts.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})});var yo=m(Cn(),1),vo=m(B(),1),$c=(0,vo.jsxs)(yo.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vo.jsx)(yo.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,vo.jsx)(yo.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]});var ks=m(Cn(),1),zc=m(B(),1),Wc=(0,zc.jsx)(ks.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zc.jsx)(ks.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})});var xo=m(Cn(),1),wo=m(B(),1),Kc=(0,wo.jsxs)(xo.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wo.jsx)(xo.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,wo.jsx)(xo.Path,{d:"M9 12L11 14L15 10"})]});var _o=m(J(),1),Ps=m(Rt(),1);var pg=m(J(),1);var Yc="data-wp-hash";function qc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&r_(document)),e.__wpStyleRuntime}function n_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Yc}]`))if(n.getAttribute(Yc)===t)return!0;return!1}function ug(e,t,n){if(!e.head)return;let r=qc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(n_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Yc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function r_(e){let t=qc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ug(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function o_(e,t){let n=qc();n.styles.set(e,t);for(let r of n.documents.keys())ug(r,e,t)}typeof process>"u",o_("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var dg={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var nn=(0,pg.forwardRef)(function({render:t,...n},r){return Pe({render:t,ref:r,props:ve({className:dg["visually-hidden"]},n,{"data-visually-hidden":""})})});var Ns=m(B(),1);function fg({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let r=(0,_o.useId)(),o=n?r:void 0;return{descriptionId:o,targetProps:{"aria-describedby":[e,o].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var mg=(0,_o.forwardRef)(function({descriptionId:t,shortcut:n},r){return(0,Ns.jsx)(nn,{id:t,"aria-hidden":"true",render:(0,Ns.jsx)("span",{ref:r}),children:(0,Ps.sprintf)((0,Ps.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),gg=(0,_o.forwardRef)(function({className:t,shortcut:n},r){return(0,Ns.jsx)("span",{ref:r,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var bg=m(J(),1);var Gc="data-wp-hash";function Xc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&s_(document)),e.__wpStyleRuntime}function i_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Gc}]`))if(n.getAttribute(Gc)===t)return!0;return!1}function hg(e,t,n){if(!e.head)return;let r=Xc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(i_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Gc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function s_(e){let t=Xc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)hg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function a_(e,t){let n=Xc();n.styles.set(e,t);for(let r of n.documents.keys())hg(r,e,t)}typeof process>"u",a_("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Jc={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var pt=(0,bg.forwardRef)(function({variant:t="body-md",render:n,className:r,...o},i){return Pe({render:n,defaultTagName:"span",ref:i,props:ve(o,{className:K(Jc.text,Me.heading,Me.p,Jc[t],r)})})});var yg=m(J(),1);function Zc(e,t,n){return(0,yg.cloneElement)(e??t,{children:n})}var Qc="data-wp-hash";function el(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&l_(document)),e.__wpStyleRuntime}function c_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Qc}]`))if(n.getAttribute(Qc)===t)return!0;return!1}function vg(e,t,n){if(!e.head)return;let r=el(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(c_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Qc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function l_(e){let t=el();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)vg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function u_(e,t){let n=el();n.styles.set(e,t);for(let r of n.documents.keys())vg(r,e,t)}typeof process>"u",u_("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var tl={slot:"_9e7887c25dedb459__slot"};var xg="data-wp-compat-overlay-slot";function d_(){return typeof document>"u"?null:document}function p_(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var zt=null;function nl(e){return e.setAttribute("aria-hidden","false"),e}function f_(e){let t=e.createElement("div");return t.setAttribute(xg,""),tl.slot&&t.classList.add(tl.slot),e.body.appendChild(t),t}function wg(){if(typeof window>"u"||!p_()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=d_();if(!e||!e.body)return;if(zt&&zt.ownerDocument===e&&zt.isConnected)return nl(zt);let t=e.querySelector(`[${xg}]`);return t instanceof HTMLDivElement?(zt=nl(t),zt):(zt?.isConnected&&zt.remove(),zt=nl(f_(e)),zt)}var _g=m(Rt(),1),Rg=m(B(),1);function As({children:e}){return(0,Rg.jsx)(ts,{direction:(0,_g.isRTL)()?"rtl":"ltr",children:e})}var Ag=m(J(),1);var Sg=m(J(),1);var Cg=m(B(),1),Eg=(0,Sg.forwardRef)(function({container:t,...n},r){return(0,Cg.jsx)(_t.Portal,{container:t===void 0?wg():t,...n,ref:r})});var kg=m(J(),1);var rl="data-wp-hash";function ol(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&g_(document)),e.__wpStyleRuntime}function m_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${rl}]`))if(n.getAttribute(rl)===t)return!0;return!1}function Tg(e,t,n){if(!e.head)return;let r=ol(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(m_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(rl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function g_(e){let t=ol();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Tg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function h_(e,t){let n=ol();n.styles.set(e,t);for(let r of n.documents.keys())Tg(r,e,t)}typeof process>"u",h_("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var Os={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var Ng=m(B(),1),Pg=(0,kg.forwardRef)(function({align:t="center",className:n,side:r="top",sideOffset:o=4,...i},s){return(0,Ng.jsx)(_t.Positioner,{ref:s,align:t,side:r,sideOffset:o,...i,className:K(bt["box-sizing"],Os.positioner,n)})});var Is=m(B(),1),il=(0,Ag.forwardRef)(function({portal:t,positioner:n,children:r,className:o,...i},s){let a=(0,Is.jsx)(_t.Popup,{ref:s,className:K(Os.popup,o),...i,children:r}),c=Zc(n,(0,Is.jsx)(Pg,{}),a);return Zc(t,(0,Is.jsx)(Eg,{}),c)});var Og=m(J(),1),Ig=m(B(),1),sl=(0,Og.forwardRef)(function(t,n){return(0,Ig.jsx)(_t.Trigger,{ref:n,...t})});var al=m(B(),1);function cl(e){return(0,al.jsx)(As,{children:(0,al.jsx)(_t.Root,{...e})})}var Mg=m(J(),1),Dg=m(Rt(),1);var ll="data-wp-hash";function ul(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&v_(document)),e.__wpStyleRuntime}function y_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ll}]`))if(n.getAttribute(ll)===t)return!0;return!1}function Lg(e,t,n){if(!e.head)return;let r=ul(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(y_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ll,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function v_(e){let t=ul();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Lg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function x_(e,t){let n=ul();n.styles.set(e,t);for(let r of n.documents.keys())Lg(r,e,t)}typeof process>"u",x_("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var Xn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Jn=m(B(),1),Zn=(0,Mg.forwardRef)(function({children:t,variant:n="default",tone:r="brand",openInNewTab:o=!1,target:i,render:s,className:a,...c},l){let u=o||/^_blank$/i.test(i??"");return Pe({render:s,defaultTagName:"a",ref:l,props:ve(c,{className:K(Me.a,bt["box-sizing"],Sn["outset-ring--focus-except-active"],n!=="unstyled"&&Xn.link,n!=="unstyled"&&u&&Xn["link-with-icon"],n!=="unstyled"&&Xn[`is-${r}`],n==="unstyled"&&Xn["is-unstyled"],a),target:i??(o?"_blank":void 0),children:(0,Jn.jsxs)(Jn.Fragment,{children:[u&&n!=="unstyled"?(0,Jn.jsx)("span",{className:Xn["link-contents"],children:t}):t,u&&(0,Jn.jsx)("span",{className:Xn["link-icon"],role:"img","aria-label":(0,Dg.__)("(opens in a new tab)")})]})})})});var jg=m(J(),1);var dl="data-wp-hash";function pl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&__(document)),e.__wpStyleRuntime}function w_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dl}]`))if(n.getAttribute(dl)===t)return!0;return!1}function Fg(e,t,n){if(!e.head)return;let r=pl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(w_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(dl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function __(e){let t=pl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Fg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function R_(e,t){let n=pl();n.styles.set(e,t);for(let r of n.documents.keys())Fg(r,e,t)}typeof process>"u",R_("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var Vg={stack:"_8e8e79c1a2eec43b__stack"};var S_={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Ro=(0,jg.forwardRef)(function({direction:t,gap:n,align:r,justify:o,wrap:i,render:s,...a},c){let l={gap:n&&S_[n],alignItems:r,justifyContent:o,flexDirection:t,flexWrap:i};return Pe({render:s,ref:c,props:ve(a,{style:l,className:Vg.stack})})});var Ug=m(J(),1);var fl="data-wp-hash";function ml(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&E_(document)),e.__wpStyleRuntime}function C_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fl}]`))if(n.getAttribute(fl)===t)return!0;return!1}function Bg(e,t,n){if(!e.head)return;let r=ml(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(C_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(fl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function E_(e){let t=ml();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Bg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function T_(e,t){let n=ml();n.styles.set(e,t);for(let r of n.documents.keys())Bg(r,e,t)}typeof process>"u",T_("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var gl={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var St=m(B(),1),hl=(0,Ug.forwardRef)(function({label:t,className:n,children:r,disabled:o,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:c,positioner:l,"aria-describedby":u,"aria-keyshortcuts":d,...g},f){let p=K(gl["icon-button"],n),{descriptionId:h,targetProps:b}=fg({"aria-describedby":u,"aria-keyshortcuts":d,shortcut:c});return(0,St.jsxs)(cl,{children:[(0,St.jsxs)(sl,{ref:f,...b,disabled:o&&!i,render:(0,St.jsx)(rt,{...g,size:a,"aria-label":t,disabled:o,focusableWhenDisabled:i}),className:p,children:[(0,St.jsx)(It,{icon:s,size:24,className:gl.icon}),c&&h&&(0,St.jsx)(mg,{descriptionId:h,shortcut:c})]}),(0,St.jsxs)(il,{positioner:l,children:[t,c&&(0,St.jsxs)(St.Fragment,{children:[" ",(0,St.jsx)(gg,{shortcut:c})]})]})]})});var Hg=m(qn(),1),Qn=m(J(),1);function $g(e){let t=(0,Hg.useEvent)(e),n=(0,Qn.useRef)(null),r=(0,Qn.useRef)(!1),o=(0,Qn.useCallback)(()=>{r.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Qn.useEffect)(()=>(r.current=!1,()=>{r.current=!0,n.current&&clearTimeout(n.current)}),[]),o}var So={};Ue(So,{Actions:()=>th,Description:()=>Qg,Icon:()=>Gg,Root:()=>Kg,Title:()=>Jg,Visual:()=>Ls});var Wg=m(J(),1);var bl="data-wp-hash";function yl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&N_(document)),e.__wpStyleRuntime}function k_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${bl}]`))if(n.getAttribute(bl)===t)return!0;return!1}function zg(e,t,n){if(!e.head)return;let r=yl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(k_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(bl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function N_(e){let t=yl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)zg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function P_(e,t){let n=yl();n.styles.set(e,t);for(let r of n.documents.keys())zg(r,e,t)}typeof process>"u",P_("bf8cc785d1",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._5f7db30941de28a4__root{text-wrap:balance;align-items:center;color:var(--wpds-color-foreground-content-neutral,#1e1e1e);display:flex;flex-direction:column;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);gap:var(--wpds-dimension-gap-xs,4px);max-width:var(--wpds-dimension-surface-width-sm,320px);text-align:center}.dde48c3787485ab8__visual{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;justify-content:center;line-height:1;margin-block-end:var(--wpds-dimension-gap-xs,4px)}.c1bd14c4506e8867__icon{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:1px solid var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);border-radius:50%;padding:var(--wpds-dimension-padding-xs,4px)}._4811b2db6b49acd4__title{margin:0}.c0517cde523a2ff3__description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin:0}._5938278e518844cf__actions{align-items:center;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);margin-block-start:var(--wpds-dimension-gap-md,12px);@media (min-width:480px){flex-direction:row;justify-content:center}}}@layer compositions{._4811b2db6b49acd4__title,.c0517cde523a2ff3__description{text-wrap:balance}}}');var Ct={root:"_5f7db30941de28a4__root",visual:"dde48c3787485ab8__visual",icon:"c1bd14c4506e8867__icon",title:"_4811b2db6b49acd4__title",description:"c0517cde523a2ff3__description",actions:"_5938278e518844cf__actions"};var Kg=(0,Wg.forwardRef)(function({render:t,...n},r){let o=K(Ct.root);return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Yg=m(J(),1);var Ls=(0,Yg.forwardRef)(function({render:t,...n},r){let o=K(Ct.visual);return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var qg=m(J(),1);var vl=m(B(),1),Gg=(0,qg.forwardRef)(function({icon:t,className:n,...r},o){return(0,vl.jsx)(Ls,{ref:o,className:K(Ct.icon,n),...r,children:(0,vl.jsx)(It,{icon:t})})});var Xg=m(J(),1);var xl=m(B(),1),A_=(0,xl.jsx)("h2",{}),Jg=(0,Xg.forwardRef)(function({render:t=A_,className:n,children:r,...o},i){return(0,xl.jsx)(pt,{ref:i,variant:"heading-lg",render:t,className:K(Ct.title,n),...o,children:r})});var Zg=m(J(),1);var wl=m(B(),1),O_=(0,wl.jsx)("p",{}),Qg=(0,Zg.forwardRef)(function({render:t=O_,className:n,children:r,...o},i){return(0,wl.jsx)(pt,{ref:i,variant:"body-md",render:t,className:K(Ct.description,n),...o,children:r})});var eh=m(J(),1);var th=(0,eh.forwardRef)(function({render:t,...n},r){let o=K(Ct.actions);return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Ms={};Ue(Ms,{ActionButton:()=>_h,ActionButtonLink:()=>Ih,ActionLink:()=>Mh,Actions:()=>gh,CloseIconButton:()=>vh,Description:()=>fh,List:()=>ah,Root:()=>oh,Title:()=>uh});var rh=m(J(),1);var _l="data-wp-hash";function Rl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&L_(document)),e.__wpStyleRuntime}function I_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_l}]`))if(n.getAttribute(_l)===t)return!0;return!1}function nh(e,t,n){if(!e.head)return;let r=Rl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(I_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(_l,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function L_(e){let t=Rl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)nh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function M_(e,t){let n=Rl();n.styles.set(e,t);for(let r of n.documents.keys())nh(r,e,t)}typeof process>"u",M_("7f409b5974","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");var Re={notice:"_4fcc3ec10785101f__notice",icon:"_74ca1ccd439025f4__icon",description:"f19c24799aecdfc5__description",actions:"_100c5d3a700ec2ac__actions",title:"_50e4e4eddbe03cd8__title","action-button":"_7c7ec66a1dc6b297__action-button","action-link":"_4691919b558484f8__action-link","close-icon":"_90875e884ded854f__close-icon","is-info":"ce72fd4cad1504e2__is-info","is-warning":"a5920c712fea2eaa__is-warning","is-success":"_142aecffdc313859__is-success","is-error":"dc5849c75608480d__is-error"};var Pr=m(B(),1),D_={neutral:null,info:Wc,warning:Vc,success:Kc,error:Hc},oh=(0,rh.forwardRef)(function({intent:t="neutral",children:n,icon:r,render:o,politeness:i="polite",spokenMessage:s,...a},c){let l=r===null?null:r??D_[t],u={className:K(Re.notice,Re[`is-${t}`],bt["box-sizing"]),"data-wp-ui-notice-politeness":i,"data-wp-ui-notice-spoken-message":s,children:(0,Pr.jsxs)(Pr.Fragment,{children:[n,l&&(0,Pr.jsx)(It,{className:Re.icon,icon:l})]})};return Pe({defaultTagName:"div",render:o,ref:c,props:ve(u,a)})});var er=m(qn(),1),En=m(J(),1);var rn=m(B(),1),ih="[data-wp-ui-notice-list]",F_=`.${Re.notice}, .${Re.actions}, ${ih}`,Cl='[hidden], [aria-hidden="true"]',V_="address, article, aside, blockquote, br, caption, dd, details, div, dl, dt, fieldset, figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, hgroup, hr, legend, li, main, menu, nav, ol, p, pre, search, section, summary, table, td, th, tr, ul";function Sl(e){let t=e.ownerDocument.defaultView?.ShadowRoot;return e.assignedSlot??e.parentElement??(t&&e.parentNode instanceof t?e.parentNode.host:null)}function sh(e,t){for(let n=e;n;n=n.parentElement){if(n.matches(Cl))return!0;if(n===t)break}return!1}function j_(e){function t(r){return Array.from(e.querySelectorAll(`.${Re[r]}`)).filter(o=>o.closest(F_)===e&&!sh(o,e)).map(o=>{let i="",s=!1;function a(c){if(c.nodeType===Node.TEXT_NODE){let u=c.textContent??"";if(!u)return;s&&/\S$/.test(i)&&/^\S/.test(u)&&(i+=" "),s=!1,i+=u;return}if(c.nodeType!==Node.ELEMENT_NODE||c.matches(Cl))return;let l=c.matches(V_);s||=l,c.childNodes.forEach(a),s||=l}return o.childNodes.forEach(a),i.trim()}).filter(Boolean).join(" ")}let n=t("title");return[n,t("description")].filter(Boolean).join(new RegExp("\\p{Sentence_Terminal}$","u").test(n)?" ":". ")}var ah=(0,En.forwardRef)(function({children:t,liveRegionContainer:n,...r},o){let[i,s]=(0,En.useState)(new Map),a=(0,En.useRef)(void 0),c=(0,er.useEvent)((f,p)=>{if(!n)return sh(f,p)?"hidden":"visible";let h=f.dataset.wpUiNoticeSpokenMessage===void 0?Cl:"[hidden]";for(let b=f;b;b=Sl(b))if(b.matches(h))return b!==p&&p.contains(b)?"hidden":"list-hidden";return"visible"}),l=(0,er.useRefEffect)(f=>{let p=0,h=new Map,b=()=>{let w=new Map;for(let x of f.querySelectorAll(`.${Re.notice}`)){if(x.closest(ih)!==f)continue;let y=c(x,f);y!=="hidden"&&w.set(x,{id:h.get(x)?.id??p++,message:x.dataset.wpUiNoticeSpokenMessage??j_(x),politeness:x.dataset.wpUiNoticePoliteness,listHidden:y==="list-hidden"})}return w};h=b(),s(w=>w.size?new Map:w);let R=()=>{let w=b(),x=new Map;for(let[y,_]of w){let S=h.get(y);_.message&&!_.listHidden&&_.politeness!=="off"&&(_.message!==S?.message||_.politeness!==S?.politeness)&&x.set(y,_)}h=w,s(y=>{let _=new Map(y);for(let S of y.keys()){let E=w.get(S);(!E?.message||E.listHidden||E.politeness==="off")&&_.delete(S)}for(let[S,E]of x)_.set(S,E);return x.size||_.size!==y.size?_:y})};a.current=R;let v=new MutationObserver(R);return v.observe(f,{childList:!0,characterData:!0,subtree:!0,attributeFilter:["hidden","aria-hidden","data-wp-ui-notice-politeness","data-wp-ui-notice-spoken-message"]}),()=>{v.disconnect(),a.current=void 0}},[c]),u=(0,er.useRefEffect)(f=>{let p=new MutationObserver(()=>a.current?.());for(let h=Sl(f);h;h=Sl(h))p.observe(h,{attributeFilter:["hidden","aria-hidden"]});return()=>p.disconnect()},[]),d=(0,er.useMergeRefs)([o,l,n?u:null]),g=(0,rn.jsx)(nn,{"aria-live":n?"off":void 0,children:["polite","assertive"].map(f=>(0,rn.jsx)("div",{role:f==="polite"?"status":"alert","aria-atomic":!1,"aria-relevant":"additions text",children:Array.from(i.values(),p=>p.politeness===f?(0,rn.jsx)("div",{"aria-atomic":"true",children:p.message},p.id):null)},f))});return(0,rn.jsxs)(Ro,{ref:d,direction:"column",gap:"sm",...r,"data-wp-ui-notice-list":"",children:[(0,rn.jsx)(rn.Fragment,{children:t}),n?(0,En.createPortal)(g,n):g]})});var ch=m(J(),1);var lh=m(B(),1),uh=(0,ch.forwardRef)(function({className:t,...n},r){return(0,lh.jsx)(pt,{ref:r,variant:"heading-md",className:K(Re.title,t),...n})});var dh=m(J(),1);var ph=m(B(),1),fh=(0,dh.forwardRef)(function({className:t,...n},r){return(0,ph.jsx)(pt,{ref:r,variant:"body-md",className:K(Re.description,t),...n})});var mh=m(J(),1);var gh=(0,mh.forwardRef)(function({render:t,...n},r){return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:Re.actions},n)})});var hh=m(J(),1),bh=m(Rt(),1);var yh=m(B(),1),vh=(0,hh.forwardRef)(function({className:t,icon:n=Bc,label:r=(0,bh.__)("Dismiss"),...o},i){return(0,yh.jsx)(hl,{...o,ref:i,className:K(Re["close-icon"],t),variant:"minimal",size:"small",tone:"neutral",icon:n,label:r})});var xh=m(J(),1);var wh=m(B(),1),_h=(0,xh.forwardRef)(function({className:t,loading:n,loadingAnnouncement:r,variant:o,...i},s){return(0,wh.jsx)(rt,{...i,...n!==void 0?{loading:n,loadingAnnouncement:r??""}:{},ref:s,size:"compact",tone:"neutral",variant:o,className:K(Re["action-button"],Re[`is-action-button-${o}`],t)})});var Ah=m(J(),1);var Ch=m(J(),1);var El="data-wp-hash";function Tl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&U_(document)),e.__wpStyleRuntime}function B_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${El}]`))if(n.getAttribute(El)===t)return!0;return!1}function Rh(e,t,n){if(!e.head)return;let r=Tl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(B_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(El,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function U_(e){let t=Tl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Rh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function H_(e,t){let n=Tl();n.styles.set(e,t);for(let r of n.documents.keys())Rh(r,e,t)}typeof process>"u",H_("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var Sh={"button-link":"_536f317cc24e88ad__button-link"};var Eh=m(B(),1),Th=(0,Ch.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,children:i,...s},a){return(0,Eh.jsx)(Zn,{ref:a,variant:"unstyled",className:K(Sh["button-link"],n!=="unstyled"&&nt.button,nt[`is-${t}`],nt[`is-${n}`],nt[`is-${r}`],o),...s,children:i})});var kh=m(J(),1);var Nh=m(B(),1),kl=(0,kh.forwardRef)(function(t,n){return(0,Nh.jsx)(bo,{ref:n,...t})});kl.displayName="ButtonLink.Icon";var Ph=Object.assign(Th,{Icon:kl});var Oh=m(B(),1),Ih=(0,Ah.forwardRef)(function({className:t,variant:n,...r},o){return(0,Oh.jsx)(Ph,{...r,ref:o,size:"compact",tone:"neutral",variant:n,className:K(Re["action-button"],t)})});var Lh=m(J(),1);var Nl=m(B(),1),Mh=(0,Lh.forwardRef)(function({className:t,render:n,...r},o){return(0,Nl.jsx)(pt,{ref:o,className:K(Re["action-link"],t),...r,variant:"body-md",render:(0,Nl.jsx)(Zn,{tone:"neutral",variant:"default",render:n})})});var nr={};Ue(nr,{List:()=>jh,Panel:()=>Wh,Root:()=>Yh,Tab:()=>Gh});var tr=m(J(),1);var Vh=m(qn(),1);var Pl="data-wp-hash";function Al(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&z_(document)),e.__wpStyleRuntime}function $_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Pl}]`))if(n.getAttribute(Pl)===t)return!0;return!1}function Dh(e,t,n){if(!e.head)return;let r=Al(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if($_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Pl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function z_(e){let t=Al();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Dh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function W_(e,t){let n=Al();n.styles.set(e,t);for(let r of n.documents.keys())Dh(r,e,t)}typeof process>"u",W_("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var Lt={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"};var Ds=m(B(),1),Fh=1,jh=(0,tr.forwardRef)(function({children:t,variant:n="default",className:r,activateOnFocus:o,...i},s){let[a,c]=(0,tr.useState)(null),[l,u]=(0,tr.useState)({first:!1,last:!1,isScrolling:!1});(0,tr.useEffect)(()=>{if(!a)return;let g=()=>{let{scrollWidth:v,clientWidth:w,scrollLeft:x}=a,y=Math.max(v-w,0),_=(a.dir||(typeof window<"u"?window.getComputedStyle(a).direction:"ltr"))==="rtl"&&x<0?-x:x,S={first:_>Fh,last:_<y-Fh,isScrolling:v>w};u(E=>E.first===S.first&&E.last===S.last&&E.isScrolling===S.isScrolling?E:S)},f=new ResizeObserver(g),p=()=>{f.disconnect(),f.observe(a),a.querySelectorAll('[role="tab"]').forEach(v=>f.observe(v))},h=new MutationObserver(p);h.observe(a,{childList:!0,subtree:!0});let b=!1,R=()=>{b||(requestAnimationFrame(()=>{g(),b=!1}),b=!0)};return a.addEventListener("scroll",R,{passive:!0}),p(),g(),()=>{a.removeEventListener("scroll",R),f.disconnect(),h.disconnect()}},[a]);let d=(0,Vh.useMergeRefs)([s,g=>c(g)]);return(0,Ds.jsxs)(Ot.List,{ref:d,activateOnFocus:o,"data-select-on-move":o?"true":"false",className:K(Lt.tablist,l.isScrolling&&Lt["is-scrolling"],l.first&&Lt["is-overflowing-first"],l.last&&Lt["is-overflowing-last"],Lt[`is-${n}-variant`],r),...i,tabIndex:i.tabIndex??(l.isScrolling?-1:void 0),children:[t,(0,Ds.jsx)(Ot.Indicator,{className:Lt.indicator})]})});var $h=m(J(),1);var qe=m(J(),1);var Co=m(B(),1),Fs=!1,Ol=Fs?(0,qe.createContext)(null):null;function K_(){let e=(0,qe.useContext)(Ol);(0,qe.useEffect)(()=>{if(e)return e.registerTab()},[e])}function Y_(){}var Bh=Fs?K_:Y_;function q_(){let e=(0,qe.useContext)(Ol);(0,qe.useEffect)(()=>{if(e)return e.registerPanel()},[e])}function G_(){}var Uh=Fs?q_:G_;function X_({children:e}){let t=(0,qe.useRef)(0),n=(0,qe.useRef)(0),r=$g(()=>{let a=t.current,c=n.current;if(a!==c)throw new Error(`Tabs: Tab/Panel count mismatch (${a} Tabs, ${c} Panels). Each Tab must be associated with exactly one Panel. Mismatched or missing associations can break screen reader navigation and violate WAI-ARIA Tabs pattern requirements.`)}),o=(0,qe.useCallback)(()=>(t.current+=1,r(),()=>{t.current-=1,r()}),[r]),i=(0,qe.useCallback)(()=>(n.current+=1,r(),()=>{n.current-=1,r()}),[r]),s=(0,qe.useMemo)(()=>({registerTab:o,registerPanel:i}),[o,i]);return(0,Co.jsx)(Ol.Provider,{value:s,children:e})}function J_({children:e}){return(0,Co.jsx)(Co.Fragment,{children:e})}var Hh=Fs?X_:J_;var zh=m(B(),1),Wh=(0,$h.forwardRef)(function({className:t,...n},r){return Uh(),(0,zh.jsx)(Ot.Panel,{ref:r,className:K(Me.div,Sn["outset-ring--focus-visible"],t),...n})});var Kh=m(J(),1);var Vs=m(B(),1),Yh=(0,Kh.forwardRef)(function({...t},n){return(0,Vs.jsx)(As,{children:(0,Vs.jsx)(Hh,{children:(0,Vs.jsx)(Ot.Root,{ref:n,...t})})})});var qh=m(J(),1);var Ar=m(B(),1),Gh=(0,qh.forwardRef)(function({className:t,children:n,...r},o){return Bh(),(0,Ar.jsx)(Ot.Tab,{ref:o,className:K(Lt.tab,t),...r,children:(0,Ar.jsxs)("span",{className:Lt["tab-children"],children:[n,(0,Ar.jsx)("svg",{"aria-hidden":"true",focusable:"false",width:"0",height:"0",className:Lt["focus-ring"],children:(0,Ar.jsx)("rect",{})})]})})});var Jh=m(J(),1);var Il="data-wp-hash";function Ll(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Q_(document)),e.__wpStyleRuntime}function Z_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Il}]`))if(n.getAttribute(Il)===t)return!0;return!1}function Xh(e,t,n){if(!e.head)return;let r=Ll(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Z_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Il,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Q_(e){let t=Ll();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Xh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function eR(e,t){let n=Ll();n.styles.set(e,t);for(let r of n.documents.keys())Xh(r,e,t)}typeof process>"u",eR("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');var Or={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"};var rr=m(B(),1),Ml=(0,Jh.forwardRef)(function({intent:t="none",className:n,children:r,infotip:o,render:i,...s},a){let c=(0,rr.jsxs)(pt,{ref:a,className:K(Or.badge,Or[`is-${t}-intent`],n),...s,render:o?(0,rr.jsx)(o.popover.Trigger,{className:K(Or["infotip-trigger"],Me.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,rr.jsx)("span",{className:Or.label,children:r}),o&&(0,rr.jsx)(It,{icon:$c,size:16,"aria-hidden":"true",className:Or["infotip-icon"]})]});return o?(0,rr.jsxs)(o.popover.Root,{children:[c,o.popup]}):c});var sb=m(qn(),1),ab=m(J(),1);var Dl="data-wp-hash";function Fl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nR(document)),e.__wpStyleRuntime}function tR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Dl}]`))if(n.getAttribute(Dl)===t)return!0;return!1}function Zh(e,t,n){if(!e.head)return;let r=Fl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(tR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Dl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function nR(e){let t=Fl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Zh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function rR(e,t){let n=Fl();n.styles.set(e,t);for(let r of n.documents.keys())Zh(r,e,t)}typeof process>"u",rR("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");var Vl={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"};var Eo=m(J(),1);var jl="data-wp-hash";function Bl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iR(document)),e.__wpStyleRuntime}function oR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${jl}]`))if(n.getAttribute(jl)===t)return!0;return!1}function Qh(e,t,n){if(!e.head)return;let r=Bl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(oR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(jl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function iR(e){let t=Bl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Qh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sR(e,t){let n=Bl();n.styles.set(e,t);for(let r of n.documents.keys())Qh(r,e,t)}typeof process>"u",sR("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var Wt={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"};var To=m(B(),1),eb=(0,Eo.forwardRef)(function({className:t,children:n,visuallyDisabled:r,size:o="default",isBorderless:i,prefix:s,suffix:a,...c},l){return(0,To.jsxs)("div",{ref:l,className:K(Me.div,bt["box-sizing"],Wt["input-layout"],Wt[`is-size-${o}`],r&&Wt["is-disabled"],i&&Wt["is-borderless"],t),...c,children:[Eo.Children.count(s)>0&&(0,To.jsx)("div",{className:Wt["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Eo.Children.count(a)>0&&(0,To.jsx)("div",{className:Wt["slot-wrapper"],"data-slot-type":"suffix",children:a})]})});var tb=m(J(),1);var nb=m(B(),1),Ul=(0,tb.forwardRef)(function({padding:t="default",className:n,...r},o){return(0,nb.jsx)("div",{ref:o,className:K(Wt["input-layout-slot"],Wt[`is-padding-${t}`],n),...r})});Ul.displayName="InputLayout.Slot";var rb=Object.assign(eb,{Slot:Ul});var Ir=m(J(),1);function ob(e){return e==null?"":String(e)}function ib(e){let{type:t,value:n,defaultValue:r,"aria-valuetext":o,onValueChange:i}=e,s=t==="number"&&o===void 0,a=s&&n===void 0,c=(0,Ir.useRef)(null),[l,u]=(0,Ir.useState)(()=>ob(r));(0,Ir.useEffect)(()=>{let f=c.current;if(!a||!f)return;u(f.value);let p=b=>{b.target===f.form&&setTimeout(()=>u(f.value))},{ownerDocument:h}=f;return h.addEventListener("reset",p),()=>h.removeEventListener("reset",p)},[a]);let d=(f,p)=>{a&&u(f),i?.(f,p)},g=a?l:ob(n);return{ref:c,"aria-valuetext":s?g||void 0:o,onValueChange:d}}var Hl=m(B(),1),Lr=(0,ab.forwardRef)(function({className:t,size:n="default",prefix:r,suffix:o,style:i,"aria-valuetext":s,onValueChange:a,...c},l){let{ref:u,...d}=ib({type:c.type,value:c.value,defaultValue:c.defaultValue,"aria-valuetext":s,onValueChange:a}),g=(0,sb.useMergeRefs)([l,u]);return(0,Hl.jsx)(rb,{className:K(Vl.layout,Sn["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:c.disabled,prefix:r,suffix:o,children:(0,Hl.jsx)(gc,{ref:g,className:K(Me.input,Vl.input),...d,...c})})});var or={};Ue(or,{Control:()=>Sb,Description:()=>yb,Details:()=>wb,Item:()=>pb,Label:()=>gb,Root:()=>lb,VisualLabel:()=>Yl});var cb=m(J(),1);var $l=m(B(),1),aR=e=>(0,$l.jsx)(Ro,{...e,direction:"column",gap:"sm"}),lb=(0,cb.forwardRef)(function({className:t,render:n=aR,...r},o){return(0,$l.jsx)(Ye.Root,{ref:o,className:K(bt["box-sizing"],t),render:n,...r})});var ub=m(J(),1),db=m(B(),1),pb=(0,ub.forwardRef)(function(t,n){return(0,db.jsx)(Ye.Item,{ref:n,...t})});var mb=m(J(),1);var zl="data-wp-hash";function Wl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lR(document)),e.__wpStyleRuntime}function cR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${zl}]`))if(n.getAttribute(zl)===t)return!0;return!1}function fb(e,t,n){if(!e.head)return;let r=Wl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(cR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(zl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function lR(e){let t=Wl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)fb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function uR(e,t){let n=Wl();n.styles.set(e,t);for(let r of n.documents.keys())fb(r,e,t)}typeof process>"u",uR("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Kt={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"};var Kl=m(B(),1),gb=(0,mb.forwardRef)(function({className:t,hideFromVision:n,variant:r,...o},i){let s=(0,Kl.jsx)(Ye.Label,{ref:i,className:K(Kt.label,r&&Kt[`is-${r}`],t),...o});return n?(0,Kl.jsx)(nn,{render:s}):s});var hb=m(J(),1);var bb=m(B(),1),yb=(0,hb.forwardRef)(function({className:t,...n},r){return(0,bb.jsx)(Ye.Description,{ref:r,className:K(Me.p,Kt.description,t),...n})});var vb=m(J(),1),xb=m(Rt(),1);var Tn=m(B(),1),wb=(0,vb.forwardRef)(function({className:t,...n},r){return(0,Tn.jsxs)(Tn.Fragment,{children:[(0,Tn.jsx)(nn,{render:(0,Tn.jsx)(Ye.Description,{}),children:(0,xb.__)("More details follow the field.")}),(0,Tn.jsx)("div",{ref:r,className:K(Kt.description,t),...n})]})});var _b=m(J(),1),Rb=m(B(),1),Sb=(0,_b.forwardRef)(function(t,n){return(0,Rb.jsx)(Ye.Control,{ref:n,...t})});var Cb=m(J(),1);var Yl=(0,Cb.forwardRef)(function({className:t,render:n,variant:r,...o},i){return Pe({defaultTagName:"span",render:n,ref:i,props:ve(o,{className:K(Kt.label,r&&Kt[`is-${r}`],t)})})});Yl.displayName="Field.VisualLabel";var kb=m(J(),1);var ql="data-wp-hash";function Gl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pR(document)),e.__wpStyleRuntime}function dR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ql}]`))if(n.getAttribute(ql)===t)return!0;return!1}function Eb(e,t,n){if(!e.head)return;let r=Gl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(dR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ql,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function pR(e){let t=Gl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Eb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function fR(e,t){let n=Gl();n.styles.set(e,t);for(let r of n.documents.keys())Eb(r,e,t)}typeof process>"u",fR("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");var Tb={root:"df5861c8fb684609__root"};var ir=m(B(),1),ko=(0,kb.forwardRef)(function({className:t,label:n,description:r,details:o,hideLabelFromVision:i,...s},a){return(0,ir.jsxs)(or.Root,{className:K(Tb.root,t),children:[(0,ir.jsx)(or.Label,{hideFromVision:i,children:n}),(0,ir.jsx)(Lr,{ref:a,...s}),r&&(0,ir.jsx)(or.Description,{children:r}),o&&(0,ir.jsx)(or.Details,{children:o})]})});function Yt(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function No(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Ab(e){return Yt(e)&&"data"in e?e.data:e}var gR=new Map([["published","publish"],["scheduled","future"]]),j6=new Map([...gR].map(([e,t])=>[t,e]));var Ib=m(B(),1);var Mr=m(I(),1);var Ob=m(B(),1);var hR=m(I(),1);var z6=(0,Mr.createContext)(null);var bR={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Ie(e,t="default",n){return{...bR[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Ql=m(B(),1);var on=m(I(),1);var Lb=m(B(),1);var Mb=m(I(),1);var q6=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var oF=(0,on.createContext)(null);var Fb=m(B(),1);var Ao=m(I(),1);var eu=m(B(),1);var Oo=m(I(),1);var tu=m(B(),1);var Io=m(I(),1);var IF=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var ru=m(B(),1);var Us=m(I(),1);var nu=m(B(),1);var PR=m(I(),1);var jb=m(B(),1);var ce=m(B(),1);var AR={search:"Search people",person:"Person",access:"Access",status:"Status",actions:"Actions",team:"Team member",direct:"Space member",invitation:"Invitation",appUser:"App user",active:"Active",pending:"Pending",suspended:"Suspended",deletionRequested:"Deletion requested",deleted:"Deleted",unknown:"Unavailable",empty:"No people yet.",noResults:"No matching people found.",loading:"Loading people\u2026",previous:"Previous",next:"Next",retry:"Try again"};function OR(e,t){return e.kind==="invitation"?t.invitation:e.kind==="app_user"?t.appUser:e.source==="team"?t.team:t.direct}var IR={active:"active",pending:"pending",suspended:"suspended",deletion_requested:"deletionRequested",deleted:"deleted",unknown:"unknown"},LR={active:"stable",pending:"informational",suspended:"high",deletion_requested:"medium",deleted:"draft",unknown:"none"};function Bb({people:e,search:t,onSearch:n,loading:r,saving:o=!1,hasNext:i,hasPrevious:s,onNext:a,onPrevious:c,filters:l,renderActions:u,error:d,onRetry:g,labels:f}){let p={...AR,...f};return(0,ce.jsxs)("div",{className:"sp-ui-root sp-ui-people",children:[(0,ce.jsxs)("div",{className:"sp-ui-toolbar",children:[(0,ce.jsx)(Lr,{type:"search",className:"sp-ui-search",value:t,placeholder:p.search,"aria-label":p.search,disabled:o,onValueChange:n}),l]}),d?(0,ce.jsxs)(Ms.Root,{role:"alert",intent:"error",className:"sp-ui-notice sp-ui-notice-error",children:[(0,ce.jsx)("span",{children:d}),g&&(0,ce.jsx)(rt,{...Ie("ghost","compact"),type:"button",disabled:r,onClick:g,children:p.retry})]}):r&&!e.length?(0,ce.jsxs)("div",{className:"sp-ui-loading",role:"status",children:[(0,ce.jsx)(Gn,{"aria-hidden":"true"}),p.loading]}):e.length?(0,ce.jsxs)("table",{className:"sp-ui-table","aria-busy":r,children:[(0,ce.jsx)("thead",{children:(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("th",{scope:"col",children:p.person}),(0,ce.jsx)("th",{scope:"col",children:p.access}),(0,ce.jsx)("th",{scope:"col",children:p.status}),u&&(0,ce.jsx)("th",{scope:"col",children:p.actions})]})}),(0,ce.jsx)("tbody",{children:e.map(h=>{let b=h.name||h.email||h.id;return(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("td",{children:(0,ce.jsxs)("div",{className:"sp-ui-person",children:[(0,ce.jsxs)("span",{className:"sp-ui-person-avatar","aria-hidden":"true",children:[Array.from(b)[0]?.toLocaleUpperCase(),h.avatarUrl?.startsWith("https://")&&(0,ce.jsx)("img",{src:h.avatarUrl,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:R=>{R.currentTarget.hidden=!0}},h.avatarUrl)]}),(0,ce.jsxs)("div",{children:[(0,ce.jsx)("strong",{children:b}),h.email&&h.email!==b&&(0,ce.jsx)("div",{className:"sp-ui-cell-muted",children:h.email})]})]})}),(0,ce.jsxs)("td",{children:[OR(h,p),h.role&&(0,ce.jsx)("div",{className:"sp-ui-cell-muted",children:h.role})]}),(0,ce.jsx)("td",{children:(0,ce.jsx)(Ml,{className:"sp-ui-badge",intent:LR[h.status],children:p[IR[h.status]]})}),u&&(0,ce.jsx)("td",{children:u(h)})]},`${h.kind}:${h.id}`)})})]}):(0,ce.jsx)(So.Root,{role:"status",className:"sp-ui-empty",children:(0,ce.jsx)(So.Description,{children:t.trim()?p.noResults:p.empty})}),(s||i)&&(0,ce.jsxs)("div",{className:"sp-ui-pagination",children:[(0,ce.jsx)(rt,{...Ie("secondary","compact"),type:"button",disabled:o||r||!s,onClick:c,children:p.previous}),(0,ce.jsx)(rt,{...Ie("secondary","compact"),type:"button",disabled:o||r||!i,onClick:a,children:p.next})]})]})}if(!document.head.querySelector("style[data-wp-hash='d5f83fd820']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d5f83fd820"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var ae=m(Rt());import{Page as KR}from"@spacepress-admin/admin-toolkit";var kn=m(J()),Hb=m(qn()),Je=m(Rt()),Dr=m(B());import{DataViews as MR,filterSortAndPaginate as DR}from"@spacepress-admin/dataviews";var FR=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});function VR(e){if(e==null||e==="")return"\u2014";let t=typeof e=="number"?e:Number(e),n=!Number.isNaN(t)&&t>1e9?new Date(t>1e12?t:t*1e3):new Date(String(e));return Number.isNaN(n.getTime())?String(e):FR.format(n)}function Ub(e){if(typeof e=="string")try{e=JSON.parse(e)}catch{return String(e)}return Array.isArray(e)?e.filter(t=>typeof t=="string").join(", "):""}var jR={name:(0,Je.__)("Name","spacepress-admin"),id:(0,Je.__)("ID","spacepress-admin"),origins:(0,Je.__)("Allowed origins","spacepress-admin"),redirects:(0,Je.__)("Callback URLs","spacepress-admin"),enabled:(0,Je.__)("Status","spacepress-admin"),label:(0,Je.__)("Session","spacepress-admin"),wp_user_id:(0,Je.__)("User ID","spacepress-admin"),created_at:(0,Je.__)("Created","spacepress-admin"),expires_at:(0,Je.__)("Expires","spacepress-admin"),revoked_at:(0,Je.__)("Revoked","spacepress-admin"),type:(0,Je.__)("Event","spacepress-admin")},Hs={organizations:["name","id","created_at"],applications:["name","id","origins","enabled","redirects"],sessions:["label","wp_user_id","created_at","expires_at","revoked_at"],"security-events":["type","wp_user_id","created_at"]};function ou(e,t){let n=e[t];switch(t){case"name":return String(e.name??e.display_name??e.id);case"origins":return Ub(n)||String(e.origin??"");case"redirects":return Ub(n);case"enabled":return Number(n)===1?(0,Je.__)("Enabled","spacepress-admin"):(0,Je.__)("Disabled","spacepress-admin");case"label":return String(n||String(e.id).slice(0,12));case"wp_user_id":return Number(n)?"#"+String(n):"";case"created_at":case"expires_at":case"revoked_at":return VR(n);default:return String(n??"")}}function $s({section:e,rows:t,actions:n,loading:r}){let[o,i]=(0,kn.useState)(!1),s=(0,Hb.useResizeObserver)(w=>{let x=w[0]?.contentRect.width;x&&i(x<800)}),[a,...c]=Hs[e],[l,u]=(0,kn.useState)({type:"table",page:1,perPage:20,fields:Hs[e],layout:{styles:e==="applications"?{name:{width:"17%"},id:{width:"19%"},origins:{width:"20%"},enabled:{minWidth:"12ch"}}:{[a]:{width:"26%"}}}}),[d,g]=(0,kn.useState)({type:"list",page:1,perPage:20,titleField:a,fields:c}),f=o?d:l;function p(w){let{page:x,perPage:y,search:_,sort:S,filters:E}=w,O={page:x,perPage:y,search:_,sort:S,filters:E};w.type==="list"?(g(w),u(k=>({...k,...O}))):(u(w),g(k=>({...k,...O})))}let h=(0,kn.useMemo)(()=>Hs[e].filter(w=>w.endsWith("_at")),[e]),b=(0,kn.useMemo)(()=>Hs[e].map(w=>{let x=w==="id"&&e==="applications"?(0,Je.__)("Client ID","spacepress-admin"):jR[w],y=h.includes(w);return{id:w,label:x,enableGlobalSearch:!y,getValue:({item:_})=>y?Number(_[w]):ou(_,w),render:({item:_})=>(0,Dr.jsxs)("span",{className:"sp-identity-value",children:[o&&w!==a&&(0,Dr.jsxs)("span",{className:"sp-identity-muted",children:[x," "]}),ou(_,w)||"\u2014"]})}}),[e,h,o,a]),{data:R,paginationInfo:v}=(0,kn.useMemo)(()=>{let w=[...b];return f.search&&h.length&&w.push({id:"localized-dates",enableGlobalSearch:!0,getValue:({item:x})=>h.map(y=>ou(x,y))}),DR(t,f,w)},[t,f,b,h]);return(0,Dr.jsx)("div",{ref:s,className:"sp-identity-rows",children:(0,Dr.jsx)(MR,{data:R,fields:b,getItemId:w=>String(w.id),view:f,actions:n,onChangeView:p,isLoading:r,defaultLayouts:o?{list:{}}:{table:{}},paginationInfo:v})})}var Fr=m(I()),Qb=m(qn()),Ws=m(iu()),ey=m(su()),ty=m(Kb()),_e=m(Rt());var Lo=m(Rt());function au(e){return e==null?!1:typeof e=="number"?e<0:e.is_invite===!0||e.id<0}function zs(e){return e?.sp_account?.type==="member"}function Yb(e){return e?.managed_by?(0,Lo.sprintf)((0,Lo.__)("Manage in %s","spacepress-admin"),e.managed_by):(0,Lo.__)("Manage with the host","spacepress-admin")}var Xb=m(qs()),BR=m(iu()),Jb=m(su()),UR=m(J()),HR=m(Rt()),$R=m(Gb());import{errorMessage as O9}from"@spacepress-admin/admin-toolkit";function Zb(e,t){return(0,Xb.default)({path:`/spacepress-admin/v1/users/${e}/${t}`,method:"POST"})}var cu=m(B()),zR={search:(0,_e.__)("Search people","spacepress-admin"),person:(0,_e.__)("Person","spacepress-admin"),access:(0,_e.__)("Access","spacepress-admin"),status:(0,_e.__)("Status","spacepress-admin"),actions:(0,_e.__)("Actions","spacepress-admin"),team:(0,_e.__)("Team member","spacepress-admin"),direct:(0,_e.__)("Space member","spacepress-admin"),invitation:(0,_e.__)("Invitation","spacepress-admin"),appUser:(0,_e.__)("App user","spacepress-admin"),active:(0,_e.__)("Active","spacepress-admin"),pending:(0,_e.__)("Pending","spacepress-admin"),suspended:(0,_e.__)("Suspended","spacepress-admin"),deletionRequested:(0,_e.__)("Deletion requested","spacepress-admin"),deleted:(0,_e.__)("Deleted","spacepress-admin"),unknown:(0,_e.__)("Unavailable","spacepress-admin"),empty:(0,_e.__)("No people yet.","spacepress-admin"),noResults:(0,_e.__)("No matching people found.","spacepress-admin"),loading:(0,_e.__)("Loading people\u2026","spacepress-admin"),previous:(0,_e.__)("Previous","spacepress-admin"),next:(0,_e.__)("Next","spacepress-admin"),retry:(0,_e.__)("Try again","spacepress-admin")};function WR(e){let t=e.sp_account,n=zs(e),r=au(e),o=t?.status,i=n?null:e.roles?.map(No).join(", ")||null;return{id:String(e.id),kind:r?"invitation":n?"member":"app_user",name:(0,ty.decodeEntities)(e.name||""),email:n||r||!(e.id>0)?null:e.sp_directory_email||null,role:t?.role??i,source:n||r?"direct":"app",status:r?"pending":o==="none"?"active":o??"unknown",avatarUrl:e.avatar_urls?.["48"]??null}}function ny(e){let[t,n]=(0,Fr.useState)(""),[r,o]=(0,Fr.useState)({search:"",page:1}),i=(0,Qb.useDebounce)(o,250),s=window.spAdmin?.canEditUsers===!0,{invalidateResolution:a,receiveEntityRecords:c}=(0,ey.useDispatch)(Ws.store),l={...r,context:"view",per_page:20,orderby:"id",order:"desc",_fields:"id,name,avatar_urls,sp_account,is_invite"+(s?",sp_directory_email":"")},{records:u,totalPages:d,status:g,hasResolved:f}=(0,Ws.useEntityRecords)("root","user",l,{enabled:e}),p=()=>{a("getEntityRecords",["root","user",l])},h=()=>{c("root","user",[],void 0,!0)},b=x=>{i.cancel(),o(y=>({...y,page:y.page+x}))},R=(0,Fr.useMemo)(()=>new Map(u?.map(x=>[String(x.id),x])),[u]),v=(0,Fr.useMemo)(()=>u?.map(WR)??[],[u]);return{view:{labels:zR,people:v,search:t,onSearch:x=>{n(x);let y=x.trim();y===r.search?i.cancel():i({search:y,page:1})},loading:!f||t.trim()!==r.search,hasNext:r.page<(d??0),hasPrevious:r.page>1,onPrevious:()=>b(-1),onNext:()=>b(1),error:g==="ERROR"?(0,_e.__)("Could not load people.","spacepress-admin"):void 0,onRetry:p},refresh:p,refreshUsers:h,users:R,refreshing:!f&&u!==null}}function ry({user:e,busy:t,run:n}){let r=e?.sp_account;if(!e||!(e.id>0)||!r||au(e))return null;if(zs(e))return r.manage_url?(0,cu.jsx)(Zn,{href:r.manage_url,openInNewTab:!0,children:Yb(r)}):null;let o=r.status==="suspended";return r.type!=="app"||r.can_manage!==!0||!o&&r.status!=="active"&&r.status!=="none"?null:(0,cu.jsx)(rt,{type:"button",...Ie(o?"secondary":"danger","compact"),disabled:t,onClick:()=>void n(()=>Zb(e.id,o?"restore":"suspend"),o?(0,_e.__)("Account reactivated.","spacepress-admin"):(0,_e.__)("Suspended and signed out.","spacepress-admin")),children:o?(0,_e.__)("Reactivate","spacepress-admin"):(0,_e.__)("Suspend","spacepress-admin")})}if(!document.head.querySelector("style[data-wp-hash='73a2d3fca1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","73a2d3fca1"),e.appendChild(document.createTextNode(`.sp-identity {
  min-width: 0;
  height: 100%;
}

.sp-identity-tabs {
  overflow-x: auto;
}

.sp-identity-body {
  flex-direction: column;
  gap: 16px;
  display: flex;
}

.sp-identity-toolbar {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  display: flex;
}

.sp-identity-card {
  border: 1px solid var(--wpds-color-stroke-surface-neutral);
  border-radius: var(--wpds-border-radius-lg);
  background: var(--wpds-color-background-surface-neutral-strong);
  flex-direction: column;
  gap: 12px;
  padding: 16px 20px;
  display: flex;
}

.sp-identity-card h3 {
  margin: 0;
  font-size: 15px;
}

.sp-identity-rows .dataviews-view-table__cell-content-wrapper:not(.dataviews-column-primary__media) {
  min-width: 8ch;
}

.sp-identity-value {
  white-space: normal;
  overflow-wrap: anywhere;
  display: block;
}

.sp-identity-table {
  border-collapse: collapse;
  width: 100%;
  font-size: 13px;
}

.sp-identity-table th, .sp-identity-table td {
  text-align: left;
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  vertical-align: middle;
  padding: 10px 14px;
}

.sp-identity-table th {
  color: var(--wpds-color-foreground-content-neutral-weak);
  background: var(--wpds-color-background-surface-neutral-weak);
  font-size: 12px;
  font-weight: 600;
}

.sp-identity-table tr:last-child td {
  border-bottom: none;
}

.sp-identity-badge {
  border-radius: var(--wpds-border-radius-sm);
  background: var(--wpds-color-background-surface-neutral-weak);
  color: var(--wpds-color-foreground-content-neutral);
  align-items: center;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
}

.sp-identity-badge.is-success {
  background: var(--wpds-color-background-surface-success-weak);
  color: var(--wpds-color-foreground-content-success);
}

.sp-identity-form-grid {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  align-items: end;
  gap: 12px;
  display: grid;
}

.sp-identity-muted {
  color: var(--wpds-color-foreground-content-neutral-weak);
}

.sp-identity-loading {
  color: var(--wpds-color-foreground-content-neutral-weak);
  align-items: center;
  gap: 8px;
  padding: 24px 0;
  display: flex;
}

.sp-identity-code {
  word-break: break-all;
  font-family: monospace;
  font-size: 12px;
}
`)),document.head.appendChild(e)}var ee=m(B()),lu=[{key:"people",label:(0,ae.__)("People","spacepress-admin")},{key:"organizations",label:(0,ae.__)("Organizations","spacepress-admin")},{key:"applications",label:(0,ae.__)("Applications","spacepress-admin")},{key:"sessions",label:(0,ae.__)("Sessions","spacepress-admin")},{key:"authentication",label:(0,ae.__)("Authentication","spacepress-admin")},{key:"security-events",label:(0,ae.__)("Security Events","spacepress-admin")}];function oy(e){if(e&&typeof e=="object"){let t=e;if(t.error&&typeof t.error=="object"&&"message"in t.error)return String(t.error.message);if("message"in t)return String(t.message)}return(0,ae.__)("Unable to complete request.","spacepress-admin")}async function Mo(e,t="GET",n){let r=await(0,iy.default)({path:`/spacepress-identity/v1/admin/${e}`,method:t,data:n});return Ab(r)}function YR(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",t="";for(let n=0;n<24;n++)t+=e[Math.floor(Math.random()*e.length)];return t}function du(){let[e,t]=(0,ot.useState)("people"),[n,r]=(0,ot.useState)(null),[o,i]=(0,ot.useState)("ready"),s=ny(e==="people"),a=e==="people"?s.view.loading:o==="loading",c=o==="saving",l=e==="people"?c||a||!!s.view.error:o!=="ready",[u,d]=(0,ot.useState)(""),[g,f]=(0,ot.useState)(""),[p,h]=(0,ot.useState)(0),[b,R]=(0,ot.useState)(""),[v,w]=(0,ot.useState)(""),[x,y]=(0,ot.useState)(""),_=(0,ot.useRef)(new Map);function S(){if(e==="people"){s.refresh(),i("ready");return}i("loading"),h(C=>C+1)}(0,ot.useEffect)(()=>{if(d(""),e==="people"){r(null);return}let C=!0;return r(L=>L?.tab===e?L:null),Mo(e).then(L=>{C&&(r({tab:e,value:L}),i("ready"))}).catch(L=>{C&&(d(oy(L)),i("failed"))}),()=>{C=!1}},[e,p]);let E=async(C,L)=>{if(!l){i("saving"),d(""),f("");try{await C(),f(L),e==="people"?(s.refreshUsers(),i("ready")):S()}catch(M){d(oy(M)),i("ready")}}},O=()=>{if(e==="people")return(0,ee.jsx)(Bb,{...s.view,saving:c,renderActions:P=>(0,ee.jsx)(ry,{user:s.users.get(P.id),busy:l,run:E})});if(a&&n?.tab!==e)return(0,ee.jsxs)("div",{className:"sp-identity-loading",children:[(0,ee.jsx)(Gn,{}),(0,ee.jsx)("span",{children:(0,ae.__)("Loading\u2026","spacepress-admin")})]});if(!n||n.tab!==e)return null;let C=n.value,L=Array.isArray(C)?C.filter(Yt):[];if(e==="organizations"||e==="security-events")return(0,ee.jsx)($s,{section:e,rows:L,loading:a});if(e==="applications"){let P={name:b.trim(),redirect_uri:v.trim(),origin:x.trim()},D=l||!P.name||!P.redirect_uri||!P.origin;return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("form",{className:"sp-identity-card",onSubmit:W=>{W.preventDefault(),!D&&E(async()=>{let z=JSON.stringify(P),Y=_.current.get(z)??YR();_.current.set(z,Y),await Mo("applications","POST",{...P,idempotency_key:Y}),_.current.clear(),R(""),w(""),y("")},(0,ae.__)("OAuth application registered.","spacepress-admin"))},children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Register OAuth Application","spacepress-admin")}),(0,ee.jsxs)("div",{className:"sp-identity-form-grid",children:[(0,ee.jsx)(ko,{className:"sp-ui-field",label:(0,ae.__)("Name","spacepress-admin"),disabled:c,value:b,onValueChange:R,placeholder:"My Client App"}),(0,ee.jsx)(ko,{className:"sp-ui-field",label:(0,ae.__)("Redirect URI","spacepress-admin"),disabled:c,value:v,onValueChange:w,placeholder:"https://app.example.com/callback"}),(0,ee.jsx)(ko,{className:"sp-ui-field",label:(0,ae.__)("Allowed Origin","spacepress-admin"),disabled:c,value:x,onValueChange:y,placeholder:"https://app.example.com"}),(0,ee.jsx)(rt,{type:"submit",...Ie("primary"),disabled:D,children:(0,ae.__)("Add Application","spacepress-admin")})]})]}),(0,ee.jsx)($s,{section:e,rows:L,loading:a,actions:[{id:"status",label:W=>Number(W[0]?.enabled)===1?(0,ae.__)("Disable application","spacepress-admin"):(0,ae.__)("Enable application","spacepress-admin"),isEligible:()=>!l,callback:([W])=>{let z=Number(W.enabled)!==1;E(()=>Mo("applications/status","POST",{id:String(W.id),enabled:z}),z?(0,ae.__)("Application enabled.","spacepress-admin"):(0,ae.__)("Application disabled.","spacepress-admin"))}}]})]})}if(e==="sessions")return(0,ee.jsx)($s,{section:e,rows:L,loading:a,actions:[{id:"revoke",label:(0,ae.__)("Revoke session","spacepress-admin"),isEligible:P=>!l&&!P.revoked_at,callback:([P])=>{E(()=>Mo("sessions/revoke","POST",{user_id:String(P.wp_user_id),id:String(P.id)}),(0,ae.__)("Session revoked.","spacepress-admin"))}}]});let M=Yt(C)?C:{},U=Array.isArray(M.providers)?M.providers.map(String):[],T=M.callbacks&&typeof M.callbacks=="object"?M.callbacks:{},A=M.keys&&typeof M.keys=="object"?M.keys:{},q=Array.isArray(A.keys)?A.keys:[];return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("div",{className:"sp-identity-card",children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Sign-in Providers","spacepress-admin")}),U.length===0?(0,ee.jsx)("p",{className:"sp-identity-muted",children:(0,ae.__)("Email & password sign-in active. No external OAuth providers configured.","spacepress-admin")}):(0,ee.jsxs)("table",{className:"sp-identity-table",children:[(0,ee.jsx)("thead",{children:(0,ee.jsxs)("tr",{children:[(0,ee.jsx)("th",{children:(0,ae.__)("Provider","spacepress-admin")}),(0,ee.jsx)("th",{children:(0,ae.__)("Redirect URI","spacepress-admin")})]})}),(0,ee.jsx)("tbody",{children:U.map(P=>(0,ee.jsxs)("tr",{children:[(0,ee.jsx)("td",{children:(0,ee.jsx)("span",{className:"sp-identity-badge is-success",children:P})}),(0,ee.jsx)("td",{className:"sp-identity-code",children:String(T[P]??"\u2014")})]},P))})]}),(0,ee.jsx)("p",{className:"sp-identity-muted",children:(0,ae.__)("Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.","spacepress-admin")})]}),(0,ee.jsxs)("div",{className:"sp-identity-card",children:[(0,ee.jsxs)("div",{className:"sp-identity-toolbar",children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Signing Keys (JWKS)","spacepress-admin")}),(0,ee.jsx)(rt,{...Ie("secondary"),disabled:l,loading:c,loadingAnnouncement:(0,ae.__)("Rotating keys\u2026","spacepress-admin"),onClick:()=>void E(()=>Mo("keys/rotate","POST"),(0,ae.__)("Signing keys rotated.","spacepress-admin")),children:(0,ae.__)("Rotate Keys","spacepress-admin")})]}),(0,ee.jsxs)("p",{className:"sp-identity-muted",children:[q.length," ",(0,ae.__)("active signing key(s).","spacepress-admin")]}),q.map((P,D)=>(0,ee.jsxs)("div",{className:"sp-identity-code",children:["kid: ",String(P.kid??"\u2014")," (",String(P.alg??P.kty??""),")"]},String(P.kid??D)))]})]})},k=(0,ee.jsx)(nr.List,{className:"sp-identity-tabs","aria-label":(0,ae.__)("Identity & Auth","spacepress-admin"),children:lu.map(C=>(0,ee.jsx)(nr.Tab,{value:C.key,className:"sp-ui-tab",disabled:c&&C.key!==e,children:C.label},C.key))});return(0,ee.jsx)(nr.Root,{className:"sp-identity",value:e,onValueChange:C=>{let L=lu.find(M=>M.key===C);L&&L.key!==e&&!c&&(f(""),i(L.key==="people"?"ready":"loading"),t(L.key))},children:(0,ee.jsx)(KR,{title:(0,ae.__)("Identity & Auth","spacepress-admin"),subTitle:(0,ae.__)("Accounts, organizations, OAuth applications, sessions, and security logs.","spacepress-admin"),tabs:k,actions:(0,ee.jsx)(rt,{...Ie("secondary","compact"),disabled:a||c,loading:e==="people"?s.refreshing:a&&n?.tab===e,loadingAnnouncement:(0,ae.__)("Refreshing\u2026","spacepress-admin"),onClick:S,children:(0,ae.__)("Refresh","spacepress-admin")}),children:lu.map(C=>(0,ee.jsx)(nr.Panel,{value:C.key,children:e===C.key&&(0,ee.jsxs)("div",{className:"sp-identity-body",children:[u&&(0,ee.jsxs)(uu.Notice,{status:"error",isDismissible:o!=="failed",onRemove:()=>d(""),children:[u,o==="failed"&&n?.tab===e&&(0,ee.jsx)("p",{children:(0,ae.__)("Showing previous data. Select Refresh to try again.","spacepress-admin")})]}),g&&(0,ee.jsx)(uu.Notice,{status:"success",isDismissible:!0,onRemove:()=>f(""),children:g}),O()]})},C.key))})})}var G9=du,X9=void 0,J9="/identity";export{X9 as inspector,J9 as path,G9 as stage};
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
*/
