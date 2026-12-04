import '__i18n__';
var bn=Object.create;var Ut=Object.defineProperty;var yn=Object.getOwnPropertyDescriptor;var vn=Object.getOwnPropertyNames;var xn=Object.getPrototypeOf,wn=Object.prototype.hasOwnProperty;var Te=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var kn=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of vn(t))!wn.call(e,r)&&r!==n&&Ut(e,r,{get:()=>t[r],enumerable:!(a=yn(t,r))||a.enumerable});return e};var B=(e,t,n)=>(n=e!=null?bn(xn(e)):{},kn(t||!e||!e.__esModule?Ut(n,"default",{value:e,enumerable:!0}):n,e));var te=Te((ta,_t)=>{"use strict";_t.exports=window.ReactJSXRuntime});var Re=Te((na,It)=>{"use strict";It.exports=window.React});var Ct=Te((Aa,en)=>{"use strict";en.exports=window.wp.apiFetch});var rn=Te((gr,an)=>{"use strict";an.exports=window.wp.htmlEntities});var ct=Te((br,sn)=>{"use strict";sn.exports=window.wp.primitives});var ln=Te((Sr,on)=>{"use strict";on.exports=window.wp.components});var je=class{created=new WeakSet;keys=new WeakMap;next=0;isNew(t){return this.created.has(t)}mark(t){this.created.add(t)}key(t){let n=this.keys.get(t);return n===void 0&&(n=this.next++,this.keys.set(t,n)),n}replace(t,n){this.isNew(t)&&this.mark(n),this.keys.set(n,this.key(t))}};function ae(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function N(e){if(!ae(e))throw new Error("Expected an object from the API.");return e}function ue(e){return Array.isArray(e)&&e.length===0?{}:N(e)}function f(e){return typeof e=="string"?e:void 0}function qe(e){if(typeof e!="string")return;let t=e.trim();if(!(!t||/[\u0000-\u001f\u007f]/.test(t))){if(t.startsWith("/"))return t.startsWith("//")||t.startsWith("/\\")?void 0:t;try{let n=new URL(t);if(n.protocol==="http:"||n.protocol==="https:")return t}catch{return}}}function Je(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function bt(e){return typeof e=="string"||typeof e=="boolean"?e:void 0}function Nn(e){if(e==null)return;let t=N(e),n=f(t.collection),a=f(t.column);if(!n||!a)throw new Error("Missing referenced collection or column.");return{collection:n,column:a}}function Ke(e){return Object.fromEntries(Object.entries(ue(e)).map(([t,n])=>{let a=N(n),r=a.access?N(a.access):{},s=a.default?N(a.default):{},i=ae(a.ui)?a.ui:{};return[t,{type:f(a.type)??"text",label:f(a.label)??f(i.label)??ve(t),help:f(a.help)??f(i.help)??f(a.description)??"",required:a.notNull===!0&&a.default===void 0&&a.autoIncrement!==!0,generated:a.autoIncrement===!0||a.onUpdate!==void 0||s.now===!0||s.fn!==void 0,multiple:a.multiple===!0,multiline:a.multiline===!0,options:Je(a.enum),fields:a.fields?Ke(a.fields):{},layouts:a.layouts?Object.fromEntries(Object.entries(N(a.layouts)).map(([o,l])=>[o,Ke(l)])):{},bucket:f(a.bucket),reference:Nn(a.references),showIf:a.showIf?N(a.showIf):void 0,read:bt(r.read),create:bt(r.create),write:bt(r.update),initial:s.value}]}))}function Cn(e){if(!ae(e))return;let t={},n=f(e.icon);n&&(t.icon=n);let a=f(e.singularLabel);a&&(t.singularLabel=a);let r=f(e.description);r&&(t.description=r);let s=f(e.group);s&&(t.group=s);let i=Je(e.defaultColumns);return i.length&&(t.defaultColumns=i),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Sn(e){if(!ae(e))return;let t={},n=f(e.icon);n&&(t.icon=n);let a=f(e.description);a&&(t.description=a);let r=f(e.group);return r&&(t.group=r),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function vt(e){let t=N(e);return{collections:Object.fromEntries(Object.entries(ue(t.collections)).map(([n,a])=>{let r=N(a);return[n,{name:n,label:f(r.label)??ve(n),columns:Ke(r.columns),primaryKey:f(r.primaryKey)??"id",title:f(r.title),content:f(r.content),slug:f(r.slug),excerpt:f(r.excerpt),storage:f(r.storage)??f(r.kind),kindType:f(r.type),route:f(r.route),ui:Cn(r.ui),access:ue(r.access)}]})),globals:Object.fromEntries(Object.entries(ue(t.globals)).map(([n,a])=>{let r=N(a);return[n,{label:f(r.label)??ve(n),fields:Ke(r.fields),ui:Sn(r.ui),access:ue(r.access)}]}))}}var Rn=new Set(["post","users","table","taxonomy"]);function nt(e){let t=N(e),n="data"in t?N(t.data):t;if("collections"in n&&!("kinds"in n))return vt(n);let a=ue(n.kinds),r=Object.fromEntries(Object.entries(a).filter(([,s])=>{let i=N(s);return Rn.has(String(i.type))&&i.columns!==void 0}));return vt({...n,collections:r})}function ve(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Le(e){if(e.ui?.singularLabel)return e.ui.singularLabel;let t=e.label.trim();if(!t)return"Record";let n=t.split(/\s+/),a=n[n.length-1]??"",r=a;return/[^aeiou]ies$/i.test(a)&&a.length>3?r=a.slice(0,-3)+(a.endsWith("IES")?"Y":"y"):/(ses|xes|zes|ches|shes)$/i.test(a)&&a.length>4?r=a.slice(0,-2):/s$/i.test(a)&&!/(ss|us|is)$/i.test(a)&&a.length>2&&(r=a.slice(0,-1)),n[n.length-1]=r,n.join(" ")}var Pn=new Set(["richText","blocks","repeater","group","json","mediaList","media"]);function Ge(e,t){if(e.ui?.defaultColumns?.length)return e.ui.defaultColumns.filter(r=>r!==t&&r in e.columns);let n=Object.entries(e.columns).filter(([r,s])=>!(r===t||r===e.primaryKey||r===e.content||r===e.excerpt||Pn.has(s.type)||s.multiline)),a=(r,s)=>r==="status"?0:r===e.slug||r==="slug"?1:s.options.length>0||s.type==="enum"?2:s.type==="boolean"?3:s.type==="date"||s.type==="timestamp"||s.type==="datetime"?4:s.reference?5:s.type==="integer"||s.type==="number"||s.type==="email"||s.type==="url"?6:7;return[...n].sort(([r,s],[i,o])=>a(r,s)-a(i,o)).slice(0,4).map(([r])=>r)}function xt(e){return e.replace(/<!--[\s\S]*?-->/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}var $n={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026"};function at(e){return e.includes("&")?e.replace(/&(?:#x([0-9a-f]+)|#([0-9]+)|([a-z]+));/gi,(t,n,a,r)=>{if(n){let s=Number.parseInt(n,16);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}if(a){let s=Number.parseInt(a,10);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}return r?$n[r.toLowerCase()]??t:t}):e}var yt=["guest","subscriber","author","editor","admin"];function K(e,t){return e===!1?!1:typeof e!="string"||!yt.includes(e)||yt.indexOf(t)>=yt.indexOf(e)}function Ee(e,t=()=>!0){return Object.fromEntries(Object.entries(e).filter(([,n])=>!n.generated&&n.initial!==void 0&&t(n)).map(([n,a])=>[n,a.initial]))}function He(e,t){return e?Object.entries(e).every(([n,a])=>{if((n==="OR"||n==="AND")&&Array.isArray(a))return n==="OR"?a.some(s=>He(N(s),t)):a.every(s=>He(N(s),t));let r=t[n];return a&&typeof a=="object"&&!Array.isArray(a)?Object.entries(a).every(([s,i])=>{switch(s){case"eq":return r===i;case"ne":return r!==i;case"in":return Array.isArray(i)&&i.includes(r);case"notIn":return Array.isArray(i)&&!i.includes(r);case"isNull":return r==null===i;case"isNotNull":return r!=null===i;case"gt":return typeof r=="number"&&typeof i=="number"&&r>i;case"gte":return typeof r=="number"&&typeof i=="number"&&r>=i;case"lt":return typeof r=="number"&&typeof i=="number"&&r<i;case"lte":return typeof r=="number"&&typeof i=="number"&&r<=i;default:return!1}}):r===a}):!0}var Be=class extends Error{status;code;pointer;body;constructor(t,n){if(super(ce(n)),this.name="AdminApiError",this.status=t,this.body=n,ae(n)){this.code=f(n.code);let a=ae(n.data)?n.data:{};this.pointer=f(n.pointer)??f(a.pointer)}}};function ce(e){if(e instanceof Error)return e.message;try{let t=N(e),n=ae(t.data)?t.data:{};return[f(t.detail)??f(t.message)??"Request failed.",f(t.pointer)??f(n.pointer)].filter(Boolean).join(" ")||"Request failed."}catch{return"Request failed."}}function Se(e){return ae(e)&&"data"in e?e.data:e}function Dn(e,t){let n=t.toLowerCase();for(let[a,r]of Object.entries(e))if(a.toLowerCase()===n)return r}var rt=class{transport;apiPrefix;currentRole;nativeMap;inferNativePostEditor;readable;schemaPromise=null;rolePromise=null;constructor(t){if(this.transport=t.transport,this.apiPrefix=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),this.currentRole=t.role??"subscriber",this.nativeMap=t.native??{},this.inferNativePostEditor=t.inferNativePostEditor??!1,this.readable=t.readable,t.initialSchema!==void 0)try{this.schemaPromise=Promise.resolve(nt(t.initialSchema))}catch{this.schemaPromise=null}}get role(){return this.currentRole}setRole(t){this.currentRole=t}nativeConfig(t){return this.nativeMap[t]}collectionForPostType(t){return Object.entries(this.nativeMap).find(([,n])=>n.postType===t)?.[0]??t}resetSchemaCache(){this.schemaPromise=null}async resolveRole(){return this.rolePromise?this.rolePromise:(this.rolePromise=this.requestJson({path:`${this.apiPrefix}/me`}).then(t=>{let n=N(Se(t)),a=f(n.role);return a&&(this.currentRole=a),this.currentRole}).catch(()=>this.currentRole),this.rolePromise)}async requestRaw(t){let n=await this.transport.request(t);if(n.status<200||n.status>=300)throw new Be(n.status,n.body);return n}async requestJson(t){return(await this.requestRaw(t)).body}async schema(){if(this.schemaPromise)return this.schemaPromise;let t=this.requestJson({path:this.apiPrefix}).then(n=>nt(n)).catch(n=>{throw this.schemaPromise===t&&(this.schemaPromise=null),n});return this.schemaPromise=t,t}async collectionSpec(t){let n=(await this.schema()).collections[t];if(!n)throw new Error("Collection not found.");return n}targetPath(t,n=""){let a=this.nativeConfig(t);return a?`${a.path}${n}`:`${this.apiPrefix}/${encodeURIComponent(t)}${n}`}fromNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r=N(n),s=Object.fromEntries(Object.entries(ue(r.meta??{})).filter(([o])=>o in t.columns&&!(o in a)&&o!==t.primaryKey&&![t.title,t.content,t.slug,t.excerpt,"status","publishedAt"].includes(o)));for(let[o,l]of Object.entries(a))o in t.columns&&l in r&&(s[o]=r[l]);let i=(o,l,u=!1)=>{if(!l||!(o in r))return;let g=r[o];if(g&&typeof g=="object"){let d=N(g);d.raw!==void 0?s[l]=d.raw:typeof d.rendered=="string"?s[l]=u?at(d.rendered):d.rendered:s[l]=d.rendered}else s[l]=g};return i("id",t.primaryKey),i("title",t.title,!0),i("content",t.content,!1),i("slug",t.slug,!0),i("excerpt",t.excerpt,!0),i("status","status"),i("date_gmt","publishedAt"),typeof r.modified_gmt=="string"&&r.modified_gmt&&(s._modified=r.modified_gmt),typeof r.link=="string"&&r.link&&(s._link=r.link),s.status==="publish"&&(s.status="published"),s.status==="future"&&(s.status="scheduled"),s}toNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r={},s={};for(let[i,o]of Object.entries(n))i!==t.primaryKey&&(i in a?r[a[i]]=o:i===t.title?r.title=o:i===t.content?r.content=o:i===t.slug?r.slug=o:i===t.excerpt?r.excerpt=o:i==="status"?r.status=o==="published"?"publish":o==="scheduled"?"future":o:i==="publishedAt"?r.date_gmt=o:s[i]=o);return Object.keys(s).length&&(r.meta=s),r}usesNativeEditor(t,n,a){let r=this.currentRole,s=o=>(o===void 0||o===!0||o==="anyone"||typeof o=="string"&&["guest","subscriber","author","editor","admin"].includes(o))&&K(o,r);return!!((!!this.nativeConfig(t.name)||this.inferNativePostEditor&&t.kindType==="post"&&typeof t.route=="string"&&t.route.startsWith("/wp/v2/")&&s(t.access.update))&&t.content&&a&&[t.content,t.title,t.slug,"status","publishedAt"].every(o=>!o||!t.columns[o]||o in n&&s(t.columns[o].write)))}async list(t,n){let a=new URLSearchParams,r=!!this.nativeConfig(t.name);if(r){a.set("context","view");let w=t.columns.status?.options??[],x=k=>k==="published"?"publish":k==="scheduled"?"future":k;n.status&&n.status!=="all"?a.set("status",x(n.status)):w.length&&K(t.access.update,this.currentRole)&&["author","editor","admin"].includes(this.currentRole)&&a.set("status",w.map(x).join(",")),a.set("per_page",String(n.perPage)),a.set("page",String(n.page)),n.search&&a.set("search",n.search),n.orderBy&&a.set("orderby",n.orderBy===t.title?"title":n.orderBy==="_modified"?"modified":"id"),a.set("order",n.direction??"desc")}else{a.set("limit",String(n.perPage+1)),a.set("offset",String((n.page-1)*n.perPage));let w={};n.search&&t.title&&(w[t.title]={like:`%${n.search}%`}),n.status&&n.status!=="all"&&"status"in t.columns&&(w.status=n.status),Object.keys(w).length&&a.set("where",JSON.stringify(w)),n.orderBy&&a.set("orderBy",`${n.direction==="asc"?"":"-"}${n.orderBy}`)}let s=await this.requestRaw({path:this.targetPath(t.name,`?${a}`),...r?{needsHeaders:!0}:{}}),i=!r&&ae(s.body)?s.body:null,o=i?f(i.cursor)??f(i.nextCursor):void 0,l=r?s.body:Se(s.body);if(!Array.isArray(l))throw new Error("Expected a list from the API.");let u=Dn(s.headers,"X-WP-Total"),g=i&&typeof i.total=="number"&&Number.isFinite(i.total)?i.total:void 0,d=r?u!==void 0?Number(u):void 0:g;return{hasMore:!!o||l.length>n.perPage,rows:l.slice(0,n.perPage).map(w=>r?this.fromNative(t,w):N(w)),total:typeof d=="number"&&Number.isFinite(d)?d:void 0}}async read(t,n){let a=`/${encodeURIComponent(n)}`,r=K(t.access.update,this.currentRole),s=this.nativeConfig(t.name);if(!s){let l=await this.requestJson({path:this.targetPath(t.name,a)});return{row:N(Se(l)),editable:r}}let i=`${s.path}${a}`,o;try{o=await this.requestJson({path:`${i}?context=${r?"edit":"view"}`})}catch(l){let u=l instanceof Be?l.status:void 0;if(!r||u!==401&&u!==403)throw l;o=await this.requestJson({path:`${i}?context=view`}),r=!1}return{row:this.fromNative(t,o),editable:r}}async save(t,n,a){let r=!!this.nativeConfig(t.name),s=await this.requestJson({path:this.targetPath(t.name,a?`/${encodeURIComponent(a)}`:""),method:a&&!r?"PATCH":"POST",body:r?this.toNative(t,n):n});return r?this.fromNative(t,s):N(Se(s))}async remove(t,n){await this.requestRaw({path:this.targetPath(t.name,`/${encodeURIComponent(n)}`),method:"DELETE"})}async readGlobal(t){let n=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`});return N(Se(n))}async saveGlobal(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`,method:"PATCH",body:n});return N(Se(a))}async searchMedia(t){let n=await this.requestJson({path:`/wp/v2/media?per_page=30&search=${encodeURIComponent(t)}`});if(!Array.isArray(n))throw new Error("Expected media results.");return n.map(a=>{let r=N(a),s=ae(r.title)?r.title:{},i=f(s.rendered);return{value:String(r.id),label:i?at(i):`#${String(r.id)}`}})}async getFile(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}/${encodeURIComponent(String(n))}`});return N(Se(a))}async uploadFile(t,n){let a=new FormData;a.append("file",n);let r=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}`,method:"POST",formData:a});return N(Se(r))}};function zt(e,t){let n=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),a=t.apiBaseUrl.replace(/\/+$/,"");return{request:async r=>{let i={...r.path===n||r.path.startsWith(`${n}/`)||r.path.startsWith(`${n}?`)?{url:`${a}${r.path.slice(n.length)}`}:{path:r.path},method:r.method,data:r.formData?void 0:r.body,body:r.formData,signal:r.signal};r.needsHeaders&&(i.parse=!1);try{let o=await e(i);if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((g,d)=>{l[d]=g});let u=o.status===204?null:await o.json().catch(()=>null);return{status:o.status,headers:l,body:u}}return{status:200,headers:{},body:o}}catch(o){if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((g,d)=>{l[d]=g});let u=await o.json().catch(()=>({message:o.statusText||"Request failed."}));return{status:o.status,headers:l,body:u}}if(ae(o)){let l=ae(o.data)?o.data:{},u=Number(o.status??l.status);if(Number.isFinite(u)&&u>=400&&u<600)return{status:u,headers:{},body:o}}throw o}}}}var Pe=B(te(),1),$e=B(Re(),1);function pe(e,t){let[n,a]=(0,$e.useState)({kind:"loading"});return(0,$e.useEffect)(()=>{let r=!0;return a({kind:"loading"}),e().then(s=>{r&&a({kind:"ready",value:s})},s=>{r&&a({kind:"error",message:ce(s),error:s})}),()=>{r=!1}},t),n}var Vt=(0,$e.createContext)(null);function xe({client:e,children:t}){return(0,Pe.jsx)(Vt.Provider,{value:e,children:t})}function re(){let e=(0,$e.useContext)(Vt);if(!e)throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");return e}function ke({state:e}){return e.kind==="error"?(0,Pe.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,Pe.jsx)("span",{children:e.message})}):(0,Pe.jsxs)("div",{role:"status",className:"sp-ui-loading",children:[(0,Pe.jsx)("span",{className:"sp-ui-spinner","aria-hidden":"true"}),(0,Pe.jsx)("span",{children:"Loading\u2026"})]})}var p=B(te(),1),M=B(Re(),1);function De(e){return typeof e=="string"||typeof e=="number"?String(e):""}function Ht(e,t,n,a,r,s=[]){return Object.entries(e).filter(([i,o])=>!s.includes(i)&&!o.generated&&(n?i in t:K(a==="create"?o.create:o.read,r))&&He(o.showIf,t))}function qt(e,t,n,a){let r=n.type==="blocks"?`${encodeURIComponent(f(t.layout)??Object.keys(n.layouts)[0]??"")}/`:"";return`${e}/${a.key(t)}/${r}`}function wt(e,t=new Set,n=e.editing===!1?"create":"update"){let{fields:a,values:r,objects:s,editing:i=!0,omit:o,path:l="",role:u="subscriber"}=e;for(let[g,d]of Ht(a,r,i,n,u,o)){let w=`${l}${g}`,x=r[g];if(d.type==="json")t.add(w);else if(d.type==="group"){let k=x!=null&&typeof x=="object"&&!Array.isArray(x)?N(x):{};wt({fields:d.fields,values:k,objects:s,editing:i&&x!=null&&!s.isNew(k),path:`${w}/`,role:u},t,n)}else if((d.type==="repeater"||d.type==="blocks")&&Array.isArray(x))for(let k of x){let C=N(k),v=f(C.layout)??Object.keys(d.layouts)[0]??"";wt({fields:d.type==="blocks"?d.layouts[v]??{}:d.fields,values:C,objects:s,editing:i&&!s.isNew(C),path:qt(w,C,d,s),role:u},t,n)}}return t}function We(e){let[t,n]=(0,M.useState)(()=>new Map),a=e?wt(e):void 0,r=a?new Map([...t].filter(([i])=>a.has(i))):t;(0,M.useLayoutEffect)(()=>{r.size!==t.size&&n(r)},[r,t]);let s=(0,M.useCallback)((i,o)=>{n(l=>{let u=new Map(l);return o===void 0?u.delete(i):u.set(i,o),u})},[]);return{drafts:r,change:s,valid:r.size===0}}var kt=(0,M.createContext)(null);function Kt({column:e,value:t,onChange:n,disabled:a}){let r=re(),[s,i]=(0,M.useState)(""),[o,l]=(0,M.useState)(!1),[u,g]=(0,M.useState)(!1),[d,w]=(0,M.useState)(-1),x=(0,M.useId)(),k=(0,M.useId)(),C=pe(async()=>{if(e.reference){let y=e.reference,P=await r.collectionSpec(y.collection);return(await r.list(P,{page:1,perPage:30,search:s})).rows.flatMap(D=>{let O=D[y.column];return typeof O!="string"&&typeof O!="number"?[]:[{value:String(O),label:P.title&&D[P.title]!=null?De(D[P.title]):`#${De(D[P.primaryKey])}`}]})}return r.searchMedia(s)},[r,e.reference?.collection,e.reference?.column,s]),v=De(t),S=C.kind==="ready"?C.value:[],$=t!=null&&!S.some(y=>y.value===v)?[{value:v,label:`#${v} (current)`},...S]:S,U=$.find(y=>y.value===v),A=u?s:t==null?"":U?.label??`#${v} (current)`,T=y=>y===""?null:e.type==="integer"||e.type==="media"||e.type==="mediaList"?Number(y):y,q=y=>{n(T(y.value)),g(!1),i(""),l(!1),w(-1)};return(0,p.jsxs)("div",{className:"sp-ui-field sp-ui-combobox-field",children:[(0,p.jsx)("label",{className:"sp-ui-label",htmlFor:x,children:e.label}),(0,p.jsxs)("div",{className:"sp-ui-combobox",children:[(0,p.jsx)("input",{id:x,type:"text",role:"combobox",className:"sp-ui-input","aria-autocomplete":"list","aria-expanded":o,"aria-controls":k,"aria-activedescendant":o&&d>=0&&d<$.length?`${k}-opt-${d}`:void 0,placeholder:`Search ${e.label.toLowerCase()}\u2026`,disabled:a,value:A,onFocus:()=>{a||l(!0)},onBlur:()=>{l(!1),g(!1),i(""),w(-1)},onChange:y=>{let P=y.target.value;g(!0),i(P),l(!0),w(0),P===""&&n(null)},onKeyDown:y=>{if(y.key==="ArrowDown")y.preventDefault(),l(!0),w(P=>$.length?(P+1)%$.length:-1);else if(y.key==="ArrowUp")y.preventDefault(),l(!0),w(P=>$.length?P<=0?$.length-1:P-1:-1);else if(y.key==="Enter"&&o){if(y.preventDefault(),d>=0&&d<$.length){let P=$[d];P&&q(P)}}else y.key==="Escape"&&(l(!1),g(!1),i(""),w(-1))}}),t!=null&&!a?(0,p.jsx)("button",{type:"button",className:"sp-ui-combobox-clear","aria-label":`Clear ${e.label}`,onMouseDown:y=>y.preventDefault(),onClick:()=>{n(null),g(!1),i(""),l(!1)},children:"\xD7"}):null,o?(0,p.jsx)("ul",{id:k,role:"listbox","aria-label":e.label,className:"sp-ui-combobox-list",children:$.length===0?(0,p.jsx)("li",{className:"sp-ui-combobox-empty",children:C.kind==="loading"?"Searching\u2026":"No matching records"}):$.map((y,P)=>(0,p.jsx)("li",{id:`${k}-opt-${P}`,role:"option","aria-selected":y.value===v,className:`sp-ui-combobox-option${y.value===v?" is-selected":""}${P===d?" is-active":""}`,onMouseDown:b=>b.preventDefault(),onMouseEnter:()=>w(P),onClick:()=>q(y),children:y.label},y.value))}):null]}),(0,p.jsx)("p",{className:"sp-ui-help",children:e.help||"Search readable records. Clear to remove the reference."}),C.kind==="error"?(0,p.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,p.jsx)("span",{children:C.message})}):null]})}function jn({column:e,value:t,onChange:n,disabled:a}){let r=re(),[s,i]=(0,M.useState)(!1),[o,l]=(0,M.useState)(""),u=e.bucket??"",g=(0,M.useId)(),d=(0,M.useRef)(null),w=pe(async()=>t==null?null:r.getFile(u,String(t)),[r,u,t]),x=w.kind==="ready"&&w.value?qe(w.value.url):void 0,k=w.kind==="ready"&&w.value?f(w.value.filename)??`File #${String(t)}`:void 0;return(0,p.jsxs)("fieldset",{className:"sp-ui-fieldset",disabled:a||s,children:[(0,p.jsx)("legend",{children:e.label}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null,k?(0,p.jsx)("p",{className:"sp-ui-help",children:x?(0,p.jsx)("a",{href:x,target:"_blank",rel:"noopener noreferrer",children:k}):(0,p.jsx)("span",{children:k})}):null,w.kind==="error"?(0,p.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,p.jsx)("span",{children:w.message})}):null,o?(0,p.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,p.jsx)("span",{children:o})}):null,(0,p.jsxs)("div",{className:"sp-ui-form-actions",children:[(0,p.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a||s,onClick:()=>d.current?.click(),children:s?"Uploading\u2026":t==null?"Upload file":"Replace file"}),(0,p.jsx)("input",{ref:d,id:g,type:"file",tabIndex:-1,"aria-hidden":"true",className:"sp-ui-sr-only",disabled:a||s,onChange:C=>{let v=C.target.files?.[0];v&&(C.target.value="",i(!0),l(""),r.uploadFile(u,v).then(S=>{if(typeof S.id!="number")throw new Error("The upload returned no file identity.");n(S.id)}).catch(S=>l(ce(S))).finally(()=>i(!1)))}}),t!=null?(0,p.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost",disabled:a||s,onClick:()=>n(null),children:"Clear reference"}):null]})]})}function Ln({column:e,value:t,onChange:n,disabled:a,path:r}){let s=(0,M.useContext)(kt)?.validation,i=JSON.stringify(t??null),[o,l]=(0,M.useState)(()=>({value:i,source:JSON.stringify(t??null,null,2)}));o.value!==i&&l({value:i,source:JSON.stringify(t??null,null,2)});let u=s?.drafts.get(r)??(o.value===i?o.source:JSON.stringify(t??null,null,2)),g=s?.drafts.has(r)??!1,d=(0,M.useId)();return(0,p.jsxs)("div",{className:"sp-ui-field sp-ui-json",children:[(0,p.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,p.jsx)("textarea",{id:d,className:"sp-ui-textarea is-mono",value:u,disabled:a,"aria-invalid":g,ref:w=>w?.setCustomValidity(g?"Enter valid JSON before saving.":""),rows:8,onChange:w=>{let x=w.target.value;try{let k=JSON.parse(x);l({value:JSON.stringify(k),source:x}),n(k),s?.change(r),w.target.setCustomValidity("")}catch{s?.change(r,x),w.target.setCustomValidity("Enter valid JSON before saving.")}}}),g?(0,p.jsx)("span",{role:"alert",className:"sp-ui-field-error",children:"Enter valid JSON before saving."}):null,(0,p.jsx)("p",{className:"sp-ui-help",children:e.help||"JSON value"})]})}function En({column:e,value:t,onChange:n,disabled:a,editing:r,objects:s,operation:i,role:o,path:l}){let u=(0,M.useId)(),g=x=>K(i==="create"?x.create:x.write,o);if(e.reference||e.type==="media")return(0,p.jsx)(Kt,{column:e,value:t,onChange:n,disabled:a});if(e.type==="group"){let x=t&&typeof t=="object"&&!Array.isArray(t)?N(t):{},k=r&&t!=null&&!(typeof t=="object"&&s.isNew(t));return(0,p.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,p.jsx)("legend",{children:e.label}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null,(0,p.jsx)(Me,{path:`${l}/`,fields:e.fields,values:x,onChange:(C,v)=>{let S={...x,[C]:v};s.replace(x,S),k||s.mark(S),n(S)},editing:k,disabled:a})]})}if(e.type==="repeater"||e.type==="blocks"||e.type==="mediaList"){let x=Array.isArray(t)?t:[],k=Object.keys(e.layouts);return(0,p.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,p.jsx)("legend",{children:e.label}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null,x.map((C,v)=>{let S=e.type==="mediaList"?{}:N(C),$=f(S.layout)??k[0]??"",U=e.type==="blocks"?e.layouts[$]??{}:e.fields,A=r&&!(C!==null&&typeof C=="object"&&s.isNew(C)),T=(y,P=!1)=>{y!==null&&typeof y=="object"&&(C!==null&&typeof C=="object"&&s.replace(C,y),(!A||P)&&s.mark(y)),n(x.map((b,D)=>D===v?y:b))},q=C!==null&&typeof C=="object"?`${s.key(C)}:${e.type==="blocks"?$:""}`:String(v);return(0,p.jsxs)("div",{className:"sp-ui-repeat-item",children:[e.type==="mediaList"?(0,p.jsx)(Kt,{column:{...e,type:"media",label:`${e.label} ${v+1}`},value:C,onChange:T,disabled:a}):(0,p.jsxs)(p.Fragment,{children:[e.type==="blocks"?(0,p.jsxs)("div",{className:"sp-ui-field",children:[(0,p.jsx)("label",{className:"sp-ui-label",htmlFor:`${u}-layout-${q}`,children:"Layout"}),(0,p.jsx)("select",{id:`${u}-layout-${q}`,className:"sp-ui-select",value:$,disabled:a,onChange:y=>{let P=y.target.value;T({layout:P,...Ee(e.layouts[P]??{},g)},!0)},children:k.map(y=>(0,p.jsx)("option",{value:y,children:y},y))})]}):null,(0,p.jsx)(Me,{path:qt(l,S,e,s),fields:U,values:S,onChange:(y,P)=>T({...S,[y]:P}),editing:A,disabled:a})]}),(0,p.jsx)("div",{children:(0,p.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",disabled:a,onClick:()=>n(x.filter((y,P)=>P!==v)),children:["Remove ",v+1]})})]},q)}),(0,p.jsx)("div",{children:(0,p.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a,onClick:()=>{let C=k[0]??"",v=e.type==="mediaList"?null:e.type==="blocks"?{layout:C,...Ee(e.layouts[C]??{},g)}:Ee(e.fields,g);v&&s.mark(v),n([...x,v])},children:["Add ",e.label]})})]})}if(e.options.length)return(0,p.jsxs)("div",{className:"sp-ui-field",children:[(0,p.jsx)("label",{className:"sp-ui-label",htmlFor:u,children:e.label}),(0,p.jsxs)("select",{id:u,className:"sp-ui-select",multiple:e.multiple,required:!e.multiple&&e.required,value:e.multiple?Array.isArray(t)?t.map(De):[]:De(t),disabled:a,onChange:x=>{e.multiple?n([...x.target.selectedOptions].map(k=>k.value)):n(x.target.value)},children:[e.multiple?null:(0,p.jsx)("option",{value:"",children:"\u2014"}),e.options.map(x=>(0,p.jsx)("option",{value:x,children:x},x))]}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="boolean")return(0,p.jsxs)("div",{className:"sp-ui-field",children:[(0,p.jsxs)("label",{className:"sp-ui-toggle-row",htmlFor:u,children:[(0,p.jsx)("input",{id:u,type:"checkbox",className:"sp-ui-toggle",checked:t===!0||t===1,disabled:a,onChange:x=>n(x.target.checked)}),(0,p.jsx)("span",{className:"sp-ui-label",children:e.label})]}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="file")return(0,p.jsx)(jn,{column:e,value:t,onChange:n,disabled:a});if(e.type==="json")return(0,p.jsx)(Ln,{path:l,column:e,value:t,onChange:n,disabled:a});if(e.multiline||e.type==="richText")return(0,p.jsxs)("div",{className:"sp-ui-field",children:[(0,p.jsx)("label",{className:"sp-ui-label",htmlFor:u,children:e.label}),(0,p.jsx)("textarea",{id:u,className:"sp-ui-textarea",value:De(t),disabled:a,required:e.required,onChange:x=>n(x.target.value)}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});let d=e.type==="integer"||e.type==="real"?"number":e.type==="email"?"email":e.type==="url"?"url":e.type==="date"?"date":e.type==="timestamp"?"datetime-local":"text",w=d==="datetime-local"?De(t).replace(/Z$/,"").slice(0,19):De(t);return(0,p.jsxs)("div",{className:"sp-ui-field",children:[(0,p.jsx)("label",{className:"sp-ui-label",htmlFor:u,children:e.label}),(0,p.jsx)("input",{id:u,type:d,className:"sp-ui-input",value:w,step:e.type==="real"?"any":e.type==="integer"?"1":void 0,required:e.required,disabled:a,onChange:x=>{let k=x.target.value;n(d==="number"?k===""?null:Number(k):d==="datetime-local"?k?`${k}Z`:null:k)}}),e.help?(0,p.jsx)("p",{className:"sp-ui-help",children:e.help}):null]})}function Me({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:u}){let g=re(),d=(0,M.useContext)(kt),w=u??d?.role??g.role,[x]=(0,M.useState)(()=>new je),k=i??x,C=We(d||o?void 0:{fields:e,values:t,objects:k,editing:a,omit:s,path:l,role:w}),S=d??{objects:k,operation:a?"update":"create",validation:o??C,role:w};return(0,p.jsx)(kt.Provider,{value:S,children:(0,p.jsx)("div",{className:"sp-ui-fields",children:Ht(e,t,a,S.operation,S.role,s).map(([$,U])=>(0,p.jsx)(En,{path:`${l}${$}`,column:U,value:t[$],onChange:A=>n($,A),disabled:r||!K(S.operation==="create"?U.create:U.write,S.role),editing:a,objects:S.objects,operation:S.operation,role:S.role},$))})})}var we=B(te(),1),z=B(Re(),1);function Ue({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o,onChangeState:l}){let u=re(),[g,d]=(0,z.useState)(t),[w,x]=(0,z.useState)({}),[k,C]=(0,z.useState)(""),[v,S]=(0,z.useState)(!1),[$,U]=(0,z.useState)(!1),[A,T]=(0,z.useState)(null),[q]=(0,z.useState)(()=>new je),y=We({fields:e,values:g,objects:q,editing:n,omit:a,role:u.role}),P=Object.keys(w).length>0,b=(0,z.useRef)(!1),D=(0,z.useRef)(s);D.current=s;let O=(0,z.useRef)(r);O.current=r;let se=(0,z.useRef)(y.valid);se.current=y.valid;let ge=(0,z.useRef)(n);ge.current=n;let ne=(0,z.useRef)(w);ne.current=w;let oe=(0,z.useRef)(g);oe.current=g;let Z=(0,z.useRef)(l);Z.current=l;let le=(0,z.useRef)(o);le.current=o;let fe=(0,z.useRef)(null),be=(0,z.useCallback)(async()=>{if(O.current||!se.current)throw new Error("Fix errors before saving.");if(b.current)throw new Error("A save is already in progress.");b.current=!0,S(!0),C(""),U(!1);let _={...ne.current},F=ge.current?_:{...oe.current};try{let Q=await D.current(F),Y={};for(let[me,Oe]of Object.entries(ne.current))(!(me in _)||!Object.is(Oe,_[me]))&&(Y[me]=Oe);let tt=Object.keys(Y).length>0;if(ne.current=Y,x(Y),Q){let me=tt?{...Q,...Y}:Q;oe.current=me,d(me)}return U(!tt),Q}catch(Q){throw C(ce(Q)),Q}finally{b.current=!1,S(!1)}},[]);return(0,z.useLayoutEffect)(()=>{Z.current?.({dirty:P,valid:y.valid,saving:v,save:be})},[P,y.valid,v,be]),(0,z.useEffect)(()=>{!A||!le.current||P||v||!y.valid||fe.current!==A&&(fe.current=A,T(null),Promise.resolve(le.current(A)).catch(_=>C(ce(_))))},[A,P,v,y.valid]),(0,we.jsxs)("form",{className:"sp-ui-form",onSubmit:_=>{_.preventDefault(),!(r||v||!y.valid)&&be().then(F=>{F&&o&&T(F)}).catch(()=>{})},children:[k?(0,we.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,we.jsx)("span",{children:k})}):null,$?(0,we.jsx)("div",{role:"status",className:"sp-ui-notice sp-ui-notice-success",children:(0,we.jsx)("span",{children:"Saved."})}):null,(0,we.jsx)(Me,{fields:e,values:g,objects:q,jsonDrafts:y,editing:n,omit:a,disabled:r||v,onChange:(_,F)=>{let Q={...oe.current,[_]:F};oe.current=Q;let Y={...ne.current,[_]:F};ne.current=Y,d(Q),x(Y),U(!1)}}),(0,we.jsx)("div",{className:"sp-ui-form-actions",children:(0,we.jsx)("button",{type:"submit",className:"sp-ui-btn sp-ui-btn-primary",disabled:r||v||!y.valid||n&&!P,children:v?"Saving\u2026":i})})]})}var c=B(te(),1),I=B(Re(),1);function Jt(e){if(typeof e!="string"||!e)return"\u2014";let t=e.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(e)?`${e}Z`:e,n=new Date(t);return Number.isNaN(n.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(n)}function An(e){switch(e.toLowerCase()){case"published":case"publish":case"active":case"completed":case"paid":return"is-success";case"scheduled":case"future":case"processing":return"is-info";case"pending":case"review":case"private":return"is-warning";case"failed":case"cancelled":case"canceled":case"trash":case"archived":return"is-error";default:return""}}function Ze(e){return e==null||e===""?"\u2014":typeof e=="boolean"?e?"Yes":"No":typeof e=="number"?String(e):typeof e=="string"?(e.includes("<")?xt(e):e)||"\u2014":Array.isArray(e)?`${e.length} item${e.length===1?"":"s"}`:typeof e=="object"?JSON.stringify(e):String(e)}function On(e,t,n){if(e==="_modified")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:Jt(n)});if(!t)return(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:Ze(n)});if(e==="status"||t.type==="enum"||t.options.length>0)return typeof n!="string"||!n?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:`sp-ui-badge ${An(n)}`.trim(),children:ve(n)});if(t.type==="boolean"){let r=n===!0||n===1;return(0,c.jsx)("span",{className:`sp-ui-badge ${r?"is-success":""}`.trim(),children:r?"Yes":"No"})}if(t.type==="date"||t.type==="timestamp"||t.type==="datetime")return(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:Jt(n)});if(e==="slug"||t.type==="url"||t.type==="email"){let r=Ze(n);return r==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("code",{className:"sp-ui-cell-code",children:r})}let a=Ze(n);return a==="\u2014"?(0,c.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,c.jsx)("span",{className:"sp-ui-cell-truncate",children:a})}function Gt({collection:e,query:t,onQueryChange:n,onCreate:a,onEdit:r,getRowHref:s,visibleColumns:i,onVisibleColumnsChange:o,onResetView:l,isViewModified:u,headerActions:g}){let d=re(),[w,x]=(0,I.useState)(0),[k,C]=(0,I.useState)(""),[v,S]=(0,I.useState)([]),[$,U]=(0,I.useState)(null),[A,T]=(0,I.useState)(!1),[q,y]=(0,I.useState)(!1),P=(0,I.useRef)(null),b=(0,I.useId)(),D=(0,I.useRef)(null),O=(0,I.useRef)(null),se=(0,I.useRef)(null),ge=(0,I.useRef)(A);ge.current=A;let ne=(0,I.useRef)(!1),oe=$!==null;(0,I.useEffect)(()=>{if(oe){ne.current=!0,se.current?.focus();let m=j=>{if(j.key==="Escape"){ge.current||(j.preventDefault(),U(null));return}if(j.key==="Tab"){let J=O.current;if(!J)return;let W=Array.from(J.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(W.length===0)return;let ee=W[0],ye=W[W.length-1],V=document.activeElement;j.shiftKey?(!V||V===ee||!J.contains(V))&&(j.preventDefault(),ye.focus()):(!V||V===ye||!J.contains(V))&&(j.preventDefault(),ee.focus())}};return document.addEventListener("keydown",m),()=>{document.removeEventListener("keydown",m)}}if(ne.current){ne.current=!1;let m=D.current;D.current=null,m?.isConnected&&m.focus()}},[oe]),(0,I.useEffect)(()=>{if(!q)return;let m=J=>{J.key==="Escape"&&y(!1)},j=J=>{P.current&&!P.current.contains(J.target)&&y(!1)};return window.addEventListener("keydown",m),window.addEventListener("mousedown",j),()=>{window.removeEventListener("keydown",m),window.removeEventListener("mousedown",j)}},[q]);let Z=Math.max(1,t.page??1),le=Math.min(100,Math.max(1,t.perPage??20)),fe=t.search??"",be=t.status??"all",_=t.orderBy??e.primaryKey,F=t.direction??"desc",Q=Le(e),Y=!!d.nativeConfig(e.name),tt=K(e.access.create,d.role),me=K(e.access.delete,d.role),Oe=!!(e.columns.status?.options?.length&&e.columns.status.options.length>1&&(!Y||K(e.access.update,d.role)&&["author","editor","admin"].includes(d.role))),ie=pe(()=>d.list(e,{page:Z,perPage:le,search:fe,status:Oe?be:void 0,orderBy:_,direction:F}),[d,e,Z,le,fe,be,Oe,_,F,w]),de=e.title&&e.title in e.columns?e.title:e.primaryKey,Ot=(0,I.useMemo)(()=>{let m=Ge(e,de);return Y&&!e.ui?.defaultColumns?.length&&m.length<4&&m.push("_modified"),m},[e,de,Y]),gt=(0,I.useMemo)(()=>{let m=Object.keys(e.columns).filter(j=>j!==de);return Y&&m.push("_modified"),m},[e,de,Y]),Fe=(0,I.useMemo)(()=>i?i.filter(m=>m!==de&&gt.includes(m)):Ot,[i,de,gt,Ot]),cn=m=>{if(!o)return;let j=Fe.includes(m)?Fe.filter(J=>J!==m):[...Fe,m];o(j)},Ce=ie.kind==="ready"?ie.value.rows:[],Ie=m=>String(m[e.primaryKey]),Ve=v.filter(m=>Ce.some(j=>Ie(j)===m)),pn=Ce.length>0&&Ve.length===Ce.length,Ft=m=>{n({...t,page:1,orderBy:m,direction:_===m&&F==="desc"?"asc":"desc"})},Tt=(m,j)=>{D.current=j,U(m)},fn=async m=>{T(!0),C("");try{let j=await Promise.allSettled(m.map(async ee=>{let ye=Ie(ee);return await d.remove(e,ye),ye})),J=new Set,W=null;for(let ee of j)ee.status==="fulfilled"?J.add(ee.value):W===null&&(W=ee.reason);J.size>0&&(S(ee=>ee.filter(ye=>!J.has(ye))),x(ee=>ee+1)),W!==null&&C(ce(W)),U(null)}finally{T(!1)}},mn=ie.kind==="ready"?ie.value.total??(Z-1)*le+Ce.length+(ie.value.hasMore?1:0):0,Bt=Math.max(1,Math.ceil(mn/le)),hn=ie.kind==="ready"&&(ie.value.hasMore||Z<Bt);return(0,c.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,c.jsxs)("header",{className:"sp-ui-header",children:[(0,c.jsxs)("div",{className:"sp-ui-header-text",children:[(0,c.jsx)("h1",{className:"sp-ui-title",children:e.label}),e.ui?.description?(0,c.jsx)("p",{className:"sp-ui-subtitle",children:e.ui.description}):null]}),(0,c.jsxs)("div",{className:"sp-ui-header-actions",children:[g,ie.kind==="ready"?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-primary",disabled:!tt,onClick:a,children:["New ",Q]}):null]})]}),Oe?(0,c.jsx)("div",{className:"sp-ui-tabs",role:"tablist","aria-label":"Filter by status",children:["all",...e.columns.status?.options??[]].map(m=>{let j=be===m;return(0,c.jsx)("button",{type:"button",role:"tab","aria-selected":j,className:`sp-ui-tab${j?" is-active":""}`,onClick:()=>n({...t,page:1,status:m==="all"?void 0:m}),children:m==="all"?"All":ve(m)},m)})}):null,(0,c.jsxs)("div",{className:"sp-ui-toolbar",children:[e.title?(0,c.jsx)("input",{type:"search",className:"sp-ui-search",placeholder:`Search ${e.label.toLowerCase()}\u2026`,"aria-label":`Search ${e.label}`,value:fe,onChange:m=>n({...t,page:1,search:m.target.value||void 0})}):(0,c.jsx)("div",{}),(0,c.jsxs)("div",{className:"sp-ui-toolbar-right",children:[me&&Ve.length>0?(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",onClick:m=>Tt(Ce.filter(j=>Ve.includes(Ie(j))),m.currentTarget),children:["Delete ",Ve.length," selected"]}):null,o?(0,c.jsxs)("div",{className:"sp-ui-view-options",ref:P,children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm","aria-expanded":q,"aria-haspopup":"dialog",onClick:()=>y(m=>!m),children:"View options"}),q?(0,c.jsxs)("div",{className:"sp-ui-view-config",role:"dialog","aria-label":"View options",children:[(0,c.jsx)("div",{className:"sp-ui-view-config-title",children:"Columns"}),(0,c.jsx)("div",{className:"sp-ui-view-config-list",children:gt.map(m=>{let j=e.columns[m],J=m==="_modified"?"Updated":j?.label??ve(m),W=Fe.includes(m);return(0,c.jsx)("button",{type:"button","aria-pressed":W,className:`sp-ui-view-config-item${W?" is-active":""}`,onClick:()=>cn(m),children:J},m)})}),l?(0,c.jsx)("div",{className:"sp-ui-view-config-footer",children:(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",disabled:!u,onClick:()=>{l()},children:"Reset view"})}):null]}):null]}):null]})]}),k?(0,c.jsx)("div",{className:"sp-ui-body",style:{paddingBottom:0},children:(0,c.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,c.jsx)("span",{children:k}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>C(""),children:"Dismiss"})]})}):null,ie.kind!=="ready"?(0,c.jsx)(ke,{state:ie}):Ce.length===0?(0,c.jsx)("div",{className:"sp-ui-empty",children:fe||be!=="all"?`No matching ${e.label.toLowerCase()} found.`:`No ${e.label.toLowerCase()} yet.`}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("div",{className:"sp-ui-table-wrap",children:(0,c.jsxs)("table",{className:"sp-ui-table",children:[(0,c.jsx)("thead",{children:(0,c.jsxs)("tr",{children:[me?(0,c.jsx)("th",{style:{width:36},children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select all ${e.label}`,checked:pn,onChange:m=>S(m.target.checked?Ce.map(Ie):[])})}):null,(0,c.jsx)("th",{"aria-sort":_===de?F==="asc"?"ascending":"descending":void 0,children:(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>Ft(de),children:[e.columns[de]?.label??ve(de),_===de?(0,c.jsx)("span",{"aria-hidden":"true",children:F==="asc"?" \u2191":" \u2193"}):null]})}),Fe.map(m=>{let j=e.columns[m],J=m==="_modified"||m===e.primaryKey||!Y&&j!==void 0,W=m==="_modified"?"Updated":j?.label??ve(m);return(0,c.jsx)("th",{"aria-sort":J&&_===m?F==="asc"?"ascending":"descending":void 0,children:J?(0,c.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>Ft(m),children:[W,_===m?(0,c.jsx)("span",{"aria-hidden":"true",children:F==="asc"?" \u2191":" \u2193"}):null]}):W},m)}),(0,c.jsx)("th",{style:{textAlign:"right"},children:"Actions"})]})}),(0,c.jsx)("tbody",{children:Ce.map(m=>{let j=Ie(m),J=Ve.includes(j),W=Ze(m[de]),ee=qe(s?.(m)),ye=qe(m._link);return(0,c.jsxs)("tr",{children:[me?(0,c.jsx)("td",{children:(0,c.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select ${W}`,checked:J,onChange:V=>S(Mt=>V.target.checked?[...new Set([...Mt,j])]:Mt.filter(gn=>gn!==j))})}):null,(0,c.jsx)("td",{children:ee?(0,c.jsx)("a",{href:ee,className:"sp-ui-row-title",onClick:V=>{!V.metaKey&&!V.ctrlKey&&!V.shiftKey&&!V.altKey&&V.button===0&&(V.preventDefault(),r(m))},children:W}):(0,c.jsx)("button",{type:"button",className:"sp-ui-row-title",onClick:()=>r(m),children:W})}),Fe.map(V=>(0,c.jsx)("td",{children:On(V,e.columns[V],m[V])},V)),(0,c.jsx)("td",{children:(0,c.jsxs)("div",{className:"sp-ui-row-actions",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>r(m),children:"Edit"}),ye?(0,c.jsx)("a",{href:ye,target:"_blank",rel:"noopener noreferrer",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",children:"View"}):null,me?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:V=>Tt([m],V.currentTarget),children:"Delete"}):null]})})]},j)})})]})}),(0,c.jsxs)("div",{className:"sp-ui-pagination",children:[(0,c.jsx)("span",{children:ie.value.total!==void 0?`${ie.value.total} item${ie.value.total===1?"":"s"} \xB7 Page ${Z} of ${Bt}`:`Page ${Z}`}),(0,c.jsxs)("div",{className:"sp-ui-pagination-controls",children:[(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:Z<=1,onClick:()=>n({...t,page:Math.max(1,Z-1)}),children:"Previous"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:!hn,onClick:()=>n({...t,page:Z+1}),children:"Next"})]})]})]}),$?(0,c.jsx)("div",{className:"sp-ui-dialog-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":b,children:(0,c.jsxs)("div",{className:"sp-ui-dialog",ref:O,children:[(0,c.jsx)("h2",{id:b,children:$.length===1?`Delete ${Q}`:`Delete ${$.length} ${e.label}`}),(0,c.jsx)("p",{children:$.length===1?`Delete "${Ze($[0]?.[e.title??e.primaryKey])}"?`:`Delete ${$.length} selected items?`}),(0,c.jsxs)("div",{className:"sp-ui-dialog-actions",children:[(0,c.jsx)("button",{ref:se,type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:A,onClick:()=>U(null),children:"Cancel"}),(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger",disabled:A,onClick:()=>void fn($),children:A?"Deleting\u2026":"Delete"})]})]})}):null]})}var h=B(te(),1),st=B(Re(),1);function Nt({href:e,label:t,onBack:n}){return e?(0,h.jsxs)("a",{href:e,className:"sp-ui-breadcrumb",onClick:a=>{!a.metaKey&&!a.ctrlKey&&!a.shiftKey&&!a.altKey&&a.button===0&&(a.preventDefault(),n())},children:[(0,h.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]}):(0,h.jsxs)("button",{type:"button",className:"sp-ui-breadcrumb",onClick:n,children:[(0,h.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]})}function Wt({onSelectCollection:e,getCollectionHref:t,readable:n}){let a=re(),r=pe(()=>a.schema(),[a]),s=n??a.readable;return(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsx)("header",{className:"sp-ui-header",children:(0,h.jsxs)("div",{className:"sp-ui-header-text",children:[(0,h.jsx)("h1",{className:"sp-ui-title",children:"Collections"}),(0,h.jsx)("p",{className:"sp-ui-subtitle",children:"Your app\u2019s content and data."})]})}),(0,h.jsx)("div",{className:"sp-ui-body",children:r.kind!=="ready"?(0,h.jsx)(ke,{state:r}):(0,h.jsx)("div",{className:"sp-ui-cards",children:Object.values(r.value.collections).filter(i=>!s||s.includes(i.name)).map(i=>{let o=t?.(i.name),l=(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h2",{children:i.label}),i.ui?.description?(0,h.jsx)("p",{children:i.ui.description}):null,(0,h.jsxs)("span",{className:"sp-ui-card-meta",children:[Object.keys(i.columns).length," fields"]})]});return o?(0,h.jsx)("a",{href:o,className:"sp-ui-card",onClick:u=>{!u.metaKey&&!u.ctrlKey&&!u.shiftKey&&!u.altKey&&u.button===0&&(u.preventDefault(),e(i.name))},children:l},i.name):(0,h.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(i.name),children:l},i.name)})})})]})}function Zt({collection:e,onBack:t,backHref:n,onCreated:a,onChangeState:r,headerActions:s}){let i=re(),o=Le(e),l=K(e.access.create,i.role),u=(0,st.useCallback)(d=>i.save(e,d),[i,e]),g=Ee(e.columns,d=>K(d.create,i.role));return e.content&&e.columns.status?.options.includes("draft")&&K(e.columns.status.create,i.role)&&(g.status="draft"),(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsxs)("header",{className:"sp-ui-header",children:[(0,h.jsxs)("div",{className:"sp-ui-header-text",children:[(0,h.jsx)(Nt,{href:n,label:`Back to ${e.label}`,onBack:t}),(0,h.jsxs)("h1",{className:"sp-ui-title",children:["New ",o]})]}),s?(0,h.jsx)("div",{className:"sp-ui-header-actions",children:s}):null]}),(0,h.jsxs)("div",{className:"sp-ui-body is-constrained",children:[l?null:(0,h.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,h.jsx)("span",{children:"You cannot create records in this collection."})}),(0,h.jsx)(Ue,{fields:e.columns,initial:g,editing:!1,omit:[e.primaryKey],disabled:!l,label:`Create ${o}`,submit:u,onSaved:a,onChangeState:r},e.name)]})]})}function Yt({collection:e,id:t,onBack:n,backHref:a,onNativeEditorRequired:r,onChangeState:s,headerActions:i}){let o=re(),l=pe(()=>o.read(e,t),[o,e,t]),u=(0,st.useCallback)(w=>o.save(e,w,t),[o,e,t]);if(l.kind!=="ready")return(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsx)("header",{className:"sp-ui-header",children:(0,h.jsxs)("div",{className:"sp-ui-header-text",children:[(0,h.jsx)(Nt,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,h.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Le(e)]})]})}),(0,h.jsx)(ke,{state:l})]});let{row:g,editable:d}=l.value;return r&&o.usesNativeEditor(e,g,d)?(0,h.jsx)(h.Fragment,{children:r(g)}):(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsxs)("header",{className:"sp-ui-header",children:[(0,h.jsxs)("div",{className:"sp-ui-header-text",children:[(0,h.jsx)(Nt,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,h.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Le(e)]})]}),i?(0,h.jsx)("div",{className:"sp-ui-header-actions",children:i}):null]}),(0,h.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,h.jsx)(Ue,{fields:e.columns,initial:g,editing:!0,omit:[e.primaryKey],disabled:!d,submit:u,onChangeState:s},`${e.name}/${t}`)})]})}function Xt({onSelectGlobal:e,getGlobalHref:t}){let n=re(),a=pe(async()=>{let r=await n.schema();return(await Promise.all(Object.entries(r.globals).map(async([s,i])=>{try{return await n.readGlobal(s),{name:s,label:i.label,description:i.ui?.description}}catch(o){if(o instanceof Be&&(o.status===401||o.status===403))return null;throw o}}))).filter(s=>s!==null)},[n]);return(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsx)("header",{className:"sp-ui-header",children:(0,h.jsxs)("div",{className:"sp-ui-header-text",children:[(0,h.jsx)("h1",{className:"sp-ui-title",children:"Globals"}),(0,h.jsx)("p",{className:"sp-ui-subtitle",children:"Site-wide structured settings and content."})]})}),(0,h.jsx)("div",{className:"sp-ui-body",children:a.kind!=="ready"?(0,h.jsx)(ke,{state:a}):(0,h.jsx)("div",{className:"sp-ui-cards",children:a.value.map(r=>{let s=t?.(r.name),i=(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("h2",{children:r.label}),r.description?(0,h.jsx)("p",{children:r.description}):null]});return s?(0,h.jsx)("a",{href:s,className:"sp-ui-card",onClick:o=>{!o.metaKey&&!o.ctrlKey&&!o.shiftKey&&!o.altKey&&o.button===0&&(o.preventDefault(),e(r.name))},children:i},r.name):(0,h.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(r.name),children:i},r.name)})})})]})}function Qt({name:e,onChangeState:t}){let n=re(),a=pe(async()=>{let o=(await n.schema()).globals[e];if(!o)throw new Error("Global not found.");return{g:o,row:await n.readGlobal(e)}},[n,e]),r=(0,st.useCallback)(o=>n.saveGlobal(e,o),[n,e]);if(a.kind!=="ready")return(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsx)("header",{className:"sp-ui-header",children:(0,h.jsx)("div",{className:"sp-ui-header-text",children:(0,h.jsx)("h1",{className:"sp-ui-title",children:"Global"})})}),(0,h.jsx)(ke,{state:a})]});let{g:s,row:i}=a.value;return(0,h.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,h.jsx)("header",{className:"sp-ui-header",children:(0,h.jsxs)("div",{className:"sp-ui-header-text",children:[(0,h.jsx)("h1",{className:"sp-ui-title",children:s.label}),s.ui?.description?(0,h.jsx)("p",{className:"sp-ui-subtitle",children:s.ui.description}):null]})}),(0,h.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,h.jsx)(Ue,{fields:s.fields,initial:i,editing:!0,disabled:!K(s.access.update,n.role),submit:r,onChangeState:t},e)})]})}var St=B(Ct(),1);function he(){let e=N(window.spAdmin);return{native:Object.fromEntries(Object.entries(ue(e.native)).map(([n,a])=>{let r=N(a),s=f(r.path),i=f(r.postType);if(!s||!i)throw new Error("Missing native collection transport.");return[n,{path:s,postType:i,terms:Object.fromEntries(Object.entries(ue(r.terms??{})).map(([o,l])=>{let u=f(l);if(!u)throw new Error("Missing native taxonomy field.");return[o,u]}))}]})),api:(f(e.api)??"/wp-json/spacepress/v1").replace(/\/+$/,""),readable:Je(e.readable),role:f(e.role)??"subscriber"}}var tn,it=null;function G(){if(it&&tn===window.spAdmin)return it;let e=he();return tn=window.spAdmin,it=new rt({transport:zt(St.default,{apiBaseUrl:e.api}),role:e.role,native:e.native,readable:e.readable}),it}function Rt(e){return he().native[e]}function ze(e){return{url:he().api+e}}function Ta(e,t=""){let n=Rt(e);return n?{path:n.path+t}:ze(`/${encodeURIComponent(e)}${t}`)}function nn(e){let t=N(e);return"data"in t?t.data:t}async function Ba(){return G().schema()}async function ot(e){return G().collectionSpec(e)}function Ye(e){return ce(e)}function Ae(e,t){return pe(e,t)}function Ma(e){return G().collectionForPostType(e)}function Ua(e,t){return G().fromNative(e,t)}function za(e,t){return G().toNative(e,t)}async function _a(e,t){return G().read(e,t)}function Ia(e,t,n){return G().usesNativeEditor(e,t,n)}async function Va(e,t,n){return G().save(e,t,n)}async function Ka(e){try{return await(0,St.default)({...e,parse:!1})}catch(t){throw t instanceof Response?await t.json():t}}async function Ha(e,t){return G().remove(e,t)}async function qa(e,t){return G().list(e,t)}function Ja(e,t){let n=Object.entries(he().native).find(([,a])=>a.postType===e)?.[0];return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var lt=B(te(),1);function Ya(e){return We(e?{...e,role:e.role??he().role}:void 0)}function Xa({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:u}){let g=G(),d=u??he().role;return(0,lt.jsx)(xe,{client:g,children:(0,lt.jsx)("div",{className:"sp-ui-root",children:(0,lt.jsx)(Me,{fields:e,values:t,onChange:n,editing:a,disabled:r,omit:s,objects:i,jsonDrafts:o,path:l,role:d})})})}var X=B(Re(),1);import{useNavigate as Xe,useParams as dt,useSearch as Fn}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='b178c72dbd']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b178c72dbd"),e.appendChild(document.createTextNode(`.sp-ui-root {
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
`)),document.head.appendChild(e)}import{useEntityValidity as Tn,useRouter as Bn}from"@spacepress-admin/admin-toolkit";import{useView as Mn}from"@spacepress-admin/views";if(!document.head.querySelector("style[data-wp-hash='0ecf765947']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","0ecf765947"),e.appendChild(document.createTextNode(`.spacepress-schema-back {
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
`)),document.head.appendChild(e)}var L=B(te(),1);function _e({state:e}){let t=e.kind==="error"?{kind:"error",message:e.message,error:e.error}:e;return(0,L.jsx)("div",{className:"sp-ui-root",children:(0,L.jsx)(ke,{state:t})})}function Qe(){let e=Bn();return(0,X.useCallback)(t=>{try{return e?.buildLocation?.({to:t})?.href??t}catch{return t}},[e])}function ut(e){let{documentChanges:t,setDocumentChanges:n}=Tn(),[a,r]=(0,X.useState)(null),s=(0,X.useRef)(e);s.current=e;let i=(0,X.useRef)(null),o=(0,X.useCallback)(u=>{n(u)},[n]);(0,X.useLayoutEffect)(()=>()=>{n(null)},[n]),(0,X.useEffect)(()=>{!a||!s.current||!t||t.dirty||t.saving||!t.valid||i.current!==a&&(i.current=a,r(null),Promise.resolve(s.current(a)))},[a,t]);let l=(0,X.useCallback)(u=>{s.current&&r(u)},[]);return{onChangeState:o,handleSaved:l}}function lr(){let e=Xe(),t=Qe(),n=G();return(0,L.jsx)(xe,{client:n,children:(0,L.jsx)(Wt,{onSelectCollection:a=>{e({to:`/collections/${a}`})},getCollectionHref:a=>t(`/collections/${a}`)})})}function dr(){let{collection:e}=dt({from:"/collections/$collection"}),t=Ae(()=>ot(e),[e]);return t.kind!=="ready"?(0,L.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,L.jsx)("header",{className:"sp-ui-header",children:(0,L.jsx)("div",{className:"sp-ui-header-text",children:(0,L.jsx)("h1",{className:"sp-ui-title",children:"Loading\u2026"})})}),(0,L.jsx)(_e,{state:t})]}):(0,L.jsx)(Un,{c:t.value},e)}function Un({c:e}){let t=e.name,n=N(Fn({from:"/collections/$collection"})),a=Xe(),r=Qe(),s=G(),i=f(n.status),o=Math.max(1,Number(n.page)||1),l=f(n.search)??"",u=(0,X.useMemo)(()=>{let v=e.title&&e.title in e.columns?e.title:e.primaryKey,S=Ge(e,v);return Rt(e.name)&&!e.ui?.defaultColumns?.length&&S.length<4&&S.push("_modified"),{type:"table",titleField:v,fields:S,perPage:20,sort:{field:e.primaryKey,direction:"desc"}}},[e]),{view:g,updateView:d,isModified:w,resetToDefault:x}=Mn({kind:"spCollection",name:t,slug:"all",defaultView:u,queryParams:{page:o,search:l}}),k={page:o,perPage:Math.min(100,Math.max(1,g.perPage??20)),search:l,status:i,orderBy:g.sort?.field??e.primaryKey,direction:g.sort?.direction==="asc"?"asc":"desc"},C=(0,X.useCallback)(v=>{let S=Math.max(1,v.page??1),$=v.search||void 0,U=v.status&&v.status!=="all"?v.status:void 0;(S!==o||($??"")!==l||U!==i)&&a({to:`/collections/${t}`,search:{page:S,search:$,status:U}});let A=v.perPage??g.perPage??20,T=v.orderBy?{field:v.orderBy,direction:v.direction==="asc"?"asc":"desc"}:g.sort;(A!==g.perPage||T?.field!==g.sort?.field||T?.direction!==g.sort?.direction)&&d({...g,perPage:A,sort:T})},[t,a,o,g,l,i,d]);return(0,L.jsx)(xe,{client:s,children:(0,L.jsx)(Gt,{collection:e,query:k,onQueryChange:C,onCreate:()=>{a({to:`/collections/${t}/-/new`})},onEdit:v=>{a({to:`/collections/${t}/${encodeURIComponent(String(v[e.primaryKey]))}`})},getRowHref:v=>r(`/collections/${t}/${encodeURIComponent(String(v[e.primaryKey]))}`),visibleColumns:g.fields,onVisibleColumnsChange:v=>{d({...g,fields:v})},isViewModified:w,onResetView:()=>{x(),a({to:`/collections/${t}`,search:{page:1,search:k.search||void 0}})}})})}function ur({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o}){let l=G(),{onChangeState:u,handleSaved:g}=ut(o);return(0,L.jsx)(xe,{client:l,children:(0,L.jsx)("div",{className:"sp-ui-root",children:(0,L.jsx)(Ue,{fields:e,initial:t,editing:n,omit:a,disabled:r,submit:s,label:i,onSaved:o?g:void 0,onChangeState:u})})})}function cr(){let{collection:e}=dt({from:"/collections/$collection/-/new"}),t=Ae(()=>ot(e),[e]),n=Xe(),a=Qe(),r=G(),s=(0,X.useCallback)(async l=>{t.kind==="ready"&&await n({to:`/collections/${e}/${encodeURIComponent(String(l[t.value.primaryKey]))}`})},[e,n,t]),{onChangeState:i,handleSaved:o}=ut(s);return t.kind!=="ready"?(0,L.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,L.jsx)("header",{className:"sp-ui-header",children:(0,L.jsx)("div",{className:"sp-ui-header-text",children:(0,L.jsx)("h1",{className:"sp-ui-title",children:"New record"})})}),(0,L.jsx)(_e,{state:t})]}):(0,L.jsx)(xe,{client:r,children:(0,L.jsx)(Zt,{collection:t.value,backHref:a(`/collections/${e}`),onBack:()=>{n({to:`/collections/${e}`})},onCreated:o,onChangeState:i})})}function pr(){let{collection:e,slug:t}=dt({from:"/collections/$collection/$slug"}),n=Ae(()=>ot(e),[e]),a=Xe(),r=Qe(),s=G(),{onChangeState:i}=ut();return n.kind!=="ready"?(0,L.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,L.jsx)("header",{className:"sp-ui-header",children:(0,L.jsx)("div",{className:"sp-ui-header-text",children:(0,L.jsx)("h1",{className:"sp-ui-title",children:"Edit record"})})}),(0,L.jsx)(_e,{state:n})]}):(0,L.jsx)(xe,{client:s,children:(0,L.jsx)(Yt,{collection:n.value,id:t,backHref:r(`/collections/${e}`),onBack:()=>{a({to:`/collections/${e}`})},onNativeEditorRequired:()=>null,onChangeState:i})})}function fr(){let e=Xe(),t=Qe(),n=G();return(0,L.jsx)(xe,{client:n,children:(0,L.jsx)(Xt,{onSelectGlobal:a=>{e({to:`/globals/${a}`})},getGlobalHref:a=>t(`/globals/${a}`)})})}function mr(){let{name:e}=dt({from:"/globals/$name"}),t=G(),{onChangeState:n}=ut();return(0,L.jsx)(xe,{client:t,children:(0,L.jsx)(Qt,{name:e,onChangeState:n})})}var E=B(Re(),1),Ne=B(Ct(),1),ht=B(rn(),1);var pt=B(ct(),1),Pt=B(te(),1),$t=(0,Pt.jsx)(pt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Pt.jsx)(pt.Path,{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z"})});var ft=B(ct(),1),Dt=B(te(),1),jt=(0,Dt.jsx)(ft.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Dt.jsx)(ft.Path,{d:"m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z"})});var mt=B(ct(),1),Lt=B(te(),1),Et=(0,Lt.jsx)(mt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Lt.jsx)(mt.Path,{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z"})});var H=B(ln(),1);import{useParams as zn,useNavigate as dn,useSearch as _n}from"@wordpress/route";import{Page as un,RouterLink as et,createConfirmModal as In,useDocumentChanges as Vn}from"@spacepress-admin/admin-toolkit";import{DataViews as Kn,useView as Hn}from"@spacepress-admin/views";import{uploadAttachment as qn}from"@spacepress-admin/attachment-importer";var R=B(te(),1);function Jn(e){if(f(e.media_type)!=="image")return;let t=e.media_details&&typeof e.media_details=="object"?N(e.media_details):void 0,n=t?.sizes&&typeof t.sizes=="object"?N(t.sizes):void 0;for(let a of["medium","thumbnail","medium_large","full"]){let r=n?.[a];if(r&&typeof r=="object"){let s=f(N(r).source_url);if(s)return s}}return f(e.source_url)}function At(e){let t=e.title&&typeof e.title=="object"?N(e.title):{},n=f(t.rendered)??f(t.raw);return n?(0,ht.decodeEntities)(n):`#${String(e.id)}`}function Gn(e){if(typeof e!="string"||!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(t)}function Or(){let e=N(_n({from:"/media"})),t=dn(),n=Math.max(1,Number(e.page)||1),a=f(e.search)??"",r=(0,E.useMemo)(()=>({type:"grid",mediaField:"thumbnail",titleField:"title",fields:["mime_type","date"],perPage:24,sort:{field:"date",direction:"desc"}}),[]),s=(0,E.useMemo)(()=>({grid:{},table:{}}),[]),i=(0,E.useCallback)(b=>{t({to:"/media",search:{page:b.page,search:b.search||void 0}})},[t]),{view:o,updateView:l,isModified:u,resetToDefault:g}=Hn({kind:"spMedia",name:"attachment",slug:"all",defaultView:r,defaultLayouts:s,queryParams:{page:n,search:a},onChangeQueryParams:i}),d=o.perPage??24,[w,x]=(0,E.useState)(0),[k,C]=(0,E.useState)(!1),[v,S]=(0,E.useState)(""),$=K("author",he().role),U=K("editor",he().role),A=(0,E.useCallback)(b=>{b.length&&(C(!0),S(""),Promise.allSettled(b.map(qn)).then(D=>{S(D.flatMap(O=>O.status==="rejected"?[Ye(O.reason)]:[]).join(" ")),x(O=>O+1)}).finally(()=>C(!1)))},[]),T=Ae(async()=>{let b=await(0,Ne.default)({path:`/wp/v2/media?context=view&per_page=${d}&page=${n}&search=${encodeURIComponent(a)}`,parse:!1}),D=await b.json();if(!Array.isArray(D))throw new Error("Expected media results.");return{rows:D.map(O=>N(O)),total:Number(b.headers.get("X-WP-Total"))}},[n,d,a,w]),q=(0,E.useMemo)(()=>In({modalHeader:b=>b.length===1?"Delete media file":`Delete ${b.length} media files`,intent:"delete-permanently",message:b=>b.length===1?`Delete "${At(b[0])}" permanently? References to it will be cleared.`:`Delete ${b.length} files permanently? References to them will be cleared.`,onSubmit:async(b,D)=>{D(!0),S("");try{await Promise.all(b.map(O=>(0,Ne.default)({...ze(`/media/${encodeURIComponent(String(O.id))}`),method:"DELETE"}))),x(O=>O+1)}catch(O){S(Ye(O))}}}),[]),y=(0,E.useMemo)(()=>{let b=[{id:"edit-details",label:"Edit details",isPrimary:!0,icon:jt,supportsBulk:!1,callback:D=>{let O=D[0];O&&t({to:`/media/${encodeURIComponent(String(O.id))}`})}},{id:"edit-image",label:"Edit image",isPrimary:!1,icon:$t,supportsBulk:!1,isEligible:D=>U&&f(D.media_type)==="image",callback:D=>{let O=D[0];O&&t({to:`/types/attachment/edit/${encodeURIComponent(String(O.id))}`})}}];return U&&b.push({id:"delete-media",label:"Delete",isPrimary:!1,icon:Et,supportsBulk:!0,...q}),b},[U,t,q]),P=(0,E.useMemo)(()=>[{id:"thumbnail",label:"Preview",enableSorting:!1,filterBy:!1,render:({item:b})=>{let D=Jn(b),O=At(b);if(D)return(0,R.jsx)(et,{className:"spacepress-schema-media-thumb",to:`/media/${String(b.id)}`,children:(0,R.jsx)("img",{src:D,alt:f(b.alt_text)||O,loading:"lazy"})});let se=f(b.mime_type)??"file",ge=se.includes("/")?se.split("/")[1].toUpperCase():se.toUpperCase();return(0,R.jsx)(et,{className:"spacepress-schema-media-thumb is-file",to:`/media/${String(b.id)}`,children:(0,R.jsx)("span",{children:ge})})}},{id:"title",label:"Title",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,R.jsx)(et,{className:"spacepress-schema-title-link",to:`/media/${String(b.id)}`,children:At(b)})},{id:"mime_type",label:"Type",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,R.jsx)("span",{className:"spacepress-schema-badge is-neutral",children:f(b.mime_type)??"\u2014"})},{id:"date",label:"Uploaded",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,R.jsx)("span",{className:"spacepress-schema-cell-muted",children:Gn(b.date_gmt??b.date)})},{id:"alt_text",label:"Alt text",enableSorting:!1,filterBy:!1,render:({item:b})=>(0,R.jsx)("span",{className:"spacepress-schema-cell-truncate",children:f(b.alt_text)||"\u2014"})}],[]);return(0,R.jsx)(un,{title:"Media",hasPadding:!1,actions:$&&(0,R.jsx)(H.FormFileUpload,{accept:"image/*,video/*,audio/*,application/pdf",multiple:!0,onChange:b=>{A(Array.from(b.target.files??[]))},render:({openFileDialog:b})=>(0,R.jsx)(H.Button,{variant:"primary",disabled:k,isBusy:k,onClick:b,children:"Add Media File"})}),children:(0,R.jsxs)("div",{className:"spacepress-schema-media-surface",children:[$&&(0,R.jsx)(H.DropZone,{label:"Drop files to upload",onFilesDrop:b=>A(b)}),v&&(0,R.jsx)(H.Notice,{status:"error",isDismissible:!0,onRemove:()=>S(""),children:v}),T.kind!=="ready"?(0,R.jsx)(_e,{state:T}):(0,R.jsx)(Kn,{showLayoutSwitcher:!0,data:T.value.rows,fields:P,view:o,actions:y,onChangeView:b=>l({...b,page:b.search!==a||b.perPage!==d?1:b.page}),onReset:u?()=>{g(),i({page:1,search:a})}:!1,getItemId:b=>String(b.id),defaultLayouts:s,paginationInfo:{totalItems:T.value.total,totalPages:Math.max(1,Math.ceil(T.value.total/d))}})]})})}function Wn(e){return e&&typeof e=="object"&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"?{x:e.x,y:e.y}:{x:.5,y:.5}}function Fr(){let{id:e}=zn({from:"/media/$id"}),t=Ae(async()=>{let[n,a]=await Promise.all([(0,Ne.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=edit`}).catch(()=>(0,Ne.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=view`})),(0,Ne.default)(ze(`/media/${encodeURIComponent(e)}`))]);return{core:N(n),sp:N(nn(a))}},[e]);return(0,R.jsx)(un,{title:"Media details",breadcrumbs:(0,R.jsx)(et,{className:"spacepress-schema-back",to:"/media",children:"Back to Media"}),contentWidth:"constrained",children:t.kind!=="ready"?(0,R.jsx)(_e,{state:t}):(0,R.jsx)(Zn,{id:e,core:t.value.core,sp:t.value.sp},e)})}function Zn({id:e,core:t,sp:n}){let[a,r]=(0,E.useState)(f(n.alt)??""),[s,i]=(0,E.useState)(Wn(n.focal)),[o,l]=(0,E.useState)(f(N(t.title).raw)??(0,ht.decodeEntities)(f(N(t.title).rendered)??"")),[u,g]=(0,E.useState)(f(N(t.caption).raw)??(0,ht.decodeEntities)(f(N(t.caption).rendered)??"")),[d,w]=(0,E.useState)(!1),[x,k]=(0,E.useState)(""),[C,v]=(0,E.useState)(""),[S,$]=(0,E.useState)(!1),U=dn(),A="raw"in N(t.title),T=K("editor",he().role),[q,y]=(0,E.useState)({alt:a,point:s}),[P,b]=(0,E.useState)({title:o,caption:u}),[D,O]=(0,E.useState)(!1),se=(0,E.useRef)(!1),ge=(0,E.useRef)(!1),ne=T&&(a!==q.alt||s.x!==q.point.x||s.y!==q.point.y),oe=A&&(o!==P.title||u!==P.caption),Z=(0,E.useCallback)(async(F,Q)=>{if(se.current)throw new Error("A save is already in progress.");se.current=!0,w(!0),k(""),v("");try{await F(),v(Q)}catch(Y){throw k(Ye(Y)),Y}finally{se.current=!1,w(!1)}},[]),le=(0,E.useCallback)(async()=>{if(!T)throw new Error("Media cannot be edited.");let F={alt:a,point:s};await(0,Ne.default)({...ze(`/media/${encodeURIComponent(e)}`),method:"PATCH",data:{alt:F.alt,focal:F.point}}),y(F)},[T,e,a,s]),fe=(0,E.useCallback)(async()=>{if(!A)throw new Error("Caption and title cannot be edited.");let F={title:o,caption:u};await(0,Ne.default)({path:`/wp/v2/media/${encodeURIComponent(e)}`,method:"POST",data:F}),b(F)},[A,e,o,u]),be=(0,E.useCallback)(()=>Z(async()=>{ne&&await le(),oe&&await fe()},"Media saved."),[Z,ne,oe,le,fe]),_=Vn({dirty:!D&&(ne||oe),valid:!0,saving:d,save:be});return(0,E.useEffect)(()=>{!D||!_||_.dirty||_.saving||ge.current||(ge.current=!0,U({to:"/media"}).catch(F=>k(Ye(F))))},[D,_,U]),(0,R.jsxs)("div",{className:"spacepress-schema-form",children:[x&&(0,R.jsx)(H.Notice,{status:"error",isDismissible:!1,children:x}),C&&(0,R.jsx)(H.Notice,{status:"success",isDismissible:!1,children:C}),f(t.media_type)==="image"&&(0,R.jsx)("img",{className:"spacepress-schema-media-preview",src:f(t.source_url),alt:a}),A&&f(t.media_type)==="image"&&(0,R.jsx)(et,{to:`/types/attachment/edit/${encodeURIComponent(e)}`,children:"Edit image"}),(0,R.jsxs)("form",{onSubmit:F=>{F.preventDefault(),Z(le,"Media saved.").catch(()=>{})},children:[(0,R.jsx)(H.TextControl,{label:"Alt text",value:a,onChange:r,disabled:!T||d||D}),T&&f(t.media_type)==="image"&&(0,R.jsx)(H.FocalPointPicker,{label:"Focal point",url:f(t.source_url)??"",value:s,onChange:i}),(0,R.jsx)(H.Button,{type:"submit",variant:"primary",disabled:!T||d||D,children:"Save media"})]}),(0,R.jsxs)("form",{className:"spacepress-schema-caption-form",onSubmit:F=>{F.preventDefault(),Z(fe,"Caption and title saved.").catch(()=>{})},children:[(0,R.jsx)("h2",{children:"Caption and title"}),(0,R.jsx)("p",{children:"These fields use WordPress permissions."}),(0,R.jsx)(H.TextControl,{label:"Title",value:o,onChange:l,disabled:!A||d||D}),(0,R.jsx)(H.TextareaControl,{label:"Caption",value:u,onChange:g,disabled:!A||d||D}),(0,R.jsx)(H.Button,{type:"submit",variant:"secondary",disabled:!A||d||D,children:"Save caption and title"})]}),T&&(0,R.jsx)("div",{className:"spacepress-schema-caption-form",children:S?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{children:"Delete this file permanently? References to it will be cleared."}),(0,R.jsx)(H.Button,{variant:"primary",isDestructive:!0,disabled:d,onClick:()=>{Z(async()=>{await(0,Ne.default)({...ze(`/media/${encodeURIComponent(e)}`),method:"DELETE"}),O(!0)},"Deleted.").catch(()=>{})},children:"Confirm delete"}),(0,R.jsx)(H.Button,{variant:"tertiary",onClick:()=>$(!1),children:"Cancel"})]}):(0,R.jsx)(H.Button,{variant:"tertiary",isDestructive:!0,onClick:()=>$(!0),children:"Delete media"})})]})}export{dr as CollectionList,ur as DocumentForm,je as EditingObjects,Xa as Fields,mr as GlobalDocument,fr as Globals,_e as Loading,Fr as MediaDocument,Or as MediaLibrary,cr as NewDocument,lr as Overview,pr as PlainDocument,K as allowed,ze as api,he as bootstrap,Ma as collectionForPostType,ot as collectionSpec,Ke as columns,at as decodeHtmlEntities,Ge as defaultListColumns,Ee as defaults,Ja as entityEditorPath,Ua as fromNative,G as getAdminClient,ae as isRow,ve as label,qa as list,ue as map,Ye as message,Rt as native,Ia as nativeEditor,N as object,nt as parseDescribedSchema,vt as parseSchema,_a as read,Ha as remove,Ka as response,Va as save,Ba as schema,Le as singularLabel,Je as strings,xt as stripHtml,Ta as target,f as text,za as toNative,nn as unwrap,Ya as useFieldDrafts,Ae as useLoad,He as visible};
