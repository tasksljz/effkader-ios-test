/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import{LitElement as k,css as $,html as i,nothing as c}from"../../lit.js";import{tokens as x}from"../../components/theme.js";import{stateChanged as n}from"../../utils/state.js";import{Lifetime as w}from"../../utils/lifetime.js";import{source as v,subscribe as E,unsubscribe as C}from"../../utils/i18n.js";import*as S from"../../service/api.js";import*as o from"../../service/session.js";import*as d from"../../service/router.js";import{TableView as T}from"../../service/tableview.js";import{seedFirst as L}from"./service/demosamples.js";import{displayMilliTrim as m,displayMoney as p,parseCent as I,parseMilli as M,toNumber as P}from"../../utils/money.js";import{CATEGORY_LABEL as h,label as f}from"./service/demoenums.js";import{STATS_COLUMNS as u,forPrices as g,statsCell as q,statsListCell as N}from"./service/demoschema.js";import{XLSX_MIME as A,downloadFile as R,exportFileName as X,tableMatrix as U,toXlsx as z}from"./service/demotableexport.js";import*as y from"./demo-item-stats/demostatsapi.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-icon-button.js";import"../../components/effwerk-chart.js";import"../../components/effwerk-select.js";import"./demo-item-stats/demo-stats-card.js";const r=v("demo"),D=[{key:"items",get label(){return r("Items")}},{key:"qty",get label(){return r("Total quantity")}},{key:"amount",get label(){return r("Total amount")},price:!0},{key:"change",get label(){return r("Change vs previous 7 days")},signed:!0}],F=[{key:"expNone",get label(){return r("No expiry date")}},{key:"expLater",get label(){return r("Expires after 30 days")}},{key:"expMonth",get label(){return r("Expires within 30 days")}},{key:"expWeek",get label(){return r("Expires within 7 days")}},{key:"expExpired",get label(){return r("Expired")}}];function b(a,e){return e==="qty"?m(M(a.qty)):e==="amount"?p(I(a.amount)):e==="change"?a.change>0?"+"+a.change:String(a.change):String(a[e])}function _(a,e){return a==="qty"?m(Math.round(e*1e3)):p(Math.round(e*100))}const G=(a,e)=>a[e]>0?"positive":a[e]<0?"negative":void 0;class O extends k{#i=new T(this,"demo.stats");static properties={base:{attribute:!1}};#r=new w;static styles=[x,$`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }

      /* 报表卡片里从上到下：说明、图，彼此隔 15（同卡片头到表那条缝）；最后一组图下面不再留，卡片自己有内边距 */
      p {
        margin: 0 0 15px;
        font-size: 13px;
        color: var(--effwerk-text-muted);
      }

      /* 两张图并排：每张至少 520（环形宽于 420 才把图例放右边），卡片窄了自动换成一列 */
      .charts {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 520px), 1fr));
        gap: 15px;
        margin-bottom: 15px;
        /* 两张图高矮不一（柱状跟宽度走、环形 220 起）：并排时上下居中对齐，不都顶着上沿 */
        align-items: center;
      }
      .charts:last-child {
        margin-bottom: 0;
      }

      effwerk-select {
        --effwerk-select-height: 38px;
      }
    `];#o=!1;get#t(){return this.#o}set#t(e){const t=this.#o;this.#o=e,n(this,"#loaded",t,e)}#n=!1;get#a(){return this.#n}set#a(e){const t=this.#n;this.#n=e,n(this,"#failed",t,e)}#l=[];get#e(){return this.#l}set#e(e){const t=this.#l;this.#l=e,n(this,"#rows",t,e)}#c="items";get#d(){return this.#c}set#d(e){const t=this.#c;this.#c=e,n(this,"#measure",t,e)}#s=0;connectedCallback(){super.connectedCallback(),E(this),this.#r.start(),this.#m()}disconnectedCallback(){super.disconnectedCallback(),C(this),this.#r.stop()}async#m(){const e=++this.#s;this.#a=!1;try{let t=await y.stats({signal:this.#r.signal});if(e!==this.#s||!t.length&&await L()&&(e!==this.#s||(t=await y.stats({signal:this.#r.signal}),e!==this.#s)))return;this.#e=t,this.#t=!0}catch(t){if(e!==this.#s||t?.name==="AbortError"||t instanceof S.ApiError&&(t.status===401||t.code===40102))return;this.#a=!0,this.#t=!0}}#u(){const e=U(g(u,o.can("demo.price")),this.#e,q),t=o.personal().system.timezone,s=r("Category stats");R(X([s],"xlsx",{timeZone:t}),z(e,s),A)}#p(e){d.go(`/demo/items?category=${encodeURIComponent(e.category)}`)}#h(){const e=D.filter(t=>!t.price||o.can("demo.price"));return{measures:e,measure:e.find(t=>t.key===this.#d)??e[0]}}#f(e){const{measure:t}=this.#h();return e==="donut"&&t.signed?c:i`
      <effwerk-chart
        type=${e}
        label=${r("Category stats")}
        .rows=${this.#e}
        .x=${s=>f(h,s.category)}
        .series=${[{key:t.key,label:t.label}]}
        .value=${(s,l)=>t.signed?s[l]:P(s[l])}
        .text=${b}
        .totalText=${t.key==="qty"||t.key==="amount"?s=>_(t.key,s):void 0}
        .tone=${t.signed?G:void 0}
        .toneLabels=${t.signed?{positive:r("Increase"),negative:r("Decrease")}:void 0}
        @effwerk-pick=${s=>{s.stopPropagation(),this.#p(s.detail.row)}}
      ></effwerk-chart>
    `}#g(){return i`
      <effwerk-chart
        class="expiry"
        type="bar"
        stacked
        palette="sequential"
        label=${r("Items by expiry date")}
        .rows=${this.#e}
        .x=${e=>f(h,e.category)}
        .series=${F}
        .text=${b}
        @effwerk-pick=${e=>{e.stopPropagation(),this.#p(e.detail.row)}}
      ></effwerk-chart>
    `}#y(){const{measures:e,measure:t}=this.#h();return i`
      <effwerk-select
        slot="head"
        aria-label=${r("Show")}
        .options=${e.map(s=>({value:s.key,label:s.label}))}
        .value=${t.key}
        @effwerk-change=${s=>{s.stopPropagation(),this.#d=s.detail.value}}
      ></effwerk-select>
    `}render(){const e=this.#t&&this.#e.length>0,t=o.can("demo.price");return i`
      <effwerk-page
        open
        level="1"
        width="1200"
        icon="/icons/analytics.svg"
        heading=${r("Category stats")}
        @effwerk-close=${s=>{s.target===s.currentTarget&&(s.stopPropagation(),d.closeTo(this.base))}}
        .menu=${o.can("demo.export")&&this.#e.length?[{value:"export",label:r("Export to Excel (the current totals)")}]:[]}
        @effwerk-menu=${s=>{s.target===s.currentTarget&&(s.stopPropagation(),s.detail.value==="export"&&this.#u())}}
      >
      ${e?i`<effwerk-table-card class="report">
            ${this.#y()}
            <p>${r("Totals by category (archived and deleted items are not included).")}</p>
            <div class="charts">${this.#f("bar")}${this.#f("donut")}</div>
            <p>${r("Items by expiry date (the darker, the sooner they expire).")}</p>
            <div class="charts">${this.#g()}</div>
          </effwerk-table-card>`:c}
      <effwerk-table-card class="list" ?blank=${!e} ?loading=${!this.#t}>
        ${this.#i.button()}
        <!-- 卡片模式（没选过时 stack="auto"）：窄了换成一行一张卡；卡里的内容由 stackItem 自己画（demo-stats-card），
             示范「项目自己画卡里的内容」（DESIGN §7.9「一行一张卡」；条目列表用的是框架默认的卡） -->
        <effwerk-table
          variant="card"
          data-view=${this.#i.name}
          stack=${this.#i.stack}
          aria-label=${r("Category stats")}
          page-size="0"
          empty-text=${this.#t?r("No data yet"):r("Loading data…")}
          ?busy=${!this.#t}
          failed=${this.#a?this.#e.length?r("Loading failed, the rows below are from the previous load."):r("Loading failed."):""}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#m()}}
          .columns=${g(u,t)}
          .rows=${this.#e}
          .cell=${N}
          .stackItem=${s=>i`<demo-stats-card .row=${s} .seesPrice=${t}></demo-stats-card>`}
        ></effwerk-table>
      </effwerk-table-card>
      </effwerk-page>
    `}}customElements.get("demo-item-stats")||customElements.define("demo-item-stats",O);export{O as DemoItemStats};
