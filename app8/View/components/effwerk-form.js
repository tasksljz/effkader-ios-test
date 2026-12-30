/*! © 2026 effwerk · build 81c8706c99dc8604 */
import{LitElement as R,html as l,css as $}from"../lit.js";import{tokens as F}from"./theme.js";import{stateChanged as v}from"./utils/state.js";import{CONTROL_CHANGE as q,digestOf as A,isFormControl as k}from"./utils/formControl.js";import"./effwerk-button.js";import"./effwerk-icon-button.js";import{T as L,subscribe as U,unsubscribe as N}from"./utils/i18n.js";import{motionFactor as B,motionLevel as D,reducedMotion as z}from"./utils/motion.js";const O=["effwerk-input","effwerk-change","effwerk-add","effwerk-remove","effwerk-restore","effwerk-reorder","effwerk-note","effwerk-reupload","effwerk-orient"],P=["pointerdown","pointerup","keydown","input","drop","paste","cut"];let m=0,x=-1;const S=new Set;let T=!1;function V(f){if(f.isTrusted){for(const t of S)t.beforeUserAct();m+=1,x=f.type==="pointerdown"?m:-1}}function M(f){!f.isTrusted||x!==m||(m-=1,x=-1)}function I(){if(!T){T=!0;for(const f of P)window.addEventListener(f,V,!0);window.addEventListener("pointercancel",M,!0)}}class j extends R{static properties={submitLabel:{type:String,attribute:"submit-label"},submitting:{type:Boolean,reflect:!0},allowUnchanged:{type:Boolean,attribute:"allow-unchanged"},enterSubmit:{type:Boolean,attribute:"enter-submit"},submittingLabel:{type:String,attribute:"submitting-label"},floating:{type:Boolean,reflect:!0},guardUnsaved:{type:Boolean,attribute:"guard-unsaved"},result:{attribute:!1},check:{attribute:!1},pristineKey:{attribute:!1},extra:{attribute:!1}};static styles=[F,$`
      :host {
        display: contents;
      }
      /* 提交结果：摆在按钮上面，上 15 归外面的 gap、到按钮 10、14px（同「表单提交的四件套」） */
      .message {
        margin: 0 0 0 3px;
        font-size: 14px;
        /* 服务端那句可能挺长，折行时两行别贴在一起 */
        line-height: 20px;
      }
      .message.is-error {
        color: var(--effwerk-red);
      }
      .message.is-done {
        color: var(--effwerk-green);
      }
      /* ── floating：悬浮提交块──
         排在内容的最后、sticky 贴在可视区底边上方 15：内容长了停在底部、内容从下面滚过；滚到底时停在最后一块下面 */
      .bar {
        position: sticky;
        bottom: 15px;
        /* 压过表格卡片的卡片头（sticky、z-index 4）和它补画的上沿（5）：原来是 1，卡片头滚到块下面时反过来盖住「保存」
           （pm-system 反馈时查出来的）；低于字段的提示气泡（10） */
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 10px;
        /* 四周统一 10（用户要的：原来上下 10、左右 15，按钮离左边和离上下不一样）；停靠时左右照旧 0（.docked） */
        padding: 10px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface-raised);
        /* 浮起时描一圈细边框，和滚到后面的内容分得开；停靠时照旧去掉（.docked） */
        box-shadow: var(--effwerk-shadow-floating);
        /* 出现时只快速淡入，不位移（用户要的：原来从下面滑上来，再加上刚出现时停靠态的左右内边距过渡，看着像从右下角移上来） */
        animation: effwerk-form-bar-in calc(0.15s * var(--effwerk-motion, 1)) ease-out;
      }
      /* 收起：先淡出、淡完由脚本拿掉；forwards 停在全透明，等脚本拿掉之前不闪回来。
         淡出、一直显示这两种状态用属性（data-*）不用 class：class 绑定一变就整串重写，会冲掉 #watchDock 加的 docked、settled，
         停靠着的块淡出时就露出浮起态的底色和投影 */
      .bar[data-leaving] {
        pointer-events: none;
        /* important：压过 #judgeDock 写的行内 animation: none（浮起后停在原处、接着变成只读的块照样淡出） */
        animation: effwerk-form-bar-out calc(0.15s * var(--effwerk-motion, 1)) ease-in forwards !important;
      }
      /* 能提交、没改动时停在表单末尾原处（组件库修订 483）：不 sticky、不浮起，样子同停靠态（去掉底色和投影、左右不留边）；
         打开面板时就在，不做淡入。一有改动去掉 data-rest，animation 从 none 换回淡入、当场播一次（浮起来的那一下淡入）；
         浮起后仍停在原处（表单没超过可视区、滚到了底）时由 #judgeDock 写行内 animation: none，按钮一直看得见、不闪 */
      .bar[data-rest] {
        position: static;
        padding-inline: 0;
        background: transparent;
        box-shadow: none;
      }
      /* 停在原处时不淡入；停在原处的块要拿掉时（submit-label 换成空：先看后改的「取消编辑」）照样淡出 */
      .bar[data-rest]:not([data-leaving]) {
        animation: none;
      }
      /* 给了 summary、一直显示的块：打开面板时就在，不做淡入 */
      .bar[data-pinned] {
        animation: none;
      }
      /* 浮起 / 停靠之间的切换才过渡；刚出现、刚浮起、刚回到原处的那一下由 #judgeDock 当场判断好，不过渡（.settled 在下一帧才加） */
      .bar.settled {
        transition-property: background-color, box-shadow, padding;
        transition-duration: calc(0.16s * var(--effwerk-motion, 1));
      }
      /* 停在原本的位置（内容没超过可视区，或滚到了底）：不再浮着，去掉底色和投影、左右不留边，
         按钮和字段左边对齐（用户要的）；高度不变，滚动范围不跟着变 */
      .bar.docked {
        padding-inline: 0;
        background: transparent;
        box-shadow: none;
      }
      /* 窄屏（≤ 500）浮起时照旧整条（用户定：修订 356 的「只包住按钮、靠左」改回整条；
         挡住下面内容的问题由层级（z-index 6）和获得焦点时滚到块上面处理） */
      @media (max-width: 500px) {
        /* 没有 summary 时那一格是空的，还占着一道 gap：收起来（浮起、停靠都收）：开关（.options）紧跟在按钮后面，停靠、浮起时不左右跳 */
        .bar:not([data-pinned]) .summary {
          display: none;
        }
        /* 密码框至少 140（中文的「当前账号密码」放得下、「建立账号」旁边 310 宽浮起时也排得开）：按钮的文字长（西文「Create account」这类），旁边剩不到 140 时按钮换到下一行、靠左，
           密码框占满整行（占位文字读得全，原来一直挤在同一行，荷兰语 310 宽只剩 77） */
        .bar[data-password] .buttons {
          flex: 1 1 100%;
          flex-wrap: wrap;
          row-gap: 10px;
        }
        .bar[data-password] ::slotted([slot='password']) {
          flex: 1 1 140px;
          width: auto;
          min-width: 140px;
        }
      }
      /* 块原本位置的下沿：零高度，负的 margin-top 抵掉它前面那段 gap（块和后面内容的距离不变），看它在不在可视区里判断块浮没浮起来 */
      .dock-mark {
        height: 0;
        pointer-events: none;
      }
      @keyframes effwerk-form-bar-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes effwerk-form-bar-out {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
      /* 一行：按钮（或成功提示）在左、summary 在右；成功提示换掉按钮时块的高度不变（按钮 42） */
      .bar .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        min-height: var(--effwerk-button-height, 42px);
      }
      .bar .buttons {
        flex: none;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        max-width: 100%;
      }
      /* 按钮位置上的提示（成了的、没在编辑时没成的）：长了折行，不撑出横滚 */
      .bar .done {
        flex: 0 1 auto;
        min-width: 0;
      }
      /* keep 的成功提示后面的 ✕：紧跟在提示后面，不被挤窄 */
      .bar .dismiss {
        flex: none;
      }
      /* 有开关、密码框时一排放不下就折行；没有它们时照旧不折（成功提示长了在原地折字） */
      .bar[data-options] .row,
      .bar[data-password] .row {
        flex-wrap: wrap;
        row-gap: 10px;
      }
      /* 开关：最右边（summary 那一格之后），不被挤窄 */
      .bar .options {
        flex: none;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 100%;
      }
      /* 有密码框时按钮和密码框顶边对齐：密码框下面出了错误说明时按钮不往下掉 */
      .bar[data-password] .buttons {
        align-items: flex-start;
      }
      /* 密码框排在提交按钮前面（插槽在按钮前），宽 220；窄屏占满按钮左边剩下的宽度（上面的 @media） */
      ::slotted([slot='password']) {
        flex: 0 1 220px;
        width: 220px;
        min-width: 0;
      }
      /* 信息长了在右边折行，不把按钮挤窄、不撑出横滚 */
      .bar .summary {
        flex: 1 1 auto;
        min-width: 0;
        text-align: end;
        font-size: 14px;
        line-height: 20px;
        color: var(--effwerk-text);
        overflow-wrap: anywhere;
      }
      .message + .actions {
        margin-top: calc(10px - var(--effwerk-page-gap, 15px));
      }
      /* 按钮按自己的宽度占位，别被竖排 flex 拉成整幅 */
      .actions {
        margin-top: var(--effwerk-form-actions-gap, 0px);
        display: flex;
        /* 装不下就换行（320 的屏上提交 + 两颗自己的按钮排不开一行），不许把外面撑出横滚；
           装得下时和不换行一个像素不差 */
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        align-self: flex-start;
        max-width: 100%;
      }
    `];#v=null;get#t(){return this.#v}set#t(t){const e=this.#v;this.#v=t,v(this,"#baseline",e,t)}#x=!1;get#n(){return this.#x}set#n(t){const e=this.#x;this.#x=t,v(this,"#resultDismissed",e,t)}#S=!1;get#s(){return this.#S}set#s(t){const e=this.#S;this.#S=t,v(this,"#flash",e,t)}#i=0;#r=null;#a=null;#A=!1;#U=!1;#C=!1;#h=0;#c=!1;#E=!1;#N=!1;#B=!1;#u=null;#L=null;#d=null;#f=0;#D=!1;#T=!1;#R=0;#$=!1;#m=new Set;#p=null;#W=()=>this.requestUpdate();#Y=()=>{this.#s&&this.#F(),this.result&&!this.#n&&(this.#n=!0)};#J=t=>{if(!this.floating)return;const e=t.composedPath(),s=e[0];!(s instanceof Element)||e.includes(this.renderRoot.querySelector(".bar"))||(this.#Q(this.#z(s)),this.#P(s,null))};#Q(t){t===this.#e||typeof ResizeObserver!="function"||(this.#o??=new ResizeObserver(e=>{const s=e.at(-1)?.contentRect.height??0;this.#b!==null&&s>this.#b&&this.#g(),this.#b=s}),this.#e&&this.#o.unobserve(this.#e),this.#e=t,this.#b=null,this.#o.observe(t))}#o=null;#e=null;#b=null;#X(){if(!this.matches(":focus-within"))return null;let t=this.getRootNode().activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return!t||t===this||this.renderRoot.querySelector(".bar")?.matches(":focus-within")?null:t}#g(t=null){if(!this.floating)return;const e=this.#X();e&&this.#P(e,t,!0)}#z(t){for(let e=t;e&&e!==this;e=e.assignedSlot??e.parentNode??e.host??null)if(k(e))return e;return t}#O=()=>{(window.visualViewport?.scale??1)>1.01||this.#l||(this.#l=requestAnimationFrame(()=>{this.#l=0,this.#g()}))};#l=0;#w=new Set;#Z(t){for(let e=t;e&&e!==this;e=e.assignedSlot??e.parentNode??e.host??null)if(e.nodeType===1&&e.matches(":popover-open"))return!0;return!1}#P(t,e,s=!1){const o=requestAnimationFrame(()=>{if(this.#w.delete(o),this.#Z(t))return;const i=this.renderRoot.querySelector(".bar:not([data-leaving])");if(!i||i.classList.contains("docked")||i.hasAttribute("data-rest")||!t.isConnected||!t.matches(":focus, :focus-within"))return;const a=this.#y();if(!a)return;const n=i.getBoundingClientRect(),h=window.visualViewport,c=h&&h.scale<=1.01?Math.min(n.top,h.offsetTop+h.height):n.top,u=a.getBoundingClientRect().top,r=t.getBoundingClientRect(),p=this.#z(t),d=p.getBoundingClientRect(),b=d.top-u;if(s&&(r.bottom<=u||r.top>=n.bottom))return;const w=h&&h.scale<=1.01?h.offsetTop:0,C=p!==t&&d.bottom>r.bottom&&d.height<=c-Math.max(u,w)-10?d.bottom:r.bottom;let y=C>c&&r.top<n.bottom?C-c+10:0;if(e?.isConnected){const g=e.getBoundingClientRect();g.height>0&&g.top>=b+u&&g.top<=n.bottom&&g.bottom>c&&(y=Math.max(y,g.bottom-c+10))}const E=Math.min(y,b>=0?Math.min(r.top-u,b):r.top-u);E>0&&(a.scrollTop+=E)});this.#w.add(o)}#tt=t=>{if(this.#e&&!(t.relatedTarget instanceof Node&&this.contains(t.relatedTarget))&&(this.#o?.unobserve(this.#e),this.#e=null),!this.floating||t.relatedTarget)return;const e=this.renderRoot.querySelector(".bar");!e||!t.composedPath().includes(e)||setTimeout(()=>this.#V(),0)};#V(){const t=document.activeElement;t&&t!==document.body||this.#at()?.focus({preventScroll:!0})}#et=t=>{if(!this.enterSubmit||t.key!=="Enter"||t.isComposing)return;const e=t.composedPath();e[0]?.localName==="input"&&e.some(s=>s.localName==="effwerk-input")&&(e.some(s=>s.localName==="effwerk-select"||s.localName==="effwerk-multi-select")||(t.preventDefault(),this.submit()))};constructor(){super(),this.submitLabel="",this.submitting=!1,this.allowUnchanged=!1,this.enterSubmit=!1,this.submittingLabel="",this.floating=!1,this.guardUnsaved=!1,this.result=null,this.check=null,this.pristineKey=void 0,this.extra=void 0,this.addEventListener(q,this.#W);for(const t of O)this.addEventListener(t,this.#Y,!0);this.addEventListener("keydown",this.#et),this.addEventListener("focusout",this.#tt),this.addEventListener("focusin",this.#J)}connectedCallback(){super.connectedCallback(),I(),S.add(this),U(this),this.#p=new MutationObserver(t=>{if(this.requestUpdate(),this.submitting&&this.#_(!0),!this.floating||!this.matches(":focus-within"))return;let e=null;for(const s of t)for(const o of s.addedNodes)if(!(o.nodeType!==1||o.closest('[slot="password"], [slot="options"]'))){if(k(o))e=o;else for(const i of o.querySelectorAll("*"))if(k(i)){e=o;break}}e&&this.#g(e)}),this.#p.observe(this,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",this.#O)}disconnectedCallback(){super.disconnectedCallback(),S.delete(this),N(this),this.#p?.disconnect(),this.#p=null,this.#o?.disconnect(),this.#o=null,this.#e=null,window.visualViewport?.removeEventListener("resize",this.#O),cancelAnimationFrame(this.#l),this.#l=0;for(const t of this.#w)cancelAnimationFrame(t);this.#w.clear(),this.#F(),this.#k(),cancelAnimationFrame(this.#h),this.#h=0,this.#C=!1,this.#M()}#M(){clearTimeout(this.#f),this.#f=0,this.#d=null}#k(){this.#r?.disconnect(),this.#r=null,this.#a=null,this.#u=null}#I(t){const e=this.renderRoot.querySelector(".dock-mark");if(e&&!this.#C&&this.#K(e),e===this.#a&&(t===void 0||t===this.#u))return;this.#k();const s=this.renderRoot.querySelector(".bar");if(!e||!s||typeof IntersectionObserver!="function")return;requestAnimationFrame(()=>{e.isConnected&&(this.#K(e),this.#a===e&&this.#y()!==this.#u&&(this.#k(),this.#I()))});const o=parseFloat(getComputedStyle(s).bottom)||0;this.#a=e,t=this.#y(),this.#u=t,this.#j(s,e),this.#r=new IntersectionObserver(i=>{const a=i[i.length-1];s.classList.toggle("docked",a.isIntersecting)},{root:t,rootMargin:`0px 0px ${-(o-1)}px 0px`,threshold:0}),this.#r.observe(e)}#j(t=this.renderRoot.querySelector(".bar"),e=this.renderRoot.querySelector(".dock-mark"),s=!1){if(!t||!e)return;t.classList.remove("settled");const o=parseFloat(getComputedStyle(t).bottom)||0,i=this.#y(),a=(i?i.getBoundingClientRect().bottom:innerHeight)-o+1,n=e.getBoundingClientRect().top<a+1;return t.classList.toggle("docked",n),(s||t.hasAttribute("data-rest"))&&(t.style.animation=s&&n&&!t.hasAttribute("data-rest")?"none":""),cancelAnimationFrame(this.#h),this.#h=requestAnimationFrame(()=>t.classList.add("settled")),i}#K(t){const e=this.#it(),s=e&&parseFloat(getComputedStyle(e).rowGap)||0,o=`${-s}px`;t.style.marginTop!==o&&(t.style.marginTop=o),(s>0||e&&this.#st()&&/(?:flex|grid)$/.test(getComputedStyle(e).display))&&(this.#C=!0)}#st(){let t=this;for(;t;){const e=t.parentNode;if(!t.assignedSlot&&e?.nodeType===1&&e.shadowRoot||(t=t.assignedSlot??e??t.host??null,t?.nodeType===1&&t.localName.includes("-")&&!t.matches(":defined")))return!1}return!0}*#G(){let t=this;for(;t;)t=t.assignedSlot??t.parentNode??t.host??null,t?.nodeType===1&&(yield t)}#it(){for(const t of this.#G())if(t.localName!=="slot"&&getComputedStyle(t).display!=="contents")return t;return null}#y(){for(const t of this.#G()){if(t.localName==="slot")continue;const e=getComputedStyle(t).overflowY;if(e==="auto"||e==="scroll")return t}return null}#F(){clearTimeout(this.#i),this.#i=0,this.#s=!1}get controls(){return[...this.querySelectorAll("*")].filter(t=>k(t)&&t.closest("effwerk-form")===this)}get values(){const t={};for(const e of this.controls){const s=e.getAttribute("name");s&&(t[s]=e.formValue)}return t}get#H(){return this.#R>=m}get dirty(){return this.#H?!1:this.#q()!==this.#t}beforeUserAct(){if(!this.#H||this.#t===null)return;const t=this.#q();this.#R=m,t!==this.#t&&(this.#t=t)}get unsaved(){return this.guardUnsaved&&!!this.submitLabel&&!this.allowUnchanged&&this.#t!==null&&this.dirty}discard(){this.markPristine(),this.requestUpdate()}markPristine(){for(const t of this.controls)t.clearValidation();this.#t=this.#q(),this.#R=m}async submit(){if(this.submitting||this.#$||!this.allowUnchanged&&!this.dirty)return!1;this.#$=!0;try{const t=this.controls;await Promise.all(t.map(i=>i.updateComplete));let e=!0;for(const i of t)i.checkValidity()||(e=!1);const s=this.values,o=this.check?this.check(s)!==!1:!0;return e&&o?(this.dispatchEvent(new CustomEvent("effwerk-form-submit",{detail:{values:s},bubbles:!0,composed:!0})),!0):(await new Promise(i=>requestAnimationFrame(i)),this.#ot(),!1)}finally{this.#$=!1}}#ot(){const t=this.controls.find(s=>!s.validity.valid||s.shownError);if(!t)return;t.focus?.();const e=z();t.scrollIntoView({block:"center",behavior:e?"auto":"smooth"})}#nt(t){let e=t;for(;e&&e.parentElement!==this;)e=e.parentElement;const s=e?.getAttribute("slot");return s==="options"||s==="password"}#q(){return A({controls:this.controls.filter(t=>!this.#nt(t)).map(t=>[t.getAttribute("name")??"",t.formValue]),extra:this.extra})}#_(t){if(t)for(const e of this.controls)e.disabled||this.#m.has(e)||(e.disabled=!0,this.#m.add(e));else{for(const e of this.#m)e.disabled=!1;this.#m.clear()}}willUpdate(t){t.has("result")&&(this.#n=!1),this.floating&&t.has("result")&&this.result?.ok&&(clearTimeout(this.#i),this.#i=0,this.#s=!0,this.result.keep||(this.#i=setTimeout(()=>{this.#i=0,this.#s=!1},3e3))),this.floating&&this.allowUnchanged&&!this.#D&&(this.#D=!0,console.warn("effwerk-form: floating 不和 allow-unchanged 一起用（没有「没改动」，悬浮块会一直在）。")),this.#A=!!this.renderRoot?.querySelector?.(".bar")?.matches(":focus-within")}updated(t){if((this.#t===null||t.has("pristineKey"))&&this.markPristine(),t.has("submitting")&&this.#_(this.submitting),this.#A&&!this.renderRoot.querySelector(this.submitting?".bar effwerk-button":".bar effwerk-button:not([disabled])")&&this.#V(),this.floating){const e=this.#c!==this.#E&&this.#a?this.#j(void 0,void 0,this.#B):void 0;this.#I(e)}else this.#r&&this.#k();this.#c&&!this.#E&&this.#g(),this.#E=this.#c,this.#B=this.#N,this.#rt()}#rt(){if(!this.guardUnsaved&&!this.#T)return;const t=this.unsaved;t!==this.#T&&(this.#T=t,this.dispatchEvent(new CustomEvent("effwerk-form-unsaved",{detail:{unsaved:t},bubbles:!0,composed:!0})))}#at(){let t=this;for(;t;)if(t=t.assignedSlot??t.parentNode??t.host??null,t?.localName==="effwerk-page")return t;return null}render(){const t=this.result&&!this.#n?this.result:null,e=!this.submitting&&(this.allowUnchanged||this.dirty),s=this.submitting?this.submittingLabel||L("Submitting…"):this.submitLabel;if(this.floating){const o=this.#t!==null&&this.dirty,i=!!this.submitLabel&&(this.submitting||o),a=this.#s&&!i&&t?.ok,n=t&&!t.ok?t:null,h=!!this.querySelector(':scope > [slot="summary"]'),c=!!this.querySelector(':scope > [slot="options"]'),u=!!this.querySelector(':scope > [slot="password"]'),r=!!this.submitLabel||h||a||!!n,p=!!this.submitLabel&&!h&&!i&&!a&&!n,d=!!this.submitLabel&&!a,b=w=>l`
        <div class="bar" ?data-pinned=${h} ?data-rest=${p} ?data-options=${c} ?data-password=${u&&d} ?data-leaving=${w} ?inert=${w}>
          ${n&&d?l`<p class="message is-error" role="alert">${n.text}</p>`:""}
          <div class="row">
            ${a?l`<p class="message is-done done" role="status">${t.text}</p>
                  ${t.keep?l`<effwerk-icon-button
                        class="dismiss"
                        icon="close"
                        tone="plain"
                        size="24"
                        icon-size="16"
                        label=${L("Close")}
                        @click=${()=>this.#F()}
                      ></effwerk-icon-button>`:""}`:d?l`<div class="buttons">
                    <slot name="password"></slot>
                    <effwerk-button color="green" ?disabled=${this.submitting||!i} @click=${()=>this.submit()}>${s}</effwerk-button>
                    <slot name="actions"></slot>
                  </div>`:n?l`<p class="message is-error done" role="alert">${n.text}</p>`:""}
            <div class="summary"><slot name="summary"></slot></div>
            ${c?l`<div class="options"><slot name="options"></slot></div>`:""}
          </div>
        </div>
        <div class="dock-mark" aria-hidden="true"></div>
      `;return r?this.#M():this.#U&&this.#L&&D()!=="none"&&(this.#d=this.#L(!0),this.#f=setTimeout(()=>{this.#f=0,this.#d=null,this.requestUpdate()},150*B()+50)),this.#U=r,this.#c=r&&!p,this.#N=p,r&&(this.#L=b),l`
        <slot></slot>
        ${r?b(!1):this.#d??""}
      `}return l`
      <slot></slot>
      ${t?l`<p class="message ${t.ok?"is-done":"is-error"}" role="alert">${t.text}</p>`:""}
      ${this.submitLabel?l`
            <div class="actions">
              <slot name="password"></slot>
              <effwerk-button color="green" ?disabled=${!e} @click=${()=>this.submit()}>${s}</effwerk-button>
              <slot name="actions"></slot>
              <slot name="options"></slot>
            </div>
          `:l`<slot name="actions"></slot>`}
    `}}customElements.get("effwerk-form")||customElements.define("effwerk-form",j);export{j as EffwerkForm};
