/*! © 2026 effwerk · build 97ca2a2a2f97f7c6 */
import{LitElement as S,html as h,css as w,nothing as d}from"../lit.js";import{tokens as T,fieldLabel as _,fieldHint as z,fieldHelp as A,registerArialCjk as D,fieldRequired as F,fieldError as M}from"./theme.js";import{DASH as O}from"./utils/format.js";import{FormControl as R}from"./utils/formControl.js";import{ScannerController as L}from"./utils/scannerObserver.js";import{T as l,subscribe as I,unsubscribe as N}from"./utils/i18n.js";import{DEFAULT_ERROR as B,DEFAULT_OK as U,feedback as q,prime as P}from"./utils/scanSound.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-popover.js";import"./effwerk-round-button.js";const j=300,V=1500,v="effwerk-scan-continuous";function H(){try{const c=localStorage.getItem(v);return c==="1"?!0:c==="0"?!1:null}catch{return null}}function K(c){try{localStorage.setItem(v,c?"1":"0")}catch{}}const W=450,X=300,G=1280;function x(){return globalThis.isSecureContext===!0&&typeof globalThis.navigator?.mediaDevices?.getUserMedia=="function"}const k=Object.freeze({QRCode:"qr_code",DataMatrix:"data_matrix",PDF417:"pdf417",Aztec:"aztec",AztecCode:"aztec",Code128:"code_128",Code39:"code_39",Code93:"code_93",Codabar:"codabar",ITF:"itf",EAN13:"ean_13",EAN8:"ean_8",UPCA:"upc_a",UPCE:"upc_e"}),y=Object.freeze({qr_code:"QRCode",data_matrix:"DataMatrix",pdf417:"PDF417",aztec:"Aztec",code_128:"Code128",code_39:"Code39",code_93:"Code93",codabar:"Codabar",itf:"ITF",ean_13:"EAN13",ean_8:"EAN8",upc_a:"UPCA",upc_e:"UPCE"}),Q=Object.freeze({Linear:["code_128","code_39","code_93","codabar","itf","ean_13","ean_8","upc_a","upc_e"],Matrix:["qr_code","data_matrix","pdf417","aztec"]});let $=!1;async function Y(c){const e=globalThis.BarcodeDetector;if($||typeof e!="function"||typeof e.getSupportedFormats!="function")return null;let t;try{t=await e.getSupportedFormats()}catch{return null}if(!Array.isArray(t)||!t.length)return null;let i;if(!c.length)i=t.filter(o=>o in y);else{const o=new Set;for(const n of c){const s=Q[n]??(k[n]?[k[n]]:null);if(!s||!s.every(a=>t.includes(a)))return null;s.forEach(a=>o.add(a))}i=[...o]}if(!i.length)return null;let r;try{r=new e({formats:i})}catch{return null}return{kind:"native",async read(o){return(await r.detect(o)).filter(s=>s.rawValue).map(s=>{const[a,f,p,g]=s.cornerPoints??[];return{text:s.rawValue,format:y[s.format]??s.format,position:a&&g?{topLeft:a,topRight:f,bottomRight:p,bottomLeft:g}:null}})}}}let b;function Z(){return b??=import("./utils/barcode.js").then(async c=>(await c.ready(),c)),b.catch(()=>b=void 0),b}const J=Object.freeze({Linear:"Linear-Codes",Matrix:"Matrix-Codes"});async function C(c){const e=await Z(),t=c.map(i=>J[i]??i);return{kind:"zxing",async read(i,r){return(await e.readBarcodes(r.getImageData(0,0,i.width,i.height),{formats:t,tryHarder:!0,maxNumberOfSymbols:1})).filter(n=>n.isValid&&n.text).map(n=>({text:n.text,format:n.format,position:n.position}))}}}async function ee(c){return await Y(c)??C(c)}let u=null;const m=new EventTarget;function me(){return u}function E(c){u!==c&&(u=c,m.dispatchEvent(new Event("change")))}const te=new EventTarget,ie=w`
  .viewfinder {
    display: block;
    box-sizing: border-box;
    max-width: calc(100vw - 16px);
    position: relative;
    overflow: hidden;
    border-radius: var(--effwerk-radius, 3px);
    background: #000000;
    color: #ffffff;
    font-family: var(--effwerk-font, sans-serif);
    -webkit-user-select: none;
    user-select: none;
  }
  .viewfinder video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  /* 四个角：标出识别范围，扫到时一起变绿 */
  .corner {
    position: absolute;
    width: 22px;
    height: 22px;
    border: 0 solid rgba(255, 255, 255, 0.9);
    transition: border-color calc(0.15s * var(--effwerk-motion, 1));
    pointer-events: none;
  }
  .corner.tl {
    top: 10px;
    left: 10px;
    border-top-width: 3px;
    border-left-width: 3px;
    border-top-left-radius: 6px;
  }
  .corner.tr {
    top: 10px;
    right: 10px;
    border-top-width: 3px;
    border-right-width: 3px;
    border-top-right-radius: 6px;
  }
  .corner.bl {
    bottom: 10px;
    left: 10px;
    border-bottom-width: 3px;
    border-left-width: 3px;
    border-bottom-left-radius: 6px;
  }
  .corner.br {
    bottom: 10px;
    right: 10px;
    border-bottom-width: 3px;
    border-right-width: 3px;
    border-bottom-right-radius: 6px;
  }
  /* 认出的条码：svg 铺满取景框，viewBox 用截下那一块的像素坐标（它和取景框看得见的部分一一对应），线宽不随缩放变 */
  .outline {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .outline polygon {
    fill: none;
    stroke: var(--effwerk-red);
    stroke-width: 3px;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .viewfinder.hit .corner {
    border-color: var(--effwerk-green);
  }
  @media (prefers-reduced-motion: reduce) {
    .viewfinder .corner {
      transition: none;
    }
  }
  /* 提示压在画面上：给一层投影，亮的背景前也看得清 */
  .viewfinder .vf-hint {
    position: absolute;
    left: 40px;
    right: 40px;
    bottom: 16px;
    text-align: center;
    font-size: 13px;
    line-height: 18px;
    color: rgba(255, 255, 255, 0.85);
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
    pointer-events: none;
  }
  .message {
    position: absolute;
    inset: 0;
    padding: 20px 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    text-align: center;
    font-size: 14px;
    line-height: 20px;
  }
  .message button {
    all: unset;
    cursor: pointer;
    padding: 6px 16px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.16);
    font-size: 13px;
  }
  .message button:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 2px;
  }
  /* 左上角的「连续扫描」开关：压在画面上，同右上角那几颗的半透明黑 + 白字；
     里面一个小开关，开着时绿色（同 effwerk-switch 开着的颜色）。在错误说明之上，出错时也能改 */
  .viewfinder .vf-mode {
    all: unset;
    position: absolute;
    top: 16px;
    left: 16px;
    z-index: 1;
    box-sizing: border-box;
    height: 32px;
    padding: 0 12px 0 8px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-radius: 16px;
    background: var(--effwerk-fill-overlay);
    color: #ffffff;
    font-size: 13px;
    line-height: 18px;
    white-space: nowrap;
    cursor: pointer;
  }
  @media (hover: hover) and (pointer: fine) {
    .viewfinder .vf-mode:hover {
      background: var(--effwerk-fill-overlay-strong);
    }
  }
  .viewfinder .vf-mode:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 2px;
  }
  .vf-track {
    position: relative;
    width: 26px;
    height: 16px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.35);
    transition: background calc(0.15s * var(--effwerk-motion, 1));
  }
  .vf-track::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #ffffff;
    transition: transform calc(0.15s * var(--effwerk-motion, 1));
  }
  .vf-mode[aria-checked='true'] .vf-track {
    background: var(--effwerk-green);
  }
  .vf-mode[aria-checked='true'] .vf-track::after {
    transform: translateX(10px);
  }
  @media (prefers-reduced-motion: reduce) {
    .vf-track,
    .vf-track::after {
      transition: none;
    }
  }
  /* 右上角一排：✕、手电筒、切换摄像头，从右往左排 */
  .viewfinder .vf-tools {
    position: absolute;
    top: 16px;
    right: 16px;
    display: flex;
    flex-direction: row-reverse;
    gap: 10px;
  }
`;class re{#o;#e;#l=!1;#s="idle";#r="";#t=null;#p=0;#c=null;#d=!1;#n=null;#b="";#a=0;#h=null;#m=new Map;#g=H();#f=0;#u=0;#w=0;#x=!1;#k=!1;constructor(e,t){this.#o=e,this.#e=t,e.addController(this)}#i(e){e(),this.#o.requestUpdate()}get open(){return this.#l}get continuous(){return this.#e.toggle?.()&&this.#g!==null?this.#g:!!this.#e.continuous()}#T(e){K(e),this.#i(()=>this.#g=e)}set open(e){const t=!!e;clearTimeout(this.#f),t!==this.#l&&this.#i(()=>this.#l=t)}hostConnected(){document.addEventListener("visibilitychange",this.#E)}hostDisconnected(){document.removeEventListener("visibilitychange",this.#E),clearTimeout(this.#f),clearTimeout(this.#u),this.#l=!1,this.#y()}hostUpdated(){this.#y()}#E=()=>this.#y();#y(){const e=this.#l&&this.#o.isConnected&&!document.hidden;e!==this.#k&&(this.#k=e,e?(this.#m.clear(),this.#$()):this.#S())}async#$(){const e=++this.#a;if(this.#C(),this.#i(()=>{this.#s="starting",this.#r=""}),!globalThis.isSecureContext)return this.#v(l("The camera can only be used when this system is opened over https."));if(typeof navigator.mediaDevices?.getUserMedia!="function")return this.#v(l("No camera is available."));let t;try{const n=this.#b?{deviceId:{exact:this.#b}}:{facingMode:{ideal:"environment"}},[s,a]=await Promise.all([navigator.mediaDevices.getUserMedia({audio:!1,video:{...n,width:{ideal:1920},height:{ideal:1080}}}),ee(this.#e.formats()).catch(f=>({error:f}))]);if(e!==this.#a){s.getTracks().forEach(f=>f.stop());return}if(this.#n=s,a.error)return console.error(`[${this.#e.name}] 识别器加载失败`,a.error),this.#v(l("The barcode recognizer could not be loaded."),!0);t=a}catch(n){if(e!==this.#a)return;const s=n?.name,a=s==="NotAllowedError"||s==="SecurityError"?l("Camera access was not granted. Allow this system to use the camera in the browser settings."):s==="NotReadableError"?l("The camera is in use by another application."):l("No camera is available.");return this.#v(a,!0)}const i=this.#n.getVideoTracks()[0],r=i?.getCapabilities?.()??{};this.#i(()=>this.#t=r.torch?!1:null),r.focusMode?.includes("continuous")&&i.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{}),navigator.mediaDevices.enumerateDevices().then(n=>e===this.#a&&this.#i(()=>this.#p=n.filter(s=>s.kind==="videoinput").length)).catch(()=>{}),this.#i(()=>this.#s="live"),await this.#o.updateComplete;const o=this.#o.renderRoot.querySelector(".viewfinder video");!o||e!==this.#a||(o.srcObject=this.#n,await o.play().catch(()=>{}),this.#_(e,o,t))}async#_(e,t,i){this.#h??=document.createElement("canvas");const r=this.#h.getContext("2d",{willReadFrequently:!0});for(;e===this.#a;){if(await new Promise(a=>t.requestVideoFrameCallback?t.requestVideoFrameCallback(()=>a()):requestAnimationFrame(()=>a())),e!==this.#a)return;if(!t.videoWidth)continue;const o=this.#z(t);if(!o)continue;this.#h.width=o.w,this.#h.height=o.h,r.drawImage(t,o.x,o.y,o.sw,o.sh,0,0,o.w,o.h);let n;try{n=await i.read(this.#h,r)}catch(a){if(console.error(`[${this.#e.name}] 识别出错`,a),i.kind==="native"){$=!0;try{i=await C(this.#e.formats())}catch(f){console.error(`[${this.#e.name}] 识别器加载失败`,f),e===this.#a&&this.#v(l("The barcode recognizer could not be loaded."),!0);return}}continue}if(e!==this.#a)return;const s=n[0];s&&(this.#A(s.text,s.format),this.#D(o,s.position))}}#z(e){const t=e.videoWidth,i=e.videoHeight,r=e.getBoundingClientRect();if(r.width<1||r.height<1)return null;const o=Math.max(r.width/t,r.height/i),n=Math.min(t,r.width/o),s=Math.min(i,r.height/o),a=Math.min(1,G/Math.max(n,s));return{x:(t-n)/2,y:(i-s)/2,sw:n,sh:s,w:Math.round(n*a),h:Math.round(s*a)}}#A(e,t){const i=this.continuous;{const r=performance.now(),o=this.#m.get(e);if(this.#m.set(e,r),o!==void 0&&r-o<V)return}navigator.vibrate?.(60),this.#i(()=>this.#d=!0),clearTimeout(this.#u),this.#u=setTimeout(()=>this.#i(()=>this.#d=!1),W),i||(this.#S(),clearTimeout(this.#f),this.#f=setTimeout(()=>this.#l&&this.#i(()=>this.#l=!1),j)),this.#e.onScan(e,t)}#D(e,t){const i=t&&[t.topLeft,t.topRight,t.bottomRight,t.bottomLeft];i?.every(r=>Number.isFinite(r?.x)&&Number.isFinite(r?.y))&&(this.#i(()=>this.#c={w:e.w,h:e.h,points:i.map(r=>`${r.x},${r.y}`).join(" ")}),clearTimeout(this.#w),this.#w=setTimeout(()=>this.#i(()=>this.#c=null),X))}#v(e,t=!1){this.#C(),this.#i(()=>{this.#r=e,this.#x=t,this.#s="error"})}async#F(){const e=this.#n?.getVideoTracks()[0];if(!e||this.#t===null)return;const t=!this.#t;try{await e.applyConstraints({advanced:[{torch:t}]}),this.#i(()=>this.#t=t)}catch{this.#i(()=>this.#t=null)}}async#M(){const e=(await navigator.mediaDevices.enumerateDevices()).filter(r=>r.kind==="videoinput");if(e.length<2)return;const t=this.#n?.getVideoTracks()[0]?.getSettings().deviceId,i=e.findIndex(r=>r.deviceId===t);this.#b=e[(i+1)%e.length].deviceId,this.#$()}#C(){this.#n?.getTracks().forEach(e=>e.stop()),this.#n=null,this.#t=null}#S(){this.#a++,clearTimeout(this.#w),this.#C(),this.#i(()=>{this.#c=null,(this.#s==="live"||this.#s==="starting")&&(this.#s="idle")})}render(e){const t=this.#s,i=t==="starting"?l("Opening the camera…"):t==="live"?l("Aim the camera at the barcode"):"";return h`<div class="viewfinder ${this.#d?"hit":""}" role="group" aria-label=${l("Scan")} style="height: ${Math.max(120,Number(e)||200)}px">
      ${t==="error"?h`<div class="message" role="alert">
            <span>${this.#r}</span>
            ${this.#x?h`<button type="button" @click=${()=>this.#$()}>${l("Retry")}</button>`:d}
          </div>`:h`<video playsinline muted aria-hidden="true"></video>
            ${this.#c?h`<svg class="outline" viewBox="0 0 ${this.#c.w} ${this.#c.h}" preserveAspectRatio="none" aria-hidden="true">
                  <polygon points=${this.#c.points}></polygon>
                </svg>`:d}
            <span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>
            <div class="vf-hint" role="status">${i}</div>`}
      ${this.#e.toggle?.()?h`<button
            type="button"
            class="vf-mode"
            role="switch"
            aria-checked=${this.continuous?"true":"false"}
            title=${l("Keep the viewfinder open after each scan")}
            @click=${()=>this.#T(!this.continuous)}
          >
            <span class="vf-track" aria-hidden="true"></span>${l("Continuous scanning")}
          </button>`:d}
      <div class="vf-tools">
        <effwerk-round-button icon="close" color="dark" size="32" label=${l("Close")} @click=${()=>this.open=!1}></effwerk-round-button>
        ${this.#t!==null?h`<effwerk-round-button
              icon=${this.#t?"flashlight_off":"flashlight_on"}
              color="dark"
              size="32"
              label=${this.#t?l("Turn off the flashlight"):l("Turn on the flashlight")}
              @click=${()=>this.#F()}
            ></effwerk-round-button>`:d}
        ${this.#p>1&&t==="live"?h`<effwerk-round-button icon="cameraswitch" color="dark" size="32" label=${l("Switch camera")} @click=${()=>this.#M()}></effwerk-round-button>`:d}
      </div>
    </div>`}}class oe extends R(S){static properties={label:{type:String},required:{type:Boolean,reflect:!0},hint:{type:String},help:{type:String},value:{type:String},armed:{type:Boolean,reflect:!0},typeable:{type:Boolean,reflect:!0},formats:{type:String},continuous:{type:Boolean,reflect:!0},continuousToggle:{type:Boolean,attribute:"continuous-toggle",reflect:!0},cameraHeight:{type:Number,attribute:"camera-height"},placeholder:{type:String},ariaLabel:{type:String,attribute:"aria-label"},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},sound:{type:Boolean,reflect:!0},soundOk:{type:String,attribute:"sound-ok"},soundError:{type:String,attribute:"sound-error"},soundOkScanner:{type:Boolean,attribute:"sound-ok-scanner"},error:{type:String}};static styles=[T,w`
      :host {
        display: block;
        font-family: var(--effwerk-font);
      }
      label {
        ${_}
      }
      .required {
        ${F}
      }
      .hint {
        ${z}
      }
      .help-text {
        ${A}
      }
      .error {
        ${M}
      }
      effwerk-popover {
        display: block;
        /* 和框一样宽，太窄时至少 280（取景框再窄就认不清一维码了），比视口窄时跟着视口 */
        --effwerk-popover-min-width: min(max(100%, 280px), calc(100vw - 16px));
      }
      /* 框同 effwerk-input：10 + 20 + 10 + 描边 2 = 42 */
      .control {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        padding: 10px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        color: var(--effwerk-text);
        cursor: pointer;
      }
      /* 当前字段、取景框开着：描深（同输入框拿到焦点） */
      :host([armed]) .control,
      :host([data-open]) .control {
        border-color: var(--effwerk-border-focus);
      }
      .control.is-error,
      :host([armed]) .control.is-error {
        border-color: var(--effwerk-red);
      }
      .field {
        box-sizing: border-box;
        display: block;
        flex: 1;
        width: 100%;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        /* 不能打字：不画光标（组件库修订 248 的口径），点了也不拿焦点 */
        caret-color: transparent;
        cursor: inherit;
        font-family: inherit;
        font-size: 14px;
        line-height: 20px;
        text-overflow: ellipsis;
        outline: none;
      }
      /* 可以打字：照常画光标、文字光标；描深色边跟着焦点走（不跟 armed：焦点挪走了 armed 还留着） */
      :host([typeable]:not([readonly]):not([disabled])) .field {
        caret-color: auto;
        cursor: text;
      }
      :host([typeable]:not([readonly]):not([disabled])) .control {
        cursor: text;
      }
      :host([typeable][armed]:not([data-open])) .control:not(:focus-within) {
        border-color: var(--effwerk-border);
      }
      :host([typeable]) .control:focus-within {
        border-color: var(--effwerk-border-focus);
      }
      .field::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      /* 空着、显示占位文字时字体栈换成 --effwerk-font-centered：占位文字是界面文字，
         中文 / 日文 / 韩文界面下 Windows 上汉字坐在 Arial 的基线上偏上约 1.3px（theme.js registerArialCjk 的说明），
         换成 Arial 的别名后居中；有了值就换回 --effwerk-font（条码、编号这些西文、数字在 Arial 上本来就居中）。
         写在 ::placeholder 上不起作用（Chrome 的占位文字按 input 自己的字体排基线，实测不动），所以按 :placeholder-shown 换整个 input 的字体 */
      .field:placeholder-shown {
        font-family: var(--effwerk-font-centered);
      }
      /* 框里右侧的按钮：按行高占位（同 effwerk-input 的 trailing），24 的按钮上下各溢出一点到内边距里，框照样 42 */
      .tools {
        flex: none;
        display: flex;
        align-items: center;
        gap: 6px;
        height: 20px;
      }
      /* 只能扫、又没有摄像头可用时（http 打开、浏览器不支持）：同一个扫码图标画成标记、不是按钮，
         告诉人这一格要扫。画在框的**左边**、和占位文字同色（用户定）：
         框右边是能点的按钮（清除、扫码）的位置，标记画在那里看着像按钮、点了又没反应；左边的图标一般是装饰（同搜索框前的放大镜）。
         按行高占位（同右边的按钮），离文字 6（框的 gap） */
      .scan-mark {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 20px;
        color: var(--effwerk-text-placeholder);
      }
      :host([readonly]) .control {
        border-color: transparent;
        background: var(--effwerk-fill-input);
        cursor: default;
      }
      :host([disabled]) .control,
      :host(:disabled) .control {
        background: var(--effwerk-fill-input);
        opacity: 0.55;
        cursor: default;
      }
      /* 在 effwerk-fieldset 的 columns 排版里：标签、框、说明和错误各占一行（同 effwerk-input） */
      label {
        grid-row: 1;
        align-self: end;
      }
      effwerk-popover {
        grid-row: 2;
      }
      .below {
        grid-row: 3;
      }
      /* 连续扫的取景框在框下面、占着位置：离框 10（同框和说明之间的那一档），宽同框 */
      .below .viewfinder {
        margin-top: 10px;
        max-width: 100%;
      }
    `,ie];#o=null;#e=new re(this,{name:"effwerk-scan-input",formats:()=>this.#k,continuous:()=>this.continuous,toggle:()=>this.continuousToggle&&!this.continuous,onScan:(e,t)=>this.#n(e,"camera",t)});#l=null;constructor(){super(),this.label="",this.required=!1,this.hint="",this.help="",this.value="",this.armed=!1,this.typeable=!1,this.formats="",this.continuous=!1,this.continuousToggle=!1,this.cameraHeight=200,this.placeholder="",this.ariaLabel="",this.readonly=!1,this.disabled=!1,this.sound=!1,this.soundOk=U,this.soundError=B,this.soundOkScanner=!1,this.error=""}feedback(e){q(e,{sound:this.sound,ok:this.soundOk,error:this.soundError,okScanner:this.soundOkScanner,source:this.#l})}connectedCallback(){super.connectedCallback(),D(),I(this),this.hasUpdated&&this.#p()}disconnectedCallback(){super.disconnectedCallback(),N(this),this.#c()}focus(){this.#t||(this.armed=!0,this.typeable?this.#s():this.scrollIntoView?.({block:"nearest"}))}#s(){this.updateComplete.then(()=>{const e=this.renderRoot.querySelector("input.field");e&&this.renderRoot.activeElement!==e&&e.focus()})}get#r(){return this.typeable&&!this.#t}get#t(){return this.isDisabled||this.readonly}willUpdate(e){super.willUpdate?.(e),this.#t&&(this.#e.open=!1,this.armed=!1)}updated(e){super.updated?.(e),e.has("sound")&&this.sound&&P(),this.toggleAttribute("data-open",this.#e.open),this.#p(),this.#r&&this.armed&&(e.has("armed")||e.has("typeable"))&&this.#s()}#p(){this.armed&&!this.#t&&this.isConnected?(u&&u!==this&&(u.armed=!1),E(this),this.typeable?this.#d():this.#o||(this.#o=new L(this,{dispatchTarget:te,onScan:t=>this.#n(t,"scanner")}))):this.#c()}#c(){u===this&&E(null),this.#d()}#d(){this.#o&&(this.removeController(this.#o),this.#o.disconnect(),this.#o=null)}#n(e,t,i){if(this.#t)return;this.#l=t,this.value=e,this.error="";const r={value:e,source:t};i&&(r.format=i),this.dispatchEvent(new CustomEvent("effwerk-change",{detail:r,bubbles:!0,composed:!0}))}#b(e){this.#r&&e.composedPath()[0]?.localName==="input"||e.preventDefault()}#a(e){e.stopPropagation(),!this.#t&&(this.armed=!0,this.#r&&this.#s())}#h(){this.#t||(this.armed=!0,this.#e.open=!this.#e.open)}#m(){this.#t||(this.armed=!0,this.#n("","clear"),this.#r&&this.#s())}#g(e){!this.#r||e.isComposing||(e.key==="Enter"?(e.preventDefault(),this.#u(e.target,!0)):e.key==="Escape"&&e.target.value!==(this.value??"")&&(e.preventDefault(),e.stopPropagation(),e.target.value=this.value??""))}#f(e){this.#r&&this.#u(e.target,!1)}#u(e,t){const i=e.value.trim();if(!t&&i===(this.value??"")){e.value=i;return}e.value=i,this.#n(i,"keyboard")}#w(){this.#r&&(this.armed=!0,m.dispatchEvent(new Event("change")))}#x(){this.#r&&this.armed&&m.dispatchEvent(new Event("change"))}get#k(){return String(this.formats??"").split(",").map(e=>e.trim()).filter(Boolean)}#i(){return[this.help?"help-text":"",this.shownError?"error":""].filter(Boolean).join(" ")}render(){const e=this.label?h`<label for="control">
          ${this.required&&!this.readonly?h`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?h`<span class="hint">${this.hint}</span>`:""}
        </label>`:"",t=this.shownError?h`<p class="error" id="error" role="alert">${O} ${this.shownError}</p>`:"",i=this.help?h`<p class="help-text" id="help-text">${this.help}</p>`:"",r=this.continuous&&this.#e.open,o=i||t||r?h`<div class="below">${r?this.#e.render(this.cameraHeight):d}${i}${t}</div>`:"",n=!this.#t,s=this.placeholder||(this.armed&&n?this.typeable?l("Scan or enter a barcode"):l("Scan a barcode"):""),a=this.readonly?d:h`<span class="tools">
          ${this.value?h`<effwerk-icon-button
                class="clear"
                icon="close"
                tone="plain"
                size="24"
                label=${l("Clear")}
                ?disabled=${this.isDisabled}
                @click=${this.#m}
              ></effwerk-icon-button>`:d}
          ${x()?h`<effwerk-icon-button
                class="camera-button"
                icon="barcode_reader"
                tone="plain"
                size="24"
                label=${l("Scan with camera")}
                ?pressed=${this.#e.open}
                ?disabled=${this.isDisabled}
                @click=${this.#h}
              ></effwerk-icon-button>`:d}
        </span>`,f=this.readonly||this.typeable||x()?d:h`<span class="scan-mark" title=${l("Scan a barcode")}><effwerk-icon name="barcode_reader" aria-hidden="true"></effwerk-icon></span>`;return h`${e}
      <effwerk-popover
        placement="bottom-start"
        ?open=${this.#e.open&&!this.continuous}
        ?disabled=${this.#t}
        @effwerk-close=${p=>{p.stopPropagation(),this.#e.open=!1}}
        @effwerk-open=${p=>p.stopPropagation()}
      >
        <div
          slot="anchor"
          class="control ${this.shownError?"is-error":""}"
          @mousedown=${this.#b}
          @click=${this.#a}
        >
          ${f}
          <input
            id="control"
            class="field"
            type="text"
            ?readonly=${!this.#r}
            inputmode=${this.#r?d:"none"}
            tabindex=${this.#r?"0":"-1"}
            @keydown=${this.#g}
            @change=${this.#f}
            @focus=${this.#w}
            @blur=${this.#x}
            autocomplete="off"
            .value=${this.value??""}
            placeholder=${s||d}
            ?disabled=${this.isDisabled}
            aria-required=${this.required&&!this.readonly?"true":d}
            aria-label=${this.label||!this.ariaLabel?d:this.ariaLabel}
            aria-invalid=${this.shownError?"true":"false"}
            aria-describedby=${this.#i()||d}
          />
          ${a}
        </div>
        ${this.#e.open&&!this.continuous?this.#e.render(this.cameraHeight):d}
      </effwerk-popover>
      ${o}`}}customElements.get("effwerk-scan-input")||customElements.define("effwerk-scan-input",oe);export{oe as EffwerkScanInput,re as ScanCamera,x as cameraAvailable,me as currentScanField,m as scanFields,ie as viewfinderStyles};
