import '__i18n__';
var _o=Object.create;var N=Object.defineProperty;var Po=Object.getOwnPropertyDescriptor;var ko=Object.getOwnPropertyNames;var Co=Object.getPrototypeOf,Fo=Object.prototype.hasOwnProperty;var f=(o,r)=>()=>(r||o((r={exports:{}}).exports,r),r.exports);var Ro=(o,r,t,m)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of ko(r))!Fo.call(o,i)&&i!==t&&N(o,i,{get:()=>r[i],enumerable:!(m=Po(r,i))||m.enumerable});return o};var e=(o,r,t)=>(t=o!=null?_o(Co(o)):{},Ro(r||!o||!o.__esModule?N(t,"default",{value:o,enumerable:!0}):t,o));var w=f((Io,B)=>{"use strict";B.exports=window.wp.i18n});var h=f((Mo,j)=>{"use strict";j.exports=window.wp.element});var g=f((Uo,I)=>{"use strict";I.exports=window.wp.primitives});var n=f((Oo,M)=>{"use strict";M.exports=window.ReactJSXRuntime});var W=f((rr,G)=>{"use strict";G.exports=window.wp.blocks});var L=f((tr,J)=>{"use strict";J.exports=window.wp.blockEditor});var K=f((er,$)=>{"use strict";$.exports=window.wp.editor});var mo=f((lr,eo)=>{"use strict";eo.exports=window.wp.data});var po=f((cr,io)=>{"use strict";io.exports=window.wp.coreData});var lo=f((gr,so)=>{"use strict";so.exports=window.wp.components});function V(o){var r,t,m="";if(typeof o=="string"||typeof o=="number")m+=o;else if(typeof o=="object")if(Array.isArray(o)){var i=o.length;for(r=0;r<i;r++)o[r]&&(t=V(o[r]))&&(m&&(m+=" "),m+=t)}else for(t in o)o[t]&&(m&&(m+=" "),m+=t);return m}function Lo(){for(var o,r,t=0,m="",i=arguments.length;t<i;t++)(o=arguments[t])&&(r=V(o))&&(m&&(m+=" "),m+=r);return m}var A=Lo;var q=e(w());var y=e(g(),1),P=e(n(),1),k=(0,P.jsx)(y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P.jsx)(y.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})});var x=e(g(),1),C=e(n(),1),F=(0,C.jsx)(x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C.jsx)(x.Path,{d:"M5 12H19"})});var U=e(h(),1),O=e(g(),1),H=e(n(),1),R=(0,U.forwardRef)(function({icon:r,size:t=24,style:m,...i},a){let c=r.props.style||m?{...r.props.style,...m}:void 0;return(0,H.jsx)(O.SVG,{ref:a,...r.props,...i,...c?{style:c}:{},width:t,height:t})});if(!document.head.querySelector("style[data-wp-hash='20baea7265']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","20baea7265"),o.appendChild(document.createTextNode(`.comments-field {
  align-items: center;
  gap: 4px;
  display: flex;
}

.comments-field__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
}

.comments-field__count {
  color: inherit;
  font-size: inherit;
}

.comments-field--no-comments .comments-field__icon {
  display: none;
}
`)),document.head.appendChild(o)}var u=e(n()),Eo=({item:o})=>{let r=o.comment_count||0;return(0,u.jsxs)("div",{className:A("comments-field",{"comments-field--no-comments":r===0}),children:[(0,u.jsx)(R,{icon:k,className:"comments-field__icon"},"comments-icon"),(0,u.jsx)("span",{className:"comments-field__count",children:r===0?(0,q.__)("\u2014","spacepress-admin"):r},"comments-count")]})},z={render:Eo};var X=e(w()),Y=e(h()),Z=e(W()),E=e(L()),Q=e(K());import{withEditor as So,withStylesId as Do}from"@spacepress-admin/lazy-editor";if(!document.head.querySelector("style[data-wp-hash='36830438a4']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","36830438a4"),o.appendChild(document.createTextNode(`.fields-content-preview {
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
}

.dataviews-view-grid .fields-content-preview .block-editor-block-preview__container {
  height: 100%;
}

.dataviews-view-table .fields-content-preview {
  text-wrap: balance;
  text-wrap: pretty;
  width: 120px;
  max-height: 160px;
}
`)),document.head.appendChild(o)}var s=e(n());function To({item:o,settings:r}){let t=(0,Y.useMemo)(()=>{if(o.blocks)return o.blocks;let i="";return typeof o.content=="string"?i=o.content:o.content&&typeof o.content=="object"&&(i=o.content.raw||o.content.rendered||""),(0,Z.parse)(i)},[o.content,o.blocks]),m=!t?.length;return(0,s.jsx)(Q.EditorProvider,{post:o,settings:r,children:(0,s.jsxs)("div",{className:"fields-content-preview",children:[m&&(0,X.__)("Empty content","spacepress-admin"),!m&&(0,s.jsx)(E.BlockPreview.Async,{children:(0,s.jsx)(E.BlockPreview,{blocks:t})})]})})}var No=Do(So(To)),oo={render:({item:o,...r})=>(0,s.jsx)(No,{item:o,postId:o.id.toString(),postType:o.type,...r})};function ro(o){if(!o)return"";let r=new DOMParser().parseFromString(o,"text/html");for(let t of r.querySelectorAll("script, style, template"))t.remove();return(r.body.textContent??"").replace(/\s+/g," ").trim()}function v(o){return ro(typeof o.excerpt=="string"?o.excerpt:o.excerpt?.rendered??"")}var S=e(n());function Vo({item:o}){let r=v(o);return r?(0,S.jsx)("div",{className:"excerpt-field__content",children:r}):(0,S.jsx)("span",{className:"excerpt-field__empty",children:"\u2014"})}var to={render:Vo};var no=e(mo()),fo=e(po());function l(o){return(0,no.useSelect)(r=>{let{getEntityRecord:t}=r(fo.store);return o?t("postType","attachment",o):null},[o])}var D=e(n()),ao=({item:o,config:r})=>{let t=o.featured_media,m=l(t),i=m?.source_url;return i?(0,D.jsx)("img",{className:"fields-controls__featured-image-image",src:i,alt:"",srcSet:m?.media_details?.sizes?Object.values(m.media_details.sizes).map(a=>`${a.source_url} ${a.width}w`).join(", "):void 0,sizes:r?.sizes||"100vw"}):(0,D.jsx)("span",{className:"fields-controls__featured-image-placeholder","data-empty":t?void 0:""})};var b=e(lo()),co=e(h()),uo=e(L());var wo=e(w()),p=e(n()),ho=({data:o,field:r,onChange:t})=>{let{id:m}=r,i=r.getValue({item:o}),a=l(i),c=(0,co.useCallback)(d=>t({[m]:d}),[m,t]),T=a?.source_url,vo=a?.title?.rendered;return(0,p.jsx)("fieldset",{className:"fields-controls__featured-image",children:(0,p.jsx)("div",{className:"fields-controls__featured-image-container",children:(0,p.jsx)(uo.MediaUpload,{onSelect:d=>{c(d.id)},allowedTypes:["image"],render:({open:d})=>(0,p.jsx)("div",{role:"button",tabIndex:-1,onClick:()=>{d()},onKeyDown:d,children:(0,p.jsx)(b.__experimentalGrid,{rowGap:0,columnGap:8,templateColumns:"24px 1fr 24px",children:T?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("img",{className:"fields-controls__featured-image-image",alt:"",width:24,height:24,src:T}),(0,p.jsx)("span",{className:"fields-controls__featured-image-title",children:vo}),(0,p.jsx)(b.Button,{size:"small",className:"fields-controls__featured-image-remove-button",icon:F,onClick:bo=>{bo.stopPropagation(),c(0)}})]}):(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("span",{className:"fields-controls__featured-image-placeholder",style:{width:"24px",height:"24px"}}),(0,p.jsx)("span",{className:"fields-controls__featured-image-title",children:(0,wo.__)("Choose an image\u2026","spacepress-admin")})]})})})})})})};var go={Edit:ho,render:ao};if(!document.head.querySelector("style[data-wp-hash='c49d710ef4']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","c49d710ef4"),o.appendChild(document.createTextNode(`.dataviews-view-grid__media--clickable {
  color: inherit;
  text-decoration: none;
}

.dataviews-media-field__featured-mixed {
  height: calc(100% - 60px);
  margin: 30px;
  display: flex;
  overflow: hidden;
}

.dataviews-media-field__featured-mixed p {
  margin: 0;
  font-size: 1.5vw;
  position: relative;
  mask-image: linear-gradient(#000 0% 60%, #0003 80%, #0000 100%);
}
`)),document.head.appendChild(o)}var _=e(n());function Ao({item:o}){let r=l(o.featured_media)?.source_url;return r?(0,_.jsx)("img",{className:"fields-controls__featured-image-image",src:r,alt:""}):(0,_.jsx)("div",{className:"dataviews-media-field__featured-mixed",children:(0,_.jsx)("p",{children:v(o)})})}var yo={render:Ao};var xo={getValue:o=>o.item.date===null?"no set":new Date(o.item.date).getFullYear().toString()};var Ar=[Object.assign({id:"comment_count"},z),Object.assign({id:"content-preview"},oo),Object.assign({id:"excerpt"},to),Object.assign({id:"featured_media"},go),Object.assign({id:"featured_mixed"},yo),Object.assign({id:"year"},xo)];export{Ar as default};
