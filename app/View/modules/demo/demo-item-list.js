/*! © 2026 effwerk · build 97ca2a2a2f97f7c6 */
import{LitElement as M,css as L,html as c,nothing as m}from"../../lit.js";import{tokens as _}from"../../components/theme.js";import{stateChanged as h}from"../../utils/state.js";import{latest as B}from"../../utils/latest.js";import{source as I,subscribe as U,unsubscribe as j}from"../../utils/i18n.js";import*as w from"../../service/api.js";import*as y from"../../service/events.js";import{presetStore as G}from"../../service/filterpresetstore.js";import{StaleWatch as K,defaultSignature as N}from"../../service/stalewatch.js";import*as $ from"../../service/router.js";import*as d from"../../service/session.js";import*as S from"../../service/toast.js";import{CATEGORY as R,CATEGORY_LABEL as P,STATUS as V,STATUS_LABEL as x,label as E}from"./service/demoenums.js";import{categoriesInOrder as X}from"./service/demooptions.js";import{DEFAULTS as O,GROUP_BY_LABEL as W,PAGE_SIZES as C,QUICK_KEYS as Y,addressParams as J,conditionsOf as Q,paramsOf as Z,queryOf as D,statusParam as H,statusValues as tt,upgradePreset as A}from"./service/demoquery.js";import{IMAGE_COLUMN as et,ITEM_COLUMNS as v,ITEM_SORTS as it,STATUS_COLOR as T,cardColumns as st,forPrices as k,itemCell as ot,listCell as q,visibleColumns as at}from"./service/demoschema.js";import*as l from"./service/democolumns.js";import{CSV_MIME as rt,XLSX_MIME as nt,downloadFile as lt,exportFileName as ct,tableMatrix as ht,toCsv as dt,toXlsx as ut}from"./service/demotableexport.js";import{seedFirst as ft}from"./service/demosamples.js";import*as b from"./demo-item-list/demoitemapi.js";import{SummaryWatch as pt}from"./demo-item-list/demosummary.js";import"./demo-item-list/demo-item-detail.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as mt}from"../../components/effwerk-table.js";import"../../components/effwerk-thumbs.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-filter-panel.js";import"../../components/effwerk-sort.js";import"../../components/effwerk-select.js";import"../../components/effwerk-date-range.js";import"../../components/effwerk-icon-button.js";const a=I("demo"),z=1e4,gt=300;class g extends M{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};#H=g.#tt(G("/demo/filter-presets",{signal:()=>this.signal}));static#tt(t){const e=s=>s?.preset?{...s,preset:A(s.preset)}:s;return Object.freeze({...t,list:async(...s)=>(await t.list(...s)).map(A),update:async(...s)=>e(await t.update(...s))})}static styles=[_,L`
      :host {
        display: block;
      }
    `];#P={list:[],total:0,page:1,pageSize:20};get#l(){return this.#P}set#l(t){const e=this.#P;this.#P=t,h(this,"#data",e,t)}#et=B(()=>this.signal);#x=!1;get#m(){return this.#x}set#m(t){const e=this.#x;this.#x=t,h(this,"#failed",e,t)}#E=!1;get#c(){return this.#E}set#c(t){const e=this.#E;this.#E=t,h(this,"#loading",e,t)}#O=new Map;get#r(){return this.#O}set#r(t){const e=this.#O;this.#O=t,h(this,"#selection",e,t)}#C=!1;get#A(){return this.#C}set#A(t){const e=this.#C;this.#C=t,h(this,"#selecting",e,t)}#T=null;get#e(){return this.#T}set#e(t){const e=this.#T;this.#T=t,h(this,"#panel",e,t)}#q={list:null,card:null};get#s(){return this.#q}set#s(t){const e=this.#q;this.#q=t,h(this,"#columnPref",e,t)}#y="list";#z=null;get#o(){return this.#z}set#o(t){const e=this.#z;this.#z=t,h(this,"#view",e,t)}#F=!1;get#n(){return this.#F}set#n(t){const e=this.#F;this.#F=t,h(this,"#stacked",e,t)}#g=null;#M=null;get#v(){return this.#M}set#v(t){const e=this.#M;this.#M=t,h(this,"#openId",e,t)}#L=!1;get#u(){return this.#L}set#u(t){const e=this.#L;this.#L=t,h(this,"#exporting",e,t)}#_=!1;get#b(){return this.#_}set#b(t){const e=this.#_;this.#_=t,h(this,"#addingSamples",e,t)}#B=w.submission();#i=new pt(()=>this.requestUpdate());#f=new K(this,{load:t=>b.list(this.#a,{signal:t}),signature:t=>N(t)+JSON.stringify(t?.groups??null),reload:()=>this.#d()});#I=null;#U={byKey:{},counting:null};get#t(){return this.#U}set#t(t){const e=this.#U;this.#U=t,h(this,"#counts",e,t)}#w=0;#p=!1;#$=null;#K=null;constructor(){super(),this.route=null,this.tab=null,this.module=null}connectedCallback(){super.connectedCallback(),U(this),this.#s=l.current(),this.#o=l.loadView();const t=[y.on("demo.changed",()=>this.#f.check()),y.on("sys.reconnected",()=>{this.#f.check(),this.#i.check()}),y.on("demo.summary",()=>{this.#i.check()})];this.#i.start(),this.#I=()=>{for(const e of t)e();this.#i.stop()}}disconnectedCallback(){super.disconnectedCallback(),j(this),this.#I?.(),this.#I=null,this.#g?.disconnect(),this.#g=null}#N="";updated(){const t=this.renderRoot.querySelector("effwerk-table");t&&!this.#g&&(this.#g=new MutationObserver(()=>{this.#n=t.hasAttribute("stacked")}),this.#g.observe(t,{attributeFilter:["stacked"]}),this.#n=t.hasAttribute("stacked"));const e=a("Every day at 00:10, approved items past their valid-until date are archived");e!==this.#N&&(this.#N=e,this.dispatchEvent(new CustomEvent("main-header-controls",{bubbles:!0,composed:!0,detail:{text:e,hideOnScroll:!1}})))}willUpdate(t){if(!t.has("route"))return;const e=this.route?.segments??[];this.#v=e.length?e[0]:null;const s=this.#a,o=JSON.stringify(s);o!==this.#K&&(this.#K=o,this.#d(s,{keepCounts:!0}))}#R={pageSize:mt.rememberedPageSize(C)??O.pageSize};get#a(){return Z(this.route?.query,this.#R)}get#it(){return(this.route?.segments??[]).slice(1)}#h(t,{keepPage:e=!1}={}){const s={...this.#a,...t};e||(s.page=1);const o=J(s,this.#R),r={};for(const n of Object.keys(O))r[n]=o[n]??null;$.replace($.withQuery(null,r)),e||this.#V()}#V(){this.#r.size&&(this.#r=new Map)}#j=!1;async#X({always:t=!1}={}){const e=l.inflight();if(!e||(e.then(r=>{this.#j=!1,r&&this.isConnected&&l.loaded()&&(this.#s=l.current())}),this.#j&&!t))return;let s;const o=await Promise.race([e.then(()=>!1),new Promise(r=>s=setTimeout(r,gt,!0))]);clearTimeout(s),o&&l.inflight()&&(this.#j=!0)}async#d(t=this.#a,{keepCounts:e=!1}={}){const s=this.#f.begin(),o=this.#et.next();e||(this.#p=!0,++this.#w,this.#t.counting&&!this.#$&&(this.#$=this.#t.counting)),this.#c=!0;const r=l.loaded()?null:l.load(o.signal).catch(()=>null);try{let n=await b.list(t,{signal:o.signal});if(!o.current||r&&!l.loaded()&&(await this.#X(),!o.current))return;l.loaded()&&(this.#s=l.current());const i=!!(t.status||t.category||t.q||t.validFrom);if(n.total===0&&!i&&await ft()&&(!o.current||(n=await b.list(t,{signal:o.signal}),!o.current)))return;if(this.#l={...n,loaded:!0,filtered:i,groupBy:t.groupBy},e&&!this.#p){const u=Object.fromEntries(Object.entries(this.#t.byKey).filter(([f,p])=>p.sig===g.#S(t,f)));this.#t={...this.#t,byKey:u}}else this.#W();this.#f.end(s,n),this.#m=!1,n.page!==t.page&&this.#h({page:n.page},{keepPage:!0})}catch(n){o.current&&n?.name!=="AbortError"&&(this.#m=!0,this.#p&&this.#W())}finally{this.#f.end(s),o.current&&(this.#c=!1)}}#st(){const t=[et,...k(v,d.can("demo.price"))];return this.#n?st(t,this.#s.card):at(t,this.#s.list)}static#S(t,e){const s={status:t.status,category:t.category,q:t.q,validFrom:t.validFrom,validTo:t.validTo};return delete s[e],JSON.stringify(s)}async#ot(){if(!this.#b){this.#b=!0;try{const t=await b.samples(this.#B.key);this.#B.fresh(),S.info(a("Added @{n} sample items",{n:t.inserted})),await this.#d()}catch(t){t instanceof w.ApiError&&t.status>=400&&t.status<500&&this.#B.fresh(),w.reportError(t)}finally{this.#b=!1}}}#W(){const t=this.#$;this.#$=null,this.#t={byKey:{},counting:null},this.#p=!1,++this.#w,t&&this.#Y(t)}async#Y(t){const e=this.#a,s=g.#S(e,t);if(this.#p){this.#$=t,this.#t={...this.#t,counting:t};return}if(this.#t.byKey[t]?.sig===s)return;const o=++this.#w;this.#t={...this.#t,counting:t};try{const r=await b.counts(t,e,{signal:this.signal});if(o!==this.#w)return;if(g.#S(this.#a,t)!==s){this.#t={...this.#t,counting:null};return}this.#t={byKey:{...this.#t.byKey,[t]:{sig:s,all:r.all,values:r.values}},counting:null}}catch(r){o===this.#w&&(this.#t={...this.#t,counting:null},w.reportError(r))}}get#J(){const t=this.#a,e=this.#p?{}:Object.fromEntries(Object.entries(this.#t.byKey).filter(([o,r])=>r.sig===g.#S(t,o))),s={status:[V,x,a("All statuses"),a("Status")],category:[R,P,a("All categories"),a("Category")]};return Y.map(o=>{const[r,n,i,u]=s[o],f=e[o];return{key:o,label:u,value:o==="status"?tt(t.status):t[o],...o==="status"?{multiple:!0}:{},...o==="category"?{searchable:!0}:{},counting:this.#t.counting===o,options:[{value:"",label:i,...f?{count:o==="status"?Object.values(f.values).reduce((p,F)=>p+F,0):f.all}:{}},...(o==="category"?X():Object.keys(r)).map(p=>({value:p,label:E(n,p),keywords:p,...o==="status"?{color:T[p]}:{},...f?{count:f.values[p]??0}:{}}))]}})}#at(){const t=this.#l,e=t.groupBy;if(!e)return null;if(this.#G?.data===t)return this.#G.fn;const s=t.groups??{},o=e==="status"?x:P,r=n=>({key:n[e],label:E(o,n[e]),count:s[n[e]]});return this.#G={data:t,fn:r},r}#G=null;#rt=t=>c`<span style="flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--effwerk-${T[t.key]??"grey"})"></span
      ><span class="group-text">${t.label}</span>`;get#Q(){return this.#l.list}get#nt(){return[...this.#r.values()]}#lt(t,e=this.#nt){if(!e.length)return;if(e.length>z){S.warn(a('More than @{max} rows are selected, use "Export all" instead',{max:z}));return}const s=ht(k(v,d.can("demo.price")),e,ot),o=d.personal().system.timezone,r=a("Demo items"),n=ct([r,a("@{n} selected",{n:e.length})],t,{timeZone:o});lt(n,t==="xlsx"?ut(s,r):dt(s),t==="xlsx"?nt:rt)}async#ct(){if(!this.#u){this.#u=!0;try{await b.exportAll({...this.#a,groupBy:""},{signal:this.signal})}catch(t){w.reportError(t)}finally{this.#u=!1}}}#Z(t){$.go($.withQuery(`${this.tab.path}/${t}`))}#ht(){const t=this.#a;return this.#e==="filter"?c`<effwerk-filter-panel
        open
        heading=${a("Demo items · Filter")}
        savable
        scope="demo/items"
        .store=${this.#H}
        .conditions=${Q(t)}
        .groups=${this.#J}
        @effwerk-filter-apply=${e=>{e.stopPropagation(),this.#e=null,this.#h(D(e.detail.conditions))}}
        @effwerk-close=${e=>{e.stopPropagation(),this.#e=null}}
      >
        <!-- 关键字不在这里：只在卡片头的搜索框（effwerk-filter 的 searchable），面板只放结构化的条件（RULES §4 版式第 1 条） -->
        <!-- 日期范围（effwerk-date-range）：值 { from, to }，demoquery.js 拆成接口参数 validFrom / validTo；今天按业务时区；
             能选的头尾 = 看得到的条目里最早、最晚的有效期（列表接口的 validSpan，没有时不限） -->
        <effwerk-date-range name="valid" label=${a("Valid until between")} today=${d.today()} min=${this.#l.validSpan?.first??""} max=${this.#l.validSpan?.last??""}></effwerk-date-range>
      </effwerk-filter-panel>`:this.#e==="import"?c`<demo-item-import
        @demo-import-close=${e=>{e.stopPropagation(),this.#e=null}}
        @demo-import-done=${e=>{e.stopPropagation(),this.#d()}}
      ></demo-item-import>`:this.#e==="columns"?c`<demo-item-columns
        .view=${this.#y}
        .pref=${this.#s[this.#y]}
        .sample=${this.#Q?.[0]??null}
        @demo-columns-close=${e=>{e.stopPropagation(),this.#e=null}}
        @demo-columns-change=${e=>{e.stopPropagation(),this.#s={...this.#s,[e.detail.view]:e.detail.pref}}}
      ></demo-item-columns>`:this.#e!=="selection"&&this.#e!=="price"?m:c`
      <!-- 已选清单里的表和列表一个样子（同一个 stack）：手机上一行一张卡，选过「卡片」「列表」也跟着（组件库修订 227）；
           卡片头最后也有那颗切换按钮（view-toggle，修订 229），在哪儿切都是同一个选择、一起记住；
           卡片头最前是筛选器，只有关键字搜索（searchable，修订 230），按各列显示的文字在已选里本地过滤 -->
      <effwerk-selection-panel
        open
        view-toggle
        searchable
        stack=${this.#o==="card"?"on":this.#o==="list"?"":"auto"}
        @effwerk-view-change=${e=>{e.stopPropagation(),this.#o=e.detail.view,l.saveView(this.#o)}}
        .selection=${this.#r}
        .columns=${k(v,d.can("demo.price"))}
        .cell=${q}
        .actions=${this.#D}
        @effwerk-selection-change=${e=>{e.stopPropagation(),this.#r=e.detail.selection}}
        @effwerk-selection-action=${e=>{e.stopPropagation(),this.#dt(e.detail)}}
        @effwerk-close=${e=>{e.stopPropagation(),this.#e=null}}
      ></effwerk-selection-panel>
      ${this.#e==="price"?c`<demo-item-price
            level="1"
            .ids=${[...this.#r.keys()]}
            @demo-price-close=${e=>{e.stopPropagation(),this.#e="selection"}}
            @demo-price-done=${e=>{e.stopPropagation(),this.#e=null,this.#V(),this.#d()}}
          ></demo-item-price>`:m}
    `}get#D(){const t=[];return d.can("demo.export")&&t.push({key:"export",label:a("Export selected"),submit:a("Export"),fields:[{key:"format",label:a("Format"),options:[{value:"xlsx",label:"Excel"},{value:"csv",label:"CSV"}]}]}),d.can("demo.edit")&&d.can("demo.price")&&t.push({key:"reprice",label:a("Bulk reprice"),submit:a("Reprice…")}),t}async#dt({action:t,values:e,rows:s}){if(t==="reprice"){await this.#k("price");return}this.#lt(e?.format==="csv"?"csv":"xlsx",s)}async#k(t){t==="import"&&await import("./demo-item-list/demo-item-import.js"),t==="columns"&&await import("./demo-item-list/demo-item-columns.js"),(t==="selection"||t==="price")&&await import("../../components/effwerk-selection-panel.js"),t==="price"&&await import("./demo-item-list/demo-item-price.js"),this.#e=t}#ut(t){return this.#m?this.#c?"":t.list.length?a("Loading failed, the rows below are from the previous load."):a("Loading failed."):this.#i.timedOut?a("Generating the summary timed out. Please generate it again."):""}render(){const t=this.#a,e=this.#l,s=d.can("demo.create"),o=d.can("demo.export"),r=this.#D.length>0,n=e.loaded?e.total===0&&!e.filtered:!(t.status||t.category||t.q||t.validFrom);return c`
      <effwerk-table-card
        flat
        ?selectable=${r}
        ?blank=${n}
        ?loading=${this.#c&&!e.loaded}
        ?selecting=${this.#A}
        custom-fields
        .selection=${this.#r}
        @effwerk-custom-fields=${i=>{if(i.stopPropagation(),this.#y=this.#n?"card":"list",l.loaded())this.#k("columns");else{const u=this.#y;l.load(this.signal).catch(()=>null),this.#X({always:!0}).then(()=>{l.loaded()&&(this.#s=l.current()),this.isConnected&&this.#e===null&&u===(this.#n?"card":"list")&&this.#k("columns")})}}}
        @effwerk-selection-mode=${i=>{i.stopPropagation(),this.#A=i.detail.selecting}}
        @effwerk-selection-change=${i=>{i.stopPropagation(),this.#r=i.detail.selection}}
        @effwerk-selection-open=${i=>{i.stopPropagation(),this.#k("selection")}}
      >
        <!-- 有更新时的刷新按钮（stalewatch.js）：工具栏按钮里排第一个（紧跟卡片自己画的多选入口），有更新时亮绿点、加载时转圈；没有更新时不画 -->
        ${this.#f.button()}
        ${s?c`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/icons/add_2.svg"
              tone="quiet"
              size="38"
              label=${a("New item")}
              @click=${()=>this.#Z("new")}
            ></effwerk-icon-button>`:m}
        ${s?c`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/modules/demo/demo-item-list/upload.svg"
              tone="quiet"
              size="38"
              label=${a("Import items")}
              @click=${()=>{this.#k("import")}}
            ></effwerk-icon-button>`:m}
        ${s&&n&&e.loaded?c`<effwerk-icon-button
              class="samples"
              slot="head"
              blank-keep
              icon="/modules/demo/demo-item-list/dataset.svg"
              tone="quiet"
              size="38"
              ?disabled=${this.#b}
              label=${a("Add sample data")}
              @click=${()=>{this.#ot()}}
            ></effwerk-icon-button>`:m}
        ${this.#i.allowed?c`<effwerk-icon-button
              class="summary"
              slot="head"
              icon="/modules/demo/demo-item-list/summarize.svg"
              tone="quiet"
              size="38"
              ?disabled=${this.#i.running||this.#i.starting}
              label=${this.#i.running?a("Generating the summary"):a("Generate summary")}
              @click=${()=>{this.#i.run()}}
            ></effwerk-icon-button>`:m}
        <effwerk-filter
          slot="head"
          count=${e.total}
          ?active=${!!t.validFrom}
          searchable
          search=${t.q}
          .groups=${this.#J}
          @click=${()=>{this.#e="filter"}}
          @effwerk-change=${i=>{i.stopPropagation();const{key:u,value:f}=i.detail;this.#h({[u]:u==="status"?H(f):f})}}
          @effwerk-group-open=${i=>{i.stopPropagation(),this.#Y(i.detail.key)}}
          @effwerk-search=${i=>{i.stopPropagation(),this.#h({q:i.detail.value})}}
        ></effwerk-filter>
        <effwerk-sort
          slot="head"
          .options=${k(it,d.can("demo.price"))}
          key=${t.sort}
          direction=${t.dir}
          @effwerk-change=${i=>{i.stopPropagation(),this.#h({sort:i.detail.key,dir:i.detail.direction})}}
        ></effwerk-sort>
        <!-- 分组方式（组件库修订 465）：卡片头没有字段名，值前面写「分组方式」；第一项「不分组」，选了写进地址的 groupBy、回到第 1 页
             （这一页上的行换了一批，已选的跟着清空，同换筛选条件） -->
        <effwerk-select
          slot="head"
          field=${a("Group by")}
          aria-label=${a("Group by")}
          style="--effwerk-select-height: 38px"
          .options=${Object.entries(W).map(([i,u])=>({value:i,label:u()}))}
          .value=${t.groupBy}
          @effwerk-change=${i=>{i.stopPropagation(),this.#h({groupBy:i.detail.value})}}
        ></effwerk-select>
        ${o?c`<effwerk-icon-button
              slot="head"
              icon="/modules/demo/download.svg"
              tone="quiet"
              size="38"
              ?disabled=${this.#u}
              label=${this.#u?a("Exporting…"):a("Export all (with the current filter and sort, the data comes from the server)")}
              @click=${()=>{this.#ct()}}
            ></effwerk-icon-button>`:m}
        <!-- 卡片 / 列表切换：图标画的是点了以后换成的那一种；选过就记在这台浏览器里 -->
        <effwerk-icon-button
          class="view"
          slot="head"
          icon=${this.#n?"/icons/table_rows_header.svg":"/icons/view_agenda.svg"}
          tone="quiet"
          size="38"
          label=${this.#n?a("Show as a list"):a("Show as cards")}
          @click=${()=>{this.#o=this.#n?"list":"card",l.saveView(this.#o)}}
        ></effwerk-icon-button>
        <!-- 没选过显示方式时 stack="auto"：手机这种窄屏上一行画成一张卡（effwerk-table 的「一行一张卡」，组件库修订 155），宽了照旧是表格；
             选了「卡片」是 stack="on"（宽屏卡排成网格），选了「列表」不写 stack（窄屏照旧是表格、横滚） -->
        <effwerk-table
          variant="card"
          stack=${this.#o==="card"?"on":this.#o==="list"?"":"auto"}
          aria-label=${a("Demo items")}
          ?stack-compact=${this.#s.card?.compact===!0}
          openable
          page-size=${t.pageSize}
          .pageSizes=${C}
          .page=${e.page}
          .total=${e.total}
          empty-text=${!e.loaded||this.#c?a("Loading data…"):e.filtered?a("No matching items"):a("No demo items yet")}
          ?clear-filters=${e.loaded&&e.filtered}
          ?busy=${this.#c}
          failed=${this.#ut(e)}
          pending=${this.#i.running?a("Generating the summary (@{n} s elapsed). It cannot be started again until it finishes.",{n:this.#i.elapsed}):""}
          .columns=${this.#st()}
          .rows=${this.#Q}
          .cell=${q}
          .group=${this.#at()}
          group-collapsible
          .groupLabel=${this.#l.groupBy==="status"?this.#rt:null}
          @effwerk-pick=${i=>{i.stopPropagation(),this.#Z(i.detail.row.id)}}
          @effwerk-clear-filters=${i=>{i.stopPropagation(),this.#h({status:"",category:"",q:"",validFrom:"",validTo:""})}}
          @effwerk-retry=${i=>{i.stopPropagation(),this.#m?this.#c||this.#d():this.#i.timedOut&&this.#i.run()}}
          @effwerk-page-change=${i=>{i.stopPropagation(),this.#h({page:i.detail.page,pageSize:i.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#v?c`<demo-item-detail
            .itemId=${this.#v}
            .segments=${this.#it}
            .tab=${this.tab}
            @demo-item-changed=${i=>{i.stopPropagation(),this.#d()}}
          ></demo-item-detail>`:m}
      ${this.#ht()}
    `}}customElements.get("demo-item-list")||customElements.define("demo-item-list",g);export{g as DemoItemList};
