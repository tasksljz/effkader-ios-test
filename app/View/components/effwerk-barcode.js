/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as y,html as p,css as C,svg as S,nothing as b}from"../lit.js";import{tokens as E}from"./theme.js";import{T as x,subscribe as M,unsubscribe as N}from"./utils/i18n.js";const w=new Set(["Code128","Code39","Code93","Codabar","ITF","EAN13","EAN8","UPCA","UPCE","DataBar","DataBarOmni","DataBarLtd","DataBarExp"]),d=14,c=4;let f;function z(){return f??=import("./utils/barcodeWriter.js"),f.catch(()=>f=void 0),f}function T({data:h,width:t,height:i}){let r="",e=0;for(;e<i;){let n=1;const a=h.subarray(e*t,(e+1)*t);for(;e+n<i&&B(h,t,e,e+n);)n++;for(let s=0;s<t;){if(a[s]!==1){s++;continue}let o=1;for(;s+o<t&&a[s+o]===1;)o++;r+=`M${s} ${e}h${o}v${n}h-${o}z`,s+=o}e+=n}return r}function B(h,t,i,r){for(let e=0;e<t;e++)if(h[i*t+e]!==h[r*t+e])return!1;return!0}function u(h){return String(h).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[t])}class A extends y{static properties={value:{type:String},format:{type:String},options:{type:String},size:{type:Number},module:{type:Number},height:{type:Number},noText:{type:Boolean,attribute:"no-text"},label:{type:String},invalid:{type:Boolean,reflect:!0}};static styles=[E,C`
      :host {
        display: inline-block;
        max-width: 100%;
        vertical-align: top;
        line-height: 0;
      }
      .plate {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        box-sizing: border-box;
        max-width: 100%;
        background: var(--effwerk-barcode-paper, #ffffff);
        color: var(--effwerk-barcode-ink, #000000);
      }
      svg {
        display: block;
        max-width: 100%;
        height: auto;
        shape-rendering: crispEdges;
      }
      path {
        fill: currentColor;
      }
      .text {
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
        letter-spacing: 0.08em;
        white-space: nowrap;
        overflow: hidden;
        max-width: 100%;
      }
      /* 还没画出来（第一次加载生成器）、画不出来：同样大小的一块，不推挤布局 */
      .stub {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        max-width: 100%;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill);
      }
      .stub.bad {
        background: none;
        border: 1px dashed var(--effwerk-border);
        color: var(--effwerk-text-muted);
        font-family: var(--effwerk-font);
        font-size: 12px;
        line-height: 1.4;
        text-align: center;
        padding: 0 10px;
      }
    `];#t=null;#e="";#i=0;constructor(){super(),this.value="",this.format="QRCode",this.options="",this.size=120,this.module=2,this.height=60,this.noText=!1,this.label="",this.invalid=!1}get error(){return this.#e}connectedCallback(){super.connectedCallback(),M(this)}disconnectedCallback(){super.disconnectedCallback(),N(this)}willUpdate(t){(t.has("value")||t.has("format")||t.has("options"))&&this.#a()}async#a(){const t=++this.#i,i=String(this.value??""),r=String(this.format||"QRCode");let e,n="";try{e=(await z()).encode(i,r,String(this.options??""))}catch(a){n=String(a?.message??a)}if(t===this.#i){if(n||!e?.width||!e?.height)this.#t=null,this.#e=n||"No symbol",this.invalid=!0;else{this.#e="",this.invalid=!1;const a=w.has(r),s=a?11:r==="QRCode"?4:2;this.#t={d:T(e),w:e.width,h:e.height,quiet:s,linear:a}}this.requestUpdate(),this.dispatchEvent(new CustomEvent("effwerk-render",{detail:{ok:!this.invalid,error:this.#e}}))}}#r(t){if(t.linear){const r=Math.max(1,Math.round(Number(this.module)||2));return{width:t.w*r,height:Math.max(10,Math.round(Number(this.height)||60)),padX:t.quiet*r,padY:2*r}}const i=Math.max(2,Math.floor((Number(this.size)||120)/Math.max(t.w,t.h)));return{width:t.w*i,height:t.h*i,padX:t.quiet*i,padY:t.quiet*i}}#n(t){return t.linear&&!this.noText?String(this.value??""):""}toSVG(){const t=this.#t;if(!t)return"";const{width:i,height:r,padX:e,padY:n}=this.#r(t),a=this.#n(t),s=a?c+d:0,o=i+2*e,l=r+2*n+s,g=getComputedStyle(this),m=g.getPropertyValue("--effwerk-barcode-ink").trim()||"#000000",$=g.getPropertyValue("--effwerk-barcode-paper").trim()||"#ffffff",v=i/t.w,k=r/t.h;return`<svg xmlns="http://www.w3.org/2000/svg" width="${o}" height="${l}" viewBox="0 0 ${o} ${l}" shape-rendering="crispEdges"><rect width="${o}" height="${l}" fill="${u($)}"/><path transform="translate(${e} ${n}) scale(${v} ${k})" fill="${u(m)}" d="${t.d}"/>`+(a?`<text x="${o/2}" y="${n+r+c+d*.85}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="${d}" letter-spacing="1" fill="${u(m)}">${u(a)}</text>`:"")+"</svg>"}#s(){if(w.has(String(this.format||"QRCode"))){const i=Math.max(1,Math.round(Number(this.module)||2));return{width:140*i,height:Math.round(Number(this.height)||60)+4*i+(this.noText?0:c+d)}}const t=Math.max(40,Math.round(Number(this.size)||120));return{width:t,height:t}}render(){const t=this.#t,i=this.label||String(this.value??"");if(!t){const{width:o,height:l}=this.#s();return p`<span
        class="stub ${this.invalid?"bad":""}"
        role="img"
        aria-label=${this.invalid?x("Cannot generate barcode"):i}
        style="width: ${o}px; height: ${l}px"
        >${this.invalid?x("Cannot generate barcode"):b}</span
      >`}const{width:r,height:e,padX:n,padY:a}=this.#r(t),s=this.#n(t);return p`<span class="plate" role="img" aria-label=${i} style="padding: ${a}px ${n}px">
      <svg width=${r} height=${e} viewBox="0 0 ${t.w} ${t.h}" preserveAspectRatio="none" aria-hidden="true">${S`<path d=${t.d}></path>`}</svg>
      ${s?p`<span class="text" aria-hidden="true" style="margin-top: ${c}px">${s}</span>`:b}
    </span>`}}customElements.get("effwerk-barcode")||customElements.define("effwerk-barcode",A);export{A as EffwerkBarcode};
