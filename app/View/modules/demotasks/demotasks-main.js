/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as m,css as w,html as c,nothing as k}from"../../lit.js";import{tokens as b}from"../../components/theme.js";import{source as g,subscribe as $,unsubscribe as y}from"../../utils/i18n.js";import*as r from"../../service/router.js";import{TableView as v}from"../../service/tableview.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-page.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-readout.js";import{TASKS as n,TASK_STATUS as u,matches as S}from"./service/demotasksdata.js";const a=g("demotasks"),d=i=>u.find(t=>t.value===i)?.label??i;class T extends m{#e=new v(this,"demotasks.tasks");static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[b,w`
      :host {
        display: block;
      }
    `];connectedCallback(){super.connectedCallback(),$(this)}disconnectedCallback(){super.disconnectedCallback(),y(this)}#a="";willUpdate(t){if(!t.has("route"))return;const s=this.route?.segments??[];(s.length>1||s.length===1&&!n.some(l=>l.id===s[0]))&&r.replace(r.withQuery(this.tab.path))}updated(){const t=a("Settings are in the ⋮ menu");t!==this.#a&&(this.#a=t,this.dispatchEvent(new CustomEvent("main-header-controls",{bubbles:!0,composed:!0,detail:{text:t}})))}get#s(){const t=this.route?.query,s=t?.get("status")??"";return{status:u.some(l=>l.value===s)?s:"",q:(t?.get("q")??"").slice(0,100)}}#t(t){r.replace(r.withQuery(null,t))}#r(t){r.go(r.withQuery(`${this.tab.path}/${t}`))}#l(t){t.target===t.currentTarget&&(t.stopPropagation(),r.closeTo(r.withQuery(this.tab.path)))}render(){const{status:t,q:s}=this.#s,l=n.filter(e=>S(s,e.title,e.owner)),f=l.filter(e=>!t||e.status===t),p=[{key:"status",label:a("Status"),value:t,options:[{value:"",label:a("All statuses"),count:l.length},...u.map(e=>({value:e.value,label:e.label,color:e.color,count:l.filter(h=>h.status===e.value).length}))]}],o=n.find(e=>e.id===this.route?.segments?.[0]);return c`
      <effwerk-table-card flat>
        <effwerk-filter
          slot="head"
          no-panel
          count=${f.length}
          searchable
          search=${s}
          .groups=${p}
          @effwerk-change=${e=>{e.stopPropagation(),this.#t({[e.detail.key]:e.detail.value})}}
          @effwerk-search=${e=>{e.stopPropagation(),this.#t({q:e.detail.value})}}
        ></effwerk-filter>
        ${this.#e.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#e.name}
          stack=${this.#e.stack}
          aria-label=${a("Tasks")}
          openable
          page-size="0"
          .columns=${[{key:"title",label:a("Task"),width:"1fr"},{key:"owner",label:a("Owner"),width:"150px"},{key:"due",label:a("Due date"),width:"130px",type:"date"},{key:"status",label:a("Status"),width:"130px"}]}
          .rows=${f.map(e=>({id:e.id,title:e.title,owner:e.owner,due:e.due,status:d(e.status)}))}
          empty-text=${a("No matching tasks")}
          ?clear-filters=${!!(t||s)}
          @effwerk-clear-filters=${e=>{e.stopPropagation(),this.#t({status:"",q:""})}}
          @effwerk-pick=${e=>{e.stopPropagation(),this.#r(e.detail.row.id)}}
        ></effwerk-table>
      </effwerk-table-card>
      ${o?c`<effwerk-page open level="1" width="600" icon="/icons/article.svg" heading=${o.title} @effwerk-close=${this.#l}>
            <!-- 只读详情（这一屏不会变成可编辑）：值用 effwerk-readout，不用 effwerk-input readonly；长说明 multiline、占满一行；面板里只有这一组，不写组名（不画框，RULES §4 版式第 6 条） -->
            <effwerk-fieldset columns="3">
              <effwerk-readout label=${a("Owner")} .value=${o.owner}></effwerk-readout>
              <effwerk-readout label=${a("Due date")} type="date" .value=${o.due}></effwerk-readout>
              <effwerk-readout label=${a("Status")} .value=${d(o.status)}></effwerk-readout>
              <effwerk-readout label=${a("Description")} multiline .value=${o.note} style="grid-column: span 3"></effwerk-readout>
            </effwerk-fieldset>
          </effwerk-page>`:k}
    `}}customElements.get("demotasks-main")||customElements.define("demotasks-main",T);export{T as DemotasksMain};
