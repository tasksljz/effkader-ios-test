/*! © 2026 effwerk · build f1d9224574deef0a */
import{LitElement as t,css as s,html as i}from"../../../../lit.js";import{tokens as l}from"../../../../components/theme.js";import"../../../../components/effwerk-select.js";class a extends t{static properties={label:{type:String},options:{attribute:!1},value:{type:String}};static styles=[l,s`
      /* 一行只有它一个元素：按内容宽、靠左（RULES §4 版式第 9 条「自动宽度」）；fieldset 会把宿主排成 subgrid，justify-self 让它不铺满 */
      :host {
        display: block;
        justify-self: start;
        min-width: 0;
      }
      effwerk-select {
        --effwerk-select-height: 42px;
      }
    `];constructor(){super(),this.label="",this.options=[],this.value=""}render(){return i`<effwerk-select
      label=${this.label}
      show-sublabel
      .options=${this.options}
      .value=${this.value}
      @effwerk-change=${e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent("demo-item-language-change",{bubbles:!0,composed:!0,detail:{value:e.detail.value}}))}}
    ></effwerk-select>`}}customElements.get("demo-item-language")||customElements.define("demo-item-language",a);export{a as DemoItemLanguage};
