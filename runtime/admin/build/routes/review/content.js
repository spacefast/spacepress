import '__i18n__';
var q=Object.create;var _=Object.defineProperty;var H=Object.getOwnPropertyDescriptor;var J=Object.getOwnPropertyNames;var W=Object.getPrototypeOf,X=Object.prototype.hasOwnProperty;var b=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var j=(n,t,e,m)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of J(t))!X.call(n,a)&&a!==e&&_(n,a,{get:()=>t[a],enumerable:!(m=H(t,a))||m.enumerable});return n};var g=(n,t,e)=>(e=n!=null?q(W(n)):{},j(t||!n||!n.__esModule?_(e,"default",{value:n,enumerable:!0}):e,n));var L=b((ne,E)=>{"use strict";E.exports=window.React});var D=b((se,N)=>{"use strict";N.exports=window.wp.apiFetch});var B=b((te,A)=>{"use strict";A.exports=window.wp.components});var U=b((re,I)=>{"use strict";I.exports=window.wp.i18n});var S=b((ie,$)=>{"use strict";$.exports=window.ReactJSXRuntime});var o=g(L()),R=g(D()),c=g(B()),i=g(U());import{useParams as G}from"@wordpress/route";import{Page as K,errorMessage as z}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='23c89b54ca']")){let n=document.createElement("style");n.setAttribute("data-wp-hash","23c89b54ca"),n.appendChild(document.createTextNode(`.spacepress-review {
  border-block-start: 1px solid var(--sp-border);
  flex: 1;
  grid-template-columns: minmax(260px, 340px) minmax(0, 1fr);
  min-height: 0;
  display: grid;
}

.spacepress-review ul {
  margin: 0;
  padding: 16px 24px;
  list-style: none;
  overflow-y: auto;
}

.spacepress-review li {
  border-block-end: 1px solid var(--sp-border);
  padding-block: 16px;
}

.spacepress-review li > .components-button {
  font-size: 14px;
  font-weight: 600;
}

.spacepress-review li > .components-button:not(:hover) {
  text-decoration: none;
}

.spacepress-review li > .components-button[aria-current] {
  box-shadow: -12px 0 0 var(--sp-bg), -15px 0 0 var(--wp-admin-theme-color);
}

.spacepress-review p {
  overflow-wrap: anywhere;
  margin: 8px 0 0;
}

.spacepress-review del {
  color: var(--sp-muted-fg);
}

.spacepress-review ins {
  font-weight: 600;
  text-decoration: none;
}

