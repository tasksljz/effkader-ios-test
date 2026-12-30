/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as u,html as n,css as y}from"../lit.js";import{tokens as p,resetButton as m,trimTextBox as g}from"./theme.js";import{isoOf as h,monthGrid as b,partsOf as o,todayIso as k,weekdays as w,yearFirst as x}from"./utils/calendar.js";import{stateChanged as l}from"./utils/state.js";import"./effwerk-select.js";import{T as d,subscribe as v,unsubscribe as $}from"./utils/i18n.js";class S extends u{static properties={value:{type:String},pastYears:{type:Number,attribute:"past-years"},futureYears:{type:Number,attribute:"future-years"},today:{type:String},min:{type:String},max:{type:String}};static styles=[p,m,y`
      :host {
        display: block;
        box-sizing: border-box;
        padding: 10px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-field);
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }

      .head {
        display: flex;
        gap: 10px;
        margin-bottom: 10px;
      }

      /* 7 列 32 宽 + 6 条 2 的缝 = 236，加上左右内边距 10 正好 256。
         列写成 minmax(32px, 1fr)：单独用时就是 32 的方格，
         被撑宽时（盖在 390 宽的输入框上）格子跟着长，不会在右边留一块空白。 */
      .grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(32px, 1fr));
        gap: 2px;
      }
      .weekday,
      .day {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 32px;
        border-radius: var(--effwerk-radius);
        font-size: 14px;
        line-height: 1;
      }
      .weekday > span,
      .day > span {
        ${g}
      }
      .weekday {
        height: 24px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      /* 不属于本月的格子留空（同 effwerk-date-range）；只画到本月最后一天那一行，面板上下留白一样（翻月时高度跟着变，上面的下拉不动） */
      .blank {
        height: 32px;
      }
      /* 选中的那天不接悬停（使用方反馈：鼠标一停就被悬停色冲淡，像没选中），点它也不派事件（#pick）；
         悬停规则比 .day.selected 更具体，所以要在选择器里把它排除，光靠写在前面压不住 */
      @media (hover: hover) and (pointer: fine) {
        .day:not(:disabled):not(.selected):hover {
          background: var(--effwerk-fill-hover);
        }
      }
      .day.selected {
        cursor: default;
      }
      /* 今天：只把字加粗，不描边、不占底色——描一圈浅边看着像「选中」或「焦点」，叫人困惑（使用方反馈） */
      .day.today {
        font-weight: bold;
      }
      /* 选中：深一档的底 + 一圈深色描边（同 effwerk-date-range 区间的两头）（悬停排除了它，见上）；
         今天正好是选中的那天时两样都有（深底、深描边、粗字） */
      .day.selected {
        background: var(--effwerk-fill-pressed);
        box-shadow: inset 0 0 0 1px var(--effwerk-border-focus);
      }
      .day:disabled {
        color: var(--effwerk-text-placeholder);
        cursor: default;
      }
    `];#h;get#t(){return this.#h}set#t(t){const e=this.#h;this.#h=t,l(this,"#year",e,t)}#l;get#e(){return this.#l}set#e(t){const e=this.#l;this.#l=t,l(this,"#month",e,t)}#d;get#i(){return this.#d}set#i(t){const e=this.#d;this.#d=t,l(this,"#focusDay",e,t)}constructor(){super(),this.value="",this.min="",this.max="",this.#i="",this.pastYears=5,this.futureYears=5,this.today="",this.#t=0,this.#e=0}get#r(){return this.today||k()}get#o(){if(this.#t&&this.#e)return{year:this.#t,month:this.#e};const t=o(this.value);if(t)return t;let e=this.#r;return this.#s&&e<this.#s&&(e=this.#s),this.#a&&e>this.#a&&(e=this.#a),o(e)}willUpdate(t){if(t.has("value")){const e=o(this.value);e&&(this.#t=e.year,this.#e=e.month)}}get#s(){return o(this.min)?this.min:""}get#a(){return o(this.max)?this.max:""}#n(t){return(!this.#s||t>=this.#s)&&(!this.#a||t<=this.#a)}get#c(){const t=o(this.#s),e=o(this.#a);let a=o(this.#r).year;t&&a<t.year&&(a=t.year),e&&a>e.year&&(a=e.year);const s=this.#o.year;return{from:t?.year??Math.min(a-Math.max(0,this.pastYears),s),to:e?.year??Math.max(a+Math.max(0,this.futureYears),s)}}get#f(){const{year:t}=this.#o;return Array.from({length:12},(e,a)=>{const s=a+1,i=new Date(t,s,0).getDate();return{value:String(s),label:String(s).padStart(2,"0"),disabled:this.#a&&h(t,s,1)>this.#a||this.#s&&h(t,s,i)<this.#s}})}get#u(){const{from:t,to:e}=this.#c,a=[];for(let s=t;s<=e;s++)a.push({value:String(s),label:String(s)});return a}#y(t){const e=b(t.year,t.month);let a=6;for(;a>4&&e.slice((a-1)*7,a*7).every(s=>s.outside);)a-=1;return e.slice(0,a*7)}#p(t){const e=h(t.year,t.month,1).slice(0,7);if(this.value?.startsWith(e)&&this.#n(this.value))return this.value;if(this.#r.startsWith(e)&&this.#n(this.#r))return this.#r;const a=new Date(t.year,t.month,0).getDate();for(let s=1;s<=a;s++){const i=h(t.year,t.month,s);if(this.#n(i))return i}return""}async#m(t){const e={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[t.key],a=t.target.closest?.(".day")?.dataset.iso;if(!e||!a)return;t.preventDefault();const s=o(a),i=new Date(s.year,s.month-1,s.day+e),r=h(i.getFullYear(),i.getMonth()+1,i.getDate()),{from:c,to:f}=this.#c;i.getFullYear()<c||i.getFullYear()>f||!this.#n(r)||(this.#t=i.getFullYear(),this.#e=i.getMonth()+1,this.#i=r,await this.updateComplete,this.renderRoot.querySelector(`.day[data-iso="${r}"]`)?.focus())}#g(t){t!==this.value&&(this.value=t,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:t},bubbles:!0,composed:!0})))}#b(t){t.stopPropagation(),this.#e=Number(t.detail.value),this.#t=this.#o.year}#k(t){t.stopPropagation(),this.#t=Number(t.detail.value),this.#e=this.#o.month}focus(t){this.renderRoot?.querySelector('.day[tabindex="0"]')?.focus(t)}connectedCallback(){super.connectedCallback(),v(this)}disconnectedCallback(){super.disconnectedCallback(),$(this)}render(){const t=this.#o,e=this.#r,a=this.#i?.startsWith(h(t.year,t.month,1).slice(0,7))?this.#i:this.#p(t),s=n`
        <effwerk-select
          .searchable=${!1}
          variant="compact"
          aria-label=${d("Month")}
          .options=${this.#f}
          .value=${String(t.month)}
          @effwerk-change=${this.#b}
        ></effwerk-select>
    `,i=n`
        <effwerk-select
          .searchable=${!1}
          variant="compact"
          aria-label=${d("Year")}
          .options=${this.#u}
          .value=${String(t.year)}
          @effwerk-change=${this.#k}
        ></effwerk-select>
    `;return n`
      <div class="head">
        ${x()?[i,s]:[s,i]}
      </div>

      <div class="grid" role="grid" aria-label=${d("Choose a date")} @keydown=${this.#m}>
        ${w().map(r=>n`<div class="weekday" role="columnheader"><span>${r}</span></div>`)}
        ${this.#y(t).map(r=>r.outside?n`<span class="blank"></span>`:n`
                <button
                  class="day ${r.iso===e?"today":""} ${r.iso===this.value?"selected":""}"
                  role="gridcell"
                  data-iso=${r.iso}
                  tabindex=${r.iso===a?0:-1}
                  ?disabled=${!this.#n(r.iso)}
                  aria-selected=${r.iso===this.value}
                  aria-label=${r.iso}
                  @click=${()=>this.#g(r.iso)}
                >
                  <span>${r.day}</span>
                </button>
              `)}
      </div>
    `}}customElements.get("effwerk-calendar")||customElements.define("effwerk-calendar",S);export{S as EffwerkCalendar};
