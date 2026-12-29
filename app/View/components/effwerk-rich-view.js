/*! © 2026 effwerk · build d87327b947dd0495 */
import{LitElement as s,html as l,css as f}from"../lit.js";import{tokens as d,richMarks as c}from"./theme.js";import{stateChanged as p}from"./utils/state.js";import{T as i,subscribe as u,unsubscribe as w,locale as h,region as b}from"./utils/i18n.js";import{docToFragment as g,normalizeDoc as m}from"./utils/richText.js";import"./effwerk-icon.js";import"./effwerk-scroll.js";import"./effwerk-select.js";const n="effwerk-rich-view-width",k=["","1280","1024","768","390","320"],v=o=>{const e=(r,t)=>new Intl.NumberFormat(b()??h(),{maximumFractionDigits:t}).format(r);return o<1024?e(o,0)+" B":o<1024*1024?e(o/1024,1)+" KB":e(o/1024/1024,1)+" MB"};function x(){try{const o=localStorage.getItem(n)??"";return k.includes(o)?o:""}catch{return""}}class y extends s{static properties={value:{attribute:!1},imageUrl:{attribute:!1},fileUrl:{attribute:!1},emptyText:{type:String,attribute:"empty-text"},preview:{type:Boolean,reflect:!0},tokens:{attribute:!1},todo:{type:Boolean}};static styles=[d,f`
      :host {
        display: block;
        min-width: 0;
        font-family: var(--effwerk-font);
      }
      .doc {
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 22px;
        overflow-wrap: anywhere;
        -webkit-user-select: text;
        user-select: text;
      }
      .doc > * {
        margin: 0 0 10px;
      }
      .doc > :last-child {
        margin-bottom: 0;
      }
      h2 {
        font-size: 18px;
        line-height: 26px;
        font-weight: 600;
      }
      h3 {
        font-size: 16px;
        line-height: 24px;
        font-weight: 600;
      }
      code {
        font: 13px/20px ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
        background: var(--effwerk-fill);
        border: 1px solid var(--effwerk-border);
        border-radius: 3px;
        padding: 0 4px;
      }
      pre {
        padding: 10px;
        background: var(--effwerk-fill);
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        font: 13px/20px ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
      }
      pre code {
        background: none;
        border: 0;
        padding: 0;
      }
      blockquote {
        padding-left: 12px;
        border-left: 3px solid var(--effwerk-border-strong);
        color: var(--effwerk-text-muted);
      }
      ul,
      ol {
        padding-left: 22px;
      }
      a {
        color: var(--effwerk-green);
      }
      ${c}

      .rt-token {
        cursor: pointer;
        -webkit-user-select: text;
        user-select: text;
      }
      .rt-token:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 1px;
      }
      img {
        display: block;
        max-width: 100%;
        height: auto;
        border-radius: var(--effwerk-radius);
      }
      table {
        border-collapse: collapse;
        min-width: 100%;
      }
      th,
      td {
        border: 1px solid var(--effwerk-border);
        padding: 6px 10px;
        text-align: left;
        vertical-align: top;
        min-width: 60px;
      }
      th {
        background: var(--effwerk-fill);
        font-weight: 600;
      }
      /* 空格子也撑出一行高 */
      th:empty::after,
      td:empty::after {
        content: '\\200b';
      }
      [data-align='center'] {
        text-align: center;
      }
      [data-align='right'] {
        text-align: right;
      }
      [data-valign='middle'] {
        vertical-align: middle;
      }
      [data-valign='bottom'] {
        vertical-align: bottom;
      }
      [data-color='red'] { color: var(--effwerk-red); }
      [data-color='orange'] { color: var(--effwerk-orange); }
      [data-color='yellow'] { color: var(--effwerk-yellow); }
      [data-color='green'] { color: var(--effwerk-green); }
      [data-color='blue'] { color: var(--effwerk-blue); }
      [data-color='purple'] { color: var(--effwerk-purple); }
      [data-color='grey'] { color: var(--effwerk-grey); }
      [data-bg='red'] { background: color-mix(in srgb, var(--effwerk-red) 24%, transparent); }
      [data-bg='orange'] { background: color-mix(in srgb, var(--effwerk-orange) 24%, transparent); }
      [data-bg='yellow'] { background: color-mix(in srgb, var(--effwerk-yellow) 24%, transparent); }
      [data-bg='green'] { background: color-mix(in srgb, var(--effwerk-green) 24%, transparent); }
      [data-bg='blue'] { background: color-mix(in srgb, var(--effwerk-blue) 24%, transparent); }
      [data-bg='purple'] { background: color-mix(in srgb, var(--effwerk-purple) 24%, transparent); }
      [data-bg='grey'] { background: color-mix(in srgb, var(--effwerk-grey) 24%, transparent); }
      [data-bg] {
        border-radius: 2px;
        box-decoration-break: clone;
        -webkit-box-decoration-break: clone;
      }
      [data-size='sm'] {
        font-size: 0.857em;
      }
      [data-size='lg'] {
        font-size: 1.25em;
        line-height: 1.4;
      }
      [data-size='xl'] {
        font-size: 1.5em;
        line-height: 1.35;
      }
      .file {
        display: flex;
        align-items: center;
        gap: 10px;
        width: fit-content;
        max-width: 100%;
        box-sizing: border-box;
        padding: 8px 12px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        color: var(--effwerk-text);
        text-decoration: none;
      }
      @media (hover: hover) and (pointer: fine) {
        a.file:hover {
          background: var(--effwerk-fill-hover);
        }
      }
      .file effwerk-icon {
        flex: none;
      }
      .file .name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .file .size {
        flex: none;
        color: var(--effwerk-text-placeholder);
        font-size: 13px;
      }
      .empty {
        margin: 0;
        color: var(--effwerk-text-placeholder);
        font-size: 14px;
        line-height: 22px;
      }
      /* 预览：屏宽下拉 + 挑了宽度时的虚线框（框比面板宽就横着滚） */
      .preview {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
      .preview effwerk-select {
        align-self: flex-start;
        --effwerk-select-height: 34px;
      }
      .frame.sized {
        box-sizing: border-box;
        padding: 15px;
        border: 1px dashed var(--effwerk-border-strong);
        border-radius: var(--effwerk-radius);
      }
    `];#t="";get#e(){return this.#t}set#e(e){const r=this.#t;this.#t=e,p(this,"#width",r,e)}constructor(){super(),this.value=null,this.imageUrl=()=>"",this.fileUrl=()=>"",this.emptyText="",this.preview=!1}connectedCallback(){super.connectedCallback(),u(this),this.preview&&this.#o()}disconnectedCallback(){super.disconnectedCallback(),w(this)}willUpdate(e){e.has("preview")&&this.preview&&this.#o()}#r=!1;#o(){const e=x();e!==this.#e&&(this.#e=e,this.#r=!0)}updated(){this.#r&&(this.#r=!1,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:this.#e},bubbles:!0,composed:!0})))}get#a(){let e=this.value;if(typeof e=="string")try{e=e?JSON.parse(e):null}catch{e=null}return m(e,{tokens:(this.tokens??[]).map(r=>r.kind),todo:!!this.todo})}#l(e){const r=g(e,{imageUrl:t=>this.imageUrl?.(t)??"",fileUrl:t=>this.fileUrl?.(t)??"",fileSize:v,untitled:i("Untitled file"),prefix:Object.fromEntries((this.tokens??[]).map(t=>[t.kind,t.trigger]))});for(const t of r.querySelectorAll(".rt-token"))t.removeAttribute("contenteditable"),t.tabIndex=0,t.setAttribute("role","button");for(const t of r.querySelectorAll(".rt-table")){const a=document.createElement("effwerk-scroll");a.setAttribute("axis","x"),a.append(...t.childNodes),t.replaceWith(a)}for(const t of r.querySelectorAll(".rt-file")){t.className="file";const a=document.createElement("effwerk-icon");a.setAttribute("name","attach_file"),a.setAttribute("aria-hidden","true"),t.prepend(a),t.getAttribute("href")||t.removeAttribute("download")}for(const t of r.querySelectorAll("img"))t.getAttribute("src")||t.remove();return r}#i=e=>{const r=e.target.closest?.(".rt-token");r&&(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this.dispatchEvent(new CustomEvent("effwerk-token",{detail:{x:r.dataset.x,id:r.dataset.id},bubbles:!0,composed:!0}))))};#n=e=>{e.stopPropagation();const r=e.detail.value??"";if(r!==this.#e){this.#e=r;try{localStorage.setItem(n,r)}catch{}this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:r},bubbles:!0,composed:!0}))}};render(){const e=this.#a,r=e.blocks.length?l`<div class="doc" @click=${this.#i} @keydown=${this.#i}>${this.#l(e)}</div>`:this.emptyText?l`<p class="empty">${this.emptyText}</p>`:"";if(!this.preview)return r;const t=[{value:"",label:i("Auto")},{value:"1280",label:i("@{w} (desktop)",{w:1280})},{value:"1024",label:i("@{w} (small desktop)",{w:1024})},{value:"768",label:i("@{w} (tablet)",{w:768})},{value:"390",label:i("@{w} (phone)",{w:390})},{value:"320",label:i("@{w} (small phone)",{w:320})}];return l`
      <div class="preview">
        <effwerk-select aria-label=${i("Preview width")} .options=${t} .value=${this.#e} @effwerk-change=${this.#n}></effwerk-select>
        <effwerk-scroll axis="x">
          <div class="frame ${this.#e?"sized":""}" style=${this.#e?"width: "+this.#e+"px":""}>${r}</div>
        </effwerk-scroll>
      </div>
    `}}customElements.get("effwerk-rich-view")||customElements.define("effwerk-rich-view",y);export{y as EffwerkRichView};
