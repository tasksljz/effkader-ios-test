/*! © 2026 effwerk · build 2b292e477a21e458 */
import{LitElement as a,html as i,css as l,nothing as o}from"../lit.js";import{tokens as n,resetButton as d}from"./theme.js";import{toggleSegmentStyles as f,renderToggleSegment as g}from"./utils/toggleSegment.js";import{stateChanged as b}from"./utils/state.js";class h extends a{static properties={items:{attribute:!1},label:{type:String},disabled:{type:Boolean,reflect:!0}};static styles=[n,d,f,l`
      :host {
        /* 底色在宿主上先算好再往下传（同 effwerk-filter 的 --filter-fill）：effwerk-table-card 的 flat 换白底写在宿主上 */
        --toggle-fill: var(--effwerk-fill);
        display: inline-block;
        flex: none;
        font-family: var(--effwerk-font);
      }
      /* 禁用只管开关段（slot="end" 里的按钮是页面的控件，照常能点）：没有尾部那格时整颗压灰（外框一起）；
         有时只压开关段里的文字和滑块，段的底色、分隔线不变（整段压灰会透出卡片头的底色，和尾部那格两种底色）。
         滑块本身 disabled、点不动；段不写 pointer-events: none，点段照旧由段自己截住、不往外冒 click */
      :host([disabled]) .box:not(.has-end),
      :host([disabled]) .box.has-end > .toggle > * {
        opacity: 0.55;
      }
      .box {
        position: relative;
        display: flex;
        align-items: stretch;
        height: 38px;
      }
      /* 外框只画一圈（同 effwerk-filter）：盖在各段上面、不挡点击；段的上下右描边透明、只占位 */
      .box::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
        box-sizing: border-box;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        pointer-events: none;
      }
      .toggle:first-child {
        border-left-color: transparent;
        border-radius: var(--effwerk-radius) 0 0 var(--effwerk-radius);
      }
      /* 段后面总有尾部那一格的 <span class="end">（组件库修订 453），最后一段不再是 :last-child：
         toggleSegment 里 .toggle:last-child 的右描边、右圆角在这里按 :last-of-type 补上（.end 是 span、不算在 div 里），只在尾部那格空着时 */
      .box:not(.has-end) > .toggle:last-of-type {
        border-right: 1px solid transparent;
        border-radius: 0 var(--effwerk-radius) var(--effwerk-radius) 0;
      }
      .box:not(.has-end) > .toggle:first-child:last-of-type {
        border-radius: var(--effwerk-radius);
      }
      /* 尾部那一格：shadow 里包住 slot 的一层画底色、左分隔线、右圆角（放进来的按钮透明、不提层，外框 z 1 照旧压在上面）；
         空着时不画。有东西时最后一段不圆右角、不占右描边（toggleSegment 的缺省就是这样） */
      .end {
        display: none;
      }
      .box.has-end > .end {
        display: flex;
        align-items: stretch;
        flex: none;
        border-left: 1px solid var(--effwerk-border-button);
        border-radius: 0 var(--effwerk-radius) var(--effwerk-radius) 0;
        background: var(--toggle-fill);
        /* plain 图标按钮的悬停底色缺省就是 --effwerk-fill，和这一格的底色一样、看不出来：在格底色上压深一点（同 effwerk-filter 段的悬停） */
        --end-hover: color-mix(in srgb, var(--toggle-fill) 97%, var(--effwerk-shade));
        /* 悬停底色只铺在外框的描边里面（组件库修订 456）：按钮和外框同一条外沿，铺满整颗（border-box）时，
           外沿落在半个物理像素上（缩放 125%、150% 这类）那一排两边都只盖一部分，外框描边盖不严，深一点的底色从框外透出一排。
           所以上、右、下让出按钮那 1 的透明描边（padding-box，右边两角跟着用内圆角），这一圈由外框的描边盖着；
           左边贴着 .end 的分隔线、没有外框，另铺一条 1 宽的补上（不留一条没变色的缝） */
        --effwerk-icon-button-hover: linear-gradient(var(--end-hover), var(--end-hover)) padding-box,
          linear-gradient(var(--end-hover), var(--end-hover)) 0 1px / 1px calc(100% - 2px) no-repeat border-box;
        /* 按钮的悬停底色、焦点框贴着左边的分隔线：左边两角直角，右边两角同外框（组件库修订 454） */
        --effwerk-icon-button-radius: 0 var(--effwerk-radius) var(--effwerk-radius) 0;
      }
    `];#e=!1;get#t(){return this.#e}set#t(t){const e=this.#e;this.#e=t,b(this,"#hasEnd",e,t)}constructor(){super(),this.items=[],this.label="",this.disabled=!1}render(){const t=(this.items??[]).filter(e=>e?.key!=null);return t.length?i`<div class=${this.#t?"box has-end":"box"} role="group" aria-label=${this.label||o}>
      ${t.map(e=>g(e,{disabled:this.disabled,onFlip:s=>{this.items=this.items.map(r=>r===e?{...r,checked:s}:r),this.dispatchEvent(new CustomEvent("effwerk-toggle",{detail:{key:e.key,checked:s},bubbles:!0,composed:!0}))}}))}
      <span class="end"><slot name="end" @slotchange=${e=>this.#r(e)}></slot></span>
    </div>`:o}#r(t){this.#t=t.target.assignedElements({flatten:!0}).length>0}}customElements.get("effwerk-toggles")||customElements.define("effwerk-toggles",h);export{h as EffwerkToggles};
