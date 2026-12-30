/*! © 2026 effwerk · build d85259df2e530940 */
import{LitElement as w,css as y,html as h,nothing as f}from"../../lit.js";import{tokens as $}from"../../components/theme.js";import{stateChanged as a}from"../../utils/state.js";import{Lifetime as x}from"../../utils/lifetime.js";import{source as v,subscribe as S,unsubscribe as I}from"../../utils/i18n.js";import*as l from"../../service/api.js";import{CATEGORY as E,CATEGORY_LABEL as R,label as C}from"./service/demoenums.js";import{categoriesInOrder as q}from"./service/demooptions.js";import"../../components/effwerk-page.js";import"../../components/effwerk-form.js";import"../../components/effwerk-button.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as A}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";const p=[20,50,100],i=v("demo"),c=new WeakMap;async function m(u,e){c.has(e)||c.set(e,l.submission());try{const t=await l.put(u,{categories:[...e]},{idempotencyKey:c.get(e).key});return c.delete(e),t}catch(t){throw t instanceof l.ApiError&&t.status>=400&&t.status<500&&c.delete(e),t}}const g=u=>Object.values(E).filter(e=>u.has(e));class d extends w{static properties={userId:{attribute:!1},account:{attribute:!1},role:{attribute:!1},has:{type:Boolean},state:{attribute:!1},disabled:{type:Boolean}};static styles=[$,y`
      :host {
        display: contents;
      }

      /* 就地的一块：缩进到说明那一行（复选框 20 + 间距 8），浅灰底；文字 | 34 高的 outline 按钮（同管理面板那一档 34 / 14 / 14）。
         窄的时候按钮换到下一行、和文字左对齐（容器查询看这一块自己的宽度）。叠的那一层面板不在这个容器里（容器会让 fixed 定位相对它） */
      .wrap {
        container-type: inline-size;
        margin: 8px 0 0 28px;
      }

      .assign {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 8px 10px;
        padding: 8px 8px 8px 12px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text);
        font-size: 13px;
        line-height: 20px;
      }

      .assign effwerk-button {
        --effwerk-button-height: 34px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 14px;
      }

      @container (max-width: 380px) {
        .assign effwerk-button {
          grid-column: 1;
          justify-self: start;
        }
      }

      .note {
        margin: 8px 0 0 28px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 18px;
      }
    `];#a=null;#l=!1;get#o(){return this.#l}set#o(e){const t=this.#l;this.#l=e,a(this,"#failed",t,e)}get#e(){return this.#a}set#e(e){const t=this.#a;this.#a=e,a(this,"#data",t,e)}#c=null;get#t(){return this.#c}set#t(e){const t=this.#c;this.#c=e,a(this,"#pick",t,e)}#h={q:"",only:!1};get#s(){return this.#h}set#s(e){const t=this.#h;this.#h=e,a(this,"#filter",t,e)}#d=!1;get#r(){return this.#d}set#r(e){const t=this.#d;this.#d=e,a(this,"#busy",t,e)}#u=null;get#i(){return this.#u}set#i(e){const t=this.#u;this.#u=e,a(this,"#result",t,e)}#f=0;get#n(){return this.#f}set#n(e){const t=this.#f;this.#f=e,a(this,"#round",t,e)}#g=A.rememberedPageSize(p)??p[0];#k=null;#p=0;#m=new x;constructor(){super(),this.userId=null,this.account=null,this.role=null,this.has=!1,this.state=void 0,this.disabled=!1}static save(e,t){return m(`/demo/assignments/${encodeURIComponent(e)}`,t)}static saveRole(e,t){return m(`/demo/role-assignments/${encodeURIComponent(e)}`,t)}connectedCallback(){super.connectedCallback(),this.#m.start(),S(this)}disconnectedCallback(){super.disconnectedCallback(),this.#m.stop(),I(this)}willUpdate(e){const t=this.userId?`userId=${this.userId}`:this.role?.key?`role=${this.role.key}`:null;(e.has("userId")||e.has("role"))&&t&&t!==this.#k&&(this.#k=t,this.#e=null,this.#b())}updated(e){["#pick","#data","#filter","#busy","#result","#round"].some(t=>e.has(t))&&this.dispatchEvent(new CustomEvent("panel-user-ext-layer",{bubbles:!0,composed:!0,detail:{template:this.#t?this.#E():null}}))}async#b(){const e=++this.#p,t=this.userId?{userId:this.userId}:{role:this.role.key};try{const o=await l.get("/demo/assignments",t,{signal:this.#m.signal});if(e!==this.#p)return;this.#e=o,this.#o=!1}catch(o){if(e!==this.#p||o?.name==="AbortError"||o instanceof l.ApiError&&(o.status===401||o.code===40102))return;this.#o=!0}}#w(){this.#t=new Set(this.#e.categories),this.#s={q:"",only:!1},this.#i=null,this.#n+=1}#y(){this.#t=null,this.#i=null}#$(e){e.stopPropagation();const{keys:t,checked:o}=e.detail,n=new Set(this.#t);for(const r of t)o?n.add(r):n.delete(r);this.#t=n,this.#i=null}async#x(e){if(e.stopPropagation(),this.#r)return;const t=new Set(this.#e.options),o=this.#e.categories.filter(r=>!t.has(r)),n=g(new Set([...o,...this.#t]));this.#r=!0,this.#i=null;try{const r=this.userId?await d.save(this.userId,n):await d.saveRole(this.role.key,n);this.#e={...this.#e,categories:r.categories},this.#t=new Set(r.categories),this.#n+=1,this.#i={text:i("Saved"),ok:!0}}catch(r){if(r instanceof l.ApiError&&(r.status===401||r.code===40102))return;this.#i={text:r instanceof l.ApiError&&r.unknown?i("The result is unknown, please refresh to check"):r?.message??i("The operation failed"),ok:!1}}finally{this.#r=!1}}#v(){const e=this.userId?this.account:this.role,t=Array.isArray(e?.perms)?e.perms:[],o=this.#e;if(!t.includes("demo.view"))return f;if(!o&&this.#o)return h`<div class="wrap">
        <div class="assign">
          <span class="text">${i("Loading failed.")}</span>
          <effwerk-button color="outline" @click=${()=>this.#b()}>${i("Retry")}</effwerk-button>
        </div>
      </div>`;if(!o)return f;if(this.has)return o.categories.length?h`<div class="note">${this.userId?i("Sees all items. The categories assigned to it are kept and apply once this is unticked."):i("Sees all items. The categories assigned to this role are kept and apply once this is unticked.")}</div>`:f;const n=i("Can only view own items and the @{n} entries set here",{n:o.categories.length});return h`<div class="wrap">
      <div class="assign">
        <span class="text">${n}</span>
        <effwerk-button color="outline" ?disabled=${this.disabled} @click=${()=>this.#w()}>${i("Set up")}</effwerk-button>
      </div>
    </div>`}#S(){return[{key:"name",label:i("Category"),width:"1fr"},{key:"count",label:i("Items"),width:"110px",align:"center"},...this.userId&&this.#e?.byRole?.length?[{key:"byRole",label:i("Via role"),width:"110px",align:"center"}]:[]]}#I=(e,t)=>e.key==="byRole"?t.byRole?i("Yes"):"":e.key==="count"?String(t.count):t.name;#E(){const e=this.#e,t=this.#s,o=new Set(e.byRole??[]),n=t.q.trim().toLowerCase(),r=q(e.options).map(s=>({id:s,name:C(R,s),count:e.counts?.[s]??0,byRole:o.has(s)})).filter(s=>(!n||s.name.toLowerCase().includes(n))&&(!t.only||this.#t.has(s.id))),k=g(this.#t).join(","),b=this.userId?i("Items in the ticked categories are visible to @{name}.",{name:this.account?.name||this.account?.email||""}):i("Items in the ticked categories are visible to every account with the role “@{role}”.",{role:this.role?.label??""});return h`
      <effwerk-page open level="2" width="640" icon="/icons/article.svg" heading=${i("Visible categories")}
        @effwerk-close=${s=>{s.stopPropagation(),this.#y()}}>
        <div class="muted">${b}</div>
        <effwerk-table-card>
          <effwerk-filter
            slot="head"
            no-panel
            searchable
            count=${r.length}
            .search=${t.q}
            .toggles=${[{key:"only",label:i("Only ticked"),checked:t.only}]}
            @effwerk-toggle=${s=>{s.stopPropagation(),this.#s={...this.#s,only:s.detail.checked}}}
            @effwerk-search=${s=>{s.stopPropagation(),this.#s={...this.#s,q:s.detail.value??""}}}
          ></effwerk-filter>
          <effwerk-table
            variant="card"
            aria-label=${i("Visible categories")}
            selection-mode="check"
            .selected=${r.filter(s=>this.#t.has(s.id)).map(s=>s.id)}
            page-size=${this.#g}
            .pageSizes=${p}
            .columns=${this.#S()}
            .rows=${r}
            .cell=${this.#I}
            empty-text=${t.q||t.only?i("No matching categories"):i("No categories")}
            ?clear-filters=${!!(t.q||t.only)}
            @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#s={q:"",only:!1}}}
            @effwerk-selection-change=${s=>this.#$(s)}
            @effwerk-page-change=${s=>{s.stopPropagation(),this.#g=s.detail.pageSize}}
          ></effwerk-table>
        </effwerk-table-card>
        <!-- 表格不放进表单：表单只按 extra（勾着的分类）判断改没改 -->
        <effwerk-form
          floating
          submit-label=${i("Save")}
          submitting-label=${i("Saving…")}
          ?submitting=${this.#r}
          .result=${this.#i}
          .pristineKey=${this.#n}
          .extra=${k}
          @effwerk-form-submit=${s=>{this.#x(s)}}
        ></effwerk-form>
      </effwerk-page>
    `}render(){return this.#v()}}customElements.get("demo-account-categories")||customElements.define("demo-account-categories",d);export{d as DemoAccountCategories};
