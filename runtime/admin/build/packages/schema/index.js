import '__i18n__';
var xn=Object.create;var Vt=Object.defineProperty;var wn=Object.getOwnPropertyDescriptor;var kn=Object.getOwnPropertyNames;var Nn=Object.getPrototypeOf,Cn=Object.prototype.hasOwnProperty;var Ue=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Sn=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of kn(t))!Cn.call(e,r)&&r!==n&&Vt(e,r,{get:()=>t[r],enumerable:!(a=wn(t,r))||a.enumerable});return e};var _=(e,t,n)=>(n=e!=null?xn(Nn(e)):{},Sn(t||!e||!e.__esModule?Vt(n,"default",{value:e,enumerable:!0}):n,e));var ae=Ue((ra,Ht)=>{"use strict";Ht.exports=window.ReactJSXRuntime});var Ee=Ue((sa,Jt)=>{"use strict";Jt.exports=window.React});var $t=Ue((Ta,rn)=>{"use strict";rn.exports=window.wp.apiFetch});var ln=Ue((xr,on)=>{"use strict";on.exports=window.wp.htmlEntities});var mt=Ue((wr,dn)=>{"use strict";dn.exports=window.wp.primitives});var cn=Ue((Dr,un)=>{"use strict";un.exports=window.wp.components});var Oe=class{created=new WeakSet;keys=new WeakMap;next=0;isNew(t){return this.created.has(t)}mark(t){this.created.add(t)}key(t){let n=this.keys.get(t);return n===void 0&&(n=this.next++,this.keys.set(t,n)),n}replace(t,n){this.isNew(t)&&this.mark(n),this.keys.set(n,this.key(t))}};function ie(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function C(e){if(!ie(e))throw new Error("Expected an object from the API.");return e}function fe(e){return Array.isArray(e)&&e.length===0?{}:C(e)}function h(e){return typeof e=="string"?e:void 0}function Ye(e){if(typeof e!="string")return;let t=e.trim();if(!(!t||/[\u0000-\u001f\u007f]/.test(t))){if(t.startsWith("/"))return t.startsWith("//")||t.startsWith("/\\")?void 0:t;try{let n=new URL(t);if(n.protocol==="http:"||n.protocol==="https:")return t}catch{return}}}function Xe(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function kt(e){return typeof e=="string"||typeof e=="boolean"?e:void 0}function Rn(e){if(e==null)return;let t=C(e),n=h(t.collection),a=h(t.column);if(!n||!a)throw new Error("Missing referenced collection or column.");return{collection:n,column:a}}function We(e){return Object.fromEntries(Object.entries(fe(e)).map(([t,n])=>{let a=C(n),r=a.access?C(a.access):{},s=a.default?C(a.default):{},i=ie(a.ui)?a.ui:{};return[t,{type:h(a.type)??"text",label:h(a.label)??h(i.label)??xe(t),help:h(a.help)??h(i.help)??h(a.description)??"",required:a.notNull===!0&&a.default===void 0&&a.autoIncrement!==!0,generated:a.autoIncrement===!0||a.onUpdate!==void 0||s.now===!0||s.fn!==void 0,multiple:a.multiple===!0,multiline:a.multiline===!0,options:Xe(a.enum),fields:a.fields?We(a.fields):{},layouts:a.layouts?Object.fromEntries(Object.entries(C(a.layouts)).map(([o,l])=>[o,We(l)])):{},bucket:h(a.bucket),reference:Rn(a.references),showIf:a.showIf?C(a.showIf):void 0,read:kt(r.read),create:kt(r.create),write:kt(r.update),initial:s.value}]}))}function Pn(e){if(!ie(e))return;let t={},n=h(e.icon);n&&(t.icon=n);let a=h(e.singularLabel);a&&(t.singularLabel=a);let r=h(e.description);r&&(t.description=r);let s=h(e.group);s&&(t.group=s);let i=Xe(e.defaultColumns);return i.length&&(t.defaultColumns=i),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function $n(e){if(!ie(e))return;let t={},n=h(e.icon);n&&(t.icon=n);let a=h(e.description);a&&(t.description=a);let r=h(e.group);return r&&(t.group=r),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function Ct(e){let t=C(e);return{collections:Object.fromEntries(Object.entries(fe(t.collections)).map(([n,a])=>{let r=C(a);return[n,{name:n,label:h(r.label)??xe(n),columns:We(r.columns),primaryKey:h(r.primaryKey)??"id",title:h(r.title),content:h(r.content),slug:h(r.slug),excerpt:h(r.excerpt),storage:h(r.storage)??h(r.kind),kindType:h(r.type),route:h(r.route),ui:Pn(r.ui),access:fe(r.access)}]})),globals:Object.fromEntries(Object.entries(fe(t.globals)).map(([n,a])=>{let r=C(a);return[n,{label:h(r.label)??xe(n),fields:We(r.fields),ui:$n(r.ui),access:fe(r.access)}]}))}}var Dn=new Set(["post","users","table","taxonomy"]);function ot(e){let t=C(e),n="data"in t?C(t.data):t;if("collections"in n&&!("kinds"in n))return Ct(n);let a=fe(n.kinds),r=Object.fromEntries(Object.entries(a).filter(([,s])=>{let i=C(s);return Dn.has(String(i.type))&&i.columns!==void 0}));return Ct({...n,collections:r})}function xe(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function Fe(e){if(e.ui?.singularLabel)return e.ui.singularLabel;let t=e.label.trim();if(!t)return"Record";let n=t.split(/\s+/),a=n[n.length-1]??"",r=a;return/[^aeiou]ies$/i.test(a)&&a.length>3?r=a.slice(0,-3)+(a.endsWith("IES")?"Y":"y"):/(ses|xes|zes|ches|shes)$/i.test(a)&&a.length>4?r=a.slice(0,-2):/s$/i.test(a)&&!/(ss|us|is)$/i.test(a)&&a.length>2&&(r=a.slice(0,-1)),n[n.length-1]=r,n.join(" ")}var En=new Set(["richText","blocks","repeater","group","json","mediaList","media"]);function Qe(e,t){if(e.ui?.defaultColumns?.length)return e.ui.defaultColumns.filter(r=>r!==t&&r in e.columns);let n=Object.entries(e.columns).filter(([r,s])=>!(r===t||r===e.primaryKey||r===e.content||r===e.excerpt||En.has(s.type)||s.multiline)),a=(r,s)=>r==="status"?0:r===e.slug||r==="slug"?1:s.options.length>0||s.type==="enum"?2:s.type==="boolean"?3:s.type==="date"||s.type==="timestamp"||s.type==="datetime"?4:s.reference?5:s.type==="integer"||s.type==="number"||s.type==="email"||s.type==="url"?6:7;return[...n].sort(([r,s],[i,o])=>a(r,s)-a(i,o)).slice(0,4).map(([r])=>r)}function St(e){return e.replace(/<!--[\s\S]*?-->/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}var jn={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026"};function it(e){return e.includes("&")?e.replace(/&(?:#x([0-9a-f]+)|#([0-9]+)|([a-z]+));/gi,(t,n,a,r)=>{if(n){let s=Number.parseInt(n,16);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}if(a){let s=Number.parseInt(a,10);return Number.isFinite(s)&&s>0&&s<=1114111?String.fromCodePoint(s):t}return r?jn[r.toLowerCase()]??t:t}):e}var Nt=["guest","subscriber","author","editor","admin"];function q(e,t){return e===!1?!1:typeof e!="string"||!Nt.includes(e)||Nt.indexOf(t)>=Nt.indexOf(e)}function Te(e,t=()=>!0){return Object.fromEntries(Object.entries(e).filter(([,n])=>!n.generated&&n.initial!==void 0&&t(n)).map(([n,a])=>[n,a.initial]))}function Ze(e,t){return e?Object.entries(e).every(([n,a])=>{if((n==="OR"||n==="AND")&&Array.isArray(a))return n==="OR"?a.some(s=>Ze(C(s),t)):a.every(s=>Ze(C(s),t));let r=t[n];return a&&typeof a=="object"&&!Array.isArray(a)?Object.entries(a).every(([s,i])=>{switch(s){case"eq":return r===i;case"ne":return r!==i;case"in":return Array.isArray(i)&&i.includes(r);case"notIn":return Array.isArray(i)&&!i.includes(r);case"isNull":return r==null===i;case"isNotNull":return r!=null===i;case"gt":return typeof r=="number"&&typeof i=="number"&&r>i;case"gte":return typeof r=="number"&&typeof i=="number"&&r>=i;case"lt":return typeof r=="number"&&typeof i=="number"&&r<i;case"lte":return typeof r=="number"&&typeof i=="number"&&r<=i;default:return!1}}):r===a}):!0}var ze=class extends Error{status;code;pointer;body;constructor(t,n){if(super(ne(n)),this.name="AdminApiError",this.status=t,this.body=n,ie(n)){this.code=h(n.code);let a=ie(n.data)?n.data:{};this.pointer=h(n.pointer)??h(a.pointer)}}};function ne(e){if(e instanceof Error)return e.message;try{let t=C(e),n=ie(t.data)?t.data:{};return[h(t.detail)??h(t.message)??"Request failed.",h(t.pointer)??h(n.pointer)].filter(Boolean).join(" ")||"Request failed."}catch{return"Request failed."}}function De(e){return ie(e)&&"data"in e?e.data:e}function Ln(e,t){let n=t.toLowerCase();for(let[a,r]of Object.entries(e))if(a.toLowerCase()===n)return r}var lt=class{transport;apiPrefix;currentRole;nativeMap;inferNativePostEditor;readable;schemaPromise=null;rolePromise=null;constructor(t){if(this.transport=t.transport,this.apiPrefix=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),this.currentRole=t.role??"subscriber",this.nativeMap=t.native??{},this.inferNativePostEditor=t.inferNativePostEditor??!1,this.readable=t.readable,t.initialSchema!==void 0)try{this.schemaPromise=Promise.resolve(ot(t.initialSchema))}catch{this.schemaPromise=null}}get role(){return this.currentRole}setRole(t){this.currentRole=t}nativeConfig(t){return this.nativeMap[t]}collectionForPostType(t){return Object.entries(this.nativeMap).find(([,n])=>n.postType===t)?.[0]??t}clearSchemaCache(){this.schemaPromise=null}resetSchemaCache(){this.clearSchemaCache()}async resolveRole(){return this.rolePromise?this.rolePromise:(this.rolePromise=this.requestJson({path:`${this.apiPrefix}/me`}).then(t=>{let n=C(De(t)),a=h(n.role);return a&&(this.currentRole=a),this.currentRole}).catch(()=>this.currentRole),this.rolePromise)}async requestRaw(t){let n=await this.transport.request(t);if(n.status<200||n.status>=300)throw new ze(n.status,n.body);return n}async requestJson(t){return(await this.requestRaw(t)).body}async schema(t){if(!t?.force&&this.schemaPromise)return this.schemaPromise;let n=this.requestJson({path:this.apiPrefix}).then(a=>ot(a)).catch(a=>{throw this.schemaPromise===n&&(this.schemaPromise=null),a});return this.schemaPromise=n,n}async collectionSpec(t,n){let a=(await this.schema(n)).collections[t];if(!a)throw new Error("Collection not found.");return a}targetPath(t,n=""){let a=this.nativeConfig(t);return a?`${a.path}${n}`:`${this.apiPrefix}/${encodeURIComponent(t)}${n}`}fromNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r=C(n),s=Object.fromEntries(Object.entries(fe(r.meta??{})).filter(([o])=>o in t.columns&&!(o in a)&&o!==t.primaryKey&&![t.title,t.content,t.slug,t.excerpt,"status","publishedAt"].includes(o)));for(let[o,l]of Object.entries(a))o in t.columns&&l in r&&(s[o]=r[l]);let i=(o,l,c=!1)=>{if(!l||!(o in r))return;let p=r[o];if(p&&typeof p=="object"){let d=C(p);d.raw!==void 0?s[l]=d.raw:typeof d.rendered=="string"?s[l]=c?it(d.rendered):d.rendered:s[l]=d.rendered}else s[l]=p};return i("id",t.primaryKey),i("title",t.title,!0),i("content",t.content,!1),i("slug",t.slug,!0),i("excerpt",t.excerpt,!0),i("status","status"),i("date_gmt","publishedAt"),typeof r.modified_gmt=="string"&&r.modified_gmt&&(s._modified=r.modified_gmt),typeof r.link=="string"&&r.link&&(s._link=r.link),s.status==="publish"&&(s.status="published"),s.status==="future"&&(s.status="scheduled"),s}toNative(t,n){let a=this.nativeConfig(t.name)?.terms??{},r={},s={};for(let[i,o]of Object.entries(n))i!==t.primaryKey&&(i in a?r[a[i]]=o:i===t.title?r.title=o:i===t.content?r.content=o:i===t.slug?r.slug=o:i===t.excerpt?r.excerpt=o:i==="status"?r.status=o==="published"?"publish":o==="scheduled"?"future":o:i==="publishedAt"?r.date_gmt=o:s[i]=o);return Object.keys(s).length&&(r.meta=s),r}usesNativeEditor(t,n,a){let r=this.currentRole,s=o=>(o===void 0||o===!0||o==="anyone"||typeof o=="string"&&["guest","subscriber","author","editor","admin"].includes(o))&&q(o,r);return!!((!!this.nativeConfig(t.name)||this.inferNativePostEditor&&t.kindType==="post"&&typeof t.route=="string"&&t.route.startsWith("/wp/v2/")&&s(t.access.update))&&t.content&&a&&[t.content,t.title,t.slug,"status","publishedAt"].every(o=>!o||!t.columns[o]||o in n&&s(t.columns[o].write)))}async list(t,n){let a=new URLSearchParams,r=!!this.nativeConfig(t.name);if(r){a.set("context","view");let N=t.columns.status?.options??[],v=w=>w==="published"?"publish":w==="scheduled"?"future":w;n.status&&n.status!=="all"?a.set("status",v(n.status)):N.length&&q(t.access.update,this.currentRole)&&["author","editor","admin"].includes(this.currentRole)&&a.set("status",N.map(v).join(",")),a.set("per_page",String(n.perPage)),a.set("page",String(n.page)),n.search&&a.set("search",n.search),n.orderBy&&a.set("orderby",n.orderBy===t.title?"title":n.orderBy==="_modified"?"modified":"id"),a.set("order",n.direction??"desc")}else{a.set("limit",String(n.perPage+1)),a.set("offset",String((n.page-1)*n.perPage));let N={};n.search&&t.title&&(N[t.title]={like:`%${n.search}%`}),n.status&&n.status!=="all"&&"status"in t.columns&&(N.status=n.status),Object.keys(N).length&&a.set("where",JSON.stringify(N)),n.orderBy&&a.set("orderBy",`${n.direction==="asc"?"":"-"}${n.orderBy}`)}let s=await this.requestRaw({path:this.targetPath(t.name,`?${a}`),...r?{needsHeaders:!0}:{}}),i=!r&&ie(s.body)?s.body:null,o=i?h(i.cursor)??h(i.nextCursor):void 0,l=r?s.body:De(s.body);if(!Array.isArray(l))throw new Error("Expected a list from the API.");let c=Ln(s.headers,"X-WP-Total"),p=i&&typeof i.total=="number"&&Number.isFinite(i.total)?i.total:void 0,d=r?c!==void 0?Number(c):void 0:p;return{hasMore:!!o||l.length>n.perPage,rows:l.slice(0,n.perPage).map(N=>r?this.fromNative(t,N):C(N)),total:typeof d=="number"&&Number.isFinite(d)?d:void 0}}async read(t,n){let a=`/${encodeURIComponent(n)}`,r=q(t.access.update,this.currentRole),s=this.nativeConfig(t.name);if(!s){let l=await this.requestJson({path:this.targetPath(t.name,a)});return{row:C(De(l)),editable:r}}let i=`${s.path}${a}`,o;try{o=await this.requestJson({path:`${i}?context=${r?"edit":"view"}`})}catch(l){let c=l instanceof ze?l.status:void 0;if(!r||c!==401&&c!==403)throw l;o=await this.requestJson({path:`${i}?context=view`}),r=!1}return{row:this.fromNative(t,o),editable:r}}async save(t,n,a){let r=!!this.nativeConfig(t.name),s=await this.requestJson({path:this.targetPath(t.name,a?`/${encodeURIComponent(a)}`:""),method:a&&!r?"PATCH":"POST",body:r?this.toNative(t,n):n});return r?this.fromNative(t,s):C(De(s))}async remove(t,n){await this.requestRaw({path:this.targetPath(t.name,`/${encodeURIComponent(n)}`),method:"DELETE"})}async readGlobal(t){let n=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`});return C(De(n))}async saveGlobal(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`,method:"PATCH",body:n});return C(De(a))}async searchMedia(t){let n=await this.requestJson({path:`/wp/v2/media?per_page=30&search=${encodeURIComponent(t)}`});if(!Array.isArray(n))throw new Error("Expected media results.");return n.map(a=>{let r=C(a),s=ie(r.title)?r.title:{},i=h(s.rendered);return{value:String(r.id),label:i?it(i):`#${String(r.id)}`}})}async getFile(t,n){let a=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}/${encodeURIComponent(String(n))}`});return C(De(a))}async uploadFile(t,n){let a=new FormData;a.append("file",n);let r=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}`,method:"POST",formData:a});return C(De(r))}};function Kt(e,t){let n=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),a=t.apiBaseUrl.replace(/\/+$/,"");return{request:async r=>{let i={...r.path===n||r.path.startsWith(`${n}/`)||r.path.startsWith(`${n}?`)?{url:`${a}${r.path.slice(n.length)}`}:{path:r.path},method:r.method,data:r.formData?void 0:r.body,body:r.formData,signal:r.signal};r.needsHeaders&&(i.parse=!1);try{let o=await e(i);if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((p,d)=>{l[d]=p});let c=o.status===204?null:await o.json().catch(()=>null);return{status:o.status,headers:l,body:c}}return{status:200,headers:{},body:o}}catch(o){if(typeof Response<"u"&&o instanceof Response){let l={};o.headers.forEach((p,d)=>{l[d]=p});let c=await o.json().catch(()=>({message:o.statusText||"Request failed."}));return{status:o.status,headers:l,body:c}}if(ie(o)){let l=ie(o.data)?o.data:{},c=Number(o.status??l.status);if(Number.isFinite(c)&&c>=400&&c<600)return{status:c,headers:{},body:o}}throw o}}}}var je=_(ae(),1),Le=_(Ee(),1);function me(e,t){let[n,a]=(0,Le.useState)({kind:"loading"});return(0,Le.useEffect)(()=>{let r=!0;return a({kind:"loading"}),e().then(s=>{r&&a({kind:"ready",value:s})},s=>{r&&a({kind:"error",message:ne(s),error:s})}),()=>{r=!1}},t),n}var qt=(0,Le.createContext)(null);function we({client:e,children:t}){return(0,je.jsx)(qt.Provider,{value:e,children:t})}function le(){let e=(0,Le.useContext)(qt);if(!e)throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");return e}function Re({state:e}){return e.kind==="error"?(0,je.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,je.jsx)("span",{children:e.message})}):(0,je.jsxs)("div",{role:"status",className:"sp-ui-loading",children:[(0,je.jsx)("span",{className:"sp-ui-spinner","aria-hidden":"true"}),(0,je.jsx)("span",{children:"Loading\u2026"})]})}var m=_(ae(),1),F=_(Ee(),1);function Ae(e){return typeof e=="string"||typeof e=="number"?String(e):""}function Wt(e,t,n,a,r,s=[]){return Object.entries(e).filter(([i,o])=>!s.includes(i)&&!o.generated&&(n?i in t:q(a==="create"?o.create:o.read,r))&&Ze(o.showIf,t))}function Zt(e,t,n,a){let r=n.type==="blocks"?`${encodeURIComponent(h(t.layout)??Object.keys(n.layouts)[0]??"")}/`:"";return`${e}/${a.key(t)}/${r}`}function Rt(e,t=new Set,n=e.editing===!1?"create":"update"){let{fields:a,values:r,objects:s,editing:i=!0,omit:o,path:l="",role:c="subscriber"}=e;for(let[p,d]of Wt(a,r,i,n,c,o)){let N=`${l}${p}`,v=r[p];if(d.type==="json")t.add(N);else if(d.type==="group"){let w=v!=null&&typeof v=="object"&&!Array.isArray(v)?C(v):{};Rt({fields:d.fields,values:w,objects:s,editing:i&&v!=null&&!s.isNew(w),path:`${N}/`,role:c},t,n)}else if((d.type==="repeater"||d.type==="blocks")&&Array.isArray(v))for(let w of v){let k=C(w),b=h(k.layout)??Object.keys(d.layouts)[0]??"";Rt({fields:d.type==="blocks"?d.layouts[b]??{}:d.fields,values:k,objects:s,editing:i&&!s.isNew(k),path:Zt(N,k,d,s),role:c},t,n)}}return t}function et(e){let[t,n]=(0,F.useState)(()=>new Map),a=e?Rt(e):void 0,r=a?new Map([...t].filter(([i])=>a.has(i))):t;(0,F.useLayoutEffect)(()=>{r.size!==t.size&&n(r)},[r,t]);let s=(0,F.useCallback)((i,o)=>{n(l=>{let c=new Map(l);return o===void 0?c.delete(i):c.set(i,o),c})},[]);return{drafts:r,change:s,valid:r.size===0}}var dt=(0,F.createContext)(null);function Gt({column:e,value:t,onChange:n,disabled:a}){let r=le(),[s,i]=(0,F.useState)(""),[o,l]=(0,F.useState)(!1),[c,p]=(0,F.useState)(!1),[d,N]=(0,F.useState)(-1),v=(0,F.useId)(),w=(0,F.useId)(),k=me(async()=>{if(e.reference){let x=e.reference,$=await r.collectionSpec(x.collection);return(await r.list($,{page:1,perPage:30,search:s})).rows.flatMap(D=>{let A=D[x.column];return typeof A!="string"&&typeof A!="number"?[]:[{value:String(A),label:$.title&&D[$.title]!=null?Ae(D[$.title]):`#${Ae(D[$.primaryKey])}`}]})}return r.searchMedia(s)},[r,e.reference?.collection,e.reference?.column,s]),b=Ae(t),P=k.kind==="ready"?k.value:[],S=t!=null&&!P.some(x=>x.value===b)?[{value:b,label:`#${b} (current)`},...P]:P,U=S.find(x=>x.value===b),L=c?s:t==null?"":U?.label??`#${b} (current)`,j=x=>x===""?null:e.type==="integer"||e.type==="media"||e.type==="mediaList"?Number(x):x,M=x=>{n(j(x.value)),p(!1),i(""),l(!1),N(-1)};return(0,m.jsxs)("div",{className:"sp-ui-field sp-ui-combobox-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:v,children:e.label}),(0,m.jsxs)("div",{className:"sp-ui-combobox",children:[(0,m.jsx)("input",{id:v,type:"text",role:"combobox",className:"sp-ui-input","aria-autocomplete":"list","aria-expanded":o,"aria-controls":w,"aria-activedescendant":o&&d>=0&&d<S.length?`${w}-opt-${d}`:void 0,placeholder:`Search ${e.label.toLowerCase()}\u2026`,disabled:a,value:L,onFocus:()=>{a||l(!0)},onBlur:()=>{l(!1),p(!1),i(""),N(-1)},onChange:x=>{let $=x.target.value;p(!0),i($),l(!0),N(0),$===""&&n(null)},onKeyDown:x=>{if(x.key==="ArrowDown")x.preventDefault(),l(!0),N($=>S.length?($+1)%S.length:-1);else if(x.key==="ArrowUp")x.preventDefault(),l(!0),N($=>S.length?$<=0?S.length-1:$-1:-1);else if(x.key==="Enter"&&o){if(x.preventDefault(),d>=0&&d<S.length){let $=S[d];$&&M($)}}else x.key==="Escape"&&(l(!1),p(!1),i(""),N(-1))}}),t!=null&&!a?(0,m.jsx)("button",{type:"button",className:"sp-ui-combobox-clear","aria-label":`Clear ${e.label}`,onMouseDown:x=>x.preventDefault(),onClick:()=>{n(null),p(!1),i(""),l(!1)},children:"\xD7"}):null,o?(0,m.jsx)("ul",{id:w,role:"listbox","aria-label":e.label,className:"sp-ui-combobox-list",children:S.length===0?(0,m.jsx)("li",{className:"sp-ui-combobox-empty",children:k.kind==="loading"?"Searching\u2026":"No matching records"}):S.map((x,$)=>(0,m.jsx)("li",{id:`${w}-opt-${$}`,role:"option","aria-selected":x.value===b,className:`sp-ui-combobox-option${x.value===b?" is-selected":""}${$===d?" is-active":""}`,onMouseDown:y=>y.preventDefault(),onMouseEnter:()=>N($),onClick:()=>M(x),children:x.label},x.value))}):null]}),(0,m.jsx)("p",{className:"sp-ui-help",children:e.help||"Search readable records. Clear to remove the reference."}),k.kind==="error"?(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,m.jsx)("span",{children:k.message})}):null]})}function An({column:e,value:t,onChange:n,disabled:a,onUploadPendingChange:r}){let s=le(),i=(0,F.useContext)(dt)?.onUploadPendingChange,o=r??i,l=(0,F.useRef)(o);l.current=o;let c=(0,F.useRef)(0),p=(0,F.useRef)(!0),[d,N]=(0,F.useState)(!1),[v,w]=(0,F.useState)(""),k=e.bucket??"",b=(0,F.useId)(),P=(0,F.useRef)(null);(0,F.useEffect)(()=>(p.current=!0,()=>{p.current=!1;let j=c.current;if(j>0){c.current=0;for(let M=0;M<j;M++)l.current?.(-1)}}),[]);let S=me(async()=>t==null?null:s.getFile(k,String(t)),[s,k,t]),U=S.kind==="ready"&&S.value?Ye(S.value.url):void 0,L=S.kind==="ready"&&S.value?h(S.value.filename)??`File #${String(t)}`:void 0;return(0,m.jsxs)("fieldset",{className:"sp-ui-fieldset",disabled:a||d,children:[(0,m.jsx)("legend",{children:e.label}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null,L?(0,m.jsx)("p",{className:"sp-ui-help",children:U?(0,m.jsx)("a",{href:U,target:"_blank",rel:"noopener noreferrer",children:L}):(0,m.jsx)("span",{children:L})}):null,S.kind==="error"?(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,m.jsx)("span",{children:S.message})}):null,v?(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,m.jsx)("span",{children:v})}):null,(0,m.jsxs)("div",{className:"sp-ui-form-actions",children:[(0,m.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a||d,onClick:()=>P.current?.click(),children:d?"Uploading\u2026":t==null?"Upload file":"Replace file"}),(0,m.jsx)("input",{ref:P,id:b,type:"file",tabIndex:-1,"aria-hidden":"true",className:"sp-ui-sr-only",disabled:a||d,onChange:j=>{let M=j.target.files?.[0];M&&(j.target.value="",N(!0),w(""),c.current+=1,l.current?.(1),(async()=>{try{let x=await s.uploadFile(k,M);if(typeof x.id!="number")throw new Error("The upload returned no file identity.");p.current&&n(x.id)}catch(x){p.current&&w(ne(x))}finally{c.current>0&&(c.current-=1,l.current?.(-1)),p.current&&N(!1)}})())}}),t!=null?(0,m.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost",disabled:a||d,onClick:()=>n(null),children:"Clear reference"}):null]})]})}function On({column:e,value:t,onChange:n,disabled:a,path:r}){let s=(0,F.useContext)(dt)?.validation,i=JSON.stringify(t??null),[o,l]=(0,F.useState)(()=>({value:i,source:JSON.stringify(t??null,null,2)}));o.value!==i&&l({value:i,source:JSON.stringify(t??null,null,2)});let c=s?.drafts.get(r)??(o.value===i?o.source:JSON.stringify(t??null,null,2)),p=s?.drafts.has(r)??!1,d=(0,F.useId)();return(0,m.jsxs)("div",{className:"sp-ui-field sp-ui-json",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,m.jsx)("textarea",{id:d,className:"sp-ui-textarea is-mono",value:c,disabled:a,"aria-invalid":p,ref:N=>N?.setCustomValidity(p?"Enter valid JSON before saving.":""),rows:8,onChange:N=>{let v=N.target.value;try{let w=JSON.parse(v);l({value:JSON.stringify(w),source:v}),n(w),s?.change(r),N.target.setCustomValidity("")}catch{s?.change(r,v),N.target.setCustomValidity("Enter valid JSON before saving.")}}}),p?(0,m.jsx)("span",{role:"alert",className:"sp-ui-field-error",children:"Enter valid JSON before saving."}):null,(0,m.jsx)("p",{className:"sp-ui-help",children:e.help||"JSON value"})]})}function Fn({column:e,value:t,onChange:n,disabled:a,editing:r,objects:s,operation:i,role:o,path:l}){let c=(0,F.useId)(),p=v=>q(i==="create"?v.create:v.write,o);if(e.reference||e.type==="media")return(0,m.jsx)(Gt,{column:e,value:t,onChange:n,disabled:a});if(e.type==="group"){let v=t&&typeof t=="object"&&!Array.isArray(t)?C(t):{},w=r&&t!=null&&!(typeof t=="object"&&s.isNew(t));return(0,m.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,m.jsx)("legend",{children:e.label}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null,(0,m.jsx)(_e,{path:`${l}/`,fields:e.fields,values:v,onChange:(k,b)=>{let P={...v,[k]:b};s.replace(v,P),w||s.mark(P),n(P)},editing:w,disabled:a})]})}if(e.type==="repeater"||e.type==="blocks"||e.type==="mediaList"){let v=Array.isArray(t)?t:[],w=Object.keys(e.layouts);return(0,m.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,m.jsx)("legend",{children:e.label}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null,v.map((k,b)=>{let P=e.type==="mediaList"?{}:C(k),S=h(P.layout)??w[0]??"",U=e.type==="blocks"?e.layouts[S]??{}:e.fields,L=r&&!(k!==null&&typeof k=="object"&&s.isNew(k)),j=(x,$=!1)=>{x!==null&&typeof x=="object"&&(k!==null&&typeof k=="object"&&s.replace(k,x),(!L||$)&&s.mark(x)),n(v.map((y,D)=>D===b?x:y))},M=k!==null&&typeof k=="object"?`${s.key(k)}:${e.type==="blocks"?S:""}`:String(b);return(0,m.jsxs)("div",{className:"sp-ui-repeat-item",children:[e.type==="mediaList"?(0,m.jsx)(Gt,{column:{...e,type:"media",label:`${e.label} ${b+1}`},value:k,onChange:j,disabled:a}):(0,m.jsxs)(m.Fragment,{children:[e.type==="blocks"?(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:`${c}-layout-${M}`,children:"Layout"}),(0,m.jsx)("select",{id:`${c}-layout-${M}`,className:"sp-ui-select",value:S,disabled:a,onChange:x=>{let $=x.target.value;j({layout:$,...Te(e.layouts[$]??{},p)},!0)},children:w.map(x=>(0,m.jsx)("option",{value:x,children:x},x))})]}):null,(0,m.jsx)(_e,{path:Zt(l,P,e,s),fields:U,values:P,onChange:(x,$)=>j({...P,[x]:$}),editing:L,disabled:a})]}),(0,m.jsx)("div",{children:(0,m.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",disabled:a,onClick:()=>n(v.filter((x,$)=>$!==b)),children:["Remove ",b+1]})})]},M)}),(0,m.jsx)("div",{children:(0,m.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:a,onClick:()=>{let k=w[0]??"",b=e.type==="mediaList"?null:e.type==="blocks"?{layout:k,...Te(e.layouts[k]??{},p)}:Te(e.fields,p);b&&s.mark(b),n([...v,b])},children:["Add ",e.label]})})]})}if(e.options.length)return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:c,children:e.label}),(0,m.jsxs)("select",{id:c,className:"sp-ui-select",multiple:e.multiple,required:!e.multiple&&e.required,value:e.multiple?Array.isArray(t)?t.map(Ae):[]:Ae(t),disabled:a,onChange:v=>{e.multiple?n([...v.target.selectedOptions].map(w=>w.value)):n(v.target.value)},children:[e.multiple?null:(0,m.jsx)("option",{value:"",children:"\u2014"}),e.options.map(v=>(0,m.jsx)("option",{value:v,children:v},v))]}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="boolean")return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsxs)("label",{className:"sp-ui-toggle-row",htmlFor:c,children:[(0,m.jsx)("input",{id:c,type:"checkbox",className:"sp-ui-toggle",checked:t===!0||t===1,disabled:a,onChange:v=>n(v.target.checked)}),(0,m.jsx)("span",{className:"sp-ui-label",children:e.label})]}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="file")return(0,m.jsx)(An,{column:e,value:t,onChange:n,disabled:a});if(e.type==="json")return(0,m.jsx)(On,{path:l,column:e,value:t,onChange:n,disabled:a});if(e.multiline||e.type==="richText")return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:c,children:e.label}),(0,m.jsx)("textarea",{id:c,className:"sp-ui-textarea",value:Ae(t),disabled:a,required:e.required,onChange:v=>n(v.target.value)}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});let d=e.type==="integer"||e.type==="real"?"number":e.type==="email"?"email":e.type==="url"?"url":e.type==="date"?"date":e.type==="timestamp"?"datetime-local":"text",N=d==="datetime-local"?Ae(t).replace(/Z$/,"").slice(0,19):Ae(t);return(0,m.jsxs)("div",{className:"sp-ui-field",children:[(0,m.jsx)("label",{className:"sp-ui-label",htmlFor:c,children:e.label}),(0,m.jsx)("input",{id:c,type:d,className:"sp-ui-input",value:N,step:e.type==="real"?"any":e.type==="integer"?"1":void 0,required:e.required,disabled:a,onChange:v=>{let w=v.target.value;n(d==="number"?w===""?null:Number(w):d==="datetime-local"?w?`${w}Z`:null:w)}}),e.help?(0,m.jsx)("p",{className:"sp-ui-help",children:e.help}):null]})}function _e({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:c,onUploadPendingChange:p}){let d=le(),N=(0,F.useContext)(dt),v=c??N?.role??d.role,[w]=(0,F.useState)(()=>new Oe),k=i??w,b=et(N||o?void 0:{fields:e,values:t,objects:k,editing:a,omit:s,path:l,role:v}),S=N??{objects:k,operation:a?"update":"create",validation:o??b,role:v,onUploadPendingChange:p};return(0,m.jsx)(dt.Provider,{value:S,children:(0,m.jsx)("div",{className:"sp-ui-fields",children:Wt(e,t,a,S.operation,S.role,s).map(([U,L])=>(0,m.jsx)(Fn,{path:`${l}${U}`,column:L,value:t[U],onChange:j=>n(U,j),disabled:r||!q(S.operation==="create"?L.create:L.write,S.role),editing:a,objects:S.objects,operation:S.operation,role:S.role},U))})})}var ke=_(ae(),1),I=_(Ee(),1);function Ie({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o,onChangeState:l}){let c=le(),[p,d]=(0,I.useState)(t),[N,v]=(0,I.useState)({}),[w,k]=(0,I.useState)(""),[b,P]=(0,I.useState)(!1),[S,U]=(0,I.useState)(0),[L,j]=(0,I.useState)(!1),[M,x]=(0,I.useState)(null),[$]=(0,I.useState)(()=>new Oe),y=et({fields:e,values:p,objects:$,editing:n,omit:a,role:c.role}),D=Object.keys(N).length>0,A=S>0,re=(0,I.useRef)(!1),ue=(0,I.useRef)(0),Ce=(0,I.useCallback)(ee=>{let se=Math.max(0,ue.current+ee);ue.current=se,U(se)},[]),he=(0,I.useRef)(s);he.current=s;let z=(0,I.useRef)(r);z.current=r;let ge=(0,I.useRef)(y.valid);ge.current=y.valid;let de=(0,I.useRef)(n);de.current=n;let te=(0,I.useRef)(N);te.current=N;let Q=(0,I.useRef)(p);Q.current=p;let K=(0,I.useRef)(l);K.current=l;let $e=(0,I.useRef)(o);$e.current=o;let ce=(0,I.useRef)(null),Je=(0,I.useCallback)(async()=>{if(ue.current>0){let B="Wait for file uploads to finish before saving.";throw k(B),new Error(B)}if(z.current||!ge.current)throw new Error("Fix errors before saving.");if(re.current)throw new Error("A save is already in progress.");re.current=!0,P(!0),k(""),j(!1);let ee={...te.current},se=de.current?ee:{...Q.current};try{let B=await he.current(se),Z={};for(let[ye,Se]of Object.entries(te.current))(!(ye in ee)||!Object.is(Se,ee[ye]))&&(Z[ye]=Se);let qe=Object.keys(Z).length>0;if(te.current=Z,v(Z),B){let ye=qe?{...B,...Z}:B;Q.current=ye,d(ye)}return j(!qe),B}catch(B){throw k(ne(B)),B}finally{re.current=!1,P(!1)}},[]);return(0,I.useLayoutEffect)(()=>{K.current?.({dirty:D,valid:y.valid,saving:b||A,save:Je})},[D,y.valid,b,A,Je]),(0,I.useEffect)(()=>{!M||!$e.current||D||b||A||!y.valid||ce.current!==M&&(ce.current=M,x(null),Promise.resolve($e.current(M)).catch(ee=>k(ne(ee))))},[M,D,b,A,y.valid]),(0,ke.jsxs)("form",{className:"sp-ui-form",onSubmit:ee=>{ee.preventDefault(),!(r||b||ue.current>0||!y.valid)&&Je().then(se=>{se&&o&&x(se)}).catch(()=>{})},children:[w?(0,ke.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,ke.jsx)("span",{children:w})}):null,L?(0,ke.jsx)("div",{role:"status",className:"sp-ui-notice sp-ui-notice-success",children:(0,ke.jsx)("span",{children:"Saved."})}):null,(0,ke.jsx)(_e,{fields:e,values:p,objects:$,jsonDrafts:y,editing:n,omit:a,disabled:r||b,onUploadPendingChange:Ce,onChange:(ee,se)=>{let B={...Q.current,[ee]:se};Q.current=B;let Z={...te.current,[ee]:se};te.current=Z,d(B),v(Z),j(!1)}}),(0,ke.jsx)("div",{className:"sp-ui-form-actions",children:(0,ke.jsx)("button",{type:"submit",className:"sp-ui-btn sp-ui-btn-primary",disabled:r||b||A||!y.valid||n&&!D,children:b?"Saving\u2026":i})})]})}var u=_(ae(),1),V=_(Ee(),1);function Yt(e){if(typeof e!="string"||!e)return"\u2014";let t=e.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(e)?`${e}Z`:e,n=new Date(t);return Number.isNaN(n.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(n)}function Tn(e){switch(e.toLowerCase()){case"published":case"publish":case"active":case"completed":case"paid":return"is-success";case"scheduled":case"future":case"processing":return"is-info";case"pending":case"review":case"private":return"is-warning";case"failed":case"cancelled":case"canceled":case"trash":case"archived":return"is-error";default:return""}}function tt(e){return e==null||e===""?"\u2014":typeof e=="boolean"?e?"Yes":"No":typeof e=="number"?String(e):typeof e=="string"?(e.includes("<")?St(e):e)||"\u2014":Array.isArray(e)?`${e.length} item${e.length===1?"":"s"}`:typeof e=="object"?JSON.stringify(e):String(e)}function Mn(e,t,n){if(e==="_modified")return(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:Yt(n)});if(!t)return(0,u.jsx)("span",{className:"sp-ui-cell-truncate",children:tt(n)});if(e==="status"||t.type==="enum"||t.options.length>0)return typeof n!="string"||!n?(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,u.jsx)("span",{className:`sp-ui-badge ${Tn(n)}`.trim(),children:xe(n)});if(t.type==="boolean"){let r=n===!0||n===1;return(0,u.jsx)("span",{className:`sp-ui-badge ${r?"is-success":""}`.trim(),children:r?"Yes":"No"})}if(t.type==="date"||t.type==="timestamp"||t.type==="datetime")return(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:Yt(n)});if(e==="slug"||t.type==="url"||t.type==="email"){let r=tt(n);return r==="\u2014"?(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,u.jsx)("code",{className:"sp-ui-cell-code",children:r})}let a=tt(n);return a==="\u2014"?(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,u.jsx)("span",{className:"sp-ui-cell-truncate",children:a})}function Xt({collection:e,query:t,onQueryChange:n,onCreate:a,onEdit:r,getRowHref:s,visibleColumns:i,onVisibleColumnsChange:o,onResetView:l,isViewModified:c,headerActions:p}){let d=le(),[N,v]=(0,V.useState)(0),[w,k]=(0,V.useState)(""),[b,P]=(0,V.useState)([]),[S,U]=(0,V.useState)(null),[L,j]=(0,V.useState)(!1),[M,x]=(0,V.useState)(!1),$=(0,V.useRef)(null),y=(0,V.useId)(),D=(0,V.useRef)(null),A=(0,V.useRef)(null),re=(0,V.useRef)(null),ue=(0,V.useRef)(L);ue.current=L;let Ce=(0,V.useRef)(!1),he=S!==null;(0,V.useEffect)(()=>{if(he){Ce.current=!0,re.current?.focus();let f=O=>{if(O.key==="Escape"){ue.current||(O.preventDefault(),U(null));return}if(O.key==="Tab"){let J=A.current;if(!J)return;let X=Array.from(J.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'));if(X.length===0){O.preventDefault(),J.focus();return}let pe=X[0],oe=X[X.length-1],H=document.activeElement;O.shiftKey?(!H||H===pe||!J.contains(H))&&(O.preventDefault(),oe.focus()):(!H||H===oe||!J.contains(H))&&(O.preventDefault(),pe.focus())}};return document.addEventListener("keydown",f),()=>{document.removeEventListener("keydown",f)}}if(Ce.current){Ce.current=!1;let f=D.current;D.current=null,f?.isConnected&&f.focus()}},[he]),(0,V.useEffect)(()=>{he&&L&&A.current?.focus()},[he,L]),(0,V.useEffect)(()=>{if(!M)return;let f=J=>{J.key==="Escape"&&x(!1)},O=J=>{$.current&&!$.current.contains(J.target)&&x(!1)};return window.addEventListener("keydown",f),window.addEventListener("mousedown",O),()=>{window.removeEventListener("keydown",f),window.removeEventListener("mousedown",O)}},[M]);let z=Math.max(1,t.page??1),ge=Math.min(100,Math.max(1,t.perPage??20)),de=t.search??"",te=t.status??"all",Q=t.orderBy??e.primaryKey,K=t.direction??"desc",$e=Fe(e),ce=!!d.nativeConfig(e.name),Je=q(e.access.create,d.role),ee=q(e.access.delete,d.role),se=!!(e.columns.status?.options?.length&&e.columns.status.options.length>1&&(!ce||q(e.access.update,d.role)&&["author","editor","admin"].includes(d.role))),B=me(()=>d.list(e,{page:z,perPage:ge,search:de,status:se?te:void 0,orderBy:Q,direction:K}),[d,e,z,ge,de,te,se,Q,K,N]),Z=e.title&&e.title in e.columns?e.title:e.primaryKey,qe=(0,V.useMemo)(()=>{let f=Qe(e,Z);return ce&&!e.ui?.defaultColumns?.length&&f.length<4&&f.push("_modified"),f},[e,Z,ce]),ye=(0,V.useMemo)(()=>{let f=Object.keys(e.columns).filter(O=>O!==Z);return ce&&f.push("_modified"),f},[e,Z,ce]),Se=(0,V.useMemo)(()=>i?i.filter(f=>f!==Z&&ye.includes(f)):qe,[i,Z,ye,qe]),mn=f=>{if(!o)return;let O=Se.includes(f)?Se.filter(J=>J!==f):[...Se,f];o(O)},vt=(0,V.useRef)(t);vt.current=t;let xt=(0,V.useRef)(n);xt.current=n;let wt=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(B.kind!=="ready")return;if(B.value.rows.length>0||z<=1){wt.current=null;return}let f=`${e.name}:${z}:${de}:${te}:${N}`;wt.current!==f&&(wt.current=f,xt.current({...vt.current,page:z-1}))},[B,e.name,z,de,te,N]);let ve=B.kind==="ready"?B.value.rows:[],Be=f=>String(f[e.primaryKey]),Ge=b.filter(f=>ve.some(O=>Be(O)===f)),hn=ve.length>0&&Ge.length===ve.length,Ut=f=>{n({...t,page:1,orderBy:f,direction:Q===f&&K==="desc"?"asc":"desc"})},zt=(f,O)=>{D.current=O,U(f)},gn=async f=>{j(!0),k("");try{let O=await Promise.allSettled(f.map(async pe=>{let oe=Be(pe);return await d.remove(e,oe),oe})),J=new Set,X=null;for(let pe of O)pe.status==="fulfilled"?J.add(pe.value):X===null&&(X=pe.reason);J.size>0&&(P(oe=>oe.filter(H=>!J.has(H))),z>1&&ve.length>0&&ve.every(oe=>J.has(Be(oe)))&&xt.current({...vt.current,page:z-1}),v(oe=>oe+1)),X!==null&&k(ne(X)),U(null)}finally{j(!1)}},bn=B.kind==="ready"?B.value.total??(z-1)*ge+ve.length+(B.value.hasMore?1:0):0,_t=Math.max(1,Math.ceil(bn/ge)),yn=B.kind==="ready"&&(B.value.hasMore||z<_t);return(0,u.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,u.jsxs)("header",{className:"sp-ui-header",children:[(0,u.jsxs)("div",{className:"sp-ui-header-text",children:[(0,u.jsx)("h1",{className:"sp-ui-title",children:e.label}),e.ui?.description?(0,u.jsx)("p",{className:"sp-ui-subtitle",children:e.ui.description}):null]}),(0,u.jsxs)("div",{className:"sp-ui-header-actions",children:[p,B.kind==="ready"?(0,u.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-primary",disabled:!Je,onClick:a,children:["New ",$e]}):null]})]}),se?(0,u.jsx)("div",{className:"sp-ui-tabs",role:"tablist","aria-label":"Filter by status",children:["all",...e.columns.status?.options??[]].map(f=>{let O=te===f;return(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":O,className:`sp-ui-tab${O?" is-active":""}`,onClick:()=>n({...t,page:1,status:f==="all"?void 0:f}),children:f==="all"?"All":xe(f)},f)})}):null,(0,u.jsxs)("div",{className:"sp-ui-toolbar",children:[e.title?(0,u.jsx)("input",{type:"search",className:"sp-ui-search",placeholder:`Search ${e.label.toLowerCase()}\u2026`,"aria-label":`Search ${e.label}`,value:de,onChange:f=>n({...t,page:1,search:f.target.value||void 0})}):(0,u.jsx)("div",{}),(0,u.jsxs)("div",{className:"sp-ui-toolbar-right",children:[ee&&Ge.length>0?(0,u.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",onClick:f=>zt(ve.filter(O=>Ge.includes(Be(O))),f.currentTarget),children:["Delete ",Ge.length," selected"]}):null,o?(0,u.jsxs)("div",{className:"sp-ui-view-options",ref:$,children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm","aria-expanded":M,"aria-haspopup":"dialog",onClick:()=>x(f=>!f),children:"View options"}),M?(0,u.jsxs)("div",{className:"sp-ui-view-config",role:"dialog","aria-label":"View options",children:[(0,u.jsx)("div",{className:"sp-ui-view-config-title",children:"Columns"}),(0,u.jsx)("div",{className:"sp-ui-view-config-list",children:ye.map(f=>{let O=e.columns[f],J=f==="_modified"?"Updated":O?.label??xe(f),X=Se.includes(f);return(0,u.jsx)("button",{type:"button","aria-pressed":X,className:`sp-ui-view-config-item${X?" is-active":""}`,onClick:()=>mn(f),children:J},f)})}),l?(0,u.jsx)("div",{className:"sp-ui-view-config-footer",children:(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",disabled:!c,onClick:()=>{l()},children:"Reset view"})}):null]}):null]}):null]})]}),w?(0,u.jsx)("div",{className:"sp-ui-body",style:{paddingBottom:0},children:(0,u.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,u.jsx)("span",{children:w}),(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>k(""),children:"Dismiss"})]})}):null,B.kind!=="ready"?(0,u.jsx)(Re,{state:B}):ve.length===0?(0,u.jsxs)("div",{className:"sp-ui-empty",children:[(0,u.jsx)("p",{children:z>1?`No ${e.label.toLowerCase()} on page ${z}.`:de||te!=="all"?`No matching ${e.label.toLowerCase()} found.`:`No ${e.label.toLowerCase()} yet.`}),z>1?(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:()=>n({...t,page:Math.max(1,z-1)}),children:"Previous page"}):null]}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("div",{className:"sp-ui-table-wrap",children:(0,u.jsxs)("table",{className:"sp-ui-table",children:[(0,u.jsx)("thead",{children:(0,u.jsxs)("tr",{children:[ee?(0,u.jsx)("th",{style:{width:36},children:(0,u.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select all ${e.label}`,checked:hn,onChange:f=>P(f.target.checked?ve.map(Be):[])})}):null,(0,u.jsx)("th",{"aria-sort":Q===Z?K==="asc"?"ascending":"descending":void 0,children:(0,u.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>Ut(Z),children:[e.columns[Z]?.label??xe(Z),Q===Z?(0,u.jsx)("span",{"aria-hidden":"true",children:K==="asc"?" \u2191":" \u2193"}):null]})}),Se.map(f=>{let O=e.columns[f],J=f==="_modified"||f===e.primaryKey||!ce&&O!==void 0,X=f==="_modified"?"Updated":O?.label??xe(f);return(0,u.jsx)("th",{"aria-sort":J&&Q===f?K==="asc"?"ascending":"descending":void 0,children:J?(0,u.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>Ut(f),children:[X,Q===f?(0,u.jsx)("span",{"aria-hidden":"true",children:K==="asc"?" \u2191":" \u2193"}):null]}):X},f)}),(0,u.jsx)("th",{style:{textAlign:"right"},children:"Actions"})]})}),(0,u.jsx)("tbody",{children:ve.map(f=>{let O=Be(f),J=Ge.includes(O),X=tt(f[Z]),pe=Ye(s?.(f)),oe=Ye(f._link);return(0,u.jsxs)("tr",{children:[ee?(0,u.jsx)("td",{children:(0,u.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select ${X}`,checked:J,onChange:H=>P(It=>H.target.checked?[...new Set([...It,O])]:It.filter(vn=>vn!==O))})}):null,(0,u.jsx)("td",{children:pe?(0,u.jsx)("a",{href:pe,className:"sp-ui-row-title",onClick:H=>{!H.metaKey&&!H.ctrlKey&&!H.shiftKey&&!H.altKey&&H.button===0&&(H.preventDefault(),r(f))},children:X}):(0,u.jsx)("button",{type:"button",className:"sp-ui-row-title",onClick:()=>r(f),children:X})}),Se.map(H=>(0,u.jsx)("td",{children:Mn(H,e.columns[H],f[H])},H)),(0,u.jsx)("td",{children:(0,u.jsxs)("div",{className:"sp-ui-row-actions",children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>r(f),children:"Edit"}),oe?(0,u.jsx)("a",{href:oe,target:"_blank",rel:"noopener noreferrer",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",children:"View"}):null,ee?(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:H=>zt([f],H.currentTarget),children:"Delete"}):null]})})]},O)})})]})}),(0,u.jsxs)("div",{className:"sp-ui-pagination",children:[(0,u.jsx)("span",{children:B.value.total!==void 0?`${B.value.total} item${B.value.total===1?"":"s"} \xB7 Page ${z} of ${_t}`:`Page ${z}`}),(0,u.jsxs)("div",{className:"sp-ui-pagination-controls",children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:z<=1,onClick:()=>n({...t,page:Math.max(1,z-1)}),children:"Previous"}),(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:!yn,onClick:()=>n({...t,page:z+1}),children:"Next"})]})]})]}),S?(0,u.jsx)("div",{className:"sp-ui-dialog-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":y,children:(0,u.jsxs)("div",{className:"sp-ui-dialog",ref:A,tabIndex:-1,children:[(0,u.jsx)("h2",{id:y,children:S.length===1?`Delete ${$e}`:`Delete ${S.length} ${e.label}`}),(0,u.jsx)("p",{children:S.length===1?`Delete "${tt(S[0]?.[e.title??e.primaryKey])}"?`:`Delete ${S.length} selected items?`}),(0,u.jsxs)("div",{className:"sp-ui-dialog-actions",children:[(0,u.jsx)("button",{ref:re,type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:L,onClick:()=>U(null),children:"Cancel"}),(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger",disabled:L,onClick:()=>void gn(S),children:L?"Deleting\u2026":"Delete"})]})]})}):null]})}var g=_(ae(),1),Ne=_(Ee(),1);function Pt({href:e,label:t,onBack:n}){return e?(0,g.jsxs)("a",{href:e,className:"sp-ui-breadcrumb",onClick:a=>{!a.metaKey&&!a.ctrlKey&&!a.shiftKey&&!a.altKey&&a.button===0&&(a.preventDefault(),n())},children:[(0,g.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]}):(0,g.jsxs)("button",{type:"button",className:"sp-ui-breadcrumb",onClick:n,children:[(0,g.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]})}function Qt({onSelectCollection:e,getCollectionHref:t,readable:n,refreshSchema:a=!1}){let r=le(),s=me(()=>r.schema({force:a}),[r,a]),i=n??r.readable;return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)("h1",{className:"sp-ui-title",children:"Collections"}),(0,g.jsx)("p",{className:"sp-ui-subtitle",children:"Your app\u2019s content and data."})]})}),(0,g.jsx)("div",{className:"sp-ui-body",children:s.kind!=="ready"?(0,g.jsx)(Re,{state:s}):(0,g.jsx)("div",{className:"sp-ui-cards",children:Object.values(s.value.collections).filter(o=>!i||i.includes(o.name)).map(o=>{let l=t?.(o.name),c=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("h2",{children:o.label}),o.ui?.description?(0,g.jsx)("p",{children:o.ui.description}):null,(0,g.jsxs)("span",{className:"sp-ui-card-meta",children:[Object.keys(o.columns).length," fields"]})]});return l?(0,g.jsx)("a",{href:l,className:"sp-ui-card",onClick:p=>{!p.metaKey&&!p.ctrlKey&&!p.shiftKey&&!p.altKey&&p.button===0&&(p.preventDefault(),e(o.name))},children:c},o.name):(0,g.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(o.name),children:c},o.name)})})})]})}function en({collection:e,onBack:t,backHref:n,onCreated:a,onChangeState:r,headerActions:s}){let i=le(),o=Fe(e),l=q(e.access.create,i.role),[c,p]=(0,Ne.useState)(null),d=(0,Ne.useRef)(null);(0,Ne.useEffect)(()=>{d.current=null,p(null)},[e.name]);let N=(0,Ne.useCallback)(async w=>{if(d.current)return d.current;let k=await i.save(e,w);return d.current=k,p(k),k},[i,e]),v=Te(e.columns,w=>q(w.create,i.role));return e.content&&e.columns.status?.options.includes("draft")&&q(e.columns.status.create,i.role)&&(v.status="draft"),(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsxs)("header",{className:"sp-ui-header",children:[(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)(Pt,{href:n,label:`Back to ${e.label}`,onBack:t}),(0,g.jsxs)("h1",{className:"sp-ui-title",children:["New ",o]})]}),s?(0,g.jsx)("div",{className:"sp-ui-header-actions",children:s}):null]}),(0,g.jsxs)("div",{className:"sp-ui-body is-constrained",children:[l?null:(0,g.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,g.jsx)("span",{children:"You cannot create records in this collection."})}),(0,g.jsx)(Ie,{fields:e.columns,initial:v,editing:!1,omit:[e.primaryKey],disabled:!l||c!==null,label:`Create ${o}`,submit:N,onSaved:a,onChangeState:r},e.name)]})]})}function tn({collection:e,id:t,onBack:n,backHref:a,onNativeEditorRequired:r,onChangeState:s,headerActions:i}){let o=le(),l=me(()=>o.read(e,t),[o,e,t]),c=(0,Ne.useCallback)(N=>o.save(e,N,t),[o,e,t]);if(l.kind!=="ready")return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)(Pt,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,g.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Fe(e)]})]})}),(0,g.jsx)(Re,{state:l})]});let{row:p,editable:d}=l.value;return r&&o.usesNativeEditor(e,p,d)?(0,g.jsx)(g.Fragment,{children:r(p)}):(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsxs)("header",{className:"sp-ui-header",children:[(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)(Pt,{href:a,label:`Back to ${e.label}`,onBack:n}),(0,g.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",Fe(e)]})]}),i?(0,g.jsx)("div",{className:"sp-ui-header-actions",children:i}):null]}),(0,g.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,g.jsx)(Ie,{fields:e.columns,initial:p,editing:!0,omit:[e.primaryKey],disabled:!d,submit:c,onChangeState:s},`${e.name}/${t}`)})]})}function nn({onSelectGlobal:e,getGlobalHref:t,refreshSchema:n=!1}){let a=le(),r=me(async()=>{let s=await a.schema({force:n});return(await Promise.all(Object.entries(s.globals).map(async([i,o])=>{try{return await a.readGlobal(i),{name:i,label:o.label,description:o.ui?.description}}catch(l){if(l instanceof ze&&(l.status===401||l.status===403))return null;throw l}}))).filter(i=>i!==null)},[a,n]);return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)("h1",{className:"sp-ui-title",children:"Globals"}),(0,g.jsx)("p",{className:"sp-ui-subtitle",children:"Site-wide structured settings and content."})]})}),(0,g.jsx)("div",{className:"sp-ui-body",children:r.kind!=="ready"?(0,g.jsx)(Re,{state:r}):(0,g.jsx)("div",{className:"sp-ui-cards",children:r.value.map(s=>{let i=t?.(s.name),o=(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("h2",{children:s.label}),s.description?(0,g.jsx)("p",{children:s.description}):null]});return i?(0,g.jsx)("a",{href:i,className:"sp-ui-card",onClick:l=>{!l.metaKey&&!l.ctrlKey&&!l.shiftKey&&!l.altKey&&l.button===0&&(l.preventDefault(),e(s.name))},children:o},s.name):(0,g.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(s.name),children:o},s.name)})})})]})}function an({name:e,onChangeState:t,refreshSchema:n=!1}){let a=le(),r=me(async()=>{let l=(await a.schema({force:n})).globals[e];if(!l)throw new Error("Global not found.");return{g:l,row:await a.readGlobal(e)}},[a,e,n]),s=(0,Ne.useCallback)(l=>a.saveGlobal(e,l),[a,e]);if(r.kind!=="ready")return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsx)("div",{className:"sp-ui-header-text",children:(0,g.jsx)("h1",{className:"sp-ui-title",children:"Global"})})}),(0,g.jsx)(Re,{state:r})]});let{g:i,row:o}=r.value;return(0,g.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,g.jsx)("header",{className:"sp-ui-header",children:(0,g.jsxs)("div",{className:"sp-ui-header-text",children:[(0,g.jsx)("h1",{className:"sp-ui-title",children:i.label}),i.ui?.description?(0,g.jsx)("p",{className:"sp-ui-subtitle",children:i.ui.description}):null]})}),(0,g.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,g.jsx)(Ie,{fields:i.fields,initial:o,editing:!0,disabled:!q(i.access.update,a.role),submit:s,onChangeState:t},e)})]})}var Et=_($t(),1);function be(){let e=C(window.spAdmin);return{native:Object.fromEntries(Object.entries(fe(e.native)).map(([n,a])=>{let r=C(a),s=h(r.path),i=h(r.postType);if(!s||!i)throw new Error("Missing native collection transport.");return[n,{path:s,postType:i,terms:Object.fromEntries(Object.entries(fe(r.terms??{})).map(([o,l])=>{let c=h(l);if(!c)throw new Error("Missing native taxonomy field.");return[o,c]}))}]})),api:(h(e.api)??"/wp-json/spacepress/v1").replace(/\/+$/,""),readable:Xe(e.readable),role:h(e.role)??"subscriber"}}var Dt,Ve=null;function Y(){if(Ve&&Dt===window.spAdmin)return Ve;let e=be();return Dt=window.spAdmin,Ve=new lt({transport:Kt(Et.default,{apiBaseUrl:e.api}),role:e.role,native:e.native,readable:e.readable}),Ve}function jt(e){return be().native[e]}function Ke(e){return{url:be().api+e}}function Ua(e,t=""){let n=jt(e);return n?{path:n.path+t}:Ke(`/${encodeURIComponent(e)}${t}`)}function sn(e){let t=C(e);return"data"in t?t.data:t}function za(){Ve?.clearSchemaCache(),Ve=null,Dt=void 0}async function _a(e){return Y().schema({force:e?.force??!0})}async function ut(e,t){return Y().collectionSpec(e,{force:t?.force??!0})}function nt(e){return ne(e)}function Me(e,t){return me(e,t)}function Ia(e){return Y().collectionForPostType(e)}function Va(e,t){return Y().fromNative(e,t)}function Ka(e,t){return Y().toNative(e,t)}async function Ha(e,t){return Y().read(e,t)}function Ja(e,t,n){return Y().usesNativeEditor(e,t,n)}async function qa(e,t,n){return Y().save(e,t,n)}async function Ga(e){try{return await(0,Et.default)({...e,parse:!1})}catch(t){throw t instanceof Response?await t.json():t}}async function Wa(e,t){return Y().remove(e,t)}async function Za(e,t){return Y().list(e,t)}function Ya(e,t){let n=Object.entries(be().native).find(([,a])=>a.postType===e)?.[0];return n?`/collections/${encodeURIComponent(n)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var ct=_(ae(),1);function tr(e){return et(e?{...e,role:e.role??be().role}:void 0)}function nr({fields:e,values:t,onChange:n,editing:a=!0,disabled:r=!1,omit:s=[],objects:i,jsonDrafts:o,path:l="",role:c}){let p=Y(),d=c??be().role;return(0,ct.jsx)(we,{client:p,children:(0,ct.jsx)("div",{className:"sp-ui-root",children:(0,ct.jsx)(_e,{fields:e,values:t,onChange:n,editing:a,disabled:r,omit:s,objects:i,jsonDrafts:o,path:l,role:d})})})}var G=_(Ee(),1);import{useNavigate as at,useParams as pt,useSearch as Bn}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='b178c72dbd']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b178c72dbd"),e.appendChild(document.createTextNode(`.sp-ui-root {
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
`)),document.head.appendChild(e)}import{useEntityValidity as Un,useRouter as zn}from"@spacepress-admin/admin-toolkit";import{useView as _n}from"@spacepress-admin/views";if(!document.head.querySelector("style[data-wp-hash='0ecf765947']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","0ecf765947"),e.appendChild(document.createTextNode(`.spacepress-schema-back {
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
`)),document.head.appendChild(e)}var E=_(ae(),1);function He({state:e}){let t=e.kind==="error"?{kind:"error",message:e.message,error:e.error}:e;return(0,E.jsx)("div",{className:"sp-ui-root",children:(0,E.jsx)(Re,{state:t})})}function rt(){let e=zn();return(0,G.useCallback)(t=>{try{return e?.buildLocation?.({to:t})?.href??t}catch{return t}},[e])}function ft(e){let{documentChanges:t,setDocumentChanges:n}=Un(),[a,r]=(0,G.useState)(null),[s,i]=(0,G.useState)(""),o=(0,G.useRef)(e);o.current=e;let l=(0,G.useRef)(null),c=(0,G.useCallback)(d=>{n(d)},[n]);(0,G.useLayoutEffect)(()=>()=>{n(null)},[n]),(0,G.useEffect)(()=>{!a||!o.current||!t||t.dirty||t.saving||!t.valid||l.current!==a&&(l.current=a,r(null),i(""),Promise.resolve().then(()=>o.current?.(a)).catch(d=>{i(ne(d))}))},[a,t]);let p=(0,G.useCallback)(d=>{o.current&&r(d)},[]);return{onChangeState:c,handleSaved:p,savedError:s}}function pr(){let e=at(),t=rt(),n=Y();return(0,E.jsx)(we,{client:n,children:(0,E.jsx)(Qt,{refreshSchema:!0,onSelectCollection:a=>{e({to:`/collections/${a}`})},getCollectionHref:a=>t(`/collections/${a}`)})})}function fr(){let{collection:e}=pt({from:"/collections/$collection"}),t=Me(()=>ut(e),[e]);return t.kind!=="ready"?(0,E.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,E.jsx)("header",{className:"sp-ui-header",children:(0,E.jsx)("div",{className:"sp-ui-header-text",children:(0,E.jsx)("h1",{className:"sp-ui-title",children:"Loading\u2026"})})}),(0,E.jsx)(He,{state:t})]}):(0,E.jsx)(In,{c:t.value},e)}function In({c:e}){let t=e.name,n=C(Bn({from:"/collections/$collection"})),a=at(),r=rt(),s=Y(),i=h(n.status),o=Math.max(1,Number(n.page)||1),l=h(n.search)??"",c=(0,G.useMemo)(()=>{let b=e.title&&e.title in e.columns?e.title:e.primaryKey,P=Qe(e,b);return jt(e.name)&&!e.ui?.defaultColumns?.length&&P.length<4&&P.push("_modified"),{type:"table",titleField:b,fields:P,perPage:20,sort:{field:e.primaryKey,direction:"desc"}}},[e]),{view:p,updateView:d,isModified:N,resetToDefault:v}=_n({kind:"spCollection",name:t,slug:"all",defaultView:c,queryParams:{page:o,search:l}}),w={page:o,perPage:Math.min(100,Math.max(1,p.perPage??20)),search:l,status:i,orderBy:p.sort?.field??e.primaryKey,direction:p.sort?.direction==="asc"?"asc":"desc"},k=(0,G.useCallback)(b=>{let P=Math.max(1,b.page??1),S=b.search||void 0,U=b.status&&b.status!=="all"?b.status:void 0;(P!==o||(S??"")!==l||U!==i)&&a({to:`/collections/${t}`,search:{page:P,search:S,status:U}});let L=b.perPage??p.perPage??20,j=b.orderBy?{field:b.orderBy,direction:b.direction==="asc"?"asc":"desc"}:p.sort;(L!==p.perPage||j?.field!==p.sort?.field||j?.direction!==p.sort?.direction)&&d({...p,perPage:L,sort:j})},[t,a,o,p,l,i,d]);return(0,E.jsx)(we,{client:s,children:(0,E.jsx)(Xt,{collection:e,query:w,onQueryChange:k,onCreate:()=>{a({to:`/collections/${t}/-/new`})},onEdit:b=>{a({to:`/collections/${t}/${encodeURIComponent(String(b[e.primaryKey]))}`})},getRowHref:b=>r(`/collections/${t}/${encodeURIComponent(String(b[e.primaryKey]))}`),visibleColumns:p.fields,onVisibleColumnsChange:b=>{d({...p,fields:b})},isViewModified:N,onResetView:()=>{v(),a({to:`/collections/${t}`,search:{page:1,search:w.search||void 0}})}})})}function mr({fields:e,initial:t,editing:n,omit:a=[],disabled:r,submit:s,label:i="Save changes",onSaved:o}){let l=Y(),{onChangeState:c,handleSaved:p,savedError:d}=ft(o);return(0,E.jsx)(we,{client:l,children:(0,E.jsxs)("div",{className:"sp-ui-root",children:[d?(0,E.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,E.jsx)("span",{children:d})}):null,(0,E.jsx)(Ie,{fields:e,initial:t,editing:n,omit:a,disabled:r,submit:s,label:i,onSaved:o?p:void 0,onChangeState:c})]})})}function hr(){let{collection:e}=pt({from:"/collections/$collection/-/new"}),t=Me(()=>ut(e),[e]),n=at(),a=rt(),r=Y(),[s,i]=(0,G.useState)(null),[o,l]=(0,G.useState)("");(0,G.useEffect)(()=>{i(null),l("")},[e]);let c=(0,G.useCallback)(async b=>{l("");try{await n({to:`/collections/${e}/${encodeURIComponent(b)}`})}catch(P){l(ne(P))}},[e,n]),p=(0,G.useCallback)(async b=>{if(t.kind!=="ready")return;let P=String(b[t.value.primaryKey]);i(P),await c(P)},[c,t]),{onChangeState:d,handleSaved:N,savedError:v}=ft(p);if(t.kind!=="ready")return(0,E.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,E.jsx)("header",{className:"sp-ui-header",children:(0,E.jsx)("div",{className:"sp-ui-header-text",children:(0,E.jsx)("h1",{className:"sp-ui-title",children:"New record"})})}),(0,E.jsx)(He,{state:t})]});let w=s!==null?`/collections/${e}/${encodeURIComponent(s)}`:null,k=o||v;return(0,E.jsxs)(we,{client:r,children:[k?(0,E.jsx)("div",{className:"sp-ui-root",style:{padding:"16px 24px 0"},children:(0,E.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,E.jsx)("span",{children:s!==null?`Record created, but navigation failed: ${k}`:k}),s!==null&&w?(0,E.jsx)("a",{href:a(w),className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",onClick:b=>{!b.metaKey&&!b.ctrlKey&&!b.shiftKey&&!b.altKey&&b.button===0&&(b.preventDefault(),c(s))},children:"Open created record"}):null]})}):null,(0,E.jsx)(en,{collection:t.value,backHref:a(`/collections/${e}`),onBack:()=>{n({to:`/collections/${e}`})},onCreated:N,onChangeState:d})]})}function gr(){let{collection:e,slug:t}=pt({from:"/collections/$collection/$slug"}),n=Me(()=>ut(e),[e]),a=at(),r=rt(),s=Y(),{onChangeState:i}=ft();return n.kind!=="ready"?(0,E.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,E.jsx)("header",{className:"sp-ui-header",children:(0,E.jsx)("div",{className:"sp-ui-header-text",children:(0,E.jsx)("h1",{className:"sp-ui-title",children:"Edit record"})})}),(0,E.jsx)(He,{state:n})]}):(0,E.jsx)(we,{client:s,children:(0,E.jsx)(tn,{collection:n.value,id:t,backHref:r(`/collections/${e}`),onBack:()=>{a({to:`/collections/${e}`})},onNativeEditorRequired:()=>null,onChangeState:i})})}function br(){let e=at(),t=rt(),n=Y();return(0,E.jsx)(we,{client:n,children:(0,E.jsx)(nn,{refreshSchema:!0,onSelectGlobal:a=>{e({to:`/globals/${a}`})},getGlobalHref:a=>t(`/globals/${a}`)})})}function yr(){let{name:e}=pt({from:"/globals/$name"}),t=Y(),{onChangeState:n}=ft();return(0,E.jsx)(we,{client:t,children:(0,E.jsx)(an,{name:e,refreshSchema:!0,onChangeState:n})})}var T=_(Ee(),1),Pe=_($t(),1),yt=_(ln(),1);var ht=_(mt(),1),Lt=_(ae(),1),At=(0,Lt.jsx)(ht.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Lt.jsx)(ht.Path,{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z"})});var gt=_(mt(),1),Ot=_(ae(),1),Ft=(0,Ot.jsx)(gt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Ot.jsx)(gt.Path,{d:"m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z"})});var bt=_(mt(),1),Tt=_(ae(),1),Mt=(0,Tt.jsx)(bt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,Tt.jsx)(bt.Path,{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z"})});var W=_(cn(),1);import{useParams as Vn,useNavigate as pn,useSearch as Kn}from"@wordpress/route";import{Page as fn,RouterLink as st,createConfirmModal as Hn,useDocumentChanges as Jn}from"@spacepress-admin/admin-toolkit";import{DataViews as qn,useView as Gn}from"@spacepress-admin/views";import{uploadAttachment as Wn}from"@spacepress-admin/attachment-importer";var R=_(ae(),1);function Zn(e){if(h(e.media_type)!=="image")return;let t=e.media_details&&typeof e.media_details=="object"?C(e.media_details):void 0,n=t?.sizes&&typeof t.sizes=="object"?C(t.sizes):void 0;for(let a of["medium","thumbnail","medium_large","full"]){let r=n?.[a];if(r&&typeof r=="object"){let s=h(C(r).source_url);if(s)return s}}return h(e.source_url)}function Bt(e){let t=e.title&&typeof e.title=="object"?C(e.title):{},n=h(t.rendered)??h(t.raw);return n?(0,yt.decodeEntities)(n):`#${String(e.id)}`}function Yn(e){if(typeof e!="string"||!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(t)}function Br(){let e=C(Kn({from:"/media"})),t=pn(),n=Math.max(1,Number(e.page)||1),a=h(e.search)??"",r=(0,T.useMemo)(()=>({type:"grid",mediaField:"thumbnail",titleField:"title",fields:["mime_type","date"],perPage:24,sort:{field:"date",direction:"desc"}}),[]),s=(0,T.useMemo)(()=>({grid:{},table:{}}),[]),i=(0,T.useCallback)(y=>{t({to:"/media",search:{page:y.page,search:y.search||void 0}})},[t]),{view:o,updateView:l,isModified:c,resetToDefault:p}=Gn({kind:"spMedia",name:"attachment",slug:"all",defaultView:r,defaultLayouts:s,queryParams:{page:n,search:a},onChangeQueryParams:i}),d=o.perPage??24,[N,v]=(0,T.useState)(0),[w,k]=(0,T.useState)(!1),[b,P]=(0,T.useState)(""),S=q("author",be().role),U=q("editor",be().role),L=(0,T.useCallback)(y=>{y.length&&(k(!0),P(""),Promise.allSettled(y.map(Wn)).then(D=>{P(D.flatMap(A=>A.status==="rejected"?[nt(A.reason)]:[]).join(" ")),v(A=>A+1)}).finally(()=>k(!1)))},[]),j=Me(async()=>{let y=await(0,Pe.default)({path:`/wp/v2/media?context=view&per_page=${d}&page=${n}&search=${encodeURIComponent(a)}`,parse:!1}),D=await y.json();if(!Array.isArray(D))throw new Error("Expected media results.");return{rows:D.map(A=>C(A)),total:Number(y.headers.get("X-WP-Total"))}},[n,d,a,N]),M=(0,T.useMemo)(()=>Hn({modalHeader:y=>y.length===1?"Delete media file":`Delete ${y.length} media files`,intent:"delete-permanently",message:y=>y.length===1?`Delete "${Bt(y[0])}" permanently? References to it will be cleared.`:`Delete ${y.length} files permanently? References to them will be cleared.`,onSubmit:async(y,D)=>{D(!0),P("");try{await Promise.all(y.map(A=>(0,Pe.default)({...Ke(`/media/${encodeURIComponent(String(A.id))}`),method:"DELETE"}))),v(A=>A+1)}catch(A){P(nt(A))}}}),[]),x=(0,T.useMemo)(()=>{let y=[{id:"edit-details",label:"Edit details",isPrimary:!0,icon:Ft,supportsBulk:!1,callback:D=>{let A=D[0];A&&t({to:`/media/${encodeURIComponent(String(A.id))}`})}},{id:"edit-image",label:"Edit image",isPrimary:!1,icon:At,supportsBulk:!1,isEligible:D=>U&&h(D.media_type)==="image",callback:D=>{let A=D[0];A&&t({to:`/types/attachment/edit/${encodeURIComponent(String(A.id))}`})}}];return U&&y.push({id:"delete-media",label:"Delete",isPrimary:!1,icon:Mt,supportsBulk:!0,...M}),y},[U,t,M]),$=(0,T.useMemo)(()=>[{id:"thumbnail",label:"Preview",enableSorting:!1,filterBy:!1,render:({item:y})=>{let D=Zn(y),A=Bt(y);if(D)return(0,R.jsx)(st,{className:"spacepress-schema-media-thumb",to:`/media/${String(y.id)}`,children:(0,R.jsx)("img",{src:D,alt:h(y.alt_text)||A,loading:"lazy"})});let re=h(y.mime_type)??"file",ue=re.includes("/")?re.split("/")[1].toUpperCase():re.toUpperCase();return(0,R.jsx)(st,{className:"spacepress-schema-media-thumb is-file",to:`/media/${String(y.id)}`,children:(0,R.jsx)("span",{children:ue})})}},{id:"title",label:"Title",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,R.jsx)(st,{className:"spacepress-schema-title-link",to:`/media/${String(y.id)}`,children:Bt(y)})},{id:"mime_type",label:"Type",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,R.jsx)("span",{className:"spacepress-schema-badge is-neutral",children:h(y.mime_type)??"\u2014"})},{id:"date",label:"Uploaded",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,R.jsx)("span",{className:"spacepress-schema-cell-muted",children:Yn(y.date_gmt??y.date)})},{id:"alt_text",label:"Alt text",enableSorting:!1,filterBy:!1,render:({item:y})=>(0,R.jsx)("span",{className:"spacepress-schema-cell-truncate",children:h(y.alt_text)||"\u2014"})}],[]);return(0,R.jsx)(fn,{title:"Media",hasPadding:!1,actions:S&&(0,R.jsx)(W.FormFileUpload,{accept:"image/*,video/*,audio/*,application/pdf",multiple:!0,onChange:y=>{L(Array.from(y.target.files??[]))},render:({openFileDialog:y})=>(0,R.jsx)(W.Button,{variant:"primary",disabled:w,isBusy:w,onClick:y,children:"Add Media File"})}),children:(0,R.jsxs)("div",{className:"spacepress-schema-media-surface",children:[S&&(0,R.jsx)(W.DropZone,{label:"Drop files to upload",onFilesDrop:y=>L(y)}),b&&(0,R.jsx)(W.Notice,{status:"error",isDismissible:!0,onRemove:()=>P(""),children:b}),j.kind!=="ready"?(0,R.jsx)(He,{state:j}):(0,R.jsx)(qn,{showLayoutSwitcher:!0,data:j.value.rows,fields:$,view:o,actions:x,onChangeView:y=>l({...y,page:y.search!==a||y.perPage!==d?1:y.page}),onReset:c?()=>{p(),i({page:1,search:a})}:!1,getItemId:y=>String(y.id),defaultLayouts:s,paginationInfo:{totalItems:j.value.total,totalPages:Math.max(1,Math.ceil(j.value.total/d))}})]})})}function Xn(e){return e&&typeof e=="object"&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"?{x:e.x,y:e.y}:{x:.5,y:.5}}function Ur(){let{id:e}=Vn({from:"/media/$id"}),t=Me(async()=>{let[n,a]=await Promise.all([(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=edit`}).catch(()=>(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=view`})),(0,Pe.default)(Ke(`/media/${encodeURIComponent(e)}`))]);return{core:C(n),sp:C(sn(a))}},[e]);return(0,R.jsx)(fn,{title:"Media details",breadcrumbs:(0,R.jsx)(st,{className:"spacepress-schema-back",to:"/media",children:"Back to Media"}),contentWidth:"constrained",children:t.kind!=="ready"?(0,R.jsx)(He,{state:t}):(0,R.jsx)(Qn,{id:e,core:t.value.core,sp:t.value.sp},e)})}function Qn({id:e,core:t,sp:n}){let[a,r]=(0,T.useState)(h(n.alt)??""),[s,i]=(0,T.useState)(Xn(n.focal)),[o,l]=(0,T.useState)(h(C(t.title).raw)??(0,yt.decodeEntities)(h(C(t.title).rendered)??"")),[c,p]=(0,T.useState)(h(C(t.caption).raw)??(0,yt.decodeEntities)(h(C(t.caption).rendered)??"")),[d,N]=(0,T.useState)(!1),[v,w]=(0,T.useState)(""),[k,b]=(0,T.useState)(""),[P,S]=(0,T.useState)(!1),U=pn(),L="raw"in C(t.title),j=q("editor",be().role),[M,x]=(0,T.useState)({alt:a,point:s}),[$,y]=(0,T.useState)({title:o,caption:c}),[D,A]=(0,T.useState)(!1),re=(0,T.useRef)(!1),ue=(0,T.useRef)(!1),Ce=j&&(a!==M.alt||s.x!==M.point.x||s.y!==M.point.y),he=L&&(o!==$.title||c!==$.caption),z=(0,T.useCallback)(async(K,$e)=>{if(re.current)throw new Error("A save is already in progress.");re.current=!0,N(!0),w(""),b("");try{await K(),b($e)}catch(ce){throw w(nt(ce)),ce}finally{re.current=!1,N(!1)}},[]),ge=(0,T.useCallback)(async()=>{if(!j)throw new Error("Media cannot be edited.");let K={alt:a,point:s};await(0,Pe.default)({...Ke(`/media/${encodeURIComponent(e)}`),method:"PATCH",data:{alt:K.alt,focal:K.point}}),x(K)},[j,e,a,s]),de=(0,T.useCallback)(async()=>{if(!L)throw new Error("Caption and title cannot be edited.");let K={title:o,caption:c};await(0,Pe.default)({path:`/wp/v2/media/${encodeURIComponent(e)}`,method:"POST",data:K}),y(K)},[L,e,o,c]),te=(0,T.useCallback)(()=>z(async()=>{Ce&&await ge(),he&&await de()},"Media saved."),[z,Ce,he,ge,de]),Q=Jn({dirty:!D&&(Ce||he),valid:!0,saving:d,save:te});return(0,T.useEffect)(()=>{!D||!Q||Q.dirty||Q.saving||ue.current||(ue.current=!0,U({to:"/media"}).catch(K=>w(nt(K))))},[D,Q,U]),(0,R.jsxs)("div",{className:"spacepress-schema-form",children:[v&&(0,R.jsx)(W.Notice,{status:"error",isDismissible:!1,children:v}),k&&(0,R.jsx)(W.Notice,{status:"success",isDismissible:!1,children:k}),h(t.media_type)==="image"&&(0,R.jsx)("img",{className:"spacepress-schema-media-preview",src:h(t.source_url),alt:a}),L&&h(t.media_type)==="image"&&(0,R.jsx)(st,{to:`/types/attachment/edit/${encodeURIComponent(e)}`,children:"Edit image"}),(0,R.jsxs)("form",{onSubmit:K=>{K.preventDefault(),z(ge,"Media saved.").catch(()=>{})},children:[(0,R.jsx)(W.TextControl,{label:"Alt text",value:a,onChange:r,disabled:!j||d||D}),j&&h(t.media_type)==="image"&&(0,R.jsx)(W.FocalPointPicker,{label:"Focal point",url:h(t.source_url)??"",value:s,onChange:i}),(0,R.jsx)(W.Button,{type:"submit",variant:"primary",disabled:!j||d||D,children:"Save media"})]}),(0,R.jsxs)("form",{className:"spacepress-schema-caption-form",onSubmit:K=>{K.preventDefault(),z(de,"Caption and title saved.").catch(()=>{})},children:[(0,R.jsx)("h2",{children:"Caption and title"}),(0,R.jsx)("p",{children:"These fields use WordPress permissions."}),(0,R.jsx)(W.TextControl,{label:"Title",value:o,onChange:l,disabled:!L||d||D}),(0,R.jsx)(W.TextareaControl,{label:"Caption",value:c,onChange:p,disabled:!L||d||D}),(0,R.jsx)(W.Button,{type:"submit",variant:"secondary",disabled:!L||d||D,children:"Save caption and title"})]}),j&&(0,R.jsx)("div",{className:"spacepress-schema-caption-form",children:P?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("p",{children:"Delete this file permanently? References to it will be cleared."}),(0,R.jsx)(W.Button,{variant:"primary",isDestructive:!0,disabled:d,onClick:()=>{z(async()=>{await(0,Pe.default)({...Ke(`/media/${encodeURIComponent(e)}`),method:"DELETE"}),A(!0)},"Deleted.").catch(()=>{})},children:"Confirm delete"}),(0,R.jsx)(W.Button,{variant:"tertiary",onClick:()=>S(!1),children:"Cancel"})]}):(0,R.jsx)(W.Button,{variant:"tertiary",isDestructive:!0,onClick:()=>S(!0),children:"Delete media"})})]})}export{fr as CollectionList,mr as DocumentForm,Oe as EditingObjects,nr as Fields,yr as GlobalDocument,br as Globals,He as Loading,Ur as MediaDocument,Br as MediaLibrary,hr as NewDocument,pr as Overview,gr as PlainDocument,q as allowed,Ke as api,be as bootstrap,Ia as collectionForPostType,ut as collectionSpec,We as columns,it as decodeHtmlEntities,Qe as defaultListColumns,Te as defaults,Ya as entityEditorPath,Va as fromNative,Y as getAdminClient,ie as isRow,xe as label,Za as list,fe as map,nt as message,jt as native,Ja as nativeEditor,C as object,ot as parseDescribedSchema,Ct as parseSchema,Ha as read,Wa as remove,za as resetSchemaCache,Ga as response,qa as save,_a as schema,Fe as singularLabel,Xe as strings,St as stripHtml,Ua as target,h as text,Ka as toNative,sn as unwrap,tr as useFieldDrafts,Me as useLoad,Ze as visible};
