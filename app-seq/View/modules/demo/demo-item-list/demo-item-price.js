/*! © 2026 effwerk · build 02df18704e5b2641 */
import{LitElement as u,css as m,html as n,nothing as o}from"../../../lit.js";import{tokens as g}from"../../../components/theme.js";import{stateChanged as r}from"../../../utils/state.js";import{source as b,subscribe as k,unsubscribe as w}from"../../../utils/i18n.js";import*as l from"../../../service/api.js";import*as v from"../../../service/toast.js";import{TableView as y}from"../../../service/tableview.js";import*as f from"./demoitemapi.js";import{displayMoney as $,parseCent as x,parseInput as p,toInput as h}from"../../../utils/money.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-checkbox.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-button.js";const i=b("demo"),S=[{key:"code",get label(){return i("Code")},width:"170px"},{key:"from",get label(){return i("Old price")},width:"130px",align:"end"},{key:"to",get label(){return i("New price")},width:"130px",align:"end"}],C=(a,e)=>a.key==="code"?e.code:e[a.key]?$(x(e[a.key])):"";class P extends u{static properties={ids:{attribute:!1},level:{type:Number}};static styles=[g,m`
      :host {
        display: contents;
      }

      /* 面板里的竖向间距由 effwerk-page 的 .content gap（15）给：这里不写 margin（写了就是 15 + 15） */
      p {
        margin: 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--effwerk-text-muted);
      }

      /* 说明 + 按钮的小方框：里面的竖排间距自己给（这里不是 effwerk-page 的 .content，没有那套 gap） */
      .box {
        display: flex;
        flex-direction: column;
        gap: 15px;
        padding: 15px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        font-size: 13px;
        line-height: 20px;
      }

      /* 说明铺满，按钮按自己的宽度 */
      .box effwerk-button {
        align-self: flex-start;
      }
    `];#h=new y(this,"demo.price.preview");#c=!1;get#e(){return this.#c}set#e(e){const t=this.#c;this.#c=e,r(this,"#busy",t,e)}#d=!1;get#s(){return this.#d}set#s(e){const t=this.#d;this.#d=e,r(this,"#applying",t,e)}#f=null;get#t(){return this.#f}set#t(e){const t=this.#f;this.#f=e,r(this,"#result",t,e)}#p={};get#r(){return this.#p}set#r(e){const t=this.#p;this.#p=e,r(this,"#fields",t,e)}#u=null;get#n(){return this.#u}set#n(e){const t=this.#u;this.#u=e,r(this,"#preview",t,e)}#m=null;get#i(){return this.#m}set#i(e){const t=this.#m;this.#m=e,r(this,"#decision",t,e)}#g=!1;get#o(){return this.#g}set#o(e){const t=this.#g;this.#g=e,r(this,"#forceAsk",t,e)}#w=!1;#v=!1;#a="";#b=l.submission();#l=null;constructor(){super(),this.ids=[],this.level=0}connectedCallback(){super.connectedCallback(),k(this)}disconnectedCallback(){super.disconnectedCallback(),w(this)}#C(){this.dispatchEvent(new CustomEvent("demo-price-close",{bubbles:!0,composed:!0}))}#y(){const e=String(this.#a??"").trim();return{ids:this.ids,rate:e&&p(e),skipArchived:this.#w,force:this.#v}}#$(){const e=String(this.#a??"").trim();return!e||p(e)!==null?!1:(this.#r={rate:i("@{label} is not a valid number, for example @{example}",{label:i("Price change"),example:h("-3.5")})},!0)}async#k(e){if(e?.stopPropagation(),!this.#e&&(e?.detail?.values&&(this.#a=e.detail.values.rate??""),!this.#$())){this.#e=!0,this.#t=null,this.#r={},this.#n=null;try{const t=await f.bulkPrice(this.#y(),{dryRun:!0});if(t?.needsDecision){this.#i=t.needsDecision,this.#t={text:i("Some items are archived, decide how to handle them first"),ok:!1};return}this.#i=null,this.#n={changes:t?.changes??[],skipped:t?.skipped??0,warnings:t?.warnings??[]}}catch(t){this.#S(t)}finally{this.#e=!1}}}async#P(){if(this.#e||this.#$())return;this.#e=!0,this.#s=!0,this.#t=null;const e=this.#y(),t=JSON.stringify(e);this.#l!==null&&this.#l!==t&&this.#b.fresh(),this.#l=t;try{const s=await f.bulkPrice(e,{idempotencyKey:this.#b.key});if(this.#x(),s?.needsDecision){this.#i=s.needsDecision,this.#t={text:i("Some items are archived, decide how to handle them first"),ok:!1};return}const c=(s.warnings??[]).join("; "),d=i("@{n} item repriced",{n:s.updated,plural:"@{n} items repriced"});this.#n=null,v.info(c?i("@{done} (@{notes})",{done:d,notes:c}):d),this.dispatchEvent(new CustomEvent("demo-price-done",{bubbles:!0,composed:!0}))}catch(s){s instanceof l.ApiError&&s.status>=400&&s.status<500&&this.#x(),this.#S(s)}finally{this.#e=!1,this.#s=!1}}#x(){this.#b.fresh(),this.#l=null}#S(e){if(!(e instanceof l.ApiError)){this.#t={text:e?.message??i("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#t={text:i("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40951){this.#o=!0,this.#t={text:e.message,ok:!1};return}if(e.code===40001){const t=l.serverErrors(e,[{key:"rate",label:i("Price change")},{key:"ids",label:i("Item")}]);this.#r=t.fields,this.#t=t.result;return}this.#t={text:e.message,ok:!1}}}render(){const e=this.#n;return n`
      <effwerk-page
        open
        level=${this.level??0}
        width="480"
        icon="/icons/edit_document.svg"
        heading=${i("Bulk reprice")}
        @effwerk-close=${t=>{t.target===t.currentTarget&&(t.stopPropagation(),this.#C())}}
      >
        <p>${i("@{n} selected. The change is a percentage (can be negative); amounts are recalculated with the new price; items without a price are skipped.",{n:this.ids.length})}</p>
        <effwerk-form
          submit-label=${i("Preview")}
          submitting-label=${this.#s?i("Preview"):i("Calculating…")}
          ?submitting=${this.#e}
          allow-unchanged
          .result=${this.#t}
          @effwerk-form-submit=${t=>{this.#k(t)}}
        >
          <effwerk-input name="rate" label=${i("Price change (%)")} required help=${i("For example @{a} or @{b}",{a:h("5"),b:h("-3.5")})} .value=${this.#a} .error=${this.#r.rate??""}></effwerk-input>
        </effwerk-form>
        ${this.#i?n`<div class="box" role="status">
              <div>${i("@{n} of them are archived and cannot be repriced.",{n:this.#i.length})}</div>
              <effwerk-button
                color="outline"
                ?disabled=${this.#e}
                @click=${()=>{this.#w=!0,this.#i=null,this.#k()}}
              >${i("Skip these items and continue the preview")}</effwerk-button>
            </div>`:o}
        ${this.#o?n`<div class="box" role="status">
              <div>${i("The change exceeds 50% and will only be applied after you confirm.")}</div>
              <effwerk-button
                color="outline"
                ?disabled=${this.#e}
                @click=${()=>{this.#v=!0,this.#o=!1,this.#k()}}
              >${i("Confirm the change and preview again")}</effwerk-button>
            </div>`:o}
        ${e?n`
              ${(e.warnings??[]).length?n`<p role="note">${e.warnings.join("; ")}</p>`:o}
              <effwerk-table-card label=${i("Preview result")}>
                ${this.#h.button()}
                <effwerk-table
                  variant="card"
                  data-view=${this.#h.name}
                  stack=${this.#h.stack}
                  aria-label=${i("Preview result")}
                  page-size="20"
                  empty-text=${i("No items can be repriced")}
                  .columns=${S}
                  .cell=${C}
                  .rows=${e.changes??[]}
                ></effwerk-table>
              </effwerk-table-card>
              ${(e.changes??[]).length?n`<div class="box">
                    <div>${i("Submit when everything looks right; the price of @{n} items will change.",{n:e.changes.length})}</div>
                    <effwerk-button color="green" ?disabled=${this.#e} @click=${()=>{this.#P()}}>${this.#s?i("Submitting…"):i("Submit reprice")}</effwerk-button>
                  </div>`:o}
            `:o}
      </effwerk-page>
    `}}customElements.get("demo-item-price")||customElements.define("demo-item-price",P);export{P as DemoItemPrice};
