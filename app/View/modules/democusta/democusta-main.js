/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import{LitElement as r,css as o,html as c}from"../../lit.js";import{tokens as n}from"../../components/theme.js";import{source as d,subscribe as u,unsubscribe as m}from"../../utils/i18n.js";import{displayMoney as p}from"../../utils/money.js";import*as a from"../../service/router.js";import{TableView as f}from"../../service/tableview.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";const t=d("democusta"),b=Object.freeze([{id:"A-2026-0112",day:"2026-11-20",paid:!1,cent:1284050},{id:"A-2026-0108",day:"2026-11-06",paid:!0,cent:372900},{id:"A-2026-0097",day:"2026-10-23",paid:!0,cent:2016e3},{id:"A-2026-0090",day:"2026-10-09",paid:!0,cent:98500}]);class h extends r{#e=new f(this,"democusta.bills");static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[n,o`
      :host {
        display: block;
      }
    `];connectedCallback(){super.connectedCallback(),u(this)}disconnectedCallback(){super.disconnectedCallback(),m(this)}willUpdate(i){i.has("route")&&(this.route?.segments?.length??0)>0&&a.replace(a.withQuery(this.tab.path))}render(){const i=(this.route?.query?.get("q")??"").slice(0,100),s=i.toLocaleLowerCase(),l=b.filter(e=>!s||e.id.toLocaleLowerCase().includes(s));return c`
      <effwerk-table-card flat>
        <effwerk-filter
          slot="head"
          no-panel
          count=${l.length}
          searchable
          search=${i}
          @effwerk-search=${e=>{e.stopPropagation(),a.replace(a.withQuery(null,{q:e.detail.value}))}}
        ></effwerk-filter>
        ${this.#e.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#e.name}
          stack=${this.#e.stack}
          aria-label=${t("Bills")}
          page-size="0"
          .columns=${[{key:"id",label:t("Bill number"),width:"1fr"},{key:"day",label:t("Date"),width:"130px",type:"date"},{key:"status",label:t("Status"),width:"120px",stack:"tag"},{key:"amount",label:t("Amount"),width:"150px",align:"end"}]}
          .rows=${l.map(e=>({id:e.id,day:e.day,status:e.paid?t("Paid"):t("Unpaid"),amount:p(e.cent)}))}
          empty-text=${t("No matching bills")}
          ?clear-filters=${!!i}
          @effwerk-clear-filters=${e=>{e.stopPropagation(),a.replace(a.withQuery(null,{q:""}))}}
        ></effwerk-table>
      </effwerk-table-card>
    `}}customElements.get("democusta-main")||customElements.define("democusta-main",h);export{h as DemocustaMain};
