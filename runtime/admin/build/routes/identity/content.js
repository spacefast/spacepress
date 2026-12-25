import '__i18n__';
var fy=Object.create;var Gs=Object.defineProperty;var my=Object.getOwnPropertyDescriptor;var gy=Object.getOwnPropertyNames;var hy=Object.getPrototypeOf,by=Object.prototype.hasOwnProperty;var Le=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ue=(e,t)=>{for(var n in t)Gs(e,n,{get:t[n],enumerable:!0})},yy=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of gy(t))!by.call(e,o)&&o!==n&&Gs(e,o,{get:()=>t[o],enumerable:!(r=my(t,o))||r.enumerable});return e};var f=(e,t,n)=>(n=e!=null?fy(hy(e)):{},yy(t||!e||!e.__esModule?Gs(n,"default",{value:e,enumerable:!0}):n,e));var I=Le((t0,bu)=>{"use strict";bu.exports=window.React});var Xs=Le((n0,yu)=>{"use strict";yu.exports=window.wp.apiFetch});var xu=Le((r0,vu)=>{"use strict";vu.exports=window.wp.components});var B=Le((T0,Fu)=>{"use strict";Fu.exports=window.ReactJSXRuntime});var un=Le((I0,ju)=>{"use strict";ju.exports=window.ReactDOM});var J=Le((aS,zu)=>{"use strict";zu.exports=window.wp.element});var qd=Le(Kd=>{"use strict";var wr=I();function Sx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Cx=typeof Object.is=="function"?Object.is:Sx,Ex=wr.useState,Tx=wr.useEffect,kx=wr.useLayoutEffect,Nx=wr.useDebugValue;function Px(e,t){var n=t(),r=Ex({inst:{value:n,getSnapshot:t}}),o=r[0].inst,i=r[1];return kx(function(){o.value=n,o.getSnapshot=t,Da(o)&&i({inst:o})},[e,n,t]),Tx(function(){return Da(o)&&i({inst:o}),e(function(){Da(o)&&i({inst:o})})},[e]),Nx(n),n}function Da(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Cx(e,n)}catch{return!0}}function Ax(e,t){return t()}var Ox=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Ax:Px;Kd.useSyncExternalStore=wr.useSyncExternalStore!==void 0?wr.useSyncExternalStore:Ox});var co=Le((BE,Yd)=>{"use strict";Yd.exports=qd()});var Xd=Le(Gd=>{"use strict";var wi=I(),Ix=co();function Lx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mx=typeof Object.is=="function"?Object.is:Lx,Dx=Ix.useSyncExternalStore,Fx=wi.useRef,Vx=wi.useEffect,jx=wi.useMemo,Bx=wi.useDebugValue;Gd.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var i=Fx(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=jx(function(){function c(m){if(!l){if(l=!0,u=m,m=r(m),o!==void 0&&s.hasValue){var p=s.value;if(o(p,m))return d=p}return d=m}if(p=d,Mx(u,m))return p;var h=r(m);return o!==void 0&&o(p,h)?(u=m,p):(u=m,d=h)}var l=!1,u,d,g=n===void 0?null:n;return[function(){return c(t())},g===null?void 0:function(){return c(g())}]},[t,n,r,o]);var a=Dx(e,i[0],i[1]);return Vx(function(){s.hasValue=!0,s.value=a},[a]),Bx(a),a}});var Zd=Le(($E,Jd)=>{"use strict";Jd.exports=Xd()});var qn=Le((LL,Zm)=>{"use strict";Zm.exports=window.wp.compose});var Rt=Le((ML,Qm)=>{"use strict";Qm.exports=window.wp.i18n});var Sn=Le((QL,sg)=>{"use strict";sg.exports=window.wp.primitives});var au=Le((Z9,Yb)=>{"use strict";Yb.exports=window.wp.coreData});var cu=Le((Q9,Gb)=>{"use strict";Gb.exports=window.wp.data});var Jb=Le((e7,Xb)=>{"use strict";Xb.exports=window.wp.htmlEntities});var ey=Le((n7,Qb)=>{"use strict";Qb.exports=window.wp.notices});var ot=f(I()),uy=f(Xs()),pu=f(xu());var ln=f(I(),1);var _u=f(I(),1),wu={};function ye(e,t){let n=_u.useRef(wu);return n.current===wu&&(n.current=e(t)),n}function Pn(e,t,n,r){let o=ye(Su).current;return vy(o,e,t,n,r)&&Cu(o,[e,t,n,r]),o.callback}function Ru(e){let t=ye(Su).current;return xy(t,e)&&Cu(t,e),t.callback}function Su(){return{callback:null,cleanup:null,refs:[]}}function vy(e,t,n,r,o){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==r||e.refs[3]!==o}function xy(e,t){return e.refs.length!==t.length||e.refs.some((n,r)=>n!==t[r])}function Cu(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let r=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(r[o]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=r[o];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Tu=f(I(),1);var Eu=f(I(),1),wy=parseInt(Eu.version,10);function cn(e){return wy>=e}function Js(e){if(!Tu.isValidElement(e))return null;let t=e,n=t.props;return(cn(19)?n?.ref:t.ref)??null}function zr(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function ue(){}var Yt=Object.freeze([]),ge=Object.freeze({});function ku(e,t){let n={};for(let r in e){let o=e[r];if(t?.hasOwnProperty(r)){let i=t[r](o);i!=null&&Object.assign(n,i);continue}o===!0?n[`data-${r.toLowerCase()}`]="":o&&(n[`data-${r.toLowerCase()}`]=o.toString())}return n}function Nu(e,t){return typeof e=="function"?e(t):e}function Pu(e,t){return typeof e=="function"?e(t):e}var Au={};function ve(e,t,n,r,o){if(!n&&!r&&!o&&!e)return Go(t);let i=Go(e);return t&&(i=Wr(i,t)),n&&(i=Wr(i,n)),r&&(i=Wr(i,r)),o&&(i=Wr(i,o)),i}function Ou(e){if(e.length===0)return Au;if(e.length===1)return Go(e[0]);let t=Go(e[0]);for(let n=1;n<e.length;n+=1)t=Wr(t,e[n]);return t}function Go(e){return Lu(e)?{...e(Au)}:_y(e)}function Wr(e,t){return Lu(t)?t(e):Ry(e,t)}function _y(e){let t={...e};for(let n in t){let r=t[n];Iu(n,r)&&(t[n]=Mu(r))}return t}function Ry(e,t){if(!t)return e;for(let n in t){let r=t[n];switch(n){case"style":{e[n]=zr(e.style,r);break}case"className":{e[n]=Zs(e.className,r);break}default:Iu(n,r)?e[n]=Sy(e[n],r):e[n]=r}}return e}function Iu(e,t){let n=e.charCodeAt(0),r=e.charCodeAt(1),o=e.charCodeAt(2);return n===111&&r===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function Lu(e){return typeof e=="function"}function Sy(e,t){return t?e?(...n)=>{let r=n[0];if(Du(r)){let i=r;Kr(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let o=t(...n);return e?.(...n),o}:Mu(t):e}function Mu(e){return e&&((...t)=>{let n=t[0];return Du(n)&&Kr(n),e(...t)})}function Kr(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Zs(e,t){return t?e?t+" "+e:t:e}function Du(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var Qs=f(I(),1);function se(e,t,n={}){let r=t.render;n.enabled!==!1&&(r=ky(r));let o=Cy(t,n,r);if(n.enabled===!1)return null;let i=n.state??ge;return Ny(e,r,o,i)}function Cy(e,t,n){let{className:r,style:o}=e,{state:i=ge,ref:s,props:a,stateAttributesMapping:c,enabled:l=!0}=t,u=l?Nu(r,i):void 0,d=l?Pu(o,i):void 0,g=l?ku(i,c):ge,m=l&&a?Ey(a):void 0,p=l?zr(g,m)??{}:ge;return typeof document<"u"&&(l?Array.isArray(s)?p.ref=Ru([p.ref,Js(n),...s]):p.ref=Pn(p.ref,Js(n),s):Pn(null,null)),l?(u!==void 0&&(p.className=Zs(p.className,u)),d!==void 0&&(p.style=zr(p.style,d)),p):ge}function Ey(e){return Array.isArray(e)?Ou(e):ve(void 0,e)}var Ty=Symbol.for("react.lazy");function ky(e){if(e?.$$typeof!==Ty)return e;let t=ln.Children.toArray(e)[0];return ln.isValidElement(t)?t:e}function Ny(e,t,n,r){if(t){if(typeof t=="function")return t(n,r);let o=ve(n,t.props);return o.ref=n.ref,ln.cloneElement(t,o)}return Py(e,n)}function Py(e,t){return e==="button"?(0,Qs.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Qs.createElement)("img",{alt:"",...t,key:t.key}):ln.createElement(e,t)}function Ay(e,t){return function(r,...o){let i=new URL(e);return i.searchParams.set("code",r.toString()),o.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${r}; visit ${i} for the full message.`}}var Oy=Ay("https://base-ui.com/production-error","Base UI"),ke=Oy;var Iy=f(I(),1),qr={...Iy};var ea=qr.useInsertionEffect,Ly=ea&&ea!==qr.useLayoutEffect?ea:e=>e();function F(e){let t=ye(My).current;return t.next=e,Ly(t.effect),t.trampoline}function My(){let e={next:void 0,callback:Dy,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Dy(){}var Vu=f(I(),1),Fy=()=>{},j=typeof document<"u"?Vu.useLayoutEffect:Fy;var $u=f(I(),1);var oa=f(un(),1);var Bu=f(I(),1);function ur(e){Bu.useEffect(e,Yt)}var Xo=null,V0=globalThis.requestAnimationFrame,ta=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,r=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,r>0)for(let o=0;o<n.length;o+=1)n[o]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Jo=new ta;var Ft=class e{static create(){return new e}static request(t){return Jo.request(t)}static cancel(t){return Jo.cancel(t)}currentId=Xo;request(t){this.cancel(),this.currentId=Jo.request(()=>{this.currentId=Xo,t()})}cancel=()=>{this.currentId!==Xo&&(Jo.cancel(this.currentId),this.currentId=Xo)};disposeEffect=()=>this.cancel};function dr(){let e=ye(Ft.create).current;return ur(e.disposeEffect),e}function Uu(e){return e==null?e:"current"in e?e.current:e}function na(e,t){return e.getAnimations(t).filter(n=>{let r=n.effect?.getTiming();return r?.duration!==1/0&&r?.iterations!==1/0})}var pr={};Ue(pr,{endingStyle:()=>ra,startingStyle:()=>Yr});var Yr="data-starting-style",ra="data-ending-style";var Zo=null;function Vy(e){if(!Zo){let t=[];Zo=t,queueMicrotask(()=>{Zo=null,oa.flushSync(()=>{for(let n of t)n()})})}Zo.push(e)}function fr(e,t=!1,n=!1){let r=dr();return F((o,i=null)=>{r.cancel();let s=Uu(e);if(s==null)return;let a=s,c=()=>{if(!n){oa.flushSync(o);return}Vy(()=>{i?.aborted||o()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function l(){Promise.all(na(a).map(u=>u.finished.then(ue))).then(()=>{i?.aborted||c()},()=>{if(i?.aborted)return;if(na(a).some(d=>d.pending||d.playState!=="finished")){l();return}c()})}if(t){let u=Yr;if(!a.hasAttribute(u)){r.request(l);return}let d=new MutationObserver(()=>{a.hasAttribute(u)||(d.disconnect(),l())});d.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>d.disconnect(),{once:!0});return}r.request(l)})}function dn(e){let{enabled:t=!0,open:n,ref:r,batch:o=!1,onComplete:i}=e,s=F(i),a=fr(r,n,o);$u.useEffect(()=>{if(!t)return;let c=new AbortController;return a(s,c.signal),()=>{c.abort()}},[t,n,s,a])}var jy={[Yr]:""},By={[ra]:""},mr={transitionStatus(e){return e==="starting"?jy:e==="ending"?By:null}};var ia=f(I(),1);function pn(e,t=!1,n=!1,r=!1){let[o,i]=ia.useState(e&&t?"idle":void 0),[s,a]=ia.useState(e&&!r);return e&&!s&&(a(!0),i("starting")),!e&&s&&o!=="ending"&&!n&&i("ending"),!e&&!s&&o==="ending"&&i(void 0),j(()=>{if(!e&&s&&o!=="ending"&&n){let c=Ft.request(()=>{i("ending")});return()=>{Ft.cancel(c)}}},[e,s,o,n]),j(()=>{if(!e||t||o===void 0)return;let c=Ft.request(()=>{i(void 0)});return()=>{Ft.cancel(c)}},[t,e,o]),j(()=>{if(!e||!t)return;e&&s&&o!=="idle"&&i("starting");let c=Ft.request(()=>{i("idle")});return()=>{Ft.cancel(c)}},[t,e,s,o]),{mounted:s,setMounted:a,transitionStatus:o}}var Gr=0,ht=class e{static create(){return new e}currentId=Gr;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Gr,n()},t)}isStarted(){return this.currentId!==Gr}clear=()=>{this.currentId!==Gr&&(clearTimeout(this.currentId),this.currentId=Gr)};disposeEffect=()=>this.clear};function $e(){let e=ye(ht.create).current;return ur(e.disposeEffect),e}function Hu(e){var t,n,r="";if(typeof e=="string"||typeof e=="number")r+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(n=Hu(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}function Uy(){for(var e,t,n=0,r="",o=arguments.length;n<o;n++)(e=arguments[n])&&(t=Hu(e))&&(r&&(r+=" "),r+=t);return r}var K=Uy;var sa="data-wp-hash";function aa(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hy(document)),e.__wpStyleRuntime}function $y(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sa}]`))if(n.getAttribute(sa)===t)return!0;return!1}function Wu(e,t,n){if(!e.head)return;let r=aa(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if($y(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(sa,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Hy(e){let t=aa();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Wu(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zy(e,t){let n=aa();n.styles.set(e,t);for(let r of n.documents.keys())Wu(r,e,t)}typeof process>"u",zy("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var bt={"box-sizing":"ccc29f9575c4c758__box-sizing"};var ca="data-wp-hash";function la(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ky(document)),e.__wpStyleRuntime}function Wy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ca}]`))if(n.getAttribute(ca)===t)return!0;return!1}function Ku(e,t,n){if(!e.head)return;let r=la(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Wy(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(ca,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Ky(e){let t=la();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ku(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qy(e,t){let n=la();n.styles.set(e,t);for(let r of n.documents.keys())Ku(r,e,t)}typeof process>"u",qy("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Me={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var An=f(I(),1);function qu({controlled:e,default:t,name:n,state:r="value"}){let{current:o}=An.useRef(e!==void 0),[i,s]=An.useState(()=>t),a=o&&e!==void 0?e:i,c=An.useCallback(l=>{o||s(l)},[]);return[a,c]}var Gt=f(I(),1);var Qo=f(I(),1),ua=Qo.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}});function Yu(){return Qo.useContext(ua)}var Gu=f(B(),1);function ei(e){let{children:t,elementsRef:n,labelsRef:r,onMapChange:o}=e,i=F(o),[,s]=Gt.useState(0),a=ye(Gy).current,c=ye(Yy).current,l=Gt.useRef(0),u=Gt.useRef(!0),d=Gt.useRef(null),g=Gt.useRef(null),m=F(()=>{u.current||(u.current=!0,s(y=>y+1))}),p=F((y,_)=>{c.set(y,_),m()}),h=F(y=>{c.delete(y),m()}),b=F(y=>{let _=new Map;return n.current.length=0,r&&(r.current.length=0),y.forEach(S=>{_.set(S.element,{...S.registration.metadata??{},index:S.index}),n.current[S.index]=S.element,r&&(r.current[S.index]=S.registration.label!==void 0?S.registration.label:S.registration.textRef?.current?.textContent??S.element.textContent)}),l.current=n.current.length,_});function R(y){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||y.length<2)return;let _=new MutationObserver(E=>{if(!Zy(E))return;let O=null;for(let k of y)if(k.isConnected){if(O&&Xu(O,k)>0){_.disconnect(),m();return}O=k}});g.current=_;let S=new Set;for(let E=1;E<y.length;E+=1){let O=Jy(y[E-1],y[E]);O&&S.add(O)}S.forEach(E=>_.observe(E,{childList:!0}))}let v=F(()=>{let[y,_]=Xy(c),S=b(y),E=d.current,O=!E||E.length!==y.length||y.some((k,C)=>{let L=E[C];return k.index!==L.index||k.element!==L.element||k.registration.index!==L.registration.index||k.registration.metadata!==L.registration.metadata});R(_),d.current=y,u.current=!1,O&&(a.forEach(k=>k(S)),i(S))});j(()=>(!u.current&&d.current&&b(d.current),()=>{n.current=[],r&&(r.current=[])}),[n,r,b]),j(()=>{u.current&&v()}),j(()=>()=>{g.current?.disconnect(),u.current=!0},[]);let w=F(y=>(a.add(y),()=>{a.delete(y)})),x=Gt.useMemo(()=>({register:p,unregister:h,subscribeMapChange:w,nextIndexRef:l}),[p,h,w,l]);return(0,Gu.jsx)(ua.Provider,{value:x,children:t})}function Yy(){return new Map}function Gy(){return new Set}function Xy(e){let t=new Set,n=[],r=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,c={index:a??-1,element:s,registration:i};a===null?r.push(c):a>=0&&(t.add(a),n.push(c))});let o=0;return r.sort((i,s)=>Xu(i.element,s.element)),r.forEach(i=>{for(;t.has(o);)o+=1;i.index=o,n.push(i),o+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,r.map(i=>i.element)]}function Jy(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function Zy(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function Xu(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var ni=f(I(),1);var ti=f(I(),1);function gr(){let[,e]=ti.useState({});return ti.useCallback(()=>{e({})},[])}var Ju=0;function Qy(e,t="mui"){let n=ni.useRef(void 0),r=gr(),o=e??n.current;return ni.useEffect(()=>{n.current==null&&(Ju+=1,n.current=`${t}-${Ju}`,e==null&&r())},[e,t,r]),o}var Zu=qr.useId;function hr(e,t){if(Zu!==void 0){let n=Zu();return e??(t?`${t}-${n}`:n)}return Qy(e,t)}function He(e){return hr(e,"base-ui")}function ie(e,t,n,r){let o=!1,i=!1,s=r??ge;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:n,...s}}var Z={};Ue(Z,{cancelOpen:()=>kv,chipRemovePress:()=>lv,clearPress:()=>cv,closePress:()=>sv,closeWatcher:()=>xv,decrementPress:()=>pv,disabled:()=>Pv,drag:()=>Sv,escapeKey:()=>vv,focusOut:()=>yv,imperativeAction:()=>Iv,incrementPress:()=>dv,initial:()=>Ov,inputBlur:()=>gv,inputChange:()=>fv,inputClear:()=>mv,inputPaste:()=>hv,inputPress:()=>bv,itemPress:()=>iv,keyboard:()=>_v,linkPress:()=>av,listNavigation:()=>wv,missing:()=>Av,none:()=>ev,outsidePress:()=>ov,pointer:()=>Rv,popupClose:()=>Tv,scrub:()=>Ev,siblingOpen:()=>Nv,swipe:()=>Lv,trackPress:()=>uv,triggerFocus:()=>rv,triggerHover:()=>nv,triggerPress:()=>tv,wheel:()=>Cv,windowResize:()=>Mv});var ev="none",tv="trigger-press",nv="trigger-hover",rv="trigger-focus",ov="outside-press",iv="item-press",sv="close-press",av="link-press",cv="clear-press",lv="chip-remove-press",uv="track-press",dv="increment-press",pv="decrement-press",fv="input-change",mv="input-clear",gv="input-blur",hv="input-paste",bv="input-press",yv="focus-out",vv="escape-key",xv="close-watcher",wv="list-navigation",_v="keyboard",Rv="pointer",Sv="drag",Cv="wheel",Ev="scrub",Tv="popup-close",kv="cancel-open",Nv="sibling-open",Pv="disabled",Av="missing",Ov="initial",Iv="imperative-action",Lv="swipe",Mv="window-resize";var On=f(I(),1);function ri(e={}){let{guess:t,label:n,metadata:r,textRef:o,index:i}=e,{register:s,unregister:a,subscribeMapChange:c,nextIndexRef:l}=Yu(),u=On.useRef(-1),[d,g]=On.useState(i==null&&t?()=>{if(u.current===-1){let b=l.current;l.current+=1,u.current=b}return u.current}:-1),m=i??d,p=On.useRef(null),h=On.useCallback(b=>{let R=p.current;R&&a(R),p.current=b,b&&s(b,{metadata:r??null,index:i??null,label:n,textRef:o})},[i,s,a,r,n,o]);return j(()=>{if(i==null)return c(b=>{let R=p.current?b.get(p.current)?.index:null;R!=null&&g(R)})},[i,c]),{ref:h,index:m}}var yr=f(I(),1);function oi(){return typeof window<"u"}function Ln(e){return ii(e)?(e.nodeName||"").toLowerCase():"#document"}function he(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Vt(e){var t;return(t=(ii(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ii(e){return oi()?e instanceof Node||e instanceof he(e).Node:!1}function re(e){return oi()?e instanceof Element||e instanceof he(e).Element:!1}function we(e){return oi()?e instanceof HTMLElement||e instanceof he(e).HTMLElement:!1}function Xt(e){return!oi()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof he(e).ShadowRoot}function Xr(e){let{overflow:t,overflowX:n,overflowY:r,display:o}=De(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&o!=="inline"&&o!=="contents"}function Qu(e){return/^(table|td|th)$/.test(Ln(e))}function Jr(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Dv=/transform|translate|scale|rotate|perspective|filter/,Fv=/paint|layout|strict|content/,In=e=>!!e&&e!=="none",da;function si(e){let t=re(e)?De(e):e;return In(t.transform)||In(t.translate)||In(t.scale)||In(t.rotate)||In(t.perspective)||!ai()&&(In(t.backdropFilter)||In(t.filter))||Dv.test(t.willChange||"")||Fv.test(t.contain||"")}function ed(e){let t=lt(e);for(;we(t)&&!yt(t);){if(si(t))return t;if(Jr(t))return null;t=lt(t)}return null}function ai(){return da==null&&(da=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),da}function yt(e){return/^(html|body|#document)$/.test(Ln(e))}function De(e){return he(e).getComputedStyle(e)}function Zr(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function lt(e){if(Ln(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Xt(e)&&e.host||Vt(e);return Xt(t)?t.host:t}function td(e){let t=lt(e);return yt(t)?(e.ownerDocument||e).body:we(t)&&Xr(t)?t:td(t)}function fn(e,t,n){var r;t===void 0&&(t=[]),n===void 0&&(n=!0);let o=td(e),i=o===((r=e.ownerDocument)==null?void 0:r.body),s=he(o);if(i){let a=ci(s);return t.concat(s,s.visualViewport||[],Xr(o)?o:[],a&&n?fn(a):[])}else return t.concat(o,fn(o,[],n))}function ci(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var li=f(I(),1),pa=li.createContext(void 0);function br(e=!1){let t=li.useContext(pa);if(t===void 0&&!e)throw new Error(ke(16));return t}var nd=f(I(),1);function rd(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:o=0,isNativeButton:i}=e,s=r&&t!==!1,a=r&&t===!1;return{props:nd.useMemo(()=>{let l={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return r||(l.tabIndex=o,!i&&n&&(l.tabIndex=t?o:-1)),(i&&(t||s)||!i&&n)&&(l["aria-disabled"]=n),i&&(!t||a)&&(l.disabled=n),l},[r,n,t,s,a,i,o])}}function Ce(e){return e?.ownerDocument||document}function ui(e,t,{detail:n=0,pointerType:r=""}={}){e.dispatchEvent(new(he(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:r,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function Qr(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:r=0,native:o=!0,composite:i}=e,s=yr.useRef(null),a=br(!0),c=i??a!==void 0,{props:l}=rd({focusableWhenDisabled:n,disabled:t,composite:c,tabIndex:r,isNativeButton:o}),u=yr.useCallback(()=>{let m=s.current;fa(m)&&c&&t&&l.disabled===void 0&&m.disabled&&(m.disabled=!1)},[t,l.disabled,c]);j(u,[u]);let d=yr.useCallback((m={})=>{let{onClick:p,onMouseDown:h,onKeyUp:b,onKeyDown:R,onPointerDown:v,...w}=m;return ve({onClick(x){if(t){x.preventDefault();return}p?.(x)},onMouseDown(x){t||h?.(x)},onKeyDown(x){if(t||(Kr(x),R?.(x),x.baseUIHandlerPrevented))return;let y=x.target===x.currentTarget,_=x.currentTarget,S=fa(_),E=!o&&Vv(_),O=y&&(o?S:!E),k=x.key==="Enter",C=x.key===" ",L=_.getAttribute("role"),M=L?.startsWith("menuitem")||L==="option"||L==="gridcell";if(y&&c&&C){if(x.defaultPrevented&&M)return;x.preventDefault(),(!o||S)&&(x.preventBaseUIHandler(),ui(_,x));return}if(!O||o||!C&&!k){y&&E&&C&&x.preventDefault();return}x.defaultPrevented||(x.preventDefault(),k&&(x.preventBaseUIHandler(),ui(_,x)))},onKeyUp(x){if(!t){if(Kr(x),b?.(x),x.target===x.currentTarget&&o&&c&&fa(x.currentTarget)&&x.key===" "){x.preventDefault();return}x.baseUIHandlerPrevented||x.target===x.currentTarget&&!o&&!c&&!x.defaultPrevented&&x.key===" "&&(x.preventBaseUIHandler(),ui(x.currentTarget,x))}},onPointerDown(x){if(t){x.preventDefault();return}v?.(x)}},o?{type:"button"}:{role:"button"},l,w)},[t,l,c,o]),g=F(m=>{s.current=m,u()});return{getButtonProps:d,buttonRef:g}}function fa(e){return we(e)&&e.tagName==="BUTTON"}function Vv(e){return we(e)&&e.tagName==="A"&&!!e.href}function fe(e,t,n,r){return e.addEventListener(t,n,r),()=>{e.removeEventListener(t,n,r)}}function Qe(e){let t=ye(jv,e).current;return t.next=e,j(t.effect),t}function jv(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Tt={};Ue(Tt,{engine:()=>ya,env:()=>xa,mediaQuery:()=>wa,os:()=>ha,screenReader:()=>va});var ha={};Ue(ha,{android:()=>sd,apple:()=>ga,ios:()=>ma,linux:()=>zv,mac:()=>ad,windows:()=>Hv});function Bv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:Uv,platform:$v,maxTouchPoints:od}=Bv(),Mn=Uv.toLowerCase(),Dn=$v.toLowerCase();var ma=/^i(os$|p)/.test(Dn)||Dn==="macintel"&&od>1,id="android",sd=Dn===id||Mn.includes(id),ad=!ma&&Dn.startsWith("mac"),Hv=Dn.startsWith("win"),zv=!sd&&/^(linux|chrome os)/.test(Dn),ga=ad||ma;var ya={};Ue(ya,{blink:()=>Kv,gecko:()=>Wv,webkit:()=>ba});var ba=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Wv=!ba&&Mn.includes("firefox"),Kv=!ba&&Mn.includes("chrom");var va={};Ue(va,{voiceOver:()=>qv});var qv=ga;var xa={};Ue(xa,{jsdom:()=>Yv});var Yv=/jsdom|happydom/.test(Mn);var wa={};Ue(wa,{iOS:()=>Gv});var Gv="@supports (-webkit-touch-callout: none)";var Ge=f(I(),1);function cd(e){return"nativeEvent"in e}function ld(e){return e.pointerType===""&&e.isTrusted?!0:Tt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function Jt(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function ud(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function vr(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function de(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Xt(n)){let r=t;for(;r;){if(e===r)return!0;r=r.parentNode||r.host}}return!1}function Zt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Xt(n)?n.host:null)}return null}function Ee(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var _a="data-base-ui-focusable";var Ra="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var dd="data-open",pd="data-closed";var fd="data-anchor-hidden";var pi={};Ue(pi,{popupOpen:()=>di,pressed:()=>Sa});var di="data-popup-open",Sa="data-pressed";var Jv={[di]:""},lC={[di]:"",[Sa]:""},Zv={[dd]:""},Qv={[pd]:""},ex={[fd]:""},md={open(e){return e?Jv:null}};var eo={open(e){return e?Zv:Qv},anchorHidden(e){return e?ex:null}},gd={...eo,...mr};var pC=pi.popupOpen,to="data-trigger-disabled";function mn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(to);for(let[,r]of t.entries())if(de(r,n))return!r.hasAttribute(to);return!1}function fi(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function hd(e){return e.matches("html,body")}function bd(e){return we(e)&&e.matches(Ra)}function Ea(e){return Zt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Ra}`)!=null}function yd(e){if(!e||Tt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function tx(e,t){return t!=null&&!Jt(t)?0:typeof e=="function"?e():e}function kt(e,t,n){let r=tx(e,n);return typeof r=="number"?r:r?.[t]}function Ta(e){return typeof e=="function"?e():e}function mi(e,t){return t||e==="click"||e==="mousedown"}function vd(e){return e?.includes("mouse")&&e!=="mousedown"}var xd=f(B(),1),wd=Ge.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ht,currentIdRef:{current:null},currentContextRef:{current:null}});function nx(e,t){e.current=t.current}function ka(e){let{children:t,delay:n,timeoutMs:r=0}=e,o=Ge.useRef(n),i=Ge.useRef(n),s=Ge.useRef(null),a=Ge.useRef(null),c=$e();return j(()=>{if(i.current=n,!s.current){o.current=n;return}o.current={open:kt(o.current,"open"),close:kt(n,"close")}},[n,s,o,i]),(0,xd.jsx)(wd.Provider,{value:Ge.useMemo(()=>({hasProvider:!0,delayRef:o,initialDelayRef:i,currentIdRef:s,timeoutMs:r,currentContextRef:a,timeout:c}),[r,c]),children:t})}function Na(e,t={open:!1}){let{open:n}=t,r=e.useState("floatingId"),o=Ge.useContext(wd),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:c,currentContextRef:l,hasProvider:u,timeout:d}=o,[g,m]=Ge.useState(!1),p=Ge.useRef(n);return j(()=>{p.current=n},[n]),j(()=>{function h(){l.current?.setIsInstantPhase(!1),i.current=null,l.current=null,s.current=c.current,d.clear()}if(i.current&&!n&&i.current===r){if(m(!1),a){let b=r;return d.start(a,()=>{e.select("open")||i.current&&i.current!==b||h()}),()=>{(p.current||i.current!==b)&&d.clear()}}h()}},[n,r,i,s,a,c,l,d,e]),j(()=>{if(!n)return;let h=l.current,b=i.current;d.clear(),l.current={onOpenChange:e.setOpen,setIsInstantPhase:m},i.current=r,s.current={open:0,close:kt(c.current,"close")},b!==null&&b!==r?(m(!0),h?.setIsInstantPhase(!0),h?.onOpenChange(!1,ie(Z.none))):(m(!1),h?.setIsInstantPhase(!1))},[n,r,e,i,s,c,l,d]),j(()=>()=>{if(i.current===r){if(l.current=null,!p.current)return;i.current=null,nx(s,c),d.clear()}},[l,i,s,r,c,d]),Ge.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:g}),[i,u,s,g])}function Nt(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var gn=Math.min,Pt=Math.max,hn=Math.round,ro=Math.floor,jt=e=>({x:e,y:e}),rx={left:"right",right:"left",bottom:"top",top:"bottom"};function hi(e,t,n){return Pt(e,gn(t,n))}function Bt(e,t){return typeof e=="function"?e(t):e}function Fe(e){return e.split("-")[0]}function ut(e){return e.split("-")[1]}function bi(e){return e==="x"?"y":"x"}function oo(e){return e==="y"?"height":"width"}function et(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function io(e){return bi(et(e))}function Sd(e,t,n){n===void 0&&(n=!1);let r=ut(e),o=io(e),i=oo(o),s=o==="x"?r===(n?"end":"start")?"right":"left":r==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=no(s)),[s,no(s)]}function Cd(e){let t=no(e);return[gi(e),t,gi(t)]}function gi(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var _d=["left","right"],Rd=["right","left"],ox=["top","bottom"],ix=["bottom","top"];function sx(e,t,n){switch(e){case"top":case"bottom":return n?t?Rd:_d:t?_d:Rd;case"left":case"right":return t?ox:ix;default:return[]}}function Ed(e,t,n,r){let o=ut(e),i=sx(Fe(e),n==="start",r);return o&&(i=i.map(s=>s+"-"+o),t&&(i=i.concat(i.map(gi)))),i}function no(e){let t=Fe(e);return rx[t]+e.slice(t.length)}function ax(e){var t,n,r,o;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(r=e.bottom)!=null?r:0,left:(o=e.left)!=null?o:0}}function yi(e){return typeof e!="number"?ax(e):{top:e,right:e,bottom:e,left:e}}function Fn(e){let{x:t,y:n,width:r,height:o}=e;return{width:r,height:o,top:n,left:t,right:t+r,bottom:n+o,x:t,y:n}}function so(e,t){return t<0||t>=e.length}function Pa(e,t){return Vn(e.current,{disabledIndices:t})}function Aa(e,t){return Vn(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Vn(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:r,amount:o=1}={}){let i=t;do i+=n?-o:o;while(i>=0&&i<=e.length-1&&jn(e,i,r));return i}function jn(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let o=e[t];return o?!lx(o)||o.matches(":disabled")?!0:!n&&(o.hasAttribute("disabled")||o.getAttribute("aria-disabled")==="true"):!1}function cx(e){return e.visibility==="hidden"||e.visibility==="collapse"}function lx(e,t=e?De(e):null){return!e||!e.isConnected||!t||cx(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}function Qt(e,t,n=!0){return e.filter(o=>o.parentId===t).flatMap(o=>[...!n||o.context?.open?[o]:[],...Qt(e,o.id,n)])}function xr(e){return`data-base-ui-${e}`}var Xe=f(I(),1),Nd=f(un(),1);var Td={style:{transition:"none"}};var ux="data-base-ui-swipe-ignore",dx="data-swipe-ignore",IC=`[${ux}]`,LC=`[${dx}]`;var kd={fallbackAxisSide:"end"};var Pd=f(B(),1),px=Xe.createContext(null),fx=()=>Xe.useContext(px),mx=xr("portal");function Ad(e={}){let{ref:t,container:n,componentProps:r=ge,elementProps:o}=e,i=hr(),a=fx()?.portalNode,[c,l]=Xe.useState(null),[u,d]=Xe.useState(null),g=F(b=>{b!==null&&d(b)}),m=Xe.useRef(null);j(()=>{if(n===null){m.current&&(m.current=null,d(null),l(null));return}let b=(n&&(ii(n)?n:n.current))??a??document.body;if(b==null){m.current&&(m.current=null,d(null),l(null));return}m.current!==b&&(m.current=b,d(null),l(b))},[n,a]);let p=se("div",r,{ref:[t,g],props:[{id:i,[mx]:""},o]}),h=c&&p?Nd.createPortal(p,c):null;return{node:u,nodeId:Xe.isValidElement(p)?p.props.id:void 0,subtree:h}}var Bn=f(I(),1);function Od(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(r=>r(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var gx=f(B(),1),hx=Bn.createContext(null),bx=Bn.createContext(null),vi=()=>Bn.useContext(hx)?.id||null,bn=e=>{let t=Bn.useContext(bx);return e??t};var tt=f(I(),1);function yx(e,t){let n=null,r=null,o=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",c=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",l=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,d=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),r==null&&t.y&&a&&(r=i.y-t.y),d-=n||0,g-=r||0,(!o||c)&&(d=s&&t.x!=null?t.x:d,g=a&&t.y!=null?t.y:g),o=!0,{width:l,height:u,x:d,y:g,top:g,right:d+l,bottom:g+u,left:d}}}}function Id(e){return e!=null&&e.clientX!=null}function Oa(e,t={}){let{enabled:n=!0,axis:r="both"}=t,o=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,c=tt.useRef(!1),l=tt.useRef(null),[u,d]=tt.useState(),[g,m]=tt.useState([]),p=F(w=>{e.set("positionReference",w)}),h=F((w,x,y)=>{c.current||a.current.openEvent&&!Id(a.current.openEvent)||e.set("positionReference",yx(y??s,{x:w,y:x,axis:r,dataRef:a,pointerType:u}))}),b=F(w=>{o?l.current||(h(w.clientX,w.clientY,w.currentTarget),m([])):h(w.clientX,w.clientY,w.currentTarget)}),R=Jt(u)?i:o;tt.useEffect(()=>{if(!n){p(s);return}if(!R)return;function w(){l.current?.(),l.current=null}let x=he(i);function y(_){let S=Ee(_);de(i,S)?w():h(_.clientX,_.clientY)}return!a.current.openEvent||Id(a.current.openEvent)?l.current=fe(x,"mousemove",y):p(s),w},[R,n,i,a,s,e,h,p,g]),tt.useEffect(()=>()=>{e.set("positionReference",null)},[e]),tt.useEffect(()=>{n&&!i&&(c.current=!1)},[n,i]),tt.useEffect(()=>{!n&&o&&(c.current=!0)},[n,o]);let v=tt.useMemo(()=>{function w(x){d(x.pointerType)}return{onPointerDown:w,onPointerEnter:w,onMouseMove:b,onMouseEnter:b}},[b]);return tt.useMemo(()=>n?{reference:v,trigger:v}:{},[n,v])}var ze=f(I(),1);function vx(){return!1}function xx(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Ia(e,t={}){let{enabled:n=!0,escapeKey:r=!0,outsidePress:o=!0,outsidePressEvent:i="sloppy",referencePress:s=vx,bubbles:a,externalTree:c}=t,l=e.useState("open"),u=e.useState("floatingElement"),{dataRef:d,events:g}=e.context,m=bn(c),p=F(typeof o=="function"?o:()=>!1),h=typeof o=="function"?p:o,b=h!==!1,R=F(()=>i),{escapeKey:v,outsidePress:w}=xx(a),x=ze.useRef(!1),y=ze.useRef(!1),_=ze.useRef(!1),S=ze.useRef(!1),E=ze.useRef(!1),O=ze.useRef(""),k=ze.useRef(null),C=$e(),L=$e(),M=$e(),U=F(()=>{L.clear(),d.current.insideReactTree=!1}),T=F(N=>{let V=d.current.floatingContext?.nodeId;return(m?Qt(m.nodesRef.current,V):[]).some($=>$.context?.open&&!$.context.dataRef.current[N])}),A=F(N=>fi(N,e.select("floatingElement"))||fi(N,e.select("domReferenceElement"))),Y=F(N=>{s()&&e.setOpen(!1,ie(Z.triggerPress,N.nativeEvent))}),P=F(N=>{if(!l||!n||!r||N.key!=="Escape")return;let V=cd(N)?N.nativeEvent:N;if(E.current||V.isComposing||!v&&T("__escapeKeyBubbles"))return;let H=ie(Z.escapeKey,V);e.setOpen(!1,H),H.isCanceled||N.preventDefault(),!v&&!H.isPropagationAllowed&&N.stopPropagation()}),D=F(()=>{d.current.insideReactTree=!0,L.start(0,U)}),W=F(N=>{if(!l||!n||N.button!==0)return;let V=Ee(N.nativeEvent);de(e.select("floatingElement"),V)&&(x.current||(x.current=!0,y.current=!1))}),z=F(N=>{!l||!n||(N.defaultPrevented||N.nativeEvent.defaultPrevented)&&x.current&&(y.current=!0)});ze.useEffect(()=>{function N(V){V.open||(S.current=!1)}return g.on("openchange",N),()=>{g.off("openchange",N)}},[g]),ze.useEffect(()=>U,[U]),ze.useEffect(()=>{if(!l||!n)return l||(S.current=!1,E.current=!1,O.current="",k.current=null),U;d.current.__escapeKeyBubbles=v,d.current.__outsidePressBubbles=w;let N=new ht,V=Ce(u);function H(){M.clear(),E.current=!0}function $(){E.current=!0,M.start(Tt.engine.webkit?5:0,()=>{E.current=!1})}function G(){_.current=!0,N.start(0,()=>{_.current=!1})}function ne(){x.current=!1,y.current=!1}function le(){let X=O.current,Q=X==="pen"||!X?"mouse":X,je=R(),Be=typeof je=="function"?je():je;return typeof Be=="string"?Be:Be[Q]}function be(X){let Q=le();return Q==="intentional"&&X.type!=="click"||Q==="sloppy"&&X.type==="click"}function oe(X){let Q=d.current.floatingContext?.nodeId,je=m&&Qt(m.nodesRef.current,Q).some(Be=>fi(X,Be.context?.elements.floating));return A(X)||je}function me(X){if(be(X)){X.type!=="click"&&!A(X)&&(N.clear(),_.current=!1),U();return}if(d.current.insideReactTree){U();return}let Q=Ee(X),je=`[${xr("inert")}]`,Be=re(Q)?Q.getRootNode():null,ft=Array.from((Xt(Be)?Be:Ce(e.select("floatingElement"))).querySelectorAll(je)),kn=e.context.triggerElements;if(Q&&(kn.hasElement(Q)||kn.hasMatchingElement(at=>de(at,Q))))return;let Dt=re(Q)?Q:null;for(;Dt&&!yt(Dt);){let at=lt(Dt);if(yt(at)||!re(at))break;Dt=at}if(!(ft.length&&re(Q)&&!hd(Q)&&!de(Q,e.select("floatingElement"))&&ft.every(at=>!de(Dt,at)))){if(we(Q)&&!("touches"in X)){let at=yt(Q),mt=De(Q),Ur=/auto|scroll/,Uo=at||Ur.test(mt.overflowX),$o=at||Ur.test(mt.overflowY),ar=Uo&&Q.clientWidth>0&&Q.scrollWidth>Q.clientWidth,Ho=$o&&Q.clientHeight>0&&Q.scrollHeight>Q.clientHeight,cr=mt.direction==="rtl",Nn=Ho&&(cr?X.offsetX<=Q.offsetWidth-Q.clientWidth:X.offsetX>Q.clientWidth),zo=ar&&X.offsetY>Q.clientHeight;if(Nn||zo)return}if(!oe(X)){if(le()==="intentional"){if(X.detail!==0&&!ld(X)&&!S.current)return;if(_.current){N.clear(),_.current=!1;return}}typeof h=="function"&&!h(X)||T("__outsidePressBubbles")||(e.setOpen(!1,ie(Z.outsidePress,X)),U())}}}function Se(X){le()!=="sloppy"||X.pointerType==="touch"||!e.select("open")||!n||A(X)||me(X)}function it(X){if(le()!=="sloppy"||!e.select("open")||!n||A(X))return;let Q=X.touches[0];Q&&(k.current={startTime:Date.now(),startX:Q.clientX,startY:Q.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},C.start(1e3,()=>{k.current&&(k.current.dismissOnTouchEnd=!1,k.current.dismissOnMouseDown=!1)}))}function Ie(X,Q){let je=Ee(X);if(!je)return;let Be=fe(je,X.type,()=>{Q(X),Be()})}function Mt(X){O.current="touch",Ie(X,it)}function on(X){C.clear(),X.type==="pointerdown"&&(X.button===0&&(S.current=!0),O.current=X.pointerType),!(X.type==="mousedown"&&k.current&&!k.current.dismissOnMouseDown)&&Ie(X,Q=>{Q.type==="pointerdown"?Se(Q):me(Q)})}function st(X){if(X.type==="pointercancel"&&(S.current=!1),!x.current)return;let Q=y.current;if(ne(),le()==="intentional"){if(X.type==="pointercancel"){Q&&G();return}if(!oe(X)){if(Q){G();return}typeof h=="function"&&!h(X)||(N.clear(),_.current=!0,U())}}}function Fo(X){if(le()!=="sloppy"||!k.current||A(X))return;let Q=X.touches[0];if(!Q)return;let je=Math.abs(Q.clientX-k.current.startX),Be=Math.abs(Q.clientY-k.current.startY),ft=Math.sqrt(je*je+Be*Be);ft>5&&(k.current.dismissOnTouchEnd=!0),ft>10&&(me(X),C.clear(),k.current=null)}function Vo(X){Ie(X,Fo)}function jo(X){le()!=="sloppy"||!k.current||A(X)||(k.current.dismissOnTouchEnd&&me(X),C.clear(),k.current=null)}function Bo(X){Ie(X,jo)}let Br=Nt(r&&Nt(fe(V,"keydown",P),fe(V,"compositionstart",H),fe(V,"compositionend",$)),b&&Nt(fe(V,"click",on,!0),fe(V,"pointerdown",on,!0),fe(V,"pointerup",st,!0),fe(V,"pointercancel",st,!0),fe(V,"mousedown",on,!0),fe(V,"mouseup",st,!0),fe(V,"touchstart",Mt,{capture:!0,passive:!0}),fe(V,"touchmove",Vo,{capture:!0,passive:!0}),fe(V,"touchend",Bo,{capture:!0,passive:!0})));return()=>{Br(),N.clear(),ne(),_.current=!1}},[d,u,r,b,h,l,n,v,w,P,U,R,T,A,m,e,C,M]);let q=ze.useMemo(()=>({onKeyDown:P,onPointerDown:Y,onClick:Y}),[P,Y]),te=ze.useMemo(()=>({onKeyDown:P,onPointerDown:z,onMouseDown:z,onClickCapture:D,onMouseDownCapture(N){D(),W(N)},onPointerDownCapture(N){D(),W(N)},onMouseUpCapture:D,onTouchEndCapture:D,onTouchMoveCapture:D}),[P,D,W,z]);return ze.useMemo(()=>n?{reference:q,floating:te,trigger:q}:{},[n,q,te])}var xi=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,r=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=r}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let r;if(t){for(let o=this.attachedStores.length-1;o>=0&&!r;o-=1)r=this.attachedStores[o].context.triggerElements.getById(t);r??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!r&&this.throwOnMissingTrigger)throw new Error(ke(99,this.componentName,t,this.componentName));n.setOpen(!0,ie(Z.imperativeAction,void 0,r))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ie(Z.imperativeAction))}};var Ma=f(I(),1),Fd=f(un(),1);function Ld(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:r,floatingId:o,nested:i,onOpenChange:s}=e,a=t.useState("open"),c=t.useState("activeTriggerElement"),l=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",o),j(()=>{let d={open:a,floatingId:o,referenceElement:c,floatingElement:l};re(c)&&(d.domReferenceElement=c),r.state.positionReference===r.state.referenceElement&&(d.positionReference=c),r.update(d)},[a,o,c,l,r]),r.context.onOpenChange=u,r.context.nested=i,r}var La=f(I(),1);function Md(e){let{open:t,ref:n,preventUnmountOnClose:r,setPreventUnmountOnClose:o,onUnmount:i,animateInitialOpen:s}=e,a=F(o),{mounted:c,setMounted:l,transitionStatus:u}=pn(t,!1,!1,s),d=t?!1:r;j(()=>{t&&a(!1)},[t,a]);let g=La.useRef(c),m=La.useRef(!1),p=gr(),h=()=>{g.current=!1,l(!1),i()};j(()=>{g.current=c,m.current&&(m.current=!1,!t&&c&&h())});let b=F(()=>{if(g.current){if(t){m.current=!0,p();return}h()}});return dn({enabled:c&&!t&&!d,open:t,ref:n,onComplete(){t||b()}}),{mounted:c,transitionStatus:u,preventUnmountingOnClose:d,forceUnmount:b}}var Vd={tabIndex:-1,[_a]:""};function jd(e,t=!1){let n=hr(),r=vi()!=null,o=ye(()=>e(n,r)).current;return Ld({popupStore:o,treatPopupAsFloatingElement:t,floatingRootContext:o.state.floatingRootContext,floatingId:n,nested:r,onOpenChange:o.setOpen}),o}function Bd({handle:e,store:t}){return j(()=>e.attachStore(t),[e,t]),null}function Dd(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function wx(e,t){let n=Ma.useRef(null);return F(r=>{let o=n.current;if(o!==null){if(o.element===r&&o.store===t&&o.id===e)return;n.current=null;let i=o.store;i.context.triggerElements.getById(o.id)===o.element&&(i.context.triggerElements.delete(o.id),Dd(i))}r!==null&&e!==void 0&&(n.current={store:t,id:e,element:r},t.context.triggerElements.add(e,r),Dd(t))})}function _x(e,t,n,r=!1){let o=e.preventUnmountingOnClose;t?o=!1:r&&(o=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:o,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function Rx(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function Ud(e,t,n,r={}){let o=n.reason,i=o===Z.triggerHover,s=t&&o===Z.triggerFocus,a=!t&&(o===Z.triggerPress||o===Z.escapeKey),c=Rx(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;r.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let u=_x(e.state,t,n.trigger,c()),d={...r.extraState,...u};s?d.instantType="focus":a?d.instantType="dismiss":i&&(d.instantType=void 0),e.update(d)};i?Fd.flushSync(l):l()}function $d(e,t,n,r){let o=n.useState("isMountedByTrigger",e),i=wx(e,n),s=F(c=>{let l=n.select("open"),u=n.select("activeTriggerId");if(u===e){let d={activeTriggerElement:c,...l?r:null};n.update(d);return}if(u==null&&l&&!n.state.openedWithoutTrigger){let d={activeTriggerId:e??null,activeTriggerElement:c,...r};n.update(d)}}),a=F(c=>{i(c),c&&s(c)});return j(()=>(a(t.current),()=>a(null)),[a,t,n,e]),j(()=>{if(o){let c={activeTriggerElement:t.current,...r};n.update(c)}},[o,n,t,...Object.values(r)]),{registerTrigger:a,isMountedByThisTrigger:o}}function Hd(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,r=Ma.useRef(null),o=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");j(()=>{if(!o){r.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let c=e.context.triggerElements.size,l={};e.state.triggerCount!==c&&(l.triggerCount=c);let u=e.select("activeTriggerId"),d=null;if(u){let g=e.context.triggerElements.getById(u);if(g)r.current=u,g!==e.state.activeTriggerElement&&(l.activeTriggerElement=g);else{for(let[m,p]of e.context.triggerElements.entries())if(p===e.state.activeTriggerElement){l.activeTriggerId=m,l.activeTriggerElement=p,r.current=m;break}l.activeTriggerId===void 0&&(r.current===u?d=u:r.current=null)}}else r.current=null;if(!d&&!u&&!e.state.openedWithoutTrigger&&c===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[m,p]=g.value;l.activeTriggerId=m,l.activeTriggerElement=p,r.current=m}}(l.triggerCount!==void 0||l.activeTriggerId!==void 0||l.activeTriggerElement!==void 0)&&e.update(l),d&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===d&&!e.context.triggerElements.getById(d)){let g=ie(Z.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[o,e,i,s,a,n])}function zd(e,t,n,r){let{mounted:o,transitionStatus:i,forceUnmount:s}=Md({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:r,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ye(()=>(t.set("mounted",o),null)),t.useSyncedValues({mounted:o,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Wd(e,t){e.useSyncedValues(t),j(()=>()=>{e.update({activeTriggerProps:ge,inactiveTriggerProps:ge,popupProps:ge})},[e])}var ao=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var rp=f(I(),1),Ba=f(co(),1),op=f(Zd(),1);var Qd=f(I(),1);var Fa=[],Va;function ep(){return Va}function tp(e){Fa.push(e)}function ja(e){let t=(n,r)=>{let o=ye(Ux).current,i;try{Va=o;for(let s of Fa)s.before(o);i=e(n,r);for(let s of Fa)s.after(o);o.didInitialize=!0}finally{Va=void 0}return i};return t.displayName=e.displayName||e.name,t}function np(e){return Qd.forwardRef(ja(e))}function Ux(){return{didInitialize:!1}}var $x=cn(19),Hx=$x?Wx:Kx;function _i(e,t,n,r,o){return Hx(e,t,n,r,o)}function zx(e,t,n,r,o){let i=rp.useCallback(()=>t(e.getSnapshot(),n,r,o),[e,t,n,r,o]);return(0,Ba.useSyncExternalStore)(e.subscribe,i,i)}tp({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let r=e.syncHooks[n],o=r.selector(r.store.state,r.a1,r.a2,r.a3);Object.is(r.value,o)||(t=!0,r.value=o)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let o of e.syncHooks)n.add(o.store);let r=[];for(let o of n)r.push(o.subscribe(t));return()=>{for(let o of r)o()}}),(0,Ba.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function Wx(e,t,n,r,o){let i=ep();if(!i)return zx(e,t,n,r,o);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,r)||!Object.is(a.a3,o))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=r,a.a3=o,a.value=t(e.getSnapshot(),n,r,o))):(a={store:e,selector:t,a1:n,a2:r,a3:o,value:t(e.getSnapshot(),n,r,o)},i.syncHooks.push(a)),a.value}function Kx(e,t,n,r,o){return(0,op.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,r,o))}var Ri=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let r of this.listeners){if(n!==this.updateTick)return;r(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,r,o){return _i(this,t,n,r,o)}};var Un=f(I(),1);var yn=class extends Ri{constructor(t,n={},r){super(t),this.context=n,this.selectors=r}useSyncedValue(t,n){Un.useDebugValue(t);let r=this;j(()=>{r.state[t]!==n&&r.set(t,n)},[r,t,n])}useSyncedValueWithCleanup(t,n){let r=this;j(()=>(r.state[t]!==n&&r.set(t,n),()=>{r.set(t,void 0)}),[r,t,n])}useSyncedValues(t){let n=this,r=Object.values(t);j(()=>{n.update(t)},[n,...r])}useControlledProp(t,n){Un.useDebugValue(t);let r=this,o=n!==void 0;j(()=>{o&&!Object.is(r.state[t],n)&&r.setState({...r.state,[t]:n})},[r,t,n,o])}select(t,n,r,o){let i=this.selectors[t];return i(this.state,n,r,o)}useState(t,n,r,o){return Un.useDebugValue(t),_i(this,this.selectors[t],n,r,o)}useContextCallback(t,n){Un.useDebugValue(t);let r=F(n??ue);this.context[t]=r}useStateSetter(t){let n=Un.useRef(void 0);return n.current===void 0&&(n.current=r=>{this.set(t,r)}),n.current}observe(t,n){let r;typeof t=="function"?r=t:r=this.selectors[t];let o=r(this.state);return n(o,o,this),this.subscribe(i=>{let s=r(i);if(!Object.is(o,s)){let a=o;o=s,n(s,a,this)}})}};var qx={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Si=class extends yn{constructor(t){let{syncOnly:n,nested:r,onOpenChange:o,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:o,dataRef:{current:{}},events:Od(),nested:r,triggerElements:i},qx),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&ud(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let r={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",r)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function sp(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Si({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:ge,inactiveTriggerProps:ge,popupProps:ge}}var lo=e=>e.triggerIdProp??e.activeTriggerId,Ci=e=>e.openProp??e.open,ip=e=>(e.popupElement?.id??e.floatingId)||void 0;function ap(e,t){return t!==void 0&&Ci(e)&&lo(e)===t}function Yx(e,t){return ap(e,t)?!0:t!==void 0&&Ci(e)&&lo(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var cp={open:Ci,mounted:e=>e.mounted,transitionStatus:e=>Ci(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:lo,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:ip,isTriggerActive:(e,t)=>t!==void 0&&lo(e)===t,isOpenedByTrigger:(e,t)=>ap(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&lo(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Yx(e,t)?ip(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var Ua=f(I(),1),lp=f(co(),1);function up(e){let t=Ua.useCallback(r=>e===void 0?ue:e.subscribeStore(r),[e]),n=Ua.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,lp.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Ut=f(I(),1);var $a=Tt.os.mac&&Tt.engine.webkit;function Ha(e,t={}){let{enabled:n=!0,delay:r}=t,{events:o,dataRef:i}=e.context,s=Ut.useRef(!1),a=Ut.useRef(null),c=Ut.useRef(!0),l=$e();Ut.useEffect(()=>{let d=e.select("domReferenceElement");if(!n)return;let g=he(d);function m(){let b=e.select("domReferenceElement");!e.select("open")&&we(b)&&b===vr(Ce(b))&&(s.current=!0,a.current=b)}function p(){c.current=!0}function h(){c.current=!1}return Nt(fe(g,"blur",m),$a&&fe(g,"keydown",p,!0),$a&&fe(g,"pointerdown",h,!0))},[e,n]),Ut.useEffect(()=>{if(!n)return;function d(g){if(g.reason===Z.triggerPress||g.reason===Z.escapeKey){let m=e.select("domReferenceElement");re(m)&&(a.current=m,s.current=!0)}}return o.on("openchange",d),()=>{o.off("openchange",d)}},[o,n,e]);let u=Ut.useMemo(()=>{function d(){s.current=!1,a.current=null}return{onMouseLeave(){d()},onFocus(g){let m=g.currentTarget;if(s.current){if(a.current===m)return;d()}let p=Ee(g.nativeEvent);if(re(p)){if($a&&!g.relatedTarget){if(!c.current&&!bd(p))return}else if(!yd(p))return}let h=mn(g.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:R}=g;if(e.select("open")&&h||!r){e.setOpen(!0,ie(Z.triggerFocus,b,R));return}l.start(r,()=>{s.current||e.setOpen(!0,ie(Z.triggerFocus,b,R))})},onBlur(g){d();let m=g.relatedTarget,p=g.nativeEvent,h=re(m)&&m.hasAttribute(xr("focus-guard"))&&m.getAttribute("data-type")==="outside";l.start(0,()=>{let b=e.select("domReferenceElement"),R=vr(Ce(b));!m&&R===b||de(i.current.floatingContext?.refs.floating.current,R)||de(b,R)||h||mn(m??R,e.context.triggerElements)||e.setOpen(!1,ie(Z.triggerFocus,p))})}}},[i,r,e,l]);return Ut.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Wa=f(I(),1);var za=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ht;restTimeout=new ht;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Ei=new WeakMap;function _r(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Ei.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Ei.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function Ti(e,t){let{scopeElement:n,referenceElement:r,floatingElement:o}=t,i=Ei.get(n);i&&i!==e&&_r(i),_r(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=r,e.pointerEventsFloatingElement=o,Ei.set(n,e),n.style.pointerEvents="none",r.style.pointerEvents="auto",o.style.pointerEvents="auto"}function Rr(e){let t=e.context.dataRef.current,n=ye(()=>t.hoverInteractionState??za.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),ur(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function Ka(e,t={}){let{enabled:n=!0,closeDelay:r=0,nodeId:o}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:c}=e.context,l=bn(),u=vi(),d=Rr(e),g=$e(),m=F(()=>mi(c.current.openEvent?.type,d.interactedInside)),p=F(()=>vd(c.current.openEvent?.type)),h=F(()=>{_r(d)});j(()=>{i||(d.pointerType=void 0,d.restTimeoutPending=!1,d.interactedInside=!1,h())},[i,d,h]),Wa.useEffect(()=>h,[h]),j(()=>{if(n&&i&&d.handleCloseOptions?.blockPointerEvents&&p()&&re(a)&&s){let b=a,R=s,v=Ce(s),w=l?.nodesRef.current.find(S=>S.id===u)?.context?.elements.floating;w&&(w.style.pointerEvents="");let x=d.pointerEventsScopeElement!==R?d.pointerEventsScopeElement:null,y=w!==R?w:null,_=d.handleCloseOptions?.getScope?.()??x??y??Zt(b,"[data-rootownerid]")??v.body;return Ti(d,{scopeElement:_,referenceElement:b,floatingElement:R}),()=>{h()}}},[n,i,a,s,d,p,l,u,h]),Wa.useEffect(()=>{if(!n)return;function b(){return!!(l&&u&&Qt(l.nodesRef.current,u).length>0)}function R(S){let E=kt(r,"close",d.pointerType),O=()=>{e.setOpen(!1,ie(Z.triggerHover,S)),l?.events.emit("floating.closed",S)};E?d.openChangeTimeout.start(E,O):(d.openChangeTimeout.clear(),O())}function v(S){let E=Ee(S);if(!Ea(E)){d.interactedInside=!1;return}d.interactedInside=Zt(E,"[aria-haspopup]")!=null}function w(){d.openChangeTimeout.clear(),g.clear(),l?.events.off("floating.closed",y),h()}function x(S){if(b()&&l){l.events.on("floating.closed",y);return}if(mn(S.relatedTarget,e.context.triggerElements))return;let E=c.current.floatingContext?.nodeId??o,O=S.relatedTarget;if(!(l&&E&&re(O)&&Qt(l.nodesRef.current,E,!1).some(C=>de(C.context?.elements.floating,O)))){if(d.handler){d.handler(S);return}h(),p()&&!m()&&R(S)}}function y(S){!l||!u||b()||g.start(0,()=>{l.events.off("floating.closed",y),e.setOpen(!1,ie(Z.triggerHover,S)),l.events.emit("floating.closed",S)})}let _=s;return Nt(_&&fe(_,"mouseenter",w),_&&fe(_,"mouseleave",x),_&&fe(_,"pointerdown",v,!0),()=>{l?.events.off("floating.closed",y)})},[n,s,e,c,r,o,p,m,h,d,l,u,g])}var vn=f(I(),1),dp=f(un(),1);var Gx={current:null};function qa(e,t={}){let{enabled:n=!0,delay:r=0,handleClose:o=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:c=Gx,externalTree:l,isActiveTrigger:u=!0,getHandleCloseContext:d,isClosing:g,shouldOpen:m,guardStaleOpen:p=!1}=t,{dataRef:h,events:b}=e.context,R=bn(l),v=Rr(e),w=vn.useRef(!1),x=Qe(o),y=Qe(r),_=Qe(s),S=Qe(n),E=Qe(m),O=Qe(g),k=F(()=>mi(h.current.openEvent?.type,v.interactedInside)),C=F(()=>E.current?.()!==!1),L=F((T,A,Y)=>{let P=e.context.triggerElements;if(P.hasElement(A))return!T||!de(T,A);if(!re(Y))return!1;let D=Y;return P.hasMatchingElement(W=>de(W,D))&&(!T||!de(T,D))}),M=F(()=>{if(!v.handler)return;Ce(e.select("domReferenceElement")).removeEventListener("mousemove",v.handler),v.handler=void 0}),U=F(()=>{_r(v)});return u&&(v.handleCloseOptions=o?.__options),vn.useEffect(()=>M,[M]),vn.useEffect(()=>{if(!n)return;function T(A){A.open?w.current=!1:(w.current=A.reason===Z.triggerHover,M(),v.openChangeTimeout.clear(),v.restTimeout.clear(),v.blockMouseMove=!0,v.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,v,M]),vn.useEffect(()=>{if(!n)return;function T(z,q=!0){let te=kt(y.current,"close",v.pointerType);te?v.openChangeTimeout.start(te,()=>{e.setOpen(!1,ie(Z.triggerHover,z)),R?.events.emit("floating.closed",z)}):q&&(v.openChangeTimeout.clear(),e.setOpen(!1,ie(Z.triggerHover,z)),R?.events.emit("floating.closed",z))}let A=c.current??(u?e.select("domReferenceElement"):null);if(!re(A))return;function Y(z){if(v.openChangeTimeout.clear(),v.blockMouseMove=!1,i&&!Jt(v.pointerType))return;let q=Ta(_.current),te=kt(y.current,"open",v.pointerType),N=Ee(z),V=z.currentTarget??null,H=e.select("domReferenceElement"),$=V;if(re(N)&&!e.context.triggerElements.hasElement(N)){for(let Ie of e.context.triggerElements.elements())if(de(Ie,N)){$=Ie;break}}re(V)&&re(H)&&!e.context.triggerElements.hasElement(V)&&de(V,H)&&($=H);let G=$==null?!1:L(H,$,N),ne=e.select("open"),le=O.current?.()??e.select("transitionStatus")==="ending",be=!ne&&le&&w.current,oe=!G&&re($)&&re(H)&&de(H,$)&&be,me=q>0&&!te,Se=G&&(ne||be)||oe,it=!ne||G;if(Se){C()&&e.setOpen(!0,ie(Z.triggerHover,z,$));return}me||(te?v.openChangeTimeout.start(te,()=>{it&&C()&&e.setOpen(!0,ie(Z.triggerHover,z,$))}):it&&C()&&e.setOpen(!0,ie(Z.triggerHover,z,$)))}function P(z){if(k()){U();return}M();let q=e.select("domReferenceElement"),te=Ce(q);v.restTimeout.clear(),v.restTimeoutPending=!1;let N=h.current.floatingContext??d?.();if(mn(z.relatedTarget,e.context.triggerElements))return;if(x.current&&N){e.select("open")||v.openChangeTimeout.clear();let H=c.current;v.handler=x.current({...N,tree:R,x:z.clientX,y:z.clientY,onClose(){U(),M(),S.current&&!k()&&H===e.select("domReferenceElement")&&T(z,!0)}}),te.addEventListener("mousemove",v.handler),v.handler(z);return}(v.pointerType==="touch"?!de(e.select("floatingElement"),z.relatedTarget):!0)&&T(z)}function D(z){de(A,z.relatedTarget)||(v.openChangeTimeout.clear(),v.restTimeout.clear(),v.restTimeoutPending=!1)}let W=p?fe(A,"mouseout",D):void 0;return a?Nt(fe(A,"mousemove",Y,{once:!0}),fe(A,"mouseenter",Y),fe(A,"mouseleave",P),W):Nt(fe(A,"mouseenter",Y),fe(A,"mouseleave",P),W)},[M,U,h,y,e,n,x,v,u,L,k,i,a,_,c,R,S,d,O,C,p]),vn.useMemo(()=>{if(!n)return;function T(A){v.pointerType=A.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(A){let{nativeEvent:Y}=A,P=A.currentTarget,D=e.select("domReferenceElement"),W=e.select("open"),z=L(D,P,A.target);if(i&&!Jt(v.pointerType))return;if(W&&z&&v.handleCloseOptions?.blockPointerEvents){let N=e.select("floatingElement");if(N){let V=v.handleCloseOptions?.getScope?.()??P.ownerDocument.body;Ti(v,{scopeElement:V,referenceElement:P,floatingElement:N})}}let q=Ta(_.current);if(W&&!z||q===0||!z&&v.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;v.restTimeout.clear();function te(){if(v.restTimeoutPending=!1,k())return;let N=e.select("open");!v.blockMouseMove&&(!N||z)&&C()&&e.setOpen(!0,ie(Z.triggerHover,Y,P))}v.pointerType==="touch"?dp.flushSync(()=>{te()}):z&&W?te():(v.restTimeoutPending=!0,v.restTimeout.start(q,te))}}},[n,v,k,L,i,e,_,C])}var pp=.1,Xx=pp*pp,xe=.5;function ki(e,t,n,r,o,i){return r>=t!=i>=t&&e<=(o-n)*(t-r)/(i-r)+n}function Ni(e,t,n,r,o,i,s,a,c,l){let u=!1;return ki(e,t,n,r,o,i)&&(u=!u),ki(e,t,o,i,s,a)&&(u=!u),ki(e,t,s,a,c,l)&&(u=!u),ki(e,t,c,l,n,r)&&(u=!u),u}function Jx(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Pi(e,t,n,r,o,i){let s=Math.min(n,o),a=Math.max(n,o),c=Math.min(r,i),l=Math.max(r,i);return e>=s&&e<=a&&t>=c&&t<=l}function Ya(e={}){let{blockPointerEvents:t=!1}=e,n=new ht,r=({x:o,y:i,placement:s,elements:a,onClose:c,nodeId:l,tree:u})=>{let d=s?.split("-")[0],g=!1,m=null,p=null,h=typeof performance<"u"?performance.now():0;function b(v,w){let x=performance.now(),y=x-h;if(m===null||p===null||y===0)return m=v,p=w,h=x,!1;let _=v-m,S=w-p,E=_*_+S*S,O=y*y*Xx;return m=v,p=w,h=x,E<O}function R(){n.clear(),c()}return function(w){n.clear();let x=a.domReference,y=a.floating;if(!x||!y||d==null||o==null||i==null)return;let{clientX:_,clientY:S}=w,E=Ee(w),O=w.type==="mouseleave",k=de(y,E),C=de(x,E);if(k&&(g=!0,!O))return;if(C&&(g=!1,!O)){g=!0;return}if(O&&re(w.relatedTarget)&&de(y,w.relatedTarget))return;function L(){return!!(u&&Qt(u.nodesRef.current,l).length>0)}function M(){L()||R()}if(L())return;let U=x.getBoundingClientRect(),T=y.getBoundingClientRect(),A=o>T.right-T.width/2,Y=i>T.bottom-T.height/2,P=T.width>U.width,D=T.height>U.height,W=(P?U:T).left,z=(P?U:T).right,q=(D?U:T).top,te=(D?U:T).bottom;if(d==="top"&&i>=U.bottom-1||d==="bottom"&&i<=U.top+1||d==="left"&&o>=U.right-1||d==="right"&&o<=U.left+1){M();return}let N=!1;switch(d){case"top":N=Pi(_,S,W,U.top+1,z,T.bottom-1);break;case"bottom":N=Pi(_,S,W,T.top+1,z,U.bottom-1);break;case"left":N=Pi(_,S,T.right-1,te,U.left+1,q);break;case"right":N=Pi(_,S,U.right-1,te,T.left+1,q);break;default:}if(N)return;if(g&&!Jx(_,S,U)){M();return}if(!O&&b(_,S)){M();return}let V=!1;switch(d){case"top":{let H=P?xe/2:xe*4,$=P||A?o+H:o-H,G=P?o-H:A?o+H:o-H,ne=i+xe+1,le=A||P?T.bottom-xe:T.top,be=A?P?T.bottom-xe:T.top:T.bottom-xe;V=Ni(_,S,$,ne,G,ne,T.left,le,T.right,be);break}case"bottom":{let H=P?xe/2:xe*4,$=P||A?o+H:o-H,G=P?o-H:A?o+H:o-H,ne=i-xe,le=A||P?T.top+xe:T.bottom,be=A?P?T.top+xe:T.bottom:T.top+xe;V=Ni(_,S,$,ne,G,ne,T.left,le,T.right,be);break}case"left":{let H=D?xe/2:xe*4,$=D||Y?i+H:i-H,G=D?i-H:Y?i+H:i-H,ne=o+xe+1,le=Y||D?T.right-xe:T.left,be=Y?D?T.right-xe:T.left:T.right-xe;V=Ni(_,S,le,T.top,be,T.bottom,ne,$,ne,G);break}case"right":{let H=D?xe/2:xe*4,$=D||Y?i+H:i-H,G=D?i-H:Y?i+H:i-H,ne=o-xe,le=Y||D?T.left+xe:T.right,be=Y?D?T.left+xe:T.right:T.left+xe;V=Ni(_,S,ne,$,ne,G,le,T.top,be,T.bottom);break}default:}V?g||n.start(40,M):M()}};return r.__options={...e,blockPointerEvents:t},r}function fp(e,t,n){let{reference:r,floating:o}=e,i=et(t),s=io(t),a=oo(s),c=Fe(t),l=i==="y",u=r.x+r.width/2-o.width/2,d=r.y+r.height/2-o.height/2,g=r[a]/2-o[a]/2,m;switch(c){case"top":m={x:u,y:r.y-o.height};break;case"bottom":m={x:u,y:r.y+r.height};break;case"right":m={x:r.x+r.width,y:d};break;case"left":m={x:r.x-o.width,y:d};break;default:m={x:r.x,y:r.y}}let p=ut(t);return p&&(m[s]+=g*(p==="end"?1:-1)*(n&&l?-1:1)),m}async function mp(e,t){var n;t===void 0&&(t={});let{x:r,y:o,platform:i,rects:s,elements:a,strategy:c}=e,{boundary:l="clippingAncestors",rootBoundary:u="viewport",elementContext:d="floating",altBoundary:g=!1,padding:m=0}=Bt(t,e),p=yi(m),b=a[g?d==="floating"?"reference":"floating":d],R=Fn(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:l,rootBoundary:u,strategy:c})),v=d==="floating"?{x:r,y:o,width:s.floating.width,height:s.floating.height}:s.reference,w=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),x=await(i.isElement==null?void 0:i.isElement(w))&&await(i.getScale==null?void 0:i.getScale(w))||{x:1,y:1},y=Fn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:v,offsetParent:w,strategy:c}):v);return{top:(R.top-y.top+p.top)/x.y,bottom:(y.bottom-R.bottom+p.bottom)/x.y,left:(R.left-y.left+p.left)/x.x,right:(y.right-R.right+p.right)/x.x}}var Zx=50,gp=async(e,t,n)=>{let{placement:r="bottom",strategy:o="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:mp},c=await(s.isRTL==null?void 0:s.isRTL(t)),l=await s.getElementRects({reference:e,floating:t,strategy:o}),{x:u,y:d}=fp(l,r,c),g=r,m=0,p={};for(let h=0;h<i.length;h++){let b=i[h];if(!b)continue;let{name:R,fn:v}=b,{x:w,y:x,data:y,reset:_}=await v({x:u,y:d,initialPlacement:r,placement:g,strategy:o,middlewareData:p,rects:l,platform:a,elements:{reference:e,floating:t}});u=w??u,d=x??d,p[R]={...p[R],...y},_&&m<Zx&&(m++,typeof _=="object"&&(_.placement&&(g=_.placement),_.rects&&(l=_.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:o}):_.rects),{x:u,y:d}=fp(l,g,c)),h=-1)}return{x:u,y:d,placement:g,strategy:o,middlewareData:p}};var hp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,r;let{placement:o,middlewareData:i,rects:s,initialPlacement:a,platform:c,elements:l}=t,{mainAxis:u=!0,crossAxis:d=!0,fallbackPlacements:g,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:p="none",flipAlignment:h=!0,...b}=Bt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let R=Fe(o),v=et(a),w=Fe(a)===a,x=await(c.isRTL==null?void 0:c.isRTL(l.floating)),y=g||(w||!h?[no(a)]:Cd(a)),_=p!=="none";!g&&_&&y.push(...Ed(a,h,p,x));let S=[a,...y],E=await c.detectOverflow(t,b),O=[],k=((r=i.flip)==null?void 0:r.overflows)||[];if(u&&O.push(E[R]),d){let U=Sd(o,s,x);O.push(E[U[0]],E[U[1]])}if(k=[...k,{placement:o,overflows:O}],!O.every(U=>U<=0)){var C,L;let U=(((C=i.flip)==null?void 0:C.index)||0)+1,T=S[U];if(T&&(!(d==="alignment"?v!==et(T):!1)||k.every(P=>et(P.placement)===v?P.overflows[0]>0:!0)))return{data:{index:U,overflows:k},reset:{placement:T}};let A=(L=k.filter(Y=>Y.overflows[0]<=0).sort((Y,P)=>Y.overflows[1]-P.overflows[1])[0])==null?void 0:L.placement;if(!A)switch(m){case"bestFit":{var M;let Y=(M=k.filter(P=>{if(_){let D=et(P.placement);return D===v||D==="y"}return!0}).map(P=>[P.placement,P.overflows.filter(D=>D>0).reduce((D,W)=>D+W,0)]).sort((P,D)=>P[1]-D[1])[0])==null?void 0:M[0];Y&&(A=Y);break}case"initialPlacement":A=a;break}if(o!==A)return{reset:{placement:A}}}return{}}}};var bp=new Set(["left","top"]);async function Qx(e,t){let{placement:n,platform:r,elements:o}=e,i=await(r.isRTL==null?void 0:r.isRTL(o.floating)),s=Fe(n),a=ut(n),c=et(n)==="y",l=bp.has(s)?-1:1,u=i&&c?-1:1,d=Bt(t,e),{mainAxis:g,crossAxis:m,alignmentAxis:p}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof p=="number"&&(m=a==="end"?p*-1:p),c?{x:m*u,y:g*l}:{x:g*l,y:m*u}}var yp=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,r;let{x:o,y:i,placement:s,middlewareData:a}=t,c=await Qx(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(r=a.arrow)!=null&&r.alignmentOffset?{}:{x:o+c.x,y:i+c.y,data:{...c,placement:s}}}}},vp=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:r,placement:o,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:c={fn:v=>{let{x:w,y:x}=v;return{x:w,y:x}}},...l}=Bt(e,t),u={x:n,y:r},d=await i.detectOverflow(t,l),g=et(o),m=bi(g),p=u[m],h=u[g],b=(v,w)=>hi(w+d[v==="y"?"top":"left"],w,w-d[v==="y"?"bottom":"right"]);s&&(p=b(m,p)),a&&(h=b(g,h));let R=c.fn({...t,[m]:p,[g]:h});return{...R,data:{x:R.x-n,y:R.y-r,enabled:{[m]:s,[g]:a}}}}}},xp=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,r;let{x:o,y:i,placement:s,rects:a,middlewareData:c}=t,{offset:l=0,mainAxis:u=!0,crossAxis:d=!0}=Bt(e,t),g={x:o,y:i},m=et(s),p=bi(m),h=g[p],b=g[m],R=Bt(l,t),v=typeof R=="number"?{mainAxis:R,crossAxis:0}:{mainAxis:(n=R.mainAxis)!=null?n:0,crossAxis:(r=R.crossAxis)!=null?r:0};if(u){let y=p==="y"?"height":"width",_=a.reference[p]-a.floating[y]+v.mainAxis,S=a.reference[p]+a.reference[y]-v.mainAxis;h<_?h=_:h>S&&(h=S)}if(d){var w,x;let y=p==="y"?"width":"height",_=bp.has(Fe(s)),S=a.reference[m]-a.floating[y]+(_&&((w=c.offset)==null?void 0:w[m])||0)+(_?0:v.crossAxis),E=a.reference[m]+a.reference[y]+(_?0:((x=c.offset)==null?void 0:x[m])||0)-(_?v.crossAxis:0);b<S?b=S:b>E&&(b=E)}return{[p]:h,[m]:b}}}},wp=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:r,platform:o,elements:i}=t,{apply:s=()=>{},...a}=Bt(e,t),c=await o.detectOverflow(t,a),l=Fe(n),u=ut(n),d=et(n)==="y",{width:g,height:m}=r.floating,p,h;l==="top"||l==="bottom"?(p=l,h=u===(await(o.isRTL==null?void 0:o.isRTL(i.floating))?"start":"end")?"left":"right"):(h=l,p=u==="end"?"top":"bottom");let b=m-c.top-c.bottom,R=g-c.left-c.right,v=gn(m-c[p],b),w=gn(g-c[h],R),x=t.middlewareData.shift,y=!x,_=v,S=w;x!=null&&x.enabled.x&&(S=R),x!=null&&x.enabled.y&&(_=b),y&&!u&&(d?S=g-2*Pt(c.left,c.right):_=m-2*Pt(c.top,c.bottom)),await s({...t,availableWidth:S,availableHeight:_});let E=await o.getDimensions(i.floating);return g!==E.width||m!==E.height?{reset:{rects:!0}}:{}}}};function Sp(e){let t=De(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=we(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r,a=hn(n)!==i||hn(r)!==s;return a&&(n=i,r=s),{width:n,height:r,$:a}}function Xa(e){return re(e)?e:e.contextElement}function Sr(e){let t=Xa(e);if(!we(t))return jt(1);let n=t.getBoundingClientRect(),{width:r,height:o,$:i}=Sp(t),s=(i?hn(n.width):n.width)/r,a=(i?hn(n.height):n.height)/o;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var ew=jt(0);function Cp(e){let t=he(e);return!ai()||!t.visualViewport?ew:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function tw(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===he(e)}function $n(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let o=e.getBoundingClientRect(),i=Xa(e),s=jt(1);t&&(r?re(r)&&(s=Sr(r)):s=Sr(e));let a=tw(i,n,r)?Cp(i):jt(0),c=(o.left+a.x)/s.x,l=(o.top+a.y)/s.y,u=o.width/s.x,d=o.height/s.y;if(i&&r){let g=he(i),m=re(r)?he(r):r,p=g,h=ci(p);for(;h&&m!==p;){let b=Sr(h),R=h.getBoundingClientRect(),v=De(h),w=R.left+(h.clientLeft+parseFloat(v.paddingLeft))*b.x,x=R.top+(h.clientTop+parseFloat(v.paddingTop))*b.y;c*=b.x,l*=b.y,u*=b.x,d*=b.y,c+=w,l+=x,p=he(h),h=ci(p)}}return Fn({width:u,height:d,x:c,y:l})}function Ai(e,t){let n=Zr(e).scrollLeft;return t?t.left+n:$n(Vt(e)).left+n}function Ep(e,t){let n=e.getBoundingClientRect(),r=n.left+t.scrollLeft-Ai(e,n),o=n.top+t.scrollTop;return{x:r,y:o}}function nw(e){let{elements:t,rect:n,offsetParent:r,strategy:o}=e,i=o==="fixed",s=Vt(r),a=t?Jr(t.floating):!1;if(r===s||a&&i)return n;let c={scrollLeft:0,scrollTop:0},l=jt(1),u=jt(0),d=we(r);if((d||!i)&&((Ln(r)!=="body"||Xr(s))&&(c=Zr(r)),d)){let m=$n(r);l=Sr(r),u.x=m.x+r.clientLeft,u.y=m.y+r.clientTop}let g=s&&!d&&!i?Ep(s,c):jt(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+g.x,y:n.y*l.y-c.scrollTop*l.y+u.y+g.y}}function rw(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function ow(e){let t=Zr(e),n=e.ownerDocument.body,r=Pt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),o=Pt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Ai(e),s=-t.scrollTop;return De(n).direction==="rtl"&&(i+=Pt(e.clientWidth,n.clientWidth)-r),{width:r,height:o,x:i,y:s}}var iw=25;function sw(e,t,n){n===void 0&&(n="viewport");let r=n==="layoutViewport",o=he(e),i=Vt(e),s=o.visualViewport,a=i.clientWidth,c=i.clientHeight,l=0,u=0;if(s){let g=!ai()||t==="fixed";r?g||(l=-s.offsetLeft,u=-s.offsetTop):(a=s.width,c=s.height,g&&(l=s.offsetLeft,u=s.offsetTop))}if(Ai(i)<=0){let g=i.ownerDocument,m=g.body,p=getComputedStyle(m),h=g.compatMode==="CSS1Compat"&&parseFloat(p.marginLeft)+parseFloat(p.marginRight)||0,b=Math.abs(i.clientWidth-m.clientWidth-h),R=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;R<=iw&&(a-=R)}return{width:a,height:c,x:l,y:u}}function aw(e,t){let n=$n(e,!0,t==="fixed"),r=n.top+e.clientTop,o=n.left+e.clientLeft,i=Sr(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,c=o*i.x,l=r*i.y;return{width:s,height:a,x:c,y:l}}function _p(e,t,n){let r;if(t==="viewport"||t==="layoutViewport")r=sw(e,n,t);else if(t==="document")r=ow(Vt(e));else if(re(t))r=aw(t,n);else{let o=Cp(e);r={x:t.x-o.x,y:t.y-o.y,width:t.width,height:t.height}}return Fn(r)}function cw(e,t){let n=t.get(e);if(n)return n;let r=fn(e,[],!1).filter(a=>re(a)&&Ln(a)!=="body"),o=null,i=De(e).position==="fixed",s=i?lt(e):e;for(;re(s)&&!yt(s);){let a=De(s),c=si(s),l=o?o.position:i?"fixed":"";!c&&(l==="fixed"||l==="absolute"&&a.position==="static")?r=r.filter(d=>d!==s):o=a,s=lt(s)}return t.set(e,r),r}function lw(e){let{element:t,boundary:n,rootBoundary:r,strategy:o}=e,s=[...n==="clippingAncestors"?Jr(t)?[]:cw(t,this._c):[].concat(n),r],a=_p(t,s[0],o),c=a.top,l=a.right,u=a.bottom,d=a.left;for(let g=1;g<s.length;g++){let m=_p(t,s[g],o);c=Pt(m.top,c),l=gn(m.right,l),u=gn(m.bottom,u),d=Pt(m.left,d)}return{width:l-d,height:u-c,x:d,y:c}}function uw(e){let{width:t,height:n}=Sp(e);return{width:t,height:n}}function dw(e,t,n){let r=we(t),o=Vt(t),i=n==="fixed",s=$n(e,!0,i,t),a={scrollLeft:0,scrollTop:0},c=jt(0);if((r||!i)&&((Ln(t)!=="body"||Xr(o))&&(a=Zr(t)),r)){let g=$n(t,!0,i,t);c.x=g.x+t.clientLeft,c.y=g.y+t.clientTop}!r&&o&&(c.x=Ai(o));let l=o&&!r&&!i?Ep(o,a):jt(0),u=s.left+a.scrollLeft-c.x-l.x,d=s.top+a.scrollTop-c.y-l.y;return{x:u,y:d,width:s.width,height:s.height}}function Ga(e){return De(e).position==="static"}function Rp(e,t){if(!we(e)||De(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Vt(e)===n&&(n=n.ownerDocument.body),n}function Tp(e,t){let n=he(e);if(Jr(e))return n;if(!we(e)){let o=lt(e);for(;o&&!yt(o);){if(re(o)&&!Ga(o))return o;o=lt(o)}return n}let r=Rp(e,t);for(;r&&Qu(r)&&Ga(r);)r=Rp(r,t);return r&&yt(r)&&Ga(r)&&!si(r)?n:r||ed(e)||n}var pw=async function(e){let t=this.getOffsetParent||Tp,n=this.getDimensions,r=await n(e.floating);return{reference:dw(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function fw(e){return De(e).direction==="rtl"}var Ja={convertOffsetParentRelativeRectToViewportRelativeRect:nw,getDocumentElement:Vt,getClippingRect:lw,getOffsetParent:Tp,getElementRects:pw,getClientRects:rw,getDimensions:uw,getScale:Sr,isElement:re,isRTL:fw};function kp(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function mw(e,t,n){let r=null,o,i=Vt(e);function s(){var u;clearTimeout(o),(u=r)==null||u.disconnect(),r=null}function a(u,d){u===void 0&&(u=!1),d===void 0&&(d=1),s();let g=e.getBoundingClientRect(),{left:m,top:p,width:h,height:b}=g;if(u||t(),!h||!b)return;let R=ro(p),v=ro(i.clientWidth-(m+h)),w=ro(i.clientHeight-(p+b)),x=ro(m),_={rootMargin:-R+"px "+-v+"px "+-w+"px "+-x+"px",threshold:Pt(0,gn(1,d))||1},S=!0;function E(O){let k=O[0].intersectionRatio;if(!kp(g,e.getBoundingClientRect()))return a();if(k!==d){if(!S)return a();k?a(!1,k):o=setTimeout(()=>{a(!1,1e-7)},1e3)}S=!1}try{r=new IntersectionObserver(E,{..._,root:i.ownerDocument})}catch{r=new IntersectionObserver(E,_)}r.observe(e)}let c=he(e),l=()=>a(n);return c.addEventListener("resize",l),a(!0),()=>{c.removeEventListener("resize",l),s()}}function uo(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:o=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:c=!1}=r,l=Xa(e),u=o||i?[...l?fn(l):[],...t?fn(t):[]]:[];u.forEach(R=>{o&&R.addEventListener("scroll",n),i&&R.addEventListener("resize",n)});let d=l&&a?mw(l,n,i):null,g=-1,m=null;s&&(m=new ResizeObserver(R=>{let[v]=R;v&&v.target===l&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var w;(w=m)==null||w.observe(t)})),n()}),l&&!c&&m.observe(l),t&&m.observe(t));let p,h=c?$n(e):null;c&&b();function b(){let R=$n(e);h&&!kp(h,R)&&n(),h=R,p=requestAnimationFrame(b)}return n(),()=>{var R;u.forEach(v=>{o&&v.removeEventListener("scroll",n),i&&v.removeEventListener("resize",n)}),d?.(),(R=m)==null||R.disconnect(),m=null,c&&cancelAnimationFrame(p)}}var Np=yp;var Pp=vp,Ap=hp,Op=wp;var Ip=xp,Oi=(e,t,n)=>{let r=new Map,o=n??{},i={...Ja,...o.platform,_c:r};return gp(e,t,{...o,platform:i})};var Ne=f(I(),1),Mp=f(I(),1),Dp=f(un(),1),hw=typeof document<"u",bw=function(){},Ii=hw?Mp.useLayoutEffect:bw;function Li(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,r,o;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(r=n;r--!==0;)if(!Li(e[r],t[r]))return!1;return!0}if(o=Object.keys(e),n=o.length,n!==Object.keys(t).length)return!1;for(r=n;r--!==0;)if(!{}.hasOwnProperty.call(t,o[r]))return!1;for(r=n;r--!==0;){let i=o[r];if(!(i==="_owner"&&e.$$typeof)&&!Li(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Fp(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Lp(e,t){let n=Fp(e);return Math.round(t*n)/n}function Za(e){let t=Ne.useRef(e);return Ii(()=>{t.current=e}),t}function Vp(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:r=[],platform:o,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:c,open:l}=e,[u,d]=Ne.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,m]=Ne.useState(r);Li(g,r)||m(r);let[p,h]=Ne.useState(null),[b,R]=Ne.useState(null),v=Ne.useCallback(P=>{P!==_.current&&(_.current=P,h(P))},[]),w=Ne.useCallback(P=>{P!==S.current&&(S.current=P,R(P))},[]),x=i||p,y=s||b,_=Ne.useRef(null),S=Ne.useRef(null),E=Ne.useRef(u),O=c!=null,k=Za(c),C=Za(o),L=Za(l),M=Ne.useCallback(()=>{if(!_.current||!S.current)return;let P={placement:t,strategy:n,middleware:g};C.current&&(P.platform=C.current),Oi(_.current,S.current,P).then(D=>{let W={...D,isPositioned:L.current!==!1};U.current&&!Li(E.current,W)&&(E.current=W,Dp.flushSync(()=>{d(W)}))})},[g,t,n,C,L]);Ii(()=>{l===!1&&E.current.isPositioned&&(E.current.isPositioned=!1,d(P=>({...P,isPositioned:!1})))},[l]);let U=Ne.useRef(!1);Ii(()=>(U.current=!0,()=>{U.current=!1}),[]),Ii(()=>{if(x&&(_.current=x),y&&(S.current=y),x&&y){if(k.current)return k.current(x,y,M);M()}},[x,y,M,k,O]);let T=Ne.useMemo(()=>({reference:_,floating:S,setReference:v,setFloating:w}),[v,w]),A=Ne.useMemo(()=>({reference:x,floating:y}),[x,y]),Y=Ne.useMemo(()=>{let P={position:n,left:0,top:0};if(!A.floating)return P;let D=Lp(A.floating,u.x),W=Lp(A.floating,u.y);return a?{...P,transform:"translate("+D+"px, "+W+"px)",...Fp(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:D,top:W}},[n,a,A.floating,u.x,u.y]);return Ne.useMemo(()=>({...u,update:M,refs:T,elements:A,floatingStyles:Y}),[u,M,T,A,Y])}var Qa=(e,t)=>{let n=Np(e);return{name:n.name,fn:n.fn,options:[e,t]}},ec=(e,t)=>{let n=Pp(e);return{name:n.name,fn:n.fn,options:[e,t]}},tc=(e,t)=>({fn:Ip(e).fn,options:[e,t]}),nc=(e,t)=>{let n=Ap(e);return{name:n.name,fn:n.fn,options:[e,t]}},rc=(e,t)=>{let n=Op(e);return{name:n.name,fn:n.fn,options:[e,t]}};var Mi=class extends yn{setState(t){}update(t){}set(t,n){}notifyAll(){}};var Fi="ArrowUp",Vi="ArrowDown",ji="ArrowLeft",Bi="ArrowRight",Ui="Home",$i="End";var Bp=new Set([Fi,Vi,ji,Bi,Ui,$i]),yw="Shift",Up=[yw,"Control","Alt","Meta"];function vw(e){return we(e)&&e.tagName==="INPUT"}function oc(e){return!!(vw(e)&&e.selectionStart!=null||we(e)&&e.tagName==="TEXTAREA")}function ic(e,t,n,r){if(!e||!t||!t.scrollTo)return;let o=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&r!=="vertical"){let c=jp(e,t,"left"),l=Di(e),u=Di(t);n==="ltr"&&(c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight?o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight:c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft&&(o=c-u.scrollMarginLeft-l.scrollPaddingLeft)),n==="rtl"&&(c-u.scrollMarginLeft<e.scrollLeft+l.scrollPaddingLeft?o=c-u.scrollMarginLeft-l.scrollPaddingLeft:c+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-l.scrollPaddingRight&&(o=c+t.offsetWidth+u.scrollMarginRight-e.clientWidth+l.scrollPaddingRight))}if(a&&r!=="horizontal"){let c=jp(e,t,"top"),l=Di(e),u=Di(t);c-u.scrollMarginTop<e.scrollTop+l.scrollPaddingTop?i=c-u.scrollMarginTop-l.scrollPaddingTop:c+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-l.scrollPaddingBottom&&(i=c+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+l.scrollPaddingBottom)}e.scrollTo({left:o,top:i,behavior:"auto"})}function jp(e,t,n){let r=n==="left"?"offsetLeft":"offsetTop",o=0;for(;t.offsetParent&&(o+=t[r],t.offsetParent!==e);)t=t.offsetParent;return o}function Di(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}function Hi(e){return cn(19)?e:e?"true":void 0}var $p=f(I(),1);function Hp(e,t){let n=$p.useRef(e),r=F(t);j(()=>{n.current!==e&&r(n.current),n.current=e},[e,r])}var zi=f(I(),1);var zp="data-valid",Wp="data-invalid";var Hn={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},xw={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},qp={disabled:!1,...xw},vt={valid(e){return e===null?null:e?{[zp]:""}:{[Wp]:""}}};var ww={invalid:void 0,name:void 0,validityData:{state:Hn,errors:[],error:"",value:"",initialValue:null},setValidityData:ue,disabled:void 0,setTouched:ue,setDirty:ue,setFilled:ue,setFocused:ue,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:qp,registerFieldControl:ue,validation:{getValidationProps:(e,t=ge)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:ue,getInputControl:()=>null,commit:async()=>{},change:ue}},sc=zi.createContext(ww);function We(e=!0){let t=zi.useContext(sc);if(t.setValidityData===ue&&!e)throw new Error(ke(28));return t}function Yp(e,t,n,r,o=!0,i){let{registerFieldControl:s}=We(),a=ye(()=>Symbol());j(()=>{let c=a.current;if(!o){s(c,void 0);return}s(c,{controlRef:e,getValue:r,id:t,name:i,value:n})},[e,o,r,t,i,s,a,n]),j(()=>{let c=a.current;return()=>{s(c,void 0)}},[s,a])}var Wi=f(I(),1);var _w=Wi.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:ue,validationMode:"onSubmit",submitCountRef:{current:0}});function $t(){return Wi.useContext(_w)}var cc=f(I(),1);var Ki=f(I(),1);var ac=Ki.createContext({controlId:void 0,registerControlId:ue,resetControlId:ue,labelId:void 0,setLabelId:ue,messageIds:[],setMessageIds:ue,getDescriptionProps:e=>e});function Ke(){return Ki.useContext(ac)}function Gp(e={}){let{id:t,enabled:n=!0}=e,{controlId:r,registerControlId:o,resetControlId:i}=Ke(),s=He(),a=ye(()=>Symbol()),c=cc.useRef(!1),l=cc.useRef(!1),u=F(()=>{!c.current||o===ue||(c.current=!1,o(a.current,void 0))});return j(()=>{if(!n||o===ue){u();return}let d;if(t!==void 0)l.current=!0,d=t;else if(l.current)d=s;else{i();return}if(d===void 0){u();return}c.current=!0,o(a.current,d)},[t,n,o,i,s,a,u]),j(()=>u,[u]),(n?r:void 0)??t??s}var qi=f(I(),1),lc=qi.createContext(void 0);function xn(){return qi.useContext(lc)?.direction??"ltr"}function Xp(e,t,n){let{setFocused:r,focusOwnerRef:o}=We(),i=F(s=>{(s?!e:o.current===i)&&(o.current=s&&i,n?.(s),r(s))});return j(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var dt=f(I(),1);var xt=f(I(),1);function Jp(e){let{nodeId:t,externalTree:n,rootContext:r}=e,o=r.useState("referenceElement"),i=r.useState("floatingElement"),s=r.useState("domReferenceElement"),a=r.useState("open"),c=r.useState("floatingId"),[l,u]=xt.useState(null),d=xt.useRef(null),g=bn(n),m=xt.useMemo(()=>({reference:o,floating:i,domReference:s}),[o,i,s]),p=Vp({...e,elements:{...m,...l&&{reference:l}}}),h=xt.useCallback(w=>{let x=re(w)?{getBoundingClientRect:()=>w.getBoundingClientRect(),getClientRects:()=>w.getClientRects(),contextElement:w}:w;u(x),p.refs.setReference(x)},[p.refs]),b=xt.useMemo(()=>({...p.refs,setPositionReference:h,domReference:d}),[p.refs,h]),R=xt.useMemo(()=>({...p.elements,domReference:s}),[p.elements,s]),v=xt.useMemo(()=>({...p,dataRef:r.context.dataRef,open:a,onOpenChange:r.setOpen,events:r.context.events,floatingId:c,refs:b,elements:R,nodeId:t,rootStore:r}),[p,b,R,t,r,a,c]);return j(()=>{s&&(d.current=s)},[s]),j(()=>{r.context.dataRef.current.floatingContext=v;let w=g?.nodesRef.current.find(x=>x.id===t);w&&(w.context=v)}),xt.useMemo(()=>({...p,context:v,refs:b,elements:R,rootStore:r}),[p,b,R,v,r])}var Rw=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:r,placement:o,rects:i,platform:s,elements:a,middlewareData:c}=t,{element:l,padding:u=0}=Bt(e,t)||{};if(l==null)return{};let d=yi(u),g={x:n,y:r},m=io(o),p=oo(m),h=await s.getDimensions(l),b=m==="y",R=b?"top":"left",v=b?"bottom":"right",w=b?"clientHeight":"clientWidth",x=i.reference[p]+i.reference[m]-g[m]-i.floating[p],y=g[m]-i.reference[m],_=a.floating[w]||i.floating[p],S=x/2-y/2,E=_/2-h[p]/2-1,O=Math.min(d[R],E),k=Math.min(d[v],E),C=O,L=_-h[p]-k,M=_/2-h[p]/2+S,U=hi(C,M,L),T=!c.arrow&&ut(o)!=null&&M!==U&&i.reference[p]/2-(M<C?O:k)-h[p]/2<0,A=T?M<C?M-C:M-L:0;return{[m]:g[m]+A,data:{[m]:U,centerOffset:M-U-A,...T&&{alignmentOffset:A}},reset:T}}}),Zp=(e,t)=>{let{name:n,fn:r}=Rw(e);return{name:n,fn:r,options:[e,t]}};var Qp={name:"hide",async fn(e){let{width:t,height:n,x:r,y:o}=e.rects.reference,i=t===0&&n===0&&r===0&&o===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var Cr={sideX:"left",sideY:"top"};var Yi="--available-width",Gi="--available-height",ef="--anchor-width",tf="--anchor-height",nf="--transform-origin",rf="--positioner-width",of="--positioner-height";var af=Yi,cf=Gi;function df(e,t,n){let r=e==="inline-start"||e==="inline-end";return{top:"top",right:r?n?"inline-start":"inline-end":"right",bottom:"bottom",left:r?n?"inline-end":"inline-start":"left"}[t]}function lf(e,t,n){let{rects:r,placement:o}=e;return{side:df(t,Fe(o),n),align:ut(o)||"center",anchor:{width:r.reference.width,height:r.reference.height},positioner:{width:r.floating.width,height:r.floating.height}}}function pf(e){return Sw(e,Jp)}function Sw(e,t){let{anchor:n,positionMethod:r="absolute",side:o="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:c,collisionPadding:l=5,sticky:u=!1,arrowPadding:d=5,disableAnchorTracking:g=!1,inline:m,keepMounted:p=!1,floatingRootContext:h,mounted:b,collisionAvoidance:R,shift:v,nodeId:w,adaptiveOrigin:x,lazyFlip:y=!1,externalTree:_}=e,S=R.side||"flip",E=R.align||"flip",O=R.fallbackAxisSide||"end",k=v?.crossAxis??!1,C=v?.rootBoundary,L=typeof n=="function"?n:void 0,M=F(L),U=L?M:n,T=Qe(n),A=Qe(b),P=xn()==="rtl",[D,W]=dt.useState(null);!b&&D!==null&&W(null);let z=y==="placement",q=D?Fe(D):null,te=D&&z?ut(D)||"center":null,N=q||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":P?"left":"right","inline-start":P?"right":"left"}[o],V=te||s,H=V==="center"?N:`${N}-${V}`,$=l;typeof $=="number"?$={top:$,right:$,bottom:$,left:$}:$&&($={top:$.top||0,right:$.right||0,bottom:$.bottom||0,left:$.left||0});let G=1,ne=o==="bottom"?G:0,le=o==="top"?G:0,be=o==="right"?G:0,oe=o==="left"?G:0,me={boundary:c==="clipping-ancestors"?"clippingAncestors":c,padding:$},Se=dt.useRef(null),it=Qe(i),Ie=Qe(a),Mt=typeof i!="function"?i:0,on=typeof a!="function"?a:0,st=[];m&&st.push(m),st.push(Qa(pe=>{let ct=lf(pe,o,P),gt=typeof it.current=="function"?it.current(ct):it.current,Ze=typeof Ie.current=="function"?Ie.current(ct):Ie.current;return{mainAxis:gt,crossAxis:Ze,alignmentAxis:Ze}},[Mt,on,P,o]));let Fo=E==="none"&&S!=="shift",Vo=!Fo&&(u||k||S==="shift"),jo=S==="none"?null:nc({...me,padding:{top:$.top+G+ne,right:$.right+G+oe,bottom:$.bottom+G+le,left:$.left+G+be},mainAxis:!k&&S==="flip",crossAxis:E==="flip"?"alignment":!1,fallbackAxisSideDirection:O}),Bo=Fo?null:ec({...me,rootBoundary:C,mainAxis:E!=="none",crossAxis:Vo,limiter:u||k?void 0:tc(pe=>{if(!Se.current)return{};let{width:ct,height:gt}=Se.current.getBoundingClientRect(),Ze=et(Fe(pe.placement)),sn=Ze==="y"?ct:gt,Et=Ze==="y"?$.left+$.right:$.top+$.bottom;return{offset:sn/2+Et/2}})},[me,u,k,C,$,E]);S==="shift"||E==="shift"||V==="center"?st.push(Bo,jo):st.push(jo,Bo),st.push(rc({...me,apply({elements:{floating:pe},availableWidth:ct,availableHeight:gt,rects:Ze}){if(!A.current)return;let sn=pe.style;sn.setProperty(af,`${ct}px`),sn.setProperty(cf,`${gt}px`);let Et=he(pe).devicePixelRatio||1,{x:Ko,y:lr,width:qo,height:an}=Ze.reference,$r=(Math.round((Ko+qo)*Et)-Math.round(Ko*Et))/Et,Hr=(Math.round((lr+an)*Et)-Math.round(lr*Et))/Et;sn.setProperty(ef,`${$r}px`),sn.setProperty(tf,`${Hr}px`)}}),Zp(pe=>({element:Se.current||Ce(pe.elements.floating).createElement("div"),padding:Se.current?d:0}),[d]),{name:"transformOrigin",fn(pe){let{elements:{floating:ct},middlewareData:gt,placement:Ze,platform:sn,rects:Et,y:Ko}=pe,lr=Fe(Ze),qo=ut(Ze),an=et(lr)==="y",$r=Se.current,Hr=typeof i=="function"?i(lf(pe,o,P)):i,Yo;if(!$r&&qo&&Math.abs(an?gt.shift?.x||0:gt.shift?.y||0)<=1)Yo=qo==="start"===(an&&sn.isRTL?.(ct)===!0)?"100%":"0%";else{let dy=an?gt.arrow?.x||0:gt.arrow?.y||0,py=an?$r?.clientWidth||0:$r?.clientHeight||0;Yo=`${dy+py/2}px`}let Ys=lr==="top"||lr==="left"?`calc(100% + ${Hr}px)`:`${-Hr}px`;return Vo&&an&&Math.abs(gt.shift?.y||0)>Hr&&(Ys=`${Et.reference.y+Et.reference.height/2-Ko}px`),ct.style.setProperty(nf,an?`${Yo} ${Ys}`:`${Ys} ${Yo}`),{}}},Qp,x),j(()=>{!b&&h&&h.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,h]);let Br=dt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:X,elements:Q,x:je,y:Be,middlewareData:ft,update:kn,placement:Dt,context:at,isPositioned:mt,floatingStyles:Ur}=t({rootContext:h,open:p?b:void 0,placement:H,middleware:st,strategy:r,whileElementsMounted:p?void 0:(...pe)=>uo(...pe,Br),nodeId:w,externalTree:_}),{sideX:Uo,sideY:$o}=ft.adaptiveOrigin||Cr,ar=mt?r:"fixed",Ho=dt.useMemo(()=>{let pe;return mt?x?pe={position:ar,[Uo]:je,[$o]:Be}:pe={...Ur,position:ar}:pe={position:ar,top:0,left:0},pe[af]="100vw",pe[cf]="100vh",mt||(pe.opacity=0),pe},[x,ar,Uo,je,$o,Be,Ur,mt]),cr=dt.useRef(null);j(()=>{if(!b)return;let pe=T.current,ct=typeof pe=="function"?pe():pe,Ze=(uf(ct)?ct.current:ct)||null||null;Ze!==cr.current&&(X.setPositionReference(Ze),cr.current=Ze)},[b,X,U,T]),dt.useEffect(()=>{if(!b)return;let pe=T.current;typeof pe!="function"&&uf(pe)&&pe.current!==cr.current&&(X.setPositionReference(pe.current),cr.current=pe.current)},[b,X,U,T]),dt.useEffect(()=>{if(p&&b&&Q.reference&&Q.floating)return uo(Q.reference,Q.floating,kn,Br)},[p,b,Q,kn,Br]);let Nn=Fe(Dt),zo=df(o,Nn,P),Wo=ut(Dt)||"center",mu=!!ft.hide?.referenceHidden;j(()=>{y&&b&&mt&&(Nn!==N||z&&Wo!==V)&&W(Dt)},[y,z,b,mt,Dt,Nn,Wo,N,V]);let gu=dt.useMemo(()=>({position:"absolute",top:ft.arrow?.y,left:ft.arrow?.x}),[ft.arrow]),hu=ft.arrow?.centerOffset!==0;return dt.useMemo(()=>({positionerStyles:Ho,arrowStyles:gu,arrowRef:Se,arrowUncentered:hu,side:zo,align:Wo,physicalSide:Nn,anchorHidden:mu,refs:X,context:at,isPositioned:mt,update:kn}),[Ho,gu,Se,hu,zo,Wo,Nn,mu,X,at,mt,kn])}function uf(e){return e!=null&&"current"in e}function Xi(e){return e==="starting"?Td:ge}function ff(e,t,{styles:n,transitionStatus:r,props:o,refs:i,hidden:s,inert:a=!1}){let c={...n};return a&&(c.pointerEvents="none"),se("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:c},Xi(r),o],stateAttributesMapping:eo})}var mf=f(I(),1);var uc=mf.forwardRef(function(t,n){let{render:r,className:o,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:c,...l}=t,{getButtonProps:u,buttonRef:d}=Qr({disabled:i,focusableWhenDisabled:s,native:a});return se("button",t,{state:{disabled:i},ref:[n,d],props:[l,u]})});var Ji=f(I(),1),dc=Ji.createContext({disabled:!1});function Zi(){return Ji.useContext(dc)}var en=f(I(),1);function zn(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var pc=Object.keys(Hn);function Cw(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function gf(e,t){let n=null;for(let r of e.keys())if(Cw(r,t)){if(!r.validity.valid)return r;n??=r}return n}function hf(e){return{...Hn,valid:!e,customError:e}}function fc(e){return e&&e.validationMessage?[e.validationMessage]:[]}function bf(e){let{elementRef:t,formRef:n}=$t(),{setValidityData:r,validate:o,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:c,state:l,shouldValidateOnChange:u,validationMode:d,registeredFieldIdRef:g}=e,{controlId:m,getDescriptionProps:p}=Ke(),h=$e(),b=en.useRef(null),R=ye(()=>new Map).current,v=en.useRef(0),w=en.useRef(null),x=en.useCallback((O,k)=>(R.set(O,k),()=>{R.delete(O)}),[R]),y=F(()=>{let O=gf(R,t.current);return O&&R.get(O)?.controlRef.current||null}),_=F(async(O,k=!1)=>{v.current+=1;let C=v.current;function L(N,V=a){let H=g.current??m;if(H==null)return;let $=n.current.fields.get(H);if(!$)return;let G=zn(N,V);n.current.fields.set(H,{...$,validityData:G})}function M(N,V){let H=N.valid===!1?V:[];return{value:O,state:N,error:H[0]??"",errors:H,initialValue:i.initialValue}}function U(N,V){let H=N.validity.customError?N.validationMessage:"",$=V.replace(/\r\n?/g,`
`);N.setCustomValidity($),w.current=[N,$,H]}function T(){let N=w.current;w.current=null,N&&(!N[0].willValidate||N[0].validationMessage===N[1])&&N[0].setCustomValidity(N[2])}function A(N,V,H){let $=M(N,V);L($,H),r($)}function Y(N){let V=pc.reduce(($,G)=>($[G]=N.validity[G],$),{}),H=!1;for(let $ of pc)if($!=="valid"){if($==="valueMissing"&&V[$])H=!0;else if(V[$])return V}return H&&!c.current&&(V.valid=!0,V.valueMissing=!1),V}function P(){return R.size>0?gf(R,t.current):b.current}let D=P();function W(){return D=P(),D?.willValidate?Y(D):hf(!1)}if(k){if(l.valid!==!1||!D)return;if(!D.validity.valueMissing){T();let N=P(),V=N?.validity.customError?fc(N):[];A(hf(V.length>0),V,!1);return}for(let N of pc)if(N!=="valid"&&N!=="valueMissing"&&N!=="customError"&&D.validity[N])return}h.clear(),T();let z=W(),q=fc(D),te=u();if(q.length===0||te){let N=Array.from(n.current.fields.values()).reduce(($,G)=>(G.name&&($[G.name]=G.getValue()),$),{}),V=o(O,N),H;if(typeof V=="object"&&V!==null&&"then"in V){if(z.valid===!1?A(z,q):(d==="onSubmit"||!i.state.customError)&&(z.valid=null,A(z,q)),H=await V,C!==v.current)return;z=W()}else H=V;q=H?[].concat(H).filter(Boolean):[],q.length>0?(z.valid=!1,z.customError=!0,D?.willValidate&&U(D,q.join(`
`))):q=fc(D)}A(z,q)}),S=F((O,k=!1)=>{if(h.clear(),v.current+=1,k)return;let C=u();C&&O!==""&&s?h.start(s,()=>{_(O)}):_(O,!C)}),E=en.useCallback((O,k={})=>ve(p(k),l.valid===!1&&!l.disabled&&!O?{"aria-invalid":!0}:ge),[p,l.disabled,l.valid]);return en.useMemo(()=>({getValidationProps:E,inputRef:b,registeredInputs:R,registerInput:x,getInputControl:y,commit:_,change:S}),[E,R,x,y,_,S])}function yf(e,t){let n=He(e);return j(()=>(t(n),()=>{t(r=>r===n?void 0:r)}),[n,t]),n}function vf(e={}){let{id:t,fallbackControlId:n,native:r=!1,setLabelId:o,focusControl:i}=e,{controlId:s,setLabelId:a}=Ke(),c=F(m=>{a(m),o?.(m)}),l=yf(t,c),u=s??n;function d(m){if(i){i(m,u);return}if(!u)return;let p=Ew(m.currentTarget,u);we(p)&&Tw(p)}function g(m){let p=Ee(m.nativeEvent);Zt(p,"button,input,select,textarea")||(!m.defaultPrevented&&m.detail>1&&m.preventDefault(),!r&&d(m))}return r?{id:l,htmlFor:u,onMouseDown:g}:{id:l,onClick:g,onPointerDown(m){m.preventDefault()}}}function Ew(e,t){let n=e.getRootNode();for(;Xt(n);){let r=n.getElementById(t);if(r)return r;n=n.host.getRootNode()}return Ce(e).getElementById(t)}function Tw(e){e.focus({focusVisible:!0})}var xf=f(I(),1);function wf(e={}){let{highlightItemOnHover:t,highlightedIndex:n,onHighlightedIndexChange:r}=br(),{ref:o,index:i}=ri(e),s=n===i,a=xf.useRef(null),c=Pn(o,a);return{compositeProps:{tabIndex:s?0:-1,onFocus(){r(i)},onMouseMove(){let u=a.current;if(!t||!u)return;let d=u.hasAttribute("disabled")||u.ariaDisabled==="true";!s&&!d&&u.focus()}},compositeRef:c,index:i}}var Ve=f(I(),1),Of=f(un(),1);var _f=f(I(),1);function Rf(e){let[t,n]=_f.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var ts=f(I(),1);function Er(e){let t=De(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,o=we(e),i=o?e.offsetWidth:n,s=o?e.offsetHeight:r;return(hn(n)!==i||hn(r)!==s)&&(n=i,r=s),{width:n,height:r}}var po="--popup-width",fo="--popup-height";function Ef(e){let{popupElement:t,positionerElement:n,content:r,mounted:o,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:c}=e,l=fr(t,!0),u=dr(),d=ts.useRef(null),g=F(i),m=F(s),p=ts.useMemo(()=>kw(a,c),[a,c]);j(()=>{if(!o){d.current=null;return}if(!t||!n)return;let h=Cf(t,p);mc(t,"auto");let b=es(t,"position","static"),R=es(t,"transform","none"),v=es(t,"scale","1"),w=Cf(n,{[Yi]:"max-content",[Gi]:"max-content"});function x(){b(),R(),w(),v()}if(g?.(),d.current===null){Qi(n,"max-content");let E=Er(t);return d.current=E,Qi(n,E),x(),m?.(null,E),h}Qi(n,"max-content");let y=d.current,_=Er(t);d.current=_,mc(t,y),x(),m?.(y,_),Qi(n,_);let S=new AbortController;return u.request(()=>{mc(t,_),l(()=>{t.style.setProperty(po,"auto"),t.style.setProperty(fo,"auto")},S.signal)}),()=>{S.abort(),u.cancel(),h()}},[r,t,n,l,u,o,g,m,p])}function kw(e,t){let n=e==="top",r=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!r?ge:{position:"absolute",[n?"bottom":"top"]:"0",[r?"right":"left"]:"0"}}function es(e,t,n){let r=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,r)}}function Cf(e,t){let n=[];for(let[r,o]of Object.entries(t))n.push(es(e,r,o));return n.length?()=>{n.forEach(r=>r())}:ue}function mc(e,t){let n=t==="auto"?"auto":`${t.width}px`,r=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(po,n),e.style.setProperty(fo,r)}function Qi(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,r=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(rf,n),e.style.setProperty(of,r)}var Tf=f(I(),1);var kf=f(B(),1),ns=function(t){let{direction:n="ltr"}=t,r=Tf.useMemo(()=>({direction:n}),[n]);return(0,kf.jsx)(lc.Provider,{value:r,children:t.children})};var Nf={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:r},elements:{floating:o},platform:i,strategy:s,placement:a}=e,c=he(o),l=c.getComputedStyle(o);if(!(l.transitionDuration!=="0s"&&l.transitionDuration!==""))return{x:t,y:n,data:Cr};let d=await i.getOffsetParent?.(o),g={width:0,height:0};if(s==="fixed"&&c?.visualViewport)g={width:c.visualViewport.width,height:c.visualViewport.height};else if(d===c){let v=Ce(o);g={width:v.documentElement.clientWidth,height:v.documentElement.clientHeight}}else await i.isElement?.(d)&&(g=await i.getDimensions(d));let m=Fe(a),p=t,h=n;m==="left"&&(p=g.width-(t+r.width)),m==="top"&&(h=g.height-(n+r.height));let b=m==="left"?"right":Cr.sideX,R=m==="top"?"bottom":Cr.sideY;return{x:p,y:h,data:{sideX:b,sideY:R}}}};var Pf="data-activation-direction";var Tr=f(B(),1),If={activationDirection:e=>e?{[Pf]:e}:null};function Lf(e){let{store:t,side:n,children:r}=e,o=xn(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),c=t.useState("payload"),l=t.useState("mounted"),u=t.useState("popupElement"),d=t.useState("positionerElement"),g=Rf(a?i:null),m=Ow(s,c),p=Ve.useRef(null),[h,b]=Ve.useState(null),[R,v]=Ve.useState(null),w=Ve.useRef(null),x=Ve.useRef(null),y=fr(w,!0),_=dr(),S=Ve.useRef(null),[E,O]=Ve.useState(null),[k,C]=Ve.useState(!1);j(()=>(t.set("adaptiveOrigin",Nf),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let L=F(()=>{w.current?.style.setProperty("animation","none"),w.current?.style.setProperty("transition","none"),x.current?.style.setProperty("display","none")}),M=F(D=>{w.current?.style.removeProperty("animation"),w.current?.style.removeProperty("transition"),x.current?.style.removeProperty("display"),D&&O(D)}),U=F(()=>{S.current?.abort();let D=new AbortController;S.current=D,y(()=>{b(null),O(null),p.current=null},D.signal)}),T=Ve.useRef(null);j(()=>{(!a||!l)&&(T.current=null)},[a,l]),j(()=>{if(a&&i&&g&&i!==g&&T.current!==i&&p.current){b(p.current),C(!0);let D=Aw(g,i);v(D),T.current=i}},[a,i,g]),j(()=>{h!=null&&(S.current?.abort(),C(!0),_.request(()=>{Of.flushSync(()=>{C(!1)}),U()}))},[m,h,U,_]),j(()=>{let D=w.current;if(!D)return;let W=Ce(D).createElement("div");for(let z of Array.from(D.childNodes))W.appendChild(z.cloneNode(!0));p.current=W});let A=h!=null,Y;A?Y=(0,Tr.jsxs)(Ve.Fragment,{children:[(0,Tr.jsx)("div",{"data-previous":!0,inert:Hi(!0),ref:x,style:{...E?{[po]:`${E.width}px`,[fo]:`${E.height}px`}:null,position:"absolute"},"data-ending-style":k?void 0:""},"previous"),(0,Tr.jsx)("div",{"data-current":!0,ref:w,"data-starting-style":k?"":void 0,children:r},m)]}):Y=(0,Tr.jsx)("div",{"data-current":!0,ref:w,children:r},m),j(()=>{let D=x.current;!D||!h||D.replaceChildren(...Array.from(h.childNodes))},[h]),Ef({popupElement:u,positionerElement:d,mounted:l,content:c,onMeasureLayout:L,onMeasureLayoutComplete:M,side:n,direction:o});let P={activationDirection:Pw(R),transitioning:A};return{children:Y,state:P}}function Pw(e){if(e)return`${Af(e.horizontal,5,"right","left")} ${Af(e.vertical,5,"down","up")}`}function Af(e,t,n,r){return e>t?n:e<-t?r:""}function Aw(e,t){let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),o={x:n.left+n.width/2,y:n.top+n.height/2},i={x:r.left+r.width/2,y:r.top+r.height/2};return{horizontal:i.x-o.x,vertical:i.y-o.y}}function Ow(e,t){let[n,r]=Ve.useState(0),o=Ve.useRef(e),i=Ve.useRef(t),s=Ve.useRef(!1);return j(()=>{let a=o.current,c=i.current,l=e!==a,u=t!==c;l?(r(d=>d+1),s.current=!u):s.current&&u&&(r(d=>d+1),s.current=!1),o.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}function Mf(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var rs=f(I(),1),Iw=rs.createContext(void 0),Lw={disableStyleElements:!1};function Df(){return rs.useContext(Iw)??Lw}function Ff(e,t){let n=(t??he(e).getComputedStyle(e)).transform,r=0,o=0,i=1;if(n&&n!=="none"){let s=n.match(/matrix(?:3d)?\(([^)]+)\)/);if(s){let a=s[1].split(", ").map(parseFloat);a.length===6?(r=a[4],o=a[5],i=Math.sqrt(a[0]*a[0]+a[1]*a[1])):a.length===16&&(r=a[12],o=a[13],i=a[0])}}return{x:r,y:o,scale:i}}var qe={};Ue(qe,{Control:()=>Kf,Description:()=>Wf,Error:()=>Hf,Item:()=>Gf,Label:()=>$f,Root:()=>Uf,Validity:()=>Yf});var Ae=f(I(),1);var os=f(I(),1),Mw=os.createContext(void 0);function Vf(e=!1){let t=os.useContext(Mw);if(!t&&!e)throw new Error(ke(86));return t}var wn=f(I(),1);var jf=f(B(),1),is=function(t){let n=He(),[r,o]=wn.useState(n),[i,s]=wn.useState(),[a,c]=wn.useState([]),l=r===void 0?n:r,u=ye(()=>new Map),{messageIds:d}=Ke(),g=F((b,R)=>{let v=u.current;R===void 0?v.delete(b):v.set(b,R),o(w=>{if(v.size===0)return w;let x;for(let y of v.values()){if(y===w)return w;x===void 0&&(x=y)}return x})}),m=F(()=>{u.current.size===0&&o(n)}),p=wn.useCallback(b=>{let R=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return R.push(...d,...a),{...b,"aria-describedby":Array.from(new Set(R)).join(" ")||void 0}},[d,a]),h=wn.useMemo(()=>({controlId:l,registerControlId:g,resetControlId:m,labelId:i,setLabelId:s,messageIds:a,setMessageIds:c,getDescriptionProps:p}),[l,g,m,i,s,a,c,p]);return(0,jf.jsx)(ac.Provider,{value:h,children:t.children})};var ss=f(I(),1);function Bf(e){let{change:t,commit:n,invalid:r,markedDirtyRef:o,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:c,validityData:l}=e,{formRef:u}=$t(),d=ss.useRef(null),g=ss.useRef(null),m=ss.useRef(!1),p=F(()=>{let y=g.current;if(y)return y.getValue?y.getValue():y.value});function h(y){return y.value===void 0?p():y.value}let b=F(()=>{let y=g.current;if(o.current=!0,!y){n(l.value);return}n(h(y))});function R(){let y=g.current;!y||!y.id||u.current.fields.set(y.id,{getValue:p,name:i??y.name,controlRef:y.controlRef,validityData:zn(l,r),validate:b})}function v(y=g.current?.id){y&&u.current.fields.delete(y)}function w(y){if(m.current)return;m.current=!0;let _=h(y);c(S=>S.initialValue===_?S:{...S,initialValue:_})}j(()=>{let y=g.current;!y||!y.id||(s(i?void 0:y.name),u.current.fields.set(y.id,{getValue:p,name:i??y.name,controlRef:y.controlRef,validityData:zn(l,r),validate:b}))},[u,p,r,i,s,b,l]),j(()=>{let y=u.current.fields;return()=>{let _=g.current?.id;_&&y.delete(_)}},[u]);let x=F((y,_)=>{if(!_){d.current===y&&(d.current=null,t(void 0,!0),v(),g.current=null,s(void 0),a.current=void 0);return}let S=g.current?.id,E=d.current;E&&E!==y&&t(void 0,!0),d.current=y,g.current=_,i||s(_.name),a.current=_.id,S&&S!==_.id&&v(S),w(_),R()});return[b,x]}var as=f(B(),1),Dw=Ae.forwardRef(function(t,n){let{errors:r,validationMode:o,submitCountRef:i}=$t(),{render:s,className:a,validate:c,validationDebounceTime:l=0,validationMode:u=o,name:d,disabled:g=!1,invalid:m,dirty:p,touched:h,actionsRef:b,style:R,...v}=t,w=Vf(!0)?.disabled,x=F(c||(()=>null)),y=w||g,[_,S]=Ae.useState(!1),[E,O]=Ae.useState(!1),[k,C]=Ae.useState(!1),[L,M]=Ae.useState(!1),U=Ae.useRef(void 0),T=p??E,A=h??_,Y=Ae.useRef(T),P=Ae.useRef(void 0),[D,W]=Ae.useState(),z=d??D;j(()=>{p!==void 0&&(Y.current=p)},[p]);let q=F(Mt=>{p===void 0&&(Mt&&(Y.current=!0),O(Mt))}),te=F(Mt=>{h===void 0&&S(Mt)}),N=F(()=>u==="onChange"||u==="onSubmit"&&i.current>0),V=z&&Object.hasOwn(r,z)?r[z]:null,H=!!(Array.isArray(V)?V.length:V),$=m===!0||H,[G,ne]=Ae.useState({state:Hn,error:"",errors:[],value:null,initialValue:null}),le=!$&&(y?null:G.state.valid),be=Ae.useMemo(()=>({disabled:y,touched:A,dirty:T,valid:le,filled:k,focused:L}),[y,A,T,le,k,L]),oe=bf({setValidityData:ne,validate:x,validityData:G,validationDebounceTime:l,invalid:$,markedDirtyRef:Y,state:be,shouldValidateOnChange:N,validationMode:u,registeredFieldIdRef:P}),[me,Se]=Bf({change:oe.change,commit:oe.commit,invalid:$,markedDirtyRef:Y,name:d,setRegisteredFieldName:W,registeredFieldIdRef:P,setValidityData:ne,validityData:G});Ae.useImperativeHandle(b,()=>({validate:me}),[me]);let it=Ae.useMemo(()=>({invalid:$,name:z,validityData:G,setValidityData:ne,disabled:y,setTouched:te,setDirty:q,setFilled:C,setFocused:M,focusOwnerRef:U,validationMode:u,shouldValidateOnChange:N,state:be,registerFieldControl:Se,validation:oe}),[$,z,G,y,te,q,C,M,u,N,be,Se,oe]),Ie=se("div",t,{ref:n,state:be,props:v,stateAttributesMapping:vt});return(0,as.jsx)(sc.Provider,{value:it,children:Ie})}),Uf=Ae.forwardRef(function(t,n){return(0,as.jsx)(is,{children:(0,as.jsx)(Dw,{...t,ref:n})})});var mo=f(I(),1);var $f=mo.forwardRef(function(t,n){let{render:r,className:o,style:i,id:s,nativeLabel:a=!0,...c}=t,l=We(!1),u=Zi(),{labelId:d}=Ke(),g={...l.state,disabled:l.disabled||u.disabled},m=mo.useRef(null),p=vf({id:d??s,native:a});return se("label",t,{ref:[n,m],state:g,props:[p,c],stateAttributesMapping:vt})});var Wn=f(I(),1);var gc=f(B(),1),Fw={...vt,...mr},Hf=Wn.forwardRef(function(t,n){let{render:r,id:o,className:i,match:s,style:a,...c}=t,l=He(o),{validityData:u,state:d,name:g}=We(!1),{setMessageIds:m}=Ke(),{errors:p}=$t(),h=g&&Object.hasOwn(p,g)?p[g]:null,b=!!(Array.isArray(h)?h.length:h),R=typeof s=="string",v=!1;s===!0?v=!0:d.disabled?v=!1:R?v=!!u.state[s]:v=b||u.state.valid===!1;let{mounted:w,transitionStatus:x,setMounted:y}=pn(v);j(()=>{if(!(!v||!l))return m(A=>A.concat(l)),()=>{m(A=>A.filter(Y=>Y!==l))}},[v,l,m]);let _=Wn.useRef(null),[S,E]=Wn.useState(null),[O,k]=Wn.useState(null),C=u.error;!R&&b?C=h:u.errors.length>1&&(C=u.errors);let L=C;Array.isArray(C)&&(L=C.length>1?(0,gc.jsx)("ul",{children:C.map(A=>(0,gc.jsx)("li",{children:A},A))}):C[0]);let M=Array.isArray(C)?JSON.stringify(C):C;v&&M!==O&&(k(M),E(L)),dn({open:v,ref:_,onComplete(){v||y(!1)}});let U={...d,transitionStatus:x},T=se("div",t,{ref:[n,_],state:U,props:[{id:l,children:v?L:S},c],stateAttributesMapping:Fw,enabled:w});return w?T:null});var zf=f(I(),1);var Wf=zf.forwardRef(function(t,n){let{render:r,id:o,className:i,style:s,...a}=t,c=He(o),l=We(!1),u=Zi(),{setMessageIds:d}=Ke(),g={...l.state,disabled:l.disabled||u.disabled};return j(()=>{if(c)return d(p=>p.concat(c)),()=>{d(p=>p.filter(h=>h!==c))}},[c,d]),se("p",t,{ref:n,state:g,props:[{id:c},a],stateAttributesMapping:vt})});var cs=f(I(),1);var Kf=cs.forwardRef(function(t,n){let{render:r,className:o,id:i,name:s,value:a,disabled:c=!1,onValueChange:l,defaultValue:u,autoFocus:d=!1,style:g,...m}=t,{state:p,name:h,disabled:b,setTouched:R,setDirty:v,validityData:w,setFilled:x,validationMode:y,validation:_}=We(),{clearErrors:S,elementRef:E,submitCountRef:O}=$t(),k=b||c,C=h??s,L={...p,disabled:k},{labelId:M}=Ke(),U=Gp({id:i}),T=a!==void 0,A=a==null?void 0:String(a),Y=F(()=>_.inputRef.current?.value);Yp(_.inputRef,U,A,Y,!k,s),j(()=>{let q=A??_.inputRef.current?.value;q!==void 0&&x(q!=="")},[A,u,_.inputRef,x]),Hp(A,()=>{A!==void 0&&(S(C),v(A!==(w.initialValue??"")),_.change(A))});let P=cs.useRef(null),D=Xp(k,P),W=$e();return se("input",t,{ref:[n,P],state:L,props:[{id:U,disabled:k,name:C,ref:_.inputRef,"aria-labelledby":M,autoFocus:d,...T?{value:a}:{defaultValue:u},onChange(q){let te=q.currentTarget.value,N=ie(Z.none,q.nativeEvent);l?.(te,N),!T&&(v(te!==(w.initialValue??"")),x(te!==""),!q.nativeEvent.defaultPrevented&&!N.isCanceled&&(S(C),_.change(te)))},onFocus(){D(!0)},onBlur(q){if(R(!0),D(!1),y==="onBlur"){let te=q.currentTarget.value;_.commit(te),T&&queueMicrotask(()=>{let N=_.inputRef.current?.value;N!==void 0&&N!==te&&N!==(w.initialValue??"")&&_.commit(N)})}},onKeyDown(q){if(q.currentTarget.tagName==="INPUT"&&q.key==="Enter"){R(!0);let te=q.currentTarget.value,N=q.currentTarget.form;if(N&&N===E.current&&!q.defaultPrevented){let V=q.currentTarget,H=O.current;W.start(0,()=>{O.current===H&&_.commit(V.value)})}else _.commit(te)}}},m,q=>_.getValidationProps(k,q)],stateAttributesMapping:vt})});var go=f(I(),1);var qf=f(B(),1),Yf=function(t){let{children:n}=t,{validityData:r,invalid:o}=We(!1),i=go.useMemo(()=>zn(r,o),[r,o]),s=i.state.valid===!1,{transitionStatus:a}=pn(s),c=go.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,qf.jsx)(go.Fragment,{children:n(c)})};var ls=f(I(),1);var hc=f(B(),1),Gf=ls.forwardRef(function(t,n){let{render:r,className:o,style:i,disabled:s=!1,...a}=t,{state:c,disabled:l}=We(!1),u=l||s,d={...c,disabled:u},g=ls.useMemo(()=>({disabled:u}),[u]),m=se("div",t,{ref:n,state:d,props:a,stateAttributesMapping:vt});return(0,hc.jsx)(is,{children:(0,hc.jsx)(dc.Provider,{value:g,children:m})})});var Xf=f(I(),1);var Jf=f(B(),1),bc=Xf.forwardRef(function(t,n){return(0,Jf.jsx)(qe.Control,{ref:n,...t})});var Qf=f(I(),1);var Kn=f(I(),1);var ho="data-composite-item-active";function Zf(e){let{loopFocus:t=!0,orientation:n="both",grid:r,onLoop:o,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:c,enableHomeAndEndKeys:l=!1,stopEventPropagation:u,disabledIndices:d,modifierKeys:g=Yt}=e,[m,p]=Kn.useState(0),h=r!=null,b=Kn.useRef(null),R=Pn(b,c),v=Kn.useRef([]),w=Kn.useRef(!1),x=Kn.useRef(null),y=s??m,_=F((C,L=!1)=>{if(x.current=v.current[C]??null,(a??p)(C),L){let M=v.current[C];ic(b.current,M,i,n)}}),S=F(C=>{if(C.size===0)return;if(w.current){let T=v.current,A=T.indexOf(x.current);if(A===-1){let Y=T[y];!Y||jn(T,y,d)?_(Vw(T,d)):x.current=Y}else A!==y&&_(A);return}w.current=!0;let L=Array.from(C.keys()),M=L.find(T=>T?.hasAttribute(ho))??null,U=M?C.get(M)?.index??-1:-1;if(U!==-1)_(U);else if(jn(L,y,d)){let T=Vn(L,{disabledIndices:d});so(L,T)||_(T)}ic(b.current,M,i,n)});j(()=>{if(d==null||s!=null||!w.current)return;let C=v.current;if(jn(C,y,d)){let L=Vn(C,{disabledIndices:d});so(C,L)||_(L)}},[d,s,y,v,_]);let E=F((C,L,M)=>o?o(C,L,M,v):M),O=F(C=>{let L=C.key===Ui||C.key===$i;if(!Bp.has(C.key)||!l&&L||jw(C,g)||!b.current)return;let U=i==="rtl",T=U?ji:Bi,A=U?Bi:ji,Y=n==="vertical"?Vi:T,P=n==="vertical"?Fi:A,D=Ee(C.nativeEvent);if(D!=null&&oc(D)&&!Mf(D)){let V=D.selectionStart,H=D.selectionEnd,$=D.value;if(V==null||C.shiftKey||V!==H||C.key!==P&&V<$.length||C.key!==Y&&V>0)return}let W=y,z=Pa(v,d),q=Aa(v,d);r!=null&&(W=r({disabledIndices:d,elementsRef:v,event:C,highlightedIndex:y,loopFocus:t,maxIndex:q,minIndex:z,onLoop:E,orientation:n,rtl:U}));let te=n!=="vertical"&&C.key===T||n!=="horizontal"&&C.key===Vi,N=n!=="vertical"&&C.key===A||n!=="horizontal"&&C.key===Fi;l&&(C.key===Ui?W=z:C.key===$i&&(W=q)),W===y&&(te||N)&&(t&&W===q&&te?(W=z,o&&(W=o(C,y,W,v))):t&&W===z&&N?(W=q,o&&(W=o(C,y,W,v))):W=Vn(v.current,{startingIndex:W,decrement:N,disabledIndices:d})),W!==y&&!so(v.current,W)&&(u&&C.stopPropagation(),(h||L||te||N)&&C.preventDefault(),_(W,!0),queueMicrotask(()=>{v.current[W]?.focus()}))});return{props:{ref:R,onFocus(C){let L=b.current,M=Ee(C.nativeEvent);!L||M==null||!oc(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:O},highlightedIndex:y,onHighlightedIndexChange:_,elementsRef:v,onMapChange:S,relayKeyboardEvent:O}}function Vw(e,t){let n=-1;for(let r=0;r<e.length;r+=1){let o=e[r];if(!(!o||jn(e,r,t))){if(o.hasAttribute(ho))return r;n===-1&&(n=r)}}return Math.max(n,0)}function jw(e,t){for(let n of Up)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var yc=f(B(),1);function em(e){let{render:t,className:n,style:r,refs:o=Yt,props:i=Yt,state:s=ge,stateAttributesMapping:a,highlightedIndex:c,onHighlightedIndexChange:l,orientation:u,grid:d,loopFocus:g,onLoop:m,enableHomeAndEndKeys:p,onMapChange:h,stopEventPropagation:b=!0,rootRef:R,disabledIndices:v,modifierKeys:w,highlightItemOnHover:x=!1,tag:y="div",..._}=e,S=xn(),{props:E,highlightedIndex:O,onHighlightedIndexChange:k,elementsRef:C,onMapChange:L,relayKeyboardEvent:M}=Zf({grid:d,loopFocus:g,onLoop:m,orientation:u,highlightedIndex:c,onHighlightedIndexChange:l,rootRef:R,stopEventPropagation:b,enableHomeAndEndKeys:p,direction:S,disabledIndices:v,modifierKeys:w}),U=se(y,e,{state:s,ref:o,props:[E,...i,_],stateAttributesMapping:a}),T=Qf.useMemo(()=>({highlightedIndex:O,onHighlightedIndexChange:k,highlightItemOnHover:x,relayKeyboardEvent:M}),[O,k,x,M]);return(0,yc.jsx)(pa.Provider,{value:T,children:(0,yc.jsx)(ei,{elementsRef:C,onMapChange:A=>{h?.(A),L(A)},children:U})})}var us=f(I(),1),tm=f(un(),1);var nm=f(B(),1),rm=us.forwardRef(function(t,n){let{children:r,container:o,className:i,render:s,style:a,...c}=t,{node:l,subtree:u}=Ad({container:o,ref:n,componentProps:t,elementProps:c});return!u&&!l?null:(0,nm.jsxs)(us.Fragment,{children:[u,l&&tm.createPortal(r,l)]})});var ds=f(I(),1),om=f(co(),1);var Bw=()=>()=>{},Uw=()=>!0,$w=()=>!1;function Hw(){return(0,om.useSyncExternalStore)(Bw,Uw,$w)}function zw(){let[e,t]=ds.useState(!1);return ds.useEffect(()=>{t(!0)},[]),e}var Ww=cn(18)?Hw:zw;function vc(){return!Ww()}var vO=f(I(),1);var im=f(B(),1);function sm(e){let{script:t}=e,{nonce:n}=Df();return vc()?(0,im.jsx)("script",{nonce:n,dangerouslySetInnerHTML:{__html:t},suppressHydrationWarning:!0}):null}var Ot={};Ue(Ot,{Indicator:()=>Rm,List:()=>Tm,Panel:()=>Em,Root:()=>um,Tab:()=>dm});var Te=f(I(),1);var ps=f(I(),1),xc=ps.createContext(void 0);function _n(){let e=ps.useContext(xc);if(e===void 0)throw new Error(ke(64));return e}var am="data-activation-direction";var Ht={tabActivationDirection:e=>({[am]:e})};var wc=f(B(),1),um=Te.forwardRef(function(t,n){let{className:r,defaultValue:o=0,onValueChange:i,orientation:s="horizontal",render:a,value:c,style:l,...u}=t,d=t.defaultValue!==void 0,g=Te.useRef([]),[m,p]=Te.useState(()=>new Map),[h,b]=qu({controlled:c,default:o,name:"Tabs",state:"value"}),R=c!==void 0,[v,w]=Te.useState(()=>new Map),x=Te.useRef(void 0),y=Te.useCallback(G=>_c(v,G),[v]),[_,S]=Te.useState(()=>({previousValue:h,tabActivationDirection:"none"})),{previousValue:E,tabActivationDirection:O}=_,k=O,C=!1;E!==h&&(k=lm(E,h,s,v),C=E!=null&&h!=null&&y(h)==null);let L=C?E:h,M=E!==L||O!==k;j(()=>{M&&S({previousValue:L,tabActivationDirection:k})},[L,M,k]);let U=F((G,ne)=>{let le=lm(h,G,s,v);ne.activationDirection=le,i?.(G,ne),!ne.isCanceled&&b(()=>G)}),T=F((G,ne)=>{i?.(G,ie(ne,void 0,void 0,{activationDirection:"none"}))}),A=F((G,ne)=>(p(le=>{let be=new Map(le);return be.set(G,ne),be}),()=>{p(le=>{if(le.get(G)!==ne)return le;let be=new Map(le);return be.delete(G),be})})),Y=Te.useCallback(G=>m.get(G),[m]),P=Te.useCallback(G=>{for(let ne of v.values())if(G===ne.value)return ne.id},[v]),D=Te.useMemo(()=>({getTabElementBySelectedValue:y,getTabIdByPanelValue:P,getTabPanelIdByValue:Y,onValueChange:U,orientation:s,registerMountedTabPanel:A,setTabMap:w,tabActivationDirection:k,value:h}),[y,P,Y,U,s,A,w,k,h]),W=Te.useMemo(()=>{for(let G of v.values())if(G.value===h)return G},[v,h]),z=Te.useMemo(()=>{for(let G of v.values())if(!G.disabled)return G.value},[v]),q=Te.useRef(!d),te=Te.useRef(o),N=Te.useRef(d),V=Te.useRef(!1);j(()=>{if(R)return;function G(oe,me){b(()=>oe),S({previousValue:oe,tabActivationDirection:"none"}),T(oe,me),q.current=!1}if(v.size===0){V.current&&h!==null&&!x.current?.isConnected&&G(null,Z.missing);return}V.current=!0,x.current=v.keys().next().value;let ne=W?.disabled,le=W==null&&h!==null;if(!ne&&h===te.current&&(N.current=!1),N.current&&ne&&h===te.current)return;let be=q.current;if(ne||le){let oe=z??null;if(h===oe){q.current=!1;return}let me=Z.missing;be?me=Z.initial:ne&&(me=Z.disabled),G(oe,me);return}be&&W!=null&&(T(h,Z.initial),q.current=!1)},[z,R,T,W,b,v,h]);let $=se("div",t,{state:{orientation:s,tabActivationDirection:k},ref:n,props:u,stateAttributesMapping:Ht});return(0,wc.jsx)(xc.Provider,{value:D,children:(0,wc.jsx)(ei,{elementsRef:g,children:$})})});function _c(e,t){for(let[n,r]of e.entries())if(t===r.value)return n;return null}function lm(e,t,n,r){if(e==null||t==null)return"none";let[o,i,s]=n==="horizontal"?["left","left","right"]:["top","up","down"],a=_c(r,e),c=_c(r,t);if(a==null||c==null)return a!==c&&(typeof e=="number"||typeof e=="string")&&typeof e==typeof t?t>e?s:i:"none";let l=a.getBoundingClientRect()[o],u=c.getBoundingClientRect()[o];return u<l?i:u>l?s:"none"}var tn=f(I(),1);var fs=f(I(),1),Rc=fs.createContext(void 0);function ms(){let e=fs.useContext(Rc);if(e===void 0)throw new Error(ke(65));return e}var dm=tn.forwardRef(function(t,n){let{className:r,disabled:o=!1,render:i,value:s,id:a,nativeButton:c=!0,style:l,...u}=t,{value:d,getTabPanelIdByValue:g,onValueChange:m,orientation:p,tabActivationDirection:h}=_n(),{activateOnFocus:b,registerTabResizeObserverElement:R,tabsListElement:v}=ms(),{highlightedIndex:w,onHighlightedIndexChange:x}=br(),y=He(a),_=tn.useMemo(()=>({disabled:o,id:y,value:s}),[o,y,s]),{compositeProps:S,compositeRef:E,index:O}=wf({metadata:_}),k=s===d,C=tn.useRef(!1),L=tn.useRef(null),M=F(V=>{L.current?.(),L.current=V?R(V):null});j(()=>{if(C.current){C.current=!1;return}if(!(k&&O>-1&&w!==O))return;let V=v;if(V!=null){let H=vr(Ce(V));if(H&&de(V,H))return}o||x(O)},[k,O,w,x,o,v]);let{getButtonProps:U,buttonRef:T}=Qr({disabled:o,native:c,focusableWhenDisabled:!0}),A=g(s),Y=tn.useRef(!1),P=tn.useRef(!1);function D(V){m(s,ie(Z.none,V.nativeEvent,void 0,{activationDirection:"none"}))}function W(V){k||o||D(V)}function z(V){k||o||b&&(!Y.current||P.current)&&D(V)}function q(V){if(k||o)return;Y.current=!0,P.current=V.button===0;let H=Ce(V.currentTarget);function $(){Y.current=!1,P.current=!1,H.removeEventListener("pointerup",$),H.removeEventListener("pointercancel",$)}H.addEventListener("pointerup",$),H.addEventListener("pointercancel",$)}return se("button",t,{state:{disabled:o,active:k,orientation:p,tabActivationDirection:h},ref:[n,T,E,M],props:[S,{role:"tab","aria-controls":A,"aria-selected":k,id:y,onClick:W,onFocus:z,onPointerDown:q,[ho]:k?"":void 0,onKeyDownCapture(){C.current=!0}},u,U],stateAttributesMapping:Ht})});var kr=f(I(),1);var pm="--active-tab-left",fm="--active-tab-right",mm="--active-tab-top",gm="--active-tab-bottom",hm="--active-tab-width",bm="--active-tab-height";var gs=f(B(),1),vm,Kw={...Ht,activeTabPosition:()=>null,activeTabSize:()=>null},xm=2,Rm=kr.forwardRef(function(t,n){let{className:r,render:o,renderBeforeHydration:i=!1,style:s,...a}=t,{getTabElementBySelectedValue:c,orientation:l,tabActivationDirection:u,value:d}=_n(),{tabsListElement:g,registerIndicatorUpdateListener:m}=ms(),p=gr();kr.useEffect(()=>m(p),[m,p]);let h=0,b=0,R=0,v=0,w=0,x=0,y=!1;if(d!=null&&g!=null){let L=c(d);if(L!=null){y=!0;let{width:M,height:U}=Er(L),{width:T,height:A}=Er(g),Y=L.getBoundingClientRect(),P=g.getBoundingClientRect(),D=T>0?P.width/T:1,W=A>0?P.height/A:1,z=qw(L,g);h=z.left,R=z.top;let q=(Y.left-P.left)/D+g.scrollLeft-g.clientLeft,te=(Y.top-P.top)/W+g.scrollTop-g.clientTop,N=Yw(L);Math.abs(q-N.x-h)<=xm&&Math.abs(te-N.y-R)<=xm&&(h=q,R=te),w=M,x=U,b=g.scrollWidth-h-w,v=g.scrollHeight-R-x}}let _=y?{left:h,right:b,top:R,bottom:v}:null,S=y?{width:w,height:x}:null,E=y?{[pm]:`${h}px`,[fm]:`${b}px`,[mm]:`${R}px`,[gm]:`${v}px`,[hm]:`${w}px`,[bm]:`${x}px`}:void 0,O=y&&w>0&&x>0,C=se("span",t,{state:{orientation:l,activeTabPosition:_,activeTabSize:S,tabActivationDirection:u},ref:n,props:[{role:"presentation",style:E,hidden:!O},a,{suppressHydrationWarning:!0}],stateAttributesMapping:Kw});return d==null?null:(0,gs.jsxs)(kr.Fragment,{children:[C,i&&(vm||(vm=(0,gs.jsx)(sm,{script:""})))]})});function qw(e,t){let n=wm(e),r=wm(t),o=n.left-r.left-t.clientLeft,i=n.top-r.top-t.clientTop,s=lt(e);for(;we(s)&&s!==t&&!yt(s);)o-=s.scrollLeft,i-=s.scrollTop,s=lt(s);return{left:o,top:i}}function wm(e){let t=0,n=0,r=e;for(;r!=null;){t+=r.offsetLeft,n+=r.offsetTop;let o=r.offsetParent;o!=null&&(t+=o.clientLeft,n+=o.clientTop),r=o}return{left:t,top:n}}function Yw(e){let t=he(e).getComputedStyle(e),{x:n,y:r}=Ff(e,t),o=n,i=r,{translate:s}=t;if(s&&s!=="none"){let a=s.split(" ");o+=_m(a[0],e.offsetWidth),i+=_m(a[1],e.offsetHeight)}return{x:o,y:i}}function _m(e,t){if(!e)return 0;let n=parseFloat(e);return Number.isFinite(n)?e.endsWith("%")?n/100*t:n:0}var hs=f(I(),1);var Sm="data-index";var fI=pr.startingStyle,mI=pr.endingStyle;var Gw={...Ht,...mr},Em=hs.forwardRef(function(t,n){let{className:r,value:o,render:i,keepMounted:s=!1,style:a,...c}=t,{value:l,getTabIdByPanelValue:u,orientation:d,tabActivationDirection:g,registerMountedTabPanel:m}=_n(),p=He(),{ref:h,index:b}=ri(),R=o===l,{mounted:v,transitionStatus:w,setMounted:x}=pn(R),y=!v,_=u(o),S={hidden:y,orientation:d,tabActivationDirection:g,transitionStatus:w},E=hs.useRef(null),O=se("div",t,{state:S,ref:[n,h,E],props:[{"aria-labelledby":_,hidden:y,id:p,role:"tabpanel",tabIndex:R?0:-1,inert:Hi(!R),[Sm]:b},c],stateAttributesMapping:Gw});return dn({open:R,ref:E,onComplete(){R||x(!1)}}),j(()=>{if(!(p==null||y&&!s))return m(o,p)},[y,s,o,p,m]),s||v?O:null});var At=f(I(),1);var Sc=f(B(),1),Tm=At.forwardRef(function(t,n){let{activateOnFocus:r=!1,className:o,loopFocus:i=!0,render:s,style:a,...c}=t,{orientation:l,setTabMap:u,tabActivationDirection:d}=_n(),[g,m]=At.useState(0),[p,h]=At.useState(null),b=At.useRef(new Set),R=At.useRef(new Set),v=At.useRef(null);j(()=>{if(typeof ResizeObserver>"u")return;let E=new ResizeObserver(()=>{b.current.forEach(O=>{O()})});return v.current=E,p&&E.observe(p),R.current.forEach(O=>{E.observe(O)}),()=>{E.disconnect(),v.current=null}},[p]);let w=F(E=>(b.current.add(E),()=>{b.current.delete(E)})),x=F(E=>(R.current.add(E),v.current?.observe(E),()=>{R.current.delete(E),v.current?.unobserve(E)})),y={orientation:l,tabActivationDirection:d},_={"aria-orientation":l==="vertical"?"vertical":void 0,role:"tablist"},S=At.useMemo(()=>({activateOnFocus:r,registerIndicatorUpdateListener:w,registerTabResizeObserverElement:x,tabsListElement:p}),[r,w,x,p]);return(0,Sc.jsx)(Rc.Provider,{value:S,children:(0,Sc.jsx)(em,{render:s,className:o,style:a,state:y,refs:[n,h],props:[_,c],stateAttributesMapping:Ht,highlightedIndex:g,enableHomeAndEndKeys:!0,loopFocus:i,orientation:l,onHighlightedIndexChange:m,onMapChange:u,disabledIndices:Yt})})});var _t={};Ue(_t,{Arrow:()=>Km,Handle:()=>yo,Popup:()=>zm,Portal:()=>Bm,Positioner:()=>$m,Provider:()=>Ym,Root:()=>Im,Trigger:()=>Fm,Viewport:()=>Xm,createHandle:()=>Jm});var Nr=f(I(),1);var bs=f(I(),1),Cc=bs.createContext(void 0);function wt(e){let t=bs.useContext(Cc);if(t===void 0&&!e)throw new Error(ke(72));return t}var km=f(I(),1);var Nm={...cp,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},ys=class extends yn{constructor(t,n,r){let o=new ao;super(Am(t,o,n,r),Om(o),Nm)}setOpen=(t,n)=>{Ud(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ie(Z.triggerPress,t))}};function Pm(){let e=new ao,t=new Mi(Object.freeze(Am(void 0,e)),Object.freeze(Om(e)),Nm);return Object.assign(t,{setOpen:ue,cancelPendingOpen:ue})}function Am(e,t,n,r=!1){return{...sp(t,n,r),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function Om(e){return{popupRef:km.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var bo=f(B(),1),Im=ja(function(t){let{disabled:n=!1,defaultOpen:r=!1,open:o,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:c,onOpenChangeComplete:l,handle:u,triggerId:d,defaultTriggerId:g=null,children:m}=t,p=jd((C,L)=>new ys({open:r,openProp:o,activeTriggerId:g,triggerIdProp:d},C,L));p.useControlledProp("openProp",o),p.useControlledProp("triggerIdProp",d),p.useContextCallback("onOpenChange",c),p.useContextCallback("onOpenChangeComplete",l);let h=p.useState("open"),b=!n&&h,R=p.useState("activeTriggerId"),v=p.useState("mounted"),w=p.useState("payload");p.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Hd(p,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:x,transitionStatus:y}=zd(b,p),_=p.useState("isInstantPhase"),S=p.useState("instantType"),E=p.useState("lastOpenChangeReason"),O=Nr.useRef(null);j(()=>{h&&n&&p.setOpen(!1,ie(Z.disabled))},[h,n,p]),j(()=>{y==="ending"&&E===Z.none||y!=="ending"&&_?(S!=="delay"&&(O.current=S),p.set("instantType","delay")):O.current!==null&&(p.set("instantType",O.current),O.current=null)},[y,_,E,S,p]),j(()=>{b&&R==null&&p.set("payload",void 0)},[p,R,b]),Nr.useImperativeHandle(a,()=>({unmount:x,close:()=>p.setOpen(!1,ie(Z.imperativeAction))}),[x,p]);let k=b||v||!n&&s!=="none";return(0,bo.jsxs)(Cc.Provider,{value:p,children:[u&&(0,bo.jsx)(Bd,{handle:u,store:p}),k&&(0,bo.jsx)(Xw,{store:p,disabled:n,trackCursorAxis:s}),typeof m=="function"?m({payload:w}):m]})});function Xw({store:e,disabled:t,trackCursorAxis:n}){let r=e.useState("floatingRootContext"),o=Ia(r,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=Oa(r,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Nr.useMemo(()=>ve(i.reference,o.reference),[i.reference,o.reference]);return Wd(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:o.floating??ge}),null}var xs=f(I(),1);var vs=f(I(),1),Ec=vs.createContext(void 0);function Lm(){return vs.useContext(Ec)}var Mm="data-base-ui-tooltip-trigger";function Dm(e){let t=Ee(e);return re(t)?t:null}var Fm=np(function(t,n){let{render:r,className:o,style:i,handle:s,payload:a,disabled:c,delay:l,closeOnClick:u=!0,closeDelay:d,id:g,...m}=t,p=wt(!0),b=up(s)??p;if(!b)throw new Error(ke(82));let R=He(g),v=b.useState("isTriggerActive",R),w=b.useState("isOpenedByTrigger",R),x=b.useState("floatingRootContext"),y=xs.useRef(null),_=d??0,{registerTrigger:S,isMountedByThisTrigger:E}=$d(R,y,b,{payload:a,closeOnClick:u,closeDelay:_}),O=Lm(),{activeIdRef:k,delayRef:C,isInstantPhase:L,hasProvider:M}=Na(x,{open:w}),U=Rr(x);b.useSyncedValue("isInstantPhase",L);let T=b.useState("disabled"),A=c??T,Y=Qe(A),P=b.useState("trackCursorAxis"),D=b.useState("disableHoverablePopup"),W=xs.useRef(!1),z=$e(),q=xs.useRef(void 0);function te(){return M&&k.current!=null?0:l??O??600}function N(oe){let me=y.current;if(!me||!oe)return!1;let Se=Zt(oe,`[${Mm}]`);return Se!==null&&Se!==me&&de(me,Se)}function V(oe){let me=N(oe);return W.current=me,me&&(U.openChangeTimeout.clear(),U.restTimeout.clear(),U.restTimeoutPending=!1,z.clear()),me}let H=qa(x,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!D&&P!=="both"?Ya():null,restMs:te,delay(){return d==null&&M?{close:kt(C.current,"close")}:{close:_}},triggerElementRef:y,isActiveTrigger:v,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!W.current}}),$=Ha(x,{enabled:!A}).reference,G=oe=>{let me=W.current,Se=Dm(oe),it=V(Se),Ie=y.current,Mt=Ie&&Se&&de(Ie,Se);if(it&&b.select("open")&&b.select("lastOpenChangeReason")===Z.triggerHover){b.setOpen(!1,ie(Z.triggerHover,oe));return}if(me&&!it&&Mt&&!Y.current&&!b.select("open")&&Ie&&Jt(q.current)){let on=()=>{!W.current&&!Y.current&&!b.select("open")&&b.setOpen(!0,ie(Z.triggerHover,oe,Ie))},st=te();st===0?(z.clear(),on()):z.start(st,on)}},ne=b.useState("appliedTriggerProps",E||P!=="none");return se("button",t,{state:{open:w},ref:[n,S,y],props:[H,$,ne,{onMouseOver(oe){G(oe.nativeEvent)},onFocus(oe){N(Dm(oe.nativeEvent))&&oe.preventBaseUIHandler()},onMouseLeave(){W.current=!1,z.clear(),q.current=void 0},onPointerEnter(oe){q.current=oe.pointerType},onPointerDown(oe){q.current=oe.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(oe.nativeEvent)},onClick(oe){u&&!b.select("open")&&b.cancelPendingOpen(oe.nativeEvent)},id:R,[to]:A?"":void 0,[Mm]:A?void 0:""},m],stateAttributesMapping:md})});var jm=f(I(),1);var ws=f(I(),1),Tc=ws.createContext(void 0);function Vm(){let e=ws.useContext(Tc);if(e===void 0)throw new Error(ke(70));return e}var kc=f(B(),1),Bm=jm.forwardRef(function(t,n){let{keepMounted:r=!1,...o}=t;return wt().useState("mounted")||r?(0,kc.jsx)(Tc.Provider,{value:r,children:(0,kc.jsx)(rm,{ref:n,...o})}):null});var Rs=f(I(),1);var _s=f(I(),1),Nc=_s.createContext(void 0);function Pr(){let e=_s.useContext(Nc);if(e===void 0)throw new Error(ke(71));return e}var Um=f(B(),1),$m=Rs.forwardRef(function(t,n){let{render:r,className:o,anchor:i,positionMethod:s="absolute",side:a="top",align:c="center",sideOffset:l=0,alignOffset:u=0,collisionBoundary:d="clipping-ancestors",collisionPadding:g=5,arrowPadding:m=5,sticky:p=!1,disableAnchorTracking:h=!1,collisionAvoidance:b=kd,style:R,...v}=t,w=wt(),x=Vm(),y=w.useState("open"),_=w.useState("mounted"),S=w.useState("trackCursorAxis"),E=w.useState("disableHoverablePopup"),O=w.useState("floatingRootContext"),k=w.useState("instantType"),C=w.useState("transitionStatus"),L=w.useState("adaptiveOrigin"),M=pf({anchor:i,positionMethod:s,floatingRootContext:O,mounted:_,side:a,sideOffset:l,align:c,alignOffset:u,collisionBoundary:d,collisionPadding:g,sticky:p,arrowPadding:m,disableAnchorTracking:h,keepMounted:x,collisionAvoidance:b,adaptiveOrigin:L}),U=Rs.useMemo(()=>({open:y,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:S!=="none"?"tracking-cursor":k}),[y,M.side,M.align,M.anchorHidden,S,k]),T=ff(t,U,{styles:M.positionerStyles,transitionStatus:C,props:v,refs:[n,w.useStateSetter("positionerElement")],hidden:!_,inert:!y||S==="both"||E});return(0,Um.jsx)(Nc.Provider,{value:M,children:T})});var Hm=f(I(),1);var zm=Hm.forwardRef(function(t,n){let{render:r,className:o,style:i,...s}=t,a=wt(),{side:c,align:l}=Pr(),u=a.useState("open"),d=a.useState("instantType"),g=a.useState("transitionStatus"),m=a.useState("popupProps"),p=a.useState("floatingRootContext"),h=a.useState("disabled"),b=a.useState("closeDelay");dn({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),Ka(p,{enabled:!h,closeDelay:b});let R=a.useStateSetter("popupElement");return se("div",t,{state:{open:u,side:c,align:l,instant:d,transitionStatus:g},ref:[n,a.context.popupRef,R],props:[Vd,m,Xi(g),s],stateAttributesMapping:gd})});var Wm=f(I(),1);var Km=Wm.forwardRef(function(t,n){let{render:r,className:o,style:i,...s}=t,a=wt(),{arrowRef:c,side:l,align:u,arrowUncentered:d,arrowStyles:g}=Pr(),m=a.useState("open"),p=a.useState("instantType");return se("div",t,{state:{open:m,side:l,align:u,uncentered:d,instant:p},ref:[n,c],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:eo})});var qm=f(I(),1);var Pc=f(B(),1),Ym=function(t){let{delay:n,closeDelay:r,timeout:o=400}=t,i=qm.useMemo(()=>({open:n,close:r}),[n,r]);return(0,Pc.jsx)(Ec.Provider,{value:n,children:(0,Pc.jsx)(ka,{delay:i,timeoutMs:o,children:t.children})})};var Gm=f(I(),1);var Xm=Gm.forwardRef(function(t,n){let{render:r,className:o,style:i,children:s,...a}=t,c=wt(),l=Pr(),u=c.useState("instantType"),{children:d,state:g}=Lf({store:c,side:l.side,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:u};return se("div",t,{state:m,ref:n,props:[a,{children:d}],stateAttributesMapping:If})});var yo=class extends xi{constructor(){super(Pm(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Jm(){return new yo}function Pe(e){return se(e.defaultTagName??"div",e,e)}var Ss=f(J(),1),og=f(Rt(),1);import{speak as s_}from"@wordpress/a11y";var tg=f(J(),1);var Ac="data-wp-hash";function Oc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zw(document)),e.__wpStyleRuntime}function Jw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ac}]`))if(n.getAttribute(Ac)===t)return!0;return!1}function eg(e,t,n){if(!e.head)return;let r=Oc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Jw(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ac,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function Zw(e){let t=Oc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)eg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Qw(e,t){let n=Oc();n.styles.set(e,t);for(let r of n.documents.keys())eg(r,e,t)}typeof process>"u",Qw("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var Ic={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var Lc=f(B(),1),Yn=(0,tg.forwardRef)(function({className:t,color:n,style:r,...o},i){return(0,Lc.jsx)("svg",{className:K(Ic.spinner,t),style:n===void 0?r:{...r,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...o,ref:i,children:(0,Lc.jsx)("path",{className:Ic.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var Mc="data-wp-hash";function Dc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&t_(document)),e.__wpStyleRuntime}function e_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Mc}]`))if(n.getAttribute(Mc)===t)return!0;return!1}function ng(e,t,n){if(!e.head)return;let r=Dc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(e_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Mc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function t_(e){let t=Dc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)ng(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function n_(e,t){let n=Dc();n.styles.set(e,t);for(let r of n.documents.keys())ng(r,e,t)}typeof process>"u",n_("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var nt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var Fc="data-wp-hash";function Vc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&o_(document)),e.__wpStyleRuntime}function r_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Fc}]`))if(n.getAttribute(Fc)===t)return!0;return!1}function rg(e,t,n){if(!e.head)return;let r=Vc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(r_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Fc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function o_(e){let t=Vc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)rg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function i_(e,t){let n=Vc();n.styles.set(e,t);for(let r of n.documents.keys())rg(r,e,t)}typeof process>"u",i_("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Rn={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Cs=f(B(),1),ig=(0,Ss.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:c=(0,og.__)("Loading"),children:l,...u},d){let g=K(Me.button,bt["box-sizing"],Rn["outset-ring--focus-except-active"],n!=="unstyled"&&nt.button,nt[`is-${t}`],nt[`is-${n}`],nt[`is-${r}`],a&&nt["is-loading"],o);return(0,Ss.useEffect)(()=>{a&&c&&s_(c)},[a,c]),(0,Cs.jsxs)(uc,{ref:d,className:g,focusableWhenDisabled:i,disabled:s??a,...u,children:[l,a&&n!=="unstyled"&&(0,Cs.jsx)(Yn,{className:nt.spinner})]})});var ug=f(J(),1);var ag=f(J(),1),cg=f(Sn(),1),lg=f(B(),1),It=(0,ag.forwardRef)(function({icon:t,size:n=24,style:r,...o},i){let s=t.props.style||r?{...t.props.style,...r}:void 0;return(0,lg.jsx)(cg.SVG,{ref:i,...t.props,...o,...s?{style:s}:{},width:n,height:n})});var dg=f(B(),1),vo=(0,ug.forwardRef)(function({className:t,icon:n,...r},o){return(0,dg.jsx)(It,{ref:o,icon:n,className:K(nt.icon,t),size:24,...r})});vo.displayName="Button.Icon";var rt=Object.assign(ig,{Icon:vo});var Es=f(Sn(),1),jc=f(B(),1),Bc=(0,jc.jsx)(Es.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jc.jsx)(Es.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})});var Ts=f(Sn(),1),Uc=f(B(),1),$c=(0,Uc.jsx)(Ts.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Uc.jsx)(Ts.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})});var ks=f(Sn(),1),Hc=f(B(),1),zc=(0,Hc.jsx)(ks.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Hc.jsx)(ks.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})});var xo=f(Sn(),1),wo=f(B(),1),Wc=(0,wo.jsxs)(xo.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wo.jsx)(xo.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,wo.jsx)(xo.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]});var Ns=f(Sn(),1),Kc=f(B(),1),qc=(0,Kc.jsx)(Ns.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Kc.jsx)(Ns.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})});var _o=f(Sn(),1),Ro=f(B(),1),Yc=(0,Ro.jsxs)(_o.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ro.jsx)(_o.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,Ro.jsx)(_o.Path,{d:"M9 12L11 14L15 10"})]});var So=f(J(),1),As=f(Rt(),1);var mg=f(J(),1);var Gc="data-wp-hash";function Xc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&c_(document)),e.__wpStyleRuntime}function a_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Gc}]`))if(n.getAttribute(Gc)===t)return!0;return!1}function pg(e,t,n){if(!e.head)return;let r=Xc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(a_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Gc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function c_(e){let t=Xc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)pg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function l_(e,t){let n=Xc();n.styles.set(e,t);for(let r of n.documents.keys())pg(r,e,t)}typeof process>"u",l_("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var fg={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var nn=(0,mg.forwardRef)(function({render:t,...n},r){return Pe({render:t,ref:r,props:ve({className:fg["visually-hidden"]},n,{"data-visually-hidden":""})})});var Ps=f(B(),1);function gg({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let r=(0,So.useId)(),o=n?r:void 0;return{descriptionId:o,targetProps:{"aria-describedby":[e,o].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var hg=(0,So.forwardRef)(function({descriptionId:t,shortcut:n},r){return(0,Ps.jsx)(nn,{id:t,"aria-hidden":"true",render:(0,Ps.jsx)("span",{ref:r}),children:(0,As.sprintf)((0,As.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),bg=(0,So.forwardRef)(function({className:t,shortcut:n},r){return(0,Ps.jsx)("span",{ref:r,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var vg=f(J(),1);var Jc="data-wp-hash";function Zc(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&d_(document)),e.__wpStyleRuntime}function u_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Jc}]`))if(n.getAttribute(Jc)===t)return!0;return!1}function yg(e,t,n){if(!e.head)return;let r=Zc(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(u_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Jc,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function d_(e){let t=Zc();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)yg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function p_(e,t){let n=Zc();n.styles.set(e,t);for(let r of n.documents.keys())yg(r,e,t)}typeof process>"u",p_("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Qc={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var pt=(0,vg.forwardRef)(function({variant:t="body-md",render:n,className:r,...o},i){return Pe({render:n,defaultTagName:"span",ref:i,props:ve(o,{className:K(Qc.text,Me.heading,Me.p,Qc[t],r)})})});var xg=f(J(),1);function el(e,t,n){return(0,xg.cloneElement)(e??t,{children:n})}var tl="data-wp-hash";function nl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&m_(document)),e.__wpStyleRuntime}function f_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tl}]`))if(n.getAttribute(tl)===t)return!0;return!1}function wg(e,t,n){if(!e.head)return;let r=nl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(f_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(tl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function m_(e){let t=nl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)wg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function g_(e,t){let n=nl();n.styles.set(e,t);for(let r of n.documents.keys())wg(r,e,t)}typeof process>"u",g_("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var rl={slot:"_9e7887c25dedb459__slot"};var _g="data-wp-compat-overlay-slot";function h_(){return typeof document>"u"?null:document}function b_(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var zt=null;function ol(e){return e.setAttribute("aria-hidden","false"),e}function y_(e){let t=e.createElement("div");return t.setAttribute(_g,""),rl.slot&&t.classList.add(rl.slot),e.body.appendChild(t),t}function Rg(){if(typeof window>"u"||!b_()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=h_();if(!e||!e.body)return;if(zt&&zt.ownerDocument===e&&zt.isConnected)return ol(zt);let t=e.querySelector(`[${_g}]`);return t instanceof HTMLDivElement?(zt=ol(t),zt):(zt?.isConnected&&zt.remove(),zt=ol(y_(e)),zt)}var Sg=f(Rt(),1),Cg=f(B(),1);function Os({children:e}){return(0,Cg.jsx)(ns,{direction:(0,Sg.isRTL)()?"rtl":"ltr",children:e})}var Ig=f(J(),1);var Eg=f(J(),1);var Tg=f(B(),1),kg=(0,Eg.forwardRef)(function({container:t,...n},r){return(0,Tg.jsx)(_t.Portal,{container:t===void 0?Rg():t,...n,ref:r})});var Pg=f(J(),1);var il="data-wp-hash";function sl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&x_(document)),e.__wpStyleRuntime}function v_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${il}]`))if(n.getAttribute(il)===t)return!0;return!1}function Ng(e,t,n){if(!e.head)return;let r=sl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(v_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(il,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function x_(e){let t=sl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ng(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function w_(e,t){let n=sl();n.styles.set(e,t);for(let r of n.documents.keys())Ng(r,e,t)}typeof process>"u",w_("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var Is={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var Ag=f(B(),1),Og=(0,Pg.forwardRef)(function({align:t="center",className:n,side:r="top",sideOffset:o=4,...i},s){return(0,Ag.jsx)(_t.Positioner,{ref:s,align:t,side:r,sideOffset:o,...i,className:K(bt["box-sizing"],Is.positioner,n)})});var Ls=f(B(),1),al=(0,Ig.forwardRef)(function({portal:t,positioner:n,children:r,className:o,...i},s){let a=(0,Ls.jsx)(_t.Popup,{ref:s,className:K(Is.popup,o),...i,children:r}),c=el(n,(0,Ls.jsx)(Og,{}),a);return el(t,(0,Ls.jsx)(kg,{}),c)});var Lg=f(J(),1),Mg=f(B(),1),cl=(0,Lg.forwardRef)(function(t,n){return(0,Mg.jsx)(_t.Trigger,{ref:n,...t})});var ll=f(B(),1);function ul(e){return(0,ll.jsx)(Os,{children:(0,ll.jsx)(_t.Root,{...e})})}var Fg=f(J(),1),Vg=f(Rt(),1);var dl="data-wp-hash";function pl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&S_(document)),e.__wpStyleRuntime}function R_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dl}]`))if(n.getAttribute(dl)===t)return!0;return!1}function Dg(e,t,n){if(!e.head)return;let r=pl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(R_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(dl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function S_(e){let t=pl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Dg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function C_(e,t){let n=pl();n.styles.set(e,t);for(let r of n.documents.keys())Dg(r,e,t)}typeof process>"u",C_("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var Gn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Xn=f(B(),1),Jn=(0,Fg.forwardRef)(function({children:t,variant:n="default",tone:r="brand",openInNewTab:o=!1,target:i,render:s,className:a,...c},l){let u=o||/^_blank$/i.test(i??"");return Pe({render:s,defaultTagName:"a",ref:l,props:ve(c,{className:K(Me.a,bt["box-sizing"],Rn["outset-ring--focus-except-active"],n!=="unstyled"&&Gn.link,n!=="unstyled"&&u&&Gn["link-with-icon"],n!=="unstyled"&&Gn[`is-${r}`],n==="unstyled"&&Gn["is-unstyled"],a),target:i??(o?"_blank":void 0),children:(0,Xn.jsxs)(Xn.Fragment,{children:[u&&n!=="unstyled"?(0,Xn.jsx)("span",{className:Gn["link-contents"],children:t}):t,u&&(0,Xn.jsx)("span",{className:Gn["link-icon"],role:"img","aria-label":(0,Vg.__)("(opens in a new tab)")})]})})})});var Ug=f(J(),1);var fl="data-wp-hash";function ml(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&T_(document)),e.__wpStyleRuntime}function E_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fl}]`))if(n.getAttribute(fl)===t)return!0;return!1}function jg(e,t,n){if(!e.head)return;let r=ml(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(E_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(fl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function T_(e){let t=ml();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)jg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function k_(e,t){let n=ml();n.styles.set(e,t);for(let r of n.documents.keys())jg(r,e,t)}typeof process>"u",k_("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var Bg={stack:"_8e8e79c1a2eec43b__stack"};var N_={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Co=(0,Ug.forwardRef)(function({direction:t,gap:n,align:r,justify:o,wrap:i,render:s,...a},c){let l={gap:n&&N_[n],alignItems:r,justifyContent:o,flexDirection:t,flexWrap:i};return Pe({render:s,ref:c,props:ve(a,{style:l,className:Bg.stack})})});var Hg=f(J(),1);var gl="data-wp-hash";function hl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&A_(document)),e.__wpStyleRuntime}function P_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${gl}]`))if(n.getAttribute(gl)===t)return!0;return!1}function $g(e,t,n){if(!e.head)return;let r=hl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(P_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(gl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function A_(e){let t=hl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)$g(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function O_(e,t){let n=hl();n.styles.set(e,t);for(let r of n.documents.keys())$g(r,e,t)}typeof process>"u",O_("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var bl={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var St=f(B(),1),yl=(0,Hg.forwardRef)(function({label:t,className:n,children:r,disabled:o,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:c,positioner:l,"aria-describedby":u,"aria-keyshortcuts":d,...g},m){let p=K(bl["icon-button"],n),{descriptionId:h,targetProps:b}=gg({"aria-describedby":u,"aria-keyshortcuts":d,shortcut:c});return(0,St.jsxs)(ul,{children:[(0,St.jsxs)(cl,{ref:m,...b,disabled:o&&!i,render:(0,St.jsx)(rt,{...g,size:a,"aria-label":t,disabled:o,focusableWhenDisabled:i}),className:p,children:[(0,St.jsx)(It,{icon:s,size:24,className:bl.icon}),c&&h&&(0,St.jsx)(hg,{descriptionId:h,shortcut:c})]}),(0,St.jsxs)(al,{positioner:l,children:[t,c&&(0,St.jsxs)(St.Fragment,{children:[" ",(0,St.jsx)(bg,{shortcut:c})]})]})]})});var zg=f(qn(),1),Zn=f(J(),1);function Wg(e){let t=(0,zg.useEvent)(e),n=(0,Zn.useRef)(null),r=(0,Zn.useRef)(!1),o=(0,Zn.useCallback)(()=>{r.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Zn.useEffect)(()=>(r.current=!1,()=>{r.current=!0,n.current&&clearTimeout(n.current)}),[]),o}var Eo={};Ue(Eo,{Actions:()=>rh,Description:()=>th,Icon:()=>Jg,Root:()=>Yg,Title:()=>Qg,Visual:()=>Ms});var qg=f(J(),1);var vl="data-wp-hash";function xl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&L_(document)),e.__wpStyleRuntime}function I_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${vl}]`))if(n.getAttribute(vl)===t)return!0;return!1}function Kg(e,t,n){if(!e.head)return;let r=xl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(I_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(vl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function L_(e){let t=xl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Kg(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function M_(e,t){let n=xl();n.styles.set(e,t);for(let r of n.documents.keys())Kg(r,e,t)}typeof process>"u",M_("bf8cc785d1",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._5f7db30941de28a4__root{text-wrap:balance;align-items:center;color:var(--wpds-color-foreground-content-neutral,#1e1e1e);display:flex;flex-direction:column;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);gap:var(--wpds-dimension-gap-xs,4px);max-width:var(--wpds-dimension-surface-width-sm,320px);text-align:center}.dde48c3787485ab8__visual{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;justify-content:center;line-height:1;margin-block-end:var(--wpds-dimension-gap-xs,4px)}.c1bd14c4506e8867__icon{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:1px solid var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);border-radius:50%;padding:var(--wpds-dimension-padding-xs,4px)}._4811b2db6b49acd4__title{margin:0}.c0517cde523a2ff3__description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin:0}._5938278e518844cf__actions{align-items:center;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);margin-block-start:var(--wpds-dimension-gap-md,12px);@media (min-width:480px){flex-direction:row;justify-content:center}}}@layer compositions{._4811b2db6b49acd4__title,.c0517cde523a2ff3__description{text-wrap:balance}}}');var Ct={root:"_5f7db30941de28a4__root",visual:"dde48c3787485ab8__visual",icon:"c1bd14c4506e8867__icon",title:"_4811b2db6b49acd4__title",description:"c0517cde523a2ff3__description",actions:"_5938278e518844cf__actions"};var Yg=(0,qg.forwardRef)(function({render:t,...n},r){let o=K(Ct.root);return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Gg=f(J(),1);var Ms=(0,Gg.forwardRef)(function({render:t,...n},r){let o=K(Ct.visual);return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Xg=f(J(),1);var wl=f(B(),1),Jg=(0,Xg.forwardRef)(function({icon:t,className:n,...r},o){return(0,wl.jsx)(Ms,{ref:o,className:K(Ct.icon,n),...r,children:(0,wl.jsx)(It,{icon:t})})});var Zg=f(J(),1);var _l=f(B(),1),D_=(0,_l.jsx)("h2",{}),Qg=(0,Zg.forwardRef)(function({render:t=D_,className:n,children:r,...o},i){return(0,_l.jsx)(pt,{ref:i,variant:"heading-lg",render:t,className:K(Ct.title,n),...o,children:r})});var eh=f(J(),1);var Rl=f(B(),1),F_=(0,Rl.jsx)("p",{}),th=(0,eh.forwardRef)(function({render:t=F_,className:n,children:r,...o},i){return(0,Rl.jsx)(pt,{ref:i,variant:"body-md",render:t,className:K(Ct.description,n),...o,children:r})});var nh=f(J(),1);var rh=(0,nh.forwardRef)(function({render:t,...n},r){let o=K(Ct.actions);return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:o},n)})});var Ds={};Ue(Ds,{ActionButton:()=>Sh,ActionButtonLink:()=>Mh,ActionLink:()=>Fh,Actions:()=>bh,CloseIconButton:()=>wh,Description:()=>gh,List:()=>lh,Root:()=>sh,Title:()=>ph});var ih=f(J(),1);var Sl="data-wp-hash";function Cl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&j_(document)),e.__wpStyleRuntime}function V_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Sl}]`))if(n.getAttribute(Sl)===t)return!0;return!1}function oh(e,t,n){if(!e.head)return;let r=Cl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(V_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Sl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function j_(e){let t=Cl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)oh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function B_(e,t){let n=Cl();n.styles.set(e,t);for(let r of n.documents.keys())oh(r,e,t)}typeof process>"u",B_("7f409b5974","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");var Re={notice:"_4fcc3ec10785101f__notice",icon:"_74ca1ccd439025f4__icon",description:"f19c24799aecdfc5__description",actions:"_100c5d3a700ec2ac__actions",title:"_50e4e4eddbe03cd8__title","action-button":"_7c7ec66a1dc6b297__action-button","action-link":"_4691919b558484f8__action-link","close-icon":"_90875e884ded854f__close-icon","is-info":"ce72fd4cad1504e2__is-info","is-warning":"a5920c712fea2eaa__is-warning","is-success":"_142aecffdc313859__is-success","is-error":"dc5849c75608480d__is-error"};var Ar=f(B(),1),U_={neutral:null,info:qc,warning:Bc,success:Yc,error:zc},sh=(0,ih.forwardRef)(function({intent:t="neutral",children:n,icon:r,render:o,politeness:i="polite",spokenMessage:s,...a},c){let l=r===null?null:r??U_[t],u={className:K(Re.notice,Re[`is-${t}`],bt["box-sizing"]),"data-wp-ui-notice-politeness":i,"data-wp-ui-notice-spoken-message":s,children:(0,Ar.jsxs)(Ar.Fragment,{children:[n,l&&(0,Ar.jsx)(It,{className:Re.icon,icon:l})]})};return Pe({defaultTagName:"div",render:o,ref:c,props:ve(u,a)})});var Qn=f(qn(),1),Cn=f(J(),1);var rn=f(B(),1),ah="[data-wp-ui-notice-list]",$_=`.${Re.notice}, .${Re.actions}, ${ah}`,Tl='[hidden], [aria-hidden="true"]',H_="address, article, aside, blockquote, br, caption, dd, details, div, dl, dt, fieldset, figcaption, figure, footer, form, h1, h2, h3, h4, h5, h6, header, hgroup, hr, legend, li, main, menu, nav, ol, p, pre, search, section, summary, table, td, th, tr, ul";function El(e){let t=e.ownerDocument.defaultView?.ShadowRoot;return e.assignedSlot??e.parentElement??(t&&e.parentNode instanceof t?e.parentNode.host:null)}function ch(e,t){for(let n=e;n;n=n.parentElement){if(n.matches(Tl))return!0;if(n===t)break}return!1}function z_(e){function t(r){return Array.from(e.querySelectorAll(`.${Re[r]}`)).filter(o=>o.closest($_)===e&&!ch(o,e)).map(o=>{let i="",s=!1;function a(c){if(c.nodeType===Node.TEXT_NODE){let u=c.textContent??"";if(!u)return;s&&/\S$/.test(i)&&/^\S/.test(u)&&(i+=" "),s=!1,i+=u;return}if(c.nodeType!==Node.ELEMENT_NODE||c.matches(Tl))return;let l=c.matches(H_);s||=l,c.childNodes.forEach(a),s||=l}return o.childNodes.forEach(a),i.trim()}).filter(Boolean).join(" ")}let n=t("title");return[n,t("description")].filter(Boolean).join(new RegExp("\\p{Sentence_Terminal}$","u").test(n)?" ":". ")}var lh=(0,Cn.forwardRef)(function({children:t,liveRegionContainer:n,...r},o){let[i,s]=(0,Cn.useState)(new Map),a=(0,Cn.useRef)(void 0),c=(0,Qn.useEvent)((m,p)=>{if(!n)return ch(m,p)?"hidden":"visible";let h=m.dataset.wpUiNoticeSpokenMessage===void 0?Tl:"[hidden]";for(let b=m;b;b=El(b))if(b.matches(h))return b!==p&&p.contains(b)?"hidden":"list-hidden";return"visible"}),l=(0,Qn.useRefEffect)(m=>{let p=0,h=new Map,b=()=>{let w=new Map;for(let x of m.querySelectorAll(`.${Re.notice}`)){if(x.closest(ah)!==m)continue;let y=c(x,m);y!=="hidden"&&w.set(x,{id:h.get(x)?.id??p++,message:x.dataset.wpUiNoticeSpokenMessage??z_(x),politeness:x.dataset.wpUiNoticePoliteness,listHidden:y==="list-hidden"})}return w};h=b(),s(w=>w.size?new Map:w);let R=()=>{let w=b(),x=new Map;for(let[y,_]of w){let S=h.get(y);_.message&&!_.listHidden&&_.politeness!=="off"&&(_.message!==S?.message||_.politeness!==S?.politeness)&&x.set(y,_)}h=w,s(y=>{let _=new Map(y);for(let S of y.keys()){let E=w.get(S);(!E?.message||E.listHidden||E.politeness==="off")&&_.delete(S)}for(let[S,E]of x)_.set(S,E);return x.size||_.size!==y.size?_:y})};a.current=R;let v=new MutationObserver(R);return v.observe(m,{childList:!0,characterData:!0,subtree:!0,attributeFilter:["hidden","aria-hidden","data-wp-ui-notice-politeness","data-wp-ui-notice-spoken-message"]}),()=>{v.disconnect(),a.current=void 0}},[c]),u=(0,Qn.useRefEffect)(m=>{let p=new MutationObserver(()=>a.current?.());for(let h=El(m);h;h=El(h))p.observe(h,{attributeFilter:["hidden","aria-hidden"]});return()=>p.disconnect()},[]),d=(0,Qn.useMergeRefs)([o,l,n?u:null]),g=(0,rn.jsx)(nn,{"aria-live":n?"off":void 0,children:["polite","assertive"].map(m=>(0,rn.jsx)("div",{role:m==="polite"?"status":"alert","aria-atomic":!1,"aria-relevant":"additions text",children:Array.from(i.values(),p=>p.politeness===m?(0,rn.jsx)("div",{"aria-atomic":"true",children:p.message},p.id):null)},m))});return(0,rn.jsxs)(Co,{ref:d,direction:"column",gap:"sm",...r,"data-wp-ui-notice-list":"",children:[(0,rn.jsx)(rn.Fragment,{children:t}),n?(0,Cn.createPortal)(g,n):g]})});var uh=f(J(),1);var dh=f(B(),1),ph=(0,uh.forwardRef)(function({className:t,...n},r){return(0,dh.jsx)(pt,{ref:r,variant:"heading-md",className:K(Re.title,t),...n})});var fh=f(J(),1);var mh=f(B(),1),gh=(0,fh.forwardRef)(function({className:t,...n},r){return(0,mh.jsx)(pt,{ref:r,variant:"body-md",className:K(Re.description,t),...n})});var hh=f(J(),1);var bh=(0,hh.forwardRef)(function({render:t,...n},r){return Pe({defaultTagName:"div",render:t,ref:r,props:ve({className:Re.actions},n)})});var yh=f(J(),1),vh=f(Rt(),1);var xh=f(B(),1),wh=(0,yh.forwardRef)(function({className:t,icon:n=$c,label:r=(0,vh.__)("Dismiss"),...o},i){return(0,xh.jsx)(yl,{...o,ref:i,className:K(Re["close-icon"],t),variant:"minimal",size:"small",tone:"neutral",icon:n,label:r})});var _h=f(J(),1);var Rh=f(B(),1),Sh=(0,_h.forwardRef)(function({className:t,loading:n,loadingAnnouncement:r,variant:o,...i},s){return(0,Rh.jsx)(rt,{...i,...n!==void 0?{loading:n,loadingAnnouncement:r??""}:{},ref:s,size:"compact",tone:"neutral",variant:o,className:K(Re["action-button"],Re[`is-action-button-${o}`],t)})});var Ih=f(J(),1);var Th=f(J(),1);var kl="data-wp-hash";function Nl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&K_(document)),e.__wpStyleRuntime}function W_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${kl}]`))if(n.getAttribute(kl)===t)return!0;return!1}function Ch(e,t,n){if(!e.head)return;let r=Nl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(W_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(kl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function K_(e){let t=Nl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Ch(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function q_(e,t){let n=Nl();n.styles.set(e,t);for(let r of n.documents.keys())Ch(r,e,t)}typeof process>"u",q_("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var Eh={"button-link":"_536f317cc24e88ad__button-link"};var kh=f(B(),1),Nh=(0,Th.forwardRef)(function({tone:t="brand",variant:n="solid",size:r="default",className:o,children:i,...s},a){return(0,kh.jsx)(Jn,{ref:a,variant:"unstyled",className:K(Eh["button-link"],n!=="unstyled"&&nt.button,nt[`is-${t}`],nt[`is-${n}`],nt[`is-${r}`],o),...s,children:i})});var Ph=f(J(),1);var Ah=f(B(),1),Pl=(0,Ph.forwardRef)(function(t,n){return(0,Ah.jsx)(vo,{ref:n,...t})});Pl.displayName="ButtonLink.Icon";var Oh=Object.assign(Nh,{Icon:Pl});var Lh=f(B(),1),Mh=(0,Ih.forwardRef)(function({className:t,variant:n,...r},o){return(0,Lh.jsx)(Oh,{...r,ref:o,size:"compact",tone:"neutral",variant:n,className:K(Re["action-button"],t)})});var Dh=f(J(),1);var Al=f(B(),1),Fh=(0,Dh.forwardRef)(function({className:t,render:n,...r},o){return(0,Al.jsx)(pt,{ref:o,className:K(Re["action-link"],t),...r,variant:"body-md",render:(0,Al.jsx)(Jn,{tone:"neutral",variant:"default",render:n})})});var tr={};Ue(tr,{List:()=>Uh,Panel:()=>qh,Root:()=>Gh,Tab:()=>Jh});var er=f(J(),1);var Bh=f(qn(),1);var Ol="data-wp-hash";function Il(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&G_(document)),e.__wpStyleRuntime}function Y_(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ol}]`))if(n.getAttribute(Ol)===t)return!0;return!1}function Vh(e,t,n){if(!e.head)return;let r=Il(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(Y_(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ol,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function G_(e){let t=Il();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Vh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function X_(e,t){let n=Il();n.styles.set(e,t);for(let r of n.documents.keys())Vh(r,e,t)}typeof process>"u",X_("4fe0235857",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.b52027e89577c425__tablist{--direction-start:left;--direction-end:right;align-items:stretch;display:flex;overflow-inline:auto;overscroll-behavior-inline:none}.b52027e89577c425__tablist:dir(rtl){--direction-start:right;--direction-end:left}.b52027e89577c425__tablist{position:relative}.b52027e89577c425__tablist[data-orientation=horizontal]{--fade-width:4rem;--fade-gradient-base:transparent 0%,#000 var(--fade-width);--fade-gradient-composed:var(--fade-gradient-base),#000 60%,transparent 50%;max-width:100%;min-width:0;width:fit-content}.b52027e89577c425__tablist[data-orientation=horizontal]:not(._1b2afd5d8b4e4d3b__is-scrolling){overflow:visible}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first{mask-image:linear-gradient(to var(--direction-end),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to var(--direction-start),var(--fade-gradient-base))}.b52027e89577c425__tablist[data-orientation=horizontal].a748791d2476b882__is-overflowing-first.de9499c98abfeaf8__is-overflowing-last{mask-image:linear-gradient(to right,var(--fade-gradient-composed)),linear-gradient(to left,var(--fade-gradient-composed))}.b52027e89577c425__tablist[data-orientation=horizontal]._4f86bd1583b4d616__is-minimal-variant{gap:1rem}.b52027e89577c425__tablist[data-orientation=vertical]{flex-direction:column}@media not (prefers-reduced-motion){.fc69e98ce4a79364__indicator{transition-duration:.2s;transition-property:translate,width,height;transition-timing-function:ease-out}}.fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);pointer-events:none;position:absolute;z-index:1}@media not (forced-colors:active){.b52027e89577c425__tablist:has(>._0bf827d56aedad87__tab[aria-selected=true]:not([data-disabled]):focus-visible) .fc69e98ce4a79364__indicator{background-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}}@media (forced-colors:active){.fc69e98ce4a79364__indicator{background-color:CanvasText}}.fc69e98ce4a79364__indicator[data-orientation=horizontal]{bottom:0;height:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));left:0;translate:var(--active-tab-left) 0;width:var(--active-tab-width)}.fc69e98ce4a79364__indicator[data-orientation=vertical]{height:max(0px,var(--active-tab-height) - 2 * var(--wpds-dimension-padding-md,12px));inset-inline-start:0;top:var(--wpds-dimension-padding-md,12px);translate:0 var(--active-tab-top);width:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._0bf827d56aedad87__tab{align-items:center;background:transparent;border:none;border-radius:0;box-shadow:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);cursor:var(--wpds-cursor-control,pointer);display:flex;flex:1 0 auto;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);font-weight:400;line-height:1.2;outline:none;padding:0;position:relative;white-space:nowrap;z-index:1}._0bf827d56aedad87__tab:is([aria-selected=true],[data-disabled]){cursor:default}._0bf827d56aedad87__tab[data-disabled]{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){._0bf827d56aedad87__tab[data-disabled]{color:GrayText}}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible){color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._0bf827d56aedad87__tab:not([data-disabled]):is(:not([aria-selected=true]):hover,:not([aria-selected=true]):active,:focus-visible):after{background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);box-shadow:0 0 0 var(--_wp-ui-tabs-background-overhang,0) var(--wpds-color-background-interactive-neutral-weak-active,#ececec);opacity:1}._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{border-radius:var(--wpds-border-radius-sm,2px);opacity:0;pointer-events:none;position:absolute;z-index:-1}@media not (prefers-reduced-motion){._0bf827d56aedad87__tab:after,._0bf827d56aedad87__tab:before{transition:opacity .1s linear}}._0bf827d56aedad87__tab:focus-visible:after,._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:before{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));opacity:1;outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px));outline-offset:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*-1)}[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-inset:calc((48px - var(--wpds-dimension-size-md, 32px))/2);height:48px;padding-inline:var(--wpds-dimension-padding-lg,16px);scroll-margin:24px}[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{content:"";inset:var(--_wp-ui-tabs-background-inset)}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab{--_wp-ui-tabs-background-overhang:var(--wpds-dimension-padding-xs,4px);padding-inline:0}._4f86bd1583b4d616__is-minimal-variant[data-orientation=horizontal] ._0bf827d56aedad87__tab:after{border-radius:0;clip-path:inset(calc(var(--_wp-ui-tabs-background-overhang)*-1) round var(--wpds-border-radius-sm,2px));inset-block:calc(var(--_wp-ui-tabs-background-inset) + var(--_wp-ui-tabs-background-overhang));inset-inline:0;outline-offset:calc(var(--_wp-ui-tabs-background-overhang) - var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)))}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring):after{outline:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:not(:has(>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring)):after{border-radius:max(0px,var(--wpds-border-radius-sm,2px) - var(--_wp-ui-tabs-background-overhang))}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:before{content:"";inset-block:var(--_wp-ui-tabs-background-inset);inset-inline:0;z-index:0}._4f86bd1583b4d616__is-minimal-variant._1b2afd5d8b4e4d3b__is-scrolling[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible:after{outline:none}[data-orientation=vertical] ._0bf827d56aedad87__tab{min-height:var(--wpds-dimension-size-lg,40px);padding:var(--wpds-dimension-padding-md,12px)}[data-orientation=vertical] ._0bf827d56aedad87__tab:after{content:"";inset:0}._3c4c6485a7535e47__focus-ring{display:none;pointer-events:none}._4f86bd1583b4d616__is-minimal-variant:not(._1b2afd5d8b4e4d3b__is-scrolling)[data-orientation=horizontal] ._0bf827d56aedad87__tab:focus-visible>._2b6f6b5f5f47c669__tab-children>._3c4c6485a7535e47__focus-ring{container-type:size;display:block;height:calc(100% - var(--_wp-ui-tabs-background-inset)*2);inset-inline-start:0;overflow:visible;position:absolute;top:var(--_wp-ui-tabs-background-inset);width:100%}._3c4c6485a7535e47__focus-ring rect{x:calc(var(--_wp-ui-tabs-background-overhang)*-1);rx:min(var(--wpds-border-radius-sm,2px),50cqh,50% + var(--_wp-ui-tabs-background-overhang));fill:none;stroke:var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));stroke-width:calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px))*2);clip-path:inset(0 round var(--wpds-border-radius-sm,2px)) fill-box;height:100%;width:calc(100% + var(--_wp-ui-tabs-background-overhang)*2)}@media (forced-colors:active){._3c4c6485a7535e47__focus-ring rect{stroke:CanvasText}}._2b6f6b5f5f47c669__tab-children{align-items:center;display:flex;flex-grow:1}[data-orientation=horizontal] ._2b6f6b5f5f47c669__tab-children{justify-content:center}[data-orientation=vertical] ._2b6f6b5f5f47c669__tab-children{justify-content:start}}}._0bf827d56aedad87__tab ._3c4c6485a7535e47__focus-ring{all:revert-layer}');var Lt={tablist:"b52027e89577c425__tablist","is-scrolling":"_1b2afd5d8b4e4d3b__is-scrolling","is-overflowing-first":"a748791d2476b882__is-overflowing-first","is-overflowing-last":"de9499c98abfeaf8__is-overflowing-last","is-minimal-variant":"_4f86bd1583b4d616__is-minimal-variant",indicator:"fc69e98ce4a79364__indicator",tab:"_0bf827d56aedad87__tab","tab-children":"_2b6f6b5f5f47c669__tab-children","focus-ring":"_3c4c6485a7535e47__focus-ring"};var Fs=f(B(),1),jh=1,Uh=(0,er.forwardRef)(function({children:t,variant:n="default",className:r,activateOnFocus:o,...i},s){let[a,c]=(0,er.useState)(null),[l,u]=(0,er.useState)({first:!1,last:!1,isScrolling:!1});(0,er.useEffect)(()=>{if(!a)return;let g=()=>{let{scrollWidth:v,clientWidth:w,scrollLeft:x}=a,y=Math.max(v-w,0),_=(a.dir||(typeof window<"u"?window.getComputedStyle(a).direction:"ltr"))==="rtl"&&x<0?-x:x,S={first:_>jh,last:_<y-jh,isScrolling:v>w};u(E=>E.first===S.first&&E.last===S.last&&E.isScrolling===S.isScrolling?E:S)},m=new ResizeObserver(g),p=()=>{m.disconnect(),m.observe(a),a.querySelectorAll('[role="tab"]').forEach(v=>m.observe(v))},h=new MutationObserver(p);h.observe(a,{childList:!0,subtree:!0});let b=!1,R=()=>{b||(requestAnimationFrame(()=>{g(),b=!1}),b=!0)};return a.addEventListener("scroll",R,{passive:!0}),p(),g(),()=>{a.removeEventListener("scroll",R),m.disconnect(),h.disconnect()}},[a]);let d=(0,Bh.useMergeRefs)([s,g=>c(g)]);return(0,Fs.jsxs)(Ot.List,{ref:d,activateOnFocus:o,"data-select-on-move":o?"true":"false",className:K(Lt.tablist,l.isScrolling&&Lt["is-scrolling"],l.first&&Lt["is-overflowing-first"],l.last&&Lt["is-overflowing-last"],Lt[`is-${n}-variant`],r),...i,tabIndex:i.tabIndex??(l.isScrolling?-1:void 0),children:[t,(0,Fs.jsx)(Ot.Indicator,{className:Lt.indicator})]})});var Wh=f(J(),1);var Ye=f(J(),1);var To=f(B(),1),Vs=!1,Ll=Vs?(0,Ye.createContext)(null):null;function J_(){let e=(0,Ye.useContext)(Ll);(0,Ye.useEffect)(()=>{if(e)return e.registerTab()},[e])}function Z_(){}var $h=Vs?J_:Z_;function Q_(){let e=(0,Ye.useContext)(Ll);(0,Ye.useEffect)(()=>{if(e)return e.registerPanel()},[e])}function eR(){}var Hh=Vs?Q_:eR;function tR({children:e}){let t=(0,Ye.useRef)(0),n=(0,Ye.useRef)(0),r=Wg(()=>{let a=t.current,c=n.current;if(a!==c)throw new Error(`Tabs: Tab/Panel count mismatch (${a} Tabs, ${c} Panels). Each Tab must be associated with exactly one Panel. Mismatched or missing associations can break screen reader navigation and violate WAI-ARIA Tabs pattern requirements.`)}),o=(0,Ye.useCallback)(()=>(t.current+=1,r(),()=>{t.current-=1,r()}),[r]),i=(0,Ye.useCallback)(()=>(n.current+=1,r(),()=>{n.current-=1,r()}),[r]),s=(0,Ye.useMemo)(()=>({registerTab:o,registerPanel:i}),[o,i]);return(0,To.jsx)(Ll.Provider,{value:s,children:e})}function nR({children:e}){return(0,To.jsx)(To.Fragment,{children:e})}var zh=Vs?tR:nR;var Kh=f(B(),1),qh=(0,Wh.forwardRef)(function({className:t,...n},r){return Hh(),(0,Kh.jsx)(Ot.Panel,{ref:r,className:K(Me.div,Rn["outset-ring--focus-visible"],t),...n})});var Yh=f(J(),1);var js=f(B(),1),Gh=(0,Yh.forwardRef)(function({...t},n){return(0,js.jsx)(Os,{children:(0,js.jsx)(zh,{children:(0,js.jsx)(Ot.Root,{ref:n,...t})})})});var Xh=f(J(),1);var Or=f(B(),1),Jh=(0,Xh.forwardRef)(function({className:t,children:n,...r},o){return $h(),(0,Or.jsx)(Ot.Tab,{ref:o,className:K(Lt.tab,t),...r,children:(0,Or.jsxs)("span",{className:Lt["tab-children"],children:[n,(0,Or.jsx)("svg",{"aria-hidden":"true",focusable:"false",width:"0",height:"0",className:Lt["focus-ring"],children:(0,Or.jsx)("rect",{})})]})})});var Qh=f(J(),1);var Ml="data-wp-hash";function Dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oR(document)),e.__wpStyleRuntime}function rR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ml}]`))if(n.getAttribute(Ml)===t)return!0;return!1}function Zh(e,t,n){if(!e.head)return;let r=Dl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(rR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ml,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function oR(e){let t=Dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)Zh(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function iR(e,t){let n=Dl();n.styles.set(e,t);for(let r of n.documents.keys())Zh(r,e,t)}typeof process>"u",iR("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');var Ir={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"};var nr=f(B(),1),Fl=(0,Qh.forwardRef)(function({intent:t="none",className:n,children:r,infotip:o,render:i,...s},a){let c=(0,nr.jsxs)(pt,{ref:a,className:K(Ir.badge,Ir[`is-${t}-intent`],n),...s,render:o?(0,nr.jsx)(o.popover.Trigger,{className:K(Ir["infotip-trigger"],Me.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,nr.jsx)("span",{className:Ir.label,children:r}),o&&(0,nr.jsx)(It,{icon:Wc,size:16,"aria-hidden":"true",className:Ir["infotip-icon"]})]});return o?(0,nr.jsxs)(o.popover.Root,{children:[c,o.popup]}):c});var cb=f(qn(),1),lb=f(J(),1);var Vl="data-wp-hash";function jl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aR(document)),e.__wpStyleRuntime}function sR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Vl}]`))if(n.getAttribute(Vl)===t)return!0;return!1}function eb(e,t,n){if(!e.head)return;let r=jl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(sR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Vl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function aR(e){let t=jl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)eb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cR(e,t){let n=jl();n.styles.set(e,t);for(let r of n.documents.keys())eb(r,e,t)}typeof process>"u",cR("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");var Bl={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"};var ko=f(J(),1);var Ul="data-wp-hash";function $l(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uR(document)),e.__wpStyleRuntime}function lR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ul}]`))if(n.getAttribute(Ul)===t)return!0;return!1}function tb(e,t,n){if(!e.head)return;let r=$l(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(lR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Ul,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function uR(e){let t=$l();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)tb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dR(e,t){let n=$l();n.styles.set(e,t);for(let r of n.documents.keys())tb(r,e,t)}typeof process>"u",dR("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');var Wt={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"};var No=f(B(),1),nb=(0,ko.forwardRef)(function({className:t,children:n,visuallyDisabled:r,size:o="default",isBorderless:i,prefix:s,suffix:a,...c},l){return(0,No.jsxs)("div",{ref:l,className:K(Me.div,bt["box-sizing"],Wt["input-layout"],Wt[`is-size-${o}`],r&&Wt["is-disabled"],i&&Wt["is-borderless"],t),...c,children:[ko.Children.count(s)>0&&(0,No.jsx)("div",{className:Wt["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,ko.Children.count(a)>0&&(0,No.jsx)("div",{className:Wt["slot-wrapper"],"data-slot-type":"suffix",children:a})]})});var rb=f(J(),1);var ob=f(B(),1),Hl=(0,rb.forwardRef)(function({padding:t="default",className:n,...r},o){return(0,ob.jsx)("div",{ref:o,className:K(Wt["input-layout-slot"],Wt[`is-padding-${t}`],n),...r})});Hl.displayName="InputLayout.Slot";var ib=Object.assign(nb,{Slot:Hl});var Lr=f(J(),1);function sb(e){return e==null?"":String(e)}function ab(e){let{type:t,value:n,defaultValue:r,"aria-valuetext":o,onValueChange:i}=e,s=t==="number"&&o===void 0,a=s&&n===void 0,c=(0,Lr.useRef)(null),[l,u]=(0,Lr.useState)(()=>sb(r));(0,Lr.useEffect)(()=>{let m=c.current;if(!a||!m)return;u(m.value);let p=b=>{b.target===m.form&&setTimeout(()=>u(m.value))},{ownerDocument:h}=m;return h.addEventListener("reset",p),()=>h.removeEventListener("reset",p)},[a]);let d=(m,p)=>{a&&u(m),i?.(m,p)},g=a?l:sb(n);return{ref:c,"aria-valuetext":s?g||void 0:o,onValueChange:d}}var zl=f(B(),1),Mr=(0,lb.forwardRef)(function({className:t,size:n="default",prefix:r,suffix:o,style:i,"aria-valuetext":s,onValueChange:a,...c},l){let{ref:u,...d}=ab({type:c.type,value:c.value,defaultValue:c.defaultValue,"aria-valuetext":s,onValueChange:a}),g=(0,cb.useMergeRefs)([l,u]);return(0,zl.jsx)(ib,{className:K(Bl.layout,Rn["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:c.disabled,prefix:r,suffix:o,children:(0,zl.jsx)(bc,{ref:g,className:K(Me.input,Bl.input),...d,...c})})});var rr={};Ue(rr,{Control:()=>Eb,Description:()=>xb,Details:()=>Rb,Item:()=>mb,Label:()=>bb,Root:()=>db,VisualLabel:()=>Gl});var ub=f(J(),1);var Wl=f(B(),1),pR=e=>(0,Wl.jsx)(Co,{...e,direction:"column",gap:"sm"}),db=(0,ub.forwardRef)(function({className:t,render:n=pR,...r},o){return(0,Wl.jsx)(qe.Root,{ref:o,className:K(bt["box-sizing"],t),render:n,...r})});var pb=f(J(),1),fb=f(B(),1),mb=(0,pb.forwardRef)(function(t,n){return(0,fb.jsx)(qe.Item,{ref:n,...t})});var hb=f(J(),1);var Kl="data-wp-hash";function ql(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mR(document)),e.__wpStyleRuntime}function fR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Kl}]`))if(n.getAttribute(Kl)===t)return!0;return!1}function gb(e,t,n){if(!e.head)return;let r=ql(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(fR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Kl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function mR(e){let t=ql();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)gb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gR(e,t){let n=ql();n.styles.set(e,t);for(let r of n.documents.keys())gb(r,e,t)}typeof process>"u",gR("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Kt={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"};var Yl=f(B(),1),bb=(0,hb.forwardRef)(function({className:t,hideFromVision:n,variant:r,...o},i){let s=(0,Yl.jsx)(qe.Label,{ref:i,className:K(Kt.label,r&&Kt[`is-${r}`],t),...o});return n?(0,Yl.jsx)(nn,{render:s}):s});var yb=f(J(),1);var vb=f(B(),1),xb=(0,yb.forwardRef)(function({className:t,...n},r){return(0,vb.jsx)(qe.Description,{ref:r,className:K(Me.p,Kt.description,t),...n})});var wb=f(J(),1),_b=f(Rt(),1);var En=f(B(),1),Rb=(0,wb.forwardRef)(function({className:t,...n},r){return(0,En.jsxs)(En.Fragment,{children:[(0,En.jsx)(nn,{render:(0,En.jsx)(qe.Description,{}),children:(0,_b.__)("More details follow the field.")}),(0,En.jsx)("div",{ref:r,className:K(Kt.description,t),...n})]})});var Sb=f(J(),1),Cb=f(B(),1),Eb=(0,Sb.forwardRef)(function(t,n){return(0,Cb.jsx)(qe.Control,{ref:n,...t})});var Tb=f(J(),1);var Gl=(0,Tb.forwardRef)(function({className:t,render:n,variant:r,...o},i){return Pe({defaultTagName:"span",render:n,ref:i,props:ve(o,{className:K(Kt.label,r&&Kt[`is-${r}`],t)})})});Gl.displayName="Field.VisualLabel";var Pb=f(J(),1);var Xl="data-wp-hash";function Jl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bR(document)),e.__wpStyleRuntime}function hR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Xl}]`))if(n.getAttribute(Xl)===t)return!0;return!1}function kb(e,t,n){if(!e.head)return;let r=Jl(),o=r.injectedStyles.get(e);if(o||(o=new Set,r.injectedStyles.set(e,o)),o.has(t))return;if(hR(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(Xl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),o.add(t)}function bR(e){let t=Jl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,r]of t.styles)kb(e,n,r);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function yR(e,t){let n=Jl();n.styles.set(e,t);for(let r of n.documents.keys())kb(r,e,t)}typeof process>"u",yR("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");var Nb={root:"df5861c8fb684609__root"};var or=f(B(),1),Po=(0,Pb.forwardRef)(function({className:t,label:n,description:r,details:o,hideLabelFromVision:i,...s},a){return(0,or.jsxs)(rr.Root,{className:K(Nb.root,t),children:[(0,or.jsx)(rr.Label,{hideFromVision:i,children:n}),(0,or.jsx)(Mr,{ref:a,...s}),r&&(0,or.jsx)(rr.Description,{children:r}),o&&(0,or.jsx)(rr.Details,{children:o})]})});function qt(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Dr(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Ib(e){return qt(e)&&"data"in e?e.data:e}var xR=new Map([["published","publish"],["scheduled","future"]]),W6=new Map([...xR].map(([e,t])=>[t,e]));var K6=16*1024*1024;var Mb=f(B(),1);var ir=f(I(),1);var Lb=f(B(),1);var wR=f(I(),1);var J6=(0,ir.createContext)(null),Z6=(0,ir.createContext)(null);var _R={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Oe(e,t="default",n){return{..._R[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Bb=f(B(),1);var sr=f(I(),1);var Db=f(B(),1);var Fb=f(I(),1);var nF=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var Vb=f(I(),1),jb=(0,Vb.createContext)(null);var eu=f(B(),1);var Hs=f(I(),1);var Ub=f(B(),1);var Oo=f(I(),1);var tu=f(B(),1);var Io=f(I(),1);var nu=f(B(),1);var Lo=f(I(),1);var Hb={year:"numeric",month:"short",day:"numeric"},o9=new Intl.DateTimeFormat(void 0,Hb),i9=new Intl.DateTimeFormat(void 0,{...Hb,timeZone:"UTC"});var ou=f(B(),1);var iu=f(I(),1);var ru=f(B(),1);var DR=f(I(),1);var zb=f(B(),1);var ce=f(B(),1);var FR={search:"Search people",person:"Person",access:"Access",status:"Status",actions:"Actions",team:"Team member",direct:"Space member",invitation:"Invitation",appUser:"App user",active:"Active",pending:"Pending",suspended:"Suspended",deletionRequested:"Deletion requested",deleted:"Deleted",unknown:"Unavailable",empty:"No people yet.",noResults:"No matching people found.",loading:"Loading people\u2026",previous:"Previous",next:"Next",retry:"Try again"};function VR(e,t){return e.kind==="invitation"?t.invitation:e.kind==="app_user"?t.appUser:e.source==="team"?t.team:t.direct}var jR={active:"active",pending:"pending",suspended:"suspended",deletion_requested:"deletionRequested",deleted:"deleted",unknown:"unknown"},BR={active:"stable",pending:"informational",suspended:"high",deletion_requested:"medium",deleted:"draft",unknown:"none"};function Wb({people:e,search:t,onSearch:n,loading:r,saving:o=!1,hasNext:i,hasPrevious:s,onNext:a,onPrevious:c,filters:l,renderActions:u,error:d,onRetry:g,labels:m}){let p={...FR,...m};return(0,ce.jsxs)("div",{className:"sp-ui-root sp-ui-people",children:[(0,ce.jsxs)("div",{className:"sp-ui-toolbar",children:[(0,ce.jsx)(Mr,{type:"search",className:"sp-ui-search",value:t,placeholder:p.search,"aria-label":p.search,disabled:o,onValueChange:n}),l]}),d?(0,ce.jsxs)(Ds.Root,{role:"alert",intent:"error",className:"sp-ui-notice sp-ui-notice-error",children:[(0,ce.jsx)("span",{children:d}),g&&(0,ce.jsx)(rt,{...Oe("ghost","compact"),type:"button",disabled:r,onClick:g,children:p.retry})]}):r&&!e.length?(0,ce.jsxs)("div",{className:"sp-ui-loading",role:"status",children:[(0,ce.jsx)(Yn,{"aria-hidden":"true"}),p.loading]}):e.length?(0,ce.jsxs)("table",{className:"sp-ui-table","aria-busy":r,children:[(0,ce.jsx)("thead",{children:(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("th",{scope:"col",children:p.person}),(0,ce.jsx)("th",{scope:"col",children:p.access}),(0,ce.jsx)("th",{scope:"col",children:p.status}),u&&(0,ce.jsx)("th",{scope:"col",children:p.actions})]})}),(0,ce.jsx)("tbody",{children:e.map(h=>{let b=h.name||h.email||h.id;return(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("td",{children:(0,ce.jsxs)("div",{className:"sp-ui-person",children:[(0,ce.jsxs)("span",{className:"sp-ui-person-avatar","aria-hidden":"true",children:[Array.from(b)[0]?.toLocaleUpperCase(),h.avatarUrl?.startsWith("https://")&&(0,ce.jsx)("img",{src:h.avatarUrl,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:R=>{R.currentTarget.hidden=!0}},h.avatarUrl)]}),(0,ce.jsxs)("div",{children:[(0,ce.jsx)("strong",{children:b}),h.email&&h.email!==b&&(0,ce.jsx)("div",{className:"sp-ui-cell-muted",children:h.email})]})]})}),(0,ce.jsxs)("td",{children:[VR(h,p),h.role&&(0,ce.jsx)("div",{className:"sp-ui-cell-muted",children:h.role})]}),(0,ce.jsx)("td",{children:(0,ce.jsx)(Fl,{className:"sp-ui-badge",intent:BR[h.status],children:p[jR[h.status]]})}),u&&(0,ce.jsx)("td",{children:u(h)})]},`${h.kind}:${h.id}`)})})]}):(0,ce.jsx)(Eo.Root,{role:"status",className:"sp-ui-empty",children:(0,ce.jsx)(Eo.Description,{children:t.trim()?p.noResults:p.empty})}),(s||i)&&(0,ce.jsxs)("div",{className:"sp-ui-pagination",children:[(0,ce.jsx)(rt,{...Oe("secondary","compact"),type:"button",disabled:o||r||!s,onClick:c,children:p.previous}),(0,ce.jsx)(rt,{...Oe("secondary","compact"),type:"button",disabled:o||r||!i,onClick:a,children:p.next})]})]})}if(!document.head.querySelector("style[data-wp-hash='88a46b5a50']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","88a46b5a50"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
  padding: 0;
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

.sp-ui-field-problem {
  margin-top: -10px;
}

.sp-ui-item-actions, .sp-ui-item-adders {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-icon-btn {
  flex: none;
  width: 28px;
  min-width: 28px;
  height: 28px;
  padding: 0;
}

.sp-ui-links {
  border: 0;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  margin: 0;
  padding: 0;
  display: flex;
}

.sp-ui-links > legend {
  margin-bottom: 8px;
  padding: 0;
}

.sp-ui-chosen, .sp-ui-media {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}

.sp-ui-chosen {
  flex-wrap: wrap;
  gap: 6px;
}

.sp-ui-chosen li {
  background: var(--sp-field);
  border-radius: 999px;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding-inline: 12px 2px;
  font-size: 13px;
  line-height: 32px;
  display: flex;
}

.sp-ui-chosen li > span, .sp-ui-media-name {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.sp-ui-media {
  flex-direction: column;
  gap: 8px;
}

.sp-ui-media li {
  align-items: center;
  gap: 4px;
  min-width: 0;
  margin: 0;
  font-size: 13px;
  display: flex;
}

.sp-ui-media-name {
  flex: 1;
  min-width: 0;
}

.sp-ui-media-thumb {
  object-fit: cover;
  border-radius: var(--sp-radius-md);
  background: var(--sp-muted);
  flex: none;
  width: 72px;
  height: 72px;
  margin-inline-end: 8px;
}

.sp-ui-media-add {
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-media-add > .sp-ui-field {
  flex: 200px;
}

.sp-ui-rich {
  border: 1px solid var(--sp-input);
  border-radius: var(--sp-radius-md);
  background: var(--sp-field);
  min-width: 0;
}

.sp-ui-rich:focus-within {
  outline: 2px solid var(--sp-ring);
}

.sp-ui-rich[data-invalid] {
  border-color: var(--sp-destructive-text);
}

.sp-ui-rich-toolbar, .sp-ui-rich-link {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  padding: 6px;
  display: flex;
}

.sp-ui-icon-btn:is(:disabled, [data-disabled], [aria-disabled="true"]) {
  background: none;
  border-color: #0000;
}

.sp-ui-rich-toolbar [aria-pressed="true"] {
  background: var(--sp-muted-hover);
}

.sp-ui-rich-link {
  gap: 8px;
}

.sp-ui-rich-link > :first-child {
  flex: 180px;
}

.sp-ui-rich-text {
  min-height: 120px;
  max-height: 60vh;
  color: var(--sp-fg);
  font: 400 14px/1.6 var(--sp-font-sans);
  overflow-wrap: anywhere;
  outline: none;
  padding: 12px;
  overflow: auto;
}

.sp-ui-rich-text > :first-child {
  margin-top: 0;
}

.sp-ui-rich-text > :last-child {
  margin-bottom: 0;
}

.sp-ui-rich-text :is(p, ul, ol, blockquote, pre) {
  margin: 0 0 12px;
}

.sp-ui-rich-text :is(ul, ol) {
  padding-inline-start: 24px;
}

.sp-ui-rich-text ul {
  list-style: outside;
}

.sp-ui-rich-text ol {
  list-style: decimal;
}

.sp-ui-rich-text li > p {
  margin: 0;
}

.sp-ui-rich-text :is(h1, h2, h3, h4, h5, h6) {
  margin: 20px 0 8px;
  font-weight: 600;
  line-height: 1.3;
}

.sp-ui-rich-text h2 {
  font-size: 20px;
}

.sp-ui-rich-text h3 {
  font-size: 16px;
}

.sp-ui-rich-text blockquote {
  border-inline-start: 3px solid var(--sp-border);
  padding-inline-start: 12px;
}

.sp-ui-rich-text a {
  color: inherit;
  text-decoration: underline;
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
`)),document.head.appendChild(e)}var ae=f(Rt());import{Page as ZR}from"@spacepress-admin/admin-toolkit";var Tn=f(J()),qb=f(qn()),Je=f(Rt()),Vr=f(B());import{DataViews as UR,filterSortAndPaginate as $R}from"@spacepress-admin/dataviews";var HR=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});function zR(e){if(e==null||e==="")return"\u2014";let t=typeof e=="number"?e:Number(e),n=!Number.isNaN(t)&&t>1e9?new Date(t>1e12?t:t*1e3):new Date(String(e));return Number.isNaN(n.getTime())?String(e):HR.format(n)}function Kb(e){if(typeof e=="string")try{e=JSON.parse(e)}catch{return String(e)}return Array.isArray(e)?e.filter(t=>typeof t=="string").join(", "):""}var WR={name:(0,Je.__)("Name","spacepress-admin"),id:(0,Je.__)("ID","spacepress-admin"),origins:(0,Je.__)("Allowed origins","spacepress-admin"),redirects:(0,Je.__)("Callback URLs","spacepress-admin"),enabled:(0,Je.__)("Status","spacepress-admin"),label:(0,Je.__)("Session","spacepress-admin"),wp_user_id:(0,Je.__)("User ID","spacepress-admin"),created_at:(0,Je.__)("Created","spacepress-admin"),expires_at:(0,Je.__)("Expires","spacepress-admin"),revoked_at:(0,Je.__)("Revoked","spacepress-admin"),type:(0,Je.__)("Event","spacepress-admin")},zs={organizations:["name","id","created_at"],applications:["name","id","origins","enabled","redirects"],sessions:["label","wp_user_id","created_at","expires_at","revoked_at"],"security-events":["type","wp_user_id","created_at"]};function su(e,t){let n=e[t];switch(t){case"name":return String(e.name??e.display_name??e.id);case"origins":return Kb(n)||String(e.origin??"");case"redirects":return Kb(n);case"enabled":return Number(n)===1?(0,Je.__)("Enabled","spacepress-admin"):(0,Je.__)("Disabled","spacepress-admin");case"label":return String(n||String(e.id).slice(0,12));case"wp_user_id":return Number(n)?"#"+String(n):"";case"created_at":case"expires_at":case"revoked_at":return zR(n);default:return String(n??"")}}function Ws({section:e,rows:t,actions:n,loading:r}){let[o,i]=(0,Tn.useState)(!1),s=(0,qb.useResizeObserver)(w=>{let x=w[0]?.contentRect.width;x&&i(x<800)}),[a,...c]=zs[e],[l,u]=(0,Tn.useState)({type:"table",page:1,perPage:20,fields:zs[e],layout:{styles:e==="applications"?{name:{width:"17%"},id:{width:"19%"},origins:{width:"20%"},enabled:{minWidth:"12ch"}}:{[a]:{width:"26%"}}}}),[d,g]=(0,Tn.useState)({type:"list",page:1,perPage:20,titleField:a,fields:c}),m=o?d:l;function p(w){let{page:x,perPage:y,search:_,sort:S,filters:E}=w,O={page:x,perPage:y,search:_,sort:S,filters:E};w.type==="list"?(g(w),u(k=>({...k,...O}))):(u(w),g(k=>({...k,...O})))}let h=(0,Tn.useMemo)(()=>zs[e].filter(w=>w.endsWith("_at")),[e]),b=(0,Tn.useMemo)(()=>zs[e].map(w=>{let x=w==="id"&&e==="applications"?(0,Je.__)("Client ID","spacepress-admin"):WR[w],y=h.includes(w);return{id:w,label:x,enableGlobalSearch:!y,getValue:({item:_})=>y?Number(_[w]):su(_,w),render:({item:_})=>(0,Vr.jsxs)("span",{className:"sp-identity-value",children:[o&&w!==a&&(0,Vr.jsxs)("span",{className:"sp-identity-muted",children:[x," "]}),su(_,w)||"\u2014"]})}}),[e,h,o,a]),{data:R,paginationInfo:v}=(0,Tn.useMemo)(()=>{let w=[...b];return m.search&&h.length&&w.push({id:"localized-dates",enableGlobalSearch:!0,getValue:({item:x})=>h.map(y=>su(x,y))}),$R(t,m,w)},[t,m,b,h]);return(0,Vr.jsx)("div",{ref:s,className:"sp-identity-rows",children:(0,Vr.jsx)(UR,{data:R,fields:b,getItemId:w=>String(w.id),view:m,actions:n,onChangeView:p,isLoading:r,defaultLayouts:o?{list:{}}:{table:{}},paginationInfo:v})})}var jr=f(I()),oy=f(qn()),qs=f(au()),iy=f(cu()),sy=f(Jb()),_e=f(Rt());var Mo=f(Rt());function lu(e){return e==null?!1:typeof e=="number"?e<0:e.is_invite===!0||e.id<0}function Ks(e){return e?.sp_account?.type==="member"}function Zb(e){return e?.managed_by?(0,Mo.sprintf)((0,Mo.__)("Manage in %s","spacepress-admin"),e.managed_by):(0,Mo.__)("Manage with the host","spacepress-admin")}var ty=f(Xs()),KR=f(au()),ny=f(cu()),qR=f(J()),YR=f(Rt()),GR=f(ey());import{errorMessage as i7}from"@spacepress-admin/admin-toolkit";function ry(e,t){return(0,ty.default)({path:`/spacepress-admin/v1/users/${e}/${t}`,method:"POST"})}var uu=f(B()),XR={search:(0,_e.__)("Search people","spacepress-admin"),person:(0,_e.__)("Person","spacepress-admin"),access:(0,_e.__)("Access","spacepress-admin"),status:(0,_e.__)("Status","spacepress-admin"),actions:(0,_e.__)("Actions","spacepress-admin"),team:(0,_e.__)("Team member","spacepress-admin"),direct:(0,_e.__)("Space member","spacepress-admin"),invitation:(0,_e.__)("Invitation","spacepress-admin"),appUser:(0,_e.__)("App user","spacepress-admin"),active:(0,_e.__)("Active","spacepress-admin"),pending:(0,_e.__)("Pending","spacepress-admin"),suspended:(0,_e.__)("Suspended","spacepress-admin"),deletionRequested:(0,_e.__)("Deletion requested","spacepress-admin"),deleted:(0,_e.__)("Deleted","spacepress-admin"),unknown:(0,_e.__)("Unavailable","spacepress-admin"),empty:(0,_e.__)("No people yet.","spacepress-admin"),noResults:(0,_e.__)("No matching people found.","spacepress-admin"),loading:(0,_e.__)("Loading people\u2026","spacepress-admin"),previous:(0,_e.__)("Previous","spacepress-admin"),next:(0,_e.__)("Next","spacepress-admin"),retry:(0,_e.__)("Try again","spacepress-admin")};function JR(e){let t=e.sp_account,n=Ks(e),r=lu(e),o=t?.status,i=n?null:e.roles?.map(Dr).join(", ")||null;return{id:String(e.id),kind:r?"invitation":n?"member":"app_user",name:(0,sy.decodeEntities)(e.name||""),email:n||r||!(e.id>0)?null:e.sp_directory_email||null,role:t?.role??i,source:n||r?"direct":"app",status:r?"pending":o==="none"?"active":o??"unknown",avatarUrl:e.avatar_urls?.["48"]??null}}function ay(e){let[t,n]=(0,jr.useState)(""),[r,o]=(0,jr.useState)({search:"",page:1}),i=(0,oy.useDebounce)(o,250),s=window.spAdmin?.canEditUsers===!0,{invalidateResolution:a,receiveEntityRecords:c}=(0,iy.useDispatch)(qs.store),l={...r,context:"view",per_page:20,orderby:"id",order:"desc",_fields:"id,name,avatar_urls,sp_account,is_invite"+(s?",sp_directory_email":"")},{records:u,totalPages:d,status:g,hasResolved:m}=(0,qs.useEntityRecords)("root","user",l,{enabled:e}),p=()=>{a("getEntityRecords",["root","user",l])},h=()=>{c("root","user",[],void 0,!0)},b=x=>{i.cancel(),o(y=>({...y,page:y.page+x}))},R=(0,jr.useMemo)(()=>new Map(u?.map(x=>[String(x.id),x])),[u]),v=(0,jr.useMemo)(()=>u?.map(JR)??[],[u]);return{view:{labels:XR,people:v,search:t,onSearch:x=>{n(x);let y=x.trim();y===r.search?i.cancel():i({search:y,page:1})},loading:!m||t.trim()!==r.search,hasNext:r.page<(d??0),hasPrevious:r.page>1,onPrevious:()=>b(-1),onNext:()=>b(1),error:g==="ERROR"?(0,_e.__)("Could not load people.","spacepress-admin"):void 0,onRetry:p},refresh:p,refreshUsers:h,users:R,refreshing:!m&&u!==null}}function cy({user:e,busy:t,run:n}){let r=e?.sp_account;if(!e||!(e.id>0)||!r||lu(e))return null;if(Ks(e))return r.manage_url?(0,uu.jsx)(Jn,{href:r.manage_url,openInNewTab:!0,children:Zb(r)}):null;let o=r.status==="suspended";return r.type!=="app"||r.can_manage!==!0||!o&&r.status!=="active"&&r.status!=="none"?null:(0,uu.jsx)(rt,{type:"button",...Oe(o?"secondary":"danger","compact"),disabled:t,onClick:()=>void n(()=>ry(e.id,o?"restore":"suspend"),o?(0,_e.__)("Account reactivated.","spacepress-admin"):(0,_e.__)("Suspended and signed out.","spacepress-admin")),children:o?(0,_e.__)("Reactivate","spacepress-admin"):(0,_e.__)("Suspend","spacepress-admin")})}if(!document.head.querySelector("style[data-wp-hash='73a2d3fca1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","73a2d3fca1"),e.appendChild(document.createTextNode(`.sp-identity {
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
`)),document.head.appendChild(e)}var ee=f(B()),du=[{key:"people",label:(0,ae.__)("People","spacepress-admin")},{key:"organizations",label:(0,ae.__)("Organizations","spacepress-admin")},{key:"applications",label:(0,ae.__)("Applications","spacepress-admin")},{key:"sessions",label:(0,ae.__)("Sessions","spacepress-admin")},{key:"authentication",label:(0,ae.__)("Authentication","spacepress-admin")},{key:"security-events",label:(0,ae.__)("Security Events","spacepress-admin")}];function ly(e){if(e&&typeof e=="object"){let t=e;if(t.error&&typeof t.error=="object"&&"message"in t.error)return String(t.error.message);if("message"in t)return String(t.message)}return(0,ae.__)("Unable to complete request.","spacepress-admin")}async function Do(e,t="GET",n){let r=await(0,uy.default)({path:`/spacepress-identity/v1/admin/${e}`,method:t,data:n});return Ib(r)}function QR(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-",t="";for(let n=0;n<24;n++)t+=e[Math.floor(Math.random()*e.length)];return t}function fu(){let[e,t]=(0,ot.useState)("people"),[n,r]=(0,ot.useState)(null),[o,i]=(0,ot.useState)("ready"),s=ay(e==="people"),a=e==="people"?s.view.loading:o==="loading",c=o==="saving",l=e==="people"?c||a||!!s.view.error:o!=="ready",[u,d]=(0,ot.useState)(""),[g,m]=(0,ot.useState)(""),[p,h]=(0,ot.useState)(0),[b,R]=(0,ot.useState)(""),[v,w]=(0,ot.useState)(""),[x,y]=(0,ot.useState)(""),_=(0,ot.useRef)(new Map);function S(){if(e==="people"){s.refresh(),i("ready");return}i("loading"),h(C=>C+1)}(0,ot.useEffect)(()=>{if(d(""),e==="people"){r(null);return}let C=!0;return r(L=>L?.tab===e?L:null),Do(e).then(L=>{C&&(r({tab:e,value:L}),i("ready"))}).catch(L=>{C&&(d(ly(L)),i("failed"))}),()=>{C=!1}},[e,p]);let E=async(C,L)=>{if(!l){i("saving"),d(""),m("");try{await C(),m(L),e==="people"?(s.refreshUsers(),i("ready")):S()}catch(M){d(ly(M)),i("ready")}}},O=()=>{if(e==="people")return(0,ee.jsx)(Wb,{...s.view,saving:c,renderActions:P=>(0,ee.jsx)(cy,{user:s.users.get(P.id),busy:l,run:E})});if(a&&n?.tab!==e)return(0,ee.jsxs)("div",{className:"sp-identity-loading",children:[(0,ee.jsx)(Yn,{}),(0,ee.jsx)("span",{children:(0,ae.__)("Loading\u2026","spacepress-admin")})]});if(!n||n.tab!==e)return null;let C=n.value,L=Array.isArray(C)?C.filter(qt):[];if(e==="organizations"||e==="security-events")return(0,ee.jsx)(Ws,{section:e,rows:L,loading:a});if(e==="applications"){let P={name:b.trim(),redirect_uri:v.trim(),origin:x.trim()},D=l||!P.name||!P.redirect_uri||!P.origin;return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("form",{className:"sp-identity-card",onSubmit:W=>{W.preventDefault(),!D&&E(async()=>{let z=JSON.stringify(P),q=_.current.get(z)??QR();_.current.set(z,q),await Do("applications","POST",{...P,idempotency_key:q}),_.current.clear(),R(""),w(""),y("")},(0,ae.__)("OAuth application registered.","spacepress-admin"))},children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Register OAuth Application","spacepress-admin")}),(0,ee.jsxs)("div",{className:"sp-identity-form-grid",children:[(0,ee.jsx)(Po,{className:"sp-ui-field",label:(0,ae.__)("Name","spacepress-admin"),disabled:c,value:b,onValueChange:R,placeholder:"My Client App"}),(0,ee.jsx)(Po,{className:"sp-ui-field",label:(0,ae.__)("Redirect URI","spacepress-admin"),disabled:c,value:v,onValueChange:w,placeholder:"https://app.example.com/callback"}),(0,ee.jsx)(Po,{className:"sp-ui-field",label:(0,ae.__)("Allowed Origin","spacepress-admin"),disabled:c,value:x,onValueChange:y,placeholder:"https://app.example.com"}),(0,ee.jsx)(rt,{type:"submit",...Oe("primary"),disabled:D,children:(0,ae.__)("Add Application","spacepress-admin")})]})]}),(0,ee.jsx)(Ws,{section:e,rows:L,loading:a,actions:[{id:"status",label:W=>Number(W[0]?.enabled)===1?(0,ae.__)("Disable application","spacepress-admin"):(0,ae.__)("Enable application","spacepress-admin"),isEligible:()=>!l,callback:([W])=>{let z=Number(W.enabled)!==1;E(()=>Do("applications/status","POST",{id:String(W.id),enabled:z}),z?(0,ae.__)("Application enabled.","spacepress-admin"):(0,ae.__)("Application disabled.","spacepress-admin"))}}]})]})}if(e==="sessions")return(0,ee.jsx)(Ws,{section:e,rows:L,loading:a,actions:[{id:"revoke",label:(0,ae.__)("Revoke session","spacepress-admin"),isEligible:P=>!l&&!P.revoked_at,callback:([P])=>{E(()=>Do("sessions/revoke","POST",{user_id:String(P.wp_user_id),id:String(P.id)}),(0,ae.__)("Session revoked.","spacepress-admin"))}}]});let M=qt(C)?C:{},U=Array.isArray(M.providers)?M.providers.map(String):[],T=M.callbacks&&typeof M.callbacks=="object"?M.callbacks:{},A=M.keys&&typeof M.keys=="object"?M.keys:{},Y=Array.isArray(A.keys)?A.keys:[];return(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("div",{className:"sp-identity-card",children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Sign-in Providers","spacepress-admin")}),U.length===0?(0,ee.jsx)("p",{className:"sp-identity-muted",children:(0,ae.__)("Email & password sign-in active. No external OAuth providers configured.","spacepress-admin")}):(0,ee.jsxs)("table",{className:"sp-identity-table",children:[(0,ee.jsx)("thead",{children:(0,ee.jsxs)("tr",{children:[(0,ee.jsx)("th",{children:(0,ae.__)("Provider","spacepress-admin")}),(0,ee.jsx)("th",{children:(0,ae.__)("Redirect URI","spacepress-admin")})]})}),(0,ee.jsx)("tbody",{children:U.map(P=>(0,ee.jsxs)("tr",{children:[(0,ee.jsx)("td",{children:(0,ee.jsx)("span",{className:"sp-identity-badge is-success",children:P})}),(0,ee.jsx)("td",{className:"sp-identity-code",children:String(T[P]??"\u2014")})]},P))})]}),(0,ee.jsx)("p",{className:"sp-identity-muted",children:(0,ae.__)("Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.","spacepress-admin")})]}),(0,ee.jsxs)("div",{className:"sp-identity-card",children:[(0,ee.jsxs)("div",{className:"sp-identity-toolbar",children:[(0,ee.jsx)("h3",{children:(0,ae.__)("Signing Keys (JWKS)","spacepress-admin")}),(0,ee.jsx)(rt,{...Oe("secondary"),disabled:l,loading:c,loadingAnnouncement:(0,ae.__)("Rotating keys\u2026","spacepress-admin"),onClick:()=>void E(()=>Do("keys/rotate","POST"),(0,ae.__)("Signing keys rotated.","spacepress-admin")),children:(0,ae.__)("Rotate Keys","spacepress-admin")})]}),(0,ee.jsxs)("p",{className:"sp-identity-muted",children:[Y.length," ",(0,ae.__)("active signing key(s).","spacepress-admin")]}),Y.map((P,D)=>(0,ee.jsxs)("div",{className:"sp-identity-code",children:["kid: ",String(P.kid??"\u2014")," (",String(P.alg??P.kty??""),")"]},String(P.kid??D)))]})]})},k=(0,ee.jsx)(tr.List,{className:"sp-identity-tabs","aria-label":(0,ae.__)("Identity & Auth","spacepress-admin"),children:du.map(C=>(0,ee.jsx)(tr.Tab,{value:C.key,className:"sp-ui-tab",disabled:c&&C.key!==e,children:C.label},C.key))});return(0,ee.jsx)(tr.Root,{className:"sp-identity",value:e,onValueChange:C=>{let L=du.find(M=>M.key===C);L&&L.key!==e&&!c&&(m(""),i(L.key==="people"?"ready":"loading"),t(L.key))},children:(0,ee.jsx)(ZR,{title:(0,ae.__)("Identity & Auth","spacepress-admin"),subTitle:(0,ae.__)("Accounts, organizations, OAuth applications, sessions, and security logs.","spacepress-admin"),tabs:k,actions:(0,ee.jsx)(rt,{...Oe("secondary","compact"),disabled:a||c,loading:e==="people"?s.refreshing:a&&n?.tab===e,loadingAnnouncement:(0,ae.__)("Refreshing\u2026","spacepress-admin"),onClick:S,children:(0,ae.__)("Refresh","spacepress-admin")}),children:du.map(C=>(0,ee.jsx)(tr.Panel,{value:C.key,children:e===C.key&&(0,ee.jsxs)("div",{className:"sp-identity-body",children:[u&&(0,ee.jsxs)(pu.Notice,{status:"error",isDismissible:o!=="failed",onRemove:()=>d(""),children:[u,o==="failed"&&n?.tab===e&&(0,ee.jsx)("p",{children:(0,ae.__)("Showing previous data. Select Refresh to try again.","spacepress-admin")})]}),g&&(0,ee.jsx)(pu.Notice,{status:"success",isDismissible:!0,onRemove:()=>m(""),children:g}),O()]})},C.key))})})}var _7=fu,R7=void 0,S7="/identity";export{R7 as inspector,S7 as path,_7 as stage};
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
