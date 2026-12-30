/*! © 2026 effwerk · build f1d9224574deef0a */
import{LitElement as b,html as o,css as g,nothing as c,keyed as v}from"../lit.js";import{tokens as w,resetButton as k,trimLine as y,fieldHelp as $,fieldError as x,fieldRequired as z}from"./theme.js";import{validateFiles as m,formatSize as S,acceptAttr as U}from"./utils/upload.js";import{stateChanged as p}from"./utils/state.js";import{DASH as E}from"./utils/format.js";import{FormControl as R}from"./utils/formControl.js";import"./effwerk-legend.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-popover.js";import"./effwerk-thumbs.js";import{T as n,subscribe as D,unsubscribe as C}from"./utils/i18n.js";import{compressImage as P,wantsCompress as L}from"./utils/imageCompress.js";const q=Object.freeze(["JPG","JPEG","PNG","WEBP","GIF","AVIF"]),F={JPG:"JPEG",WEBP:"WebP"},T=1024*1024;class j extends R(b){static properties={label:{type:String},size:{type:Number},maxSize:{type:Number,attribute:"max-size"},viewable:{type:Boolean},required:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},error:{type:String},accept:{attribute:!1},src:{type:String},value:{attribute:!1},camera:{type:Boolean},compressWidth:{type:Number,attribute:"compress-width"},compressHeight:{type:Number,attribute:"compress-height"}};static styles=[w,k,g`
      :host {
        display: block;
        min-width: 0;
        font-family: var(--effwerk-font);
      }
      .required {
        ${z}
      }
      /* 框同 effwerk-fieldset 的 .box，但宽度随内容（width: fit-content），不超过这一行 */
      .box {
        box-sizing: border-box;
        width: fit-content;
        max-width: 100%;
        padding: 14px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
      }
      .box.is-error {
        border-color: var(--effwerk-red);
      }
      .box.drop {
        border-style: dashed;
        border-color: var(--effwerk-border-focus);
      }
      :host([disabled]) .box, :host(:disabled) .box {
        opacity: 0.55;
      }
      /* 图 + 按钮一排，不换行：按钮不缩，图让出宽度 */
      .row {
        display: flex;
        align-items: center;
        gap: 15px;
        min-width: 0;
      }
      .buttons {
        display: flex;
        flex: none;
        align-items: center;
        gap: 10px;
      }
      .picture {
        display: block;
        flex: 0 1 auto;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--effwerk-radius);
        background: none;
        font: inherit;
        color: inherit;
      }
      button.picture {
        cursor: zoom-in;
      }
      button.picture:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 2px;
      }
      /* 宽 = 高 × 图片比例（load 时量；只写 viewBox 的 SVG 没有固有尺寸，按原图大小画会塌成 0，所以定高）；放不下时按比例一起缩 */
      .picture img {
        display: block;
        width: calc(var(--size) * var(--ratio, 1));
        max-width: 100%;
        height: auto;
        aspect-ratio: var(--ratio, 1);
        object-fit: contain;
        border-radius: var(--effwerk-radius);
        /* 长按不出系统的图片菜单（DESIGN §7.11「长按图片」；安卓、桌面由框架页面的 imagemenu.js 拦） */
        -webkit-touch-callout: none;
      }
      .picture.removed {
        position: relative;
      }
      .picture.removed img {
        opacity: 0.3;
      }
      /* 标了删除：图正中一颗「撤销删除」（组件库修订 459，用户定）。外面这层铺满图；
         按钮的边框、底色同 effwerk-icon-button（压淡的图上也看得出是按钮），高 32 同它的缺省档。
         图窄到放不下文字（按这一种语言量出来的宽，见 #fitUndo）时换成只有图标的 effwerk-icon-button（悬停提示由它给） */
      .undo-layer {
        position: absolute;
        inset: 0;
        z-index: 1;
        display: grid;
        place-items: center;
      }
      .undo-remove {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        box-sizing: border-box;
        height: 32px;
        padding: 0 10px 0 6px;
        border: 1px solid var(--effwerk-border-button-strong);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-button);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font-centered);
        font-size: 14px;
        line-height: 1;
        white-space: nowrap;
      }
      /* 本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine） */
      .undo-remove > span {
        ${y}
      }
      .undo-remove > effwerk-icon {
        color: var(--effwerk-icon);
      }
      /* 悬停、按下同 effwerk-icon-button（只有图标的那一种就是它） */
      @media (hover: hover) and (pointer: fine) {
        .undo-remove:hover {
          filter: brightness(0.95);
        }
      }
      .undo-remove:active {
        filter: brightness(0.9);
      }
      .empty {
        display: grid;
        flex: none;
        place-items: center;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-input);
        color: var(--effwerk-text-placeholder);
      }
      .note {
        ${$}
      }
      .form-error {
        ${x}
      }
      /* 「?」浮层：照 effwerk-upload 的「支持格式」 */
      effwerk-icon-button[icon='help'] {
        --effwerk-tooltip-left: 100%;
        --effwerk-tooltip-shift: -100%;
      }
      .panel {
        box-sizing: border-box;
        padding: 10px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-field);
      }
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
        font-size: 14px;
        line-height: 1;
      }
      .panel-head .side {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .panel-head effwerk-icon {
        color: var(--effwerk-text);
      }
      .formats {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        width: max-content;
        max-width: 260px;
      }
      .chip {
        padding: 5px 8px;
        border-radius: 2px;
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text);
        font-size: 13px;
        line-height: 1;
      }
      .limit {
        margin-top: 10px;
        color: var(--effwerk-text);
        font-size: 13px;
        line-height: 16px;
      }
      effwerk-thumbs {
        display: none;
      }
      input[type='file'] {
        display: none;
      }
      /* 「拍照」只在触屏上有：鼠标设备上点了也只是开文件框（同 effwerk-media-upload） */
      @media not (pointer: coarse) {
        .camera {
          display: none;
        }
      }
    `];constructor(){super(),this.label="",this.size=64,this.maxSize=0,this.viewable=!1,this.required=!1,this.readonly=!1,this.disabled=!1,this.error="",this.accept=null,this.src="",this.value=void 0,this.camera=!1,this.compressWidth=0,this.compressHeight=0}#g=0;get#e(){return this.#g}set#e(e){const t=this.#g;this.#g=e,p(this,"#compressing",t,e)}#o=0;get formCustomValidity(){return this.#e?n("Images are still being compressed"):""}#v=!1;get#n(){return this.#v}set#n(e){const t=this.#v;this.#v=e,p(this,"#drop",t,e)}#w="";get#t(){return this.#w}set#t(e){const t=this.#w;this.#w=e,p(this,"#reject",t,e)}#E=0;#a=null;#d=null;#i=null;#s="";#l=0;#R="";#f=!1;#h=null;#c=!1;#k=new ResizeObserver(()=>this.#u());#u(){const e=this.#h;if(!e?.isConnected)return;const t=e.parentElement?.querySelector("img");if(t&&!t.complete)return;const s=e.querySelector(".undo-remove");if(s&&(this.#l=s.offsetWidth),!this.#l)return;const i=this.#l+8>e.clientWidth;if(i===this.#f)return;const r=this.renderRoot.activeElement&&e.contains(this.renderRoot.activeElement)||this.#c;this.#f=i,this.requestUpdate(),r&&this.updateComplete.then(()=>this.matches(":focus-within")?this.#c=!1:this.#y())}#y(){this.isUpdatePending||(this.#c=!1);const e=this.renderRoot.querySelector(".undo-remove, .undo-remove-icon");e&&(e.localName==="button"?e.focus():e.updateComplete.then(()=>e.focus()))}connectedCallback(){super.connectedCallback(),D(this),this.hasUpdated&&this.value instanceof File&&this.requestUpdate(),this.hasUpdated&&this.value===null&&(this.#h=null,this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),C(this),this.#k.disconnect(),this.#h=null,this.#$(),this.#p(),this.#o+=1,this.#e=0}#$(){this.#a&&URL.revokeObjectURL(this.#a),this.#a=null,this.#d=null}#p(){this.#s&&URL.revokeObjectURL(this.#s),this.#i=null,this.#s=""}#P(e){return e.size>=T?(this.#i!==e&&(this.#p(),this.#i=e,this.#L(e)),this.#s):(this.#i&&this.#p(),"")}async#L(e){let t="";try{const s=await createImageBitmap(e),i=(this.size>0?this.size:64)*2,r=Math.min(1,i/s.height),a=document.createElement("canvas");a.width=Math.max(1,Math.round(s.width*r)),a.height=Math.max(1,Math.round(s.height*r)),a.getContext("2d").drawImage(s,0,0,a.width,a.height),s.close();const l=e.type==="image/jpeg"?"image/jpeg":"image/png",h=await new Promise(f=>a.toBlob(f,l,.85));h&&(t=URL.createObjectURL(h))}catch{}if(this.#i!==e||this.#s){t&&URL.revokeObjectURL(t);return}this.#s=t,t&&this.requestUpdate()}get#m(){const e=(this.accept?.length?this.accept:q).map(t=>String(t).toUpperCase());return e.includes("JPG")!==e.includes("JPEG")&&e.push(e.includes("JPG")?"JPEG":"JPG"),e}get#q(){return this.value instanceof File?(this.#d!==this.value&&(this.#$(),this.#a=URL.createObjectURL(this.value),this.#d=this.value),this.#a):(this.#d&&this.#$(),this.#i&&this.#p(),this.src||"")}get formValue(){const e=this.value;return e instanceof File?`file:${e.name}:${e.size}:${e.lastModified}`:e===null||!this.src?"":`src:${this.src}`}set formValue(e){this.#o+=1,this.#e=0,this.value instanceof File?this.#b("effwerk-remove",{}):this.value===null&&(this.renderRoot?.activeElement?.matches(".undo-remove, .undo-remove-icon")&&(this.#r="delete"),this.#b("effwerk-restore",{}))}formDataEntries(){return this.value instanceof File?[this.value]:[]}focus(e){this.renderRoot?.querySelector(".buttons > effwerk-icon-button")?.focus(e)}#b(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#F(){this.readonly||this.isDisabled||this.renderRoot.querySelector("input.pick-input")?.click()}#T(){this.readonly||this.isDisabled||this.renderRoot.querySelector("input.camera-input")?.click()}#j(e){if(this.readonly||this.isDisabled)return;const t=[...e.clipboardData?.files??[]];t.length&&(e.preventDefault(),this.#x(t))}#x(e,t=[]){if(this.readonly||this.isDisabled||!e?.length&&!t.length)return;this.#r="";const s=(e??[]).filter(h=>/\.[^./]+$/.test(h.name)?!0:(t.push({file:h,error:n("Only @{formats} are supported",{formats:this.#m.join(" / ")})}),!1)),{accepted:i,rejected:r}=m(s,{multiple:!1,accept:this.#m});if(t.push(...r),t.length&&this.#e){this.#z([],t);return}const a=++this.#o;this.#e=0;const l={width:this.compressWidth,height:this.compressHeight};if(!t.length&&i.length&&L(l)){this.error="",this.#t="",this.#e=a,P(i[0],l).catch(h=>(console.error(h),i[0])).then(h=>{a===this.#o&&(this.#e=0,!(this.readonly||this.isDisabled)&&this.#z([h],[]))});return}this.#z(i,t)}#z(e,t){const{accepted:s,rejected:i}=m(e,{multiple:!1,maxSize:this.maxSize||0});if(t.push(...i),t.length){this.error="";const r={rejected:t,error:""};this.#b("effwerk-reject",r),this.#t=String(r.rejected[0]?.error??""),this.#E+=1,this.requestUpdate();return}this.#t="",s.length&&this.#C("effwerk-add",{files:[s[0]]})}#D(e){const t=[...e.target.files??[]];e.target.value="",this.#x(t)}#B(e){this.readonly||this.isDisabled||![...e.dataTransfer?.types??[]].includes("Files")||(e.preventDefault(),this.#n=!0)}#O(e){e.currentTarget.contains(e.relatedTarget)||(this.#n=!1)}#G(e){if(![...e.dataTransfer?.types??[]].includes("Files"))return;e.preventDefault(),this.#n=!1;const t=new Set([...e.dataTransfer.items??[]].map(i=>i.kind==="file"?i.webkitGetAsEntry?.():null).filter(i=>i?.isDirectory).map(i=>i.name)),s=[...t].map(i=>({file:{name:i},error:n("Folders are not supported, drag the images themselves")}));this.#x([...e.dataTransfer.files??[]].filter(i=>!t.has(i.name)),s)}#C(e,t){this.error="",this.#b(e,{...t,error:""})}#S(e){this.readonly||this.isDisabled||(this.#t="",this.#o+=1,this.#e=0,this.#r=this.matches(":focus-within")?e==="effwerk-restore"?"delete":this.value instanceof File?this.src?"":"first":"undo":"",this.#C(e,{}))}#r="";updated(e){super.updated?.(e);const t=this.renderRoot.querySelector(".undo-layer");if(t!==this.#h?(this.#k.disconnect(),this.#h=t,t&&this.#k.observe(t)):t&&!this.#l&&this.#u(),!this.#r||!e.has("value"))return;const s=this.#r;this.#r="";const i=document.activeElement;if(!this.matches(":focus-within")&&i&&i!==document.body)return;const r=[...this.renderRoot.querySelectorAll(".buttons > effwerk-icon-button:not(.camera)")];s==="first"&&r.length===1?this.focus():s==="undo"?this.#y():s==="delete"&&r.length===2&&r[1].updateComplete.then(()=>r[1].focus())}#A(){return S(Math.round(this.maxSize*1024*1024))}#M(){return o`<effwerk-popover
      placement="cover-end"
      @effwerk-open=${e=>e.stopPropagation()}
      @effwerk-close=${e=>e.stopPropagation()}
    >
      <effwerk-icon-button slot="anchor" icon="help" tone="plain" size="24" icon-size="20" label=${n("Supported file formats")}></effwerk-icon-button>
      <div class="panel">
        <div class="panel-head">
          <div class="side"><effwerk-icon name="help"></effwerk-icon><span>${n("Supported formats")}</span></div>
          <div class="side">
            <effwerk-icon-button
              icon="close"
              tone="plain"
              icon-size="24"
              label=${n("Close")}
              @click=${e=>e.currentTarget.closest("effwerk-popover")?.hide()}
            ></effwerk-icon-button>
          </div>
        </div>
        <div class="formats">${[...new Set(this.#m.map(e=>F[e]??e))].map(e=>o`<span class="chip">${e}</span>`)}</div>
        ${this.maxSize>0?o`<div class="limit">${n("At most @{size} per file",{size:this.#A()})}</div>`:c}
      </div>
    </effwerk-popover>`}#W(e,t,s){if(this.readonly)return c;const i=()=>this.#F(),[r,a]=t?[["edit",n("Replace image"),i],["undo",n("Undo replacement"),()=>this.#S("effwerk-remove")]]:s?[["add_2",n("Choose image"),i],null]:e?[["edit",n("Replace image"),i],["delete",n("Delete this image"),()=>this.#S("effwerk-remove")]]:[["add_2",n("Choose image"),i],null],l=([f,d,u])=>o`<effwerk-icon-button icon=${f} size="38" icon-size="20" label=${d} ?disabled=${this.isDisabled} @click=${u}></effwerk-icon-button>`,h=this.camera?o`<effwerk-icon-button class="camera" icon="photo_camera" size="38" icon-size="20" label=${n("Take photo")} ?disabled=${this.isDisabled}
          @click=${()=>this.#T()}></effwerk-icon-button>`:c;return o`<div class="buttons">${l(r)}${h}${a?l(a):c}${this.#M()}</div>`}#U="";#H(e){const t=e.target,s=t.naturalWidth&&t.naturalHeight?String(t.naturalWidth/t.naturalHeight):"";s?t.style.setProperty("--ratio",s):t.style.removeProperty("--ratio"),this.#U=s,this.#u()}#I(e,t){const s=e;this.value instanceof File&&(e=this.#P(this.value)||e);const i=`--size:${this.size>0?this.size:64}px`;if(!e){const d=this.size>0?this.size:64,u="width:"+d+"px;height:"+d+"px";return o`<div class="empty" style=${u}>
        <effwerk-icon name="image" .size=${d<=64?32:48}></effwerk-icon>
      </div>`}const r=this.#U?"--ratio:"+this.#U:c,a=o`<img src=${e} alt="" draggable="false" style=${r} @load=${this.#H} @error=${()=>this.#u()} />`;if(this.viewable&&!t)return o`<button type="button" class="picture" style=${i} aria-label=${n("View image")} title=${n("View image")}
          @click=${()=>this.renderRoot.querySelector("effwerk-thumbs")?.open(0)}>${a}</button>
        <effwerk-thumbs .images=${[{url:s}]} @effwerk-open=${d=>d.stopPropagation()}></effwerk-thumbs>`;const l=n("Undo deletion");l!==this.#R&&(this.renderRoot?.activeElement?.matches(".undo-remove, .undo-remove-icon")&&(this.#c=!0,this.updateComplete.then(()=>{this.matches(":focus-within")?this.isUpdatePending||(this.#c=!1):this.#y()})),this.#R=l,this.#l=0,this.#f=!1);const h=()=>this.#S("effwerk-restore"),f=!t||this.readonly?c:o`<div class="undo-layer">
          ${this.#f?o`<effwerk-icon-button class="undo-remove-icon" icon="undo" icon-size="20" label=${l} ?disabled=${this.isDisabled} @click=${h}></effwerk-icon-button>`:o`<button type="button" class="undo-remove" ?disabled=${this.isDisabled} @click=${h}><effwerk-icon name="undo" .size=${20}></effwerk-icon><span>${l}</span></button>`}
        </div>`;return o`<div class=${t?"picture removed":"picture"} style=${i}>${a}${f}</div>`}render(){const e=this.#q,t=this.value===null&&!!this.src,s=this.value instanceof File,i=!!e&&!t,r=this.error||this.#t||this.shownError,a="box"+(this.#n?" drop":"")+(r?" is-error":""),l=[t&&this.readonly?"note":"",r?"error":""].filter(Boolean).join(" ");return o`
      ${this.label?o`<effwerk-legend>${this.required&&!this.readonly?o`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}</effwerk-legend>`:c}
      <div
        class=${a}
        role="group"
        aria-label=${this.label||c}
        aria-invalid=${r?"true":"false"}
        aria-describedby=${l||c}
        ?inert=${this.isDisabled}
        @dragover=${this.#B}
        @dragleave=${this.#O}
        @drop=${this.#G}
        @paste=${this.#j}
      >
        <div class="row">${this.#I(e,t)}${this.#W(i,s,t)}</div>
        ${t&&this.readonly?o`<div class="note" id="note">${n("Deleted on submit")}</div>`:c}
        ${this.#e?o`<div class="note" aria-live="polite">${n("Compressing image…")}</div>`:c}
        ${r?v(this.#E,o`<p class="form-error" id="error" role="alert">${E} ${r}</p>`):c}
      </div>
      <input class="pick-input" type="file" accept=${U(this.#m)} @change=${this.#D} />
      ${this.camera?o`<input class="camera-input" type="file" capture="environment" accept="image/*" @change=${this.#D} />`:c}
    `}}customElements.get("effwerk-image-field")||customElements.define("effwerk-image-field",j);export{j as EffwerkImageField};
