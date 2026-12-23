import '__i18n__';
var sy=Object.create;var Ks=Object.defineProperty;var ay=Object.getOwnPropertyDescriptor;var cy=Object.getOwnPropertyNames;var ly=Object.getPrototypeOf,uy=Object.prototype.hasOwnProperty;var Ie=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ue=(e,t)=>{for(var n in t)Ks(e,n,{get:t[n],enumerable:!0})},dy=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of cy(t))!uy.call(e,o)&&o!==n&&Ks(e,o,{get:()=>t[o],enumerable:!(r=ay(t,o))||r.enumerable});return e};var m=(e,t,n)=>(n=e!=null?sy(ly(e)):{},dy(t||!e||!e.__esModule?Ks(n,"default",{value:e,enumerable:!0}):n,e));var I=Ie((YR,fu)=>{"use strict";fu.exports=window.React});var Ys=Ie((qR,mu)=>{"use strict";mu.exports=window.wp.apiFetch});var hu=Ie((GR,gu)=>{"use strict";gu.exports=window.wp.components});var B=Ie((v0,Iu)=>{"use strict";Iu.exports=window.ReactJSXRuntime});var dn=Ie((C0,Mu)=>{"use strict";Mu.exports=window.ReactDOM});var J=Ie((Q0,Bu)=>{"use strict";Bu.exports=window.wp.element});var zd=Ie(Hd=>{"use strict";var wr=I();function bw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yw=typeof Object.is=="function"?Object.is:bw,vw=wr.useState,ww=wr.useEffect,xw=wr.useLayoutEffect,_w=wr.useDebugValue;function Rw(e,t){var n=t(),r=vw({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return xw(function(){o.value=n,o.getSnapshot=t,Ia(o)&&i({inst:o})},[e,n,t]),ww(function(){return Ia(o)&&i({inst:o}),e(function(){Ia(o)&&i({inst:o})})},[e]),_w(n),n}function Ia(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yw(e,n)}catch{return!0}}function Sw(e,t){return t()}var Cw=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Sw:Rw;Hd.useSyncExternalStore=wr.useSyncExternalStore!==void 0?wr.useSyncExternalStore:Cw});var so=Ie((OE,$d)=>{"use strict";$d.exports=zd()});var Kd=Ie(Wd=>{"use strict";var vi=I(),Ew=so();function Tw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kw=typeof Object.is=="function"?Object.is:Tw,Pw=Ew.useSyncExternalStore,Nw=vi.useRef,Aw=vi.useEffect,Ow=vi.useMemo,Iw=vi.useDebugValue;Wd.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=Nw(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Ow(function(){function c(f){if(!l){if(l=!0,u=f,f=r(f),o!==void 0&&s.hasValue){var p=s.value;if(o(p,f))return d=p}return d=f}if(p=d,kw(u,f))return p;var h=r(f);return o!==void 0&&o(p,h)?(u=f,p):(u=f,d=h)}var l=!1,u,d,g=n===void 0?null:n;return[function(){return c(t())},g===null?void 0:function(){return c(g())}]},[t,n,r,o]);var a=Pw(e,i[0],i[1]);return Aw(function(){s.hasValue=!0,s.value=a},[a]),Iw(a),a}});var qd=Ie((LE,Yd)=>{"use strict";Yd.exports=Kd()});var qn=Ie((EL,qm)=>{"use strict";qm.exports=window.wp.compose});var Rt=Ie((TL,Gm)=>{"use strict";Gm.exports=window.wp.i18n});var Cn=Ie((WL,ng)=>{"use strict";ng.exports=window.wp.primitives});var ru=Ie((wF,Ub)=>{"use strict";Ub.exports=window.wp.coreData});var ou=Ie((xF,Hb)=>{"use strict";Hb.exports=window.wp.data});var $b=Ie((_F,zb)=>{"use strict";zb.exports=window.wp.htmlEntities});var Yb=Ie((SF,Kb)=>{"use strict";Kb.exports=window.wp.notices});var ot=m(I()),ry=m(Ys()),cu=m(hu());var un=m(I(),1);var yu=m(I(),1),bu={};function ye(e,t){let n=yu.useRef(bu);return n.current===bu&&(n.current=e(t)),n}function An(e,t,n,r){let o=ye(wu).current;return py(o,e,t,n,r)&&xu(o,[e,t,n,r]),o.callback}function vu(e){let t=ye(wu).current;return fy(t,e)&&xu(t,e),t.callback}function wu(){return{callback:null,cleanup:null,refs:[]}}function py(e,t,n,r,o){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==r||e.refs[3]!==o}function fy(e,t){return e.refs.length!==t.length||e.refs.some((n,r)=>n!==t[r])}function xu(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let r=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(r[o]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=r[o];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ru=m(I(),1);var _u=m(I(),1),my=parseInt(_u.version,10);function ln(e){return my>=e}function qs(e){if(!Ru.isValidElement(e))return null;let t=e,n=t.props;return(ln(19)?n?.ref:t.ref)??null}function Hr(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function ue(){}var qt=Object.freeze([]),ge=Object.freeze({});function Su(e,t){let n={};for(let r in e){let o=e[r];if(t?.hasOwnProperty(r)){let i=t[r](o);i!=null&&Object.assign(n,i);continue}o===!0?n[`data-${r.toLowerCase()}`]="":o&&(n[`data-${r.toLowerCase()}`]=o.toString())}return n}function Cu(e,t){return typeof e=="function"?e(t):e}function Eu(e,t){return typeof e=="function"?e(t):e}var Tu={};function ve(e,t,n,r,o){if(!n&&!r&&!o&&!e)return Yo(t);let i=Yo(e);return t&&(i=zr(i,t)),n&&(i=zr(i,n)),r&&(i=zr(i,r)),o&&(i=zr(i,o)),i}function ku(e){if(e.length===0)return Tu;if(e.length===1)return Yo(e[0]);let t=Yo(e[0]);for(let n=1;n<e.length;n+=1)t=zr(t,e[n]);return t}function Yo(e){return Nu(e)?{...e(Tu)}:gy(e)}function zr(e,t){return Nu(t)?t(e):hy(e,t)}function gy(e){let t={...e};for(let n in t){let r=t[n];Pu(n,r)&&(t[n]=Au(r))}return t}function hy(e,t){if(!t)return e;for(let n in t){let r=t[n];switch(n){case"style":{e[n]=Hr(e.style,r);break}case"className":{e[n]=Gs(e.className,r);break}default:Pu(n,r)?e[n]=by(e[n],r):e[n]=r}}return e}function Pu(e,t){let n=e.charCodeAt(0),r=e.charCodeAt(1),o=e.charCodeAt(2);return n===111&&r===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function Nu(e){return typeof e=="function"}function by(e,t){return t?e?(...n)=>{let r=n[0];if(Ou(r)){let i=r;$r(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let o=t(...n);return e?.(...n),o}:Au(t):e}function Au(e){return e&&((...t)=>{let n=t[0];return Ou(n)&&$r(n),e(...t)})}function $r(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Gs(e,t){return t?e?t+" "+e:t:e}function Ou(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Xs=m(I(),1);function se(e,t,n={}){let r=t.render;n.enabled!==!1&&(r=xy(r));let o=yy(t,n,r);if(n.enabled===!1)return null;let i=n.state??ge;return _y(e,r,o,i)}function yy(e,t,n){let{className:r,style:o}=e,{state:i=ge,ref:s,props:a,stateAttributesMapping:c,enabled:l=!0}=t,u=l?Cu(r,i):void 0,d=l?Eu(o,i):void 0,g=l?Su(i,c):ge,f=l&&a?vy(a):void 0,p=l?Hr(g,f)??{}:ge;return typeof document<"u"&&(l?Array.isArray(s)?p.ref=vu([p.ref,qs(n),...s]):p.ref=An(p.ref,qs(n),s):An(null,null)),l?(u!==void 0&&(p.className=Gs(p.className,u)),d!==void 0&&(p.style=Hr(p.style,d)),p):ge}function vy(e){return Array.isArray(e)?ku(e):ve(void 0,e)}var wy=Symbol.for("react.lazy");function xy(e){if(e?.$$typeof!==wy)return e;let t=un.Children.toArray(e)[0];return un.isValidElement(t)?t:e}function _y(e,t,n,r){if(t){if(typeof t=="function")return t(n,r);let o=ve(n,t.props);return o.ref=n.ref,un.cloneElement(t,o)}return Ry(e,n)}function Ry(e,t){return e==="button"?(0,Xs.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Xs.createElement)("img",{alt:"",...t,key:t.key}):un.createElement(e,t)}function Sy(e,t){return function(r,...o){let i=new URL(e);return i.searchParams.set("code",r.toString()),o.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${r}; visit ${i} for the full message.`}}var Cy=Sy("https://base-ui.com/production-error","Base UI"),ke=Cy;var Ey=m(I(),1),Wr={...Ey};var Js=Wr.useInsertionEffect,Ty=Js&&Js!==Wr.useLayoutEffect?Js:e=>e();function F(e){let t=ye(ky).current;return t.next=e,Ty(t.effect),t.trampoline}function ky(){let e={next:void 0,callback:Py,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Py(){}var Lu=m(I(),1),Ny=()=>{},j=typeof document<"u"?Lu.useLayoutEffect:Ny;var Vu=m(I(),1);var ta=m(dn(),1);var Du=m(I(),1);function lr(e){Du.useEffect(e,qt)}var qo=null,N0=globalThis.requestAnimationFrame,Zs=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,r=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,r>0)for(let o=0;o<n.length;o+=1)n[o]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Go=new Zs;var Ft=class e{static create(){return new e}static request(t){return Go.request(t)}static cancel(t){return Go.cancel(t)}currentId=qo;request(t){this.cancel(),this.currentId=Go.request(()=>{this.currentId=qo,t()})}cancel=()=>{this.currentId!==qo&&(Go.cancel(this.currentId),this.currentId=qo)};disposeEffect=()=>this.cancel};function ur(){let e=ye(Ft.create).current;return lr(e.disposeEffect),e}function Fu(e){return e==null?e:"current"in e?e.current:e}function Qs(e,t){return e.getAnimations(t).filter(n=>{let r=n.effect?.getTiming();return r?.duration!==1/0&&r?.iterations!==1/0})}var dr={};Ue(dr,{endingStyle:()=>ea,startingStyle:()=>Kr});var Kr="data-starting-style",ea="data-ending-style";var Xo=null;function Ay(e){if(!Xo){let t=[];Xo=t,queueMicrotask(()=>{Xo=null,ta.flushSync(()=>{for(let n of t)n()})})}Xo.push(e)}function pr(e,t=!1,n=!1){let r=ur();return F((o,i=null)=>{r.cancel();let s=Fu(e);if(s==null)return;let a=s,c=()=>{if(!n){ta.flushSync(o);return}Ay(()=>{i?.aborted||o()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function l(){Promise.all(Qs(a).map(u=>u.finished.then(ue))).then(()=>{i?.aborted||c()},()=>{if(i?.aborted)return;if(Qs(a).some(d=>d.pending||d.playState!=="finished")){l();return}c()})}if(t){let u=Kr;if(!a.hasAttribute(u)){r.request(l);return}let d=new MutationObserver(()=>{a.hasAttribute(u)||(d.disconnect(),l())});d.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>d.disconnect(),{once:!0});return}r.request(l)})}function pn(e){let{enabled:t=!0,open:n,ref:r,batch:o=!1,onComplete:i}=e,s=F(i),a=pr(r,n,o);Vu.useEffect(()=>{if(!t)return;let c=new AbortController;return a(s,c.signal),()=>{c.abort()}},[t,n,s,a])}var Oy={[Kr]:""},Iy={[ea]:""},fr={transitionStatus(e){return e==="starting"?Oy:e==="ending"?Iy:null}};var na=m(I(),1);function fn(e,t=!1,n=!1,r=!1){let[o,i]=na.useState(e&&t?"idle":void 0),[s,a]=na.useState(e&&!r);return e&&!s&&(a(!0),i("starting")),!e&&s&&o!=="ending"&&!n&&i("ending"),!e&&!s&&o==="ending"&&i(void 0),j(()=>{if(!e&&s&&o!=="ending"&&n){let c=Ft.request(()=>{i("ending")});return()=>{Ft.cancel(c)}}},[e,s,o,n]),j(()=>{if(!e||t||o===void 0)return;let c=Ft.request(()=>{i(void 0)});return()=>{Ft.cancel(c)}},[t,e,o]),j(()=>{if(!e||!t)return;e&&s&&o!=="idle"&&i("starting");let c=Ft.request(()=>{i("idle")});return()=>{Ft.cancel(c)}},[t,e,s,o]),{mounted:s,setMounted:a,transitionStatus:o}}var Yr=0,ht=class e{static create(){return new e}currentId=Yr;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Yr,n()},t)}isStarted(){return this.currentId!==Yr}clear=()=>{this.currentId!==Yr&&(clearTimeout(this.currentId),this.currentId=Yr)};disposeEffect=()=>this.clear};function He(){let e=ye(ht.create).current;return lr(e.disposeEffect),e}function ju(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=ju(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function Ly(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=ju(e))&&(r&&(r+=" "),r+=t);return r}var K=Ly;var ra="data-wp-hash";function oa(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dy(document)),e.__wpStyleRuntime}function My(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ra}]`))if(n.getAttribute(ra)===t)return!0;return!1}function Uu(e,t,n){if(!e.head)return;let r=oa(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(My(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ra,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Dy(e){let t=oa();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Uu(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fy(e,t){let n=oa();n.styles.set(e,t);for(let r of n.documents.keys())Uu(r,e,t)}typeof process>"u",Fy("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var bt={"box-sizing":"ccc29f9575c4c758__box-sizing"};var ia="data-wp-hash";function sa(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jy(document)),e.__wpStyleRuntime}function Vy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ia}]`))if(n.getAttribute(ia)===t)return!0;return!1}function Hu(e,t,n){if(!e.head)return;let r=sa(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Vy(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ia,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function jy(e){let t=sa();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Hu(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function By(e,t){let n=sa();n.styles.set(e,t);for(let r of n.documents.keys())Hu(r,e,t)}typeof process>"u",By("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Le={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var On=m(I(),1);function zu({controlled:e,default:t,name:n,state:r="value"}){let{current:o}=On.useRef(e!==void 0),[i,s]=On.useState(()=>t),a=o&&e!==void 0?e:i,c=On.useCallback(l=>{o||s(l)},[]);return[a,c]}var Gt=m(I(),1);var Jo=m(I(),1),aa=Jo.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function $u(){return Jo.useContext(aa)}var Wu=m(B(),1);function Zo(e){let{children:t,elementsRef:n,labelsRef:r,onMapChange:o}=e,i=F(o),[,s]=Gt.useState(0),a=ye(Hy).current,c=ye(Uy).current,l=Gt.useRef(0),u=Gt.useRef(!0),d=Gt.useRef(null),g=Gt.useRef(null),f=F(()=>{u.current||(u.current=!0,s(y=>y+1))}),p=F((y,_)=>{c.set(y,_),f()}),h=F(y=>{c.delete(y),f()}),b=F(y=>{let _=new Map;return n.current.length=0,r&&(r.current.length=0),y.forEach(S=>{_.set(S.element,{...S.registration.metadata??{},index:S.index}),n.current[S.index]=S.element,r&&(r.current[S.index]=S.registration.label!==void 0?S.registration.label:S.registration.textRef?.current?.textContent??S.element.textContent)}),l.current=n.current.length,_});function R(y){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||y.length<2)return;let _=new MutationObserver(E=>{if(!Wy(E))return;let O=null;for(let k of y)if(k.isConnected){if(O&&Ku(O,k)>0){_.disconnect(),f();return}O=k}});g.current=_;let S=new Set;for(let E=1;E<y.length;E+=1){let O=$y(y[E-1],y[E]);O&&S.add(O)}S.forEach(E=>_.observe(E,{childList:!0}))}let v=F(()=>{let[y,_]=zy(c),S=b(y),E=d.current,O=!E||E.length!==y.length||y.some((k,C)=>{let L=E[C];return k.index!==L.index||k.element!==L.element||k.registration.index!==L.registration.index||k.registration.metadata!==L.registration.metadata});R(_),d.current=y,u.current=!1,O&&(a.forEach(k=>k(S)),i(S))});j(()=>(!u.current&&d.current&&b(d.current),()=>{n.current=[],r&&(r.current=[])}),[n,r,b]),j(()=>{u.current&&v()}),j(()=>()=>{g.current?.disconnect(),u.current=!0},[]);let x=F(y=>(a.add(y),()=>{a.delete(y)})),w=Gt.useMemo(()=>({register:p,unregister:h,subscribeMapChange:x,nextIndexRef:l}),[p,h,x,l]);return(0,Wu.jsx)(aa.Provider,{value:w,children:t})}function Uy(){return new Map}function Hy(){return new Set}function zy(e){let t=new Set,n=[],r=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,c={index:a??-1,element:s,registration:i};a===null?r.push(c):a>=0&&(t.add(a),n.push(c))});let o=0;return r.sort((i,s)=>Ku(i.element,s.element)),r.forEach(i=>{for(;t.has(o);)o+=1;i.index=o,n.push(i),o+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,r.map(i=>i.element)]}function $y(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function Wy(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function Ku(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var ei=m(I(),1);var Qo=m(I(),1);function mr(){let[,e]=Qo.useState({});return Qo.useCallback(()=>{e({})},[])}var Yu=0;function Ky(e,t="mui"){let n=ei.useRef(void 0),r=mr(),o=e??n.current;return ei.useEffect(()=>{n.current==null&&(Yu+=1,n.current=`${t}-${Yu}`,e==null&&r())},[e,t,r]),o}var qu=Wr.useId;function gr(e,t){if(qu!==void 0){let n=qu();return e??(t?`${t}-${n}`:n)}return Ky(e,t)}function ze(e){return gr(e,"base-ui")}function ie(e,t,n,r){let o=!1,i=!1,s=r??ge;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:n,...s}}var Z={};Ue(Z,{cancelOpen:()=>xv,chipRemovePress:()=>nv,clearPress:()=>tv,closePress:()=>Qy,closeWatcher:()=>fv,decrementPress:()=>iv,disabled:()=>Rv,drag:()=>bv,escapeKey:()=>pv,focusOut:()=>dv,imperativeAction:()=>Ev,incrementPress:()=>ov,initial:()=>Cv,inputBlur:()=>cv,inputChange:()=>sv,inputClear:()=>av,inputPaste:()=>lv,inputPress:()=>uv,itemPress:()=>Zy,keyboard:()=>gv,linkPress:()=>ev,listNavigation:()=>mv,missing:()=>Sv,none:()=>Yy,outsidePress:()=>Jy,pointer:()=>hv,popupClose:()=>wv,scrub:()=>vv,siblingOpen:()=>_v,swipe:()=>Tv,trackPress:()=>rv,triggerFocus:()=>Xy,triggerHover:()=>Gy,triggerPress:()=>qy,wheel:()=>yv,windowResize:()=>kv});var Yy="none",qy="trigger-press",Gy="trigger-hover",Xy="trigger-focus",Jy="outside-press",Zy="item-press",Qy="close-press",ev="link-press",tv="clear-press",nv="chip-remove-press",rv="track-press",ov="increment-press",iv="decrement-press",sv="input-change",av="input-clear",cv="input-blur",lv="input-paste",uv="input-press",dv="focus-out",pv="escape-key",fv="close-watcher",mv="list-navigation",gv="keyboard",hv="pointer",bv="drag",yv="wheel",vv="scrub",wv="popup-close",xv="cancel-open",_v="sibling-open",Rv="disabled",Sv="missing",Cv="initial",Ev="imperative-action",Tv="swipe",kv="window-resize";var In=m(I(),1);function ti(e={}){let{guess:t,label:n,metadata:r,textRef:o,index:i}=e,{register:s,unregister:a,subscribeMapChange:c,nextIndexRef:l}=$u(),u=In.useRef(-1),[d,g]=In.useState(i==null&&t?()=>{if(u.current===-1){let b=l.current;l.current+=1,u.current=b}return u.current}:-1),f=i??d,p=In.useRef(null),h=In.useCallback(b=>{let R=p.current;R&&a(R),p.current=b,b&&s(b,{metadata:r??null,index:i??null,label:n,textRef:o})},[i,s,a,r,n,o]);return j(()=>{if(i==null)return c(b=>{let R=p.current?b.get(p.current)?.index:null;R!=null&&g(R)})},[i,c]),{ref:h,index:f}}var br=m(I(),1);function ni(){return typeof window<"u"}function Mn(e){return ri(e)?(e.nodeName||"").toLowerCase():"#document"}function he(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Vt(e){var t;return(t=(ri(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ri(e){return ni()?e instanceof Node||e instanceof he(e).Node:!1}function re(e){return ni()?e instanceof Element||e instanceof he(e).Element:!1}function xe(e){return ni()?e instanceof HTMLElement||e instanceof he(e).HTMLElement:!1}function Xt(e){return!ni()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof he(e).ShadowRoot}function qr(e){let{overflow:t,overflowX:n,overflowY:r,display:o}=Me(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&o!=="inline"&&o!=="contents"}function Gu(e){return/^(table|td|th)$/.test(Mn(e))}function Gr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Pv=/transform|translate|scale|rotate|perspective|filter/,Nv=/paint|layout|strict|content/,Ln=e=>!!e&&e!=="none",ca;function oi(e){let t=re(e)?Me(e):e;return Ln(t.transform)||Ln(t.translate)||Ln(t.scale)||Ln(t.rotate)||Ln(t.perspective)||!ii()&&(Ln(t.backdropFilter)||Ln(t.filter))||Pv.test(t.willChange||"")||Nv.test(t.contain||"")}function Xu(e){let t=lt(e);for(;xe(t)&&!yt(t);){if(oi(t))return t;if(Gr(t))return null;t=lt(t)}return null}function ii(){return ca==null&&(ca=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ca}function yt(e){return/^(html|body|#document)$/.test(Mn(e))}function Me(e){return he(e).getComputedStyle(e)}function Xr(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function lt(e){if(Mn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Xt(e)&&e.host||Vt(e);return Xt(t)?t.host:t}function Ju(e){let t=lt(e);return yt(t)?(e.ownerDocument||e).body:xe(t)&&qr(t)?t:Ju(t)}function mn(e,t,n){var r;t===void 0&&(t=[]),n===void 0&&(n=!0);let o=Ju(e),i=o===((r=e.ownerDocument)==null?void 0:r.body),s=he(o);if(i){let a=si(s);return t.concat(s,s.visualViewport||[],qr(o)?o:[],a&&n?mn(a):[])}else return t.concat(o,mn(o,[],n))}function si(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var ai=m(I(),1),la=ai.createContext(void 0);function hr(e=!1){let t=ai.useContext(la);if(t===void 0&&!e)throw new Error(ke(16));return t}var Zu=m(I(),1);function Qu(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:o=0,isNativeButton:i}=e,s=r&&t!==!1,a=r&&t===!1;return{props:Zu.useMemo(()=>{let l={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return r||(l.tabIndex=o,!i&&n&&(l.tabIndex=t?o:-1)),(i&&(t||s)||!i&&n)&&(l["aria-disabled"]=n),i&&(!t||a)&&(l.disabled=n),l},[r,n,t,s,a,i,o])}}function Ce(e){return e?.ownerDocument||document}function ci(e,t,{detail:n=0,pointerType:r=""}={}){e.dispatchEvent(new(he(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:r,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function Jr(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:r=0,native:o=!0,composite:i}=e,s=br.useRef(null),a=hr(!0),c=i??a!==void 0,{props:l}=Qu({focusableWhenDisabled:n,disabled:t,composite:c,tabIndex:r,isNativeButton:o}),u=br.useCallback(()=>{let f=s.current;ua(f)&&c&&t&&l.disabled===void 0&&f.disabled&&(f.disabled=!1)},[t,l.disabled,c]);j(u,[u]);let d=br.useCallback((f={})=>{let{onClick:p,onMouseDown:h,onKeyUp:b,onKeyDown:R,onPointerDown:v,...x}=f;return ve({onClick(w){if(t){w.preventDefault();return}p?.(w)},onMouseDown(w){t||h?.(w)},onKeyDown(w){if(t||($r(w),R?.(w),w.baseUIHandlerPrevented))return;let y=w.target===w.currentTarget,_=w.currentTarget,S=ua(_),E=!o&&Av(_),O=y&&(o?S:!E),k=w.key==="Enter",C=w.key===" ",L=_.getAttribute("role"),M=L?.startsWith("menuitem")||L==="option"||L==="gridcell";if(y&&c&&C){if(w.defaultPrevented&&M)return;w.preventDefault(),(!o||S)&&(w.preventBaseUIHandler(),ci(_,w));return}if(!O||o||!C&&!k){y&&E&&C&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),k&&(w.preventBaseUIHandler(),ci(_,w)))},onKeyUp(w){if(!t){if($r(w),b?.(w),w.target===w.currentTarget&&o&&c&&ua(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!o&&!c&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),ci(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}v?.(w)}},o?{type:"button"}:{role:"button"},l,x)},[t,l,c,o]),g=F(f=>{s.current=f,u()});return{getButtonProps:d,buttonRef:g}}function ua(e){return xe(e)&&e.tagName==="BUTTON"}function Av(e){return xe(e)&&e.tagName==="A"&&!!e.href}function fe(e,t,n,r){return e.addEventListener(t,n,r),()=>{e.removeEventListener(t,n,r)}}function Qe(e){let t=ye(Ov,e).current;return t.next=e,j(t.effect),t}function Ov(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Tt={};Ue(Tt,{engine:()=>ga,env:()=>ba,mediaQuery:()=>ya,os:()=>fa,screenReader:()=>ha});var fa={};Ue(fa,{android:()=>nd,apple:()=>pa,ios:()=>da,linux:()=>Fv,mac:()=>rd,windows:()=>Dv});function Iv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:Lv,platform:Mv,maxTouchPoints:ed}=Iv(),Dn=Lv.toLowerCase(),Fn=Mv.toLowerCase();var da=/^i(os$|p)/.test(Fn)||Fn==="macintel"&&ed>1,td="android",nd=Fn===td||Dn.includes(td),rd=!da&&Fn.startsWith("mac"),Dv=Fn.startsWith("win"),Fv=!nd&&/^(linux|chrome os)/.test(Fn),pa=rd||da;var ga={};Ue(ga,{blink:()=>jv,gecko:()=>Vv,webkit:()=>ma});var ma=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Vv=!ma&&Dn.includes("firefox"),jv=!ma&&Dn.includes("chrom");var ha={};Ue(ha,{voiceOver:()=>Bv});var Bv=pa;var ba={};Ue(ba,{jsdom:()=>Uv});var Uv=/jsdom|happydom/.test(Dn);var ya={};Ue(ya,{iOS:()=>Hv});var Hv="@supports (-webkit-touch-callout: none)";var Ge=m(I(),1);function od(e){return"nativeEvent"in e}function id(e){return e.pointerType===""&&e.isTrusted?!0:Tt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Jt(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function sd(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function yr(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Xt(n)){let r=t;for(;r;){if(e===r)return!0;r=r.parentNode||r.host}}return!1}function Zt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Xt(n)?n.host:null)}return null}function Ee(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var va="data-base-ui-focusable";var wa="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var ad="data-open",cd="data-closed";var ld="data-anchor-hidden";var ui={};Ue(ui,{popupOpen:()=>li,pressed:()=>xa});var li="data-popup-open",xa="data-pressed";var $v={[li]:""},tC={[li]:"",[xa]:""},Wv={[ad]:""},Kv={[cd]:""},Yv={[ld]:""},ud={open(e){return e?$v:null}};var Zr={open(e){return e?Wv:Kv},anchorHidden(e){return e?Yv:null}},dd={...Zr,...fr};var oC=ui.popupOpen,Qr="data-trigger-disabled";function gn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Qr);for(let[,r]of t.entries())if(de(r,n))return!r.hasAttribute(Qr);return!1}function di(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function pd(e){return e.matches("html,body")}function fd(e){return xe(e)&&e.matches(wa)}function Ra(e){return Zt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${wa}`)!=null}function md(e){if(!e||Tt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function qv(e,t){return t!=null&&!Jt(t)?0:typeof e=="function"?e():e}function kt(e,t,n){let r=qv(e,n);return typeof r=="number"?r:r?.[t]}function Sa(e){return typeof e=="function"?e():e}function pi(e,t){return t||e==="click"||e==="mousedown"}function gd(e){return e?.includes("mouse")&&e!=="mousedown"}var hd=m(B(),1),bd=Ge.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ht,currentIdRef:{current:null},currentContextRef:{current:null}});function Gv(e,t){e.current=t.current}function Ca(e){let{children:t,delay:n,timeoutMs:r=0}=e,o=Ge.useRef(n),i=Ge.useRef(n),s=Ge.useRef(null),a=Ge.useRef(null),c=He();return j(()=>{if(i.current=n,!s.current){o.current=n;return}o.current={open:kt(o.current,"open"),close:kt(n,"close")}},[n,s,o,i]),(0,hd.jsx)(bd.Provider,{value:Ge.useMemo(()=>({hasProvider:!0,delayRef:o,initialDelayRef:i,currentIdRef:s,timeoutMs:r,currentContextRef:a,timeout:c}),[r,c]),children:t})}function Ea(e,t={open:!1}){let{open:n}=t,r=e.useState("floatingId"),o=Ge.useContext(bd),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:c,currentContextRef:l,hasProvider:u,timeout:d}=o,[g,f]=Ge.useState(!1),p=Ge.useRef(n);return j(()=>{p.current=n},[n]),j(()=>{function h(){l.current?.setIsInstantPhase(!1),i.current=null,l.current=null,s.current=c.current,d.clear()}if(i.current&&!n&&i.current===r){if(f(!1),a){let b=r;return d.start(a,()=>{e.select("open")||i.current&&i.current!==b||h()}),()=>{(p.current||i.current!==b)&&d.clear()}}h()}},[n,r,i,s,a,c,l,d,e]),j(()=>{if(!n)return;let h=l.current,b=i.current;d.clear(),l.current={onOpenChange:e.setOpen,setIsInstantPhase:f},i.current=r,s.current={open:0,close:kt(c.current,"close")},b!==null&&b!==r?(f(!0),h?.setIsInstantPhase(!0),h?.onOpenChange(!1,ie(Z.none))):(f(!1),h?.setIsInstantPhase(!1))},[n,r,e,i,s,c,l,d]),j(()=>()=>{if(i.current===r){if(l.current=null,!p.current)return;i.current=null,Gv(s,c),d.clear()}},[l,i,s,r,c,d]),Ge.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:g}),[i,u,s,g])}function Pt(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var hn=Math.min,Nt=Math.max,bn=Math.round,to=Math.floor,jt=e=>({x:e,y:e}),Xv={left:"right",right:"left",bottom:"top",top:"bottom"};function mi(e,t,n){return Nt(e,hn(t,n))}function Bt(e,t){return typeof e=="function"?e(t):e}function De(e){return e.split("-")[0]}function ut(e){return e.split("-")[1]}function gi(e){return e==="x"?"y":"x"}function no(e){return e==="y"?"height":"width"}function et(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ro(e){return gi(et(e))}function wd(e,t,n){n===void 0&&(n=!1);let r=ut(e),o=ro(e),i=no(o),s=o==="x"?r===(n?"end":"start")?"right":"left":r==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=eo(s)),[s,eo(s)]}function xd(e){let t=eo(e);return[fi(e),t,fi(t)]}function fi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var yd=["left","right"],vd=["right","left"],Jv=["top","bottom"],Zv=["bottom","top"];function Qv(e,t,n){switch(e){case"top":case"bottom":return n?t?vd:yd:t?yd:vd;case"left":case"right":return t?Jv:Zv;default:return[]}}function _d(e,t,n,r){let o=ut(e),i=Qv(De(e),n==="start",r);return o&&(i=i.map(s=>s+"-"+o),t&&(i=i.concat(i.map(fi)))),i}function eo(e){let t=De(e);return Xv[t]+e.slice(t.length)}function ew(e){var t,n,r,o;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(r=e.bottom)!=null?r:0,left:(o=e.left)!=null?o:0}}function hi(e){return typeof e!="number"?ew(e):{top:e,right:e,bottom:e,left:e}}function Vn(e){let{x:t,y:n,width:r,height:o}=e;return{width:r,height:o,top:n,left:t,right:t+r,bottom:n+o,x:t,y:n}}function oo(e,t){return t<0||t>=e.length}function Ta(e,t){return jn(e.current,{disabledIndices:t})}function ka(e,t){return jn(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function jn(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:r,amount:o=1}={}){let i=t;do i+=n?-o:o;while(i>=0&&i<=e.length-1&&Bn(e,i,r));return i}function Bn(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let o=e[t];return o?!nw(o)||o.matches(":disabled")?!0:!n&&(o.hasAttribute("disabled")||o.getAttribute("aria-disabled")==="true"):!1}function tw(e){return e.visibility==="hidden"||e.visibility==="collapse"}function nw(e,t=e?Me(e):null){return!e||!e.isConnected||!t||tw(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}function Qt(e,t,n=!0){return e.filter(o=>o.parentId===t).flatMap(o=>[...!n||o.context?.open?[o]:[],...Qt(e,o.id,n)])}function vr(e){return`data-base-ui-${e}`}var Xe=m(I(),1),Cd=m(dn(),1);var Rd={style:{transition:"none"}};var rw="data-base-ui-swipe-ignore",ow="data-swipe-ignore",CC=`[${rw}]`,EC=`[${ow}]`;var Sd={fallbackAxisSide:"end"};var Ed=m(B(),1),iw=Xe.createContext(null),sw=()=>Xe.useContext(iw),aw=vr("portal");function Td(e={}){let{ref:t,container:n,componentProps:r=ge,elementProps:o}=e,i=gr(),a=sw()?.portalNode,[c,l]=Xe.useState(null),[u,d]=Xe.useState(null),g=F(b=>{b!==null&&d(b)}),f=Xe.useRef(null);j(()=>{if(n===null){f.current&&(f.current=null,d(null),l(null));return}let b=(n&&(ri(n)?n:n.current))??a??document.body;if(b==null){f.current&&(f.current=null,d(null),l(null));return}f.current!==b&&(f.current=b,d(null),l(b))},[n,a]);let p=se("div",r,{ref:[t,g],props:[{id:i,[aw]:""},o]}),h=c&&p?Cd.createPortal(p,c):null;return{node:u,nodeId:Xe.isValidElement(p)?p.props.id:void 0,subtree:h}}var Un=m(I(),1);function kd(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(r=>r(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var cw=m(B(),1),lw=Un.createContext(null),uw=Un.createContext(null),bi=()=>Un.useContext(lw)?.id||null,yn=e=>{let t=Un.useContext(uw);return e??t};var tt=m(I(),1);function dw(e,t){let n=null,r=null,o=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",c=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",l=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,d=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),r==null&&t.y&&a&&(r=i.y-t.y),d-=n||0,g-=r||0,(!o||c)&&(d=s&&t.x!=null?t.x:d,g=a&&t.y!=null?t.y:g),o=!0,{width:l,height:u,x:d,y:g,top:g,right:d+l,bottom:g+u,left:d}}}}function Pd(e){return e!=null&&e.clientX!=null}function Pa(e,t={}){let{enabled:n=!0,axis:r="both"}=t,o=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,c=tt.useRef(!1),l=tt.useRef(null),[u,d]=tt.useState(),[g,f]=tt.useState([]),p=F(x=>{e.set("positionReference",x)}),h=F((x,w,y)=>{c.current||a.current.openEvent&&!Pd(a.current.openEvent)||e.set("positionReference",dw(y??s,{x,y:w,axis:r,dataRef:a,pointerType:u}))}),b=F(x=>{o?l.current||(h(x.clientX,x.clientY,x.currentTarget),f([])):h(x.clientX,x.clientY,x.currentTarget)}),R=Jt(u)?i:o;tt.useEffect(()=>{if(!n){p(s);return}if(!R)return;function x(){l.current?.(),l.current=null}let w=he(i);function y(_){let S=Ee(_);de(i,S)?x():h(_.clientX,_.clientY)}return!a.current.openEvent||Pd(a.current.openEvent)?l.current=fe(w,"mousemove",y):p(s),x},[R,n,i,a,s,e,h,p,g]),tt.useEffect(()=>()=>{e.set("positionReference",null)},[e]),tt.useEffect(()=>{n&&!i&&(c.current=!1)},[n,i]),tt.useEffect(()=>{!n&&o&&(c.current=!0)},[n,o]);let v=tt.useMemo(()=>{function x(w){d(w.pointerType)}return{onPointerDown:x,onPointerEnter:x,onMouseMove:b,onMouseEnter:b}},[b]);return tt.useMemo(()=>n?{reference:v,trigger:v}:{},[n,v])}var $e=m(I(),1);function pw(){return!1}function fw(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Na(e,t={}){let{enabled:n=!0,escapeKey:r=!0,outsidePress:o=!0,outsidePressEvent:i="sloppy",referencePress:s=pw,bubbles:a,externalTree:c}=t,l=e.useState("open"),u=e.useState("floatingElement"),{dataRef:d,events:g}=e.context,f=yn(c),p=F(typeof o=="function"?o:()=>!1),h=typeof o=="function"?p:o,b=h!==!1,R=F(()=>i),{escapeKey:v,outsidePress:x}=fw(a),w=$e.useRef(!1),y=$e.useRef(!1),_=$e.useRef(!1),S=$e.useRef(!1),E=$e.useRef(!1),O=$e.useRef(""),k=$e.useRef(null),C=He(),L=He(),M=He(),U=F(()=>{L.clear(),d.current.insideReactTree=!1}),T=F(P=>{let V=d.current.floatingContext?.nodeId;return(f?Qt(f.nodesRef.current,V):[]).some(H=>H.context?.open&&!H.context.dataRef.current[P])}),A=F(P=>di(P,e.select("floatingElement"))||di(P,e.select("domReferenceElement"))),q=F(P=>{s()&&e.setOpen(!1,ie(Z.triggerPress,P.nativeEvent))}),N=F(P=>{if(!l||!n||!r||P.key!=="Escape")return;let V=od(P)?P.nativeEvent:P;if(E.current||V.isComposing||!v&&T("__escapeKeyBubbles"))return;let z=ie(Z.escapeKey,V);e.setOpen(!1,z),z.isCanceled||P.preventDefault(),!v&&!z.isPropagationAllowed&&P.stopPropagation()}),D=F(()=>{d.current.insideReactTree=!0,L.start(0,U)}),W=F(P=>{if(!l||!n||P.button!==0)return;let V=Ee(P.nativeEvent);de(e.select("floatingElement"),V)&&(w.current||(w.current=!0,y.current=!1))}),$=F(P=>{!l||!n||(P.defaultPrevented||P.nativeEvent.defaultPrevented)&&w.current&&(y.current=!0)});$e.useEffect(()=>{function P(V){V.open||(S.current=!1)}return g.on("openchange",P),()=>{g.off("openchange",P)}},[g]),$e.useEffect(()=>U,[U]),$e.useEffect(()=>{if(!l||!n)return l||(S.current=!1,E.current=!1,O.current="",k.current=null),U;d.current.__escapeKeyBubbles=v,d.current.__outsidePressBubbles=x;let P=new ht,V=Ce(u);function z(){M.clear(),E.current=!0}function H(){E.current=!0,M.start(Tt.engine.webkit?5:0,()=>{E.current=!1})}function G(){_.current=!0,P.start(0,()=>{_.current=!1})}function ne(){w.current=!1,y.current=!1}function le(){let X=O.current,Q=X==="pen"||!X?"mouse":X,je=R(),Be=typeof je=="function"?je():je;return typeof Be=="string"?Be:Be[Q]}function be(X){let Q=le();return Q==="intentional"&&X.type!=="click"||Q==="sloppy"&&X.type==="click"}function oe(X){let Q=d.current.floatingContext?.nodeId,je=f&&Qt(f.nodesRef.current,Q).some(Be=>di(X,Be.context?.elements.floating));return A(X)||je}function me(X){if(be(X)){X.type!=="click"&&!A(X)&&(P.clear(),_.current=!1),U();return}if(d.current.insideReactTree){U();return}let Q=Ee(X),je=`[${vr("inert")}]`,Be=re(Q)?Q.getRootNode():null,ft=Array.from((Xt(Be)?Be:Ce(e.select("floatingElement"))).querySelectorAll(je)),Pn=e.context.triggerElements;if(Q&&(Pn.hasElement(Q)||Pn.hasMatchingElement(at=>de(at,Q))))return;let Dt=re(Q)?Q:null;for(;Dt&&!yt(Dt);){let at=lt(Dt);if(yt(at)||!re(at))break;Dt=at}if(!(ft.length&&re(Q)&&!pd(Q)&&!de(Q,e.select("floatingElement"))&&ft.every(at=>!de(Dt,at)))){if(xe(Q)&&!("touches"in X)){let at=yt(Q),mt=Me(Q),jr=/auto|scroll/,jo=at||jr.test(mt.overflowX),Bo=at||jr.test(mt.overflowY),sr=jo&&Q.clientWidth>0&&Q.scrollWidth>Q.clientWidth,Uo=Bo&&Q.clientHeight>0&&Q.scrollHeight>Q.clientHeight,ar=mt.direction==="rtl",Nn=Uo&&(ar?X.offsetX<=Q.offsetWidth-Q.clientWidth:X.offsetX>Q.clientWidth),Ho=sr&&X.offsetY>Q.clientHeight;if(Nn||Ho)return}if(!oe(X)){if(le()==="intentional"){if(X.detail!==0&&!id(X)&&!S.current)return;if(_.current){P.clear(),_.current=!1;return}}typeof h=="function"&&!h(X)||T("__outsidePressBubbles")||(e.setOpen(!1,ie(Z.outsidePress,X)),U())}}}function Se(X){le()!=="sloppy"||X.pointerType==="touch"||!e.select("open")||!n||A(X)||me(X)}function it(X){if(le()!=="sloppy"||!e.select("open")||!n||A(X))return;let Q=X.touches[0];Q&&(k.current={startTime:Date.now(),startX:Q.clientX,startY:Q.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},C.start(1e3,()=>{k.current&&(k.current.dismissOnTouchEnd=!1,k.current.dismissOnMouseDown=!1)}))}function Oe(X,Q){let je=Ee(X);if(!je)return;let Be=fe(je,X.type,()=>{Q(X),Be()})}function Mt(X){O.current="touch",Oe(X,it)}function sn(X){C.clear(),X.type==="pointerdown"&&(X.button===0&&(S.current=!0),O.current=X.pointerType),!(X.type==="mousedown"&&k.current&&!k.current.dismissOnMouseDown)&&Oe(X,Q=>{Q.type==="pointerdown"?Se(Q):me(Q)})}function st(X){if(X.type==="pointercancel"&&(S.current=!1),!w.current)return;let Q=y.current;if(ne(),le()==="intentional"){if(X.type==="pointercancel"){Q&&G();return}if(!oe(X)){if(Q){G();return}typeof h=="function"&&!h(X)||(P.clear(),_.current=!0,U())}}}function Mo(X){if(le()!=="sloppy"||!k.current||A(X))return;let Q=X.touches[0];if(!Q)return;let je=Math.abs(Q.clientX-k.current.startX),Be=Math.abs(Q.clientY-k.current.startY),ft=Math.sqrt(je*je+Be*Be);ft>5&&(k.current.dismissOnTouchEnd=!0),ft>10&&(me(X),C.clear(),k.current=null)}function Do(X){Oe(X,Mo)}function Fo(X){le()!=="sloppy"||!k.current||A(X)||(k.current.dismissOnTouchEnd&&me(X),C.clear(),k.current=null)}function Vo(X){Oe(X,Fo)}let Vr=Pt(r&&Pt(fe(V,"keydown",N),fe(V,"compositionstart",z),fe(V,"compositionend",H)),b&&Pt(fe(V,"click",sn,!0),fe(V,"pointerdown",sn,!0),fe(V,"pointerup",st,!0),fe(V,"pointercancel",st,!0),fe(V,"mousedown",sn,!0),fe(V,"mouseup",st,!0),fe(V,"touchstart",Mt,{capture:!0,passive:!0}),fe(V,"touchmove",Do,{capture:!0,passive:!0}),fe(V,"touchend",Vo,{capture:!0,passive:!0})));return()=>{Vr(),P.clear(),ne(),_.current=!1}},[d,u,r,b,h,l,n,v,x,N,U,R,T,A,f,e,C,M]);let Y=$e.useMemo(()=>({onKeyDown:N,onPointerDown:q,onClick:q}),[N,q]),te=$e.useMemo(()=>({onKeyDown:N,onPointerDown:$,onMouseDown:$,onClickCapture:D,onMouseDownCapture(P){D(),W(P)},onPointerDownCapture(P){D(),W(P)},onMouseUpCapture:D,onTouchEndCapture:D,onTouchMoveCapture:D}),[N,D,W,$]);return $e.useMemo(()=>n?{reference:Y,floating:te,trigger:Y}:{},[n,Y,te])}var yi=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,r=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=r}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let r;if(t){for(let o=this.attachedStores.length-1;o>=0&&!r;o-=1)r=this.attachedStores[o].context.triggerElements.getById(t);r??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!r&&this.throwOnMissingTrigger)throw new Error(ke(99,this.componentName,t,this.componentName));n.setOpen(!0,ie(Z.imperativeAction,void 0,r))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ie(Z.imperativeAction))}};var Oa=m(I(),1),Id=m(dn(),1);function Nd(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:r,floatingId:o,nested:i,onOpenChange:s}=e,a=t.useState("open"),c=t.useState("activeTriggerElement"),l=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",o),j(()=>{let d={open:a,floatingId:o,referenceElement:c,floatingElement:l};re(c)&&(d.domReferenceElement=c),r.state.positionReference===r.state.referenceElement&&(d.positionReference=c),r.update(d)},[a,o,c,l,r]),r.context.onOpenChange=u,r.context.nested=i,r}var Aa=m(I(),1);function Ad(e){let{open:t,ref:n,preventUnmountOnClose:r,setPreventUnmountOnClose:o,onUnmount:i,animateInitialOpen:s}=e,a=F(o),{mounted:c,setMounted:l,transitionStatus:u}=fn(t,!1,!1,s),d=t?!1:r;j(()=>{t&&a(!1)},[t,a]);let g=Aa.useRef(c),f=Aa.useRef(!1),p=mr(),h=()=>{g.current=!1,l(!1),i()};j(()=>{g.current=c,f.current&&(f.current=!1,!t&&c&&h())});let b=F(()=>{if(g.current){if(t){f.current=!0,p();return}h()}});return pn({enabled:c&&!t&&!d,open:t,ref:n,onComplete(){t||b()}}),{mounted:c,transitionStatus:u,preventUnmountingOnClose:d,forceUnmount:b}}var Ld={tabIndex:-1,[va]:""};function Md(e,t=!1){let n=gr(),r=bi()!=null,o=ye(()=>e(n,r)).current;return Nd({popupStore:o,treatPopupAsFloatingElement:t,floatingRootContext:o.state.floatingRootContext,floatingId:n,nested:r,onOpenChange:o.setOpen}),o}function Dd({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function Od(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function mw(e,t){let n=Oa.useRef(null);return F(r=>{let o=n.current;if(o!==null){if(o.element===r&&o.store===t&&o.id===e)return;n.current=null;let i=o.store;i.context.triggerElements.getById(o.id)===o.element&&(i.context.triggerElements.delete(o.id),Od(i))}r!==null&&e!==void 0&&(n.current={store:t,id:e,element:r},t.context.triggerElements.add(e,r),Od(t))})}function gw(e,t,n,r=!1){let o=e.preventUnmountingOnClose;t?o=!1:r&&(o=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:o,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function hw(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function Fd(e,t,n,r={}){let o=n.reason,i=o===Z.triggerHover,s=t&&o===Z.triggerFocus,a=!t&&(o===Z.triggerPress||o===Z.escapeKey),c=hw(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;r.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let u=gw(e.state,t,n.trigger,c()),d={...r.extraState,...u};s?d.instantType="focus":a?d.instantType="dismiss":i&&(d.instantType=void 0),e.update(d)};i?Id.flushSync(l):l()}function Vd(e,t,n,r){let o=n.useState("isMountedByTrigger",e),i=mw(e,n),s=F(c=>{let l=n.select("open"),u=n.select("activeTriggerId");if(u===e){let d={activeTriggerElement:c,...l?r:null};n.update(d);return}if(u==null&&l&&!n.state.openedWithoutTrigger){let d={activeTriggerId:e??null,activeTriggerElement:c,...r};n.update(d)}}),a=F(c=>{i(c),c&&s(c)});return j(()=>(a(t.current),()=>a(null)),[a,t,n,e]),j(()=>{if(o){let c={activeTriggerElement:t.current,...r};n.update(c)}},[o,n,t,...Object.values(r)]),{registerTrigger:a,isMountedByThisTrigger:o}}function jd(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,r=Oa.useRef(null),o=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");j(()=>{if(!o){r.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let c=e.context.triggerElements.size,l={};e.state.triggerCount!==c&&(l.triggerCount=c);let u=e.select("activeTriggerId"),d=null;if(u){let g=e.context.triggerElements.getById(u);if(g)r.current=u,g!==e.state.activeTriggerElement&&(l.activeTriggerElement=g);else{for(let[f,p]of e.context.triggerElements.entries())if(p===e.state.activeTriggerElement){l.activeTriggerId=f,l.activeTriggerElement=p,r.current=f;break}l.activeTriggerId===void 0&&(r.current===u?d=u:r.current=null)}}else r.current=null;if(!d&&!u&&!e.state.openedWithoutTrigger&&c===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[f,p]=g.value;l.activeTriggerId=f,l.activeTriggerElement=p,r.current=f}}(l.triggerCount!==void 0||l.activeTriggerId!==void 0||l.activeTriggerElement!==void 0)&&e.update(l),d&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===d&&!e.context.triggerElements.getById(d)){let g=ie(Z.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[o,e,i,s,a,n])}function Bd(e,t,n,r){let{mounted:o,transitionStatus:i,forceUnmount:s}=Ad({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:r,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ye(()=>(t.set("mounted",o),null)),t.useSyncedValues({mounted:o,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Ud(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:ge,inactiveTriggerProps:ge,popupProps:ge})},[e])}var io=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var Qd=m(I(),1),Fa=m(so(),1),ep=m(qd(),1);var Gd=m(I(),1);var La=[],Ma;function Xd(){return Ma}function Jd(e){La.push(e)}function Da(e){let t=(n,r)=>{let o=ye(Lw).current,i;try{Ma=o;for(let s of La)s.before(o);i=e(n,r);for(let s of La)s.after(o);o.didInitialize=!0}finally{Ma=void 0}return i};return t.displayName=e.displayName||e.name,t}function Zd(e){return Gd.forwardRef(Da(e))}function Lw(){return{didInitialize:!1}}var Mw=ln(19),Dw=Mw?Vw:jw;function wi(e,t,n,r,o){return Dw(e,t,n,r,o)}function Fw(e,t,n,r,o){let i=Qd.useCallback(()=>t(e.getSnapshot(),n,r,o),[e,t,n,r,o]);return(0,Fa.useSyncExternalStore)(e.subscribe,i,i)}Jd({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let r=e.syncHooks[n],o=r.selector(r.store.state,r.a1,r.a2,r.a3);Object.is(r.value,o)||(t=!0,r.value=o)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let o of e.syncHooks)n.add(o.store);let r=[];for(let o of n)r.push(o.subscribe(t));return()=>{for(let o of r)o()}}),(0,Fa.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function Vw(e,t,n,r,o){let i=Xd();if(!i)return Fw(e,t,n,r,o);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,r)||!Object.is(a.a3,o))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=r,a.a3=o,a.value=t(e.getSnapshot(),n,r,o))):(a={store:e,selector:t,a1:n,a2:r,a3:o,value:t(e.getSnapshot(),n,r,o)},i.syncHooks.push(a)),a.value}function jw(e,t,n,r,o){return(0,ep.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,r,o))}var xi=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let r of this.listeners){if(n!==this.updateTick)return;r(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,r,o){return wi(this,t,n,r,o)}};var Hn=m(I(),1);var vn=class extends xi{constructor(t,n={},r){super(t),this.context=n,this.selectors=r}useSyncedValue(t,n){Hn.useDebugValue(t);let r=this;j(()=>{r.state[t]!==n&&r.set(t,n)},[r,t,n])}useSyncedValueWithCleanup(t,n){let r=this;j(()=>(r.state[t]!==n&&r.set(t,n),()=>{r.set(t,void 0)}),[r,t,n])}useSyncedValues(t){let n=this,r=Object.values(t);j(()=>{n.update(t)},[n,...r])}useControlledProp(t,n){Hn.useDebugValue(t);let r=this,o=n!==void 0;j(()=>{o&&!Object.is(r.state[t],n)&&r.setState({...r.state,[t]:n})},[r,t,n,o])}select(t,n,r,o){let i=this.selectors[t];return i(this.state,n,r,o)}useState(t,n,r,o){return Hn.useDebugValue(t),wi(this,this.selectors[t],n,r,o)}useContextCallback(t,n){Hn.useDebugValue(t);let r=F(n??ue);this.context[t]=r}useStateSetter(t){let n=Hn.useRef(void 0);return n.current===void 0&&(n.current=r=>{this.set(t,r)}),n.current}observe(t,n){let r;typeof t=="function"?r=t:r=this.selectors[t];let o=r(this.state);return n(o,o,this),this.subscribe(i=>{let s=r(i);if(!Object.is(o,s)){let a=o;o=s,n(s,a,this)}})}};var Bw={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},_i=class extends vn{constructor(t){let{syncOnly:n,nested:r,onOpenChange:o,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:o,dataRef:{current:{}},events:kd(),nested:r,triggerElements:i},Bw),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&sd(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let r={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",r)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function np(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new _i({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:ge,inactiveTriggerProps:ge,popupProps:ge}}var ao=e=>e.triggerIdProp??e.activeTriggerId,Ri=e=>e.openProp??e.open,tp=e=>(e.popupElement?.id??e.floatingId)||void 0;function rp(e,t){return t!==void 0&&Ri(e)&&ao(e)===t}function Uw(e,t){return rp(e,t)?!0:t!==void 0&&Ri(e)&&ao(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var op={open:Ri,mounted:e=>e.mounted,transitionStatus:e=>Ri(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ao,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:tp,isTriggerActive:(e,t)=>t!==void 0&&ao(e)===t,isOpenedByTrigger:(e,t)=>rp(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ao(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Uw(e,t)?tp(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var Va=m(I(),1),ip=m(so(),1);function sp(e){let t=Va.useCallback(r=>e===void 0?ue:e.subscribeStore(r),[e]),n=Va.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,ip.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Ut=m(I(),1);var ja=Tt.os.mac&&Tt.engine.webkit;function Ba(e,t={}){let{enabled:n=!0,delay:r}=t,{events:o,dataRef:i}=e.context,s=Ut.useRef(!1),a=Ut.useRef(null),c=Ut.useRef(!0),l=He();Ut.useEffect(()=>{let d=e.select("domReferenceElement");if(!n)return;let g=he(d);function f(){let b=e.select("domReferenceElement");!e.select("open")&&xe(b)&&b===yr(Ce(b))&&(s.current=!0,a.current=b)}function p(){c.current=!0}function h(){c.current=!1}return Pt(fe(g,"blur",f),ja&&fe(g,"keydown",p,!0),ja&&fe(g,"pointerdown",h,!0))},[e,n]),Ut.useEffect(()=>{if(!n)return;function d(g){if(g.reason===Z.triggerPress||g.reason===Z.escapeKey){let f=e.select("domReferenceElement");re(f)&&(a.current=f,s.current=!0)}}return o.on("openchange",d),()=>{o.off("openchange",d)}},[o,n,e]);let u=Ut.useMemo(()=>{function d(){s.current=!1,a.current=null}return{onMouseLeave(){d()},onFocus(g){let f=g.currentTarget;if(s.current){if(a.current===f)return;d()}let p=Ee(g.nativeEvent);if(re(p)){if(ja&&!g.relatedTarget){if(!c.current&&!fd(p))return}else if(!md(p))return}let h=gn(g.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:R}=g;if(e.select("open")&&h||!r){e.setOpen(!0,ie(Z.triggerFocus,b,R));return}l.start(r,()=>{s.current||e.setOpen(!0,ie(Z.triggerFocus,b,R))})},onBlur(g){d();let f=g.relatedTarget,p=g.nativeEvent,h=re(f)&&f.hasAttribute(vr("focus-guard"))&&f.getAttribute("data-type")==="outside";l.start(0,()=>{let b=e.select("domReferenceElement"),R=yr(Ce(b));!f&&R===b||de(i.current.floatingContext?.refs.floating.current,R)||de(b,R)||h||gn(f??R,e.context.triggerElements)||e.setOpen(!1,ie(Z.triggerFocus,p))})}}},[i,r,e,l]);return Ut.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Ha=m(I(),1);var Ua=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ht;restTimeout=new ht;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Si=new WeakMap;function xr(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Si.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Si.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function Ci(e,t){let{scopeElement:n,referenceElement:r,floatingElement:o}=t,i=Si.get(n);i&&i!==e&&xr(i),xr(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=r,e.pointerEventsFloatingElement=o,Si.set(n,e),n.style.pointerEvents="none",r.style.pointerEvents="auto",o.style.pointerEvents="auto"}function _r(e){let t=e.context.dataRef.current,n=ye(()=>t.hoverInteractionState??Ua.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),lr(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function za(e,t={}){let{enabled:n=!0,closeDelay:r=0,nodeId:o}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:c}=e.context,l=yn(),u=bi(),d=_r(e),g=He(),f=F(()=>pi(c.current.openEvent?.type,d.interactedInside)),p=F(()=>gd(c.current.openEvent?.type)),h=F(()=>{xr(d)});j(()=>{i||(d.pointerType=void 0,d.restTimeoutPending=!1,d.interactedInside=!1,h())},[i,d,h]),Ha.useEffect(()=>h,[h]),j(()=>{if(n&&i&&d.handleCloseOptions?.blockPointerEvents&&p()&&re(a)&&s){let b=a,R=s,v=Ce(s),x=l?.nodesRef.current.find(S=>S.id===u)?.context?.elements.floating;x&&(x.style.pointerEvents="");let w=d.pointerEventsScopeElement!==R?d.pointerEventsScopeElement:null,y=x!==R?x:null,_=d.handleCloseOptions?.getScope?.()??w??y??Zt(b,"[data-rootownerid]")??v.body;return Ci(d,{scopeElement:_,referenceElement:b,floatingElement:R}),()=>{h()}}},[n,i,a,s,d,p,l,u,h]),Ha.useEffect(()=>{if(!n)return;function b(){return!!(l&&u&&Qt(l.nodesRef.current,u).length>0)}function R(S){let E=kt(r,"close",d.pointerType),O=()=>{e.setOpen(!1,ie(Z.triggerHover,S)),l?.events.emit("floating.closed",S)};E?d.openChangeTimeout.start(E,O):(d.openChangeTimeout.clear(),O())}function v(S){let E=Ee(S);if(!Ra(E)){d.interactedInside=!1;return}d.interactedInside=Zt(E,"[aria-haspopup]")!=null}function x(){d.openChangeTimeout.clear(),g.clear(),l?.events.off("floating.closed",y),h()}function w(S){if(b()&&l){l.events.on("floating.closed",y);return}if(gn(S.relatedTarget,e.context.triggerElements))return;let E=c.current.floatingContext?.nodeId??o,O=S.relatedTarget;if(!(l&&E&&re(O)&&Qt(l.nodesRef.current,E,!1).some(C=>de(C.context?.elements.floating,O)))){if(d.handler){d.handler(S);return}h(),p()&&!f()&&R(S)}}function y(S){!l||!u||b()||g.start(0,()=>{l.events.off("floating.closed",y),e.setOpen(!1,ie(Z.triggerHover,S)),l.events.emit("floating.closed",S)})}let _=s;return Pt(_&&fe(_,"mouseenter",x),_&&fe(_,"mouseleave",w),_&&fe(_,"pointerdown",v,!0),()=>{l?.events.off("floating.closed",y)})},[n,s,e,c,r,o,p,f,h,d,l,u,g])}var wn=m(I(),1),ap=m(dn(),1);var Hw={current:null};function $a(e,t={}){let{enabled:n=!0,delay:r=0,handleClose:o=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:c=Hw,externalTree:l,isActiveTrigger:u=!0,getHandleCloseContext:d,isClosing:g,shouldOpen:f,guardStaleOpen:p=!1}=t,{dataRef:h,events:b}=e.context,R=yn(l),v=_r(e),x=wn.useRef(!1),w=Qe(o),y=Qe(r),_=Qe(s),S=Qe(n),E=Qe(f),O=Qe(g),k=F(()=>pi(h.current.openEvent?.type,v.interactedInside)),C=F(()=>E.current?.()!==!1),L=F((T,A,q)=>{let N=e.context.triggerElements;if(N.hasElement(A))return!T||!de(T,A);if(!re(q))return!1;let D=q;return N.hasMatchingElement(W=>de(W,D))&&(!T||!de(T,D))}),M=F(()=>{if(!v.handler)return;Ce(e.select("domReferenceElement")).removeEventListener("mousemove",v.handler),v.handler=void 0}),U=F(()=>{xr(v)});return u&&(v.handleCloseOptions=o?.__options),wn.useEffect(()=>M,[M]),wn.useEffect(()=>{if(!n)return;function T(A){A.open?x.current=!1:(x.current=A.reason===Z.triggerHover,M(),v.openChangeTimeout.clear(),v.restTimeout.clear(),v.blockMouseMove=!0,v.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,v,M]),wn.useEffect(()=>{if(!n)return;function T($,Y=!0){let te=kt(y.current,"close",v.pointerType);te?v.openChangeTimeout.start(te,()=>{e.setOpen(!1,ie(Z.triggerHover,$)),R?.events.emit("floating.closed",$)}):Y&&(v.openChangeTimeout.clear(),e.setOpen(!1,ie(Z.triggerHover,$)),R?.events.emit("floating.closed",$))}let A=c.current??(u?e.select("domReferenceElement"):null);if(!re(A))return;function q($){if(v.openChangeTimeout.clear(),v.blockMouseMove=!1,i&&!Jt(v.pointerType))return;let Y=Sa(_.current),te=kt(y.current,"open",v.pointerType),P=Ee($),V=$.currentTarget??null,z=e.select("domReferenceElement"),H=V;if(re(P)&&!e.context.triggerElements.hasElement(P)){for(let Oe of e.context.triggerElements.elements())if(de(Oe,P)){H=Oe;break}}re(V)&&re(z)&&!e.context.triggerElements.hasElement(V)&&de(V,z)&&(H=z);let G=H==null?!1:L(z,H,P),ne=e.select("open"),le=O.current?.()??e.select("transitionStatus")==="ending",be=!ne&&le&&x.current,oe=!G&&re(H)&&re(z)&&de(z,H)&&be,me=Y>0&&!te,Se=G&&(ne||be)||oe,it=!ne||G;if(Se){C()&&e.setOpen(!0,ie(Z.triggerHover,$,H));return}me||(te?v.openChangeTimeout.start(te,()=>{it&&C()&&e.setOpen(!0,ie(Z.triggerHover,$,H))}):it&&C()&&e.setOpen(!0,ie(Z.triggerHover,$,H)))}function N($){if(k()){U();return}M();let Y=e.select("domReferenceElement"),te=Ce(Y);v.restTimeout.clear(),v.restTimeoutPending=!1;let P=h.current.floatingContext??d?.();if(gn($.relatedTarget,e.context.triggerElements))return;if(w.current&&P){e.select("open")||v.openChangeTimeout.clear();let z=c.current;v.handler=w.current({...P,tree:R,x:$.clientX,y:$.clientY,onClose(){U(),M(),S.current&&!k()&&z===e.select("domReferenceElement")&&T($,!0)}}),te.addEventListener("mousemove",v.handler),v.handler($);return}(v.pointerType==="touch"?!de(e.select("floatingElement"),$.relatedTarget):!0)&&T($)}function D($){de(A,$.relatedTarget)||(v.openChangeTimeout.clear(),v.restTimeout.clear(),v.restTimeoutPending=!1)}let W=p?fe(A,"mouseout",D):void 0;return a?Pt(fe(A,"mousemove",q,{once:!0}),fe(A,"mouseenter",q),fe(A,"mouseleave",N),W):Pt(fe(A,"mouseenter",q),fe(A,"mouseleave",N),W)},[M,U,h,y,e,n,w,v,u,L,k,i,a,_,c,R,S,d,O,C,p]),wn.useMemo(()=>{if(!n)return;function T(A){v.pointerType=A.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(A){let{nativeEvent:q}=A,N=A.currentTarget,D=e.select("domReferenceElement"),W=e.select("open"),$=L(D,N,A.target);if(i&&!Jt(v.pointerType))return;if(W&&$&&v.handleCloseOptions?.blockPointerEvents){let P=e.select("floatingElement");if(P){let V=v.handleCloseOptions?.getScope?.()??N.ownerDocument.body;Ci(v,{scopeElement:V,referenceElement:N,floatingElement:P})}}let Y=Sa(_.current);if(W&&!$||Y===0||!$&&v.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;v.restTimeout.clear();function te(){if(v.restTimeoutPending=!1,k())return;let P=e.select("open");!v.blockMouseMove&&(!P||$)&&C()&&e.setOpen(!0,ie(Z.triggerHover,q,N))}v.pointerType==="touch"?ap.flushSync(()=>{te()}):$&&W?te():(v.restTimeoutPending=!0,v.restTimeout.start(Y,te))}}},[n,v,k,L,i,e,_,C])}var cp=.1,zw=cp*cp,we=.5;function Ei(e,t,n,r,o,i){return r>=t!=i>=t&&e<=(o-n)*(t-r)/(i-r)+n}function Ti(e,t,n,r,o,i,s,a,c,l){let u=!1;return Ei(e,t,n,r,o,i)&&(u=!u),Ei(e,t,o,i,s,a)&&(u=!u),Ei(e,t,s,a,c,l)&&(u=!u),Ei(e,t,c,l,n,r)&&(u=!u),u}function $w(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function ki(e,t,n,r,o,i){let s=Math.min(n,o),a=Math.max(n,o),c=Math.min(r,i),l=Math.max(r,i);return e>=s&&e<=a&&t>=c&&t<=l}function Wa(e={}){let{blockPointerEvents:t=!1}=e,n=new ht,r=({x:o,y:i,placement:s,elements:a,onClose:c,nodeId:l,tree:u})=>{let d=s?.split("-")[0],g=!1,f=null,p=null,h=typeof performance<"u"?performance.now():0;function b(v,x){let w=performance.now(),y=w-h;if(f===null||p===null||y===0)return f=v,p=x,h=w,!1;let _=v-f,S=x-p,E=_*_+S*S,O=y*y*zw;return f=v,p=x,h=w,E<O}function R(){n.clear(),c()}return function(x){n.clear();let w=a.domReference,y=a.floating;if(!w||!y||d==null||o==null||i==null)return;let{clientX:_,clientY:S}=x,E=Ee(x),O=x.type==="mouseleave",k=de(y,E),C=de(w,E);if(k&&(g=!0,!O))return;if(C&&(g=!1,!O)){g=!0;return}if(O&&re(x.relatedTarget)&&de(y,x.relatedTarget))return;function L(){return!!(u&&Qt(u.nodesRef.current,l).length>0)}function M(){L()||R()}if(L())return;let U=w.getBoundingClientRect(),T=y.getBoundingClientRect(),A=o>T.right-T.width/2,q=i>T.bottom-T.height/2,N=T.width>U.width,D=T.height>U.height,W=(N?U:T).left,$=(N?U:T).right,Y=(D?U:T).top,te=(D?U:T).bottom;if(d==="top"&&i>=U.bottom-1||d==="bottom"&&i<=U.top+1||d==="left"&&o>=U.right-1||d==="right"&&o<=U.left+1){M();return}let P=!1;switch(d){case"top":P=ki(_,S,W,U.top+1,$,T.bottom-1);break;case"bottom":P=ki(_,S,W,T.top+1,$,U.bottom-1);break;case"left":P=ki(_,S,T.right-1,te,U.left+1,Y);break;case"right":P=ki(_,S,U.right-1,te,T.left+1,Y);break;default:}if(P)return;if(g&&!$w(_,S,U)){M();return}if(!O&&b(_,S)){M();return}let V=!1;switch(d){case"top":{let z=N?we/2:we*4,H=N||A?o+z:o-z,G=N?o-z:A?o+z:o-z,ne=i+we+1,le=A||N?T.bottom-we:T.top,be=A?N?T.bottom-we:T.top:T.bottom-we;V=Ti(_,S,H,ne,G,ne,T.left,le,T.right,be);break}case"bottom":{let z=N?we/2:we*4,H=N||A?o+z:o-z,G=N?o-z:A?o+z:o-z,ne=i-we,le=A||N?T.top+we:T.bottom,be=A?N?T.top+we:T.bottom:T.top+we;V=Ti(_,S,H,ne,G,ne,T.left,le,T.right,be);break}case"left":{let z=D?we/2:we*4,H=D||q?i+z:i-z,G=D?i-z:q?i+z:i-z,ne=o+we+1,le=q||D?T.right-we:T.left,be=q?D?T.right-we:T.left:T.right-we;V=Ti(_,S,le,T.top,be,T.bottom,ne,H,ne,G);break}case"right":{let z=D?we/2:we*4,H=D||q?i+z:i-z,G=D?i-z:q?i+z:i-z,ne=o-we,le=q||D?T.left+we:T.right,be=q?D?T.left+we:T.right:T.left+we;V=Ti(_,S,ne,H,ne,G,le,T.top,be,T.bottom);break}default:}V?g||n.start(40,M):M()}};return r.__options={...e,blockPointerEvents:t},r}function lp(e,t,n){let{reference:r,floating:o}=e,i=et(t),s=ro(t),a=no(s),c=De(t),l=i==="y",u=r.x+r.width/2-o.width/2,d=r.y+r.height/2-o.height/2,g=r[a]/2-o[a]/2,f;switch(c){case"top":f={x:u,y:r.y-o.height};break;case"bottom":f={x:u,y:r.y+r.height};break;case"right":f={x:r.x+r.width,y:d};break;case"left":f={x:r.x-o.width,y:d};break;default:f={x:r.x,y:r.y}}let p=ut(t);return p&&(f[s]+=g*(p==="end"?1:-1)*(n&&l?-1:1)),f}async function up(e,t){var n;t===void 0&&(t={});let{x:r,y:o,platform:i,rects:s,elements:a,strategy:c}=e,{boundary:l="clippingAncestors",rootBoundary:u="viewport",elementContext:d="floating",altBoundary:g=!1,padding:f=0}=Bt(t,e),p=hi(f),b=a[g?d==="floating"?"reference":"floating":d],R=Vn(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:l,rootBoundary:u,strategy:c})),v=d==="floating"?{x:r,y:o,width:s.floating.width,height:s.floating.height}:s.reference,x=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),w=await(i.isElement==null?void 0:i.isElement(x))&&await(i.getScale==null?void 0:i.getScale(x))||{x:1,y:1},y=Vn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:v,offsetParent:x,strategy:c}):v);return{top:(R.top-y.top+p.top)/w.y,bottom:(y.bottom-R.bottom+p.bottom)/w.y,left:(R.left-y.left+p.left)/w.x,right:(y.right-R.right+p.right)/w.x}}var Ww=50,dp=async(e,t,n)=>{let{placement:r="bottom",strategy:o="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:up},c=await(s.isRTL==null?void 0:s.isRTL(t)),l=await s.getElementRects({reference:e,floating:t,strategy:o}),{x:u,y:d}=lp(l,r,c),g=r,f=0,p={};for(let h=0;h<i.length;h++){let b=i[h];if(!b)continue;let{name:R,fn:v}=b,{x,y:w,data:y,reset:_}=await v({x:u,y:d,initialPlacement:r,placement:g,strategy:o,middlewareData:p,rects:l,platform:a,elements:{reference:e,floating:t}});u=x??u,d=w??d,p[R]={...p[R],...y},_&&f<Ww&&(f++,typeof _=="object"&&(_.placement&&(g=_.placement),_.rects&&(l=_.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:o}):_.rects),{x:u,y:d}=lp(l,g,c)),h=-1)}return{x:u,y:d,placement:g,strategy:o,middlewareData:p}};var pp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,r;let{placement:o,middlewareData:i,rects:s,initialPlacement:a,platform:c,elements:l}=t,{mainAxis:u=!0,crossAxis:d=!0,fallbackPlacements:g,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:p="none",flipAlignment:h=!0,...b}=Bt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let R=De(o),v=et(a),x=De(a)===a,w=await(c.isRTL==null?void 0:c.isRTL(l.floating)),y=g||(x||!h?[eo(a)]:xd(a)),_=p!=="none";!g&&_&&y.push(..._d(a,h,p,w));let S=[a,...y],E=await c.detectOverflow(t,b),O=[],k=((r=i.flip)==null?void 0:r.overflows)||[];if(u&&O.push(E[R]),d){let U=wd(o,s,w);O.push(E[U[0]],E[U[1]])}if(k=[...k,{placement:o,overflows:O}],!O.every(U=>U<=0)){var C,L;let U=(((C=i.flip)==null?void 0:C.index)||0)+1,T=S[U];if(T&&(!(d==="alignment"?v!==et(T):!1)||k.every(N=>et(N.placement)===v?N.overflows[0]>0:!0)))return{data:{index:U,overflows:k},reset:{placement:T}};let A=(L=k.filter(q=>q.overflows[0]<=0).sort((q,N)=>q.overflows[1]-N.overflows[1])[0])==null?void 0:L.placement;if(!A)switch(f){case"bestFit":{var M;let q=(M=k.filter(N=>{if(_){let D=et(N.placement);return D===v||D==="y"}return!0}).map(N=>[N.placement,N.overflows.filter(D=>D>0).reduce((D,W)=>D+W,0)]).sort((N,D)=>N[1]-D[1])[0])==null?void 0:M[0];q&&(A=q);break}case"initialPlacement":A=a;break}if(o!==A)return{reset:{placement:A}}}return{}}}};var fp=new Set(["left","top"]);async function Kw(e,t){let{placement:n,platform:r,elements:o}=e,i=await(r.isRTL==null?void 0:r.isRTL(o.floating)),s=De(n),a=ut(n),c=et(n)==="y",l=fp.has(s)?-1:1,u=i&&c?-1:1,d=Bt(t,e),{mainAxis:g,crossAxis:f,alignmentAxis:p}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof p=="number"&&(f=a==="end"?p*-1:p),c?{x:f*u,y:g*l}:{x:g*l,y:f*u}}var mp=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,r;let{x:o,y:i,placement:s,middlewareData:a}=t,c=await Kw(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(r=a.arrow)!=null&&r.alignmentOffset?{}:{x:o+c.x,y:i+c.y,data:{...c,placement:s}}}}},gp=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:r,placement:o,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:c={fn:v=>{let{x,y:w}=v;return{x,y:w}}},...l}=Bt(e,t),u={x:n,y:r},d=await i.detectOverflow(t,l),g=et(o),f=gi(g),p=u[f],h=u[g],b=(v,x)=>mi(x+d[v==="y"?"top":"left"],x,x-d[v==="y"?"bottom":"right"]);s&&(p=b(f,p)),a&&(h=b(g,h));let R=c.fn({...t,[f]:p,[g]:h});return{...R,data:{x:R.x-n,y:R.y-r,enabled:{[f]:s,[g]:a}}}}}},hp=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,r;let{x:o,y:i,placement:s,rects:a,middlewareData:c}=t,{offset:l=0,mainAxis:u=!0,crossAxis:d=!0}=Bt(e,t),g={x:o,y:i},f=et(s),p=gi(f),h=g[p],b=g[f],R=Bt(l,t),v=typeof R=="number"?{mainAxis:R,crossAxis:0}:{mainAxis:(n=R.mainAxis)!=null?n:0,crossAxis:(r=R.crossAxis)!=null?r:0};if(u){let y=p==="y"?"height":"width",_=a.reference[p]-a.floating[y]+v.mainAxis,S=a.reference[p]+a.reference[y]-v.mainAxis;h<_?h=_:h>S&&(h=S)}if(d){var x,w;let y=p==="y"?"width":"height",_=fp.has(De(s)),S=a.reference[f]-a.floating[y]+(_&&((x=c.offset)==null?void 0:x[f])||0)+(_?0:v.crossAxis),E=a.reference[f]+a.reference[y]+(_?0:((w=c.offset)==null?void 0:w[f])||0)-(_?v.crossAxis:0);b<S?b=S:b>E&&(b=E)}return{[p]:h,[f]:b}}}},bp=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:r,platform:o,elements:i}=t,{apply:s=()=>{},...a}=Bt(e,t),c=await o.detectOverflow(t,a),l=De(n),u=ut(n),d=et(n)==="y",{width:g,height:f}=r.floating,p,h;l==="top"||l==="bottom"?(p=l,h=u===(await(o.isRTL==null?void 0:o.isRTL(i.floating))?"start":"end")?"left":"right"):(h=l,p=u==="end"?"top":"bottom");let b=f-c.top-c.bottom,R=g-c.left-c.right,v=hn(f-c[p],b),x=hn(g-c[h],R),w=t.middlewareData.shift,y=!w,_=v,S=x;w!=null&&w.enabled.x&&(S=R),w!=null&&w.enabled.y&&(_=b),y&&!u&&(d?S=g-2*Nt(c.left,c.right):_=f-2*Nt(c.top,c.bottom)),await s({...t,availableWidth:S,availableHeight:_});let E=await o.getDimensions(i.floating);return g!==E.width||f!==E.height?{reset:{rects:!0}}:{}}}};function wp(e){let t=Me(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=xe(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r,a=bn(n)!==i||bn(r)!==s;return a&&(n=i,r=s),{width:n,height:r,$:a}}function Ya(e){return re(e)?e:e.contextElement}function Rr(e){let t=Ya(e);if(!xe(t))return jt(1);let n=t.getBoundingClientRect(),{width:r,height:o,$:i}=wp(t),s=(i?bn(n.width):n.width)/r,a=(i?bn(n.height):n.height)/o;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Yw=jt(0);function xp(e){let t=he(e);return!ii()||!t.visualViewport?Yw:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function qw(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===he(e)}function zn(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let o=e.getBoundingClientRect(),i=Ya(e),s=jt(1);t&&(r?re(r)&&(s=Rr(r)):s=Rr(e));let a=qw(i,n,r)?xp(i):jt(0),c=(o.left+a.x)/s.x,l=(o.top+a.y)/s.y,u=o.width/s.x,d=o.height/s.y;if(i&&r){let g=he(i),f=re(r)?he(r):r,p=g,h=si(p);for(;h&&f!==p;){let b=Rr(h),R=h.getBoundingClientRect(),v=Me(h),x=R.left+(h.clientLeft+parseFloat(v.paddingLeft))*b.x,w=R.top+(h.clientTop+parseFloat(v.paddingTop))*b.y;c*=b.x,l*=b.y,u*=b.x,d*=b.y,c+=x,l+=w,p=he(h),h=si(p)}}return Vn({width:u,height:d,x:c,y:l})}function Pi(e,t){let n=Xr(e).scrollLeft;return t?t.left+n:zn(Vt(e)).left+n}function _p(e,t){let n=e.getBoundingClientRect(),r=n.left+t.scrollLeft-Pi(e,n),o=n.top+t.scrollTop;return{x:r,y:o}}function Gw(e){let{elements:t,rect:n,offsetParent:r,strategy:o}=e,i=o==="fixed",s=Vt(r),a=t?Gr(t.floating):!1;if(r===s||a&&i)return n;let c={scrollLeft:0,scrollTop:0},l=jt(1),u=jt(0),d=xe(r);if((d||!i)&&((Mn(r)!=="body"||qr(s))&&(c=Xr(r)),d)){let f=zn(r);l=Rr(r),u.x=f.x+r.clientLeft,u.y=f.y+r.clientTop}let g=s&&!d&&!i?_p(s,c):jt(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+g.x,y:n.y*l.y-c.scrollTop*l.y+u.y+g.y}}function Xw(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Jw(e){let t=Xr(e),n=e.ownerDocument.body,r=Nt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),o=Nt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Pi(e),s=-t.scrollTop;return Me(n).direction==="rtl"&&(i+=Nt(e.clientWidth,n.clientWidth)-r),{width:r,height:o,x:i,y:s}}var Zw=25;function Qw(e,t,n){n===void 0&&(n="viewport");let r=n==="layoutViewport",o=he(e),i=Vt(e),s=o.visualViewport,a=i.clientWidth,c=i.clientHeight,l=0,u=0;if(s){let g=!ii()||t==="fixed";r?g||(l=-s.offsetLeft,u=-s.offsetTop):(a=s.width,c=s.height,g&&(l=s.offsetLeft,u=s.offsetTop))}if(Pi(i)<=0){let g=i.ownerDocument,f=g.body,p=getComputedStyle(f),h=g.compatMode==="CSS1Compat"&&parseFloat(p.marginLeft)+parseFloat(p.marginRight)||0,b=Math.abs(i.clientWidth-f.clientWidth-h),R=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;R<=Zw&&(a-=R)}return{width:a,height:c,x:l,y:u}}function ex(e,t){let n=zn(e,!0,t==="fixed"),r=n.top+e.clientTop,o=n.left+e.clientLeft,i=Rr(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,c=o*i.x,l=r*i.y;return{width:s,height:a,x:c,y:l}}function yp(e,t,n){let r;if(t==="viewport"||t==="layoutViewport")r=Qw(e,n,t);else if(t==="document")r=Jw(Vt(e));else if(re(t))r=ex(t,n);else{let o=xp(e);r={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Vn(r)}function tx(e,t){let n=t.get(e);if(n)return n;let r=mn(e,[],!1).filter(a=>re(a)&&Mn(a)!=="body"),o=null,i=Me(e).position==="fixed",s=i?lt(e):e;for(;re(s)&&!yt(s);){let a=Me(s),c=oi(s),l=o?o.position:i?"fixed":"";!c&&(l==="fixed"||l==="absolute"&&a.position==="static")?r=r.filter(d=>d!==s):o=a,s=lt(s)}return t.set(e,r),r}function nx(e){let{element:t,boundary:n,rootBoundary:r,strategy:o}=e,s=[...n==="clippingAncestors"?Gr(t)?[]:tx(t,this._c):[].concat(n),r],a=yp(t,s[0],o),c=a.top,l=a.right,u=a.bottom,d=a.left;for(let g=1;g<s.length;g++){let f=yp(t,s[g],o);c=Nt(f.top,c),l=hn(f.right,l),u=hn(f.bottom,u),d=Nt(f.left,d)}return{width:l-d,height:u-c,x:d,y:c}}function rx(e){let{width:t,height:n}=wp(e);return{width:t,height:n}}function ox(e,t,n){let r=xe(t),o=Vt(t),i=n==="fixed",s=zn(e,!0,i,t),a={scrollLeft:0,scrollTop:0},c=jt(0);if((r||!i)&&((Mn(t)!=="body"||qr(o))&&(a=Xr(t)),r)){let g=zn(t,!0,i,t);c.x=g.x+t.clientLeft,c.y=g.y+t.clientTop}!r&&o&&(c.x=Pi(o));let l=o&&!r&&!i?_p(o,a):jt(0),u=s.left+a.scrollLeft-c.x-l.x,d=s.top+a.scrollTop-c.y-l.y;return{x:u,y:d,width:s.width,height:s.height}}function Ka(e){return Me(e).position==="static"}function vp(e,t){if(!xe(e)||Me(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Vt(e)===n&&(n=n.ownerDocument.body),n}function Rp(e,t){let n=he(e);if(Gr(e))return n;if(!xe(e)){let o=lt(e);for(;o&&!yt(o);){if(re(o)&&!Ka(o))return o;o=lt(o)}return n}let r=vp(e,t);for(;r&&Gu(r)&&Ka(r);)r=vp(r,t);return r&&yt(r)&&Ka(r)&&!oi(r)?n:r||Xu(e)||n}var ix=async function(e){let t=this.getOffsetParent||Rp,n=this.getDimensions,r=await n(e.floating);return{reference:ox(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function sx(e){return Me(e).direction==="rtl"}var qa={convertOffsetParentRelativeRectToViewportRelativeRect:Gw,getDocumentElement:Vt,getClippingRect:nx,getOffsetParent:Rp,getElementRects:ix,getClientRects:Xw,getDimensions:rx,getScale:Rr,isElement:re,isRTL:sx};function Sp(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function ax(e,t,n){let r=null,o,i=Vt(e);function s(){var u;clearTimeout(o),(u=r)==null||u.disconnect(),r=null}function a(u,d){u===void 0&&(u=!1),d===void 0&&(d=1),s();let g=e.getBoundingClientRect(),{left:f,top:p,width:h,height:b}=g;if(u||t(),!h||!b)return;let R=to(p),v=to(i.clientWidth-(f+h)),x=to(i.clientHeight-(p+b)),w=to(f),_={rootMargin:-R+"px "+-v+"px "+-x+"px "+-w+"px",threshold:Nt(0,hn(1,d))||1},S=!0;function E(O){let k=O[0].intersectionRatio;if(!Sp(g,e.getBoundingClientRect()))return a();if(k!==d){if(!S)return a();k?a(!1,k):o=setTimeout(()=>{a(!1,1e-7)},1e3)}S=!1}try{r=new IntersectionObserver(E,{..._,root:i.ownerDocument})}catch{r=new IntersectionObserver(E,_)}r.observe(e)}let c=he(e),l=()=>a(n);return c.addEventListener("resize",l),a(!0),()=>{c.removeEventListener("resize",l),s()}}function co(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:o=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:c=!1}=r,l=Ya(e),u=o||i?[...l?mn(l):[],...t?mn(t):[]]:[];u.forEach(R=>{o&&R.addEventListener("scroll",n),i&&R.addEventListener("resize",n)});let d=l&&a?ax(l,n,i):null,g=-1,f=null;s&&(f=new ResizeObserver(R=>{let[v]=R;v&&v.target===l&&f&&t&&(f.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var x;(x=f)==null||x.observe(t)})),n()}),l&&!c&&f.observe(l),t&&f.observe(t));let p,h=c?zn(e):null;c&&b();function b(){let R=zn(e);h&&!Sp(h,R)&&n(),h=R,p=requestAnimationFrame(b)}return n(),()=>{var R;u.forEach(v=>{o&&v.removeEventListener("scroll",n),i&&v.removeEventListener("resize",n)}),d?.(),(R=f)==null||R.disconnect(),f=null,c&&cancelAnimationFrame(p)}}var Cp=mp;var Ep=gp,Tp=pp,kp=bp;var Pp=hp,Ni=(e,t,n)=>{let r=new Map,o=n??{},i={...qa,...o.platform,_c:r};return dp(e,t,{...o,platform:i})};var Pe=m(I(),1),Ap=m(I(),1),Op=m(dn(),1),lx=typeof document<"u",ux=function(){},Ai=lx?Ap.useLayoutEffect:ux;function Oi(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,r,o;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!Oi(e[r],t[r]))return!1;return!0}if(o=Object.keys(e),n=o.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,o[r]))return!1;for(r=n;r--!==0;){let i=o[r];if(!(i==="_owner"&&e.$$typeof)&&!Oi(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Ip(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Np(e,t){let n=Ip(e);return Math.round(t*n)/n}function Ga(e){let t=Pe.useRef(e);return Ai(()=>{t.current=e}),t}function Lp(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:r=[],platform:o,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:c,open:l}=e,[u,d]=Pe.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,f]=Pe.useState(r);Oi(g,r)||f(r);let[p,h]=Pe.useState(null),[b,R]=Pe.useState(null),v=Pe.useCallback(N=>{N!==_.current&&(_.current=N,h(N))},[]),x=Pe.useCallback(N=>{N!==S.current&&(S.current=N,R(N))},[]),w=i||p,y=s||b,_=Pe.useRef(null),S=Pe.useRef(null),E=Pe.useRef(u),O=c!=null,k=Ga(c),C=Ga(o),L=Ga(l),M=Pe.useCallback(()=>{if(!_.current||!S.current)return;let N={placement:t,strategy:n,middleware:g};C.current&&(N.platform=C.current),Ni(_.current,S.current,N).then(D=>{let W={...D,isPositioned:L.current!==!1};U.current&&!Oi(E.current,W)&&(E.current=W,Op.flushSync(()=>{d(W)}))})},[g,t,n,C,L]);Ai(()=>{l===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,d(N=>({...N,isPositioned:!1})))},[l]);let U=Pe.useRef(!1);Ai(()=>(U.current=!0,()=>{U.current=!1}),[]),Ai(()=>{if(w&&(_.current=w),y&&(S.current=y),w&&y){if(k.current)return k.current(w,y,M);M()}},[w,y,M,k,O]);let T=Pe.useMemo(()=>({reference:_,floating:S,setReference:v,setFloating:x}),[v,x]),A=Pe.useMemo(()=>({reference:w,floating:y}),[w,y]),q=Pe.useMemo(()=>{let N={position:n,left:0,top:0};if(!A.floating)return N;let D=Np(A.floating,u.x),W=Np(A.floating,u.y);return a?{...N,transform:"translate("+D+"px, "+W+"px)",...Ip(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:D,top:W}},[n,a,A.floating,u.x,u.y]);return Pe.useMemo(()=>({...u,update:M,refs:T,elements:A,floatingStyles:q}),[u,M,T,A,q])}var Xa=(e,t)=>{let n=Cp(e);return{name:n.name,fn:n.fn,options:[e,t]}},Ja=(e,t)=>{let n=Ep(e);return{name:n.name,fn:n.fn,options:[e,t]}},Za=(e,t)=>({fn:Pp(e).fn,options:[e,t]}),Qa=(e,t)=>{let n=Tp(e);return{name:n.name,fn:n.fn,options:[e,t]}},ec=(e,t)=>{let n=kp(e);return{name:n.name,fn:n.fn,options:[e,t]}};var Ii=class extends vn{setState(t){}update(t){}set(t,n){}notifyAll(){}};var Mi="ArrowUp",Di="ArrowDown",Fi="ArrowLeft",Vi="ArrowRight",ji="Home",Bi="End";var Dp=new Set([Mi,Di,Fi,Vi,ji,Bi]),dx="Shift",Fp=[dx,"Control","Alt","Meta"];function px(e){return xe(e)&&e.tagName==="INPUT"}function tc(e){return!!(px(e)&&e.selectionStart!=null||xe(e)&&e.tagName==="TEXTAREA")}function nc(e,t,n,r){if(!e||!t||!t.scrollTo)return;let o=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&r!=="vertical"){let c=Mp(e,t,"left"),l=Li(e),u=Li(t);n==="ltr"&&(c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight?o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight:c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft&&(o=c-u.scrollMarginLeft-l.scrollPaddingLeft)),n==="rtl"&&(c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft?o=c-u.scrollMarginLeft-l.scrollPaddingLeft:c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight&&(o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight))}if(a&&r!=="horizontal"){let c=Mp(e,t,"top"),l=Li(e),u=Li(t);c-u.scrollMarginTop<e.scrollTop+l.scrollPaddingTop?i=c-u.scrollMarginTop-l.scrollPaddingTop:c+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-l.scrollPaddingBottom&&(i=c+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+l.scrollPaddingBottom)}e.scrollTo({left:o,top:i,behavior:"auto"})}function Mp(e,t,n){let r=n==="left"?"offsetLeft":"offsetTop",o=0;for(;t.offsetParent&&(o+=t[r],t.offsetParent!==e);)t=t.offsetParent;return o}function Li(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}function Ui(e){return ln(19)?e:e?"true":void 0}var Vp=m(I(),1);function jp(e,t){let n=Vp.useRef(e),r=F(t);j(()=>{n.current!==e&&r(n.current),n.current=e},[e,r])}var Hi=m(I(),1);var Bp="data-valid",Up="data-invalid";var $n={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},fx={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},zp={disabled:!1,...fx},vt={valid(e){return e===null?null:e?{[Bp]:""}:{[Up]:""}}};var mx={invalid:void 0,name:void 0,validityData:{state:$n,errors:[],error:"",value:"",initialValue:null},setValidityData:ue,disabled:void 0,setTouched:ue,setDirty:ue,setFilled:ue,setFocused:ue,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:zp,registerFieldControl:ue,validation:{getValidationProps:(e,t=ge)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:ue,getInputControl:()=>null,commit:async()=>{},change:ue}},rc=Hi.createContext(mx);function We(e=!0){let t=Hi.useContext(rc);if(t.setValidityData===ue&&!e)throw new Error(ke(28));return t}function $p(e,t,n,r,o=!0,i){let{registerFieldControl:s}=We(),a=ye(()=>Symbol());j(()=>{let c=a.current;if(!o){s(c,void 0);return}s(c,{controlRef:e,getValue:r,id:t,name:i,value:n})},[e,o,r,t,i,s,a,n]),j(()=>{let c=a.current;return()=>{s(c,void 0)}},[s,a])}var zi=m(I(),1);var gx=zi.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:ue,validationMode:"onSubmit",submitCountRef:{current:0}});function Ht(){return zi.useContext(gx)}var ic=m(I(),1);var $i=m(I(),1);var oc=$i.createContext({controlId:void 0,registerControlId:ue,resetControlId:ue,labelId:void 0,setLabelId:ue,messageIds:[],setMessageIds:ue,getDescriptionProps:e=>e});function Ke(){return $i.useContext(oc)}function Wp(e={}){let{id:t,enabled:n=!0}=e,{controlId:r,registerControlId:o,resetControlId:i}=Ke(),s=ze(),a=ye(()=>Symbol()),c=ic.useRef(!1),l=ic.useRef(!1),u=F(()=>{!c.current||o===ue||(c.current=!1,o(a.current,void 0))});return j(()=>{if(!n||o===ue){u();return}let d;if(t!==void 0)l.current=!0,d=t;else if(l.current)d=s;else{i();return}if(d===void 0){u();return}c.current=!0,o(a.current,d)},[t,n,o,i,s,a,u]),j(()=>u,[u]),(n?r:void 0)??t??s}var Wi=m(I(),1),sc=Wi.createContext(void 0);function xn(){return Wi.useContext(sc)?.direction??"ltr"}function Kp(e,t,n){let{setFocused:r,focusOwnerRef:o}=We(),i=F(s=>{(s?!e:o.current===i)&&(o.current=s&&i,n?.(s),r(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var dt=m(I(),1);var wt=m(I(),1);function Yp(e){let{nodeId:t,externalTree:n,rootContext:r}=e,o=r.useState("referenceElement"),i=r.useState("floatingElement"),s=r.useState("domReferenceElement"),a=r.useState("open"),c=r.useState("floatingId"),[l,u]=wt.useState(null),d=wt.useRef(null),g=yn(n),f=wt.useMemo(()=>({reference:o,floating:i,domReference:s}),[o,i,s]),p=Lp({...e,elements:{...f,...l&&{reference:l}}}),h=wt.useCallback(x=>{let w=re(x)?{getBoundingClientRect:()=>x.getBoundingClientRect(),getClientRects:()=>x.getClientRects(),contextElement:x}:x;u(w),p.refs.setReference(w)},[p.refs]),b=wt.useMemo(()=>({...p.refs,setPositionReference:h,domReference:d}),[p.refs,h]),R=wt.useMemo(()=>({...p.elements,domReference:s}),[p.elements,s]),v=wt.useMemo(()=>({...p,dataRef:r.context.dataRef,open:a,onOpenChange:r.setOpen,events:r.context.events,floatingId:c,refs:b,elements:R,nodeId:t,rootStore:r}),[p,b,R,t,r,a,c]);return j(()=>{s&&(d.current=s)},[s]),j(()=>{r.context.dataRef.current.floatingContext=v;let x=g?.nodesRef.current.find(w=>w.id===t);x&&(x.context=v)}),wt.useMemo(()=>({...p,context:v,refs:b,elements:R,rootStore:r}),[p,b,R,v,r])}var hx=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:r,placement:o,rects:i,platform:s,elements:a,middlewareData:c}=t,{element:l,padding:u=0}=Bt(e,t)||{};if(l==null)return{};let d=hi(u),g={x:n,y:r},f=ro(o),p=no(f),h=await s.getDimensions(l),b=f==="y",R=b?"top":"left",v=b?"bottom":"right",x=b?"clientHeight":"clientWidth",w=i.reference[p]+i.reference[f]-g[f]-i.floating[p],y=g[f]-i.reference[f],_=a.floating[x]||i.floating[p],S=w/2-y/2,E=_/2-h[p]/2-1,O=Math.min(d[R],E),k=Math.min(d[v],E),C=O,L=_-h[p]-k,M=_/2-h[p]/2+S,U=mi(C,M,L),T=!c.arrow&&ut(o)!=null&&M!==U&&i.reference[p]/2-(M<C?O:k)-h[p]/2<0,A=T?M<C?M-C:M-L:0;return{[f]:g[f]+A,data:{[f]:U,centerOffset:M-U-A,...T&&{alignmentOffset:A}},reset:T}}}),qp=(e,t)=>{let{name:n,fn:r}=hx(e);return{name:n,fn:r,options:[e,t]}};var Gp={name:"hide",async fn(e){let{width:t,height:n,x:r,y:o}=e.rects.reference,i=t===0&&n===0&&r===0&&o===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var Sr={sideX:"left",sideY:"top"};var Ki="--available-width",Yi="--available-height",Xp="--anchor-width",Jp="--anchor-height",Zp="--transform-origin",Qp="--positioner-width",ef="--positioner-height";var nf=Ki,rf=Yi;function af(e,t,n){let r=e==="inline-start"||e==="inline-end";return{top:"top",right:r?n?"inline-start":"inline-end":"right",bottom:"bottom",left:r?n?"inline-end":"inline-start":"left"}[t]}function of(e,t,n){let{rects:r,placement:o}=e;return{side:af(t,De(o),n),align:ut(o)||"center",anchor:{width:r.reference.width,height:r.reference.height},positioner:{width:r.floating.width,height:r.floating.height}}}function cf(e){return bx(e,Yp)}function bx(e,t){let{anchor:n,positionMethod:r="absolute",side:o="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:c,collisionPadding:l=5,sticky:u=!1,arrowPadding:d=5,disableAnchorTracking:g=!1,inline:f,keepMounted:p=!1,floatingRootContext:h,mounted:b,collisionAvoidance:R,shift:v,nodeId:x,adaptiveOrigin:w,lazyFlip:y=!1,externalTree:_}=e,S=R.side||"flip",E=R.align||"flip",O=R.fallbackAxisSide||"end",k=v?.crossAxis??!1,C=v?.rootBoundary,L=typeof n=="function"?n:void 0,M=F(L),U=L?M:n,T=Qe(n),A=Qe(b),N=xn()==="rtl",[D,W]=dt.useState(null);!b&&D!==null&&W(null);let $=y==="placement",Y=D?De(D):null,te=D&&$?ut(D)||"center":null,P=Y||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":N?"left":"right","inline-start":N?"right":"left"}[o],V=te||s,z=V==="center"?P:`${P}-${V}`,H=l;typeof H=="number"?H={top:H,right:H,bottom:H,left:H}:H&&(H={top:H.top||0,right:H.right||0,bottom:H.bottom||0,left:H.left||0});let G=1,ne=o==="bottom"?G:0,le=o==="top"?G:0,be=o==="right"?G:0,oe=o==="left"?G:0,me={boundary:c==="clipping-ancestors"?"clippingAncestors":c,padding:H},Se=dt.useRef(null),it=Qe(i),Oe=Qe(a),Mt=typeof i!="function"?i:0,sn=typeof a!="function"?a:0,st=[];f&&st.push(f),st.push(Xa(pe=>{let ct=of(pe,o,N),gt=typeof it.current=="function"?it.current(ct):it.current,Ze=typeof Oe.current=="function"?Oe.current(ct):Oe.current;return{mainAxis:gt,crossAxis:Ze,alignmentAxis:Ze}},[Mt,sn,N,o]));let Mo=E==="none"&&S!=="shift",Do=!Mo&&(u||k||S==="shift"),Fo=S==="none"?null:Qa({...me,padding:{top:H.top+G+ne,right:H.right+G+oe,bottom:H.bottom+G+le,left:H.left+G+be},mainAxis:!k&&S==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:O}),Vo=Mo?null:Ja({...me,rootBoundary:C,mainAxis:E!=="none",crossAxis:Do,limiter:u||k?void 0:Za(pe=>{if(!Se.current)return{};let{width:ct,height:gt}=Se.current.getBoundingClientRect(),Ze=et(De(pe.placement)),an=Ze==="y"?ct:gt,Et=Ze==="y"?H.left+H.right:H.top+H.bottom;return{offset:an/2+Et/2}})},[me,u,k,C,H,E]);S==="shift"||E==="shift"||V==="center"?st.push(Vo,Fo):st.push(Fo,Vo),st.push(ec({...me,apply({elements:{floating:pe},availableWidth:ct,availableHeight:gt,rects:Ze}){if(!A.current)return;let an=pe.style;an.setProperty(nf,`${ct}px`),an.setProperty(rf,`${gt}px`);let Et=he(pe).devicePixelRatio||1,{x:$o,y:cr,width:Wo,height:cn}=Ze.reference,Br=(Math.round(($o+Wo)*Et)-Math.round($o*Et))/Et,Ur=(Math.round((cr+cn)*Et)-Math.round(cr*Et))/Et;an.setProperty(Xp,`${Br}px`),an.setProperty(Jp,`${Ur}px`)}}),qp(pe=>({element:Se.current||Ce(pe.elements.floating).createElement("div"),padding:Se.current?d:0}),[d]),{name:"transformOrigin",fn(pe){let{elements:{floating:ct},middlewareData:gt,placement:Ze,platform:an,rects:Et,y:$o}=pe,cr=De(Ze),Wo=ut(Ze),cn=et(cr)==="y",Br=Se.current,Ur=typeof i=="function"?i(of(pe,o,N)):i,Ko;if(!Br&&Wo&&Math.abs(cn?gt.shift?.x||0:gt.shift?.y||0)<=1)Ko=Wo==="start"===(cn&&an.isRTL?.(ct)===!0)?"100%":"0%";else{let oy=cn?gt.arrow?.x||0:gt.arrow?.y||0,iy=cn?Br?.clientWidth||0:Br?.clientHeight||0;Ko=`${oy+iy/2}px`}let Ws=cr==="top"||cr==="left"?`calc(100% + ${Ur}px)`:`${-Ur}px`;return Do&&cn&&Math.abs(gt.shift?.y||0)>Ur&&(Ws=`${Et.reference.y+Et.reference.height/2-$o}px`),ct.style.setProperty(Zp,cn?`${Ko} ${Ws}`:`${Ws} ${Ko}`),{}}},Gp,w),j(()=>{!b&&h&&h.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,h]);let Vr=dt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:X,elements:Q,x:je,y:Be,middlewareData:ft,update:Pn,placement:Dt,context:at,isPositioned:mt,floatingStyles:jr}=t({rootContext:h,open:p?b:void 0,placement:z,middleware:st,strategy:r,whileElementsMounted:p?void 0:(...pe)=>co(...pe,Vr),nodeId:x,externalTree:_}),{sideX:jo,sideY:Bo}=ft.adaptiveOrigin||Sr,sr=mt?r:"fixed",Uo=dt.useMemo(()=>{let pe;return mt?w?pe={position:sr,[jo]:je,[Bo]:Be}:pe={...jr,position:sr}:pe={position:sr,top:0,left:0},pe[nf]="100vw",pe[rf]="100vh",mt||(pe.opacity=0),pe},[w,sr,jo,je,Bo,Be,jr,mt]),ar=dt.useRef(null);j(()=>{if(!b)return;let pe=T.current,ct=typeof pe=="function"?pe():pe,Ze=(sf(ct)?ct.current:ct)||null||null;Ze!==ar.current&&(X.setPositionReference(Ze),ar.current=Ze)},[b,X,U,T]),dt.useEffect(()=>{if(!b)return;let pe=T.current;typeof pe!="function"&&sf(pe)&&pe.current!==ar.current&&(X.setPositionReference(pe.current),ar.current=pe.current)},[b,X,U,T]),dt.useEffect(()=>{if(p&&b&&Q.reference&&Q.floating)return co(Q.reference,Q.floating,Pn,Vr)},[p,b,Q,Pn,Vr]);let Nn=De(Dt),Ho=af(o,Nn,N),zo=ut(Dt)||"center",uu=!!ft.hide?.referenceHidden;j(()=>{y&&b&&mt&&(Nn!==P||$&&zo!==V)&&W(Dt)},[y,$,b,mt,Dt,Nn,zo,P,V]);let du=dt.useMemo(()=>({position:"absolute",top:ft.arrow?.y,left:ft.arrow?.x}),[ft.arrow]),pu=ft.arrow?.centerOffset!==0;return dt.useMemo(()=>({positionerStyles:Uo,arrowStyles:du,arrowRef:Se,arrowUncentered:pu,side:Ho,align:zo,physicalSide:Nn,anchorHidden:uu,refs:X,context:at,isPositioned:mt,update:Pn}),[Uo,du,Se,pu,Ho,zo,Nn,uu,X,at,mt,Pn])}function sf(e){return e!=null&&"current"in e}function qi(e){return e==="starting"?Rd:ge}function lf(e,t,{styles:n,transitionStatus:r,props:o,refs:i,hidden:s,inert:a=!1}){let c={...n};return a&&(c.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:c},qi(r),o],stateAttributesMapping:Zr})}var uf=m(I(),1);var ac=uf.forwardRef(function(t,n){let{render:r,className:o,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:c,...l}=t,{getButtonProps:u,buttonRef:d}=Jr({disabled:i,focusableWhenDisabled:s,native:a});return se("button",t,{state:{disabled:i},ref:[n,d],props:[l,u]})});var Gi=m(I(),1),cc=Gi.createContext({disabled:!1});function Xi(){return Gi.useContext(cc)}var en=m(I(),1);function Wn(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var lc=Object.keys($n);function yx(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function df(e,t){let n=null;for(let r of e.keys())if(yx(r,t)){if(!r.validity.valid)return r;n??=r}return n}function pf(e){return{...$n,valid:!e,customError:e}}function uc(e){return e&&e.validationMessage?[e.validationMessage]:[]}function ff(e){let{elementRef:t,formRef:n}=Ht(),{setValidityData:r,validate:o,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:c,state:l,shouldValidateOnChange:u,validationMode:d,registeredFieldIdRef:g}=e,{controlId:f,getDescriptionProps:p}=Ke(),h=He(),b=en.useRef(null),R=ye(()=>new Map).current,v=en.useRef(0),x=en.useRef(null),w=en.useCallback((O,k)=>(R.set(O,k),()=>{R.delete(O)}),[R]),y=F(()=>{let O=df(R,t.current);return O&&R.get(O)?.controlRef.current||null}),_=F(async(O,k=!1)=>{v.current+=1;let C=v.current;function L(P,V=a){let z=g.current??f;if(z==null)return;let H=n.current.fields.get(z);if(!H)return;let G=Wn(P,V);n.current.fields.set(z,{...H,validityData:G})}function M(P,V){let z=P.valid===!1?V:[];return{value:O,state:P,error:z[0]??"",errors:z,initialValue:i.initialValue}}function U(P,V){let z=P.validity.customError?P.validationMessage:"",H=V.replace(/\r\n?/g,`
`);P.setCustomValidity(H),x.current=[P,H,z]}function T(){let P=x.current;x.current=null,P&&(!P[0].willValidate||P[0].validationMessage===P[1])&&P[0].setCustomValidity(P[2])}function A(P,V,z){let H=M(P,V);L(H,z),r(H)}function q(P){let V=lc.reduce((H,G)=>(H[G]=P.validity[G],H),{}),z=!1;for(let H of lc)if(H!=="valid"){if(H==="valueMissing"&&V[H])z=!0;else if(V[H])return V}return z&&!c.current&&(V.valid=!0,V.valueMissing=!1),V}function N(){return R.size>0?df(R,t.current):b.current}let D=N();function W(){return D=N(),D?.willValidate?q(D):pf(!1)}if(k){if(l.valid!==!1||!D)return;if(!D.validity.valueMissing){T();let P=N(),V=P?.validity.customError?uc(P):[];A(pf(V.length>0),V,!1);return}for(let P of lc)if(P!=="valid"&&P!=="valueMissing"&&P!=="customError"&&D.validity[P])return}h.clear(),T();let $=W(),Y=uc(D),te=u();if(Y.length===0||te){let P=Array.from(n.current.fields.values()).reduce((H,G)=>(G.name&&(H[G.name]=G.getValue()),H),{}),V=o(O,P),z;if(typeof V=="object"&&V!==null&&"then"in V){if($.valid===!1?A($,Y):(d==="onSubmit"||!i.state.customError)&&($.valid=null,A($,Y)),z=await V,C!==v.current)return;$=W()}else z=V;Y=z?[].concat(z).filter(Boolean):[],Y.length>0?($.valid=!1,$.customError=!0,D?.willValidate&&U(D,Y.join(`
`))):Y=uc(D)}A($,Y)}),S=F((O,k=!1)=>{if(h.clear(),v.current+=1,k)return;let C=u();C&&O!==""&&s?h.start(s,()=>{_(O)}):_(O,!C)}),E=en.useCallback((O,k={})=>ve(p(k),l.valid===!1&&!l.disabled&&!O?{"aria-invalid":!0}:ge),[p,l.disabled,l.valid]);return en.useMemo(()=>({getValidationProps:E,inputRef:b,registeredInputs:R,registerInput:w,getInputControl:y,commit:_,change:S}),[E,R,w,y,_,S])}function mf(e,t){let n=ze(e);return j(()=>(t(n),()=>{t(r=>r===n?void 0:r)}),[n,t]),n}function gf(e={}){let{id:t,fallbackControlId:n,native:r=!1,setLabelId:o,focusControl:i}=e,{controlId:s,setLabelId:a}=Ke(),c=F(f=>{a(f),o?.(f)}),l=mf(t,c),u=s??n;function d(f){if(i){i(f,u);return}if(!u)return;let p=vx(f.currentTarget,u);xe(p)&&wx(p)}function g(f){let p=Ee(f.nativeEvent);Zt(p,"button,input,select,textarea")||(!f.defaultPrevented&&f.detail>1&&f.preventDefault(),!r&&d(f))}return r?{id:l,htmlFor:u,onMouseDown:g}:{id:l,onClick:g,onPointerDown(f){f.preventDefault()}}}function vx(e,t){let n=e.getRootNode();for(;Xt(n);){let r=n.getElementById(t);if(r)return r;n=n.host.getRootNode()}return Ce(e).getElementById(t)}function wx(e){e.focus({focusVisible:!0})}var hf=m(I(),1);function bf(e={}){let{highlightItemOnHover:t,highlightedIndex:n,onHighlightedIndexChange:r}=hr(),{ref:o,index:i}=ti(e),s=n===i,a=hf.useRef(null),c=An(o,a);return{compositeProps:{tabIndex:s?0:-1,onFocus(){r(i)},onMouseMove(){let u=a.current;if(!t||!u)return;let d=u.hasAttribute("disabled")||u.ariaDisabled==="true";!s&&!d&&u.focus()}},compositeRef:c,index:i}}var Fe=m(I(),1),kf=m(dn(),1);var yf=m(I(),1);function vf(e){let[t,n]=yf.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var Qi=m(I(),1);function Cr(e){let t=Me(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=xe(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r;return(bn(n)!==i||bn(r)!==s)&&(n=i,r=s),{width:n,height:r}}var lo="--popup-width",uo="--popup-height";function _f(e){let{popupElement:t,positionerElement:n,content:r,mounted:o,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:c}=e,l=pr(t,!0),u=ur(),d=Qi.useRef(null),g=F(i),f=F(s),p=Qi.useMemo(()=>xx(a,c),[a,c]);j(()=>{if(!o){d.current=null;return}if(!t||!n)return;let h=xf(t,p);dc(t,"auto");let b=Zi(t,"position","static"),R=Zi(t,"transform","none"),v=Zi(t,"scale","1"),x=xf(n,{[Ki]:"max-content",[Yi]:"max-content"});function w(){b(),R(),x(),v()}if(g?.(),d.current===null){Ji(n,"max-content");let E=Cr(t);return d.current=E,Ji(n,E),w(),f?.(null,E),h}Ji(n,"max-content");let y=d.current,_=Cr(t);d.current=_,dc(t,y),w(),f?.(y,_),Ji(n,_);let S=new AbortController;return u.request(()=>{dc(t,_),l(()=>{t.style.setProperty(lo,"auto"),t.style.setProperty(uo,"auto")},S.signal)}),()=>{S.abort(),u.cancel(),h()}},[r,t,n,l,u,o,g,f,p])}function xx(e,t){let n=e==="top",r=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!r?ge:{position:"absolute",[n?"bottom":"top"]:"0",[r?"right":"left"]:"0"}}function Zi(e,t,n){let r=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,r)}}function xf(e,t){let n=[];for(let[r,o]of Object.entries(t))n.push(Zi(e,r,o));return n.length?()=>{n.forEach(r=>r())}:ue}function dc(e,t){let n=t==="auto"?"auto":`${t.width}px`,r=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(lo,n),e.style.setProperty(uo,r)}function Ji(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,r=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(Qp,n),e.style.setProperty(ef,r)}var Rf=m(I(),1);var Sf=m(B(),1),es=function(t){let{direction:n="ltr"}=t,r=Rf.useMemo(()=>({direction:n}),[n]);return(0,Sf.jsx)(sc.Provider,{value:r,children:t.children})};var Cf={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:r},elements:{floating:o},platform:i,strategy:s,placement:a}=e,c=he(o),l=c.getComputedStyle(o);if(!(l.transitionDuration!=="0s"&&l.transitionDuration!==""))return{x:t,y:n,data:Sr};let d=await i.getOffsetParent?.(o),g={width:0,height:0};if(s==="fixed"&&c?.visualViewport)g={width:c.visualViewport.width,height:c.visualViewport.height};else if(d===c){let v=Ce(o);g={width:v.documentElement.clientWidth,height:v.documentElement.clientHeight}}else await i.isElement?.(d)&&(g=await i.getDimensions(d));let f=De(a),p=t,h=n;f==="left"&&(p=g.width-(t+r.width)),f==="top"&&(h=g.height-(n+r.height));let b=f==="left"?"right":Sr.sideX,R=f==="top"?"bottom":Sr.sideY;return{x:p,y:h,data:{sideX:b,sideY:R}}}};var Ef="data-activation-direction";var Er=m(B(),1),Pf={activationDirection:e=>e?{[Ef]:e}:null};function Nf(e){let{store:t,side:n,children:r}=e,o=xn(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),c=t.useState("payload"),l=t.useState("mounted"),u=t.useState("popupElement"),d=t.useState("positionerElement"),g=vf(a?i:null),f=Cx(s,c),p=Fe.useRef(null),[h,b]=Fe.useState(null),[R,v]=Fe.useState(null),x=Fe.useRef(null),w=Fe.useRef(null),y=pr(x,!0),_=ur(),S=Fe.useRef(null),[E,O]=Fe.useState(null),[k,C]=Fe.useState(!1);j(()=>(t.set("adaptiveOrigin",Cf),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let L=F(()=>{x.current?.style.setProperty("animation","none"),x.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),M=F(D=>{x.current?.style.removeProperty("animation"),x.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),D&&O(D)}),U=F(()=>{S.current?.abort();let D=new AbortController;S.current=D,y(()=>{b(null),O(null),p.current=null},D.signal)}),T=Fe.useRef(null);j(()=>{(!a||!l)&&(T.current=null)},[a,l]),j(()=>{if(a&&i&&g&&i!==g&&T.current!==i&&p.current){b(p.current),C(!0);let D=Sx(g,i);v(D),T.current=i}},[a,i,g]),j(()=>{h!=null&&(S.current?.abort(),C(!0),_.request(()=>{kf.flushSync(()=>{C(!1)}),U()}))},[f,h,U,_]),j(()=>{let D=x.current;if(!D)return;let W=Ce(D).createElement("div");for(let $ of Array.from(D.childNodes))W.appendChild($.cloneNode(!0));p.current=W});let A=h!=null,q;A?q=(0,Er.jsxs)(Fe.Fragment,{children:[(0,Er.jsx)("div",{"data-previous":!0,inert:Ui(!0),ref:w,style:{...E?{[lo]:`${E.width}px`,[uo]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":k?void 0:""},"previous"),(0,Er.jsx)("div",{"data-current":!0,ref:x,"data-starting-style":k?"":void 0,children:r},f)]}):q=(0,Er.jsx)("div",{"data-current":!0,ref:x,children:r},f),j(()=>{let D=w.current;!D||!h||D.replaceChildren(...Array.from(h.childNodes))},[h]),_f({popupElement:u,positionerElement:d,mounted:l,content:c,onMeasureLayout:L,onMeasureLayoutComplete:M,side:n,direction:o});let N={activationDirection:Rx(R),transitioning:A};return{children:q,state:N}}function Rx(e){if(e)return`${Tf(e.horizontal,5,"right","left")} ${Tf(e.vertical,5,"down","up")}`}function Tf(e,t,n,r){return e>t?n:e<-t?r:""}function Sx(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),o={x:n.left+n.width/2,y:n.top+n.height/2},i={x:r.left+r.width/2,y:r.top+r.height/2};return{horizontal:i.x-o.x,vertical:i.y-o.y}}function Cx(e,t){let[n,r]=Fe.useState(0),o=Fe.useRef(e),i=Fe.useRef(t),s=Fe.useRef(!1);return j(()=>{let a=o.current,c=i.current,l=e!==a,u=t!==c;l?(r(d=>d+1),s.current=!u):s.current&&u&&(r(d=>d+1),s.current=!1),o.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}function Af(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var ts=m(I(),1),Ex=ts.createContext(void 0),Tx={disableStyleElements:!1};function Of(){return ts.useContext(Ex)??Tx}function If(e,t){let n=(t??he(e).getComputedStyle(e)).transform,r=0,o=0,i=1;if(n&&n!=="none"){let s=n.match(/matrix(?:3d)?\(([^)]+)\)/);if(s){let a=s[1].split(", ").map(parseFloat);a.length===6?(r=a[4],o=a[5],i=Math.sqrt(a[0]*a[0]+a[1]*a[1])):a.length===16&&(r=a[12],o=a[13],i=a[0])}}return{x:r,y:o,scale:i}}var Ye={};Ue(Ye,{Control:()=>Hf,Description:()=>Uf,Error:()=>jf,Item:()=>Wf,Label:()=>Vf,Root:()=>Ff,Validity:()=>$f});var Ae=m(I(),1);var ns=m(I(),1),kx=ns.createContext(void 0);function Lf(e=!1){let t=ns.useContext(kx);if(!t&&!e)throw new Error(ke(86));return t}var _n=m(I(),1);var Mf=m(B(),1),rs=function(t){let n=ze(),[r,o]=_n.useState(n),[i,s]=_n.useState(),[a,c]=_n.useState([]),l=r===void 0?n:r,u=ye(()=>new Map),{messageIds:d}=Ke(),g=F((b,R)=>{let v=u.current;R===void 0?v.delete(b):v.set(b,R),o(x=>{if(v.size===0)return x;let w;for(let y of v.values()){if(y===x)return x;w===void 0&&(w=y)}return w})}),f=F(()=>{u.current.size===0&&o(n)}),p=_n.useCallback(b=>{let R=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return R.push(...d,...a),{...b,"aria-describedby":Array.from(new Set(R)).join(" ")||void 0}},[d,a]),h=_n.useMemo(()=>({controlId:l,registerControlId:g,resetControlId:f,labelId:i,setLabelId:s,messageIds:a,setMessageIds:c,getDescriptionProps:p}),[l,g,f,i,s,a,c,p]);return(0,Mf.jsx)(oc.Provider,{value:h,children:t.children})};var os=m(I(),1);function Df(e){let{change:t,commit:n,invalid:r,markedDirtyRef:o,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:c,validityData:l}=e,{formRef:u}=Ht(),d=os.useRef(null),g=os.useRef(null),f=os.useRef(!1),p=F(()=>{let y=g.current;if(y)return y.getValue?y.getValue():y.value});function h(y){return y.value===void 0?p():y.value}let b=F(()=>{let y=g.current;if(o.current=!0,!y){n(l.value);return}n(h(y))});function R(){let y=g.current;!y||!y.id||u.current.fields.set(y.id,{getValue:p,name:i??y.name,controlRef:y.controlRef,validityData:Wn(l,r),validate:b})}function v(y=g.current?.id){y&&u.current.fields.delete(y)}function x(y){if(f.current)return;f.current=!0;let _=h(y);c(S=>S.initialValue===_?S:{...S,initialValue:_})}j(()=>{let y=g.current;!y||!y.id||(s(i?void 0:y.name),u.current.fields.set(y.id,{getValue:p,name:i??y.name,controlRef:y.controlRef,validityData:Wn(l,r),validate:b}))},[u,p,r,i,s,b,l]),j(()=>{let y=u.current.fields;return()=>{let _=g.current?.id;_&&y.delete(_)}},[u]);let w=F((y,_)=>{if(!_){d.current===y&&(d.current=null,t(void 0,!0),v(),g.current=null,s(void 0),a.current=void 0);return}let S=g.current?.id,E=d.current;E&&E!==y&&t(void 0,!0),d.current=y,g.current=_,i||s(_.name),a.current=_.id,S&&S!==_.id&&v(S),x(_),R()});return[b,w]}var is=m(B(),1),Px=Ae.forwardRef(function(t,n){let{errors:r,validationMode:o,submitCountRef:i}=Ht(),{render:s,className:a,validate:c,validationDebounceTime:l=0,validationMode:u=o,name:d,disabled:g=!1,invalid:f,dirty:p,touched:h,actionsRef:b,style:R,...v}=t,x=Lf(!0)?.disabled,w=F(c||(()=>null)),y=x||g,[_,S]=Ae.useState(!1),[E,O]=Ae.useState(!1),[k,C]=Ae.useState(!1),[L,M]=Ae.useState(!1),U=Ae.useRef(void 0),T=p??E,A=h??_,q=Ae.useRef(T),N=Ae.useRef(void 0),[D,W]=Ae.useState(),$=d??D;j(()=>{p!==void 0&&(q.current=p)},[p]);let Y=F(Mt=>{p===void 0&&(Mt&&(q.current=!0),O(Mt))}),te=F(Mt=>{h===void 0&&S(Mt)}),P=F(()=>u==="onChange"||u==="onSubmit"&&i.current>0),V=$&&Object.hasOwn(r,$)?r[$]:null,z=!!(Array.isArray(V)?V.length:V),H=f===!0||z,[G,ne]=Ae.useState({state:$n,error:"",errors:[],value:null,initialValue:null}),le=!H&&(y?null:G.state.valid),be=Ae.useMemo(()=>({disabled:y,touched:A,dirty:T,valid:le,filled:k,focused:L}),[y,A,T,le,k,L]),oe=ff({setValidityData:ne,validate:w,validityData:G,validationDebounceTime:l,invalid:H,markedDirtyRef:q,state:be,shouldValidateOnChange:P,validationMode:u,registeredFieldIdRef:N}),[me,Se]=Df({change:oe.change,commit:oe.commit,invalid:H,markedDirtyRef:q,name:d,setRegisteredFieldName:W,registeredFieldIdRef:N,setValidityData:ne,validityData:G});Ae.useImperativeHandle(b,()=>({validate:me}),[me]);let it=Ae.useMemo(()=>({invalid:H,name:$,validityData:G,setValidityData:ne,disabled:y,setTouched:te,setDirty:Y,setFilled:C,setFocused:M,focusOwnerRef:U,validationMode:u,shouldValidateOnChange:P,state:be,registerFieldControl:Se,validation:oe}),[H,$,G,y,te,Y,C,M,u,P,be,Se,oe]),Oe=se("div",t,{ref:n,state:be,props:v,stateAttributesMapping:vt});return(0,is.jsx)(rc.Provider,{value:it,children:Oe})}),Ff=Ae.forwardRef(function(t,n){return(0,is.jsx)(rs,{children:(0,is.jsx)(Px,{...t,ref:n})})});var po=m(I(),1);var Vf=po.forwardRef(function(t,n){let{render:r,className:o,style:i,id:s,nativeLabel:a=!0,...c}=t,l=We(!1),u=Xi(),{labelId:d}=Ke(),g={...l.state,disabled:l.disabled||u.disabled},f=po.useRef(null),p=gf({id:d??s,native:a});return se("label",t,{ref:[n,f],state:g,props:[p,c],stateAttributesMapping:vt})});var Kn=m(I(),1);var pc=m(B(),1),Nx={...vt,...fr},jf=Kn.forwardRef(function(t,n){let{render:r,id:o,className:i,match:s,style:a,...c}=t,l=ze(o),{validityData:u,state:d,name:g}=We(!1),{setMessageIds:f}=Ke(),{errors:p}=Ht(),h=g&&Object.hasOwn(p,g)?p[g]:null,b=!!(Array.isArray(h)?h.length:h),R=typeof s=="string",v=!1;s===!0?v=!0:d.disabled?v=!1:R?v=!!u.state[s]:v=b||u.state.valid===!1;let{mounted:x,transitionStatus:w,setMounted:y}=fn(v);j(()=>{if(!(!v||!l))return f(A=>A.concat(l)),()=>{f(A=>A.filter(q=>q!==l))}},[v,l,f]);let _=Kn.useRef(null),[S,E]=Kn.useState(null),[O,k]=Kn.useState(null),C=u.error;!R&&b?C=h:u.errors.length>1&&(C=u.errors);let L=C;Array.isArray(C)&&(L=C.length>1?(0,pc.jsx)("ul",{children:C.map(A=>(0,pc.jsx)("li",{children:A},A))}):C[0]);let M=Array.isArray(C)?JSON.stringify(C):C;v&&M!==O&&(k(M),E(L)),pn({open:v,ref:_,onComplete(){v||y(!1)}});let U={...d,transitionStatus:w},T=se("div",t,{ref:[n,_],state:U,props:[{id:l,children:v?L:S},c],stateAttributesMapping:Nx,enabled:x});return x?T:null});var Bf=m(I(),1);var Uf=Bf.forwardRef(function(t,n){let{render:r,id:o,className:i,style:s,...a}=t,c=ze(o),l=We(!1),u=Xi(),{setMessageIds:d}=Ke(),g={...l.state,disabled:l.disabled||u.disabled};return j(()=>{if(c)return d(p=>p.concat(c)),()=>{d(p=>p.filter(h=>h!==c))}},[c,d]),se("p",t,{ref:n,state:g,props:[{id:c},a],stateAttributesMapping:vt})});var ss=m(I(),1);var Hf=ss.forwardRef(function(t,n){let{render:r,className:o,id:i,name:s,value:a,disabled:c=!1,onValueChange:l,defaultValue:u,autoFocus:d=!1,style:g,...f}=t,{state:p,name:h,disabled:b,setTouched:R,setDirty:v,validityData:x,setFilled:w,validationMode:y,validation:_}=We(),{clearErrors:S,elementRef:E,submitCountRef:O}=Ht(),k=b||c,C=h??s,L={...p,disabled:k},{labelId:M}=Ke(),U=Wp({id:i}),T=a!==void 0,A=a==null?void 0:String(a),q=F(()=>_.inputRef.current?.value);$p(_.inputRef,U,A,q,!k,s),j(()=>{let Y=A??_.inputRef.current?.value;Y!==void 0&&w(Y!=="")},[A,u,_.inputRef,w]),jp(A,()=>{A!==void 0&&(S(C),v(A!==(x.initialValue??"")),_.change(A))});let N=ss.useRef(null),D=Kp(k,N),W=He();return se("input",t,{ref:[n,N],state:L,props:[{id:U,disabled:k,name:C,ref:_.inputRef,"aria-labelledby":M,autoFocus:d,...T?{value:a}:{defaultValue:u},onChange(Y){let te=Y.currentTarget.value,P=ie(Z.none,Y.nativeEvent);l?.(te,P),!T&&(v(te!==(x.initialValue??"")),w(te!==""),!Y.nativeEvent.defaultPrevented&&!P.isCanceled&&(S(C),_.change(te)))},onFocus(){D(!0)},onBlur(Y){if(R(!0),D(!1),y==="onBlur"){let te=Y.currentTarget.value;_.commit(te),T&&queueMicrotask(()=>{let P=_.inputRef.current?.value;P!==void 0&&P!==te&&P!==(x.initialValue??"")&&_.commit(P)})}},onKeyDown(Y){if(Y.currentTarget.tagName==="INPUT"&&Y.key==="Enter"){R(!0);let te=Y.currentTarget.value,P=Y.currentTarget.form;if(P&&P===E.current&&!Y.defaultPrevented){let V=Y.currentTarget,z=O.current;W.start(0,()=>{O.current===z&&_.commit(V.value)})}else _.commit(te)}}},f,Y=>_.getValidationProps(k,Y)],stateAttributesMapping:vt})});var fo=m(I(),1);var zf=m(B(),1),$f=function(t){let{children:n}=t,{validityData:r,invalid:o}=We(!1),i=fo.useMemo(()=>Wn(r,o),[r,o]),s=i.state.valid===!1,{transitionStatus:a}=fn(s),c=fo.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,zf.jsx)(fo.Fragment,{children:n(c)})};var as=m(I(),1);var fc=m(B(),1),Wf=as.forwardRef(function(t,n){let{render:r,className:o,style:i,disabled:s=!1,...a}=t,{state:c,disabled:l}=We(!1),u=l||s,d={...c,disabled:u},g=as.useMemo(()=>({disabled:u}),[u]),f=se("div",t,{ref:n,state:d,props:a,stateAttributesMapping:vt});return(0,fc.jsx)(rs,{children:(0,fc.jsx)(cc.Provider,{value:g,children:f})})});var Kf=m(I(),1);var Yf=m(B(),1),mc=Kf.forwardRef(function(t,n){return(0,Yf.jsx)(Ye.Control,{ref:n,...t})});var Gf=m(I(),1);var Yn=m(I(),1);var mo="data-composite-item-active";function qf(e){let{loopFocus:t=!0,orientation:n="both",grid:r,onLoop:o,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:c,enableHomeAndEndKeys:l=!1,stopEventPropagation:u,disabledIndices:d,modifierKeys:g=qt}=e,[f,p]=Yn.useState(0),h=r!=null,b=Yn.useRef(null),R=An(b,c),v=Yn.useRef([]),x=Yn.useRef(!1),w=Yn.useRef(null),y=s??f,_=F((C,L=!1)=>{if(w.current=v.current[C]??null,(a??p)(C),L){let M=v.current[C];nc(b.current,M,i,n)}}),S=F(C=>{if(C.size===0)return;if(x.current){let T=v.current,A=T.indexOf(w.current);if(A===-1){let q=T[y];!q||Bn(T,y,d)?_(Ax(T,d)):w.current=q}else A!==y&&_(A);return}x.current=!0;let L=Array.from(C.keys()),M=L.find(T=>T?.hasAttribute(mo))??null,U=M?C.get(M)?.index??-1:-1;if(U!==-1)_(U);else if(Bn(L,y,d)){let T=jn(L,{disabledIndices:d});oo(L,T)||_(T)}nc(b.current,M,i,n)});j(()=>{if(d==null||s!=null||!x.current)return;let C=v.current;if(Bn(C,y,d)){let L=jn(C,{disabledIndices:d});oo(C,L)||_(L)}},[d,s,y,v,_]);let E=F((C,L,M)=>o?o(C,L,M,v):M),O=F(C=>{let L=C.key===ji||C.key===Bi;if(!Dp.has(C.key)||!l&&L||Ox(C,g)||!b.current)return;let U=i==="rtl",T=U?Fi:Vi,A=U?Vi:Fi,q=n==="vertical"?Di:T,N=n==="vertical"?Mi:A,D=Ee(C.nativeEvent);if(D!=null&&tc(D)&&!Af(D)){let V=D.selectionStart,z=D.selectionEnd,H=D.value;if(V==null||C.shiftKey||V!==z||C.key!==N&&V<H.length||C.key!==q&&V>0)return}let W=y,$=Ta(v,d),Y=ka(v,d);r!=null&&(W=r({disabledIndices:d,elementsRef:v,event:C,highlightedIndex:y,loopFocus:t,maxIndex:Y,minIndex:$,onLoop:E,orientation:n,rtl:U}));let te=n!=="vertical"&&C.key===T||n!=="horizontal"&&C.key===Di,P=n!=="vertical"&&C.key===A||n!=="horizontal"&&C.key===Mi;l&&(C.key===ji?W=$:C.key===Bi&&(W=Y)),W===y&&(te||P)&&(t&&W===Y&&te?(W=$,o&&(W=o(C,y,W,v))):t&&W===$&&P?(W=Y,o&&(W=o(C,y,W,v))):W=jn(v.current,{startingIndex:W,decrement:P,disabledIndices:d})),W!==y&&!oo(v.current,W)&&(u&&C.stopPropagation(),(h||L||te||P)&&C.preventDefault(),_(W,!0),queueMicrotask(()=>{v.current[W]?.focus()}))});return{props:{ref:R,onFocus(C){let L=b.current,M=Ee(C.nativeEvent);!L||M==null||!tc(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:O},highlightedIndex:y,onHighlightedIndexChange:_,elementsRef:v,onMapChange:S,relayKeyboardEvent:O}}function Ax(e,t){let n=-1;for(let r=0;r<e.length;r+=1){let o=e[r];if(!(!o||Bn(e,r,t))){if(o.hasAttribute(mo))return r;n===-1&&(n=r)}}return Math.max(n,0)}function Ox(e,t){for(let n of Fp)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var gc=m(B(),1);function Xf(e){let{render:t,className:n,style:r,refs:o=qt,props:i=qt,state:s=ge,stateAttributesMapping:a,highlightedIndex:c,onHighlightedIndexChange:l,orientation:u,grid:d,loopFocus:g,onLoop:f,enableHomeAndEndKeys:p,onMapChange:h,stopEventPropagation:b=!0,rootRef:R,disabledIndices:v,modifierKeys:x,highlightItemOnHover:w=!1,tag:y="div",..._}=e,S=xn(),{props:E,highlightedIndex:O,onHighlightedIndexChange:k,elementsRef:C,onMapChange:L,relayKeyboardEvent:M}=qf({grid:d,loopFocus:g,onLoop:f,orientation:u,highlightedIndex:c,onHighlightedIndexChange:l,rootRef:R,stopEventPropagation:b,enableHomeAndEndKeys:p,direction:S,disabledIndices:v,modifierKeys:x}),U=se(y,e,{state:s,ref:o,props:[E,...i,_],stateAttributesMapping:a}),T=Gf.useMemo(()=>({highlightedIndex:O,onHighlightedIndexChange:k,highlightItemOnHover:w,relayKeyboardEvent:M}),[O,k,w,M]);return(0,gc.jsx)(la.Provider,{value:T,children:(0,gc.jsx)(Zo,{elementsRef:C,onMapChange:A=>{h?.(A),L(A)},children:U})})}var cs=m(I(),1),Jf=m(dn(),1);var Zf=m(B(),1),Qf=cs.forwardRef(function(t,n){let{children:r,container:o,className:i,render:s,style:a,...c}=t,{node:l,subtree:u}=Td({container:o,ref:n,componentProps:t,elementProps:c});return!u&&!l?null:(0,Zf.jsxs)(cs.Fragment,{children:[u,l&&Jf.createPortal(r,l)]})});var ls=m(I(),1),em=m(so(),1);var Ix=()=>()=>{},Lx=()=>!0,Mx=()=>!1;function Dx(){return(0,em.useSyncExternalStore)(Ix,Lx,Mx)}function Fx(){let[e,t]=ls.useState(!1);return ls.useEffect(()=>{t(!0)},[]),e}var Vx=ln(18)?Dx:Fx;function hc(){return!Vx()}var dO=m(I(),1);var tm=m(B(),1);function nm(e){let{script:t}=e,{nonce:n}=Of();return hc()?(0,tm.jsx)("script",{nonce:n,dangerouslySetInnerHTML:{__html:t},suppressHydrationWarning:!0}):null}var Ot={};Ue(Ot,{Indicator:()=>vm,List:()=>Rm,Panel:()=>_m,Root:()=>sm,Tab:()=>am});var Te=m(I(),1);var us=m(I(),1),bc=us.createContext(void 0);function Rn(){let e=us.useContext(bc);if(e===void 0)throw new Error(ke(64));return e}var rm="data-activation-direction";var zt={tabActivationDirection:e=>({[rm]:e})};var yc=m(B(),1),sm=Te.forwardRef(function(t,n){let{className:r,defaultValue:o=0,onValueChange:i,orientation:s="horizontal",render:a,value:c,style:l,...u}=t,d=t.defaultValue!==void 0,g=Te.useRef([]),[f,p]=Te.useState(()=>new Map),[h,b]=zu({controlled:c,default:o,name:"Tabs",state:"value"}),R=c!==void 0,[v,x]=Te.useState(()=>new Map),w=Te.useRef(void 0),y=Te.useCallback(G=>vc(v,G),[v]),[_,S]=Te.useState(()=>({previousValue:h,tabActivationDirection:"none"})),{previousValue:E,tabActivationDirection:O}=_,k=O,C=!1;E!==h&&(k=im(E,h,s,v),C=E!=null&&h!=null&&y(h)==null);let L=C?E:h,M=E!==L||O!==k;j(()=>{M&&S({previousValue:L,tabActivationDirection:k})},[L,M,k]);let U=F((G,ne)=>{let le=im(h,G,s,v);ne.activationDirection=le,i?.(G,ne),!ne.isCanceled&&b(()=>G)}),T=F((G,ne)=>{i?.(G,ie(ne,void 0,void 0,{activationDirection:"none"}))}),A=F((G,ne)=>(p(le=>{let be=new Map(le);return be.set(G,ne),be}),()=>{p(le=>{if(le.get(G)!==ne)return le;let be=new Map(le);return be.delete(G),be})})),q=Te.useCallback(G=>f.get(G),[f]),N=Te.useCallback(G=>{for(let ne of v.values())if(G===ne.value)return ne.id},[v]),D=Te.useMemo(()=>({getTabElementBySelectedValue:y,getTabIdByPanelValue:N,getTabPanelIdByValue:q,onValueChange:U,orientation:s,registerMountedTabPanel:A,setTabMap:x,tabActivationDirection:k,value:h}),[y,N,q,U,s,A,x,k,h]),W=Te.useMemo(()=>{for(let G of v.values())if(G.value===h)return G},[v,h]),$=Te.useMemo(()=>{for(let G of v.values())if(!G.disabled)return G.value},[v]),Y=Te.useRef(!d),te=Te.useRef(o),P=Te.useRef(d),V=Te.useRef(!1);j(()=>{if(R)return;function G(oe,me){b(()=>oe),S({previousValue:oe,tabActivationDirection:"none"}),T(oe,me),Y.current=!1}if(v.size===0){V.current&&h!==null&&!w.current?.isConnected&&G(null,Z.missing);return}V.current=!0,w.current=v.keys().next().value;let ne=W?.disabled,le=W==null&&h!==null;if(!ne&&h===te.current&&(P.current=!1),P.current&&ne&&h===te.current)return;let be=Y.current;if(ne||le){let oe=$??null;if(h===oe){Y.current=!1;return}let me=Z.missing;be?me=Z.initial:ne&&(me=Z.disabled),G(oe,me);return}be&&W!=null&&(T(h,Z.initial),Y.current=!1)},[$,R,T,W,b,v,h]);let H=se("div",t,{state:{orientation:s,tabActivationDirection:k},ref:n,props:u,stateAttributesMapping:zt});return(0,yc.jsx)(bc.Provider,{value:D,children:(0,yc.jsx)(Zo,{elementsRef:g,children:H})})});function vc(e,t){for(let[n,r]of e.entries())if(t===r.value)return n;return null}function im(e,t,n,r){if(e==null||t==null)return"none";let[o,i,s]=n==="horizontal"?["left","left","right"]:["top","up","down"],a=vc(r,e),c=vc(r,t);if(a==null||c==null)return a!==c&&(typeof e=="number"||typeof e=="string")&&typeof e==typeof t?t>e?s:i:"none";let l=a.getBoundingClientRect()[o],u=c.getBoundingClientRect()[o];return u<l?i:u>l?s:"none"}var tn=m(I(),1);var ds=m(I(),1),wc=ds.createContext(void 0);function ps(){let e=ds.useContext(wc);if(e===void 0)throw new Error(ke(65));return e}var am=tn.forwardRef(function(t,n){let{className:r,disabled:o=!1,render:i,value:s,id:a,nativeButton:c=!0,style:l,...u}=t,{value:d,getTabPanelIdByValue:g,onValueChange:f,orientation:p,tabActivationDirection:h}=Rn(),{activateOnFocus:b,registerTabResizeObserverElement:R,tabsListElement:v}=ps(),{highlightedIndex:x,onHighlightedIndexChange:w}=hr(),y=ze(a),_=tn.useMemo(()=>({disabled:o,id:y,value:s}),[o,y,s]),{compositeProps:S,compositeRef:E,index:O}=bf({metadata:_}),k=s===d,C=tn.useRef(!1),L=tn.useRef(null),M=F(V=>{L.current?.(),L.current=V?R(V):null});j(()=>{if(C.current){C.current=!1;return}if(!(k&&O>-1&&x!==O))return;let V=v;if(V!=null){let z=yr(Ce(V));if(z&&de(V,z))return}o||w(O)},[k,O,x,w,o,v]);let{getButtonProps:U,buttonRef:T}=Jr({disabled:o,native:c,focusableWhenDisabled:!0}),A=g(s),q=tn.useRef(!1),N=tn.useRef(!1);function D(V){f(s,ie(Z.none,V.nativeEvent,void 0,{activationDirection:"none"}))}function W(V){k||o||D(V)}function $(V){k||o||b&&(!q.current||N.current)&&D(V)}function Y(V){if(k||o)return;q.current=!0,N.current=V.button===0;let z=Ce(V.currentTarget);function H(){q.current=!1,N.current=!1,z.removeEventListener("pointerup",H),z.removeEventListener("pointercancel",H)}z.addEventListener("pointerup",H),z.addEventListener("pointercancel",H)}return se("button",t,{state:{disabled:o,active:k,orientation:p,tabActivationDirection:h},ref:[n,T,E,M],props:[S,{role:"tab","aria-controls":A,"aria-selected":k,id:y,onClick:W,onFocus:$,onPointerDown:Y,[mo]:k?"":void 0,onKeyDownCapture(){C.current=!0}},u,U],stateAttributesMapping:zt})});var Tr=m(I(),1);var cm="--active-tab-left",lm="--active-tab-right",um="--active-tab-top",dm="--active-tab-bottom",pm="--active-tab-width",fm="--active-tab-height";var fs=m(B(),1),gm,jx={...zt,activeTabPosition:()=>null,activeTabSize:()=>null},hm=2,vm=Tr.forwardRef(function(t,n){let{className:r,render:o,renderBeforeHydration:i=!1,style:s,...a}=t,{getTabElementBySelectedValue:c,orientation:l,tabActivationDirection:u,value:d}=Rn(),{tabsListElement:g,registerIndicatorUpdateListener:f}=ps(),p=mr();Tr.useEffect(()=>f(p),[f,p]);let h=0,b=0,R=0,v=0,x=0,w=0,y=!1;if(d!=null&&g!=null){let L=c(d);if(L!=null){y=!0;let{width:M,height:U}=Cr(L),{width:T,height:A}=Cr(g),q=L.getBoundingClientRect(),N=g.getBoundingClientRect(),D=T>0?N.width/T:1,W=A>0?N.height/A:1,$=Bx(L,g);h=$.left,R=$.top;let Y=(q.left-N.left)/D+g.scrollLeft-g.clientLeft,te=(q.top-N.top)/W+g.scrollTop-g.clientTop,P=Ux(L);Math.abs(Y-P.x-h)<=hm&&Math.abs(te-P.y-R)<=hm&&(h=Y,R=te),x=M,w=U,b=g.scrollWidth-h-x,v=g.scrollHeight-R-w}}let _=y?{left:h,right:b,top:R,bottom:v}:null,S=y?{width:x,height:w}:null,E=y?{[cm]:`${h}px`,[lm]:`${b}px`,[um]:`${R}px`,[dm]:`${v}px`,[pm]:`${x}px`,[fm]:`${w}px`}:void 0,O=y&&x>0&&w>0,C=se("span",t,{state:{orientation:l,activeTabPosition:_,activeTabSize:S,tabActivationDirection:u},ref:n,props:[{role:"presentation",style:E,hidden:!O},a,{suppressHydrationWarning:!0}],stateAttributesMapping:jx});return d==null?null:(0,fs.jsxs)(Tr.Fragment,{children:[C,i&&(gm||(gm=(0,fs.jsx)(nm,{script:""})))]})});function Bx(e,t){let n=bm(e),r=bm(t),o=n.left-r.left-t.clientLeft,i=n.top-r.top-t.clientTop,s=lt(e);for(;xe(s)&&s!==t&&!yt(s);)o-=s.scrollLeft,i-=s.scrollTop,s=lt(s);return{left:o,top:i}}function bm(e){let t=0,n=0,r=e;for(;r!=null;){t+=r.offsetLeft,n+=r.offsetTop;let o=r.offsetParent;o!=null&&(t+=o.clientLeft,n+=o.clientTop),r=o}return{left:t,top:n}}function Ux(e){let t=he(e).getComputedStyle(e),{x:n,y:r}=If(e,t),o=n,i=r,{translate:s}=t;if(s&&s!=="none"){let a=s.split(" ");o+=ym(a[0],e.offsetWidth),i+=ym(a[1],e.offsetHeight)}return{x:o,y:i}}function ym(e,t){if(!e)return 0;let n=parseFloat(e);return Number.isFinite(n)?e.endsWith("%")?n/100*t:n:0}var ms=m(I(),1);var wm="data-index";var iI=dr.startingStyle,sI=dr.endingStyle;var Hx={...zt,...fr},_m=ms.forwardRef(function(t,n){let{className:r,value:o,render:i,keepMounted:s=!1,style:a,...c}=t,{value:l,getTabIdByPanelValue:u,orientation:d,tabActivationDirection:g,registerMountedTabPanel:f}=Rn(),p=ze(),{ref:h,index:b}=ti(),R=o===l,{mounted:v,transitionStatus:x,setMounted:w}=fn(R),y=!v,_=u(o),S={hidden:y,orientation:d,tabActivationDirection:g,transitionStatus:x},E=ms.useRef(null),O=se("div",t,{state:S,ref:[n,h,E],props:[{"aria-labelledby":_,hidden:y,id:p,role:"tabpanel",tabIndex:R?0:-1,inert:Ui(!R),[wm]:b},c],stateAttributesMapping:Hx});return pn({open:R,ref:E,onComplete(){R||w(!1)}}),j(()=>{if(!(p==null||y&&!s))return f(o,p)},[y,s,o,p,f]),s||v?O:null});var At=m(I(),1);var xc=m(B(),1),Rm=At.forwardRef(function(t,n){let{activateOnFocus:r=!1,className:o,loopFocus:i=!0,render:s,style:a,...c}=t,{orientation:l,setTabMap:u,tabActivationDirection:d}=Rn(),[g,f]=At.useState(0),[p,h]=At.useState(null),b=At.useRef(new Set),R=At.useRef(new Set),v=At.useRef(null);j(()=>{if(typeof ResizeObserver>"u")return;let E=new ResizeObserver(()=>{b.current.forEach(O=>{O()})});return v.current=E,p&&E.observe(p),R.current.forEach(O=>{E.observe(O)}),()=>{E.disconnect(),v.current=null}},[p]);let x=F(E=>(b.current.add(E),()=>{b.current.delete(E)})),w=F(E=>(R.current.add(E),v.current?.observe(E),()=>{R.current.delete(E),v.current?.unobserve(E)})),y={orientation:l,tabActivationDirection:d},_={"aria-orientation":l==="vertical"?"vertical":void 0,role:"tablist"},S=At.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:x,registerTabResizeObserverElement:w,tabsListElement:p}),[r,x,w,p]);return(0,xc.jsx)(wc.Provider,{value:S,children:(0,xc.jsx)(Xf,{render:s,className:o,style:a,state:y,refs:[n,h],props:[_,c],stateAttributesMapping:zt,highlightedIndex:g,enableHomeAndEndKeys:!0,loopFocus:i,orientation:l,onHighlightedIndexChange:f,onMapChange:u,disabledIndices:qt})})});var _t={};Ue(_t,{Arrow:()=>Hm,Handle:()=>ho,Popup:()=>Bm,Portal:()=>Dm,Positioner:()=>Vm,Provider:()=>$m,Root:()=>Pm,Trigger:()=>Im,Viewport:()=>Km,createHandle:()=>Ym});var kr=m(I(),1);var gs=m(I(),1),_c=gs.createContext(void 0);function xt(e){let t=gs.useContext(_c);if(t===void 0&&!e)throw new Error(ke(72));return t}var Sm=m(I(),1);var Cm={...op,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},hs=class extends vn{constructor(t,n,r){let o=new io;super(Tm(t,o,n,r),km(o),Cm)}setOpen=(t,n)=>{Fd(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ie(Z.triggerPress,t))}};function Em(){let e=new io,t=new Ii(Object.freeze(Tm(void 0,e)),Object.freeze(km(e)),Cm);return Object.assign(t,{setOpen:ue,cancelPendingOpen:ue})}function Tm(e,t,n,r=!1){return{...np(t,n,r),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function km(e){return{popupRef:Sm.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var go=m(B(),1),Pm=Da(function(t){let{disabled:n=!1,defaultOpen:r=!1,open:o,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:c,onOpenChangeComplete:l,handle:u,triggerId:d,defaultTriggerId:g=null,children:f}=t,p=Md((C,L)=>new hs({open:r,openProp:o,activeTriggerId:g,triggerIdProp:d},C,L));p.useControlledProp("openProp",o),p.useControlledProp("triggerIdProp",d),p.useContextCallback("onOpenChange",c),p.useContextCallback("onOpenChangeComplete",l);let h=p.useState("open"),b=!n&&h,R=p.useState("activeTriggerId"),v=p.useState("mounted"),x=p.useState("payload");p.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),jd(p,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:y}=Bd(b,p),_=p.useState("isInstantPhase"),S=p.useState("instantType"),E=p.useState("lastOpenChangeReason"),O=kr.useRef(null);j(()=>{h&&n&&p.setOpen(!1,ie(Z.disabled))},[h,n,p]),j(()=>{y==="ending"&&E===Z.none||y!=="ending"&&_?(S!=="delay"&&(O.current=S),p.set("instantType","delay")):O.current!==null&&(p.set("instantType",O.current),O.current=null)},[y,_,E,S,p]),j(()=>{b&&R==null&&p.set("payload",void 0)},[p,R,b]),kr.useImperativeHandle(a,()=>({unmount:w,close:()=>p.setOpen(!1,ie(Z.imperativeAction))}),[w,p]);let k=b||v||!n&&s!=="none";return(0,go.jsxs)(_c.Provider,{value:p,children:[u&&(0,go.jsx)(Dd,{handle:u,store:p}),k&&(0,go.jsx)(zx,{store:p,disabled:n,trackCursorAxis:s}),typeof f=="function"?f({payload:x}):f]})});function zx({store:e,disabled:t,trackCursorAxis:n}){let r=e.useState("floatingRootContext"),o=Na(r,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Pa(r,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=kr.useMemo(()=>ve(i.reference,o.reference),[i.reference,o.reference]);return Ud(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:o.floating??ge}),null}var ys=m(I(),1);var bs=m(I(),1),Rc=bs.createContext(void 0);function Nm(){return bs.useContext(Rc)}var Am="data-base-ui-tooltip-trigger";function Om(e){let t=Ee(e);return re(t)?t:null}var Im=Zd(function(t,n){let{render:r,className:o,style:i,handle:s,payload:a,disabled:c,delay:l,closeOnClick:u=!0,closeDelay:d,id:g,...f}=t,p=xt(!0),b=sp(s)??p;if(!b)throw new Error(ke(82));let R=ze(g),v=b.useState("isTriggerActive",R),x=b.useState("isOpenedByTrigger",R),w=b.useState("floatingRootContext"),y=ys.useRef(null),_=d??0,{registerTrigger:S,isMountedByThisTrigger:E}=Vd(R,y,b,{payload:a,closeOnClick:u,closeDelay:_}),O=Nm(),{activeIdRef:k,delayRef:C,isInstantPhase:L,hasProvider:M}=Ea(w,{open:x}),U=_r(w);b.useSyncedValue("isInstantPhase",L);let T=b.useState("disabled"),A=c??T,q=Qe(A),N=b.useState("trackCursorAxis"),D=b.useState("disableHoverablePopup"),W=ys.useRef(!1),$=He(),Y=ys.useRef(void 0);function te(){return M&&k.current!=null?0:l??O??600}function P(oe){let me=y.current;if(!me||!oe)return!1;let Se=Zt(oe,`[${Am}]`);return Se!==null&&Se!==me&&de(me,Se)}function V(oe){let me=P(oe);return W.current=me,me&&(U.openChangeTimeout.clear(),U.restTimeout.clear(),U.restTimeoutPending=!1,$.clear()),me}let z=$a(w,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!D&&N!=="both"?Wa():null,restMs:te,delay(){return d==null&&M?{close:kt(C.current,"close")}:{close:_}},triggerElementRef:y,isActiveTrigger:v,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!W.current}}),H=Ba(w,{enabled:!A}).reference,G=oe=>{let me=W.current,Se=Om(oe),it=V(Se),Oe=y.current,Mt=Oe&&Se&&de(Oe,Se);if(it&&b.select("open")&&b.select("lastOpenChangeReason")===Z.triggerHover){b.setOpen(!1,ie(Z.triggerHover,oe));return}if(me&&!it&&Mt&&!q.current&&!b.select("open")&&Oe&&Jt(Y.current)){let sn=()=>{!W.current&&!q.current&&!b.select("open")&&b.setOpen(!0,ie(Z.triggerHover,oe,Oe))},st=te();st===0?($.clear(),sn()):$.start(st,sn)}},ne=b.useState("appliedTriggerProps",E||N!=="none");return se("button",t,{state:{open:x},ref:[n,S,y],props:[z,H,ne,{onMouseOver(oe){G(oe.nativeEvent)},onFocus(oe){P(Om(oe.nativeEvent))&&oe.preventBaseUIHandler()},onMouseLeave(){W.current=!1,$.clear(),Y.current=void 0},onPointerEnter(oe){Y.current=oe.pointerType},onPointerDown(oe){Y.current=oe.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(oe.nativeEvent)},onClick(oe){u&&!b.select("open")&&b.cancelPendingOpen(oe.nativeEvent)},id:R,[Qr]:A?"":void 0,[Am]:A?void 0:""},f],stateAttributesMapping:ud})});var Mm=m(I(),1);var vs=m(I(),1),Sc=vs.createContext(void 0);function Lm(){let e=vs.useContext(Sc);if(e===void 0)throw new Error(ke(70));return e}var Cc=m(B(),1),Dm=Mm.forwardRef(function(t,n){let{keepMounted:r=!1,...o}=t;return xt().useState("mounted")||r?(0,Cc.jsx)(Sc.Provider,{value:r,children:(0,Cc.jsx)(Qf,{ref:n,...o})}):null});var xs=m(I(),1);var ws=m(I(),1),Ec=ws.createContext(void 0);function Pr(){let e=ws.useContext(Ec);if(e===void 0)throw new Error(ke(71));return e}var Fm=m(B(),1),Vm=xs.forwardRef(function(t,n){let{render:r,className:o,anchor:i,positionMethod:s="absolute",side:a="top",align:c="center",sideOffset:l=0,alignOffset:u=0,collisionBoundary:d="clipping-ancestors",collisionPadding:g=5,arrowPadding:f=5,sticky:p=!1,disableAnchorTracking:h=!1,collisionAvoidance:b=Sd,style:R,...v}=t,x=xt(),w=Lm(),y=x.useState("open"),_=x.useState("mounted"),S=x.useState("trackCursorAxis"),E=x.useState("disableHoverablePopup"),O=x.useState("floatingRootContext"),k=x.useState("instantType"),C=x.useState("transitionStatus"),L=x.useState("adaptiveOrigin"),M=cf({anchor:i,positionMethod:s,floatingRootContext:O,mounted:_,side:a,sideOffset:l,align:c,alignOffset:u,collisionBoundary:d,collisionPadding:g,sticky:p,arrowPadding:f,disableAnchorTracking:h,keepMounted:w,collisionAvoidance:b,adaptiveOrigin:L}),U=xs.useMemo(()=>({open:y,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:S!=="none"?"tracking-cursor":k}),[y,M.side,M.align,M.anchorHidden,S,k]),T=lf(t,U,{styles:M.positionerStyles,transitionStatus:C,props:v,refs:[n,x.useStateSetter("positionerElement")],hidden:!_,inert:!y||S==="both"||E});return(0,Fm.jsx)(Ec.Provider,{value:M,children:T})});var jm=m(I(),1);var Bm=jm.forwardRef(function(t,n){let{render:r,className:o,style:i,...s}=t,a=xt(),{side:c,align:l}=Pr(),u=a.useState("open"),d=a.useState("instantType"),g=a.useState("transitionStatus"),f=a.useState("popupProps"),p=a.useState("floatingRootContext"),h=a.useState("disabled"),b=a.useState("closeDelay");pn({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),za(p,{enabled:!h,closeDelay:b});let R=a.useStateSetter("popupElement");return se("div",t,{state:{open:u,side:c,align:l,instant:d,transitionStatus:g},ref:[n,a.context.popupRef,R],props:[Ld,f,qi(g),s],stateAttributesMapping:dd})});var Um=m(I(),1);var Hm=Um.forwardRef(function(t,n){let{render:r,className:o,style:i,...s}=t,a=xt(),{arrowRef:c,side:l,align:u,arrowUncentered:d,arrowStyles:g}=Pr(),f=a.useState("open"),p=a.useState("instantType");return se("div",t,{state:{open:f,side:l,align:u,uncentered:d,instant:p},ref:[n,c],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Zr})});var zm=m(I(),1);var Tc=m(B(),1),$m=function(t){let{delay:n,closeDelay:r,timeout:o=400}=t,i=zm.useMemo(()=>({open:n,close:r}),[n,r]);return(0,Tc.jsx)(Rc.Provider,{value:n,children:(0,Tc.jsx)(Ca,{delay:i,timeoutMs:o,children:t.children})})};var Wm=m(I(),1);var Km=Wm.forwardRef(function(t,n){let{render:r,className:o,style:i,children:s,...a}=t,c=xt(),l=Pr(),u=c.useState("instantType"),{children:d,state:g}=Nf({store:c,side:l.side,children:s}),f={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:u};return se("div",t,{state:f,ref:n,props:[a,{children:d}],stateAttributesMapping:Pf})});var ho=class extends yi{constructor(){super(Em(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Ym(){return new ho}function Ne(e){return se(e.defaultTagName??"div",e,e)}var _s=m(J(),1),eg=m(Rt(),1);import{speak as Qx}from"@wordpress/a11y";var Jm=m(J(),1);var kc="data-wp-hash";function Pc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wx(document)),e.__wpStyleRuntime}function $x(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${kc}]`))if(n.getAttribute(kc)===t)return!0;return!1}function Xm(e,t,n){if(!e.head)return;let r=Pc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if($x(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(kc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Wx(e){let t=Pc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Xm(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Kx(e,t){let n=Pc();n.styles.set(e,t);for(let r of n.documents.keys())Xm(r,e,t)}typeof process>"u",Kx("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var Nc={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var Ac=m(B(),1),Gn=(0,Jm.forwardRef)(function({className:t,color:n,style:r,...o},i){return(0,Ac.jsx)("svg",{className:K(Nc.spinner,t),style:n===void 0?r:{...r,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...o,ref:i,children:(0,Ac.jsx)("path",{className:Nc.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var Oc="data-wp-hash";function Ic(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qx(document)),e.__wpStyleRuntime}function Yx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Oc}]`))if(n.getAttribute(Oc)===t)return!0;return!1}function Zm(e,t,n){if(!e.head)return;let r=Ic(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Yx(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Oc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function qx(e){let t=Ic();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Zm(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gx(e,t){let n=Ic();n.styles.set(e,t);for(let r of n.documents.keys())Zm(r,e,t)}typeof process>"u",Gx("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var nt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var Lc="data-wp-hash";function Mc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Jx(document)),e.__wpStyleRuntime}function Xx(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Lc}]`))if(n.getAttribute(Lc)===t)return!0;return!1}function Qm(e,t,n){if(!e.head)return;let r=Mc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Xx(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Lc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Jx(e){let t=Mc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Qm(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zx(e,t){let n=Mc();n.styles.set(e,t);for(let r of n.documents.keys())Qm(r,e,t)}typeof process>"u",Zx("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Sn={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Rs=m(B(),1),tg=(0,_s.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:c=(0,eg.__)("Loading"),children:l,...u},d){let g=K(Le.button,bt["box-sizing"],Sn["outset-ring--focus-except-active"],n!=="unstyled"&&nt.button,nt[`is-${t}`],nt[`is-${n}`],nt[`is-${r}`],a&&nt["is-loading"],o);return(0,_s.useEffect)(()=>{a&&c&&Qx(c)},[a,c]),(0,Rs.jsxs)(ac,{ref:d,className:g,focusableWhenDisabled:i,disabled:s??a,...u,children:[l,a&&n!=="unstyled"&&(0,Rs.jsx)(Gn,{className:nt.spinner})]})});var sg=m(J(),1);var rg=m(J(),1),og=m(Cn(),1),ig=m(B(),1),It=(0,rg.forwardRef)(function({icon:t,size:n=24,style:r,...o},i){let s=t.props.style||r?{...t.props.style,...r}:void 0;return(0,ig.jsx)(og.SVG,{ref:i,...t.props,...o,...s?{style:s}:{},width:n,height:n})});var ag=m(B(),1),bo=(0,sg.forwardRef)(function({className:t,icon:n,...r},o){return(0,ag.jsx)(It,{ref:o,icon:n,className:K(nt.icon,t),size:24,...r})});bo.displayName="Button.Icon";var rt=Object.assign(tg,{Icon:bo});var Ss=m(Cn(),1),Dc=m(B(),1),Fc=(0,Dc.jsx)(Ss.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Dc.jsx)(Ss.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})});var Cs=m(Cn(),1),Vc=m(B(),1),jc=(0,Vc.jsx)(Cs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Vc.jsx)(Cs.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})});var Es=m(Cn(),1),Bc=m(B(),1),Uc=(0,Bc.jsx)(Es.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Bc.jsx)(Es.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})});var yo=m(Cn(),1),vo=m(B(),1),Hc=(0,vo.jsxs)(yo.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,vo.jsx)(yo.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,vo.jsx)(yo.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]});var Ts=m(Cn(),1),zc=m(B(),1),$c=(0,zc.jsx)(Ts.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zc.jsx)(Ts.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})});var wo=m(Cn(),1),xo=m(B(),1),Wc=(0,xo.jsxs)(wo.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xo.jsx)(wo.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,xo.jsx)(wo.Path,{d:"M9 12L11 14L15 10"})]});var _o=m(J(),1),Ps=m(Rt(),1);var ug=m(J(),1);var Kc="data-wp-hash";function Yc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&t_(document)),e.__wpStyleRuntime}function e_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Kc}]`))if(n.getAttribute(Kc)===t)return!0;return!1}function cg(e,t,n){if(!e.head)return;let r=Yc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(e_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Kc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function t_(e){let t=Yc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)cg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function n_(e,t){let n=Yc();n.styles.set(e,t);for(let r of n.documents.keys())cg(r,e,t)}typeof process>"u",n_("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var lg={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var nn=(0,ug.forwardRef)(function({render:t,...n},r){return Ne({render:t,ref:r,props:ve({className:lg["visually-hidden"]},n,{"data-visually-hidden":""})})});var ks=m(B(),1);function dg({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let r=(0,_o.useId)(),o=n?r:void 0;return{descriptionId:o,targetProps:{"aria-describedby":[e,o].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var pg=(0,_o.forwardRef)(function({descriptionId:t,shortcut:n},r){return(0,ks.jsx)(nn,{id:t,"aria-hidden":"true",render:(0,ks.jsx)("span",{ref:r}),children:(0,Ps.sprintf)((0,Ps.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),fg=(0,_o.forwardRef)(function({className:t,shortcut:n},r){return(0,ks.jsx)("span",{ref:r,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var gg=m(J(),1);var qc="data-wp-hash";function Gc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&o_(document)),e.__wpStyleRuntime}function r_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${qc}]`))if(n.getAttribute(qc)===t)return!0;return!1}function mg(e,t,n){if(!e.head)return;let r=Gc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(r_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(qc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function o_(e){let t=Gc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)mg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function i_(e,t){let n=Gc();n.styles.set(e,t);for(let r of n.documents.keys())mg(r,e,t)}typeof process>"u",i_("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Xc={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var pt=(0,gg.forwardRef)(function({variant:t="body-md",render:n,className:r,...o},i){return Ne({render:n,defaultTagName:"span",ref:i,props:ve(o,{className:K(Xc.text,Le.heading,Le.p,Xc[t],r)})})});var hg=m(J(),1);function Jc(e,t,n){return(0,hg.cloneElement)(e??t,{children:n})}var Zc="data-wp-hash";function Qc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&a_(document)),e.__wpStyleRuntime}function s_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Zc}]`))if(n.getAttribute(Zc)===t)return!0;return!1}function bg(e,t,n){if(!e.head)return;let r=Qc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(s_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Zc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function a_(e){let t=Qc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)bg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function c_(e,t){let n=Qc();n.styles.set(e,t);for(let r of n.documents.keys())bg(r,e,t)}typeof process>"u",c_("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var el={slot:"_9e7887c25dedb459__slot"};var yg="data-wp-compat-overlay-slot";function l_(){return typeof document>"u"?null:document}function u_(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var $t=null;function tl(e){return e.setAttribute("aria-hidden","false"),e}function d_(e){let t=e.createElement("div");return t.setAttribute(yg,""),el.slot&&t.classList.add(el.slot),e.body.appendChild(t),t}function vg(){if(typeof window>"u"||!u_()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=l_();if(!e||!e.body)return;if($t&&$t.ownerDocument===e&&$t.isConnected)return tl($t);let t=e.querySelector(`[${yg}]`);return t instanceof HTMLDivElement?($t=tl(t),$t):($t?.isConnected&&$t.remove(),$t=tl(d_(e)),$t)}var wg=m(Rt(),1),xg=m(B(),1);function Ns({children:e}){return(0,xg.jsx)(es,{direction:(0,wg.isRTL)()?"rtl":"ltr",children:e})}var Pg=m(J(),1);var _g=m(J(),1);var Rg=m(B(),1),Sg=(0,_g.forwardRef)(function({container:t,...n},r){return(0,Rg.jsx)(_t.Portal,{container:t===void 0?vg():t,...n,ref:r})});var Eg=m(J(),1);var nl="data-wp-hash";function rl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&f_(document)),e.__wpStyleRuntime}function p_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nl}]`))if(n.getAttribute(nl)===t)return!0;return!1}function Cg(e,t,n){if(!e.head)return;let r=rl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(p_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(nl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function f_(e){let t=rl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Cg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function m_(e,t){let n=rl();n.styles.set(e,t);for(let r of n.documents.keys())Cg(r,e,t)}typeof process>"u",m_("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var As={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var Tg=m(B(),1),kg=(0,Eg.forwardRef)(function({align:t="center",className:n,side:r="top",sideOffset:o=4,...i},s){return(0,Tg.jsx)(_t.Positioner,{ref:s,align:t,side:r,sideOffset:o,...i,className:K(bt["box-sizing"],As.positioner,n)})});var Os=m(B(),1),ol=(0,Pg.forwardRef)(function({portal:t,positioner:n,children:r,className:o,...i},s){let a=(0,Os.jsx)(_t.Popup,{ref:s,className:K(As.popup,o),...i,children:r}),c=Jc(n,(0,Os.jsx)(kg,{}),a);return Jc(t,(0,Os.jsx)(Sg,{}),c)});var Ng=m(J(),1),Ag=m(B(),1),il=(0,Ng.forwardRef)(function(t,n){return(0,Ag.jsx)(_t.Trigger,{ref:n,...t})});var sl=m(B(),1);function al(e){return(0,sl.jsx)(Ns,{children:(0,sl.jsx)(_t.Root,{...e})})}var Ig=m(J(),1),Lg=m(Rt(),1);var cl="data-wp-hash";function ll(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&b_(document)),e.__wpStyleRuntime}function h_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${cl}]`))if(n.getAttribute(cl)===t)return!0;return!1}function Og(e,t,n){if(!e.head)return;let r=ll(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(h_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(cl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function b_(e){let t=ll();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Og(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function y_(e,t){let n=ll();n.styles.set(e,t);for(let r of n.documents.keys())Og(r,e,t)}typeof process>"u",y_("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var Xn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Jn=m(B(),1),Zn=(0,Ig.forwardRef)(function({children:t,variant:n="default",tone:r="brand",openInNewTab:o=!1,target:i,render:s,className:a,...c},l){let u=o||/^_blank$/i.test(i??"");return Ne({render:s,defaultTagName:"a",ref:l,props:ve(c,{className:K(Le.a,bt["box-sizing"],Sn["outset-ring--focus-except-active"],n!=="unstyled"&&Xn.link,n!=="unstyled"&&u&&Xn["link-with-icon"],n!=="unstyled"&&Xn[`is-${r}`],n==="unstyled"&&Xn["is-unstyled"],a),target:i??(o?"_blank":void 0),children:(0,Jn.jsxs)(Jn.Fragment,{children:[u&&n!=="unstyled"?(0,Jn.jsx)("span",{className:Xn["link-contents"],children:t}):t,u&&(0,Jn.jsx)("span",{className:Xn["link-icon"],role:"img","aria-label":(0,Lg.__)("(opens in a new tab)")})]})})})});var Fg=m(J(),1);var ul="data-wp-hash";function dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&w_(document)),e.__wpStyleRuntime}function v_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ul}]`))if(n.getAttribute(ul)===t)return!0;return!1}function Mg(e,t,n){if(!e.head)return;let r=dl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(v_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ul,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function w_(e){let t=dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Mg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function x_(e,t){let n=dl();n.styles.set(e,t);for(let r of n.documents.keys())Mg(r,e,t)}typeof process>"u",x_("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var Dg={stack:"_8e8e79c1a2eec43b__stack"};var __={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Ro=(0,Fg.forwardRef)(function({direction:t,gap:n,align:r,justify:o,wrap:i,render:s,...a},c){let l={gap:n&&__[n],alignItems:r,justifyContent:o,flexDirection:t,flexWrap:i};return Ne({render:s,ref:c,props:ve(a,{style:l,className:Dg.stack})})});var jg=m(J(),1);var pl="data-wp-hash";function fl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&S_(document)),e.__wpStyleRuntime}function R_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pl}]`))if(n.getAttribute(pl)===t)return!0;return!1}function Vg(e,t,n){if(!e.head)return;let r=fl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(R_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(pl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function S_(e){let t=fl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Vg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function C_(e,t){let n=fl();n.styles.set(e,t);for(let r of n.documents.keys())Vg(r,e,t)}typeof process>"u",C_("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var ml={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var St=m(B(),1),gl=(0,jg.forwardRef)(function({label:t,className:n,children:r,disabled:o,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:c,positioner:l,"aria-describedby":u,"aria-keyshortcuts":d,...g},f){let p=K(ml["icon-button"],n),{descriptionId:h,targetProps:b}=dg({"aria-describedby":u,"aria-keyshortcuts":d,shortcut:c});return(0,St.jsxs)(al,{children:[(0,St.jsxs)(il,{ref:f,...b,disabled:o&&!i,render:(0,St.jsx)(rt,{...g,size:a,"aria-label":t,disabled:o,focusableWhenDisabled:i}),className:p,children:[(0,St.jsx)(It,{icon:s,size:24,className:ml.icon}),c&&h&&(0,St.jsx)(pg,{descriptionId:h,shortcut:c})]}),(0,St.jsxs)(ol,{positioner:l,children:[t,c&&(0,St.jsxs)(St.Fragment,{children:[" ",(0,St.jsx)(fg,{shortcut:c})]})]})]})});var Bg=m(qn(),1),Qn=m(J(),1);function Ug(e){let t=(0,Bg.useEvent)(e),n=(0,Qn.useRef)(null),r=(0,Qn.useRef)(!1),o=(0,Qn.useCallback)(()=>{r.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Qn.useEffect)(()=>(r.current=!1,()=>{r.current=!0,n.current&&clearTimeout(n.current)}),[]),o}var So={};Ue(So,{Actions:()=>Qg,Description:()=>Jg,Icon:()=>Yg,Root:()=>$g,Title:()=>Gg,Visual:()=>Is});var zg=m(J(),1);var hl="data-wp-hash";function bl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&T_(document)),e.__wpStyleRuntime}function E_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${hl}]`))if(n.getAttribute(hl)===t)return!0;return!1}function Hg(e,t,n){if(!e.head)return;let r=bl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(E_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(hl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function T_(e){let t=bl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Hg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function k_(e,t){let n=bl();n.styles.set(e,t);for(let r of n.documents.keys())Hg(r,e,t)}typeof process>"u",k_("bf8cc785d1",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._5f7db30941de28a4__root{text-wrap:balance;align-items:center;color:var(--wpds-color-foreground-content-neutral,#1e1e1e);display:flex;flex-direction:column;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);gap:var(--wpds-dimension-gap-xs,4px);max-width:var(--wpds-dimension-surface-width-sm,320px);text-align:center}.dde48c3787485ab8__visual{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;justify-content:center;line-height:1;margin-block-end:var(--wpds-dimension-gap-xs,4px)}.c1bd14c4506e8867__icon{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:1px solid var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);border-radius:50%;padding:var(--wpds-dimension-padding-xs,4px)}._4811b2db6b49acd4__title{margin:0}.c0517cde523a2ff3__description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin:0}._5938278e518844cf__actions{align-items:center;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);margin-block-start:var(--wpds-dimension-gap-md,12px);@media (min-width:480px){flex-direction:row;justify-content:center}}}@layer compositions{._4811b2db6b49acd4__title,.c0517cde523a2ff3__description{text-wrap:balance}}}');var Ct={root:"_5f7db30941de28a4__root",visual:"dde48c3787485ab8__visual",icon:"c1bd14c4506e8867__icon",title:"_4811b2db6b49acd4__title",description:"c0517cde523a2ff3__description",actions:"_5938278e518844cf__actions"};var $g=(0,zg.forwardRef)(function({render:t,...n},r){let o=K(Ct.root);return Ne({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Wg=m(J(),1);var Is=(0,Wg.forwardRef)(function({render:t,...n},r){let o=K(Ct.visual);return Ne({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Kg=m(J(),1);var yl=m(B(),1),Yg=(0,Kg.forwardRef)(function({icon:t,className:n,...r},o){return(0,yl.jsx)(Is,{ref:o,className:K(Ct.icon,n),...r,children:(0,yl.jsx)(It,{icon:t})})});var qg=m(J(),1);var vl=m(B(),1),P_=(0,vl.jsx)("h2",{}),Gg=(0,qg.forwardRef)(function({render:t=P_,className:n,children:r,...o},i){return(0,vl.jsx)(pt,{ref:i,variant:"heading-lg",render:t,className:K(Ct.title,n),...o,children:r})});var Xg=m(J(),1);var wl=m(B(),1),N_=(0,wl.jsx)("p",{}),Jg=(0,Xg.forwardRef)(function({render:t=N_,className:n,children:r,...o},i){return(0,wl.jsx)(pt,{ref:i,variant:"body-md",render:t,className:K(Ct.description,n),...o,children:r})});var Zg=m(J(),1);var Qg=(0,Zg.forwardRef)(function({render:t,...n},r){let o=K(Ct.actions);return Ne({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Ls={};Ue(Ls,{ActionButton:()=>wh,ActionButtonLink:()=>Ah,ActionLink:()=>Ih,Actions:()=>fh,CloseIconButton:()=>bh,Description:()=>dh,List:()=>ih,Root:()=>nh,Title:()=>ch});var th=m(J(),1);var xl="data-wp-hash";function _l(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&O_(document)),e.__wpStyleRuntime}function A_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xl}]`))if(n.getAttribute(xl)===t)return!0;return!1}function eh(e,t,n){if(!e.head)return;let r=_l(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(A_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(xl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function O_(e){let t=_l();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)eh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function I_(e,t){let n=_l();n.styles.set(e,t);for(let r of n.documents.keys())eh(r,e,t)}typeof process>"u",I_("7f409b5974","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");var Re={notice:"_4fcc3ec10785101f__notice",icon:"_74ca1ccd439025f4__icon",description:"f19c24799aecdfc5__description",actions:"_100c5d3a700ec2ac__actions",title:"_50e4e4eddbe03cd8__title","action-button":"_7c7ec66a1dc6b297__action-button","action-link":"_4691919b558484f8__action-link","close-icon":"_90875e884ded854f__close-icon","is-info":"ce72fd4cad1504e2__is-info","is-warning":"a5920c712fea2eaa__is-warning","is-success":"_142aecffdc313859__is-success","is-error":"dc5849c75608480d__is-error"};var Nr=m(B(),1),L_={neutral:null,info:$c,warning:Fc,success:Wc,error:Uc},nh=(0,th.forwardRef)(function({intent:t="neutral",children:n,icon:r,render:o,politeness:i="polite",spokenMessage:s,...a},c){let l=r===null?null:r??L_[t],u={className:K(Re.notice,Re[`is-${t}`],bt["box-sizing"]),"data-wp-ui-notice-politeness":i,"data-wp-ui-notice-spoken-message":s,children:(0,Nr.jsxs)(Nr.Fragment,{children:[n,l&&(0,Nr.jsx)(It,{className:Re.icon,icon:l})]})};return Ne({defaultTagName:"div",render:o,ref:c,props:ve(u,a)})});var er=m(qn(),1),En=m(J(),1);var rn=m(B(),1),rh="[data-wp-ui-notice-list]",M_=`.${Re.notice}, .${Re.actions}, ${rh}`,Sl='[hidden], [aria-hidden="true"]',D_="address, article, aside, blockquote, br, caption, dd, details, div, dl, dt, fieldset, figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, hgroup, hr, legend, li, main, menu, nav, ol, p, pre, search, section, summary, table, td, th, tr, ul";function Rl(e){let t=e.ownerDocument.defaultView?.ShadowRoot;return e.assignedSlot??e.parentElement??(t&&e.parentNode instanceof t?e.parentNode.host:null)}function oh(e,t){for(let n=e;n;n=n.parentElement){if(n.matches(Sl))return!0;if(n===t)break}return!1}function F_(e){function t(r){return Array.from(e.querySelectorAll(`.${Re[r]}`)).filter(o=>o.closest(M_)===e&&!oh(o,e)).map(o=>{let i="",s=!1;function a(c){if(c.nodeType===Node.TEXT_NODE){let u=c.textContent??"";if(!u)return;s&&/\S$/.test(i)&&/^\S/.test(u)&&(i+=" "),s=!1,i+=u;return}if(c.nodeType!==Node.ELEMENT_NODE||c.matches(Sl))return;let l=c.matches(D_);s||=l,c.childNodes.forEach(a),s||=l}return o.childNodes.forEach(a),i.trim()}).filter(Boolean).join(" ")}let n=t("title");return[n,t("description")].filter(Boolean).join(new RegExp("\\p{Sentence_Terminal}$","u").test(n)?" ":". ")}var ih=(0,En.forwardRef)(function({children:t,liveRegionContainer:n,...r},o){let[i,s]=(0,En.useState)(new Map),a=(0,En.useRef)(void 0),c=(0,er.useEvent)((f,p)=>{if(!n)return oh(f,p)?"hidden":"visible";let h=f.dataset.wpUiNoticeSpokenMessage===void 0?Sl:"[hidden]";for(let b=f;b;b=Rl(b))if(b.matches(h))return b!==p&&p.contains(b)?"hidden":"list-hidden";return"visible"}),l=(0,er.useRefEffect)(f=>{let p=0,h=new Map,b=()=>{let x=new Map;for(let w of f.querySelectorAll(`.${Re.notice}`)){if(w.closest(rh)!==f)continue;let y=c(w,f);y!=="hidden"&&x.set(w,{id:h.get(w)?.id??p++,message:w.dataset.wpUiNoticeSpokenMessage??F_(w),politeness:w.dataset.wpUiNoticePoliteness,listHidden:y==="list-hidden"})}return x};h=b(),s(x=>x.size?new Map:x);let R=()=>{let x=b(),w=new Map;for(let[y,_]of x){let S=h.get(y);_.message&&!_.listHidden&&_.politeness!=="off"&&(_.message!==S?.message||_.politeness!==S?.politeness)&&w.set(y,_)}h=x,s(y=>{let _=new Map(y);for(let S of y.keys()){let E=x.get(S);(!E?.message||E.listHidden||E.politeness==="off")&&_.delete(S)}for(let[S,E]of w)_.set(S,E);return w.size||_.size!==y.size?_:y})};a.current=R;let v=new MutationObserver(R);return v.observe(f,{childList:!0,characterData:!0,subtree:!0,attributeFilter:["hidden","aria-hidden","data-wp-ui-notice-politeness","data-wp-ui-notice-spoken-message"]}),()=>{v.disconnect(),a.current=void 0}},[c]),u=(0,er.useRefEffect)(f=>{let p=new MutationObserver(()=>a.current?.());for(let h=Rl(f);h;h=Rl(h))p.observe(h,{attributeFilter:["hidden","aria-hidden"]});return()=>p.disconnect()},[]),d=(0,er.useMergeRefs)([o,l,n?u:null]),g=(0,rn.jsx)(nn,{"aria-live":n?"off":void 0,children:["polite","assertive"].map(f=>(0,rn.jsx)("div",{role:f==="polite"?"status":"alert","aria-atomic":!1,"aria-relevant":"additions text",children:Array.from(i.values(),p=>p.politeness===f?(0,rn.jsx)("div",{"aria-atomic":"true",children:p.message},p.id):null)},f))});return(0,rn.jsxs)(Ro,{ref:d,direction:"column",gap:"sm",...r,"data-wp-ui-notice-list":"",children:[(0,rn.jsx)(rn.Fragment,{children:t}),n?(0,En.createPortal)(g,n):g]})});var sh=m(J(),1);var ah=m(B(),1),ch=(0,sh.forwardRef)(function({className:t,...n},r){return(0,ah.jsx)(pt,{ref:r,variant:"heading-md",className:K(Re.title,t),...n})});var lh=m(J(),1);var uh=m(B(),1),dh=(0,lh.forwardRef)(function({className:t,...n},r){return(0,uh.jsx)(pt,{ref:r,variant:"body-md",className:K(Re.description,t),...n})});var ph=m(J(),1);var fh=(0,ph.forwardRef)(function({render:t,...n},r){return Ne({defaultTagName:"div",render:t,ref:r,props:ve({className:Re.actions},n)})});var mh=m(J(),1),gh=m(Rt(),1);var hh=m(B(),1),bh=(0,mh.forwardRef)(function({className:t,icon:n=jc,label:r=(0,gh.__)("Dismiss"),...o},i){return(0,hh.jsx)(gl,{...o,ref:i,className:K(Re["close-icon"],t),variant:"minimal",size:"small",tone:"neutral",icon:n,label:r})});var yh=m(J(),1);var vh=m(B(),1),wh=(0,yh.forwardRef)(function({className:t,loading:n,loadingAnnouncement:r,variant:o,...i},s){return(0,vh.jsx)(rt,{...i,...n!==void 0?{loading:n,loadingAnnouncement:r??""}:{},ref:s,size:"compact",tone:"neutral",variant:o,className:K(Re["action-button"],Re[`is-action-button-${o}`],t)})});var Ph=m(J(),1);var Rh=m(J(),1);var Cl="data-wp-hash";function El(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&j_(document)),e.__wpStyleRuntime}function V_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Cl}]`))if(n.getAttribute(Cl)===t)return!0;return!1}function xh(e,t,n){if(!e.head)return;let r=El(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(V_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Cl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function j_(e){let t=El();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)xh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function B_(e,t){let n=El();n.styles.set(e,t);for(let r of n.documents.keys())xh(r,e,t)}typeof process>"u",B_("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var _h={"button-link":"_536f317cc24e88ad__button-link"};var Sh=m(B(),1),Ch=(0,Rh.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,children:i,...s},a){return(0,Sh.jsx)(Zn,{ref:a,variant:"unstyled",className:K(_h["button-link"],n!=="unstyled"&&nt.button,nt[`is-${t}`],nt[`is-${n}`],nt[`is-${r}`],o),...s,children:i})});var Eh=m(J(),1);var Th=m(B(),1),Tl=(0,Eh.forwardRef)(function(t,n){return(0,Th.jsx)(bo,{ref:n,...t})});Tl.displayName="ButtonLink.Icon";var kh=Object.assign(Ch,{Icon:Tl});var Nh=m(B(),1),Ah=(0,Ph.forwardRef)(function({className:t,variant:n,...r},o){return(0,Nh.jsx)(kh,{...r,ref:o,size:"compact",tone:"neutral",variant:n,className:K(Re["action-button"],t)})});var Oh=m(J(),1);var kl=m(B(),1),Ih=(0,Oh.forwardRef)(function({className:t,render:n,...r},o){return(0,kl.jsx)(pt,{ref:o,className:K(Re["action-link"],t),...r,variant:"body-md",render:(0,kl.jsx)(Zn,{tone:"neutral",variant:"default",render:n})})});var nr={};Ue(nr,{List:()=>Fh,Panel:()=>zh,Root:()=>Wh,Tab:()=>Yh});var tr=m(J(),1);var Dh=m(qn(),1);var Pl="data-wp-hash";function Nl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&H_(document)),e.__wpStyleRuntime}function U_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Pl}]`))if(n.getAttribute(Pl)===t)return!0;return!1}function Lh(e,t,n){if(!e.head)return;let r=Nl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(U_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Pl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function H_(e){let t=Nl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Lh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function z_(e,t){let n=Nl();n.styles.set(e,t);for(let r of n.documents.keys())Lh(r,e,t)}typeof process>"u",z_("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var Lt={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"};var Ms=m(B(),1),Mh=1,Fh=(0,tr.forwardRef)(function({children:t,variant:n="default",className:r,activateOnFocus:o,...i},s){let[a,c]=(0,tr.useState)(null),[l,u]=(0,tr.useState)({first:!1,last:!1,isScrolling:!1});(0,tr.useEffect)(()=>{if(!a)return;let g=()=>{let{scrollWidth:v,clientWidth:x,scrollLeft:w}=a,y=Math.max(v-x,0),_=(a.dir||(typeof window<"u"?window.getComputedStyle(a).direction:"ltr"))==="rtl"&&w<0?-w:w,S={first:_>Mh,last:_<y-Mh,isScrolling:v>x};u(E=>E.first===S.first&&E.last===S.last&&E.isScrolling===S.isScrolling?E:S)},f=new ResizeObserver(g),p=()=>{f.disconnect(),f.observe(a),a.querySelectorAll('[role="tab"]').forEach(v=>f.observe(v))},h=new MutationObserver(p);h.observe(a,{childList:!0,subtree:!0});let b=!1,R=()=>{b||(requestAnimationFrame(()=>{g(),b=!1}),b=!0)};return a.addEventListener("scroll",R,{passive:!0}),p(),g(),()=>{a.removeEventListener("scroll",R),f.disconnect(),h.disconnect()}},[a]);let d=(0,Dh.useMergeRefs)([s,g=>c(g)]);return(0,Ms.jsxs)(Ot.List,{ref:d,activateOnFocus:o,"data-select-on-move":o?"true":"false",className:K(Lt.tablist,l.isScrolling&&Lt["is-scrolling"],l.first&&Lt["is-overflowing-first"],l.last&&Lt["is-overflowing-last"],Lt[`is-${n}-variant`],r),...i,tabIndex:i.tabIndex??(l.isScrolling?-1:void 0),children:[t,(0,Ms.jsx)(Ot.Indicator,{className:Lt.indicator})]})});var Uh=m(J(),1);var qe=m(J(),1);var Co=m(B(),1),Ds=!1,Al=Ds?(0,qe.createContext)(null):null;function $_(){let e=(0,qe.useContext)(Al);(0,qe.useEffect)(()=>{if(e)return e.registerTab()},[e])}function W_(){}var Vh=Ds?$_:W_;function K_(){let e=(0,qe.useContext)(Al);(0,qe.useEffect)(()=>{if(e)return e.registerPanel()},[e])}function Y_(){}var jh=Ds?K_:Y_;function q_({children:e}){let t=(0,qe.useRef)(0),n=(0,qe.useRef)(0),r=Ug(()=>{let a=t.current,c=n.current;if(a!==c)throw new Error(`Tabs: Tab/Panel count mismatch (${a} Tabs, ${c} Panels). Each Tab must be associated with exactly one Panel. Mismatched or missing associations can break screen reader navigation and violate WAI-ARIA Tabs pattern requirements.`)}),o=(0,qe.useCallback)(()=>(t.current+=1,r(),()=>{t.current-=1,r()}),[r]),i=(0,qe.useCallback)(()=>(n.current+=1,r(),()=>{n.current-=1,r()}),[r]),s=(0,qe.useMemo)(()=>({registerTab:o,registerPanel:i}),[o,i]);return(0,Co.jsx)(Al.Provider,{value:s,children:e})}function G_({children:e}){return(0,Co.jsx)(Co.Fragment,{children:e})}var Bh=Ds?q_:G_;var Hh=m(B(),1),zh=(0,Uh.forwardRef)(function({className:t,...n},r){return jh(),(0,Hh.jsx)(Ot.Panel,{ref:r,className:K(Le.div,Sn["outset-ring--focus-visible"],t),...n})});var $h=m(J(),1);var Fs=m(B(),1),Wh=(0,$h.forwardRef)(function({...t},n){return(0,Fs.jsx)(Ns,{children:(0,Fs.jsx)(Bh,{children:(0,Fs.jsx)(Ot.Root,{ref:n,...t})})})});var Kh=m(J(),1);var Ar=m(B(),1),Yh=(0,Kh.forwardRef)(function({className:t,children:n,...r},o){return Vh(),(0,Ar.jsx)(Ot.Tab,{ref:o,className:K(Lt.tab,t),...r,children:(0,Ar.jsxs)("span",{className:Lt["tab-children"],children:[n,(0,Ar.jsx)("svg",{"aria-hidden":"true",focusable:"false",width:"0",height:"0",className:Lt["focus-ring"],children:(0,Ar.jsx)("rect",{})})]})})});var Gh=m(J(),1);var Ol="data-wp-hash";function Il(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&J_(document)),e.__wpStyleRuntime}function X_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ol}]`))if(n.getAttribute(Ol)===t)return!0;return!1}function qh(e,t,n){if(!e.head)return;let r=Il(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(X_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ol,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function J_(e){let t=Il();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)qh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Z_(e,t){let n=Il();n.styles.set(e,t);for(let r of n.documents.keys())qh(r,e,t)}typeof process>"u",Z_("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');var Or={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"};var rr=m(B(),1),Ll=(0,Gh.forwardRef)(function({intent:t="none",className:n,children:r,infotip:o,render:i,...s},a){let c=(0,rr.jsxs)(pt,{ref:a,className:K(Or.badge,Or[`is-${t}-intent`],n),...s,render:o?(0,rr.jsx)(o.popover.Trigger,{className:K(Or["infotip-trigger"],Le.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,rr.jsx)("span",{className:Or.label,children:r}),o&&(0,rr.jsx)(It,{icon:Hc,size:16,"aria-hidden":"true",className:Or["infotip-icon"]})]});return o?(0,rr.jsxs)(o.popover.Root,{children:[c,o.popup]}):c});var ob=m(qn(),1),ib=m(J(),1);var Ml="data-wp-hash";function Dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eR(document)),e.__wpStyleRuntime}function Q_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ml}]`))if(n.getAttribute(Ml)===t)return!0;return!1}function Xh(e,t,n){if(!e.head)return;let r=Dl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Q_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ml,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function eR(e){let t=Dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Xh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tR(e,t){let n=Dl();n.styles.set(e,t);for(let r of n.documents.keys())Xh(r,e,t)}typeof process>"u",tR("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");var Fl={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"};var Eo=m(J(),1);var Vl="data-wp-hash";function jl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rR(document)),e.__wpStyleRuntime}function nR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Vl}]`))if(n.getAttribute(Vl)===t)return!0;return!1}function Jh(e,t,n){if(!e.head)return;let r=jl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(nR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Vl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function rR(e){let t=jl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Jh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function oR(e,t){let n=jl();n.styles.set(e,t);for(let r of n.documents.keys())Jh(r,e,t)}typeof process>"u",oR("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var Wt={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"};var To=m(B(),1),Zh=(0,Eo.forwardRef)(function({className:t,children:n,visuallyDisabled:r,size:o="default",isBorderless:i,prefix:s,suffix:a,...c},l){return(0,To.jsxs)("div",{ref:l,className:K(Le.div,bt["box-sizing"],Wt["input-layout"],Wt[`is-size-${o}`],r&&Wt["is-disabled"],i&&Wt["is-borderless"],t),...c,children:[Eo.Children.count(s)>0&&(0,To.jsx)("div",{className:Wt["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Eo.Children.count(a)>0&&(0,To.jsx)("div",{className:Wt["slot-wrapper"],"data-slot-type":"suffix",children:a})]})});var Qh=m(J(),1);var eb=m(B(),1),Bl=(0,Qh.forwardRef)(function({padding:t="default",className:n,...r},o){return(0,eb.jsx)("div",{ref:o,className:K(Wt["input-layout-slot"],Wt[`is-padding-${t}`],n),...r})});Bl.displayName="InputLayout.Slot";var tb=Object.assign(Zh,{Slot:Bl});var Ir=m(J(),1);function nb(e){return e==null?"":String(e)}function rb(e){let{type:t,value:n,defaultValue:r,"aria-valuetext":o,onValueChange:i}=e,s=t==="number"&&o===void 0,a=s&&n===void 0,c=(0,Ir.useRef)(null),[l,u]=(0,Ir.useState)(()=>nb(r));(0,Ir.useEffect)(()=>{let f=c.current;if(!a||!f)return;u(f.value);let p=b=>{b.target===f.form&&setTimeout(()=>u(f.value))},{ownerDocument:h}=f;return h.addEventListener("reset",p),()=>h.removeEventListener("reset",p)},[a]);let d=(f,p)=>{a&&u(f),i?.(f,p)},g=a?l:nb(n);return{ref:c,"aria-valuetext":s?g||void 0:o,onValueChange:d}}var Ul=m(B(),1),Lr=(0,ib.forwardRef)(function({className:t,size:n="default",prefix:r,suffix:o,style:i,"aria-valuetext":s,onValueChange:a,...c},l){let{ref:u,...d}=rb({type:c.type,value:c.value,defaultValue:c.defaultValue,"aria-valuetext":s,onValueChange:a}),g=(0,ob.useMergeRefs)([l,u]);return(0,Ul.jsx)(tb,{className:K(Fl.layout,Sn["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:c.disabled,prefix:r,suffix:o,children:(0,Ul.jsx)(mc,{ref:g,className:K(Le.input,Fl.input),...d,...c})})});var or={};Ue(or,{Control:()=>_b,Description:()=>hb,Details:()=>vb,Item:()=>ub,Label:()=>fb,Root:()=>ab,VisualLabel:()=>Kl});var sb=m(J(),1);var Hl=m(B(),1),iR=e=>(0,Hl.jsx)(Ro,{...e,direction:"column",gap:"sm"}),ab=(0,sb.forwardRef)(function({className:t,render:n=iR,...r},o){return(0,Hl.jsx)(Ye.Root,{ref:o,className:K(bt["box-sizing"],t),render:n,...r})});var cb=m(J(),1),lb=m(B(),1),ub=(0,cb.forwardRef)(function(t,n){return(0,lb.jsx)(Ye.Item,{ref:n,...t})});var pb=m(J(),1);var zl="data-wp-hash";function $l(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aR(document)),e.__wpStyleRuntime}function sR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${zl}]`))if(n.getAttribute(zl)===t)return!0;return!1}function db(e,t,n){if(!e.head)return;let r=$l(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(sR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(zl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function aR(e){let t=$l();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)db(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cR(e,t){let n=$l();n.styles.set(e,t);for(let r of n.documents.keys())db(r,e,t)}typeof process>"u",cR("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Kt={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"};var Wl=m(B(),1),fb=(0,pb.forwardRef)(function({className:t,hideFromVision:n,variant:r,...o},i){let s=(0,Wl.jsx)(Ye.Label,{ref:i,className:K(Kt.label,r&&Kt[`is-${r}`],t),...o});return n?(0,Wl.jsx)(nn,{render:s}):s});var mb=m(J(),1);var gb=m(B(),1),hb=(0,mb.forwardRef)(function({className:t,...n},r){return(0,gb.jsx)(Ye.Description,{ref:r,className:K(Le.p,Kt.description,t),...n})});var bb=m(J(),1),yb=m(Rt(),1);var Tn=m(B(),1),vb=(0,bb.forwardRef)(function({className:t,...n},r){return(0,Tn.jsxs)(Tn.Fragment,{children:[(0,Tn.jsx)(nn,{render:(0,Tn.jsx)(Ye.Description,{}),children:(0,yb.__)("More details follow the field.")}),(0,Tn.jsx)("div",{ref:r,className:K(Kt.description,t),...n})]})});var wb=m(J(),1),xb=m(B(),1),_b=(0,wb.forwardRef)(function(t,n){return(0,xb.jsx)(Ye.Control,{ref:n,...t})});var Rb=m(J(),1);var Kl=(0,Rb.forwardRef)(function({className:t,render:n,variant:r,...o},i){return Ne({defaultTagName:"span",render:n,ref:i,props:ve(o,{className:K(Kt.label,r&&Kt[`is-${r}`],t)})})});Kl.displayName="Field.VisualLabel";var Eb=m(J(),1);var Yl="data-wp-hash";function ql(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uR(document)),e.__wpStyleRuntime}function lR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Yl}]`))if(n.getAttribute(Yl)===t)return!0;return!1}function Sb(e,t,n){if(!e.head)return;let r=ql(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(lR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Yl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function uR(e){let t=ql();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Sb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dR(e,t){let n=ql();n.styles.set(e,t);for(let r of n.documents.keys())Sb(r,e,t)}typeof process>"u",dR("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");var Cb={root:"df5861c8fb684609__root"};var ir=m(B(),1),ko=(0,Eb.forwardRef)(function({className:t,label:n,description:r,details:o,hideLabelFromVision:i,...s},a){return(0,ir.jsxs)(or.Root,{className:K(Cb.root,t),children:[(0,ir.jsx)(or.Label,{hideFromVision:i,children:n}),(0,ir.jsx)(Lr,{ref:a,...s}),r&&(0,ir.jsx)(or.Description,{children:r}),o&&(0,ir.jsx)(or.Details,{children:o})]})});function Yt(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Po(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Pb(e){return Yt(e)&&"data"in e?e.data:e}var fR=new Map([["published","publish"],["scheduled","future"]]),F6=new Map([...fR].map(([e,t])=>[t,e]));var Ab=m(B(),1);var Mr=m(I(),1);var Nb=m(B(),1);var mR=m(I(),1);var H6=(0,Mr.createContext)(null);var gR={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Ve(e,t="default",n){return{...gR[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Jl=m(B(),1);var on=m(I(),1);var Ob=m(B(),1);var Ib=m(I(),1);var K6=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var n9=(0,on.createContext)(null);var Zl=m(B(),1);var Ao=m(I(),1);var Ql=m(B(),1);var Oo=m(I(),1);var P9=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var tu=m(B(),1);var Bs=m(I(),1);var eu=m(B(),1);var kR=m(I(),1);var Fb=m(B(),1);var ce=m(B(),1);var PR={search:"Search people",person:"Person",access:"Access",status:"Status",actions:"Actions",team:"Team member",direct:"Space member",invitation:"Invitation",appUser:"App user",active:"Active",pending:"Pending",suspended:"Suspended",deletionRequested:"Deletion requested",deleted:"Deleted",unknown:"Unavailable",empty:"No people yet.",noResults:"No matching people found.",loading:"Loading people\u2026",previous:"Previous",next:"Next",retry:"Try again"};function NR(e,t){return e.kind==="invitation"?t.invitation:e.kind==="app_user"?t.appUser:e.source==="team"?t.team:t.direct}var AR={active:"active",pending:"pending",suspended:"suspended",deletion_requested:"deletionRequested",deleted:"deleted",unknown:"unknown"},OR={active:"stable",pending:"informational",suspended:"high",deletion_requested:"medium",deleted:"draft",unknown:"none"};function Vb({people:e,search:t,onSearch:n,loading:r,saving:o=!1,hasNext:i,hasPrevious:s,onNext:a,onPrevious:c,filters:l,renderActions:u,error:d,onRetry:g,labels:f}){let p={...PR,...f};return(0,ce.jsxs)("div",{className:"sp-ui-root sp-ui-people",children:[(0,ce.jsxs)("div",{className:"sp-ui-toolbar",children:[(0,ce.jsx)(Lr,{type:"search",className:"sp-ui-search",value:t,placeholder:p.search,"aria-label":p.search,disabled:o,onValueChange:n}),l]}),d?(0,ce.jsxs)(Ls.Root,{role:"alert",intent:"error",className:"sp-ui-notice sp-ui-notice-error",children:[(0,ce.jsx)("span",{children:d}),g&&(0,ce.jsx)(rt,{...Ve("ghost","compact"),type:"button",disabled:r,onClick:g,children:p.retry})]}):r&&!e.length?(0,ce.jsxs)("div",{className:"sp-ui-loading",role:"status",children:[(0,ce.jsx)(Gn,{"aria-hidden":"true"}),p.loading]}):e.length?(0,ce.jsxs)("table",{className:"sp-ui-table","aria-busy":r,children:[(0,ce.jsx)("thead",{children:(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("th",{scope:"col",children:p.person}),(0,ce.jsx)("th",{scope:"col",children:p.access}),(0,ce.jsx)("th",{scope:"col",children:p.status}),u&&(0,ce.jsx)("th",{scope:"col",children:p.actions})]})}),(0,ce.jsx)("tbody",{children:e.map(h=>{let b=h.name||h.email||h.id;return(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("td",{children:(0,ce.jsxs)("div",{className:"sp-ui-person",children:[(0,ce.jsxs)("span",{className:"sp-ui-person-avatar","aria-hidden":"true",children:[Array.from(b)[0]?.toLocaleUpperCase(),h.avatarUrl?.startsWith("https://")&&(0,ce.jsx)("img",{src:h.avatarUrl,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:R=>{R.currentTarget.hidden=!0}},h.avatarUrl)]}),(0,ce.jsxs)("div",{children:[(0,ce.jsx)("strong",{children:b}),h.email&&h.email!==b&&(0,ce.jsx)("div",{className:"sp-ui-cell-muted",children:h.email})]})]})}),(0,ce.jsxs)("td",{children:[NR(h,p),h.role&&(0,ce.jsx)("div",{className:"sp-ui-cell-muted",children:h.role})]}),(0,ce.jsx)("td",{children:(0,ce.jsx)(Ll,{className:"sp-ui-badge",intent:OR[h.status],children:p[AR[h.status]]})}),u&&(0,ce.jsx)("td",{children:u(h)})]},`${h.kind}:${h.id}`)})})]}):(0,ce.jsx)(So.Root,{role:"status",className:"sp-ui-empty",children:(0,ce.jsx)(So.Description,{children:t.trim()?p.noResults:p.empty})}),(s||i)&&(0,ce.jsxs)("div",{className:"sp-ui-pagination",children:[(0,ce.jsx)(rt,{...Ve("secondary","compact"),type:"button",disabled:o||r||!s,onClick:c,children:p.previous}),(0,ce.jsx)(rt,{...Ve("secondary","compact"),type:"button",disabled:o||r||!i,onClick:a,children:p.next})]})]})}if(!document.head.querySelector("style[data-wp-hash='1e27179170']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1e27179170"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var ae=m(Rt());import{Page as $R}from"@spacepress-admin/admin-toolkit";var kn=m(J()),Bb=m(qn()),Je=m(Rt()),Dr=m(B());import{DataViews as IR,filterSortAndPaginate as LR}from"@spacepress-admin/dataviews";var MR=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});function DR(e){if(e==null||e==="")return"\u2014";let t=typeof e=="number"?e:Number(e),n=!Number.isNaN(t)&&t>1e9?new Date(t>1e12?t:t*1e3):new Date(String(e));return Number.isNaN(n.getTime())?String(e):MR.format(n)}function jb(e){if(typeof e=="string")try{e=JSON.parse(e)}catch{return String(e)}return Array.isArray(e)?e.filter(t=>typeof t=="string").join(", "):""}var FR={name:(0,Je.__)("Name","spacepress-admin"),id:(0,Je.__)("ID","spacepress-admin"),origins:(0,Je.__)("Allowed origins","spacepress-admin"),redirects:(0,Je.__)("Callback URLs","spacepress-admin"),enabled:(0,Je.__)("Status","spacepress-admin"),label:(0,Je.__)("Session","spacepress-admin"),wp_user_id:(0,Je.__)("User ID","spacepress-admin"),created_at:(0,Je.__)("Created","spacepress-admin"),expires_at:(0,Je.__)("Expires","spacepress-admin"),revoked_at:(0,Je.__)("Revoked","spacepress-admin"),type:(0,Je.__)("Event","spacepress-admin")},Us={organizations:["name","id","created_at"],applications:["name","id","origins","enabled","redirects"],sessions:["label","wp_user_id","created_at","expires_at","revoked_at"],"security-events":["type","wp_user_id","created_at"]};function nu(e,t){let n=e[t];switch(t){case"name":return String(e.name??e.display_name??e.id);case"origins":return jb(n)||String(e.origin??"");case"redirects":return jb(n);case"enabled":return Number(n)===1?(0,Je.__)("Enabled","spacepress-admin"):(0,Je.__)("Disabled","spacepress-admin");case"label":return String(n||String(e.id).slice(0,12));case"wp_user_id":return Number(n)?"#"+String(n):"";case"created_at":case"expires_at":case"revoked_at":return DR(n);default:return String(n??"")}}function Hs({section:e,rows:t,actions:n,loading:r}){let[o,i]=(0,kn.useState)(!1),s=(0,Bb.useResizeObserver)(x=>{let w=x[0]?.contentRect.width;w&&i(w<800)}),[a,...c]=Us[e],[l,u]=(0,kn.useState)({type:"table",page:1,perPage:20,fields:Us[e],layout:{styles:e==="applications"?{name:{width:"17%"},id:{width:"19%"},origins:{width:"20%"},enabled:{minWidth:"12ch"}}:{[a]:{width:"26%"}}}}),[d,g]=(0,kn.useState)({type:"list",page:1,perPage:20,titleField:a,fields:c}),f=o?d:l;function p(x){let{page:w,perPage:y,search:_,sort:S,filters:E}=x,O={page:w,perPage:y,search:_,sort:S,filters:E};x.type==="list"?(g(x),u(k=>({...k,...O}))):(u(x),g(k=>({...k,...O})))}let h=(0,kn.useMemo)(()=>Us[e].filter(x=>x.endsWith("_at")),[e]),b=(0,kn.useMemo)(()=>Us[e].map(x=>{let w=x==="id"&&e==="applications"?(0,Je.__)("Client ID","spacepress-admin"):FR[x],y=h.includes(x);return{id:x,label:w,enableGlobalSearch:!y,getValue:({item:_})=>y?Number(_[x]):nu(_,x),render:({item:_})=>(0,Dr.jsxs)("span",{className:"sp-identity-value",children:[o&&x!==a&&(0,Dr.jsxs)("span",{className:"sp-identity-muted",children:[w," "]}),nu(_,x)||"\u2014"]})}}),[e,h,o,a]),{data:R,paginationInfo:v}=(0,kn.useMemo)(()=>{let x=[...b];return f.search&&h.length&&x.push({id:"localized-dates",enableGlobalSearch:!0,getValue:({item:w})=>h.map(y=>nu(w,y))}),LR(t,f,x)},[t,f,b,h]);return(0,Dr.jsx)("div",{ref:s,className:"sp-identity-rows",children:(0,Dr.jsx)(IR,{data:R,fields:b,getItemId:x=>String(x.id),view:f,actions:n,onChangeView:p,isLoading:r,defaultLayouts:o?{list:{}}:{table:{}},paginationInfo:v})})}var Fr=m(I()),Jb=m(qn()),$s=m(ru()),Zb=m(ou()),Qb=m($b()),_e=m(Rt());var Io=m(Rt());function iu(e){return e==null?!1:typeof e=="number"?e<0:e.is_invite===!0||e.id<0}function zs(e){return e?.sp_account?.type==="member"}function Wb(e){return e?.managed_by?(0,Io.sprintf)((0,Io.__)("Manage in %s","spacepress-admin"),e.managed_by):(0,Io.__)("Manage with the host","spacepress-admin")}var qb=m(Ys()),VR=m(ru()),Gb=m(ou()),jR=m(J()),BR=m(Rt()),UR=m(Yb());import{errorMessage as TF}from"@spacepress-admin/admin-toolkit";function Xb(e,t){return(0,qb.default)({path:`/spacepress-admin/v1/users/${e}/${t}`,method:"POST"})}var su=m(B()),HR={search:(0,_e.__)("Search people","spacepress-admin"),person:(0,_e.__)("Person","spacepress-admin"),access:(0,_e.__)("Access","spacepress-admin"),status:(0,_e.__)("Status","spacepress-admin"),actions:(0,_e.__)("Actions","spacepress-admin"),team:(0,_e.__)("Team member","spacepress-admin"),direct:(0,_e.__)("Space member","spacepress-admin"),invitation:(0,_e.__)("Invitation","spacepress-admin"),appUser:(0,_e.__)("App user","spacepress-admin"),active:(0,_e.__)("Active","spacepress-admin"),pending:(0,_e.__)("Pending","spacepress-admin"),suspended:(0,_e.__)("Suspended","spacepress-admin"),deletionRequested:(0,_e.__)("Deletion requested","spacepress-admin"),deleted:(0,_e.__)("Deleted","spacepress-admin"),unknown:(0,_e.__)("Unavailable","spacepress-admin"),empty:(0,_e.__)("No people yet.","spacepress-admin"),noResults:(0,_e.__)("No matching people found.","spacepress-admin"),loading:(0,_e.__)("Loading people\u2026","spacepress-admin"),previous:(0,_e.__)("Previous","spacepress-admin"),next:(0,_e.__)("Next","spacepress-admin"),retry:(0,_e.__)("Try again","spacepress-admin")};function zR(e){let t=e.sp_account,n=zs(e),r=iu(e),o=t?.status,i=n?null:e.roles?.map(Po).join(", ")||null;return{id:String(e.id),kind:r?"invitation":n?"member":"app_user",name:(0,Qb.decodeEntities)(e.name||""),email:n||r||!(e.id>0)?null:e.sp_directory_email||null,role:t?.role??i,source:n||r?"direct":"app",status:r?"pending":o==="none"?"active":o??"unknown",avatarUrl:e.avatar_urls?.["48"]??null}}function ey(e){let[t,n]=(0,Fr.useState)(""),[r,o]=(0,Fr.useState)({search:"",page:1}),i=(0,Jb.useDebounce)(o,250),s=window.spAdmin?.canEditUsers===!0,{invalidateResolution:a,receiveEntityRecords:c}=(0,Zb.useDispatch)($s.store),l={...r,context:"view",per_page:20,orderby:"id",order:"desc",_fields:"id,name,avatar_urls,sp_account,is_invite"+(s?",sp_directory_email":"")},{records:u,totalPages:d,status:g,hasResolved:f}=(0,$s.useEntityRecords)("root","user",l,{enabled:e}),p=()=>{a("getEntityRecords",["root","user",l])},h=()=>{c("root","user",[],void 0,!0)},b=w=>{i.cancel(),o(y=>({...y,page:y.page+w}))},R=(0,Fr.useMemo)(()=>new Map(u?.map(w=>[String(w.id),w])),[u]),v=(0,Fr.useMemo)(()=>u?.map(zR)??[],[u]);return{view:{labels:HR,people:v,search:t,onSearch:w=>{n(w);let y=w.trim();y===r.search?i.cancel():i({search:y,page:1})},loading:!f||t.trim()!==r.search,hasNext:r.page<(d??0),hasPrevious:r.page>1,onPrevious:()=>b(-1),onNext:()=>b(1),error:g==="ERROR"?(0,_e.__)("Could not load people.","spacepress-admin"):void 0,onRetry:p},refresh:p,refreshUsers:h,users:R,refreshing:!f&&u!==null}}function ty({user:e,busy:t,run:n}){let r=e?.sp_account;if(!e||!(e.id>0)||!r||iu(e))return null;if(zs(e))return r.manage_url?(0,su.jsx)(Zn,{href:r.manage_url,openInNewTab:!0,children:Wb(r)}):null;let o=r.status==="suspended";return r.type!=="app"||r.can_manage!==!0||!o&&r.status!=="active"&&r.status!=="none"?null:(0,su.jsx)(rt,{type:"button",...Ve(o?"secondary":"danger","compact"),disabled:t,onClick:()=>void n(()=>Xb(e.id,o?"restore":"suspend"),o?(0,_e.__)("Account reactivated.","spacepress-admin"):(0,_e.__)("Suspended and signed out.","spacepress-admin")),children:o?(0,_e.__)("Reactivate","spacepress-admin"):(0,_e.__)("Suspend","spacepress-admin")})}if(!document.head.querySelector("style[data-wp-hash='73a2d3fca1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","73a2d3fca1"),e.appendChild(document.createTextNode(`.sp-identity {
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
`)),document.head.appendChild(e)}var ee=m(B()),au=[{key:"people",label:(0,ae.__)("People","spacepress-admin")},{key:"organizations",label:(0,ae.__)("Organizations","spacepress-admin")},{key:"applications",label:(0,ae.__)("Applications","spacepress-admin")},{key:"sessions",label:(0,ae.__)("Sessions","spacepress-admin")},{key:"authentication",label:(0,ae.__)("Authentication","spacepress-admin")},{key:"security-events",label:(0,ae.__)("Security Events","spacepress-admin")}];function ny(e){if(e&&typeof e=="object"){let t=e;if(t.error&&typeof t.error=="object"&&"message"in t.error)return String(t.error.message);if("message"in t)return String(t.message)}return(0,ae.__)("Unable to complete request.","spacepress-admin")}async function Lo(e,t="GET",n){let r=await(0,ry.default)({path:`/spacepress-identity/v1/admin/${e}`,method:t,data:n});return Pb(r)}function WR(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",t="";for(let n=0;n<24;n++)t+=e[Math.floor(Math.random()*e.length)];return t}function lu(){let[e,t]=(0,ot.useState)("people"),[n,r]=(0,ot.useState)(null),[o,i]=(0,ot.useState)("ready"),s=ey(e==="people"),a=e==="people"?s.view.loading:o==="loading",c=o==="saving",l=e==="people"?c||a||!!s.view.error:o!=="ready",[u,d]=(0,ot.useState)(""),[g,f]=(0,ot.useState)(""),[p,h]=(0,ot.useState)(0),[b,R]=(0,ot.useState)(""),[v,x]=(0,ot.useState)(""),[w,y]=(0,ot.useState)(""),_=(0,ot.useRef)(new Map);function S(){if(e==="people"){s.refresh(),i("ready");return}i("loading"),h(C=>C+1)}(0,ot.useEffect)(()=>{if(d(""),e==="people"){r(null);return}let C=!0;return r(L=>L?.tab===e?L:null),Lo(e).then(L=>{C&&(r({tab:e,value:L}),i("ready"))}).catch(L=>{C&&(d(ny(L)),i("failed"))}),()=>{C=!1}},[e,p]);let E=async(C,L)=>{if(!l){i("saving"),d(""),f("");try{await C(),f(L),e==="people"?(s.refreshUsers(),i("ready")):S()}catch(M){d(ny(M)),i("ready")}}},O=()=>{if(e==="people")return(0,ee.jsx)(Vb,{...s.view,saving:c,renderActions:N=>(0,ee.jsx)(ty,{user:s.users.get(N.id),busy:l,run:E})});if(a&&n?.tab!==e)return(0,ee.jsxs)("div",{className:"sp-identity-loading",children:[(0,ee.jsx)(Gn,{}),(0,ee.jsx)("span",{children:(0,ae.__)("Loading\u2026","spacepress-admin")})]});if(!n||n.tab!==e)return null;let C=n.value,L=Array.isArray(C)?C.filter(Yt):[];if(e==="organizations"||e==="security-events")return(0,ee.jsx)(Hs,{section:e,rows:L,loading:a});if(e==="applications"){let N={name:b.trim(),redirect_uri:v.trim(),origin:w.trim()},D=l||!N.name||!N.redirect_uri||!N.origin;return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("form",{className:"sp-identity-card",onSubmit:W=>{W.preventDefault(),!D&&E(async()=>{let $=JSON.stringify(N),Y=_.current.get($)??WR();_.current.set($,Y),await Lo("applications","POST",{...N,idempotency_key:Y}),_.current.clear(),R(""),x(""),y("")},(0,ae.__)("OAuth application registered.","spacepress-admin"))},children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Register OAuth Application","spacepress-admin")}),(0,ee.jsxs)("div",{className:"sp-identity-form-grid",children:[(0,ee.jsx)(ko,{className:"sp-ui-field",label:(0,ae.__)("Name","spacepress-admin"),disabled:c,value:b,onValueChange:R,placeholder:"My Client App"}),(0,ee.jsx)(ko,{className:"sp-ui-field",label:(0,ae.__)("Redirect URI","spacepress-admin"),disabled:c,value:v,onValueChange:x,placeholder:"https://app.example.com/callback"}),(0,ee.jsx)(ko,{className:"sp-ui-field",label:(0,ae.__)("Allowed Origin","spacepress-admin"),disabled:c,value:w,onValueChange:y,placeholder:"https://app.example.com"}),(0,ee.jsx)(rt,{type:"submit",...Ve("primary"),disabled:D,children:(0,ae.__)("Add Application","spacepress-admin")})]})]}),(0,ee.jsx)(Hs,{section:e,rows:L,loading:a,actions:[{id:"status",label:W=>Number(W[0]?.enabled)===1?(0,ae.__)("Disable application","spacepress-admin"):(0,ae.__)("Enable application","spacepress-admin"),isEligible:()=>!l,callback:([W])=>{let $=Number(W.enabled)!==1;E(()=>Lo("applications/status","POST",{id:String(W.id),enabled:$}),$?(0,ae.__)("Application enabled.","spacepress-admin"):(0,ae.__)("Application disabled.","spacepress-admin"))}}]})]})}if(e==="sessions")return(0,ee.jsx)(Hs,{section:e,rows:L,loading:a,actions:[{id:"revoke",label:(0,ae.__)("Revoke session","spacepress-admin"),isEligible:N=>!l&&!N.revoked_at,callback:([N])=>{E(()=>Lo("sessions/revoke","POST",{user_id:String(N.wp_user_id),id:String(N.id)}),(0,ae.__)("Session revoked.","spacepress-admin"))}}]});let M=Yt(C)?C:{},U=Array.isArray(M.providers)?M.providers.map(String):[],T=M.callbacks&&typeof M.callbacks=="object"?M.callbacks:{},A=M.keys&&typeof M.keys=="object"?M.keys:{},q=Array.isArray(A.keys)?A.keys:[];return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("div",{className:"sp-identity-card",children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Sign-in Providers","spacepress-admin")}),U.length===0?(0,ee.jsx)("p",{className:"sp-identity-muted",children:(0,ae.__)("Email & password sign-in active. No external OAuth providers configured.","spacepress-admin")}):(0,ee.jsxs)("table",{className:"sp-identity-table",children:[(0,ee.jsx)("thead",{children:(0,ee.jsxs)("tr",{children:[(0,ee.jsx)("th",{children:(0,ae.__)("Provider","spacepress-admin")}),(0,ee.jsx)("th",{children:(0,ae.__)("Redirect URI","spacepress-admin")})]})}),(0,ee.jsx)("tbody",{children:U.map(N=>(0,ee.jsxs)("tr",{children:[(0,ee.jsx)("td",{children:(0,ee.jsx)("span",{className:"sp-identity-badge is-success",children:N})}),(0,ee.jsx)("td",{className:"sp-identity-code",children:String(T[N]??"\u2014")})]},N))})]}),(0,ee.jsx)("p",{className:"sp-identity-muted",children:(0,ae.__)("Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.","spacepress-admin")})]}),(0,ee.jsxs)("div",{className:"sp-identity-card",children:[(0,ee.jsxs)("div",{className:"sp-identity-toolbar",children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Signing Keys (JWKS)","spacepress-admin")}),(0,ee.jsx)(rt,{...Ve("secondary"),disabled:l,loading:c,loadingAnnouncement:(0,ae.__)("Rotating keys\u2026","spacepress-admin"),onClick:()=>void E(()=>Lo("keys/rotate","POST"),(0,ae.__)("Signing keys rotated.","spacepress-admin")),children:(0,ae.__)("Rotate Keys","spacepress-admin")})]}),(0,ee.jsxs)("p",{className:"sp-identity-muted",children:[q.length," ",(0,ae.__)("active signing key(s).","spacepress-admin")]}),q.map((N,D)=>(0,ee.jsxs)("div",{className:"sp-identity-code",children:["kid: ",String(N.kid??"\u2014")," (",String(N.alg??N.kty??""),")"]},String(N.kid??D)))]})]})},k=(0,ee.jsx)(nr.List,{className:"sp-identity-tabs","aria-label":(0,ae.__)("Identity & Auth","spacepress-admin"),children:au.map(C=>(0,ee.jsx)(nr.Tab,{value:C.key,className:"sp-ui-tab",disabled:c&&C.key!==e,children:C.label},C.key))});return(0,ee.jsx)(nr.Root,{className:"sp-identity",value:e,onValueChange:C=>{let L=au.find(M=>M.key===C);L&&L.key!==e&&!c&&(f(""),i(L.key==="people"?"ready":"loading"),t(L.key))},children:(0,ee.jsx)($R,{title:(0,ae.__)("Identity & Auth","spacepress-admin"),subTitle:(0,ae.__)("Accounts, organizations, OAuth applications, sessions, and security logs.","spacepress-admin"),tabs:k,actions:(0,ee.jsx)(rt,{...Ve("secondary","compact"),disabled:a||c,loading:e==="people"?s.refreshing:a&&n?.tab===e,loadingAnnouncement:(0,ae.__)("Refreshing\u2026","spacepress-admin"),onClick:S,children:(0,ae.__)("Refresh","spacepress-admin")}),children:au.map(C=>(0,ee.jsx)(nr.Panel,{value:C.key,children:e===C.key&&(0,ee.jsxs)("div",{className:"sp-identity-body",children:[u&&(0,ee.jsxs)(cu.Notice,{status:"error",isDismissible:o!=="failed",onRemove:()=>d(""),children:[u,o==="failed"&&n?.tab===e&&(0,ee.jsx)("p",{children:(0,ae.__)("Showing previous data. Select Refresh to try again.","spacepress-admin")})]}),g&&(0,ee.jsx)(cu.Notice,{status:"success",isDismissible:!0,onRemove:()=>f(""),children:g}),O()]})},C.key))})})}var $F=lu,WF=void 0,KF="/identity";export{WF as inspector,KF as path,$F as stage};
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
