import '__i18n__';
var ia=Object.create;var jt=Object.defineProperty;var oa=Object.getOwnPropertyDescriptor;var la=Object.getOwnPropertyNames;var da=Object.getPrototypeOf,ua=Object.prototype.hasOwnProperty;var $e=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var pa=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of la(t))!ua.call(e,s)&&s!==a&&jt(e,s,{get:()=>t[s],enumerable:!(n=oa(t,s))||n.enumerable});return e};var O=(e,t,a)=>(a=e!=null?ia(da(e)):{},pa(t||!e||!e.__esModule?jt(a,"default",{value:e,enumerable:!0}):a,e));var G=$e((Ka,Lt)=>{"use strict";Lt.exports=window.ReactJSXRuntime});var ke=$e((Ha,Et)=>{"use strict";Et.exports=window.React});var mt=$e((Nn,Kt)=>{"use strict";Kt.exports=window.wp.apiFetch});var Gt=$e((is,Jt)=>{"use strict";Jt.exports=window.wp.htmlEntities});var at=$e((os,Wt)=>{"use strict";Wt.exports=window.wp.primitives});var Yt=$e((hs,Zt)=>{"use strict";Zt.exports=window.wp.components});var ve=class{created=new WeakSet;keys=new WeakMap;next=0;isNew(t){return this.created.has(t)}mark(t){this.created.add(t)}key(t){let a=this.keys.get(t);return a===void 0&&(a=this.next++,this.keys.set(t,a)),a}replace(t,a){this.isNew(t)&&this.mark(a),this.keys.set(a,this.key(t))}};function Q(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function w(e){if(!Q(e))throw new Error("Expected an object from the API.");return e}function ae(e){return Array.isArray(e)&&e.length===0?{}:w(e)}function f(e){return typeof e=="string"?e:void 0}function _e(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}function ot(e){return typeof e=="string"||typeof e=="boolean"?e:void 0}function ca(e){if(e==null)return;let t=w(e),a=f(t.collection),n=f(t.column);if(!a||!n)throw new Error("Missing referenced collection or column.");return{collection:a,column:n}}function Be(e){return Object.fromEntries(Object.entries(ae(e)).map(([t,a])=>{let n=w(a),s=n.access?w(n.access):{},r=n.default?w(n.default):{},i=Q(n.ui)?n.ui:{};return[t,{type:f(n.type)??"text",label:f(n.label)??f(i.label)??oe(t),help:f(n.help)??f(i.help)??f(n.description)??"",required:n.notNull===!0&&n.default===void 0&&n.autoIncrement!==!0,generated:n.autoIncrement===!0||n.onUpdate!==void 0||r.now===!0||r.fn!==void 0,multiple:n.multiple===!0,multiline:n.multiline===!0,options:_e(n.enum),fields:n.fields?Be(n.fields):{},layouts:n.layouts?Object.fromEntries(Object.entries(w(n.layouts)).map(([o,l])=>[o,Be(l)])):{},bucket:f(n.bucket),reference:ca(n.references),showIf:n.showIf?w(n.showIf):void 0,read:ot(s.read),create:ot(s.create),write:ot(s.update),initial:r.value}]}))}function fa(e){if(!Q(e))return;let t={},a=f(e.icon);a&&(t.icon=a);let n=f(e.singularLabel);n&&(t.singularLabel=n);let s=f(e.description);s&&(t.description=s);let r=f(e.group);r&&(t.group=r);let i=_e(e.defaultColumns);return i.length&&(t.defaultColumns=i),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function ma(e){if(!Q(e))return;let t={},a=f(e.icon);a&&(t.icon=a);let n=f(e.description);n&&(t.description=n);let s=f(e.group);return s&&(t.group=s),e.hidden===!0&&(t.hidden=!0),Object.keys(t).length?t:void 0}function dt(e){let t=w(e);return{collections:Object.fromEntries(Object.entries(ae(t.collections)).map(([a,n])=>{let s=w(n);return[a,{name:a,label:f(s.label)??oe(a),columns:Be(s.columns),primaryKey:f(s.primaryKey)??"id",title:f(s.title),content:f(s.content),slug:f(s.slug),excerpt:f(s.excerpt),storage:f(s.storage)??f(s.kind),kindType:f(s.type),route:f(s.route),ui:fa(s.ui),access:ae(s.access)}]})),globals:Object.fromEntries(Object.entries(ae(t.globals)).map(([a,n])=>{let s=w(n);return[a,{label:f(s.label)??oe(a),fields:Be(s.fields),ui:ma(s.ui),access:ae(s.access)}]}))}}var ha=new Set(["post","users","table","taxonomy"]);function Ge(e){let t=w(e),a="data"in t?w(t.data):t;if("collections"in a&&!("kinds"in a))return dt(a);let n=ae(a.kinds),s=Object.fromEntries(Object.entries(n).filter(([,r])=>{let i=w(r);return ha.has(String(i.type))&&i.columns!==void 0}));return dt({...a,collections:s})}function oe(e){return e.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/^./,t=>t.toUpperCase())}function xe(e){if(e.ui?.singularLabel)return e.ui.singularLabel;let t=e.label.trim();if(!t)return"Record";let a=t.split(/\s+/),n=a[a.length-1]??"",s=n;return/[^aeiou]ies$/i.test(n)&&n.length>3?s=n.slice(0,-3)+(n.endsWith("IES")?"Y":"y"):/(ses|xes|zes|ches|shes)$/i.test(n)&&n.length>4?s=n.slice(0,-2):/s$/i.test(n)&&!/(ss|us|is)$/i.test(n)&&n.length>2&&(s=n.slice(0,-1)),a[a.length-1]=s,a.join(" ")}var ga=new Set(["richText","blocks","repeater","group","json","mediaList","media"]);function Ue(e,t){if(e.ui?.defaultColumns?.length)return e.ui.defaultColumns.filter(s=>s!==t&&s in e.columns);let a=Object.entries(e.columns).filter(([s,r])=>!(s===t||s===e.primaryKey||s===e.content||s===e.excerpt||ga.has(r.type)||r.multiline)),n=(s,r)=>s==="status"?0:s===e.slug||s==="slug"?1:r.options.length>0||r.type==="enum"?2:r.type==="boolean"?3:r.type==="date"||r.type==="timestamp"||r.type==="datetime"?4:r.reference?5:r.type==="integer"||r.type==="number"||r.type==="email"||r.type==="url"?6:7;return[...a].sort(([s,r],[i,o])=>n(s,r)-n(i,o)).slice(0,4).map(([s])=>s)}function ut(e){return e.replace(/<!--[\s\S]*?-->/g," ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim()}var ba={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",ldquo:"\u201C",rdquo:"\u201D",hellip:"\u2026"};function We(e){return e.includes("&")?e.replace(/&(?:#x([0-9a-f]+)|#([0-9]+)|([a-z]+));/gi,(t,a,n,s)=>{if(a){let r=Number.parseInt(a,16);return Number.isFinite(r)&&r>0&&r<=1114111?String.fromCodePoint(r):t}if(n){let r=Number.parseInt(n,10);return Number.isFinite(r)&&r>0&&r<=1114111?String.fromCodePoint(r):t}return s?ba[s.toLowerCase()]??t:t}):e}var lt=["guest","subscriber","author","editor","admin"];function U(e,t){return e===!1?!1:typeof e!="string"||!lt.includes(e)||lt.indexOf(t)>=lt.indexOf(e)}function we(e,t=()=>!0){return Object.fromEntries(Object.entries(e).filter(([,a])=>!a.generated&&a.initial!==void 0&&t(a)).map(([a,n])=>[a,n.initial]))}function Me(e,t){return e?Object.entries(e).every(([a,n])=>{if((a==="OR"||a==="AND")&&Array.isArray(n))return a==="OR"?n.some(r=>Me(w(r),t)):n.every(r=>Me(w(r),t));let s=t[a];return n&&typeof n=="object"&&!Array.isArray(n)?Object.entries(n).every(([r,i])=>{switch(r){case"eq":return s===i;case"ne":return s!==i;case"in":return Array.isArray(i)&&i.includes(s);case"notIn":return Array.isArray(i)&&!i.includes(s);case"isNull":return s==null===i;case"isNotNull":return s!=null===i;case"gt":return typeof s=="number"&&typeof i=="number"&&s>i;case"gte":return typeof s=="number"&&typeof i=="number"&&s>=i;case"lt":return typeof s=="number"&&typeof i=="number"&&s<i;case"lte":return typeof s=="number"&&typeof i=="number"&&s<=i;default:return!1}}):s===n}):!0}var Pe=class extends Error{status;code;pointer;body;constructor(t,a){if(super(ne(a)),this.name="AdminApiError",this.status=t,this.body=a,Q(a)){this.code=f(a.code);let n=Q(a.data)?a.data:{};this.pointer=f(a.pointer)??f(n.pointer)}}};function ne(e){if(e instanceof Error)return e.message;try{let t=w(e),a=Q(t.data)?t.data:{};return[f(t.detail)??f(t.message)??"Request failed.",f(t.pointer)??f(a.pointer)].filter(Boolean).join(" ")||"Request failed."}catch{return"Request failed."}}function he(e){return Q(e)&&"data"in e?e.data:e}function ya(e,t){let a=t.toLowerCase();for(let[n,s]of Object.entries(e))if(n.toLowerCase()===a)return s}var Ze=class{transport;apiPrefix;currentRole;nativeMap;inferNativePostEditor;readable;schemaPromise=null;rolePromise=null;constructor(t){if(this.transport=t.transport,this.apiPrefix=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),this.currentRole=t.role??"subscriber",this.nativeMap=t.native??{},this.inferNativePostEditor=t.inferNativePostEditor??!1,this.readable=t.readable,t.initialSchema!==void 0)try{this.schemaPromise=Promise.resolve(Ge(t.initialSchema))}catch{this.schemaPromise=null}}get role(){return this.currentRole}setRole(t){this.currentRole=t}nativeConfig(t){return this.nativeMap[t]}collectionForPostType(t){return Object.entries(this.nativeMap).find(([,a])=>a.postType===t)?.[0]??t}resetSchemaCache(){this.schemaPromise=null}async resolveRole(){return this.rolePromise?this.rolePromise:(this.rolePromise=this.requestJson({path:`${this.apiPrefix}/me`}).then(t=>{let a=w(he(t)),n=f(a.role);return n&&(this.currentRole=n),this.currentRole}).catch(()=>this.currentRole),this.rolePromise)}async requestRaw(t){let a=await this.transport.request(t);if(a.status<200||a.status>=300)throw new Pe(a.status,a.body);return a}async requestJson(t){return(await this.requestRaw(t)).body}async schema(){if(this.schemaPromise)return this.schemaPromise;let t=this.requestJson({path:this.apiPrefix}).then(a=>Ge(a)).catch(a=>{throw this.schemaPromise===t&&(this.schemaPromise=null),a});return this.schemaPromise=t,t}async collectionSpec(t){let a=(await this.schema()).collections[t];if(!a)throw new Error("Collection not found.");return a}targetPath(t,a=""){let n=this.nativeConfig(t);return n?`${n.path}${a}`:`${this.apiPrefix}/${encodeURIComponent(t)}${a}`}fromNative(t,a){let n=this.nativeConfig(t.name)?.terms??{},s=w(a),r=Object.fromEntries(Object.entries(ae(s.meta??{})).filter(([o])=>o in t.columns&&!(o in n)&&o!==t.primaryKey&&![t.title,t.content,t.slug,t.excerpt,"status","publishedAt"].includes(o)));for(let[o,l]of Object.entries(n))o in t.columns&&l in s&&(r[o]=s[l]);let i=(o,l,d=!1)=>{if(!l||!(o in s))return;let v=s[o];if(v&&typeof v=="object"){let p=w(v);p.raw!==void 0?r[l]=p.raw:typeof p.rendered=="string"?r[l]=d?We(p.rendered):p.rendered:r[l]=p.rendered}else r[l]=v};return i("id",t.primaryKey),i("title",t.title,!0),i("content",t.content,!1),i("slug",t.slug,!0),i("excerpt",t.excerpt,!0),i("status","status"),i("date_gmt","publishedAt"),typeof s.modified_gmt=="string"&&s.modified_gmt&&(r._modified=s.modified_gmt),typeof s.link=="string"&&s.link&&(r._link=s.link),r.status==="publish"&&(r.status="published"),r.status==="future"&&(r.status="scheduled"),r}toNative(t,a){let n=this.nativeConfig(t.name)?.terms??{},s={},r={};for(let[i,o]of Object.entries(a))i!==t.primaryKey&&(i in n?s[n[i]]=o:i===t.title?s.title=o:i===t.content?s.content=o:i===t.slug?s.slug=o:i===t.excerpt?s.excerpt=o:i==="status"?s.status=o==="published"?"publish":o==="scheduled"?"future":o:i==="publishedAt"?s.date_gmt=o:r[i]=o);return Object.keys(r).length&&(s.meta=r),s}usesNativeEditor(t,a,n){let s=this.currentRole,r=!!this.nativeConfig(t.name)||this.inferNativePostEditor&&t.kindType==="post",i=o=>(o===void 0||o===!0||o==="anyone"||["guest","subscriber","author","editor","admin"].includes(String(o)))&&U(o,s);return!!(r&&t.content&&n&&[t.content,t.title,t.slug,"status","publishedAt"].every(o=>!o||!t.columns[o]||o in a&&i(t.columns[o].write)))}async list(t,a){let n=new URLSearchParams,s=!!this.nativeConfig(t.name);if(s){n.set("context","view");let d=t.columns.status?.options??[],v=p=>p==="published"?"publish":p==="scheduled"?"future":p;a.status&&a.status!=="all"?n.set("status",v(a.status)):d.length&&U(t.access.update,this.currentRole)&&["author","editor","admin"].includes(this.currentRole)&&n.set("status",d.map(v).join(",")),n.set("per_page",String(a.perPage)),n.set("page",String(a.page)),a.search&&n.set("search",a.search),a.orderBy&&n.set("orderby",a.orderBy===t.title?"title":a.orderBy==="_modified"?"modified":"id"),n.set("order",a.direction??"desc")}else{n.set("limit",String(a.perPage+1)),n.set("offset",String((a.page-1)*a.perPage));let d={};a.search&&t.title&&(d[t.title]={like:`%${a.search}%`}),a.status&&a.status!=="all"&&"status"in t.columns&&(d.status=a.status),Object.keys(d).length&&n.set("where",JSON.stringify(d)),a.orderBy&&n.set("orderBy",`${a.direction==="asc"?"":"-"}${a.orderBy}`)}let r=await this.requestRaw({path:this.targetPath(t.name,`?${n}`)}),i=s?r.body:he(r.body);if(!Array.isArray(i))throw new Error("Expected a list from the API.");let o=ya(r.headers,"X-WP-Total"),l=s&&o!==void 0?Number(o):void 0;return{hasMore:i.length>a.perPage,rows:i.slice(0,a.perPage).map(d=>s?this.fromNative(t,d):w(d)),total:typeof l=="number"&&Number.isFinite(l)?l:void 0}}async read(t,a){let n=`/${encodeURIComponent(a)}`,s=U(t.access.update,this.currentRole),r=this.nativeConfig(t.name);if(!r){let l=await this.requestJson({path:this.targetPath(t.name,n)});return{row:w(he(l)),editable:s}}let i=`${r.path}${n}`,o;try{o=await this.requestJson({path:`${i}?context=${s?"edit":"view"}`})}catch(l){let d=l instanceof Pe?l.status:void 0;if(!s||d!==401&&d!==403)throw l;o=await this.requestJson({path:`${i}?context=view`}),s=!1}return{row:this.fromNative(t,o),editable:s}}async save(t,a,n){let s=!!this.nativeConfig(t.name),r=await this.requestJson({path:this.targetPath(t.name,n?`/${encodeURIComponent(n)}`:""),method:n&&!s?"PATCH":"POST",body:s?this.toNative(t,a):a});return s?this.fromNative(t,r):w(he(r))}async remove(t,a){await this.requestRaw({path:this.targetPath(t.name,`/${encodeURIComponent(a)}`),method:"DELETE"})}async readGlobal(t){let a=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`});return w(he(a))}async saveGlobal(t,a){let n=await this.requestJson({path:`${this.apiPrefix}/${encodeURIComponent(t)}`,method:"PATCH",body:a});return w(he(n))}async searchMedia(t){let a=await this.requestJson({path:`/wp/v2/media?per_page=30&search=${encodeURIComponent(t)}`});if(!Array.isArray(a))throw new Error("Expected media results.");return a.map(n=>{let s=w(n),r=Q(s.title)?s.title:{},i=f(r.rendered);return{value:String(s.id),label:i?We(i):`#${String(s.id)}`}})}async getFile(t,a){let n=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}/${encodeURIComponent(String(a))}`});return w(he(n))}async uploadFile(t,a){let n=new FormData;n.append("file",a);let s=await this.requestJson({path:`${this.apiPrefix}/files/${encodeURIComponent(t)}`,method:"POST",formData:n});return w(he(s))}};function Dt(e,t){let a=(t.apiPrefix??"/spacepress/v1").replace(/\/+$/,""),n=t.apiBaseUrl.replace(/\/+$/,"");return{request:async s=>{let r=s.path===a||s.path.startsWith(`${a}/`)||s.path.startsWith(`${a}?`)?{url:`${n}${s.path.slice(a.length)}`}:{path:s.path};try{let i=await e({...r,method:s.method,data:s.formData?void 0:s.body,body:s.formData,parse:!1,signal:s.signal});if(typeof Response<"u"&&i instanceof Response){let o={};i.headers.forEach((d,v)=>{o[v]=d});let l=i.status===204?null:await i.json().catch(()=>null);return{status:i.status,headers:o,body:l}}return{status:200,headers:{},body:i}}catch(i){if(typeof Response<"u"&&i instanceof Response){let o={};i.headers.forEach((d,v)=>{o[v]=d});let l=await i.json().catch(()=>({message:i.statusText||"Request failed."}));return{status:i.status,headers:o,body:l}}if(Q(i)){let o=Q(i.data)?i.data:{},l=Number(i.status??o.status);if(Number.isFinite(l)&&l>=400&&l<600)return{status:l,headers:{},body:i}}throw i}}}}var ge=O(G(),1),be=O(ke(),1);function se(e,t){let[a,n]=(0,be.useState)({kind:"loading"});return(0,be.useEffect)(()=>{let s=!0;return n({kind:"loading"}),e().then(r=>{s&&n({kind:"ready",value:r})},r=>{s&&n({kind:"error",message:ne(r),error:r})}),()=>{s=!1}},t),a}var At=(0,be.createContext)(null);function le({client:e,children:t}){return(0,ge.jsx)(At.Provider,{value:e,children:t})}function Z(){let e=(0,be.useContext)(At);if(!e)throw new Error("SpacePress admin components must be rendered inside <AdminClientProvider>.");return e}function pe({state:e}){return e.kind==="error"?(0,ge.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,ge.jsx)("span",{children:e.message})}):(0,ge.jsxs)("div",{role:"status",className:"sp-ui-loading",children:[(0,ge.jsx)("span",{className:"sp-ui-spinner","aria-hidden":"true"}),(0,ge.jsx)("span",{children:"Loading\u2026"})]})}var c=O(G(),1),M=O(ke(),1);function ye(e){return typeof e=="string"||typeof e=="number"?String(e):""}function Ot(e,t,a,n,s,r=[]){return Object.entries(e).filter(([i,o])=>!r.includes(i)&&!o.generated&&(a?i in t:U(n==="create"?o.create:o.read,s))&&Me(o.showIf,t))}function Tt(e,t,a,n){let s=a.type==="blocks"?`${encodeURIComponent(f(t.layout)??Object.keys(a.layouts)[0]??"")}/`:"";return`${e}/${n.key(t)}/${s}`}function pt(e,t=new Set,a=e.editing===!1?"create":"update"){let{fields:n,values:s,objects:r,editing:i=!0,omit:o,path:l="",role:d="subscriber"}=e;for(let[v,p]of Ot(n,s,i,a,d,o)){let P=`${l}${v}`,x=s[v];if(p.type==="json")t.add(P);else if(p.type==="group"){let h=x!=null&&typeof x=="object"&&!Array.isArray(x)?w(x):{};pt({fields:p.fields,values:h,objects:r,editing:i&&x!=null&&!r.isNew(h),path:`${P}/`,role:d},t,a)}else if((p.type==="repeater"||p.type==="blocks")&&Array.isArray(x))for(let h of x){let k=w(h),$=f(k.layout)??Object.keys(p.layouts)[0]??"";pt({fields:p.type==="blocks"?p.layouts[$]??{}:p.fields,values:k,objects:r,editing:i&&!r.isNew(k),path:Tt(P,k,p,r),role:d},t,a)}}return t}function ze(e){let[t,a]=(0,M.useState)(()=>new Map),n=e?pt(e):void 0,s=n?new Map([...t].filter(([i])=>n.has(i))):t;(0,M.useLayoutEffect)(()=>{s.size!==t.size&&a(s)},[s,t]);let r=(0,M.useCallback)((i,o)=>{a(l=>{let d=new Map(l);return o===void 0?d.delete(i):d.set(i,o),d})},[]);return{drafts:s,change:r,valid:s.size===0}}var ct=(0,M.createContext)(null);function Ft({column:e,value:t,onChange:a,disabled:n}){let s=Z(),[r,i]=(0,M.useState)(""),[o,l]=(0,M.useState)(!1),[d,v]=(0,M.useState)(!1),[p,P]=(0,M.useState)(-1),x=(0,M.useId)(),h=(0,M.useId)(),k=se(async()=>{if(e.reference){let y=e.reference,S=await s.collectionSpec(y.collection);return(await s.list(S,{page:1,perPage:30,search:r})).rows.flatMap(R=>{let N=R[y.column];return typeof N!="string"&&typeof N!="number"?[]:[{value:String(N),label:S.title&&R[S.title]!=null?ye(R[S.title]):`#${ye(R[S.primaryKey])}`}]})}return s.searchMedia(r)},[s,e.reference?.collection,e.reference?.column,r]),$=ye(t),j=k.kind==="ready"?k.value:[],D=t!=null&&!j.some(y=>y.value===$)?[{value:$,label:`#${$} (current)`},...j]:j,_=D.find(y=>y.value===$),T=d?r:t==null?"":_?.label??`#${$} (current)`,B=y=>y===""?null:e.type==="integer"||e.type==="media"||e.type==="mediaList"?Number(y):y,V=y=>{a(B(y.value)),v(!1),i(""),l(!1),P(-1)};return(0,c.jsxs)("div",{className:"sp-ui-field sp-ui-combobox-field",children:[(0,c.jsx)("label",{className:"sp-ui-label",htmlFor:x,children:e.label}),(0,c.jsxs)("div",{className:"sp-ui-combobox",children:[(0,c.jsx)("input",{id:x,type:"text",role:"combobox",className:"sp-ui-input","aria-autocomplete":"list","aria-expanded":o,"aria-controls":h,"aria-activedescendant":o&&p>=0&&p<D.length?`${h}-opt-${p}`:void 0,placeholder:`Search ${e.label.toLowerCase()}\u2026`,disabled:n,value:T,onFocus:()=>{n||l(!0)},onBlur:()=>{l(!1),v(!1),i(""),P(-1)},onChange:y=>{let S=y.target.value;v(!0),i(S),l(!0),P(0),S===""&&a(null)},onKeyDown:y=>{if(y.key==="ArrowDown")y.preventDefault(),l(!0),P(S=>D.length?(S+1)%D.length:-1);else if(y.key==="ArrowUp")y.preventDefault(),l(!0),P(S=>D.length?S<=0?D.length-1:S-1:-1);else if(y.key==="Enter"&&o&&p>=0&&p<D.length){y.preventDefault();let S=D[p];S&&V(S)}else y.key==="Escape"&&(l(!1),v(!1),i(""),P(-1))}}),t!=null&&!n?(0,c.jsx)("button",{type:"button",className:"sp-ui-combobox-clear","aria-label":`Clear ${e.label}`,onMouseDown:y=>y.preventDefault(),onClick:()=>{a(null),v(!1),i(""),l(!1)},children:"\xD7"}):null,o?(0,c.jsx)("ul",{id:h,role:"listbox","aria-label":e.label,className:"sp-ui-combobox-list",children:D.length===0?(0,c.jsx)("li",{className:"sp-ui-combobox-empty",children:k.kind==="loading"?"Searching\u2026":"No matching records"}):D.map((y,S)=>(0,c.jsx)("li",{id:`${h}-opt-${S}`,role:"option","aria-selected":y.value===$,className:`sp-ui-combobox-option${y.value===$?" is-selected":""}${S===p?" is-active":""}`,onMouseDown:g=>g.preventDefault(),onMouseEnter:()=>P(S),onClick:()=>V(y),children:y.label},y.value))}):null]}),(0,c.jsx)("p",{className:"sp-ui-help",children:e.help||"Search readable records. Clear to remove the reference."}),k.kind==="error"?(0,c.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,c.jsx)("span",{children:k.message})}):null]})}function va({column:e,value:t,onChange:a,disabled:n}){let s=Z(),[r,i]=(0,M.useState)(!1),[o,l]=(0,M.useState)(""),d=e.bucket??"",v=(0,M.useId)(),p=se(async()=>t==null?null:s.getFile(d,String(t)),[s,d,t]);return(0,c.jsxs)("fieldset",{className:"sp-ui-fieldset",disabled:n||r,children:[(0,c.jsx)("legend",{children:e.label}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null,p.kind==="ready"&&p.value?(0,c.jsx)("p",{className:"sp-ui-help",children:(0,c.jsx)("a",{href:f(p.value.url),target:"_blank",rel:"noopener noreferrer",children:f(p.value.filename)??`File #${String(t)}`})}):null,p.kind==="error"?(0,c.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,c.jsx)("span",{children:p.message})}):null,o?(0,c.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,c.jsx)("span",{children:o})}):null,(0,c.jsxs)("div",{className:"sp-ui-form-actions",children:[(0,c.jsx)("label",{htmlFor:v,className:"sp-ui-btn sp-ui-btn-secondary",children:r?"Uploading\u2026":t==null?"Upload file":"Replace file"}),(0,c.jsx)("input",{id:v,type:"file",hidden:!0,disabled:n||r,onChange:P=>{let x=P.target.files?.[0];x&&(i(!0),l(""),s.uploadFile(d,x).then(h=>{if(typeof h.id!="number")throw new Error("The upload returned no file identity.");a(h.id)}).catch(h=>l(ne(h))).finally(()=>i(!1)))}}),t!=null?(0,c.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost",disabled:n||r,onClick:()=>a(null),children:"Clear reference"}):null]})]})}function xa({column:e,value:t,onChange:a,disabled:n,path:s}){let r=(0,M.useContext)(ct)?.validation,i=JSON.stringify(t??null),[o,l]=(0,M.useState)(()=>({value:i,source:JSON.stringify(t??null,null,2)}));o.value!==i&&l({value:i,source:JSON.stringify(t??null,null,2)});let d=r?.drafts.get(s)??(o.value===i?o.source:JSON.stringify(t??null,null,2)),v=r?.drafts.has(s)??!1,p=(0,M.useId)();return(0,c.jsxs)("div",{className:"sp-ui-field sp-ui-json",children:[(0,c.jsx)("label",{className:"sp-ui-label",htmlFor:p,children:e.label}),(0,c.jsx)("textarea",{id:p,className:"sp-ui-textarea is-mono",value:d,disabled:n,"aria-invalid":v,ref:P=>P?.setCustomValidity(v?"Enter valid JSON before saving.":""),rows:8,onChange:P=>{let x=P.target.value;try{let h=JSON.parse(x);l({value:JSON.stringify(h),source:x}),a(h),r?.change(s),P.target.setCustomValidity("")}catch{r?.change(s,x),P.target.setCustomValidity("Enter valid JSON before saving.")}}}),v?(0,c.jsx)("span",{role:"alert",className:"sp-ui-field-error",children:"Enter valid JSON before saving."}):null,(0,c.jsx)("p",{className:"sp-ui-help",children:e.help||"JSON value"})]})}function wa({column:e,value:t,onChange:a,disabled:n,editing:s,objects:r,operation:i,role:o,path:l}){let d=(0,M.useId)(),v=x=>U(i==="create"?x.create:x.write,o);if(e.reference||e.type==="media")return(0,c.jsx)(Ft,{column:e,value:t,onChange:a,disabled:n});if(e.type==="group"){let x=t&&typeof t=="object"&&!Array.isArray(t)?w(t):{},h=s&&t!=null&&!(typeof t=="object"&&r.isNew(t));return(0,c.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,c.jsx)("legend",{children:e.label}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null,(0,c.jsx)(je,{path:`${l}/`,fields:e.fields,values:x,onChange:(k,$)=>{let j={...x,[k]:$};r.replace(x,j),h||r.mark(j),a(j)},editing:h,disabled:n})]})}if(e.type==="repeater"||e.type==="blocks"||e.type==="mediaList"){let x=Array.isArray(t)?t:[],h=Object.keys(e.layouts);return(0,c.jsxs)("fieldset",{className:"sp-ui-fieldset",children:[(0,c.jsx)("legend",{children:e.label}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null,x.map((k,$)=>{let j=e.type==="mediaList"?{}:w(k),D=f(j.layout)??h[0]??"",_=e.type==="blocks"?e.layouts[D]??{}:e.fields,T=s&&!(k!==null&&typeof k=="object"&&r.isNew(k)),B=(y,S=!1)=>{y!==null&&typeof y=="object"&&(k!==null&&typeof k=="object"&&r.replace(k,y),(!T||S)&&r.mark(y)),a(x.map((g,R)=>R===$?y:g))},V=k!==null&&typeof k=="object"?`${r.key(k)}:${e.type==="blocks"?D:""}`:String($);return(0,c.jsxs)("div",{className:"sp-ui-repeat-item",children:[e.type==="mediaList"?(0,c.jsx)(Ft,{column:{...e,type:"media",label:`${e.label} ${$+1}`},value:k,onChange:B,disabled:n}):(0,c.jsxs)(c.Fragment,{children:[e.type==="blocks"?(0,c.jsxs)("div",{className:"sp-ui-field",children:[(0,c.jsx)("label",{className:"sp-ui-label",htmlFor:`${d}-layout-${V}`,children:"Layout"}),(0,c.jsx)("select",{id:`${d}-layout-${V}`,className:"sp-ui-select",value:D,disabled:n,onChange:y=>{let S=y.target.value;B({layout:S,...we(e.layouts[S]??{},v)},!0)},children:h.map(y=>(0,c.jsx)("option",{value:y,children:y},y))})]}):null,(0,c.jsx)(je,{path:Tt(l,j,e,r),fields:_,values:j,onChange:(y,S)=>B({...j,[y]:S}),editing:T,disabled:n})]}),(0,c.jsx)("div",{children:(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",disabled:n,onClick:()=>a(x.filter((y,S)=>S!==$)),children:["Remove ",$+1]})})]},V)}),(0,c.jsx)("div",{children:(0,c.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:n,onClick:()=>{let k=h[0]??"",$=e.type==="mediaList"?null:e.type==="blocks"?{layout:k,...we(e.layouts[k]??{},v)}:we(e.fields,v);$&&r.mark($),a([...x,$])},children:["Add ",e.label]})})]})}if(e.options.length)return(0,c.jsxs)("div",{className:"sp-ui-field",children:[(0,c.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,c.jsxs)("select",{id:d,className:"sp-ui-select",multiple:e.multiple,required:!e.multiple&&e.required,value:e.multiple?Array.isArray(t)?t.map(ye):[]:ye(t),disabled:n,onChange:x=>{e.multiple?a([...x.target.selectedOptions].map(h=>h.value)):a(x.target.value)},children:[e.multiple?null:(0,c.jsx)("option",{value:"",children:"\u2014"}),e.options.map(x=>(0,c.jsx)("option",{value:x,children:x},x))]}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="boolean")return(0,c.jsxs)("div",{className:"sp-ui-field",children:[(0,c.jsxs)("label",{className:"sp-ui-toggle-row",htmlFor:d,children:[(0,c.jsx)("input",{id:d,type:"checkbox",className:"sp-ui-toggle",checked:t===!0||t===1,disabled:n,onChange:x=>a(x.target.checked)}),(0,c.jsx)("span",{className:"sp-ui-label",children:e.label})]}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});if(e.type==="file")return(0,c.jsx)(va,{column:e,value:t,onChange:a,disabled:n});if(e.type==="json")return(0,c.jsx)(xa,{path:l,column:e,value:t,onChange:a,disabled:n});if(e.multiline||e.type==="richText")return(0,c.jsxs)("div",{className:"sp-ui-field",children:[(0,c.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,c.jsx)("textarea",{id:d,className:"sp-ui-textarea",value:ye(t),disabled:n,required:e.required,onChange:x=>a(x.target.value)}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null]});let p=e.type==="integer"||e.type==="real"?"number":e.type==="email"?"email":e.type==="url"?"url":e.type==="date"?"date":e.type==="timestamp"?"datetime-local":"text",P=p==="datetime-local"?ye(t).replace(/Z$/,"").slice(0,19):ye(t);return(0,c.jsxs)("div",{className:"sp-ui-field",children:[(0,c.jsx)("label",{className:"sp-ui-label",htmlFor:d,children:e.label}),(0,c.jsx)("input",{id:d,type:p,className:"sp-ui-input",value:P,step:e.type==="real"?"any":e.type==="integer"?"1":void 0,required:e.required,disabled:n,onChange:x=>{let h=x.target.value;a(p==="number"?h===""?null:Number(h):p==="datetime-local"?h?`${h}Z`:null:h)}}),e.help?(0,c.jsx)("p",{className:"sp-ui-help",children:e.help}):null]})}function je({fields:e,values:t,onChange:a,editing:n=!0,disabled:s=!1,omit:r=[],objects:i,jsonDrafts:o,path:l="",role:d}){let v=Z(),p=(0,M.useContext)(ct),P=d??p?.role??v.role,[x]=(0,M.useState)(()=>new ve),h=i??x,k=ze(p||o?void 0:{fields:e,values:t,objects:h,editing:n,omit:r,path:l,role:P}),j=p??{objects:h,operation:n?"update":"create",validation:o??k,role:P};return(0,c.jsx)(ct.Provider,{value:j,children:(0,c.jsx)("div",{className:"sp-ui-fields",children:Ot(e,t,n,j.operation,j.role,r).map(([D,_])=>(0,c.jsx)(wa,{path:`${l}${D}`,column:_,value:t[D],onChange:T=>a(D,T),disabled:s||!U(j.operation==="create"?_.create:_.write,j.role),editing:n,objects:j.objects,operation:j.operation,role:j.role},D))})})}var de=O(G(),1),J=O(ke(),1);function De({fields:e,initial:t,editing:a,omit:n=[],disabled:s,submit:r,label:i="Save changes",onSaved:o,onChangeState:l}){let d=Z(),[v,p]=(0,J.useState)(t),[P,x]=(0,J.useState)({}),[h,k]=(0,J.useState)(""),[$,j]=(0,J.useState)(!1),[D,_]=(0,J.useState)(!1),[T,B]=(0,J.useState)(null),[V]=(0,J.useState)(()=>new ve),y=ze({fields:e,values:v,objects:V,editing:a,omit:n,role:d.role}),S=Object.keys(P).length>0,g=(0,J.useRef)(!1),R=(0,J.useCallback)(async()=>{if(s||!y.valid)throw new Error("Fix errors before saving.");if(g.current)throw new Error("A save is already in progress.");g.current=!0,j(!0),k(""),_(!1);try{let N=await r(a?P:v);return N&&p(N),x({}),_(!0),N}catch(N){throw k(ne(N)),N}finally{g.current=!1,j(!1)}},[s,y.valid,r,a,P,v]);return(0,J.useLayoutEffect)(()=>{l?.({dirty:S,valid:y.valid,saving:$,save:R})},[l,S,y.valid,$,R]),(0,J.useEffect)(()=>{!T||!o||S||$||!y.valid||(B(null),Promise.resolve(o(T)).catch(N=>k(ne(N))))},[T,o,S,$,y.valid]),(0,de.jsxs)("form",{className:"sp-ui-form",onSubmit:N=>{N.preventDefault(),!(s||$||!y.valid)&&R().then(K=>{K&&o&&B(K)}).catch(()=>{})},children:[h?(0,de.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:(0,de.jsx)("span",{children:h})}):null,D?(0,de.jsx)("div",{role:"status",className:"sp-ui-notice sp-ui-notice-success",children:(0,de.jsx)("span",{children:"Saved."})}):null,(0,de.jsx)(je,{fields:e,values:v,objects:V,jsonDrafts:y,editing:a,omit:n,disabled:s||$,onChange:(N,K)=>{p(q=>({...q,[N]:K})),x(q=>({...q,[N]:K})),_(!1)}}),(0,de.jsx)("div",{className:"sp-ui-form-actions",children:(0,de.jsx)("button",{type:"submit",className:"sp-ui-btn sp-ui-btn-primary",disabled:s||$||!y.valid||a&&!S,children:$?"Saving\u2026":i})})]})}var u=O(G(),1),W=O(ke(),1);function Bt(e){if(typeof e!="string"||!e)return"\u2014";let t=e.includes("T")&&!/[zZ]|[+-]\d{2}:?\d{2}$/.test(e)?`${e}Z`:e,a=new Date(t);return Number.isNaN(a.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(a)}function ka(e){switch(e.toLowerCase()){case"published":case"publish":case"active":case"completed":case"paid":return"is-success";case"scheduled":case"future":case"processing":return"is-info";case"pending":case"review":case"private":return"is-warning";case"failed":case"cancelled":case"canceled":case"trash":case"archived":return"is-error";default:return""}}function Ve(e){return e==null||e===""?"\u2014":typeof e=="boolean"?e?"Yes":"No":typeof e=="number"?String(e):typeof e=="string"?(e.includes("<")?ut(e):e)||"\u2014":Array.isArray(e)?`${e.length} item${e.length===1?"":"s"}`:typeof e=="object"?JSON.stringify(e):String(e)}function Na(e,t,a){if(e==="_modified")return(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:Bt(a)});if(!t)return(0,u.jsx)("span",{className:"sp-ui-cell-truncate",children:Ve(a)});if(e==="status"||t.type==="enum"||t.options.length>0)return typeof a!="string"||!a?(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,u.jsx)("span",{className:`sp-ui-badge ${ka(a)}`.trim(),children:oe(a)});if(t.type==="boolean"){let s=a===!0||a===1;return(0,u.jsx)("span",{className:`sp-ui-badge ${s?"is-success":""}`.trim(),children:s?"Yes":"No"})}if(t.type==="date"||t.type==="timestamp"||t.type==="datetime")return(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:Bt(a)});if(e==="slug"||t.type==="url"||t.type==="email"){let s=Ve(a);return s==="\u2014"?(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,u.jsx)("code",{className:"sp-ui-cell-code",children:s})}let n=Ve(a);return n==="\u2014"?(0,u.jsx)("span",{className:"sp-ui-cell-muted",children:"\u2014"}):(0,u.jsx)("span",{className:"sp-ui-cell-truncate",children:n})}function Mt({collection:e,query:t,onQueryChange:a,onCreate:n,onEdit:s,getRowHref:r,visibleColumns:i,onVisibleColumnsChange:o,onResetView:l,isViewModified:d,headerActions:v}){let p=Z(),[P,x]=(0,W.useState)(0),[h,k]=(0,W.useState)(""),[$,j]=(0,W.useState)([]),[D,_]=(0,W.useState)(null),[T,B]=(0,W.useState)(!1),[V,y]=(0,W.useState)(!1),S=(0,W.useRef)(null);(0,W.useEffect)(()=>{if(!V)return;let b=te=>{te.key==="Escape"&&y(!1)},A=te=>{S.current&&!S.current.contains(te.target)&&y(!1)};return window.addEventListener("keydown",b),window.addEventListener("mousedown",A),()=>{window.removeEventListener("keydown",b),window.removeEventListener("mousedown",A)}},[V]);let g=Math.max(1,t.page??1),R=Math.min(100,Math.max(1,t.perPage??20)),N=t.search??"",K=t.status??"all",q=t.orderBy??e.primaryKey,re=t.direction??"desc",Ce=xe(e),ee=!!p.nativeConfig(e.name),Ae=U(e.access.create,p.role),fe=U(e.access.delete,p.role),Fe=!!(e.columns.status?.options?.length&&e.columns.status.options.length>1&&(!ee||U(e.access.update,p.role)&&["author","editor","admin"].includes(p.role))),H=se(()=>p.list(e,{page:g,perPage:R,search:N,status:Fe?K:void 0,orderBy:q,direction:re}),[p,e,g,R,N,K,Fe,q,re,P]),F=e.title&&e.title in e.columns?e.title:e.primaryKey,Je=(0,W.useMemo)(()=>{let b=Ue(e,F);return ee&&!e.ui?.defaultColumns?.length&&b.length<4&&b.push("_modified"),b},[e,F,ee]),Se=(0,W.useMemo)(()=>{let b=Object.keys(e.columns).filter(A=>A!==F);return ee&&b.push("_modified"),b},[e,F,ee]),Re=(0,W.useMemo)(()=>i?i.filter(b=>b!==F&&Se.includes(b)):Je,[i,F,Se,Je]),ea=b=>{if(!o)return;let A=Re.includes(b)?Re.filter(te=>te!==b):[...Re,b];o(A)},me=H.kind==="ready"?H.value.rows:[],Oe=b=>String(b[e.primaryKey]),Te=$.filter(b=>me.some(A=>Oe(A)===b)),ta=me.length>0&&Te.length===me.length,Ct=b=>{a({...t,page:1,orderBy:b,direction:q===b&&re==="desc"?"asc":"desc"})},aa=async b=>{B(!0),k("");try{await Promise.all(b.map(A=>p.remove(e,Oe(A)))),_(null),j([]),x(A=>A+1)}catch(A){k(ne(A)),_(null)}finally{B(!1)}},na=H.kind==="ready"?H.value.total??(g-1)*R+me.length+(H.value.hasMore?1:0):0,St=Math.max(1,Math.ceil(na/R)),sa=H.kind==="ready"&&(H.value.hasMore||g<St);return(0,u.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,u.jsxs)("header",{className:"sp-ui-header",children:[(0,u.jsxs)("div",{className:"sp-ui-header-text",children:[(0,u.jsx)("h1",{className:"sp-ui-title",children:e.label}),e.ui?.description?(0,u.jsx)("p",{className:"sp-ui-subtitle",children:e.ui.description}):null]}),(0,u.jsxs)("div",{className:"sp-ui-header-actions",children:[v,H.kind==="ready"?(0,u.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-primary",disabled:!Ae,onClick:n,children:["New ",Ce]}):null]})]}),H.kind!=="ready"?(0,u.jsx)(pe,{state:H}):(0,u.jsxs)(u.Fragment,{children:[Fe?(0,u.jsx)("div",{className:"sp-ui-tabs",role:"tablist","aria-label":"Filter by status",children:["all",...e.columns.status?.options??[]].map(b=>{let A=K===b;return(0,u.jsx)("button",{type:"button",role:"tab","aria-selected":A,className:`sp-ui-tab${A?" is-active":""}`,onClick:()=>a({...t,page:1,status:b==="all"?void 0:b}),children:b==="all"?"All":oe(b)},b)})}):null,(0,u.jsxs)("div",{className:"sp-ui-toolbar",children:[e.title?(0,u.jsx)("input",{type:"search",className:"sp-ui-search",placeholder:`Search ${e.label.toLowerCase()}\u2026`,"aria-label":`Search ${e.label}`,value:N,onChange:b=>a({...t,page:1,search:b.target.value||void 0})}):(0,u.jsx)("div",{}),(0,u.jsxs)("div",{className:"sp-ui-toolbar-right",children:[fe&&Te.length>0?(0,u.jsxs)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger sp-ui-btn-sm",onClick:()=>_(me.filter(b=>Te.includes(Oe(b)))),children:["Delete ",Te.length," selected"]}):null,o?(0,u.jsxs)("div",{className:"sp-ui-view-options",ref:S,children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm","aria-expanded":V,"aria-haspopup":"dialog",onClick:()=>y(b=>!b),children:"View options"}),V?(0,u.jsxs)("div",{className:"sp-ui-view-config",role:"dialog","aria-label":"View options",children:[(0,u.jsx)("div",{className:"sp-ui-view-config-title",children:"Columns"}),(0,u.jsx)("div",{className:"sp-ui-view-config-list",children:Se.map(b=>{let A=e.columns[b],te=b==="_modified"?"Updated":A?.label??oe(b),ue=Re.includes(b);return(0,u.jsx)("button",{type:"button","aria-pressed":ue,className:`sp-ui-view-config-item${ue?" is-active":""}`,onClick:()=>ea(b),children:te},b)})}),l?(0,u.jsx)("div",{className:"sp-ui-view-config-footer",children:(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",disabled:!d,onClick:()=>{l()},children:"Reset view"})}):null]}):null]}):null]})]}),h?(0,u.jsx)("div",{className:"sp-ui-body",style:{paddingBottom:0},children:(0,u.jsxs)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-error",children:[(0,u.jsx)("span",{children:h}),(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>k(""),children:"Dismiss"})]})}):null,me.length===0?(0,u.jsx)("div",{className:"sp-ui-empty",children:N||K!=="all"?`No matching ${e.label.toLowerCase()} found.`:`No ${e.label.toLowerCase()} yet.`}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)("div",{className:"sp-ui-table-wrap",children:(0,u.jsxs)("table",{className:"sp-ui-table",children:[(0,u.jsx)("thead",{children:(0,u.jsxs)("tr",{children:[fe?(0,u.jsx)("th",{style:{width:36},children:(0,u.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select all ${e.label}`,checked:ta,onChange:b=>j(b.target.checked?me.map(Oe):[])})}):null,(0,u.jsx)("th",{"aria-sort":q===F?re==="asc"?"ascending":"descending":void 0,children:(0,u.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>Ct(F),children:[e.columns[F]?.label??oe(F),q===F?(0,u.jsx)("span",{"aria-hidden":"true",children:re==="asc"?" \u2191":" \u2193"}):null]})}),Re.map(b=>{let A=e.columns[b],te=b==="_modified"||b===e.primaryKey||!ee&&A!==void 0,ue=b==="_modified"?"Updated":A?.label??oe(b);return(0,u.jsx)("th",{"aria-sort":te&&q===b?re==="asc"?"ascending":"descending":void 0,children:te?(0,u.jsxs)("button",{type:"button",className:"sp-ui-sort-btn",onClick:()=>Ct(b),children:[ue,q===b?(0,u.jsx)("span",{"aria-hidden":"true",children:re==="asc"?" \u2191":" \u2193"}):null]}):ue},b)}),(0,u.jsx)("th",{style:{textAlign:"right"},children:"Actions"})]})}),(0,u.jsx)("tbody",{children:me.map(b=>{let A=Oe(b),te=Te.includes(A),ue=Ve(b[F]),Rt=r?.(b),$t=typeof b._link=="string"&&b._link?b._link:null;return(0,u.jsxs)("tr",{children:[fe?(0,u.jsx)("td",{children:(0,u.jsx)("input",{type:"checkbox",className:"sp-ui-checkbox","aria-label":`Select ${ue}`,checked:te,onChange:X=>j(Pt=>X.target.checked?[...new Set([...Pt,A])]:Pt.filter(ra=>ra!==A))})}):null,(0,u.jsx)("td",{children:Rt?(0,u.jsx)("a",{href:Rt,className:"sp-ui-row-title",onClick:X=>{!X.metaKey&&!X.ctrlKey&&!X.shiftKey&&!X.altKey&&X.button===0&&(X.preventDefault(),s(b))},children:ue}):(0,u.jsx)("button",{type:"button",className:"sp-ui-row-title",onClick:()=>s(b),children:ue})}),Re.map(X=>(0,u.jsx)("td",{children:Na(X,e.columns[X],b[X])},X)),(0,u.jsx)("td",{children:(0,u.jsxs)("div",{className:"sp-ui-row-actions",children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>s(b),children:"Edit"}),$t?(0,u.jsx)("a",{href:$t,target:"_blank",rel:"noopener noreferrer",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",children:"View"}):null,fe?(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-ghost sp-ui-btn-sm",onClick:()=>_([b]),children:"Delete"}):null]})})]},A)})})]})}),(0,u.jsxs)("div",{className:"sp-ui-pagination",children:[(0,u.jsx)("span",{children:H.value.total!==void 0?`${H.value.total} item${H.value.total===1?"":"s"} \xB7 Page ${g} of ${St}`:`Page ${g}`}),(0,u.jsxs)("div",{className:"sp-ui-pagination-controls",children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:g<=1,onClick:()=>a({...t,page:Math.max(1,g-1)}),children:"Previous"}),(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary sp-ui-btn-sm",disabled:!sa,onClick:()=>a({...t,page:g+1}),children:"Next"})]})]})]})]}),D?(0,u.jsx)("div",{className:"sp-ui-dialog-backdrop",role:"dialog","aria-modal":"true",children:(0,u.jsxs)("div",{className:"sp-ui-dialog",children:[(0,u.jsx)("h2",{children:D.length===1?`Delete ${Ce}`:`Delete ${D.length} ${e.label}`}),(0,u.jsx)("p",{children:D.length===1?`Delete "${Ve(D[0]?.[e.title??e.primaryKey])}"?`:`Delete ${D.length} selected items?`}),(0,u.jsxs)("div",{className:"sp-ui-dialog-actions",children:[(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-secondary",disabled:T,onClick:()=>_(null),children:"Cancel"}),(0,u.jsx)("button",{type:"button",className:"sp-ui-btn sp-ui-btn-danger",disabled:T,onClick:()=>void aa(D),children:T?"Deleting\u2026":"Delete"})]})]})}):null]})}var m=O(G(),1);function ft({href:e,label:t,onBack:a}){return e?(0,m.jsxs)("a",{href:e,className:"sp-ui-breadcrumb",onClick:n=>{!n.metaKey&&!n.ctrlKey&&!n.shiftKey&&!n.altKey&&n.button===0&&(n.preventDefault(),a())},children:[(0,m.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]}):(0,m.jsxs)("button",{type:"button",className:"sp-ui-breadcrumb",onClick:a,children:[(0,m.jsx)("span",{"aria-hidden":"true",children:"\u2190"})," ",t]})}function _t({onSelectCollection:e,getCollectionHref:t,readable:a}){let n=Z(),s=se(()=>n.schema(),[n]),r=a??n.readable;return(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsx)("header",{className:"sp-ui-header",children:(0,m.jsxs)("div",{className:"sp-ui-header-text",children:[(0,m.jsx)("h1",{className:"sp-ui-title",children:"Collections"}),(0,m.jsx)("p",{className:"sp-ui-subtitle",children:"Your app\u2019s content and data."})]})}),(0,m.jsx)("div",{className:"sp-ui-body",children:s.kind!=="ready"?(0,m.jsx)(pe,{state:s}):(0,m.jsx)("div",{className:"sp-ui-cards",children:Object.values(s.value.collections).filter(i=>!r||r.includes(i.name)).map(i=>{let o=t?.(i.name),l=(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("h2",{children:i.label}),i.ui?.description?(0,m.jsx)("p",{children:i.ui.description}):null,(0,m.jsxs)("span",{className:"sp-ui-card-meta",children:[Object.keys(i.columns).length," fields"]})]});return o?(0,m.jsx)("a",{href:o,className:"sp-ui-card",onClick:d=>{!d.metaKey&&!d.ctrlKey&&!d.shiftKey&&!d.altKey&&d.button===0&&(d.preventDefault(),e(i.name))},children:l},i.name):(0,m.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(i.name),children:l},i.name)})})})]})}function Ut({collection:e,onBack:t,backHref:a,onCreated:n,onChangeState:s,headerActions:r}){let i=Z(),o=xe(e),l=U(e.access.create,i.role),d=we(e.columns,v=>U(v.create,i.role));return e.content&&e.columns.status?.options.includes("draft")&&U(e.columns.status.create,i.role)&&(d.status="draft"),(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsxs)("header",{className:"sp-ui-header",children:[(0,m.jsxs)("div",{className:"sp-ui-header-text",children:[(0,m.jsx)(ft,{href:a,label:`Back to ${e.label}`,onBack:t}),(0,m.jsxs)("h1",{className:"sp-ui-title",children:["New ",o]})]}),r?(0,m.jsx)("div",{className:"sp-ui-header-actions",children:r}):null]}),(0,m.jsxs)("div",{className:"sp-ui-body is-constrained",children:[l?null:(0,m.jsx)("div",{role:"alert",className:"sp-ui-notice sp-ui-notice-warning",children:(0,m.jsx)("span",{children:"You cannot create records in this collection."})}),(0,m.jsx)(De,{fields:e.columns,initial:d,editing:!1,omit:[e.primaryKey],disabled:!l,label:`Create ${o}`,submit:v=>i.save(e,v),onSaved:n,onChangeState:s},e.name)]})]})}function zt({collection:e,id:t,onBack:a,backHref:n,onNativeEditorRequired:s,onChangeState:r,headerActions:i}){let o=Z(),l=se(()=>o.read(e,t),[o,e,t]);if(l.kind!=="ready")return(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsx)("header",{className:"sp-ui-header",children:(0,m.jsxs)("div",{className:"sp-ui-header-text",children:[(0,m.jsx)(ft,{href:n,label:`Back to ${e.label}`,onBack:a}),(0,m.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",xe(e)]})]})}),(0,m.jsx)(pe,{state:l})]});let{row:d,editable:v}=l.value;return s&&o.usesNativeEditor(e,d,v)?(0,m.jsx)(m.Fragment,{children:s(d)}):(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsxs)("header",{className:"sp-ui-header",children:[(0,m.jsxs)("div",{className:"sp-ui-header-text",children:[(0,m.jsx)(ft,{href:n,label:`Back to ${e.label}`,onBack:a}),(0,m.jsxs)("h1",{className:"sp-ui-title",children:["Edit ",xe(e)]})]}),i?(0,m.jsx)("div",{className:"sp-ui-header-actions",children:i}):null]}),(0,m.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,m.jsx)(De,{fields:e.columns,initial:d,editing:!0,omit:[e.primaryKey],disabled:!v,submit:p=>o.save(e,p,t),onChangeState:r},`${e.name}/${t}`)})]})}function Vt({onSelectGlobal:e,getGlobalHref:t}){let a=Z(),n=se(async()=>{let s=await a.schema();return(await Promise.all(Object.entries(s.globals).map(async([r,i])=>{try{return await a.readGlobal(r),{name:r,label:i.label,description:i.ui?.description}}catch(o){if(o instanceof Pe&&(o.status===401||o.status===403))return null;throw o}}))).filter(r=>r!==null)},[a]);return(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsx)("header",{className:"sp-ui-header",children:(0,m.jsxs)("div",{className:"sp-ui-header-text",children:[(0,m.jsx)("h1",{className:"sp-ui-title",children:"Globals"}),(0,m.jsx)("p",{className:"sp-ui-subtitle",children:"Site-wide structured settings and content."})]})}),(0,m.jsx)("div",{className:"sp-ui-body",children:n.kind!=="ready"?(0,m.jsx)(pe,{state:n}):(0,m.jsx)("div",{className:"sp-ui-cards",children:n.value.map(s=>{let r=t?.(s.name),i=(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("h2",{children:s.label}),s.description?(0,m.jsx)("p",{children:s.description}):null]});return r?(0,m.jsx)("a",{href:r,className:"sp-ui-card",onClick:o=>{!o.metaKey&&!o.ctrlKey&&!o.shiftKey&&!o.altKey&&o.button===0&&(o.preventDefault(),e(s.name))},children:i},s.name):(0,m.jsx)("button",{type:"button",className:"sp-ui-card",onClick:()=>e(s.name),children:i},s.name)})})})]})}function It({name:e,onChangeState:t}){let a=Z(),n=se(async()=>{let i=(await a.schema()).globals[e];if(!i)throw new Error("Global not found.");return{g:i,row:await a.readGlobal(e)}},[a,e]);if(n.kind!=="ready")return(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsx)("header",{className:"sp-ui-header",children:(0,m.jsx)("div",{className:"sp-ui-header-text",children:(0,m.jsx)("h1",{className:"sp-ui-title",children:"Global"})})}),(0,m.jsx)(pe,{state:n})]});let{g:s,row:r}=n.value;return(0,m.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,m.jsx)("header",{className:"sp-ui-header",children:(0,m.jsxs)("div",{className:"sp-ui-header-text",children:[(0,m.jsx)("h1",{className:"sp-ui-title",children:s.label}),s.ui?.description?(0,m.jsx)("p",{className:"sp-ui-subtitle",children:s.ui.description}):null]})}),(0,m.jsx)("div",{className:"sp-ui-body is-constrained",children:(0,m.jsx)(De,{fields:s.fields,initial:r,editing:!0,disabled:!U(s.access.update,a.role),submit:i=>a.saveGlobal(e,i),onChangeState:t},e)})]})}var ht=O(mt(),1);function ie(){let e=w(window.spAdmin);return{native:Object.fromEntries(Object.entries(ae(e.native)).map(([a,n])=>{let s=w(n),r=f(s.path),i=f(s.postType);if(!r||!i)throw new Error("Missing native collection transport.");return[a,{path:r,postType:i,terms:Object.fromEntries(Object.entries(ae(s.terms??{})).map(([o,l])=>{let d=f(l);if(!d)throw new Error("Missing native taxonomy field.");return[o,d]}))}]})),api:(f(e.api)??"/wp-json/spacepress/v1").replace(/\/+$/,""),readable:_e(e.readable),role:f(e.role)??"subscriber"}}var Ht,Ye=null;function I(){if(Ye&&Ht===window.spAdmin)return Ye;let e=ie();return Ht=window.spAdmin,Ye=new Ze({transport:Dt(ht.default,{apiBaseUrl:e.api}),role:e.role,native:e.native,readable:e.readable}),Ye}function gt(e){return ie().native[e]}function Le(e){return{url:ie().api+e}}function Rn(e,t=""){let a=gt(e);return a?{path:a.path+t}:Le(`/${encodeURIComponent(e)}${t}`)}function qt(e){let t=w(e);return"data"in t?t.data:t}async function $n(){return I().schema()}async function Xe(e){return I().collectionSpec(e)}function Ie(e){return ne(e)}function Ne(e,t){return se(e,t)}function Pn(e){return I().collectionForPostType(e)}function jn(e,t){return I().fromNative(e,t)}function Dn(e,t){return I().toNative(e,t)}async function Ln(e,t){return I().read(e,t)}function En(e,t,a){return I().usesNativeEditor(e,t,a)}async function An(e,t,a){return I().save(e,t,a)}async function Fn(e){try{return await(0,ht.default)({...e,parse:!1})}catch(t){throw t instanceof Response?await t.json():t}}async function On(e,t){return I().remove(e,t)}async function Tn(e,t){return I().list(e,t)}function Bn(e,t){let a=Object.entries(ie().native).find(([,n])=>n.postType===e)?.[0];return a?`/collections/${encodeURIComponent(a)}/${encodeURIComponent(t)}`:`/types/${encodeURIComponent(e)}/edit/${encodeURIComponent(t)}`}var Qe=O(G(),1);function zn(e){return ze(e?{...e,role:e.role??ie().role}:void 0)}function Vn({fields:e,values:t,onChange:a,editing:n=!0,disabled:s=!1,omit:r=[],objects:i,jsonDrafts:o,path:l="",role:d}){let v=I(),p=d??ie().role;return(0,Qe.jsx)(le,{client:v,children:(0,Qe.jsx)("div",{className:"sp-ui-root",children:(0,Qe.jsx)(je,{fields:e,values:t,onChange:a,editing:n,disabled:s,omit:r,objects:i,jsonDrafts:o,path:l,role:p})})})}var Y=O(ke(),1);import{useNavigate as Ke,useParams as et,useSearch as Ca}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='4c7aa660e7']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","4c7aa660e7"),e.appendChild(document.createTextNode(`.sp-ui-root {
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
`)),document.head.appendChild(e)}import{useEntityValidity as Sa,useRouter as Ra}from"@spacepress-admin/admin-toolkit";import{useView as $a}from"@spacepress-admin/views";if(!document.head.querySelector("style[data-wp-hash='0ecf765947']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","0ecf765947"),e.appendChild(document.createTextNode(`.spacepress-schema-back {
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
`)),document.head.appendChild(e)}var L=O(G(),1);function Ee({state:e}){let t=e.kind==="error"?{kind:"error",message:e.message,error:e.error}:e;return(0,L.jsx)("div",{className:"sp-ui-root",children:(0,L.jsx)(pe,{state:t})})}function He(){let e=Ra();return(0,Y.useCallback)(t=>{try{return e?.buildLocation?.({to:t})?.href??t}catch{return t}},[e])}function tt(e){let{documentChanges:t,setDocumentChanges:a}=Sa(),[n,s]=(0,Y.useState)(null),r=(0,Y.useCallback)(o=>{a(o)},[a]);(0,Y.useLayoutEffect)(()=>()=>{a(null)},[a]),(0,Y.useEffect)(()=>{!n||!e||!t||t.dirty||t.saving||!t.valid||(s(null),Promise.resolve(e(n)))},[n,e,t]);let i=(0,Y.useCallback)(o=>{e&&s(o)},[e]);return{onChangeState:r,handleSaved:i}}function Xn(){let e=Ke(),t=He(),a=I();return(0,L.jsx)(le,{client:a,children:(0,L.jsx)(_t,{onSelectCollection:n=>{e({to:`/collections/${n}`})},getCollectionHref:n=>t(`/collections/${n}`)})})}function Qn(){let{collection:e}=et({from:"/collections/$collection"}),t=Ne(()=>Xe(e),[e]);return t.kind!=="ready"?(0,L.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,L.jsx)("header",{className:"sp-ui-header",children:(0,L.jsx)("div",{className:"sp-ui-header-text",children:(0,L.jsx)("h1",{className:"sp-ui-title",children:"Loading\u2026"})})}),(0,L.jsx)(Ee,{state:t})]}):(0,L.jsx)(Pa,{c:t.value},e)}function Pa({c:e}){let t=e.name,a=w(Ca({from:"/collections/$collection"})),n=Ke(),s=He(),r=I(),i=f(a.status),o=(0,Y.useMemo)(()=>{let h=e.title&&e.title in e.columns?e.title:e.primaryKey,k=Ue(e,h);return gt(e.name)&&!e.ui?.defaultColumns?.length&&k.length<4&&k.push("_modified"),{type:"table",titleField:h,fields:k,perPage:20,sort:{field:e.primaryKey,direction:"desc"}}},[e]),{view:l,updateView:d,isModified:v,resetToDefault:p}=$a({kind:"spCollection",name:t,slug:"all",defaultView:o,queryParams:{page:Math.max(1,Number(a.page)||1),search:f(a.search)??""},onChangeQueryParams:h=>{n({to:`/collections/${t}`,search:{page:h.page,search:h.search||void 0,status:i||void 0}})}}),P={page:l.page??1,perPage:Math.min(100,Math.max(1,l.perPage??20)),search:l.search??"",status:i,orderBy:l.sort?.field??e.primaryKey,direction:l.sort?.direction==="asc"?"asc":"desc"},x=(0,Y.useCallback)(h=>{let k=h.status&&h.status!=="all"?h.status:void 0;k!==i&&n({to:`/collections/${t}`,search:{page:h.page??1,search:h.search||void 0,status:k}}),d({...l,page:h.page??1,perPage:h.perPage??l.perPage??20,search:h.search??"",sort:h.orderBy?{field:h.orderBy,direction:h.direction==="asc"?"asc":"desc"}:l.sort})},[t,n,l,i,d]);return(0,L.jsx)(le,{client:r,children:(0,L.jsx)(Mt,{collection:e,query:P,onQueryChange:x,onCreate:()=>{n({to:`/collections/${t}/-/new`})},onEdit:h=>{n({to:`/collections/${t}/${encodeURIComponent(String(h[e.primaryKey]))}`})},getRowHref:h=>s(`/collections/${t}/${encodeURIComponent(String(h[e.primaryKey]))}`),visibleColumns:l.fields,onVisibleColumnsChange:h=>{d({...l,fields:h})},isViewModified:v,onResetView:()=>{p(),n({to:`/collections/${t}`,search:{page:1,search:P.search||void 0}})}})})}function es({fields:e,initial:t,editing:a,omit:n=[],disabled:s,submit:r,label:i="Save changes",onSaved:o}){let l=I(),{onChangeState:d,handleSaved:v}=tt(o);return(0,L.jsx)(le,{client:l,children:(0,L.jsx)("div",{className:"sp-ui-root",children:(0,L.jsx)(De,{fields:e,initial:t,editing:a,omit:n,disabled:s,submit:r,label:i,onSaved:o?v:void 0,onChangeState:d})})})}function ts(){let{collection:e}=et({from:"/collections/$collection/-/new"}),t=Ne(()=>Xe(e),[e]),a=Ke(),n=He(),s=I(),r=(0,Y.useCallback)(async l=>{t.kind==="ready"&&await a({to:`/collections/${e}/${encodeURIComponent(String(l[t.value.primaryKey]))}`})},[e,a,t]),{onChangeState:i,handleSaved:o}=tt(r);return t.kind!=="ready"?(0,L.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,L.jsx)("header",{className:"sp-ui-header",children:(0,L.jsx)("div",{className:"sp-ui-header-text",children:(0,L.jsx)("h1",{className:"sp-ui-title",children:"New record"})})}),(0,L.jsx)(Ee,{state:t})]}):(0,L.jsx)(le,{client:s,children:(0,L.jsx)(Ut,{collection:t.value,backHref:n(`/collections/${e}`),onBack:()=>{a({to:`/collections/${e}`})},onCreated:o,onChangeState:i})})}function as(){let{collection:e,slug:t}=et({from:"/collections/$collection/$slug"}),a=Ne(()=>Xe(e),[e]),n=Ke(),s=He(),r=I(),{onChangeState:i}=tt();return a.kind!=="ready"?(0,L.jsxs)("div",{className:"sp-ui-root sp-ui-page",children:[(0,L.jsx)("header",{className:"sp-ui-header",children:(0,L.jsx)("div",{className:"sp-ui-header-text",children:(0,L.jsx)("h1",{className:"sp-ui-title",children:"Edit record"})})}),(0,L.jsx)(Ee,{state:a})]}):(0,L.jsx)(le,{client:r,children:(0,L.jsx)(zt,{collection:a.value,id:t,backHref:s(`/collections/${e}`),onBack:()=>{n({to:`/collections/${e}`})},onNativeEditorRequired:()=>null,onChangeState:i})})}function ns(){let e=Ke(),t=He(),a=I();return(0,L.jsx)(le,{client:a,children:(0,L.jsx)(Vt,{onSelectGlobal:n=>{e({to:`/globals/${n}`})},getGlobalHref:n=>t(`/globals/${n}`)})})}function ss(){let{name:e}=et({from:"/globals/$name"}),t=I(),{onChangeState:a}=tt();return(0,L.jsx)(le,{client:t,children:(0,L.jsx)(It,{name:e,onChangeState:a})})}var E=O(ke(),1),ce=O(mt(),1),it=O(Gt(),1);var nt=O(at(),1),bt=O(G(),1),yt=(0,bt.jsx)(nt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,bt.jsx)(nt.Path,{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM5 4.5h14c.3 0 .5.2.5.5v8.4l-3-2.9c-.3-.3-.8-.3-1 0L11.9 14 9 12c-.3-.2-.6-.2-.8 0l-3.6 2.6V5c-.1-.3.1-.5.4-.5zm14 15H5c-.3 0-.5-.2-.5-.5v-2.4l4.1-3 3 1.9c.3.2.7.2.9-.1L16 12l3.5 3.4V19c0 .3-.2.5-.5.5z"})});var st=O(at(),1),vt=O(G(),1),xt=(0,vt.jsx)(st.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,vt.jsx)(st.Path,{d:"m19 7-3-3-8.5 8.5-1 4 4-1L19 7Zm-7 11.5H5V20h7v-1.5Z"})});var rt=O(at(),1),wt=O(G(),1),kt=(0,wt.jsx)(rt.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,wt.jsx)(rt.Path,{fillRule:"evenodd",clipRule:"evenodd",d:"M12 5.5A2.25 2.25 0 0 0 9.878 7h4.244A2.251 2.251 0 0 0 12 5.5ZM12 4a3.751 3.751 0 0 0-3.675 3H5v1.5h1.27l.818 8.997a2.75 2.75 0 0 0 2.739 2.501h4.347a2.75 2.75 0 0 0 2.738-2.5L17.73 8.5H19V7h-3.325A3.751 3.751 0 0 0 12 4Zm4.224 4.5H7.776l.806 8.861a1.25 1.25 0 0 0 1.245 1.137h4.347a1.25 1.25 0 0 0 1.245-1.137l.805-8.861Z"})});var z=O(Yt(),1);import{useParams as ja,useNavigate as Xt,useSearch as Da}from"@wordpress/route";import{Page as Qt,RouterLink as qe,createConfirmModal as La,useDocumentChanges as Ea}from"@spacepress-admin/admin-toolkit";import{DataViews as Aa,useView as Fa}from"@spacepress-admin/views";import{uploadAttachment as Oa}from"@spacepress-admin/attachment-importer";var C=O(G(),1);function Ta(e){if(f(e.media_type)!=="image")return;let t=e.media_details&&typeof e.media_details=="object"?w(e.media_details):void 0,a=t?.sizes&&typeof t.sizes=="object"?w(t.sizes):void 0;for(let n of["medium","thumbnail","medium_large","full"]){let s=a?.[n];if(s&&typeof s=="object"){let r=f(w(s).source_url);if(r)return r}}return f(e.source_url)}function Nt(e){let t=e.title&&typeof e.title=="object"?w(e.title):{},a=f(t.rendered)??f(t.raw);return a?(0,it.decodeEntities)(a):`#${String(e.id)}`}function Ba(e){if(typeof e!="string"||!e)return"\u2014";let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"}).format(t)}function Cs(){let e=w(Da({from:"/media"})),t=Xt(),a=Math.max(1,Number(e.page)||1),n=f(e.search)??"",s=(0,E.useMemo)(()=>({type:"grid",mediaField:"thumbnail",titleField:"title",fields:["mime_type","date"],perPage:24,sort:{field:"date",direction:"desc"}}),[]),r=(0,E.useMemo)(()=>({grid:{},table:{}}),[]),i=(0,E.useCallback)(g=>{t({to:"/media",search:{page:g.page,search:g.search||void 0}})},[t]),{view:o,updateView:l,isModified:d,resetToDefault:v}=Fa({kind:"spMedia",name:"attachment",slug:"all",defaultView:s,defaultLayouts:r,queryParams:{page:a,search:n},onChangeQueryParams:i}),p=o.perPage??24,[P,x]=(0,E.useState)(0),[h,k]=(0,E.useState)(!1),[$,j]=(0,E.useState)(""),D=U("author",ie().role),_=U("editor",ie().role),T=(0,E.useCallback)(g=>{g.length&&(k(!0),j(""),Promise.allSettled(g.map(Oa)).then(R=>{j(R.flatMap(N=>N.status==="rejected"?[Ie(N.reason)]:[]).join(" ")),x(N=>N+1)}).finally(()=>k(!1)))},[]),B=Ne(async()=>{let g=await(0,ce.default)({path:`/wp/v2/media?context=view&per_page=${p}&page=${a}&search=${encodeURIComponent(n)}`,parse:!1}),R=await g.json();if(!Array.isArray(R))throw new Error("Expected media results.");return{rows:R.map(N=>w(N)),total:Number(g.headers.get("X-WP-Total"))}},[a,p,n,P]),V=(0,E.useMemo)(()=>La({modalHeader:g=>g.length===1?"Delete media file":`Delete ${g.length} media files`,intent:"delete-permanently",message:g=>g.length===1?`Delete "${Nt(g[0])}" permanently? References to it will be cleared.`:`Delete ${g.length} files permanently? References to them will be cleared.`,onSubmit:async(g,R)=>{R(!0),j("");try{await Promise.all(g.map(N=>(0,ce.default)({...Le(`/media/${encodeURIComponent(String(N.id))}`),method:"DELETE"}))),x(N=>N+1)}catch(N){j(Ie(N))}}}),[]),y=(0,E.useMemo)(()=>{let g=[{id:"edit-details",label:"Edit details",isPrimary:!0,icon:xt,supportsBulk:!1,callback:R=>{let N=R[0];N&&t({to:`/media/${encodeURIComponent(String(N.id))}`})}},{id:"edit-image",label:"Edit image",isPrimary:!1,icon:yt,supportsBulk:!1,isEligible:R=>_&&f(R.media_type)==="image",callback:R=>{let N=R[0];N&&t({to:`/types/attachment/edit/${encodeURIComponent(String(N.id))}`})}}];return _&&g.push({id:"delete-media",label:"Delete",isPrimary:!1,icon:kt,supportsBulk:!0,...V}),g},[_,t,V]),S=(0,E.useMemo)(()=>[{id:"thumbnail",label:"Preview",enableSorting:!1,filterBy:!1,render:({item:g})=>{let R=Ta(g),N=Nt(g);if(R)return(0,C.jsx)(qe,{className:"spacepress-schema-media-thumb",to:`/media/${String(g.id)}`,children:(0,C.jsx)("img",{src:R,alt:f(g.alt_text)||N,loading:"lazy"})});let K=f(g.mime_type)??"file",q=K.includes("/")?K.split("/")[1].toUpperCase():K.toUpperCase();return(0,C.jsx)(qe,{className:"spacepress-schema-media-thumb is-file",to:`/media/${String(g.id)}`,children:(0,C.jsx)("span",{children:q})})}},{id:"title",label:"Title",enableSorting:!1,filterBy:!1,render:({item:g})=>(0,C.jsx)(qe,{className:"spacepress-schema-title-link",to:`/media/${String(g.id)}`,children:Nt(g)})},{id:"mime_type",label:"Type",enableSorting:!1,filterBy:!1,render:({item:g})=>(0,C.jsx)("span",{className:"spacepress-schema-badge is-neutral",children:f(g.mime_type)??"\u2014"})},{id:"date",label:"Uploaded",enableSorting:!1,filterBy:!1,render:({item:g})=>(0,C.jsx)("span",{className:"spacepress-schema-cell-muted",children:Ba(g.date_gmt??g.date)})},{id:"alt_text",label:"Alt text",enableSorting:!1,filterBy:!1,render:({item:g})=>(0,C.jsx)("span",{className:"spacepress-schema-cell-truncate",children:f(g.alt_text)||"\u2014"})}],[]);return(0,C.jsx)(Qt,{title:"Media",hasPadding:!1,actions:D&&(0,C.jsx)(z.FormFileUpload,{accept:"image/*,video/*,audio/*,application/pdf",multiple:!0,onChange:g=>{T(Array.from(g.target.files??[]))},render:({openFileDialog:g})=>(0,C.jsx)(z.Button,{variant:"primary",disabled:h,isBusy:h,onClick:g,children:"Add Media File"})}),children:(0,C.jsxs)("div",{className:"spacepress-schema-media-surface",children:[D&&(0,C.jsx)(z.DropZone,{label:"Drop files to upload",onFilesDrop:g=>T(g)}),$&&(0,C.jsx)(z.Notice,{status:"error",isDismissible:!0,onRemove:()=>j(""),children:$}),B.kind!=="ready"?(0,C.jsx)(Ee,{state:B}):(0,C.jsx)(Aa,{showLayoutSwitcher:!0,data:B.value.rows,fields:S,view:o,actions:y,onChangeView:g=>l({...g,page:g.search!==n||g.perPage!==p?1:g.page}),onReset:d?()=>{v(),i({page:1,search:n})}:!1,getItemId:g=>String(g.id),defaultLayouts:r,paginationInfo:{totalItems:B.value.total,totalPages:Math.max(1,Math.ceil(B.value.total/p))}})]})})}function Ma(e){return e&&typeof e=="object"&&"x"in e&&"y"in e&&typeof e.x=="number"&&typeof e.y=="number"?{x:e.x,y:e.y}:{x:.5,y:.5}}function Ss(){let{id:e}=ja({from:"/media/$id"}),t=Ne(async()=>{let[a,n]=await Promise.all([(0,ce.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=edit`}).catch(()=>(0,ce.default)({path:`/wp/v2/media/${encodeURIComponent(e)}?context=view`})),(0,ce.default)(Le(`/media/${encodeURIComponent(e)}`))]);return{core:w(a),sp:w(qt(n))}},[e]);return(0,C.jsx)(Qt,{title:"Media details",breadcrumbs:(0,C.jsx)(qe,{className:"spacepress-schema-back",to:"/media",children:"Back to Media"}),contentWidth:"constrained",children:t.kind!=="ready"?(0,C.jsx)(Ee,{state:t}):(0,C.jsx)(_a,{id:e,core:t.value.core,sp:t.value.sp},e)})}function _a({id:e,core:t,sp:a}){let[n,s]=(0,E.useState)(f(a.alt)??""),[r,i]=(0,E.useState)(Ma(a.focal)),[o,l]=(0,E.useState)(f(w(t.title).raw)??(0,it.decodeEntities)(f(w(t.title).rendered)??"")),[d,v]=(0,E.useState)(f(w(t.caption).raw)??(0,it.decodeEntities)(f(w(t.caption).rendered)??"")),[p,P]=(0,E.useState)(!1),[x,h]=(0,E.useState)(""),[k,$]=(0,E.useState)(""),[j,D]=(0,E.useState)(!1),_=Xt(),T="raw"in w(t.title),B=U("editor",ie().role),[V,y]=(0,E.useState)({alt:n,point:r}),[S,g]=(0,E.useState)({title:o,caption:d}),[R,N]=(0,E.useState)(!1),K=(0,E.useRef)(!1),q=(0,E.useRef)(!1),re=B&&(n!==V.alt||r.x!==V.point.x||r.y!==V.point.y),Ce=T&&(o!==S.title||d!==S.caption),ee=(0,E.useCallback)(async(F,Je)=>{if(K.current)throw new Error("A save is already in progress.");K.current=!0,P(!0),h(""),$("");try{await F(),$(Je)}catch(Se){throw h(Ie(Se)),Se}finally{K.current=!1,P(!1)}},[]),Ae=(0,E.useCallback)(async()=>{if(!B)throw new Error("Media cannot be edited.");let F={alt:n,point:r};await(0,ce.default)({...Le(`/media/${encodeURIComponent(e)}`),method:"PATCH",data:{alt:F.alt,focal:F.point}}),y(F)},[B,e,n,r]),fe=(0,E.useCallback)(async()=>{if(!T)throw new Error("Caption and title cannot be edited.");let F={title:o,caption:d};await(0,ce.default)({path:`/wp/v2/media/${encodeURIComponent(e)}`,method:"POST",data:F}),g(F)},[T,e,o,d]),Fe=(0,E.useCallback)(()=>ee(async()=>{re&&await Ae(),Ce&&await fe()},"Media saved."),[ee,re,Ce,Ae,fe]),H=Ea({dirty:!R&&(re||Ce),valid:!0,saving:p,save:Fe});return(0,E.useEffect)(()=>{!R||!H||H.dirty||H.saving||q.current||(q.current=!0,_({to:"/media"}).catch(F=>h(Ie(F))))},[R,H,_]),(0,C.jsxs)("div",{className:"spacepress-schema-form",children:[x&&(0,C.jsx)(z.Notice,{status:"error",isDismissible:!1,children:x}),k&&(0,C.jsx)(z.Notice,{status:"success",isDismissible:!1,children:k}),f(t.media_type)==="image"&&(0,C.jsx)("img",{className:"spacepress-schema-media-preview",src:f(t.source_url),alt:n}),T&&f(t.media_type)==="image"&&(0,C.jsx)(qe,{to:`/types/attachment/edit/${encodeURIComponent(e)}`,children:"Edit image"}),(0,C.jsxs)("form",{onSubmit:F=>{F.preventDefault(),ee(Ae,"Media saved.").catch(()=>{})},children:[(0,C.jsx)(z.TextControl,{label:"Alt text",value:n,onChange:s,disabled:!B||p||R}),B&&f(t.media_type)==="image"&&(0,C.jsx)(z.FocalPointPicker,{label:"Focal point",url:f(t.source_url)??"",value:r,onChange:i}),(0,C.jsx)(z.Button,{type:"submit",variant:"primary",disabled:!B||p||R,children:"Save media"})]}),(0,C.jsxs)("form",{className:"spacepress-schema-caption-form",onSubmit:F=>{F.preventDefault(),ee(fe,"Caption and title saved.").catch(()=>{})},children:[(0,C.jsx)("h2",{children:"Caption and title"}),(0,C.jsx)("p",{children:"These fields use WordPress permissions."}),(0,C.jsx)(z.TextControl,{label:"Title",value:o,onChange:l,disabled:!T||p||R}),(0,C.jsx)(z.TextareaControl,{label:"Caption",value:d,onChange:v,disabled:!T||p||R}),(0,C.jsx)(z.Button,{type:"submit",variant:"secondary",disabled:!T||p||R,children:"Save caption and title"})]}),B&&(0,C.jsx)("div",{className:"spacepress-schema-caption-form",children:j?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)("p",{children:"Delete this file permanently? References to it will be cleared."}),(0,C.jsx)(z.Button,{variant:"primary",isDestructive:!0,disabled:p,onClick:()=>{ee(async()=>{await(0,ce.default)({...Le(`/media/${encodeURIComponent(e)}`),method:"DELETE"}),N(!0)},"Deleted.").catch(()=>{})},children:"Confirm delete"}),(0,C.jsx)(z.Button,{variant:"tertiary",onClick:()=>D(!1),children:"Cancel"})]}):(0,C.jsx)(z.Button,{variant:"tertiary",isDestructive:!0,onClick:()=>D(!0),children:"Delete media"})})]})}export{Qn as CollectionList,es as DocumentForm,ve as EditingObjects,Vn as Fields,ss as GlobalDocument,ns as Globals,Ee as Loading,Ss as MediaDocument,Cs as MediaLibrary,ts as NewDocument,Xn as Overview,as as PlainDocument,U as allowed,Le as api,ie as bootstrap,Pn as collectionForPostType,Xe as collectionSpec,Be as columns,We as decodeHtmlEntities,Ue as defaultListColumns,we as defaults,Bn as entityEditorPath,jn as fromNative,I as getAdminClient,Q as isRow,oe as label,Tn as list,ae as map,Ie as message,gt as native,En as nativeEditor,w as object,Ge as parseDescribedSchema,dt as parseSchema,Ln as read,On as remove,Fn as response,An as save,$n as schema,xe as singularLabel,_e as strings,ut as stripHtml,Rn as target,f as text,Dn as toNative,qt as unwrap,zn as useFieldDrafts,Ne as useLoad,Me as visible};
