import '__i18n__';
var Nn=Object.create;var Kt=Object.defineProperty;var Cn=Object.getOwnPropertyDescriptor;var Rn=Object.getOwnPropertyNames;var Sn=Object.getPrototypeOf,Pn=Object.prototype.hasOwnProperty;var Ue=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var $n=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Rn(t))!Pn.call(e,r)&&r!==n&&Kt(e,r,{get:()=>t[r],enumerable:!(a=Cn(t,r))||a.enumerable});return e};var V=(e,t,n)=>(n=e!=null?Nn(Sn(e)):{},$n(t||!e||!e.__esModule?Kt(n,"default",{value:e,enumerable:!0}):n,e));var de=Ue((ua,Jt)=>{"use strict";Jt.exports=window.ReactJSXRuntime});var De=Ue((ca,qt)=>{"use strict";qt.exports=window.React});var Et=Ue((Ia,on)=>{"use strict";on.exports=window.wp.apiFetch});var un=Ue((Sr,dn)=>{"use strict";dn.exports=window.wp.htmlEntities});var ht=Ue((Pr,cn)=>{"use strict";cn.exports=window.wp.primitives});var fn=Ue((Fr,pn)=>{"use strict";pn.exports=window.wp.components});var Oe=class{created=new WeakSet;keys=new WeakMap;next=0;isNew(t){return this.created.has(t)}mark(t){this.created.add(t)}key(t){let n=this.keys.get(t);return n===void 0&&(n=this.next++,this.keys.set(t,n)),n}replace(t,n){this.isNew(t)&&this.mark(n),this.keys.set(n,this.key(t))}};function pe(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function w(e){if(!pe(e))throw new Error("Expected an object from the API.");return e}function ge(e){return Array.isArray(e)&&e.length===0?{}:w(e)}function g(e){return typeof e=="string"?e:void 0}function Ye(e){if(typeof e!="string")return;let t=e.trim();if(!(!t||/[\u0000-\u001f\u007f]/.test(t))){if(t.startsWith("/"))return t.startsWith("//")||t.startsWith("/\\")?void 0:t;try{let n=new URL(t);if(n.protocol==="http:"||n.protocol==="https:")return t}catch{return}}}function Xe(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Nt(e){return typeof e=="string"||typeof e=="boolean"?e:void 0}function En(e){if(e==null)return;let t=w(e),n=g(t.collection),a=g(t.column);if(!n||!a)throw new Error("Missing referenced collection or column.");return{collection:n,column:a}}function We(e){return Object.fromEntries(Object.entries(ge(e)).map(([t,n])=>{let a=w(n),r=a.access?w(a.access):{},s=a.default?w(a.default):{},i=pe(a.ui)?a.ui:{};return[t,{type:g(a.type)??"text",label:g(a.label)??g(i.label)??we(t),help:g(a.help)??g(i.help)??g(a.description)??"",required:a.notNull===!0&&a.default===void 0&&a.autoIncrement!==!0,generated:a.autoIncrement===!0||a.onUpdate!==void 0||s.now===!0||s.fn!==void 0,multiple:a.multiple===!0,multiline:a.multiline===!0,options:Xe(a.enum),fields:a.fields?We(a.fields):{},layouts:a.layouts?Object.fromEntries(Object.entries(w(a.layouts)).map(([o,l])=>[o,We(l)])):{},bucket:g(a.bucket),reference:En(a.references),showIf:a.showIf?w(a.showIf):void 0,read:Nt(r.read),create:Nt(r.create),write:Nt(r.update),initial:s.value,...a.commerceMeta===!0?{commerceMeta:!0}:{}}]}))}function Dn(e){if(!pe(e))return;let t={},n=g(e.icon);n&&(t.icon=n);let a=g(e.singularLabel);a&&(t.singularLabel=a);let r=g(e.description);r&&(t.description=r);let s=g(e.group);s&&(t.group=s);let i=Xe(e.defaultColumns);return i.length&&(t.defaultColumns=i),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Ln(e){if(!pe(e))return;let t={},n=g(e.icon);n&&(t.icon=n);let a=g(e.description);a&&(t.description=a);let r=g(e.group);return r&&(t.group=r),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Rt(e){let t=w(e);return{collections:Object.fromEntries(Object.entries(ge(t.collections)).map(([n,a])=>{let r=w(a);return[n,{name:n,label:g(r.label)??we(n),columns:We(r.columns),primaryKey:g(r.primaryKey)??"id",title:g(r.title),content:g(r.content),slug:g(r.slug),excerpt:g(r.excerpt),storage:g(r.storage)??g(r.kind),kindType:g(r.type),commerce:g(r.commerce),route:g(r.route),ui:Dn(r.ui),access:ge(r.access)}]})),globals:Object.fromEntries(Object.entries(ge(t.globals)).map(([n,a])=>{let r=w(a);return[n,{label:g(r.label)??we(n),fields:We(r.fields),ui:Ln(r.ui),access:ge(r.access)}]}))}}var jn=new Set(["post","users","table","taxonomy"]);function it(e){let t=w(e),n="data"in t?w(t.data):t;if("collections"in n&&!("kinds"in n))return Rt(n);let a=ge(n.kinds),r=Object.fromEntries(Object.entries(a).filter(([,s])=>{let i=w(s);return jn.has(String(i.type))&&i.columns!==void 0}));return Rt({...n,collections:r})}function we(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Fe(e){if(e.ui?.singularLabel)return e.ui.singularLabel;let t=e.label.trim();if(!t)return"Record";let n=t.split(/\s+/),a=n[n.length-1]??"",r=a;return/[^aeiou]ies$/i.test(a)&&a.length>3?r=a.slice(0,-3)+(a.endsWith("IES")?"Y":"y"):/(ses|xes|zes|ches|shes)$/i.test(a)&&a.length>4?r=a.slice(0,-2):/s$/i.test(a)&&!/(ss|us|is)$/i.test(a)&&a.length>2&&(r=a.slice(0,-1)),n[n.length-1]=r,n.join(" ")}var An=new Set(["richText","blocks","repeater","group","json","mediaList","media"]);function Qe(e,t){if(e.ui?.defaultColumns?.length)return e.ui.defaultColumns.filter(r=>r!==t&&r in e.columns);let n=Object.entries(e.columns).filter(([r,s])=>!(r===t||r===e.primaryKey||r===e.content||r===e.excerpt||An.has(s.type)||s.multiline)),a=(r,s)=>r==="status"?0:r===e.slug||r==="slug"?1:s.options.length>0||s.type==="enum"?2:s.type==="boolean"?3:s.type==="date"||s.type==="timestamp"||s.type==="datetime"?4:s.reference?5:s.type==="integer"||s.type==="number"||s.type==="email"||s.type==="url"?6:7;return[...n].sort(([r,s],[i,o])=>a(r,s)-a(i,o)).slice(0,4).map(([r])=>r)}function St(e){return e.replace(/<!--[\s\S]*?-->/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}var On={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026"};function lt(e){return e.includes("&")?e.replace(/&(?:#x([0-9a-f]+)|#([0-9]+)|([a-z]+));/gi,(t,n,a,r)=>{if(n){let s=Number.parseInt(n,16);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}if(a){let s=Number.parseInt(a,10);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}return r?On[r.toLowerCase()]??t:t}):e}var Ct=["guest","subscriber","author","editor","admin"];function Z(e,t){return e===!1?!1:typeof e!="string"||!Ct.includes(e)||Ct.indexOf(t)>=Ct.indexOf(e)}function Te(e,t=()=>!0){return Object.fromEntries(Object.entries(e).filter(([,n])=>!n.generated&&n.initial!==void 0&&t(n)).map(([n,a])=>[n,a.initial]))}function Ze(e,t){return e?Object.entries(e).every(([n,a])=>{if((n==="OR"||n==="AND")&&Array.isArray(a))return n==="OR"?a.some(s=>Ze(w(s),t)):a.every(s=>Ze(w(s),t));let r=t[n];return a&&typeof a=="object"&&!Array.isArray(a)?Object.entries(a).every(([s,i])=>{switch(s){case"eq":return r===i;case"ne":return r!==i;case"in":return Array.isArray(i)&&i.includes(r);case"notIn":return Array.isArray(i)&&!i.includes(r);case"isNull":return r==null===i;case"isNotNull":return r!=null===i;case"gt":return typeof r=="number"&&typeof i=="number"&&r>i;case"gte":return typeof r=="number"&&typeof i=="number"&&r>=i;case"lt":return typeof r=="number"&&typeof i=="number"&&r<i;case"lte":return typeof r=="number"&&typeof i=="number"&&r<=i;default:return!1}}):r===a}):!0}var _e=class extends Error{status;code;pointer;body;constructor(t,n){if(super(le(n)),this.name="AdminApiError",this.status=t,this.body=n,pe(n)){this.code=g(n.code);let a=pe(n.data)?n.data:{};this.pointer=g(n.pointer)??g(a.pointer)}}};function le(e){if(e instanceof Error)return e.message;try{let t=w(e),n=pe(t.data)?t.data:{};return[g(t.detail)??g(t.message)??"Request failed.",g(t.pointer)??g(n.pointer)].filter(Boolean).join(" ")||"Request failed."}catch{return"Request failed."}}function Ee(e){return pe(e)&&"data"in e?e.data:e}function Fn(e,t){let n=t.toLowerCase();for(let[a,r]of Object.entries(e))if(a.toLowerCase()===n)return r}var dt=class{transport;apiPrefix;currentRole;nativeMap;inferNativePostEditor;readable;schemaPromise=null;rolePromise=null;constructor(t){if(this.transport=t.transport,this.apiPrefix=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),this.currentRole=t.role??"subscriber",this.nativeMap=t.native??{},this.inferNativePostEditor=t.inferNativePostEditor??!1,this.readable=t.readable,t.initialSchema!==void 0)try{this.schemaPromise=Promise.resolve(it(t.initialSchema))}catch{this.schemaPromise=null}}get role(){return this.currentRole}setRole(t){this.currentRole=t}nativeConfig(t){return this.nativeMap[t]}collectionForPostType(t){return Object.entries(this.nativeMap).find(([,n])=>n.postType===t)?.[0]??t}clearSchemaCache(){this.schemaPromise=null}resetSchemaCache(){this.clearSchemaCache()}async resolveRole(){return this.rolePromise?this.rolePromise:(this.rolePromise=this.requestJson({path:`${this.apiPrefix}/me`}).then(t=>{let n=w(Ee(t)),a=g(n.role);return a&&(this.currentRole=a),this.currentRole}).catch(()=>this.currentRole),this.rolePromise)}async requestRaw(t){let n=await this.transport.request(t);if(n.status<200||n.status>=300)throw new _e(n.status,n.body);return n}async requestJson(t){return(await this.requestRaw(t)).body}async schema(t){if(!t?.force&&this.schemaPromise)return this.schemaPromise;let n=this.requestJson({path:this.apiPrefix}).then(a=>it(a)).catch(a=>{throw this.schemaPromise===n&&(this.schemaPromise=null),a});return this.schemaPromise=n,n}async collectionSpec(t,n){let a=(await this.schema(n)).collections[t];if(!a)throw new Error("Collection not found.");return a}targetPath(t,n=""){let a=this.nativeConfig(t);return a?`${a.path}${n}`:`${this.apiPrefix}/${encodeURIComponent(t)}${n}`}fromNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r=w(n),s=Object.fromEntries(Object.entries(ge(r.meta??{})).filter(([o])=>o in t.columns&&!(o in a)&&o!==t.primaryKey&&![t.title,t.content,t.slug,t.excerpt,"status","publishedAt"].includes(o)));for(let[o,l]of Object.entries(a))o in t.columns&&l in r&&(s[o]=r[l]);let i=(o,l,f=!1)=>{if(!l||!(o in r))return;let u=r[o];if(u&&typeof u=="object"){let d=w(u);d.raw!==void 0?s[l]=d.raw:typeof d.rendered=="string"?s[l]=f?lt(d.rendered):d.rendered:s[l]=d.rendered}else s[l]=u};return i("id",t.primaryKey),i("title",t.title,!0),i("content",t.content,!1),i("slug",t.slug,!0),i("excerpt",t.excerpt,!0),i("status","status"),i("date_gmt","publishedAt"),typeof r.modified_gmt=="string"&&r.modified_gmt&&(s._modified=r.modified_gmt),typeof r.link=="string"&&r.link&&(s._link=r.link),s.status==="publish"&&(s.status="published"),s.status==="future"&&(s.status="scheduled"),s}toNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r={},s={};for(let[i,o]of Object.entries(n))i!==t.primaryKey&&(i in a?r[a[i]]=o:i===t.title?r.title=o:i===t.content?r.content=o:i===t.slug?r.slug=o:i===t.excerpt?r.excerpt=o:i==="status"?r.status=o==="published"?"publish":o==="scheduled"?"future":o:i==="publishedAt"?r.date_gmt=o:s[i]=o);return Object.keys(s).length&&(r.meta=s),r}usesNativeEditor(t,n,a){let r=this.currentRole,s=o=>(o===void 0||o===!0||o==="anyone"||typeof o=="string"&&["guest","subscriber","author","editor","admin"].includes(o))&&Z(o,r);return!!((!!this.nativeConfig(t.name)||this.inferNativePostEditor&&t.kindType==="post"&&typeof t.route=="string"&&t.route.startsWith("/wp/v2/")&&s(t.access.update))&&t.content&&a&&[t.content,t.title,t.slug,"status","publishedAt"].every(o=>!o||!t.columns[o]||o in n&&s(t.columns[o].write)))}async list(t,n){let a=new URLSearchParams,r=!!this.nativeConfig(t.name);if(r){a.set("context","view");let v=t.columns.status?.options??[],C=R=>R==="published"?"publish":R==="scheduled"?"future":R;n.status&&n.status!=="all"?a.set("status",C(n.status)):v.length&&Z(t.access.update,this.currentRole)&&["author","editor","admin"].includes(this.currentRole)&&a.set("status",v.map(C).join(",")),a.set("per_page",String(n.perPage)),a.set("page",String(n.page)),n.search&&a.set("search",n.search),n.orderBy&&a.set("orderby",n.orderBy===t.title?"title":n.orderBy==="_modified"?"modified":"id"),a.set("order",n.direction??"desc")}else{a.set("limit",String(n.perPage+1)),a.set("offset",String((n.page-1)*n.perPage));let v={};n.search&&t.title&&(v[t.title]={like:`%${n.search}%`}),n.status&&n.status!=="all"&&"status"in t.columns&&(v.status=n.status),Object.keys(v).length&&a.set("where",JSON.stringify(v)),n.orderBy&&a.set("orderBy",`${n.direction==="asc"?"":"-"}${n.orderBy}`)}let s=await this.requestRaw({path:this.targetPath(t.name,`?${a}`),...r?{needsHeaders:!0}:{}}),i=!r&&pe(s.body)?s.body:null,o=i?g(i.cursor)??g(i.nextCursor):void 0,l=r?s.body:Ee(s.body);if(!Array.isArray(l))throw new Error("Expected a list from the API.");let f=Fn(s.headers,"X-WP-Total"),u=i&&typeof i.total=="number"&&Number.isFinite(i.total)?i.total:void 0,d=r?f!==void 0?Number(f):void 0:u;return{hasMore:!!o||l.length>n.perPage,rows:l.slice(0,n.perPage).map(v=>r?this.fromNative(t,v):w(v)),total:typeof d=="number"&&Number.isFinite(d)?d:void 0}}async read(t,n){let a=`/${encodeURIComponent(n)}`,r=Z(t.access.update,this.currentRole),s=this.nativeConfig(t.name);if(!s){let l=await this.requestJson({path:this.targetPath(t.name,a)});return{row:w(Ee(l)),editable:r}}let i=`${s.path}${a}`,o;try{o=await this.requestJson({path:`${i}?context=${r?"edit":"view"}`})}catch(l){let f=l instanceof _e?l.status:void 0;if(!r||f!==401&&f!==403)throw l;o=await this.requestJson({path:`${i}?context=view`}),r=!1}return{row:this.fromNative(t,o),editable:r}}async save(t,n,a){let r=!!this.nativeConfig(t.name),s=await this.requestJson({path:this.targetPath(t.name,a?`/${encodeURIComponent(a)}`:""),method:a&&!r?"PATCH":"POST",body:r?this.toNative(t,n):n});return r?this.fromNative(t,s):w(Ee(s))}async remove(t,n){await this.requestRaw({path:this.targetPath(t.name,`/${encodeURIComponent(n)}`),method:"DELETE"})}async readGlobal(t){let n=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`});return w(Ee(n))}async saveGlobal(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`,method:"PATCH",body:n});return w(Ee(a))}async searchMedia(t){let n=await this.requestJson({path:`/wp/v2/media?per_page=30&search=${encodeURIComponent(t)}`});if(!Array.isArray(n))throw new Error("Expected media results.");return n.map(a=>{let r=w(a),s=pe(r.title)?r.title:{},i=g(s.rendered);return{value:String(r.id),label:i?lt(i):`#${String(r.id)}`}})}async getFile(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}/${encodeURIComponent(String(n))}`});return w(Ee(a))}async uploadFile(t,n){let a=new FormData;a.append("file",n);let r=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}`,method:"POST",formData:a});return w(Ee(r))}};function Ht(e,t){let n=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),a=t.apiBaseUrl.replace(/\/+$/,"");return{request:async r=>{let i={...r.path===n||r.path.startsWith(`${n}/`)||r.path.startsWith(`${n}?`)?{url:`${a}${r.path.slice(n.length)}`}:{path:r.path},method:r.method,data:r.formData?void 0:r.body,body:r.formData,signal:r.signal};r.needsHeaders&&(i.parse=!1);try{let o=await e(i);if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((u,d)=>{l[d]=u});let f=o.status===204?null:await o.json().catch(()=>null);return{status:o.status,headers:l,body:f}}return{status:200,headers:{},body:o}}catch(o){if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((u,d)=>{l[d]=u});let f=await o.json().catch(()=>({message:o.statusText||"Request failed."}));return{status:o.status,headers:l,body:f}}if(pe(o)){let l=pe(o.data)?o.data:{},f=Number(o.status??l.status);if(Number.isFinite(f)&&f>=400&&f<600)return{status:f,headers:{},body:o}}throw o}}}}var Le=V(de(),1),je=V(De(),1);function be(e,t){let[n,a]=(0,je.useState)({kind:"loading"});return(0,je.useEffect)(()=>{let r=!0;return a({kind:"loading"}),e().then(s=>{r&&a({kind:"ready",value:s})},s=>{r&&a({kind:"error",message:le(s),error:s})}),()=>{r=!1}},t),n}var Gt=(0,je.createContext)(null);function ke({client:e,children:t}){return(0,Le.jsx)(Gt.Provider,{value:e,children:t})}function fe(){let e=(0,je.useContext)(Gt);if(!e)throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");return e}function Se({state:e}){return e.kind==="error"?(0,Le.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,Le.jsx)("span",{children:e.message})}):(0,Le.jsxs)("div",{role:"status",className:"sp-ui-loading",children:[(0,Le.jsx)("span",{className:"sp-ui-spinner","aria-hidden":"true"}),(0,Le.jsx)("span",{children:"Loading\u2026"})]})}var h=V(de(),1),T=V(De(),1);function Ae(e){return typeof e=="string"||typeof e=="number"?String(e):""}function Zt(e,t,n,a,r,s=[]){return Object.entries(e).filter(([i,o])=>!s.includes(i)&&!o.generated&&(n?i in t:Z(a==="create"?o.create:o.read,r))&&Ze(o.showIf,t))}function Yt(e,t,n,a){let r=n.type==="blocks"?`${encodeURIComponent(g(t.layout)??Object.keys(n.layouts)[0]??"")}/`:"";return`${e}/${a.key(t)}/${r}`}function Pt(e,t=new Set,n=e.editing===!1?"create":"update"){let{fields:a,values:r,objects:s,editing:i=!0,omit:o,path:l="",role:f="subscriber"}=e;for(let[u,d]of Zt(a,r,i,n,f,o)){let v=`${l}${u}`,C=r[u];if(d.type==="json")t.add(v);else if(d.type==="group"){let R=C!=null&&typeof C=="object"&&!Array.isArray(C)?w(C):{};Pt({fields:d.fields,values:R,objects:s,editing:i&&C!=null&&!s.isNew(R),path:`${v}/`,role:f},t,n)}else if((d.type==="repeater"||d.type==="blocks")&&Array.isArray(C))for(let R of C){let x=w(R),m=g(x.layout)??Object.keys(d.layouts)[0]??"";Pt({fields:d.type==="blocks"?d.layouts[m]??{}:d.fields,values:x,objects:s,editing:i&&!s.isNew(x),path:Yt(v,x,d,s),role:f},t,n)}}return t}function et(e){let[t,n]=(0,T.useState)(()=>new Map),a=e?Pt(e):void 0,r=a?new Map([...t].filter(([i])=>a.has(i))):t;(0,T.useLayoutEffect)(()=>{r.size!==t.size&&n(r)},[r,t]);let s=(0,T.useCallback)((i,o)=>{n(l=>{let f=new Map(l);return o===void 0?f.delete(i):f.set(i,o),f})},[]);return{drafts:r,change:s,valid:r.size===0}}var ut=(0,T.createContext)(null);function Wt({column:e,value:t,onChange:n,disabled:a}){let r=fe(),[s,i]=(0,T.useState)(""),[o,l]=(0,T.useState)(!1),[f,u]=(0,T.useState)(!1),[d,v]=(0,T.useState)(-1),C=(0,T.useId)(),R=(0,T.useId)(),x=be(async()=>{if(e.reference){let N=e.reference,j=await r.collectionSpec(N.collection);return(await r.list(j,{page:1,perPage:30,search:s})).rows.flatMap(A=>{let O=A[N.column];return typeof O!="string"&&typeof O!="number"?[]:[{value:String(O),label:j.title&&A[j.title]!=null?Ae(A[j.title]):`#${Ae(A[j.primaryKey])}`}]})}return r.searchMedia(s)},[r,e.reference?.collection,e.reference?.column,s]),m=Ae(t),k=x.kind==="ready"?x.value:[],P=t!=null&&!k.some(N=>N.value===m)?[{value:m,label:`#${m} (current)`},...k]:k,S=P.find(N=>N.value===m),$=f?s:t==null?"":S?.label??`#${m} (current)`,M=N=>N===""?null:e.type==="integer"||e.type==="media"||e.type==="mediaList"?Number(N):N,_=N=>{n(M(N.value)),u(!1),i(""),l(!1),v(-1)};return(0,h.jsxs)("div",{className:"sp-ui-field sp-ui-combobox-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:C,children:e.label}),(0,h.jsxs)("div",{className:"sp-ui-combobox",children:[(0,h.jsx)("input",{id:C,type:"text",role:"combobox",className:"sp-ui-input","aria-autocomplete":"list","aria-expanded":o,"aria-controls":R,"aria-activedescendant":o&&d>=0&&d<P.length?`${R}-opt-${d}`:void 0,placeholder:`Search ${e.label.toLowerCase()}\u2026`,disabled:a,value:$,onFocus:()=>{a||l(!0)},onBlur:()=>{l(!1),u(!1),i(""),v(-1)},onChange:N=>{let j=N.target.value;u(!0),i(j),l(!0),v(0),j===""&&n(null)},onKeyDown:N=>{if(N.key==="ArrowDown")N.preventDefault(),l(!0),v(j=>P.length?(j+1)%P.length:-1);else if(N.key==="ArrowUp")N.preventDefault(),l(!0),v(j=>P.length?j<=0?P.length-1:j-1:-1);else if(N.key==="Enter"&&o){if(N.preventDefault(),d>=0&&d<P.length){let j=P[d];j&&_(j)}}else N.key==="Escape"&&(l(!1),u(!1),i(""),v(-1))}}),t!=null&&!a?(0,h.jsx)("button",{type:"button",className:"sp-ui-combobox-clear","aria-label":`Clear ${e.label}`,onMouseDown:N=>N.preventDefault(),onClick:()=>{n(null),u(!1),i(""),l(!1)},children:"\xD7"}):null,o?(0,h.jsx)("ul",{id:R,role:"listbox","aria-label":e.label,className:"sp-ui-combobox-list",children:P.length===0?(0,h.jsx)("li",{className:"sp-ui-combobox-empty",children:x.kind==="loading"?"Searching\u2026":"No matching records"}):P.map((N,j)=>(0,h.jsx)("li",{id:`${R}-opt-${j}`,role:"option","aria-selected":N.value===m,className:`sp-ui-combobox-option${N.value===m?" is-selected":""}${j===d?" is-active":""}`,onMouseDown:y=>y.preventDefault(),onMouseEnter:()=>v(j),onClick:()=>_(N),children:N.label},N.value))}):null]}),(0,h.jsx)("p",{className:"sp-ui-help",children:e.help||"Search readable records. Clear to remove the reference."}),x.kind==="error"?(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,h.jsx)("span",{children:x.message})}):null]})}function Tn({column:e,value:t,onChange:n,disabled:a,onUploadPendingChange:r}){let s=fe(),i=(0,T.useContext)(ut)?.onUploadPendingChange,o=r??i,l=(0,T.useRef)(o);l.current=o;let f=(0,T.useRef)(n);f.current=n;let u=(0,T.useRef)(0),d=(0,T.useRef)(!0),[v,C]=(0,T.useState)(!1),[R,x]=(0,T.useState)(""),m=e.bucket??"",k=(0,T.useId)(),P=(0,T.useRef)(null);(0,T.useEffect)(()=>(d.current=!0,()=>{d.current=!1;let _=u.current;if(_>0){u.current=0;for(let N=0;N<_;N++)l.current?.(-1)}}),[]);let S=be(async()=>t==null?null:s.getFile(m,String(t)),[s,m,t]),$=S.kind==="ready"&&S.value?Ye(S.value.url):void 0,M=S.kind==="ready"&&S.value?g(S.value.filename)??`File #${String(t)}`:void 0;return(0,h.jsxs)("fieldset",{className:"sp-ui-fieldset",disabled:a||v,children:[(0,h.jsx)("legend",{children:e.label}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null,M?(0,h.jsx)("p",{className:"sp-ui-help",children:$?(0,h.jsx)("a",{href:$,target:"_blank",rel:"noopener noreferrer",children:M}):(0,h.jsx)("span",{children:M})}):null,S.kind==="error"?(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,h.jsx)("span",{children:S.message})}):null,R?(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,h.jsx)("span",{children:R})}):null,(0,h.jsxs)("div",{className:"sp-ui-form-actions",children:[(0,h.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a||v,onClick:()=>P.current?.click(),children:v?"Uploading\u2026":t==null?"Upload file":"Replace file"}),(0,h.jsx)("input",{ref:P,id:k,type:"file",tabIndex:-1,"aria-hidden":"true",className:"sp-ui-sr-only",disabled:a||v,onChange:_=>{let N=_.target.files?.[0];N&&(_.target.value="",C(!0),x(""),u.current+=1,l.current?.(1),(async()=>{try{let j=await s.uploadFile(m,N);if(typeof j.id!="number")throw new Error("The upload returned no file identity.");d.current&&f.current(j.id)}catch(j){d.current&&x(le(j))}finally{u.current>0&&(u.current-=1,l.current?.(-1)),d.current&&C(!1)}})())}}),t!=null?(0,h.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost",disabled:a||v,onClick:()=>n(null),children:"Clear reference"}):null]})]})}function Mn({column:e,value:t,onChange:n,disabled:a,path:r}){let s=(0,T.useContext)(ut)?.validation,i=JSON.stringify(t??null),[o,l]=(0,T.useState)(()=>({value:i,source:JSON.stringify(t??null,null,2)}));o.value!==i&&l({value:i,source:JSON.stringify(t??null,null,2)});let f=s?.drafts.get(r)??(o.value===i?o.source:JSON.stringify(t??null,null,2)),u=s?.drafts.has(r)??!1,d=(0,T.useId)();return(0,h.jsxs)("div",{className:"sp-ui-field sp-ui-json",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,h.jsx)("textarea",{id:d,className:"sp-ui-textarea is-mono",value:f,disabled:a,"aria-invalid":u,ref:v=>v?.setCustomValidity(u?"Enter valid JSON before saving.":""),rows:8,onChange:v=>{let C=v.target.value;try{let R=JSON.parse(C);l({value:JSON.stringify(R),source:C}),n(R),s?.change(r),v.target.setCustomValidity("")}catch{s?.change(r,C),v.target.setCustomValidity("Enter valid JSON before saving.")}}}),u?(0,h.jsx)("span",{role:"alert",className:"sp-ui-field-error",children:"Enter valid JSON before saving."}):null,(0,h.jsx)("p",{className:"sp-ui-help",children:e.help||"JSON value"})]})}function Bn({column:e,value:t,onChange:n,disabled:a,editing:r,objects:s,operation:i,role:o,path:l}){let f=(0,T.useId)(),u=(0,T.useRef)(t);u.current=t;let d=(0,T.useRef)(n);d.current=n;let v=x=>Z(i==="create"?x.create:x.write,o);if(e.reference||e.type==="media")return(0,h.jsx)(Wt,{column:e,value:t,onChange:n,disabled:a});if(e.type==="group"){let x=t&&typeof t=="object"&&!Array.isArray(t)?w(t):{},m=r&&t!=null&&!(typeof t=="object"&&s.isNew(t));return(0,h.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,h.jsx)("legend",{children:e.label}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null,(0,h.jsx)(ze,{path:`${l}/`,fields:e.fields,values:x,onChange:(k,P)=>{let S=u.current&&typeof u.current=="object"&&!Array.isArray(u.current)?w(u.current):{},$={...S,[k]:P};s.replace(S,$),m||s.mark($),u.current=$,d.current($)},editing:m,disabled:a})]})}if(e.type==="repeater"||e.type==="blocks"||e.type==="mediaList"){let x=Array.isArray(t)?t:[],m=Object.keys(e.layouts);return(0,h.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,h.jsx)("legend",{children:e.label}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null,x.map((k,P)=>{let S=e.type==="mediaList"?{}:w(k),$=g(S.layout)??m[0]??"",M=e.type==="blocks"?e.layouts[$]??{}:e.fields,_=r&&!(k!==null&&typeof k=="object"&&s.isNew(k)),N=k!==null&&typeof k=="object"?s.key(k):void 0,j=B=>N!==void 0?B.findIndex(J=>J!==null&&typeof J=="object"&&s.key(J)===N):P<B.length?P:-1,y=(B,J=!1)=>{let Q=Array.isArray(u.current)?u.current:[],ee=j(Q);if(ee<0)return;let D=Q[ee];B!==null&&typeof B=="object"&&(D!==null&&typeof D=="object"&&s.replace(D,B),(!_||J)&&s.mark(B));let ae=Q.map((oe,se)=>se===ee?B:oe);u.current=ae,d.current(ae)},A=(B,J)=>{let Q=Array.isArray(u.current)?u.current:[],ee=j(Q);if(ee<0)return;let D=Q[ee],oe={...D!==null&&typeof D=="object"?w(D):{},[B]:J};D!==null&&typeof D=="object"&&s.replace(D,oe),_||s.mark(oe);let se=Q.map((te,H)=>H===ee?oe:te);u.current=se,d.current(se)},O=k!==null&&typeof k=="object"?`${s.key(k)}:${e.type==="blocks"?$:""}`:String(P);return(0,h.jsxs)("div",{className:"sp-ui-repeat-item",children:[e.type==="mediaList"?(0,h.jsx)(Wt,{column:{...e,type:"media",label:`${e.label} ${P+1}`},value:k,onChange:y,disabled:a}):(0,h.jsxs)(h.Fragment,{children:[e.type==="blocks"?(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:`${f}-layout-${O}`,children:"Layout"}),(0,h.jsx)("select",{id:`${f}-layout-${O}`,className:"sp-ui-select",value:$,disabled:a,onChange:B=>{let J=B.target.value;y({layout:J,...Te(e.layouts[J]??{},v)},!0)},children:m.map(B=>(0,h.jsx)("option",{value:B,children:B},B))})]}):null,(0,h.jsx)(ze,{path:Yt(l,S,e,s),fields:M,values:S,onChange:A,editing:_,disabled:a})]}),(0,h.jsx)("div",{children:(0,h.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",disabled:a,onClick:()=>{let B=Array.isArray(u.current)?u.current:[],J=j(B);if(J<0)return;let Q=B.filter((ee,D)=>D!==J);u.current=Q,d.current(Q)},children:["Remove ",P+1]})})]},O)}),(0,h.jsx)("div",{children:(0,h.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a,onClick:()=>{let k=Array.isArray(u.current)?u.current:[],P=m[0]??"",S=e.type==="mediaList"?null:e.type==="blocks"?{layout:P,...Te(e.layouts[P]??{},v)}:Te(e.fields,v);S&&s.mark(S);let $=[...k,S];u.current=$,d.current($)},children:["Add ",e.label]})})]})}if(e.options.length)return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,h.jsxs)("select",{id:f,className:"sp-ui-select",multiple:e.multiple,required:!e.multiple&&e.required,value:e.multiple?Array.isArray(t)?t.map(Ae):[]:Ae(t),disabled:a,onChange:x=>{e.multiple?n([...x.target.selectedOptions].map(m=>m.value)):n(x.target.value)},children:[e.multiple?null:(0,h.jsx)("option",{value:"",children:"\u2014"}),e.options.map(x=>(0,h.jsx)("option",{value:x,children:x},x))]}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="boolean")return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsxs)("label",{className:"sp-ui-toggle-row",htmlFor:f,children:[(0,h.jsx)("input",{id:f,type:"checkbox",className:"sp-ui-toggle",checked:t===!0||t===1,disabled:a,onChange:x=>n(x.target.checked)}),(0,h.jsx)("span",{className:"sp-ui-label",children:e.label})]}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="file")return(0,h.jsx)(Tn,{column:e,value:t,onChange:n,disabled:a});if(e.type==="json")return(0,h.jsx)(Mn,{path:l,column:e,value:t,onChange:n,disabled:a});if(e.multiline||e.type==="richText")return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,h.jsx)("textarea",{id:f,className:"sp-ui-textarea",value:Ae(t),disabled:a,required:e.required,onChange:x=>n(x.target.value)}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});let C=e.type==="integer"||e.type==="real"?"number":e.type==="email"?"email":e.type==="url"?"url":e.type==="date"?"date":e.type==="timestamp"?"datetime-local":"text",R=C==="datetime-local"?Ae(t).replace(/Z$/,"").slice(0,19):Ae(t);return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,h.jsx)("input",{id:f,type:C,className:"sp-ui-input",value:R,step:e.type==="real"?"any":e.type==="integer"?"1":void 0,required:e.required,disabled:a,onChange:x=>{let m=x.target.value;n(C==="number"?m===""?null:Number(m):C==="datetime-local"?m?`${m}Z`:null:m)}}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]})}function ze({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:f,onUploadPendingChange:u}){let d=fe(),v=(0,T.useRef)(n);v.current=n;let C=(0,T.useContext)(ut),R=f??C?.role??d.role,[x]=(0,T.useState)(()=>new Oe),m=i??x,k=et(C||o?void 0:{fields:e,values:t,objects:m,editing:a,omit:s,path:l,role:R}),S=C??{objects:m,operation:a?"update":"create",validation:o??k,role:R,onUploadPendingChange:u};return(0,h.jsx)(ut.Provider,{value:S,children:(0,h.jsx)("div",{className:"sp-ui-fields",children:Zt(e,t,a,S.operation,S.role,s).map(([$,M])=>(0,h.jsx)(Bn,{path:`${l}${$}`,column:M,value:t[$],onChange:_=>v.current($,_),disabled:r||!Z(S.operation==="create"?M.create:M.write,S.role),editing:a,objects:S.objects,operation:S.operation,role:S.role},$))})})}var Ne=V(de(),1),K=V(De(),1);function Ie({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o,onChangeState:l}){let f=fe(),[u,d]=(0,K.useState)(t),[v,C]=(0,K.useState)({}),[R,x]=(0,K.useState)(""),[m,k]=(0,K.useState)(!1),[P,S]=(0,K.useState)(0),[$,M]=(0,K.useState)(!1),[_,N]=(0,K.useState)(null),[j]=(0,K.useState)(()=>new Oe),y=et({fields:e,values:u,objects:j,editing:n,omit:a,role:f.role}),A=Object.keys(v).length>0,O=P>0,B=(0,K.useRef)(!1),J=(0,K.useRef)(0),Q=(0,K.useCallback)(ie=>{let ue=Math.max(0,J.current+ie);J.current=ue,S(ue)},[]),ee=(0,K.useRef)(s);ee.current=s;let D=(0,K.useRef)(r);D.current=r;let ae=(0,K.useRef)(y.valid);ae.current=y.valid;let oe=(0,K.useRef)(n);oe.current=n;let se=(0,K.useRef)(v);se.current=v;let te=(0,K.useRef)(u);te.current=u;let H=(0,K.useRef)(l);H.current=l;let $e=(0,K.useRef)(o);$e.current=o;let me=(0,K.useRef)(null),Je=(0,K.useCallback)(async()=>{if(J.current>0){let z="Wait for file uploads to finish before saving.";throw x(z),new Error(z)}if(D.current||!ae.current)throw new Error("Fix errors before saving.");if(B.current)throw new Error("A save is already in progress.");B.current=!0,k(!0),x(""),M(!1);let ie={...se.current},ue=oe.current?ie:{...te.current};try{let z=await ee.current(ue),W={};for(let[ve,Re]of Object.entries(se.current))(!(ve in ie)||!Object.is(Re,ie[ve]))&&(W[ve]=Re);let qe=Object.keys(W).length>0;if(se.current=W,C(W),z){let ve=qe?{...z,...W}:z;te.current=ve,d(ve)}return M(!qe),z}catch(z){throw x(le(z)),z}finally{B.current=!1,k(!1)}},[]);return(0,K.useLayoutEffect)(()=>{H.current?.({dirty:A||O,valid:y.valid,saving:m||O,save:Je})},[A,y.valid,m,O,Je]),(0,K.useEffect)(()=>{!_||!$e.current||A||m||O||!y.valid||me.current!==_&&(me.current=_,N(null),Promise.resolve().then(()=>$e.current?.(_)).catch(ie=>x(le(ie))))},[_,A,m,O,y.valid]),(0,Ne.jsxs)("form",{className:"sp-ui-form",onSubmit:ie=>{ie.preventDefault(),!(r||m||J.current>0||!y.valid)&&Je().then(ue=>{ue&&o&&N(ue)}).catch(()=>{})},children:[R?(0,Ne.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,Ne.jsx)("span",{children:R})}):null,$?(0,Ne.jsx)("div",{role:"status",className:"sp-ui-notice sp-ui-notice-success",children:(0,Ne.jsx)("span",{children:"Saved."})}):null,(0,Ne.jsx)(ze,{fields:e,values:u,objects:j,jsonDrafts:y,editing:n,omit:a,disabled:r||m,onUploadPendingChange:Q,onChange:(ie,ue)=>{let z={...te.current,[ie]:ue};te.current=z;let W={...se.current,[ie]:ue};se.current=W,d(z),C(W),M(!1)}}),(0,Ne.jsx)("div",{className:"sp-ui-form-actions",children:(0,Ne.jsx)("button",{type:"submit",className:"sp-ui-btn sp-ui-btn-primary",disabled:r||m||O||!y.valid||n&&!A,children:m?"Saving\u2026":i})})]})}var c=V(de(),1),I=V(De(),1);function Xt(e){if(typeof e!="string"||!e)return"\u2014";let t=e.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(e)?`${e}Z`:e,n=new Date(t);return Number.isNaN(n.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(n)}function Un(e){switch(e.toLowerCase()){case"published":case"publish":case"active":case"completed":case"paid":return"is-success";case"scheduled":case"future":case"processing":return"is-info";case"pending":case"review":case"private":return"is-warning";case"failed":case"cancelled":case"canceled":case"trash":case"archived":return"is-error";default:return""}}var _n=new Set(["json","group","repeater","blocks","mediaList","select","refList"]),zn=new Set(["id","uid","name","slug","description","shortDescription","status","sku","price","availability","virtual","downloadable","stockQuantity"]),In=new Set(["id","status","createdAt","updatedAt","customer","total","currency"]);function Qt(e,t,n){if(t==="_modified"||t===e.primaryKey)return!0;if(n)return t===e.title;let a=e.columns[t];return!a||a.multiple||_n.has(a.type)||e.kindType==="post"&&e.content===t?!1:e.commerce==="order"?In.has(t):e.commerce==="product"?zn.has(t)||a.commerceMeta===!0:!0}function tt(e){return e==null||e===""?"\u2014":typeof e=="boolean"?e?"Yes":"No":typeof e=="number"?String(e):typeof e=="string"?(e.includes("<")?St(e):e)||"\u2014":Array.isArray(e)?e.length===0?"\u2014":e.length===1?"1 item":`${e.length} items`:typeof e=="object"?JSON.stringify(e):String(e)}function Vn(e,t,n){if(e==="_modified")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:Xt(n)});if(n==null||n==="")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"});if(!t)return(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:tt(n)});if(e==="status"||(t.type==="enum"||t.options.length>0)&&typeof n=="string")return typeof n!="string"||!n?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:`sp-ui-badge ${Un(n)}`.trim(),children:we(n)});if(t.type==="boolean"){let r=n===!0||n===1;return(0,c.jsx)("span",{className:`sp-ui-badge ${r?"is-success":""}`.trim(),children:r?"Yes":"No"})}if(t.type==="date"||t.type==="timestamp"||t.type==="datetime")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:Xt(n)});if(e==="slug"||t.type==="url"||t.type==="email"){let r=tt(n);return r==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("code",{className:"sp-ui-cell-code",children:r})}let a=tt(n);return a==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:a})}function en({collection:e,query:t,onQueryChange:n,onCreate:a,onEdit:r,getRowHref:s,visibleColumns:i,onVisibleColumnsChange:o,onResetView:l,isViewModified:f,headerActions:u}){let d=fe(),[v,C]=(0,I.useState)(0),[R,x]=(0,I.useState)(""),[m,k]=(0,I.useState)([]),[P,S]=(0,I.useState)(null),[$,M]=(0,I.useState)(!1),[_,N]=(0,I.useState)(!1),j=(0,I.useRef)(null),y=(0,I.useId)(),A=(0,I.useRef)(null),O=(0,I.useRef)(null),B=(0,I.useRef)(null),J=(0,I.useRef)($);J.current=$;let Q=(0,I.useRef)(!1),ee=P!==null;(0,I.useEffect)(()=>{if(ee){Q.current=!0,B.current?.focus();let p=L=>{if(L.key==="Escape"){J.current||(L.preventDefault(),S(null));return}if(L.key==="Tab"){let q=O.current;if(!q)return;let re=Array.from(q.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(re.length===0){L.preventDefault(),q.focus();return}let he=re[0],ce=re[re.length-1],G=document.activeElement;L.shiftKey?(!G||G===he||!q.contains(G))&&(L.preventDefault(),ce.focus()):(!G||G===ce||!q.contains(G))&&(L.preventDefault(),he.focus())}};return document.addEventListener("keydown",p),()=>{document.removeEventListener("keydown",p)}}if(Q.current){Q.current=!1;let p=A.current;A.current=null,p?.isConnected&&p.focus()}},[ee]),(0,I.useEffect)(()=>{ee&&$&&O.current?.focus()},[ee,$]),(0,I.useEffect)(()=>{if(!_)return;let p=q=>{q.key==="Escape"&&N(!1)},L=q=>{j.current&&!j.current.contains(q.target)&&N(!1)};return window.addEventListener("keydown",p),window.addEventListener("mousedown",L),()=>{window.removeEventListener("keydown",p),window.removeEventListener("mousedown",L)}},[_]);let D=Math.max(1,t.page??1),ae=Math.min(100,Math.max(1,t.perPage??20)),oe=t.search??"",se=t.status??"all",te=t.orderBy??e.primaryKey,H=t.direction??"desc",$e=Fe(e),me=!!d.nativeConfig(e.name),Je=Z(e.access.create,d.role),ie=Z(e.access.delete,d.role),ue=!!(e.columns.status?.options?.length&&e.columns.status.options.length>1&&(!me||Z(e.access.update,d.role)&&["author","editor","admin"].includes(d.role))),z=be(async()=>({...await d.list(e,{page:D,perPage:ae,search:oe,status:ue?se:void 0,orderBy:te,direction:H}),page:D}),[d,e,D,ae,oe,se,ue,te,H,v]),W=e.title&&e.title in e.columns?e.title:e.primaryKey,qe=(0,I.useMemo)(()=>{let p=Qe(e,W);return me&&!e.ui?.defaultColumns?.length&&p.length<4&&p.push("_modified"),p},[e,W,me]),ve=(0,I.useMemo)(()=>{let p=Object.keys(e.columns).filter(L=>L!==W);return me&&p.push("_modified"),p},[e,W,me]),Re=(0,I.useMemo)(()=>i?i.filter(p=>p!==W&&ve.includes(p)):qe,[i,W,ve,qe]),gn=p=>{if(!o)return;let L=Re.includes(p)?Re.filter(q=>q!==p):[...Re,p];o(L)},xt=(0,I.useRef)(t);xt.current=t;let wt=(0,I.useRef)(n);wt.current=n;let kt=(0,I.useRef)(null);(0,I.useEffect)(()=>{if(!(z.kind!=="ready"||z.value.page!==D)){if(z.value.rows.length>0||D<=1){kt.current=null;return}kt.current!==z.value&&(kt.current=z.value,wt.current({...xt.current,page:D-1}))}},[z,D]);let ot=z.kind==="ready"&&z.value.page===D,xe=ot?z.value.rows:[],Be=p=>String(p[e.primaryKey]),Ge=m.filter(p=>xe.some(L=>Be(L)===p)),bn=xe.length>0&&Ge.length===xe.length,_t=p=>{n({...t,page:1,orderBy:p,direction:te===p&&H==="desc"?"asc":"desc"})},zt=(p,L)=>{A.current=L,S(p)},yn=async p=>{M(!0),x("");try{let L=await Promise.allSettled(p.map(async he=>{let ce=Be(he);return await d.remove(e,ce),ce})),q=new Set,re=null;for(let he of L)he.status==="fulfilled"?q.add(he.value):re===null&&(re=he.reason);q.size>0&&(k(ce=>ce.filter(G=>!q.has(G))),D>1&&xe.length>0&&xe.every(ce=>q.has(Be(ce)))&&wt.current({...xt.current,page:D-1}),C(ce=>ce+1)),re!==null&&x(le(re)),S(null)}finally{M(!1)}},vn=(0,I.useMemo)(()=>{let p=[10,20,50,100];return p.includes(ae)?p:[...p,ae].sort((L,q)=>L-q)},[ae]),xn=ot?z.value.total??(D-1)*ae+xe.length+(z.value.hasMore?1:0):0,It=Math.max(1,Math.ceil(xn/ae)),wn=ot&&(z.value.hasMore||D<It);return(0,c.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,c.jsxs)("header",{className:"sp-ui-header",children:[(0,c.jsxs)("div",{className:"sp-ui-header-text",children:[(0,c.jsx)("h1",{className:"sp-ui-title",children:e.label}),e.ui?.description?(0,c.jsx)("p",{className:"sp-ui-subtitle",children:e.ui.description}):null]}),(0,c.jsxs)("div",{className:"sp-ui-header-actions",children:[u,z.kind==="ready"?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-primary",disabled:!Je,onClick:a,children:["New ",$e]}):null]})]}),ue?(0,c.jsx)("div",{className:"sp-ui-tabs",role:"tablist","aria-label":"Filter by status",children:["all",...e.columns.status?.options??[]].map(p=>{let L=se===p;return(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":L,className:`sp-ui-tab${L?" is-active":""}`,onClick:()=>n({...t,page:1,status:p==="all"?void 0:p}),children:p==="all"?"All":we(p)},p)})}):null,(0,c.jsxs)("div",{className:"sp-ui-toolbar",children:[e.title?(0,c.jsx)("input",{type:"search",className:"sp-ui-search",placeholder:`Search ${e.label.toLowerCase()}\u2026`,"aria-label":`Search ${e.label}`,value:oe,onChange:p=>n({...t,page:1,search:p.target.value||void 0})}):(0,c.jsx)("div",{}),(0,c.jsxs)("div",{className:"sp-ui-toolbar-right",children:[ie&&Ge.length>0?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",onClick:p=>zt(xe.filter(L=>Ge.includes(Be(L))),p.currentTarget),children:["Delete ",Ge.length," selected"]}):null,(0,c.jsxs)("div",{className:"sp-ui-view-options",ref:j,children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm","aria-expanded":_,"aria-haspopup":"dialog",onClick:()=>N(p=>!p),children:"View options"}),_?(0,c.jsxs)("div",{className:"sp-ui-view-config",role:"dialog","aria-label":"View options",children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Items per page"}),(0,c.jsx)("div",{className:"sp-ui-view-config-perpage",role:"radiogroup","aria-label":"Items per page",children:vn.map(p=>{let L=ae===p;return(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":L,className:`sp-ui-view-config-pill${L?" is-active":""}`,onClick:()=>n({...t,page:1,perPage:p}),children:p},p)})}),o?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Columns"}),(0,c.jsx)("div",{className:"sp-ui-view-config-list",children:ve.map(p=>{let L=e.columns[p],q=p==="_modified"?"Updated":L?.label??we(p),re=Re.includes(p);return(0,c.jsx)("button",{type:"button","aria-pressed":re,className:`sp-ui-view-config-item${re?" is-active":""}`,onClick:()=>gn(p),children:q},p)})})]}):null,l?(0,c.jsx)("div",{className:"sp-ui-view-config-footer",children:(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",disabled:!f,onClick:()=>{l()},children:"Reset view"})}):null]}):null]})]})]}),R?(0,c.jsx)("div",{className:"sp-ui-body",style:{paddingBottom:0},children:(0,c.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,c.jsx)("span",{children:R}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>x(""),children:"Dismiss"})]})}):null,ot?xe.length===0?(0,c.jsxs)("div",{className:"sp-ui-empty",children:[(0,c.jsx)("p",{children:D>1?`No ${e.label.toLowerCase()} on page ${D}.`:oe||se!=="all"?`No matching ${e.label.toLowerCase()} found.`:`No ${e.label.toLowerCase()} yet.`}),D>1?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:()=>n({...t,page:Math.max(1,D-1)}),children:"Previous page"}):null]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-table-wrap",children:(0,c.jsxs)("table",{className:"sp-ui-table",children:[(0,c.jsx)("thead",{children:(0,c.jsxs)("tr",{children:[ie?(0,c.jsx)("th",{style:{width:36},children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select all ${e.label}`,checked:bn,onChange:p=>k(p.target.checked?xe.map(Be):[])})}):null,(()=>{let p=Qt(e,W,me),L=e.columns[W]?.label??we(W);return(0,c.jsx)("th",{"aria-sort":p&&te===W?H==="asc"?"ascending":"descending":void 0,children:p?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>_t(W),children:[L,te===W?(0,c.jsx)("span",{"aria-hidden":"true",children:H==="asc"?" \u2191":" \u2193"}):null]}):L})})(),Re.map(p=>{let L=e.columns[p],q=Qt(e,p,me),re=p==="_modified"?"Updated":L?.label??we(p);return(0,c.jsx)("th",{"aria-sort":q&&te===p?H==="asc"?"ascending":"descending":void 0,children:q?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>_t(p),children:[re,te===p?(0,c.jsx)("span",{"aria-hidden":"true",children:H==="asc"?" \u2191":" \u2193"}):null]}):re},p)}),(0,c.jsx)("th",{style:{textAlign:"right"},children:"Actions"})]})}),(0,c.jsx)("tbody",{children:xe.map(p=>{let L=Be(p),q=Ge.includes(L),re=tt(p[W]),he=Ye(s?.(p)),ce=Ye(p._link);return(0,c.jsxs)("tr",{children:[ie?(0,c.jsx)("td",{children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select ${re}`,checked:q,onChange:G=>k(Vt=>G.target.checked?[...new Set([...Vt,L])]:Vt.filter(kn=>kn!==L))})}):null,(0,c.jsx)("td",{children:he?(0,c.jsx)("a",{href:he,className:"sp-ui-row-title",onClick:G=>{!G.metaKey&&!G.ctrlKey&&!G.shiftKey&&!G.altKey&&G.button===0&&(G.preventDefault(),r(p))},children:re}):(0,c.jsx)("button",{type:"button",className:"sp-ui-row-title",onClick:()=>r(p),children:re})}),Re.map(G=>(0,c.jsx)("td",{children:Vn(G,e.columns[G],p[G])},G)),(0,c.jsx)("td",{children:(0,c.jsxs)("div",{className:"sp-ui-row-actions",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>r(p),children:"Edit"}),ce?(0,c.jsx)("a",{href:ce,target:"_blank",rel:"noopener noreferrer",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",children:"View"}):null,ie?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:G=>zt([p],G.currentTarget),children:"Delete"}):null]})})]},L)})})]})}),(0,c.jsxs)("div",{className:"sp-ui-pagination",children:[(0,c.jsx)("span",{children:z.value.total!==void 0?`${z.value.total} item${z.value.total===1?"":"s"} \xB7 Page ${D} of ${It}`:`Page ${D}`}),(0,c.jsxs)("div",{className:"sp-ui-pagination-controls",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:D<=1,onClick:()=>n({...t,page:Math.max(1,D-1)}),children:"Previous"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:!wn,onClick:()=>n({...t,page:D+1}),children:"Next"})]})]})]}):(0,c.jsx)(Se,{state:z.kind==="error"?z:{kind:"loading"}}),P?(0,c.jsx)("div",{className:"sp-ui-dialog-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":y,children:(0,c.jsxs)("div",{className:"sp-ui-dialog",ref:O,tabIndex:-1,children:[(0,c.jsx)("h2",{id:y,children:P.length===1?`Delete ${$e}`:`Delete ${P.length} ${e.label}`}),(0,c.jsx)("p",{children:P.length===1?`Delete "${tt(P[0]?.[e.title??e.primaryKey])}"?`:`Delete ${P.length} selected items?`}),(0,c.jsxs)("div",{className:"sp-ui-dialog-actions",children:[(0,c.jsx)("button",{ref:B,type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:$,onClick:()=>S(null),children:"Cancel"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger",disabled:$,onClick:()=>void yn(P),children:$?"Deleting\u2026":"Delete"})]})]})}):null]})}var b=V(de(),1),Ce=V(De(),1);function $t({href:e,label:t,onBack:n}){return e?(0,b.jsxs)("a",{href:e,className:"sp-ui-breadcrumb",onClick:a=>{!a.metaKey&&!a.ctrlKey&&!a.shiftKey&&!a.altKey&&a.button===0&&(a.preventDefault(),n())},children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]}):(0,b.jsxs)("button",{type:"button",className:"sp-ui-breadcrumb",onClick:n,children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]})}function tn({onSelectCollection:e,getCollectionHref:t,readable:n,refreshSchema:a=!1}){let r=fe(),s=be(()=>r.schema({force:a}),[r,a]),i=n??r.readable;return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)("h1",{className:"sp-ui-title",children:"Collections"}),(0,b.jsx)("p",{className:"sp-ui-subtitle",children:"Your app\u2019s content and data."})]})}),(0,b.jsx)("div",{className:"sp-ui-body",children:s.kind!=="ready"?(0,b.jsx)(Se,{state:s}):(0,b.jsx)("div",{className:"sp-ui-cards",children:Object.values(s.value.collections).filter(o=>!i||i.includes(o.name)).map(o=>{let l=t?.(o.name),f=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h2",{children:o.label}),o.ui?.description?(0,b.jsx)("p",{children:o.ui.description}):null,(0,b.jsxs)("span",{className:"sp-ui-card-meta",children:[Object.keys(o.columns).length," fields"]})]});return l?(0,b.jsx)("a",{href:l,className:"sp-ui-card",onClick:u=>{!u.metaKey&&!u.ctrlKey&&!u.shiftKey&&!u.altKey&&u.button===0&&(u.preventDefault(),e(o.name))},children:f},o.name):(0,b.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(o.name),children:f},o.name)})})})]})}function nn({collection:e,onBack:t,backHref:n,onCreated:a,onChangeState:r,headerActions:s}){let i=fe(),o=Fe(e),l=Z(e.access.create,i.role),[f,u]=(0,Ce.useState)(null),d=(0,Ce.useRef)(null);(0,Ce.useEffect)(()=>{d.current=null,u(null)},[e.name]);let v=(0,Ce.useCallback)(async R=>{if(d.current)return d.current;let x=await i.save(e,R);return d.current=x,u(x),x},[i,e]),C=Te(e.columns,R=>Z(R.create,i.role));return e.content&&e.columns.status?.options.includes("draft")&&Z(e.columns.status.create,i.role)&&(C.status="draft"),(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsxs)("header",{className:"sp-ui-header",children:[(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)($t,{href:n,label:`Back to ${e.label}`,onBack:t}),(0,b.jsxs)("h1",{className:"sp-ui-title",children:["New ",o]})]}),s?(0,b.jsx)("div",{className:"sp-ui-header-actions",children:s}):null]}),(0,b.jsxs)("div",{className:"sp-ui-body is-constrained",children:[l?null:(0,b.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,b.jsx)("span",{children:"You cannot create records in this collection."})}),(0,b.jsx)(Ie,{fields:e.columns,initial:C,editing:!1,omit:[e.primaryKey],disabled:!l||f!==null,label:`Create ${o}`,submit:v,onSaved:a,onChangeState:r},e.name)]})]})}function an({collection:e,id:t,onBack:n,backHref:a,onNativeEditorRequired:r,onChangeState:s,headerActions:i}){let o=fe(),l=be(()=>o.read(e,t),[o,e,t]),f=(0,Ce.useCallback)(v=>o.save(e,v,t),[o,e,t]);if(l.kind!=="ready")return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)($t,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,b.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Fe(e)]})]})}),(0,b.jsx)(Se,{state:l})]});let{row:u,editable:d}=l.value;return r&&o.usesNativeEditor(e,u,d)?(0,b.jsx)(b.Fragment,{children:r(u)}):(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsxs)("header",{className:"sp-ui-header",children:[(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)($t,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,b.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Fe(e)]})]}),i?(0,b.jsx)("div",{className:"sp-ui-header-actions",children:i}):null]}),(0,b.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,b.jsx)(Ie,{fields:e.columns,initial:u,editing:!0,omit:[e.primaryKey],disabled:!d,submit:f,onChangeState:s},`${e.name}/${t}`)})]})}function rn({onSelectGlobal:e,getGlobalHref:t,refreshSchema:n=!1}){let a=fe(),r=be(async()=>{let s=await a.schema({force:n});return(await Promise.all(Object.entries(s.globals).map(async([i,o])=>{try{return await a.readGlobal(i),{name:i,label:o.label,description:o.ui?.description}}catch(l){if(l instanceof _e&&(l.status===401||l.status===403))return null;throw l}}))).filter(i=>i!==null)},[a,n]);return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)("h1",{className:"sp-ui-title",children:"Globals"}),(0,b.jsx)("p",{className:"sp-ui-subtitle",children:"Site-wide structured settings and content."})]})}),(0,b.jsx)("div",{className:"sp-ui-body",children:r.kind!=="ready"?(0,b.jsx)(Se,{state:r}):(0,b.jsx)("div",{className:"sp-ui-cards",children:r.value.map(s=>{let i=t?.(s.name),o=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h2",{children:s.label}),s.description?(0,b.jsx)("p",{children:s.description}):null]});return i?(0,b.jsx)("a",{href:i,className:"sp-ui-card",onClick:l=>{!l.metaKey&&!l.ctrlKey&&!l.shiftKey&&!l.altKey&&l.button===0&&(l.preventDefault(),e(s.name))},children:o},s.name):(0,b.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(s.name),children:o},s.name)})})})]})}function sn({name:e,onChangeState:t,refreshSchema:n=!1}){let a=fe(),r=be(async()=>{let l=(await a.schema({force:n})).globals[e];if(!l)throw new Error("Global not found.");return{g:l,row:await a.readGlobal(e)}},[a,e,n]),s=(0,Ce.useCallback)(l=>a.saveGlobal(e,l),[a,e]);if(r.kind!=="ready")return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsx)("div",{className:"sp-ui-header-text",children:(0,b.jsx)("h1",{className:"sp-ui-title",children:"Global"})})}),(0,b.jsx)(Se,{state:r})]});let{g:i,row:o}=r.value;return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)("h1",{className:"sp-ui-title",children:i.label}),i.ui?.description?(0,b.jsx)("p",{className:"sp-ui-subtitle",children:i.ui.description}):null]})}),(0,b.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,b.jsx)(Ie,{fields:i.fields,initial:o,editing:!0,disabled:!Z(i.access.update,a.role),submit:s,onChangeState:t},e)})]})}var Lt=V(Et(),1);function ye(){let e=w(window.spAdmin);return{native:Object.fromEntries(Object.entries(ge(e.native)).map(([n,a])=>{let r=w(a),s=g(r.path),i=g(r.postType);if(!s||!i)throw new Error("Missing native collection transport.");return[n,{path:s,postType:i,terms:Object.fromEntries(Object.entries(ge(r.terms??{})).map(([o,l])=>{let f=g(l);if(!f)throw new Error("Missing native taxonomy field.");return[o,f]}))}]})),api:(g(e.api)??"/wp-json/spacepress/v1").replace(/\/+$/,""),readable:Xe(e.readable),role:g(e.role)??"subscriber"}}var Dt,Ve=null;function ne(){if(Ve&&Dt===window.spAdmin)return Ve;let e=ye();return Dt=window.spAdmin,Ve=new dt({transport:Ht(Lt.default,{apiBaseUrl:e.api}),role:e.role,native:e.native,readable:e.readable}),Ve}function jt(e){return ye().native[e]}function Ke(e){return{url:ye().api+e}}function Ha(e,t=""){let n=jt(e);return n?{path:n.path+t}:Ke(`/${encodeURIComponent(e)}${t}`)}function ln(e){let t=w(e);return"data"in t?t.data:t}function Ja(){Ve?.clearSchemaCache(),Ve=null,Dt=void 0}async function qa(e){return ne().schema({force:e?.force??!0})}async function ct(e,t){return ne().collectionSpec(e,{force:t?.force??!0})}function nt(e){return le(e)}function Me(e,t){return be(e,t)}function Ga(e){return ne().collectionForPostType(e)}function Wa(e,t){return ne().fromNative(e,t)}function Za(e,t){return ne().toNative(e,t)}async function Ya(e,t){return ne().read(e,t)}function Xa(e,t,n){return ne().usesNativeEditor(e,t,n)}async function Qa(e,t,n){return ne().save(e,t,n)}async function er(e){try{return await(0,Lt.default)({...e,parse:!1})}catch(t){throw t instanceof Response?await t.json():t}}async function tr(e,t){return ne().remove(e,t)}async function nr(e,t){return ne().list(e,t)}function ar(e,t){let n=Object.entries(ye().native).find(([,a])=>a.postType===e)?.[0];return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var pt=V(de(),1);function ir(e){return et(e?{...e,role:e.role??ye().role}:void 0)}function lr({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:f}){let u=ne(),d=f??ye().role;return(0,pt.jsx)(ke,{client:u,children:(0,pt.jsx)("div",{className:"sp-ui-root",children:(0,pt.jsx)(ze,{fields:e,values:t,onChange:n,editing:a,disabled:r,omit:s,objects:i,jsonDrafts:o,path:l,role:d})})})}var Y=V(De(),1);import{useNavigate as at,useParams as ft,useSearch as Kn}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='d705d6c77a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d705d6c77a"),e.appendChild(document.createTextNode(`.sp-ui-root {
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
`)),document.head.appendChild(e)}import{useEntityValidity as Hn,useRouter as Jn}from"@spacepress-admin/admin-toolkit";import{useView as qn}from"@spacepress-admin/views";if(!document.head.querySelector("style[data-wp-hash='0ecf765947']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","0ecf765947"),e.appendChild(document.createTextNode(`.spacepress-schema-back {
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
`)),document.head.appendChild(e)}var F=V(de(),1);function He({state:e}){let t=e.kind==="error"?{kind:"error",message:e.message,error:e.error}:e;return(0,F.jsx)("div",{className:"sp-ui-root",children:(0,F.jsx)(Se,{state:t})})}function rt(){let e=Jn();return(0,Y.useCallback)((t,n)=>{try{let a=e?.buildLocation?.(n?{to:t,search:n}:{to:t})?.href??t;return e?.history?.createHref?.(a)??a}catch{return t}},[e])}function mt(e){let{documentChanges:t,setDocumentChanges:n}=Hn(),[a,r]=(0,Y.useState)(null),[s,i]=(0,Y.useState)(""),o=(0,Y.useRef)(e);o.current=e;let l=(0,Y.useRef)(null),f=(0,Y.useCallback)(d=>{n(d)},[n]);(0,Y.useLayoutEffect)(()=>()=>{n(null)},[n]),(0,Y.useEffect)(()=>{!a||!o.current||!t||t.dirty||t.saving||!t.valid||l.current!==a&&(l.current=a,r(null),i(""),Promise.resolve().then(()=>o.current?.(a)).catch(d=>{i(le(d))}))},[a,t]);let u=(0,Y.useCallback)(d=>{o.current&&r(d)},[]);return{onChangeState:f,handleSaved:u,savedError:s}}function yr(){let e=at(),t=rt(),n=ne();return(0,F.jsx)(ke,{client:n,children:(0,F.jsx)(tn,{refreshSchema:!0,onSelectCollection:a=>{e({to:`/collections/${a}`})},getCollectionHref:a=>t(`/collections/${a}`)})})}function vr(){let{collection:e}=ft({from:"/collections/$collection"}),t=Me(()=>ct(e),[e]);return t.kind!=="ready"?(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"Loading\u2026"})})}),(0,F.jsx)(He,{state:t})]}):(0,F.jsx)(Gn,{c:t.value},e)}function Gn({c:e}){let t=e.name,n=w(Kn({from:"/collections/$collection"})),a=at(),r=rt(),s=ne(),i=g(n.status),o=Math.max(1,Number(n.page)||1),l=g(n.search)??"",f=(0,Y.useMemo)(()=>{let m=e.title&&e.title in e.columns?e.title:e.primaryKey,k=Qe(e,m);return jt(e.name)&&!e.ui?.defaultColumns?.length&&k.length<4&&k.push("_modified"),{type:"table",titleField:m,fields:k,perPage:20,sort:{field:e.primaryKey,direction:"desc"}}},[e]),{view:u,updateView:d,isModified:v,resetToDefault:C}=qn({kind:"spCollection",name:t,slug:"all",defaultView:f,queryParams:{page:o,search:l}}),R={page:o,perPage:Math.min(100,Math.max(1,u.perPage??20)),search:l,status:i,orderBy:u.sort?.field??e.primaryKey,direction:u.sort?.direction==="asc"?"asc":"desc"},x=(0,Y.useCallback)(m=>{let k=Math.max(1,m.page??1),P=m.search||void 0,S=m.status&&m.status!=="all"?m.status:void 0;(k!==o||(P??"")!==l||S!==i)&&a({to:`/collections/${t}`,search:{page:k,search:P,status:S}});let $=m.perPage??u.perPage??20,M=m.orderBy?{field:m.orderBy,direction:m.direction==="asc"?"asc":"desc"}:u.sort;($!==u.perPage||M?.field!==u.sort?.field||M?.direction!==u.sort?.direction)&&d({...u,perPage:$,sort:M})},[t,a,o,u,l,i,d]);return(0,F.jsx)(ke,{client:s,children:(0,F.jsx)(en,{collection:e,query:R,onQueryChange:x,onCreate:()=>{a({to:`/collections/${t}/-/new`})},onEdit:m=>{a({to:`/collections/${t}/${encodeURIComponent(String(m[e.primaryKey]))}`})},getRowHref:m=>r(`/collections/${t}/${encodeURIComponent(String(m[e.primaryKey]))}`),visibleColumns:u.fields,onVisibleColumnsChange:m=>{d({...u,fields:m})},isViewModified:v,onResetView:()=>{C(),a({to:`/collections/${t}`,search:{page:1,search:R.search||void 0}})}})})}function xr({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o}){let l=ne(),{onChangeState:f,handleSaved:u,savedError:d}=mt(o);return(0,F.jsx)(ke,{client:l,children:(0,F.jsxs)("div",{className:"sp-ui-root",children:[d?(0,F.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,F.jsx)("span",{children:d})}):null,(0,F.jsx)(Ie,{fields:e,initial:t,editing:n,omit:a,disabled:r,submit:s,label:i,onSaved:o?u:void 0,onChangeState:f})]})})}function wr(){let{collection:e}=ft({from:"/collections/$collection/-/new"}),t=Me(()=>ct(e),[e]),n=at(),a=rt(),r=ne(),[s,i]=(0,Y.useState)(null),[o,l]=(0,Y.useState)("");(0,Y.useEffect)(()=>{i(null),l("")},[e]);let f=(0,Y.useCallback)(async m=>{l("");try{await n({to:`/collections/${e}/${encodeURIComponent(m)}`})}catch(k){l(le(k))}},[e,n]),u=(0,Y.useCallback)(async m=>{if(t.kind!=="ready")return;let k=String(m[t.value.primaryKey]);i(k),await f(k)},[f,t]),{onChangeState:d,handleSaved:v,savedError:C}=mt(u);if(t.kind!=="ready")return(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"New record"})})}),(0,F.jsx)(He,{state:t})]});let R=s!==null?`/collections/${e}/${encodeURIComponent(s)}`:null,x=o||C;return(0,F.jsxs)(ke,{client:r,children:[x?(0,F.jsx)("div",{className:"sp-ui-root",style:{padding:"16px 24px 0"},children:(0,F.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,F.jsx)("span",{children:s!==null?`Record created, but navigation failed: ${x}`:x}),s!==null&&R?(0,F.jsx)("a",{href:a(R),className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:m=>{!m.metaKey&&!m.ctrlKey&&!m.shiftKey&&!m.altKey&&m.button===0&&(m.preventDefault(),f(s))},children:"Open created record"}):null]})}):null,(0,F.jsx)(nn,{collection:t.value,backHref:a(`/collections/${e}`),onBack:()=>{n({to:`/collections/${e}`})},onCreated:v,onChangeState:d})]})}function kr(){let{collection:e,slug:t}=ft({from:"/collections/$collection/$slug"}),n=Me(()=>ct(e),[e,t]),a=at(),r=rt(),s=ne(),{onChangeState:i}=mt();return n.kind!=="ready"?(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"Edit record"})})}),(0,F.jsx)(He,{state:n})]}):(0,F.jsx)(ke,{client:s,children:(0,F.jsx)(an,{collection:n.value,id:t,backHref:r(`/collections/${e}`),onBack:()=>{a({to:`/collections/${e}`})},onNativeEditorRequired:()=>null,onChangeState:i})})}function Nr(){let e=at(),t=rt(),n=ne();return(0,F.jsx)(ke,{client:n,children:(0,F.jsx)(rn,{refreshSchema:!0,onSelectGlobal:a=>{e({to:`/globals/${a}`})},getGlobalHref:a=>t(`/globals/${a}`)})})}function Cr(){let{name:e}=ft({from:"/globals/$name"}),t=ne(),{onChangeState:n}=mt();return(0,F.jsx)(ke,{client:t,children:(0,F.jsx)(sn,{name:e,refreshSchema:!0,onChangeState:n})})}var U=V(De(),1),Pe=V(Et(),1),vt=V(un(),1);var gt=V(ht(),1),At=V(de(),1),Ot=(0,At.jsx)(gt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,At.jsx)(gt.Path,{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z"})});var bt=V(ht(),1),Ft=V(de(),1),Tt=(0,Ft.jsx)(bt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Ft.jsx)(bt.Path,{d:"m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z"})});var yt=V(ht(),1),Mt=V(de(),1),Bt=(0,Mt.jsx)(yt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Mt.jsx)(yt.Path,{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z"})});var X=V(fn(),1);import{useParams as Wn,useNavigate as mn,useSearch as Zn}from"@wordpress/route";import{Page as hn,RouterLink as st,createConfirmModal as Yn,useDocumentChanges as Xn}from"@spacepress-admin/admin-toolkit";import{DataViews as Qn,useView as ea}from"@spacepress-admin/views";import{uploadAttachment as ta}from"@spacepress-admin/attachment-importer";var E=V(de(),1);function na(e){if(g(e.media_type)!=="image")return;let t=e.media_details&&typeof e.media_details=="object"?w(e.media_details):void 0,n=t?.sizes&&typeof t.sizes=="object"?w(t.sizes):void 0;for(let a of["medium","thumbnail","medium_large","full"]){let r=n?.[a];if(r&&typeof r=="object"){let s=g(w(r).source_url);if(s)return s}}return g(e.source_url)}function Ut(e){let t=e.title&&typeof e.title=="object"?w(e.title):{},n=g(t.rendered)??g(t.raw);return n?(0,vt.decodeEntities)(n):`#${String(e.id)}`}function aa(e){if(typeof e!="string"||!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(t)}function Kr(){let e=w(Zn({from:"/media"})),t=mn(),n=Math.max(1,Number(e.page)||1),a=g(e.search)??"",r=(0,U.useMemo)(()=>({type:"grid",mediaField:"thumbnail",titleField:"title",fields:["mime_type","date"],perPage:24,sort:{field:"date",direction:"desc"}}),[]),s=(0,U.useMemo)(()=>({grid:{},table:{}}),[]),i=(0,U.useCallback)(y=>{t({to:"/media",search:{page:y.page,search:y.search||void 0}})},[t]),{view:o,updateView:l,isModified:f,resetToDefault:u}=ea({kind:"spMedia",name:"attachment",slug:"all",defaultView:r,defaultLayouts:s,queryParams:{page:n,search:a},onChangeQueryParams:i}),d=o.perPage??24,[v,C]=(0,U.useState)(0),[R,x]=(0,U.useState)(!1),[m,k]=(0,U.useState)(""),P=Z("author",ye().role),S=Z("editor",ye().role),$=(0,U.useCallback)(y=>{y.length&&(x(!0),k(""),Promise.allSettled(y.map(ta)).then(A=>{k(A.flatMap(O=>O.status==="rejected"?[nt(O.reason)]:[]).join(" ")),C(O=>O+1)}).finally(()=>x(!1)))},[]),M=Me(async()=>{let y=await(0,Pe.default)({path:`/wp/v2/media?context=view&per_page=${d}&page=${n}&search=${encodeURIComponent(a)}`,parse:!1}),A=await y.json();if(!Array.isArray(A))throw new Error("Expected media results.");return{rows:A.map(O=>w(O)),total:Number(y.headers.get("X-WP-Total"))}},[n,d,a,v]),_=(0,U.useMemo)(()=>Yn({modalHeader:y=>y.length===1?"Delete media file":`Delete ${y.length} media files`,intent:"delete-permanently",message:y=>y.length===1?`Delete "${Ut(y[0])}" permanently? References to it will be cleared.`:`Delete ${y.length} files permanently? References to them will be cleared.`,onSubmit:async(y,A)=>{A(!0),k("");try{await Promise.all(y.map(O=>(0,Pe.default)({...Ke(`/media/${encodeURIComponent(String(O.id))}`),method:"DELETE"}))),C(O=>O+1)}catch(O){k(nt(O))}}}),[]),N=(0,U.useMemo)(()=>{let y=[{id:"edit-details",label:"Edit details",isPrimary:!0,icon:Tt,supportsBulk:!1,callback:A=>{let O=A[0];O&&t({to:`/media/${encodeURIComponent(String(O.id))}`})}},{id:"edit-image",label:"Edit image",isPrimary:!1,icon:Ot,supportsBulk:!1,isEligible:A=>S&&g(A.media_type)==="image",callback:A=>{let O=A[0];O&&t({to:`/types/attachment/edit/${encodeURIComponent(String(O.id))}`})}}];return S&&y.push({id:"delete-media",label:"Delete",isPrimary:!1,icon:Bt,supportsBulk:!0,..._}),y},[S,t,_]),j=(0,U.useMemo)(()=>[{id:"thumbnail",label:"Preview",enableSorting:!1,filterBy:!1,render:({item:y})=>{let A=na(y),O=Ut(y);if(A)return(0,E.jsx)(st,{className:"spacepress-schema-media-thumb",to:`/media/${String(y.id)}`,children:(0,E.jsx)("img",{src:A,alt:g(y.alt_text)||O,loading:"lazy"})});let B=g(y.mime_type)??"file",J=B.includes("/")?B.split("/")[1].toUpperCase():B.toUpperCase();return(0,E.jsx)(st,{className:"spacepress-schema-media-thumb is-file",to:`/media/${String(y.id)}`,children:(0,E.jsx)("span",{children:J})})}},{id:"title",label:"Title",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)(st,{className:"spacepress-schema-title-link",to:`/media/${String(y.id)}`,children:Ut(y)})},{id:"mime_type",label:"Type",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)("span",{className:"spacepress-schema-badge is-neutral",children:g(y.mime_type)??"\u2014"})},{id:"date",label:"Uploaded",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)("span",{className:"spacepress-schema-cell-muted",children:aa(y.date_gmt??y.date)})},{id:"alt_text",label:"Alt text",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)("span",{className:"spacepress-schema-cell-truncate",children:g(y.alt_text)||"\u2014"})}],[]);return(0,E.jsx)(hn,{title:"Media",hasPadding:!1,actions:P&&(0,E.jsx)(X.FormFileUpload,{accept:"image/*,video/*,audio/*,application/pdf",multiple:!0,onChange:y=>{$(Array.from(y.target.files??[]))},render:({openFileDialog:y})=>(0,E.jsx)(X.Button,{variant:"primary",disabled:R,isBusy:R,onClick:y,children:"Add Media File"})}),children:(0,E.jsxs)("div",{className:"spacepress-schema-media-surface",children:[P&&(0,E.jsx)(X.DropZone,{label:"Drop files to upload",onFilesDrop:y=>$(y)}),m&&(0,E.jsx)(X.Notice,{status:"error",isDismissible:!0,onRemove:()=>k(""),children:m}),M.kind!=="ready"?(0,E.jsx)(He,{state:M}):(0,E.jsx)(Qn,{showLayoutSwitcher:!0,data:M.value.rows,fields:j,view:o,actions:N,onChangeView:y=>l({...y,page:y.search!==a||y.perPage!==d?1:y.page}),onReset:f?()=>{u(),i({page:1,search:a})}:!1,getItemId:y=>String(y.id),defaultLayouts:s,paginationInfo:{totalItems:M.value.total,totalPages:Math.max(1,Math.ceil(M.value.total/d))}})]})})}function ra(e){return e&&typeof e=="object"&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"?{x:e.x,y:e.y}:{x:.5,y:.5}}function Hr(){let{id:e}=Wn({from:"/media/$id"}),t=Me(async()=>{let[n,a]=await Promise.all([(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=edit`}).catch(()=>(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=view`})),(0,Pe.default)(Ke(`/media/${encodeURIComponent(e)}`))]);return{core:w(n),sp:w(ln(a))}},[e]);return(0,E.jsx)(hn,{title:"Media details",breadcrumbs:(0,E.jsx)(st,{className:"spacepress-schema-back",to:"/media",children:"Back to Media"}),contentWidth:"constrained",children:t.kind!=="ready"?(0,E.jsx)(He,{state:t}):(0,E.jsx)(sa,{id:e,core:t.value.core,sp:t.value.sp},e)})}function sa({id:e,core:t,sp:n}){let[a,r]=(0,U.useState)(g(n.alt)??""),[s,i]=(0,U.useState)(ra(n.focal)),[o,l]=(0,U.useState)(g(w(t.title).raw)??(0,vt.decodeEntities)(g(w(t.title).rendered)??"")),[f,u]=(0,U.useState)(g(w(t.caption).raw)??(0,vt.decodeEntities)(g(w(t.caption).rendered)??"")),[d,v]=(0,U.useState)(!1),[C,R]=(0,U.useState)(""),[x,m]=(0,U.useState)(""),[k,P]=(0,U.useState)(!1),S=mn(),$="raw"in w(t.title),M=Z("editor",ye().role),[_,N]=(0,U.useState)({alt:a,point:s}),[j,y]=(0,U.useState)({title:o,caption:f}),[A,O]=(0,U.useState)(!1),B=(0,U.useRef)(!1),J=(0,U.useRef)(!1),Q=M&&(a!==_.alt||s.x!==_.point.x||s.y!==_.point.y),ee=$&&(o!==j.title||f!==j.caption),D=(0,U.useCallback)(async(H,$e)=>{if(B.current)throw new Error("A save is already in progress.");B.current=!0,v(!0),R(""),m("");try{await H(),m($e)}catch(me){throw R(nt(me)),me}finally{B.current=!1,v(!1)}},[]),ae=(0,U.useCallback)(async()=>{if(!M)throw new Error("Media cannot be edited.");let H={alt:a,point:s};await(0,Pe.default)({...Ke(`/media/${encodeURIComponent(e)}`),method:"PATCH",data:{alt:H.alt,focal:H.point}}),N(H)},[M,e,a,s]),oe=(0,U.useCallback)(async()=>{if(!$)throw new Error("Caption and title cannot be edited.");let H={title:o,caption:f};await(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}`,method:"POST",data:H}),y(H)},[$,e,o,f]),se=(0,U.useCallback)(()=>D(async()=>{Q&&await ae(),ee&&await oe()},"Media saved."),[D,Q,ee,ae,oe]),te=Xn({dirty:!A&&(Q||ee),valid:!0,saving:d,save:se});return(0,U.useEffect)(()=>{!A||!te||te.dirty||te.saving||J.current||(J.current=!0,S({to:"/media"}).catch(H=>R(nt(H))))},[A,te,S]),(0,E.jsxs)("div",{className:"spacepress-schema-form",children:[C&&(0,E.jsx)(X.Notice,{status:"error",isDismissible:!1,children:C}),x&&(0,E.jsx)(X.Notice,{status:"success",isDismissible:!1,children:x}),g(t.media_type)==="image"&&(0,E.jsx)("img",{className:"spacepress-schema-media-preview",src:g(t.source_url),alt:a}),$&&g(t.media_type)==="image"&&(0,E.jsx)(st,{to:`/types/attachment/edit/${encodeURIComponent(e)}`,children:"Edit image"}),(0,E.jsxs)("form",{onSubmit:H=>{H.preventDefault(),D(ae,"Media saved.").catch(()=>{})},children:[(0,E.jsx)(X.TextControl,{label:"Alt text",value:a,onChange:r,disabled:!M||d||A}),M&&g(t.media_type)==="image"&&(0,E.jsx)(X.FocalPointPicker,{label:"Focal point",url:g(t.source_url)??"",value:s,onChange:i}),(0,E.jsx)(X.Button,{type:"submit",variant:"primary",disabled:!M||d||A,children:"Save media"})]}),(0,E.jsxs)("form",{className:"spacepress-schema-caption-form",onSubmit:H=>{H.preventDefault(),D(oe,"Caption and title saved.").catch(()=>{})},children:[(0,E.jsx)("h2",{children:"Caption and title"}),(0,E.jsx)("p",{children:"These fields use WordPress permissions."}),(0,E.jsx)(X.TextControl,{label:"Title",value:o,onChange:l,disabled:!$||d||A}),(0,E.jsx)(X.TextareaControl,{label:"Caption",value:f,onChange:u,disabled:!$||d||A}),(0,E.jsx)(X.Button,{type:"submit",variant:"secondary",disabled:!$||d||A,children:"Save caption and title"})]}),M&&(0,E.jsx)("div",{className:"spacepress-schema-caption-form",children:k?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("p",{children:"Delete this file permanently? References to it will be cleared."}),(0,E.jsx)(X.Button,{variant:"primary",isDestructive:!0,disabled:d,onClick:()=>{D(async()=>{await(0,Pe.default)({...Ke(`/media/${encodeURIComponent(e)}`),method:"DELETE"}),O(!0)},"Deleted.").catch(()=>{})},children:"Confirm delete"}),(0,E.jsx)(X.Button,{variant:"tertiary",onClick:()=>P(!1),children:"Cancel"})]}):(0,E.jsx)(X.Button,{variant:"tertiary",isDestructive:!0,onClick:()=>P(!0),children:"Delete media"})})]})}export{vr as CollectionList,xr as DocumentForm,Oe as EditingObjects,lr as Fields,Cr as GlobalDocument,Nr as Globals,He as Loading,Hr as MediaDocument,Kr as MediaLibrary,wr as NewDocument,yr as Overview,kr as PlainDocument,Z as allowed,Ke as api,ye as bootstrap,Ga as collectionForPostType,ct as collectionSpec,We as columns,lt as decodeHtmlEntities,Qe as defaultListColumns,Te as defaults,ar as entityEditorPath,Wa as fromNative,ne as getAdminClient,pe as isRow,we as label,nr as list,ge as map,nt as message,jt as native,Xa as nativeEditor,w as object,it as parseDescribedSchema,Rt as parseSchema,Ya as read,tr as remove,Ja as resetSchemaCache,er as response,Qa as save,qa as schema,Fe as singularLabel,Xe as strings,St as stripHtml,Ha as target,g as text,Za as toNative,ln as unwrap,ir as useFieldDrafts,Me as useLoad,Ze as visible};
