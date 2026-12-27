/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import{LitElement as d,css as h,html as o,nothing as c}from"../../../lit.js";import{tokens as f}from"../../../components/theme.js";import{stateChanged as a}from"../../../utils/state.js";import{Lifetime as m}from"../../../utils/lifetime.js";import{source as p,subscribe as y,unsubscribe as u}from"../../../utils/i18n.js";import*as n from"../../../service/api.js";import*as l from"../../../service/router.js";import*as g from"../../../service/session.js";import{displayMilliTrim as w,displayMoney as b,parseCent as k,parseMilli as $}from"../../../utils/money.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-chart.js";const i=p("demoreport"),x=[{key:"day",get label(){return i("Date")},width:"1fr",type:"date"},{key:"items",get label(){return i("New items")},width:"120px",align:"center"},{key:"qty",get label(){return i("Total quantity")},width:"160px",align:"end"},{key:"amount",get label(){return i("Total amount")},width:"180px",align:"end",price:!0}];function L(s,e){return s.key==="qty"?w($(e.qty)):s.key==="amount"?b(k(e.amount)):e[s.key]}class S extends d{static styles=[f,h`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }

      /* 图和表之间隔 15（同卡片头到表那条缝） */
      .daily {
        margin-bottom: 15px;
      }

      p {
        margin: 0;
        font-size: 13px;
        color: var(--effwerk-text-muted);
      }
    `];#r=new m;#s=!1;get#e(){return this.#s}set#e(e){const t=this.#s;this.#s=e,a(this,"#loaded",t,e)}#a=!1;get#i(){return this.#a}set#i(e){const t=this.#a;this.#a=e,a(this,"#failed",t,e)}#o=[];get#t(){return this.#o}set#t(e){const t=this.#o;this.#o=e,a(this,"#rows",t,e)}#n=[];get#l(){return this.#n}set#l(e){const t=this.#n;this.#n=e,a(this,"#daily",t,e)}#h="";#d=0;connectedCallback(){super.connectedCallback(),y(this),this.#r.start(),this.#c()}disconnectedCallback(){super.disconnectedCallback(),u(this),this.#r.stop()}async#c(){const e=++this.#d;this.#i=!1;try{const t=await n.get("/demoreport/created",void 0,{signal:this.#r.signal});if(e!==this.#d)return;this.#h=t.to,this.#l=t.daily,this.#t=t.rows,this.#e=!0}catch(t){if(e!==this.#d||t?.name==="AbortError"||t instanceof n.ApiError&&(t.status===401||t.code===40102))return;this.#i=!0,this.#e=!0}}render(){const e=this.#e&&this.#t.length>0,t=x.filter(r=>!r.price||g.can("demo.price"));return o`
      <effwerk-page
        open
        level="1"
        width="760"
        icon="/icons/analytics.svg"
        heading=${i("New items by day")}
        @effwerk-close=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),l.closeTo(l.DASHBOARD))}}
      >
        <p>${i("New items in the Demo over the last 30 days (later changes and deletions are not deducted).")}</p>
        <!-- 一条数据都没有（或还没取回来）时卡片给 blank，只剩空态那句话（RULES §4 版式第 1 条） -->
        <effwerk-table-card ?blank=${!e} ?loading=${!this.#e}>
          ${e?o`<effwerk-chart
                class="daily"
                type="bar"
                x-type="date"
                height="200"
                label=${i("New items by day")}
                .rows=${this.#l}
                .x=${r=>r.day}
                .series=${[{key:"items",label:i("New items")}]}
                .tone=${r=>r.day===this.#h?void 0:"muted"}
                .toneLabels=${{muted:i("Earlier days")}}
              ></effwerk-chart>`:c}
          <effwerk-table
            variant="card"
            aria-label=${i("New items by day")}
            page-size="0"
            empty-text=${this.#e?i("No new items in the last 30 days"):i("Loading data…")}
            ?busy=${!this.#e}
            failed=${this.#i?this.#t.length?i("Loading failed, the rows below are from the previous load."):i("Loading failed."):""}
            @effwerk-retry=${r=>{r.stopPropagation(),this.#c()}}
            .columns=${t}
            .rows=${this.#t}
            .cell=${L}
          ></effwerk-table>
        </effwerk-table-card>
      </effwerk-page>
    `}}customElements.get("demoreport-created")||customElements.define("demoreport-created",S);export{S as DemoreportCreated};
