/*! © 2026 effwerk · build d87327b947dd0495 */
import{LitElement as l,css as c,html as i,nothing as a}from"../../../lit.js";import{tokens as d}from"../../../components/theme.js";import{source as p,subscribe as f,unsubscribe as m}from"../../../utils/i18n.js";import{statsListCell as r,STATS_COLUMNS as u}from"../service/demoschema.js";const x=p("demo"),e=s=>u.find(t=>t.key===s);class g extends l{static properties={row:{attribute:!1},seesPrice:{attribute:!1}};static styles=[d,c`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }

      /* 第一行：分类名在左、条目数在右（同框架默认卡上的标题和关键数字：15、不加粗） */
      .top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        font-size: 15px;
        line-height: 22px;
      }
      .count {
        flex: none;
        color: var(--effwerk-text-muted);
        font-size: 14px;
      }
      .count strong {
        margin-left: 5px;
        color: var(--effwerk-text);
        font-size: 15px;
        font-weight: normal;
      }

      /* 第二行：总数量、总金额两端对齐，字段名浅一档 */
      .totals {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 5px 20px;
        margin: 0;
        font-size: 14px;
        line-height: 20px;
      }
      .totals div {
        display: flex;
        gap: 10px;
      }
      dt {
        color: var(--effwerk-text-muted);
      }
      dd {
        margin: 0;
      }
    `];constructor(){super(),this.row=null,this.seesPrice=!1}connectedCallback(){super.connectedCallback(),f(this)}disconnectedCallback(){super.disconnectedCallback(),m(this)}render(){const t=this.row;if(!t)return a;const o=n=>i`<div><dt>${e(n).label}</dt><dd>${r(e(n),t)}</dd></div>`;return i`
      <div class="top">
        <span>${r(e("category"),t)}</span>
        <span class="count">${x("Items")}<strong>${t.items}</strong></span>
      </div>
      <dl class="totals">
        ${o("qty")}
        ${this.seesPrice?o("amount"):a}
      </dl>
    `}}customElements.get("demo-stats-card")||customElements.define("demo-stats-card",g);export{g as DemoStatsCard};
