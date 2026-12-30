/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as v,css as b,html as i}from"../../lit.js";import{tokens as g}from"../../components/theme.js";import{stateChanged as u}from"../../utils/state.js";import{source as x,subscribe as $,unsubscribe as w}from"../../utils/i18n.js";import*as c from"../../service/router.js";import"../../components/effwerk-page.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-textarea.js";import"../../components/effwerk-select.js";import"../../components/effwerk-button.js";import"../../components/effwerk-switch.js";import"../../components/effwerk-barcode.js";const t=x("demo"),d=[{value:"QRCode",label:"QR Code"},{value:"DataMatrix",label:"Data Matrix"},{value:"PDF417",label:"PDF417"},{value:"AztecCode",label:"Aztec"},{value:"Code128",label:"Code 128"},{value:"Code39",label:"Code 39"},{value:"EAN13",label:"EAN-13"},{value:"EAN8",label:"EAN-8"},{value:"UPCA",label:"UPC-A"},{value:"ITF",label:"ITF"},{value:"Code93",label:"Code 93"},{value:"Codabar",label:"Codabar"},{value:"UPCE",label:"UPC-E"},{value:"DataBarOmni",label:"GS1 DataBar"},{value:"DataBarLtd",label:"GS1 DataBar Limited"},{value:"DataBarExp",label:"GS1 DataBar Expanded"}],k={EAN13:()=>t("12 or 13 digits (the 13th is the check digit), for example @{example}",{example:"4006381333931"}),EAN8:()=>t("7 or 8 digits (the 8th is the check digit), for example @{example}",{example:"96385074"}),UPCA:()=>t("11 or 12 digits (the 12th is the check digit), for example @{example}",{example:"012345678905"}),UPCE:()=>t("6, 7 or 8 digits starting with 0 or 1, for example @{example}",{example:"01234565"}),ITF:()=>t("An even number of digits, for example @{example}",{example:"12345678"}),DataBarOmni:()=>t("A GTIN of 13 or 14 digits, optionally written as (01)…, for example @{example}",{example:"0950110153000"}),DataBarLtd:()=>t("A GTIN of 13 or 14 digits starting with 0 or 1, optionally written as (01)…, for example @{example}",{example:"0950110153000"}),DataBarExp:()=>t("GS1 data written as (AI)value, for example @{example}",{example:"(01)09501101530003(10)A12"})},C=new Set(["Code128","Code39","Code93","Codabar","ITF","EAN13","EAN8","UPCA","UPCE","DataBarOmni","DataBarLtd","DataBarExp"]),m=Object.freeze({ecLevel:"",version:"",shape:"",pdfLevel:"",columns:"",aztec:"",size:"160",module:"2",height:"60",text:!0}),f=(r,e)=>Array.from({length:e-r+1},(a,o)=>String(r+o)),n=r=>`${r} px`;function A(r){const e={QRCode:{ecLevel:r.ecLevel,version:r.version},DataMatrix:{shape:r.shape},PDF417:{ecLevel:r.pdfLevel,columns:r.columns},AztecCode:{ecLevel:r.aztec}}[r.format]??{};return Object.entries(e).filter(([,a])=>a).map(([a,o])=>`${a}=${o}`).join(",")}const p=r=>d.find(e=>e.value===r)?.label??r,E=[{format:"EAN13",value:"6901234567892"},{format:"QRCode",value:"DM20261028-0001"},{format:"Code128",value:"SKU-30418"},{format:"DataMatrix",value:"LOT-A7-3391"},{format:"PDF417",value:"A-07-03"},{format:"AztecCode",value:"A-07-03"},{format:"Code39",value:"A-07-03"},{format:"EAN8",value:"96385074"},{format:"UPCA",value:"036000291452"},{format:"ITF",value:"12345678"}];class D extends v{static properties={route:{attribute:!1},base:{attribute:!1}};static styles=[g,b`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
      p {
        margin: 0;
        font-size: 13px;
        color: var(--effwerk-text-muted);
      }
      /* 生成的条码和「下载 SVG」：一行一个、靠左（竖排里单独摆的按钮不拉满一行，RULES §4 版式第 7 条） */
      .output {
        justify-self: start;
      }
      /* 样例按自己的宽度排、放不下就换行，说明对齐在每排底下（码的高矮不一）；
         不用等宽的格子：一维条码比格子宽时会被等比缩小，模块变成小数像素、不好扫 */
      .samples {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        justify-content: center;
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
    `];#l=Object.freeze({value:"A-07-03",format:"QRCode",...m});get#a(){return this.#l}set#a(e){const a=this.#l;this.#l=e,u(this,"#form",a,e)}#r="";get#t(){return this.#r}set#t(e){const a=this.#r;this.#r=e,u(this,"#error",a,e)}connectedCallback(){super.connectedCallback(),$(this)}disconnectedCallback(){super.disconnectedCallback(),w(this)}willUpdate(e){e.has("route")&&this.route?.segments?.length&&c.replace(this.base)}#o(e){this.#t=e.detail.ok?"":t("This content cannot be encoded as @{format}",{format:p(this.#a.format)})}#i(){const e=this.renderRoot.querySelector("#generated")?.toSVG();if(!e)return;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),a.download=`${this.#a.format}.svg`,a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3)}#e(e,a,o,s,l){return i`<effwerk-select
      id=${e}
      style="--effwerk-select-height: 42px"
      label=${a}
      .options=${s}
      .value=${l[o]}
      @effwerk-change=${h=>this.#a=Object.freeze({...l,[o]:h.detail.value})}
    ></effwerk-select>`}#s(e){const a={value:"",label:t("Automatic")},o=l=>t("@{value} (default)",{value:l});if(C.has(e.format))return i`
        ${this.#e("param-module",t("Module width"),"module",["1","2","3","4"].map(l=>({value:l,label:l==="2"?o(n(l)):n(l)})),e)}
        ${this.#e("param-height",t("Bar height"),"height",["40","60","80","100"].map(l=>({value:l,label:l==="60"?o(n(l)):n(l)})),e)}
        <effwerk-switch
          id="param-text"
          label=${t("Show content below")}
          .checked=${e.text}
          @effwerk-change=${l=>this.#a=Object.freeze({...e,text:l.detail.checked})}
        ></effwerk-switch>
      `;const s=this.#e("param-size",t("Size"),"size",["120","160","200","240"].map(l=>({value:l,label:n(l)})),e);switch(e.format){case"QRCode":return i`
          ${this.#e("param-ec",t("Error correction level"),"ecLevel",[{value:"",label:o("M · 15%")},{value:"L",label:"L · 7%"},{value:"Q",label:"Q · 25%"},{value:"H",label:"H · 30%"}],e)}
          ${this.#e("param-version",t("Minimum version"),"version",[a,...f(1,40).map(l=>({value:l,label:l}))],e)}
          ${s}
        `;case"DataMatrix":return i`
          ${this.#e("param-shape",t("Shape"),"shape",[{value:"",label:o(t("Square"))},{value:"rectangle",label:t("Rectangle allowed")}],e)}
          ${s}
        `;case"PDF417":return i`
          ${this.#e("param-ec",t("Error correction level"),"pdfLevel",[a,...f(0,8).map(l=>({value:l,label:l}))],e)}
          ${this.#e("param-columns",t("Number of columns"),"columns",[a,...f(1,30).map(l=>({value:l,label:l}))],e)}
          ${s}
        `;case"AztecCode":return i`
          ${this.#e("param-ec",t("Error correction ratio"),"aztec",[{value:"10",label:"10%"},{value:"23",label:"23%"},{value:"",label:o("33%")},{value:"50",label:"50%"},{value:"75",label:"75%"}],e)}
          ${s}
        `;default:return s}}render(){const e=this.#a;return i`
      <effwerk-page
        open
        level="1"
        width="640"
        icon="/icons/article.svg"
        heading=${t("Barcode samples")}
        @effwerk-close=${a=>{a.target===a.currentTarget&&(a.stopPropagation(),c.closeTo(c.DASHBOARD))}}
      >
        <p>${t("The barcodes are generated in the browser. Open the scan example on another device and scan them with its camera.")}</p>

        <effwerk-fieldset label=${t("Generate barcode")} columns="2">
          <!-- 内容独占一行、按内容自动长高（用户定）：长网址、多行文字在 QR 码这类二维码里都编得进去 -->
          <effwerk-textarea
            id="content"
            style="grid-column: span 2"
            label=${t("Content")}
            .value=${e.value}
            help=${k[e.format]?.()??""}
            .error=${this.#t}
            @effwerk-input=${a=>{this.#t="",this.#a=Object.freeze({...e,value:a.detail.value})}}
          ></effwerk-textarea>
          <effwerk-select
            id="format"
            style="--effwerk-select-height: 42px"
            label=${t("Format")}
            .options=${d}
            .value=${e.format}
            @effwerk-change=${a=>{this.#t="",this.#a=Object.freeze({...e,...m,format:a.detail.value})}}
          ></effwerk-select>
          ${this.#s(e)}
          <effwerk-barcode
            id="generated"
            class="output"
            style="grid-column: span 2"
            .value=${e.value}
            .format=${e.format}
            .options=${A(e)}
            size=${e.size}
            module=${e.module}
            height=${e.height}
            ?no-text=${!e.text}
            @effwerk-render=${a=>this.#o(a)}
          ></effwerk-barcode>
          <effwerk-button class="output" style="grid-column: span 2" ?disabled=${!!this.#t||!e.value} @click=${()=>this.#i()}
            >${t("Download SVG")}</effwerk-button
          >
        </effwerk-fieldset>

        <effwerk-fieldset label=${t("Common formats")} columns="1">
          <!-- 外面再包一层：fieldset 把直接放进去的元素都变成跨三行的 subgrid（标签 / 控件 / 说明三行对齐），
               样例的网格要自己的行，直接放进去时第三排以后的样例都挤进同一格、叠在一起 -->
          <div>
            <div class="samples">
            ${E.map(a=>i`<figure>
                <effwerk-barcode .value=${a.value} .format=${a.format} size="110" module="2" height="50" no-text></effwerk-barcode>
                <figcaption>${p(a.format)} · ${a.value}</figcaption>
              </figure>`)}
            </div>
          </div>
        </effwerk-fieldset>
      </effwerk-page>
    `}}customElements.get("demo-barcode-samples")||customElements.define("demo-barcode-samples",D);export{D as DemoBarcodeSamples};
