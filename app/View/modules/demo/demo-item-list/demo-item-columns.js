/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import{LitElement as g,css as $,html as a,keyed as v,nothing as n}from"../../../lit.js";import{tokens as y}from"../../../components/theme.js";import{stateChanged as c}from"../../../utils/state.js";import{source as x,subscribe as C,unsubscribe as E}from"../../../utils/i18n.js";import*as f from"../../../service/api.js";import*as S from"../../../service/session.js";import{TableView as L}from"../../../service/tableview.js";import*as T from"../service/democolumns.js";import{CARD_HEAD_ROLES as A,IMAGE_COLUMN as d,ITEM_COLUMNS as N,arrangeColumns as R,cardColumns as O,cellText as P,columnName as u,forPrices as M,isCardHead as p,listCell as _,prefOf as k}from"../service/demoschema.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-readout.js";import"../../../components/effwerk-checkbox.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-sort-list.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";const s=x("demo"),D=[{key:"name",get label(){return s("Column")}}],U=[{key:"name",get label(){return s("Field")}}],F={get title(){return s("Title")},get sub(){return s("Subtitle")},get tag(){return s("Tag")},get key(){return s("Key figure")}};class h extends g{static properties={view:{attribute:!1},pref:{attribute:!1},sample:{attribute:!1}};static styles=[y,$`
      :host {
        display: contents;
      }

      /* 说明文字不撑宽面板（面板按内容宽）：自己不占宽、铺满别的内容撑出来的宽，长句子在里面折行 */
      .muted {
        width: 0;
        min-width: 100%;
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }

      effwerk-select {
        --effwerk-select-height: 38px;
      }

      /* 竖排 flex 里单独摆的控件：按内容宽，不拉满一行（RULES §4 第 7 条） */
      effwerk-checkbox {
        align-self: flex-start;
      }
    `];#n=new L(this,"demo.columns.preview",{fixed:"card"});#h=[];get#e(){return this.#h}set#e(e){const i=this.#h;this.#h=e,c(this,"#shown",i,e)}#c=null;get#s(){return this.#c}set#s(e){const i=this.#c;this.#c=e,c(this,"#result",i,e)}#f=!1;get#t(){return this.#f}set#t(e){const i=this.#f;this.#f=e,c(this,"#compact",i,e)}#d=!1;#u=!1;get#i(){return this.#u}set#i(e){const i=this.#u;this.#u=e,c(this,"#busy",i,e)}#o=[];#m=f.submission();#a=null;#k=!1;constructor(){super(),this.view="list",this.pref=null,this.sample=null}connectedCallback(){super.connectedCallback(),C(this)}disconnectedCallback(){super.disconnectedCallback(),E(this)}willUpdate(){this.#k||(this.#k=!0,this.#b(this.pref))}get#r(){return this.view==="card"}static choices(){return[d,...M(N,S.can("demo.price"))]}#p(){const e=h.choices();return this.#r?e.filter(i=>!p(i)):e}#w(e){return R(this.#p(),e).filter(i=>i.visible).map(i=>i.column)}#b(e){const i=this.#w(e);this.#o=i,this.#e=i,this.#d=this.#r&&e?.compact===!0,this.#t=this.#d}#x(e){const i=k(this.#e,e);return this.#r&&this.#t?{...i,compact:!0}:i}#l(e){this.#s=null,this.#e=e}#C(){return!this.#d&&this.#w(null).map(e=>e.key).join()===this.#o.map(e=>e.key).join()}#g(e){return[...this.#e.filter(i=>i.optional),...e]}async#$(e){if(this.#i)return;const i=JSON.stringify(e);this.#a!==null&&this.#a!==i&&this.#m.fresh(),this.#a=i,this.#i=!0,this.#s=null;try{const r=await T.save(this.view,e,this.#m.key);this.#v(),this.#b(r);const o=this.#r?s("Restored to the default fields"):s("Restored to the default columns");this.#s={text:e===null?o:s("Saved"),ok:!0},this.dispatchEvent(new CustomEvent("demo-columns-change",{detail:{view:this.view,pref:r},bubbles:!0,composed:!0}))}catch(r){if(r instanceof f.ApiError&&r.status>=400&&r.status<500&&this.#v(),r instanceof f.ApiError&&(r.status===401||r.code===40102))return;this.#s={text:r instanceof f.ApiError&&r.unknown?s("The result is unknown, please refresh to check"):r?.message??s("The operation failed"),ok:!1}}finally{this.#i=!1}}#v(){this.#m.fresh(),this.#a=null}#E(){this.dispatchEvent(new CustomEvent("demo-columns-close",{bubbles:!0,composed:!0}))}#S(){if(!this.sample)return n;const e=O(h.choices(),k(this.#e,this.#p()));return a`
      <effwerk-table-card label=${s("Card preview")}>
        <effwerk-table
          variant="card"
          data-view=${this.#n.name}
          stack=${this.#n.stack}
          aria-label=${s("Card preview")}
          ?stack-compact=${this.#t}
          .columns=${e}
          .rows=${[this.sample]}
          .cell=${_}
        ></effwerk-table>
        ${this.#n.button()}
      </effwerk-table-card>
    `}#L(){const e=h.choices().filter(p),i=A.map(o=>e.find(m=>m.stack===o)).filter(Boolean),r=this.sample;return a`
      <effwerk-fieldset label=${s("Card header")} columns="2">
        ${i.map(o=>a`<effwerk-readout label=${F[o.stack]} hint=${u(o)} .value=${r?P(o,r):""}></effwerk-readout>
            ${o.stackNote&&!this.#t?a`<effwerk-readout label=${s("Additional info")} hint=${o.stackNoteLabel??""} .value=${r?o.stackNote(r):""}></effwerk-readout>`:n}`)}
      </effwerk-fieldset>
    `}#y(){return a`<effwerk-checkbox
      label=${s("Show images")}
      ?disabled=${this.#i}
      .checked=${this.#e.includes(d)}
      @effwerk-change=${e=>{e.stopPropagation();const i=this.#e.filter(r=>r!==d);this.#l(e.detail.checked?[d,...i]:i)}}
    ></effwerk-checkbox>`}render(){const e=this.#r,i=this.#C()?[]:[e?{value:"reset",label:s("Restore default fields"),confirm:s("Restore the default fields?"),confirmColor:"green"}:{value:"reset",label:s("Restore default columns"),confirm:s("Restore the default columns?"),confirmColor:"green"}],r=this.#p(),o=r.filter(t=>!t.optional&&!this.#e.includes(t)),m=this.#e.filter(t=>!t.optional).map(t=>({key:t.key,column:t,fixed:!!t.fixed,required:!!t.required})),w=e?this.#t?s('In compact mode each card shows only the title, the subtitle and one summary line: the tag, the values of the fields below and the key figure, separated by "·"; numeric values are preceded by the field name. A long summary wraps between fields. Drag to change the order of the fields in the summary; click "+" to add a hidden field. This only affects the card view.'):s('The title, subtitle, tag, additional info and key figure at the top of the card are determined by the data. Drag to change the order of the fields in the card; click "+" to add a hidden field. This only affects the card view; the list columns are set separately.'):s('Drag to change the column order; click "+" to add a hidden column. Locked columns are fixed; columns without a delete button cannot be removed. This only affects the list view; the card fields are set separately.');return a`
      <effwerk-page
        open
        fit
        width="440"
        icon="/modules/demo/demo-item-list/view_column.svg"
        heading=${s(e?"Card fields":"List columns")}
        .menu=${i}
        @effwerk-menu=${t=>{t.stopPropagation(),t.detail.value==="reset"&&this.#$(null)}}
        @effwerk-close=${t=>{t.target===t.currentTarget&&(t.stopPropagation(),this.#E())}}
      >
        ${v(this.#o,a`
          <effwerk-form
            floating
            submit-label=${s("Save")}
            submitting-label=${s("Saving…")}
            ?submitting=${this.#i}
            .result=${this.#s}
            .pristineKey=${this.#o}
            .extra=${this.#e.map(t=>t.key).join()+(this.#t?"|compact":"")}
            @effwerk-form-submit=${t=>{t.stopPropagation(),this.#$(this.#x(r))}}
          >
            ${e?this.#S():n}
            <p class="muted">${w}</p>
            ${e?a`<effwerk-fieldset inline>
                  <effwerk-checkbox
                    label=${s("Compact mode")}
                    ?disabled=${this.#i}
                    .checked=${this.#t}
                    @effwerk-change=${t=>{t.stopPropagation(),this.#s=null,this.#t=t.detail.checked}}
                  ></effwerk-checkbox>
                  ${this.#y()}
                </effwerk-fieldset>`:this.#y()}
            ${e?this.#L():n}
            <effwerk-sort-list
              label=${e?this.#t?s("Fields in the summary"):s("Fields in the card"):s("Shown columns")}
              .columns=${e?U:D}
              .items=${m}
              .cell=${(t,l)=>u(l.column)}
              .removeMessage=${t=>s('Delete "@{name}"?',{name:u(t.column)})}
              @effwerk-reorder=${t=>{t.stopPropagation(),this.#l(this.#g(t.detail.items.map(l=>l.column)))}}
              @effwerk-remove=${t=>{t.stopPropagation(),this.#l(this.#g(t.detail.items.map(l=>l.column)))}}
            >
              ${o.length?a`<effwerk-select
                    slot="action"
                    icon="/icons/add_2.svg"
                    placeholder=""
                    aria-label=${s(e?"Add a field":"Add a column")}
                    .options=${o.map(t=>({value:t.key,label:u(t)}))}
                    .value=${""}
                    @effwerk-change=${t=>{t.stopPropagation();const l=o.find(b=>b.key===t.detail.value);l&&this.#l([...this.#e,l]),t.target.value=""}}
                  ></effwerk-select>`:n}
            </effwerk-sort-list>
          </effwerk-form>
        `)}
      </effwerk-page>
    `}}customElements.get("demo-item-columns")||customElements.define("demo-item-columns",h);export{h as DemoItemColumns};
