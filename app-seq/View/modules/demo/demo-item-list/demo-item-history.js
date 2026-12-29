/*! © 2026 effwerk · build 02df18704e5b2641 */
import{LitElement as p,css as u,html as a}from"../../../lit.js";import{tokens as y}from"../../../components/theme.js";import{stateChanged as o}from"../../../utils/state.js";import{Lifetime as b}from"../../../utils/lifetime.js";import{source as g,subscribe as A,unsubscribe as E}from"../../../utils/i18n.js";import{formatTimestamp as L,formatTyped as c}from"../../../utils/format.js";import{displayMoney as k,displayMilliTrim as T,displayRate as O}from"../../../utils/money.js";import*as _ from"../../../service/api.js";import{CATEGORY_LABEL as C,STATUS_LABEL as I,label as S}from"../service/demoenums.js";import*as $ from"./demoitemapi.js";import*as x from"../../../service/router.js";import"../../../service/session.js";import*as j from"../../../service/toast.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-timeline.js";import"../../../components/effwerk-button.js";const e=g("demo"),m=20,w="∅",l=Object.freeze({create:()=>e("Create"),update:()=>e("Edit"),approve:()=>e("Approve"),activate:()=>e("Approve"),archive:()=>e("Archive"),restore:()=>e("Restore"),delete:()=>e("Delete"),reprice:()=>e("Reprice"),import:()=>e("Import"),expire:()=>e("Expire")}),f=Object.freeze({code:()=>e("Code"),name:()=>e("Name"),category:()=>e("Category"),qty_milli:()=>e("Quantity"),price_cent:()=>e("Unit price"),amount_cent:()=>e("Amount"),status:()=>e("Status"),valid_until:()=>e("Valid until"),expired_on:()=>e("Expired on"),note:()=>e("Note"),alias:()=>e("Alias"),related:()=>e("Related item"),import_ref:()=>e("Import source"),force:()=>e("Forced reprice"),attachments:()=>e("Attachments"),body:()=>e("Body text"),deleted:()=>e("Deleted")}),N=Object.freeze({create:"green",delete:"red",approve:"brand",activate:"brand"}),h=Object.freeze({category:C,status:I});function n(s,t){if(t==null)return w;if(Object.hasOwn(h,s)&&typeof t=="string")return S(h[s],t);if(typeof t=="number"&&Number.isSafeInteger(t)){if(s.endsWith("_cent"))return k(t);if(s.endsWith("_milli"))return T(t);if(s.endsWith("_rate"))return O(t)}return typeof t=="boolean"?e(t?"Yes":"No"):typeof t=="string"?c("datetime",c("date",t)):JSON.stringify(t)}function B(s){return!s||typeof s!="object"?"":Object.entries(s).map(([t,i])=>{const r=Object.hasOwn(f,t)?f[t]():t;return Array.isArray(i)?e("@{field}: @{from} → @{to}",{field:r,from:n(t,i[0]),to:n(t,i[1])}):e("@{field}: @{value}",{field:r,value:n(t,i)})}).join(`
`)}class R extends p{static properties={itemId:{attribute:!1},segments:{attribute:!1},closeTo:{attribute:!1},level:{attribute:!1}};static styles=[y,u`
      :host {
        display: contents;
      }
      /* 竖排 flex（effwerk-page 的 .content）里单独摆的按钮不拉满一行（RULES §4 版式第 7 条） */
      .more {
        align-self: flex-start;
      }
    `];#s=null;get#e(){return this.#s}set#e(t){const i=this.#s;this.#s=t,o(this,"#data",i,t)}#r=0;#o=0;get#t(){return this.#o}set#t(t){const i=this.#o;this.#o=t,o(this,"#failed",i,t)}#n=!1;get#i(){return this.#n}set#i(t){const i=this.#n;this.#n=t,o(this,"#more",i,t)}constructor(){super(),this.closeTo="/",this.itemId=null,this.segments=[]}#a=new b;connectedCallback(){super.connectedCallback(),this.#a.start(),A(this)}disconnectedCallback(){super.disconnectedCallback(),this.#a.stop(),E(this)}willUpdate(t){t.has("itemId")&&this.itemId&&(this.#e=null,this.#t=0,this.#c(1))}async#c(t){const i=++this.#r;t>1&&(this.#i=!0);try{const r=await $.history(this.itemId,{page:t,pageSize:m},{signal:this.#a.signal});if(i!==this.#r)return;const d=t>1?this.#e:null;this.#e={...r,list:[...d?.list??[],...r.list]},this.#t=0}catch(r){if(i!==this.#r)return;if(r instanceof _.ApiError&&(r.status===404||r.status===403)){j.warn(e("You cannot see the change history of this item")),this.#m();return}r?.name!=="AbortError"&&(this.#t=t)}finally{i===this.#r&&(this.#i=!1)}}#m(){x.closeTo(this.closeTo)}get#l(){return(this.#e?.list??[]).map((t,i)=>({key:t.id??i,title:Object.hasOwn(l,t.action)?l[t.action]():t.action,time:L(t.at),meta:t.user?t.user.name??e("Unknown user"):e("System"),detail:B(t.diff),tone:N[t.action]??"grey",current:i===0}))}render(){const t=this.#e,i=t&&t.list.length<t.total;return a`
      <effwerk-page
        open
        level=${this.level??1}
        width="620"
        icon="/icons/article.svg"
        heading=${e("Change history")}
        failed=${this.#t?e("Loading failed."):""}
        @effwerk-retry=${r=>{r.stopPropagation(),this.#t&&!this.#i&&this.#c(this.#t)}}
        @effwerk-close=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),this.#m())}}
      >
        <!-- 时间线：最新的在上；还有更早的就在下面放一颗「加载更早的修改」，取回来接在后面（不分页） -->
        <effwerk-timeline
          empty-text=${t?e("No changes yet"):this.#t?"":e("Loading data…")}
          ?busy=${!t&&!this.#t}
          .items=${this.#l}
        ></effwerk-timeline>
        ${i?a`<effwerk-button class="more" color="outline" ?disabled=${this.#i} @click=${()=>{this.#c(Math.floor(t.list.length/m)+1)}}
              >${this.#i?e("Loading data…"):e("Load earlier changes")}</effwerk-button
            >`:""}
      </effwerk-page>
    `}}customElements.get("demo-item-history")||customElements.define("demo-item-history",R);export{R as DemoItemHistory,B as describeDiff};
