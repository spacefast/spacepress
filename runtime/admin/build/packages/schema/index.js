import '__i18n__';
var An=Object.create;var Yt=Object.defineProperty;var Dn=Object.getOwnPropertyDescriptor;var Ln=Object.getOwnPropertyNames;var jn=Object.getPrototypeOf,On=Object.prototype.hasOwnProperty;var Ue=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Fn=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Ln(t))!On.call(e,r)&&r!==n&&Yt(e,r,{get:()=>t[r],enumerable:!(a=Dn(t,r))||a.enumerable});return e};var V=(e,t,n)=>(n=e!=null?An(jn(e)):{},Fn(t||!e||!e.__esModule?Yt(n,"default",{value:e,enumerable:!0}):n,e));var de=Ue((ya,Qt)=>{"use strict";Qt.exports=window.ReactJSXRuntime});var Ae=Ue((va,en)=>{"use strict";en.exports=window.React});var Dt=Ue((Za,mn)=>{"use strict";mn.exports=window.wp.apiFetch});var bn=Ue((Or,gn)=>{"use strict";gn.exports=window.wp.htmlEntities});var bt=Ue((Fr,yn)=>{"use strict";yn.exports=window.wp.primitives});var xn=Ue((Vr,vn)=>{"use strict";vn.exports=window.wp.components});var Oe=class{created=new WeakSet;keys=new WeakMap;next=0;isNew(t){return this.created.has(t)}mark(t){this.created.add(t)}key(t){let n=this.keys.get(t);return n===void 0&&(n=this.next++,this.keys.set(t,n)),n}replace(t,n){this.isNew(t)&&this.mark(n),this.keys.set(n,this.key(t))}};function pe(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function w(e){if(!pe(e))throw new Error("Expected an object from the API.");return e}function ge(e){return Array.isArray(e)&&e.length===0?{}:w(e)}function g(e){return typeof e=="string"?e:void 0}function Xe(e){if(typeof e!="string")return;let t=e.trim();if(!(!t||/[\u0000-\u001f\u007f]/.test(t))){if(t.startsWith("/"))return t.startsWith("//")||t.startsWith("/\\")?void 0:t;try{let n=new URL(t);if(n.protocol==="http:"||n.protocol==="https:")return t}catch{return}}}function Qe(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function Rt(e){return typeof e=="string"||typeof e=="boolean"?e:void 0}function Tn(e){if(e==null)return;let t=w(e),n=g(t.collection),a=g(t.column);if(!n||!a)throw new Error("Missing referenced collection or column.");return{collection:n,column:a}}function Ze(e){return Object.fromEntries(Object.entries(ge(e)).map(([t,n])=>{let a=w(n),r=a.access?w(a.access):{},s=a.default?w(a.default):{},i=pe(a.ui)?a.ui:{};return[t,{type:g(a.type)??"text",label:g(a.label)??g(i.label)??we(t),help:g(a.help)??g(i.help)??g(a.description)??"",required:a.notNull===!0&&a.default===void 0&&a.autoIncrement!==!0,generated:a.autoIncrement===!0||a.onUpdate!==void 0||s.now===!0||s.fn!==void 0,multiple:a.multiple===!0,multiline:a.multiline===!0,options:Qe(a.enum),fields:a.fields?Ze(a.fields):{},layouts:a.layouts?Object.fromEntries(Object.entries(w(a.layouts)).map(([o,l])=>[o,Ze(l)])):{},bucket:g(a.bucket),reference:Tn(a.references),showIf:a.showIf?w(a.showIf):void 0,read:Rt(r.read),create:Rt(r.create),write:Rt(r.update),initial:s.value,...a.commerceMeta===!0?{commerceMeta:!0}:{}}]}))}function Mn(e){if(!pe(e))return;let t={},n=g(e.icon);n&&(t.icon=n);let a=g(e.singularLabel);a&&(t.singularLabel=a);let r=g(e.description);r&&(t.description=r);let s=g(e.group);s&&(t.group=s);let i=Qe(e.defaultColumns);return i.length&&(t.defaultColumns=i),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Bn(e){if(!pe(e))return;let t={},n=g(e.icon);n&&(t.icon=n);let a=g(e.description);a&&(t.description=a);let r=g(e.group);return r&&(t.group=r),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Pt(e){let t=w(e);return{collections:Object.fromEntries(Object.entries(ge(t.collections)).map(([n,a])=>{let r=w(a);return[n,{name:n,label:g(r.label)??we(n),columns:Ze(r.columns),primaryKey:g(r.primaryKey)??"id",title:g(r.title),content:g(r.content),slug:g(r.slug),excerpt:g(r.excerpt),storage:g(r.storage)??g(r.kind),kindType:g(r.type),commerce:g(r.commerce),route:g(r.route),ui:Mn(r.ui),access:ge(r.access)}]})),globals:Object.fromEntries(Object.entries(ge(t.globals)).map(([n,a])=>{let r=w(a);return[n,{label:g(r.label)??we(n),fields:Ze(r.fields),ui:Bn(r.ui),access:ge(r.access)}]}))}}var Un=new Set(["post","users","table","taxonomy"]);function dt(e){let t=w(e),n="data"in t?w(t.data):t;if("collections"in n&&!("kinds"in n))return Pt(n);let a=ge(n.kinds),r=Object.fromEntries(Object.entries(a).filter(([,s])=>{let i=w(s);return Un.has(String(i.type))&&i.columns!==void 0}));return Pt({...n,collections:r})}function we(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Fe(e){if(e.ui?.singularLabel)return e.ui.singularLabel;let t=e.label.trim();if(!t)return"Record";let n=t.split(/\s+/),a=n[n.length-1]??"",r=a;return/[^aeiou]ies$/i.test(a)&&a.length>3?r=a.slice(0,-3)+(a.endsWith("IES")?"Y":"y"):/(ses|xes|zes|ches|shes)$/i.test(a)&&a.length>4?r=a.slice(0,-2):/s$/i.test(a)&&!/(ss|us|is)$/i.test(a)&&a.length>2&&(r=a.slice(0,-1)),n[n.length-1]=r,n.join(" ")}var In=new Set(["richText","blocks","repeater","group","json","mediaList","media"]);function et(e,t){if(e.ui?.defaultColumns?.length)return e.ui.defaultColumns.filter(r=>r!==t&&r in e.columns);let n=Object.entries(e.columns).filter(([r,s])=>!(r===t||r===e.primaryKey||r===e.content||r===e.excerpt||In.has(s.type)||s.multiline)),a=(r,s)=>r==="status"?0:r===e.slug||r==="slug"?1:s.options.length>0||s.type==="enum"?2:s.type==="boolean"?3:s.type==="date"||s.type==="timestamp"||s.type==="datetime"?4:s.reference?5:s.type==="integer"||s.type==="number"||s.type==="email"||s.type==="url"?6:7;return[...n].sort(([r,s],[i,o])=>a(r,s)-a(i,o)).slice(0,4).map(([r])=>r)}function $t(e){return e.replace(/<!--[\s\S]*?-->/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}var _n={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026"};function ut(e){return e.includes("&")?e.replace(/&(?:#x([0-9a-f]+)|#([0-9]+)|([a-z]+));/gi,(t,n,a,r)=>{if(n){let s=Number.parseInt(n,16);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}if(a){let s=Number.parseInt(a,10);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}return r?_n[r.toLowerCase()]??t:t}):e}var St=["guest","subscriber","author","editor","admin"];function Y(e,t){return e===!1?!1:typeof e!="string"||!St.includes(e)||St.indexOf(t)>=St.indexOf(e)}function Te(e,t=()=>!0){return Object.fromEntries(Object.entries(e).filter(([,n])=>!n.generated&&n.initial!==void 0&&t(n)).map(([n,a])=>[n,a.initial]))}function Ye(e,t){return e?Object.entries(e).every(([n,a])=>{if((n==="OR"||n==="AND")&&Array.isArray(a))return n==="OR"?a.some(s=>Ye(w(s),t)):a.every(s=>Ye(w(s),t));let r=t[n];return a&&typeof a=="object"&&!Array.isArray(a)?Object.entries(a).every(([s,i])=>{switch(s){case"eq":return r===i;case"ne":return r!==i;case"in":return Array.isArray(i)&&i.includes(r);case"notIn":return Array.isArray(i)&&!i.includes(r);case"isNull":return r==null===i;case"isNotNull":return r!=null===i;case"gt":return typeof r=="number"&&typeof i=="number"&&r>i;case"gte":return typeof r=="number"&&typeof i=="number"&&r>=i;case"lt":return typeof r=="number"&&typeof i=="number"&&r<i;case"lte":return typeof r=="number"&&typeof i=="number"&&r<=i;default:return!1}}):r===a}):!0}var Ie=class extends Error{status;code;pointer;body;constructor(t,n){if(super(le(n)),this.name="AdminApiError",this.status=t,this.body=n,pe(n)){this.code=g(n.code);let a=pe(n.data)?n.data:{};this.pointer=g(n.pointer)??g(a.pointer)}}};function le(e){if(e instanceof Error)return e.message;try{let t=w(e),n=pe(t.data)?t.data:{};return[g(t.detail)??g(t.message)??"Request failed.",g(t.pointer)??g(n.pointer)].filter(Boolean).join(" ")||"Request failed."}catch{return"Request failed."}}function Ee(e){return pe(e)&&"data"in e?e.data:e}function zn(e,t){let n=t.toLowerCase();for(let[a,r]of Object.entries(e))if(a.toLowerCase()===n)return r}var ct=class{transport;apiPrefix;currentRole;nativeMap;inferNativePostEditor;readable;schemaPromise=null;rolePromise=null;constructor(t){if(this.transport=t.transport,this.apiPrefix=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),this.currentRole=t.role??"subscriber",this.nativeMap=t.native??{},this.inferNativePostEditor=t.inferNativePostEditor??!1,this.readable=t.readable,t.initialSchema!==void 0)try{this.schemaPromise=Promise.resolve(dt(t.initialSchema))}catch{this.schemaPromise=null}}get role(){return this.currentRole}setRole(t){this.currentRole=t}nativeConfig(t){return this.nativeMap[t]}collectionForPostType(t){return Object.entries(this.nativeMap).find(([,n])=>n.postType===t)?.[0]??t}clearSchemaCache(){this.schemaPromise=null}resetSchemaCache(){this.clearSchemaCache()}async resolveRole(){return this.rolePromise?this.rolePromise:(this.rolePromise=this.requestJson({path:`${this.apiPrefix}/me`}).then(t=>{let n=w(Ee(t)),a=g(n.role);return a&&(this.currentRole=a),this.currentRole}).catch(()=>this.currentRole),this.rolePromise)}async requestRaw(t){let n=await this.transport.request(t);if(n.status<200||n.status>=300)throw new Ie(n.status,n.body);return n}async requestJson(t){return(await this.requestRaw(t)).body}schema(t){if(!t?.force&&this.schemaPromise)return this.schemaPromise;let n=this.requestJson({path:this.apiPrefix}).then(a=>dt(a)).catch(a=>{throw this.schemaPromise===n&&(this.schemaPromise=null),a});return this.schemaPromise=n,n}async collectionSpec(t,n){let a=(await this.schema(n)).collections[t];if(!a)throw new Error("Collection not found.");return a}targetPath(t,n=""){let a=this.nativeConfig(t);return a?`${a.path}${n}`:`${this.apiPrefix}/${encodeURIComponent(t)}${n}`}fromNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r=w(n),s=Object.fromEntries(Object.entries(ge(r.meta??{})).filter(([o])=>o in t.columns&&!(o in a)&&o!==t.primaryKey&&![t.title,t.content,t.slug,t.excerpt,"status","publishedAt"].includes(o)));for(let[o,l]of Object.entries(a))o in t.columns&&l in r&&(s[o]=r[l]);let i=(o,l,f=!1)=>{if(!l||!(o in r))return;let u=r[o];if(u&&typeof u=="object"){let d=w(u);d.raw!==void 0?s[l]=d.raw:typeof d.rendered=="string"?s[l]=f?ut(d.rendered):d.rendered:s[l]=d.rendered}else s[l]=u};return i("id",t.primaryKey),i("title",t.title,!0),i("content",t.content,!1),i("slug",t.slug,!0),i("excerpt",t.excerpt,!0),i("status","status"),i("date_gmt","publishedAt"),typeof r.modified_gmt=="string"&&r.modified_gmt&&(s._modified=r.modified_gmt),typeof r.link=="string"&&r.link&&(s._link=r.link),s.status==="publish"&&(s.status="published"),s.status==="future"&&(s.status="scheduled"),s}toNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r={},s={};for(let[i,o]of Object.entries(n))i!==t.primaryKey&&(i in a?r[a[i]]=o:i===t.title?r.title=o:i===t.content?r.content=o:i===t.slug?r.slug=o:i===t.excerpt?r.excerpt=o:i==="status"?r.status=o==="published"?"publish":o==="scheduled"?"future":o:i==="publishedAt"?r.date_gmt=o:s[i]=o);return Object.keys(s).length&&(r.meta=s),r}usesNativeEditor(t,n,a){let r=this.currentRole,s=o=>(o===void 0||o===!0||o==="anyone"||typeof o=="string"&&["guest","subscriber","author","editor","admin"].includes(o))&&Y(o,r);return!!((!!this.nativeConfig(t.name)||this.inferNativePostEditor&&t.kindType==="post"&&typeof t.route=="string"&&t.route.startsWith("/wp/v2/")&&s(t.access.update))&&t.content&&a&&[t.content,t.title,t.slug,"status","publishedAt"].every(o=>!o||!t.columns[o]||o in n&&s(t.columns[o].write)))}async list(t,n){let a=new URLSearchParams,r=!!this.nativeConfig(t.name);if(r){a.set("context","view");let v=t.columns.status?.options??[],N=R=>R==="published"?"publish":R==="scheduled"?"future":R;n.status&&n.status!=="all"?a.set("status",N(n.status)):v.length&&Y(t.access.update,this.currentRole)&&["author","editor","admin"].includes(this.currentRole)&&a.set("status",v.map(N).join(",")),a.set("per_page",String(n.perPage)),a.set("page",String(n.page)),n.search&&a.set("search",n.search),n.orderBy&&a.set("orderby",n.orderBy===t.title?"title":n.orderBy==="_modified"?"modified":"id"),a.set("order",n.direction??"desc")}else{a.set("limit",String(n.perPage+1)),a.set("offset",String((n.page-1)*n.perPage));let v={};n.search&&t.title&&(v[t.title]={like:`%${n.search}%`}),n.status&&n.status!=="all"&&"status"in t.columns&&(v.status=n.status),Object.keys(v).length&&a.set("where",JSON.stringify(v)),n.orderBy&&a.set("orderBy",`${n.direction==="asc"?"":"-"}${n.orderBy}`)}let s=await this.requestRaw({path:this.targetPath(t.name,`?${a}`),...r?{needsHeaders:!0}:{}}),i=!r&&pe(s.body)?s.body:null,o=i?g(i.cursor)??g(i.nextCursor):void 0,l=r?s.body:Ee(s.body);if(!Array.isArray(l))throw new Error("Expected a list from the API.");let f=zn(s.headers,"X-WP-Total"),u=i&&typeof i.total=="number"&&Number.isFinite(i.total)?i.total:void 0,d=r?f!==void 0?Number(f):void 0:u;return{hasMore:!!o||l.length>n.perPage,rows:l.slice(0,n.perPage).map(v=>r?this.fromNative(t,v):w(v)),total:typeof d=="number"&&Number.isFinite(d)?d:void 0}}async read(t,n){let a=`/${encodeURIComponent(n)}`,r=Y(t.access.update,this.currentRole),s=this.nativeConfig(t.name);if(!s){let l=await this.requestJson({path:this.targetPath(t.name,a)});return{row:w(Ee(l)),editable:r}}let i=`${s.path}${a}`,o;try{o=await this.requestJson({path:`${i}?context=${r?"edit":"view"}`})}catch(l){let f=l instanceof Ie?l.status:void 0;if(!r||f!==401&&f!==403)throw l;o=await this.requestJson({path:`${i}?context=view`}),r=!1}return{row:this.fromNative(t,o),editable:r}}async save(t,n,a){let r=!!this.nativeConfig(t.name),s=await this.requestJson({path:this.targetPath(t.name,a?`/${encodeURIComponent(a)}`:""),method:a&&!r?"PATCH":"POST",body:r?this.toNative(t,n):n});return r?this.fromNative(t,s):w(Ee(s))}async remove(t,n){await this.requestRaw({path:this.targetPath(t.name,`/${encodeURIComponent(n)}`),method:"DELETE"})}async readGlobal(t){let n=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`});return w(Ee(n))}async saveGlobal(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`,method:"PATCH",body:n});return w(Ee(a))}async searchMedia(t){let n=await this.requestJson({path:`/wp/v2/media?per_page=30&search=${encodeURIComponent(t)}`});if(!Array.isArray(n))throw new Error("Expected media results.");return n.map(a=>{let r=w(a),s=pe(r.title)?r.title:{},i=g(s.rendered);return{value:String(r.id),label:i?ut(i):`#${String(r.id)}`}})}async getFile(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}/${encodeURIComponent(String(n))}`});return w(Ee(a))}async uploadFile(t,n){let a=new FormData;a.append("file",n);let r=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}`,method:"POST",formData:a});return w(Ee(r))}};function Xt(e,t){let n=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),a=t.apiBaseUrl.replace(/\/+$/,"");return{request:async r=>{let i={...r.path===n||r.path.startsWith(`${n}/`)||r.path.startsWith(`${n}?`)?{url:`${a}${r.path.slice(n.length)}`}:{path:r.path},method:r.method,data:r.formData?void 0:r.body,body:r.formData,signal:r.signal};r.needsHeaders&&(i.parse=!1);try{let o=await e(i);if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((u,d)=>{l[d]=u});let f=o.status===204?null:await o.json().catch(()=>null);return{status:o.status,headers:l,body:f}}return{status:200,headers:{},body:o}}catch(o){if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((u,d)=>{l[d]=u});let f=await o.json().catch(()=>({message:o.statusText||"Request failed."}));return{status:o.status,headers:l,body:f}}if(pe(o)){let l=pe(o.data)?o.data:{},f=Number(o.status??l.status);if(Number.isFinite(f)&&f>=400&&f<600)return{status:f,headers:{},body:o}}throw o}}}}var De=V(de(),1),Le=V(Ae(),1);function be(e,t){let[n,a]=(0,Le.useState)({kind:"loading"});return(0,Le.useEffect)(()=>{let r=!0;return a({kind:"loading"}),e().then(s=>{r&&a({kind:"ready",value:s})},s=>{r&&a({kind:"error",message:le(s),error:s})}),()=>{r=!1}},t),n}var tn=(0,Le.createContext)(null);function ke({client:e,children:t}){return(0,De.jsx)(tn.Provider,{value:e,children:t})}function fe(){let e=(0,Le.useContext)(tn);if(!e)throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");return e}function Se({state:e}){return e.kind==="error"?(0,De.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,De.jsx)("span",{children:e.message})}):(0,De.jsxs)("div",{role:"status",className:"sp-ui-loading",children:[(0,De.jsx)("span",{className:"sp-ui-spinner","aria-hidden":"true"}),(0,De.jsx)("span",{children:"Loading\u2026"})]})}var h=V(de(),1),T=V(Ae(),1);function je(e){return typeof e=="string"||typeof e=="number"?String(e):""}function an(e,t,n,a,r,s=[]){return Object.entries(e).filter(([i,o])=>!s.includes(i)&&!o.generated&&(n?i in t:Y(a==="create"?o.create:o.read,r))&&Ye(o.showIf,t))}function rn(e,t,n,a){let r=n.type==="blocks"?`${encodeURIComponent(g(t.layout)??Object.keys(n.layouts)[0]??"")}/`:"";return`${e}/${a.key(t)}/${r}`}function Et(e,t=new Set,n=e.editing===!1?"create":"update"){let{fields:a,values:r,objects:s,editing:i=!0,omit:o,path:l="",role:f="subscriber"}=e;for(let[u,d]of an(a,r,i,n,f,o)){let v=`${l}${u}`,N=r[u];if(d.type==="json")t.add(v);else if(d.type==="group"){let R=N!=null&&typeof N=="object"&&!Array.isArray(N)?w(N):{};Et({fields:d.fields,values:R,objects:s,editing:i&&N!=null&&!s.isNew(R),path:`${v}/`,role:f},t,n)}else if((d.type==="repeater"||d.type==="blocks")&&Array.isArray(N))for(let R of N){let x=w(R),m=g(x.layout)??Object.keys(d.layouts)[0]??"";Et({fields:d.type==="blocks"?d.layouts[m]??{}:d.fields,values:x,objects:s,editing:i&&!s.isNew(x),path:rn(v,x,d,s),role:f},t,n)}}return t}function tt(e){let[t,n]=(0,T.useState)(()=>new Map),a=e?Et(e):void 0,r=a?new Map([...t].filter(([i])=>a.has(i))):t;(0,T.useLayoutEffect)(()=>{r.size!==t.size&&n(r)},[r,t]);let s=(0,T.useCallback)((i,o)=>{n(l=>{let f=new Map(l);return o===void 0?f.delete(i):f.set(i,o),f})},[]);return{drafts:r,change:s,valid:r.size===0}}var pt=(0,T.createContext)(null);function nn({column:e,value:t,onChange:n,disabled:a}){let r=fe(),[s,i]=(0,T.useState)(""),[o,l]=(0,T.useState)(!1),[f,u]=(0,T.useState)(!1),[d,v]=(0,T.useState)(-1),N=(0,T.useId)(),R=(0,T.useId)(),x=be(async()=>{if(e.reference){let C=e.reference,L=await r.collectionSpec(C.collection);return(await r.list(L,{page:1,perPage:30,search:s})).rows.flatMap(j=>{let O=j[C.column];return typeof O!="string"&&typeof O!="number"?[]:[{value:String(O),label:L.title&&j[L.title]!=null?je(j[L.title]):`#${je(j[L.primaryKey])}`}]})}return r.searchMedia(s)},[r,e.reference?.collection,e.reference?.column,s]),m=je(t),k=x.kind==="ready"?x.value:[],P=t!=null&&!k.some(C=>C.value===m)?[{value:m,label:`#${m} (current)`},...k]:k,S=P.find(C=>C.value===m),$=f?s:t==null?"":S?.label??`#${m} (current)`,M=C=>C===""?null:e.type==="integer"||e.type==="media"||e.type==="mediaList"?Number(C):C,I=C=>{n(M(C.value)),u(!1),i(""),l(!1),v(-1)};return(0,h.jsxs)("div",{className:"sp-ui-field sp-ui-combobox-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:N,children:e.label}),(0,h.jsxs)("div",{className:"sp-ui-combobox",children:[(0,h.jsx)("input",{id:N,type:"text",role:"combobox",className:"sp-ui-input","aria-autocomplete":"list","aria-expanded":o,"aria-controls":R,"aria-activedescendant":o&&d>=0&&d<P.length?`${R}-opt-${d}`:void 0,placeholder:`Search ${e.label.toLowerCase()}\u2026`,disabled:a,value:$,onFocus:()=>{a||l(!0)},onBlur:()=>{l(!1),u(!1),i(""),v(-1)},onChange:C=>{let L=C.target.value;u(!0),i(L),l(!0),v(0),L===""&&n(null)},onKeyDown:C=>{if(C.key==="ArrowDown")C.preventDefault(),l(!0),v(L=>P.length?(L+1)%P.length:-1);else if(C.key==="ArrowUp")C.preventDefault(),l(!0),v(L=>P.length?L<=0?P.length-1:L-1:-1);else if(C.key==="Enter"&&o){if(C.preventDefault(),d>=0&&d<P.length){let L=P[d];L&&I(L)}}else C.key==="Escape"&&(l(!1),u(!1),i(""),v(-1))}}),t!=null&&!a?(0,h.jsx)("button",{type:"button",className:"sp-ui-combobox-clear","aria-label":`Clear ${e.label}`,onMouseDown:C=>C.preventDefault(),onClick:()=>{n(null),u(!1),i(""),l(!1)},children:"\xD7"}):null,o?(0,h.jsx)("ul",{id:R,role:"listbox","aria-label":e.label,className:"sp-ui-combobox-list",children:P.length===0?(0,h.jsx)("li",{className:"sp-ui-combobox-empty",children:x.kind==="loading"?"Searching\u2026":"No matching records"}):P.map((C,L)=>(0,h.jsx)("li",{id:`${R}-opt-${L}`,role:"option","aria-selected":C.value===m,className:`sp-ui-combobox-option${C.value===m?" is-selected":""}${L===d?" is-active":""}`,onMouseDown:y=>y.preventDefault(),onMouseEnter:()=>v(L),onClick:()=>I(C),children:C.label},C.value))}):null]}),(0,h.jsx)("p",{className:"sp-ui-help",children:e.help||"Search readable records. Clear to remove the reference."}),x.kind==="error"?(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,h.jsx)("span",{children:x.message})}):null]})}function Vn({column:e,value:t,onChange:n,disabled:a,onUploadPendingChange:r}){let s=fe(),i=(0,T.useContext)(pt)?.onUploadPendingChange,o=r??i,l=(0,T.useRef)(o);l.current=o;let f=(0,T.useRef)(n);f.current=n;let u=(0,T.useRef)(0),d=(0,T.useRef)(!0),[v,N]=(0,T.useState)(!1),[R,x]=(0,T.useState)(""),m=e.bucket??"",k=(0,T.useId)(),P=(0,T.useRef)(null);(0,T.useEffect)(()=>(d.current=!0,()=>{d.current=!1;let I=u.current;if(I>0){u.current=0;for(let C=0;C<I;C++)l.current?.(-1)}}),[]);let S=be(async()=>t==null?null:s.getFile(m,String(t)),[s,m,t]),$=S.kind==="ready"&&S.value?Xe(S.value.url):void 0,M=S.kind==="ready"&&S.value?g(S.value.filename)??`File #${String(t)}`:void 0;return(0,h.jsxs)("fieldset",{className:"sp-ui-fieldset",disabled:a||v,children:[(0,h.jsx)("legend",{children:e.label}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null,M?(0,h.jsx)("p",{className:"sp-ui-help",children:$?(0,h.jsx)("a",{href:$,target:"_blank",rel:"noopener noreferrer",children:M}):(0,h.jsx)("span",{children:M})}):null,S.kind==="error"?(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,h.jsx)("span",{children:S.message})}):null,R?(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,h.jsx)("span",{children:R})}):null,(0,h.jsxs)("div",{className:"sp-ui-form-actions",children:[(0,h.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a||v,onClick:()=>P.current?.click(),children:v?"Uploading\u2026":t==null?"Upload file":"Replace file"}),(0,h.jsx)("input",{ref:P,id:k,type:"file",tabIndex:-1,"aria-hidden":"true",className:"sp-ui-sr-only",disabled:a||v,onChange:I=>{let C=I.target.files?.[0];C&&(I.target.value="",N(!0),x(""),u.current+=1,l.current?.(1),(async()=>{try{let L=await s.uploadFile(m,C);if(typeof L.id!="number")throw new Error("The upload returned no file identity.");d.current&&f.current(L.id)}catch(L){d.current&&x(le(L))}finally{u.current>0&&(u.current-=1,l.current?.(-1)),d.current&&N(!1)}})())}}),t!=null?(0,h.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost",disabled:a||v,onClick:()=>n(null),children:"Clear reference"}):null]})]})}function Kn({column:e,value:t,onChange:n,disabled:a,path:r}){let s=(0,T.useContext)(pt)?.validation,i=JSON.stringify(t??null),[o,l]=(0,T.useState)(()=>({value:i,source:JSON.stringify(t??null,null,2)}));o.value!==i&&l({value:i,source:JSON.stringify(t??null,null,2)});let f=s?.drafts.get(r)??(o.value===i?o.source:JSON.stringify(t??null,null,2)),u=s?.drafts.has(r)??!1,d=(0,T.useId)();return(0,h.jsxs)("div",{className:"sp-ui-field sp-ui-json",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,h.jsx)("textarea",{id:d,className:"sp-ui-textarea is-mono",value:f,disabled:a,"aria-invalid":u,ref:v=>v?.setCustomValidity(u?"Enter valid JSON before saving.":""),rows:8,onChange:v=>{let N=v.target.value;try{let R=JSON.parse(N);l({value:JSON.stringify(R),source:N}),n(R),s?.change(r),v.target.setCustomValidity("")}catch{s?.change(r,N),v.target.setCustomValidity("Enter valid JSON before saving.")}}}),u?(0,h.jsx)("span",{role:"alert",className:"sp-ui-field-error",children:"Enter valid JSON before saving."}):null,(0,h.jsx)("p",{className:"sp-ui-help",children:e.help||"JSON value"})]})}function Hn({column:e,value:t,onChange:n,disabled:a,editing:r,objects:s,operation:i,role:o,path:l}){let f=(0,T.useId)(),u=(0,T.useRef)(t);u.current=t;let d=(0,T.useRef)(n);d.current=n;let v=x=>Y(i==="create"?x.create:x.write,o);if(e.reference||e.type==="media")return(0,h.jsx)(nn,{column:e,value:t,onChange:n,disabled:a});if(e.type==="group"){let x=t&&typeof t=="object"&&!Array.isArray(t)?w(t):{},m=r&&t!=null&&!(typeof t=="object"&&s.isNew(t));return(0,h.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,h.jsx)("legend",{children:e.label}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null,(0,h.jsx)(_e,{path:`${l}/`,fields:e.fields,values:x,onChange:(k,P)=>{let S=u.current&&typeof u.current=="object"&&!Array.isArray(u.current)?w(u.current):{},$={...S,[k]:P};s.replace(S,$),m||s.mark($),u.current=$,d.current($)},editing:m,disabled:a})]})}if(e.type==="repeater"||e.type==="blocks"||e.type==="mediaList"){let x=Array.isArray(t)?t:[],m=Object.keys(e.layouts);return(0,h.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,h.jsx)("legend",{children:e.label}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null,x.map((k,P)=>{let S=e.type==="mediaList"?{}:w(k),$=g(S.layout)??m[0]??"",M=e.type==="blocks"?e.layouts[$]??{}:e.fields,I=r&&!(k!==null&&typeof k=="object"&&s.isNew(k)),C=k!==null&&typeof k=="object"?s.key(k):void 0,L=B=>C!==void 0?B.findIndex(J=>J!==null&&typeof J=="object"&&s.key(J)===C):P<B.length?P:-1,y=(B,J=!1)=>{let Q=Array.isArray(u.current)?u.current:[],ee=L(Q);if(ee<0)return;let A=Q[ee];B!==null&&typeof B=="object"&&(A!==null&&typeof A=="object"&&s.replace(A,B),(!I||J)&&s.mark(B));let ae=Q.map((oe,se)=>se===ee?B:oe);u.current=ae,d.current(ae)},j=(B,J)=>{let Q=Array.isArray(u.current)?u.current:[],ee=L(Q);if(ee<0)return;let A=Q[ee],oe={...A!==null&&typeof A=="object"?w(A):{},[B]:J};A!==null&&typeof A=="object"&&s.replace(A,oe),I||s.mark(oe);let se=Q.map((te,H)=>H===ee?oe:te);u.current=se,d.current(se)},O=k!==null&&typeof k=="object"?`${s.key(k)}:${e.type==="blocks"?$:""}`:String(P);return(0,h.jsxs)("div",{className:"sp-ui-repeat-item",children:[e.type==="mediaList"?(0,h.jsx)(nn,{column:{...e,type:"media",label:`${e.label} ${P+1}`},value:k,onChange:y,disabled:a}):(0,h.jsxs)(h.Fragment,{children:[e.type==="blocks"?(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:`${f}-layout-${O}`,children:"Layout"}),(0,h.jsx)("select",{id:`${f}-layout-${O}`,className:"sp-ui-select",value:$,disabled:a,onChange:B=>{let J=B.target.value;y({layout:J,...Te(e.layouts[J]??{},v)},!0)},children:m.map(B=>(0,h.jsx)("option",{value:B,children:B},B))})]}):null,(0,h.jsx)(_e,{path:rn(l,S,e,s),fields:M,values:S,onChange:j,editing:I,disabled:a})]}),(0,h.jsx)("div",{children:(0,h.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",disabled:a,onClick:()=>{let B=Array.isArray(u.current)?u.current:[],J=L(B);if(J<0)return;let Q=B.filter((ee,A)=>A!==J);u.current=Q,d.current(Q)},children:["Remove ",P+1]})})]},O)}),(0,h.jsx)("div",{children:(0,h.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a,onClick:()=>{let k=Array.isArray(u.current)?u.current:[],P=m[0]??"",S=e.type==="mediaList"?null:e.type==="blocks"?{layout:P,...Te(e.layouts[P]??{},v)}:Te(e.fields,v);S&&s.mark(S);let $=[...k,S];u.current=$,d.current($)},children:["Add ",e.label]})})]})}if(e.options.length)return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,h.jsxs)("select",{id:f,className:"sp-ui-select",multiple:e.multiple,required:!e.multiple&&e.required,value:e.multiple?Array.isArray(t)?t.map(je):[]:je(t),disabled:a,onChange:x=>{e.multiple?n([...x.target.selectedOptions].map(m=>m.value)):n(x.target.value)},children:[e.multiple?null:(0,h.jsx)("option",{value:"",children:"\u2014"}),e.options.map(x=>(0,h.jsx)("option",{value:x,children:x},x))]}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="boolean")return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsxs)("label",{className:"sp-ui-toggle-row",htmlFor:f,children:[(0,h.jsx)("input",{id:f,type:"checkbox",className:"sp-ui-toggle",checked:t===!0||t===1,disabled:a,onChange:x=>n(x.target.checked)}),(0,h.jsx)("span",{className:"sp-ui-label",children:e.label})]}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="file")return(0,h.jsx)(Vn,{column:e,value:t,onChange:n,disabled:a});if(e.type==="json")return(0,h.jsx)(Kn,{path:l,column:e,value:t,onChange:n,disabled:a});if(e.multiline||e.type==="richText")return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,h.jsx)("textarea",{id:f,className:"sp-ui-textarea",value:je(t),disabled:a,required:e.required,onChange:x=>n(x.target.value)}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});let N=e.type==="integer"||e.type==="real"?"number":e.type==="email"?"email":e.type==="url"?"url":e.type==="date"?"date":e.type==="timestamp"?"datetime-local":"text",R=N==="datetime-local"?je(t).replace(/Z$/,"").slice(0,19):je(t);return(0,h.jsxs)("div",{className:"sp-ui-field",children:[(0,h.jsx)("label",{className:"sp-ui-label",htmlFor:f,children:e.label}),(0,h.jsx)("input",{id:f,type:N,className:"sp-ui-input",value:R,step:e.type==="real"?"any":e.type==="integer"?"1":void 0,required:e.required,disabled:a,onChange:x=>{let m=x.target.value;n(N==="number"?m===""?null:Number(m):N==="datetime-local"?m?`${m}Z`:null:m)}}),e.help?(0,h.jsx)("p",{className:"sp-ui-help",children:e.help}):null]})}function _e({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:f,onUploadPendingChange:u}){let d=fe(),v=(0,T.useRef)(n);v.current=n;let N=(0,T.useContext)(pt),R=f??N?.role??d.role,[x]=(0,T.useState)(()=>new Oe),m=i??x,k=tt(N||o?void 0:{fields:e,values:t,objects:m,editing:a,omit:s,path:l,role:R}),S=N??{objects:m,operation:a?"update":"create",validation:o??k,role:R,onUploadPendingChange:u};return(0,h.jsx)(pt.Provider,{value:S,children:(0,h.jsx)("div",{className:"sp-ui-fields",children:an(e,t,a,S.operation,S.role,s).map(([$,M])=>(0,h.jsx)(Hn,{path:`${l}${$}`,column:M,value:t[$],onChange:I=>v.current($,I),disabled:r||!Y(S.operation==="create"?M.create:M.write,S.role),editing:a,objects:S.objects,operation:S.operation,role:S.role},$))})})}var Ce=V(de(),1),K=V(Ae(),1);function ze({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o,onChangeState:l}){let f=fe(),[u,d]=(0,K.useState)(t),[v,N]=(0,K.useState)({}),[R,x]=(0,K.useState)(""),[m,k]=(0,K.useState)(!1),[P,S]=(0,K.useState)(0),[$,M]=(0,K.useState)(!1),[I,C]=(0,K.useState)(null),[L]=(0,K.useState)(()=>new Oe),y=tt({fields:e,values:u,objects:L,editing:n,omit:a,role:f.role}),j=Object.keys(v).length>0,O=P>0,B=(0,K.useRef)(!1),J=(0,K.useRef)(0),Q=(0,K.useCallback)(ie=>{let ue=Math.max(0,J.current+ie);J.current=ue,S(ue)},[]),ee=(0,K.useRef)(s);ee.current=s;let A=(0,K.useRef)(r);A.current=r;let ae=(0,K.useRef)(y.valid);ae.current=y.valid;let oe=(0,K.useRef)(n);oe.current=n;let se=(0,K.useRef)(v);se.current=v;let te=(0,K.useRef)(u);te.current=u;let H=(0,K.useRef)(l);H.current=l;let $e=(0,K.useRef)(o);$e.current=o;let me=(0,K.useRef)(null),qe=(0,K.useCallback)(async()=>{if(J.current>0){let _="Wait for file uploads to finish before saving.";throw x(_),new Error(_)}if(A.current||!ae.current)throw new Error("Fix errors before saving.");if(B.current)throw new Error("A save is already in progress.");B.current=!0,k(!0),x(""),M(!1);let ie={...se.current},ue=oe.current?ie:{...te.current};try{let _=await ee.current(ue),Z={};for(let[ve,Re]of Object.entries(se.current))(!(ve in ie)||!Object.is(Re,ie[ve]))&&(Z[ve]=Re);let Ge=Object.keys(Z).length>0;if(se.current=Z,N(Z),_){let ve=Ge?{..._,...Z}:_;te.current=ve,d(ve)}return M(!Ge),_}catch(_){throw x(le(_)),_}finally{B.current=!1,k(!1)}},[]);return(0,K.useLayoutEffect)(()=>{H.current?.({dirty:j||O||!y.valid,valid:y.valid,saving:m||O,save:qe})},[j,y.valid,m,O,qe]),(0,K.useEffect)(()=>{!I||!$e.current||j||m||O||!y.valid||me.current!==I&&(me.current=I,C(null),Promise.resolve().then(()=>$e.current?.(I)).catch(ie=>x(le(ie))))},[I,j,m,O,y.valid]),(0,Ce.jsxs)("form",{className:"sp-ui-form",onSubmit:ie=>{ie.preventDefault(),!(r||m||J.current>0||!y.valid)&&qe().then(ue=>{ue&&o&&C(ue)}).catch(()=>{})},children:[R?(0,Ce.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,Ce.jsx)("span",{children:R})}):null,$?(0,Ce.jsx)("div",{role:"status",className:"sp-ui-notice sp-ui-notice-success",children:(0,Ce.jsx)("span",{children:"Saved."})}):null,(0,Ce.jsx)(_e,{fields:e,values:u,objects:L,jsonDrafts:y,editing:n,omit:a,disabled:r||m,onUploadPendingChange:Q,onChange:(ie,ue)=>{let _={...te.current,[ie]:ue};te.current=_;let Z={...se.current,[ie]:ue};se.current=Z,d(_),N(Z),M(!1)}}),(0,Ce.jsx)("div",{className:"sp-ui-form-actions",children:(0,Ce.jsx)("button",{type:"submit",className:"sp-ui-btn sp-ui-btn-primary",disabled:r||m||O||!y.valid||n&&!j,children:m?"Saving\u2026":i})})]})}var c=V(de(),1),z=V(Ae(),1);function sn(e){if(typeof e!="string"||!e)return"\u2014";let t=e.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(e)?`${e}Z`:e,n=new Date(t);return Number.isNaN(n.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(n)}function Jn(e){switch(e.toLowerCase()){case"published":case"publish":case"active":case"completed":case"paid":return"is-success";case"scheduled":case"future":case"processing":return"is-info";case"pending":case"review":case"private":return"is-warning";case"failed":case"cancelled":case"canceled":case"trash":case"archived":return"is-error";default:return""}}var qn=new Set(["json","group","repeater","blocks","mediaList","select","refList"]),Gn=new Set(["id","uid","name","slug","description","shortDescription","status","sku","price","availability","virtual","downloadable","stockQuantity"]),Wn=new Set(["id","status","createdAt","updatedAt","customer","total","currency"]);function on(e,t,n){if(t==="_modified"||t===e.primaryKey)return!0;if(n)return t===e.title;let a=e.columns[t];return!a||a.multiple||qn.has(a.type)||e.kindType==="post"&&e.content===t?!1:e.commerce==="order"?Wn.has(t):e.commerce==="product"?Gn.has(t)||a.commerceMeta===!0:!0}function nt(e){return e==null||e===""?"\u2014":typeof e=="boolean"?e?"Yes":"No":typeof e=="number"?String(e):typeof e=="string"?(e.includes("<")?$t(e):e)||"\u2014":Array.isArray(e)?e.length===0?"\u2014":e.length===1?"1 item":`${e.length} items`:typeof e=="object"?JSON.stringify(e):String(e)}function Zn(e,t,n){if(e==="_modified")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:sn(n)});if(n==null||n==="")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"});if(!t)return(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:nt(n)});if(e==="status"||(t.type==="enum"||t.options.length>0)&&typeof n=="string")return typeof n!="string"||!n?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:`sp-ui-badge ${Jn(n)}`.trim(),children:we(n)});if(t.type==="boolean"){let r=n===!0||n===1;return(0,c.jsx)("span",{className:`sp-ui-badge ${r?"is-success":""}`.trim(),children:r?"Yes":"No"})}if(t.type==="date"||t.type==="timestamp"||t.type==="datetime")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:sn(n)});if(e==="slug"||t.type==="url"||t.type==="email"){let r=nt(n);return r==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("code",{className:"sp-ui-cell-code",children:r})}let a=nt(n);return a==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:a})}function ln({collection:e,query:t,onQueryChange:n,onCreate:a,onEdit:r,getRowHref:s,visibleColumns:i,onVisibleColumnsChange:o,onResetView:l,isViewModified:f,headerActions:u}){let d=fe(),[v,N]=(0,z.useState)(0),[R,x]=(0,z.useState)(""),[m,k]=(0,z.useState)([]),[P,S]=(0,z.useState)(null),[$,M]=(0,z.useState)(!1),[I,C]=(0,z.useState)(!1),L=(0,z.useRef)(null),y=(0,z.useId)(),j=(0,z.useRef)(null),O=(0,z.useRef)(null),B=(0,z.useRef)(null),J=(0,z.useRef)($);J.current=$;let Q=(0,z.useRef)(!1),ee=P!==null;(0,z.useEffect)(()=>{if(ee){Q.current=!0,B.current?.focus();let p=D=>{if(D.key==="Escape"){J.current||(D.preventDefault(),S(null));return}if(D.key==="Tab"){let q=O.current;if(!q)return;let re=Array.from(q.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(re.length===0){D.preventDefault(),q.focus();return}let he=re[0],ce=re[re.length-1],G=document.activeElement;D.shiftKey?(!G||G===he||!q.contains(G))&&(D.preventDefault(),ce.focus()):(!G||G===ce||!q.contains(G))&&(D.preventDefault(),he.focus())}};return document.addEventListener("keydown",p),()=>{document.removeEventListener("keydown",p)}}if(Q.current){Q.current=!1;let p=j.current;j.current=null,p?.isConnected&&p.focus()}},[ee]),(0,z.useEffect)(()=>{ee&&$&&O.current?.focus()},[ee,$]),(0,z.useEffect)(()=>{if(!I)return;let p=q=>{q.key==="Escape"&&C(!1)},D=q=>{L.current&&!L.current.contains(q.target)&&C(!1)};return window.addEventListener("keydown",p),window.addEventListener("mousedown",D),()=>{window.removeEventListener("keydown",p),window.removeEventListener("mousedown",D)}},[I]);let A=Math.max(1,t.page??1),ae=Math.min(100,Math.max(1,t.perPage??20)),oe=t.search??"",se=t.status??"all",te=t.orderBy??e.primaryKey,H=t.direction??"desc",$e=Fe(e),me=!!d.nativeConfig(e.name),qe=Y(e.access.create,d.role),ie=Y(e.access.delete,d.role),ue=!!(e.columns.status?.options?.length&&e.columns.status.options.length>1&&(!me||Y(e.access.update,d.role)&&["author","editor","admin"].includes(d.role))),_=be(async()=>({...await d.list(e,{page:A,perPage:ae,search:oe,status:ue?se:void 0,orderBy:te,direction:H}),page:A}),[d,e,A,ae,oe,se,ue,te,H,v]),Z=e.title&&e.title in e.columns?e.title:e.primaryKey,Ge=(0,z.useMemo)(()=>{let p=et(e,Z);return me&&!e.ui?.defaultColumns?.length&&p.length<4&&p.push("_modified"),p},[e,Z,me]),ve=(0,z.useMemo)(()=>{let p=Object.keys(e.columns).filter(D=>D!==Z);return me&&p.push("_modified"),p},[e,Z,me]),Re=(0,z.useMemo)(()=>i?i.filter(p=>p!==Z&&ve.includes(p)):Ge,[i,Z,ve,Ge]),Cn=p=>{if(!o)return;let D=Re.includes(p)?Re.filter(q=>q!==p):[...Re,p];o(D)},kt=(0,z.useRef)(t);kt.current=t;let Ct=(0,z.useRef)(n);Ct.current=n;let Nt=(0,z.useRef)(null);(0,z.useEffect)(()=>{if(!(_.kind!=="ready"||_.value.page!==A)){if(_.value.rows.length>0||A<=1){Nt.current=null;return}Nt.current!==_.value&&(Nt.current=_.value,Ct.current({...kt.current,page:A-1}))}},[_,A]);let lt=_.kind==="ready"&&_.value.page===A,xe=lt?_.value.rows:[],Be=p=>String(p[e.primaryKey]),We=m.filter(p=>xe.some(D=>Be(D)===p)),Nn=xe.length>0&&We.length===xe.length,qt=p=>{n({...t,page:1,orderBy:p,direction:te===p&&H==="desc"?"asc":"desc"})},Gt=(p,D)=>{j.current=D,S(p)},Rn=async p=>{M(!0),x("");try{let D=await Promise.allSettled(p.map(async he=>{let ce=Be(he);return await d.remove(e,ce),ce})),q=new Set,re=null;for(let he of D)he.status==="fulfilled"?q.add(he.value):re===null&&(re=he.reason);q.size>0&&(k(ce=>ce.filter(G=>!q.has(G))),A>1&&xe.length>0&&xe.every(ce=>q.has(Be(ce)))&&Ct.current({...kt.current,page:A-1}),N(ce=>ce+1)),re!==null&&x(le(re)),S(null)}finally{M(!1)}},Sn=(0,z.useMemo)(()=>{let p=[10,20,50,100];return p.includes(ae)?p:[...p,ae].sort((D,q)=>D-q)},[ae]),Pn=lt?_.value.total??(A-1)*ae+xe.length+(_.value.hasMore?1:0):0,Wt=Math.max(1,Math.ceil(Pn/ae)),$n=lt&&(_.value.hasMore||A<Wt);return(0,c.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,c.jsxs)("header",{className:"sp-ui-header",children:[(0,c.jsxs)("div",{className:"sp-ui-header-text",children:[(0,c.jsx)("h1",{className:"sp-ui-title",children:e.label}),e.ui?.description?(0,c.jsx)("p",{className:"sp-ui-subtitle",children:e.ui.description}):null]}),(0,c.jsxs)("div",{className:"sp-ui-header-actions",children:[u,_.kind==="ready"?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-primary",disabled:!qe,onClick:a,children:["New ",$e]}):null]})]}),ue?(0,c.jsx)("div",{className:"sp-ui-tabs",role:"tablist","aria-label":"Filter by status",children:["all",...e.columns.status?.options??[]].map(p=>{let D=se===p;return(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":D,className:`sp-ui-tab${D?" is-active":""}`,onClick:()=>n({...t,page:1,status:p==="all"?void 0:p}),children:p==="all"?"All":we(p)},p)})}):null,(0,c.jsxs)("div",{className:"sp-ui-toolbar",children:[e.title?(0,c.jsx)("input",{type:"search",className:"sp-ui-search",placeholder:`Search ${e.label.toLowerCase()}\u2026`,"aria-label":`Search ${e.label}`,value:oe,onChange:p=>n({...t,page:1,search:p.target.value||void 0})}):(0,c.jsx)("div",{}),(0,c.jsxs)("div",{className:"sp-ui-toolbar-right",children:[ie&&We.length>0?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",onClick:p=>Gt(xe.filter(D=>We.includes(Be(D))),p.currentTarget),children:["Delete ",We.length," selected"]}):null,(0,c.jsxs)("div",{className:"sp-ui-view-options",ref:L,children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm","aria-expanded":I,"aria-haspopup":"dialog",onClick:()=>C(p=>!p),children:"View options"}),I?(0,c.jsxs)("div",{className:"sp-ui-view-config",role:"dialog","aria-label":"View options",children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Items per page"}),(0,c.jsx)("div",{className:"sp-ui-view-config-perpage",role:"radiogroup","aria-label":"Items per page",children:Sn.map(p=>{let D=ae===p;return(0,c.jsx)("button",{type:"button",role:"radio","aria-checked":D,className:`sp-ui-view-config-pill${D?" is-active":""}`,onClick:()=>n({...t,page:1,perPage:p}),children:p},p)})}),o?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Columns"}),(0,c.jsx)("div",{className:"sp-ui-view-config-list",children:ve.map(p=>{let D=e.columns[p],q=p==="_modified"?"Updated":D?.label??we(p),re=Re.includes(p);return(0,c.jsx)("button",{type:"button","aria-pressed":re,className:`sp-ui-view-config-item${re?" is-active":""}`,onClick:()=>Cn(p),children:q},p)})})]}):null,l?(0,c.jsx)("div",{className:"sp-ui-view-config-footer",children:(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",disabled:!f,onClick:()=>{l()},children:"Reset view"})}):null]}):null]})]})]}),R?(0,c.jsx)("div",{className:"sp-ui-body",style:{paddingBottom:0},children:(0,c.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,c.jsx)("span",{children:R}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>x(""),children:"Dismiss"})]})}):null,lt?xe.length===0?(0,c.jsxs)("div",{className:"sp-ui-empty",children:[(0,c.jsx)("p",{children:A>1?`No ${e.label.toLowerCase()} on page ${A}.`:oe||se!=="all"?`No matching ${e.label.toLowerCase()} found.`:`No ${e.label.toLowerCase()} yet.`}),A>1?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:()=>n({...t,page:Math.max(1,A-1)}),children:"Previous page"}):null]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-table-wrap",children:(0,c.jsxs)("table",{className:"sp-ui-table",children:[(0,c.jsx)("thead",{children:(0,c.jsxs)("tr",{children:[ie?(0,c.jsx)("th",{style:{width:36},children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select all ${e.label}`,checked:Nn,onChange:p=>k(p.target.checked?xe.map(Be):[])})}):null,(()=>{let p=on(e,Z,me),D=e.columns[Z]?.label??we(Z);return(0,c.jsx)("th",{"aria-sort":p&&te===Z?H==="asc"?"ascending":"descending":void 0,children:p?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>qt(Z),children:[D,te===Z?(0,c.jsx)("span",{"aria-hidden":"true",children:H==="asc"?" \u2191":" \u2193"}):null]}):D})})(),Re.map(p=>{let D=e.columns[p],q=on(e,p,me),re=p==="_modified"?"Updated":D?.label??we(p);return(0,c.jsx)("th",{"aria-sort":q&&te===p?H==="asc"?"ascending":"descending":void 0,children:q?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>qt(p),children:[re,te===p?(0,c.jsx)("span",{"aria-hidden":"true",children:H==="asc"?" \u2191":" \u2193"}):null]}):re},p)}),(0,c.jsx)("th",{style:{textAlign:"right"},children:"Actions"})]})}),(0,c.jsx)("tbody",{children:xe.map(p=>{let D=Be(p),q=We.includes(D),re=nt(p[Z]),he=Xe(s?.(p)),ce=Xe(p._link);return(0,c.jsxs)("tr",{children:[ie?(0,c.jsx)("td",{children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select ${re}`,checked:q,onChange:G=>k(Zt=>G.target.checked?[...new Set([...Zt,D])]:Zt.filter(En=>En!==D))})}):null,(0,c.jsx)("td",{children:he?(0,c.jsx)("a",{href:he,className:"sp-ui-row-title",onClick:G=>{!G.metaKey&&!G.ctrlKey&&!G.shiftKey&&!G.altKey&&G.button===0&&(G.preventDefault(),r(p))},children:re}):(0,c.jsx)("button",{type:"button",className:"sp-ui-row-title",onClick:()=>r(p),children:re})}),Re.map(G=>(0,c.jsx)("td",{children:Zn(G,e.columns[G],p[G])},G)),(0,c.jsx)("td",{children:(0,c.jsxs)("div",{className:"sp-ui-row-actions",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>r(p),children:"Edit"}),ce?(0,c.jsx)("a",{href:ce,target:"_blank",rel:"noopener noreferrer",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",children:"View"}):null,ie?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:G=>Gt([p],G.currentTarget),children:"Delete"}):null]})})]},D)})})]})}),(0,c.jsxs)("div",{className:"sp-ui-pagination",children:[(0,c.jsx)("span",{children:_.value.total!==void 0?`${_.value.total} item${_.value.total===1?"":"s"} \xB7 Page ${A} of ${Wt}`:`Page ${A}`}),(0,c.jsxs)("div",{className:"sp-ui-pagination-controls",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:A<=1,onClick:()=>n({...t,page:Math.max(1,A-1)}),children:"Previous"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:!$n,onClick:()=>n({...t,page:A+1}),children:"Next"})]})]})]}):(0,c.jsx)(Se,{state:_.kind==="error"?_:{kind:"loading"}}),P?(0,c.jsx)("div",{className:"sp-ui-dialog-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":y,children:(0,c.jsxs)("div",{className:"sp-ui-dialog",ref:O,tabIndex:-1,children:[(0,c.jsx)("h2",{id:y,children:P.length===1?`Delete ${$e}`:`Delete ${P.length} ${e.label}`}),(0,c.jsx)("p",{children:P.length===1?`Delete "${nt(P[0]?.[e.title??e.primaryKey])}"?`:`Delete ${P.length} selected items?`}),(0,c.jsxs)("div",{className:"sp-ui-dialog-actions",children:[(0,c.jsx)("button",{ref:B,type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:$,onClick:()=>S(null),children:"Cancel"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger",disabled:$,onClick:()=>void Rn(P),children:$?"Deleting\u2026":"Delete"})]})]})}):null]})}var b=V(de(),1),Ne=V(Ae(),1);function At({href:e,label:t,onBack:n}){return e?(0,b.jsxs)("a",{href:e,className:"sp-ui-breadcrumb",onClick:a=>{!a.metaKey&&!a.ctrlKey&&!a.shiftKey&&!a.altKey&&a.button===0&&(a.preventDefault(),n())},children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]}):(0,b.jsxs)("button",{type:"button",className:"sp-ui-breadcrumb",onClick:n,children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]})}function dn({onSelectCollection:e,getCollectionHref:t,readable:n,refreshSchema:a=!1}){let r=fe(),s=be(()=>r.schema({force:a}),[r,a]),i=n??r.readable;return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)("h1",{className:"sp-ui-title",children:"Collections"}),(0,b.jsx)("p",{className:"sp-ui-subtitle",children:"Your app\u2019s content and data."})]})}),(0,b.jsx)("div",{className:"sp-ui-body",children:s.kind!=="ready"?(0,b.jsx)(Se,{state:s}):(0,b.jsx)("div",{className:"sp-ui-cards",children:Object.values(s.value.collections).filter(o=>!i||i.includes(o.name)).map(o=>{let l=t?.(o.name),f=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h2",{children:o.label}),o.ui?.description?(0,b.jsx)("p",{children:o.ui.description}):null,(0,b.jsxs)("span",{className:"sp-ui-card-meta",children:[Object.keys(o.columns).length," fields"]})]});return l?(0,b.jsx)("a",{href:l,className:"sp-ui-card",onClick:u=>{!u.metaKey&&!u.ctrlKey&&!u.shiftKey&&!u.altKey&&u.button===0&&(u.preventDefault(),e(o.name))},children:f},o.name):(0,b.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(o.name),children:f},o.name)})})})]})}function un({collection:e,onBack:t,backHref:n,onCreated:a,onChangeState:r,headerActions:s}){let i=fe(),o=Fe(e),l=Y(e.access.create,i.role),[f,u]=(0,Ne.useState)(null),d=(0,Ne.useRef)(null);(0,Ne.useEffect)(()=>{d.current=null,u(null)},[e.name]);let v=(0,Ne.useCallback)(async R=>{if(d.current)return d.current;let x=await i.save(e,R);return d.current=x,u(x),x},[i,e]),N=Te(e.columns,R=>Y(R.create,i.role));return e.content&&e.columns.status?.options.includes("draft")&&Y(e.columns.status.create,i.role)&&(N.status="draft"),(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsxs)("header",{className:"sp-ui-header",children:[(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)(At,{href:n,label:`Back to ${e.label}`,onBack:t}),(0,b.jsxs)("h1",{className:"sp-ui-title",children:["New ",o]})]}),s?(0,b.jsx)("div",{className:"sp-ui-header-actions",children:s}):null]}),(0,b.jsxs)("div",{className:"sp-ui-body is-constrained",children:[l?null:(0,b.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,b.jsx)("span",{children:"You cannot create records in this collection."})}),(0,b.jsx)(ze,{fields:e.columns,initial:N,editing:!1,omit:[e.primaryKey],disabled:!l||f!==null,label:`Create ${o}`,submit:v,onSaved:a,onChangeState:r},e.name)]})]})}function cn({collection:e,id:t,onBack:n,backHref:a,onNativeEditorRequired:r,onChangeState:s,headerActions:i}){let o=fe(),l=be(()=>o.read(e,t),[o,e,t]),f=(0,Ne.useCallback)(v=>o.save(e,v,t),[o,e,t]);if(l.kind!=="ready")return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)(At,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,b.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Fe(e)]})]})}),(0,b.jsx)(Se,{state:l})]});let{row:u,editable:d}=l.value;return r&&o.usesNativeEditor(e,u,d)?(0,b.jsx)(b.Fragment,{children:r(u)}):(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsxs)("header",{className:"sp-ui-header",children:[(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)(At,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,b.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Fe(e)]})]}),i?(0,b.jsx)("div",{className:"sp-ui-header-actions",children:i}):null]}),(0,b.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,b.jsx)(ze,{fields:e.columns,initial:u,editing:!0,omit:[e.primaryKey],disabled:!d,submit:f,onChangeState:s},`${e.name}/${t}`)})]})}function pn({onSelectGlobal:e,getGlobalHref:t,refreshSchema:n=!1}){let a=fe(),r=be(async()=>{let s=await a.schema({force:n});return(await Promise.all(Object.entries(s.globals).map(async([i,o])=>{try{return await a.readGlobal(i),{name:i,label:o.label,description:o.ui?.description}}catch(l){if(l instanceof Ie&&(l.status===401||l.status===403))return null;throw l}}))).filter(i=>i!==null)},[a,n]);return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)("h1",{className:"sp-ui-title",children:"Globals"}),(0,b.jsx)("p",{className:"sp-ui-subtitle",children:"Site-wide structured settings and content."})]})}),(0,b.jsx)("div",{className:"sp-ui-body",children:r.kind!=="ready"?(0,b.jsx)(Se,{state:r}):(0,b.jsx)("div",{className:"sp-ui-cards",children:r.value.map(s=>{let i=t?.(s.name),o=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("h2",{children:s.label}),s.description?(0,b.jsx)("p",{children:s.description}):null]});return i?(0,b.jsx)("a",{href:i,className:"sp-ui-card",onClick:l=>{!l.metaKey&&!l.ctrlKey&&!l.shiftKey&&!l.altKey&&l.button===0&&(l.preventDefault(),e(s.name))},children:o},s.name):(0,b.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(s.name),children:o},s.name)})})})]})}function fn({name:e,onChangeState:t,refreshSchema:n=!1}){let a=fe(),r=be(async()=>{let l=(await a.schema({force:n})).globals[e];if(!l)throw new Error("Global not found.");return{g:l,row:await a.readGlobal(e)}},[a,e,n]),s=(0,Ne.useCallback)(l=>a.saveGlobal(e,l),[a,e]);if(r.kind!=="ready")return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsx)("div",{className:"sp-ui-header-text",children:(0,b.jsx)("h1",{className:"sp-ui-title",children:"Global"})})}),(0,b.jsx)(Se,{state:r})]});let{g:i,row:o}=r.value;return(0,b.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,b.jsx)("header",{className:"sp-ui-header",children:(0,b.jsxs)("div",{className:"sp-ui-header-text",children:[(0,b.jsx)("h1",{className:"sp-ui-title",children:i.label}),i.ui?.description?(0,b.jsx)("p",{className:"sp-ui-subtitle",children:i.ui.description}):null]})}),(0,b.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,b.jsx)(ze,{fields:i.fields,initial:o,editing:!0,disabled:!Y(i.access.update,a.role),submit:s,onChangeState:t},e)})]})}var jt=V(Dt(),1);function ye(){let e=w(window.spAdmin);return{native:Object.fromEntries(Object.entries(ge(e.native)).map(([n,a])=>{let r=w(a),s=g(r.path),i=g(r.postType);if(!s||!i)throw new Error("Missing native collection transport.");return[n,{path:s,postType:i,terms:Object.fromEntries(Object.entries(ge(r.terms??{})).map(([o,l])=>{let f=g(l);if(!f)throw new Error("Missing native taxonomy field.");return[o,f]}))}]})),api:(g(e.api)??"/wp-json/spacepress/v1").replace(/\/+$/,""),readable:Qe(e.readable),role:g(e.role)??"subscriber"}}var Lt,Ve=null,Ke=!1,at=null,Ot;function Ft(){let e=window.spAdmin??null;if(Ke&&e!==at&&(Ke=!1,at=null),Ke)return;let t=window.spAdmin&&typeof window.spAdmin=="object"?window.spAdmin.schema:void 0;return t&&typeof t=="object"&&!Array.isArray(t)?t:void 0}function ne(){if(Ve&&Lt===window.spAdmin)return Ve;let e=ye(),t=Ft();return Lt=window.spAdmin,Ve=new ct({transport:Xt(jt.default,{apiBaseUrl:e.api}),role:e.role,native:e.native,readable:e.readable,initialSchema:t}),Ve}function Tt(e){return ye().native[e]}function He(e){return{url:ye().api+e}}function Qa(e,t=""){let n=Tt(e);return n?{path:n.path+t}:He(`/${encodeURIComponent(e)}${t}`)}function hn(e){let t=w(e);return"data"in t?t.data:t}function er(){Ke=!0,at=window.spAdmin??null,Ot=void 0,Ve?.clearSchemaCache(),Ve=null,Lt=void 0}function tr(e){return e?.force&&(Ke=!0,at=window.spAdmin??null),ne().schema(e)}async function Yn(e,t){return t?.force&&(Ke=!0,at=window.spAdmin??null),ne().collectionSpec(e,t)}function Mt(){let e=Ft(),t=window.spAdmin??null;return!!(e&&Ot!==t)}function Bt(){Ft()&&(Ot=window.spAdmin??null)}function ft(e){let t=Mt();return t&&Bt(),Yn(e,{force:!t})}function rt(e){return le(e)}function Me(e,t){return be(e,t)}function nr(e){return ne().collectionForPostType(e)}function ar(e,t){return ne().fromNative(e,t)}function rr(e,t){return ne().toNative(e,t)}async function sr(e,t){return ne().read(e,t)}function or(e,t,n){return ne().usesNativeEditor(e,t,n)}async function ir(e,t,n){return ne().save(e,t,n)}async function lr(e){try{return await(0,jt.default)({...e,parse:!1})}catch(t){throw t instanceof Response?await t.json():t}}async function dr(e,t){return ne().remove(e,t)}async function ur(e,t){return ne().list(e,t)}function cr(e,t){let n=Object.entries(ye().native).find(([,a])=>a.postType===e)?.[0];return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var mt=V(de(),1);function hr(e){return tt(e?{...e,role:e.role??ye().role}:void 0)}function gr({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:f}){let u=ne(),d=f??ye().role;return(0,mt.jsx)(ke,{client:u,children:(0,mt.jsx)("div",{className:"sp-ui-root",children:(0,mt.jsx)(_e,{fields:e,values:t,onChange:n,editing:a,disabled:r,omit:s,objects:i,jsonDrafts:o,path:l,role:d})})})}var W=V(Ae(),1);import{useNavigate as st,useParams as ht,useSearch as Xn}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='d705d6c77a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d705d6c77a"),e.appendChild(document.createTextNode(`.sp-ui-root {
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
`)),document.head.appendChild(e)}import{useEntityValidity as Qn,useRouter as ea}from"@spacepress-admin/admin-toolkit";import{useView as ta}from"@spacepress-admin/views";if(!document.head.querySelector("style[data-wp-hash='0ecf765947']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","0ecf765947"),e.appendChild(document.createTextNode(`.spacepress-schema-back {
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
`)),document.head.appendChild(e)}var F=V(de(),1);function Je({state:e}){let t=e.kind==="error"?{kind:"error",message:e.message,error:e.error}:e;return(0,F.jsx)("div",{className:"sp-ui-root",children:(0,F.jsx)(Se,{state:t})})}function ot(){let e=ea();return(0,W.useCallback)((t,n)=>{try{let a=e?.buildLocation?.(n?{to:t,search:n}:{to:t})?.href??t;return e?.history?.createHref?.(a)??a}catch{return t}},[e])}function gt(e){let{documentChanges:t,setDocumentChanges:n}=Qn(),[a,r]=(0,W.useState)(null),[s,i]=(0,W.useState)(""),o=(0,W.useRef)(e);o.current=e;let l=(0,W.useRef)(null),f=(0,W.useCallback)(d=>{n(d)},[n]);(0,W.useLayoutEffect)(()=>()=>{n(null)},[n]),(0,W.useEffect)(()=>{!a||!o.current||!t||t.dirty||t.saving||!t.valid||l.current!==a&&(l.current=a,r(null),i(""),Promise.resolve().then(()=>o.current?.(a)).catch(d=>{i(le(d))}))},[a,t]);let u=(0,W.useCallback)(d=>{o.current&&r(d)},[]);return{onChangeState:f,handleSaved:u,savedError:s}}function Ut(){let[e]=(0,W.useState)(()=>!Mt());return(0,W.useEffect)(()=>{Bt()},[]),e}function Sr(){let e=st(),t=ot(),n=ne(),a=Ut();return(0,F.jsx)(ke,{client:n,children:(0,F.jsx)(dn,{refreshSchema:a,onSelectCollection:r=>{e({to:`/collections/${r}`})},getCollectionHref:r=>t(`/collections/${r}`)})})}function Pr(){let{collection:e}=ht({from:"/collections/$collection"}),t=Me(()=>ft(e),[e]);return t.kind!=="ready"?(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"Loading\u2026"})})}),(0,F.jsx)(Je,{state:t})]}):(0,F.jsx)(na,{c:t.value},e)}function na({c:e}){let t=e.name,n=w(Xn({from:"/collections/$collection"})),a=st(),r=ot(),s=ne(),i=g(n.status),o=Math.max(1,Number(n.page)||1),l=g(n.search)??"",f=(0,W.useMemo)(()=>{let m=e.title&&e.title in e.columns?e.title:e.primaryKey,k=et(e,m);return Tt(e.name)&&!e.ui?.defaultColumns?.length&&k.length<4&&k.push("_modified"),{type:"table",titleField:m,fields:k,perPage:20,sort:{field:e.primaryKey,direction:"desc"}}},[e]),{view:u,updateView:d,isModified:v,resetToDefault:N}=ta({kind:"spCollection",name:t,slug:"all",defaultView:f,queryParams:{page:o,search:l}}),R={page:o,perPage:Math.min(100,Math.max(1,u.perPage??20)),search:l,status:i,orderBy:u.sort?.field??e.primaryKey,direction:u.sort?.direction==="asc"?"asc":"desc"},x=(0,W.useCallback)(m=>{let k=Math.max(1,m.page??1),P=m.search||void 0,S=m.status&&m.status!=="all"?m.status:void 0;(k!==o||(P??"")!==l||S!==i)&&a({to:`/collections/${t}`,search:{page:k,search:P,status:S}});let $=m.perPage??u.perPage??20,M=m.orderBy?{field:m.orderBy,direction:m.direction==="asc"?"asc":"desc"}:u.sort;($!==u.perPage||M?.field!==u.sort?.field||M?.direction!==u.sort?.direction)&&d({...u,perPage:$,sort:M})},[t,a,o,u,l,i,d]);return(0,F.jsx)(ke,{client:s,children:(0,F.jsx)(ln,{collection:e,query:R,onQueryChange:x,onCreate:()=>{a({to:`/collections/${t}/-/new`})},onEdit:m=>{a({to:`/collections/${t}/${encodeURIComponent(String(m[e.primaryKey]))}`})},getRowHref:m=>r(`/collections/${t}/${encodeURIComponent(String(m[e.primaryKey]))}`),visibleColumns:u.fields,onVisibleColumnsChange:m=>{d({...u,fields:m})},isViewModified:v,onResetView:()=>{N(),a({to:`/collections/${t}`,search:{page:1,search:R.search||void 0}})}})})}function $r({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o}){let l=ne(),{onChangeState:f,handleSaved:u,savedError:d}=gt(o);return(0,F.jsx)(ke,{client:l,children:(0,F.jsxs)("div",{className:"sp-ui-root",children:[d?(0,F.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,F.jsx)("span",{children:d})}):null,(0,F.jsx)(ze,{fields:e,initial:t,editing:n,omit:a,disabled:r,submit:s,label:i,onSaved:o?u:void 0,onChangeState:f})]})})}function Er(){let{collection:e}=ht({from:"/collections/$collection/-/new"}),t=Me(()=>ft(e),[e]),n=st(),a=ot(),r=ne(),[s,i]=(0,W.useState)(null),[o,l]=(0,W.useState)("");(0,W.useEffect)(()=>{i(null),l("")},[e]);let f=(0,W.useCallback)(async m=>{l("");try{await n({to:`/collections/${e}/${encodeURIComponent(m)}`})}catch(k){l(le(k))}},[e,n]),u=(0,W.useCallback)(async m=>{if(t.kind!=="ready")return;let k=String(m[t.value.primaryKey]);i(k),await f(k)},[f,t]),{onChangeState:d,handleSaved:v,savedError:N}=gt(u);if(t.kind!=="ready")return(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"New record"})})}),(0,F.jsx)(Je,{state:t})]});let R=s!==null?`/collections/${e}/${encodeURIComponent(s)}`:null,x=o||N;return(0,F.jsxs)(ke,{client:r,children:[x?(0,F.jsx)("div",{className:"sp-ui-root",style:{padding:"16px 24px 0"},children:(0,F.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,F.jsx)("span",{children:s!==null?`Record created, but navigation failed: ${x}`:x}),s!==null&&R?(0,F.jsx)("a",{href:a(R),className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:m=>{!m.metaKey&&!m.ctrlKey&&!m.shiftKey&&!m.altKey&&m.button===0&&(m.preventDefault(),f(s))},children:"Open created record"}):null]})}):null,(0,F.jsx)(un,{collection:t.value,backHref:a(`/collections/${e}`),onBack:()=>{n({to:`/collections/${e}`})},onCreated:v,onChangeState:d})]})}function Ar(){let{collection:e,slug:t}=ht({from:"/collections/$collection/$slug"}),n=Me(()=>ft(e),[e,t]),a=st(),r=ot(),s=ne(),{onChangeState:i}=gt();return n.kind!=="ready"?(0,F.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,F.jsx)("header",{className:"sp-ui-header",children:(0,F.jsx)("div",{className:"sp-ui-header-text",children:(0,F.jsx)("h1",{className:"sp-ui-title",children:"Edit record"})})}),(0,F.jsx)(Je,{state:n})]}):(0,F.jsx)(ke,{client:s,children:(0,F.jsx)(cn,{collection:n.value,id:t,backHref:r(`/collections/${e}`),onBack:()=>{a({to:`/collections/${e}`})},onNativeEditorRequired:()=>null,onChangeState:i})})}function Dr(){let e=st(),t=ot(),n=ne(),a=Ut();return(0,F.jsx)(ke,{client:n,children:(0,F.jsx)(pn,{refreshSchema:a,onSelectGlobal:r=>{e({to:`/globals/${r}`})},getGlobalHref:r=>t(`/globals/${r}`)})})}function Lr(){let{name:e}=ht({from:"/globals/$name"}),t=ne(),n=Ut(),{onChangeState:a}=gt();return(0,F.jsx)(ke,{client:t,children:(0,F.jsx)(fn,{name:e,refreshSchema:n,onChangeState:a})})}var U=V(Ae(),1),Pe=V(Dt(),1),wt=V(bn(),1);var yt=V(bt(),1),It=V(de(),1),_t=(0,It.jsx)(yt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,It.jsx)(yt.Path,{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z"})});var vt=V(bt(),1),zt=V(de(),1),Vt=(0,zt.jsx)(vt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,zt.jsx)(vt.Path,{d:"m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z"})});var xt=V(bt(),1),Kt=V(de(),1),Ht=(0,Kt.jsx)(xt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Kt.jsx)(xt.Path,{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z"})});var X=V(xn(),1);import{useParams as aa,useNavigate as wn,useSearch as ra}from"@wordpress/route";import{Page as kn,RouterLink as it,createConfirmModal as sa,useDocumentChanges as oa}from"@spacepress-admin/admin-toolkit";import{DataViews as ia,useView as la}from"@spacepress-admin/views";import{uploadAttachment as da}from"@spacepress-admin/attachment-importer";var E=V(de(),1);function ua(e){if(g(e.media_type)!=="image")return;let t=e.media_details&&typeof e.media_details=="object"?w(e.media_details):void 0,n=t?.sizes&&typeof t.sizes=="object"?w(t.sizes):void 0;for(let a of["medium","thumbnail","medium_large","full"]){let r=n?.[a];if(r&&typeof r=="object"){let s=g(w(r).source_url);if(s)return s}}return g(e.source_url)}function Jt(e){let t=e.title&&typeof e.title=="object"?w(e.title):{},n=g(t.rendered)??g(t.raw);return n?(0,wt.decodeEntities)(n):`#${String(e.id)}`}function ca(e){if(typeof e!="string"||!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(t)}function Xr(){let e=w(ra({from:"/media"})),t=wn(),n=Math.max(1,Number(e.page)||1),a=g(e.search)??"",r=(0,U.useMemo)(()=>({type:"grid",mediaField:"thumbnail",titleField:"title",fields:["mime_type","date"],perPage:24,sort:{field:"date",direction:"desc"}}),[]),s=(0,U.useMemo)(()=>({grid:{},table:{}}),[]),i=(0,U.useCallback)(y=>{t({to:"/media",search:{page:y.page,search:y.search||void 0}})},[t]),{view:o,updateView:l,isModified:f,resetToDefault:u}=la({kind:"spMedia",name:"attachment",slug:"all",defaultView:r,defaultLayouts:s,queryParams:{page:n,search:a},onChangeQueryParams:i}),d=o.perPage??24,[v,N]=(0,U.useState)(0),[R,x]=(0,U.useState)(!1),[m,k]=(0,U.useState)(""),P=Y("author",ye().role),S=Y("editor",ye().role),$=(0,U.useCallback)(y=>{y.length&&(x(!0),k(""),Promise.allSettled(y.map(da)).then(j=>{k(j.flatMap(O=>O.status==="rejected"?[rt(O.reason)]:[]).join(" ")),N(O=>O+1)}).finally(()=>x(!1)))},[]),M=Me(async()=>{let y=await(0,Pe.default)({path:`/wp/v2/media?context=view&per_page=${d}&page=${n}&search=${encodeURIComponent(a)}`,parse:!1}),j=await y.json();if(!Array.isArray(j))throw new Error("Expected media results.");return{rows:j.map(O=>w(O)),total:Number(y.headers.get("X-WP-Total"))}},[n,d,a,v]),I=(0,U.useMemo)(()=>sa({modalHeader:y=>y.length===1?"Delete media file":`Delete ${y.length} media files`,intent:"delete-permanently",message:y=>y.length===1?`Delete "${Jt(y[0])}" permanently? References to it will be cleared.`:`Delete ${y.length} files permanently? References to them will be cleared.`,onSubmit:async(y,j)=>{j(!0),k("");try{await Promise.all(y.map(O=>(0,Pe.default)({...He(`/media/${encodeURIComponent(String(O.id))}`),method:"DELETE"}))),N(O=>O+1)}catch(O){k(rt(O))}}}),[]),C=(0,U.useMemo)(()=>{let y=[{id:"edit-details",label:"Edit details",isPrimary:!0,icon:Vt,supportsBulk:!1,callback:j=>{let O=j[0];O&&t({to:`/media/${encodeURIComponent(String(O.id))}`})}},{id:"edit-image",label:"Edit image",isPrimary:!1,icon:_t,supportsBulk:!1,isEligible:j=>S&&g(j.media_type)==="image",callback:j=>{let O=j[0];O&&t({to:`/types/attachment/edit/${encodeURIComponent(String(O.id))}`})}}];return S&&y.push({id:"delete-media",label:"Delete",isPrimary:!1,icon:Ht,supportsBulk:!0,...I}),y},[S,t,I]),L=(0,U.useMemo)(()=>[{id:"thumbnail",label:"Preview",enableSorting:!1,filterBy:!1,render:({item:y})=>{let j=ua(y),O=Jt(y);if(j)return(0,E.jsx)(it,{className:"spacepress-schema-media-thumb",to:`/media/${String(y.id)}`,children:(0,E.jsx)("img",{src:j,alt:g(y.alt_text)||O,loading:"lazy"})});let B=g(y.mime_type)??"file",J=B.includes("/")?B.split("/")[1].toUpperCase():B.toUpperCase();return(0,E.jsx)(it,{className:"spacepress-schema-media-thumb is-file",to:`/media/${String(y.id)}`,children:(0,E.jsx)("span",{children:J})})}},{id:"title",label:"Title",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)(it,{className:"spacepress-schema-title-link",to:`/media/${String(y.id)}`,children:Jt(y)})},{id:"mime_type",label:"Type",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)("span",{className:"spacepress-schema-badge is-neutral",children:g(y.mime_type)??"\u2014"})},{id:"date",label:"Uploaded",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)("span",{className:"spacepress-schema-cell-muted",children:ca(y.date_gmt??y.date)})},{id:"alt_text",label:"Alt text",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,E.jsx)("span",{className:"spacepress-schema-cell-truncate",children:g(y.alt_text)||"\u2014"})}],[]);return(0,E.jsx)(kn,{title:"Media",hasPadding:!1,actions:P&&(0,E.jsx)(X.FormFileUpload,{accept:"image/*,video/*,audio/*,application/pdf",multiple:!0,onChange:y=>{$(Array.from(y.target.files??[]))},render:({openFileDialog:y})=>(0,E.jsx)(X.Button,{variant:"primary",disabled:R,isBusy:R,onClick:y,children:"Add Media File"})}),children:(0,E.jsxs)("div",{className:"spacepress-schema-media-surface",children:[P&&(0,E.jsx)(X.DropZone,{label:"Drop files to upload",onFilesDrop:y=>$(y)}),m&&(0,E.jsx)(X.Notice,{status:"error",isDismissible:!0,onRemove:()=>k(""),children:m}),M.kind!=="ready"?(0,E.jsx)(Je,{state:M}):(0,E.jsx)(ia,{showLayoutSwitcher:!0,data:M.value.rows,fields:L,view:o,actions:C,onChangeView:y=>l({...y,page:y.search!==a||y.perPage!==d?1:y.page}),onReset:f?()=>{u(),i({page:1,search:a})}:!1,getItemId:y=>String(y.id),defaultLayouts:s,paginationInfo:{totalItems:M.value.total,totalPages:Math.max(1,Math.ceil(M.value.total/d))}})]})})}function pa(e){return e&&typeof e=="object"&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"?{x:e.x,y:e.y}:{x:.5,y:.5}}function Qr(){let{id:e}=aa({from:"/media/$id"}),t=Me(async()=>{let[n,a]=await Promise.all([(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=edit`}).catch(()=>(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=view`})),(0,Pe.default)(He(`/media/${encodeURIComponent(e)}`))]);return{core:w(n),sp:w(hn(a))}},[e]);return(0,E.jsx)(kn,{title:"Media details",breadcrumbs:(0,E.jsx)(it,{className:"spacepress-schema-back",to:"/media",children:"Back to Media"}),contentWidth:"constrained",children:t.kind!=="ready"?(0,E.jsx)(Je,{state:t}):(0,E.jsx)(fa,{id:e,core:t.value.core,sp:t.value.sp},e)})}function fa({id:e,core:t,sp:n}){let[a,r]=(0,U.useState)(g(n.alt)??""),[s,i]=(0,U.useState)(pa(n.focal)),[o,l]=(0,U.useState)(g(w(t.title).raw)??(0,wt.decodeEntities)(g(w(t.title).rendered)??"")),[f,u]=(0,U.useState)(g(w(t.caption).raw)??(0,wt.decodeEntities)(g(w(t.caption).rendered)??"")),[d,v]=(0,U.useState)(!1),[N,R]=(0,U.useState)(""),[x,m]=(0,U.useState)(""),[k,P]=(0,U.useState)(!1),S=wn(),$="raw"in w(t.title),M=Y("editor",ye().role),[I,C]=(0,U.useState)({alt:a,point:s}),[L,y]=(0,U.useState)({title:o,caption:f}),[j,O]=(0,U.useState)(!1),B=(0,U.useRef)(!1),J=(0,U.useRef)(!1),Q=M&&(a!==I.alt||s.x!==I.point.x||s.y!==I.point.y),ee=$&&(o!==L.title||f!==L.caption),A=(0,U.useCallback)(async(H,$e)=>{if(B.current)throw new Error("A save is already in progress.");B.current=!0,v(!0),R(""),m("");try{await H(),m($e)}catch(me){throw R(rt(me)),me}finally{B.current=!1,v(!1)}},[]),ae=(0,U.useCallback)(async()=>{if(!M)throw new Error("Media cannot be edited.");let H={alt:a,point:s};await(0,Pe.default)({...He(`/media/${encodeURIComponent(e)}`),method:"PATCH",data:{alt:H.alt,focal:H.point}}),C(H)},[M,e,a,s]),oe=(0,U.useCallback)(async()=>{if(!$)throw new Error("Caption and title cannot be edited.");let H={title:o,caption:f};await(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}`,method:"POST",data:H}),y(H)},[$,e,o,f]),se=(0,U.useCallback)(()=>A(async()=>{Q&&await ae(),ee&&await oe()},"Media saved."),[A,Q,ee,ae,oe]),te=oa({dirty:!j&&(Q||ee),valid:!0,saving:d,save:se});return(0,U.useEffect)(()=>{!j||!te||te.dirty||te.saving||J.current||(J.current=!0,S({to:"/media"}).catch(H=>R(rt(H))))},[j,te,S]),(0,E.jsxs)("div",{className:"spacepress-schema-form",children:[N&&(0,E.jsx)(X.Notice,{status:"error",isDismissible:!1,children:N}),x&&(0,E.jsx)(X.Notice,{status:"success",isDismissible:!1,children:x}),g(t.media_type)==="image"&&(0,E.jsx)("img",{className:"spacepress-schema-media-preview",src:g(t.source_url),alt:a}),$&&g(t.media_type)==="image"&&(0,E.jsx)(it,{to:`/types/attachment/edit/${encodeURIComponent(e)}`,children:"Edit image"}),(0,E.jsxs)("form",{onSubmit:H=>{H.preventDefault(),A(ae,"Media saved.").catch(()=>{})},children:[(0,E.jsx)(X.TextControl,{label:"Alt text",value:a,onChange:r,disabled:!M||d||j}),M&&g(t.media_type)==="image"&&(0,E.jsx)(X.FocalPointPicker,{label:"Focal point",url:g(t.source_url)??"",value:s,onChange:i}),(0,E.jsx)(X.Button,{type:"submit",variant:"primary",disabled:!M||d||j,children:"Save media"})]}),(0,E.jsxs)("form",{className:"spacepress-schema-caption-form",onSubmit:H=>{H.preventDefault(),A(oe,"Caption and title saved.").catch(()=>{})},children:[(0,E.jsx)("h2",{children:"Caption and title"}),(0,E.jsx)("p",{children:"These fields use WordPress permissions."}),(0,E.jsx)(X.TextControl,{label:"Title",value:o,onChange:l,disabled:!$||d||j}),(0,E.jsx)(X.TextareaControl,{label:"Caption",value:f,onChange:u,disabled:!$||d||j}),(0,E.jsx)(X.Button,{type:"submit",variant:"secondary",disabled:!$||d||j,children:"Save caption and title"})]}),M&&(0,E.jsx)("div",{className:"spacepress-schema-caption-form",children:k?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("p",{children:"Delete this file permanently? References to it will be cleared."}),(0,E.jsx)(X.Button,{variant:"primary",isDestructive:!0,disabled:d,onClick:()=>{A(async()=>{await(0,Pe.default)({...He(`/media/${encodeURIComponent(e)}`),method:"DELETE"}),O(!0)},"Deleted.").catch(()=>{})},children:"Confirm delete"}),(0,E.jsx)(X.Button,{variant:"tertiary",onClick:()=>P(!1),children:"Cancel"})]}):(0,E.jsx)(X.Button,{variant:"tertiary",isDestructive:!0,onClick:()=>P(!0),children:"Delete media"})})]})}export{Pr as CollectionList,$r as DocumentForm,Oe as EditingObjects,gr as Fields,Lr as GlobalDocument,Dr as Globals,Je as Loading,Qr as MediaDocument,Xr as MediaLibrary,Er as NewDocument,Sr as Overview,Ar as PlainDocument,Y as allowed,He as api,ye as bootstrap,nr as collectionForPostType,Yn as collectionSpec,Ze as columns,ut as decodeHtmlEntities,et as defaultListColumns,Te as defaults,cr as entityEditorPath,ar as fromNative,ne as getAdminClient,Mt as hasUnconsumedInlineSchema,pe as isRow,we as label,ur as list,ge as map,Bt as markInitialInlineSchemaConsumed,rt as message,Tt as native,or as nativeEditor,w as object,dt as parseDescribedSchema,Pt as parseSchema,sr as read,dr as remove,er as resetSchemaCache,lr as response,ir as save,tr as schema,ft as screenCollectionSpec,Fe as singularLabel,Qe as strings,$t as stripHtml,Qa as target,g as text,rr as toNative,hn as unwrap,hr as useFieldDrafts,Me as useLoad,Ye as visible};
