import '__i18n__';
var Pt=Object.create;var lt=Object.defineProperty;var Vt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var Ht=Object.getPrototypeOf,jt=Object.prototype.hasOwnProperty;var S=(t,o)=>()=>(o||t((o={exports:{}}).exports,o),o.exports);var Bt=(t,o,i,e)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of At(o))!jt.call(t,n)&&n!==i&&lt(t,n,{get:()=>o[n],enumerable:!(e=Vt(o,n))||e.enumerable});return t};var d=(t,o,i)=>(i=t!=null?Pt(Ht(t)):{},Bt(o||!t||!t.__esModule?lt(i,"default",{value:t,enumerable:!0}):i,t));var P=S((nr,dt)=>{"use strict";dt.exports=window.React});var q=S((ar,ct)=>{"use strict";ct.exports=window.wp.data});var G=S((sr,ft)=>{"use strict";ft.exports=window.wp.components});var N=S((mr,ut)=>{"use strict";ut.exports=window.wp.primitives});var y=S((pr,gt)=>{"use strict";gt.exports=window.ReactJSXRuntime});var Ct=S((Tr,Nt)=>{"use strict";Nt.exports=window.wp.apiFetch});var Tt=d(P(),1),Wt=d(q(),1);import{useWidgetTypes as rr}from"@spacepress-admin/dashboard";import{store as or}from"@spacepress-admin/boot";var k=d(P(),1),wt=d(G(),1),ht=d(q(),1);var V=d(N(),1),K=d(y(),1),J=(0,K.jsx)(V.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,K.jsx)(V.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})});var A=d(N(),1),Y=d(y(),1),Z=(0,Y.jsx)(A.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y.jsx)(A.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})});var H=d(N(),1),Q=d(y(),1),W=(0,Q.jsx)(H.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q.jsx)(H.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})});var j=d(N(),1),X=d(y(),1),tt=(0,X.jsx)(j.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X.jsx)(j.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})});var B=d(N(),1),rt=d(y(),1),M=(0,rt.jsx)(B.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rt.jsx)(B.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var I=d(N(),1),ot=d(y(),1),et=(0,ot.jsx)(I.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ot.jsx)(I.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})});var F=d(N(),1),it=d(y(),1),nt=(0,it.jsx)(F.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,it.jsx)(F.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})});var r=d(y(),1);import{RouterLink as L}from"@spacepress-admin/admin-toolkit";import{store as It}from"@spacepress-admin/boot";import{bootstrap as Ft,getAdminClient as Ut,list as U,native as Et,recordPath as bt,schema as yt,singularLabel as zt}from"@spacepress-admin/schema";function Ot(t){if(typeof t!="string"||!t)return"";let o=t.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(t)?`${t}Z`:t,i=new Date(o);return Number.isNaN(i.getTime())?"":new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric"}).format(i)}function _t(t,o){let i=t.title?o[t.title]:o[t.primaryKey];return i==null||i===""?`#${String(o[t.primaryKey])}`:String(i)}function vt(t){return t.total!==void 0?t.total:t.hasMore?null:t.rows.length}function at(t,o){return Object.values(t.collections).filter(i=>o.includes(i.name)&&!i.ui?.hidden)}function E(t,o,i,e,n){let[p,a]=(0,k.useState)(t),[g,l]=(0,k.useState)(!0),h=(0,k.useRef)(o);h.current=o;let w=(0,k.useRef)(n);return w.current=n,(0,k.useEffect)(()=>{let b=!0,v=Ft();return yt().then(async u=>{let c=await h.current(u,v.readable);b&&(a(c),w.current?.(c),l(!1))}).catch(u=>{b&&(l(!1),e?.({message:u instanceof Error?u.message:i}))}),()=>{b=!1}},[e,i]),{loading:g,value:p}}function z({label:t}){return(0,r.jsxs)("div",{className:"sp-widget__loading",children:[(0,r.jsx)(wt.Spinner,{}),(0,r.jsx)("span",{children:t})]})}function $t({setError:t}){let{loading:o,value:i}=E([],(e,n)=>Promise.all(at(e,n).slice(0,8).map(async p=>{let a=null;try{a=vt(await U(p,{page:1,perPage:1}))}catch{}return{collection:p,count:a,canCreate:Ut().canCreate(p)}})),"Unable to load collections.",t);return o?(0,r.jsx)(z,{label:"Loading collections\u2026"}):i.length===0?(0,r.jsx)("div",{className:"sp-widget__empty",children:"No collections defined in this app yet."}):(0,r.jsx)("div",{className:"sp-widget",children:(0,r.jsx)("ul",{className:"sp-widget__list",children:i.map(({collection:e,count:n,canCreate:p})=>(0,r.jsxs)("li",{className:"sp-widget__row",children:[(0,r.jsxs)("div",{className:"sp-widget__row-main",children:[(0,r.jsx)(L,{className:"sp-widget__row-title",to:`/collections/${e.name}`,children:e.label}),e.ui?.description&&(0,r.jsx)("span",{className:"sp-widget__row-meta",children:e.ui.description})]}),(0,r.jsxs)("div",{className:"sp-widget__row-actions",children:[n!==null&&(0,r.jsx)("span",{className:"sp-widget__count",children:n}),p&&(0,r.jsxs)(L,{className:"sp-widget__link-chip",to:`/collections/${e.name}/-/new`,children:["+ ",zt(e)]})]})]},e.name))})})}function qt({setError:t}){let{loading:o,value:i}=E([],async(e,n)=>(await Promise.all(at(e,n).slice(0,4).map(async a=>{try{return(await U(a,{page:1,perPage:5,orderBy:Et(a.name)?"_modified":a.primaryKey,direction:"desc"})).rows.map(l=>{let h=typeof l._modified=="string"&&l._modified||typeof l.publishedAt=="string"&&l.publishedAt||"",w=h?Date.parse(h):0;return{id:`${a.name}:${String(l[a.primaryKey])}`,title:_t(a,l),collectionLabel:a.label,to:bt(a,l),updated:Ot(h),sortKey:Number.isNaN(w)?0:w}})}catch{return[]}}))).flat().sort((a,g)=>g.sortKey-a.sortKey).slice(0,7),"Unable to load recent activity.",t);return o?(0,r.jsx)(z,{label:"Loading recent updates\u2026"}):i.length===0?(0,r.jsx)("div",{className:"sp-widget__empty",children:"No recent entries yet."}):(0,r.jsx)("div",{className:"sp-widget",children:(0,r.jsx)("ul",{className:"sp-widget__list",children:i.map(e=>(0,r.jsx)("li",{className:"sp-widget__row",children:(0,r.jsxs)("div",{className:"sp-widget__row-main",children:[(0,r.jsx)(L,{className:"sp-widget__row-title",to:e.to,children:e.title}),(0,r.jsxs)("span",{className:"sp-widget__row-meta",children:[(0,r.jsx)("span",{className:"sp-widget__pill",children:e.collectionLabel}),e.updated&&(0,r.jsx)("span",{children:e.updated})]})]})},e.id))})})}function Gt({setBadge:t,setError:o}){let{loading:i,value:e}=E([],async(n,p)=>{let a=at(n,p).filter(l=>!!l.columns.status?.options?.includes("draft")).slice(0,4);return(await Promise.all(a.map(async l=>{try{return(await U(l,{page:1,perPage:5,status:"draft"})).rows.map(w=>({id:`${l.name}:${String(w[l.primaryKey])}`,title:_t(l,w),collectionLabel:l.label,status:String(w.status??"draft"),to:bt(l,w)}))}catch{return[]}}))).flat().slice(0,6)},"Unable to load drafts.",o,n=>t?.(n.length>0?n.length:null));return i?(0,r.jsx)(z,{label:"Checking drafts\u2026"}):e.length===0?(0,r.jsx)("div",{className:"sp-widget__empty",children:"All clear \u2014 no drafts waiting to be published."}):(0,r.jsx)("div",{className:"sp-widget",children:(0,r.jsx)("ul",{className:"sp-widget__list",children:e.map(n=>(0,r.jsxs)("li",{className:"sp-widget__row",children:[(0,r.jsxs)("div",{className:"sp-widget__row-main",children:[(0,r.jsx)(L,{className:"sp-widget__row-title",to:n.to,children:n.title}),(0,r.jsx)("span",{className:"sp-widget__row-meta",children:(0,r.jsx)("span",{children:n.collectionLabel})})]}),(0,r.jsx)("span",{className:"sp-widget__pill is-warning",children:n.status})]},n.id))})})}function Kt(){let{context:t,menu:o}=(0,ht.useSelect)(p=>{let a=p(It);return{context:a.getDashboardContext(),menu:a.getMenuItems()}},[]),i=o.filter(({id:p,to:a})=>a&&["users-identity","settings"].includes(p)),[e,n]=(0,k.useState)(null);return(0,k.useEffect)(()=>{let p=!0;return yt().then(a=>{if(!p)return;let g=Object.values(a.collections),l=g.filter(h=>h.storage==="table").length;n({collections:g.length-l,tables:l,globals:Object.keys(a.globals).length})}).catch(()=>{p&&n({collections:0,tables:0,globals:0})}),()=>{p=!1}},[]),(0,r.jsxs)("div",{className:"sp-widget",children:[(0,r.jsxs)("div",{className:"sp-widget__metrics",children:[(0,r.jsxs)("div",{className:"sp-widget__metric",children:[(0,r.jsx)("span",{className:"sp-widget__metric-label",children:"Collections"}),(0,r.jsx)("span",{className:"sp-widget__metric-value",children:e?e.collections:"\u2014"})]}),(0,r.jsxs)("div",{className:"sp-widget__metric",children:[(0,r.jsx)("span",{className:"sp-widget__metric-label",children:"Tables"}),(0,r.jsx)("span",{className:"sp-widget__metric-value",children:e?e.tables:"\u2014"})]}),(0,r.jsxs)("div",{className:"sp-widget__metric",children:[(0,r.jsx)("span",{className:"sp-widget__metric-label",children:"Globals"}),(0,r.jsx)("span",{className:"sp-widget__metric-value",children:e?e.globals:"\u2014"})]})]}),(0,r.jsxs)("dl",{className:"sp-widget__summary",children:[(0,r.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,r.jsx)("dt",{children:"Runtime"}),(0,r.jsx)("dd",{children:t?.managed?"Spacefast Managed":"Self-Hosted"})]}),Array.isArray(t?.dashboards)&&t.dashboards.length>0&&(0,r.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,r.jsx)("dt",{children:"Custom Dashboards"}),(0,r.jsx)("dd",{children:t.dashboards.length})]})]}),(0,r.jsxs)("div",{className:"sp-widget__quick-links",children:[i.map(({id:p,to:a,label:g})=>(0,r.jsx)(L,{className:"sp-widget__link-chip",to:a,children:g},p)),e&&e.globals>0&&(0,r.jsx)(L,{className:"sp-widget__link-chip",to:"/globals",children:"Globals"})]})]})}function Jt({setError:t}){let{loading:o,value:i}=E([],(e,n)=>{let p=Object.values(e.collections).filter(a=>n.includes(a.name)&&(a.ui?.group==="commerce"||/product|order|cart|customer|subscription/i.test(a.name)));return Promise.all(p.slice(0,4).map(async a=>{let g=null;try{g=vt(await U(a,{page:1,perPage:1}))}catch{}return{name:a.name,label:a.label,count:g,to:`/collections/${a.name}`}}))},"Unable to load store metrics.",t);return o?(0,r.jsx)(z,{label:"Loading store\u2026"}):i.length===0?(0,r.jsx)("div",{className:"sp-widget__empty",children:"Store is active. Add products or orders to see live metrics here."}):(0,r.jsx)("div",{className:"sp-widget",children:(0,r.jsx)("div",{className:"sp-widget__metrics",children:i.map(e=>(0,r.jsxs)(L,{to:e.to,className:"sp-widget__metric",style:{textDecoration:"none"},children:[(0,r.jsx)("span",{className:"sp-widget__metric-label",children:e.label}),(0,r.jsx)("span",{className:"sp-widget__metric-value",children:e.count!==null?e.count:"\u2014"})]},e.name))})})}var kt=[{name:"sp/content-overview",title:"Content Overview",description:"Live counts and quick create actions for your collections.",icon:tt,example:{},defaults:{width:2,height:2},render:$t},{name:"sp/recent-activity",title:"Recent Activity",description:"Recently updated entries across your collections.",icon:W,example:{},defaults:{width:2,height:2},render:qt},{name:"sp/drafts-queue",title:"Drafts & Review",description:"Draft entries waiting to be published.",icon:M,example:{},defaults:{width:2,height:2},render:Gt},{name:"sp/app-status",title:"App Status",description:"Schema overview and shortcuts to settings.",icon:Z,example:{},defaults:{width:2,height:2},render:Kt},{name:"sp/store-pulse",title:"Store Pulse",description:"Live product and order totals for your storefront.",icon:et,example:{},defaults:{width:2,height:2},render:Jt,available:t=>t.has_store!==!1}];function xt(t){return kt.filter(o=>!o.available||o.available(t))}var D=d(P(),1),St=d(Ct(),1),$=d(G(),1);var s=d(y(),1);import{RouterLink as Yt}from"@spacepress-admin/admin-toolkit";import{at as R,readPath as Zt,useViewComponent as Qt}from"@spacepress-admin/screens";function Dt(t,o){return t==null?"\u2014":typeof t=="number"?o==="currency"?new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2}).format(t):o==="percent"?`${t}%`:new Intl.NumberFormat().format(t):String(t)}function C(t){return t.id??t.key??""}function Lt(t){return t.label??t.id??t.key??""}function O(t){if(t.format)return t.format;if(t.type==="datetime")return"date";if(t.type==="number"||t.type==="integer")return"number"}function T(t,o){if(t==null||t==="")return"\u2014";if(typeof t=="boolean")return t?"Yes":"No";if(o==="date"&&typeof t=="string"){let i=new Date(t);if(!Number.isNaN(i.getTime()))return new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric"}).format(i)}return o==="number"&&typeof t=="number"?new Intl.NumberFormat().format(t):typeof t=="object"?JSON.stringify(t):String(t)}function Xt({definition:t,setError:o}){let[i,e]=(0,D.useState)(null),[n,p]=(0,D.useState)(!0),[a,g]=(0,D.useState)(0),l=Qt(t.id,"widget"),h=t.ability||t.action||"",w=(0,D.useCallback)(()=>{g(u=>u+1)},[]);if((0,D.useEffect)(()=>{let u=!0;return p(!0),o?.(null),(0,St.default)({path:Zt({ability:h,input:t.input,fields:[]})}).then(c=>{u&&(e(c),p(!1))}).catch(c=>{if(!u)return;p(!1);let f=c&&typeof c=="object"&&"message"in c?String(c.message):"Unable to load widget data.";o?.({message:f,action:{label:"Retry",onClick:()=>{o?.(null),w()}}})}),()=>{u=!1}},[h,t.input,a,w,o]),n)return(0,s.jsxs)("div",{className:"sp-widget__loading",children:[(0,s.jsx)($.Spinner,{}),(0,s.jsx)("span",{children:"Loading\u2026"})]});let b=t.display??"summary",v=null;if(b==="metrics"){let u=t.metrics??[],c=i&&typeof i=="object"&&!Array.isArray(i)?i:{},f=u.length>0?u.map((m,x)=>{let _=m.path??m.key??m.id??"";return{key:m.id??m.key??m.path??`m${x}`,label:m.label,value:Dt(R(c,_),m.format)}}):Object.entries(c).map(([m,x])=>({key:m,label:m,value:Dt(x)}));v=f.length?(0,s.jsx)("div",{className:"sp-widget__metrics",children:f.map(m=>(0,s.jsxs)("div",{className:"sp-widget__metric",children:[(0,s.jsx)("span",{className:"sp-widget__metric-label",children:m.label}),(0,s.jsx)("span",{className:"sp-widget__metric-value",children:m.value})]},m.key))}):(0,s.jsx)("div",{className:"sp-widget__empty",children:"No metrics available."})}else if(b==="list"||b==="table"){let u=R(i,t.items),c=Array.isArray(u)?u.filter(m=>m!==null&&typeof m=="object"):[],f=t.fields&&t.fields.length>0?t.fields:c[0]?Object.keys(c[0]).slice(0,4).map(m=>({id:m,label:m})):[];if(c.length===0)v=(0,s.jsx)("div",{className:"sp-widget__empty",children:"No items to display."});else if(b==="table")v=(0,s.jsx)("div",{className:"sp-widget__table-wrap",children:(0,s.jsxs)("table",{className:"sp-widget__table",children:[(0,s.jsx)("thead",{children:(0,s.jsx)("tr",{children:f.map(m=>(0,s.jsx)("th",{children:Lt(m)},C(m)))})}),(0,s.jsx)("tbody",{children:c.slice(0,10).map((m,x)=>(0,s.jsx)("tr",{children:f.map(_=>(0,s.jsx)("td",{children:_.format==="badge"?(0,s.jsx)("span",{className:"sp-widget__pill",children:T(R(m,C(_)))}):T(R(m,C(_)),O(_))},C(_)))},String(m.id??x)))})]})});else{let[m,...x]=f;v=(0,s.jsx)("ul",{className:"sp-widget__list",children:c.slice(0,8).map((_,mt)=>(0,s.jsx)("li",{className:"sp-widget__row",children:(0,s.jsxs)("div",{className:"sp-widget__row-main",children:[(0,s.jsx)("span",{className:"sp-widget__row-title",children:m?T(R(_,C(m)),O(m)):`#${mt+1}`}),x.length>0&&(0,s.jsx)("span",{className:"sp-widget__row-meta",children:x.slice(0,2).map(pt=>T(R(_,C(pt)),O(pt))).join(" \xB7 ")})]})},String(_.id??mt)))})}l&&t.link?.to==="/screens/"+t.id&&(v=(0,s.jsx)(l,{placement:"widget",rows:c,actions:[],busy:n,refresh:w,children:v}))}else{let u=i&&typeof i=="object"&&!Array.isArray(i)?i:{Value:i},c=t.fields&&t.fields.length>0?t.fields.map(f=>({key:C(f),label:Lt(f),value:T(R(u,C(f)),O(f))})):Object.entries(u).slice(0,8).map(([f,m])=>({key:f,label:f,value:T(m)}));v=(0,s.jsx)("dl",{className:"sp-widget__summary",children:c.map(f=>(0,s.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,s.jsx)("dt",{children:f.label}),(0,s.jsx)("dd",{children:f.value})]},f.key))})}return(0,s.jsxs)("div",{className:"sp-widget",children:[v,(0,s.jsxs)("div",{className:"sp-widget__footer",children:[t.link?(0,s.jsx)(Yt,{to:t.link.to,className:"sp-widget__link-chip",children:t.link.label}):(0,s.jsx)("span",{}),(0,s.jsx)($.Button,{variant:"tertiary",size:"small",onClick:w,children:"Refresh"})]})]})}function tr(t){switch(t){case"metrics":return J;case"table":return nt;case"list":return W;default:return M}}var Rt=new WeakMap;function st(t){let o=Rt.get(t);if(o)return o;let i=n=>(0,s.jsx)(Xt,{definition:t,setError:n.setError}),e={name:t.type||`sp-widget/${t.id}`,title:t.title,description:t.description,info:t.info,icon:tr(t.display),example:{},defaults:{width:t.width??2,height:t.height??2},render:i};return Rt.set(t,e),e}if(!document.head.querySelector("style[data-wp-hash='67d4550728']")){let t=document.createElement("style");t.setAttribute("data-wp-hash","67d4550728"),t.appendChild(document.createTextNode(`.sp-widget {
  height: 100%;
  color: var(--wpds-color-foreground-content-neutral);
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
  display: flex;
}

.sp-widget__loading, .sp-widget__empty {
  color: var(--wpds-color-foreground-content-neutral-weak);
  align-items: center;
  gap: 8px;
  padding: 12px 0;
  display: flex;
}

.sp-widget__list {
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}

.sp-widget__row {
  border-radius: var(--wpds-border-radius-sm);
  border: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  background: var(--wpds-color-background-surface-neutral);
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  display: flex;
}

.sp-widget__row-main {
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  display: flex;
}

.sp-widget__row-title {
  color: var(--wpds-color-foreground-content-neutral);
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 500;
  text-decoration: none;
  overflow: hidden;
}

.sp-widget__row-title:hover {
  text-decoration: underline;
}

.sp-widget__row-meta {
  color: var(--wpds-color-foreground-content-neutral-weak);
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
  border-radius: var(--wpds-border-radius-sm);
  background: var(--wpds-color-background-surface-neutral-weak);
  color: var(--wpds-color-foreground-content-neutral);
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 600;
}

.sp-widget__pill {
  border-radius: var(--wpds-border-radius-sm);
  background: var(--wpds-color-background-surface-neutral-weak);
  color: var(--wpds-color-foreground-content-neutral-weak);
  align-items: center;
  padding: 1px 6px;
  font-size: 11px;
  font-weight: 500;
  display: inline-flex;
}

.sp-widget__pill.is-success {
  background: var(--wpds-color-background-surface-success-weak);
  color: var(--wpds-color-foreground-content-success);
}

.sp-widget__pill.is-info {
  background: var(--wpds-color-background-surface-info-weak);
  color: var(--wpds-color-foreground-content-info);
}

.sp-widget__pill.is-warning {
  background: var(--wpds-color-background-surface-warning-weak);
  color: var(--wpds-color-foreground-content-warning);
}

.sp-widget__pill.is-error {
  background: var(--wpds-color-background-surface-error-weak);
  color: var(--wpds-color-foreground-content-error);
}

.sp-widget__metrics {
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 10px;
  display: grid;
}

.sp-widget__metric {
  border-radius: var(--wpds-border-radius-md);
  border: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  background: var(--wpds-color-background-surface-neutral-weak);
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  display: flex;
}

.sp-widget__metric-label {
  color: var(--wpds-color-foreground-content-neutral-weak);
  font-size: 11px;
  font-weight: 500;
}

.sp-widget__metric-value {
  font-variant-numeric: tabular-nums;
  color: var(--wpds-color-foreground-content-neutral);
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
  text-align: left;
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 24ch;
  padding: 6px 8px;
  overflow: hidden;
}

.sp-widget__table th {
  color: var(--wpds-color-foreground-content-neutral-weak);
  font-weight: 600;
}

.sp-widget__summary {
  gap: 6px;
  margin: 0;
  display: grid;
}

.sp-widget__summary-row {
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding: 5px 0;
  display: flex;
}

.sp-widget__summary-row dt {
  color: var(--wpds-color-foreground-content-neutral-weak);
  margin: 0;
}

.sp-widget__summary-row dd {
  text-align: right;
  margin: 0;
  font-weight: 500;
}

.sp-widget__quick-links {
  flex-wrap: wrap;
  gap: 6px;
  display: flex;
}

.sp-widget__link-chip {
  border-radius: var(--wpds-border-radius-sm);
  border: 1px solid var(--wpds-color-stroke-surface-neutral);
  background: var(--wpds-color-background-surface-neutral);
  color: var(--wpds-color-foreground-content-neutral);
  align-items: center;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
}

.sp-widget__link-chip:hover {
  background: var(--wpds-color-background-surface-neutral-weak);
}

.sp-widget > :first-child:has( + .sp-widget__footer) {
  min-height: 0;
  overflow: auto;
}

.sp-widget__footer {
  border-top: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  flex: none;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 8px;
  display: flex;
}
`)),document.head.appendChild(t)}var Mt=[];function er(t,o=Mt,i){let e=rr(t),n=i?.has_store,p=i?.has_app_data;return(0,Tt.useMemo)(()=>{let a=p===!1&&!n?[]:xt({has_store:n}),g=o.map(st),l=new Set,h=[];for(let w of[a,g,e])for(let b of w)l.has(b.name)||(l.add(b.name),h.push(b));return h},[e,o,n,p])}function Fr(){let{registered:t,dashboardContext:o}=(0,Wt.useSelect)(e=>{let n=e(or);return{registered:n.getDashboardWidgetTypes(),dashboardContext:n.getDashboardContext()}},[]);return{widgetTypes:er(t,o?.declarative_widgets??Mt,o),dashboardContext:o}}export{kt as BUILTIN_WIDGET_TYPES,st as toDashboardWidgetType,Fr as useDashboardWidgetTypes,er as useSpacePressWidgetTypes};
