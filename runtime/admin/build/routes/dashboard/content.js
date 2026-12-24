import '__i18n__';
var Hb=Object.create;var fa=Object.defineProperty;var $b=Object.getOwnPropertyDescriptor;var Ub=Object.getOwnPropertyNames;var Wb=Object.getPrototypeOf,zb=Object.prototype.hasOwnProperty;var Qe=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),it=(e,t)=>{for(var n in t)fa(e,n,{get:t[n],enumerable:!0})},Gb=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Ub(t))!zb.call(e,r)&&r!==n&&fa(e,r,{get:()=>t[r],enumerable:!(o=$b(t,r))||o.enumerable});return e};var p=(e,t,n)=>(n=e!=null?Hb(Wb(e)):{},Gb(t||!e||!e.__esModule?fa(n,"default",{value:e,enumerable:!0}):n,e));var k=Qe((aS,_u)=>{"use strict";_u.exports=window.ReactJSXRuntime});var E=Qe((cS,ku)=>{"use strict";ku.exports=window.React});var Vt=Qe((FS,qu)=>{"use strict";qu.exports=window.ReactDOM});var le=Qe((l0,Qu)=>{"use strict";Qu.exports=window.wp.element});var up=Qe(lp=>{"use strict";var bo=E();function rx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ix=typeof Object.is=="function"?Object.is:rx,sx=bo.useState,ax=bo.useEffect,cx=bo.useLayoutEffect,lx=bo.useDebugValue;function ux(e,t){var n=t(),o=sx({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return cx(function(){r.value=n,r.getSnapshot=t,yc(r)&&i({inst:r})},[e,n,t]),ax(function(){return yc(r)&&i({inst:r}),e(function(){yc(r)&&i({inst:r})})},[e]),lx(n),n}function yc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ix(e,n)}catch{return!0}}function dx(e,t){return t()}var px=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?dx:ux;lp.useSyncExternalStore=bo.useSyncExternalStore!==void 0?bo.useSyncExternalStore:px});var Hi=Qe((KP,dp)=>{"use strict";dp.exports=up()});var fp=Qe(pp=>{"use strict";var $i=E(),fx=Hi();function mx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var gx=typeof Object.is=="function"?Object.is:mx,hx=fx.useSyncExternalStore,bx=$i.useRef,yx=$i.useEffect,vx=$i.useMemo,xx=$i.useDebugValue;pp.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=bx(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=vx(function(){function l(m){if(!c){if(c=!0,d=m,m=o(m),r!==void 0&&s.hasValue){var f=s.value;if(r(f,m))return u=f}return u=m}if(f=u,gx(d,m))return f;var v=o(m);return r!==void 0&&r(f,v)?(d=m,f):(d=m,u=v)}var c=!1,d,u,g=n===void 0?null:n;return[function(){return l(t())},g===null?void 0:function(){return l(g())}]},[t,n,o,r]);var a=hx(e,i[0],i[1]);return yx(function(){s.hasValue=!0,s.value=a},[a]),xx(a),a}});var gp=Qe((JP,mp)=>{"use strict";mp.exports=fp()});var Ms=Qe((U2,fg)=>{"use strict";fg.exports=window.wp.compose});var on=Qe((W2,mg)=>{"use strict";mg.exports=window.wp.i18n});var Lt=Qe((cM,wg)=>{"use strict";wg.exports=window.wp.primitives});var lb=Qe((d4,cb)=>{"use strict";cb.exports=window.wp.coreData});var mu=Qe((p4,ub)=>{"use strict";ub.exports=window.wp.data});var pb=Qe((f4,db)=>{"use strict";db.exports=window.wp.components});var Lb=Qe((bB,Mb)=>{"use strict";Mb.exports=window.wp.preferences});import{Dashboard as da}from"@spacepress-admin/dashboard";import{useDashboardWidgetTypes as GR}from"@spacepress-admin/widgets";var qb=new Map([["published","publish"],["scheduled","future"]]),iS=new Map([...qb].map(([e,t])=>[t,e]));var Zh=p(k(),1);var dn=p(E(),1);var Nu=p(E(),1),Ou={};function Le(e,t){let n=Nu.useRef(Ou);return n.current===Ou&&(n.current=e(t)),n}function to(e,t,n,o){let r=Le(Iu).current;return Kb(r,e,t,n,o)&&Du(r,[e,t,n,o]),r.callback}function Au(e){let t=Le(Iu).current;return Xb(t,e)&&Du(t,e),t.callback}function Iu(){return{callback:null,cleanup:null,refs:[]}}function Kb(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function Xb(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function Du(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Lu=p(E(),1);var Mu=p(E(),1),Jb=parseInt(Mu.version,10);function no(e){return Jb>=e}function ha(e){if(!Lu.isValidElement(e))return null;let t=e,n=t.props;return(no(19)?n?.ref:t.ref)??null}function $o(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function et(){}var Fu=Object.freeze([]),Se=Object.freeze({});function Bu(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}function Vu(e,t){return typeof e=="function"?e(t):e}function ju(e,t){return typeof e=="function"?e(t):e}var Hu={};function tt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return ti(t);let i=ti(e);return t&&(i=Uo(i,t)),n&&(i=Uo(i,n)),o&&(i=Uo(i,o)),r&&(i=Uo(i,r)),i}function $u(e){if(e.length===0)return Hu;if(e.length===1)return ti(e[0]);let t=ti(e[0]);for(let n=1;n<e.length;n+=1)t=Uo(t,e[n]);return t}function ti(e){return Wu(e)?{...e(Hu)}:Zb(e)}function Uo(e,t){return Wu(t)?t(e):Qb(e,t)}function Zb(e){let t={...e};for(let n in t){let o=t[n];Uu(n,o)&&(t[n]=zu(o))}return t}function Qb(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=$o(e.style,o);break}case"className":{e[n]=ba(e.className,o);break}default:Uu(n,o)?e[n]=ey(e[n],o):e[n]=o}}return e}function Uu(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function Wu(e){return typeof e=="function"}function ey(e,t){return t?e?(...n)=>{let o=n[0];if(Gu(o)){let i=o;Wo(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:zu(t):e}function zu(e){return e&&((...t)=>{let n=t[0];return Gu(n)&&Wo(n),e(...t)})}function Wo(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function ba(e,t){return t?e?t+" "+e:t:e}function Gu(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var ya=p(E(),1);function te(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=ry(o));let r=ty(t,n,o);if(n.enabled===!1)return null;let i=n.state??Se;return iy(e,o,r,i)}function ty(e,t,n){let{className:o,style:r}=e,{state:i=Se,ref:s,props:a,stateAttributesMapping:l,enabled:c=!0}=t,d=c?Vu(o,i):void 0,u=c?ju(r,i):void 0,g=c?Bu(i,l):Se,m=c&&a?ny(a):void 0,f=c?$o(g,m)??{}:Se;return typeof document<"u"&&(c?Array.isArray(s)?f.ref=Au([f.ref,ha(n),...s]):f.ref=to(f.ref,ha(n),s):to(null,null)),c?(d!==void 0&&(f.className=ba(f.className,d)),u!==void 0&&(f.style=$o(f.style,u)),f):Se}function ny(e){return Array.isArray(e)?$u(e):tt(void 0,e)}var oy=Symbol.for("react.lazy");function ry(e){if(e?.$$typeof!==oy)return e;let t=dn.Children.toArray(e)[0];return dn.isValidElement(t)?t:e}function iy(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=tt(n,t.props);return r.ref=n.ref,dn.cloneElement(t,r)}return sy(e,n)}function sy(e,t){return e==="button"?(0,ya.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,ya.createElement)("img",{alt:"",...t,key:t.key}):dn.createElement(e,t)}function ay(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var cy=ay("https://base-ui.com/production-error","Base UI"),ye=cy;var ly=p(E(),1),zo={...ly};var va=zo.useInsertionEffect,uy=va&&va!==zo.useLayoutEffect?va:e=>e();function $(e){let t=Le(dy).current;return t.next=e,uy(t.effect),t.trampoline}function dy(){let e={next:void 0,callback:py,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function py(){}var Yu=p(E(),1),fy=()=>{},N=typeof document<"u"?Yu.useLayoutEffect:fy;var Xu=p(E(),1);var Sa=p(Vt(),1);var Ku=p(E(),1);function oo(e){Ku.useEffect(e,Fu)}var ni=null,$S=globalThis.requestAnimationFrame,xa=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},oi=new xa;var yt=class e{static create(){return new e}static request(t){return oi.request(t)}static cancel(t){return oi.cancel(t)}currentId=ni;request(t){this.cancel(),this.currentId=oi.request(()=>{this.currentId=ni,t()})}cancel=()=>{this.currentId!==ni&&(oi.cancel(this.currentId),this.currentId=ni)};disposeEffect=()=>this.cancel};function jt(){let e=Le(yt.create).current;return oo(e.disposeEffect),e}function Ot(e){return e==null?e:"current"in e?e.current:e}function wa(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var ro="data-starting-style",ri="data-ending-style";var ii=null;function my(e){if(!ii){let t=[];ii=t,queueMicrotask(()=>{ii=null,Sa.flushSync(()=>{for(let n of t)n()})})}ii.push(e)}function pn(e,t=!1,n=!1){let o=jt();return $((r,i=null)=>{o.cancel();let s=Ot(e);if(s==null)return;let a=s,l=()=>{if(!n){Sa.flushSync(r);return}my(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(wa(a).map(d=>d.finished.then(et))).then(()=>{i?.aborted||l()},()=>{if(i?.aborted)return;if(wa(a).some(u=>u.pending||u.playState!=="finished")){c();return}l()})}if(t){let d=ro;if(!a.hasAttribute(d)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(d)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[d]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}function fn(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=$(i),a=pn(o,n,r);Xu.useEffect(()=>{if(!t)return;let l=new AbortController;return a(s,l.signal),()=>{l.abort()}},[t,n,s,a])}var gy={[ro]:""},hy={[ri]:""},si={transitionStatus(e){return e==="starting"?gy:e==="ending"?hy:null}};var Ca=p(E(),1);function Ju(e,t=!1,n=!1,o=!1){let[r,i]=Ca.useState(e&&t?"idle":void 0),[s,a]=Ca.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),N(()=>{if(!e&&s&&r!=="ending"&&n){let l=yt.request(()=>{i("ending")});return()=>{yt.cancel(l)}}},[e,s,r,n]),N(()=>{if(!e||t||r===void 0)return;let l=yt.request(()=>{i(void 0)});return()=>{yt.cancel(l)}},[t,e,r]),N(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let l=yt.request(()=>{i("idle")});return()=>{yt.cancel(l)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var Go=0,ze=class e{static create(){return new e}currentId=Go;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Go,n()},t)}isStarted(){return this.currentId!==Go}clear=()=>{this.currentId!==Go&&(clearTimeout(this.currentId),this.currentId=Go)};disposeEffect=()=>this.clear};function Ge(){let e=Le(ze.create).current;return oo(e.disposeEffect),e}function Zu(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=Zu(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function by(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=Zu(e))&&(o&&(o+=" "),o+=t);return o}var ge=by;var Ea="data-wp-hash";function Pa(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vy(document)),e.__wpStyleRuntime}function yy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ea}]`))if(n.getAttribute(Ea)===t)return!0;return!1}function ed(e,t,n){if(!e.head)return;let o=Pa(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yy(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ea,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vy(e){let t=Pa();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ed(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xy(e,t){let n=Pa();n.styles.set(e,t);for(let o of n.documents.keys())ed(o,e,t)}typeof process>"u",xy("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");var mn={"box-sizing":"ccc29f9575c4c758__box-sizing"};var Ta="data-wp-hash";function _a(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ry(document)),e.__wpStyleRuntime}function wy(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ta}]`))if(n.getAttribute(Ta)===t)return!0;return!1}function td(e,t,n){if(!e.head)return;let o=_a(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wy(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ta,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ry(e){let t=_a();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)td(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Sy(e,t){let n=_a();n.styles.set(e,t);for(let o of n.documents.keys())td(o,e,t)}typeof process>"u",Sy("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');var Dn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"};var li=p(E(),1);var ai=p(E(),1);function ci(){let[,e]=ai.useState({});return ai.useCallback(()=>{e({})},[])}var nd=0;function Cy(e,t="mui"){let n=li.useRef(void 0),o=ci(),r=e??n.current;return li.useEffect(()=>{n.current==null&&(nd+=1,n.current=`${t}-${nd}`,e==null&&o())},[e,t,o]),r}var od=zo.useId;function gn(e,t){if(od!==void 0){let n=od();return e??(t?`${t}-${n}`:n)}return Cy(e,t)}function st(e){return gn(e,"base-ui")}function X(e,t,n,o){let r=!1,i=!1,s=o??Se;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var M={};it(M,{cancelOpen:()=>Qy,chipRemovePress:()=>Dy,clearPress:()=>Iy,closePress:()=>Ny,closeWatcher:()=>zy,decrementPress:()=>Fy,disabled:()=>tv,drag:()=>Ky,escapeKey:()=>Wy,focusOut:()=>Uy,imperativeAction:()=>rv,incrementPress:()=>Ly,initial:()=>ov,inputBlur:()=>jy,inputChange:()=>By,inputClear:()=>Vy,inputPaste:()=>Hy,inputPress:()=>$y,itemPress:()=>Oy,keyboard:()=>Yy,linkPress:()=>Ay,listNavigation:()=>Gy,missing:()=>nv,none:()=>Ey,outsidePress:()=>ky,pointer:()=>qy,popupClose:()=>Zy,scrub:()=>Jy,siblingOpen:()=>ev,swipe:()=>iv,trackPress:()=>My,triggerFocus:()=>_y,triggerHover:()=>Ty,triggerPress:()=>Py,wheel:()=>Xy,windowResize:()=>sv});var Ey="none",Py="trigger-press",Ty="trigger-hover",_y="trigger-focus",ky="outside-press",Oy="item-press",Ny="close-press",Ay="link-press",Iy="clear-press",Dy="chip-remove-press",My="track-press",Ly="increment-press",Fy="decrement-press",By="input-change",Vy="input-clear",jy="input-blur",Hy="input-paste",$y="input-press",Uy="focus-out",Wy="escape-key",zy="close-watcher",Gy="list-navigation",Yy="keyboard",qy="pointer",Ky="drag",Xy="wheel",Jy="scrub",Zy="popup-close",Qy="cancel-open",ev="sibling-open",tv="disabled",nv="missing",ov="initial",rv="imperative-action",iv="swipe",sv="window-resize";var io=p(E(),1);function ui(){return typeof window<"u"}function Ae(e){return di(e)?(e.nodeName||"").toLowerCase():"#document"}function ue(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function $t(e){var t;return(t=(di(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function di(e){return ui()?e instanceof Node||e instanceof ue(e).Node:!1}function re(e){return ui()?e instanceof Element||e instanceof ue(e).Element:!1}function ae(e){return ui()?e instanceof HTMLElement||e instanceof ue(e).HTMLElement:!1}function Nt(e){return!ui()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ue(e).ShadowRoot}function Ln(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=Ve(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function rd(e){return/^(table|td|th)$/.test(Ae(e))}function Yo(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var av=/transform|translate|scale|rotate|perspective|filter/,cv=/paint|layout|strict|content/,Mn=e=>!!e&&e!=="none",ka;function pi(e){let t=re(e)?Ve(e):e;return Mn(t.transform)||Mn(t.translate)||Mn(t.scale)||Mn(t.rotate)||Mn(t.perspective)||!fi()&&(Mn(t.backdropFilter)||Mn(t.filter))||av.test(t.willChange||"")||cv.test(t.contain||"")}function id(e){let t=Ht(e);for(;ae(t)&&!Ut(t);){if(pi(t))return t;if(Yo(t))return null;t=Ht(t)}return null}function fi(){return ka==null&&(ka=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ka}function Ut(e){return/^(html|body|#document)$/.test(Ae(e))}function Ve(e){return ue(e).getComputedStyle(e)}function qo(e){return re(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ht(e){if(Ae(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Nt(e)&&e.host||$t(e);return Nt(t)?t.host:t}function sd(e){let t=Ht(e);return Ut(t)?(e.ownerDocument||e).body:ae(t)&&Ln(t)?t:sd(t)}function hn(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=sd(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=ue(r);if(i){let a=mi(s);return t.concat(s,s.visualViewport||[],Ln(r)?r:[],a&&n?hn(a):[])}else return t.concat(r,hn(r,[],n))}function mi(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var gi=p(E(),1),lv=gi.createContext(void 0);function ad(e=!1){let t=gi.useContext(lv);if(t===void 0&&!e)throw new Error(ye(16));return t}var cd=p(E(),1);function ld(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:cd.useMemo(()=>{let c={onKeyDown(d){n&&t&&d.key!=="Tab"&&d.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}function ie(e){return e?.ownerDocument||document}function hi(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(ue(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function At(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=io.useRef(null),a=ad(!0),l=i??a!==void 0,{props:c}=ld({focusableWhenDisabled:n,disabled:t,composite:l,tabIndex:o,isNativeButton:r}),d=io.useCallback(()=>{let m=s.current;Oa(m)&&l&&t&&c.disabled===void 0&&m.disabled&&(m.disabled=!1)},[t,c.disabled,l]);N(d,[d]);let u=io.useCallback((m={})=>{let{onClick:f,onMouseDown:v,onKeyUp:h,onKeyDown:b,onPointerDown:y,...w}=m;return tt({onClick(x){if(t){x.preventDefault();return}f?.(x)},onMouseDown(x){t||v?.(x)},onKeyDown(x){if(t||(Wo(x),b?.(x),x.baseUIHandlerPrevented))return;let R=x.target===x.currentTarget,S=x.currentTarget,C=Oa(S),T=!r&&uv(S),I=R&&(r?C:!T),O=x.key==="Enter",H=x.key===" ",Z=S.getAttribute("role"),B=Z?.startsWith("menuitem")||Z==="option"||Z==="gridcell";if(R&&l&&H){if(x.defaultPrevented&&B)return;x.preventDefault(),(!r||C)&&(x.preventBaseUIHandler(),hi(S,x));return}if(!I||r||!H&&!O){R&&T&&H&&x.preventDefault();return}x.defaultPrevented||(x.preventDefault(),O&&(x.preventBaseUIHandler(),hi(S,x)))},onKeyUp(x){if(!t){if(Wo(x),h?.(x),x.target===x.currentTarget&&r&&l&&Oa(x.currentTarget)&&x.key===" "){x.preventDefault();return}x.baseUIHandlerPrevented||x.target===x.currentTarget&&!r&&!l&&!x.defaultPrevented&&x.key===" "&&(x.preventBaseUIHandler(),hi(x.currentTarget,x))}},onPointerDown(x){if(t){x.preventDefault();return}y?.(x)}},r?{type:"button"}:{role:"button"},c,w)},[t,c,l,r]),g=$(m=>{s.current=m,d()});return{getButtonProps:u,buttonRef:g}}function Oa(e){return ae(e)&&e.tagName==="BUTTON"}function uv(e){return ae(e)&&e.tagName==="A"&&!!e.href}function ee(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}function Fe(e){let t=Le(dv,e).current;return t.next=e,N(t.effect),t}function dv(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var of=p(E(),1);var Lc=p(E(),1);var ke={};it(ke,{engine:()=>Ma,env:()=>Fa,mediaQuery:()=>Ba,os:()=>Ia,screenReader:()=>La});var Ia={};it(Ia,{android:()=>pd,apple:()=>Aa,ios:()=>Na,linux:()=>hv,mac:()=>fd,windows:()=>gv});function pv(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var{userAgent:fv,platform:mv,maxTouchPoints:ud}=pv(),Fn=fv.toLowerCase(),Bn=mv.toLowerCase();var Na=/^i(os$|p)/.test(Bn)||Bn==="macintel"&&ud>1,dd="android",pd=Bn===dd||Fn.includes(dd),fd=!Na&&Bn.startsWith("mac"),gv=Bn.startsWith("win"),hv=!pd&&/^(linux|chrome os)/.test(Bn),Aa=fd||Na;var Ma={};it(Ma,{blink:()=>yv,gecko:()=>bv,webkit:()=>Da});var Da=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),bv=!Da&&Fn.includes("firefox"),yv=!Da&&Fn.includes("chrom");var La={};it(La,{voiceOver:()=>vv});var vv=Aa;var Fa={};it(Fa,{jsdom:()=>xv});var xv=/jsdom|happydom/.test(Fn);var Ba={};it(Ba,{iOS:()=>wv});var wv="@supports (-webkit-touch-callout: none)";var md={},gd={},hd="";function bi(e,t){return Ln(e)?e:t}function bd(e,t,n){return/hidden|clip/.test(e.getComputedStyle(bi(t,n)).overflowY)}function Rv(e){if(typeof document>"u")return!1;let t=ie(e);return ue(t).innerWidth-t.documentElement.clientWidth>0}function Sv(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=ie(e),o=n.documentElement,r=n.body,i=bi(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let l=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,l===c}function Cv(e){let t=ie(e),n=t.documentElement,o=t.body,r=bi(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Ev(e){let t=ie(e),n=t.documentElement,o=t.body,r=ue(n),i=0,s=0,a=!1,l=yt.create();if(ke.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let m=r.getComputedStyle(n),f=r.getComputedStyle(o),b=(m.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,md={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},hd=n.style.scrollBehavior,gd={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,w=n.scrollWidth>n.clientWidth,x=m.overflowY==="scroll"||f.overflowY==="scroll",R=m.overflowX==="scroll"||f.overflowX==="scroll",S=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),T=parseFloat(f.marginTop)+parseFloat(f.marginBottom),I=parseFloat(f.marginLeft)+parseFloat(f.marginRight),O=bi(n,o);if(a=Sv(e),a){n.style.scrollbarGutter=b,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:b,overflowY:"hidden",overflowX:"hidden"}),(y||x)&&(n.style.overflowY="scroll"),(w||R)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:T||C?`calc(100dvh - ${T+C}px)`:"100dvh",width:I||S?`calc(100vw - ${I+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function d(){Object.assign(n.style,md),Object.assign(o.style,gd),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=hd)}function u(){d(),l.request(c)}c();let g=ee(r,"resize",u);return()=>{l.cancel(),d(),typeof r.removeEventListener=="function"&&g()}}var Va=class{lockCount=0;restore=null;timeoutLock=ze.create();timeoutUnlock=ze.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=ie(t),o=n.documentElement,r=n.body,i=ue(o);if(bd(i,o,r)){let a=new i.MutationObserver(()=>{bd(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),l={attributes:!0};a.observe(o,l),a.observe(r,l),this.restore=()=>a.disconnect();return}let s=ke.os.ios||!Rv(t);this.restore=s?Cv(t):Ev(t)}},Pv=new Va;function yi(e=!0,t=null){N(()=>{if(e)return Pv.acquire(t)},[e,t])}var ot=p(E(),1);function yd(e){e.preventDefault(),e.stopPropagation()}function vd(e){return"nativeEvent"in e}function so(e){return e.pointerType===""&&e.isTrusted?!0:ke.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function vi(e){return ke.env.jsdom?!1:!ke.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(ke.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function ft(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function xd(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}function nt(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function U(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Nt(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Zt(e,t){let n=e;for(;n;){if(re(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Nt(n)?n.host:null)}return null}function Ce(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Ko="data-base-ui-focusable";var ja="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";var Vn={};it(Vn,{align:()=>Ov,anchorHidden:()=>Ua,closed:()=>$a,endingStyle:()=>_v,open:()=>Ha,side:()=>kv,startingStyle:()=>Tv});var Ha="data-open",$a="data-closed",Tv=ro,_v=ri,Ua="data-anchor-hidden",kv="data-side",Ov="data-align";var wi={};it(wi,{popupOpen:()=>xi,pressed:()=>Wa});var xi="data-popup-open",Wa="data-pressed";var Nv={[xi]:""},Av={[xi]:"",[Wa]:""},Iv={[Ha]:""},Dv={[$a]:""},Mv={[Ua]:""},ao={open(e){return e?Nv:null}},wd={open(e){return e?Av:null}},Qt={open(e){return e?Iv:Dv},anchorHidden(e){return e?Mv:null}},bn={...Qt,...si};var dC=wi.popupOpen,Xo="data-trigger-disabled";function yn(e,t){if(!re(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Xo);for(let[,o]of t.entries())if(U(o,n))return!o.hasAttribute(Xo);return!1}function Ri(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function Rd(e){return e.matches("html,body")}function jn(e){return ae(e)&&e.matches(ja)}function Ga(e){return Zt(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${ja}`)!=null}function Ya(e){return e?e.getAttribute("role")==="combobox"&&jn(e):!1}function Sd(e){if(!e||ke.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function qa(e){return e?e.hasAttribute(Ko)?e:e.querySelector(`[${Ko}]`)||e:null}function Lv(e,t){return t!=null&&!ft(t)?0:typeof e=="function"?e():e}function It(e,t,n){let o=Lv(e,n);return typeof o=="number"?o:o?.[t]}function Ka(e){return typeof e=="function"?e():e}function Si(e,t){return t||e==="click"||e==="mousedown"}function Cd(e){return e?.includes("mouse")&&e!=="mousedown"}var Ed=p(k(),1),Pd=ot.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new ze,currentIdRef:{current:null},currentContextRef:{current:null}});function Fv(e,t){e.current=t.current}function Xa(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ot.useRef(n),i=ot.useRef(n),s=ot.useRef(null),a=ot.useRef(null),l=Ge();return N(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:It(r.current,"open"),close:It(n,"close")}},[n,s,r,i]),(0,Ed.jsx)(Pd.Provider,{value:ot.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:l}),[o,l]),children:t})}function Ja(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ot.useContext(Pd),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:l,currentContextRef:c,hasProvider:d,timeout:u}=r,[g,m]=ot.useState(!1),f=ot.useRef(n);return N(()=>{f.current=n},[n]),N(()=>{function v(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=l.current,u.clear()}if(i.current&&!n&&i.current===o){if(m(!1),a){let h=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==h||v()}),()=>{(f.current||i.current!==h)&&u.clear()}}v()}},[n,o,i,s,a,l,c,u,e]),N(()=>{if(!n)return;let v=c.current,h=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:m},i.current=o,s.current={open:0,close:It(l.current,"close")},h!==null&&h!==o?(m(!0),v?.setIsInstantPhase(!0),v?.onOpenChange(!1,X(M.none))):(m(!1),v?.setIsInstantPhase(!1))},[n,o,e,i,s,l,c,u]),N(()=>()=>{if(i.current===o){if(c.current=null,!f.current)return;i.current=null,Fv(s,l),u.clear()}},[c,i,s,o,l,u]),ot.useMemo(()=>({activeIdRef:i,hasProvider:d,delayRef:s,isInstantPhase:g}),[i,d,s,g])}var qe=p(E(),1);function Xe(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Ci=p(E(),1);var Td={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},_d={...Td,position:"fixed",margin:0,top:0,left:0},TC={...Td,position:"absolute"};var kd=p(k(),1),en=Ci.forwardRef(function(t,n){let[o,r]=Ci.useState();return N(()=>{ke.screenReader.voiceOver&&ke.engine.webkit&&r("button")},[]),(0,kd.jsx)("span",{...t,ref:n,style:_d,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})});var vn=Math.min,Dt=Math.max,xn=Math.round,Zo=Math.floor,Wt=e=>({x:e,y:e}),Bv={left:"right",right:"left",bottom:"top",top:"bottom"};function Pi(e,t,n){return Dt(e,vn(t,n))}function zt(e,t){return typeof e=="function"?e(t):e}function Ye(e){return e.split("-")[0]}function mt(e){return e.split("-")[1]}function Ti(e){return e==="x"?"y":"x"}function Qo(e){return e==="y"?"height":"width"}function at(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function er(e){return Ti(at(e))}function Ad(e,t,n){n===void 0&&(n=!1);let o=mt(e),r=er(e),i=Qo(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Jo(s)),[s,Jo(s)]}function Id(e){let t=Jo(e);return[Ei(e),t,Ei(t)]}function Ei(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Od=["left","right"],Nd=["right","left"],Vv=["top","bottom"],jv=["bottom","top"];function Hv(e,t,n){switch(e){case"top":case"bottom":return n?t?Nd:Od:t?Od:Nd;case"left":case"right":return t?Vv:jv;default:return[]}}function Dd(e,t,n,o){let r=mt(e),i=Hv(Ye(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ei)))),i}function Jo(e){let t=Ye(e);return Bv[t]+e.slice(t.length)}function $v(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function _i(e){return typeof e!="number"?$v(e):{top:e,right:e,bottom:e,left:e}}function Hn(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}function Uv(e){return e.visibility==="hidden"||e.visibility==="collapse"}function ki(e,t=e?Ve(e):null){return!e||!e.isConnected||!t||Uv(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Wv='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]';function zv(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Nt(n)?n.host:null}function Qa(e){for(let t of Array.from(e.children))if(Ae(t)==="summary")return t;return null}function Gv(e,t){let n=Qa(t);return!!n&&(e===n||U(n,e))}function Md(e){let t=e?Ae(e):"";return e!=null&&e.matches(Wv)&&(t!=="summary"||e.parentElement!=null&&Ae(e.parentElement)==="details"&&Qa(e.parentElement)===e)&&(t!=="details"||Qa(e)==null)&&(t!=="input"||e.type!=="hidden")}function ec(e){if(!Md(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=zv(t)){let n=t!==e,o=Ae(t)==="slot";if(t.hasAttribute("inert")||n&&Ae(t)==="details"&&!t.open&&!Gv(e,t)||t.hasAttribute("hidden")||!o&&!Yv(t,n))return!1}return!0}function Yv(e,t){let n=Ve(e);return t?n.display!=="none":ki(e,n)}function Ld(e){let t=e.tabIndex;if(t<0){let n=Ae(e);if(n==="details"||n==="audio"||n==="video"||ae(e)&&e.isContentEditable)return 0}return t}function Za(e){if(Ae(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Fd(e,t){let n=Za(e);if(!n)return!0;let o=t.find(r=>{let i=Za(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=Za(r);return i?.name===n.name&&i.form===n.form})===n}function Bd(e){if(ae(e)&&Ae(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return ae(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function tc(e,t){Bd(e).forEach(n=>{Md(n)&&t.push(n),tc(n,t)})}function Vd(e,t,n){Bd(e).forEach(o=>{ae(o)&&o.matches(t)&&n.push(o),Vd(o,t,n)})}function tr(e){return ec(e)&&Ld(e)>=0}function nc(e){let t=[];return tc(e,t),t.filter(ec)}function nr(e){let t=nc(e);return t.filter(n=>Ld(n)>=0&&Fd(n,t))}function jd(e,t){let n=nr(e),o=n.length;if(o===0)return;let r=nt(ie(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Oi(e){return jd(ie(e).body,1)||e}function Ni(e){return jd(ie(e).body,-1)||e}function Hd(e,t,n){if(!e)return null;let o=[];tc(ie(e).body,o);let r=o.indexOf(e);if(r===-1)return null;let i=o.filter(ec);for(let s=1;s<o.length;s+=1){let a=o[(r+t*s+o.length)%o.length];if(!U(n,a)&&tr(a)&&Fd(a,i))return a}return o[r]}function tn(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!U(n,o)}function $d(e){nr(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function oc(e){let t=[];Vd(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}function vt(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...vt(e,r.id,n)])}function rc(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}function Gt(e){return`data-base-ui-${e}`}var Ai=0;function Ii(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Ai);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),et;let s=requestAnimationFrame(i);return Ai=s,()=>{Ai===s&&(cancelAnimationFrame(s),Ai=0)}}var Ud="data-base-ui-inert",or=new WeakMap,Di=new WeakSet,rr=new WeakMap,ic=0;function Yd(e){return e?Nt(e)?e.host:Yd(e.parentNode):null}var Wd=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=Yd(n);return e.contains(o)?o:null}).filter(n=>n!=null),zd=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},Gd=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{Ae(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o};function qv(e,t,n,{mark:o=!0}){let r=Wd(t,e),i=o?Gd(t,zd(r),new Set(r)):[],s=[],a=[];if(n){let l=Wd(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(l);Gd(t,zd(c),new Set(c)).forEach(u=>{let g=u.getAttribute("aria-hidden"),m=g!==null&&g!=="false",f=(or.get(u)||0)+1;or.set(u,f),s.push(u),f===1&&m&&Di.add(u),m||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(l=>{let c=(rr.get(l)||0)+1;rr.set(l,c),a.push(l),c===1&&l.setAttribute(Ud,"")}),ic+=1,()=>{s.forEach(l=>{let c=(or.get(l)||0)-1;or.set(l,c),c||(Di.has(l)||l.removeAttribute("aria-hidden"),Di.delete(l))}),o&&a.forEach(l=>{let c=(rr.get(l)||0)-1;rr.set(l,c),c||l.removeAttribute(Ud)}),ic-=1,ic||(or=new WeakMap,Di=new WeakSet,rr=new WeakMap)}}function sc(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=ie(e[0]).body;return qv(e,r,n,{mark:o})}var Ee=p(E(),1),ac=p(Vt(),1);var qd={style:{transition:"none"}},co="data-base-ui-click-trigger",Kv="data-base-ui-swipe-ignore",Xv="data-swipe-ignore",qC=`[${Kv}]`,KC=`[${Xv}]`;var Mi={fallbackAxisSide:"end"},Kd={clipPath:"inset(50%)",position:"fixed",top:0,left:0};var $n=p(k(),1),Xd=Ee.createContext(null),cc=()=>Ee.useContext(Xd),Jv=Gt("portal");function Li(e={}){let{ref:t,container:n,componentProps:o=Se,elementProps:r}=e,i=gn(),a=cc()?.portalNode,[l,c]=Ee.useState(null),[d,u]=Ee.useState(null),g=$(h=>{h!==null&&u(h)}),m=Ee.useRef(null);N(()=>{if(n===null){m.current&&(m.current=null,u(null),c(null));return}let h=(n&&(di(n)?n:n.current))??a??document.body;if(h==null){m.current&&(m.current=null,u(null),c(null));return}m.current!==h&&(m.current=h,u(null),c(h))},[n,a]);let f=te("div",o,{ref:[t,g],props:[{id:i,[Jv]:""},r]}),v=l&&f?ac.createPortal(f,l):null;return{node:d,nodeId:Ee.isValidElement(f)?f.props.id:void 0,subtree:v}}var ir=Ee.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:l,...c}=t,{node:d,nodeId:u,subtree:g}=Li({container:a,ref:n,componentProps:t,elementProps:c}),m=Ee.useRef(null),f=Ee.useRef(null),v=Ee.useRef(null),h=Ee.useRef(null),[b,y]=Ee.useState(null),w=Ee.useRef(!1),x=b?.modal,R=b?.open,S=!!b&&!b.modal&&b.open&&!!d;Ee.useEffect(()=>{if(!d||x)return;function T(I){d&&I.relatedTarget&&tn(I)&&(I.type==="focusin"?w.current&&(oc(d),w.current=!1):($d(d),w.current=!0))}return Xe(ee(d,"focusin",T,!0),ee(d,"focusout",T,!0))},[d,x]),N(()=>{!d||R!==!0||!w.current||(oc(d),w.current=!1)},[R,d]);let C=Ee.useMemo(()=>({beforeOutsideRef:m,afterOutsideRef:f,beforeInsideRef:v,afterInsideRef:h,portalNode:d,setFocusManagerState:y}),[d]);return(0,$n.jsxs)(Ee.Fragment,{children:[g,(0,$n.jsxs)(Xd.Provider,{value:C,children:[S&&d&&(0,$n.jsx)(en,{"data-type":"outside",ref:m,onFocus:T=>{if(tn(T,d))v.current?.focus();else{let I=b?b.domReference:null;Ni(I)?.focus()}}}),S&&d&&(0,$n.jsx)("span",{role:l,"aria-owns":u,style:Kd}),d&&ac.createPortal(s,d),S&&d&&(0,$n.jsx)(en,{"data-type":"outside",ref:f,onFocus:T=>{if(tn(T,d))h.current?.focus();else{let I=b?b.domReference:null;Oi(I)?.focus(),b?.closeOnFocusOut&&b?.onOpenChange(!1,X(M.focusOut,T.nativeEvent))}}})]})]})});var wn=p(E(),1);function Fi(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var Bi=class{nodesRef={current:[]};events=Fi();addNode(t){this.nodesRef.current.push(t)}removeNode(t){let n=this.nodesRef.current.findIndex(o=>o===t);n!==-1&&this.nodesRef.current.splice(n,1)}};var lc=p(k(),1),Jd=wn.createContext(null),Zd=wn.createContext(null),Un=()=>wn.useContext(Jd)?.id||null,xt=e=>{let t=wn.useContext(Zd);return e??t};function uc(e){let t=gn(),n=xt(e),o=Un();return N(()=>{if(!t)return;let r={id:t,parentId:o};return n?.addNode(r),()=>{n?.removeNode(r)}},[n,t,o]),t}function dc(e){let{children:t,id:n}=e,o=Un();return(0,lc.jsx)(Jd.Provider,{value:wn.useMemo(()=>({id:n,parentId:o}),[n,o]),children:t})}function pc(e){let{children:t,externalTree:n}=e,o=Le(()=>n??new Bi).current;return(0,lc.jsx)(Zd.Provider,{value:o,children:t})}var sr=p(k(),1);function Zv(e,t){let n=ue(Ce(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(so(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}var Qd=20,Rn=[];function fc(){Rn=Rn.filter(e=>e.deref()?.isConnected)}function ep(e){fc(),e&&Ae(e)!=="body"&&(Rn.push(new WeakRef(e)),Rn.length>Qd&&(Rn=Rn.slice(-Qd)))}function tp(){return fc(),Rn[Rn.length-1]?.deref()}function Qv(e){return e?tr(e)?e:nr(e)[0]||e:null}function np(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=nc(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return tr(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function ar(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:l=!0,closeOnFocusOut:c=!0,openInteractionType:d="",nextFocusableElement:u,previousFocusableElement:g,beforeContentFocusGuardRef:m,externalTree:f,getInsideElements:v}=e,h=t.useState("open"),b=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:w,dataRef:x}=t.context,R=$(()=>x.current.floatingContext?.nodeId),S=r===!1,C=Ya(b)&&S,T=Fe(r),I=Fe(i),O=Fe(s),H=Fe(d),Z=Fe(h),B=xt(f),_=cc(),P=qe.useRef(!1),A=qe.useRef(!1),z=qe.useRef(!1),D=qe.useRef(null),L=qe.useRef(""),ne=qe.useRef(""),q=qe.useRef(null),me=qe.useRef(null),Re=to(q,m,_?.beforeInsideRef),j=to(me,_?.afterInsideRef),Q=Ge(),W=Ge(),J=jt(),xe=_!=null,G=qa(y),he=$((Y=G)=>Y?nr(Y):[]),Pe=$(()=>v?.().filter(Y=>Y!=null)??[]);qe.useEffect(()=>{if(o||!l)return;function Y(de){de.key==="Tab"&&U(G,nt(ie(G)))&&he().length===0&&!C&&yd(de)}let ce=ie(G);return ee(ce,"keydown",Y)},[o,G,l,C,he]),qe.useEffect(()=>{if(o||!h)return;let Y=ie(G);function ce(){z.current=!1}function de(je){let K=Ce(je),we=Pe(),oe=U(y,K)||U(b,K)||U(_?.portalNode,K)||we.some(_e=>_e===K||U(_e,K));z.current=!oe,ne.current=je.pointerType||"keyboard",Zt(K,`[${co}]`)&&(A.current=!0,W.start(0,()=>{A.current=!1}))}function De(){ne.current="keyboard"}return Xe(ee(Y,"pointerdown",de,!0),ee(Y,"pointerup",ce,!0),ee(Y,"pointercancel",ce,!0),ee(Y,"keydown",De,!0),ce)},[o,y,b,G,h,_,W,Pe]),qe.useEffect(()=>{if(o||!c)return;let Y=ie(G);function ce(){A.current=!0,W.start(0,()=>{A.current=!1})}function de(we){let oe=Ce(we);tr(oe)&&(D.current=oe)}function De(we){let oe=we.relatedTarget,_e=we.currentTarget,He=Ce(we);l&&oe==null&&He!=null&&U(y,He)&&ep(He),queueMicrotask(()=>{let We=R(),F=t.context.triggerElements,V=Pe(),Me=oe?.hasAttribute(Gt("focus-guard"))&&[q.current,me.current,_?.beforeInsideRef.current,_?.afterInsideRef.current,_?.beforeOutsideRef.current,_?.afterOutsideRef.current,Ot(g),Ot(u)].includes(oe),Ne=!(U(b,oe)||U(y,oe)||U(oe,y)||U(_?.portalNode,oe)||V.some(be=>be===oe||U(be,oe))||F.hasMatchingElement(be=>U(be,oe))||Me||B&&(vt(B.nodesRef.current,We).find(be=>U(be.context?.elements.floating,oe)||U(be.context?.elements.domReference,oe))||rc(B.nodesRef.current,We).find(be=>[be.context?.elements.floating,qa(be.context?.elements.floating)].includes(oe)||be.context?.elements.domReference===oe)));if(_e===b&&G&&np(G),a&&_e!==b&&!ki(He)&&nt(Y)===Y.body){if(ae(G)&&(G.focus(),a==="popup")){J.request(()=>{G.focus()});return}let be=he(),_t=D.current,ut=(_t&&be.includes(_t)?_t:null)||be[be.length-1]||G;ae(ut)&&ut.focus()}if(x.current.insideReactTree){x.current.insideReactTree=!1;return}(C||!l)&&oe&&Ne&&!A.current&&(C||oe!==tp())&&(P.current=!0,t.setOpen(!1,X(M.focusOut,we)))})}function je(){z.current||(x.current.insideReactTree=!0,Q.start(0,()=>{x.current.insideReactTree=!1}))}let K=ae(b)?b:null;if(!(!y&&!K))return Xe(K&&ee(K,"focusout",De),K&&ee(K,"pointerdown",ce),y&&ee(y,"focusin",de),y&&ee(y,"focusout",De),y&&_&&ee(y,"focusout",je,!0))},[o,b,y,G,l,B,_,t,c,a,he,C,R,x,Q,W,J,u,g,Pe]),qe.useEffect(()=>{if(o||!y||!h)return;let Y=Array.from(_?.portalNode?.querySelectorAll(`[${Gt("portal")}]`)||[]),de=(B?rc(B.nodesRef.current,R()):[]).find(_e=>Ya(_e.context?.elements.domReference||null))?.context?.elements.domReference,je=[...[y,...Y,q.current,me.current,_?.beforeOutsideRef.current,_?.afterOutsideRef.current,...Pe()],de,Ot(g),Ot(u),C?b:null].filter(_e=>_e!=null),K=sc(je,{ariaHidden:l||C,mark:!1}),we=[y,...Y].filter(_e=>_e!=null),oe=sc(we);return()=>{oe(),K()}},[h,o,b,y,l,_,C,B,R,u,g,Pe]),N(()=>{if(!h||o||!ae(G))return;L.current="",ne.current="";let Y=ie(G),ce=nt(Y);queueMicrotask(()=>{let de=T.current,De=typeof de=="function"?de(H.current||""):de;if(De===void 0||De===!1||U(G,ce))return;let K=null,we=()=>(K==null&&(K=he(G)),K[0]||G),oe;De===!0||De===null?oe=we():oe=Ot(De),oe=oe||we();let _e=U(G,nt(Y)),He=x.current.openEvent,We=He?.type==="mousedown"&&so(He);Ii(oe,{sync:We,preventScroll:oe===G,shouldFocus(){if(!Z.current)return!1;if(_e)return!0;let F=nt(Y);return!(F!==oe&&U(G,F))}})})},[o,h,G,he,T,H,Z,x]);let se=qe.useRef(null);N(()=>{if(o||!G){se.current=null;return}se.current&&(se.current.cancelled=!0,se.current=null);let Y=ie(G),ce=nt(Y),de=H.current==null;ep(ce);function De(K){if(K.open||(L.current=Zv(K.nativeEvent,ne.current)),(K.reason===M.focusOut&&K.triggerElement?.hasAttribute(Gt("focus-guard"))||K.reason===M.triggerHover&&K.nativeEvent.type==="mouseleave")&&(P.current=!0),K.reason===M.outsidePress)if(K.nested)P.current=!1;else if(so(K.nativeEvent)||vi(K.nativeEvent))P.current=!1;else{let we=!1;ie(G).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?P.current=!1:P.current=!0}}w.on("openchange",De);function je(K){let we=I.current,oe=typeof we=="function"?we(K):we;if(oe===void 0||oe===!1)return null;oe===null&&(oe=!0);let _e=b?.isConnected?b:null,He=ce?.isConnected&&Ae(ce)!=="body"?ce:null,We=de?He||_e:_e||He;return We||(We=tp()||null),typeof oe=="boolean"?We:Ot(oe)||We||null}return()=>{w.off("openchange",De);let K=nt(Y),we=Pe(),oe=U(y,K)||we.some(V=>V===K||U(V,K))||B&&vt(B.nodesRef.current,R(),!1).some(V=>U(V.context?.elements.floating,K)),_e=I.current,He=L.current,We=je(He),F={cancelled:!1};se.current=F,queueMicrotask(()=>{se.current===F&&(se.current=null);let V=Qv(We),Me=O.current??typeof _e!="boolean";if(!F.cancelled&&_e&&!P.current&&ae(V)&&(!(!Me&&V!==K&&K!==Y.body)||oe)){let Ne={preventScroll:!0};He==="keyboard"&&(Ne.focusVisible=!0),V.focus(Ne)}P.current=!1})}},[o,y,G,I,O,H,w,B,b,R,Pe]),N(()=>{if(!ke.engine.webkit||h||!y)return;let Y=nt(ie(y));!ae(Y)||!jn(Y)||U(y,Y)&&Y.blur()},[h,y]),N(()=>{if(!(o||!_))return _.setFocusManagerState({modal:l,closeOnFocusOut:c,open:h,onOpenChange:t.setOpen,domReference:b}),()=>{_.setFocusManagerState(null)}},[o,_,l,h,t,c,b]),N(()=>{if(!(o||!G))return np(G),()=>{queueMicrotask(fc)}},[o,G]);let Te=!o&&(l?!C:!0)&&(xe||l);return(0,sr.jsxs)(qe.Fragment,{children:[Te&&(0,sr.jsx)(en,{"data-type":"inside",ref:Re,onFocus:Y=>{if(l){let ce=he();Ii(ce[ce.length-1])}else _?.portalNode&&(P.current=!1,tn(Y,_.portalNode)?Oi(b)?.focus():Ot(g??_.beforeOutsideRef)?.focus())}}),n,Te&&(0,sr.jsx)(en,{"data-type":"inside",ref:j,onFocus:Y=>{l?Ii(he()[0]):_?.portalNode&&(c&&(P.current=!0),tn(Y,_.portalNode)?Ni(b)?.focus():Ot(u??_.afterOutsideRef)?.focus())}})]})}var cr=p(E(),1);function lr(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:l=M.triggerPress}=t,c=e.context.dataRef,d=cr.useRef(void 0),u=jt(),g=Ge(),m=cr.useMemo(()=>{function f(h,b,y,w){let x=X(l,b,y);h&&w==="touch"&&a>0?g.start(a,()=>{e.setOpen(!0,x)}):e.setOpen(h,x)}function v(h,b,y){let w=c.current.openEvent,x=e.select("domReferenceElement")!==b;return h&&x||!h||!r?!0:w&&(typeof s=="function"?s():s)?!y(w.type):!1}return{onPointerDown(h){d.current=ft(h.pointerType,!0)&&vi(h.nativeEvent)?"virtual":h.pointerType},onMouseDown(h){let b=d.current,y=h.nativeEvent,w=e.select("open");if(h.button!==0||o==="click"||ft(b,!0)&&i)return;let x=v(w,h.currentTarget,T=>T==="click"||T==="mousedown"),R=Ce(y),S=jn(R);if(S||b==="virtual"){f(x,y,S?R:h.currentTarget,b);return}let C=h.currentTarget;u.request(()=>{f(x,y,C,b)})},onClick(h){if(o==="mousedown-only")return;let b=d.current;if(o==="mousedown"&&b){d.current=void 0;return}if(ft(b,!0)&&i)return;let y=e.select("open"),w=v(y,h.currentTarget,x=>x==="click"||x==="mousedown"||x==="keydown"||x==="keyup");f(w,h.nativeEvent,h.currentTarget,b)},onKeyDown(){d.current=void 0}}},[c,o,i,l,e,s,r,u,g,a]);return cr.useMemo(()=>n?{reference:m}:Se,[n,m])}var ct=p(E(),1);function ex(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",l=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,d=t.axis==="x"?i.height:0,u=i.x,g=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,g-=o||0,(!r||l)&&(u=s&&t.x!=null?t.x:u,g=a&&t.y!=null?t.y:g),r=!0,{width:c,height:d,x:u,y:g,top:g,right:u+c,bottom:g+d,left:u}}}}function op(e){return e!=null&&e.clientX!=null}function mc(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,l=ct.useRef(!1),c=ct.useRef(null),[d,u]=ct.useState(),[g,m]=ct.useState([]),f=$(w=>{e.set("positionReference",w)}),v=$((w,x,R)=>{l.current||a.current.openEvent&&!op(a.current.openEvent)||e.set("positionReference",ex(R??s,{x:w,y:x,axis:o,dataRef:a,pointerType:d}))}),h=$(w=>{r?c.current||(v(w.clientX,w.clientY,w.currentTarget),m([])):v(w.clientX,w.clientY,w.currentTarget)}),b=ft(d)?i:r;ct.useEffect(()=>{if(!n){f(s);return}if(!b)return;function w(){c.current?.(),c.current=null}let x=ue(i);function R(S){let C=Ce(S);U(i,C)?w():v(S.clientX,S.clientY)}return!a.current.openEvent||op(a.current.openEvent)?c.current=ee(x,"mousemove",R):f(s),w},[b,n,i,a,s,e,v,f,g]),ct.useEffect(()=>()=>{e.set("positionReference",null)},[e]),ct.useEffect(()=>{n&&!i&&(l.current=!1)},[n,i]),ct.useEffect(()=>{!n&&r&&(l.current=!0)},[n,r]);let y=ct.useMemo(()=>{function w(x){u(x.pointerType)}return{onPointerDown:w,onPointerEnter:w,onMouseMove:h,onMouseEnter:h}},[h]);return ct.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Je=p(E(),1);function tx(){return!1}function nx(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Wn(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=tx,bubbles:a,externalTree:l}=t,c=e.useState("open"),d=e.useState("floatingElement"),{dataRef:u,events:g}=e.context,m=xt(l),f=$(typeof r=="function"?r:()=>!1),v=typeof r=="function"?f:r,h=v!==!1,b=$(()=>i),{escapeKey:y,outsidePress:w}=nx(a),x=Je.useRef(!1),R=Je.useRef(!1),S=Je.useRef(!1),C=Je.useRef(!1),T=Je.useRef(!1),I=Je.useRef(""),O=Je.useRef(null),H=Ge(),Z=Ge(),B=Ge(),_=$(()=>{Z.clear(),u.current.insideReactTree=!1}),P=$(j=>{let Q=u.current.floatingContext?.nodeId;return(m?vt(m.nodesRef.current,Q):[]).some(J=>J.context?.open&&!J.context.dataRef.current[j])}),A=$(j=>Ri(j,e.select("floatingElement"))||Ri(j,e.select("domReferenceElement"))),z=$(j=>{s()&&e.setOpen(!1,X(M.triggerPress,j.nativeEvent))}),D=$(j=>{if(!c||!n||!o||j.key!=="Escape")return;let Q=vd(j)?j.nativeEvent:j;if(T.current||Q.isComposing||!y&&P("__escapeKeyBubbles"))return;let W=X(M.escapeKey,Q);e.setOpen(!1,W),W.isCanceled||j.preventDefault(),!y&&!W.isPropagationAllowed&&j.stopPropagation()}),L=$(()=>{u.current.insideReactTree=!0,Z.start(0,_)}),ne=$(j=>{if(!c||!n||j.button!==0)return;let Q=Ce(j.nativeEvent);U(e.select("floatingElement"),Q)&&(x.current||(x.current=!0,R.current=!1))}),q=$(j=>{!c||!n||(j.defaultPrevented||j.nativeEvent.defaultPrevented)&&x.current&&(R.current=!0)});Je.useEffect(()=>{function j(Q){Q.open||(C.current=!1)}return g.on("openchange",j),()=>{g.off("openchange",j)}},[g]),Je.useEffect(()=>_,[_]),Je.useEffect(()=>{if(!c||!n)return c||(C.current=!1,T.current=!1,I.current="",O.current=null),_;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=w;let j=new ze,Q=ie(d);function W(){B.clear(),T.current=!0}function J(){T.current=!0,B.start(ke.engine.webkit?5:0,()=>{T.current=!1})}function xe(){S.current=!0,j.start(0,()=>{S.current=!1})}function G(){x.current=!1,R.current=!1}function he(){let F=I.current,V=F==="pen"||!F?"mouse":F,Me=b(),Ne=typeof Me=="function"?Me():Me;return typeof Ne=="string"?Ne:Ne[V]}function Pe(F){let V=he();return V==="intentional"&&F.type!=="click"||V==="sloppy"&&F.type==="click"}function se(F){let V=u.current.floatingContext?.nodeId,Me=m&&vt(m.nodesRef.current,V).some(Ne=>Ri(F,Ne.context?.elements.floating));return A(F)||Me}function Te(F){if(Pe(F)){F.type!=="click"&&!A(F)&&(j.clear(),S.current=!1),_();return}if(u.current.insideReactTree){_();return}let V=Ce(F),Me=`[${Gt("inert")}]`,Ne=re(V)?V.getRootNode():null,be=Array.from((Nt(Ne)?Ne:ie(e.select("floatingElement"))).querySelectorAll(Me)),_t=e.context.triggerElements;if(V&&(_t.hasElement(V)||_t.hasMatchingElement(dt=>U(dt,V))))return;let ut=re(V)?V:null;for(;ut&&!Ut(ut);){let dt=Ht(ut);if(Ut(dt)||!re(dt))break;ut=dt}if(!(be.length&&re(V)&&!Rd(V)&&!U(V,e.select("floatingElement"))&&be.every(dt=>!U(ut,dt)))){if(ae(V)&&!("touches"in F)){let dt=Ut(V),ht=Ve(V),Bo=/auto|scroll/,Yr=dt||Bo.test(ht.overflowX),qr=dt||Bo.test(ht.overflowY),Zn=Yr&&V.clientWidth>0&&V.scrollWidth>V.clientWidth,Kr=qr&&V.clientHeight>0&&V.scrollHeight>V.clientHeight,Qn=ht.direction==="rtl",In=Kr&&(Qn?F.offsetX<=V.offsetWidth-V.clientWidth:F.offsetX>V.clientWidth),Xr=Zn&&F.offsetY>V.clientHeight;if(In||Xr)return}if(!se(F)){if(he()==="intentional"){if(F.detail!==0&&!so(F)&&!C.current)return;if(S.current){j.clear(),S.current=!1;return}}typeof v=="function"&&!v(F)||P("__outsidePressBubbles")||(e.setOpen(!1,X(M.outsidePress,F)),_())}}}function Y(F){he()!=="sloppy"||F.pointerType==="touch"||!e.select("open")||!n||A(F)||Te(F)}function ce(F){if(he()!=="sloppy"||!e.select("open")||!n||A(F))return;let V=F.touches[0];V&&(O.current={startTime:Date.now(),startX:V.clientX,startY:V.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},H.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function de(F,V){let Me=Ce(F);if(!Me)return;let Ne=ee(Me,F.type,()=>{V(F),Ne()})}function De(F){I.current="touch",de(F,ce)}function je(F){H.clear(),F.type==="pointerdown"&&(F.button===0&&(C.current=!0),I.current=F.pointerType),!(F.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&de(F,V=>{V.type==="pointerdown"?Y(V):Te(V)})}function K(F){if(F.type==="pointercancel"&&(C.current=!1),!x.current)return;let V=R.current;if(G(),he()==="intentional"){if(F.type==="pointercancel"){V&&xe();return}if(!se(F)){if(V){xe();return}typeof v=="function"&&!v(F)||(j.clear(),S.current=!0,_())}}}function we(F){if(he()!=="sloppy"||!O.current||A(F))return;let V=F.touches[0];if(!V)return;let Me=Math.abs(V.clientX-O.current.startX),Ne=Math.abs(V.clientY-O.current.startY),be=Math.sqrt(Me*Me+Ne*Ne);be>5&&(O.current.dismissOnTouchEnd=!0),be>10&&(Te(F),H.clear(),O.current=null)}function oe(F){de(F,we)}function _e(F){he()!=="sloppy"||!O.current||A(F)||(O.current.dismissOnTouchEnd&&Te(F),H.clear(),O.current=null)}function He(F){de(F,_e)}let We=Xe(o&&Xe(ee(Q,"keydown",D),ee(Q,"compositionstart",W),ee(Q,"compositionend",J)),h&&Xe(ee(Q,"click",je,!0),ee(Q,"pointerdown",je,!0),ee(Q,"pointerup",K,!0),ee(Q,"pointercancel",K,!0),ee(Q,"mousedown",je,!0),ee(Q,"mouseup",K,!0),ee(Q,"touchstart",De,{capture:!0,passive:!0}),ee(Q,"touchmove",oe,{capture:!0,passive:!0}),ee(Q,"touchend",He,{capture:!0,passive:!0})));return()=>{We(),j.clear(),G(),S.current=!1}},[u,d,o,h,v,c,n,y,w,D,_,b,P,A,m,e,H,B]);let me=Je.useMemo(()=>({onKeyDown:D,onPointerDown:z,onClick:z}),[D,z]),Re=Je.useMemo(()=>({onKeyDown:D,onPointerDown:q,onMouseDown:q,onClickCapture:L,onMouseDownCapture(j){L(),ne(j)},onPointerDownCapture(j){L(),ne(j)},onMouseUpCapture:L,onTouchEndCapture:L,onTouchMoveCapture:L}),[D,L,ne,q]);return Je.useMemo(()=>n?{reference:me,floating:Re,trigger:me}:{},[n,me,Re])}var Sn=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(ye(99,this.componentName,t,this.componentName));n.setOpen(!0,X(M.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,X(M.imperativeAction))}};var hc=p(E(),1),ap=p(Vt(),1);function rp(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),l=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),d=s;return t.useSyncedValue("floatingId",r),N(()=>{let u={open:a,floatingId:r,referenceElement:l,floatingElement:c};re(l)&&(u.domReferenceElement=l),o.state.positionReference===o.state.referenceElement&&(u.positionReference=l),o.update(u)},[a,r,l,c,o]),o.context.onOpenChange=d,o.context.nested=i,o}var gc=p(E(),1);function ip(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=$(r),{mounted:l,setMounted:c,transitionStatus:d}=Ju(t,!1,!1,s),u=t?!1:o;N(()=>{t&&a(!1)},[t,a]);let g=gc.useRef(l),m=gc.useRef(!1),f=ci(),v=()=>{g.current=!1,c(!1),i()};N(()=>{g.current=l,m.current&&(m.current=!1,!t&&l&&v())});let h=$(()=>{if(g.current){if(t){m.current=!0,f();return}v()}});return fn({enabled:l&&!t&&!u,open:t,ref:n,onComplete(){t||h()}}),{mounted:l,transitionStatus:d,preventUnmountingOnClose:u,forceUnmount:h}}var lo={tabIndex:-1,[Ko]:""};function Vi(e){return t=>t==="touch"?e.current:!0}function uo(e,t=!1){let n=gn(),o=Un()!=null,r=Le(()=>e(n,o)).current;return rp({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function po({handle:e,store:t}){return N(()=>e.attachStore(t),[e,t]),null}function sp(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function ox(e,t){let n=hc.useRef(null);return $(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),sp(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),sp(t))})}function ur(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function bc(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function cp(e,t,n,o={}){let r=n.reason,i=r===M.triggerHover,s=t&&r===M.triggerFocus,a=!t&&(r===M.triggerPress||r===M.escapeKey),l=bc(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let d=ur(e.state,t,n.trigger,l()),u={...o.extraState,...d};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?ap.flushSync(c):c()}function fo(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=ox(e,n),s=$(l=>{let c=n.select("open"),d=n.select("activeTriggerId");if(d===e){let u={activeTriggerElement:l,...c?o:null};n.update(u);return}if(d==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:l,...o};n.update(u)}}),a=$(l=>{i(l),l&&s(l)});return N(()=>(a(t.current),()=>a(null)),[a,t,n,e]),N(()=>{if(r){let l={activeTriggerElement:t.current,...o};n.update(l)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function mo(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=hc.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");N(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let l=e.context.triggerElements.size,c={};e.state.triggerCount!==l&&(c.triggerCount=l);let d=e.select("activeTriggerId"),u=null;if(d){let g=e.context.triggerElements.getById(d);if(g)o.current=d,g!==e.state.activeTriggerElement&&(c.activeTriggerElement=g);else{for(let[m,f]of e.context.triggerElements.entries())if(f===e.state.activeTriggerElement){c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m;break}c.activeTriggerId===void 0&&(o.current===d?u=d:o.current=null)}}else o.current=null;if(!u&&!d&&!e.state.openedWithoutTrigger&&l===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[m,f]=g.value;c.activeTriggerId=m,c.activeTriggerElement=f,o.current=m}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let g=X(M.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function go(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=ip({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return Le(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function ho(e,t){e.useSyncedValues(t),N(()=>()=>{e.update({activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se})},[e])}function ji(e,t){N(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),N(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Mt=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}};var vp=p(E(),1),wc=p(Hi(),1),xp=p(gp(),1);var hp=p(E(),1);var vc=[],xc;function bp(){return xc}function yp(e){vc.push(e)}function zn(e){let t=(n,o)=>{let r=Le(wx).current,i;try{xc=r;for(let s of vc)s.before(r);i=e(n,o);for(let s of vc)s.after(r);r.didInitialize=!0}finally{xc=void 0}return i};return t.displayName=e.displayName||e.name,t}function yo(e){return hp.forwardRef(zn(e))}function wx(){return{didInitialize:!1}}var Rx=no(19),Sx=Rx?Ex:Px;function Ui(e,t,n,o,r){return Sx(e,t,n,o,r)}function Cx(e,t,n,o,r){let i=vp.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,wc.useSyncExternalStore)(e.subscribe,i,i)}yp({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,wc.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}});function Ex(e,t,n,o,r){let i=bp();if(!i)return Cx(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function Px(e,t,n,o,r){return(0,xp.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var Wi=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Ui(this,t,n,o,r)}};var Gn=p(E(),1);var wt=class extends Wi{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Gn.useDebugValue(t);let o=this;N(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;N(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);N(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Gn.useDebugValue(t);let o=this,r=n!==void 0;N(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Gn.useDebugValue(t),Ui(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Gn.useDebugValue(t);let o=$(n??et);this.context[t]=o}useStateSetter(t){let n=Gn.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}};var Tx={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},zi=class extends wt{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:Fi(),nested:o,triggerElements:i},Tx),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&xd(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}};function vo(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new zi({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Se,inactiveTriggerProps:Se,popupProps:Se}}var dr=e=>e.triggerIdProp??e.activeTriggerId,Gi=e=>e.openProp??e.open,wp=e=>(e.popupElement?.id??e.floatingId)||void 0;function Rp(e,t){return t!==void 0&&Gi(e)&&dr(e)===t}function _x(e,t){return Rp(e,t)?!0:t!==void 0&&Gi(e)&&dr(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var nn={open:Gi,mounted:e=>e.mounted,transitionStatus:e=>Gi(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:dr,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:wp,isTriggerActive:(e,t)=>t!==void 0&&dr(e)===t,isOpenedByTrigger:(e,t)=>Rp(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&dr(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>_x(e,t)?wp(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement};var Rc=p(E(),1),Sp=p(Hi(),1);function xo(e){let t=Rc.useCallback(o=>e===void 0?et:e.subscribeStore(o),[e]),n=Rc.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,Sp.useSyncExternalStore)(t,n,()=>e?.serverStore)}var Yt=p(E(),1);var Sc=ke.os.mac&&ke.engine.webkit;function Cc(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Yt.useRef(!1),a=Yt.useRef(null),l=Yt.useRef(!0),c=Ge();Yt.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let g=ue(u);function m(){let h=e.select("domReferenceElement");!e.select("open")&&ae(h)&&h===nt(ie(h))&&(s.current=!0,a.current=h)}function f(){l.current=!0}function v(){l.current=!1}return Xe(ee(g,"blur",m),Sc&&ee(g,"keydown",f,!0),Sc&&ee(g,"pointerdown",v,!0))},[e,n]),Yt.useEffect(()=>{if(!n)return;function u(g){if(g.reason===M.triggerPress||g.reason===M.escapeKey){let m=e.select("domReferenceElement");re(m)&&(a.current=m,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let d=Yt.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(g){let m=g.currentTarget;if(s.current){if(a.current===m)return;u()}let f=Ce(g.nativeEvent);if(re(f)){if(Sc&&!g.relatedTarget){if(!l.current&&!jn(f))return}else if(!Sd(f))return}let v=yn(g.relatedTarget,e.context.triggerElements),{nativeEvent:h,currentTarget:b}=g;if(e.select("open")&&v||!o){e.setOpen(!0,X(M.triggerFocus,h,b));return}c.start(o,()=>{s.current||e.setOpen(!0,X(M.triggerFocus,h,b))})},onBlur(g){u();let m=g.relatedTarget,f=g.nativeEvent,v=re(m)&&m.hasAttribute(Gt("focus-guard"))&&m.getAttribute("data-type")==="outside";c.start(0,()=>{let h=e.select("domReferenceElement"),b=nt(ie(h));!m&&b===h||U(i.current.floatingContext?.refs.floating.current,b)||U(h,b)||v||yn(m??b,e.context.triggerElements)||e.setOpen(!1,X(M.triggerFocus,f))})}}},[i,o,e,c]);return Yt.useMemo(()=>n?{reference:d,trigger:d}:{},[n,d])}var Pc=p(E(),1);var Ec=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new ze;restTimeout=new ze;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},Yi=new WeakMap;function wo(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&Yi.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),Yi.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function qi(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=Yi.get(n);i&&i!==e&&wo(i),wo(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,Yi.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Ro(e){let t=e.context.dataRef.current,n=Le(()=>t.hoverInteractionState??Ec.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),oo(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}function pr(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:l}=e.context,c=xt(),d=Un(),u=Ro(e),g=Ge(),m=$(()=>Si(l.current.openEvent?.type,u.interactedInside)),f=$(()=>Cd(l.current.openEvent?.type)),v=$(()=>{wo(u)});N(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,v())},[i,u,v]),Pc.useEffect(()=>v,[v]),N(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&f()&&re(a)&&s){let h=a,b=s,y=ie(s),w=c?.nodesRef.current.find(C=>C.id===d)?.context?.elements.floating;w&&(w.style.pointerEvents="");let x=u.pointerEventsScopeElement!==b?u.pointerEventsScopeElement:null,R=w!==b?w:null,S=u.handleCloseOptions?.getScope?.()??x??R??Zt(h,"[data-rootownerid]")??y.body;return qi(u,{scopeElement:S,referenceElement:h,floatingElement:b}),()=>{v()}}},[n,i,a,s,u,f,c,d,v]),Pc.useEffect(()=>{if(!n)return;function h(){return!!(c&&d&&vt(c.nodesRef.current,d).length>0)}function b(C){let T=It(o,"close",u.pointerType),I=()=>{e.setOpen(!1,X(M.triggerHover,C)),c?.events.emit("floating.closed",C)};T?u.openChangeTimeout.start(T,I):(u.openChangeTimeout.clear(),I())}function y(C){let T=Ce(C);if(!Ga(T)){u.interactedInside=!1;return}u.interactedInside=Zt(T,"[aria-haspopup]")!=null}function w(){u.openChangeTimeout.clear(),g.clear(),c?.events.off("floating.closed",R),v()}function x(C){if(h()&&c){c.events.on("floating.closed",R);return}if(yn(C.relatedTarget,e.context.triggerElements))return;let T=l.current.floatingContext?.nodeId??r,I=C.relatedTarget;if(!(c&&T&&re(I)&&vt(c.nodesRef.current,T,!1).some(H=>U(H.context?.elements.floating,I)))){if(u.handler){u.handler(C);return}v(),f()&&!m()&&b(C)}}function R(C){!c||!d||h()||g.start(0,()=>{c.events.off("floating.closed",R),e.setOpen(!1,X(M.triggerHover,C)),c.events.emit("floating.closed",C)})}let S=s;return Xe(S&&ee(S,"mouseenter",w),S&&ee(S,"mouseleave",x),S&&ee(S,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",R)})},[n,s,e,l,o,r,f,m,v,u,c,d,g])}var Cn=p(E(),1),Cp=p(Vt(),1);var kx={current:null};function fr(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:l=kx,externalTree:c,isActiveTrigger:d=!0,getHandleCloseContext:u,isClosing:g,shouldOpen:m,guardStaleOpen:f=!1}=t,{dataRef:v,events:h}=e.context,b=xt(c),y=Ro(e),w=Cn.useRef(!1),x=Fe(r),R=Fe(o),S=Fe(s),C=Fe(n),T=Fe(m),I=Fe(g),O=$(()=>Si(v.current.openEvent?.type,y.interactedInside)),H=$(()=>T.current?.()!==!1),Z=$((P,A,z)=>{let D=e.context.triggerElements;if(D.hasElement(A))return!P||!U(P,A);if(!re(z))return!1;let L=z;return D.hasMatchingElement(ne=>U(ne,L))&&(!P||!U(P,L))}),B=$(()=>{if(!y.handler)return;ie(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),_=$(()=>{wo(y)});return d&&(y.handleCloseOptions=r?.__options),Cn.useEffect(()=>B,[B]),Cn.useEffect(()=>{if(!n)return;function P(A){A.open?w.current=!1:(w.current=A.reason===M.triggerHover,B(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return h.on("openchange",P),()=>{h.off("openchange",P)}},[n,h,y,B]),Cn.useEffect(()=>{if(!n)return;function P(q,me=!0){let Re=It(R.current,"close",y.pointerType);Re?y.openChangeTimeout.start(Re,()=>{e.setOpen(!1,X(M.triggerHover,q)),b?.events.emit("floating.closed",q)}):me&&(y.openChangeTimeout.clear(),e.setOpen(!1,X(M.triggerHover,q)),b?.events.emit("floating.closed",q))}let A=l.current??(d?e.select("domReferenceElement"):null);if(!re(A))return;function z(q){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!ft(y.pointerType))return;let me=Ka(S.current),Re=It(R.current,"open",y.pointerType),j=Ce(q),Q=q.currentTarget??null,W=e.select("domReferenceElement"),J=Q;if(re(j)&&!e.context.triggerElements.hasElement(j)){for(let de of e.context.triggerElements.elements())if(U(de,j)){J=de;break}}re(Q)&&re(W)&&!e.context.triggerElements.hasElement(Q)&&U(Q,W)&&(J=W);let xe=J==null?!1:Z(W,J,j),G=e.select("open"),he=I.current?.()??e.select("transitionStatus")==="ending",Pe=!G&&he&&w.current,se=!xe&&re(J)&&re(W)&&U(W,J)&&Pe,Te=me>0&&!Re,Y=xe&&(G||Pe)||se,ce=!G||xe;if(Y){H()&&e.setOpen(!0,X(M.triggerHover,q,J));return}Te||(Re?y.openChangeTimeout.start(Re,()=>{ce&&H()&&e.setOpen(!0,X(M.triggerHover,q,J))}):ce&&H()&&e.setOpen(!0,X(M.triggerHover,q,J)))}function D(q){if(O()){_();return}B();let me=e.select("domReferenceElement"),Re=ie(me);y.restTimeout.clear(),y.restTimeoutPending=!1;let j=v.current.floatingContext??u?.();if(yn(q.relatedTarget,e.context.triggerElements))return;if(x.current&&j){e.select("open")||y.openChangeTimeout.clear();let W=l.current;y.handler=x.current({...j,tree:b,x:q.clientX,y:q.clientY,onClose(){_(),B(),C.current&&!O()&&W===e.select("domReferenceElement")&&P(q,!0)}}),Re.addEventListener("mousemove",y.handler),y.handler(q);return}(y.pointerType==="touch"?!U(e.select("floatingElement"),q.relatedTarget):!0)&&P(q)}function L(q){U(A,q.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let ne=f?ee(A,"mouseout",L):void 0;return a?Xe(ee(A,"mousemove",z,{once:!0}),ee(A,"mouseenter",z),ee(A,"mouseleave",D),ne):Xe(ee(A,"mouseenter",z),ee(A,"mouseleave",D),ne)},[B,_,v,R,e,n,x,y,d,Z,O,i,a,S,l,b,C,u,I,H,f]),Cn.useMemo(()=>{if(!n)return;function P(A){y.pointerType=A.pointerType}return{onPointerDown:P,onPointerEnter:P,onMouseMove(A){let{nativeEvent:z}=A,D=A.currentTarget,L=e.select("domReferenceElement"),ne=e.select("open"),q=Z(L,D,A.target);if(i&&!ft(y.pointerType))return;if(ne&&q&&y.handleCloseOptions?.blockPointerEvents){let j=e.select("floatingElement");if(j){let Q=y.handleCloseOptions?.getScope?.()??D.ownerDocument.body;qi(y,{scopeElement:Q,referenceElement:D,floatingElement:j})}}let me=Ka(S.current);if(ne&&!q||me===0||!q&&y.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;y.restTimeout.clear();function Re(){if(y.restTimeoutPending=!1,O())return;let j=e.select("open");!y.blockMouseMove&&(!j||q)&&H()&&e.setOpen(!0,X(M.triggerHover,z,D))}y.pointerType==="touch"?Cp.flushSync(()=>{Re()}):q&&ne?Re():(y.restTimeoutPending=!0,y.restTimeout.start(me,Re))}}},[n,y,O,Z,i,e,S,H])}var Ep=.1,Ox=Ep*Ep,ve=.5;function Ki(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Xi(e,t,n,o,r,i,s,a,l,c){let d=!1;return Ki(e,t,n,o,r,i)&&(d=!d),Ki(e,t,r,i,s,a)&&(d=!d),Ki(e,t,s,a,l,c)&&(d=!d),Ki(e,t,l,c,n,o)&&(d=!d),d}function Nx(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Ji(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),l=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=l&&t<=c}function mr(e={}){let{blockPointerEvents:t=!1}=e,n=new ze,o=({x:r,y:i,placement:s,elements:a,onClose:l,nodeId:c,tree:d})=>{let u=s?.split("-")[0],g=!1,m=null,f=null,v=typeof performance<"u"?performance.now():0;function h(y,w){let x=performance.now(),R=x-v;if(m===null||f===null||R===0)return m=y,f=w,v=x,!1;let S=y-m,C=w-f,T=S*S+C*C,I=R*R*Ox;return m=y,f=w,v=x,T<I}function b(){n.clear(),l()}return function(w){n.clear();let x=a.domReference,R=a.floating;if(!x||!R||u==null||r==null||i==null)return;let{clientX:S,clientY:C}=w,T=Ce(w),I=w.type==="mouseleave",O=U(R,T),H=U(x,T);if(O&&(g=!0,!I))return;if(H&&(g=!1,!I)){g=!0;return}if(I&&re(w.relatedTarget)&&U(R,w.relatedTarget))return;function Z(){return!!(d&&vt(d.nodesRef.current,c).length>0)}function B(){Z()||b()}if(Z())return;let _=x.getBoundingClientRect(),P=R.getBoundingClientRect(),A=r>P.right-P.width/2,z=i>P.bottom-P.height/2,D=P.width>_.width,L=P.height>_.height,ne=(D?_:P).left,q=(D?_:P).right,me=(L?_:P).top,Re=(L?_:P).bottom;if(u==="top"&&i>=_.bottom-1||u==="bottom"&&i<=_.top+1||u==="left"&&r>=_.right-1||u==="right"&&r<=_.left+1){B();return}let j=!1;switch(u){case"top":j=Ji(S,C,ne,_.top+1,q,P.bottom-1);break;case"bottom":j=Ji(S,C,ne,P.top+1,q,_.bottom-1);break;case"left":j=Ji(S,C,P.right-1,Re,_.left+1,me);break;case"right":j=Ji(S,C,_.right-1,Re,P.left+1,me);break;default:}if(j)return;if(g&&!Nx(S,C,_)){B();return}if(!I&&h(S,C)){B();return}let Q=!1;switch(u){case"top":{let W=D?ve/2:ve*4,J=D||A?r+W:r-W,xe=D?r-W:A?r+W:r-W,G=i+ve+1,he=A||D?P.bottom-ve:P.top,Pe=A?D?P.bottom-ve:P.top:P.bottom-ve;Q=Xi(S,C,J,G,xe,G,P.left,he,P.right,Pe);break}case"bottom":{let W=D?ve/2:ve*4,J=D||A?r+W:r-W,xe=D?r-W:A?r+W:r-W,G=i-ve,he=A||D?P.top+ve:P.bottom,Pe=A?D?P.top+ve:P.bottom:P.top+ve;Q=Xi(S,C,J,G,xe,G,P.left,he,P.right,Pe);break}case"left":{let W=L?ve/2:ve*4,J=L||z?i+W:i-W,xe=L?i-W:z?i+W:i-W,G=r+ve+1,he=z||L?P.right-ve:P.left,Pe=z?L?P.right-ve:P.left:P.right-ve;Q=Xi(S,C,he,P.top,Pe,P.bottom,G,J,G,xe);break}case"right":{let W=L?ve/2:ve*4,J=L||z?i+W:i-W,xe=L?i-W:z?i+W:i-W,G=r-ve,he=z||L?P.left+ve:P.right,Pe=z?L?P.left+ve:P.right:P.left+ve;Q=Xi(S,C,G,J,G,xe,he,P.top,Pe,P.bottom);break}default:}Q?g||n.start(40,B):B()}};return o.__options={...e,blockPointerEvents:t},o}function Pp(e,t,n){let{reference:o,floating:r}=e,i=at(t),s=er(t),a=Qo(s),l=Ye(t),c=i==="y",d=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,g=o[a]/2-r[a]/2,m;switch(l){case"top":m={x:d,y:o.y-r.height};break;case"bottom":m={x:d,y:o.y+o.height};break;case"right":m={x:o.x+o.width,y:u};break;case"left":m={x:o.x-r.width,y:u};break;default:m={x:o.x,y:o.y}}let f=mt(t);return f&&(m[s]+=g*(f==="end"?1:-1)*(n&&c?-1:1)),m}async function Tp(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:g=!1,padding:m=0}=zt(t,e),f=_i(m),h=a[g?u==="floating"?"reference":"floating":u],b=Hn(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(h)))==null||n?h:h.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),y=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,w=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),x=await(i.isElement==null?void 0:i.isElement(w))&&await(i.getScale==null?void 0:i.getScale(w))||{x:1,y:1},R=Hn(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:w,strategy:l}):y);return{top:(b.top-R.top+f.top)/x.y,bottom:(R.bottom-b.bottom+f.bottom)/x.y,left:(b.left-R.left+f.left)/x.x,right:(R.right-b.right+f.right)/x.x}}var Ax=50,_p=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:Tp},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:d,y:u}=Pp(c,o,l),g=o,m=0,f={};for(let v=0;v<i.length;v++){let h=i[v];if(!h)continue;let{name:b,fn:y}=h,{x:w,y:x,data:R,reset:S}=await y({x:d,y:u,initialPlacement:o,placement:g,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:e,floating:t}});d=w??d,u=x??u,f[b]={...f[b],...R},S&&m<Ax&&(m++,typeof S=="object"&&(S.placement&&(g=S.placement),S.rects&&(c=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:d,y:u}=Pp(c,g,l)),v=-1)}return{x:d,y:u,placement:g,strategy:r,middlewareData:f}};var kp=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:v=!0,...h}=zt(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let b=Ye(r),y=at(a),w=Ye(a)===a,x=await(l.isRTL==null?void 0:l.isRTL(c.floating)),R=g||(w||!v?[Jo(a)]:Id(a)),S=f!=="none";!g&&S&&R.push(...Dd(a,v,f,x));let C=[a,...R],T=await l.detectOverflow(t,h),I=[],O=((o=i.flip)==null?void 0:o.overflows)||[];if(d&&I.push(T[b]),u){let _=Ad(r,s,x);I.push(T[_[0]],T[_[1]])}if(O=[...O,{placement:r,overflows:I}],!I.every(_=>_<=0)){var H,Z;let _=(((H=i.flip)==null?void 0:H.index)||0)+1,P=C[_];if(P&&(!(u==="alignment"?y!==at(P):!1)||O.every(D=>at(D.placement)===y?D.overflows[0]>0:!0)))return{data:{index:_,overflows:O},reset:{placement:P}};let A=(Z=O.filter(z=>z.overflows[0]<=0).sort((z,D)=>z.overflows[1]-D.overflows[1])[0])==null?void 0:Z.placement;if(!A)switch(m){case"bestFit":{var B;let z=(B=O.filter(D=>{if(S){let L=at(D.placement);return L===y||L==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(L=>L>0).reduce((L,ne)=>L+ne,0)]).sort((D,L)=>D[1]-L[1])[0])==null?void 0:B[0];z&&(A=z);break}case"initialPlacement":A=a;break}if(r!==A)return{reset:{placement:A}}}return{}}}};var Op=new Set(["left","top"]);async function Ix(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Ye(n),a=mt(n),l=at(n)==="y",c=Op.has(s)?-1:1,d=i&&l?-1:1,u=zt(t,e),{mainAxis:g,crossAxis:m,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof f=="number"&&(m=a==="end"?f*-1:f),l?{x:m*d,y:g*c}:{x:g*c,y:m*d}}var Np=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await Ix(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Ap=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:y=>{let{x:w,y:x}=y;return{x:w,y:x}}},...c}=zt(e,t),d={x:n,y:o},u=await i.detectOverflow(t,c),g=at(r),m=Ti(g),f=d[m],v=d[g],h=(y,w)=>Pi(w+u[y==="y"?"top":"left"],w,w-u[y==="y"?"bottom":"right"]);s&&(f=h(m,f)),a&&(v=h(g,v));let b=l.fn({...t,[m]:f,[g]:v});return{...b,data:{x:b.x-n,y:b.y-o,enabled:{[m]:s,[g]:a}}}}}},Ip=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:l}=t,{offset:c=0,mainAxis:d=!0,crossAxis:u=!0}=zt(e,t),g={x:r,y:i},m=at(s),f=Ti(m),v=g[f],h=g[m],b=zt(c,t),y=typeof b=="number"?{mainAxis:b,crossAxis:0}:{mainAxis:(n=b.mainAxis)!=null?n:0,crossAxis:(o=b.crossAxis)!=null?o:0};if(d){let R=f==="y"?"height":"width",S=a.reference[f]-a.floating[R]+y.mainAxis,C=a.reference[f]+a.reference[R]-y.mainAxis;v<S?v=S:v>C&&(v=C)}if(u){var w,x;let R=f==="y"?"width":"height",S=Op.has(Ye(s)),C=a.reference[m]-a.floating[R]+(S&&((w=l.offset)==null?void 0:w[m])||0)+(S?0:y.crossAxis),T=a.reference[m]+a.reference[R]+(S?0:((x=l.offset)==null?void 0:x[m])||0)-(S?y.crossAxis:0);h<C?h=C:h>T&&(h=T)}return{[f]:v,[m]:h}}}},Dp=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=zt(e,t),l=await r.detectOverflow(t,a),c=Ye(n),d=mt(n),u=at(n)==="y",{width:g,height:m}=o.floating,f,v;c==="top"||c==="bottom"?(f=c,v=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(v=c,f=d==="end"?"top":"bottom");let h=m-l.top-l.bottom,b=g-l.left-l.right,y=vn(m-l[f],h),w=vn(g-l[v],b),x=t.middlewareData.shift,R=!x,S=y,C=w;x!=null&&x.enabled.x&&(C=b),x!=null&&x.enabled.y&&(S=h),R&&!d&&(u?C=g-2*Dt(l.left,l.right):S=m-2*Dt(l.top,l.bottom)),await s({...t,availableWidth:C,availableHeight:S});let T=await r.getDimensions(i.floating);return g!==T.width||m!==T.height?{reset:{rects:!0}}:{}}}};function Fp(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=xn(n)!==i||xn(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function _c(e){return re(e)?e:e.contextElement}function So(e){let t=_c(e);if(!ae(t))return Wt(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=Fp(t),s=(i?xn(n.width):n.width)/o,a=(i?xn(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Dx=Wt(0);function Bp(e){let t=ue(e);return!fi()||!t.visualViewport?Dx:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Mx(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ue(e)}function Yn(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=_c(e),s=Wt(1);t&&(o?re(o)&&(s=So(o)):s=So(e));let a=Mx(i,n,o)?Bp(i):Wt(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,u=r.height/s.y;if(i&&o){let g=ue(i),m=re(o)?ue(o):o,f=g,v=mi(f);for(;v&&m!==f;){let h=So(v),b=v.getBoundingClientRect(),y=Ve(v),w=b.left+(v.clientLeft+parseFloat(y.paddingLeft))*h.x,x=b.top+(v.clientTop+parseFloat(y.paddingTop))*h.y;l*=h.x,c*=h.y,d*=h.x,u*=h.y,l+=w,c+=x,f=ue(v),v=mi(f)}}return Hn({width:d,height:u,x:l,y:c})}function Zi(e,t){let n=qo(e).scrollLeft;return t?t.left+n:Yn($t(e)).left+n}function Vp(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Zi(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Lx(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=$t(o),a=t?Yo(t.floating):!1;if(o===s||a&&i)return n;let l={scrollLeft:0,scrollTop:0},c=Wt(1),d=Wt(0),u=ae(o);if((u||!i)&&((Ae(o)!=="body"||Ln(s))&&(l=qo(o)),u)){let m=Yn(o);c=So(o),d.x=m.x+o.clientLeft,d.y=m.y+o.clientTop}let g=s&&!u&&!i?Vp(s,l):Wt(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-l.scrollLeft*c.x+d.x+g.x,y:n.y*c.y-l.scrollTop*c.y+d.y+g.y}}function Fx(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Bx(e){let t=qo(e),n=e.ownerDocument.body,o=Dt(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=Dt(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Zi(e),s=-t.scrollTop;return Ve(n).direction==="rtl"&&(i+=Dt(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}var Vx=25;function jx(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=ue(e),i=$t(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let g=!fi()||t==="fixed";o?g||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,g&&(c=s.offsetLeft,d=s.offsetTop))}if(Zi(i)<=0){let g=i.ownerDocument,m=g.body,f=getComputedStyle(m),v=g.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,h=Math.abs(i.clientWidth-m.clientWidth-v),b=getComputedStyle(i).scrollbarGutter==="stable both-edges"?h/2:h;b<=Vx&&(a-=b)}return{width:a,height:l,x:c,y:d}}function Hx(e,t){let n=Yn(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=So(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=o*i.y;return{width:s,height:a,x:l,y:c}}function Mp(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=jx(e,n,t);else if(t==="document")o=Bx($t(e));else if(re(t))o=Hx(t,n);else{let r=Bp(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Hn(o)}function $x(e,t){let n=t.get(e);if(n)return n;let o=hn(e,[],!1).filter(a=>re(a)&&Ae(a)!=="body"),r=null,i=Ve(e).position==="fixed",s=i?Ht(e):e;for(;re(s)&&!Ut(s);){let a=Ve(s),l=pi(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=Ht(s)}return t.set(e,o),o}function Ux(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Yo(t)?[]:$x(t,this._c):[].concat(n),o],a=Mp(t,s[0],r),l=a.top,c=a.right,d=a.bottom,u=a.left;for(let g=1;g<s.length;g++){let m=Mp(t,s[g],r);l=Dt(m.top,l),c=vn(m.right,c),d=vn(m.bottom,d),u=Dt(m.left,u)}return{width:c-u,height:d-l,x:u,y:l}}function Wx(e){let{width:t,height:n}=Fp(e);return{width:t,height:n}}function zx(e,t,n){let o=ae(t),r=$t(t),i=n==="fixed",s=Yn(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Wt(0);if((o||!i)&&((Ae(t)!=="body"||Ln(r))&&(a=qo(t)),o)){let g=Yn(t,!0,i,t);l.x=g.x+t.clientLeft,l.y=g.y+t.clientTop}!o&&r&&(l.x=Zi(r));let c=r&&!o&&!i?Vp(r,a):Wt(0),d=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:d,y:u,width:s.width,height:s.height}}function Tc(e){return Ve(e).position==="static"}function Lp(e,t){if(!ae(e)||Ve(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return $t(e)===n&&(n=n.ownerDocument.body),n}function jp(e,t){let n=ue(e);if(Yo(e))return n;if(!ae(e)){let r=Ht(e);for(;r&&!Ut(r);){if(re(r)&&!Tc(r))return r;r=Ht(r)}return n}let o=Lp(e,t);for(;o&&rd(o)&&Tc(o);)o=Lp(o,t);return o&&Ut(o)&&Tc(o)&&!pi(o)?n:o||id(e)||n}var Gx=async function(e){let t=this.getOffsetParent||jp,n=this.getDimensions,o=await n(e.floating);return{reference:zx(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function Yx(e){return Ve(e).direction==="rtl"}var kc={convertOffsetParentRelativeRectToViewportRelativeRect:Lx,getDocumentElement:$t,getClippingRect:Ux,getOffsetParent:jp,getElementRects:Gx,getClientRects:Fx,getDimensions:Wx,getScale:So,isElement:re,isRTL:Yx};function Hp(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function qx(e,t,n){let o=null,r,i=$t(e);function s(){var d;clearTimeout(r),(d=o)==null||d.disconnect(),o=null}function a(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),s();let g=e.getBoundingClientRect(),{left:m,top:f,width:v,height:h}=g;if(d||t(),!v||!h)return;let b=Zo(f),y=Zo(i.clientWidth-(m+v)),w=Zo(i.clientHeight-(f+h)),x=Zo(m),S={rootMargin:-b+"px "+-y+"px "+-w+"px "+-x+"px",threshold:Dt(0,vn(1,u))||1},C=!0;function T(I){let O=I[0].intersectionRatio;if(!Hp(g,e.getBoundingClientRect()))return a();if(O!==u){if(!C)return a();O?a(!1,O):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(T,{...S,root:i.ownerDocument})}catch{o=new IntersectionObserver(T,S)}o.observe(e)}let l=ue(e),c=()=>a(n);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function gr(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=o,c=_c(e),d=r||i?[...c?hn(c):[],...t?hn(t):[]]:[];d.forEach(b=>{r&&b.addEventListener("scroll",n),i&&b.addEventListener("resize",n)});let u=c&&a?qx(c,n,i):null,g=-1,m=null;s&&(m=new ResizeObserver(b=>{let[y]=b;y&&y.target===c&&m&&t&&(m.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var w;(w=m)==null||w.observe(t)})),n()}),c&&!l&&m.observe(c),t&&m.observe(t));let f,v=l?Yn(e):null;l&&h();function h(){let b=Yn(e);v&&!Hp(v,b)&&n(),v=b,f=requestAnimationFrame(h)}return n(),()=>{var b;d.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),u?.(),(b=m)==null||b.disconnect(),m=null,l&&cancelAnimationFrame(f)}}var $p=Np;var Up=Ap,Wp=kp,zp=Dp;var Gp=Ip,Qi=(e,t,n)=>{let o=new Map,r=n??{},i={...kc,...r.platform,_c:o};return _p(e,t,{...r,platform:i})};var Be=p(E(),1),qp=p(E(),1),Kp=p(Vt(),1),Xx=typeof document<"u",Jx=function(){},es=Xx?qp.useLayoutEffect:Jx;function ts(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!ts(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!ts(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function Xp(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Yp(e,t){let n=Xp(e);return Math.round(t*n)/n}function Oc(e){let t=Be.useRef(e);return es(()=>{t.current=e}),t}function Jp(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:l,open:c}=e,[d,u]=Be.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[g,m]=Be.useState(o);ts(g,o)||m(o);let[f,v]=Be.useState(null),[h,b]=Be.useState(null),y=Be.useCallback(D=>{D!==S.current&&(S.current=D,v(D))},[]),w=Be.useCallback(D=>{D!==C.current&&(C.current=D,b(D))},[]),x=i||f,R=s||h,S=Be.useRef(null),C=Be.useRef(null),T=Be.useRef(d),I=l!=null,O=Oc(l),H=Oc(r),Z=Oc(c),B=Be.useCallback(()=>{if(!S.current||!C.current)return;let D={placement:t,strategy:n,middleware:g};H.current&&(D.platform=H.current),Qi(S.current,C.current,D).then(L=>{let ne={...L,isPositioned:Z.current!==!1};_.current&&!ts(T.current,ne)&&(T.current=ne,Kp.flushSync(()=>{u(ne)}))})},[g,t,n,H,Z]);es(()=>{c===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,u(D=>({...D,isPositioned:!1})))},[c]);let _=Be.useRef(!1);es(()=>(_.current=!0,()=>{_.current=!1}),[]),es(()=>{if(x&&(S.current=x),R&&(C.current=R),x&&R){if(O.current)return O.current(x,R,B);B()}},[x,R,B,O,I]);let P=Be.useMemo(()=>({reference:S,floating:C,setReference:y,setFloating:w}),[y,w]),A=Be.useMemo(()=>({reference:x,floating:R}),[x,R]),z=Be.useMemo(()=>{let D={position:n,left:0,top:0};if(!A.floating)return D;let L=Yp(A.floating,d.x),ne=Yp(A.floating,d.y);return a?{...D,transform:"translate("+L+"px, "+ne+"px)",...Xp(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:L,top:ne}},[n,a,A.floating,d.x,d.y]);return Be.useMemo(()=>({...d,update:B,refs:P,elements:A,floatingStyles:z}),[d,B,P,A,z])}var Nc=(e,t)=>{let n=$p(e);return{name:n.name,fn:n.fn,options:[e,t]}},Ac=(e,t)=>{let n=Up(e);return{name:n.name,fn:n.fn,options:[e,t]}},Ic=(e,t)=>({fn:Gp(e).fn,options:[e,t]}),Dc=(e,t)=>{let n=Wp(e);return{name:n.name,fn:n.fn,options:[e,t]}},Mc=(e,t)=>{let n=zp(e);return{name:n.name,fn:n.fn,options:[e,t]}};function Zp({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),l=e.useState("floatingRootContext"),[c,d]=Lc.useState(0),[u,g]=Lc.useState(0),m=c===0,f=Wn(l,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(v){if(!e.context.outsidePressEnabledRef.current||"button"in v&&v.button!==0)return!1;if("touches"in v){if(v.type==="touchend"){if(v.changedTouches.length!==1||v.touches.length!==0)return!1}else if(v.touches.length!==1)return!1}let h=Ce(v);if(m&&!i){if(s){let b=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return b||y?b===h||y===h||U(h,a)&&!h?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:m});return yi(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(v,h)=>{!e.select("open")&&!e.select("mounted")||(d(v),g(h))}),N(()=>{!o&&!r&&(d(0),g(0))},[o,r]),N(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),ho(e,{activeTriggerProps:f.reference,inactiveTriggerProps:f.trigger,popupProps:f.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var ns=p(E(),1),Fc=ns.createContext(void 0);function $e(e){let t=ns.useContext(Fc);if(!e&&t===void 0)throw new Error(ye(27));return t}var os=p(E(),1);var En=class extends wt{setState(t){}update(t){}set(t,n){}notifyAll(){}};var Qp={...nn,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},rs=class extends wt{constructor(t,n,o){let r=new Mt,i=tf(t,r,n,o);super(i,nf(r),Qp)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(ur(this.state,t,n.trigger)))}};function ef(){let e=new Mt;return new En(Object.freeze(tf(void 0,e)),Object.freeze(nf(e)),Qp)}function tf(e,t,n,o=!1){return{...vo(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function nf(e){return{popupRef:os.createRef(),backdropRef:os.createRef(),internalBackdropRef:os.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var hr=p(k(),1);function rf(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:l=!0,actionsRef:c,handle:d,triggerId:u,defaultTriggerId:g=null}=t,m=e==="drawer",f=e==="alert-dialog",v=f?!0:l,h=f||a,b=f?"alertdialog":"dialog",y=$e(!0),w=y!=null,x={modal:v,disablePointerDismissal:h,nested:w,role:b},R=uo((H,Z)=>new rs({open:r,openProp:o,activeTriggerId:g,triggerIdProp:u,...x},H,Z),!0);R.useControlledProp("openProp",o),R.useControlledProp("triggerIdProp",u),R.useSyncedValues(x),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let S=R.useState("open"),C=R.useState("mounted"),T=R.useState("payload");ji(R,S),mo(R);let{forceUnmount:I}=go(S,R);of.useImperativeHandle(c,()=>({unmount:I,close:()=>R.setOpen(!1,X(M.imperativeAction))}),[I,R]);let O=S||C||d!=null;return(0,hr.jsxs)(Fc.Provider,{value:R,children:[d&&(0,hr.jsx)(po,{handle:d,store:R}),O&&(0,hr.jsx)(Zp,{store:R,parentContext:y?.context,isDrawer:m}),typeof n=="function"?n({payload:T}):n]})}var sf=p(E(),1);var af=sf.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,l=$e(),c=l.useState("open"),d=l.useState("nested"),u=l.useState("mounted"),g=l.useState("transitionStatus");return te("div",t,{state:{open:c,transitionStatus:g},ref:[l.context.backdropRef,n],stateAttributesMapping:bn,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!d})});var cf=p(E(),1);var lf=cf.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,c=$e(),d=c.useState("open"),{getButtonProps:u,buttonRef:g}=At({disabled:s,native:a}),m={disabled:s};function f(v){d&&c.setOpen(!1,X(M.closePress,v.nativeEvent))}return te("button",t,{state:m,ref:[n,g],props:[{onClick:f},l,u]})});var uf=p(E(),1);var df=uf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=$e(),c=st(s);return l.useSyncedValueWithCleanup("descriptionElementId",c),te("p",t,{ref:n,props:[{id:c},a]})});var hf=p(E(),1);var is=p(E(),1),Bc=is.createContext(void 0);function ss(){let e=is.useContext(Bc);if(e===void 0)throw new Error(ye(26));return e}var Zx="ArrowUp",Qx="ArrowDown",ew="ArrowLeft",tw="ArrowRight",nw="Home",ow="End";var as=new Set([Zx,Qx,ew,tw,nw,ow]);var pf="--nested-dialogs";var B_=Vn.open,V_=Vn.closed,j_=Vn.startingStyle,H_=Vn.endingStyle;var mf="data-nested-dialog-open";var cs={...Qt,...si,nestedDialogOpen(e){return e?{[mf]:""}:null}};var bf=p(k(),1),yf=hf.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...l}=t,c=$e(),d=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),g=c.useState("floatingRootContext"),m=c.useState("popupProps"),f=c.useState("modal"),v=c.useState("mounted"),h=c.useState("nested"),b=c.useState("nestedOpenDialogCount"),y=c.useState("open"),w=c.useState("openMethod"),x=c.useState("titleElementId"),R=c.useState("transitionStatus"),S=c.useState("role"),C=g.useState("floatingId");ss(),fn({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let T=a===void 0?Vi(c.context.popupRef):a,I=b>0,O=c.useStateSetter("popupElement"),Z=te("div",t,{state:{open:y,nested:h,transitionStatus:R,nestedDialogOpen:I},props:[m,{id:C,"aria-labelledby":x,"aria-describedby":d,role:S,...lo,hidden:!v,onKeyDown(B){as.has(B.key)&&B.stopPropagation()},style:{[pf]:b}},l],ref:[n,c.context.popupRef,O],stateAttributesMapping:cs});return(0,bf.jsx)(ar,{context:g,openInteractionType:w,disabled:!v,closeOnFocusOut:!u,initialFocus:T,returnFocus:s,modal:f!==!1,restoreFocus:"popup",children:Z})});var wf=p(E(),1);function Co(e){return no(19)?e:e?"true":void 0}var vf=p(E(),1),xf=p(k(),1),ls=vf.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,xf.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})});var br=p(k(),1),Rf=wf.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=$e(),s=i.useState("mounted"),a=i.useState("modal"),l=i.useState("open");return s||o?(0,br.jsx)(Bc.Provider,{value:o,children:(0,br.jsxs)(ir,{ref:n,...r,children:[s&&a===!0&&(0,br.jsx)(ls,{ref:i.context.internalBackdropRef,inert:Co(!l)}),t.children]})}):null});var Sf=p(E(),1);var Cf=Sf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,l=$e(),c=st(s);return l.useSyncedValueWithCleanup("titleElementId",c),te("h2",t,{ref:n,props:[{id:c},a]})});var Pf=p(E(),1);var Vc=p(E(),1);var yr=p(E(),1);function Ef(e){let t=yr.useRef(""),n=yr.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:yr.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}function us(e,t){let n=$((i,s)=>{(typeof e=="function"?e():e)||t(s||(ke.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=Ef(n);return Vc.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}var Tf=yo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:l,payload:c,handle:d,...u}=t,g=$e(!0),f=xo(d)??g;if(!f)throw new Error(ye(79));let v=st(l),h=f.useState("floatingRootContext"),b=f.useState("isOpenedByTrigger",v),y=f.useState("triggerPopupId",v),w=Pf.useRef(null),{registerTrigger:x,isMountedByThisTrigger:R}=fo(v,w,f,{payload:c}),{getButtonProps:S,buttonRef:C}=At({disabled:s,native:a}),T=lr(h),I=us(()=>f.select("open"),Z=>{f.set("openMethod",Z)}),O={disabled:s,open:b},H=f.useState("triggerProps",R);return te("button",t,{state:O,ref:[C,n,x,w],props:[T.reference,H,I,{[co]:"",id:v,"aria-haspopup":"dialog","aria-expanded":b,"aria-controls":y},u,S],stateAttributesMapping:ao})});var _f=p(E(),1);var kf=_f.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=ss(),c=$e(),d=c.useState("open"),u=c.useState("nested"),g=c.useState("transitionStatus"),m=c.useState("nestedOpenDialogCount"),f=c.useState("mounted"),v=c.useStateSetter("viewportElement"),h=m>0;return te("div",t,{enabled:l||f,state:{open:d,nested:u,transitionStatus:g,nestedDialogOpen:h},ref:[n,v],stateAttributesMapping:cs,props:[{role:"presentation",hidden:!f,style:{pointerEvents:d?void 0:"none"},children:s},a]})});var vr=class extends Sn{constructor(){super(ef(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,X(M.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Of(){return new vr}var ds=p(E(),1),jc=ds.createContext(void 0);function Eo(){return ds.useContext(jc)?.direction??"ltr"}var gt=p(E(),1);var Rt=p(E(),1);function Nf(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),l=o.useState("floatingId"),[c,d]=Rt.useState(null),u=Rt.useRef(null),g=xt(n),m=Rt.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),f=Jp({...e,elements:{...m,...c&&{reference:c}}}),v=Rt.useCallback(w=>{let x=re(w)?{getBoundingClientRect:()=>w.getBoundingClientRect(),getClientRects:()=>w.getClientRects(),contextElement:w}:w;d(x),f.refs.setReference(x)},[f.refs]),h=Rt.useMemo(()=>({...f.refs,setPositionReference:v,domReference:u}),[f.refs,v]),b=Rt.useMemo(()=>({...f.elements,domReference:s}),[f.elements,s]),y=Rt.useMemo(()=>({...f,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:l,refs:h,elements:b,nodeId:t,rootStore:o}),[f,h,b,t,o,a,l]);return N(()=>{s&&(u.current=s)},[s]),N(()=>{o.context.dataRef.current.floatingContext=y;let w=g?.nodesRef.current.find(x=>x.id===t);w&&(w.context=y)}),Rt.useMemo(()=>({...f,context:y,refs:h,elements:b,rootStore:o}),[f,h,b,y,o])}var rw=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=zt(e,t)||{};if(c==null)return{};let u=_i(d),g={x:n,y:o},m=er(r),f=Qo(m),v=await s.getDimensions(c),h=m==="y",b=h?"top":"left",y=h?"bottom":"right",w=h?"clientHeight":"clientWidth",x=i.reference[f]+i.reference[m]-g[m]-i.floating[f],R=g[m]-i.reference[m],S=a.floating[w]||i.floating[f],C=x/2-R/2,T=S/2-v[f]/2-1,I=Math.min(u[b],T),O=Math.min(u[y],T),H=I,Z=S-v[f]-O,B=S/2-v[f]/2+C,_=Pi(H,B,Z),P=!l.arrow&&mt(r)!=null&&B!==_&&i.reference[f]/2-(B<H?I:O)-v[f]/2<0,A=P?B<H?B-H:B-Z:0;return{[m]:g[m]+A,data:{[m]:_,centerOffset:B-_-A,...P&&{alignmentOffset:A}},reset:P}}}),Af=(e,t)=>{let{name:n,fn:o}=rw(e);return{name:n,fn:o,options:[e,t]}};var If={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}};var Po={sideX:"left",sideY:"top"};var ps="--available-width",fs="--available-height",Df="--anchor-width",Mf="--anchor-height",Lf="--transform-origin",Ff="--positioner-width",Bf="--positioner-height";var jf=ps,Hf=fs;function Wf(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function $f(e,t,n){let{rects:o,placement:r}=e;return{side:Wf(t,Ye(r),n),align:mt(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function ms(e){return iw(e,Nf)}function iw(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:l,collisionPadding:c=5,sticky:d=!1,arrowPadding:u=5,disableAnchorTracking:g=!1,inline:m,keepMounted:f=!1,floatingRootContext:v,mounted:h,collisionAvoidance:b,shift:y,nodeId:w,adaptiveOrigin:x,lazyFlip:R=!1,externalTree:S}=e,C=b.side||"flip",T=b.align||"flip",I=b.fallbackAxisSide||"end",O=y?.crossAxis??!1,H=y?.rootBoundary,Z=typeof n=="function"?n:void 0,B=$(Z),_=Z?B:n,P=Fe(n),A=Fe(h),D=Eo()==="rtl",[L,ne]=gt.useState(null);!h&&L!==null&&ne(null);let q=R==="placement",me=L?Ye(L):null,Re=L&&q?mt(L)||"center":null,j=me||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],Q=Re||s,W=Q==="center"?j:`${j}-${Q}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let xe=1,G=r==="bottom"?xe:0,he=r==="top"?xe:0,Pe=r==="right"?xe:0,se=r==="left"?xe:0,Te={boundary:l==="clipping-ancestors"?"clippingAncestors":l,padding:J},Y=gt.useRef(null),ce=Fe(i),de=Fe(a),De=typeof i!="function"?i:0,je=typeof a!="function"?a:0,K=[];m&&K.push(m),K.push(Nc(pe=>{let pt=$f(pe,r,D),bt=typeof ce.current=="function"?ce.current(pt):ce.current,rt=typeof de.current=="function"?de.current(pt):de.current;return{mainAxis:bt,crossAxis:rt,alignmentAxis:rt}},[De,je,D,r]));let we=T==="none"&&C!=="shift",oe=!we&&(d||O||C==="shift"),_e=C==="none"?null:Dc({...Te,padding:{top:J.top+xe+G,right:J.right+xe+se,bottom:J.bottom+xe+he,left:J.left+xe+Pe},mainAxis:!O&&C==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),He=we?null:Ac({...Te,rootBoundary:H,mainAxis:T!=="none",crossAxis:oe,limiter:d||O?void 0:Ic(pe=>{if(!Y.current)return{};let{width:pt,height:bt}=Y.current.getBoundingClientRect(),rt=at(Ye(pe.placement)),ln=rt==="y"?pt:bt,kt=rt==="y"?J.left+J.right:J.top+J.bottom;return{offset:ln/2+kt/2}})},[Te,d,O,H,J,T]);C==="shift"||T==="shift"||Q==="center"?K.push(He,_e):K.push(_e,He),K.push(Mc({...Te,apply({elements:{floating:pe},availableWidth:pt,availableHeight:bt,rects:rt}){if(!A.current)return;let ln=pe.style;ln.setProperty(jf,`${pt}px`),ln.setProperty(Hf,`${bt}px`);let kt=ue(pe).devicePixelRatio||1,{x:Zr,y:eo,width:Qr,height:un}=rt.reference,Vo=(Math.round((Zr+Qr)*kt)-Math.round(Zr*kt))/kt,jo=(Math.round((eo+un)*kt)-Math.round(eo*kt))/kt;ln.setProperty(Df,`${Vo}px`),ln.setProperty(Mf,`${jo}px`)}}),Af(pe=>({element:Y.current||ie(pe.elements.floating).createElement("div"),padding:Y.current?u:0}),[u]),{name:"transformOrigin",fn(pe){let{elements:{floating:pt},middlewareData:bt,placement:rt,platform:ln,rects:kt,y:Zr}=pe,eo=Ye(rt),Qr=mt(rt),un=at(eo)==="y",Vo=Y.current,jo=typeof i=="function"?i($f(pe,r,D)):i,ei;if(!Vo&&Qr&&Math.abs(un?bt.shift?.x||0:bt.shift?.y||0)<=1)ei=Qr==="start"===(un&&ln.isRTL?.(pt)===!0)?"100%":"0%";else{let Vb=un?bt.arrow?.x||0:bt.arrow?.y||0,jb=un?Vo?.clientWidth||0:Vo?.clientHeight||0;ei=`${Vb+jb/2}px`}let pa=eo==="top"||eo==="left"?`calc(100% + ${jo}px)`:`${-jo}px`;return oe&&un&&Math.abs(bt.shift?.y||0)>jo&&(pa=`${kt.reference.y+kt.reference.height/2-Zr}px`),pt.style.setProperty(Lf,un?`${ei} ${pa}`:`${pa} ${ei}`),{}}},If,x),N(()=>{!h&&v&&v.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[h,v]);let We=gt.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:F,elements:V,x:Me,y:Ne,middlewareData:be,update:_t,placement:ut,context:dt,isPositioned:ht,floatingStyles:Bo}=t({rootContext:v,open:f?h:void 0,placement:W,middleware:K,strategy:o,whileElementsMounted:f?void 0:(...pe)=>gr(...pe,We),nodeId:w,externalTree:S}),{sideX:Yr,sideY:qr}=be.adaptiveOrigin||Po,Zn=ht?o:"fixed",Kr=gt.useMemo(()=>{let pe;return ht?x?pe={position:Zn,[Yr]:Me,[qr]:Ne}:pe={...Bo,position:Zn}:pe={position:Zn,top:0,left:0},pe[jf]="100vw",pe[Hf]="100vh",ht||(pe.opacity=0),pe},[x,Zn,Yr,Me,qr,Ne,Bo,ht]),Qn=gt.useRef(null);N(()=>{if(!h)return;let pe=P.current,pt=typeof pe=="function"?pe():pe,rt=(Uf(pt)?pt.current:pt)||null||null;rt!==Qn.current&&(F.setPositionReference(rt),Qn.current=rt)},[h,F,_,P]),gt.useEffect(()=>{if(!h)return;let pe=P.current;typeof pe!="function"&&Uf(pe)&&pe.current!==Qn.current&&(F.setPositionReference(pe.current),Qn.current=pe.current)},[h,F,_,P]),gt.useEffect(()=>{if(f&&h&&V.reference&&V.floating)return gr(V.reference,V.floating,_t,We)},[f,h,V,_t,We]);let In=Ye(ut),Xr=Wf(r,In,D),Jr=mt(ut)||"center",Su=!!be.hide?.referenceHidden;N(()=>{R&&h&&ht&&(In!==j||q&&Jr!==Q)&&ne(ut)},[R,q,h,ht,ut,In,Jr,j,Q]);let Cu=gt.useMemo(()=>({position:"absolute",top:be.arrow?.y,left:be.arrow?.x}),[be.arrow]),Eu=be.arrow?.centerOffset!==0;return gt.useMemo(()=>({positionerStyles:Kr,arrowStyles:Cu,arrowRef:Y,arrowUncentered:Eu,side:Xr,align:Jr,physicalSide:In,anchorHidden:Su,refs:F,context:dt,isPositioned:ht,update:_t}),[Kr,Cu,Y,Eu,Xr,Jr,In,Su,F,dt,ht,_t])}function Uf(e){return e!=null&&"current"in e}function To(e){return e==="starting"?qd:Se}function gs(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let l={...n};return a&&(l.pointerEvents="none"),te("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:l},To(o),r],stateAttributesMapping:Qt})}var zf=p(E(),1);var sw=20;function Gf(e,t,n,o){let[r,i]=zf.useState(!1);N(()=>{if(!e||!t||n==null){i(!1);return}let s=ie(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-sw)},[e,t,n]),yi(e&&(!t||r),o)}var Yf=p(E(),1);var Hc=Yf.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:l,...c}=t,{getButtonProps:d,buttonRef:u}=At({disabled:i,focusableWhenDisabled:s,native:a});return te("button",t,{state:{disabled:i},ref:[n,u],props:[c,d]})});var hs=p(E(),1),aw=hs.createContext(void 0);function qf(e){let t=hs.useContext(aw);if(t===void 0&&!e)throw new Error(ye(69));return t}var $c=p(E(),1);function Kf(e){let{store:t,domReference:n,positionerElement:o,open:r}=e,i=$c.useRef(null),s=$c.useRef(null),a=pn(o);N(()=>{r||(s.current?.abort(),s.current=null,t.state.instantType==="trigger-change"&&t.set("instantType",void 0))},[r,t]),N(()=>{let l=n,c=i.current;if(l&&(i.current=l),!c||!l||l===c||!t.select("open"))return;t.set("instantType",void 0);let d=new AbortController;return s.current=d,a(()=>{t.select("open")&&t.set("instantType","trigger-change")},d.signal),()=>{d.abort()}},[n,a,t])}var Xf=p(Vt(),1);function Jf(e,t){function n(i,s,a){let l=i.currentTarget;Xf.flushSync(()=>{e.setOpen(!1,X(M.focusOut,i.nativeEvent,l))}),Hd(l.isConnected?l:t.current,s,a)?.focus()}function o(i){n(i,-1,e.select("positionerElement"))}function r(i){let s=e.select("positionerElement");s&&tn(i,s)?e.context.beforeContentFocusGuardRef.current?.focus():n(i,1,s)}return{handlePreFocusGuardFocus:o,handleFocusTargetFocus:r}}var Ke=p(E(),1),cm=p(Vt(),1);var Zf=p(E(),1);function Qf(e){let[t,n]=Zf.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var vs=p(E(),1);function Uc(e){let t=Ve(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=ae(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(xn(n)!==i||xn(o)!==s)&&(n=i,o=s),{width:n,height:o}}var xr="--popup-width",wr="--popup-height";function nm(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:l}=e,c=pn(t,!0),d=jt(),u=vs.useRef(null),g=$(i),m=$(s),f=vs.useMemo(()=>cw(a,l),[a,l]);N(()=>{if(!r){u.current=null;return}if(!t||!n)return;let v=tm(t,f);Wc(t,"auto");let h=ys(t,"position","static"),b=ys(t,"transform","none"),y=ys(t,"scale","1"),w=tm(n,{[ps]:"max-content",[fs]:"max-content"});function x(){h(),b(),w(),y()}if(g?.(),u.current===null){bs(n,"max-content");let T=Uc(t);return u.current=T,bs(n,T),x(),m?.(null,T),v}bs(n,"max-content");let R=u.current,S=Uc(t);u.current=S,Wc(t,R),x(),m?.(R,S),bs(n,S);let C=new AbortController;return d.request(()=>{Wc(t,S),c(()=>{t.style.setProperty(xr,"auto"),t.style.setProperty(wr,"auto")},C.signal)}),()=>{C.abort(),d.cancel(),v()}},[o,t,n,c,d,r,g,m,f])}function cw(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Se:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function ys(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function tm(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(ys(e,o,r));return n.length?()=>{n.forEach(o=>o())}:et}function Wc(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(xr,n),e.style.setProperty(wr,o)}function bs(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(Ff,n),e.style.setProperty(Bf,o)}var om=p(E(),1);var rm=p(k(),1),xs=function(t){let{direction:n="ltr"}=t,o=om.useMemo(()=>({direction:n}),[n]);return(0,rm.jsx)(jc.Provider,{value:o,children:t.children})};var im={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,l=ue(r),c=l.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Po};let u=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&l?.visualViewport)g={width:l.visualViewport.width,height:l.visualViewport.height};else if(u===l){let y=ie(r);g={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(g=await i.getDimensions(u));let m=Ye(a),f=t,v=n;m==="left"&&(f=g.width-(t+o.width)),m==="top"&&(v=g.height-(n+o.height));let h=m==="left"?"right":Po.sideX,b=m==="top"?"bottom":Po.sideY;return{x:f,y:v,data:{sideX:h,sideY:b}}}};var sm="data-activation-direction";var _o=p(k(),1),ws={activationDirection:e=>e?{[sm]:e}:null};function Rs(e){let{store:t,side:n,children:o}=e,r=Eo(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),l=t.useState("payload"),c=t.useState("mounted"),d=t.useState("popupElement"),u=t.useState("positionerElement"),g=Qf(a?i:null),m=pw(s,l),f=Ke.useRef(null),[v,h]=Ke.useState(null),[b,y]=Ke.useState(null),w=Ke.useRef(null),x=Ke.useRef(null),R=pn(w,!0),S=jt(),C=Ke.useRef(null),[T,I]=Ke.useState(null),[O,H]=Ke.useState(!1);N(()=>(t.set("adaptiveOrigin",im),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let Z=$(()=>{w.current?.style.setProperty("animation","none"),w.current?.style.setProperty("transition","none"),x.current?.style.setProperty("display","none")}),B=$(L=>{w.current?.style.removeProperty("animation"),w.current?.style.removeProperty("transition"),x.current?.style.removeProperty("display"),L&&I(L)}),_=$(()=>{C.current?.abort();let L=new AbortController;C.current=L,R(()=>{h(null),I(null),f.current=null},L.signal)}),P=Ke.useRef(null);N(()=>{(!a||!c)&&(P.current=null)},[a,c]),N(()=>{if(a&&i&&g&&i!==g&&P.current!==i&&f.current){h(f.current),H(!0);let L=dw(g,i);y(L),P.current=i}},[a,i,g]),N(()=>{v!=null&&(C.current?.abort(),H(!0),S.request(()=>{cm.flushSync(()=>{H(!1)}),_()}))},[m,v,_,S]),N(()=>{let L=w.current;if(!L)return;let ne=ie(L).createElement("div");for(let q of Array.from(L.childNodes))ne.appendChild(q.cloneNode(!0));f.current=ne});let A=v!=null,z;A?z=(0,_o.jsxs)(Ke.Fragment,{children:[(0,_o.jsx)("div",{"data-previous":!0,inert:Co(!0),ref:x,style:{...T?{[xr]:`${T.width}px`,[wr]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,_o.jsx)("div",{"data-current":!0,ref:w,"data-starting-style":O?"":void 0,children:o},m)]}):z=(0,_o.jsx)("div",{"data-current":!0,ref:w,children:o},m),N(()=>{let L=x.current;!L||!v||L.replaceChildren(...Array.from(v.childNodes))},[v]),nm({popupElement:d,positionerElement:u,mounted:c,content:l,onMeasureLayout:Z,onMeasureLayoutComplete:B,side:n,direction:r});let D={activationDirection:uw(b),transitioning:A};return{children:z,state:D}}function uw(e){if(e)return`${am(e.horizontal,5,"right","left")} ${am(e.vertical,5,"down","up")}`}function am(e,t,n,o){return e>t?n:e<-t?o:""}function dw(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function pw(e,t){let[n,o]=Ke.useState(0),r=Ke.useRef(e),i=Ke.useRef(t),s=Ke.useRef(!1);return N(()=>{let a=r.current,l=i.current,c=e!==a,d=t!==l;c?(o(u=>u+1),s.current=!d):s.current&&d&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Ze={};it(Ze,{Backdrop:()=>af,Close:()=>lf,Description:()=>df,Handle:()=>vr,Popup:()=>yf,Portal:()=>Rf,Root:()=>lm,Title:()=>Cf,Trigger:()=>Tf,Viewport:()=>kf,createHandle:()=>Of});var lm=zn(function(t){return rf("dialog",t)});var Ie={};it(Ie,{Arrow:()=>_m,Backdrop:()=>Om,Close:()=>Lm,Description:()=>Dm,Handle:()=>Pr,Popup:()=>Pm,Portal:()=>xm,Positioner:()=>Rm,Root:()=>hm,Title:()=>Am,Trigger:()=>bm,Viewport:()=>Bm,createHandle:()=>Vm});var Sr=p(E(),1);var Ss=p(E(),1),zc=Ss.createContext(void 0);function Oe(e){let t=Ss.useContext(zc);if(t===void 0&&!e)throw new Error(ye(47));return t}var Rr=p(E(),1),um=p(Vt(),1);var dm={...nn,disabled:e=>e.disabled,instantType:e=>e.instantType==="trigger-change"&&!nn.open(e)?void 0:e.instantType,openMethod:e=>e.openMethod,openChangeReason:e=>e.openChangeReason,isPressOpenedByTrigger:(e,t)=>e.openChangeReason===M.triggerPress&&nn.isOpenedByTrigger(e,t),isTouchPressOpen:(e,t)=>t&&e.openMethod==="touch"&&e.openChangeReason===M.triggerPress,hasTriggerFocusGuards:(e,t)=>nn.isOpenedByTrigger(e,t)&&!e.focusManagerModal,modal:e=>e.modal,titleElementId:e=>e.titleElementId,descriptionElementId:e=>e.descriptionElementId,openOnHover:e=>e.openOnHover,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Cs=class extends wt{constructor(t,n,o){let r=new Mt;super(fm(t,r,n,o),mm(r),dm)}setOpen=(t,n)=>{let o=n.reason===M.triggerHover,r=n.reason===M.triggerPress&&n.event.detail===0,i=!t&&(n.reason===M.escapeKey||n.reason==null),s=bc(n),a=this.select("activeTriggerId");if(!t&&n.reason===M.closePress&&n.trigger==null&&a!=null&&(n.trigger=this.context.triggerElements.getById(a)??this.select("activeTriggerElement")??void 0),this.context.onOpenChange?.(t,n),n.isCanceled)return;this.state.floatingRootContext.dispatchOpenChange(t,n);let l=()=>{let d=ur(this.state,t,n.trigger,s());d.openChangeReason=n.reason,this.update(d)};o?(this.context.stickIfOpen=!0,this.context.stickIfOpenTimeout.start(500,()=>{this.context.stickIfOpen=!1}),um.flushSync(l)):l();let c;r?c="click":i?c="dismiss":n.reason===M.focusOut&&(c="focus"),this.set("instantType",c)}};function pm(){let e=new Mt,t=new En(Object.freeze(fm(void 0,e)),Object.freeze(mm(e)),dm);return Object.assign(t,{setOpen:et})}function fm(e,t,n,o=!1){let r={...vo(t,n,o),disabled:!1,modal:!1,focusManagerModal:!1,instantType:void 0,openMethod:null,openChangeReason:null,titleElementId:void 0,descriptionElementId:void 0,openOnHover:!1,closeDelay:0,adaptiveOrigin:void 0,...e};return r.open&&e?.mounted===void 0&&(r.mounted=!0),r}function mm(e){return{popupRef:Rr.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerFocusTargetRef:Rr.createRef(),beforeTriggerFocusGuardRef:Rr.createRef(),beforeContentFocusGuardRef:Rr.createRef(),stickIfOpenTimeout:new ze,stickIfOpen:!0,triggerElements:e}}var Pn=p(k(),1),gm=zn(function({props:t}){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,modal:a=!1,handle:l,triggerId:c,defaultTriggerId:d=null}=t,u=fw(l,{modal:a,open:r,openProp:o,activeTriggerId:d,triggerIdProp:c});u.useControlledProp("openProp",o),u.useControlledProp("triggerIdProp",c);let g=u.useState("open"),m=u.useState("mounted"),f=u.useState("payload");u.useContextCallback("onOpenChange",i),u.useContextCallback("onOpenChangeComplete",s),ji(u,g),mo(u);let{forceUnmount:v}=go(g,u,()=>{u.context.stickIfOpen=!0,u.set("openChangeReason",null)});u.useSyncedValues({modal:a}),Sr.useEffect(()=>{g||u.context.stickIfOpenTimeout.clear()},[u,g]),Sr.useImperativeHandle(t.actionsRef,()=>({unmount:v,close:()=>u.setOpen(!1,X(M.imperativeAction))}),[v,u]);let h=g||m||l!=null;return(0,Pn.jsxs)(zc.Provider,{value:u,children:[l&&(0,Pn.jsx)(po,{handle:l,store:u}),h&&(0,Pn.jsx)(mw,{store:u,modal:a}),typeof n=="function"?n({payload:f}):n]})});function hm(e){return Oe(!0)?(0,Pn.jsx)(gm,{props:e}):(0,Pn.jsx)(pc,{children:(0,Pn.jsx)(gm,{props:e})})}function fw(e,t){let n=uo((o,r)=>new Cs(t,o,r));return Sr.useEffect(()=>n.context.stickIfOpenTimeout.disposeEffect(),[n]),n}function mw({store:e,modal:t}){let n=e.useState("floatingRootContext"),o=Wn(n,{outsidePressEvent:{mouse:t==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}}),r=o.reference,i=o.floating;return ho(e,{activeTriggerProps:r,inactiveTriggerProps:r,popupProps:i}),null}var Cr=p(E(),1);var ko=p(k(),1),bm=yo(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,handle:l,payload:c,openOnHover:d=!1,delay:u=300,closeDelay:g=0,id:m,...f}=t,v=Oe(!0),b=xo(l)??v;if(!b)throw new Error(ye(74));let y=st(m),w=b.useState("isTriggerActive",y),x=b.useState("floatingRootContext"),R=b.useState("isOpenedByTrigger",y),S=b.useState("triggerPopupId",y),C=Cr.useRef(null),{registerTrigger:T,isMountedByThisTrigger:I}=fo(y,C,b,{payload:c,disabled:s,openOnHover:d,closeDelay:g}),O=b.useState("isPressOpenedByTrigger",y),H=b.useState("isTouchPressOpen",d),Z=b.useState("hasTriggerFocusGuards",y),B=fr(x,{enabled:!s&&d&&!H,mouseOnly:!0,move:!1,handleClose:mr(),restMs:u,delay:{close:g},triggerElementRef:C,isActiveTrigger:w,isClosing:()=>b.select("transitionStatus")==="ending"}),_=$(()=>b.context.stickIfOpen),P=lr(x,{stickIfOpen:_}),A=us(()=>b.select("open"),W=>{b.set("openMethod",W)}),z=b.useState("triggerProps",I),{getButtonProps:D,buttonRef:L}=At({disabled:s,native:a}),ne={open(W){return O?wd.open(W):ao.open(W)}},{handlePreFocusGuardFocus:q,handleFocusTargetFocus:me}=Jf(b,C),j=te("button",t,{state:{disabled:s,open:R},ref:[L,n,T,C],props:[P.reference,B,z,A,{[co]:"",id:y,"aria-haspopup":"dialog","aria-expanded":R,"aria-controls":S},f,D],stateAttributesMapping:ne}),Q=(0,ko.jsx)(Cr.Fragment,{children:j},y);return Z?(0,ko.jsxs)(Cr.Fragment,{children:[(0,ko.jsx)(en,{ref:b.context.beforeTriggerFocusGuardRef,onFocus:q}),Q,(0,ko.jsx)(en,{ref:b.context.triggerFocusTargetRef,onFocus:me})]}):Q});var vm=p(E(),1);var Es=p(E(),1),Gc=Es.createContext(void 0);function ym(){let e=Es.useContext(Gc);if(e===void 0)throw new Error(ye(45));return e}var Yc=p(k(),1),xm=vm.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Oe().useState("mounted")||o?(0,Yc.jsx)(Gc.Provider,{value:o,children:(0,Yc.jsx)(ir,{ref:n,...r})}):null});var wm=p(E(),1);var Ps=p(E(),1),qc=Ps.createContext(void 0);function Oo(){let e=Ps.useContext(qc);if(!e)throw new Error(ye(46));return e}var Er=p(k(),1),Rm=wm.forwardRef(function(t,n){let{render:o,className:r,style:i,anchor:s,positionMethod:a,side:l,align:c,sideOffset:d,alignOffset:u,collisionBoundary:g="clipping-ancestors",collisionPadding:m,arrowPadding:f,sticky:v,disableAnchorTracking:h=!1,collisionAvoidance:b=Mi,...y}=t,w=Oe(),x=ym(),R=uc(),S=w.useState("floatingRootContext"),C=w.useState("mounted"),T=w.useState("open"),I=w.useState("openChangeReason"),O=w.useState("activeTriggerElement"),H=w.useState("modal"),Z=w.useState("openMethod"),B=w.useState("positionerElement"),_=w.useState("instantType"),P=w.useState("transitionStatus"),A=w.useState("adaptiveOrigin"),z=ms({anchor:s,floatingRootContext:S,positionMethod:a,mounted:C,side:l,sideOffset:d,align:c,alignOffset:u,arrowPadding:f,collisionBoundary:g,collisionPadding:m,sticky:v,disableAnchorTracking:h,keepMounted:x,nodeId:R,collisionAvoidance:b,adaptiveOrigin:A}),D=S.useState("domReferenceElement");Kf({store:w,domReference:D,positionerElement:B,open:T});let L=H===!0&&I!==M.triggerHover;Gf(T&&L,Z==="touch",B,O);let ne=w.useStateSetter("positionerElement"),q={open:T,side:z.side,align:z.align,anchorHidden:z.anchorHidden,instant:_},me=gs(t,q,{styles:z.positionerStyles,transitionStatus:P,props:y,refs:[n,ne],hidden:!C,inert:!T});return(0,Er.jsxs)(qc.Provider,{value:z,children:[C&&L&&(0,Er.jsx)(ls,{inert:Co(!T),cutout:O}),(0,Er.jsx)(dc,{id:R,children:me})]})});var Em=p(E(),1);var Tn=p(E(),1);var Kc=Tn.createContext(void 0);function Sm(){let[e,t]=Tn.useState(0),n=$(()=>(t(r=>r+1),()=>{t(r=>Math.max(0,r-1))}));return{context:Tn.useMemo(()=>({register:n}),[n]),hasClosePart:e>0}}function Cm(){let e=Tn.useContext(Kc);N(()=>e?.register(),[e])}var Xc=p(k(),1),Pm=Em.forwardRef(function(t,n){let{render:o,className:r,style:i,initialFocus:s,finalFocus:a,...l}=t,c=Oe(),d=Oo(),u=qf(!0)!=null,{context:g,hasClosePart:m}=Sm(),f=c.useState("open"),v=c.useState("openMethod"),h=c.useState("instantType"),b=c.useState("transitionStatus"),y=c.useState("popupProps"),w=c.useState("titleElementId"),x=c.useState("descriptionElementId"),R=c.useState("modal"),S=c.useState("mounted"),C=c.useState("openChangeReason"),T=c.useState("activeTriggerElement"),I=c.useState("floatingRootContext"),O=I.useState("floatingId"),H=c.useState("disabled"),Z=c.useState("openOnHover"),B=c.useState("closeDelay");fn({open:f,ref:c.context.popupRef,onComplete(){f&&c.context.onOpenChangeComplete?.(!0)}}),pr(I,{enabled:Z&&!H,closeDelay:B});let _=s===void 0?Vi(c.context.popupRef):s,P=R!==!1&&m;c.useSyncedValue("focusManagerModal",P);let A=c.useStateSetter("popupElement"),z={open:f,side:d.side,align:d.align,instant:h,transitionStatus:b},D=te("div",t,{state:z,ref:[n,c.context.popupRef,A],props:[y,{id:O,role:"dialog",...lo,"aria-labelledby":w,"aria-describedby":x,onKeyDown(L){u&&as.has(L.key)&&L.stopPropagation()}},To(b),l],stateAttributesMapping:bn});return(0,Xc.jsx)(ar,{context:I,openInteractionType:v,modal:P,disabled:!S||C===M.triggerHover,initialFocus:_,returnFocus:a,restoreFocus:"popup",getInsideElements:()=>[c.context.beforeTriggerFocusGuardRef.current],previousFocusableElement:ae(T)?T:void 0,nextFocusableElement:c.context.triggerFocusTargetRef,beforeContentFocusGuardRef:c.context.beforeContentFocusGuardRef,children:(0,Xc.jsx)(Kc.Provider,{value:g,children:D})})});var Tm=p(E(),1);var _m=Tm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,l=Oe().useState("open"),{arrowRef:c,side:d,align:u,arrowUncentered:g,arrowStyles:m}=Oo();return te("div",t,{state:{open:l,side:d,align:u,uncentered:g},ref:[n,c],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Qt})});var km=p(E(),1);var Om=km.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=a.useState("open"),c=a.useState("mounted"),d=a.useState("transitionStatus"),u=a.useState("openChangeReason");return te("div",t,{state:{open:l,transitionStatus:d},ref:n,props:[{role:"presentation",hidden:!c,style:{pointerEvents:u===M.triggerHover?"none":void 0,userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:bn})});var Nm=p(E(),1);var Am=Nm.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("titleElementId",l),te("h2",t,{ref:n,props:[{id:l},s]})});var Im=p(E(),1);var Dm=Im.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Oe(),l=st(s.id);return a.useSyncedValueWithCleanup("descriptionElementId",l),te("p",t,{ref:n,props:[{id:l},s]})});var Mm=p(E(),1);var Lm=Mm.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...l}=t,{buttonRef:c,getButtonProps:d}=At({disabled:s,focusableWhenDisabled:!1,native:a}),u=Oe();return Cm(),te("button",t,{ref:[n,c],props:[{onClick(m){u.setOpen(!1,X(M.closePress,m.nativeEvent))}},l,d]})});var Fm=p(E(),1);var Bm=Fm.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=Oe(),{side:c}=Oo(),d=l.useState("instantType"),{children:u,state:g}=Rs({store:l,side:c,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:d};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:ws})});var Pr=class extends Sn{constructor(){super(pm(),"Popover")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function Vm(){return new Pr}var Ts=p(E(),1),jm=p(Vt(),1);var Hm=p(k(),1),$m=Ts.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...l}=t,{node:c,subtree:d}=Li({container:r,ref:n,componentProps:t,elementProps:l});return!d&&!c?null:(0,Hm.jsxs)(Ts.Fragment,{children:[d,c&&jm.createPortal(o,c)]})});var Ct={};it(Ct,{Arrow:()=>ag,Handle:()=>_r,Popup:()=>ig,Portal:()=>tg,Positioner:()=>og,Provider:()=>lg,Root:()=>qm,Trigger:()=>Zm,Viewport:()=>dg,createHandle:()=>pg});var No=p(E(),1);var _s=p(E(),1),Jc=_s.createContext(void 0);function St(e){let t=_s.useContext(Jc);if(t===void 0&&!e)throw new Error(ye(72));return t}var Um=p(E(),1);var Wm={...nn,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},ks=class extends wt{constructor(t,n,o){let r=new Mt;super(Gm(t,r,n,o),Ym(r),Wm)}setOpen=(t,n)=>{cp(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,X(M.triggerPress,t))}};function zm(){let e=new Mt,t=new En(Object.freeze(Gm(void 0,e)),Object.freeze(Ym(e)),Wm);return Object.assign(t,{setOpen:et,cancelPendingOpen:et})}function Gm(e,t,n,o=!1){return{...vo(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function Ym(e){return{popupRef:Um.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var Tr=p(k(),1),qm=zn(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:l,onOpenChangeComplete:c,handle:d,triggerId:u,defaultTriggerId:g=null,children:m}=t,f=uo((H,Z)=>new ks({open:o,openProp:r,activeTriggerId:g,triggerIdProp:u},H,Z));f.useControlledProp("openProp",r),f.useControlledProp("triggerIdProp",u),f.useContextCallback("onOpenChange",l),f.useContextCallback("onOpenChangeComplete",c);let v=f.useState("open"),h=!n&&v,b=f.useState("activeTriggerId"),y=f.useState("mounted"),w=f.useState("payload");f.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),mo(f,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:x,transitionStatus:R}=go(h,f),S=f.useState("isInstantPhase"),C=f.useState("instantType"),T=f.useState("lastOpenChangeReason"),I=No.useRef(null);N(()=>{v&&n&&f.setOpen(!1,X(M.disabled))},[v,n,f]),N(()=>{R==="ending"&&T===M.none||R!=="ending"&&S?(C!=="delay"&&(I.current=C),f.set("instantType","delay")):I.current!==null&&(f.set("instantType",I.current),I.current=null)},[R,S,T,C,f]),N(()=>{h&&b==null&&f.set("payload",void 0)},[f,b,h]),No.useImperativeHandle(a,()=>({unmount:x,close:()=>f.setOpen(!1,X(M.imperativeAction))}),[x,f]);let O=h||y||!n&&s!=="none";return(0,Tr.jsxs)(Jc.Provider,{value:f,children:[d&&(0,Tr.jsx)(po,{handle:d,store:f}),O&&(0,Tr.jsx)(gw,{store:f,disabled:n,trackCursorAxis:s}),typeof m=="function"?m({payload:w}):m]})});function gw({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Wn(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=mc(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=No.useMemo(()=>tt(i.reference,r.reference),[i.reference,r.reference]);return ho(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Se}),null}var Ns=p(E(),1);var Os=p(E(),1),Zc=Os.createContext(void 0);function Km(){return Os.useContext(Zc)}var Xm="data-base-ui-tooltip-trigger";function Jm(e){let t=Ce(e);return re(t)?t:null}var Zm=yo(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:l,delay:c,closeOnClick:d=!0,closeDelay:u,id:g,...m}=t,f=St(!0),h=xo(s)??f;if(!h)throw new Error(ye(82));let b=st(g),y=h.useState("isTriggerActive",b),w=h.useState("isOpenedByTrigger",b),x=h.useState("floatingRootContext"),R=Ns.useRef(null),S=u??0,{registerTrigger:C,isMountedByThisTrigger:T}=fo(b,R,h,{payload:a,closeOnClick:d,closeDelay:S}),I=Km(),{activeIdRef:O,delayRef:H,isInstantPhase:Z,hasProvider:B}=Ja(x,{open:w}),_=Ro(x);h.useSyncedValue("isInstantPhase",Z);let P=h.useState("disabled"),A=l??P,z=Fe(A),D=h.useState("trackCursorAxis"),L=h.useState("disableHoverablePopup"),ne=Ns.useRef(!1),q=Ge(),me=Ns.useRef(void 0);function Re(){return B&&O.current!=null?0:c??I??600}function j(se){let Te=R.current;if(!Te||!se)return!1;let Y=Zt(se,`[${Xm}]`);return Y!==null&&Y!==Te&&U(Te,Y)}function Q(se){let Te=j(se);return ne.current=Te,Te&&(_.openChangeTimeout.clear(),_.restTimeout.clear(),_.restTimeoutPending=!1,q.clear()),Te}let W=fr(x,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!L&&D!=="both"?mr():null,restMs:Re,delay(){return u==null&&B?{close:It(H.current,"close")}:{close:S}},triggerElementRef:R,isActiveTrigger:y,isClosing:()=>h.select("transitionStatus")==="ending",shouldOpen(){return!ne.current}}),J=Cc(x,{enabled:!A}).reference,xe=se=>{let Te=ne.current,Y=Jm(se),ce=Q(Y),de=R.current,De=de&&Y&&U(de,Y);if(ce&&h.select("open")&&h.select("lastOpenChangeReason")===M.triggerHover){h.setOpen(!1,X(M.triggerHover,se));return}if(Te&&!ce&&De&&!z.current&&!h.select("open")&&de&&ft(me.current)){let je=()=>{!ne.current&&!z.current&&!h.select("open")&&h.setOpen(!0,X(M.triggerHover,se,de))},K=Re();K===0?(q.clear(),je()):q.start(K,je)}},G=h.useState("appliedTriggerProps",T||D!=="none");return te("button",t,{state:{open:w},ref:[n,C,R],props:[W,J,G,{onMouseOver(se){xe(se.nativeEvent)},onFocus(se){j(Jm(se.nativeEvent))&&se.preventBaseUIHandler()},onMouseLeave(){ne.current=!1,q.clear(),me.current=void 0},onPointerEnter(se){me.current=se.pointerType},onPointerDown(se){me.current=se.pointerType,h.set("closeOnClick",d),d&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},onClick(se){d&&!h.select("open")&&h.cancelPendingOpen(se.nativeEvent)},id:b,[Xo]:A?"":void 0,[Xm]:A?void 0:""},m],stateAttributesMapping:ao})});var eg=p(E(),1);var As=p(E(),1),Qc=As.createContext(void 0);function Qm(){let e=As.useContext(Qc);if(e===void 0)throw new Error(ye(70));return e}var el=p(k(),1),tg=eg.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return St().useState("mounted")||o?(0,el.jsx)(Qc.Provider,{value:o,children:(0,el.jsx)($m,{ref:n,...r})}):null});var Ds=p(E(),1);var Is=p(E(),1),tl=Is.createContext(void 0);function Ao(){let e=Is.useContext(tl);if(e===void 0)throw new Error(ye(71));return e}var ng=p(k(),1),og=Ds.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:l="center",sideOffset:c=0,alignOffset:d=0,collisionBoundary:u="clipping-ancestors",collisionPadding:g=5,arrowPadding:m=5,sticky:f=!1,disableAnchorTracking:v=!1,collisionAvoidance:h=Mi,style:b,...y}=t,w=St(),x=Qm(),R=w.useState("open"),S=w.useState("mounted"),C=w.useState("trackCursorAxis"),T=w.useState("disableHoverablePopup"),I=w.useState("floatingRootContext"),O=w.useState("instantType"),H=w.useState("transitionStatus"),Z=w.useState("adaptiveOrigin"),B=ms({anchor:i,positionMethod:s,floatingRootContext:I,mounted:S,side:a,sideOffset:c,align:l,alignOffset:d,collisionBoundary:u,collisionPadding:g,sticky:f,arrowPadding:m,disableAnchorTracking:v,keepMounted:x,collisionAvoidance:h,adaptiveOrigin:Z}),_=Ds.useMemo(()=>({open:R,side:B.side,align:B.align,anchorHidden:B.anchorHidden,instant:C!=="none"?"tracking-cursor":O}),[R,B.side,B.align,B.anchorHidden,C,O]),P=gs(t,_,{styles:B.positionerStyles,transitionStatus:H,props:y,refs:[n,w.useStateSetter("positionerElement")],hidden:!S,inert:!R||C==="both"||T});return(0,ng.jsx)(tl.Provider,{value:B,children:P})});var rg=p(E(),1);var ig=rg.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{side:l,align:c}=Ao(),d=a.useState("open"),u=a.useState("instantType"),g=a.useState("transitionStatus"),m=a.useState("popupProps"),f=a.useState("floatingRootContext"),v=a.useState("disabled"),h=a.useState("closeDelay");fn({open:d,ref:a.context.popupRef,onComplete(){d&&a.context.onOpenChangeComplete?.(!0)}}),pr(f,{enabled:!v,closeDelay:h});let b=a.useStateSetter("popupElement");return te("div",t,{state:{open:d,side:l,align:c,instant:u,transitionStatus:g},ref:[n,a.context.popupRef,b],props:[lo,m,To(g),s],stateAttributesMapping:bn})});var sg=p(E(),1);var ag=sg.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=St(),{arrowRef:l,side:c,align:d,arrowUncentered:u,arrowStyles:g}=Ao(),m=a.useState("open"),f=a.useState("instantType");return te("div",t,{state:{open:m,side:c,align:d,uncentered:u,instant:f},ref:[n,l],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Qt})});var cg=p(E(),1);var nl=p(k(),1),lg=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=cg.useMemo(()=>({open:n,close:o}),[n,o]);return(0,nl.jsx)(Zc.Provider,{value:n,children:(0,nl.jsx)(Xa,{delay:i,timeoutMs:r,children:t.children})})};var ug=p(E(),1);var dg=ug.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,l=St(),c=Ao(),d=l.useState("instantType"),{children:u,state:g}=Rs({store:l,side:c.side,children:s}),m={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:d};return te("div",t,{state:m,ref:n,props:[a,{children:u}],stateAttributesMapping:ws})});var _r=class extends Sn{constructor(){super(zm(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}};function pg(){return new _r}function _n(e){return te(e.defaultTagName??"div",e,e)}var Fs=p(le(),1),vg=p(on(),1);import{speak as Ew}from"@wordpress/a11y";var hg=p(le(),1);var ol="data-wp-hash";function rl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bw(document)),e.__wpStyleRuntime}function hw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ol}]`))if(n.getAttribute(ol)===t)return!0;return!1}function gg(e,t,n){if(!e.head)return;let o=rl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ol,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function bw(e){let t=rl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)gg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function yw(e,t){let n=rl();n.styles.set(e,t);for(let o of n.documents.keys())gg(o,e,t)}typeof process>"u",yw("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");var il={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"};var sl=p(k(),1),al=(0,hg.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,sl.jsx)("svg",{className:ge(il.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,sl.jsx)("path",{className:il.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})});var cl="data-wp-hash";function ll(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xw(document)),e.__wpStyleRuntime}function vw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${cl}]`))if(n.getAttribute(cl)===t)return!0;return!1}function bg(e,t,n){if(!e.head)return;let o=ll(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(cl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function xw(e){let t=ll();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ww(e,t){let n=ll();n.styles.set(e,t);for(let o of n.documents.keys())bg(o,e,t)}typeof process>"u",ww("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');var lt={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"};var ul="data-wp-hash";function dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sw(document)),e.__wpStyleRuntime}function Rw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ul}]`))if(n.getAttribute(ul)===t)return!0;return!1}function yg(e,t,n){if(!e.head)return;let o=dl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Rw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ul,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sw(e){let t=dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cw(e,t){let n=dl();n.styles.set(e,t);for(let o of n.documents.keys())yg(o,e,t)}typeof process>"u",Cw("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");var Ls={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"};var Bs=p(k(),1),xg=(0,Fs.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:l=(0,vg.__)("Loading"),children:c,...d},u){let g=ge(Dn.button,mn["box-sizing"],Ls["outset-ring--focus-except-active"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],a&&lt["is-loading"],r);return(0,Fs.useEffect)(()=>{a&&l&&Ew(l)},[a,l]),(0,Bs.jsxs)(Hc,{ref:u,className:g,focusableWhenDisabled:i,disabled:s??a,...d,children:[c,a&&n!=="unstyled"&&(0,Bs.jsx)(al,{className:lt.spinner})]})});var Eg=p(le(),1);var Rg=p(le(),1),Sg=p(Lt(),1),Cg=p(k(),1),qt=(0,Rg.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,Cg.jsx)(Sg.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})});var Pg=p(k(),1),kr=(0,Eg.forwardRef)(function({className:t,icon:n,...o},r){return(0,Pg.jsx)(qt,{ref:r,icon:n,className:ge(lt.icon,t),size:24,...o})});kr.displayName="Button.Icon";var kn=Object.assign(xg,{Icon:kr});var Vs=p(Lt(),1),pl=p(k(),1),fl=(0,pl.jsx)(Vs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pl.jsx)(Vs.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})});var js=p(Lt(),1),ml=p(k(),1),gl=(0,ml.jsx)(js.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ml.jsx)(js.Path,{d:"M10 6.5L15 12L10 17.5"})});var Hs=p(Lt(),1),hl=p(k(),1),bl=(0,hl.jsx)(Hs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hl.jsx)(Hs.Path,{d:"M5 19L19 5M19 19L5 5"})});var $s=p(Lt(),1),yl=p(k(),1),vl=(0,yl.jsx)($s.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yl.jsx)($s.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})});var rn=p(Lt(),1),sn=p(k(),1),xl=(0,sn.jsxs)(rn.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sn.jsx)(rn.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,sn.jsx)(rn.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,sn.jsx)(rn.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,sn.jsx)(rn.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]});var Or=p(Lt(),1),Nr=p(k(),1),wl=(0,Nr.jsxs)(Or.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Nr.jsx)(Or.Path,{d:"M5 19.25H12"}),(0,Nr.jsx)(Or.Path,{d:"M10 15L7.5 15.5L8 13L16 5L18 7L10 15Z",fill:"currentColor"})]});var Us=p(Lt(),1),Rl=p(k(),1),Ws=(0,Rl.jsx)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Rl.jsx)(Us.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})});var zs=p(Lt(),1),Sl=p(k(),1),Cl=(0,Sl.jsx)(zs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Sl.jsx)(zs.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var Gs=p(Lt(),1),El=p(k(),1),Pl=(0,El.jsx)(Gs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,El.jsx)(Gs.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})});var Ar=p(le(),1),qs=p(on(),1);var kg=p(le(),1);var Tl="data-wp-hash";function _l(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tw(document)),e.__wpStyleRuntime}function Pw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Tl}]`))if(n.getAttribute(Tl)===t)return!0;return!1}function Tg(e,t,n){if(!e.head)return;let o=_l(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Tl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tw(e){let t=_l();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Tg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _w(e,t){let n=_l();n.styles.set(e,t);for(let o of n.documents.keys())Tg(o,e,t)}typeof process>"u",_w("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var _g={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var kl=(0,kg.forwardRef)(function({render:t,...n},o){return _n({render:t,ref:o,props:tt({className:_g["visually-hidden"]},n,{"data-visually-hidden":""})})});var Ys=p(k(),1);function Og({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Ar.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Ng=(0,Ar.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Ys.jsx)(kl,{id:t,"aria-hidden":"true",render:(0,Ys.jsx)("span",{ref:o}),children:(0,qs.sprintf)((0,qs.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),Ag=(0,Ar.forwardRef)(function({className:t,shortcut:n},o){return(0,Ys.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})});var Dg=p(le(),1);var Ol="data-wp-hash";function Nl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ow(document)),e.__wpStyleRuntime}function kw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ol}]`))if(n.getAttribute(Ol)===t)return!0;return!1}function Ig(e,t,n){if(!e.head)return;let o=Nl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ol,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ow(e){let t=Nl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Ig(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nw(e,t){let n=Nl();n.styles.set(e,t);for(let o of n.documents.keys())Ig(o,e,t)}typeof process>"u",Nw("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');var Al={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"};var Ir=(0,Dg.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return _n({render:n,defaultTagName:"span",ref:i,props:tt(r,{className:ge(Al.text,Dn.heading,Dn.p,Al[t],o)})})});var Mg=p(le(),1);function Io(e,t,n){return(0,Mg.cloneElement)(e??t,{children:n})}var Il="data-wp-hash";function Dl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iw(document)),e.__wpStyleRuntime}function Aw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Il}]`))if(n.getAttribute(Il)===t)return!0;return!1}function Lg(e,t,n){if(!e.head)return;let o=Dl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Aw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Il,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Iw(e){let t=Dl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Lg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Dw(e,t){let n=Dl();n.styles.set(e,t);for(let o of n.documents.keys())Lg(o,e,t)}typeof process>"u",Dw("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");var Ml={slot:"_9e7887c25dedb459__slot"};var Fg="data-wp-compat-overlay-slot";function Mw(){return typeof document>"u"?null:document}function Lw(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}var Kt=null;function Ll(e){return e.setAttribute("aria-hidden","false"),e}function Fw(e){let t=e.createElement("div");return t.setAttribute(Fg,""),Ml.slot&&t.classList.add(Ml.slot),e.body.appendChild(t),t}function Ks(){if(typeof window>"u"||!Lw()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Mw();if(!e||!e.body)return;if(Kt&&Kt.ownerDocument===e&&Kt.isConnected)return Ll(Kt);let t=e.querySelector(`[${Fg}]`);return t instanceof HTMLDivElement?(Kt=Ll(t),Kt):(Kt?.isConnected&&Kt.remove(),Kt=Ll(Fw(e)),Kt)}var Bg=p(on(),1),Vg=p(k(),1);function Xs({children:e}){return(0,Vg.jsx)(xs,{direction:(0,Bg.isRTL)()?"rtl":"ltr",children:e})}var Do=p(le(),1);function jg({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,Do.useRef)(null),i=e??r,[s,a]=(0,Do.useState)(t??!1),l=o??s;return(0,Do.useEffect)(()=>{if(!l)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[l,i]),{actionsRef:i,onOpenChange(c,d){n?.(c,d),d.isCanceled||a(c)}}}var qg=p(le(),1);var Hg=p(le(),1);var $g=p(k(),1),Ug=(0,Hg.forwardRef)(function({container:t,...n},o){return(0,$g.jsx)(Ct.Portal,{container:t===void 0?Ks():t,...n,ref:o})});var zg=p(le(),1);var Fl="data-wp-hash";function Bl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Vw(document)),e.__wpStyleRuntime}function Bw(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Fl}]`))if(n.getAttribute(Fl)===t)return!0;return!1}function Wg(e,t,n){if(!e.head)return;let o=Bl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bw(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Fl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Vw(e){let t=Bl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Wg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jw(e,t){let n=Bl();n.styles.set(e,t);for(let o of n.documents.keys())Wg(o,e,t)}typeof process>"u",jw("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');var Js={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"};var Gg=p(k(),1),Yg=(0,zg.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,Gg.jsx)(Ct.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ge(mn["box-sizing"],Js.positioner,n)})});var Zs=p(k(),1),Vl=(0,qg.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Zs.jsx)(Ct.Popup,{ref:s,className:ge(Js.popup,r),...i,children:o}),l=Io(n,(0,Zs.jsx)(Yg,{}),a);return Io(t,(0,Zs.jsx)(Ug,{}),l)});var Kg=p(le(),1),Xg=p(k(),1),jl=(0,Kg.forwardRef)(function(t,n){return(0,Xg.jsx)(Ct.Trigger,{ref:n,...t})});var Hl=p(k(),1);function $l(e){return(0,Hl.jsx)(Xs,{children:(0,Hl.jsx)(Ct.Root,{...e})})}var Zg=p(le(),1),Qg=p(on(),1);var Ul="data-wp-hash";function Wl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uw(document)),e.__wpStyleRuntime}function $w(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Ul}]`))if(n.getAttribute(Ul)===t)return!0;return!1}function Jg(e,t,n){if(!e.head)return;let o=Wl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($w(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Ul,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Uw(e){let t=Wl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Jg(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ww(e,t){let n=Wl();n.styles.set(e,t);for(let o of n.documents.keys())Jg(o,e,t)}typeof process>"u",Ww("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');var qn={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"};var Kn=p(k(),1),Dr=(0,Zg.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...l},c){let d=r||/^_blank$/i.test(i??"");return _n({render:s,defaultTagName:"a",ref:c,props:tt(l,{className:ge(Dn.a,mn["box-sizing"],Ls["outset-ring--focus-except-active"],n!=="unstyled"&&qn.link,n!=="unstyled"&&d&&qn["link-with-icon"],n!=="unstyled"&&qn[`is-${o}`],n==="unstyled"&&qn["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Kn.jsxs)(Kn.Fragment,{children:[d&&n!=="unstyled"?(0,Kn.jsx)("span",{className:qn["link-contents"],children:t}):t,d&&(0,Kn.jsx)("span",{className:qn["link-icon"],role:"img","aria-label":(0,Qg.__)("(opens in a new tab)")})]})})})});var lh=p(le(),1);var zw=["input:not([inert]):not([inert] *)","select:not([inert]):not([inert] *)","textarea:not([inert]):not([inert] *)","a[href]:not([inert]):not([inert] *)","area[href]:not([inert]):not([inert] *)","button:not([inert]):not([inert] *)","[tabindex]:not(slot):not([inert]):not([inert] *)","audio[controls]:not([inert]):not([inert] *)","video[controls]:not([inert]):not([inert] *)",'[contenteditable=""]:not([inert]):not([inert] *)','[contenteditable="true" i]:not([inert]):not([inert] *)','[contenteditable="plaintext-only" i]:not([inert]):not([inert] *)',"details>summary:first-of-type:not([inert]):not([inert] *)","details:not([inert]):not([inert] *)"],zl=zw.join(","),nh=typeof Element>"u",Mr=nh?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,oh=!nh&&Element.prototype.getRootNode?function(e){return e==null||e.getRootNode==null?void 0:e.getRootNode()}:function(e){return e?.ownerDocument},Qs=function(t,n){n===void 0&&(n=!0);var o=!!(t!=null&&t.hasAttribute!=null&&t.hasAttribute("inert")),r=o||n&&t&&(typeof t.closest=="function"?t.closest("[inert]"):Qs(t.parentNode));return r};var Gw=function(t){var n,o=t==null||t.getAttribute==null||(n=t.getAttribute("contenteditable"))==null?void 0:n.toLowerCase();return o===""||o==="true"||o==="plaintext-only"},Yw=function(t,n,o){if(Qs(t))return[];var r=Array.prototype.slice.apply(t.querySelectorAll(zl));return n&&Mr.call(t,zl)&&r.unshift(t),r=r.filter(o),r},Gl=function(t,n,o){for(var r=[],i=Array.from(t);i.length;){var s=i.shift();if(!Qs(s,!1))if(s.tagName==="SLOT"){var a=s.assignedElements(),l=a.length?a:s.children,c=Gl(l,!0,o);o.flatten?r.push.apply(r,c):r.push({scopeParent:s,candidates:c})}else{var d=Mr.call(s,zl);d&&o.filter(s)&&(n||!t.includes(s))&&r.push(s);var u=s.shadowRoot||typeof o.getShadowRoot=="function"&&o.getShadowRoot(s),g=!Qs(u,!1)&&(!o.shadowRootFilter||o.shadowRootFilter(s));if(u&&g){var m=Gl(u===!0?s.children:u.children,!0,o);o.flatten?r.push.apply(r,m):r.push({scopeParent:s,candidates:m})}else i.unshift.apply(i,s.children)}}return r},rh=function(t){return!isNaN(parseInt(t.getAttribute("tabindex"),10))},ih=function(t){if(!t)throw new Error("No node provided");return t.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(t.tagName)||Gw(t))&&!rh(t)?0:t.tabIndex},qw=function(t,n){var o=ih(t);return o<0&&n&&!rh(t)?0:o},Kw=function(t,n){return t.tabIndex===n.tabIndex?t.documentOrder-n.documentOrder:t.tabIndex-n.tabIndex},sh=function(t){return t.tagName==="INPUT"},Xw=function(t){return sh(t)&&t.type==="hidden"},Jw=function(t){var n=t.tagName==="DETAILS"&&Array.prototype.slice.apply(t.children).some(function(o){return o.tagName==="SUMMARY"});return n},Zw=function(t,n){for(var o=0;o<t.length;o++)if(t[o].checked&&t[o].form===n)return t[o]},Qw=function(t){if(!t.name)return!0;var n=t.form||oh(t),o=function(a){return n.querySelectorAll('input[type="radio"][name="'+a+'"]')},r;if(typeof window<"u"&&typeof window.CSS<"u"&&typeof window.CSS.escape=="function")r=o(window.CSS.escape(t.name));else try{r=o(t.name)}catch(s){return console.error("Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s",s.message),!1}var i=Zw(r,t.form);return!i||i===t},eR=function(t){return sh(t)&&t.type==="radio"},tR=function(t){return eR(t)&&!Qw(t)},eh=function(t){var n=t.getBoundingClientRect(),o=n.width,r=n.height;return o===0&&r===0},nR=function(t,n){var o=n.displayCheck,r=n.getShadowRoot;if(o==="full-native"&&"checkVisibility"in t){var i=t.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});return!i}var s=getComputedStyle(t),a=s.visibility;if(a==="hidden"||a==="collapse")return!0;var l=Mr.call(t,"details>summary:first-of-type"),c=l?t.parentElement:t;if(Mr.call(c,"details:not([open]) *"))return!0;if(!o||o==="full"||o==="full-native"||o==="legacy-full"){if(typeof r=="function"){for(var d=t;t;){var u=t.parentElement,g=oh(t);if(u&&!u.shadowRoot&&r(u)===!0)return eh(t);t.assignedSlot?t=t.assignedSlot:!u&&g!==t.ownerDocument?t=g.host:t=u}t=d}if(t.isConnected)return!t.getClientRects().length;if(o!=="legacy-full")return!0}else if(o==="non-zero-area")return eh(t);return!1},oR=function(t){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(t.tagName))for(var n=t.parentElement;n;){if(n.tagName==="FIELDSET"&&n.disabled){for(var o=0;o<n.children.length;o++){var r=n.children.item(o);if(r.tagName==="LEGEND")return Mr.call(n,"fieldset[disabled] *")?!0:!r.contains(t)}return!0}n=n.parentElement}return!1},rR=function(t,n){return!(n.disabled||Xw(n)||nR(n,t)||Jw(n)||oR(n))},th=function(t,n){return!(tR(n)||ih(n)<0||!rR(t,n))},iR=function(t){var n=parseInt(t.getAttribute("tabindex"),10);return!!(isNaN(n)||n>=0)},ah=function(t){var n=[],o=[];return t.forEach(function(r,i){var s=!!r.scopeParent,a=s?r.scopeParent:r,l=qw(a,s),c=s?ah(r.candidates):a;l===0?s?n.push.apply(n,c):n.push(a):o.push({documentOrder:i,tabIndex:l,item:r,isScope:s,content:c})}),o.sort(Kw).reduce(function(r,i){return i.isScope?r.push.apply(r,i.content):r.push(i.content),r},[]).concat(n)},ch=function(t,n){n=n||{};var o;return n.getShadowRoot?o=Gl([t],n.includeContainer,{filter:th.bind(null,n),flatten:!1,getShadowRoot:n.getShadowRoot,shadowRootFilter:iR}):o=Yw(t,n.includeContainer,th.bind(null,n)),ah(o)};var sR=()=>({getShadowRoot:!0,displayCheck:typeof ResizeObserver=="function"&&ResizeObserver.toString().includes("[native code]")?"full":"none"});function uh({initialFocus:e,deprioritizedAttributes:t}){let n=(0,lh.useRef)(null),o=e;return(e===void 0||e===!0)&&(o=r=>{if(r==="touch")return n.current??!0;let i=n.current;if(!i)return!0;let s=ch(i,sR());for(let a of s)if(a instanceof HTMLElement&&!t.some(l=>a.hasAttribute(l)))return a;return!0}),{resolvedInitialFocus:o,popupRef:n}}var fh=p(le(),1);var Yl="data-wp-hash";function ql(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cR(document)),e.__wpStyleRuntime}function aR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Yl}]`))if(n.getAttribute(Yl)===t)return!0;return!1}function dh(e,t,n){if(!e.head)return;let o=ql(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(aR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Yl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cR(e){let t=ql();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)dh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function lR(e,t){let n=ql();n.styles.set(e,t);for(let o of n.documents.keys())dh(o,e,t)}typeof process>"u",lR("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");var ph={stack:"_8e8e79c1a2eec43b__stack"};var uR={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Kl=(0,fh.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},l){let c={gap:n&&uR[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return _n({render:s,ref:l,props:tt(a,{style:c,className:ph.stack})})});var gh=p(le(),1);var Xl="data-wp-hash";function Jl(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pR(document)),e.__wpStyleRuntime}function dR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Xl}]`))if(n.getAttribute(Xl)===t)return!0;return!1}function mh(e,t,n){if(!e.head)return;let o=Jl(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(dR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Xl,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function pR(e){let t=Jl();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)mh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function fR(e,t){let n=Jl();n.styles.set(e,t);for(let o of n.documents.keys())mh(o,e,t)}typeof process>"u",fR("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");var Zl={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"};var Et=p(k(),1),Lr=(0,gh.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:l,positioner:c,"aria-describedby":d,"aria-keyshortcuts":u,...g},m){let f=ge(Zl["icon-button"],n),{descriptionId:v,targetProps:h}=Og({"aria-describedby":d,"aria-keyshortcuts":u,shortcut:l});return(0,Et.jsxs)($l,{children:[(0,Et.jsxs)(jl,{ref:m,...h,disabled:r&&!i,render:(0,Et.jsx)(kn,{...g,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:f,children:[(0,Et.jsx)(qt,{icon:s,size:24,className:Zl.icon}),l&&v&&(0,Et.jsx)(Ng,{descriptionId:v,shortcut:l})]}),(0,Et.jsxs)(Vl,{positioner:c,children:[t,l&&(0,Et.jsxs)(Et.Fragment,{children:[" ",(0,Et.jsx)(Ag,{shortcut:l})]})]})]})});var Pt=p(le(),1);var hh=p(Ms(),1),Xn=p(le(),1);function bh(e){let t=(0,hh.useEvent)(e),n=(0,Xn.useRef)(null),o=(0,Xn.useRef)(!1),r=(0,Xn.useCallback)(()=>{o.current||(n.current&&clearTimeout(n.current),n.current=setTimeout(()=>{t(),n.current=null},0))},[t]);return(0,Xn.useEffect)(()=>(o.current=!1,()=>{o.current=!0,n.current&&clearTimeout(n.current)}),[]),r}var Fr=p(k(),1),Ql=!1;function yh(e){let t=e.toLowerCase(),n=Ql?(0,Pt.createContext)(null):null;function o(){return(0,Pt.useContext)(n)}function r(){return null}let i=Ql?o:r;function s({children:l}){let c=(0,Pt.useRef)(null),d=bh(()=>{let m=c.current;if(!m)throw new Error(`${e}: Missing <${e}.Title>. For accessibility, every ${t} requires a title. If needed, the title can be visually hidden but must not be omitted.`);if(!m.textContent?.trim())throw new Error(`${e}: <${e}.Title> cannot be empty. Provide meaningful text content for the ${t} title.`)}),u=(0,Pt.useCallback)(m=>(c.current=m,d(),()=>{c.current=null,d()}),[d]),g=(0,Pt.useMemo)(()=>({registerTitle:u}),[u]);return(0,Pt.useEffect)(()=>{d()},[d]),(0,Fr.jsx)(n.Provider,{value:g,children:l})}function a({children:l}){return(0,Fr.jsx)(Fr.Fragment,{children:l})}return{ValidationProvider:Ql?s:a,useValidationContext:i}}var wh=p(le(),1);var eu="data-wp-hash";function tu(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gR(document)),e.__wpStyleRuntime}function mR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eu}]`))if(n.getAttribute(eu)===t)return!0;return!1}function vh(e,t,n){if(!e.head)return;let o=tu(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(mR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eu,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function gR(e){let t=tu();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vh(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function hR(e,t){let n=tu();n.styles.set(e,t);for(let o of n.documents.keys())vh(o,e,t)}typeof process>"u",hR("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");var xh={"button-link":"_536f317cc24e88ad__button-link"};var Rh=p(k(),1),Sh=(0,wh.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,Rh.jsx)(Dr,{ref:a,variant:"unstyled",className:ge(xh["button-link"],n!=="unstyled"&&lt.button,lt[`is-${t}`],lt[`is-${n}`],lt[`is-${o}`],r),...s,children:i})});var Ch=p(le(),1);var Eh=p(k(),1),nu=(0,Ch.forwardRef)(function(t,n){return(0,Eh.jsx)(kr,{ref:n,...t})});nu.displayName="ButtonLink.Icon";var Ph=Object.assign(Sh,{Icon:nu});var On={};it(On,{Arrow:()=>kh,Close:()=>Ah,Description:()=>Dh,Popup:()=>Wh,Portal:()=>ea,Positioner:()=>ta,Root:()=>zh,Title:()=>Yh,Trigger:()=>Xh});var _h=p(le(),1);var ou="data-wp-hash";function ru(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yR(document)),e.__wpStyleRuntime}function bR(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ou}]`))if(n.getAttribute(ou)===t)return!0;return!1}function Th(e,t,n){if(!e.head)return;let o=ru(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(bR(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ou,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yR(e){let t=ru();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Th(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vR(e,t){let n=ru();n.styles.set(e,t);for(let o of n.documents.keys())Th(o,e,t)}typeof process>"u",vR("950e758cb9",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e4155d16f29928dc__positioner{z-index:var(--wp-ui-popover-z-index,initial)}._7f0b28be41ea9dd1__popup{outline:0}.b8a710bfb82d4754__surface{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-md,24px);padding:var(--wpds-dimension-padding-lg,16px)}._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface{border-color:transparent}@media (forced-colors:active){._9f7b25a5b16665d7__backdrop~* .b8a710bfb82d4754__surface,.b8a710bfb82d4754__surface{border-color:CanvasText}}._6fb568f408c7abc7__arrow{display:flex}._6fb568f408c7abc7__arrow[data-side=top]{bottom:-8px;rotate:180deg}._6fb568f408c7abc7__arrow[data-side=bottom]{rotate:0deg;top:-8px}._6fb568f408c7abc7__arrow[data-side=left]{inset-inline-end:-13px;rotate:90deg}._6fb568f408c7abc7__arrow[data-side=right]{inset-inline-start:-13px;rotate:-90deg}.d747e3a0a44a8431__arrow-fill{fill:var(--wpds-color-background-surface-neutral-strong,#fff)}.b4cee12aa2aa5054__arrow-stroke{fill:var(--wpds-color-stroke-surface-neutral,#dbdbdb)}.f2df5ec0a907d0c1__title{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);color:var(--wpds-color-foreground-content-neutral,#1e1e1e)}._9f7b25a5b16665d7__backdrop{background-color:rgba(0,0,0,.15);inset:0;opacity:1;position:fixed;z-index:var(--wp-ui-popover-z-index,initial)}._9f7b25a5b16665d7__backdrop[data-ending-style],._9f7b25a5b16665d7__backdrop[data-starting-style]{opacity:0}@media not (prefers-reduced-motion){._9f7b25a5b16665d7__backdrop{transition:opacity var(--wpds-motion-duration-sm,.1s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}}}');var Tt={positioner:"e4155d16f29928dc__positioner",popup:"_7f0b28be41ea9dd1__popup _069972d5e326bada__dropdown-motion",surface:"b8a710bfb82d4754__surface",backdrop:"_9f7b25a5b16665d7__backdrop",arrow:"_6fb568f408c7abc7__arrow","arrow-fill":"d747e3a0a44a8431__arrow-fill","arrow-stroke":"b4cee12aa2aa5054__arrow-stroke",title:"f2df5ec0a907d0c1__title"};var Jn=p(k(),1);function xR(e){return(0,Jn.jsxs)("svg",{width:"20",height:"10",viewBox:"0 0 20 10",fill:"none",...e,children:[(0,Jn.jsx)("path",{d:"M20 10H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20z",className:Tt["arrow-fill"]}),(0,Jn.jsx)("path",{d:"M10 3.097 4.81 7.486A5 5 0 0 1 1.465 8.77H0V8h1.465a4 4 0 0 0 2.676-1.027l5.19-4.388c.378-.341.96-.341 1.338 0l5.19 4.388A4 4 0 0 0 18.535 8H20v.77h-1.465a5 5 0 0 1-3.345-1.284z",className:Tt["arrow-stroke"]})]})}var kh=(0,_h.forwardRef)(function({children:t,className:n,...o},r){return(0,Jn.jsx)(Ie.Arrow,{ref:r,className:ge(Tt.arrow,n),...o,children:t??(0,Jn.jsx)(xR,{})})});var Oh=p(le(),1),Nh=p(k(),1),Ah=(0,Oh.forwardRef)(function(t,n){return(0,Nh.jsx)(Ie.Close,{ref:n,"data-wp-ui-popover-close":"",...t})});var Ih=p(le(),1);var iu=p(k(),1),Dh=(0,Ih.forwardRef)(function({children:t,...n},o){return(0,iu.jsx)(Ir,{ref:o,variant:"body-md",render:(0,iu.jsx)(Ie.Description,{...n}),children:t})});var $h=p(le(),1),Uh=p(Ms(),1);var Mh=yh("Popover"),Lh=Mh.useValidationContext,Fh=Mh.ValidationProvider;var Bh=p(le(),1);var Vh=p(k(),1),ea=(0,Bh.forwardRef)(function({container:t,...n},o){return(0,Vh.jsx)(Ie.Portal,{container:t===void 0?Ks():t,...n,ref:o})});var jh=p(le(),1);var Hh=p(k(),1),ta=(0,jh.forwardRef)(function({align:t="center",arrowPadding:n=8,className:o,side:r="bottom",sideOffset:i=8,...s},a){return(0,Hh.jsx)(Ie.Positioner,{ref:a,align:t,arrowPadding:n,side:r,sideOffset:i,...s,className:ge(mn["box-sizing"],Tt.positioner,o)})});var Ft=p(k(),1),wR="data-wp-ui-popover-close",Wh=(0,$h.forwardRef)(function({backdrop:t=!1,children:n,className:o,portal:r,positioner:i,finalFocus:s,initialFocus:a,variant:l="default",...c},d){let{resolvedInitialFocus:u,popupRef:g}=uh({initialFocus:a,deprioritizedAttributes:[wR]}),m=(0,Uh.useMergeRefs)([d,g]),f=l!=="unstyled",v=(0,Ft.jsx)(Fh,{children:n}),h=f?(0,Ft.jsx)("div",{className:Tt.surface,children:v}):v,b=t?(0,Ft.jsx)(Ie.Backdrop,{className:Tt.backdrop}):null,y=(0,Ft.jsx)(Ie.Popup,{ref:m,initialFocus:u,finalFocus:s,className:ge(f&&Tt.popup,o),...c,children:h}),w=Io(i,(0,Ft.jsx)(ta,{}),y);return Io(r,(0,Ft.jsx)(ea,{}),(0,Ft.jsxs)(Ft.Fragment,{children:[b,w]}))});var su=p(k(),1);function zh(e){let t=jg(e);return(0,su.jsx)(Xs,{children:(0,su.jsx)(Ie.Root,{...e,...t})})}var Gh=p(Ms(),1),Mo=p(le(),1);var au=p(k(),1),Yh=(0,Mo.forwardRef)(function({children:t,...n},o){let r=Lh(),i=(0,Mo.useRef)(null),s=(0,Gh.useMergeRefs)([i,o]);return(0,Mo.useEffect)(()=>{if(r)return r.registerTitle(i.current)},[r]),(0,au.jsx)(Ir,{ref:s,variant:"heading-xl",render:(0,au.jsx)(Ie.Title,{...n}),className:Tt.title,children:t})});var qh=p(le(),1),Kh=p(k(),1),Xh=(0,qh.forwardRef)(function(t,n){return(0,Kh.jsx)(Ie.Trigger,{ref:n,...t})});var Lo=p(E(),1);var Jh=p(k(),1);var RR=p(E(),1);function na(e){return e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey}var NF=(0,Lo.createContext)(null);var SR={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}};function Bt(e,t="default",n){return{...SR[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var lu=p(k(),1);var an=p(E(),1);var Qh=p(k(),1);var eb=p(E(),1);var MF=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"});var zF=(0,an.createContext)(null);var nb=p(k(),1);var Vr=p(E(),1);var uu=p(k(),1);var jr=p(E(),1);var du=p(k(),1);var Hr=p(E(),1);var x8=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"});var fu=p(k(),1);var ia=p(E(),1);var pu=p(k(),1);var LR=p(E(),1);var fe=p(k(),1);var FR={content:"Content",recent:"Recently Edited",design:"Design",manage:"Manage",collections:"Collections"},BR={content:Cl,recent:wl,design:fl,manage:Pl,collections:vl};function rb(e,{href:t,onNavigate:n}){return{href:t(e),onClick(o){!n||o.defaultPrevented||!na(o)||(o.preventDefault(),n(e))}}}function ib({item:e,...t}){return(0,fe.jsx)("li",{children:(0,fe.jsxs)(Dr,{variant:"unstyled",className:"sp-home-link",...rb(e.path,t),children:[(0,fe.jsx)("span",{children:e.label}),(0,fe.jsx)(qt,{icon:gl,size:20,"aria-hidden":!0})]})})}function VR({section:e,title:t,children:n,nested:o}){let r=o?"h3":"h2",i=BR[e];return(0,fe.jsxs)("section",{className:"sp-home-section","aria-label":t,children:[(0,fe.jsxs)(r,{children:[i&&(0,fe.jsx)(qt,{icon:i,size:22,"aria-hidden":!0}),t]}),(0,fe.jsx)("ul",{children:n})]})}function jR({label:e="There are no tools available for your account."}){return(0,fe.jsx)("p",{children:e})}function HR({actions:e,label:t,...n}){let o=e[0];return o?e.length===1?(0,fe.jsxs)(Ph,{...Bt("primary","default","sp-home-new"),...rb(o.path,n),children:[(0,fe.jsx)(qt,{icon:Ws,size:20,"aria-hidden":!0}),o.label]}):(0,fe.jsxs)(On.Root,{children:[(0,fe.jsxs)(On.Trigger,{render:(0,fe.jsx)(kn,{...Bt("primary","default","sp-home-new")}),children:[(0,fe.jsx)(qt,{icon:Ws,size:20,"aria-hidden":!0}),t]}),(0,fe.jsxs)(On.Popup,{className:"sp-ui-root sp-home-actions",positioner:(0,fe.jsx)(On.Positioner,{align:"end"}),children:[(0,fe.jsx)(On.Title,{className:"sp-ui-sr-only",children:t}),(0,fe.jsx)("ul",{children:e.map(r=>(0,fe.jsx)(ib,{item:r,...n},r.path))})]})]}):null}function $R({className:e,children:t,nested:n,title:o="SpacePress",actionSlot:r}){let i=n?"h2":"h1";return(0,fe.jsxs)("div",{className:["sp-ui-root","sp-home",e].filter(Boolean).join(" "),children:[(0,fe.jsxs)(Kl,{direction:"row",justify:"space-between",align:"center",className:"sp-home-header",children:[(0,fe.jsx)(i,{children:o}),r]}),(0,fe.jsx)("nav",{className:"sp-home-sections","aria-label":o,children:t})]})}function sb({items:e,...t}){return(0,fe.jsxs)($R,{...t,actionSlot:(0,fe.jsx)(HR,{actions:t.actions??[],label:t.labels?.create??"Create",href:t.href,onNavigate:t.onNavigate}),children:[Object.entries(FR).map(([n,o])=>{let r=e.filter(s=>s.section===n),i=r[0];return i?(0,fe.jsx)(VR,{section:n,title:t.labels?.[i.section]??o,nested:t.nested,children:r.map(s=>(0,fe.jsx)(ib,{item:s,href:t.href,onNavigate:t.onNavigate},s.path))},n):null}),!e.length&&(0,fe.jsx)(jR,{label:t.labels?.empty})]})}var ab=p(k(),1);if(!document.head.querySelector("style[data-wp-hash='d5f83fd820']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d5f83fd820"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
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
`)),document.head.appendChild(e)}var Bb=p(lb()),wu=p(mu()),An=p(le()),Gr=p(on());import{useNavigate as YR}from"@wordpress/route";import{Page as xu,useRouter as qR}from"@spacepress-admin/admin-toolkit";import{store as KR}from"@spacepress-admin/boot";import{unlock as UR}from"@spacepress-admin/admin-toolkit";var fb=p(pb());var mb=p(on()),Nn=p(k()),{Menu:$r}=UR(fb.privateApis);function sa({items:e=[]}){return(0,Nn.jsxs)($r,{onOpenChange:()=>{},children:[(0,Nn.jsx)($r.TriggerButton,{render:(0,Nn.jsx)(Lr,{icon:xl,variant:"minimal",size:"compact",label:(0,mb.__)("More actions","spacepress-admin")})}),(0,Nn.jsx)($r.Popover,{children:e.map((t,n)=>(0,Nn.jsx)($r.Item,{disabled:t.disabled,onClick:t.onClick,children:(0,Nn.jsx)($r.ItemLabel,{children:t.label})},`${t.label}-${n}`))})]})}var cn={};it(cn,{Action:()=>Nb,CloseIcon:()=>kb,Footer:()=>Ib,Header:()=>Sb,Heading:()=>Eb,Popup:()=>wb,Root:()=>bb,Trigger:()=>vb});var hb=p(E(),1);var gb=p(E(),1),Fo=(0,gb.createContext)({});var gu=p(k(),1);function bb({title:e,...t}){let n=(0,hb.useMemo)(()=>({title:e}),[e]);return(0,gu.jsx)(Ze.Root,{...t,children:(0,gu.jsx)(Fo.Provider,{value:n,children:t.children})})}var yb=p(E(),1);var xb=p(k(),1),vb=(0,yb.forwardRef)(function(t,n){return(0,xb.jsx)(Ze.Trigger,{ref:n,...t})});var aa=p(E(),1);if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var Xt={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"};var Ur=p(k(),1),wb=(0,aa.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,aa.useContext)(Fo);return(0,Ur.jsxs)(Ze.Portal,{children:[(0,Ur.jsx)(Ze.Backdrop,{className:Xt.backdrop}),(0,Ur.jsx)(Ze.Popup,{ref:i,className:ge(Xt.popup,t,n&&Xt[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})});var Rb=p(E(),1);var Cb=p(k(),1),Sb=(0,Rb.forwardRef)(function({className:t,...n},o){return(0,Cb.jsx)("div",{ref:o,className:ge(Xt.header,t),...n})});var ca=p(E(),1);var Pb=p(k(),1),Eb=(0,ca.forwardRef)(function(t,n){let{title:o}=(0,ca.useContext)(Fo);return(0,Pb.jsx)(Ze.Title,{ref:n,className:Xt.heading,...t,children:o})});var Tb=p(E(),1);var _b=p(on(),1);var hu=p(k(),1),kb=(0,Tb.forwardRef)(function(t,n){return(0,hu.jsx)(Ze.Close,{ref:n,render:(0,hu.jsx)(Lr,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:bl,label:(0,_b.__)("Close","wpds")})})});var Ob=p(E(),1);var bu=p(k(),1),Nb=(0,Ob.forwardRef)(function({render:t,...n},o){return(0,bu.jsx)(Ze.Close,{ref:o,render:(0,bu.jsx)(kn,{render:t}),...n})});var Ab=p(E(),1);var Db=p(k(),1),Ib=(0,Ab.forwardRef)(function({className:t,children:n,...o},r){return(0,Db.jsx)("div",{ref:r,className:ge(Xt.footer,t),...o,children:n})});var Wr=p(on()),Jt=p(k());function la({isOpen:e,onClose:t,onConfirm:n}){return(0,Jt.jsx)(cn.Root,{open:e,title:(0,Wr.__)("Restore default widgets?","spacepress-admin"),children:(0,Jt.jsxs)(cn.Popup,{children:[(0,Jt.jsx)(cn.Header,{children:(0,Jt.jsx)(cn.Heading,{})}),(0,Jt.jsx)("p",{children:(0,Wr.__)("All widgets will be reset to their default configuration. Any custom changes will be removed.","spacepress-admin")}),(0,Jt.jsxs)(cn.Footer,{children:[(0,Jt.jsx)(kn,{variant:"minimal",onClick:t,children:(0,Wr.__)("Cancel","spacepress-admin")}),(0,Jt.jsx)(cn.Action,{onClick:n,children:(0,Wr.__)("Restore defaults","spacepress-admin")})]})]})})}var zr=p(mu()),yu=p(le()),vu=p(Lb());import{store as WR}from"@spacepress-admin/boot";function zR(e="spDashboardLayout",t){let n=(0,zr.useSelect)(c=>c(vu.store).get("core/admin",e),[e]),{set:o}=(0,zr.useDispatch)(vu.store),r=(0,yu.useCallback)(c=>{o("core/admin",e,c)},[o,e]),i=(0,zr.useSelect)(c=>c(WR).getDashboardDefaultLayout(),[]),s=t??i,a=n??s,l=(0,yu.useCallback)(()=>{o("core/admin",e,s)},[o,e,s]);return[a,r,l]}var ua=zR;var Ue=p(k());function Fb({nested:e=!1}){let t=YR(),n=qR(),{homeItems:o,homeActions:r,homeLabels:i,homeTitle:s}=window.spAdmin;return o?(0,Ue.jsx)(sb,{title:s,nested:e,items:o,actions:r,labels:i,href:a=>n.history.createHref(n.buildLocation({to:a}).href),onNavigate:a=>void t({to:a})}):null}function Ru(){let[e,t,n]=ua(),{widgetTypes:o,dashboardContext:r}=GR(),i=(0,An.useMemo)(()=>r?.dashboards?.find(b=>b.home),[r]),[s,a]=(0,An.useState)(!1),[l,c]=(0,An.useState)(0),d=(0,An.useCallback)(()=>{n(),c(b=>b+1),a(!1)},[n]),u=(0,wu.useSelect)(b=>b(KR).getDashboardNotices(),[]),g=(0,An.useMemo)(()=>[...new Set(u.flatMap(b=>(b.dataDependencies??[]).map(y=>JSON.stringify(y))))],[u]),m=JSON.stringify(g);(0,wu.useSelect)(b=>g.map(y=>{let{kind:w,name:x,id:R}=JSON.parse(y);return b(Bb.store).getEntityRecord(w,x,R)}),[m]);let f=i?.title||(r?.embed?(0,Gr.__)("Widgets","spacepress-admin"):(0,Gr.__)("Home","spacepress-admin"));if(!o.length)return r?.embed?(0,Ue.jsx)(xu,{title:f,children:(0,Ue.jsx)("p",{children:(0,Gr.__)("No widgets available.","spacepress-admin")})}):(0,Ue.jsx)(xu,{children:(0,Ue.jsx)(Fb,{})});let v=u.filter(b=>!b.shouldShow||b.shouldShow()).sort((b,y)=>(y.priority||0)-(b.priority||0)).map(b=>({id:b.id,status:b.status,message:b.message,actions:b.actions?.map(y=>({id:y.id,label:y.label}))}));return(0,Ue.jsx)(da,{layout:e,onChange:t,widgetTypes:o,notices:v,onNoticeAction:(b,y)=>{let w=u.find(R=>R.id===b);if(!w)return;let x=w.actions?.find(R=>R.id===y);x?.onClick&&x.onClick()},children:(0,Ue.jsxs)(xu,{title:f,subTitle:i?.description||void 0,actions:(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsx)(da.Actions,{}),(0,Ue.jsx)(sa,{items:[{label:(0,Gr.__)("Restore default widgets","spacepress-admin"),onClick:()=>a(!0)}]})]}),hasBorder:!0,children:[(0,Ue.jsx)(da.Notices,{}),!r?.embed&&(0,Ue.jsx)(Fb,{nested:!0}),(0,Ue.jsx)(da.Widgets,{}),(0,Ue.jsx)(la,{isOpen:s,onClose:()=>a(!1),onConfirm:d})]})},l)}var LB=Ru,FB=void 0,BB="/";export{FB as inspector,BB as path,LB as stage};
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
