import '__i18n__';
var zn=Object.create;var it=Object.defineProperty;var Un=Object.getOwnPropertyDescriptor;var Bn=Object.getOwnPropertyNames;var $n=Object.getPrototypeOf,jn=Object.prototype.hasOwnProperty;var Ae=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),jt=(e,t)=>{for(var r in t)it(e,r,{get:t[r],enumerable:!0})},Gn=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Bn(t))!jn.call(e,o)&&o!==r&&it(e,o,{get:()=>t[o],enumerable:!(n=Un(t,o))||n.enumerable});return e};var a=(e,t,r)=>(r=e!=null?zn($n(e)):{},Gn(t||!e||!e.__esModule?it(r,"default",{value:e,enumerable:!0}):r,e));var st=Ae((fi,Gt)=>{"use strict";Gt.exports=window.wp.htmlEntities});var g=Ae((pi,Wt)=>{"use strict";Wt.exports=window.React});var E=Ae((Gi,yr)=>{"use strict";yr.exports=window.ReactJSXRuntime});var Ar=Ae((ys,Tr)=>{"use strict";Tr.exports=window.ReactDOM});var zt=a(st());function at(){return typeof window<"u"}function lt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ht(e){return at()?e instanceof Element||e instanceof lt(e).Element:!1}function Yt(e){return at()?e instanceof HTMLElement||e instanceof lt(e).HTMLElement:!1}function Ne(e){return!at()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof lt(e).ShadowRoot}var Wn=a(g(),1),ye={...Wn};var Kt=a(g(),1),Zt={};function q(e,t){let r=Kt.useRef(Zt);return r.current===Zt&&(r.current=e(t)),r}var ut=ye.useInsertionEffect,Hn=ut&&ut!==ye.useLayoutEffect?ut:e=>e();function v(e){let t=q(Yn).current;return t.next=e,Hn(t.effect),t.trampoline}function Yn(){let e={next:void 0,callback:Zn,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Zn(){}var Xt=a(g(),1),Kn=()=>{},I=typeof document<"u"?Xt.useLayoutEffect:Kn;function xe(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Jt={};function te(e,t,r,n,o){if(!r&&!n&&!o&&!e)return Le(t);let i=Le(e);return t&&(i=he(i,t)),r&&(i=he(i,r)),n&&(i=he(i,n)),o&&(i=he(i,o)),i}function Qt(e){if(e.length===0)return Jt;if(e.length===1)return Le(e[0]);let t=Le(e[0]);for(let r=1;r<e.length;r+=1)t=he(t,e[r]);return t}function Le(e){return tr(e)?{...e(Jt)}:Xn(e)}function he(e,t){return tr(t)?t(e):Jn(e,t)}function Xn(e){let t={...e};for(let r in t){let n=t[r];er(r,n)&&(t[r]=rr(n))}return t}function Jn(e,t){if(!t)return e;for(let r in t){let n=t[r];switch(r){case"style":{e[r]=xe(e.style,n);break}case"className":{e[r]=ct(e.className,n);break}default:er(r,n)?e[r]=Qn(e[r],n):e[r]=n}}return e}function er(e,t){let r=e.charCodeAt(0),n=e.charCodeAt(1),o=e.charCodeAt(2);return r===111&&n===110&&o>=65&&o<=90&&(typeof t=="function"||typeof t>"u")}function tr(e){return typeof e=="function"}function Qn(e,t){return t?e?(...r)=>{let n=r[0];if(or(n)){let i=n;nr(i);let s=t(...r);return i.baseUIHandlerPrevented||e?.(...r),s}let o=t(...r);return e?.(...r),o}:rr(t):e}function rr(e){return e&&((...t)=>{let r=t[0];return or(r)&&nr(r),e(...t)})}function nr(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function ct(e,t){return t?e?t+" "+e:t:e}function or(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}function eo(e,t){return function(n,...o){let i=new URL(e);return i.searchParams.set("code",n.toString()),o.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var to=eo("https://base-ui.com/production-error","Base UI"),De=to;function ir(e){return e?.ownerDocument||document}var de=a(g(),1);function dt(e,t,r,n){let o=q(ar).current;return ro(o,e,t,r,n)&&lr(o,[e,t,r,n]),o.callback}function sr(e){let t=q(ar).current;return no(t,e)&&lr(t,e),t.callback}function ar(){return{callback:null,cleanup:null,refs:[]}}function ro(e,t,r,n,o){return e.refs[0]!==t||e.refs[1]!==r||e.refs[2]!==n||e.refs[3]!==o}function no(e,t){return e.refs.length!==t.length||e.refs.some((r,n)=>r!==t[n])}function lr(e,t){if(e.refs=t,t.every(r=>r==null)){e.callback=null;return}e.callback=r=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),r!=null){let n=Array(t.length).fill(null);for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=i(r);typeof s=="function"&&(n[o]=s);break}case"object":{i.current=r;break}default:}}e.cleanup=()=>{for(let o=0;o<t.length;o+=1){let i=t[o];if(i!=null)switch(typeof i){case"function":{let s=n[o];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var dr=a(g(),1);var ur=a(g(),1),oo=parseInt(ur.version,10);function cr(e){return oo>=e}function ft(e){if(!dr.isValidElement(e))return null;let t=e,r=t.props;return(cr(19)?r?.ref:t.ref)??null}function T(){}var fr=Object.freeze([]),K=Object.freeze({});function pr(e,t){let r={};for(let n in e){let o=e[n];if(t?.hasOwnProperty(n)){let i=t[n](o);i!=null&&Object.assign(r,i);continue}o===!0?r[`data-${n.toLowerCase()}`]="":o&&(r[`data-${n.toLowerCase()}`]=o.toString())}return r}function mr(e,t){return typeof e=="function"?e(t):e}function br(e,t){return typeof e=="function"?e(t):e}var pt=a(g(),1);function Y(e,t,r={}){let n=t.render;r.enabled!==!1&&(n=lo(n));let o=io(t,r,n);if(r.enabled===!1)return null;let i=r.state??K;return uo(e,n,o,i)}function io(e,t,r){let{className:n,style:o}=e,{state:i=K,ref:s,props:l,stateAttributesMapping:d,enabled:c=!0}=t,u=c?mr(n,i):void 0,p=c?br(o,i):void 0,h=c?pr(i,d):K,y=c&&l?so(l):void 0,b=c?xe(h,y)??{}:K;return typeof document<"u"&&(c?Array.isArray(s)?b.ref=sr([b.ref,ft(r),...s]):b.ref=dt(b.ref,ft(r),s):dt(null,null)),c?(u!==void 0&&(b.className=ct(b.className,u)),p!==void 0&&(b.style=xe(b.style,p)),b):K}function so(e){return Array.isArray(e)?Qt(e):te(void 0,e)}var ao=Symbol.for("react.lazy");function lo(e){if(e?.$$typeof!==ao)return e;let t=de.Children.toArray(e)[0];return de.isValidElement(t)?t:e}function uo(e,t,r,n){if(t){if(typeof t=="function")return t(r,n);let o=te(r,t.props);return o.ref=r.ref,de.cloneElement(t,o)}return co(e,r)}function co(e,t){return e==="button"?(0,pt.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,pt.createElement)("img",{alt:"",...t,key:t.key}):de.createElement(e,t)}function gr(e){var t,r,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(r=gr(e[t]))&&(n&&(n+=" "),n+=r)}else for(r in e)e[r]&&(n&&(n+=" "),n+=r);return n}function fo(){for(var e,t,r=0,n="",o=arguments.length;r<o;r++)(e=arguments[r])&&(t=gr(e))&&(n&&(n+=" "),n+=t);return n}var U=fo;var Pe="data-starting-style",xr="data-ending-style";var po={[Pe]:""},mo={[xr]:""},Rr={transitionStatus(e){return e==="starting"?po:e==="ending"?mo:null}};function vr(e,t,r,n){let o=!1,i=!1,s=n??K;return{reason:e,event:t??new Event("base-ui"),cancel(){o=!0},allowPropagation(){i=!0},get isCanceled(){return o},get isPropagationAllowed(){return i},trigger:r,...s}}var ke={};jt(ke,{cancelOpen:()=>$o,chipRemovePress:()=>Eo,clearPress:()=>Co,closePress:()=>vo,closeWatcher:()=>Oo,decrementPress:()=>So,disabled:()=>Go,drag:()=>qo,escapeKey:()=>ko,focusOut:()=>Po,imperativeAction:()=>Yo,incrementPress:()=>Fo,initial:()=>Ho,inputBlur:()=>No,inputChange:()=>To,inputClear:()=>Ao,inputPaste:()=>Lo,inputPress:()=>Do,itemPress:()=>Ro,keyboard:()=>Mo,linkPress:()=>wo,listNavigation:()=>Vo,missing:()=>Wo,none:()=>bo,outsidePress:()=>ho,pointer:()=>_o,popupClose:()=>Bo,scrub:()=>Uo,siblingOpen:()=>jo,swipe:()=>Zo,trackPress:()=>Io,triggerFocus:()=>xo,triggerHover:()=>yo,triggerPress:()=>go,wheel:()=>zo,windowResize:()=>Ko});var bo="none",go="trigger-press",yo="trigger-hover",xo="trigger-focus",ho="outside-press",Ro="item-press",vo="close-press",wo="link-press",Co="clear-press",Eo="chip-remove-press",Io="track-press",Fo="increment-press",So="decrement-press",To="input-change",Ao="input-clear",No="input-blur",Lo="input-paste",Do="input-press",Po="focus-out",ko="escape-key",Oo="close-watcher",Vo="list-navigation",Mo="keyboard",_o="pointer",qo="drag",zo="wheel",Uo="scrub",Bo="popup-close",$o="cancel-open",jo="sibling-open",Go="disabled",Wo="missing",Ho="initial",Yo="imperative-action",Zo="swipe",Ko="window-resize";var Ve=a(g(),1);var Oe=a(g(),1);function wr(){let[,e]=Oe.useState({});return Oe.useCallback(()=>{e({})},[])}var Cr=0;function Xo(e,t="mui"){let r=Ve.useRef(void 0),n=wr(),o=e??r.current;return Ve.useEffect(()=>{r.current==null&&(Cr+=1,r.current=`${t}-${Cr}`,e==null&&n())},[e,t,n]),o}var Er=ye.useId;function Ir(e,t){if(Er!==void 0){let r=Er();return e??(t?`${t}-${r}`:r)}return Xo(e,t)}function re(e){return Ir(e,"base-ui")}var Fr=a(g(),1);function Me(e){Fr.useEffect(e,fr)}var Re=0,mt=class e{static create(){return new e}currentId=Re;start(t,r){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Re,r()},t)}isStarted(){return this.currentId!==Re}clear=()=>{this.currentId!==Re&&(clearTimeout(this.currentId),this.currentId=Re)};disposeEffect=()=>this.clear};function _e(){let e=q(mt.create).current;return Me(e.disposeEffect),e}function bt(e,t){let r=e;for(;r;){if(Ht(r)&&r.matches(t))return r;r=r.assignedSlot??r.parentNode??(Ne(r)?r.host:null)}return null}function gt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var qe=null,bs=globalThis.requestAnimationFrame,yt=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let r=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let o=0;o<r.length;o+=1)r[o]?.(t)};request(t){let r=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),r}cancel(t){let r=t-this.startId;r<0||r>=this.callbacks.length||this.callbacks[r]!==null&&(this.callbacks[r]=null,this.callbacksCount-=1)}},ze=new yt;var ne=class e{static create(){return new e}static request(t){return ze.request(t)}static cancel(t){return ze.cancel(t)}currentId=qe;request(t){this.cancel(),this.currentId=ze.request(()=>{this.currentId=qe,t()})}cancel=()=>{this.currentId!==qe&&(ze.cancel(this.currentId),this.currentId=qe)};disposeEffect=()=>this.cancel};function Sr(){let e=q(ne.create).current;return Me(e.disposeEffect),e}function Nr(e){return e==null?e:"current"in e?e.current:e}var xt=a(g(),1);function Ue(e,t=!1,r=!1,n=!1){let[o,i]=xt.useState(e&&t?"idle":void 0),[s,l]=xt.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&o!=="ending"&&!r&&i("ending"),!e&&!s&&o==="ending"&&i(void 0),I(()=>{if(!e&&s&&o!=="ending"&&r){let d=ne.request(()=>{i("ending")});return()=>{ne.cancel(d)}}},[e,s,o,r]),I(()=>{if(!e||t||o===void 0)return;let d=ne.request(()=>{i(void 0)});return()=>{ne.cancel(d)}},[t,e,o]),I(()=>{if(!e||!t)return;e&&s&&o!=="idle"&&i("starting");let d=ne.request(()=>{i("idle")});return()=>{ne.cancel(d)}},[t,e,s,o]),{mounted:s,setMounted:l,transitionStatus:o}}var Dr=a(g(),1);var Rt=a(Ar(),1);function ht(e,t){return e.getAnimations(t).filter(r=>{let n=r.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var Be=null;function Jo(e){if(!Be){let t=[];Be=t,queueMicrotask(()=>{Be=null,Rt.flushSync(()=>{for(let r of t)r()})})}Be.push(e)}function Lr(e,t=!1,r=!1){let n=Sr();return v((o,i=null)=>{n.cancel();let s=Nr(e);if(s==null)return;let l=s,d=()=>{if(!r){Rt.flushSync(o);return}Jo(()=>{i?.aborted||o()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){o();return}function c(){Promise.all(ht(l).map(u=>u.finished.then(T))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(ht(l).some(p=>p.pending||p.playState!=="finished")){c();return}d()})}if(t){let u=Pe;if(!l.hasAttribute(u)){n.request(c);return}let p=new MutationObserver(()=>{l.hasAttribute(u)||(p.disconnect(),c())});p.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>p.disconnect(),{once:!0});return}n.request(c)})}function Pr(e){let{enabled:t=!0,open:r,ref:n,batch:o=!1,onComplete:i}=e,s=v(i),l=Lr(n,r,o);Dr.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,r,s,l])}var kr=a(g(),1);function Or(e,t){let r=kr.useRef(e),n=v(t);I(()=>{r.current!==e&&n(r.current),r.current=e},[e,n])}var $e=a(g(),1);var Vr="data-valid",Mr="data-invalid";var pe={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},Qo={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},qr={disabled:!1,...Qo},X={valid(e){return e===null?null:e?{[Vr]:""}:{[Mr]:""}}};var ei={invalid:void 0,name:void 0,validityData:{state:pe,errors:[],error:"",value:"",initialValue:null},setValidityData:T,disabled:void 0,setTouched:T,setDirty:T,setFilled:T,setFocused:T,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:qr,registerFieldControl:T,validation:{getValidationProps:(e,t=K)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:T,getInputControl:()=>null,commit:async()=>{},change:T}},vt=$e.createContext(ei);function B(e=!0){let t=$e.useContext(vt);if(t.setValidityData===T&&!e)throw new Error(De(28));return t}function zr(e,t,r,n,o=!0,i){let{registerFieldControl:s}=B(),l=q(()=>Symbol());I(()=>{let d=l.current;if(!o){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:r})},[e,o,n,t,i,s,l,r]),I(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var je=a(g(),1);var ti=je.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:T,validationMode:"onSubmit",submitCountRef:{current:0}});function oe(){return je.useContext(ti)}var Ct=a(g(),1);var Ge=a(g(),1);var wt=Ge.createContext({controlId:void 0,registerControlId:T,resetControlId:T,labelId:void 0,setLabelId:T,messageIds:[],setMessageIds:T,getDescriptionProps:e=>e});function $(){return Ge.useContext(wt)}function Ur(e={}){let{id:t,enabled:r=!0}=e,{controlId:n,registerControlId:o,resetControlId:i}=$(),s=re(),l=q(()=>Symbol()),d=Ct.useRef(!1),c=Ct.useRef(!1),u=v(()=>{!d.current||o===T||(d.current=!1,o(l.current,void 0))});return I(()=>{if(!r||o===T){u();return}let p;if(t!==void 0)c.current=!0,p=t;else if(c.current)p=s;else{i();return}if(p===void 0){u();return}d.current=!0,o(l.current,p)},[t,r,o,i,s,l,u]),I(()=>u,[u]),(r?n:void 0)??t??s}function Br(e,t,r){let{setFocused:n,focusOwnerRef:o}=B(),i=v(s=>{(s?!e:o.current===i)&&(o.current=s&&i,r?.(s),n(s))});return I(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var We=a(g(),1),Et=We.createContext({disabled:!1});function He(){return We.useContext(Et)}var le=a(g(),1);function me(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var It=Object.keys(pe);function ri(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function $r(e,t){let r=null;for(let n of e.keys())if(ri(n,t)){if(!n.validity.valid)return n;r??=n}return r}function jr(e){return{...pe,valid:!e,customError:e}}function Ft(e){return e&&e.validationMessage?[e.validationMessage]:[]}function Gr(e){let{elementRef:t,formRef:r}=oe(),{setValidityData:n,validate:o,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:c,shouldValidateOnChange:u,validationMode:p,registeredFieldIdRef:h}=e,{controlId:y,getDescriptionProps:b}=$(),P=_e(),A=le.useRef(null),F=q(()=>new Map).current,R=le.useRef(0),V=le.useRef(null),z=le.useCallback((k,M)=>(F.set(k,M),()=>{F.delete(k)}),[F]),f=v(()=>{let k=$r(F,t.current);return k&&F.get(k)?.controlRef.current||null}),x=v(async(k,M=!1)=>{R.current+=1;let N=R.current;function Q(m,C=l){let D=h.current??y;if(D==null)return;let S=r.current.fields.get(D);if(!S)return;let H=me(m,C);r.current.fields.set(D,{...S,validityData:H})}function se(m,C){let D=m.valid===!1?C:[];return{value:k,state:m,error:D[0]??"",errors:D,initialValue:i.initialValue}}function ce(m,C){let D=m.validity.customError?m.validationMessage:"",S=C.replace(/\r\n?/g,`
`);m.setCustomValidity(S),V.current=[m,S,D]}function Z(){let m=V.current;V.current=null,m&&(!m[0].willValidate||m[0].validationMessage===m[1])&&m[0].setCustomValidity(m[2])}function L(m,C,D){let S=se(m,C);Q(S,D),n(S)}function ee(m){let C=It.reduce((S,H)=>(S[H]=m.validity[H],S),{}),D=!1;for(let S of It)if(S!=="valid"){if(S==="valueMissing"&&C[S])D=!0;else if(C[S])return C}return D&&!d.current&&(C.valid=!0,C.valueMissing=!1),C}function ae(){return F.size>0?$r(F,t.current):A.current}let j=ae();function ge(){return j=ae(),j?.willValidate?ee(j):jr(!1)}if(M){if(c.valid!==!1||!j)return;if(!j.validity.valueMissing){Z();let m=ae(),C=m?.validity.customError?Ft(m):[];L(jr(C.length>0),C,!1);return}for(let m of It)if(m!=="valid"&&m!=="valueMissing"&&m!=="customError"&&j.validity[m])return}P.clear(),Z();let G=ge(),w=Ft(j),W=u();if(w.length===0||W){let m=Array.from(r.current.fields.values()).reduce((S,H)=>(H.name&&(S[H.name]=H.getValue()),S),{}),C=o(k,m),D;if(typeof C=="object"&&C!==null&&"then"in C){if(G.valid===!1?L(G,w):(p==="onSubmit"||!i.state.customError)&&(G.valid=null,L(G,w)),D=await C,N!==R.current)return;G=ge()}else D=C;w=D?[].concat(D).filter(Boolean):[],w.length>0?(G.valid=!1,G.customError=!0,j?.willValidate&&ce(j,w.join(`
`))):w=Ft(j)}L(G,w)}),_=v((k,M=!1)=>{if(P.clear(),R.current+=1,M)return;let N=u();N&&k!==""&&s?P.start(s,()=>{x(k)}):x(k,!N)}),J=le.useCallback((k,M={})=>te(b(M),c.valid===!1&&!c.disabled&&!k?{"aria-invalid":!0}:K),[b,c.disabled,c.valid]);return le.useMemo(()=>({getValidationProps:J,inputRef:A,registeredInputs:F,registerInput:z,getInputControl:f,commit:x,change:_}),[J,F,z,f,x,_])}function Wr(e,t){let r=re(e);return I(()=>(t(r),()=>{t(n=>n===r?void 0:n)}),[r,t]),r}function Hr(e={}){let{id:t,fallbackControlId:r,native:n=!1,setLabelId:o,focusControl:i}=e,{controlId:s,setLabelId:l}=$(),d=v(y=>{l(y),o?.(y)}),c=Wr(t,d),u=s??r;function p(y){if(i){i(y,u);return}if(!u)return;let b=ni(y.currentTarget,u);Yt(b)&&oi(b)}function h(y){let b=gt(y.nativeEvent);bt(b,"button,input,select,textarea")||(!y.defaultPrevented&&y.detail>1&&y.preventDefault(),!n&&p(y))}return n?{id:c,htmlFor:u,onMouseDown:h}:{id:c,onClick:h,onPointerDown(y){y.preventDefault()}}}function ni(e,t){let r=e.getRootNode();for(;Ne(r);){let n=r.getElementById(t);if(n)return n;r=r.host.getRootNode()}return ir(e).getElementById(t)}function oi(e){e.focus({focusVisible:!0})}var ie={};jt(ie,{Control:()=>rn,Description:()=>tn,Error:()=>Qr,Item:()=>sn,Label:()=>Jr,Root:()=>Xr,Validity:()=>on});var O=a(g(),1);var Ye=a(g(),1),ii=Ye.createContext(void 0);function Yr(e=!1){let t=Ye.useContext(ii);if(!t&&!e)throw new Error(De(86));return t}var fe=a(g(),1);var Zr=a(E(),1),Ze=function(t){let r=re(),[n,o]=fe.useState(r),[i,s]=fe.useState(),[l,d]=fe.useState([]),c=n===void 0?r:n,u=q(()=>new Map),{messageIds:p}=$(),h=v((A,F)=>{let R=u.current;F===void 0?R.delete(A):R.set(A,F),o(V=>{if(R.size===0)return V;let z;for(let f of R.values()){if(f===V)return V;z===void 0&&(z=f)}return z})}),y=v(()=>{u.current.size===0&&o(r)}),b=fe.useCallback(A=>{let F=A["aria-describedby"]?A["aria-describedby"].split(" "):[];return F.push(...p,...l),{...A,"aria-describedby":Array.from(new Set(F)).join(" ")||void 0}},[p,l]),P=fe.useMemo(()=>({controlId:c,registerControlId:h,resetControlId:y,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[c,h,y,i,s,l,d,b]);return(0,Zr.jsx)(wt.Provider,{value:P,children:t.children})};var Ke=a(g(),1);function Kr(e){let{change:t,commit:r,invalid:n,markedDirtyRef:o,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:c}=e,{formRef:u}=oe(),p=Ke.useRef(null),h=Ke.useRef(null),y=Ke.useRef(!1),b=v(()=>{let f=h.current;if(f)return f.getValue?f.getValue():f.value});function P(f){return f.value===void 0?b():f.value}let A=v(()=>{let f=h.current;if(o.current=!0,!f){r(c.value);return}r(P(f))});function F(){let f=h.current;!f||!f.id||u.current.fields.set(f.id,{getValue:b,name:i??f.name,controlRef:f.controlRef,validityData:me(c,n),validate:A})}function R(f=h.current?.id){f&&u.current.fields.delete(f)}function V(f){if(y.current)return;y.current=!0;let x=P(f);d(_=>_.initialValue===x?_:{..._,initialValue:x})}I(()=>{let f=h.current;!f||!f.id||(s(i?void 0:f.name),u.current.fields.set(f.id,{getValue:b,name:i??f.name,controlRef:f.controlRef,validityData:me(c,n),validate:A}))},[u,b,n,i,s,A,c]),I(()=>{let f=u.current.fields;return()=>{let x=h.current?.id;x&&f.delete(x)}},[u]);let z=v((f,x)=>{if(!x){p.current===f&&(p.current=null,t(void 0,!0),R(),h.current=null,s(void 0),l.current=void 0);return}let _=h.current?.id,J=p.current;J&&J!==f&&t(void 0,!0),p.current=f,h.current=x,i||s(x.name),l.current=x.id,_&&_!==x.id&&R(_),V(x),F()});return[A,z]}var Xe=a(E(),1),si=O.forwardRef(function(t,r){let{errors:n,validationMode:o,submitCountRef:i}=oe(),{render:s,className:l,validate:d,validationDebounceTime:c=0,validationMode:u=o,name:p,disabled:h=!1,invalid:y,dirty:b,touched:P,actionsRef:A,style:F,...R}=t,V=Yr(!0)?.disabled,z=v(d||(()=>null)),f=V||h,[x,_]=O.useState(!1),[J,k]=O.useState(!1),[M,N]=O.useState(!1),[Q,se]=O.useState(!1),ce=O.useRef(void 0),Z=b??J,L=P??x,ee=O.useRef(Z),ae=O.useRef(void 0),[j,ge]=O.useState(),G=p??j;I(()=>{b!==void 0&&(ee.current=b)},[b]);let w=v(Te=>{b===void 0&&(Te&&(ee.current=!0),k(Te))}),W=v(Te=>{P===void 0&&_(Te)}),m=v(()=>u==="onChange"||u==="onSubmit"&&i.current>0),C=G&&Object.hasOwn(n,G)?n[G]:null,D=!!(Array.isArray(C)?C.length:C),S=y===!0||D,[H,ot]=O.useState({state:pe,error:"",errors:[],value:null,initialValue:null}),Ut=!S&&(f?null:H.state.valid),Fe=O.useMemo(()=>({disabled:f,touched:L,dirty:Z,valid:Ut,filled:M,focused:Q}),[f,L,Z,Ut,M,Q]),Se=Gr({setValidityData:ot,validate:z,validityData:H,validationDebounceTime:c,invalid:S,markedDirtyRef:ee,state:Fe,shouldValidateOnChange:m,validationMode:u,registeredFieldIdRef:ae}),[Bt,$t]=Kr({change:Se.change,commit:Se.commit,invalid:S,markedDirtyRef:ee,name:p,setRegisteredFieldName:ge,registeredFieldIdRef:ae,setValidityData:ot,validityData:H});O.useImperativeHandle(A,()=>({validate:Bt}),[Bt]);let _n=O.useMemo(()=>({invalid:S,name:G,validityData:H,setValidityData:ot,disabled:f,setTouched:W,setDirty:w,setFilled:N,setFocused:se,focusOwnerRef:ce,validationMode:u,shouldValidateOnChange:m,state:Fe,registerFieldControl:$t,validation:Se}),[S,G,H,f,W,w,N,se,u,m,Fe,$t,Se]),qn=Y("div",t,{ref:r,state:Fe,props:R,stateAttributesMapping:X});return(0,Xe.jsx)(vt.Provider,{value:_n,children:qn})}),Xr=O.forwardRef(function(t,r){return(0,Xe.jsx)(Ze,{children:(0,Xe.jsx)(si,{...t,ref:r})})});var ve=a(g(),1);var Jr=ve.forwardRef(function(t,r){let{render:n,className:o,style:i,id:s,nativeLabel:l=!0,...d}=t,c=B(!1),u=He(),{labelId:p}=$(),h={...c.state,disabled:c.disabled||u.disabled},y=ve.useRef(null),b=Hr({id:p??s,native:l});return Y("label",t,{ref:[r,y],state:h,props:[b,d],stateAttributesMapping:X})});var be=a(g(),1);var St=a(E(),1),ai={...X,...Rr},Qr=be.forwardRef(function(t,r){let{render:n,id:o,className:i,match:s,style:l,...d}=t,c=re(o),{validityData:u,state:p,name:h}=B(!1),{setMessageIds:y}=$(),{errors:b}=oe(),P=h&&Object.hasOwn(b,h)?b[h]:null,A=!!(Array.isArray(P)?P.length:P),F=typeof s=="string",R=!1;s===!0?R=!0:p.disabled?R=!1:F?R=!!u.state[s]:R=A||u.state.valid===!1;let{mounted:V,transitionStatus:z,setMounted:f}=Ue(R);I(()=>{if(!(!R||!c))return y(L=>L.concat(c)),()=>{y(L=>L.filter(ee=>ee!==c))}},[R,c,y]);let x=be.useRef(null),[_,J]=be.useState(null),[k,M]=be.useState(null),N=u.error;!F&&A?N=P:u.errors.length>1&&(N=u.errors);let Q=N;Array.isArray(N)&&(Q=N.length>1?(0,St.jsx)("ul",{children:N.map(L=>(0,St.jsx)("li",{children:L},L))}):N[0]);let se=Array.isArray(N)?JSON.stringify(N):N;R&&se!==k&&(M(se),J(Q)),Pr({open:R,ref:x,onComplete(){R||f(!1)}});let ce={...p,transitionStatus:z},Z=Y("div",t,{ref:[r,x],state:ce,props:[{id:c,children:R?Q:_},d],stateAttributesMapping:ai,enabled:V});return V?Z:null});var en=a(g(),1);var tn=en.forwardRef(function(t,r){let{render:n,id:o,className:i,style:s,...l}=t,d=re(o),c=B(!1),u=He(),{setMessageIds:p}=$(),h={...c.state,disabled:c.disabled||u.disabled};return I(()=>{if(d)return p(b=>b.concat(d)),()=>{p(b=>b.filter(P=>P!==d))}},[d,p]),Y("p",t,{ref:r,state:h,props:[{id:d},l],stateAttributesMapping:X})});var Je=a(g(),1);var rn=Je.forwardRef(function(t,r){let{render:n,className:o,id:i,name:s,value:l,disabled:d=!1,onValueChange:c,defaultValue:u,autoFocus:p=!1,style:h,...y}=t,{state:b,name:P,disabled:A,setTouched:F,setDirty:R,validityData:V,setFilled:z,validationMode:f,validation:x}=B(),{clearErrors:_,elementRef:J,submitCountRef:k}=oe(),M=A||d,N=P??s,Q={...b,disabled:M},{labelId:se}=$(),ce=Ur({id:i}),Z=l!==void 0,L=l==null?void 0:String(l),ee=v(()=>x.inputRef.current?.value);zr(x.inputRef,ce,L,ee,!M,s),I(()=>{let w=L??x.inputRef.current?.value;w!==void 0&&z(w!=="")},[L,u,x.inputRef,z]),Or(L,()=>{L!==void 0&&(_(N),R(L!==(V.initialValue??"")),x.change(L))});let ae=Je.useRef(null),j=Br(M,ae),ge=_e();return Y("input",t,{ref:[r,ae],state:Q,props:[{id:ce,disabled:M,name:N,ref:x.inputRef,"aria-labelledby":se,autoFocus:p,...Z?{value:l}:{defaultValue:u},onChange(w){let W=w.currentTarget.value,m=vr(ke.none,w.nativeEvent);c?.(W,m),!Z&&(R(W!==(V.initialValue??"")),z(W!==""),!w.nativeEvent.defaultPrevented&&!m.isCanceled&&(_(N),x.change(W)))},onFocus(){j(!0)},onBlur(w){if(F(!0),j(!1),f==="onBlur"){let W=w.currentTarget.value;x.commit(W),Z&&queueMicrotask(()=>{let m=x.inputRef.current?.value;m!==void 0&&m!==W&&m!==(V.initialValue??"")&&x.commit(m)})}},onKeyDown(w){if(w.currentTarget.tagName==="INPUT"&&w.key==="Enter"){F(!0);let W=w.currentTarget.value,m=w.currentTarget.form;if(m&&m===J.current&&!w.defaultPrevented){let C=w.currentTarget,D=k.current;ge.start(0,()=>{k.current===D&&x.commit(C.value)})}else x.commit(W)}}},y,w=>x.getValidationProps(M,w)],stateAttributesMapping:X})});var we=a(g(),1);var nn=a(E(),1),on=function(t){let{children:r}=t,{validityData:n,invalid:o}=B(!1),i=we.useMemo(()=>me(n,o),[n,o]),s=i.state.valid===!1,{transitionStatus:l}=Ue(s),d=we.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,nn.jsx)(we.Fragment,{children:r(d)})};var Qe=a(g(),1);var Tt=a(E(),1),sn=Qe.forwardRef(function(t,r){let{render:n,className:o,style:i,disabled:s=!1,...l}=t,{state:d,disabled:c}=B(!1),u=c||s,p={...d,disabled:u},h=Qe.useMemo(()=>({disabled:u}),[u]),y=Y("div",t,{ref:r,state:p,props:l,stateAttributesMapping:X});return(0,Tt.jsx)(Ze,{children:(0,Tt.jsx)(Et.Provider,{value:h,children:y})})});var an=a(g(),1);var ln=a(E(),1),At=an.forwardRef(function(t,r){return(0,ln.jsx)(ie.Control,{ref:r,...t})});function un(e){return Y(e.defaultTagName??"div",e,e)}if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}var et={"box-sizing":"kgxacW-box-sizing"};if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}var cn={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"};var Rn=a(g(),1);if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var dn={input:"d-Zr1W-input"};var bn=a(g(),1);if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var ue={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"};var tt=a(g(),1),mn=a(E(),1),fn=(0,tt.createContext)(null);function pn(){return(0,tt.useContext)(fn)}function Nt({type:e,children:t}){return t==null?null:(0,mn.jsx)(fn.Provider,{value:e,children:t})}var Ce=a(E(),1),gn=(0,bn.forwardRef)(function({className:t,children:r,visuallyDisabled:n,size:o="default",isBorderless:i,prefix:s,suffix:l,...d},c){return(0,Ce.jsxs)("div",{ref:c,className:U(et["box-sizing"],ue["input-layout"],ue[`is-size-${o}`],n&&ue["is-disabled"],i&&ue["is-borderless"],t),...d,children:[(0,Ce.jsx)(Nt,{type:"prefix",children:s}),r,(0,Ce.jsx)(Nt,{type:"suffix",children:l})]})});var yn=a(g(),1);var xn=a(E(),1),Lt=(0,yn.forwardRef)(function({type:t,padding:r="default",className:n,...o},i){let s=pn(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,xn.jsx)("div",{ref:i,className:U(ue["input-layout-slot"],ue[`is-${l}`],r!=="default"&&ue[`is-padding-${r}`],n),...o})});Lt.displayName="InputLayout.Slot";var hn=Object.assign(gn,{Slot:Lt});var Dt=a(E(),1),Pt=(0,Rn.forwardRef)(function({className:t,size:r="default",prefix:n,suffix:o,style:i,...s},l){return(0,Dt.jsx)(hn,{className:U(cn["outset-ring--focus-within"],t),style:i,size:r,visuallyDisabled:s.disabled,prefix:n,suffix:o,children:(0,Dt.jsx)(At,{ref:l,className:dn.input,...s})})});var wn=a(g(),1);var vn=a(g(),1);if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var rt={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"};var li=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,kt=(0,vn.forwardRef)(function({direction:t,gap:r="initial",align:n="initial",justify:o="initial",wrap:i,render:s,...l},d){let c=U(rt.stack,rt[`is-direction-${t}`],rt[`is-${i}`]),u={"--wp-ui-stack-gap":li(r),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":o};return un({render:s,ref:d,props:te({style:u,className:c},l)})});var Ot=a(E(),1),ui=e=>(0,Ot.jsx)(kt,{...e,direction:"column",gap:2}),Cn=(0,wn.forwardRef)(function({className:t,render:r=ui,...n},o){return(0,Ot.jsx)(ie.Root,{ref:o,className:U(et["box-sizing"],t),render:r,...n})});var En=a(g(),1);if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}var Ee={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"};var Fn=a(E(),1),In=(0,En.forwardRef)(function({className:t,variant:r,...n},o){return(0,Fn.jsx)(ie.Label,{ref:o,className:U(Ee.label,r&&Ee[`is-${r}`],t),...n})});var Sn=a(g(),1);var An=a(E(),1),Tn=(0,Sn.forwardRef)(function({className:t,...r},n){return(0,An.jsx)(ie.Description,{ref:n,className:U(Ee.description,t),...r})});var nt=a(g(),1);if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}var Vt={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"};var Mt=a(E(),1),ci=(e,t)=>function(n){return typeof e=="function"?e(te(n,t)):(0,nt.cloneElement)(e,te(n,t))},Nn=(0,nt.forwardRef)(function({className:t,defaultValue:r,disabled:n,onValueChange:o,render:i,rows:s=4,style:l,value:d,...c},u){return(0,Mt.jsx)(Pt,{className:U(Vt.wrapper,t),style:l,render:ci(i||(p=>(0,Mt.jsx)("textarea",{...p})),{className:Vt.textarea,ref:u,rows:s,...c}),value:d,defaultValue:r,onValueChange:o,disabled:n})});var Ie=a(E(),1);function Ln({className:e,label:t,description:r,children:n}){return(0,Ie.jsxs)(Cn,{className:e,children:[(0,Ie.jsx)(In,{children:t}),n,r&&(0,Ie.jsx)(Tn,{children:r})]})}var Dn=a(g(),1);var _t=a(E(),1),qt=(0,Dn.forwardRef)(function({className:t,label:r,description:n,...o},i){return(0,_t.jsx)(Ln,{className:t,label:r,description:n,children:(0,_t.jsx)(Nn,{ref:i,...o})})});var On=a(E()),Pn=e=>e?(0,zt.decodeEntities)(e):"",kn={getValue:({item:e})=>Pn(e.description),render:({item:e})=>e.description?(0,zt.decodeEntities)(e.description):void 0,Edit:({data:e,field:t,onChange:r})=>(0,On.jsx)(qt,{label:t.label,value:Pn(e.description),onValueChange:n=>r({description:n}),rows:5,description:typeof t.description=="string"?t.description:void 0})};var Vn=a(st()),Mn={render:({item:e})=>(0,Vn.decodeEntities)(e.name)};var Tc=[Object.assign({id:"description"},kn),Object.assign({id:"name"},Mn)];export{Tc as default};
