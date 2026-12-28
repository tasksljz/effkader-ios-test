/*! © 2026 effwerk · build 557e71d58af8e6b8 */
import{LitElement as S,css as E,html as c,nothing as b}from"../../lit.js";import{tokens as T}from"../../components/theme.js";import{locale as q,source as C,subscribe as P,unsubscribe as R}from"../../utils/i18n.js";import*as i from"../../service/router.js";import{TableView as k}from"../../service/tableview.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-readout.js";import{SETTINGS as p,SETTING_CATEGORY as g,matches as A}from"./service/demotasksdata.js";const a=C("demotasks"),h=o=>g.find(t=>t.value===o)?.label??o,w=o=>a(o?"Enabled":"Disabled"),L=["on","off"];function m(o){const t=p.find(s=>s.id===o[0])??null,l=t?.rules.find(s=>s.id===o[1])??null;return{setting:t,rule:l,valid:t?l?2:1:0}}class x extends S{#e=new k(this,"demotasks.settings");#t=new k(this,"demotasks.rules");static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[T,E`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
    `];connectedCallback(){super.connectedCallback(),P(this)}disconnectedCallback(){super.disconnectedCallback(),R(this)}willUpdate(t){if(!t.has("route"))return;const l=this.route?.segments??[],{valid:r}=m(l);l.length>r&&i.replace(i.layerHref(l.slice(0,r),this.route.query))}get#r(){const t=this.route?.query,l=t?.get("category")??"",r=t?.get("state")??"";return{category:g.some(s=>s.value===l)?l:"",state:L.includes(r)?r:"",q:(t?.get("q")??"").slice(0,100)}}#a(t){i.replace(i.layerHref(this.route.segments,{...this.#r,...t}))}#s(t,l){i.go(i.layerHref([...this.route.segments.slice(0,t),l],this.route.query))}#l(t,l){l.target===l.currentTarget&&(l.stopPropagation(),i.closeTo(t===1?this.base:i.layerHref(this.route.segments.slice(0,t-1),this.route.query)))}#o(){const{category:t,state:l,q:r}=this.#r,s=p.filter(e=>A(r,e.label,e.help)),f=e=>e.filter(n=>!t||n.category===t),u=e=>e.filter(n=>!l||l==="on"===n.on),d=u(f(s)),$=new Intl.Collator(q()),y=[...g].sort((e,n)=>$.compare(e.label,n.label)),v=[{key:"category",label:a("Category"),value:t,options:[{value:"",label:a("All categories"),count:u(s).length},...y.map(e=>({value:e.value,label:e.label,count:u(s).filter(n=>n.category===e.value).length}))]},{key:"state",label:a("Status"),value:l,options:[{value:"",label:a("All statuses"),count:f(s).length},{value:"on",label:a("Enabled"),color:"green",count:f(s).filter(e=>e.on).length},{value:"off",label:a("Disabled"),color:"grey",count:f(s).filter(e=>!e.on).length}]}];return c`
      <effwerk-table-card flat>
        <effwerk-filter
          slot="head"
          no-panel
          count=${d.length}
          searchable
          search=${r}
          .groups=${v}
          @effwerk-change=${e=>{e.stopPropagation(),this.#a({[e.detail.key]:e.detail.value})}}
          @effwerk-search=${e=>{e.stopPropagation(),this.#a({q:e.detail.value})}}
        ></effwerk-filter>
        ${this.#e.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#e.name}
          stack=${this.#e.stack}
          aria-label=${a("Settings")}
          openable
          page-size="0"
          .columns=${[{key:"label",label:a("Setting"),width:"1fr"},{key:"category",label:a("Category"),width:"140px"},{key:"state",label:a("Status"),width:"120px"}]}
          .rows=${d.map(e=>({id:e.id,label:e.label,category:h(e.category),state:w(e.on)}))}
          empty-text=${a("No matching settings")}
          ?clear-filters=${!!(t||l||r)}
          @effwerk-clear-filters=${e=>{e.stopPropagation(),this.#a({category:"",state:"",q:""})}}
          @effwerk-pick=${e=>{e.stopPropagation(),this.#s(0,e.detail.row.id)}}
        ></effwerk-table>
      </effwerk-table-card>
    `}render(){const{setting:t,rule:l}=m(this.route?.segments??[]);return c`
      <effwerk-page open level="1" width="700" icon="/icons/settings_24.svg" heading=${a("Settings")} @effwerk-close=${r=>this.#l(1,r)}>
        ${this.#o()}
      </effwerk-page>
      ${t?c`<effwerk-page open level="2" width="600" icon="/icons/article.svg" heading=${t.label} @effwerk-close=${r=>this.#l(2,r)}>
            <!-- 只读详情：值用 effwerk-readout（这一屏不会变成可编辑），说明 multiline、占满一行 -->
            <effwerk-fieldset label=${a("Basic information")} columns="2">
              <effwerk-readout label=${a("Category")} .value=${h(t.category)}></effwerk-readout>
              <effwerk-readout label=${a("Status")} .value=${w(t.on)}></effwerk-readout>
              <effwerk-readout label=${a("Description")} multiline .value=${t.help} style="grid-column: span 2"></effwerk-readout>
            </effwerk-fieldset>
            <!-- 表不套进 fieldset：组名写卡片的 label（RULES §4 版式第 2 条） -->
            <effwerk-table-card label=${a("Rules")}>
              <effwerk-filter slot="head" no-panel label=${a("Rules")} count=${t.rules.length}></effwerk-filter>
              ${this.#t.button()}
              <effwerk-table
                variant="card"
                data-view=${this.#t.name}
                stack=${this.#t.stack}
                aria-label=${a("Rules")}
                openable
                page-size="0"
                .columns=${[{key:"label",label:a("Rule"),width:"1fr"},{key:"value",label:a("Value"),width:"1fr"}]}
                .rows=${t.rules.map(r=>({id:r.id,label:r.label,value:r.value}))}
                @effwerk-pick=${r=>{r.stopPropagation(),this.#s(1,r.detail.row.id)}}
              ></effwerk-table>
            </effwerk-table-card>
          </effwerk-page>`:b}
      ${l?c`<effwerk-page open level="3" width="500" icon="/icons/article.svg" heading=${l.label} @effwerk-close=${r=>this.#l(3,r)}>
            <!-- 规则名已是这一层的标题，字段里不再写一遍 -->
            <effwerk-fieldset columns="1">
              <effwerk-readout label=${a("Setting")} .value=${t.label}></effwerk-readout>
              <effwerk-readout label=${a("Value")} .value=${l.value}></effwerk-readout>
            </effwerk-fieldset>
          </effwerk-page>`:b}
    `}}customElements.get("demotasks-settings")||customElements.define("demotasks-settings",x);export{x as DemotasksSettings};
