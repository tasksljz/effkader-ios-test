/*! © 2026 effwerk · build 5d8dc6cbb14cc8ce */
import{LitElement as o,css as n,html as l,nothing as m}from"../../../lit.js";import{source as h}from"../../../utils/i18n.js";import*as s from"../../../service/router.js";import*as u from"../../../service/session.js";import*as d from"../../../service/toast.js";import"./demo-item-detail.js";const c=h("demo"),r=t=>/^[1-9][0-9]{0,15}$/.test(t??"")||t==="new"&&u.can("demo.create");class p extends o{static properties={base:{attribute:!1},route:{attribute:!1},level:{attribute:!1},layer:{attribute:!1}};static styles=n`
    :host {
      display: contents;
    }
  `;#e=null;#t=null;#s=null;willUpdate(e){e.has("route")&&(r(this.route?.segments?.[0])||(d.warn(c("This address does not exist")),s.replace(this.base)))}#r(e){return(this.#t!==e||this.#s!==this.base)&&(this.#t=e,this.#s=this.base,this.#e=s.layerNav(this.base,e)),this.#e}render(){const[e,...i]=this.route?.segments??[];return r(e)?l`<demo-item-detail
      .itemId=${e}
      .segments=${i}
      .level=${this.level??1}
      .children=${this.layer?.children??{}}
      .nav=${this.#r(e)}
      .viewFirst=${!0}
      @demo-item-changed=${a=>{a.stopPropagation(),this.dispatchEvent(new CustomEvent("layer-changed",{bubbles:!0,composed:!0}))}}
    ></demo-item-detail>`:m}}customElements.get("demo-item-layer")||customElements.define("demo-item-layer",p);export{p as DemoItemLayer};
