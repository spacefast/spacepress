import '__i18n__';
var io=Object.create;var lt=Object.defineProperty;var so=Object.getOwnPropertyDescriptor;var ao=Object.getOwnPropertyNames;var lo=Object.getPrototypeOf,uo=Object.prototype.hasOwnProperty;var he=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),ut=(e,t)=>{for(var r in t)lt(e,r,{get:t[r],enumerable:!0})},co=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of ao(t))!uo.call(e,o)&&o!==r&&lt(e,o,{get:()=>t[o],enumerable:!(n=so(t,o))||n.enumerable});return e};var a=(e,t,r)=>(r=e!=null?io(lo(e)):{},co(t||!e||!e.__esModule?lt(r,"default",{value:e,enumerable:!0}):r,e));var ct=he((_i,Xt)=>{"use strict";Xt.exports=window.wp.htmlEntities});var b=he((ki,Jt)=>{"use strict";Jt.exports=window.React});var h=he((Ds,Lr)=>{"use strict";Lr.exports=window.ReactJSXRuntime});var Dr=he((Ms,Pr)=>{"use strict";Pr.exports=window.ReactDOM});var Br=he((na,zr)=>{"use strict";zr.exports=window.wp.element});var $r=he((oa,Hr)=>{"use strict";Hr.exports=window.wp.i18n});var Kt=a(ct());function fo(e,t){return function(n,...o){let i=new URL(e);return i.searchParams.set("code",n.toString()),o.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var po=fo("https://base-ui.com/production-error","Base UI"),Pe=po;var de=a(b(),1);var Qt=a(b(),1),Zt={};function U(e,t){let r=Qt.useRef(Zt);return r.current===Zt&&(r.current=e(t)),r}function dt(e,t,r,n){let o=U(tr).current;return mo(o,e,t,r,n)&&rr(o,[e,t,r,n]),o.callback}function er(e){let t=U(tr).current;return bo(t,e)&&rr(t,e),t.callback}function tr(){return{callback:null,cleanup:null,refs:[]}}function mo(e,t,r,n,o){return e.refs[0]!==t||e.refs[1]!==r||e.refs[2]!==n||e.refs[3]!==o}function bo(e,t){return e.refs.length!==t.length||e.refs.some((r,n)=>r!==t[n])}function rr(e,t){if(e.refs=t,t.every(r=>r==null)){e.callback=null;return}e.callback=r=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),r!=null){let n=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=i(r);typeof s=="function"&&(n[o]=s);break}case"object":{i.current=r;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=n[o];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var ir=a(b(),1);var nr=a(b(),1),yo=parseInt(nr.version,10);function or(e){return yo>=e}function ft(e){if(!ir.isValidElement(e))return null;let t=e,r=t.props;return(or(19)?r?.ref:t.ref)??null}function we(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}function T(){}var sr=Object.freeze([]),J=Object.freeze({});function ar(e,t){let r={};for(let n in e){let o=e[n];if(t?.hasOwnProperty(n)){let i=t[n](o);i!=null&&Object.assign(r,i);continue}o===!0?r[`data-${n.toLowerCase()}`]="":o&&(r[`data-${n.toLowerCase()}`]=o.toString())}return r}function lr(e,t){return typeof e=="function"?e(t):e}function ur(e,t){return typeof e=="function"?e(t):e}var cr={};function Z(e,t,r,n,o){if(!r&&!n&&!o&&!e)return De(t);let i=De(e);return t&&(i=Ce(i,t)),r&&(i=Ce(i,r)),n&&(i=Ce(i,n)),o&&(i=Ce(i,o)),i}function dr(e){if(e.length===0)return cr;if(e.length===1)return De(e[0]);let t=De(e[0]);for(let r=1;r<e.length;r+=1)t=Ce(t,e[r]);return t}function De(e){return pr(e)?{...e(cr)}:xo(e)}function Ce(e,t){return pr(t)?t(e):go(e,t)}function xo(e){let t={...e};for(let r in t){let n=t[r];fr(r,n)&&(t[r]=mr(n))}return t}function go(e,t){if(!t)return e;for(let r in t){let n=t[r];switch(r){case"style":{e[r]=we(e.style,n);break}case"className":{e[r]=pt(e.className,n);break}default:fr(r,n)?e[r]=ho(e[r],n):e[r]=n}}return e}function fr(e,t){let r=e.charCodeAt(0),n=e.charCodeAt(1),o=e.charCodeAt(2);return r===111&&n===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function pr(e){return typeof e=="function"}function ho(e,t){return t?e?(...r)=>{let n=r[0];if(yr(n)){let i=n;br(i);let s=t(...r);return i.baseUIHandlerPrevented||e?.(...r),s}let o=t(...r);return e?.(...r),o}:mr(t):e}function mr(e){return e&&((...t)=>{let r=t[0];return yr(r)&&br(r),e(...t)})}function br(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function pt(e,t){return t?e?t+" "+e:t:e}function yr(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var mt=a(b(),1);function G(e,t,r={}){let n=t.render;r.enabled!==!1&&(n=Co(n));let o=Ro(t,r,n);if(r.enabled===!1)return null;let i=r.state??J;return Eo(e,n,o,i)}function Ro(e,t,r){let{className:n,style:o}=e,{state:i=J,ref:s,props:l,stateAttributesMapping:d,enabled:c=!0}=t,u=c?lr(n,i):void 0,p=c?ur(o,i):void 0,R=c?ar(i,d):J,x=c&&l?vo(l):void 0,y=c?we(R,x)??{}:J;return typeof document<"u"&&(c?Array.isArray(s)?y.ref=er([y.ref,ft(r),...s]):y.ref=dt(y.ref,ft(r),s):dt(null,null)),c?(u!==void 0&&(y.className=pt(y.className,u)),p!==void 0&&(y.style=we(y.style,p)),y):J}function vo(e){return Array.isArray(e)?dr(e):Z(void 0,e)}var wo=Symbol.for("react.lazy");function Co(e){if(e?.$$typeof!==wo)return e;let t=de.Children.toArray(e)[0];return de.isValidElement(t)?t:e}function Eo(e,t,r,n){if(t){if(typeof t=="function")return t(r,n);let o=Z(r,t.props);return o.ref=r.ref,de.cloneElement(t,o)}return Io(e,r)}function Io(e,t){return e==="button"?(0,mt.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,mt.createElement)("img",{alt:"",...t,key:t.key}):de.createElement(e,t)}var _e="data-starting-style",xr="data-ending-style";var Fo={[_e]:""},So={[xr]:""},hr={transitionStatus(e){return e==="starting"?Fo:e==="ending"?So:null}};function bt(){return typeof window<"u"}function yt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Rr(e){return bt()?e instanceof Element||e instanceof yt(e).Element:!1}function vr(e){return bt()?e instanceof HTMLElement||e instanceof yt(e).HTMLElement:!1}function ke(e){return!bt()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof yt(e).ShadowRoot}var To=a(b(),1),Ee={...To};var xt=Ee.useInsertionEffect,Ao=xt&&xt!==Ee.useLayoutEffect?xt:e=>e();function w(e){let t=U(Lo).current;return t.next=e,Ao(t.effect),t.trampoline}function Lo(){let e={next:void 0,callback:No,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function No(){}var wr=a(b(),1),Po=()=>{},I=typeof document<"u"?wr.useLayoutEffect:Po;function Cr(e){return e?.ownerDocument||document}function Er(e,t,r,n){let o=!1,i=!1,s=n??J;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:r,...s}}var Ve={};ut(Ve,{cancelOpen:()=>ai,chipRemovePress:()=>Bo,clearPress:()=>zo,closePress:()=>qo,closeWatcher:()=>Qo,decrementPress:()=>jo,disabled:()=>ui,drag:()=>ni,escapeKey:()=>Zo,focusOut:()=>Jo,imperativeAction:()=>fi,incrementPress:()=>$o,initial:()=>di,inputBlur:()=>Yo,inputChange:()=>Ko,inputClear:()=>Wo,inputPaste:()=>Go,inputPress:()=>Xo,itemPress:()=>Mo,keyboard:()=>ti,linkPress:()=>Uo,listNavigation:()=>ei,missing:()=>ci,none:()=>Do,outsidePress:()=>Oo,pointer:()=>ri,popupClose:()=>si,scrub:()=>ii,siblingOpen:()=>li,swipe:()=>pi,trackPress:()=>Ho,triggerFocus:()=>Vo,triggerHover:()=>ko,triggerPress:()=>_o,wheel:()=>oi,windowResize:()=>mi});var Do="none",_o="trigger-press",ko="trigger-hover",Vo="trigger-focus",Oo="outside-press",Mo="item-press",qo="close-press",Uo="link-press",zo="clear-press",Bo="chip-remove-press",Ho="track-press",$o="increment-press",jo="decrement-press",Ko="input-change",Wo="input-clear",Yo="input-blur",Go="input-paste",Xo="input-press",Jo="focus-out",Zo="escape-key",Qo="close-watcher",ei="list-navigation",ti="keyboard",ri="pointer",ni="drag",oi="wheel",ii="scrub",si="popup-close",ai="cancel-open",li="sibling-open",ui="disabled",ci="missing",di="initial",fi="imperative-action",pi="swipe",mi="window-resize";var Me=a(b(),1);var Oe=a(b(),1);function Ir(){let[,e]=Oe.useState({});return Oe.useCallback(()=>{e({})},[])}var Fr=0;function bi(e,t="mui"){let r=Me.useRef(void 0),n=Ir(),o=e??r.current;return Me.useEffect(()=>{r.current==null&&(Fr+=1,r.current=`${t}-${Fr}`,e==null&&n())},[e,t,n]),o}var Sr=Ee.useId;function Tr(e,t){if(Sr!==void 0){let r=Sr();return e??(t?`${t}-${r}`:r)}return bi(e,t)}function ne(e){return Tr(e,"base-ui")}var Ar=a(b(),1);function qe(e){Ar.useEffect(e,sr)}var Ie=0,gt=class e{static create(){return new e}currentId=Ie;start(t,r){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Ie,r()},t)}isStarted(){return this.currentId!==Ie}clear=()=>{this.currentId!==Ie&&(clearTimeout(this.currentId),this.currentId=Ie)};disposeEffect=()=>this.clear};function Ue(){let e=U(gt.create).current;return qe(e.disposeEffect),e}function ht(e,t){let r=e;for(;r;){if(Rr(r)&&r.matches(t))return r;r=r.assignedSlot??r.parentNode??(ke(r)?r.host:null)}return null}function Rt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var ze=null,Vs=globalThis.requestAnimationFrame,vt=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let r=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let o=0;o<r.length;o+=1)r[o]?.(t)};request(t){let r=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),r}cancel(t){let r=t-this.startId;r<0||r>=this.callbacks.length||this.callbacks[r]!==null&&(this.callbacks[r]=null,this.callbacksCount-=1)}},Be=new vt;var oe=class e{static create(){return new e}static request(t){return Be.request(t)}static cancel(t){return Be.cancel(t)}currentId=ze;request(t){this.cancel(),this.currentId=Be.request(()=>{this.currentId=ze,t()})}cancel=()=>{this.currentId!==ze&&(Be.cancel(this.currentId),this.currentId=ze)};disposeEffect=()=>this.cancel};function Nr(){let e=U(oe.create).current;return qe(e.disposeEffect),e}function _r(e){return e==null?e:"current"in e?e.current:e}var wt=a(b(),1);function He(e,t=!1,r=!1,n=!1){let[o,i]=wt.useState(e&&t?"idle":void 0),[s,l]=wt.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&o!=="ending"&&!r&&i("ending"),!e&&!s&&o==="ending"&&i(void 0),I(()=>{if(!e&&s&&o!=="ending"&&r){let d=oe.request(()=>{i("ending")});return()=>{oe.cancel(d)}}},[e,s,o,r]),I(()=>{if(!e||t||o===void 0)return;let d=oe.request(()=>{i(void 0)});return()=>{oe.cancel(d)}},[t,e,o]),I(()=>{if(!e||!t)return;e&&s&&o!=="idle"&&i("starting");let d=oe.request(()=>{i("idle")});return()=>{oe.cancel(d)}},[t,e,s,o]),{mounted:s,setMounted:l,transitionStatus:o}}var Vr=a(b(),1);var Et=a(Dr(),1);function Ct(e,t){return e.getAnimations(t).filter(r=>{let n=r.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var $e=null;function yi(e){if(!$e){let t=[];$e=t,queueMicrotask(()=>{$e=null,Et.flushSync(()=>{for(let r of t)r()})})}$e.push(e)}function kr(e,t=!1,r=!1){let n=Nr();return w((o,i=null)=>{n.cancel();let s=_r(e);if(s==null)return;let l=s,d=()=>{if(!r){Et.flushSync(o);return}yi(()=>{i?.aborted||o()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function c(){Promise.all(Ct(l).map(u=>u.finished.then(T))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(Ct(l).some(p=>p.pending||p.playState!=="finished")){c();return}d()})}if(t){let u=_e;if(!l.hasAttribute(u)){n.request(c);return}let p=new MutationObserver(()=>{l.hasAttribute(u)||(p.disconnect(),c())});p.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>p.disconnect(),{once:!0});return}n.request(c)})}function Or(e){let{enabled:t=!0,open:r,ref:n,batch:o=!1,onComplete:i}=e,s=w(i),l=kr(n,r,o);Vr.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,r,s,l])}var Mr=a(b(),1);function qr(e,t){let r=Mr.useRef(e),n=w(t);I(()=>{r.current!==e&&n(r.current),r.current=e},[e,n])}function Ur(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(r=Ur(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function xi(){for(var e,t,r=0,n="",o=arguments.length;r<o;r++)(e=arguments[r])&&(t=Ur(e))&&(n&&(n+=" "),n+=t);return n}var M=xi;var je=a(b(),1);var jr="data-valid",Kr="data-invalid";var me={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},gi={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},Yr={disabled:!1,...gi},Q={valid(e){return e===null?null:e?{[jr]:""}:{[Kr]:""}}};var hi={invalid:void 0,name:void 0,validityData:{state:me,errors:[],error:"",value:"",initialValue:null},setValidityData:T,disabled:void 0,setTouched:T,setDirty:T,setFilled:T,setFocused:T,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:Yr,registerFieldControl:T,validation:{getValidationProps:(e,t=J)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:T,getInputControl:()=>null,commit:async()=>{},change:T}},It=je.createContext(hi);function B(e=!0){let t=je.useContext(It);if(t.setValidityData===T&&!e)throw new Error(Pe(28));return t}function Gr(e,t,r,n,o=!0,i){let{registerFieldControl:s}=B(),l=U(()=>Symbol());I(()=>{let d=l.current;if(!o){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:r})},[e,o,n,t,i,s,l,r]),I(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var Ke=a(b(),1);var Ri=Ke.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:T,validationMode:"onSubmit",submitCountRef:{current:0}});function ie(){return Ke.useContext(Ri)}var St=a(b(),1);var We=a(b(),1);var Ft=We.createContext({controlId:void 0,registerControlId:T,resetControlId:T,labelId:void 0,setLabelId:T,messageIds:[],setMessageIds:T,getDescriptionProps:e=>e});function H(){return We.useContext(Ft)}function Xr(e={}){let{id:t,enabled:r=!0}=e,{controlId:n,registerControlId:o,resetControlId:i}=H(),s=ne(),l=U(()=>Symbol()),d=St.useRef(!1),c=St.useRef(!1),u=w(()=>{!d.current||o===T||(d.current=!1,o(l.current,void 0))});return I(()=>{if(!r||o===T){u();return}let p;if(t!==void 0)c.current=!0,p=t;else if(c.current)p=s;else{i();return}if(p===void 0){u();return}d.current=!0,o(l.current,p)},[t,r,o,i,s,l,u]),I(()=>u,[u]),(r?n:void 0)??t??s}function Jr(e,t,r){let{setFocused:n,focusOwnerRef:o}=B(),i=w(s=>{(s?!e:o.current===i)&&(o.current=s&&i,r?.(s),n(s))});return I(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Ye=a(b(),1),Tt=Ye.createContext({disabled:!1});function Ge(){return Ye.useContext(Tt)}var le=a(b(),1);function be(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var At=Object.keys(me);function vi(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function Zr(e,t){let r=null;for(let n of e.keys())if(vi(n,t)){if(!n.validity.valid)return n;r??=n}return r}function Qr(e){return{...me,valid:!e,customError:e}}function Lt(e){return e&&e.validationMessage?[e.validationMessage]:[]}function en(e){let{elementRef:t,formRef:r}=ie(),{setValidityData:n,validate:o,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:c,shouldValidateOnChange:u,validationMode:p,registeredFieldIdRef:R}=e,{controlId:x,getDescriptionProps:y}=H(),D=Ue(),A=le.useRef(null),F=U(()=>new Map).current,v=le.useRef(0),V=le.useRef(null),z=le.useCallback((_,O)=>(F.set(_,O),()=>{F.delete(_)}),[F]),f=w(()=>{let _=Zr(F,t.current);return _&&F.get(_)?.controlRef.current||null}),g=w(async(_,O=!1)=>{v.current+=1;let L=v.current;function te(m,E=l){let P=R.current??x;if(P==null)return;let S=r.current.fields.get(P);if(!S)return;let Y=be(m,E);r.current.fields.set(P,{...S,validityData:Y})}function se(m,E){let P=m.valid===!1?E:[];return{value:_,state:m,error:P[0]??"",errors:P,initialValue:i.initialValue}}function ce(m,E){let P=m.validity.customError?m.validationMessage:"",S=E.replace(/\r\n?/g,`
`);m.setCustomValidity(S),V.current=[m,S,P]}function X(){let m=V.current;V.current=null,m&&(!m[0].willValidate||m[0].validationMessage===m[1])&&m[0].setCustomValidity(m[2])}function N(m,E,P){let S=se(m,E);te(S,P),n(S)}function re(m){let E=At.reduce((S,Y)=>(S[Y]=m.validity[Y],S),{}),P=!1;for(let S of At)if(S!=="valid"){if(S==="valueMissing"&&E[S])P=!0;else if(E[S])return E}return P&&!d.current&&(E.valid=!0,E.valueMissing=!1),E}function ae(){return F.size>0?Zr(F,t.current):A.current}let j=ae();function ge(){return j=ae(),j?.willValidate?re(j):Qr(!1)}if(O){if(c.valid!==!1||!j)return;if(!j.validity.valueMissing){X();let m=ae(),E=m?.validity.customError?Lt(m):[];N(Qr(E.length>0),E,!1);return}for(let m of At)if(m!=="valid"&&m!=="valueMissing"&&m!=="customError"&&j.validity[m])return}D.clear(),X();let K=ge(),C=Lt(j),W=u();if(C.length===0||W){let m=Array.from(r.current.fields.values()).reduce((S,Y)=>(Y.name&&(S[Y.name]=Y.getValue()),S),{}),E=o(_,m),P;if(typeof E=="object"&&E!==null&&"then"in E){if(K.valid===!1?N(K,C):(p==="onSubmit"||!i.state.customError)&&(K.valid=null,N(K,C)),P=await E,L!==v.current)return;K=ge()}else P=E;C=P?[].concat(P).filter(Boolean):[],C.length>0?(K.valid=!1,K.customError=!0,j?.willValidate&&ce(j,C.join(`
`))):C=Lt(j)}N(K,C)}),q=w((_,O=!1)=>{if(D.clear(),v.current+=1,O)return;let L=u();L&&_!==""&&s?D.start(s,()=>{g(_)}):g(_,!L)}),ee=le.useCallback((_,O={})=>Z(y(O),c.valid===!1&&!c.disabled&&!_?{"aria-invalid":!0}:J),[y,c.disabled,c.valid]);return le.useMemo(()=>({getValidationProps:ee,inputRef:A,registeredInputs:F,registerInput:z,getInputControl:f,commit:g,change:q}),[ee,F,z,f,g,q])}function tn(e,t){let r=ne(e);return I(()=>(t(r),()=>{t(n=>n===r?void 0:n)}),[r,t]),r}function rn(e={}){let{id:t,fallbackControlId:r,native:n=!1,setLabelId:o,focusControl:i}=e,{controlId:s,setLabelId:l}=H(),d=w(x=>{l(x),o?.(x)}),c=tn(t,d),u=s??r;function p(x){if(i){i(x,u);return}if(!u)return;let y=wi(x.currentTarget,u);vr(y)&&Ci(y)}function R(x){let y=Rt(x.nativeEvent);ht(y,"button,input,select,textarea")||(!x.defaultPrevented&&x.detail>1&&x.preventDefault(),!n&&p(x))}return n?{id:c,htmlFor:u,onMouseDown:R}:{id:c,onClick:R,onPointerDown(x){x.preventDefault()}}}function wi(e,t){let r=e.getRootNode();for(;ke(r);){let n=r.getElementById(t);if(n)return n;r=r.host.getRootNode()}return Cr(e).getElementById(t)}function Ci(e){e.focus({focusVisible:!0})}var $={};ut($,{Control:()=>fn,Description:()=>dn,Error:()=>un,Item:()=>bn,Label:()=>ln,Root:()=>an,Validity:()=>mn});var k=a(b(),1);var Xe=a(b(),1),Ei=Xe.createContext(void 0);function nn(e=!1){let t=Xe.useContext(Ei);if(!t&&!e)throw new Error(Pe(86));return t}var fe=a(b(),1);var on=a(h(),1),Je=function(t){let r=ne(),[n,o]=fe.useState(r),[i,s]=fe.useState(),[l,d]=fe.useState([]),c=n===void 0?r:n,u=U(()=>new Map),{messageIds:p}=H(),R=w((A,F)=>{let v=u.current;F===void 0?v.delete(A):v.set(A,F),o(V=>{if(v.size===0)return V;let z;for(let f of v.values()){if(f===V)return V;z===void 0&&(z=f)}return z})}),x=w(()=>{u.current.size===0&&o(r)}),y=fe.useCallback(A=>{let F=A["aria-describedby"]?A["aria-describedby"].split(" "):[];return F.push(...p,...l),{...A,"aria-describedby":Array.from(new Set(F)).join(" ")||void 0}},[p,l]),D=fe.useMemo(()=>({controlId:c,registerControlId:R,resetControlId:x,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:y}),[c,R,x,i,s,l,d,y]);return(0,on.jsx)(Ft.Provider,{value:D,children:t.children})};var Ze=a(b(),1);function sn(e){let{change:t,commit:r,invalid:n,markedDirtyRef:o,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:c}=e,{formRef:u}=ie(),p=Ze.useRef(null),R=Ze.useRef(null),x=Ze.useRef(!1),y=w(()=>{let f=R.current;if(f)return f.getValue?f.getValue():f.value});function D(f){return f.value===void 0?y():f.value}let A=w(()=>{let f=R.current;if(o.current=!0,!f){r(c.value);return}r(D(f))});function F(){let f=R.current;!f||!f.id||u.current.fields.set(f.id,{getValue:y,name:i??f.name,controlRef:f.controlRef,validityData:be(c,n),validate:A})}function v(f=R.current?.id){f&&u.current.fields.delete(f)}function V(f){if(x.current)return;x.current=!0;let g=D(f);d(q=>q.initialValue===g?q:{...q,initialValue:g})}I(()=>{let f=R.current;!f||!f.id||(s(i?void 0:f.name),u.current.fields.set(f.id,{getValue:y,name:i??f.name,controlRef:f.controlRef,validityData:be(c,n),validate:A}))},[u,y,n,i,s,A,c]),I(()=>{let f=u.current.fields;return()=>{let g=R.current?.id;g&&f.delete(g)}},[u]);let z=w((f,g)=>{if(!g){p.current===f&&(p.current=null,t(void 0,!0),v(),R.current=null,s(void 0),l.current=void 0);return}let q=R.current?.id,ee=p.current;ee&&ee!==f&&t(void 0,!0),p.current=f,R.current=g,i||s(g.name),l.current=g.id,q&&q!==g.id&&v(q),V(g),F()});return[A,z]}var Qe=a(h(),1),Ii=k.forwardRef(function(t,r){let{errors:n,validationMode:o,submitCountRef:i}=ie(),{render:s,className:l,validate:d,validationDebounceTime:c=0,validationMode:u=o,name:p,disabled:R=!1,invalid:x,dirty:y,touched:D,actionsRef:A,style:F,...v}=t,V=nn(!0)?.disabled,z=w(d||(()=>null)),f=V||R,[g,q]=k.useState(!1),[ee,_]=k.useState(!1),[O,L]=k.useState(!1),[te,se]=k.useState(!1),ce=k.useRef(void 0),X=y??ee,N=D??g,re=k.useRef(X),ae=k.useRef(void 0),[j,ge]=k.useState(),K=p??j;I(()=>{y!==void 0&&(re.current=y)},[y]);let C=w(Ne=>{y===void 0&&(Ne&&(re.current=!0),_(Ne))}),W=w(Ne=>{D===void 0&&q(Ne)}),m=w(()=>u==="onChange"||u==="onSubmit"&&i.current>0),E=K&&Object.hasOwn(n,K)?n[K]:null,P=!!(Array.isArray(E)?E.length:E),S=x===!0||P,[Y,at]=k.useState({state:me,error:"",errors:[],value:null,initialValue:null}),Wt=!S&&(f?null:Y.state.valid),Ae=k.useMemo(()=>({disabled:f,touched:N,dirty:X,valid:Wt,filled:O,focused:te}),[f,N,X,Wt,O,te]),Le=en({setValidityData:at,validate:z,validityData:Y,validationDebounceTime:c,invalid:S,markedDirtyRef:re,state:Ae,shouldValidateOnChange:m,validationMode:u,registeredFieldIdRef:ae}),[Yt,Gt]=sn({change:Le.change,commit:Le.commit,invalid:S,markedDirtyRef:re,name:p,setRegisteredFieldName:ge,registeredFieldIdRef:ae,setValidityData:at,validityData:Y});k.useImperativeHandle(A,()=>({validate:Yt}),[Yt]);let no=k.useMemo(()=>({invalid:S,name:K,validityData:Y,setValidityData:at,disabled:f,setTouched:W,setDirty:C,setFilled:L,setFocused:se,focusOwnerRef:ce,validationMode:u,shouldValidateOnChange:m,state:Ae,registerFieldControl:Gt,validation:Le}),[S,K,Y,f,W,C,L,se,u,m,Ae,Gt,Le]),oo=G("div",t,{ref:r,state:Ae,props:v,stateAttributesMapping:Q});return(0,Qe.jsx)(It.Provider,{value:no,children:oo})}),an=k.forwardRef(function(t,r){return(0,Qe.jsx)(Je,{children:(0,Qe.jsx)(Ii,{...t,ref:r})})});var Fe=a(b(),1);var ln=Fe.forwardRef(function(t,r){let{render:n,className:o,style:i,id:s,nativeLabel:l=!0,...d}=t,c=B(!1),u=Ge(),{labelId:p}=H(),R={...c.state,disabled:c.disabled||u.disabled},x=Fe.useRef(null),y=rn({id:p??s,native:l});return G("label",t,{ref:[r,x],state:R,props:[y,d],stateAttributesMapping:Q})});var ye=a(b(),1);var Nt=a(h(),1),Fi={...Q,...hr},un=ye.forwardRef(function(t,r){let{render:n,id:o,className:i,match:s,style:l,...d}=t,c=ne(o),{validityData:u,state:p,name:R}=B(!1),{setMessageIds:x}=H(),{errors:y}=ie(),D=R&&Object.hasOwn(y,R)?y[R]:null,A=!!(Array.isArray(D)?D.length:D),F=typeof s=="string",v=!1;s===!0?v=!0:p.disabled?v=!1:F?v=!!u.state[s]:v=A||u.state.valid===!1;let{mounted:V,transitionStatus:z,setMounted:f}=He(v);I(()=>{if(!(!v||!c))return x(N=>N.concat(c)),()=>{x(N=>N.filter(re=>re!==c))}},[v,c,x]);let g=ye.useRef(null),[q,ee]=ye.useState(null),[_,O]=ye.useState(null),L=u.error;!F&&A?L=D:u.errors.length>1&&(L=u.errors);let te=L;Array.isArray(L)&&(te=L.length>1?(0,Nt.jsx)("ul",{children:L.map(N=>(0,Nt.jsx)("li",{children:N},N))}):L[0]);let se=Array.isArray(L)?JSON.stringify(L):L;v&&se!==_&&(O(se),ee(te)),Or({open:v,ref:g,onComplete(){v||f(!1)}});let ce={...p,transitionStatus:z},X=G("div",t,{ref:[r,g],state:ce,props:[{id:c,children:v?te:q},d],stateAttributesMapping:Fi,enabled:V});return V?X:null});var cn=a(b(),1);var dn=cn.forwardRef(function(t,r){let{render:n,id:o,className:i,style:s,...l}=t,d=ne(o),c=B(!1),u=Ge(),{setMessageIds:p}=H(),R={...c.state,disabled:c.disabled||u.disabled};return I(()=>{if(d)return p(y=>y.concat(d)),()=>{p(y=>y.filter(D=>D!==d))}},[d,p]),G("p",t,{ref:r,state:R,props:[{id:d},l],stateAttributesMapping:Q})});var et=a(b(),1);var fn=et.forwardRef(function(t,r){let{render:n,className:o,id:i,name:s,value:l,disabled:d=!1,onValueChange:c,defaultValue:u,autoFocus:p=!1,style:R,...x}=t,{state:y,name:D,disabled:A,setTouched:F,setDirty:v,validityData:V,setFilled:z,validationMode:f,validation:g}=B(),{clearErrors:q,elementRef:ee,submitCountRef:_}=ie(),O=A||d,L=D??s,te={...y,disabled:O},{labelId:se}=H(),ce=Xr({id:i}),X=l!==void 0,N=l==null?void 0:String(l),re=w(()=>g.inputRef.current?.value);Gr(g.inputRef,ce,N,re,!O,s),I(()=>{let C=N??g.inputRef.current?.value;C!==void 0&&z(C!=="")},[N,u,g.inputRef,z]),qr(N,()=>{N!==void 0&&(q(L),v(N!==(V.initialValue??"")),g.change(N))});let ae=et.useRef(null),j=Jr(O,ae),ge=Ue();return G("input",t,{ref:[r,ae],state:te,props:[{id:ce,disabled:O,name:L,ref:g.inputRef,"aria-labelledby":se,autoFocus:p,...X?{value:l}:{defaultValue:u},onChange(C){let W=C.currentTarget.value,m=Er(Ve.none,C.nativeEvent);c?.(W,m),!X&&(v(W!==(V.initialValue??"")),z(W!==""),!C.nativeEvent.defaultPrevented&&!m.isCanceled&&(q(L),g.change(W)))},onFocus(){j(!0)},onBlur(C){if(F(!0),j(!1),f==="onBlur"){let W=C.currentTarget.value;g.commit(W),X&&queueMicrotask(()=>{let m=g.inputRef.current?.value;m!==void 0&&m!==W&&m!==(V.initialValue??"")&&g.commit(m)})}},onKeyDown(C){if(C.currentTarget.tagName==="INPUT"&&C.key==="Enter"){F(!0);let W=C.currentTarget.value,m=C.currentTarget.form;if(m&&m===ee.current&&!C.defaultPrevented){let E=C.currentTarget,P=_.current;ge.start(0,()=>{_.current===P&&g.commit(E.value)})}else g.commit(W)}}},x,C=>g.getValidationProps(O,C)],stateAttributesMapping:Q})});var Se=a(b(),1);var pn=a(h(),1),mn=function(t){let{children:r}=t,{validityData:n,invalid:o}=B(!1),i=Se.useMemo(()=>be(n,o),[n,o]),s=i.state.valid===!1,{transitionStatus:l}=He(s),d=Se.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,pn.jsx)(Se.Fragment,{children:r(d)})};var tt=a(b(),1);var Pt=a(h(),1),bn=tt.forwardRef(function(t,r){let{render:n,className:o,style:i,disabled:s=!1,...l}=t,{state:d,disabled:c}=B(!1),u=c||s,p={...d,disabled:u},R=tt.useMemo(()=>({disabled:u}),[u]),x=G("div",t,{ref:r,state:p,props:l,stateAttributesMapping:Q});return(0,Pt.jsx)(Je,{children:(0,Pt.jsx)(Tt.Provider,{value:R,children:x})})});var yn=a(b(),1);var xn=a(h(),1),Dt=yn.forwardRef(function(t,r){return(0,xn.jsx)($.Control,{ref:r,...t})});function rt(e){return G(e.defaultTagName??"div",e,e)}var Rn=a(Br(),1);var _t="data-wp-hash";function kt(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ti(document)),e.__wpStyleRuntime}function Si(e,t){if(!e.head)return!1;for(let r of e.head.querySelectorAll(`style[${_t}]`))if(r.getAttribute(_t)===t)return!0;return!1}function gn(e,t,r){if(!e.head)return;let n=kt(),o=n.injectedStyles.get(e);if(o||(o=new Set,n.injectedStyles.set(e,o)),o.has(t))return;if(Si(e,t)){o.add(t);return}let i=e.createElement("style");i.setAttribute(_t,t),i.appendChild(e.createTextNode(r)),e.head.appendChild(i),o.add(t)}function Ti(e){let t=kt();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[r,n]of t.styles)gn(e,r,n);return()=>{let r=t.documents.get(e);if(r!==void 0){if(r<=1){t.documents.delete(e);return}t.documents.set(e,r-1)}}}function Ai(e,t){let r=kt();r.styles.set(e,t);for(let n of r.documents.keys())gn(n,e,t)}typeof process>"u",Ai("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");var hn={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"};var Vt=(0,Rn.forwardRef)(function({render:t,...r},n){return rt({render:t,ref:n,props:Z({className:hn["visually-hidden"]},r,{"data-visually-hidden":""})})});if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var nt={"box-sizing":"kgxacW-box-sizing"};if(!document.head.querySelector("style[data-wp-hash='3886f4bdec']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3886f4bdec"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .pdxKTq-outset-ring--focus, .pdxKTq-outset-ring--focus-except-active, .pdxKTq-outset-ring--focus-visible, .pdxKTq-outset-ring--focus-within, .pdxKTq-outset-ring--focus-within-except-active, .pdxKTq-outset-ring--focus-within-visible {
    @media not (prefers-reduced-motion) {
      transition: outline .1s ease-out;
    }

    outline-offset: 1px;
    outline: 0 solid #0000;
  }

  .pdxKTq-outset-ring--focus:focus, .pdxKTq-outset-ring--focus-except-active:focus:not(:active), .pdxKTq-outset-ring--focus-visible:focus-visible, .pdxKTq-outset-ring--focus-within:focus-within, .pdxKTq-outset-ring--focus-within-except-active:focus-within:not(:has(:active)), .pdxKTq-outset-ring--focus-within-visible:focus-within:has(:focus-visible) {
    outline-width: var(--wpds-border-width-focus);
    outline-color: var(--wpds-color-stroke-focus);
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var vn={"outset-ring--focus":"pdxKTq-outset-ring--focus","outset-ring--focus-except-active":"pdxKTq-outset-ring--focus-except-active","outset-ring--focus-visible":"pdxKTq-outset-ring--focus-visible","outset-ring--focus-within":"pdxKTq-outset-ring--focus-within","outset-ring--focus-within-except-active":"pdxKTq-outset-ring--focus-within-except-active","outset-ring--focus-within-visible":"pdxKTq-outset-ring--focus-within-visible"};var Nn=a(b(),1);if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var wn={input:"d-Zr1W-input"};var Fn=a(b(),1);if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var ue={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"};var ot=a(b(),1),In=a(h(),1),Cn=(0,ot.createContext)(null);function En(){return(0,ot.useContext)(Cn)}function Ot({type:e,children:t}){return t==null?null:(0,In.jsx)(Cn.Provider,{value:e,children:t})}var Te=a(h(),1),Sn=(0,Fn.forwardRef)(function({className:t,children:r,visuallyDisabled:n,size:o="default",isBorderless:i,prefix:s,suffix:l,...d},c){return(0,Te.jsxs)("div",{ref:c,className:M(nt["box-sizing"],ue["input-layout"],ue[`is-size-${o}`],n&&ue["is-disabled"],i&&ue["is-borderless"],t),...d,children:[(0,Te.jsx)(Ot,{type:"prefix",children:s}),r,(0,Te.jsx)(Ot,{type:"suffix",children:l})]})});var Tn=a(b(),1);var An=a(h(),1),Mt=(0,Tn.forwardRef)(function({type:t,padding:r="default",className:n,...o},i){let s=En(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,An.jsx)("div",{ref:i,className:M(ue["input-layout-slot"],ue[`is-${l}`],r!=="default"&&ue[`is-padding-${r}`],n),...o})});Mt.displayName="InputLayout.Slot";var Ln=Object.assign(Sn,{Slot:Mt});var qt=a(h(),1),Ut=(0,Nn.forwardRef)(function({className:t,size:r="default",prefix:n,suffix:o,style:i,...s},l){return(0,qt.jsx)(Ln,{className:M(vn["outset-ring--focus-within"],t),style:i,size:r,visuallyDisabled:s.disabled,prefix:n,suffix:o,children:(0,qt.jsx)(Dt,{ref:l,className:wn.input,...s})})});var Re={};ut(Re,{Control:()=>Yn,Description:()=>Bn,Details:()=>Kn,Item:()=>Vn,Label:()=>qn,Root:()=>_n});var Dn=a(b(),1);var Pn=a(b(),1);if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var it={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"};var Li=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,zt=(0,Pn.forwardRef)(function({direction:t,gap:r="initial",align:n="initial",justify:o="initial",wrap:i,render:s,...l},d){let c=M(it.stack,it[`is-direction-${t}`],it[`is-${i}`]),u={"--wp-ui-stack-gap":Li(r),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":o};return rt({render:s,ref:d,props:Z({style:u,className:c},l)})});var Bt=a(h(),1),Ni=e=>(0,Bt.jsx)(zt,{...e,direction:"column",gap:2}),_n=(0,Dn.forwardRef)(function({className:t,render:r=Ni,...n},o){return(0,Bt.jsx)($.Root,{ref:o,className:M(nt["box-sizing"],t),render:r,...n})});var kn=a(b(),1),On=a(h(),1),Vn=(0,kn.forwardRef)(function(t,r){return(0,On.jsx)($.Item,{ref:r,...t})});var Mn=a(b(),1);if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}var xe={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"};var Un=a(h(),1),qn=(0,Mn.forwardRef)(function({className:t,variant:r,...n},o){return(0,Un.jsx)($.Label,{ref:o,className:M(xe.label,r&&xe[`is-${r}`],t),...n})});var zn=a(b(),1);var Hn=a(h(),1),Bn=(0,zn.forwardRef)(function({className:t,...r},n){return(0,Hn.jsx)($.Description,{ref:n,className:M(xe.description,t),...r})});var $n=a(b(),1),jn=a($r(),1);var pe=a(h(),1),Kn=(0,$n.forwardRef)(function({className:t,...r},n){return(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsx)($.Description,{render:(0,pe.jsx)(Vt,{}),children:(0,jn.__)("More details follow the field.","wpds")}),(0,pe.jsx)("div",{ref:n,className:M(xe.description,t),...r})]})});var Wn=a(b(),1),Gn=a(h(),1),Yn=(0,Wn.forwardRef)(function(t,r){return(0,Gn.jsx)($.Control,{ref:r,...t})});var st=a(b(),1);if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var Ht={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"};var $t=a(h(),1),Pi=(e,t)=>{if(e)return function(n){return typeof e=="function"?e(Z(n,t)):(0,st.cloneElement)(e,Z(n,t))}},Xn=(0,st.forwardRef)(function({className:t,defaultValue:r,disabled:n,onValueChange:o,render:i,rows:s=4,style:l,value:d,...c},u){return(0,$t.jsx)(Ut,{className:M(Ht.wrapper,t),style:l,render:Pi(i||(p=>(0,$t.jsx)("textarea",{...p})),{className:Ht.textarea,ref:u,rows:s,...c}),value:d,defaultValue:r,onValueChange:o,disabled:n})});var Jn=a(b(),1);var ve=a(h(),1),jt=(0,Jn.forwardRef)(function({className:t,label:r,description:n,...o},i){return(0,ve.jsxs)(Re.Root,{className:t,children:[(0,ve.jsx)(Re.Label,{children:r}),(0,ve.jsx)(Xn,{ref:i,...o}),n&&(0,ve.jsx)(Re.Description,{children:n})]})});var eo=a(h()),Zn=e=>e?(0,Kt.decodeEntities)(e):"",Qn={getValue:({item:e})=>Zn(e.description),render:({item:e})=>e.description?(0,Kt.decodeEntities)(e.description):void 0,Edit:({data:e,field:t,onChange:r})=>(0,eo.jsx)(jt,{label:t.label,value:Zn(e.description),onValueChange:n=>r({description:n}),rows:5,description:typeof t.description=="string"?t.description:void 0})};var to=a(ct()),ro={render:({item:e})=>(0,to.decodeEntities)(e.name)};var Sd=[Object.assign({id:"description"},Qn),Object.assign({id:"name"},ro)];export{Sd as default};
