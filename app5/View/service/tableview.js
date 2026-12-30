/*! © 2026 effwerk · build 2b292e477a21e458 */
import{css as u,html as n,nothing as i}from"../lit.js";import*as c from"./session.js";import{T as a}from"../utils/i18n.js";import"../components/effwerk-icon-button.js";import"../components/effwerk-popover.js";import"../components/effwerk-toggles.js";const l=new Map,f=e=>`effkader.view.${e}:${c.personal()?.user?.id??""}`,h=e=>`effkader.view.${e}.compact:${c.personal()?.user?.id??""}`;function d(e){let t=l.get(e)??null;try{t=localStorage.getItem(e)??t}catch{}return t}function p(e,t){l.set(e,t);try{localStorage.setItem(e,t)}catch{}}function w(e){const t=d(f(e));return t==="card"||t==="list"?t:null}function m(e,t){p(f(e),t)}function b(e){const t=d(h(e));return t==="1"?!0:t==="0"?!1:null}function g(e,t){p(h(e),t?"1":"0")}function k(e){return e==="card"?"on":e==="list"?"":"auto"}class q{#e;#t=null;#s=[];#o=!1;#r;constructor(t,r,{fixed:s,compact:o=!1}={}){if(s!==void 0&&s!=="card")throw new Error(`TableView: fixed 只能是 'card'（${r}）`);if(typeof o!="boolean")throw new Error(`TableView: compact 只能是 true / false（${r}）`);this.#e=t,this.name=r,this.#r=s==="card",this.view=this.#r?"card":w(r),this.compact=this.#r?o:b(r)??o,t.addController(this)}get stack(){return k(this.view)}get stacked(){return this.#o}hostUpdated(){const t=[...this.#e.renderRoot?.querySelectorAll(`effwerk-table[data-view="${this.name}"]`)??[]];for(const s of t)s.stackCompact!==this.compact&&(s.stackCompact=this.compact);if(this.#r||t.length===this.#s.length&&t.every((s,o)=>s===this.#s[o])||(this.#t?.disconnect(),this.#t=null,this.#s=t,!t.length))return;const r=()=>{const s=t.some(o=>o.hasAttribute("stacked"));s!==this.#o&&(this.#o=s,this.#e.requestUpdate())};this.#t=new MutationObserver(r);for(const s of t)this.#t.observe(s,{attributeFilter:["stacked"]});r()}hostDisconnected(){this.#t?.disconnect(),this.#t=null,this.#s=[]}button({slot:t="head"}={}){if(this.#r)return i;const r=this.#o;return n`${this.#i(t,r)}${r?this.#a(t):i}`}#i(t,r){return n`<effwerk-icon-button
      slot=${t||i}
      tone="quiet"
      size="38"
      icon=${r?"/icons/table_rows_header.svg":"/icons/view_agenda.svg"}
      label=${r?a("Show as a list"):a("Show as cards")}
      @click=${()=>{this.view=r?"list":"card",m(this.name,this.view),this.#e.requestUpdate()}}
    ></effwerk-icon-button>`}#a(t){return n`<effwerk-popover slot=${t||i} placement="cover-end">
      <effwerk-icon-button slot="anchor" tone="quiet" size="38" icon="/icons/view_column.svg" label=${a("Custom fields")}></effwerk-icon-button>
      <div style="padding: 10px">
        <effwerk-toggles
          .items=${[{key:"compact",label:a("Compact cards"),checked:this.compact}]}
          @effwerk-toggle=${r=>{r.stopPropagation(),this.compact=r.detail.checked,g(this.name,this.compact),this.#e.requestUpdate()}}
        ></effwerk-toggles>
      </div>
    </effwerk-popover>`}}const S=u`
  .table-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    padding: 5px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
  }
`;export{q as TableView,S as barStyles,w as load,b as loadCompact,m as save,g as saveCompact,k as stackOf};
