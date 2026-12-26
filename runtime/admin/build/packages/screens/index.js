import '__i18n__';
var ce=Object.create;var $=Object.defineProperty;var de=Object.getOwnPropertyDescriptor;var le=Object.getOwnPropertyNames;var ue=Object.getPrototypeOf,pe=Object.prototype.hasOwnProperty;var h=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var me=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of le(t))!pe.call(e,s)&&s!==n&&$(e,s,{get:()=>t[s],enumerable:!(r=de(t,s))||r.enumerable});return e};var x=(e,t,n)=>(n=e!=null?ce(ue(e)):{},me(t||!e||!e.__esModule?$(n,"default",{value:e,enumerable:!0}):n,e));var B=h((ke,j)=>{"use strict";j.exports=window.React});var q=h((_e,M)=>{"use strict";M.exports=window.ReactDOM});var J=h(F=>{"use strict";var H=q();F.createRoot=H.createRoot,F.hydrateRoot=H.hydrateRoot;var Re});var z=h((Ae,U)=>{"use strict";U.exports=window.wp.apiFetch});var Q=h((Ee,X)=>{"use strict";X.exports=window.wp.components});var N=h((Le,K)=>{"use strict";K.exports=window.ReactJSXRuntime});var a=x(B(),1),ee=x(J(),1),v=x(z(),1),y=x(Q(),1);import{DataForm as ye}from"@spacepress-admin/dataviews";import{DataViews as ge,useView as we}from"@spacepress-admin/views";function R(e,t){return t?t.split(".").reduce((n,r)=>n!==null&&typeof n=="object"?n[r]:void 0,e):e}function G(e,t){let n=R(t,e.items);if(!Array.isArray(n))throw new Error(`The ${e.ability} output has no list at "${e.items??""}".`);return n.filter(r=>r!==null&&typeof r=="object")}var fe=/^\{item\.([A-Za-z0-9_.]+)\}$/;function W(e,t){let n=r=>{if(typeof r=="string"){let s=fe.exec(r);return s?R(t,s[1]):r}return Array.isArray(r)?r.map(n):r!==null&&typeof r=="object"?Object.fromEntries(Object.entries(r).map(([s,d])=>[s,n(d)])):r};return n(e.input??{})}function A(e){let t=`/wp-abilities/v1/abilities/${e.ability}/run`,n=e.input??{};if(Object.keys(n).length===0)return t;let r=new URLSearchParams,s=(d,l)=>{if(l!=null)if(typeof l=="object")for(let[c,f]of Object.entries(l))s(`${d}[${c}]`,f);else r.append(d,String(l))};for(let[d,l]of Object.entries(n))s(`input[${d}]`,l);return`${t}?${r.toString()}`}function Y(e){return e==="array"?"text":e??"text"}function S(e){return e==null?"\u2014":Array.isArray(e)?e.map(S).join(`
`):typeof e=="object"?JSON.stringify(e):String(e)}function Z(e,t){if(!t?.field)return e;let n=t.direction==="desc"?-1:1;return[...e].sort((r,s)=>{let d=r[t.field],l=s[t.field];return typeof d=="number"&&typeof l=="number"?(d-l)*n:S(d).localeCompare(S(l))*n})}if(!document.head.querySelector("style[data-wp-hash='23ab78c115']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23ab78c115"),e.appendChild(document.createTextNode(`.spacepress-admin-screen {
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
`)),document.head.appendChild(e)}var o=x(N(),1);function I(e){return e&&typeof e=="object"&&"message"in e?String(e.message):String(e)}function be(e){return(0,v.default)({path:`/spacepress-admin/v1/screens/${encodeURIComponent(e)}`})}function te(e,t){let n=W(e,t),r=e.method??"POST",s=`/wp-abilities/v1/abilities/${e.ability}/run`;return r==="POST"?(0,v.default)({path:s,method:r,data:{input:n}}):(0,v.default)({path:A({ability:e.ability,input:n,fields:[]}),method:r})}function ne(e){return e.map(t=>({id:t.id,label:t.label??t.id,description:t.description,type:Y(t.type),elements:t.elements,enableGlobalSearch:t.type===void 0||t.type==="text",filterBy:!1,getValue:({item:n})=>n[t.id],render:({item:n})=>(0,o.jsx)("span",{className:"spacepress-admin-screen__value",children:S(n[t.id])})}))}function D({state:e}){return e.kind==="error"?(0,o.jsx)("div",{role:"alert",children:(0,o.jsx)(y.Notice,{status:"error",isDismissible:!1,children:e.message})}):(0,o.jsxs)("div",{role:"status",children:[(0,o.jsx)(y.Spinner,{})," Loading\u2026"]})}function Se({screen:e,setNotice:t}){let n=e.view,[r,s]=(0,a.useState)({kind:"loading"}),[d,l]=(0,a.useState)(0),[c,f]=(0,a.useState)(null);(0,a.useEffect)(()=>{let i=!0;return(0,v.default)({path:A(n)}).then(u=>i&&s({kind:"ready",value:G(n,u)})).catch(u=>i&&s({kind:"error",message:I(u)})),()=>{i=!1}},[n,d]);let g=(0,a.useRef)(null);(0,a.useEffect)(()=>{let i=g.current;d&&i&&i.ownerDocument.activeElement===i.ownerDocument.body&&i.focus({preventScroll:!0})},[d,r]);let m=(0,a.useMemo)(()=>ne(n.fields),[n]),p=(0,a.useMemo)(()=>({type:"table",perPage:20,fields:n.fields.map(i=>i.id),...n.layout}),[n]),[b,k]=(0,a.useState)({page:1,search:""}),{view:_,updateView:re,isModified:ie,resetToDefault:se}=we({kind:"firstScreen",name:e.id,slug:"all",defaultView:p,queryParams:b,onChangeQueryParams:({page:i=1,search:u=""})=>{k(w=>({page:u!==w.search?1:i,search:u}))}}),E=(0,a.useCallback)(async(i,u)=>{try{await te(i,u),t({status:"success",text:`${i.label}: done.`}),l(w=>w+1)}catch(w){t({status:"error",text:I(w)})}},[t]),ae=(0,a.useMemo)(()=>e.actions.map(i=>({id:i.id,label:i.label,isDestructive:i.destructive,callback:u=>{let w=u[0];i.confirm?f({action:i,item:w}):E(i,w)}})),[e.actions,E]),O=(0,a.useMemo)(()=>n.fields.filter(i=>i.type===void 0||i.type==="text"),[n]),C=(_.search??"").toLowerCase(),T=_.sort,L=(0,a.useMemo)(()=>r.kind!=="ready"?[]:Z(C?r.value.filter(i=>O.some(u=>S(i[u.id]).toLowerCase().includes(C))):r.value,T),[r,C,T,O]);if(r.kind!=="ready")return(0,o.jsx)(D,{state:r});let P=_.perPage??20,V=_.page??1,oe=n.id??"id";return(0,o.jsxs)("div",{ref:g,tabIndex:-1,children:[(0,o.jsx)(ge,{data:L.slice((V-1)*P,V*P),fields:m,view:_,onChangeView:re,onReset:ie?()=>{se(),k(i=>({...i,page:1}))}:!1,actions:ae,getItemId:i=>String(R(i,oe)),defaultLayouts:{table:{}},paginationInfo:{totalItems:L.length,totalPages:Math.max(1,Math.ceil(L.length/P))}}),c&&(0,o.jsxs)(y.Modal,{title:c.action.label,onRequestClose:()=>f(null),size:"small",children:[(0,o.jsx)("p",{children:c.action.confirm}),(0,o.jsxs)("div",{className:"spacepress-admin-screen__confirm",children:[(0,o.jsx)(y.Button,{variant:"tertiary",onClick:()=>f(null),children:"Cancel"}),(0,o.jsx)(y.Button,{variant:"primary",isDestructive:c.action.destructive,onClick:()=>{let{action:i,item:u}=c;f(null),E(i,u)},children:c.action.label})]})]})]})}function he({screen:e,setNotice:t}){let n=e.form,[r,s]=(0,a.useState)({kind:"loading"}),[d,l]=(0,a.useState)({}),[c,f]=(0,a.useState)(!1);(0,a.useEffect)(()=>{let p=!0;return(0,v.default)({path:A(n)}).then(b=>{let k=R(b,n.item)??{};p&&(l(k),s({kind:"ready",value:k}))}).catch(b=>p&&s({kind:"error",message:I(b)})),()=>{p=!1}},[n]);let g=(0,a.useMemo)(()=>ne(n.fields).map(p=>({...p,render:void 0})),[n]);if(r.kind!=="ready")return(0,o.jsx)(D,{state:r});let m=n.submit;return(0,o.jsxs)("form",{className:"spacepress-admin-screen__form",onSubmit:p=>{p.preventDefault(),!(!m||c)&&(f(!0),te(m,d).then(()=>t({status:"success",text:"Saved."})).catch(b=>t({status:"error",text:I(b)})).finally(()=>f(!1)))},children:[(0,o.jsx)(ye,{data:d,fields:g,form:n.layout??{fields:n.fields.map(p=>p.id)},onChange:p=>l({...d,...p})}),m&&(0,o.jsx)(y.Button,{variant:"primary",type:"submit",isBusy:c,disabled:c,children:m.label})]})}function xe({id:e,host:t,frame:n=(r,s)=>s}){let[r,s]=(0,a.useState)({kind:"loading"}),[d,l]=(0,a.useState)(null);if((0,a.useEffect)(()=>{let g=!0;return s({kind:"loading"}),be(e).then(m=>g&&s({kind:"ready",value:m})).catch(m=>g&&s({kind:"error",message:I(m)})),()=>{g=!1}},[e]),r.kind!=="ready")return n(null,(0,o.jsx)(D,{state:r}));let c=r.value,f=Array.isArray(c.data)?c.data:c.data==null?[]:[c.data];return n(c,(0,o.jsxs)("div",{className:`spacepress-admin-screen spacepress-admin-screen--${t}`,"data-screen":c.id,children:[d&&(0,o.jsx)(y.Notice,{status:d.status,onRemove:()=>l(null),children:d.text}),f.map((g,m)=>(0,o.jsx)("p",{className:"spacepress-admin-screen__summary",children:S(g)},m)),c.view&&(0,o.jsx)(Se,{screen:c,setNotice:l},c.id),c.form&&(0,o.jsx)(he,{screen:c,setNotice:l})]}))}function Oe(e,{id:t}){e&&(0,ee.createRoot)(e).render((0,o.jsx)(xe,{id:t,host:"classic"}))}export{xe as ScreenBody,W as actionInput,R as at,S as display,be as fetchScreen,Y as fieldType,G as items,Oe as mountClassic,A as readPath,te as runAction,Z as sorted};
