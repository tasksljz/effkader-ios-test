/*! © 2026 effwerk · build 2b292e477a21e458 */
import{LitElement as c,html as n,css as h,nothing as r}from"../lit.js";import{tokens as u}from"./theme.js";import{ScannerController as d}from"./utils/scannerObserver.js";import{layers as o,watchLayers as f}from"./utils/modal.js";import{T as p,subscribe as m,unsubscribe as b}from"./utils/i18n.js";import{DEFAULT_ERROR as k,DEFAULT_OK as w,feedback as g,prime as y}from"./utils/scanSound.js";import{ScanCamera as S,cameraAvailable as v,currentScanField as E,scanFields as a,viewfinderStyles as $}from"./effwerk-scan-input.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-popover.js";import"./effwerk-round-button.js";const x=new EventTarget;class C extends c{static properties={label:{type:String},formats:{type:String},continuous:{type:Boolean,reflect:!0},continuousToggle:{type:Boolean,attribute:"continuous-toggle",reflect:!0},cameraHeight:{type:Number,attribute:"camera-height"},size:{type:Number},tone:{type:String},disabled:{type:Boolean,reflect:!0},sound:{type:Boolean,reflect:!0},soundOk:{type:String,attribute:"sound-ok"},soundError:{type:String,attribute:"sound-error"},soundOkScanner:{type:Boolean,attribute:"sound-ok-scanner"}};static styles=[u,h`
      :host {
        display: inline-flex;
        vertical-align: middle;
      }
      effwerk-popover {
        display: inline-flex;
        /* 取景框至少 280（再窄就认不清一维码了），比视口窄时跟着视口 */
        --effwerk-popover-min-width: min(280px, calc(100vw - 16px));
      }
      .viewfinder {
        width: min(320px, calc(100vw - 16px));
      }
      /* 没有摄像头可用：同一个图标画成标记、不是按钮（同扫码字段的 .scan-mark），只靠扫码枪 */
      .mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--effwerk-text);
      }
      :host([disabled]) .mark {
        opacity: 0.55;
      }
    `,$];#t=null;#s=null;#r=new ResizeObserver(()=>this.#i());#e=new S(this,{name:"effwerk-scan-button",formats:()=>String(this.formats??"").split(",").map(e=>e.trim()).filter(Boolean),continuous:()=>this.continuous,toggle:()=>this.continuousToggle,onScan:(e,t)=>this.#l(e,"camera",t)});#o=null;constructor(){super(),this.label="",this.formats="",this.continuous=!1,this.continuousToggle=!1,this.cameraHeight=200,this.size=38,this.tone="quiet",this.disabled=!1,this.sound=!1,this.soundOk=w,this.soundError=k,this.soundOkScanner=!1}feedback(e){g(e,{sound:this.sound,ok:this.soundOk,error:this.soundError,okScanner:this.soundOkScanner,source:this.#o})}connectedCallback(){super.connectedCallback(),m(this),this.#s=f(this.#i),a.addEventListener("change",this.#i),this.#r.observe(this),this.hasUpdated&&this.#i()}disconnectedCallback(){super.disconnectedCallback(),b(this),this.#s?.(),this.#s=null,a.removeEventListener("change",this.#i),this.#r.disconnect(),this.#n()}willUpdate(e){super.willUpdate?.(e),this.disabled&&(this.#e.open=!1)}updated(e){super.updated?.(e),e.has("sound")&&this.sound&&y(),e.has("disabled")&&this.#i()}firstUpdated(){this.#i()}#a(e){const t=o();for(let i=t.length-1;i>=0;i--)if(Number.isFinite(Number(t[i].rank()))&&t[i].contains(e))return t[i];return null}#c(){if(!this.isConnected||this.disabled||this.checkVisibility&&!this.checkVisibility())return!1;const t=o().filter(l=>Number.isFinite(Number(l.rank()))).at(-1)??null,i=this.#a(this);if(i!==t)return!1;const s=E();return s?.isConnected&&this.#a(s)===i?!!s.typeable&&!s.matches(":focus-within"):!0}#i=e=>{const t=this.#c();t&&this.#t&&e?.type==="change"&&this.#n(),t&&!this.#t?this.#t=new d(this,{dispatchTarget:x,onScan:i=>this.#l(i,"scanner")}):t||this.#n()};#n(){this.#t&&(this.removeController(this.#t),this.#t.disconnect(),this.#t=null)}#l(e,t,i){if(this.disabled)return;this.#o=t;const s={value:e,source:t};i&&(s.format=i),this.dispatchEvent(new CustomEvent("effwerk-scan",{detail:s,bubbles:!0,composed:!0}))}#h(){this.disabled||(this.#e.open=!this.#e.open)}render(){const e=this.label||p("Scan"),t=Number(this.size)||38;return v()?n`<effwerk-popover
      placement="bottom-end"
      ?open=${this.#e.open}
      ?disabled=${this.disabled}
      @effwerk-close=${i=>{i.stopPropagation(),this.#e.open=!1}}
      @effwerk-open=${i=>i.stopPropagation()}
    >
      <effwerk-icon-button
        slot="anchor"
        icon="barcode_reader"
        tone=${this.tone||r}
        size=${t}
        label=${e}
        ?pressed=${this.#e.open}
        ?disabled=${this.disabled}
        @click=${i=>{i.stopPropagation(),this.#h()}}
      ></effwerk-icon-button>
      ${this.#e.open?this.#e.render(this.cameraHeight):r}
    </effwerk-popover>`:n`<span class="mark" title=${e} style="width: ${t}px; height: ${t}px"
        ><effwerk-icon name="barcode_reader" aria-hidden="true"></effwerk-icon
      ></span>`}}customElements.get("effwerk-scan-button")||customElements.define("effwerk-scan-button",C);export{C as EffwerkScanButton};
