/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as l,html as n,css as h,nothing as p}from"../lit.js";import{tokens as f}from"./theme.js";import{dayMask as u,formatIsoDay as s,parseDay as d}from"./utils/format.js";import{partsOf as i}from"./utils/calendar.js";import{stateChanged as c}from"./utils/state.js";import{FormControl as m}from"./utils/formControl.js";import"./effwerk-input.js";import"./effwerk-icon-button.js";import"./effwerk-popover.js";import"./effwerk-calendar.js";import{T as o,subscribe as b,unsubscribe as k}from"./utils/i18n.js";class y extends m(l){static properties={label:{type:String},ariaLabel:{type:String,attribute:"aria-label"},hint:{type:String},help:{type:String},required:{type:Boolean},placeholder:{type:String},value:{type:String},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},error:{type:String},pastYears:{type:Number,attribute:"past-years"},futureYears:{type:Number,attribute:"future-years"},today:{type:String},min:{type:String},max:{type:String}};static styles=[f,h`
      :host {
        display: block;
      }
      /* effwerk-fieldset 的 columns 排版里宿主是跨三行的 subgrid：
         里面那个输入框**接着做一层 subgrid**、占满这三行（使用方反馈），
         它自己的标签、框、说明就各落在第 1、2、3 行（effwerk-input 的 grid-row）—— 和同排的字段按行对齐，
         说明折成几行都只往下撑。原来内层输入框整块落在第 1 行（标签行）里，标签行被撑高，同排的标签、框跟着往下错。
         中间隔着 effwerk-popover（输入框在它的 anchor 插槽里）：浮层带 subgrid 属性，宿主和 anchor 一路继承这三行。
         输入框自己是 grid、行定义从上面继承：在 columns 里是 subgrid；不在那种网格里时继承来的是 none，
         标签、框、说明按 grid-row 1 / 2 / 3 从上往下排，和原来一样（effwerk-input 里没有会叠起来的外边距）。 */
      effwerk-input {
        display: grid;
        grid-template-rows: inherit;
        grid-row: 1 / -1;
      }
      /* 浮层**盖住输入框**，和下拉菜单一个路子（cover-end，右上角对齐，见下面的宽度）——
         项目里所有浮层都是这样，不从旁边推开。

         别用 bottom-start（从框底下贴出来）：字段一旦
         靠近视口下沿，贴边翻转就把日历整个甩到框**上方**去，落在别的字段上，
         看着就像「点了没反应」。盖住触发器就不会 —— 翻转只是改成底对底，
         日历仍旧压在框上。 */
      /* display 不在这里写：浮层带 subgrid 属性，display 从宿主继承（columns 里是 grid，别处是 block，见上） */
      effwerk-popover {
        /* 框不超过 360 时和框等宽，整块盖住 —— 不然日历只有 258，框右边那个日历按钮还露在外面，
           看着像浮层没对准。框更宽时（宽屏两列表单里一格上千）停在 360、不跟着框拉宽（日子格是 1fr，
           跟着拉就撑成一大片，组件库修订（169），使用方反馈）；右上角对齐，压在框右边的日历按钮上 ——
           是点它打开的。贴边装不下时照旧自动翻成左对齐（utils/placement.js）。 */
        --effwerk-popover-min-width: min(100%, 360px);
      }
    `];#r;get#e(){return this.#r}set#e(e){const t=this.#r;this.#r=e,c(this,"#open",t,e)}constructor(){super(),this.label="",this.ariaLabel="",this.hint="",this.help="",this.required=!1,this.placeholder="",this.value="",this.readonly=!1,this.disabled=!1,this.error="",this.pastYears=5,this.futureYears=5,this.today="",this.min="",this.max="",this.#e=!1}#t=null;get#o(){return this.#t&&this.#t.value===this.value?this.#t.text:i(this.value)?s(this.value):this.value??""}focus(e){this.renderRoot?.querySelector("effwerk-input")?.focus(e)}get formCustomValidity(){return i(this.value)?i(this.min)&&this.value<this.min?o("Not before @{date}",{date:s(this.min)}):i(this.max)&&this.value>this.max?o("Not after @{date}",{date:s(this.max)}):"":""}updated(e){if(!e.has("#open")||!this.#e)return;const t=this.renderRoot.querySelector("effwerk-input"),r=this.renderRoot.querySelector("effwerk-popover");!t||!r||(r.style.setProperty("--effwerk-popover-cover-top",`${Math.round(t.controlOffset)}px`),r.field=this,r.reposition(),this.updateComplete.then(()=>r.reposition()))}#i(e,t){this.value=t,this.error="",this.dispatchEvent(new CustomEvent(e,{detail:{value:t,error:""},bubbles:!0,composed:!0}))}#s(e,t){t.stopPropagation();const r=t.detail.value,a=r.trim()===""?"":d(r)??r;this.#t=e==="effwerk-input"?{text:r,value:a}:null,this.#i(e,a),this.requestUpdate()}#a(e){e.stopPropagation(),this.#t=null,this.#i("effwerk-change",e.detail.value),this.#e=!1}connectedCallback(){super.connectedCallback(),b(this)}disconnectedCallback(){super.disconnectedCallback(),k(this)}render(){return n`
      <effwerk-popover
        subgrid
        placement="cover-end"
        ?open=${this.#e}
        ?disabled=${this.readonly||this.isDisabled}
        @effwerk-open=${()=>this.#e=!0}
        @effwerk-close=${e=>{e.stopPropagation(),this.#e=!1}}
      >
        <!-- 点击**只由日历按钮**管，所以整个输入框的 click 都在这儿截住，
             不让它冒到 effwerk-popover 的 .anchor 上去。两个原因：
             1. 框里要能打字，点文字不该弹日历（浮层是盖住框的，一弹就挡住了）
             2. **两处各切一次会正好抵消** —— 真实鼠标点击时两个监听之间会跑一次
                微任务，Lit 已经把 open=true 提交给浮层，随后 .anchor 的 toggle()
                看到「已开」就又关掉，表现就是「点了没反应」。
                （用 el.click() 验不出来：同步调用中间不跑微任务，所以一直是通的） -->
        <effwerk-input
          slot="anchor"
          @click=${e=>e.stopPropagation()}
          label=${this.label}
          aria-label=${this.ariaLabel||p}
          hint=${this.hint}
          help=${this.help}
          ?required=${this.required}
          placeholder=${this.placeholder||u()}
          .value=${this.#o}
          ?readonly=${this.readonly}
          ?disabled=${this.isDisabled}
          .error=${this.shownError}
          @effwerk-input=${e=>this.#s("effwerk-input",e)}
          @effwerk-change=${e=>this.#s("effwerk-change",e)}
          @keydown=${e=>e.key==="Enter"&&this.requestImplicitSubmit(e)}
        >
          <!-- 只读时连按钮都不画：那一格是灰底无描边的「不可点击」样子，
               摆个日历图标只会让人以为还能点。禁用照旧画，跟着整框一起压灰。 -->
          ${this.readonly?"":n`
                <effwerk-icon-button
                  slot="trailing"
                  icon="edit_calendar"
                  tone="plain"
                  size="24"
                  label=${o("Choose a date")}
                  ?disabled=${this.isDisabled}
                  @click=${()=>this.#e=!this.#e}
                ></effwerk-icon-button>
              `}
        </effwerk-input>

        <effwerk-calendar
          .value=${i(this.value)?this.value:""}
          .pastYears=${this.pastYears}
          .futureYears=${this.futureYears}
          today=${this.today}
          min=${this.min}
          max=${this.max}
          @effwerk-change=${this.#a}
        ></effwerk-calendar>
      </effwerk-popover>
    `}}customElements.get("effwerk-date-input")||customElements.define("effwerk-date-input",y);export{y as EffwerkDateInput};
