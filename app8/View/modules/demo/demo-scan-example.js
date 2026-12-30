/*! © 2026 effwerk · build 81c8706c99dc8604 */
import{LitElement as y,css as S,html as f}from"../../lit.js";import{tokens as C}from"../../components/theme.js";import{stateChanged as d}from"../../utils/state.js";import{locale as k,source as L,subscribe as E,unsubscribe as T}from"../../utils/i18n.js";import{DASH as c}from"../../utils/format.js";import*as l from"../../service/router.js";import{TableView as P}from"../../service/tableview.js";import"../../components/effwerk-page.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-scan-input.js";import"../../components/effwerk-scan-button.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-input.js";import"../../components/effwerk-switch.js";import"../../components/effwerk-table.js";import"../../components/effwerk-button.js";import"../../components/effwerk-barcode.js";const r=L("demo"),b="A-07-03",F={scanner:()=>r("Barcode scanner"),camera:()=>r("Camera"),keyboard:()=>r("Keyboard"),clear:()=>r("Cleared")},h=[{code:"6901234567892",get name(){return r("Mineral water")},expected:3},{code:"DM20261028-0001",get name(){return r("Office chair")},expected:2},{code:"SKU-30418",get name(){return r("Copy paper A4")},expected:5}],$=[...h,{code:"LOT-A7-3391",get name(){return r("Shelf board")}}],m=n=>p.find(e=>e.text===n)?.format??"",A=[{key:"name",get label(){return r("Product")},width:"1fr",stack:"title"},{key:"code",get label(){return r("Barcode")},width:"1fr",stack:"sub"},{key:"format",get label(){return r("Format")},width:"120px",stack:"tag"}];function D(n,...e){if(!n)return!0;const t=n.toLocaleLowerCase();return e.some(s=>String(s??"").toLocaleLowerCase().includes(t))}const q=[{key:"name",get label(){return r("Product")},width:"1fr"},{key:"qty",get label(){return r("Scanned / expected")},width:"100px",align:"center"}],p=[{format:"EAN13",text:"6901234567892"},{format:"QRCode",text:"DM20261028-0001"},{format:"Code128",text:"SKU-30418"},{format:"DataMatrix",text:"LOT-A7-3391"}];function g(n){return new Intl.NumberFormat(k(),{style:"unit",unit:"second",unitDisplay:"short",minimumFractionDigits:1,maximumFractionDigits:1}).format(n/1e3)}function O(n){return new Intl.NumberFormat(k(),{maximumFractionDigits:1}).format(n)}const M=["find","speed"],w=Object.freeze({running:!1,start:0,last:0,count:0,gap:0}),x=n=>"background: var(--effwerk-"+n+")";function N(n){return f`
    <figure>
      <effwerk-barcode .value=${n.text} .format=${n.format} size="90" module="2" height="60" no-text></effwerk-barcode>
      <figcaption>${n.format} · ${n.text}</figcaption>
    </figure>
  `}class U extends y{#c=new P(this,"demo.scanfind");static properties={route:{attribute:!1},base:{attribute:!1}};static styles=[C,S`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }

      p {
        margin-top: 0;
        font-size: 13px;
        color: var(--effwerk-text-muted);
      }
      /* 面板正文里的说明：竖向间距由 effwerk-page 的 gap 给。字段组（effwerk-fieldset columns）里的说明不清下边距：
         组里每一项底下的 15 是 fieldset 给的（RULES §4 版式第 6 条），清掉就和下面的按钮、条码贴在一起 */
      effwerk-page > p {
        margin-bottom: 0;
      }

      /* 核对结果：状态点 + 一句话（状态色用 theme.js 的 --effwerk-green / orange / red / grey，RULES §4 版式第 11 条） */
      .verdict {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        color: var(--effwerk-text);
      }
      .dot {
        flex: none;
        width: 10px;
        height: 10px;
        border-radius: 50%;
      }

      /* 竖排里单独摆的按钮不拉满一行（RULES §4 版式第 7 条） */
      .check effwerk-button,
      .page-scan effwerk-button {
        justify-self: start;
      }

      /* 速度测试的两颗按钮排一行（不拉满） */
      .buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }

      .samples {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
      }
      figure {
        margin: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        font-size: 12px;
        color: var(--effwerk-text-muted);
      }
    `];#l=!1;get#r(){return this.#l}set#r(e){const t=this.#l;this.#l=e,d(this,"#typeable",t,e)}#f="";get#t(){return this.#f}set#t(e){const t=this.#f;this.#f=e,d(this,"#lastSource",t,e)}#d=new Map;get#a(){return this.#d}set#a(e){const t=this.#d;this.#d=e,d(this,"#counts",t,e)}#u=null;get#s(){return this.#u}set#s(e){const t=this.#u;this.#u=e,d(this,"#verdict",t,e)}#p=w;get#e(){return this.#p}set#e(e){const t=this.#p;this.#p=e,d(this,"#speed",t,e)}#h=null;get#n(){return this.#h}set#n(e){const t=this.#h;this.#h=e,d(this,"#found",t,e)}#m=0;#g=0;connectedCallback(){super.connectedCallback(),E(this)}disconnectedCallback(){super.disconnectedCallback(),T(this),this.#o()}#o(){clearInterval(this.#g),this.#g=0}async#b(){const e=performance.now();this.#m=e,this.#e={running:!0,start:e,last:e,count:0,gap:0},this.#o(),this.#g=setInterval(()=>{this.#m=performance.now(),this.requestUpdate()},100),await this.updateComplete,this.#k("speed").armed=!0}#$(){this.#o(),this.#e={...this.#e,running:!1}}#w(){this.#o(),this.#e=w}#x(e){const{value:t,source:s}=e.detail;if(this.#t=s,!t||!this.#e.running)return;const o=performance.now(),i=this.#e;this.#e={...i,last:o,count:i.count+1,gap:i.count?o-i.last:0}}#v(){const e=this.#e;if(!e.start)return{count:c,elapsed:c,average:c,rate:c,gap:c};const t=(e.running?this.#m:e.last)-e.start,s=e.last-e.start;return{count:String(e.count),elapsed:g(t),average:e.count?g(s/e.count):c,rate:e.count&&s>0?r("@{n} per minute",{n:O(e.count*6e4/s)}):c,gap:e.count>1?g(e.gap):c}}#k(e){return this.renderRoot.querySelector(`#${e}`)}#y(e){const{value:t,source:s}=e.detail;this.#t=s,t&&(t!==b?e.currentTarget.error=r("The location does not exist"):this.#k("material").armed=!0)}#S(e){this.#t=e.detail.source}#C(e){const{value:t,source:s}=e.detail;if(this.#t=s,!t)return;const o=h.find(a=>a.code===t);if(!o){navigator.vibrate?.([200,100,200]),this.#s={color:"red",text:r("Not in this receipt: @{code}",{code:t})};return}const i=(this.#a.get(t)??0)+1;this.#a=new Map(this.#a).set(t,i);const u={name:o.name,n:i,expected:o.expected};i>o.expected?(navigator.vibrate?.([200,100,200]),this.#s={color:"orange",text:r("Exceeds the expected quantity: @{name} (@{n} / @{expected})",u)}):this.#s={color:"green",text:r("Matched: @{name} (@{n} / @{expected})",u)}}willUpdate(e){if(!e.has("route"))return;const t=this.route?.segments??[];t.length&&!(t.length===1&&M.includes(t[0]))&&l.replace(this.base),t[0]!=="find"&&(this.#n=null),t[0]!=="speed"&&this.#e!==w&&this.#w()}#L(){const e=this.#e,t=this.#v();return f`<effwerk-page
      open
      level="2"
      width="560"
      icon="/icons/article.svg"
      heading=${r("Scan speed test")}
      @effwerk-close=${s=>{s.target===s.currentTarget&&(s.stopPropagation(),l.closeTo(this.base))}}
    >
      <effwerk-fieldset class="speed" columns="2">
        <effwerk-scan-input
          id="speed"
          style="grid-column: span 2"
          label=${r("Barcode")}
          help=${r("Click Start, scan the items one after another, then click End. The time runs from Start to the last scan.")}
          continuous
          camera-height="220"
          ?disabled=${!e.running}
          ?typeable=${this.#r}
          @effwerk-change=${s=>this.#x(s)}
        ></effwerk-scan-input>
        <effwerk-input readonly label=${r("Items scanned")} .value=${t.count}></effwerk-input>
        <effwerk-input readonly label=${r("Elapsed time")} .value=${t.elapsed}></effwerk-input>
        <effwerk-input readonly label=${r("Average per item")} .value=${t.average}></effwerk-input>
        <effwerk-input readonly label=${r("Speed")} .value=${t.rate}></effwerk-input>
        <effwerk-input readonly label=${r("Last interval")} .value=${t.gap}></effwerk-input>
        <div class="buttons" style="grid-column: span 2">
          ${e.running?f`<effwerk-button @click=${()=>this.#$()}>${r("End")}</effwerk-button>`:f`<effwerk-button @click=${()=>this.#b()}>${r("Start")}</effwerk-button>`}
          <effwerk-button ?disabled=${!e.start} @click=${()=>this.#w()}>${r("Reset")}</effwerk-button>
        </div>
      </effwerk-fieldset>
    </effwerk-page>`}get#E(){const e=this.route?.query,t=e?.get("format")??"";return{format:p.some(s=>s.format===t)?t:"",q:(e?.get("q")??"").slice(0,100)}}#i(e){l.replace(l.withQuery(null,e))}#T(e){const{value:t,source:s}=e.detail;this.#t=s,this.#i({q:t.slice(0,100),format:""});const o=$.find(i=>i.code===t);o||navigator.vibrate?.([200,100,200]),this.#n=o?{color:"green",text:r("Found: @{name}",{name:o.name})}:{color:"red",text:r("No product with this barcode: @{code}",{code:t})}}#P(){const e=this.#n??{color:"grey",text:r("Scan the barcode on a product")},{format:t,q:s}=this.#E,o=$.filter(a=>D(s,a.name,a.code)),i=o.filter(a=>!t||m(a.code)===t),u=[{key:"format",label:r("Format"),value:t,options:[{value:"",label:r("All formats"),count:o.length},...p.map(a=>({value:a.format,label:a.format,count:o.filter(v=>m(v.code)===a.format).length}))]}];return f`<effwerk-page
      open
      level="2"
      width="560"
      icon="/icons/article.svg"
      heading=${r("Find by barcode")}
      @effwerk-close=${a=>{a.target===a.currentTarget&&(a.stopPropagation(),l.closeTo(this.base))}}
    >
      <p>${r("Scan with the barcode scanner without selecting a field first, or use the scan button to scan with the camera. Both are handled the same way.")}</p>
      <div class="verdict" id="found" role="status">
        <span class="dot" style=${x(e.color)}></span>
        <span>${e.text}</span>
      </div>
      <effwerk-table-card>
        <!-- 取景框里有「连续扫描」开关（组件库修订 311）：查找只写结果、不换页，连着扫几件也行 -->
        <effwerk-scan-button
          slot="head"
          id="find-scan"
          label=${r("Find by barcode")}
          continuous-toggle
          @effwerk-scan=${a=>this.#T(a)}
        ></effwerk-scan-button>
        <effwerk-filter
          slot="head"
          no-panel
          count=${i.length}
          searchable
          search=${s}
          .groups=${u}
          @effwerk-change=${a=>{a.stopPropagation(),this.#i({[a.detail.key]:a.detail.value})}}
          @effwerk-search=${a=>{a.stopPropagation(),this.#i({q:a.detail.value})}}
        ></effwerk-filter>
        ${this.#c.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#c.name}
          stack=${this.#c.stack}
          aria-label=${r("Products")}
          page-size="0"
          .columns=${A}
          .rows=${i.map(a=>({id:a.code,name:a.name,code:a.code,format:m(a.code)}))}
          empty-text=${r("No matching products")}
          ?clear-filters=${!!(t||s)}
          @effwerk-clear-filters=${a=>{a.stopPropagation(),this.#i({format:"",q:""})}}
        ></effwerk-table>
      </effwerk-table-card>
    </effwerk-page>`}#F(){this.#a=new Map,this.#s=null}#A(){return h.map(e=>({id:e.code,name:e.name,qty:`${this.#a.get(e.code)??0} / ${e.expected}`}))}render(){const e=this.#s??{color:"grey",text:r("Scan the barcode on a product")};return f`
      <effwerk-page
        open
        level="1"
        width="640"
        icon="/icons/article.svg"
        heading=${r("Scan example")}
        .menu=${[{value:"speed",label:r("Scan speed test")}]}
        @effwerk-menu=${t=>{t.target===t.currentTarget&&t.detail.value==="speed"&&l.go(this.base+"/speed")}}
        @effwerk-close=${t=>{t.target===t.currentTarget&&(t.stopPropagation(),l.closeTo(l.DASHBOARD))}}
      >
        <p>${r("Scan fields are filled with the camera or a barcode scanner; tapping them does not open the on-screen keyboard. Barcode scanner input goes to the current field (dark border).")}</p>

        <effwerk-fieldset label=${r("Goods receipt")} columns="2">
          <effwerk-scan-input
            id="location"
            label=${r("Location")}
            required
            armed
            help=${r("Sample location: @{code}",{code:b})}
            ?typeable=${this.#r}
            @effwerk-change=${t=>this.#y(t)}
          ></effwerk-scan-input>
          <effwerk-scan-input
            id="material"
            label=${r("Material")}
            required
            formats="Code128,EAN13"
            ?typeable=${this.#r}
            @effwerk-change=${t=>this.#S(t)}
          ></effwerk-scan-input>
          <effwerk-input id="source" readonly label=${r("Last input method")} .value=${this.#t?F[this.#t]():c}></effwerk-input>
          <effwerk-switch
            label=${r("Allow keyboard input")}
            help=${r("For devices without a camera or barcode scanner")}
            .checked=${this.#r}
            @effwerk-change=${t=>this.#r=t.detail.checked}
          ></effwerk-switch>
        </effwerk-fieldset>

        <effwerk-fieldset class="check" label=${r("Continuous check")} columns="1">
          <effwerk-scan-input
            id="check"
            label=${r("Product barcode")}
            help=${r("The viewfinder stays open; every scan is counted.")}
            continuous
            camera-height="220"
            ?typeable=${this.#r}
            @effwerk-change=${t=>this.#C(t)}
          ></effwerk-scan-input>
          <div class="verdict" role="status">
            <span class="dot" style=${x(e.color)}></span>
            <span>${e.text}</span>
          </div>
          <effwerk-button ?disabled=${!this.#a.size&&!this.#s} @click=${()=>this.#F()}>${r("Check again")}</effwerk-button>
        </effwerk-fieldset>
        <!-- 表一律放进 effwerk-table-card（组件库修订 355）：卡片自己当框，不套进字段组；组名写卡片的 label -->
        <effwerk-table-card label=${r("Products in this receipt")}>
          <effwerk-table variant="card" aria-label=${r("Products in this receipt")} .columns=${q} .rows=${this.#A()}></effwerk-table>
        </effwerk-table-card>

        <effwerk-fieldset class="page-scan" label=${r("Page-level scanning")} columns="1">
          <p>${r("A page with a scan button receives barcode scanner input wherever the focus is, and the button scans with the camera. Only the topmost layer receives scans; a current scan field on the same layer takes precedence.")}</p>
          <effwerk-button id="open-find" @click=${()=>l.go(this.base+"/find")}>${r("Find by barcode")}</effwerk-button>
        </effwerk-fieldset>

        <effwerk-fieldset label=${r("Test barcodes")} columns="1">
          <p>${r("Open this page on another device and scan the barcodes below with its camera.")}</p>
          <div class="samples">
            ${p.map(N)}
          </div>
        </effwerk-fieldset>
      </effwerk-page>
      ${this.route?.segments?.[0]==="find"?this.#P():""}
      ${this.route?.segments?.[0]==="speed"?this.#L():""}
    `}}customElements.get("demo-scan-example")||customElements.define("demo-scan-example",U);export{U as DemoScanExample};
