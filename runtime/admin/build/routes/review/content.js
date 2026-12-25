import '__i18n__';
var T=Object.create;var g=Object.defineProperty;var N=Object.getOwnPropertyDescriptor;var A=Object.getOwnPropertyNames;var E=Object.getPrototypeOf,_=Object.prototype.hasOwnProperty;var m=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var B=(i,e,n,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of A(e))!_.call(i,s)&&s!==n&&g(i,s,{get:()=>e[s],enumerable:!(a=N(e,s))||a.enumerable});return i};var p=(i,e,n)=>(n=i!=null?T(E(i)):{},B(e||!i||!i.__esModule?g(n,"default",{value:i,enumerable:!0}):n,i));var b=m((O,v)=>{"use strict";v.exports=window.React});var y=m((W,x)=>{"use strict";x.exports=window.wp.components});var R=m((X,k)=>{"use strict";k.exports=window.wp.i18n});var h=m((j,S)=>{"use strict";S.exports=window.ReactJSXRuntime});var C=p(b()),o=p(y()),r=p(R());import{useParams as U}from"@wordpress/route";import{Page as $,ReviewItems as I,useReview as z}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='c5cdccab57']")){let i=document.createElement("style");i.setAttribute("data-wp-hash","c5cdccab57"),i.appendChild(document.createTextNode(`.spacepress-review {
  border-block-start: 1px solid var(--sp-border);
  flex: 1;
  grid-template-columns: minmax(260px, 340px) minmax(0, 1fr);
  min-height: 0;
  display: grid;
}

.spacepress-review > ul {
  padding: 0 24px;
  overflow-y: auto;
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
`)),document.head.appendChild(i)}var t=p(h()),q={ready:"",published:(0,r.__)("Published","spacepress-admin"),closed:(0,r.__)("Closed without publishing","spacepress-admin")};function F(i,e){let n=new URL(i,window.location.origin);return n.searchParams.set("sp_review",String(e)),n.searchParams.set("na_site_preview","1"),n.href}function H({review:i,link:e,open:n}){function a(s){s.contentDocument?.addEventListener("click",l=>{let c=l.target.closest("a[href]")?.getAttribute("href");if(!c||c.startsWith("#")||(l.preventDefault(),!URL.canParse(c,e)))return;let d=new URL(c,e);d.origin===window.location.origin&&n(d.href)},!0)}return(0,t.jsx)("iframe",{src:F(e,i.id),sandbox:"allow-same-origin",title:(0,r.__)("Preview","spacepress-admin"),onLoad:s=>a(s.currentTarget)},e)}function J({id:i}){let{review:e,error:n,busy:a,unconfirmed:s,blocked:l,read:c,act:d}=z(i),[P,f]=(0,C.useState)(),u=P??e?.items.find(D=>D.link)?.link??void 0,L=e?.state==="ready"&&!s&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o.Button,{size:"compact",variant:"tertiary",disabled:a,onClick:()=>void d("close"),children:(0,r.__)("Close without publishing","spacepress-admin")}),(0,t.jsx)(o.Button,{size:"compact",variant:"primary",disabled:a||l,onClick:()=>void d("publish"),children:(0,r.__)("Publish all changes","spacepress-admin")})]});return(0,t.jsxs)($,{title:e?.title??(0,r.__)("Review","spacepress-admin"),actions:L,subTitle:e&&[s?"":q[e.state],(0,r.sprintf)((0,r.__)("Shared by %1$s, %2$s","spacepress-admin"),e.author,new Date(e.createdAt).toLocaleString())].filter(Boolean).join(". "),children:[n&&(0,t.jsx)(o.Notice,{status:"error",isDismissible:!1,actions:e||a?[]:[{label:(0,r.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:n}),s&&!a&&(0,t.jsx)(o.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,r.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,r.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),e?.state==="ready"&&e.outdated&&(0,t.jsx)(o.Notice,{status:"warning",isDismissible:!1,children:(0,r.__)("A new version of this Space went live after this was shared. Open the pages and share the changes again.","spacepress-admin")}),a&&(0,t.jsx)(o.Spinner,{}),e&&(0,t.jsxs)("div",{className:"spacepress-review",children:[(0,t.jsx)(I,{items:e.items,current:u,open:f}),u&&e.state==="ready"&&!s&&(0,t.jsx)(H,{review:e,link:u,open:f})]})]})}function w(){let{id:i}=U({from:"/reviews/$id"});return(0,t.jsx)(J,{id:i},i)}var Z=w,ee=void 0,ie="/reviews/$id";export{ee as inspector,ie as path,Z as stage};
