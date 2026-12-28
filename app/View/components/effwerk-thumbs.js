/*! © 2026 effwerk · build 557e71d58af8e6b8 */
import{LitElement as y,html as l,css as $,render as z,live as S}from"../lit.js";import{tokens as E,resetButton as M,trimLine as C}from"./theme.js";import{showScrim as N,hideScrim as b}from"./utils/scrim.js";import{stateChanged as L}from"./utils/state.js";import{formatSize as D,fileExt as P}from"./utils/upload.js";import{DASH as w}from"./utils/format.js";import{composedContains as A,deepActiveElement as O}from"./utils/focus.js";import"./effwerk-scroll.js";import"./effwerk-round-button.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-input.js";import"./effwerk-popover.js";import{T as r,subscribe as q,unsubscribe as I}from"./utils/i18n.js";import{motionLevel as g,motionFactor as k,trackPress as j,pressOrigin as B,reducedMotion as V}from"./utils/motion.js";j();const T=["MP4","M4V","MOV","WEBM"],p=u=>u?.kind?u.kind==="video":T.includes(String(u?.name||u?.url||"").split(/[?#]/)[0].split(".").pop().toUpperCase()),m=u=>p(u)?u.thumb??u.poster??"":u.thumb??u.url;class c extends y{static properties={images:{attribute:!1},size:{type:Number},info:{type:Boolean},notes:{type:Boolean,reflect:!0},noteMax:{type:Number,attribute:"note-max"},orient:{type:Boolean}};static styles=[E,M,$`
      :host {
        display: block;
        /* 网格项 / flex 项的最小尺寸默认是内容宽度 —— 不清零的话带子撑不下去，
           会把表格那一格顶宽（同 effwerk-fieldset 的 ::slotted 那条） */
        min-width: 0;
        --tile: var(--effwerk-thumbs-size, 48px);
      }
      .tile {
        display: block;
        overflow: hidden;
        box-sizing: border-box;
        width: var(--tile);
        height: var(--tile);
        border-radius: var(--effwerk-thumbs-radius, 50%);
        /* 图片容器的底色：图没加载出来、或者**压根没有图**时，露出来的就是它 */
        background: var(--effwerk-thumbs-placeholder, light-dark(#dddddd, #353535));
        /* 没有图的那个圆不可点，手型也就不给 */
        cursor: default;
      }
      /* **有图那档给手型** ——「列表项一律不换手型」（COMPONENTS §3 视觉约定）说的是
         整行可点的表格行 / 下拉项那种「点哪儿都算」的东西；这一格是个**明确的按钮**
         （点开放大层），照项目惯例按钮就是 pointer（resetButton 给的也是它） */
      button.tile {
        cursor: pointer;
      }
      /* 悬停反馈也只给**真有图**那档：空的那个圆点了没有东西可开 */
      @media (hover: hover) and (pointer: fine) {
        button.tile:hover {
          filter: brightness(0.94);
        }
      }
      .tile img {
        display: block;
        width: 100%;
        height: 100%;
        /* cover 不是 contain：横图放进方格子里，contain 会上下留两条白边，
           一排缩略图里就它两头是白的，看着像没加载完（同 effwerk-image-upload） */
        object-fit: cover;
        /* 缩略图点了是放大，长按不出系统的「存储图片 / 拷贝」菜单、不拖出去（iOS 认这一条；
           安卓 Chrome 靠框架整页拦 contextmenu，DESIGN §7.11「长按图片」）。放大看的那张也一样 */
        -webkit-touch-callout: none;
        -webkit-user-drag: none;
      }
      /* 视频的播放标记（修订 457）：压在封面正中 */
      .tile {
        position: relative;
      }
      .mark {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: rgb(0 0 0 / 55%);
        color: #ffffff;
        pointer-events: none;
      }
    `];#p=-1;get#i(){return this.#p}set#i(e){const t=this.#p;this.#p=e,L(this,"#at",t,e)}#e=null;#f=!1;#m=0;#E=new Set;get#w(){return this.#i>=0&&p(this.#a[this.#i])}#c(){this.#e&&(delete this.#e.dataset.idle,clearTimeout(this.#m),this.#f&&(this.#m=setTimeout(()=>this.#e&&(this.#e.dataset.idle=""),3e3)))}#M=e=>{if(e.pointerType==="mouse")return this.#c();e.type!=="pointerdown"||!this.#d(e,"clip")||(this.#e.dataset.idle!=null?this.#c():(clearTimeout(this.#m),this.#f&&(this.#e.dataset.idle="")))};#b(e){this.#f=e,this.#c()}#X(e){const t=document.createElement("a");t.href=e.url,t.download=e.name||"",t.click()}#n=!1;#r="";#t={scale:1,x:0,y:0,at:-1};#s=new Map;#h=null;#o={r:0,f:!1};#x(e){const{r:t,f:i}=this.#o;this.#o={r:(t+(i?-e:e)+4)%4,f:i},this.#v()}#H(){this.#o={...this.#o,f:!this.#o.f},this.#v()}#Y(){this.#o={r:0,f:!1},this.#v()}#v(){this.#t={scale:1,x:0,y:0,at:this.#i};const e=this.#e?.querySelector("figure img");e&&!V()&&(e.style.transition="transform 200ms ease",clearTimeout(this.#y),this.#y=setTimeout(()=>e.style.transition="",220)),this.#l()}#y=0;#C(e){const{r:t,f:i}=this.#o;if(this.#o={r:0,f:!1},!t&&!i)return;const o=this.#a[e];o&&this.dispatchEvent(new CustomEvent("effwerk-orient",{detail:{index:e,image:o,rotate:t*90,flip:i},bubbles:!0,composed:!0}))}static#N=4;#U=e=>{this.#w||e.pointerType!=="touch"&&this.#t.scale<=1||(this.#s.set(e.pointerId,{x:e.clientX,y:e.clientY}),e.currentTarget.setPointerCapture?.(e.pointerId),this.#D())};#Z=e=>{if(!this.#s.has(e.pointerId))return;this.#s.set(e.pointerId,{x:e.clientX,y:e.clientY});const t=[...this.#s.values()],i=this.#h;if(i)if(t.length>=2){const o=c.#P(t),s=c.#u(i.scale*o.dist/i.dist,1,c.#N);this.#g(s,i.x+(o.cx-i.cx),i.y+(o.cy-i.cy))}else this.#t.scale>1&&this.#g(this.#t.scale,i.x+(t[0].x-i.cx),i.y+(t[0].y-i.cy))};#L=e=>{this.#s.delete(e.pointerId)&&(this.#s.size===0&&this.#t.scale<=1?this.#g(1,0,0):this.#D())};#D(){const e=[...this.#s.values()];if(e.length===0){this.#h=null;return}const t=c.#P(e);this.#h={dist:t.dist,cx:t.cx,cy:t.cy,scale:this.#t.scale,x:this.#t.x,y:this.#t.y}}static#P(e){const[t,i]=e;return i?{dist:Math.max(1,Math.hypot(i.x-t.x,i.y-t.y)),cx:(t.x+i.x)/2,cy:(t.y+i.y)/2}:{dist:1,cx:t.x,cy:t.y}}static#u(e,t,i){return Math.min(i,Math.max(t,e))}#g(e,t,i){const o=this.#e?.querySelector("figure img"),s=o?o.offsetWidth*(e-1)/2:0,a=o?o.offsetHeight*(e-1)/2:0;this.#t={scale:e,x:c.#u(t,-s,s),y:c.#u(i,-a,a),at:this.#i},this.#A()}#A(){const e=this.#e?.querySelector("figure img");if(!e)return;const{scale:t,x:i,y:o}=this.#t,{r:s,f:a}=this.#o;let h=1;if(s%2&&e.offsetWidth&&e.offsetHeight){const f=e.parentElement,d=f.querySelector("figcaption"),x=f.clientWidth,v=f.clientHeight-(d?d.offsetHeight+12:0);h=Math.min(x/e.offsetHeight,v/e.offsetWidth,e.naturalWidth/e.offsetWidth||1)}const n=s||a?` scaleX(${a?-1:1}) rotate(${s*90}deg)`:"";e.style.transform=t===1&&!i&&!o&&h===1&&!n?"":`translate(${i}px, ${o}px) scale(${t*h})${n}`}#O=e=>{if(!(this.#i<0)){if(e.key==="Escape"){e.stopPropagation();return}if(!e.composedPath()[0]?.matches?.("input, textarea, [contenteditable]")){if(this.#c(),this.orient&&!this.#w&&(e.key==="r"||e.key==="R")&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault(),this.#x(e.shiftKey?-1:1);return}e.key==="ArrowLeft"?this.#k(-1):e.key==="ArrowRight"?this.#k(1):(e.key==="ArrowUp"||e.key==="ArrowDown")&&!this.#w&&(e.preventDefault(),this.#I(Math.exp((e.key==="ArrowUp"?60:-60)/180)))}}};#q=e=>{if(!(this.#i<0)&&(e.cancelable&&e.preventDefault(),!this.#d(e,"info-panel"))){if(!e.ctrlKey&&this.#d(e,"film")){const t=this.#e?.querySelector(".film")?.viewport;t&&t.scrollBy({left:e.deltaX||e.deltaY});return}this.#w||this.#I(Math.exp(-c.#u(e.deltaY,-60,60)/180))}};#I(e){let t=c.#u(this.#t.scale*e,1,c.#N);Math.abs(t-1)<1e-6&&(t=1),this.#g(t,this.#t.x,this.#t.y)}#j=e=>{this.#i<0||this.#d(e,"film")||this.#d(e,"clip")||e.cancelable&&e.preventDefault()};#d(e,t){return e.composedPath().some(i=>i?.classList?.contains?.(t))}constructor(){super(),this.images=[],this.size=0,this.info=!1,this.notes=!1,this.noteMax=100,this.orient=!1}disconnectedCallback(){super.disconnectedCallback(),I(this),clearTimeout(this.#y),this.#S()}get#a(){return(this.images??[]).map(e=>typeof e=="string"?{url:e}:e).filter(e=>e?.url)}open(e=0){const t=this.#a;t.length&&this.#B(Math.min(t.length-1,Math.max(0,Math.trunc(Number(e))||0)))}#B(e){this.#i=e;const t=this.#a[e];this.dispatchEvent(new CustomEvent("effwerk-open",{detail:{index:e,image:t},bubbles:!0,composed:!0}))}#k(e){const t=this.#a;t.length<2||(this.#i=(this.#i+e+t.length)%t.length)}#$=null;#V=-1;#z=!1;static#T(e,t){const i=e.getBoundingClientRect(),o=Math.min(i.width,i.height),s=Math.min(t.width,t.height)/o,a=t.left+t.width/2-(i.left+i.width/2),h=t.top+t.height/2-(i.top+i.height/2),n=(i.width-o)/2,f=(i.height-o)/2,d=Number.parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;return{small:{translate:`${a}px ${h}px`,scale:String(s),clipPath:`inset(${f}px ${n}px round ${t.radius/s}px)`},big:{translate:"0px 0px",scale:"1",clipPath:`inset(0px 0px round ${d}px)`}}}#G(){const e=this.#e,t=g();if(this.#$=B(),this.#V=this.#i,!e||t==="none"||typeof e.animate!="function")return;const i=k();for(const h of e.querySelectorAll(":scope > :not(figure)"))h.animate([{opacity:0},{opacity:1}],{duration:160*i,easing:"linear"});const o=e.querySelector("figure img");if(!o)return;const s=this.#$,a=()=>{if(!(this.#e!==e||!o.isConnected))if(t==="fade")o.animate([{opacity:0},{opacity:1}],{duration:120*i,easing:"linear"});else if(s){const{small:h,big:n}=c.#T(o,s);o.animate([h,n],{duration:240*i,easing:"cubic-bezier(0.05, 0.7, 0.1, 1)"})}else o.animate([{opacity:0,scale:"0.94"},{opacity:1,scale:"1"}],{duration:180*i,easing:"cubic-bezier(0.05, 0.7, 0.1, 1)"})};o.complete&&o.naturalWidth?a():o.addEventListener("load",a,{once:!0})}#J(){if(this.#z)return;const e=this.#e,t=g(),i=e?.querySelector("figure img");if(!e||!i||t==="none"||typeof i.animate!="function"){this.#S();return}this.#z=!0;const o=k();e.style.pointerEvents="none";for(const n of e.querySelectorAll(":scope > *"))n.style.pointerEvents="none";b(this);for(const n of e.querySelectorAll(":scope > :not(figure), figcaption"))n.animate([{opacity:1},{opacity:0}],{duration:120*o,easing:"linear",fill:"forwards"});const s=this.#i===this.#V?this.#$:null;let a;if(t==="fade")a=i.animate([{opacity:1},{opacity:0}],{duration:100*o,easing:"linear",fill:"forwards"});else if(s&&this.#t.scale===1&&!this.#o.r&&!this.#o.f){const{small:n,big:f}=c.#T(i,s);a=i.animate([f,{...n,opacity:1,offset:.9},{...n,opacity:0}],{duration:180*o,easing:"cubic-bezier(0.3, 0, 0.8, 0.15)",fill:"forwards"})}else a=i.animate([{opacity:1,scale:"1"},{opacity:0,scale:"0.94"}],{duration:140*o,easing:"cubic-bezier(0.3, 0, 0.8, 0.15)",fill:"forwards"});const h=()=>{if(this.#z=!1,this.#e===e){for(const n of[e,...e.querySelectorAll(":scope > *")])n.style.pointerEvents="";for(const n of e.querySelectorAll("*"))for(const f of n.getAnimations())f.cancel();this.#S()}};a.finished.then(h,h)}#S(){this.#i<0?this.#l():this.#i=-1}updated(e){["#at","images","info","notes","noteMax"].some(t=>e.has(t))&&this.#l()}#l(){const e=this.#a,t=this.#i;if(t<0||t>=e.length){this.#t.at>=0&&this.#C(this.#t.at),t>=0&&(this.#p=-1),this.#n=!1,this.#r="",this.#e&&(b(this),document.removeEventListener("keydown",this.#O,!0),document.removeEventListener("wheel",this.#q,!0),document.removeEventListener("touchmove",this.#j,!0),this.#e.remove(),this.#e=null,clearTimeout(this.#m),this.#f=!1,this.#s.clear(),this.#h=null,this.#t={scale:1,x:0,y:0,at:-1});return}const i=!this.#e;this.#e||(c.ensureStyle(),this.#e=document.createElement("div"),this.#e.className="effwerk-thumbs-viewer",this.#e.addEventListener("pointermove",this.#M),this.#e.addEventListener("pointerdown",this.#M),document.body.append(this.#e),N(this,void 0,1e3),document.addEventListener("keydown",this.#O,!0),document.addEventListener("wheel",this.#q,{capture:!0,passive:!1}),document.addEventListener("touchmove",this.#j,{capture:!0,passive:!1}));const o=e[t],s=e.length>1,a=p(o),n=[this.notes?String(o.note??"").trim():"",s?`${t+1} / ${e.length}`:""].filter(Boolean).join(" · ");this.#t.at!==t&&(this.#t.at>=0&&this.#C(this.#t.at),this.#s.clear(),this.#h=null,this.#t={scale:1,x:0,y:0,at:t},this.#n=!1,this.#r="",this.#f=!1,this.#c()),(!this.info||!this.notes)&&(this.#n=!1,this.#r=""),z(l`
        <!-- 点图、点图外面那一圈都不关 —— 出口只有右上角那颗 ✕ -->
        <figure
          class=${a?"is-video":""}
          @pointerdown=${this.#U}
          @pointermove=${this.#Z}
          @pointerup=${this.#L}
          @pointercancel=${this.#L}
        >
          <!-- ⚠ draggable=false 不能省：<img> 在浏览器里**默认可拖拽**，鼠标一拖就起了
               原生拖放会话，把 pointer 事件 cancel 掉 —— 放大之后「拖着挪图」只挪得动第一下
               （实测请求挪 60 只挪了 12，正好是第一步）。触摸那条不受影响（不起 DnD） -->
          <!-- 放大看的这一张长按也不出系统的「存储图片 / 拷贝」菜单（用户定，组件库修订 319；修订 314 时留着、写过 data-image-menu）：
               iOS 靠下面样式里的 -webkit-touch-callout，安卓靠框架整页拦 contextmenu（DESIGN §7.11「长按图片」） -->
          ${a?this.#E.has(o.url)?l`<div class="fail" role="note">
                  <span>${r("This video cannot be played on this device. Download it to play locally.")}</span>
                  <button type="button" class="download" @click=${()=>this.#X(o)}>${r("Download")}</button>
                </div>`:l`<video
                  class="clip"
                  .src=${o.url}
                  poster=${o.poster??o.thumb??""}
                  controls
                  playsinline
                  autoplay
                  preload="metadata"
                  @play=${()=>this.#b(!0)}
                  @pause=${()=>this.#b(!1)}
                  @ended=${()=>this.#b(!1)}
                  @error=${()=>{this.#E.add(o.url),this.#b(!1),this.#l()}}
                ></video>`:l`<img src=${o.url} alt=${o.name??""} draggable="false" />`}
          ${n?l`<figcaption>${n}</figcaption>`:""}
        </figure>
        <!-- 关：实心深色圆 + 白 ✕（effwerk-round-button），**摆在右上角**（见 ensureStyle 里 .close 那条） -->
        <effwerk-round-button
          class="tool close"
          icon="close"
          color="dark"
          size="40"
          label=${r("Close")}
          @click=${()=>this.#J()}
        ></effwerk-round-button>
        <!-- 左下角那颗 i（info 才有）：摆在 many 那段**前面** —— Lit 按模板位置复用节点，
             放后面的话翻到一张 / 多张切换时整个浮层会被重建，开着的也跟着没了 -->
        ${this.info?this.#ee(o,t):""}
        ${this.orient&&!a?this.#Q():""}
        ${s?l`
              <!-- 翻页这两颗和 ✕ 一套：同一个组件、同一档深色、同一个直径 ——
                   层里就这三颗按钮，长相各来一套只会看着像拼的。
                   图标用 24 档（icons/arrow_*_24.svg）：40 的圆里画布 25，拿 20 档放大顶替
                   字形会失准 -->
              <effwerk-round-button
                class="tool prev"
                icon="arrow_back_24"
                color="dark"
                size="40"
                label=${r("Previous image")}
                @click=${()=>this.#k(-1)}
              ></effwerk-round-button>
              <effwerk-round-button
                class="tool next"
                icon="arrow_forward_24"
                color="dark"
                size="40"
                label=${r("Next image")}
                @click=${()=>this.#k(1)}
              ></effwerk-round-button>
              <!-- 底下那条胶片带：多张时在这儿挑，滚的仍旧是 effwerk-scroll -->
              <effwerk-scroll class="film" axis="x" bar-space>
                <div class="reel">
                  ${e.map((f,d)=>l`
                      <button
                        type="button"
                        class=${d===t?"shot is-on":"shot"}
                        aria-label=${f.name??r("Image @{n}",{n:d+1})}
                        aria-current=${d===t?"true":"false"}
                        @click=${()=>this.#i=d}
                      >
                        ${m(f)?l`<img src=${m(f)} alt="" loading="lazy" />`:""}
                        ${p(f)?l`<span class="mark"><effwerk-icon name="play_arrow" .size=${16}></effwerk-icon></span>`:""}
                      </button>
                    `)}
                </div>
              </effwerk-scroll>
            `:""}
      `,this.#e),this.#A(),i&&this.#G(),s&&requestAnimationFrame(()=>this.#e?.querySelector(".film .is-on")?.scrollIntoView({block:"nearest",inline:"center"}))}#Q(){const e=this.#o.r||this.#o.f;return l`
      <!-- 左上角：四个角里唯一空着的（右上 ✕、左下 i、底下胶片带）。同那三颗一套：深色 40 圆、24 档图标；
           「还原」只在调整过时出现 -->
      <div class="tool orient" role="toolbar" aria-label=${r("Adjust orientation")}>
        <effwerk-round-button icon="rotate_left_24" color="dark" size="40" label=${r("Rotate left")} @click=${()=>this.#x(-1)}></effwerk-round-button>
        <effwerk-round-button icon="rotate_right_24" color="dark" size="40" label=${r("Rotate right")} @click=${()=>this.#x(1)}></effwerk-round-button>
        <effwerk-round-button icon="flip_24" color="dark" size="40" label=${r("Flip horizontally")} @click=${()=>this.#H()}></effwerk-round-button>
        ${e?l`<effwerk-round-button icon="undo_24" color="dark" size="40" label=${r("Reset orientation")} @click=${()=>this.#Y()}></effwerk-round-button>`:""}
      </div>
    `}#ee(e,t){const i=Number(e.size);return l`
      <effwerk-popover
        class="tool info"
        placement="cover-start-up"
        @effwerk-open=${o=>o.stopPropagation()}
        @effwerk-close=${o=>{o.stopPropagation(),this.#F()}}
      >
        <!-- 32 见方（比那三颗 40 的小一档：它是辅助入口，不是看图的主操作）。
             32 的圆里画布是 20（组件按 0.625 × 直径算），所以用 20 档的 info_i，不是 _24 -->
        <effwerk-round-button
          slot="anchor"
          icon="info_i"
          color="dark"
          size="32"
          label=${r("Image information")}
        ></effwerk-round-button>
        <div class="info-panel">
          <div class="panel-head">
            <div class="side">
              <effwerk-icon name="info_i"></effwerk-icon>
              <span class="title">${r("Image information")}</span>
            </div>
            <div class="side">
              <!-- 面板不在 anchor 槽里，点它不会冒到 anchor 上去切开合，得显式 hide() -->
              <effwerk-icon-button
                icon="close"
                tone="plain"
                icon-size="24"
                label=${r("Close")}
                @click=${o=>o.currentTarget.closest("effwerk-popover")?.hide()}
              ></effwerk-icon-button>
            </div>
          </div>
          <div class="info-fields">
            ${this.notes?this.#te(e,t):""}
            <effwerk-input label=${r("File name")} .value=${e.name||w} readonly></effwerk-input>
            <div class="info-row">
              <!-- 没给 size 就是 -，别让 formatSize 把 undefined 算成「0 KB」冒充一个真值 -->
              <effwerk-input
                label=${r("File size")}
                .value=${e.size!=null&&Number.isFinite(i)?D(i):w}
                readonly
              ></effwerk-input>
              <effwerk-input
                label=${r("File type")}
                .value=${e.ext?String(e.ext).toUpperCase():P(e.name)||w}
                readonly
              ></effwerk-input>
            </div>
          </div>
        </div>
      </effwerk-popover>
    `}#te(e,t){const i=this.#n;return l`
      <div>
        <span class="note-label">${r("Note")}</span>
        <!-- 占位盒按查看态定高（42），编辑态那块浮上去盖住它 —— 进出编辑态浮层高度不变 -->
        <div class="note-box">
          <div class="note ${i?"is-editing":""}">
            <input
              type="text"
              maxlength=${this.noteMax}
              .value=${S(i?this.#r:e.note??"")}
              ?readonly=${!i}
              placeholder=${r("Note about the image")}
              aria-label=${r("Image note")}
              @input=${o=>this.#r=o.target.value}
              @keydown=${o=>{o.key!=="Enter"||!i||(o.preventDefault(),this.#R(e,t))}}
            />
            <div class="note-actions">
              ${i?l`
                    <effwerk-icon-button
                      icon="check"
                      tone="plain"
                      size="24"
                      icon-size="20"
                      label=${r("Save note")}
                      @click=${()=>this.#R(e,t)}
                    ></effwerk-icon-button>
                    <effwerk-icon-button
                      icon="close"
                      tone="plain"
                      size="24"
                      icon-size="20"
                      label=${r("Discard changes")}
                      @click=${()=>this.#F()}
                    ></effwerk-icon-button>
                  `:l`
                    <effwerk-icon-button
                      icon="edit_note"
                      tone="plain"
                      size="24"
                      icon-size="24"
                      label=${r("Edit note")}
                      @click=${()=>this.#ie(e)}
                    ></effwerk-icon-button>
                  `}
            </div>
          </div>
        </div>
      </div>
    `}#ie(e){if(!this.notes)return;this.#n=!0,this.#r=e.note??"",this.#l();const t=this.#e?.querySelector(".note.is-editing input");t&&(t.focus(),t.setSelectionRange(t.value.length,t.value.length))}#F(){if(!this.#n)return;const e=this.#W();this.#n=!1,this.#r="",this.#l(),this.#K(),e&&this.#_()}#R(e,t){if(!this.notes)return;const i=this.#W(),o=this.#r;this.#n=!1,this.#r="",this.#l(),this.#K(),i&&this.#_(),this.dispatchEvent(new CustomEvent("effwerk-note",{detail:{index:t,image:e,note:o},bubbles:!0,composed:!0}))}#W(){const e=this.#e?.querySelector(".note.is-editing"),t=O();return!!e&&!!t&&A(e,t)}#_(){const e=this.#e?.querySelector(".note:not(.is-editing) effwerk-icon-button");e&&Promise.resolve(e.updateComplete).then(()=>{e.isConnected&&e.checkVisibility()&&e.focus()})}#K(){const e=this.#e?.querySelector(".note input");e&&(e.scrollLeft=0)}static ensureStyle(){const e="effwerk-thumbs-style";if(document.getElementById(e))return;const t=document.createElement("style");t.id=e,t.textContent=`
      .effwerk-thumbs-viewer {
        position: fixed;
        /* 压在遮罩之上。遮罩基准是 1000（见 #syncViewer 里 showScrim 那条）——
           高过所有面板（901 / 903 / 905），从面板里点开也盖得住、面板一起被压暗 */
        z-index: var(--effwerk-thumbs-z, 1001);
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 60px 40px;
        box-sizing: border-box;
        pointer-events: none;
        /* **这一层自己也要把滚动圈住**，不能只靠 utils/scrim.js 锁 html。
           遮罩身上那两条（overscroll-behavior / touch-action）只护得住遮罩自己那块，
           而这一层盖在它上面：figure 铺满整层、胶片带和按钮也都是 pointer-events: auto，
           指针实际压着的是这里。锁一旦不生效（iOS Safari 上 overflow: hidden 本来就锁不住，
           见 utils/scrim.js 的 lockScroll；页面内部自己开了滚动容器又没 registerScrollLock 也一样），
           滚轮就直接穿到后面的页面上去了。
           ⚠ overscroll-behavior **只对滚动容器生效**，所以要先有 overflow: hidden ——
           光写 contain 是条死规则（实测：层的计算值是 visible / auto / auto，一条都没拦住）。 */
        overflow: hidden;
        overscroll-behavior: contain;
        /* ⚠ 这儿**不能**再加一条 touch-action: none —— 它会顺着扁平树把底下胶片带的
           横向拨动一起挡掉（实测：滚轮拨得动 124、手指拨完还是 0），
           而且给 .film 单独写 pan-x 也救不回来。拦穿透靠上面那条 contain 就够了。 */
      }
      .effwerk-thumbs-viewer > * {
        pointer-events: auto;
      }
      .effwerk-thumbs-viewer figure {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        /* 铺满整个放大层，图在正中；点图、点图外面那一圈都不关（出口只有右上角那颗 ✕） */
        width: 100%;
        height: 100%;
        margin: 0;
        justify-content: center;
      }
      /* 有胶片带时底下让出一截，大图不压在它上面 */
      .effwerk-thumbs-viewer:has(.film) {
        padding-bottom: 96px;
      }
      .effwerk-thumbs-viewer figure img {
        /* 长按不出系统的图片菜单（iOS；安卓由框架整页拦） */
        -webkit-touch-callout: none;
        /* contain：放大是为了看全，不裁（缩略图那档才是 cover） */
        object-fit: contain;
        /* **只封顶、不放大**：给的是 max- 不是宽高 100%。
           照片按自己的原尺寸显示，大过屏幕才收；换成 100% 的话，小图会被拉上去糊掉 */
        max-width: 100%;
        max-height: 100%;
        min-height: 0;
        border-radius: var(--effwerk-radius, 3px);
        background: var(--effwerk-surface, #ffffff);
        /* 缩放的原点是图的中心，平移量也是按这个算的（见 #setZoom 里那两条夹逼） */
        transform-origin: center center;
      }
      /* 双指放大归组件自己管（见 #onPointerDown）：不给 none 的话浏览器会先把手势
         当成滚动 / 缩放收走，pointermove 走到一半就断。
         ⚠ **给 figure 不给外面那层** —— figure 铺满整层，所以捏在图外面那圈黑底也算数；
         而写在层上那条会把底下胶片带的横向拨动一起挡掉（胶片带是 figure 的兄弟，不受这条影响）*/
      .effwerk-thumbs-viewer figure {
        touch-action: none;
      }
      /* 视频（修订 457）：手势全交给系统播放器 */
      .effwerk-thumbs-viewer figure.is-video {
        touch-action: auto;
      }
      .effwerk-thumbs-viewer figure video {
        max-width: 100%;
        max-height: 100%;
        min-height: 0;
        border-radius: var(--effwerk-radius, 3px);
        background: #000000;
      }
      /* 翻页按钮跟着播放器控件淡出、淡入（见 #wake） */
      .effwerk-thumbs-viewer .prev,
      .effwerk-thumbs-viewer .next {
        transition: opacity 0.25s;
      }
      .effwerk-thumbs-viewer[data-idle] .prev,
      .effwerk-thumbs-viewer[data-idle] .next {
        opacity: 0;
        pointer-events: none;
      }
      .effwerk-thumbs-viewer .fail {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 15px;
        max-width: 320px;
        color: #ffffff;
        font-family: var(--effwerk-font, sans-serif);
        font-size: 14px;
        line-height: 20px;
        text-align: center;
      }
      .effwerk-thumbs-viewer .download {
        height: 38px;
        padding: 0 16px;
        border: 1px solid #ffffff;
        border-radius: var(--effwerk-radius, 3px);
        background: transparent;
        color: #ffffff;
        font: inherit;
        cursor: pointer;
      }
      .effwerk-thumbs-viewer .shot {
        position: relative;
      }
      .effwerk-thumbs-viewer .mark {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: rgb(0 0 0 / 55%);
        color: #ffffff;
        pointer-events: none;
      }
      .effwerk-thumbs-viewer figcaption {
        flex: none;
        /* 备注最长 100 字，窄屏上一行放不下 —— 折行、居中，别把 figure 顶宽 */
        max-width: 100%;
        text-align: center;
        overflow-wrap: anywhere;
        color: #ffffff;
        font-family: var(--effwerk-font, sans-serif);
        font-size: 14px;
        line-height: 20px;
      }
      .effwerk-thumbs-viewer .tool {
        position: absolute;
      }
      /* **右上角**：灯箱关闭按钮的惯常位置。
         和右边那颗「下一张」同一条竖线（right 20），一个在顶、一个在中线，不会挤在一起 */
      .effwerk-thumbs-viewer .close {
        top: 20px;
        right: 20px;
      }
      /* 方向调整那一排（orient）：左上角，和 ✕ 同一条横线；四颗 40 + 间距 10 共 190，
         320 宽的屏上离右边的 ✕ 还有 50 */
      .effwerk-thumbs-viewer .orient {
        top: 20px;
        left: 20px;
        display: flex;
        gap: 10px;
      }
      /* 翻页按钮摆左右两边的中线上（灯箱的老规矩），不挤在 ✕ 旁边 */
      .effwerk-thumbs-viewer .prev,
      .effwerk-thumbs-viewer .next {
        top: 50%;
        transform: translateY(-50%);
      }
      .effwerk-thumbs-viewer .prev {
        left: 20px;
      }
      .effwerk-thumbs-viewer .next {
        right: 20px;
      }
      /* **左下角**那颗 i（浮层的宿主）：和左边那颗「上一张」同一条竖线，
         右边那条竖线上是 ✕ / 下一张 —— 四个角用了三个，左上留给方向调整那一排（没开 orient 时空着） */
      .effwerk-thumbs-viewer .info {
        left: 20px;
        bottom: 20px;
      }
      /* popover 的宿主是 inline-block，按钮坐在它那一行的基线上 —— 基线底下还垫着降部那截，
         宿主比按钮高出一点、按钮就离底 20.39 而不是 20。按钮改成块级就没有这一行了 */
      .effwerk-thumbs-viewer .info effwerk-round-button {
        display: block;
      }
      /* 胶片带：多张时在这儿挑哪一张。滚的仍旧是 effwerk-scroll（见 docs/COMPONENTS.md）。
         左右都钉住 + max-content + auto 外边距：图少时居中，多了就在这条里滚 */
      .effwerk-thumbs-viewer .film {
        position: absolute;
        left: 20px;
        right: 20px;
        bottom: 20px;
        max-width: max-content;
        margin-inline: auto;
        /* 带子是拿手指横着拨的，纵向不给 —— 那正是要拦的穿透方向 */
        touch-action: pan-x;
      }
      /* 有左下角那颗 i（info）时左右各让开 62 = 边距 20 + i 32 + 间距 10 —— 图多到要滚时带子
         不会伸到那颗按钮底下；右边没有按钮也让一样多，带子才仍旧居中。没有 i 就还是 20 */
      .effwerk-thumbs-viewer:has(> .info) .film {
        left: 62px;
        right: 62px;
      }
      .effwerk-thumbs-viewer .reel {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: var(--effwerk-thumbs-film, 56px);
        gap: 8px;
        /* 内容自己撑到 max-content，尾部那点空白才算得进可滚动范围
           （同 effwerk-image-upload / effwerk-tabs，见 docs/COMPONENTS.md「滚动一律用 effwerk-scroll」） */
        min-width: max-content;
      }
      .effwerk-thumbs-viewer .shot {
        /* 这一层在 light DOM 里，theme.js 的 resetButton 够不着，按钮得自己抹平 */
        display: block;
        overflow: hidden;
        box-sizing: border-box;
        height: var(--effwerk-thumbs-film, 56px);
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: var(--effwerk-radius, 3px);
        background: rgba(255, 255, 255, 0.15);
        appearance: none;
        /* 列表项一律不换手型 */
        cursor: default;
        /* 没选中的压暗，一眼看得出现在在看哪张 */
        opacity: 0.5;
      }
      @media (hover: hover) and (pointer: fine) {
        .effwerk-thumbs-viewer .shot:hover {
          opacity: 0.8;
        }
      }
      /* 选中的规则写在 :hover 后面 —— 鼠标停在当前那张上时它保持选中态，不被冲淡
         （同下拉列表、同页签栏） */
      .effwerk-thumbs-viewer .shot.is-on {
        opacity: 1;
        /* 描边画在里面：outline 不占位，画外面会和相邻那张挤在一起 */
        outline: 2px solid #ffffff;
        outline-offset: -2px;
      }
      .effwerk-thumbs-viewer .shot img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        /* 胶片带同缩略图：长按不出系统菜单、不拖出去 */
        -webkit-touch-callout: none;
        -webkit-user-drag: none;
      }

      /* ── 「图片信息」浮层（.info-panel / .panel-head / .note…）──
         这一层在 light DOM 里，theme.js 的 tokens 只定义在各组件的 :host 上、够不着，
         所以每个变量都带着和 tokens 一样的回退值 */
      .effwerk-thumbs-viewer .info-panel {
        box-sizing: border-box;
        padding: 10px;
        border: 1px solid var(--effwerk-border, #dddddd);
        border-radius: var(--effwerk-radius, 3px);
        background: var(--effwerk-field, #fcfcfc);
        color: var(--effwerk-text, #444444);
        font-family: var(--effwerk-font, sans-serif);
      }
      /* 标题栏左右两区（左：图标 + 标题，右：✕），同 effwerk-upload */
      .effwerk-thumbs-viewer .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
        font-size: 14px;
        line-height: 1;
      }
      .effwerk-thumbs-viewer .panel-head .side {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      /* 本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine） */
      .effwerk-thumbs-viewer .panel-head .title {
        ${C}
        white-space: nowrap;
      }
      .effwerk-thumbs-viewer .panel-head effwerk-icon {
        flex: none;
      }
      /* 叫 info-fields 不叫 info：.info 已经是左下角那颗按钮（浮层宿主）的定位类 */
      .effwerk-thumbs-viewer .info-fields {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: var(--effwerk-thumbs-info-width, 260px);
      }
      .effwerk-thumbs-viewer .info-row {
        display: flex;
        gap: 10px;
      }
      .effwerk-thumbs-viewer .info-row > * {
        flex: 1 1 0;
        min-width: 0;
      }
      .effwerk-thumbs-viewer .note-label {
        display: block;
        margin-bottom: 2px;
        margin-left: 3px;
        color: var(--effwerk-text-label, #555555);
        font-size: 14px;
        line-height: 1;
      }
      /* 占位盒按查看态定高 42，编辑态（71）浮上去盖住它 —— 进出编辑态浮层高度不变 */
      .effwerk-thumbs-viewer .note-box {
        position: relative;
        height: 42px;
      }
      /* 查看态：一行，42 = 上下内边距 20 + 一行 20 + 描边 2 */
      .effwerk-thumbs-viewer .note {
        display: flex;
        align-items: center;
        gap: 5px;
        box-sizing: border-box;
        height: 100%;
        padding: 10px;
        border: 1px solid transparent;
        border-radius: var(--effwerk-radius, 3px);
        background: var(--effwerk-fill-input, #eeeeee);
      }
      .effwerk-thumbs-viewer .note .note-actions {
        /* 按钮 24 比这一行的 20 高，上下各吃掉 2 的内边距，框高才正好是 42 */
        margin-block: -2px;
      }
      /* 编辑态：两行（输入在上、✓ ✕ 在下，中间 5）= 20 + 20 + 5 + 24 + 2 = 71 */
      .effwerk-thumbs-viewer .note.is-editing {
        position: absolute;
        z-index: 2;
        top: 0;
        right: 0;
        left: 0;
        flex-direction: column;
        align-items: stretch;
        height: 71px;
        border-color: var(--effwerk-border-focus, #444444);
        /* 能打字的地方一律白底，同 effwerk-input */
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
      }
      .effwerk-thumbs-viewer .note.is-editing .note-actions {
        margin-block: 0;
      }
      .effwerk-thumbs-viewer .note input {
        /* 界面整体 user-select: none，可编辑控件要还回来（查看态也要能选中复制） */
        -webkit-user-select: text;
        user-select: text;
        flex: 1 1 auto;
        box-sizing: border-box;
        min-width: 0;
        height: 20px;
        margin: 0;
        padding: 0;
        border: 0;
        outline: none;
        background: none;
        color: var(--effwerk-text, #444444);
        font-family: inherit;
        font-size: 14px;
        line-height: 20px;
      }
      .effwerk-thumbs-viewer .note.is-editing input {
        flex: none;
        width: 100%;
      }
      /* 没写过备注时查看态也摆着 placeholder，比全局的 placeholder（--effwerk-text-placeholder）淡一档，深色下同样 */
      .effwerk-thumbs-viewer .note input::placeholder {
        color: light-dark(#cccccc, #4c4c4c);
      }
      .effwerk-thumbs-viewer .note input[readonly] {
        text-overflow: ellipsis;
        /* 查看态不画光标 */
        caret-color: transparent;
      }
      .effwerk-thumbs-viewer .note-actions {
        display: flex;
        flex: none;
        justify-content: flex-end;
        gap: 15px;
      }
    `,document.head.append(t)}connectedCallback(){super.connectedCallback(),q(this)}render(){const e=this.#a,t=e[0],i=this.size>0?`--tile:${this.size}px`:"";return t?l`
      <button
        type="button"
        class="tile"
        style=${i}
        aria-label=${e.length>1?r("View enlarged, @{n} images in total",{n:e.length}):t.name?r("Enlarge @{name}",{name:t.name}):r("View enlarged")}
        @click=${()=>this.#B(0)}
      >
        ${m(t)?l`<img src=${m(t)} alt=${t.name??""} loading="lazy" />`:""}
        ${p(t)?l`<span class="mark"><effwerk-icon name="play_arrow" .size=${16}></effwerk-icon></span>`:""}
      </button>
    `:l`<div class="tile is-empty" style=${i} aria-hidden="true"></div>`}}customElements.get("effwerk-thumbs")||customElements.define("effwerk-thumbs",c);export{c as EffwerkThumbs};
