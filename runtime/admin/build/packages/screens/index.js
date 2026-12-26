import '__i18n__';
var Ie=Object.create;var G=Object.defineProperty;var Re=Object.getOwnPropertyDescriptor;var _e=Object.getOwnPropertyNames;var Ce=Object.getPrototypeOf,Pe=Object.prototype.hasOwnProperty;var S=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Ve=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _e(t))!Pe.call(e,s)&&s!==n&&G(e,s,{get:()=>t[s],enumerable:!(i=Re(t,s))||i.enumerable});return e};var v=(e,t,n)=>(n=e!=null?Ie(Ce(e)):{},Ve(t||!e||!e.__esModule?G(n,"default",{value:e,enumerable:!0}):n,e));var $=S((qe,W)=>{"use strict";W.exports=window.React});var Z=S((ze,Y)=>{"use strict";Y.exports=window.ReactDOM});var ee=S(j=>{"use strict";var K=Z();j.createRoot=K.createRoot,j.hydrateRoot=K.hydrateRoot;var Je});var ne=S((Xe,te)=>{"use strict";te.exports=window.wp.apiFetch});var B=S((Qe,re)=>{"use strict";re.exports=window.wp.components});var _=S((We,ce)=>{"use strict";ce.exports=window.ReactJSXRuntime});var c=v($(),1),pe=v(ee(),1),k=v(ne(),1),g=v(B(),1);import{DataForm as De}from"@spacepress-admin/dataviews";import{DataViews as Te,useView as Oe}from"@spacepress-admin/views";function R(e,t){return t?t.split(".").reduce((n,i)=>n!==null&&typeof n=="object"?n[i]:void 0,e):e}function ie(e,t){let n=R(t,e.items);if(!Array.isArray(n))throw new Error(`The ${e.ability} output has no list at "${e.items??""}".`);return n.filter(i=>i!==null&&typeof i=="object")}var Ee=/^\{item\.([A-Za-z0-9_.]+)\}$/;function se(e,t){let n=i=>{if(typeof i=="string"){let s=Ee.exec(i);return s?R(t,s[1]):i}return Array.isArray(i)?i.map(n):i!==null&&typeof i=="object"?Object.fromEntries(Object.entries(i).map(([s,a])=>[s,n(a)])):i};return n(e.input??{})}function E(e){let t=`/wp-abilities/v1/abilities/${e.ability}/run`,n=e.input??{};if(Object.keys(n).length===0)return t;let i=new URLSearchParams,s=(a,o)=>{if(o!=null)if(typeof o=="object")for(let[m,d]of Object.entries(o))s(`${a}[${m}]`,d);else i.append(a,String(o))};for(let[a,o]of Object.entries(n))s(`input[${a}]`,o);return`${t}?${i.toString()}`}function oe(e){return e==="array"?"text":e??"text"}function h(e){return e==null?"\u2014":Array.isArray(e)?e.map(h).join(`
`):typeof e=="object"?JSON.stringify(e):String(e)}function ae(e,t){if(!t?.field)return e;let n=t.direction==="desc"?-1:1;return[...e].sort((i,s)=>{let a=i[t.field],o=s[t.field];return typeof a=="number"&&typeof o=="number"?(a-o)*n:h(a).localeCompare(h(o))*n})}if(!document.head.querySelector("style[data-wp-hash='4a8ab3f32c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","4a8ab3f32c"),e.appendChild(document.createTextNode(`.spacepress-admin-screen {
  gap: var(--wpds-dimension-gap-lg, 16px);
  min-width: 0;
  display: grid;
  container-type: inline-size;
}

.spacepress-admin-screen__value {
  white-space: pre-line;
}

.spacepress-admin-screen__summary {
  margin: 0;
}

.spacepress-admin-screen__form {
  gap: 16px;
  max-width: 760px;
  display: grid;
}

.spacepress-admin-screen__confirm {
  justify-content: flex-end;
  gap: 8px;
  display: flex;
}

.spacepress-admin-screen--classic {
  background: var(--wpds-color-background-surface-neutral-strong, #fff);
  border: 1px solid var(--wpds-color-stroke-surface-neutral, #c3c4c7);
  border-radius: var(--wpds-border-radius-sm, 2px);
  margin-top: 16px;
  padding: 0 0 8px;
}

.spacepress-admin-screen--classic .dataviews-wrapper {
  background: none;
}

@container (width <= 480px) {
  .spacepress-admin-screen .dataviews-view-table .dataviews-view-table__primary-column-content, .spacepress-admin-screen .dataviews-view-table .dataviews-view-table__cell-content-wrapper {
    min-width: 6ch;
  }

  .spacepress-admin-screen .dataviews-view-table .dataviews-view-table__actions-column {
    padding-inline: 8px;
  }

  .spacepress-admin-screen .dataviews-view-table .dataviews-item-actions button.dataviews-all-actions-button {
    width: 44px;
    height: 44px;
  }

  .spacepress-admin-screen .dataviews-view-table .spacepress-admin-screen__value {
    overflow-wrap: anywhere;
  }
}

.spacepress-admin-view-header {
  overflow-wrap: anywhere;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-block: 4px 12px;
  display: flex;
}
`)),document.head.appendChild(e)}var le=v($(),1),ue=v(B(),1),C=v(_(),1),de=["page","canvas","widget"],A=new Map,N=new Set;function Ae(e){return N.add(e),()=>{N.delete(e)}}function Ne(e,t,n=de){if(!/^[a-z0-9][a-z0-9-]*$/.test(e)||!n.length||n.some(o=>!de.includes(o)))throw new Error("Specify a screen id and at least one placement.");let i=n.map(o=>o+"/"+e),s=i.find(o=>A.has(o));if(s)throw new Error("A view is already registered for "+s);for(let o of i)A.set(o,t);for(let o of N)o();let a=!1;return()=>{if(!a){a=!0;for(let o of i)A.delete(o);for(let o of N)o()}}}function M(e,t){return(0,le.useSyncExternalStore)(Ae,()=>A.get(t+"/"+e))}function Le({title:e,children:t}){return(0,C.jsxs)("div",{className:"spacepress-admin-view-header",children:[(0,C.jsx)("strong",{children:e}),t]})}function Fe({view:e,action:t,row:n,children:i}){if(e.placement==="widget"||!e.rows.includes(n))return null;let s=e.actions.find(a=>a.id===t);return s?(0,C.jsx)(ue.Button,{variant:"secondary",isDestructive:s.destructive,disabled:e.busy,onClick:()=>e.run(t,n),children:i??s.label}):null}var l=v(_(),1);function P(e){return e&&typeof e=="object"&&"message"in e?String(e.message):String(e)}function $e(e){return(0,k.default)({path:`/spacepress-admin/v1/screens/${encodeURIComponent(e)}`})}function me(e,t){let n=se(e,t),i=e.method??"POST",s=`/wp-abilities/v1/abilities/${e.ability}/run`;return i==="POST"?(0,k.default)({path:s,method:i,data:{input:n}}):(0,k.default)({path:E({ability:e.ability,input:n,fields:[]}),method:i})}function fe(e){return e.map(t=>({id:t.id,label:t.label??t.id,description:t.description,type:oe(t.type),elements:t.elements,enableGlobalSearch:t.type===void 0||t.type==="text",filterBy:!1,getValue:({item:n})=>n[t.id],render:({item:n})=>(0,l.jsx)("span",{className:"spacepress-admin-screen__value",children:h(n[t.id])})}))}function H({state:e}){return e.kind==="error"?(0,l.jsx)("div",{role:"alert",children:(0,l.jsx)(g.Notice,{status:"error",isDismissible:!1,children:e.message})}):(0,l.jsxs)("div",{role:"status",children:[(0,l.jsx)(g.Spinner,{})," Loading\u2026"]})}function je({placement:e,screen:t,setNotice:n}){let i=M(t.id,e),s=(0,c.useRef)(!1),a=(0,c.useRef)([]),[o,m]=(0,c.useState)(!1),d=t.view,[y,f]=(0,c.useState)({kind:"loading"}),[p,x]=(0,c.useState)(0),[w,V]=(0,c.useState)(null);(0,c.useEffect)(()=>{let r=!0;return(0,k.default)({path:E(d)}).then(u=>{r&&(a.current=ie(d,u),f({kind:"ready",value:a.current}))}).catch(u=>r&&f({kind:"error",message:P(u)})).finally(()=>{r&&(s.current=!1,m(!1))}),()=>{a.current=[],r=!1}},[d,p]);let q=(0,c.useRef)(null);(0,c.useEffect)(()=>{let r=q.current;p&&r&&r.ownerDocument.activeElement===r.ownerDocument.body&&r.focus({preventScroll:!0})},[p,y]);let ye=(0,c.useMemo)(()=>fe(d.fields),[d]),ge=(0,c.useMemo)(()=>({type:"table",perPage:20,fields:d.fields.map(r=>r.id),...d.layout}),[d]),[we,z]=(0,c.useState)({page:1,search:""}),{view:I,updateView:be,isModified:ve,resetToDefault:xe}=Oe({kind:"firstScreen",name:t.id,slug:"all",defaultView:ge,queryParams:we,onChangeQueryParams:({page:r=1,search:u=""})=>{z(b=>({page:u!==b.search?1:r,search:u}))}}),L=(0,c.useCallback)(async(r,u)=>{if(!(s.current||!a.current.includes(u))){s.current=!0,m(!0);try{await me(r,u),n({status:"success",text:`${r.label}: done.`}),x(b=>b+1)}catch(b){n({status:"error",text:P(b)}),s.current=!1,m(!1)}}},[n]),F=(0,c.useCallback)((r,u)=>{s.current||!a.current.includes(u)||(r.confirm||r.destructive?V({action:r,item:u}):L(r,u))},[L]),he=(0,c.useMemo)(()=>t.actions.map(r=>({id:r.id,label:r.label,isDestructive:r.destructive,callback:u=>{u[0]&&F(r,u[0])}})),[t.actions,F]),J=(0,c.useMemo)(()=>d.fields.filter(r=>r.type===void 0||r.type==="text"),[d]),D=(I.search??"").toLowerCase(),U=I.sort,T=(0,c.useMemo)(()=>y.kind!=="ready"?[]:ae(D?y.value.filter(r=>J.some(u=>h(r[u.id]).toLowerCase().includes(D))):y.value,U),[y,D,U,J]);if(y.kind!=="ready")return(0,l.jsx)(H,{state:y});let O=I.perPage??20,X=I.page??1,Se=d.id??"id",Q=(0,l.jsx)(Te,{data:T.slice((X-1)*O,X*O),fields:ye,view:I,onChangeView:be,onReset:ve?()=>{xe(),z(r=>({...r,page:1}))}:!1,actions:he,getItemId:r=>String(R(r,Se)),defaultLayouts:{table:{}},paginationInfo:{totalItems:T.length,totalPages:Math.max(1,Math.ceil(T.length/O))}});return(0,l.jsxs)("div",{ref:q,tabIndex:-1,"aria-busy":o,children:[i?(0,l.jsx)(i,{placement:e,rows:y.value,busy:o,actions:t.actions.map(({id:r,label:u,destructive:b})=>({id:r,label:u,destructive:b})),refresh:()=>{s.current||(s.current=!0,m(!0),x(r=>r+1))},run:(r,u)=>{let b=t.actions.find(ke=>ke.id===r);b&&F(b,u)},children:Q}):Q,w&&(0,l.jsxs)(g.Modal,{title:w.action.label,onRequestClose:()=>V(null),size:"small",children:[(0,l.jsx)("p",{children:w.action.confirm||w.action.label+"?"}),(0,l.jsxs)("div",{className:"spacepress-admin-screen__confirm",children:[(0,l.jsx)(g.Button,{variant:"tertiary",onClick:()=>V(null),children:"Cancel"}),(0,l.jsx)(g.Button,{variant:"primary",isDestructive:w.action.destructive,onClick:()=>{let{action:r,item:u}=w;V(null),L(r,u)},children:w.action.label})]})]})]})}function Be({screen:e,setNotice:t}){let n=e.form,[i,s]=(0,c.useState)({kind:"loading"}),[a,o]=(0,c.useState)({}),[m,d]=(0,c.useState)(!1);(0,c.useEffect)(()=>{let p=!0;return(0,k.default)({path:E(n)}).then(x=>{let w=R(x,n.item)??{};p&&(o(w),s({kind:"ready",value:w}))}).catch(x=>p&&s({kind:"error",message:P(x)})),()=>{p=!1}},[n]);let y=(0,c.useMemo)(()=>fe(n.fields).map(p=>({...p,render:void 0})),[n]);if(i.kind!=="ready")return(0,l.jsx)(H,{state:i});let f=n.submit;return(0,l.jsxs)("form",{className:"spacepress-admin-screen__form",onSubmit:p=>{p.preventDefault(),!(!f||m)&&(d(!0),me(f,a).then(()=>t({status:"success",text:"Saved."})).catch(x=>t({status:"error",text:P(x)})).finally(()=>d(!1)))},children:[(0,l.jsx)(De,{data:a,fields:y,form:n.layout??{fields:n.fields.map(p=>p.id)},onChange:p=>o({...a,...p})}),f&&(0,l.jsx)(g.Button,{variant:"primary",type:"submit",isBusy:m,disabled:m,children:f.label})]})}function Me({id:e,host:t,placement:n="page",frame:i=(s,a)=>a}){let[s,a]=(0,c.useState)({kind:"loading"}),[o,m]=(0,c.useState)(null);if((0,c.useEffect)(()=>{let f=!0;return a({kind:"loading"}),$e(e).then(p=>f&&a({kind:"ready",value:p})).catch(p=>f&&a({kind:"error",message:P(p)})),()=>{f=!1}},[e]),s.kind!=="ready")return i(null,(0,l.jsx)(H,{state:s}));let d=s.value,y=Array.isArray(d.data)?d.data:d.data==null?[]:[d.data];return i(d,(0,l.jsxs)("div",{className:`spacepress-admin-screen spacepress-admin-screen--${t}`,"data-screen":d.id,children:[o&&(0,l.jsx)(g.Notice,{status:o.status,onRemove:()=>m(null),children:o.text}),y.map((f,p)=>(0,l.jsx)("p",{className:"spacepress-admin-screen__summary",children:h(f)},p)),d.view&&(0,l.jsx)(je,{placement:n,screen:d,setNotice:m},d.id),d.form&&(0,l.jsx)(Be,{screen:d,setNotice:m})]}))}function rt(e,{id:t}){e&&(0,pe.createRoot)(e).render((0,l.jsx)(Me,{id:t,host:"classic"}))}export{Me as ScreenBody,Fe as ViewAction,Le as ViewHeader,se as actionInput,R as at,h as display,$e as fetchScreen,oe as fieldType,ie as items,rt as mountClassic,E as readPath,Ne as registerView,me as runAction,ae as sorted,M as useViewComponent};
