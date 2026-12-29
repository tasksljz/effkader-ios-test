/*! © 2026 effwerk · build d87327b947dd0495 */
import{LitElement as p,css as u,html as o,nothing as a}from"../../../lit.js";import{tokens as m}from"../../../components/theme.js";import{stateChanged as r}from"../../../utils/state.js";import{source as c,subscribe as g,unsubscribe as b}from"../../../utils/i18n.js";import*as l from"../../../service/api.js";import{TableView as k}from"../../../service/tableview.js";import*as w from"../../../service/router.js";import*as h from"./demoitemapi.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-upload.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-button.js";const s=c("demo"),$=5,y=[{key:"line",get label(){return s("Row")},width:"100px",align:"end"},{key:"field",get label(){return s("Field")},width:"140px"},{key:"message",get label(){return s("Message")},width:"1fr"}];class x extends p{static properties={};static styles=[m,u`
      :host {
        display: contents;
      }

      /* 面板里的竖向间距由 effwerk-page 的 .content gap（15）给：这里不写 margin（写了就是 15 + 15） */
      /* 直接摆在面板内容里的按钮按自己的宽度（.content 是竖排 flex，默认会把它拉满一行） */
      effwerk-button {
        align-self: flex-start;
      }

      p {
        margin: 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--effwerk-text-muted);
      }

    `];#f=null;get#i(){return this.#f}set#i(t){const e=this.#f;this.#f=t,r(this,"#file",e,t)}#d=!1;get#e(){return this.#d}set#e(t){const e=this.#d;this.#d=t,r(this,"#busy",e,t)}#p=null;get#t(){return this.#p}set#t(t){const e=this.#p;this.#p=t,r(this,"#result",e,t)}#u=[];get#r(){return this.#u}set#r(t){const e=this.#u;this.#u=t,r(this,"#rows",e,t)}#m=null;get#n(){return this.#m}set#n(t){const e=this.#m;this.#m=t,r(this,"#progress",e,t)}#c=!1;get#s(){return this.#c}set#s(t){const e=this.#c;this.#c=t,r(this,"#retryable",e,t)}#l=l.submission();#g=new k(this,"demo.import.errors");#o=null;#h(t){this.#e=t,t?this.#o??=w.block(s("Import in progress, please wait until it finishes")):(this.#o?.(),this.#o=null)}connectedCallback(){super.connectedCallback(),g(this)}disconnectedCallback(){super.disconnectedCallback(),b(this),this.#o?.(),this.#o=null}#w(){this.dispatchEvent(new CustomEvent("demo-import-close",{bubbles:!0,composed:!0}))}#b=null;get#a(){return this.#b}set#a(t){const e=this.#b;this.#b=t,r(this,"#rejected",e,t)}#$(t,e){return t?[{id:t.id,name:t.name,size:0,status:"done",added:!0,actions:["remove"]}]:e?[{id:"up",name:s("Uploading…"),size:0,status:"uploading",progress:e.ratio??0,actions:[]}]:this.#a??[]}async#y(t){t.stopPropagation();const e=t.detail.files[0];if(e){this.#h(!0),this.#t=null,this.#r=[],this.#s=!1,this.#i=null,this.#a=null,this.#l.fresh();try{const i=await h.uploadImport(e,(f,n,d)=>{this.#n=d?.queued?{queued:!0}:{ratio:n?f/n:0}});this.#i={id:i.id,name:e.name},this.#t={text:s('The file has been uploaded, click "Start import" to continue'),ok:!0}}catch(i){this.#t={text:i?.message??s("The upload failed, please choose the file again"),ok:!1}}finally{this.#n=null,this.#h(!1)}}}#x(t){t.stopPropagation(),!this.#e&&(this.#i=null,this.#t=null,this.#r=[],this.#s=!1)}async#k(t){if(t?.stopPropagation(),!(this.#e||!this.#i)){this.#h(!0),this.#t=null,this.#r=[];try{const e=await h.importItems(this.#i.id,this.#l.key);this.#l.fresh(),this.#s=!1,this.#t={text:s("Imported @{inserted}, skipped @{skipped} (already imported)",{inserted:e.inserted,skipped:e.skipped}),ok:!0},this.dispatchEvent(new CustomEvent("demo-import-done",{bubbles:!0,composed:!0}))}catch(e){this.#C(e)}finally{this.#h(!1)}}}#C(t){if(!(t instanceof l.ApiError)){this.#t={text:t?.message??s("The import failed"),ok:!1};return}if(!(t.status===401||t.code===40102)){if(t.unknown||t.status>=500){this.#s=!0,this.#t={text:s("The result is unknown, please refresh to check, or retry as is"),ok:!1};return}if(this.#l.fresh(),this.#s=!1,t.code===40001&&Array.isArray(t.data?.rows)&&t.data.rows.length){this.#r=t.data.rows,this.#t={text:t.message,ok:!1};return}this.#t={text:t.message,ok:!1}}}render(){const t=this.#i,e=this.#n;return o`
      <effwerk-page
        open
        width="520"
        icon="/icons/add_box_24.svg"
        heading=${s("Import items")}
        ?locked=${this.#e}
        @effwerk-close=${i=>{i.target===i.currentTarget&&(i.stopPropagation(),this.#w())}}
      >
        <p>
          ${s("Columns: Name, Category, Quantity, Unit price, Valid until, Note (Name, Category and Quantity are required). Column headers and categories may be written in English or in your language.")}
          ${s('A file from "Export selected" or "Export all" can be edited and imported again.')}
        </p>
        <p>${s("Importing the same file content again skips every row; to import the same data again, change the file content first.")}</p>
        <effwerk-upload
          label=${s("Import file")}
          max="1"
          max-size=${$}
          ?disabled=${this.#e}
          .accept=${["CSV","XLSX"]}
          .files=${this.#$(t,e)}
          @effwerk-add=${i=>{this.#y(i)}}
          @effwerk-remove=${i=>this.#x(i)}
          @effwerk-dismiss=${i=>this.#a=i.currentTarget.files}
          @effwerk-reject=${i=>{i.stopPropagation(),this.#a=i.currentTarget.files,this.#t={text:i.detail.rejected[0]?.error??s("This file cannot be imported"),ok:!1}}}
        ></effwerk-upload>
        ${e?.queued?o`<p>${s("Waiting to upload…")}</p>`:a}
        <effwerk-form
          submit-label=${this.#s||!t?"":s("Start import")}
          submitting-label=${s("Importing…")}
          ?submitting=${this.#e}
          allow-unchanged
          .result=${this.#t}
          @effwerk-form-submit=${i=>{this.#k(i)}}
        >
          ${t?a:o`<p>${s("Choose a file first.")}</p>`}
        </effwerk-form>
        ${this.#s?o`<effwerk-button color="outline" ?disabled=${this.#e} @click=${()=>{this.#k()}}>${this.#e?s("Importing…"):s("Retry as is")}</effwerk-button>`:a}
        ${this.#r.length?o`<effwerk-table-card label=${s("Errors by row")}>
                ${this.#g.button()}
              <effwerk-table
                variant="card"
                data-view=${this.#g.name}
                stack=${this.#g.stack}
                aria-label=${s("Errors by row")}
                page-size="50"
                empty-text=${s("No errors")}
                .columns=${y}
                .rows=${this.#r}
              ></effwerk-table>
            </effwerk-table-card>`:a}
      </effwerk-page>
    `}}customElements.get("demo-item-import")||customElements.define("demo-item-import",x);export{x as DemoItemImport};
