import '__i18n__';
var Mt=Object.create;var pt=Object.defineProperty;var Pt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var Vt=Object.getPrototypeOf,Ht=Object.prototype.hasOwnProperty;var R=(t,r)=>()=>(r||t((r={exports:{}}).exports,r),r.exports);var jt=(t,r,i,o)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of At(r))!Ht.call(t,a)&&a!==i&&pt(t,a,{get:()=>r[a],enumerable:!(o=Pt(r,a))||o.enumerable});return t};var d=(t,r,i)=>(i=t!=null?Mt(Vt(t)):{},jt(r||!t||!t.__esModule?pt(i,"default",{value:t,enumerable:!0}):i,t));var M=R((or,lt)=>{"use strict";lt.exports=window.React});var z=R((ir,dt)=>{"use strict";dt.exports=window.wp.data});var q=R((nr,ct)=>{"use strict";ct.exports=window.wp.components});var x=R((ar,ft)=>{"use strict";ft.exports=window.wp.primitives});var y=R((sr,ut)=>{"use strict";ut.exports=window.ReactJSXRuntime});var Nt=R((Rr,xt)=>{"use strict";xt.exports=window.wp.apiFetch});var St=d(M(),1),Tt=d(z(),1);import{useWidgetTypes as Xt}from"@spacepress-admin/dashboard";import{store as tr}from"@spacepress-admin/boot";var v=d(M(),1),gt=d(q(),1),wt=d(z(),1);var P=d(x(),1),G=d(y(),1),K=(0,G.jsx)(P.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,G.jsx)(P.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})});var A=d(x(),1),J=d(y(),1),Y=(0,J.jsx)(A.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,J.jsx)(A.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})});var V=d(x(),1),Z=d(y(),1),T=(0,Z.jsx)(V.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Z.jsx)(V.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})});var H=d(x(),1),Q=d(y(),1),X=(0,Q.jsx)(H.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q.jsx)(H.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})});var j=d(x(),1),tt=d(y(),1),W=(0,tt.jsx)(j.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tt.jsx)(j.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})});var B=d(x(),1),rt=d(y(),1),et=(0,rt.jsx)(B.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rt.jsx)(B.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})});var I=d(x(),1),ot=d(y(),1),it=(0,ot.jsx)(I.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ot.jsx)(I.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})});var e=d(y(),1);import{RouterLink as C}from"@spacepress-admin/admin-toolkit";import{store as Bt}from"@spacepress-admin/boot";import{bootstrap as It,getAdminClient as Ft,list as F,native as Ut,recordPath as bt,schema as ht,singularLabel as Ot}from"@spacepress-admin/schema";function $t(t){if(typeof t!="string"||!t)return"";let r=t.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(t)?`${t}Z`:t,i=new Date(r);return Number.isNaN(i.getTime())?"":new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric"}).format(i)}function yt(t,r){let i=t.title?r[t.title]:r[t.primaryKey];return i==null||i===""?`#${String(r[t.primaryKey])}`:String(i)}function _t(t){return t.total!==void 0?t.total:t.hasMore?null:t.rows.length}function nt(t,r){return Object.values(t.collections).filter(i=>r.includes(i.name)&&!i.ui?.hidden)}function U(t,r,i,o,a){let[m,n]=(0,v.useState)(t),[u,l]=(0,v.useState)(!0),w=(0,v.useRef)(r);w.current=r;let g=(0,v.useRef)(a);return g.current=a,(0,v.useEffect)(()=>{let h=!0,b=It();return ht().then(async f=>{let c=await w.current(f,b.readable);h&&(n(c),g.current?.(c),l(!1))}).catch(f=>{h&&(l(!1),o?.({message:f instanceof Error?f.message:i}))}),()=>{h=!1}},[o,i]),{loading:u,value:m}}function O({label:t}){return(0,e.jsxs)("div",{className:"sp-widget__loading",children:[(0,e.jsx)(gt.Spinner,{}),(0,e.jsx)("span",{children:t})]})}function Et({setError:t}){let{loading:r,value:i}=U([],(o,a)=>Promise.all(nt(o,a).slice(0,8).map(async m=>{let n=null;try{n=_t(await F(m,{page:1,perPage:1}))}catch{}return{collection:m,count:n,canCreate:Ft().canCreate(m)}})),"Unable to load collections.",t);return r?(0,e.jsx)(O,{label:"Loading collections\u2026"}):i.length===0?(0,e.jsx)("div",{className:"sp-widget__empty",children:"No collections defined in this app yet."}):(0,e.jsx)("div",{className:"sp-widget",children:(0,e.jsx)("ul",{className:"sp-widget__list",children:i.map(({collection:o,count:a,canCreate:m})=>(0,e.jsxs)("li",{className:"sp-widget__row",children:[(0,e.jsxs)("div",{className:"sp-widget__row-main",children:[(0,e.jsx)(C,{className:"sp-widget__row-title",to:`/collections/${o.name}`,children:o.label}),o.ui?.description&&(0,e.jsx)("span",{className:"sp-widget__row-meta",children:o.ui.description})]}),(0,e.jsxs)("div",{className:"sp-widget__row-actions",children:[a!==null&&(0,e.jsx)("span",{className:"sp-widget__count",children:a}),m&&(0,e.jsxs)(C,{className:"sp-widget__link-chip",to:`/collections/${o.name}/-/new`,children:["+ ",Ot(o)]})]})]},o.name))})})}function zt({setError:t}){let{loading:r,value:i}=U([],async(o,a)=>(await Promise.all(nt(o,a).slice(0,4).map(async n=>{try{return(await F(n,{page:1,perPage:5,orderBy:Ut(n.name)?"_modified":n.primaryKey,direction:"desc"})).rows.map(l=>{let w=typeof l._modified=="string"&&l._modified||typeof l.publishedAt=="string"&&l.publishedAt||"",g=w?Date.parse(w):0;return{id:`${n.name}:${String(l[n.primaryKey])}`,title:yt(n,l),collectionLabel:n.label,to:bt(n,l),updated:$t(w),sortKey:Number.isNaN(g)?0:g}})}catch{return[]}}))).flat().sort((n,u)=>u.sortKey-n.sortKey).slice(0,7),"Unable to load recent activity.",t);return r?(0,e.jsx)(O,{label:"Loading recent updates\u2026"}):i.length===0?(0,e.jsx)("div",{className:"sp-widget__empty",children:"No recent entries yet."}):(0,e.jsx)("div",{className:"sp-widget",children:(0,e.jsx)("ul",{className:"sp-widget__list",children:i.map(o=>(0,e.jsx)("li",{className:"sp-widget__row",children:(0,e.jsxs)("div",{className:"sp-widget__row-main",children:[(0,e.jsx)(C,{className:"sp-widget__row-title",to:o.to,children:o.title}),(0,e.jsxs)("span",{className:"sp-widget__row-meta",children:[(0,e.jsx)("span",{className:"sp-widget__pill",children:o.collectionLabel}),o.updated&&(0,e.jsx)("span",{children:o.updated})]})]})},o.id))})})}function qt({setBadge:t,setError:r}){let{loading:i,value:o}=U([],async(a,m)=>{let n=nt(a,m).filter(l=>!!l.columns.status?.options?.includes("draft")).slice(0,4);return(await Promise.all(n.map(async l=>{try{return(await F(l,{page:1,perPage:5,status:"draft"})).rows.map(g=>({id:`${l.name}:${String(g[l.primaryKey])}`,title:yt(l,g),collectionLabel:l.label,status:String(g.status??"draft"),to:bt(l,g)}))}catch{return[]}}))).flat().slice(0,6)},"Unable to load drafts.",r,a=>t?.(a.length>0?a.length:null));return i?(0,e.jsx)(O,{label:"Checking drafts\u2026"}):o.length===0?(0,e.jsx)("div",{className:"sp-widget__empty",children:"All clear \u2014 no drafts waiting to be published."}):(0,e.jsx)("div",{className:"sp-widget",children:(0,e.jsx)("ul",{className:"sp-widget__list",children:o.map(a=>(0,e.jsxs)("li",{className:"sp-widget__row",children:[(0,e.jsxs)("div",{className:"sp-widget__row-main",children:[(0,e.jsx)(C,{className:"sp-widget__row-title",to:a.to,children:a.title}),(0,e.jsx)("span",{className:"sp-widget__row-meta",children:(0,e.jsx)("span",{children:a.collectionLabel})})]}),(0,e.jsx)("span",{className:"sp-widget__pill is-warning",children:a.status})]},a.id))})})}function Gt(){let{context:t,menu:r}=(0,wt.useSelect)(m=>{let n=m(Bt);return{context:n.getDashboardContext(),menu:n.getMenuItems()}},[]),i=r.filter(({id:m,to:n})=>n&&["users-identity","settings"].includes(m)),[o,a]=(0,v.useState)(null);return(0,v.useEffect)(()=>{let m=!0;return ht().then(n=>{if(!m)return;let u=Object.values(n.collections),l=u.filter(w=>w.storage==="table").length;a({collections:u.length-l,tables:l,globals:Object.keys(n.globals).length})}).catch(()=>{m&&a({collections:0,tables:0,globals:0})}),()=>{m=!1}},[]),(0,e.jsxs)("div",{className:"sp-widget",children:[(0,e.jsxs)("div",{className:"sp-widget__metrics",children:[(0,e.jsxs)("div",{className:"sp-widget__metric",children:[(0,e.jsx)("span",{className:"sp-widget__metric-label",children:"Collections"}),(0,e.jsx)("span",{className:"sp-widget__metric-value",children:o?o.collections:"\u2014"})]}),(0,e.jsxs)("div",{className:"sp-widget__metric",children:[(0,e.jsx)("span",{className:"sp-widget__metric-label",children:"Tables"}),(0,e.jsx)("span",{className:"sp-widget__metric-value",children:o?o.tables:"\u2014"})]}),(0,e.jsxs)("div",{className:"sp-widget__metric",children:[(0,e.jsx)("span",{className:"sp-widget__metric-label",children:"Globals"}),(0,e.jsx)("span",{className:"sp-widget__metric-value",children:o?o.globals:"\u2014"})]})]}),(0,e.jsxs)("dl",{className:"sp-widget__summary",children:[(0,e.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,e.jsx)("dt",{children:"Runtime"}),(0,e.jsx)("dd",{children:t?.managed?"Spacefast Managed":"Self-Hosted"})]}),Array.isArray(t?.dashboards)&&t.dashboards.length>0&&(0,e.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,e.jsx)("dt",{children:"Custom Dashboards"}),(0,e.jsx)("dd",{children:t.dashboards.length})]})]}),(0,e.jsxs)("div",{className:"sp-widget__quick-links",children:[i.map(({id:m,to:n,label:u})=>(0,e.jsx)(C,{className:"sp-widget__link-chip",to:n,children:u},m)),o&&o.globals>0&&(0,e.jsx)(C,{className:"sp-widget__link-chip",to:"/globals",children:"Globals"})]})]})}function Kt({setError:t}){let{loading:r,value:i}=U([],(o,a)=>{let m=Object.values(o.collections).filter(n=>a.includes(n.name)&&(n.ui?.group==="commerce"||/product|order|cart|customer|subscription/i.test(n.name)));return Promise.all(m.slice(0,4).map(async n=>{let u=null;try{u=_t(await F(n,{page:1,perPage:1}))}catch{}return{name:n.name,label:n.label,count:u,to:`/collections/${n.name}`}}))},"Unable to load store metrics.",t);return r?(0,e.jsx)(O,{label:"Loading store\u2026"}):i.length===0?(0,e.jsx)("div",{className:"sp-widget__empty",children:"Store is active. Add products or orders to see live metrics here."}):(0,e.jsx)("div",{className:"sp-widget",children:(0,e.jsx)("div",{className:"sp-widget__metrics",children:i.map(o=>(0,e.jsxs)(C,{to:o.to,className:"sp-widget__metric",style:{textDecoration:"none"},children:[(0,e.jsx)("span",{className:"sp-widget__metric-label",children:o.label}),(0,e.jsx)("span",{className:"sp-widget__metric-value",children:o.count!==null?o.count:"\u2014"})]},o.name))})})}var vt=[{name:"sp/content-overview",title:"Content Overview",description:"Live counts and quick create actions for your collections.",icon:X,example:{},defaults:{width:2,height:2},render:Et},{name:"sp/recent-activity",title:"Recent Activity",description:"Recently updated entries across your collections.",icon:T,example:{},defaults:{width:2,height:2},render:zt},{name:"sp/drafts-queue",title:"Drafts & Review",description:"Draft entries waiting to be published.",icon:W,example:{},defaults:{width:2,height:2},render:qt},{name:"sp/app-status",title:"App Status",description:"Schema overview and shortcuts to settings.",icon:Y,example:{},defaults:{width:2,height:2},render:Gt},{name:"sp/store-pulse",title:"Store Pulse",description:"Live product and order totals for your storefront.",icon:et,example:{},defaults:{width:2,height:2},render:Kt,available:t=>t.has_store!==!1}];function kt(t){return vt.filter(r=>!r.available||r.available(t))}var D=d(M(),1),Rt=d(Nt(),1),E=d(q(),1);var s=d(y(),1);import{RouterLink as Jt}from"@spacepress-admin/admin-toolkit";function L(t,r){return r?r.split(".").reduce((i,o)=>i!==null&&typeof i=="object"?i[o]:void 0,t):t}function Yt(t,r){let i=`/wp-abilities/v1/abilities/${t}/run`;if(!r||Object.keys(r).length===0)return i;let o=new URLSearchParams,a=(m,n)=>{if(n!=null)if(typeof n=="object")for(let[u,l]of Object.entries(n))a(`${m}[${u}]`,l);else o.append(m,String(n))};for(let[m,n]of Object.entries(r))a(`input[${m}]`,n);return`${i}?${o.toString()}`}function Dt(t,r){return t==null?"\u2014":typeof t=="number"?r==="currency"?new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:2}).format(t):r==="percent"?`${t}%`:new Intl.NumberFormat().format(t):String(t)}function N(t){return t.id??t.key??""}function Ct(t){return t.label??t.id??t.key??""}function $(t){if(t.format)return t.format;if(t.type==="datetime")return"date";if(t.type==="number"||t.type==="integer")return"number"}function S(t,r){if(t==null||t==="")return"\u2014";if(typeof t=="boolean")return t?"Yes":"No";if(r==="date"&&typeof t=="string"){let i=new Date(t);if(!Number.isNaN(i.getTime()))return new Intl.DateTimeFormat(void 0,{month:"short",day:"numeric"}).format(i)}return r==="number"&&typeof t=="number"?new Intl.NumberFormat().format(t):typeof t=="object"?JSON.stringify(t):String(t)}function Zt({definition:t,setError:r}){let[i,o]=(0,D.useState)(null),[a,m]=(0,D.useState)(!0),[n,u]=(0,D.useState)(0),l=t.ability||t.action||"",w=(0,D.useCallback)(()=>{u(b=>b+1)},[]);if((0,D.useEffect)(()=>{let b=!0;return m(!0),r?.(null),(0,Rt.default)({path:Yt(l,t.input)}).then(f=>{b&&(o(f),m(!1))}).catch(f=>{if(!b)return;m(!1);let c=f&&typeof f=="object"&&"message"in f?String(f.message):"Unable to load widget data.";r?.({message:c,action:{label:"Retry",onClick:()=>{r?.(null),w()}}})}),()=>{b=!1}},[l,t.input,n,w,r]),a)return(0,s.jsxs)("div",{className:"sp-widget__loading",children:[(0,s.jsx)(E.Spinner,{}),(0,s.jsx)("span",{children:"Loading\u2026"})]});let g=t.display??"summary",h=null;if(g==="metrics"){let b=t.metrics??[],f=i&&typeof i=="object"&&!Array.isArray(i)?i:{},c=b.length>0?b.map((p,k)=>{let _=p.path??p.key??p.id??"";return{key:p.id??p.key??p.path??`m${k}`,label:p.label,value:Dt(L(f,_),p.format)}}):Object.entries(f).map(([p,k])=>({key:p,label:p,value:Dt(k)}));h=c.length?(0,s.jsx)("div",{className:"sp-widget__metrics",children:c.map(p=>(0,s.jsxs)("div",{className:"sp-widget__metric",children:[(0,s.jsx)("span",{className:"sp-widget__metric-label",children:p.label}),(0,s.jsx)("span",{className:"sp-widget__metric-value",children:p.value})]},p.key))}):(0,s.jsx)("div",{className:"sp-widget__empty",children:"No metrics available."})}else if(g==="list"||g==="table"){let b=L(i,t.items),f=Array.isArray(b)?b.filter(p=>p!==null&&typeof p=="object"):[],c=t.fields&&t.fields.length>0?t.fields:f[0]?Object.keys(f[0]).slice(0,4).map(p=>({id:p,label:p})):[];if(f.length===0)h=(0,s.jsx)("div",{className:"sp-widget__empty",children:"No items to display."});else if(g==="table")h=(0,s.jsx)("div",{className:"sp-widget__table-wrap",children:(0,s.jsxs)("table",{className:"sp-widget__table",children:[(0,s.jsx)("thead",{children:(0,s.jsx)("tr",{children:c.map(p=>(0,s.jsx)("th",{children:Ct(p)},N(p)))})}),(0,s.jsx)("tbody",{children:f.slice(0,10).map((p,k)=>(0,s.jsx)("tr",{children:c.map(_=>(0,s.jsx)("td",{children:_.format==="badge"?(0,s.jsx)("span",{className:"sp-widget__pill",children:S(L(p,N(_)))}):S(L(p,N(_)),$(_))},N(_)))},String(p.id??k)))})]})});else{let[p,...k]=c;h=(0,s.jsx)("ul",{className:"sp-widget__list",children:f.slice(0,8).map((_,st)=>(0,s.jsx)("li",{className:"sp-widget__row",children:(0,s.jsxs)("div",{className:"sp-widget__row-main",children:[(0,s.jsx)("span",{className:"sp-widget__row-title",children:p?S(L(_,N(p)),$(p)):`#${st+1}`}),k.length>0&&(0,s.jsx)("span",{className:"sp-widget__row-meta",children:k.slice(0,2).map(mt=>S(L(_,N(mt)),$(mt))).join(" \xB7 ")})]})},String(_.id??st)))})}}else{let b=i&&typeof i=="object"&&!Array.isArray(i)?i:{Value:i},f=t.fields&&t.fields.length>0?t.fields.map(c=>({key:N(c),label:Ct(c),value:S(L(b,N(c)),$(c))})):Object.entries(b).slice(0,8).map(([c,p])=>({key:c,label:c,value:S(p)}));h=(0,s.jsx)("dl",{className:"sp-widget__summary",children:f.map(c=>(0,s.jsxs)("div",{className:"sp-widget__summary-row",children:[(0,s.jsx)("dt",{children:c.label}),(0,s.jsx)("dd",{children:c.value})]},c.key))})}return(0,s.jsxs)("div",{className:"sp-widget",children:[h,(0,s.jsxs)("div",{className:"sp-widget__footer",children:[t.link?(0,s.jsx)(Jt,{to:t.link.to,className:"sp-widget__link-chip",children:t.link.label}):(0,s.jsx)("span",{}),(0,s.jsx)(E.Button,{variant:"tertiary",size:"small",onClick:w,children:"Refresh"})]})]})}function Qt(t){switch(t){case"metrics":return K;case"table":return it;case"list":return T;default:return W}}var Lt=new WeakMap;function at(t){let r=Lt.get(t);if(r)return r;let i=a=>(0,s.jsx)(Zt,{definition:t,setError:a.setError}),o={name:t.type||`sp-widget/${t.id}`,title:t.title,description:t.description,info:t.info,icon:Qt(t.display),example:{},defaults:{width:t.width??2,height:t.height??2},render:i};return Lt.set(t,o),o}if(!document.head.querySelector("style[data-wp-hash='67d4550728']")){let t=document.createElement("style");t.setAttribute("data-wp-hash","67d4550728"),t.appendChild(document.createTextNode(`.sp-widget {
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
`)),document.head.appendChild(t)}var Wt=[];function rr(t,r=Wt,i){let o=Xt(t),a=i?.has_store,m=i?.has_app_data;return(0,St.useMemo)(()=>{let n=m===!1&&!a?[]:kt({has_store:a}),u=r.map(at),l=new Set,w=[];for(let g of[n,u,o])for(let h of g)l.has(h.name)||(l.add(h.name),w.push(h));return w},[o,r,a,m])}function jr(){let{registered:t,dashboardContext:r}=(0,Tt.useSelect)(o=>{let a=o(tr);return{registered:a.getDashboardWidgetTypes(),dashboardContext:a.getDashboardContext()}},[]);return{widgetTypes:rr(t,r?.declarative_widgets??Wt,r),dashboardContext:r}}export{vt as BUILTIN_WIDGET_TYPES,at as toDashboardWidgetType,jr as useDashboardWidgetTypes,rr as useSpacePressWidgetTypes};
