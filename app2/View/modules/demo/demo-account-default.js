/*! © 2026 effwerk · build f1d9224574deef0a */
import{LitElement as a,css as l,html as n,nothing as c}from"../../lit.js";import{tokens as h}from"../../components/theme.js";import{stateChanged as r}from"../../utils/state.js";import{Lifetime as f}from"../../utils/lifetime.js";import{source as u,subscribe as d,unsubscribe as m}from"../../utils/i18n.js";import*as o from"../../service/api.js";import{CATEGORY_LABEL as p,label as g}from"./service/demoenums.js";import{categoriesInOrder as y}from"./service/demooptions.js";import"../../components/effwerk-page.js";import"../../components/effwerk-form.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-select.js";const i=u("demo");class b extends a{static properties={userId:{attribute:!1},account:{attribute:!1}};static styles=[h,l`
      :host {
        display: contents;
      }
      .muted {
        color: var(--effwerk-text-muted);
        font-size: 13px;
      }
      effwerk-select {
        --effwerk-select-height: 42px;
      }
    `];#a=void 0;get#t(){return this.#a}set#t(t){const e=this.#a;this.#a=t,r(this,"#category",e,t)}#l="";get#o(){return this.#l}set#o(t){const e=this.#l;this.#l=t,r(this,"#failed",e,t)}#c=!1;get#e(){return this.#c}set#e(t){const e=this.#c;this.#c=t,r(this,"#busy",e,t)}#h=null;get#s(){return this.#h}set#s(t){const e=this.#h;this.#h=t,r(this,"#result",e,t)}#f=!1;get#i(){return this.#f}set#i(t){const e=this.#f;this.#f=t,r(this,"#loading",e,t)}#u=new f;#r=0;#d=o.submission();#n=null;constructor(){super(),this.userId=null,this.account=null}connectedCallback(){super.connectedCallback(),this.#u.start(),d(this)}disconnectedCallback(){super.disconnectedCallback(),this.#u.stop(),m(this)}willUpdate(t){t.has("userId")&&this.userId&&this.#m()}async#m(){const t=++this.#r;this.#i=!0,this.#o="";try{const e=await o.get(`/demo/defaults/${encodeURIComponent(this.userId)}`,void 0,{signal:this.#u.signal});if(t!==this.#r)return;this.#t=e.category??null}catch(e){if(t!==this.#r||e?.name==="AbortError"||e instanceof o.ApiError&&(e.status===401||e.code===40102))return;this.#o=i("Loading failed.")}finally{t===this.#r&&(this.#i=!1)}}async#g(t){if(t.stopPropagation(),this.#e)return;const e=t.detail.values.category||null;this.#n!==null&&this.#n!==e&&this.#d.fresh(),this.#n=e,this.#e=!0,this.#s=null;try{const s=await o.put(`/demo/defaults/${encodeURIComponent(this.userId)}`,{category:e},{idempotencyKey:this.#d.key});this.#p(),this.#t=s.category??null,this.#s={text:i("Saved"),ok:!0}}catch(s){if(s instanceof o.ApiError&&s.status>=400&&s.status<500&&this.#p(),s instanceof o.ApiError&&(s.status===401||s.code===40102))return;this.#s={text:s instanceof o.ApiError&&s.unknown?i("The result is unknown, please refresh to check"):s?.message??i("The operation failed"),ok:!1}}finally{this.#e=!1}}#p(){this.#d.fresh(),this.#n=null}render(){const t=this.#t!==void 0,e=[{value:"",label:i("Do not set")},...y().map(s=>({value:s,label:g(p,s)}))];return n`
      <effwerk-page open level="2" width="400" icon="/icons/article.svg" heading=${i("Default category for new items")}
        ?busy=${this.#i}
        failed=${this.#i?"":this.#o}
        @effwerk-retry=${s=>{s.stopPropagation(),this.#m()}}>
        <div class="muted">${i("When @{name} creates an item, this category is chosen in advance; it can still be changed.",{name:this.account?.name||this.account?.email||""})}</div>
        ${t?n`<effwerk-form
              floating
              submit-label=${i("Save")}
              submitting-label=${i("Saving…")}
              ?submitting=${this.#e}
              .result=${this.#s}
              .pristineKey=${this.#t}
              @effwerk-form-submit=${s=>{this.#g(s)}}
            >
              <effwerk-fieldset columns="1">
                <effwerk-select name="category" label=${i("Category")} .options=${e} .value=${this.#t??""}></effwerk-select>
              </effwerk-fieldset>
            </effwerk-form>`:c}
      </effwerk-page>
    `}}customElements.get("demo-account-default")||customElements.define("demo-account-default",b);export{b as DemoAccountDefault};
