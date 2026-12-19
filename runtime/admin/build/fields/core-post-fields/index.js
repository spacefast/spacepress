import '__i18n__';
var So=Object.create;var j=Object.defineProperty;var Do=Object.getOwnPropertyDescriptor;var No=Object.getOwnPropertyNames;var To=Object.getPrototypeOf,Vo=Object.prototype.hasOwnProperty;var a=(o,r)=>()=>(r||o((r={exports:{}}).exports,r),r.exports);var Bo=(o,r,e,m)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of No(r))!Vo.call(o,i)&&i!==e&&j(o,i,{get:()=>r[i],enumerable:!(m=Do(r,i))||m.enumerable});return o};var t=(o,r,e)=>(e=o!=null?So(To(o)):{},Bo(r||!o||!o.__esModule?j(e,"default",{value:o,enumerable:!0}):e,o));var x=a((Wo,O)=>{"use strict";O.exports=window.wp.i18n});var v=a((Jo,q)=>{"use strict";q.exports=window.wp.element});var b=a(($o,H)=>{"use strict";H.exports=window.wp.primitives});var p=a((Ko,z)=>{"use strict";z.exports=window.ReactJSXRuntime});var W=a((rr,G)=>{"use strict";G.exports=window.React});var Q=a((sr,Z)=>{"use strict";Z.exports=window.wp.blocks});var N=a((dr,oo)=>{"use strict";oo.exports=window.wp.blockEditor});var to=a((lr,ro)=>{"use strict";ro.exports=window.wp.editor});var B=a((br,so)=>{"use strict";so.exports=window.wp.components});var co=a((Pr,lo)=>{"use strict";lo.exports=window.wp.data});var go=a((Cr,uo)=>{"use strict";uo.exports=window.wp.coreData});function I(o){var r,e,m="";if(typeof o=="string"||typeof o=="number")m+=o;else if(typeof o=="object")if(Array.isArray(o)){var i=o.length;for(r=0;r<i;r++)o[r]&&(e=I(o[r]))&&(m&&(m+=" "),m+=e)}else for(e in o)o[e]&&(m&&(m+=" "),m+=e);return m}function Ao(){for(var o,r,e=0,m="",i=arguments.length;e<i;e++)(o=arguments[e])&&(r=I(o))&&(m&&(m+=" "),m+=r);return m}var U=Ao;var X=t(x());var _=t(b(),1),F=t(p(),1),L=(0,F.jsx)(_.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F.jsx)(_.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})});var k=t(b(),1),E=t(p(),1),S=(0,E.jsx)(k.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E.jsx)(k.Path,{d:"M5 12H19"})});var J=t(v(),1),$=t(b(),1),K=t(p(),1),D=(0,J.forwardRef)(function({icon:r,size:e=24,style:m,...i},d){let f=r.props.style||m?{...r.props.style,...m}:void 0;return(0,K.jsx)($.SVG,{ref:d,...r.props,...i,...f?{style:f}:{},width:e,height:e})});if(!document.head.querySelector("style[data-wp-hash='20baea7265']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","20baea7265"),o.appendChild(document.createTextNode(`.comments-field {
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
`)),document.head.appendChild(o)}var w=t(p()),Mo=({item:o})=>{let r=o.comment_count||0;return(0,w.jsxs)("div",{className:U("comments-field",{"comments-field--no-comments":r===0}),children:[(0,w.jsx)(D,{icon:L,className:"comments-field__icon"},"comments-icon"),(0,w.jsx)("span",{className:"comments-field__count",children:r===0?(0,X.__)("\u2014","spacepress-admin"):r},"comments-count")]})},Y={render:Mo};var eo=t(x()),mo=t(v()),io=t(Q()),T=t(N()),po=t(to());import{withEditor as jo,withStylesId as Io}from"@spacepress-admin/lazy-editor";if(!document.head.querySelector("style[data-wp-hash='36830438a4']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","36830438a4"),o.appendChild(document.createTextNode(`.fields-content-preview {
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
`)),document.head.appendChild(o)}var s=t(p());function Uo({item:o,settings:r}){let e=(0,mo.useMemo)(()=>{if(o.blocks)return o.blocks;let i="";return typeof o.content=="string"?i=o.content:o.content&&typeof o.content=="object"&&(i=o.content.raw||o.content.rendered||""),(0,io.parse)(i)},[o.content,o.blocks]),m=!e?.length;return(0,s.jsx)(po.EditorProvider,{post:o,settings:r,children:(0,s.jsxs)("div",{className:"fields-content-preview",children:[m&&(0,eo.__)("Empty content","spacepress-admin"),!m&&(0,s.jsx)(T.BlockPreview.Async,{children:(0,s.jsx)(T.BlockPreview,{blocks:e})})]})})}var Oo=Io(jo(Uo)),no={render:({item:o,...r})=>(0,s.jsx)(Oo,{item:o,postId:o.id.toString(),postType:o.type,...r})};function ao(o){if(!o)return"";let r=new DOMParser().parseFromString(o,"text/html");for(let e of r.querySelectorAll("script, style, template"))e.remove();return(r.body.textContent??"").replace(/\s+/g," ").trim()}function P(o){return ao(typeof o.excerpt=="string"?o.excerpt:o.excerpt?.rendered??"")}var V=t(p());function qo({item:o}){let r=P(o);return r?(0,V.jsx)("div",{className:"excerpt-field__content",children:r}):(0,V.jsx)("span",{className:"excerpt-field__empty",children:"\u2014"})}var fo={render:qo};var u=t(B(),1);if(!document.head.querySelector("style[data-wp-hash='b9f7fff1f6']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","b9f7fff1f6"),o.appendChild(document.createTextNode(`.spacepress-admin-media-loading {
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  display: flex;
}

.spacepress-admin-media-loading .components-spinner {
  margin: 0;
}
`)),document.head.appendChild(o)}var c=t(p(),1);function g({resource:o}){return o.kind==="error"?(0,c.jsxs)(u.Notice,{status:"error",isDismissible:!1,children:[o.message," ",(0,c.jsx)(u.Button,{variant:"secondary",onClick:o.retry,children:"Retry media"})]}):(0,c.jsx)("div",{className:"spacepress-admin-media-loading",children:(0,c.jsx)(u.Spinner,{})})}var yo=t(co()),xo=t(go());var ho=t(W(),1);function wo(o,r,e){let m=(0,ho.useCallback)(()=>{},[]);return{kind:"ready",url:r,retry:m}}function h(o){let r=(0,yo.useSelect)(m=>{let{getEntityRecord:i}=m(xo.store);return o?i("postType","attachment",o):null},[o]),e=wo(r?.id,r?.source_url,r?.modified);return{media:r,resource:e}}var C=t(p()),vo=({item:o,config:r})=>{let e=o.featured_media,{media:m,resource:i}=h(e);if(i.kind!=="ready")return(0,C.jsx)(g,{resource:i});let d=i.url;return d?(0,C.jsx)("img",{className:"fields-controls__featured-image-image",src:d,alt:"",srcSet:m?.media_details?.sizes?Object.values(m.media_details.sizes).map(f=>`${f.source_url} ${f.width}w`).join(", "):void 0,sizes:r?.sizes||"100vw"}):(0,C.jsx)("span",{className:"fields-controls__featured-image-placeholder","data-empty":e?void 0:""})};var R=t(B()),bo=t(v()),_o=t(N());var ko=t(x()),n=t(p()),Po=({data:o,field:r,onChange:e})=>{let{id:m}=r,i=r.getValue({item:o}),{media:d,resource:f}=h(i),A=(0,bo.useCallback)(l=>e({[m]:l}),[m,e]);if(f.kind!=="ready")return(0,n.jsx)(g,{resource:f});let M=f.url,Lo=d?.title?.rendered;return(0,n.jsx)("fieldset",{className:"fields-controls__featured-image",children:(0,n.jsx)("div",{className:"fields-controls__featured-image-container",children:(0,n.jsx)(_o.MediaUpload,{onSelect:l=>{A(l.id)},allowedTypes:["image"],render:({open:l})=>(0,n.jsx)("div",{role:"button",tabIndex:-1,onClick:()=>{l()},onKeyDown:l,children:(0,n.jsx)(R.__experimentalGrid,{rowGap:0,columnGap:8,templateColumns:"24px 1fr 24px",children:M?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("img",{className:"fields-controls__featured-image-image",alt:"",width:24,height:24,src:M}),(0,n.jsx)("span",{className:"fields-controls__featured-image-title",children:Lo}),(0,n.jsx)(R.Button,{size:"small",className:"fields-controls__featured-image-remove-button",icon:S,onClick:Eo=>{Eo.stopPropagation(),A(0)}})]}):(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("span",{className:"fields-controls__featured-image-placeholder",style:{width:"24px",height:"24px"}}),(0,n.jsx)("span",{className:"fields-controls__featured-image-title",children:(0,ko.__)("Choose an image\u2026","spacepress-admin")})]})})})})})})};var Co={Edit:Po,render:vo};if(!document.head.querySelector("style[data-wp-hash='c49d710ef4']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","c49d710ef4"),o.appendChild(document.createTextNode(`.dataviews-view-grid__media--clickable {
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
`)),document.head.appendChild(o)}var y=t(p());function Ho({item:o}){let{resource:r}=h(o.featured_media);return r.kind!=="ready"?(0,y.jsx)(g,{resource:r}):r.url?(0,y.jsx)("img",{className:"fields-controls__featured-image-image",src:r.url,alt:""}):(0,y.jsx)("div",{className:"dataviews-media-field__featured-mixed",children:(0,y.jsx)("p",{children:P(o)})})}var Ro={render:Ho};var Fo={getValue:o=>o.item.date===null?"no set":new Date(o.item.date).getFullYear().toString()};var Yr=[Object.assign({id:"comment_count"},Y),Object.assign({id:"content-preview"},no),Object.assign({id:"excerpt"},fo),Object.assign({id:"featured_media"},Co),Object.assign({id:"featured_mixed"},Ro),Object.assign({id:"year"},Fo)];export{Yr as default};
