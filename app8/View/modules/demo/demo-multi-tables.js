/*! © 2026 effwerk · build 81c8706c99dc8604 */
import{LitElement as f,css as b,html as u}from"../../lit.js";import{tokens as d}from"../../components/theme.js";import{source as p,subscribe as k,unsubscribe as w}from"../../utils/i18n.js";import*as l from"../../service/router.js";import{TableView as h,barStyles as m}from"../../service/tableview.js";import"../../components/effwerk-page.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-readout.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";const e=p("demo"),s={code:"I0000009",name:"Grid-Tied Inverter",customer:"RD238",qty:"231",pallets:"21",batches:"4"},y=[{id:"B25000000405",batch:"B25000000405",expiry:"",pallets:"12",qty:"159"},{id:"B25000009702",batch:"B25000009702",expiry:"",pallets:"7",qty:"64"},{id:"B26000015806",batch:"B26000015806",expiry:"2027-06-30",pallets:"1",qty:"5"},{id:"B26000016519",batch:"B26000016519",expiry:"",pallets:"1",qty:"3"}],g=[["AB8/B",1,1],["RD07-A-006X",1,5],["SV5 DG062A",1,8],["SV5 DH094B",1,12],["SV5 DL102D",1,16],["SV5 DL105E",1,16],["SV5 DL107E",1,16],["SV5 DM011A",2,32],["SV5 DM014C",3,41],["SV5 DN020B",9,82]].map(([o,t,r])=>({id:o,location:o,pallets:String(t),qty:String(r)})),$=[{key:"batch",get label(){return e("Batch")},width:"1fr",min:"150px"},{key:"expiry",get label(){return e("Expiry date")},width:"130px",type:"date",align:"center",stack:"tag"},{key:"pallets",get label(){return e("Pallets")},width:"100px",align:"center"},{key:"qty",get label(){return e("Quantity")},width:"100px",align:"end",stack:"key"}],B=[{key:"location",get label(){return e("Location")},width:"1fr",min:"150px"},{key:"pallets",get label(){return e("Pallets")},width:"100px",align:"center"},{key:"qty",get label(){return e("Quantity")},width:"100px",align:"end",stack:"key"}];function c(o,...t){if(!o)return!0;const r=o.toLocaleLowerCase();return t.some(i=>String(i??"").toLocaleLowerCase().includes(r))}class S extends f{static properties={route:{attribute:!1},base:{attribute:!1}};static styles=[d,m,b`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
      p {
        margin: 0;
        font-size: 13px;
        color: var(--effwerk-text-muted);
      }
    `];#t=new h(this,"demo.stock");connectedCallback(){super.connectedCallback(),k(this)}disconnectedCallback(){super.disconnectedCallback(),w(this)}willUpdate(t){t.has("route")&&this.route?.segments?.length&&l.replace(this.base)}get#a(){return(this.route?.query?.get("q")??"").slice(0,100)}#e=t=>{t.stopPropagation(),l.replace(l.withQuery(null,{q:""}))};render(){const t=this.#a,r=this.#t,i=y.filter(a=>c(t,a.batch)),n=g.filter(a=>c(t,a.location));return u`
      <effwerk-page
        open
        level="1"
        width="760"
        icon="/icons/article.svg"
        heading=${e("Multiple tables")}
        @effwerk-close=${a=>{a.target===a.currentTarget&&(a.stopPropagation(),l.closeTo(l.DASHBOARD))}}
      >
        <p>${e("Controls shared by several tables go into a toolbar above them: the keyword searches both tables, and the last button switches both between cards and a list.")}</p>

        <!-- 只读详情：值用 effwerk-readout；面板里只有这一组字段，不写组名（RULES §4 版式第 6 条） -->
        <effwerk-fieldset columns="3">
          <effwerk-readout label=${e("Item code")} .value=${s.code}></effwerk-readout>
          <effwerk-readout label=${e("Description")} .value=${s.name}></effwerk-readout>
          <effwerk-readout label=${e("Customer")} .value=${s.customer}></effwerk-readout>
          <effwerk-readout label=${e("Total quantity")} .value=${s.qty}></effwerk-readout>
          <effwerk-readout label=${e("Pallets")} .value=${s.pallets}></effwerk-readout>
          <effwerk-readout label=${e("Batches")} .value=${s.batches}></effwerk-readout>
        </effwerk-fieldset>

        <!-- 多表工具条（DESIGN §7.9「多表工具条」）：两张表共用的控件；切换按钮排在最后、不带 slot -->
        <div class="table-bar" role="toolbar" aria-label=${e("Stock by batch and by location")}>
          <!-- 只有关键字：不给 count（几张表各有各的条数），没有筛选面板（no-panel） -->
          <effwerk-filter
            no-panel
            searchable
            search=${t}
            @effwerk-search=${a=>{a.stopPropagation(),l.replace(l.withQuery(null,{q:a.detail.value}))}}
          ></effwerk-filter>
          ${r.button({slot:""})}
        </div>
        <effwerk-table-card label=${e("By batch")}>
          <effwerk-table
            variant="card"
            data-view=${r.name}
            stack=${r.stack}
            aria-label=${e("By batch")}
            page-size="0"
            .columns=${$}
            .rows=${i}
            empty-text=${e("No matching batches")}
            ?clear-filters=${!!t}
            @effwerk-clear-filters=${this.#e}
          ></effwerk-table>
        </effwerk-table-card>
        <effwerk-table-card label=${e("By location")}>
          <effwerk-table
            variant="card"
            data-view=${r.name}
            stack=${r.stack}
            aria-label=${e("By location")}
            page-size="0"
            .columns=${B}
            .rows=${n}
            empty-text=${e("No matching locations")}
            ?clear-filters=${!!t}
            @effwerk-clear-filters=${this.#e}
          ></effwerk-table>
        </effwerk-table-card>
      </effwerk-page>
    `}}customElements.get("demo-multi-tables")||customElements.define("demo-multi-tables",S);export{S as DemoMultiTables};