.spacepress-review__stale {
  color: var(--sp-admin-destructive-text, #b42318);
}

.spacepress-review iframe {
  border: 0;
  border-inline-start: 1px solid var(--sp-border);
  background: #fff;
  width: 100%;
  height: 100%;
  min-height: 60vh;
}

@media (width <= 782px) {
  .spacepress-review {
    grid-template-columns: minmax(0, 1fr);
  }
}
`)),document.head.appendChild(n)}var s=g(S()),Q={ready:"",published:(0,i.__)("Published","spacepress-admin"),closed:(0,i.__)("Closed without publishing","spacepress-admin")};function V(n,t){let e=new URL(n,window.location.origin);return e.searchParams.set("sp_review",String(t)),e.searchParams.set("na_site_preview","1"),e.href}function Y({review:n,link:t,open:e}){function m(a){a.contentDocument?.addEventListener("click",h=>{let p=h.target.closest("a[href]")?.getAttribute("href");if(!p||p.startsWith("#")||(h.preventDefault(),!URL.canParse(p,t)))return;let d=new URL(p,t);d.origin===window.location.origin&&e(d.href)},!0)}return(0,s.jsx)("iframe",{src:V(t,n.id),sandbox:"allow-same-origin",title:(0,i.__)("Preview","spacepress-admin"),onLoad:a=>m(a.currentTarget)},t)}function Z({id:n}){let t="/spacepress-admin/v1/reviews/"+encodeURIComponent(n),[e,m]=(0,o.useState)(),[a,h]=(0,o.useState)(),[p,d]=(0,o.useState)(""),[w,y]=(0,o.useState)(!1),[v,C]=(0,o.useState)(!1),l=(0,o.useRef)(!0),k=(0,o.useCallback)(async()=>{let r=await(0,R.default)({path:t});if(l.current){if(String(r.id)!==n)throw new Error((0,i.__)("This review could not be opened. Try again.","spacepress-admin"));m(r),C(!1),h(u=>u??r.items.find(f=>f.link)?.link??void 0)}},[t,n]),x=(0,o.useCallback)(async()=>{y(!0);try{await k(),l.current&&d("")}catch(r){l.current&&d(z(r,(0,i.__)("This review could not be opened. Try again.","spacepress-admin")))}l.current&&y(!1)},[k]);(0,o.useEffect)(()=>(l.current=!0,x(),()=>{l.current=!1}),[x]);async function P(r){if(w||v||e?.state!=="ready"||String(e.id)!==n)return;y(!0),d(""),C(!0);let u="";try{await(0,R.default)({path:`${t}/${r}`,method:"POST"})}catch(f){u=z(f,(0,i.__)("No answer came back.","spacepress-admin"))}await k().catch(()=>{}),l.current&&(d(u),y(!1))}let F=e?.items.some(({stale:r})=>r)||e?.outdated,O=e?.state==="ready"&&!v&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(c.Button,{size:"compact",variant:"tertiary",disabled:w,onClick:()=>void P("close"),children:(0,i.__)("Close without publishing","spacepress-admin")}),(0,s.jsx)(c.Button,{size:"compact",variant:"primary",disabled:w||F,onClick:()=>void P("publish"),children:(0,i.__)("Publish all changes","spacepress-admin")})]});return(0,s.jsxs)(K,{title:e?.title??(0,i.__)("Review","spacepress-admin"),actions:O,subTitle:e&&[v?"":Q[e.state],(0,i.sprintf)((0,i.__)("Shared by %1$s, %2$s","spacepress-admin"),e.author,new Date(e.createdAt).toLocaleString())].filter(Boolean).join(". "),children:[p&&(0,s.jsx)(c.Notice,{status:"error",isDismissible:!1,actions:e||w?[]:[{label:(0,i.__)("Try again","spacepress-admin"),onClick:()=>void x()}],children:p}),v&&!w&&(0,s.jsx)(c.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,i.__)("Check again","spacepress-admin"),onClick:()=>void x()}],children:(0,i.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),e?.state==="ready"&&e.outdated&&(0,s.jsx)(c.Notice,{status:"warning",isDismissible:!1,children:(0,i.__)("A new version of this Space went live after this was shared. Open the pages and share the changes again.","spacepress-admin")}),w&&(0,s.jsx)(c.Spinner,{}),e&&(0,s.jsxs)("div",{className:"spacepress-review",children:[(0,s.jsx)("ul",{children:e.items.map(r=>(0,s.jsxs)("li",{children:[(0,s.jsx)(c.Button,{variant:"link",disabled:!r.link,"aria-current":r.link===a?"page":void 0,onClick:()=>r.link&&h(r.link),children:r.title}),r.shared&&(0,s.jsx)("p",{children:(0,i.__)("Shared content. It changes on every page that shows it.","spacepress-admin")}),r.stale&&(0,s.jsx)("p",{className:"spacepress-review__stale",children:(0,i.__)("Saved by someone since. Open the page and share this change again.","spacepress-admin")}),r.changes?.map(({before:u,after:f},M)=>(0,s.jsxs)("p",{children:[u&&(0,s.jsx)("del",{children:u})," ",f&&(0,s.jsx)("ins",{children:f})]},M)),r.changes?.length===0&&(0,s.jsx)("p",{children:(0,i.__)("The layout changed. The text is the same.","spacepress-admin")})]},r.id))}),a&&e.state==="ready"&&!v&&(0,s.jsx)(Y,{review:e,link:a,open:h})]})]})}function T(){let{id:n}=G({from:"/reviews/$id"});return(0,s.jsx)(Z,{id:n},n)}var le=T,ue=void 0,me="/reviews/$id";export{ue as inspector,me as path,le as stage};
