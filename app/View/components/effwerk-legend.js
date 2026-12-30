/*! © 2026 effwerk · build 2a74e3c4503e79d9 */
import{LitElement as e,html as t,css as s}from"../lit.js";import{tokens as n,trimTextBox as o}from"./theme.js";class r extends e{static styles=[n,s`
      :host {
        display: block;
        margin-bottom: 6px;
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        font-weight: 400;
        line-height: 1;
      }
      .text {
        ${o}
      }
      .note {
        margin-inline-start: 10px;
        color: var(--effwerk-text-label);
      }
    `];static properties={note:{type:String}};constructor(){super(),this.note=""}render(){return t`<span class="text"><slot></slot>${this.note?t`<wbr /><span class="note">${this.note}</span>`:""}</span>`}}customElements.get("effwerk-legend")||customElements.define("effwerk-legend",r);export{r as EffwerkLegend};
