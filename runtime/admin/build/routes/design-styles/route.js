import '__i18n__';
var Re=Object.create;var Q=Object.defineProperty;var Ie=Object.getOwnPropertyDescriptor;var Te=Object.getOwnPropertyNames;var Le=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var x=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var Ne=(t,e,o,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Te(e))!Me.call(t,s)&&s!==o&&Q(t,s,{get:()=>e[s],enumerable:!(r=Ie(e,s))||r.enumerable});return t};var a=(t,e,o)=>(o=t!=null?Re(Le(t)):{},Ne(e||!t||!t.__esModule?Q(o,"default",{value:t,enumerable:!0}):o,t));var D=x((dt,te)=>{"use strict";te.exports=window.wp.data});var H=x((ut,oe)=>{"use strict";oe.exports=window.wp.coreData});var R=x((ft,re)=>{"use strict";re.exports=window.wp.components});var I=x((yt,ne)=>{"use strict";ne.exports=window.wp.i18n});var V=x((bt,le)=>{"use strict";le.exports=window.wp.blockEditor});var $=x((xt,ae)=>{"use strict";ae.exports=window.wp.element});var K=x((ht,pe)=>{"use strict";pe.exports=window.wp.blocks});var S=x((Et,me)=>{"use strict";me.exports=window.ReactJSXRuntime});var ye=x((Ft,fe)=>{"use strict";fe.exports=window.wp.editor});var xe=x((At,be)=>{"use strict";be.exports=window.wp.mediaUtils});var ve=x((Lt,we)=>{"use strict";we.exports=function t(e,o){if(e===o)return!0;if(e&&o&&typeof e=="object"&&typeof o=="object"){if(e.constructor!==o.constructor)return!1;var r,s,l;if(Array.isArray(e)){if(r=e.length,r!=o.length)return!1;for(s=r;s--!==0;)if(!t(e[s],o[s]))return!1;return!0}if(e instanceof Map&&o instanceof Map){if(e.size!==o.size)return!1;for(s of e.entries())if(!o.has(s[0]))return!1;for(s of e.entries())if(!t(s[1],o.get(s[0])))return!1;return!0}if(e instanceof Set&&o instanceof Set){if(e.size!==o.size)return!1;for(s of e.entries())if(!o.has(s[0]))return!1;return!0}if(ArrayBuffer.isView(e)&&ArrayBuffer.isView(o)){if(r=e.length,r!=o.length)return!1;for(s=r;s--!==0;)if(e[s]!==o[s])return!1;return!0}if(e.constructor===RegExp)return e.source===o.source&&e.flags===o.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===o.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===o.toString();if(l=Object.keys(e),r=l.length,r!==Object.keys(o).length)return!1;for(s=r;s--!==0;)if(!Object.prototype.hasOwnProperty.call(o,l[s]))return!1;for(s=r;s--!==0;){var n=l[s];if(!t(e[n],o[n]))return!1}return!0}return e!==e&&o!==o}});function ee(){let t=window.spAdmin;return!!t&&typeof t=="object"&&"canPreviewHome"in t&&t.canPreviewHome===!0}var X=a(D()),Z=a(H());function se(t){var e,o,r="";if(typeof t=="string"||typeof t=="number")r+=t;else if(typeof t=="object")if(Array.isArray(t)){var s=t.length;for(e=0;e<s;e++)t[e]&&(o=se(t[e]))&&(r&&(r+=" "),r+=o)}else for(o in t)t[o]&&(r&&(r+=" "),r+=o);return r}function Ue(){for(var t,e,o=0,r="",s=arguments.length;o<s;o++)(t=arguments[o])&&(e=se(t))&&(r&&(r+=" "),r+=e);return r}var A=Ue;var G=a(R()),O=a(I()),_=a(V()),d=a($());import{getStyle as Ge,getPalettes as Je,generateGlobalStyles as Qe}from"@spacepress-admin/global-styles-engine";var i=a(I()),T=[{slug:"theme-colors",title:(0,i.__)("Included Colors","spacepress-admin"),origin:"theme",type:"colors"},{slug:"theme-gradients",title:(0,i.__)("Included Gradients","spacepress-admin"),origin:"theme",type:"gradients"},{slug:"custom-colors",title:(0,i.__)("Custom Colors","spacepress-admin"),origin:"custom",type:"colors"},{slug:"custom-gradients",title:(0,i.__)("Custom Gradients","spacepress-admin"),origin:"custom",type:"gradients"},{slug:"duotones",title:(0,i.__)("Duotones","spacepress-admin"),origin:"theme",type:"duotones"},{slug:"default-colors",title:(0,i.__)("Default Colors","spacepress-admin"),origin:"default",type:"colors"},{slug:"default-gradients",title:(0,i.__)("Default Gradients","spacepress-admin"),origin:"default",type:"gradients"}],Y=[{slug:"site-identity",title:(0,i.__)("Identity","spacepress-admin"),blocks:["core/site-logo","core/site-title","core/site-tagline"]},{slug:"design",title:(0,i.__)("Design","spacepress-admin"),blocks:["core/navigation","core/avatar","core/post-time-to-read"],exclude:["core/home-link","core/navigation-link"]},{slug:"posts",title:(0,i.__)("Posts","spacepress-admin"),blocks:["core/post-title","core/post-excerpt","core/post-author","core/post-author-name","core/post-author-biography","core/post-date","core/post-terms","core/term-description","core/query-title","core/query-no-results","core/query-pagination","core/query-numbers"]},{slug:"comments",title:(0,i.__)("Comments","spacepress-admin"),blocks:["core/comments-title","core/comments-pagination","core/comments-pagination-numbers","core/comments","core/comments-author-name","core/comment-content","core/comment-date","core/comment-edit-link","core/comment-reply-link","core/comment-template","core/post-comments-count","core/post-comments-link"]}],We=[{slug:"overview",title:(0,i.__)("Overview","spacepress-admin"),blocks:[]},{slug:"text",title:(0,i.__)("Text","spacepress-admin"),blocks:["core/post-content","core/home-link","core/navigation-link"]},{slug:"colors",title:(0,i.__)("Colors","spacepress-admin"),blocks:[]},{slug:"theme",title:(0,i.__)("Page Elements","spacepress-admin"),subcategories:Y},{slug:"media",title:(0,i.__)("Media","spacepress-admin"),blocks:["core/post-featured-image"]},{slug:"widgets",title:(0,i.__)("Widgets","spacepress-admin"),blocks:[]},{slug:"embed",title:(0,i.__)("Embeds","spacepress-admin"),include:[]}],De=[...Y,{slug:"media",title:(0,i.__)("Media","spacepress-admin"),blocks:["core/post-featured-image"]},{slug:"widgets",title:(0,i.__)("Widgets","spacepress-admin"),blocks:[]},{slug:"embed",title:(0,i.__)("Embeds","spacepress-admin"),include:[]}],ie=[{slug:"overview",title:(0,i.__)("Overview","spacepress-admin"),blocks:[]},{slug:"text",title:(0,i.__)("Text","spacepress-admin"),blocks:["core/post-content","core/home-link","core/navigation-link"]},{slug:"colors",title:(0,i.__)("Colors","spacepress-admin"),blocks:[]},{slug:"blocks",title:(0,i.__)("All Blocks","spacepress-admin"),blocks:[],subcategories:De}],He=`
	.is-root-container {
		display: flow-root;
	}
`,ce=`
	body {
		position: relative;
		padding: 32px !important;
	}

	${He}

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
`;var Ve=a(K());function L(t,e){if(!t?.slug||!e?.length)return;let o=t?.subcategories??[];if(o.length){let n=o.map(p=>L(p,e)).filter(p=>p!==void 0);return{title:t.title,slug:t.slug,subcategories:n.length>0?n:void 0}}let r=t?.blocks||[],s=t?.exclude||[],l=e.filter(n=>!s.includes(n.name)&&(n.category===t.slug||r.includes(n.name)));if(l.length)return{title:t.title,slug:t.slug,examples:l}}var k=a(I()),f=a(K());var de=a(R()),M=a(V()),z=a(S()),$e=({colors:t,type:e,templateColumns:o="1fr 1fr",itemHeight:r="52px"})=>t?(0,z.jsx)(de.__experimentalGrid,{templateColumns:o,rowGap:8,columnGap:16,children:t.map(s=>{let l=e==="gradients"?(0,M.__experimentalGetGradientClass)(s.slug):(0,M.getColorClassName)("background-color",s.slug),n=A("spacepress-admin-style-book__color-example",l);return(0,z.jsx)("div",{className:n,style:{height:r}},s.slug)})}):null,q=$e;var j=a(R()),C=a(S()),Ye=({duotones:t})=>t?(0,C.jsx)(j.__experimentalGrid,{columns:2,rowGap:16,columnGap:16,children:t.map(e=>(0,C.jsxs)(j.__experimentalGrid,{className:"spacepress-admin-style-book__duotone-example",columns:2,rowGap:8,columnGap:8,children:[(0,C.jsx)("div",{children:(0,C.jsx)("img",{alt:`Duotone example: ${e.slug}`,src:"https://s.w.org/images/core/5.3/MtBlanc1.jpg",style:{filter:`url(#wp-duotone-${e.slug})`}})}),e.colors.map(o=>(0,C.jsx)("div",{className:"spacepress-admin-style-book__color-example",style:{backgroundColor:o}},o))]},e.slug))}):null,ue=Ye;var N=a(S());function Ke(t){if(!t)return[];let e=[];return T.forEach(o=>{let r=t[o.type],s=Array.isArray(r)?r.find(l=>l.slug===o.origin):void 0;if(s?.[o.type]){let l={name:o.slug,title:o.title,category:"colors",blocks:null};o.type==="duotones"?(l.content=(0,N.jsx)(ue,{duotones:s[o.type]}),e.push(l)):(l.content=(0,N.jsx)(q,{colors:s[o.type],type:o.type}),e.push(l))}}),e}function ze(t){let e=[],o=Array.isArray(t?.colors)?t.colors.find(l=>l.slug==="theme")?.colors:void 0;if(o){let l={name:"theme-colors",title:(0,k.__)("Colors","spacepress-admin"),category:"overview",blocks:null,content:(0,N.jsx)(q,{colors:o,type:"colors",templateColumns:"repeat(auto-fill, minmax( 200px, 1fr ))",itemHeight:"32px"})};e.push(l)}let r=[];if((0,f.getBlockType)("core/heading")){let l=(0,f.createBlock)("core/heading",{content:(0,k.__)("AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz0123456789X{(\u2026)},.-<>?!*&:/A@HELFO\u2122\xA9","spacepress-admin"),level:1});r.push(l)}if((0,f.getBlockType)("core/paragraph")){let l=(0,f.createBlock)("core/paragraph",{content:(0,k.__)("A paragraph in a website refers to a distinct block of text that is used to present and organize information. It is a fundamental unit of content in web design and is typically composed of a group of related sentences or thoughts focused on a particular topic or idea. Paragraphs play a crucial role in improving the readability and user experience of a website. They break down the text into smaller, manageable chunks, allowing readers to scan the content more easily.","spacepress-admin")}),n=(0,f.createBlock)("core/paragraph",{content:(0,k.__)("Additionally, paragraphs help structure the flow of information and provide logical breaks between different concepts or pieces of information. In terms of formatting, paragraphs in websites are commonly denoted by a vertical gap or indentation between each block of text. This visual separation helps visually distinguish one paragraph from another, creating a clear and organized layout that guides the reader through the content smoothly.","spacepress-admin")});if((0,f.getBlockType)("core/group")){let p=(0,f.createBlock)("core/group",{layout:{type:"grid",columnCount:2,minimumColumnWidth:"12rem"},style:{spacing:{blockGap:"1.5rem"}}},[l,n]);r.push(p)}else r.push(l)}return r.length&&e.push({name:"typography",title:(0,k.__)("Typography","spacepress-admin"),category:"overview",blocks:r}),["core/image","core/separator","core/buttons","core/pullquote","core/search"].forEach(l=>{let n=(0,f.getBlockType)(l);if(n&&n.example){let p={name:l,title:n.title,category:"overview",blocks:(0,f.getBlockFromExample)(l,{...n.example,attributes:{...n.example?.attributes,style:void 0}})};e.push(p)}}),e}function ge(t){let e=(0,f.getBlockTypes)().filter(n=>{let{name:p,example:u,supports:E}=n;return p!=="core/heading"&&!!u&&E?.inserter!==!1}).map(n=>({name:n.name,title:n.title,category:n.category,blocks:(0,f.getBlockFromExample)(n.name,{...n.example,attributes:{...n.example?.attributes,style:void 0}})}));if(!!!(0,f.getBlockType)("core/heading"))return e;let r={name:"core/heading",title:(0,k.__)("Headings","spacepress-admin"),category:"text",blocks:[1,2,3,4,5,6].map(n=>(0,f.createBlock)("core/heading",{content:(0,k.sprintf)((0,k.__)("Heading %d","spacepress-admin"),n),level:n}))},s=Ke(t),l=ze(t);return[r,...s,...e,...l]}if(!document.head.querySelector("style[data-wp-hash='3660ad12cc']")){let t=document.createElement("style");t.setAttribute("data-wp-hash","3660ad12cc"),t.appendChild(document.createTextNode(`.spacepress-admin-style-book {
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
`)),document.head.appendChild(t)}var U=a(H()),W=a(D()),F=a($()),Se=a(ye()),he=a(xe());import{useNavigate as qe,useSearch as je}from"@wordpress/route";import{mergeGlobalStyles as Xe}from"@spacepress-admin/global-styles-engine";function ke(t){let{userGlobalStyles:e}=(0,W.useSelect)(r=>{let{getEntityRecord:s,getEditedEntityRecord:l,canUser:n}=r(U.store),p=n("update",{kind:"root",name:"globalStyles",id:t}),u;return typeof p=="boolean"&&(p?u=l("root","globalStyles",t):u=s("root","globalStyles",t,{context:"view"})),{userGlobalStyles:u}},[t]),o=(0,W.useSelect)(r=>r(U.store).__experimentalGetCurrentThemeBaseGlobalStyles(),[]);return(0,F.useMemo)(()=>{if(!e||!o)return{user:void 0,base:void 0,merged:void 0};let r=e,s=o,l=Xe(s,r);return{user:r,base:s,merged:l}},[e,o])}function _e(){let{styles:t,__unstableResolvedAssets:e,colors:o,gradients:r,__experimentalDiscussionSettings:s,mediaUpload:l}=(0,W.useSelect)(u=>{let{getEditorSettings:E}=u(Se.store),{canUser:w}=u(U.store),y=E(),b=w("create",{kind:"root",name:"media"});return{styles:y.styles,__unstableResolvedAssets:y.__unstableResolvedAssets,colors:y.colors,gradients:y.gradients,__experimentalDiscussionSettings:y.__experimentalDiscussionSettings,mediaUpload:b?he.uploadMedia:void 0}},[]),n=(0,F.useMemo)(()=>t?Object.values(t??[]).filter(u=>!u.isGlobalStyles):[],[t]),p=(0,F.useMemo)(()=>({__unstableResolvedAssets:e,settings:{color:{palette:{theme:o},gradients:{theme:r},duotone:{theme:[]}}},__experimentalDiscussionSettings:s,mediaUpload:l}),[o,r,e,s,l]);return[n,p]}function Ee(){let t=qe(),e=je({from:"/design/styles"});return(0,F.useMemo)(()=>[e.section,s=>{t({search:{...e,section:s}})}],[t,e])}var Ze=a(ve());function Ce(t){return t?`is-style-${t}`:""}var c=a(S()),et=t=>t&&typeof t=="string"&&(t==="/"||t.startsWith("/typography")||t.startsWith("/colors")||t.startsWith("/blocks"))?{top:!0}:null;function tt(t,e){return e?t.map(o=>({...o,variation:e,blocks:{...o.blocks,attributes:{...o.blocks.attributes,style:void 0,className:Ce(e)}}})):t}function ot(t){let e=[],o=L({slug:"overview",title:"Overview"},t);o?.examples&&e.push(...o.examples);let r=t.filter(s=>s.category!=="overview"&&!o?.examples?.find(l=>l.name===s.name));return e.push(...r),e}var st=(t,e)=>{if(!t||!e||!e?.contentDocument)return;let o=t==="top"?e.contentDocument.body:e.contentDocument.getElementById(t);o&&o.scrollIntoView({behavior:"smooth"})},rt=({id:t})=>{let{merged:e}=ke(t),[o,r]=_e(),[s,l]=Ee(),n=m=>!!(s===`/blocks/${encodeURIComponent(m)}`||s?.startsWith(`/blocks/${encodeURIComponent(m)}/`)),p=(m,v=!1)=>{if(T.find(Ae=>Ae.slug===m)){l("/colors/palette");return}if(m==="typography"){l("/typography");return}v||l(`/blocks/${encodeURIComponent(m)}`)},u=(0,d.useMemo)(()=>Ge(e,"color.text"),[e]),E=(0,d.useMemo)(()=>Ge(e,"color.background"),[e]),w=(0,d.useMemo)(()=>e||{settings:r?.settings},[e,r]),y=(0,d.useMemo)(()=>Je(w),[w]),b=(0,d.useMemo)(()=>y?ge(y):[],[y]),g=null,B=null;if(s?.includes("/colors"))g="colors";else if(s?.includes("/typography"))g="text";else if(s?.includes("/blocks")){g="blocks";let m=decodeURIComponent(s).split("/blocks/")[1];m?.includes("/variations")&&([m,B]=m.split("/variations/")),m&&b.find(v=>v.name===m)&&(g=m)}else t&&(g="overview");let h=ie.find(m=>m.slug===g),P=(0,d.useMemo)(()=>{if(!h){let m=b.find(v=>v.name===g);return{slug:g||"unknown",title:g||"Unknown",examples:m?[m]:[]}}return L(h,b)},[h,b,g]),J=(0,d.useMemo)(()=>{if(!g)return{slug:"all",title:"All Examples",examples:ot(b)};if(B){let m=(P?.examples||[]).filter(v=>v!==void 0);return{slug:g,title:h?.title||g,examples:tt(m,B)}}return P||{slug:"",title:"",examples:[]}},[g,b,B,P,h]),Fe=(0,d.useMemo)(()=>et(s),[s]);return!w||!J?null:(0,c.jsx)("div",{className:"spacepress-admin-style-book",style:{color:u,background:E},children:(0,c.jsx)(nt,{category:h,examples:J,isSelected:t?n:void 0,onSelect:t?p:void 0,globalStyles:e,serverCSS:o,serverSettings:r,goTo:Fe})})},nt=({category:t,examples:e,isSelected:o,onSelect:r,globalStyles:s,title:l="",serverCSS:n,serverSettings:p,goTo:u})=>{let[E,w]=Qe(s),y=(0,d.useMemo)(()=>[...n??[],...E??[]],[n,E]),b=(0,d.useMemo)(()=>({...p,__experimentalFeatures:w,styles:y,isPreviewMode:!0}),[w,p,y]),[g,B]=(0,d.useState)(!1),h=(0,d.useRef)(null),P=()=>B(!0);return(0,d.useLayoutEffect)(()=>{g&&h?.current&&u?.top&&st("top",h?.current)},[u,g]),(0,c.jsx)(_.BlockEditorProvider,{settings:b,children:(0,c.jsxs)(_.__unstableIframe,{className:"spacepress-admin-style-book__iframe",name:"style-book-canvas",tabIndex:0,onLoad:P,ref:h,children:[(0,c.jsx)(_.__unstableEditorStyles,{styles:y}),(0,c.jsx)("style",{children:ce}),(0,c.jsx)(lt,{className:"spacepress-admin-style-book__examples",category:t,examples:e,label:l?(0,O.sprintf)((0,O.__)("Examples of blocks in the %s category","spacepress-admin"),l):(0,O.__)("Examples of blocks","spacepress-admin"),isSelected:o,onSelect:r,settings:b},l)]})})},lt=(0,d.memo)(({className:t,examples:e,label:o,isSelected:r,onSelect:s,settings:l})=>(0,c.jsxs)(G.Composite,{orientation:"vertical",className:t,"aria-label":o,role:"grid",children:[e.examples?.length&&e.examples.map(n=>(0,c.jsx)(Oe,{id:`example-${n.name}`,title:n.title,content:n.content,blocks:n.blocks,isSelected:r?.(n.name),onClick:s?()=>s(n.name,!!n.variation):void 0,settings:l},n.name)),e.subcategories?.length&&e.subcategories?.map(n=>(0,c.jsxs)(G.Composite.Group,{className:"spacepress-admin-style-book__subcategory",children:[(0,c.jsx)(G.Composite.GroupLabel,{children:(0,c.jsx)("h2",{className:"spacepress-admin-style-book__subcategory-title",children:n.title})}),(0,c.jsx)(at,{examples:n,isSelected:r,onSelect:s,settings:l})]},`subcategory-${n.slug}`))]})),at=({examples:t,isSelected:e,onSelect:o,settings:r})=>!!t?.examples?.length&&t.examples.map(s=>(0,c.jsx)(Oe,{id:`example-${s.name}`,title:s.title,content:s.content,blocks:s.blocks,isSelected:e?.(s.name),onClick:o?()=>o(s.name):void 0,settings:r},s.name)),it=["example-duotones"],Oe=({id:t,title:e,blocks:o,isSelected:r,onClick:s,content:l,settings:n})=>{let p=(0,d.useMemo)(()=>Array.isArray(o)?o:[o],[o]),u=it.includes(t)||!s?{disabled:!0,accessibleWhenDisabled:!!s}:{};return(0,c.jsx)("div",{role:"row",children:(0,c.jsx)("div",{role:"gridcell",children:(0,c.jsxs)(G.Composite.Item,{className:A("spacepress-admin-style-book__example",{"is-selected":r,"is-disabled-example":!!u?.disabled}),id:t,"aria-label":s?(0,O.sprintf)((0,O.__)("Open %s styles in Styles panel","spacepress-admin"),e):void 0,render:(0,c.jsx)("div",{}),role:s?"button":void 0,onClick:s,...u,children:[(0,c.jsx)("span",{className:"spacepress-admin-style-book__example-title",children:e}),(0,c.jsx)("div",{className:"spacepress-admin-style-book__example-preview","aria-hidden":!0,children:(0,c.jsx)(G.Disabled,{className:"spacepress-admin-style-book__example-preview__content",children:l||(0,c.jsx)(_.BlockEditorProvider,{value:p,settings:n,children:(0,c.jsx)(_.BlockList,{renderAppender:!1})})})})]})})})},Be=rt;var Pe=a(S());function ct({postId:t}){return(0,Pe.jsx)(Be,{id:t})}var jt={canvas:async({search:t})=>{let e=await(0,X.resolveSelect)(Z.store).__experimentalGetCurrentGlobalStylesId();return!ee()||t.preview==="stylebook"||!e?{postType:"wp_global_styles",postId:e,component:ct,isPreview:!0}:{isPreview:!0,editLink:null}},inspector:async()=>!!await(0,X.resolveSelect)(Z.store).__experimentalGetCurrentGlobalStylesId()};export{jt as route};
