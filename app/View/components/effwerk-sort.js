/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as o,html as f,css as n}from"../lit.js";import{tokens as a,resetButton as c,trimTextBox as p,selectMenu as d}from"./theme.js";import{normalizeDirection as l}from"./utils/sort.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-menu.js";import{T as r,subscribe as k,unsubscribe as u}from"./utils/i18n.js";class h extends o{static properties={options:{attribute:!1},key:{type:String,reflect:!0},direction:{type:String,reflect:!0},label:{type:String},disabled:{type:Boolean,reflect:!0}};static styles=[a,c,n`
      :host {
        /* pill 的底色在宿主上先算好再往下传：pill 摆在 effwerk-menu 的 anchor 槽里，
           按组合树从 effwerk-menu 继承变量，而 effwerk-menu 的 :host 又声明了一遍 --effwerk-fill ——
           直接写 var(--effwerk-fill) 的话，写在 effwerk-sort 元素上的覆盖（effwerk-table-card 的 flat 换白底）传不到 pill */
        --sort-fill: var(--effwerk-fill);
        display: inline-block;
        font-family: var(--effwerk-font);
      }
      :host([disabled]) {
        opacity: 0.55;
        pointer-events: none;
      }
      /* pill 本体：盒子同 effwerk-date-picker / effwerk-filter 的 pill。左边是挑字段的按钮、右边是方向按钮，
         两个都能点，所以带描边（可点击的控件才有描边）。
         **右边留 5**：方向按钮 26 摆在 36 的内框里，上下左右都是 5（设计稿量的），
         看着就是「按钮嵌在 pill 里」，不是并排的两个控件。 */
      .pill {
        display: inline-flex;
        align-items: center;
        box-sizing: border-box;
        height: 38px;
        padding: 0 5px 0 0;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--sort-fill);
        color: var(--effwerk-text);
        white-space: nowrap;
      }
      /* 悬停**换底色，不用 filter** —— filter 会让 .pill 自成一个层叠上下文，里面方向按钮的
         提示气泡（z-index 10）就只在 pill 里面算数，整块按 0 排在外面，被 sticky 表头（z 2）
         盖掉下半截（气泡 18.6 高、pill 到表头只有 15，
         压过去的那 3.6 正好是字的下半）。混 3% 黑和 brightness(.97) 是同一个色（244 → 237）。 */
      @media (hover: hover) and (pointer: fine) {
        .pill:hover {
          background: color-mix(in srgb, var(--sort-fill) 97%, var(--effwerk-shade));
        }
      }
      /* 挑字段的那半：图标 + 字段名，占满 pill 的高，点哪儿都开菜单。
         左 10、图标到文字 10（同筛选 pill）；右边到方向按钮 9（设计稿总宽 132 反推的）。 */
      .field {
        display: flex;
        align-items: center;
        gap: 10px;
        align-self: stretch;
        padding: 0 9px 0 10px;
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 1;
      }
      /* 键盘焦点框（同 effwerk-filter）：挑字段的那半有焦点时往上提一层，
         不然右边那条被后面的方向按钮盖掉 */
      .field:focus-visible {
        position: relative;
        z-index: 2;
      }
      .field effwerk-icon {
        color: var(--effwerk-icon);
        /* sort 的字形在 20 的画布里是 14 × 9，左右各空 3。外框收到 14 让左内边距和到文字的
           间距都是真的 10（同顶栏 unfold_more 收到 8 × 14 那条）；画布不动，字形不缩 */
        --effwerk-icon-width: 14px;
      }
      .field .text {
        ${p}
      }
      /* 方向按钮的提示气泡默认就右对齐、向左长（见 theme.js 的 tooltip）—— 它贴着 pill 右沿，居中会往右探出去。
         贴边换方向（utils/tooltip.js）只管「出来的那一刻」；排序常是卡片头那一排的最后一件，
         **藏着的**气泡居中时照样往右探、算进那一排的可滚范围（effwerk-table-card 的 .row 那条），所以这对变量留着 */
      .dir {
        --effwerk-tooltip-left: 100%;
        --effwerk-tooltip-shift: -100%;
      }
      /* 字段菜单：**盖住整颗 pill、和它等宽**，长相照下拉的展开态（同分页条那两颗）。
         effwerk-popover 默认「不描边、只有投影」，白盒子压在浅灰的卡片头上没边界，所以要描。 */
      effwerk-menu {
        ${d}
      }
    `];constructor(){super();for(const e of["effwerk-open","effwerk-close","effwerk-select"])this.addEventListener(e,t=>t.stopPropagation());this.options=[],this.key="",this.direction="desc",this.label="",this.disabled=!1}get#e(){const e=this.options??[];return e.find(t=>t?.key===this.key)??e[0]}get#t(){return l(this.direction)==="desc"}#i(){this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{key:this.#e?.key??"",direction:l(this.direction)},bubbles:!0,composed:!0}))}focus(e){this.renderRoot?.querySelector(".field")?.focus(e)}#r(e){e!==this.#e?.key&&(this.key=e,this.#i())}#l(e){e.stopPropagation(),this.direction=this.#t?"asc":"desc",this.#i()}connectedCallback(){super.connectedCallback(),k(this)}disconnectedCallback(){super.disconnectedCallback(),u(this)}render(){const e=this.#e,t=this.#t,s=(this.options??[]).map(i=>({value:i.key,label:i.label}));return f`
      <effwerk-menu
        placement="cover-start"
        .items=${s}
        .selected=${e?.key}
        @effwerk-select=${i=>this.#r(i.detail.value)}
      >
        <span slot="anchor" class="pill">
          <button
            class="field"
            aria-label=${r("@{label}: @{value}",{label:this.label||r("Sort"),value:e?.label??""})}
            aria-haspopup="menu"
            ?disabled=${this.disabled}
          >
            <effwerk-icon name="sort"></effwerk-icon>
            <span class="text">${e?.label??""}</span>
          </button>
          <!-- 方向：↓ 降序 / ↑ 升序。表格行内那颗图标按钮的小一档（默认 tone、26 见方、图标 20），
               气泡里说的是**现在**是哪个方向 -->
          <effwerk-icon-button
            class="dir"
            size="26"
            icon=${t?"arrow_downward":"arrow_upward"}
            label=${t?r("Descending"):r("Ascending")}
            ?disabled=${this.disabled}
            @click=${this.#l}
          ></effwerk-icon-button>
        </span>
      </effwerk-menu>
    `}}customElements.get("effwerk-sort")||customElements.define("effwerk-sort",h);export{h as EffwerkSort};
