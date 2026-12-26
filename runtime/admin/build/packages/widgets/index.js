import '__i18n__';
var Fe=Object.create;var Ht=Object.defineProperty;var $e=Object.getOwnPropertyDescriptor;var Ke=Object.getOwnPropertyNames;var ze=Object.getPrototypeOf,qe=Object.prototype.hasOwnProperty;var W=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var Ge=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Ke(e))!qe.call(t,n)&&n!==r&&Ht(t,n,{get:()=>e[n],enumerable:!(o=$e(e,n))||o.enumerable});return t};var p=(t,e,r)=>(r=t!=null?Fe(ze(t)):{},Ge(e||!t||!t.__esModule?Ht(r,"default",{value:t,enumerable:!0}):r,t));var v=W((Vr,Ot)=>{"use strict";Ot.exports=window.React});var pt=W((Hr,jt)=>{"use strict";jt.exports=window.wp.data});var x=W((Oo,he)=>{"use strict";he.exports=window.ReactJSXRuntime});var T=W((Ko,_e)=>{"use strict";_e.exports=window.wp.primitives});var Wt=W((bn,xe)=>{"use strict";xe.exports=window.wp.components});var Pe=W((kn,Ee)=>{"use strict";Ee.exports=window.wp.apiFetch});var Ve=p(v(),1),He=p(pt(),1);import{useWidgetTypes as Br}from"@spacepress-admin/dashboard";import{store as Mr}from"@spacepress-admin/boot";var ue=p(v(),1);var B=p(v(),1);function Ye(){return typeof window<"u"}function z(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function ct(t){return Ye()?t instanceof HTMLElement||t instanceof z(t).HTMLElement:!1}var Ze=p(v(),1),ft={...Ze};var Ft=p(v(),1),Ut={};function V(t,e){let r=Ft.useRef(Ut);return r.current===Ut&&(r.current=t(e)),r}var dt=ft.useInsertionEffect,Je=dt&&dt!==ft.useLayoutEffect?dt:t=>t();function $t(t){let e=V(Xe).current;return e.next=t,Je(e.effect),e.trampoline}function Xe(){let t={next:void 0,callback:Qe,trampoline:(...e)=>t.callback?.(...e),effect:()=>{t.callback=t.next}};return t}function Qe(){}var Kt=p(v(),1),tr=()=>{},zt=typeof document<"u"?Kt.useLayoutEffect:tr;function H(t,e){if(t&&!e)return t;if(!t&&e)return e;if(t||e)return{...t,...e}}var qt={};function j(t,e,r,o,n){if(!r&&!o&&!n&&!t)return q(e);let i=q(t);return e&&(i=O(i,e)),r&&(i=O(i,r)),o&&(i=O(i,o)),n&&(i=O(i,n)),i}function Gt(t){if(t.length===0)return qt;if(t.length===1)return q(t[0]);let e=q(t[0]);for(let r=1;r<t.length;r+=1)e=O(e,t[r]);return e}function q(t){return Zt(t)?{...t(qt)}:er(t)}function O(t,e){return Zt(e)?e(t):rr(t,e)}function er(t){let e={...t};for(let r in e){let o=e[r];Yt(r,o)&&(e[r]=Jt(o))}return e}function rr(t,e){if(!e)return t;for(let r in e){let o=e[r];switch(r){case"style":{t[r]=H(t.style,o);break}case"className":{t[r]=ut(t.className,o);break}default:Yt(r,o)?t[r]=or(t[r],o):t[r]=o}}return t}function Yt(t,e){let r=t.charCodeAt(0),o=t.charCodeAt(1),n=t.charCodeAt(2);return r===111&&o===110&&n>=65&&n<=90&&(typeof e=="function"||typeof e>"u")}function Zt(t){return typeof t=="function"}function or(t,e){return e?t?(...r)=>{let o=r[0];if(Xt(o)){let i=o;U(i);let a=e(...r);return i.baseUIHandlerPrevented||t?.(...r),a}let n=e(...r);return t?.(...r),n}:Jt(e):t}function Jt(t){return t&&((...e)=>{let r=e[0];return Xt(r)&&U(r),t(...e)})}function U(t){return t.preventBaseUIHandler=()=>{t.baseUIHandlerPrevented=!0},t}function ut(t,e){return e?t?e+" "+t:e:t}function Xt(t){return t!=null&&typeof t=="object"&&"nativeEvent"in t}function nr(t,e){return function(o,...n){let i=new URL(t);return i.searchParams.set("code",o.toString()),n.forEach(a=>i.searchParams.append("args[]",a)),`${e} error #${o}; visit ${i} for the full message.`}}var ir=nr("https://base-ui.com/production-error","Base UI"),Qt=ir;var G=p(v(),1),ar=G.createContext(void 0);function te(t=!1){let e=G.useContext(ar);if(e===void 0&&!t)throw new Error(Qt(16));return e}var ee=p(v(),1);function re(t){let{focusableWhenDisabled:e,disabled:r,composite:o=!1,tabIndex:n=0,isNativeButton:i}=t,a=o&&e!==!1,w=o&&e===!1;return{props:ee.useMemo(()=>{let c={onKeyDown(b){r&&e&&b.key!=="Tab"&&b.preventDefault()}};return o||(c.tabIndex=n,!i&&r&&(c.tabIndex=e?n:-1)),(i&&(e||a)||!i&&r)&&(c["aria-disabled"]=r),i&&(!e||w)&&(c.disabled=r),c},[o,r,e,a,w,i,n])}}function Y(t,e,{detail:r=0,pointerType:o=""}={}){t.dispatchEvent(new(z(t)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:r,pointerType:o,shiftKey:e.shiftKey,ctrlKey:e.ctrlKey,altKey:e.altKey,metaKey:e.metaKey}))}function oe(t={}){let{disabled:e=!1,focusableWhenDisabled:r,tabIndex:o=0,native:n=!0,composite:i}=t,a=B.useRef(null),w=te(!0),l=i??w!==void 0,{props:c}=re({focusableWhenDisabled:r,disabled:e,composite:l,tabIndex:o,isNativeButton:n}),b=B.useCallback(()=>{let g=a.current;gt(g)&&l&&e&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[e,c.disabled,l]);zt(b,[b]);let y=B.useCallback((g={})=>{let{onClick:d,onMouseDown:h,onKeyUp:f,onKeyDown:N,onPointerDown:k,...K}=g;return j({onClick(m){if(e){m.preventDefault();return}d?.(m)},onMouseDown(m){e||h?.(m)},onKeyDown(m){if(e||(U(m),N?.(m),m.baseUIHandlerPrevented))return;let st=m.target===m.currentTarget,I=m.currentTarget,At=gt(I),It=!n&&sr(I),je=st&&(n?At:!It),Vt=m.key==="Enter",mt=m.key===" ",lt=I.getAttribute("role"),Ue=lt?.startsWith("menuitem")||lt==="option"||lt==="gridcell";if(st&&l&&mt){if(m.defaultPrevented&&Ue)return;m.preventDefault(),(!n||At)&&(m.preventBaseUIHandler(),Y(I,m));return}if(!je||n||!mt&&!Vt){st&&It&&mt&&m.preventDefault();return}m.defaultPrevented||(m.preventDefault(),Vt&&(m.preventBaseUIHandler(),Y(I,m)))},onKeyUp(m){if(!e){if(U(m),f?.(m),m.target===m.currentTarget&&n&&l&&gt(m.currentTarget)&&m.key===" "){m.preventDefault();return}m.baseUIHandlerPrevented||m.target===m.currentTarget&&!n&&!l&&!m.defaultPrevented&&m.key===" "&&(m.preventBaseUIHandler(),Y(m.currentTarget,m))}},onPointerDown(m){if(e){m.preventDefault();return}k?.(m)}},n?{type:"button"}:{role:"button"},c,K)},[e,c,l,n]),_=$t(g=>{a.current=g,b()});return{getButtonProps:y,buttonRef:_}}function gt(t){return ct(t)&&t.tagName==="BUTTON"}function sr(t){return ct(t)&&t.tagName==="A"&&!!t.href}var C=p(v(),1);function bt(t,e,r,o){let n=V(ie).current;return mr(n,t,e,r,o)&&ae(n,[t,e,r,o]),n.callback}function ne(t){let e=V(ie).current;return lr(e,t)&&ae(e,t),e.callback}function ie(){return{callback:null,cleanup:null,refs:[]}}function mr(t,e,r,o,n){return t.refs[0]!==e||t.refs[1]!==r||t.refs[2]!==o||t.refs[3]!==n}function lr(t,e){return t.refs.length!==e.length||t.refs.some((r,o)=>r!==e[o])}function ae(t,e){if(t.refs=e,e.every(r=>r==null)){t.callback=null;return}t.callback=r=>{if(t.cleanup&&(t.cleanup(),t.cleanup=null),r!=null){let o=Array(e.length).fill(null);for(let n=0;n<e.length;n+=1){let i=e[n];if(i!=null)switch(typeof i){case"function":{let a=i(r);typeof a=="function"&&(o[n]=a);break}case"object":{i.current=r;break}default:}}t.cleanup=()=>{for(let n=0;n<e.length;n+=1){let i=e[n];if(i!=null)switch(typeof i){case"function":{let a=o[n];typeof a=="function"?a():i(null);break}case"object":{i.current=null;break}default:}}}}}}var le=p(v(),1);var se=p(v(),1),pr=parseInt(se.version,10);function me(t){return pr>=t}function wt(t){if(!le.isValidElement(t))return null;let e=t,r=e.props;return(me(19)?r?.ref:e.ref)??null}var ho=Object.freeze([]),M=Object.freeze({});function pe(t,e){let r={};for(let o in t){let n=t[o];if(e?.hasOwnProperty(o)){let i=e[o](n);i!=null&&Object.assign(r,i);continue}n===!0?r[`data-${o.toLowerCase()}`]="":n&&(r[`data-${o.toLowerCase()}`]=n.toString())}return r}function ce(t,e){return typeof t=="function"?t(e):t}function fe(t,e){return typeof t=="function"?t(e):t}var ht=p(v(),1);function de(t,e,r={}){let o=e.render;r.enabled!==!1&&(o=ur(o));let n=cr(e,r,o);if(r.enabled===!1)return null;let i=r.state??M;return gr(t,o,n,i)}function cr(t,e,r){let{className:o,style:n}=t,{state:i=M,ref:a,props:w,stateAttributesMapping:l,enabled:c=!0}=e,b=c?ce(o,i):void 0,y=c?fe(n,i):void 0,_=c?pe(i,l):M,g=c&&w?fr(w):void 0,d=c?H(_,g)??{}:M;return typeof document<"u"&&(c?Array.isArray(a)?d.ref=ne([d.ref,wt(r),...a]):d.ref=bt(d.ref,wt(r),a):bt(null,null)),c?(b!==void 0&&(d.className=ut(d.className,b)),y!==void 0&&(d.style=H(d.style,y)),d):M}function fr(t){return Array.isArray(t)?Gt(t):j(void 0,t)}var dr=Symbol.for("react.lazy");function ur(t){if(t?.$$typeof!==dr)return t;let e=C.Children.toArray(t)[0];return C.isValidElement(e)?e:t}function gr(t,e,r,o){if(e){if(typeof e=="function")return e(r,o);let n=j(r,e.props);return n.ref=r.ref,C.cloneElement(e,n)}return br(t,r)}function br(t,e){return t==="button"?(0,ht.createElement)("button",{type:"button",...e,key:e.key}):t==="img"?(0,ht.createElement)("img",{alt:"",...e,key:e.key}):C.createElement(t,e)}var yt=ue.forwardRef(function(e,r){let{render:o,className:n,disabled:i=!1,focusableWhenDisabled:a=!1,nativeButton:w=!0,style:l,...c}=e,{getButtonProps:b,buttonRef:y}=oe({disabled:i,focusableWhenDisabled:a,native:w});return de("button",e,{state:{disabled:i},ref:[r,y],props:[c,b]})});function ge(t){var e,r,o="";if(typeof t=="string"||typeof t=="number")o+=t;else if(typeof t=="object")if(Array.isArray(t)){var n=t.length;for(e=0;e<n;e++)t[e]&&(r=ge(t[e]))&&(o&&(o+=" "),o+=r)}else for(r in t)t[r]&&(o&&(o+=" "),o+=r);return o}function wr(){for(var t,e,r=0,o="",n=arguments.length;r<n;r++)(t=arguments[r])&&(e=ge(t))&&(o&&(o+=" "),o+=e);return o}var be=wr;var ye=p(v(),1);if(!document.head.querySelector("style[data-wp-hash='3e28689c5a']")){let t=document.createElement("style");t.setAttribute("data-wp-hash","3e28689c5a"),t.appendChild(document.createTextNode(`@layer wp-ui-components {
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
`)),document.head.appendChild(t)}var we={action:"co_nkW-action"};var ve=p(x(),1),D=we.action,vt=(0,ye.forwardRef)(function({variant:e="default",size:r="default",className:o,type:n="button",...i},a){return(0,ve.jsx)(yt,{...i,ref:a,type:n,className:be(D,o),"data-variant":e,"data-size":r})});var Z=p(T(),1),_t=p(x(),1),xt=(0,_t.jsx)(Z.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_t.jsx)(Z.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})});var J=p(T(),1),kt=p(x(),1),Nt=(0,kt.jsx)(J.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kt.jsx)(J.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})});var X=p(T(),1),Rt=p(x(),1),F=(0,Rt.jsx)(X.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Rt.jsx)(X.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})});var Q=p(T(),1),Ct=p(x(),1),Dt=(0,Ct.jsx)(Q.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Ct.jsx)(Q.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})});var tt=p(T(),1),Tt=p(x(),1),$=(0,Tt.jsx)(tt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Tt.jsx)(tt.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var et=p(T(),1),Lt=p(x(),1),St=(0,Lt.jsx)(et.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Lt.jsx)(et.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})});var rt=p(T(),1),Et=p(x(),1),Pt=(0,Et.jsx)(rt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Et.jsx)(rt.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})});var R=p(v(),1),ke=p(Wt(),1),Ne=p(pt(),1);var s=p(x(),1);import{RouterLink as E}from"@spacepress-admin/admin-toolkit";import{store as hr}from"@spacepress-admin/boot";import{bootstrap as yr,getAdminClient as vr,list as ot,native as _r,recordPath as Re,schema as Ce,singularLabel as xr}from"@spacepress-admin/schema";function kr(t){if(typeof t!="string"||!t)return"";let e=t.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(t)?`${t}Z`:t,r=new Date(e);return Number.isNaN(r.getTime())?"":new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric"}).format(r)}function De(t,e){let r=t.title?e[t.title]:e[t.primaryKey];return r==null||r===""?`#${String(e[t.primaryKey])}`:String(r)}function Te(t){return t.total!==void 0?t.total:t.hasMore?null:t.rows.length}function Bt(t,e){return Object.values(t.collections).filter(r=>e.includes(r.name)&&!r.ui?.hidden)}function nt(t,e,r,o,n){let[i,a]=(0,R.useState)(t),[w,l]=(0,R.useState)(!0),c=(0,R.useRef)(e);c.current=e;let b=(0,R.useRef)(n);return b.current=n,(0,R.useEffect)(()=>{let y=!0,_=yr();return Ce().then(async g=>{let d=await c.current(g,_.readable);y&&(a(d),b.current?.(d),l(!1))}).catch(g=>{y&&(l(!1),o?.({message:g instanceof Error?g.message:r}))}),()=>{y=!1}},[o,r]),{loading:w,value:i}}function it({label:t}){return(0,s.jsxs)("div",{className:"sp-widget__loading",children:[(0,s.jsx)(ke.Spinner,{}),(0,s.jsx)("span",{children:t})]})}function Nr({setError:t}){let{loading:e,value:r}=nt([],(o,n)=>Promise.all(Bt(o,n).slice(0,8).map(async i=>{let a=null;try{a=Te(await ot(i,{page:1,perPage:1}))}catch{}return{collection:i,count:a,canCreate:vr().canCreate(i)}})),"Unable to load collections.",t);return e?(0,s.jsx)(it,{label:"Loading collections\u2026"}):r.length===0?(0,s.jsx)("div",{className:"sp-widget__empty",children:"No collections defined in this app yet."}):(0,s.jsx)("div",{className:"sp-widget",children:(0,s.jsx)("ul",{className:"sp-widget__list",children:r.map(({collection:o,count:n,canCreate:i})=>(0,s.jsxs)("li",{className:"sp-widget__row",children:[(0,s.jsxs)("div",{className:"sp-widget__row-main",children:[(0,s.jsx)(E,{className:"sp-widget__row-title",to:`/collections/${o.name}`,children:o.label}),o.ui?.description&&(0,s.jsx)("span",{className:"sp-widget__row-meta",children:o.ui.description})]}),(0,s.jsxs)("div",{className:"sp-widget__row-actions",children:[n!==null&&(0,s.jsx)("span",{className:"sp-widget__count",children:n}),i&&(0,s.jsxs)(E,{className:D,"data-variant":"tint","data-size":"sm",to:`/collections/${o.name}/-/new`,children:["+ ",xr(o)]})]})]},o.name))})})}function Rr({setError:t}){let{loading:e,value:r}=nt([],async(o,n)=>(await Promise.all(Bt(o,n).slice(0,4).map(async a=>{try{return(await ot(a,{page:1,perPage:5,orderBy:_r(a.name)?"_modified":a.primaryKey,direction:"desc"})).rows.map(l=>{let c=typeof l._modified=="string"&&l._modified||typeof l.publishedAt=="string"&&l.publishedAt||"",b=c?Date.parse(c):0;return{id:`${a.name}:${String(l[a.primaryKey])}`,title:De(a,l),collectionLabel:a.label,to:Re(a,l),updated:kr(c),sortKey:Number.isNaN(b)?0:b}})}catch{return[]}}))).flat().sort((a,w)=>w.sortKey-a.sortKey).slice(0,7),"Unable to load recent activity.",t);return e?(0,s.jsx)(it,{label:"Loading recent updates\u2026"}):r.length===0?(0,s.jsx)("div",{className:"sp-widget__empty",children:"No recent entries yet."}):(0,s.jsx)("div",{className:"sp-widget",children:(0,s.jsx)("ul",{className:"sp-widget__list",children:r.map(o=>(0,s.jsx)("li",{className:"sp-widget__row",children:(0,s.jsxs)("div",{className:"sp-widget__row-main",children:[(0,s.jsx)(E,{className:"sp-widget__row-title",to:o.to,children:o.title}),(0,s.jsxs)("span",{className:"sp-widget__row-meta",children:[(0,s.jsx)("span",{className:"sp-widget__pill",children:o.collectionLabel}),o.updated&&(0,s.jsx)("span",{children:o.updated})]})]})},o.id))})})}function Cr({setBadge:t,setError:e}){let{loading:r,value:o}=nt([],async(n,i)=>{let a=Bt(n,i).filter(l=>!!l.columns.status?.options?.includes("draft")).slice(0,4);return(await Promise.all(a.map(async l=>{try{return(await ot(l,{page:1,perPage:5,status:"draft"})).rows.map(b=>({id:`${l.name}:${String(b[l.primaryKey])}`,title:De(l,b),collectionLabel:l.label,status:String(b.status??"draft"),to:Re(l,b)}))}catch{return[]}}))).flat().slice(0,6)},"Unable to load drafts.",e,n=>t?.(n.length>0?n.length:null));return r?(0,s.jsx)(it,{label:"Checking drafts\u2026"}):o.length===0?(0,s.jsx)("div",{className:"sp-widget__empty",children:"All clear \u2014 no drafts waiting to be published."}):(0,s.jsx)("div",{className:"sp-widget",children:(0,s.jsx)("ul",{className:"sp-widget__list",children:o.map(n=>(0,s.jsxs)("li",{className:"sp-widget__row",children:[(0,s.jsxs)("div",{className:"sp-widget__row-main",children:[(0,s.jsx)(E,{className:"sp-widget__row-title",to:n.to,children:n.title}),(0,s.jsx)("span",{className:"sp-widget__row-meta",children:(0,s.jsx)("span",{children:n.collectionLabel})})]}),(0,s.jsx)("span",{className:"sp-widget__pill is-warning",children:n.status})]},n.id))})})}function Dr(){let{context:t,menu:e}=(0,Ne.useSelect)(i=>{let a=i(hr);return{context:a.getDashboardContext(),menu:a.getMenuItems()}},[]),r=e.filter(({id:i,to:a})=>a&&["users-identity","settings"].includes(i)),[o,n]=(0,R.useState)(null);return(0,R.useEffect)(()=>{let i=!0;return Ce().then(a=>{if(!i)return;let w=Object.values(a.collections),l=w.filter(c=>c.storage==="table").length;n({collections:w.length-l,tables:l,globals:Object.keys(a.globals).length})}).catch(()=>{i&&n({collections:0,tables:0,globals:0})}),()=>{i=!1}},[]),(0,s.jsxs)("div",{className:"sp-widget",children:[(0,s.jsxs)("div",{className:"sp-widget__metrics",children:[(0,s.jsxs)("div",{className:"sp-widget__metric",children:[(0,s.jsx)("span",{className:"sp-widget__metric-label",children:"Collections"}),(0,s.jsx)("span",{className:"sp-widget__metric-value",children:o?o.collections:"\u2014"})]}),(0,s.jsxs)("div",{className:"sp-widget__metric",children:[(0,s.jsx)("span",{className:"sp-widget__metric-label",children:"Tables"}),(0,s.jsx)("span",{className:"sp-widget__metric-value",children:o?o.tables:"\u2014"})]}),(0,s.jsxs)("div",{className:"sp-widget__metric",children:[(0,s.jsx)("span",{className:"sp-widget__metric-label",children:"Globals"}),(0,s.jsx)("span",{className:"sp-widget__metric-value",children:o?o.globals:"\u2014"})]})]}),(0,s.jsxs)("dl",{className:"sp-widget__summary",children:[(0,s.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,s.jsx)("dt",{children:"Runtime"}),(0,s.jsx)("dd",{children:t?.managed?"Spacefast Managed":"Self-Hosted"})]}),Array.isArray(t?.dashboards)&&t.dashboards.length>0&&(0,s.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,s.jsx)("dt",{children:"Custom Dashboards"}),(0,s.jsx)("dd",{children:t.dashboards.length})]})]}),(0,s.jsxs)("div",{className:"sp-widget__quick-links",children:[r.map(({id:i,to:a,label:w})=>(0,s.jsx)(E,{className:D,"data-variant":"tint","data-size":"sm",to:a,children:w},i)),o&&o.globals>0&&(0,s.jsx)(E,{className:D,"data-variant":"tint","data-size":"sm",to:"/globals",children:"Globals"})]})]})}function Tr({setError:t}){let{loading:e,value:r}=nt([],(o,n)=>{let i=Object.values(o.collections).filter(a=>n.includes(a.name)&&(a.ui?.group==="commerce"||/product|order|cart|customer|subscription/i.test(a.name)));return Promise.all(i.slice(0,4).map(async a=>{let w=null;try{w=Te(await ot(a,{page:1,perPage:1}))}catch{}return{name:a.name,label:a.label,count:w,to:`/collections/${a.name}`}}))},"Unable to load store metrics.",t);return e?(0,s.jsx)(it,{label:"Loading store\u2026"}):r.length===0?(0,s.jsx)("div",{className:"sp-widget__empty",children:"Store is active. Add products or orders to see live metrics here."}):(0,s.jsx)("div",{className:"sp-widget",children:(0,s.jsx)("div",{className:"sp-widget__metrics",children:r.map(o=>(0,s.jsxs)(E,{to:o.to,className:"sp-widget__metric",style:{textDecoration:"none"},children:[(0,s.jsx)("span",{className:"sp-widget__metric-label",children:o.label}),(0,s.jsx)("span",{className:"sp-widget__metric-value",children:o.count!==null?o.count:"\u2014"})]},o.name))})})}var Le=[{name:"sp/content-overview",title:"Content Overview",description:"Live counts and quick create actions for your collections.",icon:Dt,example:{},defaults:{width:2,height:2},render:Nr},{name:"sp/recent-activity",title:"Recent Activity",description:"Recently updated entries across your collections.",icon:F,example:{},defaults:{width:2,height:2},render:Rr},{name:"sp/drafts-queue",title:"Drafts & Review",description:"Draft entries waiting to be published.",icon:$,example:{},defaults:{width:2,height:2},render:Cr},{name:"sp/app-status",title:"App Status",description:"Schema overview and shortcuts to settings.",icon:Nt,example:{},defaults:{width:2,height:2},render:Dr},{name:"sp/store-pulse",title:"Store Pulse",description:"Live product and order totals for your storefront.",icon:St,example:{},defaults:{width:2,height:2},render:Tr,available:t=>t.has_store!==!1}];function Se(t){return Le.filter(e=>!e.available||e.available(t))}var S=p(v(),1),Ae=p(Pe(),1),Ie=p(Wt(),1);var u=p(x(),1);import{RouterLink as Lr}from"@spacepress-admin/admin-toolkit";import{at as P,readPath as Sr,useViewComponent as Er}from"@spacepress-admin/screens";function We(t,e){return t==null?"\u2014":typeof t=="number"?e==="currency"?new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2}).format(t):e==="percent"?`${t}%`:new Intl.NumberFormat().format(t):String(t)}function L(t){return t.id??t.key??""}function Be(t){return t.label??t.id??t.key??""}function at(t){if(t.format)return t.format;if(t.type==="datetime")return"date";if(t.type==="number"||t.type==="integer")return"number"}function A(t,e){if(t==null||t==="")return"\u2014";if(typeof t=="boolean")return t?"Yes":"No";if(e==="date"&&typeof t=="string"){let r=new Date(t);if(!Number.isNaN(r.getTime()))return new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric"}).format(r)}return e==="number"&&typeof t=="number"?new Intl.NumberFormat().format(t):typeof t=="object"?JSON.stringify(t):String(t)}function Pr({definition:t,setError:e}){let[r,o]=(0,S.useState)(null),[n,i]=(0,S.useState)(!0),[a,w]=(0,S.useState)(0),l=Er(t.id,"widget"),c=t.ability||t.action||"",b=(0,S.useCallback)(()=>{w(g=>g+1)},[]);if((0,S.useEffect)(()=>{let g=!0;return i(!0),e?.(null),(0,Ae.default)({path:Sr({ability:c,input:t.input,fields:[]})}).then(d=>{g&&(o(d),i(!1))}).catch(d=>{if(!g)return;i(!1);let h=d&&typeof d=="object"&&"message"in d?String(d.message):"Unable to load widget data.";e?.({message:h,action:{label:"Retry",onClick:()=>{e?.(null),b()}}})}),()=>{g=!1}},[c,t.input,a,b,e]),n)return(0,u.jsxs)("div",{className:"sp-widget__loading",children:[(0,u.jsx)(Ie.Spinner,{}),(0,u.jsx)("span",{children:"Loading\u2026"})]});let y=t.display??"summary",_=null;if(y==="metrics"){let g=t.metrics??[],d=r&&typeof r=="object"&&!Array.isArray(r)?r:{},h=g.length>0?g.map((f,N)=>{let k=f.path??f.key??f.id??"";return{key:f.id??f.key??f.path??`m${N}`,label:f.label,value:We(P(d,k),f.format)}}):Object.entries(d).map(([f,N])=>({key:f,label:f,value:We(N)}));_=h.length?(0,u.jsx)("div",{className:"sp-widget__metrics",children:h.map(f=>(0,u.jsxs)("div",{className:"sp-widget__metric",children:[(0,u.jsx)("span",{className:"sp-widget__metric-label",children:f.label}),(0,u.jsx)("span",{className:"sp-widget__metric-value",children:f.value})]},f.key))}):(0,u.jsx)("div",{className:"sp-widget__empty",children:"No metrics available."})}else if(y==="list"||y==="table"){let g=P(r,t.items),d=Array.isArray(g)?g.filter(f=>f!==null&&typeof f=="object"):[],h=t.fields&&t.fields.length>0?t.fields:d[0]?Object.keys(d[0]).slice(0,4).map(f=>({id:f,label:f})):[];if(d.length===0)_=(0,u.jsx)("div",{className:"sp-widget__empty",children:"No items to display."});else if(y==="table")_=(0,u.jsx)("div",{className:"sp-widget__table-wrap",children:(0,u.jsxs)("table",{className:"sp-widget__table",children:[(0,u.jsx)("thead",{children:(0,u.jsx)("tr",{children:h.map(f=>(0,u.jsx)("th",{children:Be(f)},L(f)))})}),(0,u.jsx)("tbody",{children:d.slice(0,10).map((f,N)=>(0,u.jsx)("tr",{children:h.map(k=>(0,u.jsx)("td",{children:k.format==="badge"?(0,u.jsx)("span",{className:"sp-widget__pill",children:A(P(f,L(k)))}):A(P(f,L(k)),at(k))},L(k)))},String(f.id??N)))})]})});else{let[f,...N]=h;_=(0,u.jsx)("ul",{className:"sp-widget__list",children:d.slice(0,8).map((k,K)=>(0,u.jsx)("li",{className:"sp-widget__row",children:(0,u.jsxs)("div",{className:"sp-widget__row-main",children:[(0,u.jsx)("span",{className:"sp-widget__row-title",children:f?A(P(k,L(f)),at(f)):`#${K+1}`}),N.length>0&&(0,u.jsx)("span",{className:"sp-widget__row-meta",children:N.slice(0,2).map(m=>A(P(k,L(m)),at(m))).join(" \xB7 ")})]})},String(k.id??K)))})}l&&t.link?.to==="/screens/"+t.id&&(_=(0,u.jsx)(l,{placement:"widget",rows:d,actions:[],busy:n,refresh:b,children:_}))}else{let g=r&&typeof r=="object"&&!Array.isArray(r)?r:{Value:r},d=t.fields&&t.fields.length>0?t.fields.map(h=>({key:L(h),label:Be(h),value:A(P(g,L(h)),at(h))})):Object.entries(g).slice(0,8).map(([h,f])=>({key:h,label:h,value:A(f)}));_=(0,u.jsx)("dl",{className:"sp-widget__summary",children:d.map(h=>(0,u.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,u.jsx)("dt",{children:h.label}),(0,u.jsx)("dd",{children:h.value})]},h.key))})}return(0,u.jsxs)("div",{className:"sp-widget",children:[_,(0,u.jsxs)("div",{className:"sp-widget__footer",children:[t.link?(0,u.jsx)(Lr,{to:t.link.to,className:D,"data-variant":"tint",children:t.link.label}):null,(0,u.jsx)(vt,{variant:"ghost",onClick:b,children:"Refresh"})]})]})}function Wr(t){switch(t){case"metrics":return xt;case"table":return Pt;case"list":return F;default:return $}}var Me=new WeakMap;function Mt(t){let e=Me.get(t);if(e)return e;let r=n=>(0,u.jsx)(Pr,{definition:t,setError:n.setError}),o={name:t.type||`sp-widget/${t.id}`,title:t.title,description:t.description,info:t.info,icon:Wr(t.display),example:{},defaults:{width:t.width??2,height:t.height??2},render:r};return Me.set(t,o),o}if(!document.head.querySelector("style[data-wp-hash='427c3ac729']")){let t=document.createElement("style");t.setAttribute("data-wp-hash","427c3ac729"),t.appendChild(document.createTextNode(`.sp-widget {
  height: 100%;
  font: 400 14px/1.45 var(--sp-font-sans);
  color: var(--sp-fg);
  flex-direction: column;
  gap: 12px;
  display: flex;
}

.sp-widget__loading, .sp-widget__empty {
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 8px;
  padding: 12px 0;
  display: flex;
}

.sp-widget__list {
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}

.sp-widget__row {
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding-block: 10px;
  display: flex;
}

.sp-widget__row + .sp-widget__row {
  border-block-start: 1px solid var(--sp-border);
}

.sp-widget__row-main {
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  display: flex;
}

.sp-widget__row-title {
  color: var(--sp-fg);
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
  text-decoration: none;
  overflow: hidden;
}

.sp-widget__row-title:any-link:hover {
  text-decoration: underline;
}

.sp-widget__row-meta {
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 6px;
  font-size: 12px;
  display: flex;
}

.sp-widget__row-actions {
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-widget__count {
  font-variant-numeric: tabular-nums;
  border-radius: var(--sp-button-radius);
  background: var(--sp-muted);
  color: var(--sp-fg);
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 600;
}

.sp-widget__pill {
  border-radius: var(--sp-button-radius);
  background: var(--sp-muted);
  color: var(--sp-muted-fg);
  align-items: center;
  padding: 1px 6px;
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
}

.sp-widget__pill.is-success {
  background: var(--sp-success-soft);
  color: var(--sp-success-text);
}

.sp-widget__pill.is-info {
  background: var(--sp-info-soft);
  color: var(--sp-info-text);
}

.sp-widget__pill.is-warning {
  background: var(--sp-warning-soft);
  color: var(--sp-warning-text);
}

.sp-widget__pill.is-error {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-widget__metrics {
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 10px;
  display: grid;
}

.sp-widget__metric {
  border-radius: var(--sp-radius-lg);
  background: var(--sp-card);
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  display: flex;
}

.sp-widget__metric-label {
  color: var(--sp-muted-fg);
  font-size: 12px;
  font-weight: 500;
}

.sp-widget__metric-value {
  font-variant-numeric: tabular-nums;
  color: var(--sp-fg);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
}

.sp-widget__table-wrap {
  overflow-x: auto;
}

.sp-widget__table {
  border-collapse: collapse;
  width: 100%;
  font-size: 12px;
}

.sp-widget__table th, .sp-widget__table td {
  text-align: start;
  border-bottom: 1px solid var(--sp-border);
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 24ch;
  padding: 6px 8px;
  overflow: hidden;
}

.sp-widget__table th {
  color: var(--sp-muted-fg);
  font-weight: 600;
}

.sp-widget__summary {
  gap: 6px;
  margin: 0;
  display: grid;
}

.sp-widget__summary-row {
  border-bottom: 1px solid var(--sp-border);
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 5px 0;
  display: flex;
}

.sp-widget__summary-row dt {
  color: var(--sp-muted-fg);
  margin: 0;
}

.sp-widget__summary-row dd {
  text-align: end;
  margin: 0;
  font-weight: 500;
}

.sp-widget__quick-links {
  flex-wrap: wrap;
  gap: 6px;
  display: flex;
}

.sp-widget > :first-child:has( + .sp-widget__footer) {
  min-height: 0;
  overflow: auto;
}

.sp-widget__footer {
  flex-wrap: wrap;
  flex: none;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  display: flex;
}

.sp-widget__footer button {
  margin-inline-start: auto;
}
`)),document.head.appendChild(t)}var Oe=[];function Ar(t,e=Oe,r){let o=Br(t),n=r?.has_store,i=r?.has_app_data;return(0,Ve.useMemo)(()=>{let a=i===!1&&!n?[]:Se({has_store:n}),w=e.map(Mt),l=new Set,c=[];for(let b of[a,w,o])for(let y of b)l.has(y.name)||(l.add(y.name),c.push(y));return c},[o,e,n,i])}function Bn(){let{registered:t,dashboardContext:e}=(0,He.useSelect)(o=>{let n=o(Mr);return{registered:n.getDashboardWidgetTypes(),dashboardContext:n.getDashboardContext()}},[]);return{widgetTypes:Ar(t,e?.declarative_widgets??Oe,e),dashboardContext:e}}export{Le as BUILTIN_WIDGET_TYPES,Mt as toDashboardWidgetType,Bn as useDashboardWidgetTypes,Ar as useSpacePressWidgetTypes};
