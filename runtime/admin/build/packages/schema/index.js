import '__i18n__';
var Dn=Object.create;var Yt=Object.defineProperty;var Ln=Object.getOwnPropertyDescriptor;var jn=Object.getOwnPropertyNames;var On=Object.getPrototypeOf,Fn=Object.prototype.hasOwnProperty;var Ue=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Tn=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of jn(t))!Fn.call(e,r)&&r!==n&&Yt(e,r,{get:()=>t[r],enumerable:!(a=Ln(t,r))||a.enumerable});return e};var V=(e,t,n)=>(n=e!=null?Dn(On(e)):{},Tn(t||!e||!e.__esModule?Yt(n,"default",{value:e,enumerable:!0}):n,e));var ue=Ue((va,Qt)=>{"use strict";Qt.exports=window.ReactJSXRuntime});var De=Ue((xa,en)=>{"use strict";en.exports=window.React});var jt=Ue((Ya,mn)=>{"use strict";mn.exports=window.wp.apiFetch});var yn=Ue((Fr,bn)=>{"use strict";bn.exports=window.wp.htmlEntities});var vt=Ue((Tr,vn)=>{"use strict";vn.exports=window.wp.primitives});var wn=Ue((Kr,xn)=>{"use strict";xn.exports=window.wp.components});var Fe=class{created=new WeakSet;keys=new WeakMap;next=0;isNew(t){return this.created.has(t)}mark(t){this.created.add(t)}key(t){let n=this.keys.get(t);return n===void 0&&(n=this.next++,this.keys.set(t,n)),n}replace(t,n){this.isNew(t)&&this.mark(n),this.keys.set(n,this.key(t))}};function fe(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function k(e){if(!fe(e))throw new Error("Expected an object from the API.");return e}function be(e){return Array.isArray(e)&&e.length===0?{}:k(e)}function h(e){return typeof e=="string"?e:void 0}function Qe(e){if(typeof e!="string")return;let t=e.trim();if(!(!t||/[\u0000-\u001f\u007f]/.test(t))){if(t.startsWith("/"))return t.startsWith("//")||t.startsWith("/\\")?void 0:t;try{let n=new URL(t);if(n.protocol==="http:"||n.protocol==="https:")return t}catch{return}}}function et(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Pt(e){return typeof e=="string"||typeof e=="boolean"?e:void 0}function Mn(e){if(e==null)return;let t=k(e),n=h(t.collection),a=h(t.column);if(!n||!a)throw new Error("Missing referenced collection or column.");return{collection:n,column:a}}function Ye(e){return Object.fromEntries(Object.entries(be(e)).map(([t,n])=>{let a=k(n),r=a.access?k(a.access):{},s=a.default?k(a.default):{},o=fe(a.ui)?a.ui:{};return[t,{type:h(a.type)??"text",label:h(a.label)??h(o.label)??ke(t),help:h(a.help)??h(o.help)??h(a.description)??"",required:a.notNull===!0&&a.default===void 0&&a.autoIncrement!==!0,generated:a.autoIncrement===!0||a.onUpdate!==void 0||s.now===!0||s.fn!==void 0,multiple:a.multiple===!0,multiline:a.multiline===!0,options:et(a.enum),fields:a.fields?Ye(a.fields):{},layouts:a.layouts?Object.fromEntries(Object.entries(k(a.layouts)).map(([i,l])=>[i,Ye(l)])):{},bucket:h(a.bucket),reference:Mn(a.references),showIf:a.showIf?k(a.showIf):void 0,read:Pt(r.read),create:Pt(r.create),write:Pt(r.update),initial:s.value,...a.commerceMeta===!0?{commerceMeta:!0}:{}}]}))}function Bn(e){if(!fe(e))return;let t={},n=h(e.icon);n&&(t.icon=n);let a=h(e.singularLabel);a&&(t.singularLabel=a);let r=h(e.description);r&&(t.description=r);let s=h(e.group);s&&(t.group=s);let o=et(e.defaultColumns);return o.length&&(t.defaultColumns=o),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function In(e){if(!fe(e))return;let t={},n=h(e.icon);n&&(t.icon=n);let a=h(e.description);a&&(t.description=a);let r=h(e.group);return r&&(t.group=r),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Et(e){let t=k(e);return{collections:Object.fromEntries(Object.entries(be(t.collections)).map(([n,a])=>{let r=k(a);return[n,{name:n,label:h(r.label)??ke(n),columns:Ye(r.columns),primaryKey:h(r.primaryKey)??"id",title:h(r.title),content:h(r.content),slug:h(r.slug),excerpt:h(r.excerpt),storage:h(r.storage)??h(r.kind),kindType:h(r.type),commerce:h(r.commerce),route:h(r.route),ui:Bn(r.ui),access:be(r.access)}]})),globals:Object.fromEntries(Object.entries(be(t.globals)).map(([n,a])=>{let r=k(a);return[n,{label:h(r.label)??ke(n),fields:Ye(r.fields),ui:In(r.ui),access:be(r.access)}]}))}}var Un=new Set(["post","users","table","taxonomy"]);function ut(e){let t=k(e),n="data"in t?k(t.data):t;if("collections"in n&&!("kinds"in n))return Et(n);let a=be(n.kinds),r=Object.fromEntries(Object.entries(a).filter(([,s])=>{let o=k(s);return Un.has(String(o.type))&&o.columns!==void 0}));return Et({...n,collections:r})}function ke(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Te(e){if(e.ui?.singularLabel)return e.ui.singularLabel;let t=e.label.trim();if(!t)return"Record";let n=t.split(/\s+/),a=n[n.length-1]??"",r=a;return/[^aeiou]ies$/i.test(a)&&a.length>3?r=a.slice(0,-3)+(a.endsWith("IES")?"Y":"y"):/(ses|xes|zes|ches|shes)$/i.test(a)&&a.length>4?r=a.slice(0,-2):/s$/i.test(a)&&!/(ss|us|is)$/i.test(a)&&a.length>2&&(r=a.slice(0,-1)),n[n.length-1]=r,n.join(" ")}var _n=new Set(["richText","blocks","repeater","group","json","mediaList","media"]);function tt(e,t){if(e.ui?.defaultColumns?.length)return e.ui.defaultColumns.filter(r=>r!==t&&r in e.columns);let n=Object.entries(e.columns).filter(([r,s])=>!(r===t||r===e.primaryKey||r===e.content||r===e.excerpt||_n.has(s.type)||s.multiline)),a=(r,s)=>r==="status"?0:r===e.slug||r==="slug"?1:s.options.length>0||s.type==="enum"?2:s.type==="boolean"?3:s.type==="date"||s.type==="timestamp"||s.type==="datetime"?4:s.reference?5:s.type==="integer"||s.type==="number"||s.type==="email"||s.type==="url"?6:7;return[...n].sort(([r,s],[o,i])=>a(r,s)-a(o,i)).slice(0,4).map(([r])=>r)}function At(e){return e.replace(/<!--[\s\S]*?-->/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}var zn={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026"};function ct(e){return e.includes("&")?e.replace(/&(?:#x([0-9a-f]+)|#([0-9]+)|([a-z]+));/gi,(t,n,a,r)=>{if(n){let s=Number.parseInt(n,16);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}if(a){let s=Number.parseInt(a,10);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}return r?zn[r.toLowerCase()]??t:t}):e}var $t=["guest","subscriber","author","editor","admin"];function Y(e,t){return e===!1?!1:typeof e!="string"||!$t.includes(e)||$t.indexOf(t)>=$t.indexOf(e)}function Me(e,t=()=>!0){return Object.fromEntries(Object.entries(e).filter(([,n])=>!n.generated&&n.initial!==void 0&&t(n)).map(([n,a])=>[n,a.initial]))}function Xe(e,t){return e?Object.entries(e).every(([n,a])=>{if((n==="OR"||n==="AND")&&Array.isArray(a))return n==="OR"?a.some(s=>Xe(k(s),t)):a.every(s=>Xe(k(s),t));let r=t[n];return a&&typeof a=="object"&&!Array.isArray(a)?Object.entries(a).every(([s,o])=>{switch(s){case"eq":return r===o;case"ne":return r!==o;case"in":return Array.isArray(o)&&o.includes(r);case"notIn":return Array.isArray(o)&&!o.includes(r);case"isNull":return r==null===o;case"isNotNull":return r!=null===o;case"gt":return typeof r=="number"&&typeof o=="number"&&r>o;case"gte":return typeof r=="number"&&typeof o=="number"&&r>=o;case"lt":return typeof r=="number"&&typeof o=="number"&&r<o;case"lte":return typeof r=="number"&&typeof o=="number"&&r<=o;default:return!1}}):r===a}):!0}var _e=class extends Error{status;code;pointer;body;constructor(t,n){if(super(de(n)),this.name="AdminApiError",this.status=t,this.body=n,fe(n)){this.code=h(n.code);let a=fe(n.data)?n.data:{};this.pointer=h(n.pointer)??h(a.pointer)}}};function de(e){if(e instanceof Error)return e.message;try{let t=k(e),n=fe(t.data)?t.data:{};return[h(t.detail)??h(t.message)??"Request failed.",h(t.pointer)??h(n.pointer)].filter(Boolean).join(" ")||"Request failed."}catch{return"Request failed."}}function Ae(e){return fe(e)&&"data"in e?e.data:e}function Vn(e,t){let n=t.toLowerCase();for(let[a,r]of Object.entries(e))if(a.toLowerCase()===n)return r}var pt=class{transport;apiPrefix;currentRole;nativeMap;inferNativePostEditor;readable;schemaPromise=null;rolePromise=null;constructor(t){if(this.transport=t.transport,this.apiPrefix=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),this.currentRole=t.role??"subscriber",this.nativeMap=t.native??{},this.inferNativePostEditor=t.inferNativePostEditor??!1,this.readable=t.readable,t.initialSchema!==void 0)try{this.schemaPromise=Promise.resolve(ut(t.initialSchema))}catch{this.schemaPromise=null}}get role(){return this.currentRole}setRole(t){this.currentRole=t}nativeConfig(t){return this.nativeMap[t]}collectionForPostType(t){return Object.entries(this.nativeMap).find(([,n])=>n.postType===t)?.[0]??t}clearSchemaCache(){this.schemaPromise=null}resetSchemaCache(){this.clearSchemaCache()}async resolveRole(){return this.rolePromise?this.rolePromise:(this.rolePromise=this.requestJson({path:`${this.apiPrefix}/me`}).then(t=>{let n=k(Ae(t)),a=h(n.role);return a&&(this.currentRole=a),this.currentRole}).catch(()=>this.currentRole),this.rolePromise)}async requestRaw(t){let n=await this.transport.request(t);if(n.status<200||n.status>=300)throw new _e(n.status,n.body);return n}async requestJson(t){return(await this.requestRaw(t)).body}schema(t){if(!t?.force&&this.schemaPromise)return this.schemaPromise;let n=this.requestJson({path:this.apiPrefix}).then(a=>ut(a)).catch(a=>{throw this.schemaPromise===n&&(this.schemaPromise=null),a});return this.schemaPromise=n,n}async collectionSpec(t,n){let a=(await this.schema(n)).collections[t];if(!a)throw new Error("Collection not found.");return a}targetPath(t,n=""){let a=this.nativeConfig(t);return a?`${a.path}${n}`:`${this.apiPrefix}/${encodeURIComponent(t)}${n}`}fromNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r=k(n),s=Object.fromEntries(Object.entries(be(r.meta??{})).filter(([i])=>i in t.columns&&!(i in a)&&i!==t.primaryKey&&![t.title,t.content,t.slug,t.excerpt,"status","publishedAt"].includes(i)));for(let[i,l]of Object.entries(a))i in t.columns&&l in r&&(s[i]=r[l]);let o=(i,l,f=!1)=>{if(!l||!(i in r))return;let u=r[i];if(u&&typeof u=="object"){let d=k(u);d.raw!==void 0?s[l]=d.raw:typeof d.rendered=="string"?s[l]=f?ct(d.rendered):d.rendered:s[l]=d.rendered}else s[l]=u};return o("id",t.primaryKey),o("title",t.title,!0),o("content",t.content,!1),o("slug",t.slug,!0),o("excerpt",t.excerpt,!0),o("status","status"),o("date_gmt","publishedAt"),typeof r.modified_gmt=="string"&&r.modified_gmt&&(s._modified=r.modified_gmt),typeof r.link=="string"&&r.link&&(s._link=r.link),s.status==="publish"&&(s.status="published"),s.status==="future"&&(s.status="scheduled"),s}toNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r={},s={};for(let[o,i]of Object.entries(n))o!==t.primaryKey&&(o in a?r[a[o]]=i:o===t.title?r.title=i:o===t.content?r.content=i:o===t.slug?r.slug=i:o===t.excerpt?r.excerpt=i:o==="status"?r.status=i==="published"?"publish":i==="scheduled"?"future":i:o==="publishedAt"?r.date_gmt=i:s[o]=i);return Object.keys(s).length&&(r.meta=s),r}usesNativeEditor(t,n,a){let r=this.currentRole,s=i=>(i===void 0||i===!0||i==="anyone"||typeof i=="string"&&["guest","subscriber","author","editor","admin"].includes(i))&&Y(i,r);return!!((!!this.nativeConfig(t.name)||this.inferNativePostEditor&&t.kindType==="post"&&typeof t.route=="string"&&t.route.startsWith("/wp/v2/")&&s(t.access.update))&&t.content&&a&&[t.content,t.title,t.slug,"status","publishedAt"].every(i=>!i||!t.columns[i]||i in n&&s(t.columns[i].write)))}async list(t,n){let a=new URLSearchParams,r=!!this.nativeConfig(t.name);if(r){a.set("context","view");let v=t.columns.status?.options??[],S=P=>P==="published"?"publish":P==="scheduled"?"future":P;n.status&&n.status!=="all"?a.set("status",S(n.status)):v.length&&Y(t.access.update,this.currentRole)&&["author","editor","admin"].includes(this.currentRole)&&a.set("status",v.map(S).join(",")),a.set("per_page",String(n.perPage)),a.set("page",String(n.page)),n.search&&a.set("search",n.search),n.orderBy&&a.set("orderby",n.orderBy===t.title?"title":n.orderBy==="_modified"?"modified":"id"),a.set("order",n.direction??"desc")}else{a.set("limit",String(n.perPage+1)),a.set("offset",String((n.page-1)*n.perPage));let v={};n.search&&t.title&&(v[t.title]={like:`%${n.search}%`}),n.status&&n.status!=="all"&&"status"in t.columns&&(v.status=n.status),Object.keys(v).length&&a.set("where",JSON.stringify(v)),n.orderBy&&a.set("orderBy",`${n.direction==="asc"?"":"-"}${n.orderBy}`)}let s=await this.requestRaw({path:this.targetPath(t.name,`?${a}`),...r?{needsHeaders:!0}:{}}),o=!r&&fe(s.body)?s.body:null,i=o?h(o.cursor)??h(o.nextCursor):void 0,l=r?s.body:Ae(s.body);if(!Array.isArray(l))throw new Error("Expected a list from the API.");let f=Vn(s.headers,"X-WP-Total"),u=o&&typeof o.total=="number"&&Number.isFinite(o.total)?o.total:void 0,d=r?f!==void 0?Number(f):void 0:u;return{hasMore:!!i||l.length>n.perPage,rows:l.slice(0,n.perPage).map(v=>r?this.fromNative(t,v):k(v)),total:typeof d=="number"&&Number.isFinite(d)?d:void 0}}async read(t,n){let a=`/${encodeURIComponent(n)}`,r=Y(t.access.update,this.currentRole),s=this.nativeConfig(t.name);if(!s){let l=await this.requestJson({path:this.targetPath(t.name,a)});return{row:k(Ae(l)),editable:r}}let o=`${s.path}${a}`,i;try{i=await this.requestJson({path:`${o}?context=${r?"edit":"view"}`})}catch(l){let f=l instanceof _e?l.status:void 0;if(!r||f!==401&&f!==403)throw l;i=await this.requestJson({path:`${o}?context=view`}),r=!1}return{row:this.fromNative(t,i),editable:r}}async save(t,n,a){let r=!!this.nativeConfig(t.name),s=await this.requestJson({path:this.targetPath(t.name,a?`/${encodeURIComponent(a)}`:""),method:a&&!r?"PATCH":"POST",body:r?this.toNative(t,n):n});return r?this.fromNative(t,s):k(Ae(s))}async remove(t,n){await this.requestRaw({path:this.targetPath(t.name,`/${encodeURIComponent(n)}`),method:"DELETE"})}async readGlobal(t){let n=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`});return k(Ae(n))}async saveGlobal(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`,method:"PATCH",body:n});return k(Ae(a))}async searchMedia(t){let n=await this.requestJson({path:`/wp/v2/media?per_page=30&search=${encodeURIComponent(t)}`});if(!Array.isArray(n))throw new Error("Expected media results.");return n.map(a=>{let r=k(a),s=fe(r.title)?r.title:{},o=h(s.rendered);return{value:String(r.id),label:o?ct(o):`#${String(r.id)}`}})}async getFile(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}/${encodeURIComponent(String(n))}`});return k(Ae(a))}async uploadFile(t,n){let a=new FormData;a.append("file",n);let r=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}`,method:"POST",formData:a});return k(Ae(r))}};function Xt(e,t){let n=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),a=t.apiBaseUrl.replace(/\/+$/,"");return{request:async r=>{let o={...r.path===n||r.path.startsWith(`${n}/`)||r.path.startsWith(`${n}?`)?{url:`${a}${r.path.slice(n.length)}`}:{path:r.path},method:r.method,data:r.formData?void 0:r.body,body:r.formData,signal:r.signal};r.needsHeaders&&(o.parse=!1);try{let i=await e(o);if(typeof Response<"u"&&i instanceof Response){let l={};i.headers.forEach((u,d)=>{l[d]=u});let f=i.status===204?null:await i.json().catch(()=>null);return{status:i.status,headers:l,body:f}}return{status:200,headers:{},body:i}}catch(i){if(typeof Response<"u"&&i instanceof Response){let l={};i.headers.forEach((u,d)=>{l[d]=u});let f=await i.json().catch(()=>({message:i.statusText||"Request failed."}));return{status:i.status,headers:l,body:f}}if(fe(i)){let l=fe(i.data)?i.data:{},f=Number(i.status??l.status);if(Number.isFinite(f)&&f>=400&&f<600)return{status:f,headers:{},body:i}}throw i}}}}var Le=V(ue(),1),je=V(De(),1);function ye(e,t){let[n,a]=(0,je.useState)({kind:"loading"});return(0,je.useEffect)(()=>{let r=!0;return a({kind:"loading"}),e().then(s=>{r&&a({kind:"ready",value:s})},s=>{r&&a({kind:"error",message:de(s),error:s})}),()=>{r=!1}},t),n}var tn=(0,je.createContext)(null);function Ne({client:e,children:t}){return(0,Le.jsx)(tn.Provider,{value:e,children:t})}function me(){let e=(0,je.useContext)(tn);if(!e)throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");return e}function Pe({state:e}){return e.kind==="error"?(0,Le.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,Le.jsx)("span",{children:e.message})}):(0,Le.jsxs)("div",{role:"status",className:"sp-ui-loading",children:[(0,Le.jsx)("span",{className:"sp-ui-spinner","aria-hidden":"true"}),(0,Le.jsx)("span",{children:"Loading\u2026"})]})}var m=V(ue(),1),T=V(De(),1);function Oe(e){return typeof e=="string"||typeof e=="number"?String(e):""}function an(e,t,n,a,r,s=[]){return Object.entries(e).filter(([o,i])=>!s.includes(o)&&!i.generated&&(n?o in t:Y(a==="create"?i.create:i.read,r))&&Xe(i.showIf,t))}function rn(e,t,n,a){let r=n.type==="blocks"?`${encodeURIComponent(h(t.layout)??Object.keys(n.layouts)[0]??"")}/`:"";return`${e}/${a.key(t)}/${r}`}function Dt(e,t=new Set,n=e.editing===!1?"create":"update"){let{fields:a,values:r,objects:s,editing:o=!0,omit:i,path:l="",role:f="subscriber"}=e;for(let[u,d]of an(a,r,o,n,f,i)){let v=`${l}${u}`,S=r[u];if(d.type==="json")t.add(v);else if(d.type==="group"){let P=S!=null&&typeof S=="object"&&!Array.isArray(S)?k(S):{};Dt({fields:d.fields,values:P,objects:s,editing:o&&S!=null&&!s.isNew(P),path:`${v}/`,role:f},t,n)}else if((d.type==="repeater"||d.type==="blocks")&&Array.isArray(S))for(let P of S){let x=k(P),y=h(x.layout)??Object.keys(d.layouts)[0]??"";Dt({fields:d.type==="blocks"?d.layouts[y]??{}:d.fields,values:x,objects:s,editing:o&&!s.isNew(x),path:rn(v,x,d,s),role:f},t,n)}}return t}function nt(e){let[t,n]=(0,T.useState)(()=>new Map),a=e?Dt(e):void 0,r=a?new Map([...t].filter(([o])=>a.has(o))):t;(0,T.useLayoutEffect)(()=>{r.size!==t.size&&n(r)},[r,t]);let s=(0,T.useCallback)((o,i)=>{n(l=>{let f=new Map(l);return i===void 0?f.delete(o):f.set(o,i),f})},[]);return{drafts:r,change:s,valid:r.size===0}}var ft=(0,T.createContext)(null);function nn({column:e,value:t,onChange:n,disabled:a}){let r=me(),[s,o]=(0,T.useState)(""),[i,l]=(0,T.useState)(!1),[f,u]=(0,T.useState)(!1),[d,v]=(0,T.useState)(-1),S=(0,T.useId)(),P=(0,T.useId)(),x=ye(async()=>{if(e.reference){let C=e.reference,L=await r.collectionSpec(C.collection);return(await r.list(L,{page:1,perPage:30,search:s})).rows.flatMap(j=>{let O=j[C.column];return typeof O!="string"&&typeof O!="number"?[]:[{value:String(O),label:L.title&&j[L.title]!=null?Oe(j[L.title]):`#${Oe(j[L.primaryKey])}`}]})}return r.searchMedia(s)},[r,e.reference?.collection,e.reference?.column,s]),y=Oe(t),w=x.kind==="ready"?x.value:[],N=t!=null&&!w.some(C=>C.value===y)?[{value:y,label:`#${y} (current)`},...w]:w,R=N.find(C=>C.value===y),$=f?s:t==null?"":R?.label??`#${y} (current)`,M=C=>C===""?null:e.type==="integer"||e.type==="media"||e.type==="mediaList"?Number(C):C,U=C=>{n(M(C.value)),u(!1),o(""),l(!1),v(-1)};return(0,m.jsxs)("div",{className:"sp-ui-field sp-ui-combobox-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:S,children:e.label}),(0,m.jsxs)("div",{className:"sp-ui-combobox",children:[(0,m.jsx)("input",{id:S,type:"text",role:"combobox",className:"sp-ui-input","aria-autocomplete":"list","aria-expanded":i,"aria-controls":P,"aria-activedescendant":i&&d>=0&&d<N.length?`${P}-opt-${d}`:void 0,placeholder:`Search ${e.label.toLowerCase()}\u2026`,disabled:a,value:$,onFocus:()=>{a||l(!0)},onBlur:()=>{l(!1),u(!1),o(""),v(-1)},onChange:C=>{let L=C.target.value;u(!0),o(L),l(!0),v(0),L===""&&n(null)},onKeyDown:C=>{if(C.key==="ArrowDown")C.preventDefault(),l(!0),v(L=>N.length?(L+1)%N.length:-1);else if(C.key==="ArrowUp")C.preventDefault(),l(!0),v(L=>N.length?L<=0?N.length-1:L-1:-1);else if(C.key==="Enter"&&i){if(C.preventDefault(),d>=0&&d<N.length){let L=N[d];L&&U(L)}}else C.key==="Escape"&&(l(!1),u(!1),o(""),v(-1))}}),t!=null&&!a?(0,m.jsx)("button",{type:"button",className:"sp-ui-combobox-clear","aria-label":`Clear ${e.label}`,onMouseDown:C=>C.preventDefault(),onClick:()=>{n(null),u(!1),o(""),l(!1)},children:"\xD7"}):null,i?(0,m.jsx)("ul",{id:P,role:"listbox","aria-label":e.label,className:"sp-ui-combobox-list",children:N.length===0?(0,m.jsx)("li",{className:"sp-ui-combobox-empty",children:x.kind==="loading"?"Searching\u2026":"No matching records"}):N.map((C,L)=>(0,m.jsx)("li",{id:`${P}-opt-${L}`,role:"option","aria-selected":C.value===y,className:`sp-ui-combobox-option${C.value===y?" is-selected":""}${L===d?" is-active":""}`,onMouseDown:b=>b.preventDefault(),onMouseEnter:()=>v(L),onClick:()=>U(C),children:C.label},C.value))}):null]}),(0,m.jsx)("p",{className:"sp-ui-help",children:e.help||"Search readable records. Clear to remove the reference."}),x.kind==="error"?(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,m.jsx)("span",{children:x.message})}):null]})}function Kn({column:e,value:t,onChange:n,disabled:a,onUploadPendingChange:r}){let s=me(),o=(0,T.useContext)(ft)?.onUploadPendingChange,i=r??o,l=(0,T.useRef)(i);l.current=i;let f=(0,T.useRef)(n);f.current=n;let u=(0,T.useRef)(0),d=(0,T.useRef)(!0),[v,S]=(0,T.useState)(!1),[P,x]=(0,T.useState)(""),y=e.bucket??"",w=(0,T.useId)(),N=(0,T.useRef)(null);(0,T.useEffect)(()=>(d.current=!0,()=>{d.current=!1;let U=u.current;if(U>0){u.current=0;for(let C=0;C<U;C++)l.current?.(-1)}}),[]);let R=ye(async()=>t==null?null:s.getFile(y,String(t)),[s,y,t]),$=R.kind==="ready"&&R.value?Qe(R.value.url):void 0,M=R.kind==="ready"&&R.value?h(R.value.filename)??`File #${String(t)}`:void 0;return(0,m.jsxs)("fieldset",{className:"sp-ui-fieldset",disabled:a||v,children:[(0,m.jsx)("legend",{children:e.label}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null,M?(0,m.jsx)("p",{className:"sp-ui-help",children:$?(0,m.jsx)("a",{href:$,target:"_blank",rel:"noopener noreferrer",children:M}):(0,m.jsx)("span",{children:M})}):null,R.kind==="error"?(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,m.jsx)("span",{children:R.message})}):null,P?(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,m.jsx)("span",{children:P})}):null,(0,m.jsxs)("div",{className:"sp-ui-form-actions",children:[(0,m.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a||v,onClick:()=>N.current?.click(),children:v?"Uploading\u2026":t==null?"Upload file":"Replace file"}),(0,m.jsx)("input",{ref:N,id:w,type:"file",tabIndex:-1,"aria-hidden":"true",className:"sp-ui-sr-only",disabled:a||v,onChange:U=>{let C=U.target.files?.[0];C&&(U.target.value="",S(!0),x(""),u.current+=1,l.current?.(1),(async()=>{try{let L=await s.uploadFile(y,C);if(typeof L.id!="number")throw new Error("The upload returned no file identity.");d.current&&f.current(L.id)}catch(L){d.current&&x(de(L))}finally{u.current>0&&(u.current-=1,l.current?.(-1)),d.current&&S(!1)}})())}}),t!=null?(0,m.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost",disabled:a||v,onClick:()=>n(null),children:"Clear reference"}):null]})]})}function Hn({column:e,value:t,onChange:n,disabled:a,path:r}){let s=(0,T.useContext)(ft)?.validation,o=JSON.stringify(t??null),[i,l]=(0,T.useState)(()=>({value:o,source:JSON.stringify(t??null,null,2)}));i.value!==o&&l({value:o,source:JSON.stringify(t??null,null,2)});let f=s?.drafts.get(r)??(i.value===o?i.source:JSON.stringify(t??null,null,2)),u=s?.drafts.has(r)??!1,d=(0,T.useId)();return(0,m.jsxs)("div",{className:"sp-ui-field sp-ui-json",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,m.jsx)("textarea",{id:d,className:"sp-ui-textarea is-mono",value:f,disabled:a,"aria-invalid":u,ref:v=>v?.setCustomValidity(u?"Enter valid JSON before saving.":""),rows:8,onChange:v=>{let S=v.target.value;try{let P=JSON.parse(S);l({value:JSON.stringify(P),source:S}),n(P),s?.change(r),v.target.setCustomValidity("")}catch{s?.change(r,S),v.target.setCustomValidity("Enter valid JSON before saving.")}}}),u?(0,m.jsx)("span",{role:"alert",className:"sp-ui-field-error",children:"Enter valid JSON before saving."}):null,(0,m.jsx)("p",{className:"sp-ui-help",children:e.help||"JSON value"})]})}function Jn({column:e,value:t,onChange:n,disabled:a,editing:r,objects:s,operation:o,role:i,path:l}){let f=(0,T.useId)(),u=(0,T.useRef)(t);u.current=t;let d=(0,T.useRef)(n);d.current=n;let v=x=>Y(o==="create"?x.create:x.write,i);if(e.reference||e.type==="media")return(0,m.jsx)(nn,{column:e,value:t,onChange:n,disabled:a});if(e.type==="group"){let x=t&&typeof t=="object"&&!Array.isArray(t)?k(t):{},y=r&&t!=null&&!(typeof t=="object"&&s.isNew(t));return(0,m.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,m.jsx)("legend",{children:e.label}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null,(0,m.jsx)(ze,{path:`${l}/`,fields:e.fields,values:x,onChange:(w,N)=>{let R=u.current&&typeof u.current=="object"&&!Array.isArray(u.current)?k(u.current):{},$={...R,[w]:N};s.replace(R,$),y||s.mark($),u.current=$,d.current($)},editing:y,disabled:a})]})}if(e.type==="repeater"||e.type==="blocks"||e.type==="mediaList"){let x=Array.isArray(t)?t:[],y=Object.keys(e.layouts);return(0,m.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,m.jsx)("legend",{children:e.label}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null,x.map((w,N)=>{let R=e.type==="mediaList"?{}:k(w),$=h(R.layout)??y[0]??"",M=e.type==="blocks"?e.layouts[$]??{}:e.fields,U=r&&!(w!==null&&typeof w=="object"&&s.isNew(w)),C=w!==null&&typeof w=="object"?s.key(w):void 0,L=B=>C!==void 0?B.findIndex(J=>J!==null&&typeof J=="object"&&s.key(J)===C):N<B.length?N:-1,b=(B,J=!1)=>{let Q=Array.isArray(u.current)?u.current:[],ee=L(Q);if(ee<0)return;let A=Q[ee];B!==null&&typeof B=="object"&&(A!==null&&typeof A=="object"&&s.replace(A,B),(!U||J)&&s.mark(B));let ae=Q.map((ie,se)=>se===ee?B:ie);u.current=ae,d.current(ae)},j=(B,J)=>{let Q=Array.isArray(u.current)?u.current:[],ee=L(Q);if(ee<0)return;let A=Q[ee],ie={...A!==null&&typeof A=="object"?k(A):{},[B]:J};A!==null&&typeof A=="object"&&s.replace(A,ie),U||s.mark(ie);let se=Q.map((te,H)=>H===ee?ie:te);u.current=se,d.current(se)},O=w!==null&&typeof w=="object"?`${s.key(w)}:${e.type==="blocks"?$:""}`:String(N);return(0,m.jsxs)("div",{className:"sp-ui-repeat-item",children:[e.type==="mediaList"?(0,m.jsx)(nn,{column:{...e,type:"media",label:`${e.label} ${N+1}`},value:w,onChange:b,disabled:a}):(0,m.jsxs)(m.Fragment,{children:[e.type==="blocks"?(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:`${f}-layout-${O}`,children:"Layout"}),(0,m.jsx)("select",{id:`${f}-layout-${O}`,className:"sp-ui-select",value:$,disabled:a,onChange:B=>{let J=B.target.value;b({layout:J,...Me(e.layouts[J]??{},v)},!0)},children:y.map(B=>(0,m.jsx)("option",{value:B,children:B},B))})]}):null,(0,m.jsx)(ze,{path:rn(l,R,e,s),fields:M,values:R,onChange:j,editing:U,disabled:a})]}),(0,m.jsx)("div",{children:(0,m.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",disabled:a,onClick:()=>{let B=Array.isArray(u.current)?u.current:[],J=L(B);if(J<0)return;let Q=B.filter((ee,A)=>A!==J);u.current=Q,d.current(Q)},children:["Remove ",N+1]})})]},O)}),(0,m.jsx)("div",{children:(0,m.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a,onClick:()=>{let w=Array.isArray(u.current)?u.current:[],N=y[0]??"",R=e.type==="mediaList"?null:e.type==="blocks"?{layout:N,...Me(e.layouts[N]??{},v)}:Me(e.fields,v);R&&s.mark(R);let $=[...w,R];u.current=$,d.current($)},children:["Add ",e.label]})})]})}if(e.options.length)return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,m.jsxs)("select",{id:f,className:"sp-ui-select",multiple:e.multiple,required:!e.multiple&&e.required,value:e.multiple?Array.isArray(t)?t.map(Oe):[]:Oe(t),disabled:a,onChange:x=>{e.multiple?n([...x.target.selectedOptions].map(y=>y.value)):n(x.target.value)},children:[e.multiple?null:(0,m.jsx)("option",{value:"",children:"\u2014"}),e.options.map(x=>(0,m.jsx)("option",{value:x,children:x},x))]}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="boolean")return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsxs)("label",{className:"sp-ui-toggle-row",htmlFor:f,children:[(0,m.jsx)("input",{id:f,type:"checkbox",className:"sp-ui-toggle",checked:t===!0||t===1,disabled:a,onChange:x=>n(x.target.checked)}),(0,m.jsx)("span",{className:"sp-ui-label",children:e.label})]}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="file")return(0,m.jsx)(Kn,{column:e,value:t,onChange:n,disabled:a});if(e.type==="json")return(0,m.jsx)(Hn,{path:l,column:e,value:t,onChange:n,disabled:a});if(e.multiline||e.type==="richText")return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,m.jsx)("textarea",{id:f,className:"sp-ui-textarea",value:Oe(t),disabled:a,required:e.required,onChange:x=>n(x.target.value)}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});let S=e.type==="integer"||e.type==="real"?"number":e.type==="email"?"email":e.type==="url"?"url":e.type==="date"?"date":e.type==="timestamp"?"datetime-local":"text",P=S==="datetime-local"?Oe(t).replace(/Z$/,"").slice(0,19):Oe(t);return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,m.jsx)("input",{id:f,type:S,className:"sp-ui-input",value:P,step:e.type==="real"?"any":e.type==="integer"?"1":void 0,required:e.required,disabled:a,onChange:x=>{let y=x.target.value;n(S==="number"?y===""?null:Number(y):S==="datetime-local"?y?`${y}Z`:null:y)}}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]})}function ze({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:o,jsonDrafts:i,path:l="",role:f,onUploadPendingChange:u}){let d=me(),v=(0,T.useRef)(n);v.current=n;let S=(0,T.useContext)(ft),P=f??S?.role??d.role,[x]=(0,T.useState)(()=>new Fe),y=o??x,w=nt(S||i?void 0:{fields:e,values:t,objects:y,editing:a,omit:s,path:l,role:P}),R=S??{objects:y,operation:a?"update":"create",validation:i??w,role:P,onUploadPendingChange:u};return(0,m.jsx)(ft.Provider,{value:R,children:(0,m.jsx)("div",{className:"sp-ui-fields",children:an(e,t,a,R.operation,R.role,s).map(([$,M])=>(0,m.jsx)(Jn,{path:`${l}${$}`,column:M,value:t[$],onChange:U=>v.current($,U),disabled:r||!Y(R.operation==="create"?M.create:M.write,R.role),editing:a,objects:R.objects,operation:R.operation,role:R.role},$))})})}var Ce=V(ue(),1),K=V(De(),1);function Ve({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:o="Save changes",onSaved:i,onChangeState:l}){let f=me(),[u,d]=(0,K.useState)(t),[v,S]=(0,K.useState)({}),[P,x]=(0,K.useState)(""),[y,w]=(0,K.useState)(!1),[N,R]=(0,K.useState)(0),[$,M]=(0,K.useState)(!1),[U,C]=(0,K.useState)(null),[L]=(0,K.useState)(()=>new Fe),b=nt({fields:e,values:u,objects:L,editing:n,omit:a,role:f.role}),j=Object.keys(v).length>0,O=N>0,B=(0,K.useRef)(!1),J=(0,K.useRef)(0),Q=(0,K.useCallback)(oe=>{let ce=Math.max(0,J.current+oe);J.current=ce,R(ce)},[]),ee=(0,K.useRef)(s);ee.current=s;let A=(0,K.useRef)(r);A.current=r;let ae=(0,K.useRef)(b.valid);ae.current=b.valid;let ie=(0,K.useRef)(n);ie.current=n;let se=(0,K.useRef)(v);se.current=v;let te=(0,K.useRef)(u);te.current=u;let H=(0,K.useRef)(l);H.current=l;let Ee=(0,K.useRef)(i);Ee.current=i;let he=(0,K.useRef)(null),Ge=(0,K.useCallback)(async()=>{if(J.current>0){let _="Wait for file uploads to finish before saving.";throw x(_),new Error(_)}if(A.current||!ae.current)throw new Error("Fix errors before saving.");if(B.current)throw new Error("A save is already in progress.");B.current=!0,w(!0),x(""),M(!1);let oe={...se.current},ce=ie.current?oe:{...te.current};try{let _=await ee.current(ce),Z={};for(let[xe,Re]of Object.entries(se.current))(!(xe in oe)||!Object.is(Re,oe[xe]))&&(Z[xe]=Re);let We=Object.keys(Z).length>0;if(se.current=Z,S(Z),_){let xe=We?{..._,...Z}:_;te.current=xe,d(xe)}return M(!We),_}catch(_){throw x(de(_)),_}finally{B.current=!1,w(!1)}},[]);return(0,K.useLayoutEffect)(()=>{H.current?.({dirty:j||O||!b.valid,valid:b.valid,saving:y||O,save:Ge})},[j,b.valid,y,O,Ge]),(0,K.useEffect)(()=>{!U||!Ee.current||j||y||O||!b.valid||he.current!==U&&(he.current=U,C(null),Promise.resolve().then(()=>Ee.current?.(U)).catch(oe=>x(de(oe))))},[U,j,y,O,b.valid]),(0,Ce.jsxs)("form",{className:"sp-ui-form",onSubmit:oe=>{oe.preventDefault(),!(r||y||J.current>0||!b.valid)&&Ge().then(ce=>{ce&&i&&C(ce)}).catch(()=>{})},children:[P?(0,Ce.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,Ce.jsx)("span",{children:P})}):null,$?(0,Ce.jsx)("div",{role:"status",className:"sp-ui-notice sp-ui-notice-success",children:(0,Ce.jsx)("span",{children:"Saved."})}):null,(0,Ce.jsx)(ze,{fields:e,values:u,objects:L,jsonDrafts:b,editing:n,omit:a,disabled:r||y,onUploadPendingChange:Q,onChange:(oe,ce)=>{let _={...te.current,[oe]:ce};te.current=_;let Z={...se.current,[oe]:ce};se.current=Z,d(_),S(Z),M(!1)}}),(0,Ce.jsx)("div",{className:"sp-ui-form-actions",children:(0,Ce.jsx)("button",{type:"submit",className:"sp-ui-btn sp-ui-btn-primary",disabled:r||y||O||!b.valid||n&&!j,children:y?"Saving\u2026":o})})]})}var c=V(ue(),1),z=V(De(),1);function sn(e){if(typeof e!="string"||!e)return"\u2014";let t=e.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(e)?`${e}Z`:e,n=new Date(t);return Number.isNaN(n.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(n)}function qn(e){switch(e.toLowerCase()){case"published":case"publish":case"active":case"completed":case"paid":return"is-success";case"scheduled":case"future":case"processing":return"is-info";case"pending":case"review":case"private":return"is-warning";case"failed":case"cancelled":case"canceled":case"trash":case"archived":return"is-error";default:return""}}var Gn=new Set(["json","group","repeater","blocks","mediaList","select","refList"]),Wn=new Set(["id","uid","name","slug","description","shortDescription","status","sku","price","availability","virtual","downloadable","stockQuantity"]),Zn=new Set(["id","status","createdAt","updatedAt","customer","total","currency"]);function on(e,t,n){if(t==="_modified"||t===e.primaryKey)return!0;if(n)return t===e.title;let a=e.columns[t];return!a||a.multiple||Gn.has(a.type)||e.kindType==="post"&&e.content===t?!1:e.commerce==="order"?Zn.has(t):e.commerce==="product"?Wn.has(t)||a.commerceMeta===!0:!0}function at(e){return e==null||e===""?"\u2014":typeof e=="boolean"?e?"Yes":"No":typeof e=="number"?String(e):typeof e=="string"?(e.includes("<")?At(e):e)||"\u2014":Array.isArray(e)?e.length===0?"\u2014":e.length===1?"1 item":`${e.length} items`:typeof e=="object"?JSON.stringify(e):String(e)}function Yn(e,t,n){if(e==="_modified")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:sn(n)});if(n==null||n==="")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"});if(!t)return(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:at(n)});if(e==="status"||(t.type==="enum"||t.options.length>0)&&typeof n=="string")return typeof n!="string"||!n?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:`sp-ui-badge ${qn(n)}`.trim(),children:ke(n)});if(t.type==="boolean"){let r=n===!0||n===1;return(0,c.jsx)("span",{className:`sp-ui-badge ${r?"is-success":""}`.trim(),children:r?"Yes":"No"})}if(t.type==="date"||t.type==="timestamp"||t.type==="datetime")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:sn(n)});if(e==="slug"||t.type==="url"||t.type==="email"){let r=at(n);return r==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("code",{className:"sp-ui-cell-code",children:r})}let a=at(n);return a==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:a})}function ln({collection:e,query:t,onQueryChange:n,onCreate:a,onEdit:r,getRowHref:s,visibleColumns:o,onVisibleColumnsChange:i,onResetView:l,isViewModified:f,headerActions:u}){let d=me(),[v,S]=(0,z.useState)(0),[P,x]=(0,z.useState)(""),[y,w]=(0,z.useState)([]),[N,R]=(0,z.useState)(null),[$,M]=(0,z.useState)(!1),[U,C]=(0,z.useState)(!1),L=(0,z.useRef)(null),b=(0,z.useId)(),j=(0,z.useRef)(null),O=(0,z.useRef)(null),B=(0,z.useRef)(null),J=(0,z.useRef)($);J.current=$;let Q=(0,z.useRef)(!1),ee=N!==null;(0,z.useEffect)(()=>{if(ee){Q.current=!0,B.current?.focus();let p=D=>{if(D.key==="Escape"){J.current||(D.preventDefault(),R(null));return}if(D.key==="Tab"){let q=O.current;if(!q)return;let re=Array.from(q.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(re.length===0){D.preventDefault(),q.focus();return}let ge=re[0],pe=re[re.length-1],G=document.activeElement;D.shiftKey?(!G||G===ge||!q.contains(G))&&(D.preventDefault(),pe.focus()):(!G||G===pe||!q.contains(G))&&(D.preventDefault(),ge.focus())}};return document.addEventListener("keydown",p),()=>{document.removeEventListener("keydown",p)}}if(Q.current){Q.current=!1;let p=j.current;j.current=null,p?.isConnected&&p.focus()}},[ee]),(0,z.useEffect)(()=>{ee&&$&&O.current?.focus()},[ee,$]),(0,z.useEffect)(()=>{if(!U)return;let p=q=>{q.key==="Escape"&&C(!1)},D=q=>{L.current&&!L.current.contains(q.target)&&C(!1)};return window.addEventListener("keydown",p),window.addEventListener("mousedown",D),()=>{window.removeEventListener("keydown",p),window.removeEventListener("mousedown",D)}},[U]);let A=Math.max(1,t.page??1),ae=Math.min(100,Math.max(1,t.perPage??20)),ie=t.search??"",se=t.status??"all",te=t.orderBy??e.primaryKey,H=t.direction??"desc",Ee=Te(e),he=!!d.nativeConfig(e.name),Ge=Y(e.access.create,d.role),oe=Y(e.access.delete,d.role),ce=!!(e.columns.status?.options?.length&&e.columns.status.options.length>1&&(!he||Y(e.access.update,d.role)&&["author","editor","admin"].includes(d.role))),_=ye(async()=>({...await d.list(e,{page:A,perPage:ae,search:ie,status:ce?se:void 0,orderBy:te,direction:H}),page:A}),[d,e,A,ae,ie,se,ce,te,H,v]),Z=e.title&&e.title in e.columns?e.title:e.primaryKey,We=(0,z.useMemo)(()=>{let p=tt(e,Z);return he&&!e.ui?.defaultColumns?.length&&p.length<4&&p.push("_modified"),p},[e,Z,he]),xe=(0,z.useMemo)(()=>{let p=Object.keys(e.columns).filter(D=>D!==Z);return he&&p.push("_modified"),p},[e,Z,he]),Re=(0,z.useMemo)(()=>o?o.filter(p=>p!==Z&&xe.includes(p)):We,[o,Z,xe,We]),Cn=p=>{if(!i)return;let D=Re.includes(p)?Re.filter(q=>q!==p):[...Re,p];i(D)},Ct=(0,z.useRef)(t);Ct.current=t;let St=(0,z.useRef)(n);St.current=n;let Rt=(0,z.useRef)(null);(0,z.useEffect)(()=>{if(!(_.kind!=="ready"||_.value.page!==A)){if(_.value.rows.length>0||A<=1){Rt.current=null;return}Rt.current!==_.value&&(Rt.current=_.value,St.current({...Ct.current,page:A-1}))}},[_,A]);let dt=_.kind==="ready"&&_.value.page===A,we=dt?_.value.rows:[],Ie=p=>String(p[e.primaryKey]),Ze=y.filter(p=>we.some(D=>Ie(D)===p)),Sn=we.length>0&&Ze.length===we.length,qt=p=>{n({...t,page:1,orderBy:p,direction:te===p&&H==="desc"?"asc":"desc"})},Gt=(p,D)=>{j.current=D,R(p)},Rn=async p=>{M(!0),x("");try{let D=await Promise.allSettled(p.map(async ge=>{let pe=Ie(ge);return await d.remove(e,pe),pe})),q=new Set,re=null;for(let ge of D)ge.status==="fulfilled"?q.add(ge.value):re===null&&(re=ge.reason);q.size>0&&(w(pe=>pe.filter(G=>!q.has(G))),A>1&&we.length>0&&we.every(pe=>q.has(Ie(pe)))&&St.current({...Ct.current,page:A-1}),S(pe=>pe+1)),re!==null&&x(de(re)),R(null)}finally{M(!1)}},Pn=(0,z.useMemo)(()=>{let p=[10,20,50,100];return p.includes(ae)?p:[...p,ae].sort((D,q)=>D-q)},[ae]),$n=dt?_.value.total??(A-1)*ae+we.length+(_.value.hasMore?1:0):0,Wt=Math.max(1,Math.ceil($n/ae)),En=dt&&(_.value.hasMore||A<Wt);return(0,c.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,c.jsxs)("header",{className:"sp-ui-header",children:[(0,c.jsxs)("div",{className:"sp-ui-header-text",children:[(0,c.jsx)("h1",{className:"sp-ui-title",children:e.label}),e.ui?.description?(0,c.jsx)("p",{className:"sp-ui-subtitle",children:e.ui.description}):null]}),(0,c.jsxs)("div",{className:"sp-ui-header-actions",children:[u,_.kind==="ready"?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-primary",disabled:!Ge,onClick:a,children:["New ",Ee]}):null]})]}),ce?(0,c.jsx)("div",{className:"sp-ui-tabs",role:"tablist","aria-label":"Filter by status",children:["all",...e.columns.status?.options??[]].map(p=>{let D=se===p;return(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":D,className:`sp-ui-tab${D?" is-active":""}`,onClick:()=>n({...t,page:1,status:p==="all"?void 0:p}),children:p==="all"?"All":ke(p)},p)})}):null,(0,c.jsxs)("div",{className:"sp-ui-toolbar",children:[e.title?(0,c.jsx)("input",{type:"search",className:"sp-ui-search",placeholder:`Search ${e.label.toLowerCase()}\u2026`,"aria-label":`Search ${e.label}`,value:ie,onChange:p=>n({...t,page:1,search:p.target.value||void 0})}):(0,c.jsx)("div",{}),(0,c.jsxs)("div",{className:"sp-ui-toolbar-right",children:[oe&&Ze.length>0?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",onClick:p=>Gt(we.filter(D=>Ze.includes(Ie(D))),p.currentTarget),children:["Delete ",Ze.length," selected"]}):null,(0,c.jsxs)("div",{className:"sp-ui-view-options",ref:L,children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm","aria-expanded":U,"aria-haspopup":"dialog",onClick:()=>C(p=>!p),children:"View options"}),U?(0,c.jsxs)("div",{className:"sp-ui-view-config",role:"dialog","aria-label":"View options",children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Items per page"}),(0,c.jsx)("div",{className:"sp-ui-view-config-perpage",role:"radiogroup","aria-label":"Items per page",children:Pn.map(p=>{let D=ae===p;return(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":D,className:`sp-ui-view-config-pill${D?" is-active":""}`,onClick:()=>n({...t,page:1,perPage:p}),children:p},p)})}),i?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Columns"}),(0,c.jsx)("div",{className:"sp-ui-view-config-list",children:xe.map(p=>{let D=e.columns[p],q=p==="_modified"?"Updated":D?.label??ke(p),re=Re.includes(p);return(0,c.jsx)("button",{type:"button","aria-label":q,"aria-pressed":re,className:`sp-ui-view-config-item${re?" is-active":""}`,onClick:()=>Cn(p),children:q},p)})})]}):null,l?(0,c.jsx)("div",{className:"sp-ui-view-config-footer",children:(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",disabled:!f,onClick:()=>{l()},children:"Reset view"})}):null]}):null]})]})]}),P?(0,c.jsx)("div",{className:"sp-ui-body",style:{paddingBottom:0},children:(0,c.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,c.jsx)("span",{children:P}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>x(""),children:"Dismiss"})]})}):null,dt?we.length===0?(0,c.jsxs)("div",{className:"sp-ui-empty",children:[(0,c.jsx)("p",{children:A>1?`No ${e.label.toLowerCase()} on page ${A}.`:ie||se!=="all"?`No matching ${e.label.toLowerCase()} found.`:`No ${e.label.toLowerCase()} yet.`}),A>1?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:()=>n({...t,page:Math.max(1,A-1)}),children:"Previous page"}):null]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-table-wrap",children:(0,c.jsxs)("table",{className:"sp-ui-table",children:[(0,c.jsx)("thead",{children:(0,c.jsxs)("tr",{children:[oe?(0,c.jsx)("th",{style:{width:36},children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select all ${e.label}`,checked:Sn,onChange:p=>w(p.target.checked?we.map(Ie):[])})}):null,(()=>{let p=on(e,Z,he),D=e.columns[Z]?.label??ke(Z);return(0,c.jsx)("th",{"aria-sort":p&&te===Z?H==="asc"?"ascending":"descending":void 0,children:p?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>qt(Z),children:[D,te===Z?(0,c.jsx)("span",{"aria-hidden":"true",children:H==="asc"?" \u2191":" \u2193"}):null]}):D})})(),Re.map(p=>{let D=e.columns[p],q=on(e,p,he),re=p==="_modified"?"Updated":D?.label??ke(p);return(0,c.jsx)("th",{"aria-sort":q&&te===p?H==="asc"?"ascending":"descending":void 0,children:q?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>qt(p),children:[re,te===p?(0,c.jsx)("span",{"aria-hidden":"true",children:H==="asc"?" \u2191":" \u2193"}):null]}):re},p)}),(0,c.jsx)("th",{style:{textAlign:"right"},children:"Actions"})]})}),(0,c.jsx)("tbody",{children:we.map(p=>{let D=Ie(p),q=Ze.includes(D),re=at(p[Z]),ge=Qe(s?.(p)),pe=Qe(p._link);return(0,c.jsxs)("tr",{children:[oe?(0,c.jsx)("td",{children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select ${re}`,checked:q,onChange:G=>w(Zt=>G.target.checked?[...new Set([...Zt,D])]:Zt.filter(An=>An!==D))})}):null,(0,c.jsx)("td",{children:ge?(0,c.jsx)("a",{href:ge,className:"sp-ui-row-title",onClick:G=>{!G.metaKey&&!G.ctrlKey&&!G.shiftKey&&!G.altKey&&G.button===0&&(G.preventDefault(),r(p))},children:re}):(0,c.jsx)("button",{type:"button",className:"sp-ui-row-title",onClick:()=>r(p),children:re})}),Re.map(G=>(0,c.jsx)("td",{children:Yn(G,e.columns[G],p[G])},G)),(0,c.jsx)("td",{children:(0,c.jsxs)("div",{className:"sp-ui-row-actions",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>r(p),children:"Edit"}),pe?(0,c.jsx)("a",{href:pe,target:"_blank",rel:"noopener noreferrer",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",children:"View"}):null,oe?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:G=>Gt([p],G.currentTarget),children:"Delete"}):null]})})]},D)})})]})}),(0,c.jsxs)("div",{className:"sp-ui-pagination",children:[(0,c.jsx)("span",{children:_.value.total!==void 0?`${_.value.total} item${_.value.total===1?"":"s"} \xB7 Page ${A} of ${Wt}`:`Page ${A}`}),(0,c.jsxs)("div",{className:"sp-ui-pagination-controls",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:A<=1,onClick:()=>n({...t,page:Math.max(1,A-1)}),children:"Previous"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:!En,onClick:()=>n({...t,page:A+1}),children:"Next"})]})]})]}):(0,c.jsx)(Pe,{state:_.kind==="error"?_:{kind:"loading"}}),N?(0,c.jsx)("div",{className:"sp-ui-dialog-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":b,children:(0,c.jsxs)("div",{className:"sp-ui-dialog",ref:O,tabIndex:-1,children:[(0,c.jsx)("h2",{id:b,children:N.length===1?`Delete ${Ee}`:`Delete ${N.length} ${e.label}`}),(0,c.jsx)("p",{children:N.length===1?`Delete "${at(N[0]?.[e.title??e.primaryKey])}"?`:`Delete ${N.length} selected items?`}),(0,c.jsxs)("div",{className:"sp-ui-dialog-actions",children:[(0,c.jsx)("button",{ref:B,type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:$,onClick:()=>R(null),children:"Cancel"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger",disabled:$,onClick:()=>void Rn(N),children:$?"Deleting\u2026":"Delete"})]})]})}):null]})}var g=V(ue(),1),Se=V(De(),1);function Lt({href:e,label:t,onBack:n}){return e?(0,g.jsxs)("a",{href:e,className:"sp-ui-breadcrumb",onClick:a=>{!a.metaKey&&!a.ctrlKey&&!a.shiftKey&&!a.altKey&&a.button===0&&(a.preventDefault(),n())},children:[(0,g.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]}):(0,g.jsxs)("button",{type:"button",className:"sp-ui-breadcrumb",onClick:n,children:[(0,g.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]})}function dn({onSelectCollection:e,getCollectionHref:t,readable:n,refreshSchema:a=!1}){let r=me(),s=ye(()=>r.schema({force:a}),[r,a]),o=n??r.readable;return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)("h1",{className:"sp-ui-title",children:"Collections"}),(0,g.jsx)("p",{className:"sp-ui-subtitle",children:"Your app\u2019s content and data."})]})}),(0,g.jsx)("div",{className:"sp-ui-body",children:s.kind!=="ready"?(0,g.jsx)(Pe,{state:s}):(0,g.jsx)("div",{className:"sp-ui-cards",children:Object.values(s.value.collections).filter(i=>!o||o.includes(i.name)).map(i=>{let l=t?.(i.name),f=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("h2",{children:i.label}),i.ui?.description?(0,g.jsx)("p",{children:i.ui.description}):null,(0,g.jsxs)("span",{className:"sp-ui-card-meta",children:[Object.keys(i.columns).length," fields"]})]});return l?(0,g.jsx)("a",{href:l,className:"sp-ui-card",onClick:u=>{!u.metaKey&&!u.ctrlKey&&!u.shiftKey&&!u.altKey&&u.button===0&&(u.preventDefault(),e(i.name))},children:f},i.name):(0,g.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(i.name),children:f},i.name)})})})]})}function un({collection:e,onBack:t,backHref:n,onCreated:a,onChangeState:r,headerActions:s}){let o=me(),i=Te(e),l=Y(e.access.create,o.role),[f,u]=(0,Se.useState)(null),d=(0,Se.useRef)(null);(0,Se.useEffect)(()=>{d.current=null,u(null)},[e.name]);let v=(0,Se.useCallback)(async P=>{if(d.current)return d.current;let x=await o.save(e,P);return d.current=x,u(x),x},[o,e]),S=Me(e.columns,P=>Y(P.create,o.role));return e.content&&e.columns.status?.options.includes("draft")&&Y(e.columns.status.create,o.role)&&(S.status="draft"),(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsxs)("header",{className:"sp-ui-header",children:[(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)(Lt,{href:n,label:`Back to ${e.label}`,onBack:t}),(0,g.jsxs)("h1",{className:"sp-ui-title",children:["New ",i]})]}),s?(0,g.jsx)("div",{className:"sp-ui-header-actions",children:s}):null]}),(0,g.jsxs)("div",{className:"sp-ui-body is-constrained",children:[l?null:(0,g.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,g.jsx)("span",{children:"You cannot create records in this collection."})}),(0,g.jsx)(Ve,{fields:e.columns,initial:S,editing:!1,omit:[e.primaryKey],disabled:!l||f!==null,label:`Create ${i}`,submit:v,onSaved:a,onChangeState:r},e.name)]})]})}function cn({collection:e,id:t,onBack:n,backHref:a,onNativeEditorRequired:r,onChangeState:s,headerActions:o}){let i=me(),l=ye(()=>i.read(e,t),[i,e,t]),f=(0,Se.useCallback)(v=>i.save(e,v,t),[i,e,t]);if(l.kind!=="ready")return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)(Lt,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,g.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Te(e)]})]})}),(0,g.jsx)(Pe,{state:l})]});let{row:u,editable:d}=l.value;return r&&i.usesNativeEditor(e,u,d)?(0,g.jsx)(g.Fragment,{children:r(u)}):(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsxs)("header",{className:"sp-ui-header",children:[(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)(Lt,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,g.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Te(e)]})]}),o?(0,g.jsx)("div",{className:"sp-ui-header-actions",children:o}):null]}),(0,g.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,g.jsx)(Ve,{fields:e.columns,initial:u,editing:!0,omit:[e.primaryKey],disabled:!d,submit:f,onChangeState:s},`${e.name}/${t}`)})]})}function pn({onSelectGlobal:e,getGlobalHref:t,refreshSchema:n=!1}){let a=me(),r=ye(async()=>{let s=await a.schema({force:n});return(await Promise.all(Object.entries(s.globals).map(async([o,i])=>{try{return await a.readGlobal(o),{name:o,label:i.label,description:i.ui?.description}}catch(l){if(l instanceof _e&&(l.status===401||l.status===403))return null;throw l}}))).filter(o=>o!==null)},[a,n]);return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)("h1",{className:"sp-ui-title",children:"Globals"}),(0,g.jsx)("p",{className:"sp-ui-subtitle",children:"Site-wide structured settings and content."})]})}),(0,g.jsx)("div",{className:"sp-ui-body",children:r.kind!=="ready"?(0,g.jsx)(Pe,{state:r}):(0,g.jsx)("div",{className:"sp-ui-cards",children:r.value.map(s=>{let o=t?.(s.name),i=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("h2",{children:s.label}),s.description?(0,g.jsx)("p",{children:s.description}):null]});return o?(0,g.jsx)("a",{href:o,className:"sp-ui-card",onClick:l=>{!l.metaKey&&!l.ctrlKey&&!l.shiftKey&&!l.altKey&&l.button===0&&(l.preventDefault(),e(s.name))},children:i},s.name):(0,g.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(s.name),children:i},s.name)})})})]})}function fn({name:e,onChangeState:t,refreshSchema:n=!1}){let a=me(),r=ye(async()=>{let l=(await a.schema({force:n})).globals[e];if(!l)throw new Error("Global not found.");return{g:l,row:await a.readGlobal(e)}},[a,e,n]),s=(0,Se.useCallback)(l=>a.saveGlobal(e,l),[a,e]);if(r.kind!=="ready")return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsx)("div",{className:"sp-ui-header-text",children:(0,g.jsx)("h1",{className:"sp-ui-title",children:"Global"})})}),(0,g.jsx)(Pe,{state:r})]});let{g:o,row:i}=r.value;return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)("h1",{className:"sp-ui-title",children:o.label}),o.ui?.description?(0,g.jsx)("p",{className:"sp-ui-subtitle",children:o.ui.description}):null]})}),(0,g.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,g.jsx)(Ve,{fields:o.fields,initial:i,editing:!0,disabled:!Y(o.access.update,a.role),submit:s,onChangeState:t},e)})]})}var Ft=V(jt(),1);function ve(){let e=k(window.spAdmin);return{native:Object.fromEntries(Object.entries(be(e.native)).map(([n,a])=>{let r=k(a),s=h(r.path),o=h(r.postType);if(!s||!o)throw new Error("Missing native collection transport.");return[n,{path:s,postType:o,terms:Object.fromEntries(Object.entries(be(r.terms??{})).map(([i,l])=>{let f=h(l);if(!f)throw new Error("Missing native taxonomy field.");return[i,f]}))}]})),api:(h(e.api)??"/wp-json/spacepress/v1").replace(/\/+$/,""),readable:et(e.readable),role:h(e.role)??"subscriber"}}var Ot,Ke=null,He=!1,rt=null,le=null;function Tt(){let e=window.spAdmin??null;if(He&&e!==rt&&(He=!1,rt=null),He)return;let t=window.spAdmin&&typeof window.spAdmin=="object"?window.spAdmin.schema:void 0;return t&&typeof t=="object"&&!Array.isArray(t)?t:void 0}function ne(){if(Ke&&Ot===window.spAdmin)return Ke;let e=ve(),t=Tt();return Ot=window.spAdmin,Ke=new pt({transport:Xt(Ft.default,{apiBaseUrl:e.api}),role:e.role,native:e.native,readable:e.readable,initialSchema:t}),Ke}function Mt(e){return ve().native[e]}function Je(e){return{url:ve().api+e}}function er(e,t=""){let n=Mt(e);return n?{path:n.path+t}:Je(`/${encodeURIComponent(e)}${t}`)}function hn(e){let t=k(e);return"data"in t?t.data:t}function tr(){He=!0,rt=window.spAdmin??null,le=null,Ke?.clearSchemaCache(),Ke=null,Ot=void 0}function nr(e){return e?.force&&(He=!0,rt=window.spAdmin??null,le&&(le.leftInitial=!0)),ne().schema(e)}async function Xn(e,t){return t?.force&&(He=!0,rt=window.spAdmin??null,le&&(le.leftInitial=!0)),ne().collectionSpec(e,t)}function gn(e,t){if(!Tt())return!1;let n=window.spAdmin??null;return!le||le.bootstrap!==n?!0:!le.leftInitial&&le.initialKey===e&&le.initialInstance===t}function Bt(e,t){if(!Tt())return!1;let n=window.spAdmin??null;return!le||le.bootstrap!==n?(le={bootstrap:n,initialKey:e,initialInstance:t,leftInitial:!1},!0):!le.leftInitial&&le.initialKey===e&&le.initialInstance===t?!0:(le.leftInitial=!0,!1)}function mt(e,t,n){let a=Bt(t,n);return Xn(e,{force:!a})}function st(e){return de(e)}function Be(e,t){return ye(e,t)}function ar(e){return ne().collectionForPostType(e)}function rr(e,t){return ne().fromNative(e,t)}function sr(e,t){return ne().toNative(e,t)}async function ir(e,t){return ne().read(e,t)}function or(e,t,n){return ne().usesNativeEditor(e,t,n)}async function lr(e,t,n){return ne().save(e,t,n)}async function dr(e){try{return await(0,Ft.default)({...e,parse:!1})}catch(t){throw t instanceof Response?await t.json():t}}async function ur(e,t){return ne().remove(e,t)}async function cr(e,t){return ne().list(e,t)}function pr(e,t){let n=Object.entries(ve().native).find(([,a])=>a.postType===e)?.[0];return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var ht=V(ue(),1);function gr(e){return nt(e?{...e,role:e.role??ve().role}:void 0)}function br({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:o,jsonDrafts:i,path:l="",role:f}){let u=ne(),d=f??ve().role;return(0,ht.jsx)(Ne,{client:u,children:(0,ht.jsx)("div",{className:"sp-ui-root",children:(0,ht.jsx)(ze,{fields:e,values:t,onChange:n,editing:a,disabled:r,omit:s,objects:o,jsonDrafts:i,path:l,role:d})})})}var W=V(De(),1);import{useNavigate as it,useParams as gt,useSearch as Qn}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='d705d6c77a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d705d6c77a"),e.appendChild(document.createTextNode(`.sp-ui-root {
  --sp-bg: var(--background, #fff);
  --sp-fg: var(--foreground, #141414);
  --sp-muted: var(--muted, oklch(19.1251% 7.45058e-9 none / .06));
  --sp-muted-hover: var(--muted-hover, oklch(19.1251% 7.45058e-9 none / .1));
  --sp-muted-fg: var(--muted-foreground, #6a6a6a);
  --sp-card: var(--card, #f6f6f6);
  --sp-popover: var(--popover, #fff);
  --sp-field: var(--field, oklch(19.1251% 7.45058e-9 none / .08));
  --sp-border: var(--border, oklch(19.1251% 7.45058e-9 none / .08));
  --sp-input: var(--input, oklch(19.1251% 7.45058e-9 none / .18));
  --sp-ring: var(--ring, oklch(19.1251% 7.45058e-9 none / .5));
  --sp-primary: var(--primary, #1efe57);
  --sp-primary-fg: var(--primary-foreground, #141414);
  --sp-destructive: var(--destructive, #eb0e00);
  --sp-destructive-text: var(--destructive-text, #eb0e00);
  --sp-destructive-soft: var(--destructive-soft, oklch(95.1178% .028746 29.7649));
  --sp-success-text: var(--success-text, #007d26);
  --sp-success-soft: var(--success-soft, oklch(97.1595% .028467 142.282));
  --sp-warning-text: var(--warning-text, #a35b00);
  --sp-warning-soft: var(--warning-soft, oklch(97.1062% .0269725 80.8944));
  --sp-info-text: var(--info, #0065db);
  --sp-info-soft: var(--info-soft, oklch(94.3776% .0236886 258.075));
  --sp-radius: var(--radius, .625rem);
  --sp-radius-sm: calc(var(--sp-radius) - 4px);
  --sp-radius-md: calc(var(--sp-radius) - 2px);
  --sp-radius-lg: var(--sp-radius);
  --sp-font-sans: var(--font-sans, -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    system-ui,
    Roboto,
    "Helvetica Neue",
    Arial,
    sans-serif);
  --sp-font-mono: var(--font-mono, ui-monospace,
    SFMono-Regular,
    "SF Mono",
    Menlo,
    Consolas,
    monospace);
  color: var(--sp-fg);
  background: var(--sp-bg);
  font-family: var(--sp-font-sans);
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.5;
}

.dark .sp-ui-root, [data-theme="dark"] .sp-ui-root, .sp-ui-root[data-theme="dark"], .sp-admin-theme-dark .sp-ui-root {
  --sp-bg: var(--background, #141414);
  --sp-fg: var(--foreground, #fff);
  --sp-muted: var(--muted, oklch(100% 5.96046e-8 none / .1));
  --sp-muted-hover: var(--muted-hover, oklch(100% 5.96046e-8 none / .15));
  --sp-muted-fg: var(--muted-foreground, #a0a0a0);
  --sp-card: var(--card, #202020);
  --sp-popover: var(--popover, #292929);
  --sp-field: var(--field, oklch(100% 5.96046e-8 none / .08));
  --sp-border: var(--border, oklch(100% 5.96046e-8 none / .1));
  --sp-input: var(--input, oklch(100% 5.96046e-8 none / .2));
  --sp-ring: var(--ring, oklch(100% 5.96046e-8 none / .6));
  --sp-destructive-text: var(--destructive-text, oklch(77.6234% .131752 29.7649));
  --sp-destructive-soft: var(--destructive-soft, oklch(26.3594% .043119 29.7649));
  --sp-success-text: var(--success-text, #8be583);
  --sp-success-soft: var(--success-soft, oklch(30.8421% .0284669 142.282));
  --sp-warning-text: var(--warning-text, #fbb605);
  --sp-warning-soft: var(--warning-soft, oklch(30.427% .030344 80.8944));
  --sp-info-text: var(--info, #5acdff);
  --sp-info-soft: var(--info-soft, oklch(28.8978% .0199907 229.829));
}

@media (prefers-color-scheme: dark) {
  :root:not(.light):not([data-theme="light"]):not(.sp-admin-theme-light) .sp-ui-root:not([data-theme="light"]) {
    --sp-bg: var(--background, #141414);
    --sp-fg: var(--foreground, #fff);
    --sp-muted: var(--muted, oklch(100% 5.96046e-8 none / .1));
    --sp-muted-hover: var(--muted-hover, oklch(100% 5.96046e-8 none / .15));
    --sp-muted-fg: var(--muted-foreground, #a0a0a0);
    --sp-card: var(--card, #202020);
    --sp-popover: var(--popover, #292929);
    --sp-field: var(--field, oklch(100% 5.96046e-8 none / .08));
    --sp-border: var(--border, oklch(100% 5.96046e-8 none / .1));
    --sp-input: var(--input, oklch(100% 5.96046e-8 none / .2));
    --sp-ring: var(--ring, oklch(100% 5.96046e-8 none / .6));
    --sp-destructive-text: var(--destructive-text, oklch(77.6234% .131752 29.7649));
    --sp-destructive-soft: var(--destructive-soft, oklch(26.3594% .043119 29.7649));
    --sp-success-text: var(--success-text, #8be583);
    --sp-success-soft: var(--success-soft, oklch(30.8421% .0284669 142.282));
    --sp-warning-text: var(--warning-text, #fbb605);
    --sp-warning-soft: var(--warning-soft, oklch(30.427% .030344 80.8944));
    --sp-info-text: var(--info, #5acdff);
    --sp-info-soft: var(--info-soft, oklch(28.8978% .0199907 229.829));
  }
}

.sp-ui-root *, .sp-ui-root :before, .sp-ui-root :after {
  box-sizing: border-box;
}

.sp-ui-page {
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 100%;
  display: flex;
  overflow-y: auto;
}

.sp-ui-header {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 24px 16px;
  display: flex;
}

.sp-ui-header-text {
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  display: flex;
}

.sp-ui-breadcrumb {
  color: var(--sp-muted-fg);
  cursor: pointer;
  background: none;
  border: none;
  align-items: center;
  gap: 6px;
  width: fit-content;
  margin-bottom: 4px;
  padding: 0;
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  display: inline-flex;
}

.sp-ui-breadcrumb:hover {
  color: var(--sp-fg);
}

.sp-ui-title {
  letter-spacing: -.02em;
  color: var(--sp-fg);
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.25;
}

.sp-ui-subtitle {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-header-actions {
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-body {
  padding: 20px 24px 32px;
}

.sp-ui-body.is-flush {
  padding: 0;
}

.sp-ui-body.is-constrained {
  max-width: 780px;
}

.sp-ui-btn {
  cursor: pointer;
  white-space: nowrap;
  border: 1px solid #0000;
  border-radius: 9999px;
  justify-content: center;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 14px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  transition: background-color .12s, border-color .12s, opacity .12s;
  display: inline-flex;
}

.sp-ui-btn:focus-visible {
  outline: 2px solid var(--sp-ring);
  outline-offset: 2px;
}

.sp-ui-btn:disabled {
  opacity: .45;
  cursor: not-allowed;
}

.sp-ui-btn-primary {
  background: var(--sp-primary);
  color: var(--sp-primary-fg);
}

.sp-ui-btn-primary:hover:not(:disabled) {
  filter: brightness(.95);
}

.sp-ui-btn-secondary {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-btn-secondary:hover:not(:disabled) {
  background: var(--sp-muted-hover);
}

.sp-ui-btn-ghost {
  color: var(--sp-fg);
  background: none;
  padding: 0 10px;
}

.sp-ui-btn-ghost:hover:not(:disabled) {
  background: var(--sp-muted);
}

.sp-ui-btn-danger {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-ui-btn-danger:hover:not(:disabled) {
  filter: brightness(.96);
}

.sp-ui-btn-sm {
  height: 28px;
  padding: 0 10px;
  font-size: 12px;
}

.sp-ui-notice {
  border-radius: var(--sp-radius-md);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding: 10px 14px;
  font-size: 13px;
  display: flex;
}

.sp-ui-notice-error {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-ui-notice-warning {
  background: var(--sp-warning-soft);
  color: var(--sp-warning-text);
}

.sp-ui-notice-success {
  background: var(--sp-success-soft);
  color: var(--sp-success-text);
}

.sp-ui-loading {
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 10px;
  padding: 28px 24px;
  font-size: 13px;
  display: flex;
}

.sp-ui-spinner {
  border: 2px solid var(--sp-border);
  border-top-color: var(--sp-fg);
  border-radius: 9999px;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  animation: .7s linear infinite sp-ui-spin;
}

@keyframes sp-ui-spin {
  to {
    transform: rotate(360deg);
  }
}

.sp-ui-tabs {
  border-bottom: 1px solid var(--sp-border);
  align-items: center;
  gap: 2px;
  padding: 0 24px;
  display: flex;
  overflow-x: auto;
}

.sp-ui-tab {
  appearance: none;
  color: var(--sp-muted-fg);
  cursor: pointer;
  white-space: nowrap;
  background: none;
  border: none;
  border-bottom: 2px solid #0000;
  padding: 10px 12px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
}

.sp-ui-tab:hover {
  color: var(--sp-fg);
}

.sp-ui-tab.is-active {
  color: var(--sp-fg);
  border-bottom-color: var(--sp-fg);
}

.sp-ui-toolbar {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  display: flex;
}

.sp-ui-search {
  border-radius: var(--sp-radius-md);
  border: 1px solid var(--sp-border);
  background: var(--sp-field);
  width: 100%;
  max-width: 300px;
  height: 34px;
  color: var(--sp-fg);
  padding: 0 12px;
  font-family: inherit;
  font-size: 13px;
}

.sp-ui-search::placeholder {
  color: var(--sp-muted-fg);
}

.sp-ui-search:focus {
  outline: 2px solid var(--sp-ring);
  outline-offset: 1px;
}

.sp-ui-toolbar-right {
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.sp-ui-table {
  border-collapse: collapse;
  text-align: left;
  width: 100%;
  font-size: 13px;
}

.sp-ui-table th {
  color: var(--sp-muted-fg);
  border-bottom: 1px solid var(--sp-border);
  white-space: nowrap;
  user-select: none;
  padding: 10px 16px;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-table th:first-child, .sp-ui-table td:first-child {
  padding-left: 24px;
}

.sp-ui-table th:last-child, .sp-ui-table td:last-child {
  padding-right: 24px;
}

.sp-ui-sort-btn {
  appearance: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  background: none;
  border: none;
  align-items: center;
  gap: 4px;
  padding: 0;
  display: inline-flex;
}

.sp-ui-sort-btn:hover {
  color: var(--sp-fg);
}

.sp-ui-table td {
  border-bottom: 1px solid var(--sp-border);
  vertical-align: middle;
  color: var(--sp-fg);
  padding: 12px 16px;
}

.sp-ui-table tbody tr:hover {
  background: var(--sp-muted);
}

.sp-ui-checkbox {
  width: 15px;
  height: 15px;
  accent-color: var(--sp-fg);
  cursor: pointer;
}

.sp-ui-row-title {
  appearance: none;
  font: inherit;
  color: var(--sp-fg);
  cursor: pointer;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  font-weight: 500;
  text-decoration: none;
}

.sp-ui-row-title:hover {
  text-decoration: underline;
}

.sp-ui-row-actions {
  justify-content: flex-end;
  align-items: center;
  gap: 4px;
  display: flex;
}

.sp-ui-cell-muted {
  color: var(--sp-muted-fg);
}

.sp-ui-cell-code {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: 26ch;
  font-family: var(--sp-font-mono);
  color: var(--sp-muted-fg);
  font-size: 12px;
  display: inline-block;
  overflow: hidden;
}

.sp-ui-cell-truncate {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: 30ch;
  display: inline-block;
  overflow: hidden;
}

.sp-ui-badge {
  white-space: nowrap;
  background: var(--sp-muted);
  color: var(--sp-fg);
  border-radius: 9999px;
  align-items: center;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  display: inline-flex;
}

.sp-ui-badge.is-success {
  background: var(--sp-success-soft);
  color: var(--sp-success-text);
}

.sp-ui-badge.is-info {
  background: var(--sp-info-soft);
  color: var(--sp-info-text);
}

.sp-ui-badge.is-warning {
  background: var(--sp-warning-soft);
  color: var(--sp-warning-text);
}

.sp-ui-badge.is-error {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-ui-empty {
  text-align: center;
  color: var(--sp-muted-fg);
  padding: 40px 24px;
  font-size: 13px;
}

.sp-ui-pagination {
  color: var(--sp-muted-fg);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  font-size: 12px;
  display: flex;
}

.sp-ui-pagination-controls {
  align-items: center;
  gap: 6px;
  display: flex;
}

.sp-ui-cards {
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-card {
  border-radius: var(--sp-radius-lg);
  background: var(--sp-card);
  border: 1px solid var(--sp-border);
  text-align: left;
  cursor: pointer;
  color: var(--sp-fg);
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px;
  text-decoration: none;
  transition: background-color .12s;
  display: flex;
}

.sp-ui-card:hover {
  background: var(--sp-muted);
}

.sp-ui-card h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.sp-ui-card p {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-card-meta {
  color: var(--sp-muted-fg);
  font-size: 12px;
}

.sp-ui-form {
  flex-direction: column;
  gap: 20px;
  max-width: 720px;
  display: flex;
}

.sp-ui-fields {
  flex-direction: column;
  gap: 18px;
  display: flex;
}

.sp-ui-field {
  flex-direction: column;
  gap: 6px;
  display: flex;
}

.sp-ui-label {
  color: var(--sp-fg);
  font-size: 13px;
  font-weight: 500;
}

.sp-ui-help {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 12px;
}

.sp-ui-input, .sp-ui-select, .sp-ui-textarea {
  border-radius: var(--sp-radius-md);
  border: 1px solid var(--sp-border);
  background: var(--sp-field);
  width: 100%;
  color: var(--sp-fg);
  padding: 8px 12px;
  font-family: inherit;
  font-size: 13px;
  line-height: 1.45;
}

.sp-ui-input, .sp-ui-select {
  min-height: 36px;
}

.sp-ui-textarea {
  resize: vertical;
  min-height: 96px;
}

.sp-ui-textarea.is-mono {
  font-family: var(--sp-font-mono);
  font-size: 12px;
}

.sp-ui-input:focus, .sp-ui-select:focus, .sp-ui-textarea:focus {
  outline: 2px solid var(--sp-ring);
  outline-offset: 1px;
}

.sp-ui-input:disabled, .sp-ui-select:disabled, .sp-ui-textarea:disabled {
  opacity: .6;
  cursor: not-allowed;
}

.sp-ui-toggle-row {
  cursor: pointer;
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-toggle {
  appearance: none;
  background: var(--sp-input);
  cursor: pointer;
  border-radius: 9999px;
  flex-shrink: 0;
  width: 36px;
  height: 20px;
  transition: background-color .14s;
  position: relative;
}

.sp-ui-toggle:after {
  content: "";
  background: var(--sp-bg);
  border-radius: 9999px;
  width: 16px;
  height: 16px;
  transition: transform .14s;
  position: absolute;
  top: 2px;
  left: 2px;
}

.sp-ui-toggle:checked {
  background: var(--sp-primary);
}

.sp-ui-toggle:checked:after {
  background: var(--sp-primary-fg);
  transform: translateX(16px);
}

.sp-ui-fieldset {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-card);
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  margin: 0;
  padding: 16px;
  display: flex;
}

.sp-ui-fieldset legend {
  color: var(--sp-fg);
  padding: 0 6px;
  font-size: 13px;
  font-weight: 600;
}

.sp-ui-repeat-item {
  border-bottom: 1px solid var(--sp-border);
  flex-direction: column;
  gap: 12px;
  padding-bottom: 14px;
  display: flex;
}

.sp-ui-field-error {
  color: var(--sp-destructive-text);
  font-size: 12px;
}

.sp-ui-form-actions {
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-dialog-backdrop {
  z-index: 60;
  background: var(--overlay, #14141480);
  justify-content: center;
  align-items: center;
  padding: 16px;
  display: flex;
  position: fixed;
  inset: 0;
}

.sp-ui-dialog {
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  border: 1px solid var(--sp-border);
  width: 100%;
  max-width: 420px;
  box-shadow: var(--shadow-lg, 0 12px 40px #00000029);
  flex-direction: column;
  gap: 14px;
  padding: 20px;
  display: flex;
}

.sp-ui-dialog h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.sp-ui-dialog p {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-dialog-actions {
  justify-content: flex-end;
  gap: 8px;
  display: flex;
}

.sp-ui-combobox {
  position: relative;
}

.sp-ui-combobox .sp-ui-input {
  padding-right: 32px;
}

.sp-ui-combobox-clear {
  width: 22px;
  height: 22px;
  color: var(--sp-muted-fg);
  cursor: pointer;
  background: none;
  border: none;
  border-radius: 9999px;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  line-height: 1;
  display: inline-flex;
  position: absolute;
  top: 50%;
  right: 6px;
  transform: translateY(-50%);
}

.sp-ui-combobox-clear:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-combobox-list {
  z-index: 40;
  border-radius: var(--sp-radius-md);
  border: 1px solid var(--sp-border);
  background: var(--sp-popover);
  max-height: 220px;
  box-shadow: var(--shadow-lg, 0 8px 24px #00000024);
  margin: 0;
  padding: 4px;
  list-style: none;
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  overflow-y: auto;
}

.sp-ui-combobox-option {
  border-radius: var(--sp-radius-sm);
  color: var(--sp-fg);
  cursor: pointer;
  padding: 7px 10px;
  font-size: 13px;
}

.sp-ui-combobox-option.is-active, .sp-ui-combobox-option:hover {
  background: var(--sp-muted);
}

.sp-ui-combobox-option.is-selected {
  font-weight: 600;
}

.sp-ui-combobox-empty {
  color: var(--sp-muted-fg);
  padding: 8px 10px;
  font-size: 12px;
}

.sp-ui-view-options {
  position: relative;
}

.sp-ui-view-config {
  z-index: 40;
  border-radius: var(--sp-radius-md);
  border: 1px solid var(--sp-border);
  background: var(--sp-popover);
  min-width: 200px;
  box-shadow: var(--shadow-lg, 0 8px 24px #00000024);
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  display: flex;
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
}

.sp-ui-view-config-title {
  text-transform: uppercase;
  letter-spacing: .04em;
  color: var(--sp-muted-fg);
  padding: 2px 6px;
  font-size: 11px;
  font-weight: 600;
}

.sp-ui-view-config-perpage {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 2px 4px 6px;
  display: grid;
}

.sp-ui-view-config-pill {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-sm);
  color: var(--sp-muted-fg);
  cursor: pointer;
  background: none;
  padding: 5px 6px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-pill:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-pill.is-active {
  background: var(--sp-muted);
  border-color: var(--sp-input);
  color: var(--sp-fg);
}

.sp-ui-view-config-list {
  flex-direction: column;
  gap: 2px;
  max-height: 240px;
  display: flex;
  overflow-y: auto;
}

.sp-ui-view-config-item {
  border-radius: var(--sp-radius-sm);
  width: 100%;
  color: var(--sp-muted-fg);
  text-align: left;
  cursor: pointer;
  background: none;
  border: none;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;
  font-family: inherit;
  font-size: 13px;
  display: flex;
}

.sp-ui-view-config-item:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-item.is-active {
  color: var(--sp-fg);
  font-weight: 500;
}

.sp-ui-view-config-item.is-active:after {
  content: "\u2713";
  color: var(--sp-success-text);
  font-size: 12px;
}

.sp-ui-view-config-footer {
  border-top: 1px solid var(--sp-border);
  justify-content: flex-end;
  padding-top: 6px;
  display: flex;
}

.sp-ui-sr-only {
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  position: absolute;
  overflow: hidden;
}
`)),document.head.appendChild(e)}import{useEntityValidity as ea,useRouter as ta}from"@spacepress-admin/admin-toolkit";import{useView as na}from"@spacepress-admin/views";if(!document.head.querySelector("style[data-wp-hash='0ecf765947']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","0ecf765947"),e.appendChild(document.createTextNode(`.spacepress-schema-back {
  margin-inline-start: 16px;
}

.spacepress-schema-title-link {
  font-weight: 500;
  text-decoration: none;
}

.spacepress-schema-title-link:hover {
  text-decoration: underline;
}

.spacepress-schema-cell-truncate {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: 28ch;
  display: inline-block;
  overflow: hidden;
}

.spacepress-schema-cell-muted {
  color: var(--wpds-color-foreground-content-neutral-weak);
}

.spacepress-schema-badge {
  border-radius: var(--wpds-border-radius-sm);
  white-space: nowrap;
  background: var(--wpds-color-background-surface-neutral-weak);
  color: var(--wpds-color-foreground-content-neutral);
  align-items: center;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  display: inline-flex;
}

.spacepress-schema-media-surface {
  min-height: 240px;
  position: relative;
}

.spacepress-schema-media-thumb {
  aspect-ratio: 16 / 10;
  border-radius: var(--wpds-border-radius-md);
  background: var(--wpds-color-background-surface-neutral-weak);
  justify-content: center;
  align-items: center;
  width: 100%;
  text-decoration: none;
  display: flex;
  overflow: hidden;
}

.spacepress-schema-media-thumb img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  display: block;
}

.spacepress-schema-media-thumb.is-file span {
  letter-spacing: .04em;
  color: var(--wpds-color-foreground-content-neutral-weak);
  font-size: 12px;
  font-weight: 600;
}

.spacepress-schema-form {
  max-width: 760px;
  padding-bottom: 32px;
}

.spacepress-schema-media-preview {
  object-fit: contain;
  max-width: 100%;
  max-height: 320px;
  margin-bottom: 24px;
}

.spacepress-schema-caption-form {
  border-top: 1px solid var(--wpds-color-stroke-surface-neutral);
  margin-top: 32px;
  padding-top: 24px;
}
`)),document.head.appendChild(e)}var F=V(ue(),1);function qe({state:e}){let t=e.kind==="error"?{kind:"error",message:e.message,error:e.error}:e;return(0,F.jsx)("div",{className:"sp-ui-root",children:(0,F.jsx)(Pe,{state:t})})}function ot(){let e=ta();return(0,W.useCallback)((t,n)=>{try{let a=e?.buildLocation?.(n?{to:t,search:n}:{to:t})?.href??t;return e?.history?.createHref?.(a)??a}catch{return t}},[e])}function bt(e){let{documentChanges:t,setDocumentChanges:n}=ea(),[a,r]=(0,W.useState)(null),[s,o]=(0,W.useState)(""),i=(0,W.useRef)(e);i.current=e;let l=(0,W.useRef)(null),f=(0,W.useCallback)(d=>{n(d)},[n]);(0,W.useLayoutEffect)(()=>()=>{n(null)},[n]),(0,W.useEffect)(()=>{!a||!i.current||!t||t.dirty||t.saving||!t.valid||l.current!==a&&(l.current=a,r(null),o(""),Promise.resolve().then(()=>i.current?.(a)).catch(d=>{o(de(d))}))},[a,t]);let u=(0,W.useCallback)(d=>{i.current&&r(d)},[]);return{onChangeState:f,handleSaved:u,savedError:s}}function yt(){let e=(0,W.useRef)(null);return e.current===null&&(e.current=Symbol()),e.current}function It(e){let t=yt(),n=!gn(e,t);return(0,W.useLayoutEffect)(()=>{Bt(e,t)},[e,t]),n}function Pr(){let e=it(),t=ot(),n=ne(),a=It("overview");return(0,F.jsx)(Ne,{client:n,children:(0,F.jsx)(dn,{refreshSchema:a,onSelectCollection:r=>{e({to:`/collections/${r}`})},getCollectionHref:r=>t(`/collections/${r}`)})})}function $r(){let{collection:e}=gt({from:"/collections/$collection"}),t=yt(),n=Be(()=>mt(e,`collection:${e}:list`,t),[e,t]);return n.kind!=="ready"?(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"Loading\u2026"})})}),(0,F.jsx)(qe,{state:n})]}):(0,F.jsx)(aa,{c:n.value},e)}function aa({c:e}){let t=e.name,n=k(Qn({from:"/collections/$collection"})),a=it(),r=ot(),s=ne(),o=h(n.status),i=Math.max(1,Number(n.page)||1),l=h(n.search)??"",f=(0,W.useMemo)(()=>{let y=e.title&&e.title in e.columns?e.title:e.primaryKey,w=tt(e,y);return Mt(e.name)&&!e.ui?.defaultColumns?.length&&w.length<4&&w.push("_modified"),{type:"table",titleField:y,fields:w,perPage:20,sort:{field:e.primaryKey,direction:"desc"}}},[e]),{view:u,updateView:d,isModified:v,resetToDefault:S}=na({kind:"spCollection",name:t,slug:"all",defaultView:f,queryParams:{page:i,search:l}}),P={page:i,perPage:Math.min(100,Math.max(1,u.perPage??20)),search:l,status:o,orderBy:u.sort?.field??e.primaryKey,direction:u.sort?.direction==="asc"?"asc":"desc"},x=(0,W.useCallback)(y=>{let w=Math.max(1,y.page??1),N=y.search||void 0,R=y.status&&y.status!=="all"?y.status:void 0;(w!==i||(N??"")!==l||R!==o)&&a({to:`/collections/${t}`,search:{page:w,search:N,status:R}});let $=y.perPage??u.perPage??20,M=y.orderBy?{field:y.orderBy,direction:y.direction==="asc"?"asc":"desc"}:u.sort;($!==u.perPage||M?.field!==u.sort?.field||M?.direction!==u.sort?.direction)&&d({...u,perPage:$,sort:M})},[t,a,i,u,l,o,d]);return(0,F.jsx)(Ne,{client:s,children:(0,F.jsx)(ln,{collection:e,query:P,onQueryChange:x,onCreate:()=>{a({to:`/collections/${t}/-/new`})},onEdit:y=>{a({to:`/collections/${t}/${encodeURIComponent(String(y[e.primaryKey]))}`})},getRowHref:y=>r(`/collections/${t}/${encodeURIComponent(String(y[e.primaryKey]))}`),visibleColumns:u.fields,onVisibleColumnsChange:y=>{d({...u,fields:y})},isViewModified:v,onResetView:()=>{S(),a({to:`/collections/${t}`,search:{page:1,search:P.search||void 0}})}})})}function Er({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:o="Save changes",onSaved:i}){let l=ne(),{onChangeState:f,handleSaved:u,savedError:d}=bt(i);return(0,F.jsx)(Ne,{client:l,children:(0,F.jsxs)("div",{className:"sp-ui-root",children:[d?(0,F.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,F.jsx)("span",{children:d})}):null,(0,F.jsx)(Ve,{fields:e,initial:t,editing:n,omit:a,disabled:r,submit:s,label:o,onSaved:i?u:void 0,onChangeState:f})]})})}function Ar(){let{collection:e}=gt({from:"/collections/$collection/-/new"}),t=yt(),n=Be(()=>mt(e,`collection:${e}:new`,t),[e,t]),a=it(),r=ot(),s=ne(),[o,i]=(0,W.useState)(null),[l,f]=(0,W.useState)("");(0,W.useEffect)(()=>{i(null),f("")},[e]);let u=(0,W.useCallback)(async w=>{f("");try{await a({to:`/collections/${e}/${encodeURIComponent(w)}`})}catch(N){f(de(N))}},[e,a]),d=(0,W.useCallback)(async w=>{if(n.kind!=="ready")return;let N=String(w[n.value.primaryKey]);i(N),await u(N)},[u,n]),{onChangeState:v,handleSaved:S,savedError:P}=bt(d);if(n.kind!=="ready")return(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"New record"})})}),(0,F.jsx)(qe,{state:n})]});let x=o!==null?`/collections/${e}/${encodeURIComponent(o)}`:null,y=l||P;return(0,F.jsxs)(Ne,{client:s,children:[y?(0,F.jsx)("div",{className:"sp-ui-root",style:{padding:"16px 24px 0"},children:(0,F.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,F.jsx)("span",{children:o!==null?`Record created, but navigation failed: ${y}`:y}),o!==null&&x?(0,F.jsx)("a",{href:r(x),className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:w=>{!w.metaKey&&!w.ctrlKey&&!w.shiftKey&&!w.altKey&&w.button===0&&(w.preventDefault(),u(o))},children:"Open created record"}):null]})}):null,(0,F.jsx)(un,{collection:n.value,backHref:r(`/collections/${e}`),onBack:()=>{a({to:`/collections/${e}`})},onCreated:S,onChangeState:v})]})}function Dr(){let{collection:e,slug:t}=gt({from:"/collections/$collection/$slug"}),n=yt(),a=Be(()=>mt(e,`collection:${e}:${t}`,n),[e,t,n]),r=it(),s=ot(),o=ne(),{onChangeState:i}=bt();return a.kind!=="ready"?(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"Edit record"})})}),(0,F.jsx)(qe,{state:a})]}):(0,F.jsx)(Ne,{client:o,children:(0,F.jsx)(cn,{collection:a.value,id:t,backHref:s(`/collections/${e}`),onBack:()=>{r({to:`/collections/${e}`})},onNativeEditorRequired:()=>null,onChangeState:i})})}function Lr(){let e=it(),t=ot(),n=ne(),a=It("globals");return(0,F.jsx)(Ne,{client:n,children:(0,F.jsx)(pn,{refreshSchema:a,onSelectGlobal:r=>{e({to:`/globals/${r}`})},getGlobalHref:r=>t(`/globals/${r}`)})})}function jr(){let{name:e}=gt({from:"/globals/$name"}),t=ne(),n=It(`global:${e}`),{onChangeState:a}=bt();return(0,F.jsx)(Ne,{client:t,children:(0,F.jsx)(fn,{name:e,refreshSchema:n,onChangeState:a})})}var I=V(De(),1),$e=V(jt(),1),Nt=V(yn(),1);var xt=V(vt(),1),Ut=V(ue(),1),_t=(0,Ut.jsx)(xt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Ut.jsx)(xt.Path,{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z"})});var wt=V(vt(),1),zt=V(ue(),1),Vt=(0,zt.jsx)(wt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,zt.jsx)(wt.Path,{d:"m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z"})});var kt=V(vt(),1),Kt=V(ue(),1),Ht=(0,Kt.jsx)(kt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Kt.jsx)(kt.Path,{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z"})});var X=V(wn(),1);import{useParams as ra,useNavigate as kn,useSearch as sa}from"@wordpress/route";import{Page as Nn,RouterLink as lt,createConfirmModal as ia,useDocumentChanges as oa}from"@spacepress-admin/admin-toolkit";import{DataViews as la,useView as da}from"@spacepress-admin/views";import{uploadAttachment as ua}from"@spacepress-admin/attachment-importer";var E=V(ue(),1);function ca(e){if(h(e.media_type)!=="image")return;let t=e.media_details&&typeof e.media_details=="object"?k(e.media_details):void 0,n=t?.sizes&&typeof t.sizes=="object"?k(t.sizes):void 0;for(let a of["medium","thumbnail","medium_large","full"]){let r=n?.[a];if(r&&typeof r=="object"){let s=h(k(r).source_url);if(s)return s}}return h(e.source_url)}function Jt(e){let t=e.title&&typeof e.title=="object"?k(e.title):{},n=h(t.rendered)??h(t.raw);return n?(0,Nt.decodeEntities)(n):`#${String(e.id)}`}function pa(e){if(typeof e!="string"||!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(t)}function Qr(){let e=k(sa({from:"/media"})),t=kn(),n=Math.max(1,Number(e.page)||1),a=h(e.search)??"",r=(0,I.useMemo)(()=>({type:"grid",mediaField:"thumbnail",titleField:"title",fields:["mime_type","date"],perPage:24,sort:{field:"date",direction:"desc"}}),[]),s=(0,I.useMemo)(()=>({grid:{},table:{}}),[]),o=(0,I.useCallback)(b=>{t({to:"/media",search:{page:b.page,search:b.search||void 0}})},[t]),{view:i,updateView:l,isModified:f,resetToDefault:u}=da({kind:"spMedia",name:"attachment",slug:"all",defaultView:r,defaultLayouts:s,queryParams:{page:n,search:a},onChangeQueryParams:o}),d=i.perPage??24,[v,S]=(0,I.useState)(0),[P,x]=(0,I.useState)(!1),[y,w]=(0,I.useState)(""),N=Y("author",ve().role),R=Y("editor",ve().role),$=(0,I.useCallback)(b=>{b.length&&(x(!0),w(""),Promise.allSettled(b.map(ua)).then(j=>{w(j.flatMap(O=>O.status==="rejected"?[st(O.reason)]:[]).join(" ")),S(O=>O+1)}).finally(()=>x(!1)))},[]),M=Be(async()=>{let b=await(0,$e.default)({path:`/wp/v2/media?context=view&per_page=${d}&page=${n}&search=${encodeURIComponent(a)}`,parse:!1}),j=await b.json();if(!Array.isArray(j))throw new Error("Expected media results.");return{rows:j.map(O=>k(O)),total:Number(b.headers.get("X-WP-Total"))}},[n,d,a,v]),U=(0,I.useMemo)(()=>ia({modalHeader:b=>b.length===1?"Delete media file":`Delete ${b.length} media files`,intent:"delete-permanently",message:b=>b.length===1?`Delete "${Jt(b[0])}" permanently? References to it will be cleared.`:`Delete ${b.length} files permanently? References to them will be cleared.`,onSubmit:async(b,j)=>{j(!0),w("");try{await Promise.all(b.map(O=>(0,$e.default)({...Je(`/media/${encodeURIComponent(String(O.id))}`),method:"DELETE"}))),S(O=>O+1)}catch(O){w(st(O))}}}),[]),C=(0,I.useMemo)(()=>{let b=[{id:"edit-details",label:"Edit details",isPrimary:!0,icon:Vt,supportsBulk:!1,callback:j=>{let O=j[0];O&&t({to:`/media/${encodeURIComponent(String(O.id))}`})}},{id:"edit-image",label:"Edit image",isPrimary:!1,icon:_t,supportsBulk:!1,isEligible:j=>R&&h(j.media_type)==="image",callback:j=>{let O=j[0];O&&t({to:`/types/attachment/edit/${encodeURIComponent(String(O.id))}`})}}];return R&&b.push({id:"delete-media",label:"Delete",isPrimary:!1,icon:Ht,supportsBulk:!0,...U}),b},[R,t,U]),L=(0,I.useMemo)(()=>[{id:"thumbnail",label:"Preview",enableSorting:!1,filterBy:!1,render:({item:b})=>{let j=ca(b),O=Jt(b);if(j)return(0,E.jsx)(lt,{className:"spacepress-schema-media-thumb",to:`/media/${String(b.id)}`,children:(0,E.jsx)("img",{src:j,alt:h(b.alt_text)||O,loading:"lazy"})});let B=h(b.mime_type)??"file",J=B.includes("/")?B.split("/")[1].toUpperCase():B.toUpperCase();return(0,E.jsx)(lt,{className:"spacepress-schema-media-thumb is-file",to:`/media/${String(b.id)}`,children:(0,E.jsx)("span",{children:J})})}},{id:"title",label:"Title",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,E.jsx)(lt,{className:"spacepress-schema-title-link",to:`/media/${String(b.id)}`,children:Jt(b)})},{id:"mime_type",label:"Type",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,E.jsx)("span",{className:"spacepress-schema-badge is-neutral",children:h(b.mime_type)??"\u2014"})},{id:"date",label:"Uploaded",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,E.jsx)("span",{className:"spacepress-schema-cell-muted",children:pa(b.date_gmt??b.date)})},{id:"alt_text",label:"Alt text",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,E.jsx)("span",{className:"spacepress-schema-cell-truncate",children:h(b.alt_text)||"\u2014"})}],[]);return(0,E.jsx)(Nn,{title:"Media",hasPadding:!1,actions:N&&(0,E.jsx)(X.FormFileUpload,{accept:"image/*,video/*,audio/*,application/pdf",multiple:!0,onChange:b=>{$(Array.from(b.target.files??[]))},render:({openFileDialog:b})=>(0,E.jsx)(X.Button,{variant:"primary",disabled:P,isBusy:P,onClick:b,children:"Add Media File"})}),children:(0,E.jsxs)("div",{className:"spacepress-schema-media-surface",children:[N&&(0,E.jsx)(X.DropZone,{label:"Drop files to upload",onFilesDrop:b=>$(b)}),y&&(0,E.jsx)(X.Notice,{status:"error",isDismissible:!0,onRemove:()=>w(""),children:y}),M.kind!=="ready"?(0,E.jsx)(qe,{state:M}):(0,E.jsx)(la,{showLayoutSwitcher:!0,data:M.value.rows,fields:L,view:i,actions:C,onChangeView:b=>l({...b,page:b.search!==a||b.perPage!==d?1:b.page}),onReset:f?()=>{u(),o({page:1,search:a})}:!1,getItemId:b=>String(b.id),defaultLayouts:s,paginationInfo:{totalItems:M.value.total,totalPages:Math.max(1,Math.ceil(M.value.total/d))}})]})})}function fa(e){return e&&typeof e=="object"&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"?{x:e.x,y:e.y}:{x:.5,y:.5}}function es(){let{id:e}=ra({from:"/media/$id"}),t=Be(async()=>{let[n,a]=await Promise.all([(0,$e.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=edit`}).catch(()=>(0,$e.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=view`})),(0,$e.default)(Je(`/media/${encodeURIComponent(e)}`))]);return{core:k(n),sp:k(hn(a))}},[e]);return(0,E.jsx)(Nn,{title:"Media details",breadcrumbs:(0,E.jsx)(lt,{className:"spacepress-schema-back",to:"/media",children:"Back to Media"}),contentWidth:"constrained",children:t.kind!=="ready"?(0,E.jsx)(qe,{state:t}):(0,E.jsx)(ma,{id:e,core:t.value.core,sp:t.value.sp},e)})}function ma({id:e,core:t,sp:n}){let[a,r]=(0,I.useState)(h(n.alt)??""),[s,o]=(0,I.useState)(fa(n.focal)),[i,l]=(0,I.useState)(h(k(t.title).raw)??(0,Nt.decodeEntities)(h(k(t.title).rendered)??"")),[f,u]=(0,I.useState)(h(k(t.caption).raw)??(0,Nt.decodeEntities)(h(k(t.caption).rendered)??"")),[d,v]=(0,I.useState)(!1),[S,P]=(0,I.useState)(""),[x,y]=(0,I.useState)(""),[w,N]=(0,I.useState)(!1),R=kn(),$="raw"in k(t.title),M=Y("editor",ve().role),[U,C]=(0,I.useState)({alt:a,point:s}),[L,b]=(0,I.useState)({title:i,caption:f}),[j,O]=(0,I.useState)(!1),B=(0,I.useRef)(!1),J=(0,I.useRef)(!1),Q=M&&(a!==U.alt||s.x!==U.point.x||s.y!==U.point.y),ee=$&&(i!==L.title||f!==L.caption),A=(0,I.useCallback)(async(H,Ee)=>{if(B.current)throw new Error("A save is already in progress.");B.current=!0,v(!0),P(""),y("");try{await H(),y(Ee)}catch(he){throw P(st(he)),he}finally{B.current=!1,v(!1)}},[]),ae=(0,I.useCallback)(async()=>{if(!M)throw new Error("Media cannot be edited.");let H={alt:a,point:s};await(0,$e.default)({...Je(`/media/${encodeURIComponent(e)}`),method:"PATCH",data:{alt:H.alt,focal:H.point}}),C(H)},[M,e,a,s]),ie=(0,I.useCallback)(async()=>{if(!$)throw new Error("Caption and title cannot be edited.");let H={title:i,caption:f};await(0,$e.default)({path:`/wp/v2/media/${encodeURIComponent(e)}`,method:"POST",data:H}),b(H)},[$,e,i,f]),se=(0,I.useCallback)(()=>A(async()=>{Q&&await ae(),ee&&await ie()},"Media saved."),[A,Q,ee,ae,ie]),te=oa({dirty:!j&&(Q||ee),valid:!0,saving:d,save:se});return(0,I.useEffect)(()=>{!j||!te||te.dirty||te.saving||J.current||(J.current=!0,R({to:"/media"}).catch(H=>P(st(H))))},[j,te,R]),(0,E.jsxs)("div",{className:"spacepress-schema-form",children:[S&&(0,E.jsx)(X.Notice,{status:"error",isDismissible:!1,children:S}),x&&(0,E.jsx)(X.Notice,{status:"success",isDismissible:!1,children:x}),h(t.media_type)==="image"&&(0,E.jsx)("img",{className:"spacepress-schema-media-preview",src:h(t.source_url),alt:a}),$&&h(t.media_type)==="image"&&(0,E.jsx)(lt,{to:`/types/attachment/edit/${encodeURIComponent(e)}`,children:"Edit image"}),(0,E.jsxs)("form",{onSubmit:H=>{H.preventDefault(),A(ae,"Media saved.").catch(()=>{})},children:[(0,E.jsx)(X.TextControl,{label:"Alt text",value:a,onChange:r,disabled:!M||d||j}),M&&h(t.media_type)==="image"&&(0,E.jsx)(X.FocalPointPicker,{label:"Focal point",url:h(t.source_url)??"",value:s,onChange:o}),(0,E.jsx)(X.Button,{type:"submit",variant:"primary",disabled:!M||d||j,children:"Save media"})]}),(0,E.jsxs)("form",{className:"spacepress-schema-caption-form",onSubmit:H=>{H.preventDefault(),A(ie,"Caption and title saved.").catch(()=>{})},children:[(0,E.jsx)("h2",{children:"Caption and title"}),(0,E.jsx)("p",{children:"These fields use WordPress permissions."}),(0,E.jsx)(X.TextControl,{label:"Title",value:i,onChange:l,disabled:!$||d||j}),(0,E.jsx)(X.TextareaControl,{label:"Caption",value:f,onChange:u,disabled:!$||d||j}),(0,E.jsx)(X.Button,{type:"submit",variant:"secondary",disabled:!$||d||j,children:"Save caption and title"})]}),M&&(0,E.jsx)("div",{className:"spacepress-schema-caption-form",children:w?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("p",{children:"Delete this file permanently? References to it will be cleared."}),(0,E.jsx)(X.Button,{variant:"primary",isDestructive:!0,disabled:d,onClick:()=>{A(async()=>{await(0,$e.default)({...Je(`/media/${encodeURIComponent(e)}`),method:"DELETE"}),O(!0)},"Deleted.").catch(()=>{})},children:"Confirm delete"}),(0,E.jsx)(X.Button,{variant:"tertiary",onClick:()=>N(!1),children:"Cancel"})]}):(0,E.jsx)(X.Button,{variant:"tertiary",isDestructive:!0,onClick:()=>N(!0),children:"Delete media"})})]})}export{$r as CollectionList,Er as DocumentForm,Fe as EditingObjects,br as Fields,jr as GlobalDocument,Lr as Globals,qe as Loading,es as MediaDocument,Qr as MediaLibrary,Ar as NewDocument,Pr as Overview,Dr as PlainDocument,Y as allowed,Je as api,ve as bootstrap,Bt as claimInitialInlineSchema,ar as collectionForPostType,Xn as collectionSpec,Ye as columns,ct as decodeHtmlEntities,tt as defaultListColumns,Me as defaults,pr as entityEditorPath,rr as fromNative,ne as getAdminClient,fe as isRow,ke as label,cr as list,be as map,st as message,Mt as native,or as nativeEditor,k as object,ut as parseDescribedSchema,Et as parseSchema,gn as peekUseInitialInlineSchema,ir as read,ur as remove,tr as resetSchemaCache,dr as response,lr as save,nr as schema,mt as screenCollectionSpec,Te as singularLabel,et as strings,At as stripHtml,er as target,h as text,sr as toNative,hn as unwrap,gr as useFieldDrafts,Be as useLoad,Xe as visible};
