/*! © 2026 effwerk · build 81c8706c99dc8604 */
import{LitElement as V,css as q,html as u,nothing as p,keyed as _,staticHtml as j,unsafeStatic as G}from"../../../lit.js";import{tokens as z}from"../../../components/theme.js";import{stateChanged as o}from"../../../utils/state.js";import{Lifetime as X}from"../../../utils/lifetime.js";import{latest as W}from"../../../utils/latest.js";import{keepScroll as R}from"../../../utils/keepscroll.js";import{locale as C,source as H,subscribe as J,unsubscribe as K}from"../../../utils/i18n.js";import{languageName as k}from"../../../utils/lang.js";import*as g from"../../../service/api.js";import*as Q from"../../../service/events.js";import*as Y from"../../../service/loader.js";import*as y from"../../../service/router.js";import*as c from"../../../service/session.js";import*as v from"../../../service/toast.js";import{CATEGORY_LABEL as M,STATUS_LABEL as D,label as S}from"../service/demoenums.js";import{categoriesInOrder as Z}from"../service/demooptions.js";import*as m from"./demoitemapi.js";import{openDemoPrint as ee}from"./demoprint.js";import{displayMoney as te,parseCent as ie,parseInput as se,toInput as E}from"../../../utils/money.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-date-input.js";import"../../../components/effwerk-textarea.js";import"../../../components/effwerk-image-upload.js";import"../../../components/effwerk-image-field.js";import"../../../components/effwerk-media-upload.js";import"../../../components/effwerk-upload.js";import"../../../components/effwerk-rich-editor.js";import"../../../components/effwerk-button.js";import"../../../components/effwerk-switch.js";import"./demo-item-detail/demo-item-language.js";const a=H("demo"),ae=()=>Z().map(I=>({value:I,label:S(M,I)})),w=()=>{const e=c.personal()?.system?.locales??["en"],t=L();return[t,...e.filter(s=>s!==t)]},L=()=>c.personal()?.system?.defaultLocale??c.personal()?.system?.locales?.[0]??"en",re=.5,ne=2,le=200,oe=180,de=10,he=10,fe=["PDF","DOCX","XLSX","CSV","TXT","JPG","PNG"],B=new Set(["approve","archive","restore"]);class ue extends V{static properties={itemId:{attribute:!1},segments:{attribute:!1},tab:{attribute:!1},level:{attribute:!1},children:{attribute:!1},nav:{attribute:!1},viewFirst:{attribute:!1}};static styles=[z,q`
      :host {
        display: contents;
      }

      /* 字段的排布用 effwerk-fieldset 的固定列数（columns，组件库修订 19，示例页 effwerk-fieldset.html
         「两列排版」）：两列等分、铺满，同一排按「标签 / 控件 / 下方说明和错误」对齐，标签放不下才折行；
         长说明放控件下方（help），标签后只留短标记。**竖向间距全由 effwerk-page 的 .content gap 和
         effwerk-fieldset 自己的 gap 给**，这里不写 margin（写了就是 15 + 15）。
         下拉在 columns 排版里由 fieldset 铺满格子；高度照表单的 42（RULES §4 版式第 9 条）。 */
      effwerk-select {
        --effwerk-select-height: 42px;
      }

      /* 面板里的输入框用深一档的描边（同示例页的 .record-panel） */
      effwerk-input,
      effwerk-textarea,
      effwerk-select,
      effwerk-date-input {
        --effwerk-input-border: var(--effwerk-border-input);
      }

      .stale {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        font-size: 13px;
      }

      .stale span {
        flex: 1;
      }

      /* 正文按语言各一个编辑器，眼前不编辑的语言藏起来（值照样在表单里，一起保存） */
      .hidden {
        display: none;
      }
    `];#q=null;get#t(){return this.#q}set#t(e){const t=this.#q;this.#q=e,o(this,"#item",t,e)}#_=null;get#u(){return this.#_}set#u(e){const t=this.#_;this.#_=e,o(this,"#bodyLang",t,e)}#j=!1;get#F(){return this.#j}set#F(e){const t=this.#j;this.#j=e,o(this,"#defaultBody",t,e)}#G=!1;get#o(){return this.#G}set#o(e){const t=this.#G;this.#G=e,o(this,"#editing",t,e)}#z=!1;get#P(){return this.#z}set#P(e){const t=this.#z;this.#z=e,o(this,"#again",t,e)}#X=!1;get#r(){return this.#X}set#r(e){const t=this.#X;this.#X=e,o(this,"#busy",t,e)}#W=null;get#$(){return this.#W}set#$(e){const t=this.#W;this.#W=e,o(this,"#acting",t,e)}#H=null;get#i(){return this.#H}set#i(e){const t=this.#H;this.#H=e,o(this,"#result",t,e)}#J={};get#d(){return this.#J}set#d(e){const t=this.#J;this.#J=e,o(this,"#fields",t,e)}#K;get#e(){return this.#K}set#e(e){const t=this.#K;this.#K=e,o(this,"#image",t,e)}#Q;get#a(){return this.#Q}set#a(e){const t=this.#Q;this.#Q=e,o(this,"#label",t,e)}#c=null;#Y;get#n(){return this.#Y}set#n(e){const t=this.#Y;this.#Y=e,o(this,"#attachList",t,e)}#ke=0;#T=new WeakMap;#y=null;#m=!1;#Z;get#l(){return this.#Z}set#l(e){const t=this.#Z;this.#Z=e,o(this,"#imageNote",t,e)}#ee;get#s(){return this.#ee}set#s(e){const t=this.#ee;this.#ee=e,o(this,"#video",t,e)}#te;get#p(){return this.#te}set#p(e){const t=this.#te;this.#te=e,o(this,"#videoNote",t,e)}#ie=!1;get#x(){return this.#ie}set#x(e){const t=this.#ie;this.#ie=e,o(this,"#stale",t,e)}#se=null;get#k(){return this.#se}set#k(e){const t=this.#se;this.#se=e,o(this,"#relatable",t,e)}#ae=null;get#E(){return this.#ae}set#E(e){const t=this.#ae;this.#ae=e,o(this,"#historyTag",t,e)}#re=0;get#v(){return this.#re}set#v(e){const t=this.#re;this.#re=e,this.#L=!1,o(this,"#round",t,e)}#ne=!1;get#L(){return this.#ne}set#L(e){const t=this.#ne;this.#ne=e,o(this,"#unsaved",t,e)}#I=0;#ve=W(()=>this.#U.signal);#le=null;get#h(){return this.#le}set#h(e){const t=this.#le;this.#le=e,o(this,"#fetch",t,e)}#oe=null;#R=g.submission();#C=null;#g=null;#M=new WeakMap;constructor(){super();for(const e of["effwerk-input","effwerk-change","effwerk-add","effwerk-orient","effwerk-remove","effwerk-restore","effwerk-reorder"])this.addEventListener(e,()=>{this.#o&&this.requestUpdate()},!0);this.addEventListener("effwerk-form-unsaved",e=>{this.#L=e.detail.unsaved}),this.itemId=null,this.segments=[],this.tab=null,this.level=0,this.children=null,this.nav=null,this.viewFirst=!1}#D=null;get#N(){if(this.nav)return this.nav;const e=this.tab?.path??"/";return(this.#D?.list!==e||this.#D.id!==this.itemId)&&(this.#D={list:e,id:this.itemId,nav:y.pathNav(e,this.itemId)}),this.#D.nav}get#de(){return this.children??this.tab?.children??{}}#U=new X;#B=0;#S=!1;#he(){this.#r||(this.#x=this.#S||this.#B>(Number(this.#t?.version)||0))}connectedCallback(){super.connectedCallback(),this.#U.start(),J(this),this.#oe=Q.on("demo.changed",e=>{!e?.many&&String(e?.id??"")!==String(this.itemId)||(e.many||e.deleted?this.#S=!0:this.#B=Math.max(this.#B,Number(e.version)||0),this.#he())})}disconnectedCallback(){super.disconnectedCallback(),this.#U.stop(),K(this),this.#oe?.(),this.#oe=null,this.#f(),this.#A()}#f(){this.#y&&(URL.revokeObjectURL(this.#y),this.#y=null)}#A(e=void 0){const t=this.#s;t&&(URL.revokeObjectURL(t.url),t.posterUrl&&URL.revokeObjectURL(t.posterUrl)),this.#s=e,this.#p=void 0}get#me(){const e=(t,s)=>t!==void 0&&(t||"")!==(s||"");return this.#e!==void 0||e(this.#l,this.#t?.imageNote)||this.#s!==void 0||e(this.#p,this.#t?.video?.note)||this.#a!==void 0||this.#Ie}get#Ie(){if(!this.#n)return!1;const e=t=>JSON.stringify(t.filter(s=>s.status!=="error"&&!s.removed).map(s=>[s.id,s.note||""]));return e(this.#n)!==e((this.#t?.attachments??[]).map(t=>({id:t.fileId,note:t.note})))}get#b(){return this.itemId==="new"}willUpdate(e){e.has("itemId")&&this.itemId&&this.#O(),(e.has("segments")||e.has("tab"))&&this.#Ae()}async#O(){this.#i=null,this.#d={},this.#L=!1,this.#f(),this.#e=void 0,this.#l=void 0,this.#A(),this.#g=null,this.#a=void 0,this.#c=null,this.#n=void 0,this.#x=!1,this.#B=0,this.#S=!1,this.#k=null,this.#o=!1,this.#u=null,this.#F=!1;const e=++this.#I;if(this.#h=null,this.#b){this.#t={isNew:!0,status:"DRAFT",related:null},c.can("demo.create")&&(this.#pe(e),this.#Ne(e));return}this.#t=null;const t=this.#ve.next();this.#h="loading";try{const s=await m.detail(this.itemId,{signal:t.signal});if(e!==this.#I)return;this.#h=null,this.#t=s,c.can("demo.edit")&&s.status!=="ARCHIVED"&&this.#pe(e)}catch(s){if(e!==this.#I||s?.name==="AbortError")return;if(this.#h="failed",s instanceof g.ApiError&&(s.status===404||s.status===403)){v.warn(a("The item does not exist or you are not allowed to view it")),this.#fe();return}g.reportError(s)}}async#pe(e){try{const t=await m.relatable(this.#b?null:this.itemId,{signal:this.#U.signal});e===this.#I&&(this.#k=t)}catch(t){e===this.#I&&g.reportError(t)}}async#Ne(e){try{const{category:t}=await m.myDefault({signal:this.#U.signal});if(e!==this.#I||!t||!this.#t?.isNew)return;const s=this.renderRoot.querySelector("effwerk-form");if(s&&Object.values(s.values).some(i=>i!==""&&i!=null&&!(Array.isArray(i)&&!i.length)))return;this.#t={...this.#t,category:t}}catch{}}#Se(e){const t=this.#k?.list??[],s=e.related&&!t.some(i=>i.id===e.related.id)?[e.related]:[];return[{value:"",label:a("No related item")},...[...s,...t].map(i=>({value:String(i.id),label:i.code,sublabel:i.name,...i.alias?{keywords:i.alias}:{}}))]}async#Ae(){const[e,...t]=this.segments??[];if(!e){this.#E=null;return}const s=e==="history"&&t.length===0?this.#de.history:null;if(!s){v.warn(a(e==="history"?"You are not allowed to view the change history":"This address does not exist")),y.replace(this.#N.self());return}if(this.#E!==s.tag)try{if(await Y.load(s.entry),(this.segments??[])[0]!=="history")return;this.#E=s.tag}catch{v.error(a("The change history failed to load, please try again")),y.replace(this.#N.self())}}#fe(){y.closeTo(this.#N.close())}#V(){this.dispatchEvent(new CustomEvent("demo-item-changed",{bubbles:!0,composed:!0}))}async#xe(e){if(e.stopPropagation(),this.#r)return;const t=e.detail.values,s=this.#t,i={},n={};for(const[r,l]of[["qty",a("Quantity")],["price",a("Unit price")]]){const h=String(t[r]??"").trim();if(!h)continue;const $=se(h);$===null?n[r]=a("@{label} is not a valid number, for example @{example}",{label:l,example:E("1234.5")}):i[r]=$}if(Object.keys(n).length){this.#d=n;return}this.#r=!0,this.#i=null,this.#d={};try{let r;this.#e instanceof File?(this.#g?.file!==this.#e&&(this.#g={file:this.#e,id:(await m.uploadImage(this.#e)).id}),r=this.#g.id):this.#e===null&&(r=null);let l;this.#a instanceof File?(this.#c?.file!==this.#a&&(this.#c={file:this.#a,id:(await m.uploadLabel(this.#a)).id}),l=this.#c.id):this.#a===null&&(l=null);const h=this.#n===void 0?void 0:await this.#Be(),$=this.#Ve(s),d=[...this.renderRoot.querySelectorAll("effwerk-rich-editor[data-locale]")],b=d.some(f=>JSON.stringify(t[f.getAttribute("name")]??null)!==JSON.stringify(s.bodies?.[f.dataset.locale]??null));let A;if(b){A={};for(const f of d){const T=await f.resolveLocal(async N=>(this.#M.has(N)||this.#M.set(N,(await m.uploadBodyFile(N)).id),this.#M.get(N)));T?.blocks.length&&(A[f.dataset.locale]=T)}}const U=Object.fromEntries(w().map(f=>[f,String(t[`publicName.${f}`]??"").trim()]).filter(([,f])=>f)),O=w().some(f=>(U[f]??"")!==(s.publicName?.[f]??"")),F={name:t.name,category:t.category,qty:i.qty??t.qty,...c.can("demo.price")?{price:i.price??null}:{},validUntil:t.validUntil||null,note:t.note||null,alias:t.alias||null,...this.#e===void 0?{}:{imageFileId:r},...this.#l===void 0?{}:{imageNote:this.#l||null},...this.#a===void 0?{}:{labelFileId:l},...$===void 0?{}:{video:$},...h===void 0?{}:{attachments:h},...O?{publicName:U}:{},...b?{bodies:A}:{},...String(t.relatedId??"")===String(s.related?.id??"")?{}:{relatedId:t.relatedId?Number(t.relatedId):null}},x=this.#b?F:{...F,version:s.version},P=JSON.stringify([this.itemId,x]);if(this.#C!==null&&this.#C!==P&&this.#R.fresh(),this.#C=P,this.#b){const f=await m.create(x,this.#R.key);if(this.#ue(),this.#V(),this.#P){await this.#O(),this.#v+=1,this.#i={text:a("@{code} has been created",{code:f.code}),ok:!0};return}v.info(a("@{code} has been created",{code:f.code})),y.replace(this.#N.item(f.id));return}this.#t=await m.update(this.itemId,x,this.#R.key),this.#ue(),this.#f(),this.#e=void 0,this.#l=void 0,this.#A(),this.#g=null,this.#a=void 0,this.#c=null,this.#n=void 0,this.#S=!1,this.#o=!1,this.#i={text:a("Saved"),ok:!0},R(this.renderRoot.querySelector("effwerk-form")),this.#v+=1,this.#V()}catch(r){if(r instanceof g.ApiError&&r.status>=400&&r.status<500){this.#ue();const l=r.code===40001&&!r.data?.errors;(l||r.data?.errors?.imageFileId)&&(this.#g=null),(l||r.data?.errors?.labelFileId)&&(this.#c=null),l&&(this.#M=new WeakMap),(l||r.data?.errors?.attachments)&&(this.#T=new WeakMap)}this.#ce(r)}finally{this.#r=!1,this.#he()}}#ue(){this.#R.fresh(),this.#C=null}#ce(e){if(!(e instanceof g.ApiError)){this.#i={text:e?.message??a("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#i={text:a("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40901){this.#S=!0,this.#x=!0,this.#i={text:a("Someone else has changed this item, please refresh and edit again"),ok:!1};return}if(e.code===40001){const t=g.serverErrors(e,[{key:"name",label:a("Name")},{key:"category",label:a("Category")},{key:"qty",label:a("Quantity")},{key:"price",label:a("Unit price")},{key:"validUntil",label:a("Valid until")},{key:"note",label:a("Note")},{key:"alias",label:a("Alias")},{key:"imageFileId",label:a("Image")},{key:"imageNote",label:a("Image")},{key:"labelFileId",label:a("Label image")},{key:"video",label:a("Video")},{key:"attachments",label:a("Attachments")},{key:"publicName",label:a("Public name")},...w().map(i=>({key:`publicName.${i}`,label:a("Public name (@{language})",{language:k(i)})})),{key:"bodies",label:a("Body text")},...w().map(i=>({key:`bodies.${i}`,label:a("Body text (@{language})",{language:k(i)})})),{key:"relatedId",label:a("Related item")}]);this.#d=t.fields,this.#i=t.result;const s=w().find(i=>t.fields[`bodies.${i}`]);s&&!t.fields[`bodies.${this.#u??this.#ye(this.#t)}`]&&(this.#u=s);return}this.#i={text:e.message,ok:!1}}}#Ee(e){e.stopPropagation();const t=e.detail.files[0];t&&(this.#f(),this.#y=URL.createObjectURL(t),this.#m=!1,this.#e=t,this.#l="")}#Le=0;#Ue(e){e.stopPropagation();const t=e.detail.files[0];if(!t)return;const s=e.detail.meta?.[0]??{};this.#A({key:++this.#Le,file:t,url:URL.createObjectURL(t),poster:s.poster??null,posterUrl:s.poster?URL.createObjectURL(s.poster):null,duration:Number.isFinite(s.duration)?s.duration:null,status:"uploading",progress:0,fileId:null,posterFileId:null,note:""}),this.#ge()}#Fe(e){return this.#n??(e.attachments??[]).map(t=>({id:t.fileId,name:t.name,size:t.size,note:t.note??""}))}#w(e,t){e.stopPropagation(),this.#n=t(e.currentTarget.files)}#Pe(e){const t=e.detail.files.map(s=>({id:`new-${++this.#ke}`,name:s.name,size:s.size,note:"",file:s,added:!0}));this.#w(e,s=>[...s.filter(n=>n.status==="error"),...t,...s.filter(n=>n.status!=="error")])}#Te(e){const{id:t}=e.detail;this.#w(e,s=>s.flatMap(i=>i.id!==t?[i]:i.added?[]:[{...i,removed:!0}]))}#Re(e){const{id:t}=e.detail;this.#w(e,s=>s.map(i=>i.id===t?(({removed:n,...r})=>r)(i):i))}#Ce(e){const{id:t,note:s}=e.detail;this.#w(e,i=>i.map(n=>n.id===t?{...n,note:s}:n))}#Me(e){const{ids:t}=e.detail;this.#w(e,s=>{const i=new Map(s.map(r=>[r.id,r]));return[...t.map(r=>i.get(r)).filter(Boolean),...s.filter(r=>!t.includes(r.id))]})}#De(e){const t=document.createElement("a");t.href=`/api/v1/files/${encodeURIComponent(e)}?download=1`,t.download="",t.click()}async#Be(){const e=(s,i)=>{this.#n&&(this.#n=this.#n.map(n=>n.id===s?{...n,...i}:n))},t=[];for(const s of this.#n)if(!(s.removed||s.status==="error")){if(s.file&&!this.#T.has(s.file)){e(s.id,{status:"uploading",progress:0});try{const{id:i}=await m.uploadAttachment(s.file,(n,r)=>e(s.id,{progress:r?n/r:0}));this.#T.set(s.file,i)}finally{e(s.id,{status:void 0,progress:void 0})}}t.push({fileId:s.file?this.#T.get(s.file):s.id,note:s.note||null})}return t}#Oe(e){e.stopPropagation(),!(this.#s?.key!==e.detail.id||this.#s.status!=="error")&&(this.#i=null,this.#s={...this.#s,status:"uploading",progress:0},this.#ge())}async#ge(){const e=this.#s,{file:t,poster:s}=e,i=n=>{this.#s?.key===e.key&&(this.#s={...this.#s,...n})};try{const n=e.posterFileId??(s?(await m.uploadPoster(s)).id:null);i({posterFileId:n});const{id:r}=await m.uploadVideo(t,(l,h)=>i({progress:h?l/h:0}));i({status:void 0,progress:void 0,fileId:r})}catch(n){i({status:"error",progress:void 0}),this.#s?.key===e.key&&(this.#i={text:n instanceof g.ApiError?n.message:a("Upload failed"),ok:!1})}}#Ve(e){const t=this.#s;if(t===null)return null;if(t)return t.fileId?{fileId:t.fileId,posterFileId:t.posterFileId,duration:t.duration,note:t.note||null}:void 0;if(this.#p!==void 0&&e.video)return{...e.video,note:this.#p||null}}#qe(){const e=this.#s;if(e)return[{id:e.key,kind:"video",url:e.url,poster:e.posterUrl??void 0,duration:e.duration??void 0,name:e.file.name,file:e.file,added:!0,status:e.status,progress:e.progress,note:e.note}];const t=this.#t?.video;return!t||e===null?[]:[{id:t.fileId,kind:"video",url:`/api/v1/files/${t.fileId}`,poster:t.posterFileId?`/api/v1/files/${t.posterFileId}`:void 0,duration:t.duration??void 0,name:a("Video"),note:this.#p??t.note??""}]}#_e(e){e.stopPropagation();const{file:t}=e.detail,s=this.#m||!(this.#e instanceof File);this.#f(),this.#y=URL.createObjectURL(t),this.#m=s,this.#e=t}#je(){return this.#be().filter(e=>B.has(e.value))}#Ge(){return this.#be().filter(e=>!B.has(e.value))}#be(){const e=this.#t;if(!e||e.isNew)return[];const t=[];if(this.viewFirst&&this.#$e(e))if(!this.#o)t.push({value:"edit",label:a("Edit")});else{const r=!!this.renderRoot?.querySelector("effwerk-form")?.dirty||this.#me,l=[{value:"cancel-edit",label:a("Cancel editing"),...r?{confirm:a("Discard unsaved changes?")}:{},...this.#r?{disabled:!0}:{}}];return c.can("demo.print")&&e.status!=="DRAFT"&&l.push({value:"print",label:a("Print")}),this.#de.history&&l.push({value:"history",label:a("Change history")}),l}const s=this.#L||this.#me,i=s?` ${a("Unsaved changes will be discarded.")}`:"";c.can("demo.approve")&&e.status==="DRAFT"&&t.push({value:"approve",label:a("Approve"),...s?{confirm:a("Discard unsaved changes?")}:{}}),c.can("demo.edit")&&(e.status==="ACTIVE"&&t.push({value:"archive",label:a("Archive"),confirm:a("An archived item can no longer be edited. Archive it?")+i,confirmColor:"green"}),e.status==="ARCHIVED"&&t.push({value:"restore",label:a("Restore to approved")})),c.can("demo.print")&&e.status!=="DRAFT"&&t.push({value:"print",label:a("Print")}),this.#de.history&&t.push({value:"history",label:a("Change history")}),c.can("demo.delete")&&e.status==="DRAFT"&&t.push({value:"remove",label:a("Delete"),confirm:a("After deletion, the item no longer appears in the list. Delete it?")});const n=this.#$;if(n){const r={approve:()=>a("Approving…"),archive:()=>a("Archiving…"),restore:()=>a("Restoring…"),remove:()=>a("Deleting…")}[n];return t.map(l=>l.value===n?{value:l.value,label:r(),disabled:!0}:l.value==="history"||l.value==="print"?l:{...l,disabled:!0})}return t}#ze(e){e.stopPropagation();const t=e.detail.value;if(t==="print"){this.#Je();return}if(t==="history"){y.go(this.#N.down("history"));return}if(t==="remove"){this.#He();return}if(t==="edit"){this.#i=null,this.#o=!0,this.#t={...this.#t};return}if(t==="cancel-edit"){this.#We();return}this.#Xe(t)}async#Xe(e){if(!this.#r){this.#r=!0,this.#$=e,this.#i=null;try{this.#t=await m.transition(this.itemId,e),this.#S=!1,this.#d={},this.#we(),this.#v+=1,this.#i={text:a(e==="approve"?"Approved":e==="archive"?"Archived":"Restored"),ok:!0},this.#V()}catch(t){this.#ce(t)}finally{this.#r=!1,this.#$=null,this.#he()}}}#we(){this.#f(),this.#e=void 0,this.#l=void 0,this.#A(),this.#g=null,this.#a=void 0,this.#c=null,this.#n=void 0}#We(){this.#d={},this.#i=null,this.#we(),this.#o=!1,R(this.renderRoot.querySelector("effwerk-form")),this.#v+=1}#$e(e){return e.isNew?c.can("demo.create"):c.can("demo.edit")&&e.status!=="ARCHIVED"}async#He(){if(!this.#r){this.#r=!0,this.#$="remove",this.#i=null;try{await m.remove(this.itemId)}catch(e){e instanceof g.ApiError&&e.status===404?this.#i={text:a("The previous submission may have succeeded, please refresh to check"),ok:!1}:this.#ce(e);return}finally{this.#r=!1,this.#$=null}v.info(a("The item has been deleted")),this.#V(),this.#fe()}}#Je(){ee(y.build("/api/v1/demo/items/:id/print",{id:this.itemId}))}#Ke(){if(this.#e instanceof File){const s=this.#m;return[{id:"__pending",url:this.#y,name:this.#e.name,file:this.#e,added:!s,oriented:s,note:this.#l??this.#t?.imageNote??""}]}const e=this.#t??{},t=this.#e===void 0?e.imageFileId:this.#e;return t?[{id:t,url:`/api/v1/files/${t}`,thumb:`/api/v1/files/${t}?thumb=1`,name:a("Image"),added:!1,note:this.#l??e.imageNote??""}]:[]}#Qe(){const e=this.#E;if(!e)return p;const t=G(e);return j`<${t}
      .closeTo=${this.#N.self()}
      .level=${this.level+1}
      .itemId=${this.itemId}
      .segments=${[]}
    ></${t}>`}render(){const e=this.#t,t=this.#b?a("New item"):e?a("Item · @{code}",{code:e.code}):a("Item"),s=this.#b?"/icons/add_box_24.svg":this.#o?"/icons/edit_document.svg":"/icons/article.svg",i=!e&&this.#h==="loading",n=!e&&this.#h==="failed";return u`
      <effwerk-page
        open
        level=${this.level}
        width="700"
        icon=${s}
        heading=${t}
        ?busy=${i}
        failed=${n?a("Loading failed."):""}
        .actions=${e?this.#je():[]}
        .menu=${e?this.#Ge():[]}
        @effwerk-menu=${r=>this.#ze(r)}
        @effwerk-retry=${r=>{r.stopPropagation(),this.#h!=="loading"&&this.#O()}}
        @effwerk-close=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),this.#fe())}}
      >
        ${e?this.#et(e):p}
      </effwerk-page>
      ${e?this.#Qe():p}
    `}#ye(e){return!e||e.isNew?L():w().includes(C())?C():L()}#Ye(e,t,s){const i=w(),n=i[0],r=e.publicName??{},l=i.length===1;return u`<effwerk-fieldset label=${l?p:a("Public name")} columns="2">
      ${i.map(h=>u`<effwerk-input
        name=${`publicName.${h}`}
        label=${l?a("Public name"):k(h)}
        help=${t||h===n?"":a("When empty, the content in the default language (@{language}) is shown.",{language:k(n)})}
        ?readonly=${t}
        .value=${r[h]??""}
        .error=${s(`publicName.${h}`)||(h===n?s("publicName"):"")}
      ></effwerk-input>`)}
    </effwerk-fieldset>`}#Ze(e,t,s){const i=w(),n=i[0],r=i.includes(this.#u)?this.#u:this.#ye(e),l=e.bodies??{},h=e.isNew&&!this.#F,$=i.map(d=>({value:d,label:k(d),...d===n?{sublabel:a("Default language")}:h?{sublabel:a("Fill in the default language first"),disabled:!0}:l[d]?{}:{sublabel:a("Not filled in")}}));return u`${i.length>1?u`<demo-item-language
            label=${a("Language version")}
            .options=${$}
            .value=${r}
            @demo-item-language-change=${d=>{d.stopPropagation(),this.#u=d.detail.value}}
          ></demo-item-language>`:p}
      ${i.map(d=>u`<effwerk-rich-editor
        class=${d===r?"":"hidden"}
        name=${`body.${d}`}
        data-locale=${d}
        label=${a("Body text")}
        help=${t?"":d===n?a("Images: jpg / png / webp; files: pdf / xlsx / docx / csv / txt; each at most 5 MB"):a("When empty, the content in the default language (@{language}) is shown. Images: jpg / png / webp; files: pdf / xlsx / docx / csv / txt; each at most 5 MB",{language:k(n)})}
        ?readonly=${t}
        .value=${l[d]??null}
        .imageUrl=${b=>`/api/v1/files/${b.file}`}
        .fileUrl=${b=>`/api/v1/files/${b.file}`}
        .error=${s(`bodies.${d}`)||(d===n?s("bodies"):"")}
        @effwerk-change=${d===n&&e.isNew?b=>this.#F=!!b.detail.value?.blocks?.length:null}
      ></effwerk-rich-editor>`)}`}#et(e){const t=!this.#$e(e)||this.viewFirst&&!e.isNew&&!this.#o,s=i=>this.#d[i]??"";return u`
        ${this.#x?u`<div class="stale" role="status">
              <span>${a("Someone else has changed this item.")}</span>
              <effwerk-button color="outline" ?disabled=${this.#r} @click=${()=>{this.#O()}}>${a("Refresh")}</effwerk-button>
            </div>`:p}
        ${_(this.#v,u`
          <!-- 未保存提醒（guard-unsaved，组件库修订 297）：字段多、填起来费事，改了没保存就点 ✕、后退、切模块时先问「放弃未保存的修改？」（缺省关，RULES §4 版式第 6 条） -->
          <effwerk-form
            floating
            guard-unsaved
            submit-label=${t?"":this.#b?a("Create"):a("Save")}
            submitting-label=${a("Saving…")}
            ?submitting=${this.#r}
            .result=${this.#i}
            .pristineKey=${e}
            @effwerk-form-submit=${i=>{this.#xe(i)}}
          >
            <effwerk-fieldset label=${a("Basic information")} columns="2">
              <effwerk-input name="name" label=${a("Name")} required ?readonly=${t} .value=${e.name??""} .error=${s("name")}></effwerk-input>
              ${t?u`<effwerk-input label=${a("Category")} readonly .value=${S(M,e.category)}></effwerk-input>`:u`<effwerk-select name="category" label=${a("Category")} placeholder=${a("Please choose")} required .options=${ae()} .value=${e.category??""} .error=${s("category")}></effwerk-select>`}
              <effwerk-input name="qty" label=${a("Quantity")} required help=${t?"":a("At most three decimal places")} ?readonly=${t} .value=${E(e.qty)} .error=${s("qty")}></effwerk-input>
              ${c.can("demo.price")?u`<effwerk-input name="price" label=${a("Unit price")} help=${t?"":a("Leave empty = no price yet")} ?readonly=${t} .value=${E(e.price)} .error=${s("price")}></effwerk-input>`:p}
              <effwerk-date-input name="validUntil" label=${a("Valid until")} help=${t?"":a("Still valid on the last day")} ?readonly=${t} .value=${e.validUntil??""} .error=${s("validUntil")}></effwerk-date-input>
              ${t?u`<effwerk-input label=${a("Related item")} readonly .value=${e.related?`${e.related.code} · ${e.related.name}`:""}></effwerk-input>`:u`<effwerk-select
                    name="relatedId"
                    label=${a("Related item")}
                    placeholder=${a("No related item")}
                    searchable
                    help=${this.#k?.more?a("Only the first @{n} items are listed",{n:this.#k.list.length}):""}
                    .options=${this.#Se(e)}
                    .value=${e.related?String(e.related.id):""}
                    .error=${s("relatedId")}
                  ></effwerk-select>`}
              <effwerk-input
                name="alias"
                label=${a("Alias")}
                help=${t?"":a("Also matched by keyword search, for example an English name or an abbreviation")}
                ?readonly=${t}
                .value=${e.alias??""}
                .error=${s("alias")}
              ></effwerk-input>
            </effwerk-fieldset>
            ${this.#Ye(e,t,s)}
            <!-- 标签图（DESIGN §6「标签图」）：一个字段只放一张图用单图字段 effwerk-image-field（组件库修订 450、458），直接摆在 effwerk-form 下面、不套进字段组；
                 触屏上可以直接拍照，选好先压到 1200 宽，只在本地持有，保存时才上传（见 #save） -->
            <effwerk-image-field
              name="labelImage"
              label=${a("Label image")}
              size="96"
              max-size=${ne}
              viewable
              camera
              compress-width="1200"
              ?readonly=${t}
              .accept=${["JPG","PNG","WEBP"]}
              .src=${e.labelFileId?`/api/v1/files/${e.labelFileId}`:""}
              .value=${this.#a}
              .error=${s("labelFileId")}
              @effwerk-add=${i=>this.#a=i.detail.files[0]}
              @effwerk-remove=${()=>this.#a=this.#a instanceof File?void 0:null}
              @effwerk-restore=${()=>this.#a=void 0}
            ></effwerk-image-field>
            <effwerk-fieldset columns="1">
              <effwerk-textarea name="note" label=${a("Note")} rows="2" max-rows="8" ?readonly=${t} .value=${e.note??""} .error=${s("note")}></effwerk-textarea>
              <effwerk-image-upload
                label=${a("Image")}
                hint=${a("jpg / png / webp, at most 500 KB")}
                max="1"
                max-size=${re}
                orient
                notes
                level=${this.level}
                ?readonly=${t}
                .accept=${["JPG","PNG","WEBP"]}
                .images=${this.#Ke()}
                .error=${s("imageFileId")||s("imageNote")}
                @effwerk-add=${i=>this.#Ee(i)}
                @effwerk-orient=${i=>this.#_e(i)}
                @effwerk-note=${i=>{i.stopPropagation(),this.#l=i.detail.note}}
                @effwerk-restore=${i=>{i.stopPropagation(),i.detail.what==="oriented"&&(this.#f(),this.#m=!1,this.#e=void 0)}}
                @effwerk-remove=${i=>{i.stopPropagation(),this.#e instanceof File&&this.#f(),this.#e instanceof File&&!this.#m?(this.#e=void 0,this.#l=void 0):(this.#m=!1,this.#e=null)}}
                @effwerk-reject=${i=>{i.stopPropagation(),this.#i={text:i.detail.rejected[0]?.error??a("This file cannot be uploaded"),ok:!1}}}
              ></effwerk-image-upload>
              <!-- 视频（DESIGN §6「视频」）：和图片是两个字段，同一个组件（effwerk-image-upload 只收图片）；选好就传，见 #addVideo -->
              <effwerk-media-upload
                label=${a("Video")}
                hint=${a("mp4 / mov / webm, at most 3 minutes and 200 MB")}
                max="1"
                max-size=${le}
                max-seconds=${oe}
                notes
                level=${this.level}
                ?readonly=${t}
                .accept=${["MP4","MOV","WEBM"]}
                .images=${this.#qe()}
                .error=${s("video")}
                @effwerk-add=${i=>this.#Ue(i)}
                @effwerk-reupload=${i=>this.#Oe(i)}
                @effwerk-note=${i=>{i.stopPropagation(),this.#s?this.#s={...this.#s,note:i.detail.note}:this.#p=i.detail.note}}
                @effwerk-remove=${i=>{i.stopPropagation(),this.#A(this.#s?void 0:null)}}
                @effwerk-reject=${i=>{i.stopPropagation(),this.#i={text:i.detail.rejected[0]?.error??a("This file cannot be uploaded"),ok:!1}}}
              ></effwerk-media-upload>
              <!-- 附件（DESIGN §6「附件」，组件库修订 460）：一行一个文件，描述、拖动排序都打开；字段名后面不写格式、大小（头部和 ? 已经写了）。
                   选好只在本地持有，保存时才上传（见 #save）；删、改描述、排序都只改页面状态，随表单一起保存 -->
              <effwerk-upload
                label=${a("Attachments")}
                multiple
                notes
                sortable
                max=${de}
                max-size=${he}
                ?readonly=${t}
                .accept=${fe}
                .files=${this.#Fe(e)}
                .error=${s("attachments")}
                @effwerk-add=${i=>this.#Pe(i)}
                @effwerk-remove=${i=>this.#Te(i)}
                @effwerk-restore=${i=>this.#Re(i)}
                @effwerk-note=${i=>this.#Ce(i)}
                @effwerk-reorder=${i=>this.#Me(i)}
                @effwerk-dismiss=${i=>this.#w(i,n=>n)}
                @effwerk-reject=${i=>this.#w(i,n=>n)}
                @effwerk-download=${i=>(i.stopPropagation(),this.#De(i.detail.id))}
              ></effwerk-upload>
              ${this.#Ze(e,t,s)}
            </effwerk-fieldset>
            ${e.isNew?p:u`<effwerk-fieldset label=${a("Status")} columns="3">
                  <effwerk-input label=${a("Status")} readonly .value=${e.expired?a("@{status} (expired)",{status:S(D,e.status)}):S(D,e.status)}></effwerk-input>
                  ${c.can("demo.price")?u`<effwerk-input label=${a("Amount")} readonly .value=${e.amount?te(ie(e.amount)):""}></effwerk-input>`:p}
                  <effwerk-input label=${a("Created by")} readonly .value=${e.createdByName??a("Unknown user")}></effwerk-input>
                </effwerk-fieldset>`}
            ${e.isNew&&!t?u`<effwerk-switch slot="options" fit label=${a("Continue creating")} ?checked=${this.#P}
                  @effwerk-change=${i=>this.#P=i.detail.checked}></effwerk-switch>`:p}
          </effwerk-form>
        `)}
    `}}customElements.get("demo-item-detail")||customElements.define("demo-item-detail",ue);export{ue as DemoItemDetail};
