/*! © 2026 effwerk · build 2b292e477a21e458 */
import{LitElement as w,css as k,html as f,nothing as d}from"../../lit.js";import{tokens as $}from"../../components/theme.js";import{locale as y,source as v,subscribe as C,unsubscribe as T}from"../../utils/i18n.js";import*as a from"../../service/router.js";import{TableView as q}from"../../service/tableview.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-page.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-readout.js";import"../../components/effwerk-button.js";import{NOTES as c,NOTE_TAGS as u,matches as x}from"./service/demonotesdata.js";const r=v("demonotes"),p=s=>u.find(t=>t.value===s)?.label??s;class E extends w{#e=new q(this,"demonotes.notes");static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[$,k`
      :host {
        display: block;
      }

      /* 竖排 flex（effwerk-page 的内容区）里单独摆的按钮不拉满一行（RULES §4 版式第 7 条） */
      .item {
        align-self: flex-start;
      }
    `];connectedCallback(){super.connectedCallback(),C(this)}disconnectedCallback(){super.disconnectedCallback(),T(this)}willUpdate(t){if(!t.has("route"))return;const l=this.route?.segments??[];(l.length>1||l.length===1&&!c.some(o=>o.id===l[0]))&&a.replace(a.withQuery(this.tab.path))}get#r(){const t=this.route?.query,l=t?.get("tag")??"";return{tag:u.some(o=>o.value===l)?l:"",q:(t?.get("q")??"").slice(0,100)}}#t(t){a.replace(a.withQuery(null,t))}#l(t){t.target===t.currentTarget&&(t.stopPropagation(),a.closeTo(a.withQuery(this.tab.path)))}#a(t){return a.layerHref([t.itemId],{},"demo-item",{level:2})}#o(t){return!t.itemId||!a.canGo(this.#a(t))?d:f`<effwerk-button class="item" @click=${()=>a.go(this.#a(t))}>${r("View item")}</effwerk-button>`}render(){const{tag:t,q:l}=this.#r,o=c.filter(e=>x(l,e.title,e.body)),m=o.filter(e=>!t||e.tag===t),g=new Intl.Collator(y()),h=[...u].sort((e,n)=>g.compare(e.label,n.label)),b=[{key:"tag",label:r("Category"),value:t,options:[{value:"",label:r("All categories"),count:o.length},...h.map(e=>({value:e.value,label:e.label,count:o.filter(n=>n.tag===e.value).length}))]}],i=c.find(e=>e.id===this.route?.segments?.[0]);return f`
      <effwerk-table-card flat>
        <effwerk-filter
          slot="head"
          no-panel
          count=${m.length}
          searchable
          search=${l}
          .groups=${b}
          @effwerk-change=${e=>{e.stopPropagation(),this.#t({[e.detail.key]:e.detail.value})}}
          @effwerk-search=${e=>{e.stopPropagation(),this.#t({q:e.detail.value})}}
        ></effwerk-filter>
        ${this.#e.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#e.name}
          stack=${this.#e.stack}
          aria-label=${r("Notes")}
          openable
          page-size="0"
          .columns=${[{key:"title",label:r("Title"),width:"1fr"},{key:"tag",label:r("Category"),width:"140px"},{key:"day",label:r("Date"),width:"130px",type:"date"}]}
          .rows=${m.map(e=>({id:e.id,title:e.title,tag:p(e.tag),day:e.day}))}
          empty-text=${r("No matching notes")}
          ?clear-filters=${!!(t||l)}
          @effwerk-clear-filters=${e=>{e.stopPropagation(),this.#t({tag:"",q:""})}}
          @effwerk-pick=${e=>{e.stopPropagation(),a.go(a.withQuery(`${this.tab.path}/${e.detail.row.id}`))}}
        ></effwerk-table>
      </effwerk-table-card>
      ${i?f`<effwerk-page open level="1" width="600" icon="/icons/article.svg" heading=${i.title} @effwerk-close=${this.#l}>
            <!-- 只读详情（这一屏不会变成可编辑）：值用 effwerk-readout，不用 effwerk-input readonly；正文 multiline、占满一行；面板里只有这一组，不写组名（不画框，RULES §4 版式第 6 条） -->
            <effwerk-fieldset columns="2">
              <effwerk-readout label=${r("Category")} .value=${p(i.tag)}></effwerk-readout>
              <effwerk-readout label=${r("Date")} type="date" .value=${i.day}></effwerk-readout>
              <effwerk-readout label=${r("Content")} multiline .value=${i.body} style="grid-column: span 2"></effwerk-readout>
            </effwerk-fieldset>
            ${this.#o(i)}
          </effwerk-page>`:d}
    `}}customElements.get("demonotes-main")||customElements.define("demonotes-main",E);export{E as DemonotesMain};
