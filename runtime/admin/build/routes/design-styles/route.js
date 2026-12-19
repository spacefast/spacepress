import '__i18n__';
var Ne=Object.create;var ee=Object.defineProperty;var Ue=Object.getOwnPropertyDescriptor;var Me=Object.getOwnPropertyNames;var De=Object.getPrototypeOf,Ve=Object.prototype.hasOwnProperty;var b=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var He=(t,e,o,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Me(e))!Ve.call(t,s)&&s!==o&&ee(t,s,{get:()=>e[s],enumerable:!(r=Ue(e,s))||r.enumerable});return t};var i=(t,e,o)=>(o=t!=null?Ne(De(t)):{},He(e||!t||!t.__esModule?ee(o,"default",{value:t,enumerable:!0}):o,t));var $=b((yt,oe)=>{"use strict";oe.exports=window.wp.data});var W=b((bt,se)=>{"use strict";se.exports=window.wp.coreData});var Y=b((St,ne)=>{"use strict";ne.exports=function t(e,o){if(e===o)return!0;if(e&&o&&typeof e=="object"&&typeof o=="object"){if(e.constructor!==o.constructor)return!1;var r,s,n;if(Array.isArray(e)){if(r=e.length,r!=o.length)return!1;for(s=r;s--!==0;)if(!t(e[s],o[s]))return!1;return!0}if(e instanceof Map&&o instanceof Map){if(e.size!==o.size)return!1;for(s of e.entries())if(!o.has(s[0]))return!1;for(s of e.entries())if(!t(s[1],o.get(s[0])))return!1;return!0}if(e instanceof Set&&o instanceof Set){if(e.size!==o.size)return!1;for(s of e.entries())if(!o.has(s[0]))return!1;return!0}if(ArrayBuffer.isView(e)&&ArrayBuffer.isView(o)){if(r=e.length,r!=o.length)return!1;for(s=r;s--!==0;)if(e[s]!==o[s])return!1;return!0}if(e.constructor===RegExp)return e.source===o.source&&e.flags===o.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===o.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===o.toString();if(n=Object.keys(e),r=n.length,r!==Object.keys(o).length)return!1;for(s=r;s--!==0;)if(!Object.prototype.hasOwnProperty.call(o,n[s]))return!1;for(s=r;s--!==0;){var l=n[s];if(!t(e[l],o[l]))return!1}return!0}return e!==e&&o!==o}});var I=b((ht,le)=>{"use strict";le.exports=window.wp.components});var T=b((kt,ie)=>{"use strict";ie.exports=window.wp.i18n});var q=b((_t,ae)=>{"use strict";ae.exports=window.wp.blockEditor});var K=b((Et,ce)=>{"use strict";ce.exports=window.wp.element});var ue=b((Ct,de)=>{"use strict";de.exports=window.wp.blocks});var x=b((Gt,ge)=>{"use strict";ge.exports=window.ReactJSXRuntime});var he=b((Tt,Se)=>{"use strict";Se.exports=window.wp.editor});var _e=b((Lt,ke)=>{"use strict";ke.exports=window.wp.mediaUtils});function $e(t){let e=window.spAdmin;return!!e&&typeof e=="object"&&t in e&&e[t]===!0}function te(){return $e("canPreviewHome")}var J=i($()),Q=i(W());function re(t){var e,o,r="";if(typeof t=="string"||typeof t=="number")r+=t;else if(typeof t=="object")if(Array.isArray(t)){var s=t.length;for(e=0;e<s;e++)t[e]&&(o=re(t[e]))&&(r&&(r+=" "),r+=o)}else for(o in t)t[o]&&(r&&(r+=" "),r+=o);return r}function We(){for(var t,e,o=0,r="",s=arguments.length;o<s;o++)(t=arguments[o])&&(e=re(t))&&(r&&(r+=" "),r+=e);return r}var F=We;var Re=i(Y()),B=i(I()),O=i(T()),k=i(q()),c=i(K());import{getStyle as Pe,getPalettes as st}from"@spacepress-admin/global-styles-engine";var u=i(T()),L=[{slug:"theme-colors",title:(0,u.__)("Included Colors","spacepress-admin"),origin:"theme",type:"colors"},{slug:"theme-gradients",title:(0,u.__)("Included Gradients","spacepress-admin"),origin:"theme",type:"gradients"},{slug:"custom-colors",title:(0,u.__)("Custom Colors","spacepress-admin"),origin:"custom",type:"colors"},{slug:"custom-gradients",title:(0,u.__)("Custom Gradients","spacepress-admin"),origin:"custom",type:"gradients"},{slug:"duotones",title:(0,u.__)("Duotones","spacepress-admin"),origin:"theme",type:"duotones"},{slug:"default-colors",title:(0,u.__)("Default Colors","spacepress-admin"),origin:"default",type:"colors"},{slug:"default-gradients",title:(0,u.__)("Default Gradients","spacepress-admin"),origin:"default",type:"gradients"}],Ye=[{slug:"site-identity",title:(0,u.__)("Identity","spacepress-admin"),blocks:["core/site-logo","core/site-title","core/site-tagline"]},{slug:"design",title:(0,u.__)("Design","spacepress-admin"),blocks:["core/navigation","core/avatar","core/post-time-to-read"],exclude:["core/home-link","core/navigation-link"]},{slug:"posts",title:(0,u.__)("Posts","spacepress-admin"),blocks:["core/post-title","core/post-excerpt","core/post-author","core/post-author-name","core/post-author-biography","core/post-date","core/post-terms","core/term-description","core/query-title","core/query-no-results","core/query-pagination","core/query-numbers"]},{slug:"comments",title:(0,u.__)("Comments","spacepress-admin"),blocks:["core/comments-title","core/comments-pagination","core/comments-pagination-numbers","core/comments","core/comments-author-name","core/comment-content","core/comment-date","core/comment-edit-link","core/comment-reply-link","core/comment-template","core/post-comments-count","core/post-comments-link"]}],qe=[...Ye,{slug:"media",title:(0,u.__)("Media","spacepress-admin"),blocks:["core/post-featured-image"]},{slug:"widgets",title:(0,u.__)("Widgets","spacepress-admin"),blocks:[]},{slug:"embed",title:(0,u.__)("Embeds","spacepress-admin"),include:[]}],pe=[{slug:"overview",title:(0,u.__)("Overview","spacepress-admin"),blocks:[]},{slug:"text",title:(0,u.__)("Text","spacepress-admin"),blocks:["core/post-content","core/home-link","core/navigation-link"]},{slug:"colors",title:(0,u.__)("Colors","spacepress-admin"),blocks:[]},{slug:"blocks",title:(0,u.__)("All Blocks","spacepress-admin"),blocks:[],subcategories:qe}],Ke=`
	.is-root-container {
		display: flow-root;
	}
`,me=`
	body {
		position: relative;
		padding: 32px !important;
	}

	${Ke}

	.spacepress-admin-style-book__examples {
		max-width: 1200px;
		margin: 0 auto;
	}

	.spacepress-admin-style-book__example {
	    max-width: 900px;
		border-radius: 2px;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		gap: 40px;
		padding: 16px;
		width: 100%;
		box-sizing: border-box;
		scroll-margin-top: 32px;
		scroll-margin-bottom: 32px;
		margin: 0 auto 40px auto;
	}

	.spacepress-admin-style-book__example.is-selected {
		box-shadow: 0 0 0 1px var(--wpds-color-stroke-focus);
	}

	.spacepress-admin-style-book__example.is-disabled-example {
		pointer-events: none;
	}

	.spacepress-admin-style-book__example:focus:not(:disabled) {
		box-shadow: 0 0 0 var(--wpds-border-width-focus) var(--wpds-color-stroke-focus);
		outline: 3px solid transparent;
	}

	.spacepress-admin-style-book__duotone-example > div:first-child {
		display: flex;
		aspect-ratio: 16 / 9;
		grid-row: span 1;
		grid-column: span 2;
	}
	.spacepress-admin-style-book__duotone-example img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.spacepress-admin-style-book__duotone-example > div:not(:first-child) {
		height: 20px;
		border: 1px solid color-mix( in srgb, currentColor 10%, transparent );
	}

	.spacepress-admin-style-book__color-example {
		border: 1px solid color-mix( in srgb, currentColor 10%, transparent );
	}

	.spacepress-admin-style-book__subcategory-title,
	.spacepress-admin-style-book__example-title {
		font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
		font-size: 13px;
		font-weight: normal;
		line-height: normal;
		margin: 0;
		text-align: left;
		padding-top: 8px;
		border-top: 1px solid color-mix( in srgb, currentColor 10%, transparent );
		color: color-mix( in srgb, currentColor 60%, transparent );
	}

	.spacepress-admin-style-book__subcategory-title {
		font-size: 16px;
		margin-bottom: 40px;
    	padding-bottom: 8px;
	}

	.spacepress-admin-style-book__example-preview {
		width: 100%;
	}

	.spacepress-admin-style-book__example-preview .block-editor-block-list__insertion-point,
	.spacepress-admin-style-book__example-preview .block-list-appender {
		display: none;
	}
	:where(.is-root-container > .wp-block:first-child) {
		margin-top: 0;
	}
	:where(.is-root-container > .wp-block:last-child) {
		margin-bottom: 0;
	}
`;function N(t,e){if(!t?.slug||!e?.length)return;let o=t?.subcategories??[];if(o.length){let l=o.map(p=>N(p,e)).filter(p=>p!==void 0);return{title:t.title,slug:t.slug,subcategories:l.length>0?l:void 0}}let r=t?.blocks||[],s=t?.exclude||[],n=e.filter(l=>!s.includes(l.name)&&(l.category===t.slug||r.includes(l.name)));if(n.length)return{title:t.title,slug:t.slug,examples:n}}var h=i(T()),f=i(ue());var fe=i(I()),U=i(q()),z=i(x()),ze=({colors:t,type:e,templateColumns:o="1fr 1fr",itemHeight:r="52px"})=>t?(0,z.jsx)(fe.__experimentalGrid,{templateColumns:o,rowGap:8,columnGap:16,children:t.map(s=>{let n=e==="gradients"?(0,U.__experimentalGetGradientClass)(s.slug):(0,U.getColorClassName)("background-color",s.slug),l=F("spacepress-admin-style-book__color-example",n);return(0,z.jsx)("div",{className:l,style:{height:r}},s.slug)})}):null,j=ze;var X=i(I()),G=i(x()),je=({duotones:t})=>t?(0,G.jsx)(X.__experimentalGrid,{columns:2,rowGap:16,columnGap:16,children:t.map(e=>(0,G.jsxs)(X.__experimentalGrid,{className:"spacepress-admin-style-book__duotone-example",columns:2,rowGap:8,columnGap:8,children:[(0,G.jsx)("div",{children:(0,G.jsx)("img",{alt:`Duotone example: ${e.slug}`,src:"https://s.w.org/images/core/5.3/MtBlanc1.jpg",style:{filter:`url(#wp-duotone-${e.slug})`}})}),e.colors.map(o=>(0,G.jsx)("div",{className:"spacepress-admin-style-book__color-example",style:{backgroundColor:o}},o))]},e.slug))}):null,ye=je;var M=i(x());function be(t,e){return(0,f.getBlockFromExample)(t,{...e,attributes:{...e?.attributes,style:void 0}})}function Xe(t){if(!t)return[];let e=[];return L.forEach(o=>{let r=t[o.type],s=Array.isArray(r)?r.find(n=>n.slug===o.origin):void 0;s?.[o.type]&&e.push({name:o.slug,title:o.title,category:"colors",blocks:null,content:o.type==="duotones"?(0,M.jsx)(ye,{duotones:s[o.type]}):(0,M.jsx)(j,{colors:s[o.type],type:o.type})})}),e}function Je(t){let e=[],o=Array.isArray(t?.colors)?t.colors.find(n=>n.slug==="theme")?.colors:void 0;if(o){let n={name:"theme-colors",title:(0,h.__)("Colors","spacepress-admin"),category:"overview",blocks:null,content:(0,M.jsx)(j,{colors:o,type:"colors",templateColumns:"repeat(auto-fill, minmax( 200px, 1fr ))",itemHeight:"32px"})};e.push(n)}let r=[];if((0,f.getBlockType)("core/heading")){let n=(0,f.createBlock)("core/heading",{content:(0,h.__)("AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz0123456789X{(\u2026)},.-<>?!*&:/A@HELFO\u2122\xA9","spacepress-admin"),level:1});r.push(n)}if((0,f.getBlockType)("core/paragraph")){let n=(0,f.createBlock)("core/paragraph",{content:(0,h.__)("A paragraph in a website refers to a distinct block of text that is used to present and organize information. It is a fundamental unit of content in web design and is typically composed of a group of related sentences or thoughts focused on a particular topic or idea. Paragraphs play a crucial role in improving the readability and user experience of a website. They break down the text into smaller, manageable chunks, allowing readers to scan the content more easily.","spacepress-admin")}),l=(0,f.createBlock)("core/paragraph",{content:(0,h.__)("Additionally, paragraphs help structure the flow of information and provide logical breaks between different concepts or pieces of information. In terms of formatting, paragraphs in websites are commonly denoted by a vertical gap or indentation between each block of text. This visual separation helps visually distinguish one paragraph from another, creating a clear and organized layout that guides the reader through the content smoothly.","spacepress-admin")});if((0,f.getBlockType)("core/group")){let p=(0,f.createBlock)("core/group",{layout:{type:"grid",columnCount:2,minimumColumnWidth:"12rem"},style:{spacing:{blockGap:"1.5rem"}}},[n,l]);r.push(p)}else r.push(n)}return r.length&&e.push({name:"typography",title:(0,h.__)("Typography","spacepress-admin"),category:"overview",blocks:r}),["core/image","core/separator","core/buttons","core/pullquote","core/search"].forEach(n=>{let l=(0,f.getBlockType)(n);if(l&&l.example){let p={name:n,title:l.title,category:"overview",blocks:be(n,l.example)};e.push(p)}}),e}function xe(t){let e=(0,f.getBlockTypes)().filter(l=>{let{name:p,example:d,supports:v}=l;return p!=="core/heading"&&!!d&&v?.inserter!==!1}).map(l=>({name:l.name,title:l.title,category:l.category,blocks:be(l.name,l.example)}));if(!!!(0,f.getBlockType)("core/heading"))return e;let r={name:"core/heading",title:(0,h.__)("Headings","spacepress-admin"),category:"text",blocks:[1,2,3,4,5,6].map(l=>(0,f.createBlock)("core/heading",{content:(0,h.sprintf)((0,h.__)("Heading %d","spacepress-admin"),l),level:l}))},s=Xe(t),n=Je(t);return[r,...s,...e,...n]}if(!document.head.querySelector("style[data-wp-hash='3660ad12cc']")){let t=document.createElement("style");t.setAttribute("data-wp-hash","3660ad12cc"),t.appendChild(document.createTextNode(`.spacepress-admin-style-book {
  width: 100%;
  height: 100%;
}

.spacepress-admin-style-book.is-button {
  border-radius: 8px;
}

.spacepress-admin-style-book {
  flex-direction: column;
  align-items: stretch;
  display: flex;
}

.spacepress-admin-style-book__iframe {
  width: 100%;
  height: 100%;
  display: block;
}

.spacepress-admin-style-book__iframe.is-button {
  border-radius: 8px;
}

.spacepress-admin-style-book__iframe.is-focused {
  outline: calc(2 * var(--wpds-border-width-focus)) solid var(--wpds-color-stroke-focus);
  outline-offset: calc(-2 * var(--wpds-border-width-focus));
}
`)),document.head.appendChild(t)}var D=i(W()),V=i($()),w=i(K()),Ee=i(he()),we=i(_e());import{useNavigate as Qe,useSearch as Ze}from"@wordpress/route";import{generateGlobalStyles as et,mergeGlobalStyles as tt}from"@spacepress-admin/global-styles-engine";function ve(t){let{userGlobalStyles:e}=(0,V.useSelect)(r=>{let{getEntityRecord:s,getEditedEntityRecord:n,canUser:l}=r(D.store);if(!t)return{userGlobalStyles:void 0};let p=l("update",{kind:"root",name:"globalStyles",id:t}),d;return typeof p=="boolean"&&(p?d=n("root","globalStyles",t):d=s("root","globalStyles",t,{context:"view"})),{userGlobalStyles:d}},[t]),o=(0,V.useSelect)(r=>r(D.store).__experimentalGetCurrentThemeBaseGlobalStyles(),[]);return(0,w.useMemo)(()=>{if(!e||!o)return{user:void 0,base:void 0,merged:void 0};let r=e,s=o,n=tt(s,r);return{user:r,base:s,merged:n}},[e,o])}function Ce(){let{styles:t,__unstableResolvedAssets:e,colors:o,gradients:r,__experimentalDiscussionSettings:s,mediaUpload:n}=(0,V.useSelect)(d=>{let{getEditorSettings:v}=d(Ee.store),{canUser:_}=d(D.store),y=v(),E=_("create",{kind:"root",name:"media"});return{styles:y.styles,__unstableResolvedAssets:y.__unstableResolvedAssets,colors:y.colors,gradients:y.gradients,__experimentalDiscussionSettings:y.__experimentalDiscussionSettings,mediaUpload:E?we.uploadMedia:void 0}},[]),l=(0,w.useMemo)(()=>t?Object.values(t??[]).filter(d=>!d.isGlobalStyles):[],[t]),p=(0,w.useMemo)(()=>({__unstableResolvedAssets:e,settings:{color:{palette:{theme:o},gradients:{theme:r},duotone:{theme:[]}}},__experimentalDiscussionSettings:s,mediaUpload:n}),[o,r,e,s,n]);return[l,p]}function Ge(t,e,o){let[r,s]=(0,w.useMemo)(()=>et(t),[t]),n=(0,w.useMemo)(()=>[...e??[],...r??[]],[e,r]),l=(0,w.useMemo)(()=>({...o,__experimentalFeatures:s,styles:n}),[s,o,n]);return{styles:n,settings:l}}function Be(){let t=Qe(),e=Ze({from:"/design/styles"});return(0,w.useMemo)(()=>[e.section,s=>{t({search:{...e,section:s}})}],[t,e])}var ot=i(Y());function Oe(t){return t?`is-style-${t}`:""}var a=i(x()),rt=t=>t&&typeof t=="string"&&(t==="/"||t.startsWith("/typography")||t.startsWith("/colors")||t.startsWith("/blocks"))?{top:!0}:null;function nt(t,e){return e?t.map(o=>({...o,variation:e,blocks:{...o.blocks,attributes:{...o.blocks.attributes,style:void 0,className:Oe(e)}}})):t}function lt(t){let e=[],o=N({slug:"overview",title:"Overview"},t);o?.examples&&e.push(...o.examples);let r=t.filter(s=>s.category!=="overview"&&!o?.examples?.find(n=>n.name===s.name));return e.push(...r),e}var it=(t,e)=>{if(!t||!e||!e?.contentDocument)return;let o=t==="top"?e.contentDocument.body:e.contentDocument.getElementById(t);o&&o.scrollIntoView({behavior:"smooth"})},at=({id:t})=>{let{merged:e}=ve(t),[o,r]=Ce(),[s,n]=Be(),l=(0,c.useCallback)(m=>!!(s===`/blocks/${encodeURIComponent(m)}`||s?.startsWith(`/blocks/${encodeURIComponent(m)}/`)),[s]),p=(0,c.useCallback)((m,C=!1)=>{if(L.find(Le=>Le.slug===m)){n("/colors/palette");return}if(m==="typography"){n("/typography");return}C||n(`/blocks/${encodeURIComponent(m)}`)},[n]),d=(0,c.useMemo)(()=>Pe(e,"color.text"),[e]),v=(0,c.useMemo)(()=>Pe(e,"color.background"),[e]),_=(0,c.useMemo)(()=>e||{settings:r?.settings},[e,r]),y=(0,c.useMemo)(()=>st(_),[_]),E=(0,c.useRef)(y);(0,Re.default)(E.current,y)||(E.current=y);let R=E.current,S=(0,c.useMemo)(()=>R?xe(R):[],[R]),g=null,A=null;if(s?.includes("/colors"))g="colors";else if(s?.includes("/typography"))g="text";else if(s?.includes("/blocks")){g="blocks";let m=decodeURIComponent(s).split("/blocks/")[1];m?.includes("/variations")&&([m,A]=m.split("/variations/")),m&&S.find(C=>C.name===m)&&(g=m)}else t&&(g="overview");let P=pe.find(m=>m.slug===g),H=(0,c.useMemo)(()=>{if(!P){let m=S.find(C=>C.name===g);return{slug:g||"unknown",title:g||"Unknown",examples:m?[m]:[]}}return N(P,S)},[P,S,g]),Z=(0,c.useMemo)(()=>{if(!g)return{slug:"all",title:"All Examples",examples:lt(S)};if(A){let m=(H?.examples||[]).filter(C=>C!==void 0);return{slug:g,title:P?.title||g,examples:nt(m,A)}}return H||{slug:"",title:"",examples:[]}},[g,S,A,H,P]),Te=(0,c.useMemo)(()=>rt(s),[s]);return!_||!Z?null:(0,a.jsx)("div",{className:"spacepress-admin-style-book",style:{color:d,background:v},children:(0,a.jsx)(ct,{category:P,examples:Z,isSelected:t?l:void 0,onSelect:t?p:void 0,globalStyles:e,serverCSS:o,serverSettings:r,goTo:Te})})},ct=({category:t,examples:e,isSelected:o,onSelect:r,globalStyles:s,title:n="",serverCSS:l,serverSettings:p,goTo:d})=>{let{styles:v,settings:_}=Ge(s,l,p),y=(0,c.useMemo)(()=>({..._,isPreviewMode:!0}),[_]),[E,R]=(0,c.useState)(!1),S=(0,c.useRef)(null),g=()=>R(!0);return(0,c.useLayoutEffect)(()=>{E&&S?.current&&d?.top&&it("top",S?.current)},[d,E]),(0,a.jsx)(k.BlockEditorProvider,{settings:y,children:(0,a.jsxs)(k.__unstableIframe,{className:"spacepress-admin-style-book__iframe",name:"style-book-canvas",tabIndex:0,onLoad:g,ref:S,children:[(0,a.jsx)(k.__unstableEditorStyles,{styles:v}),(0,a.jsx)("style",{children:me}),(0,a.jsx)(pt,{className:"spacepress-admin-style-book__examples",category:t,examples:e,label:n?(0,O.sprintf)((0,O.__)("Examples of blocks in the %s category","spacepress-admin"),n):(0,O.__)("Examples of blocks","spacepress-admin"),isSelected:o,onSelect:r,settings:y},n)]})})},pt=(0,c.memo)(({className:t,examples:e,label:o,isSelected:r,onSelect:s,settings:n})=>(0,a.jsxs)(B.Composite,{orientation:"vertical",className:t,"aria-label":o,role:"grid",children:[e.examples?.length&&e.examples.map(l=>(0,a.jsx)(Ae,{id:`example-${l.name}`,title:l.title,content:l.content,blocks:l.blocks,isSelected:r?.(l.name),onClick:s?()=>s(l.name,!!l.variation):void 0,settings:n},l.name)),e.subcategories?.length&&e.subcategories?.map(l=>(0,a.jsxs)(B.Composite.Group,{className:"spacepress-admin-style-book__subcategory",children:[(0,a.jsx)(B.Composite.GroupLabel,{children:(0,a.jsx)("h2",{className:"spacepress-admin-style-book__subcategory-title",children:l.title})}),(0,a.jsx)(mt,{examples:l,isSelected:r,onSelect:s,settings:n})]},`subcategory-${l.slug}`))]})),mt=({examples:t,isSelected:e,onSelect:o,settings:r})=>!!t?.examples?.length&&t.examples.map(s=>(0,a.jsx)(Ae,{id:`example-${s.name}`,title:s.title,content:s.content,blocks:s.blocks,isSelected:e?.(s.name),onClick:o?()=>o(s.name):void 0,settings:r},s.name)),dt=["example-duotones"],Ae=({id:t,title:e,blocks:o,isSelected:r,onClick:s,content:n,settings:l})=>{let p=(0,c.useMemo)(()=>Array.isArray(o)?o:[o],[o]),d=dt.includes(t)||!s?{disabled:!0,accessibleWhenDisabled:!!s}:{};return(0,a.jsx)("div",{role:"row",children:(0,a.jsx)("div",{role:"gridcell",children:(0,a.jsxs)(B.Composite.Item,{className:F("spacepress-admin-style-book__example",{"is-selected":r,"is-disabled-example":!!d?.disabled}),id:t,"aria-label":s?(0,O.sprintf)((0,O.__)("Open %s styles in Styles panel","spacepress-admin"),e):void 0,render:(0,a.jsx)("div",{}),role:s?"button":void 0,onClick:s,...d,children:[(0,a.jsx)("span",{className:"spacepress-admin-style-book__example-title",children:e}),(0,a.jsx)("div",{className:"spacepress-admin-style-book__example-preview","aria-hidden":!0,children:(0,a.jsx)(B.Disabled,{className:"spacepress-admin-style-book__example-preview__content",children:n||(0,a.jsx)(k.BlockEditorProvider,{value:p,settings:l,children:(0,a.jsx)(k.BlockList,{renderAppender:!1})})})})]})})})},Fe=at;var Ie=i(x());function ut({postId:t}){return(0,Ie.jsx)(Fe,{id:t})}var Qt={canvas:async({search:t})=>{let e=await(0,J.resolveSelect)(Q.store).__experimentalGetCurrentGlobalStylesId();return!te()||t.preview==="stylebook"||!e?{postType:"wp_global_styles",postId:e,component:ut,isPreview:!0}:{isPreview:!0,editLink:null}},inspector:async()=>!!await(0,J.resolveSelect)(Q.store).__experimentalGetCurrentGlobalStylesId()};export{Qt as route};
