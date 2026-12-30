/*! © 2026 effwerk · build 7fe11f1370a4e300 */
import{LitElement as N,html as a,css as I,repeat as L,render as E}from"../lit.js";import{tokens as M,resetButton as O,trimTextBox as R,trimLine as k,fieldHint as A,fieldRequired as C,fieldError as F}from"./theme.js";import"./effwerk-scroll.js";import{moveById as D,validateFiles as m,acceptAttr as B}from"./utils/upload.js";import{compressImage as P,wantsCompress as q}from"./utils/imageCompress.js";import{stateChanged as u}from"./utils/state.js";import{DASH as U}from"./utils/format.js";import{FormControl as V}from"./utils/formControl.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-thumbs.js";import"./effwerk-page.js";import{T as o,subscribe as H,unsubscribe as W}from"./utils/i18n.js";import{reducedMotion as _}from"./utils/motion.js";const g=44,z=18,v=12,T=Object.freeze(["JPG","JPEG","PNG","WEBP","GIF","BMP","AVIF","HEIC","HEIF"]),b=Object.freeze(["MP4","MOV","WEBM"]),G={"video/mp4":"mp4","video/quicktime":"mov","video/webm":"webm"},X=p=>{const e=G[p.type];return!e||/\.[^./\\]+$/.test(p.name??"")?p:new File([p],(p.name||"video")+"."+e,{type:p.type,lastModified:p.lastModified})},y=p=>String(p??"").split(/[?#]/)[0].split(".").pop().toUpperCase(),x=p=>p?.type?p.type.startsWith("video/"):b.includes(y(p?.name));function Y(p){return new Promise(e=>{const t=URL.createObjectURL(p),i=document.createElement("video");let r=NaN,s=!1;const n=l=>{s||(s=!0,clearTimeout(d),i.removeAttribute("src"),i.load(),URL.revokeObjectURL(t),e({duration:r,poster:l}))},d=setTimeout(()=>n(null),8e3);i.muted=!0,i.playsInline=!0,i.preload="auto",i.onloadedmetadata=()=>{r=Number.isFinite(i.duration)?i.duration:NaN,i.currentTime=Number.isFinite(r)&&r>0?Math.min(.1,r/2):.001},i.onseeked=()=>{const l=i.videoWidth,c=i.videoHeight;if(!l||!c)return n(null);const h=Math.min(1,480/Math.min(l,c)),f=document.createElement("canvas");f.width=Math.round(l*h),f.height=Math.round(c*h);try{f.getContext("2d").drawImage(i,0,0,f.width,f.height),f.toBlob(S=>{const j=String(p.name||"video").replace(/\.[^.]*$/,"");n(S?new File([S],`${j}-poster.jpg`,{type:"image/jpeg"}):null)},"image/jpeg",.8)}catch{n(null)}},i.onerror=()=>n(null),i.src=t})}const $=p=>{if(!Number.isFinite(p))return"";const e=Math.round(p);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},J=264,Q=1024*1024,Z=new Set(["effwerk-orient","effwerk-add","effwerk-remove","effwerk-restore","effwerk-reorder","effwerk-note","effwerk-reupload"]),K=["effwerk-add","effwerk-remove","effwerk-restore","effwerk-reorder","effwerk-orient","effwerk-note","effwerk-reject","effwerk-reupload"];class w extends V(N){static imagesOnly=!1;static properties={label:{type:String},hint:{type:String},max:{type:Number},maxSize:{type:Number,attribute:"max-size"},compressWidth:{type:Number,attribute:"compress-width"},compressHeight:{type:Number,attribute:"compress-height"},readonly:{type:Boolean,reflect:!0},required:{type:Boolean},disabled:{type:Boolean,reflect:!0},error:{type:String},accept:{attribute:!1},images:{attribute:!1},editing:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},orient:{type:Boolean},maxSeconds:{type:Number,attribute:"max-seconds"},camera:{type:Boolean},notes:{type:Boolean,reflect:!0},noteMax:{type:Number,attribute:"note-max"},firstLabel:{attribute:"first-label"},level:{type:Number},popup:{type:Boolean,reflect:!0}};static styles=[M,O,I`
      :host {
        /* 带子左右的内缩：没滚时第一张离框 10、滚到最后一张离框也是 10（同紧凑表的 10） */
        --strip-inset: 10px;
        /* 图块边长：收起的横条和展开的网格共用，**跟手预览也要用**，
           所以定在宿主上 —— 预览是 .tiles 的兄弟，放 .tiles 上它取不到（
           calc(var(--tile) * .6) 整条失效，预览退回图片原始尺寸，糊住了大半个框） */
        --tile: 132px;
        /* 拖起来的那张缩到这么大 —— 触摸的跟手预览和桌面的拖影是同一个尺寸，只能有一份 */
        --drag-size: calc(var(--tile) * 0.6);
        display: block;
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }

      /* label 那一行照 effwerk-input */
      label {
        display: flex;
        /* 窄屏时说明自己换行、字段名不被挤断（修订 457；baseline：说明换到第二行时字段名仍和第一行对齐） */
        flex-wrap: wrap;
        align-items: baseline;
        margin-bottom: 2px;
        margin-left: 3px;
        color: var(--effwerk-text-label);
        font-size: 14px;
      }
      .hint {
        ${A}
      }
      .label-text {
        flex: none;
        white-space: nowrap;
      }

      /* 外框照卡片，同文件上传 */
      .control {
        display: flex;
        flex-direction: column;
        gap: 8px;
        box-sizing: border-box;
        /* 左右不放在框上，交给里面的头部和带子自己收（--strip-inset）——
           照紧凑表那套：**内边距必须加在滚动容器上**，滚动容器的尾部内边距会算进
           可滚动范围，所以滚到最后右边那 10 还在；加在外框上的话滚到底就顶着框边了 */
        padding: 8px 0;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
      }
      /* 外面拖文件进来时：描边换成聚焦那档深灰、底色微微发灰，同文件上传 */
      .control.is-dropping {
        border-color: var(--effwerk-border-focus);
        background: var(--effwerk-fill);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 10px;
        /* 和带子同一条内缩，＋ 按钮和第一张图因此对齐在同一条线上 */
        margin-inline: var(--strip-inset);
      }
      .count {
        flex: 1 1 auto;
        margin: 0;
        min-width: 0;
        font-size: 14px;
        /* 几段放不下时整段换行（修订 457），行高给够两行之间的距离 */
        line-height: 20px;
      }
      .count > span {
        ${R}
        /* 「删除 1 张」这类一段不在中间断开 */
        white-space: nowrap;
      }
      .sep {
        margin: 0 6px;
        color: var(--effwerk-text-placeholder);
      }
      .head-actions {
        display: flex;
        flex: none;
        gap: 6px;
      }

      /* 收起：横着一条，超出就横滚；展开：铺成网格。
         两种排法共用一个 --tile（图块边长），改一个值两边都跟着变。 */
      .tiles {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: var(--tile);
        gap: 8px;
        padding-inline: var(--strip-inset);
      }
      /* ⚠ 同页签条那条：内容撑到 max-content，尾部那 10 才留得住（见 effwerk-tabs）。
         **只在收起那一档** —— 展开成网格时要的是「按容器宽度换行」，撑到 max-content 就
         又排成一条横的了。 */
      :host(:not([expanded])) .tiles {
        min-width: max-content;
      }
      /* **展开成网格**：按容器宽度自动换行（一行装几张看框多宽），不再横着一条。
         overflow-x 那件事归 effwerk-scroll 的 off（见下面模板）。 */
      :host([expanded]) .tiles {
        grid-auto-flow: row;
        grid-template-columns: repeat(auto-fill, minmax(var(--tile), 1fr));
        grid-auto-columns: auto;
      }
      /* **展开后图块照旧是正方形**：网格把一格拉到 1fr，宽会比 --tile 大，
         高要跟着宽走（aspect-ratio 1），不然收起时方、展开后扁，同一张图两种裁法。占位块同理 */
      :host([expanded]) .tile,
      :host([expanded]) .placeholder {
        height: auto;
        aspect-ratio: 1;
      }
      /* **滚的是 effwerk-scroll**（项目里所有滚动都走它，见 docs/COMPONENTS.md）。
         展开成网格那一档给它 off：不裁不滚，图块自己换行。
         左右那 10 的内缩仍旧写在 .tiles 上 —— 内容自己的内边距照样算进可滚动范围，
         「没滚时第一张离框 10、滚到最后一张离框也是 10」不变。 */
      .strip {
        min-width: 0;
      }

      .tile {
        position: relative;
        overflow: hidden;
        /* iOS 的长按有三件事跟拖动抢：图片的「存储图像 / 拷贝」浮层、文字选择的放大镜、
           以及 draggable 元素上的系统拖放识别器（见 #armDrag）。前两件只能靠这两条
           CSS 关掉 —— pointerdown 里的 preventDefault() 拦不住它们，手指按住半秒
           系统就把手势收走、丢一个 pointercancel 过来，我们的拖动当场断掉。 */
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
        box-sizing: border-box;
        height: var(--tile);
        border: 1px solid var(--effwerk-border-soft);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
      }
      .tile img {
        display: block;
        width: 100%;
        height: 100%;
        /* cover：铺满图块，上下不留白边。
           横图放进方格子里，contain 会在上下各留一条白边 —— 一排缩略图里就它两头是白的，
           看着像没加载完。代价是裁掉两侧，看全图另开。 */
        object-fit: cover;
      }
      /* 手型只给手柄（.handle 上那条）：**只能从手柄拖起来**，图块本身按住拖是没反应的，
         给整张图 grab 就是在骗人 */
      /* 拖动中：被拖的那张让出位置（不占布局），它的位置由下面那个空虚线框顶上。
         **不能直接从 DOM 里删掉** —— 拖动会话挂在那个元素上，删了 dragend 就不一定回来，
         状态会卡住。display: none 一样不占位，元素还在。 */
      .tile.is-dragging {
        display: none;
      }
      /* 落点：一个空白的虚线框，和图块同尺寸 —— 后面的图整体往后挪一格，
         一眼看得出「松手会插在这儿」 */
      .placeholder {
        box-sizing: border-box;
        height: var(--tile);
        border: 2px dashed var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-hover);
      }

      /* 查看：不在编辑态时铺满整个图块的一颗透明按钮，点了开放大层（effwerk-thumbs）。
         用真按钮不是给 .tile 挂 click：键盘能 Tab 到、回车 / 空格能开，
         而且不会和图块上的「撤销删除」「重试」「已调整方向」的 ✕ 嵌套成按钮套按钮 */
      .view {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      /* 悬停压暗一点点。**不用 filter**：图块里还有带提示气泡的 ✕（「已调整方向」），filter 会让气泡
         被关进层叠上下文里。这颗按钮在 ✕ 底下，
         给自己铺底色就够了 */
      @media (hover: hover) and (pointer: fine) {
        .view:hover {
          background: var(--effwerk-fill-veil);
        }
      }
      .view:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: -2px;
      }
      /* 查看层只借 effwerk-thumbs 的放大层，它自己那颗缩略图不要画出来
         （这条是它外面的规则，压得过它 :host 里的 display: block） */
      effwerk-thumbs.viewer {
        display: none;
      }

      /* 新增：右上角一个绿点 */
      .dot {
        position: absolute;
        /* 盖在查看按钮上面，别让这 10px 挡掉点击 */
        pointer-events: none;
        top: 6px;
        right: 6px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--effwerk-green);
      }

      /* first-label（组件库修订 461）：排第一的那一项左上角的标签；编辑态让到删除角标（6 + 24）右边 6。
         字号、高、白底照右上角的「提交后删除」「已调整方向」（.removed-tag）：24 高、14 号、左右 8，文字交给 flex 居中 */
      .first-tag {
        position: absolute;
        z-index: 1;
        pointer-events: none;
        top: 6px;
        left: 6px;
        display: flex;
        align-items: center;
        max-width: calc(100% - 12px);
        min-height: 24px;
        box-sizing: border-box;
        padding: 0 8px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 1;
        white-space: nowrap;
      }
      .first-tag > span {
        overflow: hidden;
        text-overflow: ellipsis;
        ${k}
      }
      .first-tag.beside-badge {
        left: 36px;
        max-width: calc(100% - 42px);
      }
      /* 这一项调整过方向时右上角那条「已调整方向 ✕」几乎占满一行：标签挪到它下面一行（离它 6），
         编辑态下也就不和左上的删除角标同一行了 */
      .first-tag.below-tag {
        top: 36px;
      }

      /* 编辑态角标：左上删除（红方块）、右下拖动手柄（灰圆） */
      .badge {
        position: absolute;
        top: 6px;
        left: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-red);
        color: var(--effwerk-text-on-fill);
      }
      /* 触摸拖动时跟着手指走的那张。fixed 是相对视口的，shadow DOM 里也一样；
         pointer-events: none 免得它把 elementFromPoint 挡住（那样永远只命中自己） */
      .drag-preview {
        position: fixed;
        z-index: 30;
        width: var(--drag-size);
        height: var(--drag-size);
        border-radius: var(--effwerk-radius);
        object-fit: cover;
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow);
        opacity: 0.9;
        pointer-events: none;
        transform: translate(-50%, -50%);
      }
      /* 桌面端的拖影：原生拖放拍的是**元素快照**，所以得先摆一个缩小版在页面上让它拍
         （摆在视口外，用户看不见）。不能 display: none / visibility: hidden —— 那样拍出来是空的。 */
      .drag-ghost {
        position: fixed;
        top: -1000px;
        left: -1000px;
        overflow: hidden;
        width: var(--drag-size);
        height: var(--drag-size);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow);
      }
      .drag-ghost img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .handle {
        position: absolute;
        right: 6px;
        bottom: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: var(--effwerk-grey);
        color: var(--effwerk-text-on-fill);
        cursor: grab;
        /* 从手柄按下去是要拖，不是要滚页面 —— 不写的话触屏上一划就把页面滚走了 */
        touch-action: none;
      }

      /* 标记删除：整张蒙一层淡红，图正中一颗「撤销删除」（满了、只读时右上角一条「提交后删除」） */
      .tile.is-removed::after {
        content: '';
        position: absolute;
        inset: 0;
        background: color-mix(in srgb, var(--effwerk-red) 12%, transparent);
        /* 只是一层颜色：标了删除的也能点开查看（看清要删的是哪张；上传失败的除外），别让它把点击吃掉 */
        pointer-events: none;
      }
      /* 白底标签里的 ✕（现在只有「已调整方向」带它）不要悬停底色 —— 反馈交给指针和提示气泡 */
      .removed-tag effwerk-icon-button {
        --effwerk-icon-button-hover: transparent;
        /* 气泡不用再手写右对齐：它贴着图块右沿、居中会探出图块的 overflow: hidden，
           effwerk-icon-button 出气泡之前量一次就自己改成右对齐、往左长（utils/tooltip.js）。
           藏着的气泡被图块裁掉、不撑任何滚动范围，所以不用为「藏着的时候」留变量 */
      }
      /* **这里不加 trimTextBox** —— 苹方没有可用的 cap 度量，Chrome 退回按 ascent 裁，
         盒子被压到 12（字号 14），墨迹跟着整体偏下，和右边那颗 ✕ 的字形对不齐。
         line-height: 1 的行盒本身就是正的，交给 flex 居中更准，
         见「排版陷阱」里那条推导 */
      .removed-tag {
        position: absolute;
        top: 6px;
        right: 6px;
        z-index: 1;
        display: flex;
        align-items: center;
        /* **白底**：红字直接压在照片上看不清（单据、条码这类白底黑字的图更糟），
           垫一块卡片白、圆角同图块；左边让 8，右边那颗 24 的 ✕ 自己带着留白 */
        padding-left: 8px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        color: var(--effwerk-red);
        font-size: 14px;
        line-height: 1;
        white-space: nowrap;
      }
      /* 本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine） */
      .removed-tag > span {
        ${k}
      }
      .oriented-tag {
        color: var(--effwerk-text);
      }
      /* 「提交后删除」（满了、只读时）不带 ✕：高照「已调整方向 ✕」的 24，右边也让 8，白底不贴着字收口 */
      .removed-tag.no-undo {
        min-height: 24px;
        padding-right: 8px;
      }
      /* 只读而一张都没有：框里一行淡字（组件库修订（七十八）起用上；同 effwerk-upload 的 .empty-hint）。
         左右跟头部、带子同一条内缩 */
      .empty-hint {
        margin: 0 var(--strip-inset);
        padding: 6px 2px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }

      /* ── 表单那一套：必填 ✳、错误态、禁用 ──
         ✳ 同 effwerk-input：画布 14 得到 10 的字形，外框锁 10 × 10 */
      .required {
        ${C}
      }
      /* 错误态：红框 + 框下面一行 12px 红字，同 effwerk-input 一份规格 */
      .control.is-error {
        border-color: var(--effwerk-red);
      }
      /* 叫 form-error 不叫 error：和 effwerk-upload 一个名字（那边 .error 是文件行上的红色提示块） */
      .form-error {
        ${F}
      }
      /* ── 修订 457：视频、上传状态、描述、叠层 ── */
      /* 图块里装图（或视频封面）的那块：描述那一行接在它下面，图块整体变高 */
      .pic {
        position: relative;
        overflow: hidden;
        height: 100%;
      }
      :host([notes]) .tile {
        height: auto;
      }
      :host([notes]) .pic {
        height: var(--tile);
      }
      :host([expanded][notes]) .tile {
        aspect-ratio: auto;
      }
      :host([expanded][notes]) .pic {
        height: auto;
        aspect-ratio: 1;
      }
      .tile video {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
      }
      /* 视频的播放标记（正中）和时长（左下）：画面上的标记一律白字黑半透明底，深浅主题都一样 */
      .play {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgb(0 0 0 / 55%);
        color: #ffffff;
        pointer-events: none;
      }
      .duration {
        position: absolute;
        left: 6px;
        bottom: 6px;
        padding: 2px 6px;
        border-radius: 3px;
        background: rgb(0 0 0 / 60%);
        color: #ffffff;
        font-size: 12px;
        line-height: 16px;
        pointer-events: none;
      }
      /* 上传中、上传失败：盖一层半透明黑，字居中，底边一条进度 */
      .veil {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 0 8px;
        background: rgb(0 0 0 / 50%);
        color: #ffffff;
        font-size: 13px;
        line-height: 18px;
        text-align: center;
        pointer-events: none;
      }
      /* 「重试」「撤销删除」（组件库修订 461）：同 effwerk-image-field 图正中那颗（修订 459）。
         图块只有 132（展开的网格 120 起），德语这类长的放不下就省略号，整句在悬停提示里 */
      .undo-layer {
        position: absolute;
        inset: 0;
        z-index: 1;
        display: grid;
        place-items: center;
        /* 只有按钮接点击：按钮外面照旧点得到下面的查看（标了删除的也能点开看清是哪张） */
        pointer-events: none;
      }
      .chip {
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        box-sizing: border-box;
        max-width: calc(100% - 12px);
        height: 32px;
        padding: 0 10px 0 6px;
        border: 1px solid var(--effwerk-border-button-strong);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-button);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font-centered);
        font-size: 14px;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
      }
      .chip > span {
        overflow: hidden;
        text-overflow: ellipsis;
        ${k}
      }
      .chip > effwerk-icon {
        flex: none;
        color: var(--effwerk-icon);
      }
      @media (hover: hover) and (pointer: fine) {
        .chip:hover {
          filter: brightness(0.95);
        }
      }
      .chip:active {
        filter: brightness(0.9);
      }
      .chip:disabled {
        cursor: default;
        opacity: 0.5;
        filter: none;
      }
      .veil.is-failed {
        background: rgb(0 0 0 / 60%);
      }
      .bar {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 4px;
        background: rgb(255 255 255 / 35%);
      }
      .bar > i {
        display: block;
        height: 100%;
        background: var(--effwerk-green);
      }
      /* 描述：一行，放不下省略号 */
      .note {
        box-sizing: border-box;
        display: block;
        width: 100%;
        margin: 0;
        padding: 6px 8px;
        overflow: hidden;
        border-top: 1px solid var(--effwerk-border-soft);
        color: var(--effwerk-text);
        font-size: 13px;
        line-height: 18px;
        text-align: left;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      button.note {
        cursor: pointer;
      }
      .note-empty {
        color: var(--effwerk-text-placeholder);
      }
      .note-input {
        box-sizing: border-box;
        display: block;
        width: 100%;
        height: 34px;
        margin: 0;
        padding: 0 8px;
        border: 0;
        border-top: 1px solid var(--effwerk-border-soft);
        background: var(--effwerk-surface);
        color: var(--effwerk-text);
        font: inherit;
        font-size: 14px;
        outline: none;
      }
      .note-input:focus {
        box-shadow: inset 0 0 0 2px var(--effwerk-border-focus);
      }
      .note-input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      /* 叠层里那一份：不画外框，图块随面板宽度在 120–160 之间 */
      :host([popup]) {
        --strip-inset: 0px;
        --tile: clamp(120px, 30vw, 160px);
      }
      :host([popup]) .control {
        padding: 0;
        border: 0;
        background: none;
      }
      /* 相机按钮只在触屏上有（camera 打开时）：鼠标设备上点了也只是开文件框 */
      @media not (pointer: coarse) {
        .camera {
          display: none;
        }
      }

      /* 禁用（自己的 disabled、effwerk-form 提交中锁住、外面禁用的 fieldset）：整块压暗、
         里面的按钮一个都点不了（模板上给了 inert）—— 同项目里 lockedBox 那一档 */
      :host([disabled]) .control, :host(:disabled) .control {
        opacity: 0.55;
      }
    `];#y;#$=Promise.resolve();#a;#g;#b;#N;get#e(){return this.#N}set#e(e){const t=this.#N;this.#N=e,u(this,"#dragId",t,e)}#I;get#r(){return this.#I}set#r(e){const t=this.#I;this.#I=e,u(this,"#dragAt",t,e)}#L;get#i(){return this.#L}set#i(e){const t=this.#L;this.#L=e,u(this,"#touch",t,e)}#M=0;get#w(){return this.#M}set#w(e){const t=this.#M;this.#M=e,u(this,"#orienting",t,e),this.#X(t,e)}#O=!1;get#v(){return this.#O}set#v(e){const t=this.#O;this.#O=e,u(this,"#orientFailed",t,e)}#R;get#o(){return this.#R}set#o(e){const t=this.#R;this.#R=e,u(this,"#compressing",t,e),this.#X(t,e)}#A;#C=0;get#l(){return this.#C}set#l(e){const t=this.#C;this.#C=e,u(this,"#probing",t,e),this.#X(t,e)}get#c(){return this.#A}set#c(e){const t=this.#A;this.#A=e,u(this,"#dropping",t,e)}constructor(){super(),this.label="",this.hint="",this.max=0,this.maxSize=0,this.compressWidth=0,this.compressHeight=0,this.readonly=!1,this.required=!1,this.disabled=!1,this.error="",this.accept=[],this.images=[],this.editing=!1,this.expanded=!1,this.orient=!1,this.maxSeconds=0,this.camera=!1,this.notes=!1,this.noteMax=100,this.firstLabel="",this.popup=!1,this.#l=0,this.#e=null,this.#r=-1,this.#i=null,this.#c=!1,this.#o=0,this.#y=null,this.#a=0,this.#g=0,this.#b=null}firstUpdated(){this.#y=this.images.map(e=>e.id)}#S=null;get#u(){return this.max>0&&this.formValue.length>=this.max}willUpdate(e){super.willUpdate?.(e);const t=this.renderRoot?.querySelector?.(".head .add");if(!t||this.renderRoot.activeElement!==t||!(this.readonly||this.#u))return;const i=new Set((e.get("images")??[]).map(r=>r.id));this.#S=this.images.filter(r=>!i.has(r.id)).map(r=>r.id)}updated(e){if(e.has("readonly")&&this.readonly&&(this.editing=!1),e.has("images")&&(this.#pe(),this.#J()),this.#j(),this.#S){const t=this.#S;this.#S=null;const r=!this.renderRoot.activeElement&&(!document.activeElement||document.activeElement===document.body)?this.#Y(t):null;r&&Promise.resolve(this.renderRoot.querySelector(".strip")?.updateComplete).then(()=>r.focus())}}static#F(e){return!e.removed&&e.status!=="error"}get#B(){if(!this.firstLabel)return 0;const e=(this.images??[]).findIndex(w.#F);return e<0?0:e+1}get#ce(){return this.firstLabel?(this.images??[]).find(w.#F)?.id:void 0}#Y(e=[]){const t=[...this.renderRoot?.querySelectorAll(".tile")??[]],i=[...t.filter(r=>e.map(String).includes(r.dataset.id)),...t];for(const r of i){const s=r.querySelector("button, effwerk-icon-button");if(s)return s}return null}get#E(){return this.renderRoot?.querySelector(".strip")?.viewport??null}#pe(){const e=this.images.map(l=>l.id),t=this.#y??e;this.#y=e;const i=e.filter(l=>!t.includes(l));if(!i.length)return;const r=e.indexOf(i[0]),s=r===0||!!this.firstLabel&&this.images.slice(0,r).filter(w.#F).length===1;if(!s&&i[i.length-1]!==e[e.length-1])return;const n=this.#E;if(!n||n.scrollWidth<=n.clientWidth)return;const d=_();n.scrollTo({left:s?0:n.scrollWidth,behavior:d?"auto":"smooth"})}#d=new Map;#fe(e){const t=e.file;return e.thumb||!(t instanceof Blob)||t.size<Q||x(t)?"":this.#d.has(t)?this.#d.get(t)||"":(this.#d.set(t,null),this.#ue(t),"")}async#ue(e){let t="";try{const i=await createImageBitmap(e),r=Math.min(1,J/Math.min(i.width,i.height)),s=document.createElement("canvas");s.width=Math.max(1,Math.round(i.width*r)),s.height=Math.max(1,Math.round(i.height*r)),s.getContext("2d").drawImage(i,0,0,s.width,s.height),i.close();const n=e.type==="image/jpeg"?"image/jpeg":"image/png",d=await new Promise(l=>s.toBlob(l,n,.85));d&&(t=URL.createObjectURL(d))}catch{}if(!this.#d.has(e)||this.#d.get(e)!==null){t&&URL.revokeObjectURL(t);return}this.#d.set(e,t),t&&this.requestUpdate()}#J(e=!1){const t=new Set(e?[]:(this.images??[]).map(i=>i.file).filter(Boolean));for(const[i,r]of this.#d)t.has(i)||(r&&URL.revokeObjectURL(r),this.#d.delete(i))}#P(e){return this.#D(e)?e.poster??e.thumb??"":e.thumb??(this.#fe(e)||e.url)}#D(e){return e?.kind?e.kind==="video":e?.file?x(e.file):b.includes(y(e?.name||e?.url))}#t(e,t){Z.has(e)&&(this.error="",this.#v=!1),this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}get formValue(){return(this.images??[]).filter(e=>!e.removed&&e.status!=="error")}set formValue(e){this.images=e??[]}get formCustomValidity(){const e=this.#q()||(this.#f?this.#f.#q():"");return e||((this.images??[]).some(t=>!t.removed&&t.status==="uploading")?this.#m==="image"?o("Images are still uploading"):this.#m==="video"?o("Videos are still uploading"):o("Files are still uploading"):"")}#q(){return this.#o?o("Images are still being compressed"):this.#w?o("Images are still being adjusted"):this.#l?o("Videos are still being read"):""}formDataEntries(e){return e.map(t=>t.file).filter(t=>t instanceof File)}#me(){this.readonly||this.isDisabled||this.renderRoot.querySelector("input.pick-input")?.click()}focus(e){if(this.readonly)return;const t=this.renderRoot?.querySelector(".head .add");t?t.focus(e):this.#Y()?.focus(e)}#Q(e){const t=[...e.target.files];e.target.value="",this.#U(t)}#Z(e){return[...e.dataTransfer?.types??[]].includes("Files")}#ge(e){if(!(this.readonly||this.isDisabled||!this.#Z(e))){if(e.preventDefault(),this.#u){e.dataTransfer.dropEffect="none",this.#c=!1;return}e.dataTransfer.dropEffect="copy",this.#c=!0}}#be(e){e.currentTarget.contains(e.relatedTarget)||(this.#c=!1)}#we(e){if(this.readonly||this.isDisabled||!this.#Z(e)||(e.preventDefault(),this.#c=!1,this.#u))return;const t=new Set([...e.dataTransfer.items??[]].map(r=>r.kind==="file"?r.webkitGetAsEntry?.():null).filter(r=>r?.isDirectory).map(r=>r.name)),i=[...e.dataTransfer.files].filter(r=>!t.has(r.name));t.size&&this.#t("effwerk-reject",{rejected:[...t].map(r=>({file:{name:r},error:o("Folders are not supported, drag the images themselves")}))}),this.#U(i)}#U(e){if(!e.length||this.readonly||this.#u)return;const t=e.filter(x),i=e.filter(r=>!x(r));if(t.length&&!this.#V){const r=this.#h.map(s=>String(s).toUpperCase()).join(" / ");this.#t("effwerk-reject",{rejected:t.map(s=>({file:s,error:o("Only @{formats} are supported, this is @{ext}",{formats:r,ext:y(s.name)||"VIDEO"})}))})}if(i.length){const r={width:this.compressWidth,height:this.compressHeight};q(r)?this.#$=this.#$.then(()=>this.#Se(i,r)).catch(s=>console.error("[effwerk-media-upload] 压缩图片失败",s)):this.#$e(i)}t.length&&this.#V&&(this.#$=this.#$.then(()=>this.#xe(t)).catch(r=>console.error("[effwerk-media-upload] 读取视频失败",r)))}get#h(){const e=this.accept?.length?this.accept:T;if(!this.constructor.imagesOnly)return e;const t=e.filter(i=>!b.includes(String(i).toUpperCase()));return t.length?t:T}get#V(){return this.#h.some(e=>b.includes(String(e).toUpperCase()))}get#ve(){return this.#h.some(e=>!b.includes(String(e).toUpperCase()))}get#m(){return this.#V?this.#ve?"item":"video":"image"}async#xe(e){const t=e.map(X),{accepted:i,rejected:r}=m(t,{files:this.#H,multiple:!0,max:this.max,maxSize:this.maxSize,accept:this.#h}),s=[],n=[];this.#l+=i.length;let d=i.length;try{for(const l of i){let c;try{c=await Y(l)}finally{d-=1,this.#l-=1}if(this.maxSeconds>0&&c.duration>this.maxSeconds){r.push({file:l,error:o("The video is longer than @{max}, its length is @{length}",{max:$(this.maxSeconds),length:$(c.duration)})});continue}s.push(l),n.push({kind:"video",...Number.isFinite(c.duration)?{duration:c.duration}:{},...c.poster?{poster:c.poster}:{}})}}finally{this.#l-=d}r.length&&this.#t("effwerk-reject",{rejected:r}),s.length&&this.#t("effwerk-add",{files:s,meta:n,at:this.#B})}#ke(e){if(this.readonly||this.isDisabled)return;const t=[...e.clipboardData?.files??[]];t.length&&(e.preventDefault(),this.#U(t))}#ye(){this.readonly||this.isDisabled||this.renderRoot.querySelector("input.camera-input")?.click()}get#H(){return this.formValue.map(()=>({size:0}))}#$e(e){const{accepted:t,rejected:i}=m(e,{files:this.#H,multiple:!0,max:this.max,maxSize:this.maxSize,accept:this.#h});i.length&&this.#t("effwerk-reject",{rejected:i}),t.length&&this.#t("effwerk-add",{files:t,meta:t.map(()=>({kind:"image"})),at:this.#B})}async#Se(e,t){const i=[],r=[];let s=m(e,{multiple:!0,accept:this.#h}).accepted.length;this.#o+=s;try{for(const n of e){const d=m([n],{multiple:!0,accept:this.#h});if(d.rejected.length){r.push(...d.rejected);continue}const l=m([n],{files:[...this.#H,...i.map(()=>({size:0}))],multiple:!0,max:this.max});if(l.rejected.length){r.push(...l.rejected),s-=1,this.#o-=1;continue}let c;try{c=await P(n,t)}catch(f){console.error("[effwerk-media-upload] 压缩图片失败，用原图",f),c=n}finally{s-=1,this.#o-=1}const h=m([c],{multiple:!0,maxSize:this.maxSize});h.rejected.length?r.push(...h.rejected):i.push(c)}}finally{this.#o-=s}r.length&&this.#t("effwerk-reject",{rejected:r}),i.length&&this.#t("effwerk-add",{files:i,meta:i.map(()=>({kind:"image"})),at:this.#B})}get#K(){return this.#e!=null&&this.#r>=0}#Ee(e,t){this.#e=e.id,this.#r=-1,t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",String(e.id)),this.#De(t)}#De(e){const t=e.currentTarget.querySelector("img");if(!t)return;const i=document.createElement("div");i.className="drag-ghost",i.append(t.cloneNode(!0)),this.renderRoot.append(i);const{width:r,height:s}=i.getBoundingClientRect();e.dataTransfer.setDragImage(i,r/2,s/2),requestAnimationFrame(()=>i.remove())}#ze(e,t){this.#e!=null&&(t.preventDefault(),t.dataTransfer.dropEffect="move",this.#ne(e,t.clientX,t.clientY,t.currentTarget.getBoundingClientRect()))}#Te(e){this.#e!=null&&(e.preventDefault(),e.dataTransfer.dropEffect="move")}#je(e){this.#e!=null&&(e.preventDefault(),e.dataTransfer.dropEffect="move",this.#se(e.clientX,e.clientY))}#Ne(e){this.#e!=null&&(e.currentTarget.contains(e.relatedTarget)||(this.#r=-1))}#Ie(e){e.preventDefault();const t=this.#e,i=this.#r;if(this.#x(),t==null||i<0)return;const r=D(this.images,t,i).map(s=>s.id);this.#t("effwerk-reorder",{ids:r})}#Le(e,t){const i=this.editing&&!this.readonly&&!e.removed,r=!!t.target.closest?.(".handle");t.currentTarget.draggable=t.pointerType==="mouse"&&i&&r}#Me=e=>{this.#e!=null&&e.preventDefault()};#Oe(e,t){t.pointerType!=="mouse"&&this.#e==null&&(t.preventDefault(),this.#e=e.id,this.#r=-1,this.#i={url:this.#P(e),pointer:t.pointerId,x:t.clientX,y:t.clientY},this.setPointerCapture(t.pointerId),this.addEventListener("pointermove",this.#ee),this.addEventListener("pointerup",this.#te),this.addEventListener("pointercancel",this.#ie))}#ee=e=>{this.#e==null||!this.#i||e.pointerId!==this.#i.pointer||(this.#i={...this.#i,x:e.clientX,y:e.clientY},this.#re(e.clientX,e.clientY),this.#se(e.clientX,e.clientY))};#te=e=>{if(this.#e==null||!this.#i||e.pointerId!==this.#i.pointer)return;const t=this.#e,i=this.#r;if(this.#x(),i<0)return;const r=D(this.images,t,i).map(s=>s.id);this.#t("effwerk-reorder",{ids:r})};#ie=e=>{(!this.#i||e.pointerId===this.#i.pointer)&&this.#x()};#re(e,t){const i=this.#E??this.renderRoot.querySelector(".tiles");if(!i)return;const r=i.getBoundingClientRect();if(e<r.left||e>r.right||t<r.top||t>r.bottom){this.#r=-1;return}for(const s of this.renderRoot.querySelectorAll(".tile")){const n=s.getBoundingClientRect();if(e<n.left||e>n.right||t<n.top||t>n.bottom)continue;const d=this.images.find(l=>String(l.id)===s.dataset.id);d&&this.#ne(d,e,t,n);return}}#se(e,t){this.#b={x:e,y:t};const i=this.#E;if(!i||i.scrollWidth<=i.clientWidth)return this.#z();const r=i.getBoundingClientRect(),s=e-r.left,n=r.right-e,d=t>=r.top&&t<=r.bottom;let l=0;if(d&&s>=0&&s<g?l=-Math.ceil((g-s)/g*z):d&&n>=0&&n<g&&(l=Math.ceil((g-n)/g*z)),this.#g=l,!l)return this.#z();this.#a||(this.#a=requestAnimationFrame(this.#oe))}#oe=()=>{this.#a=0;const e=this.#E;if(this.#e==null||!e||!this.#g||!this.#b)return;const t=e.scrollLeft;if(e.scrollLeft=t+this.#g,e.scrollLeft===t)return this.#z();this.#re(this.#b.x,this.#b.y),this.#a=requestAnimationFrame(this.#oe)};#z(){this.#a&&cancelAnimationFrame(this.#a),this.#a=0,this.#g=0}#ne(e,t,i,r){if(e.id===this.#e)return;const n=this.images.filter(h=>h.id!==this.#e).findIndex(h=>h.id===e.id);if(n<0||t<r.left+v||t>r.right-v||i<r.top+v||i>r.bottom-v)return;const d=this.images.findIndex(h=>h.id===this.#e),l=this.#r>=0?this.#r:Math.max(0,d),c=n<l?n:n+1;this.#r!==c&&(this.#r=c)}#x(){this.#z(),this.#e=null,this.#r=-1,this.#i=null,this.removeEventListener("pointermove",this.#ee),this.removeEventListener("pointerup",this.#te),this.removeEventListener("pointercancel",this.#ie)}get#W(){return(this.images??[]).filter(e=>e?.url&&e.status!=="error")}get#Re(){return this.#W.map(e=>{const t=this.#D(e),i=this.#P(e);return{...e,kind:t?"video":"image",...i?{thumb:i}:{}}})}async#Ae(e,t){if(e.file instanceof Blob)return e.file;const i=new URL(e.url,document.baseURI);if(i.protocol==="http:"||i.protocol==="https:"){const s=await fetch(i,{credentials:"same-origin"});if(!s.ok)throw new Error(`HTTP ${s.status}`);return s.blob()}const r=t.typeOfName(e.name)||(i.protocol==="data:"?i.pathname.split(/[;,]/)[0]:"");if(!t.ENCODABLE.has(r))throw new Error(`cannot orient ${r||"unknown type"}`);return t.blobFromImage(e.url,r)}async#Ce(e){e.stopPropagation();const{index:t,rotate:i,flip:r}=e.detail,s=this.#W[t];if(!(!s||s.removed||this.#D(s)||!this.orient||this.readonly||this.isDisabled)){this.#w+=1,this.#v=!1;try{const n=await import("./utils/imageOrient.js"),d=await n.orientFile(await this.#Ae(s,n),{rotate:i,flip:r,name:s.name});if(!(this.images??[]).some(l=>l.id===s.id&&!l.removed))return;this.#t("effwerk-orient",{id:s.id,file:d,rotate:i,flip:r})}catch{this.#v=!0}finally{this.#w-=1}}}#Fe(e){const t=this.#W.indexOf(e);t<0||this.renderRoot.querySelector("effwerk-thumbs.viewer")?.open(t)}#p(e,t,i){return this.#m==="image"?e:this.#m==="video"?t:i}#ae(){const e=this.#m==="video";return a`
      <effwerk-icon-button
        class="add"
        icon="add_2"
        tone="quiet"
        size="38"
        label=${this.#p(o("Add images"),o("Add videos"),o("Add images or videos"))}
        @click=${this.#me}
      ></effwerk-icon-button>
      ${this.camera?a`<effwerk-icon-button
            class="camera"
            icon=${e?"videocam":"photo_camera"}
            tone="quiet"
            size="38"
            label=${e?o("Record video"):o("Take photo")}
            @click=${this.#ye}
          ></effwerk-icon-button>`:""}
    `}#Be(){const e=this.images.length,t=this.#o?o("Compressing @{n} images…",{n:this.#o}):this.#l?o("Reading @{n} videos…",{n:this.#l}):"";if(!e)return this.readonly?a`<p class="empty-hint">${this.#p(o("No images yet"),o("No videos yet"),o("No items yet"))}</p>`:a`
        <div class="head">
          ${this.#ae()}
          ${t?a`<p class="count" aria-live="polite"><span>${t}</span></p>`:""}
        </div>
      `;const i=this.images.filter(h=>h.added).length,r=this.images.filter(h=>h.removed).length,s=this.images.filter(h=>h.oriented&&!h.removed).length,n=this.#w?o("Adjusting orientation…"):this.#v?o("This image cannot be adjusted"):"",d=this.max===1,l=[d?"":a`<span>${this.#p(o("@{n} images in total",{n:e}),o("@{n} videos in total",{n:e}),o("@{n} items in total",{n:e}))}</span>`,i?a`<span>${o("@{n} added",{n:i})}</span>`:"",r?a`<span>${this.#p(o("@{n} images removed",{n:r}),o("@{n} videos removed",{n:r}),o("@{n} items removed",{n:r}))}</span>`:"",s?a`<span>${o("@{n} images adjusted",{n:s})}</span>`:"",n?a`<span aria-live="polite">${n}</span>`:"",t?a`<span aria-live="polite">${t}</span>`:""].filter(Boolean),c=!(this.readonly||this.#u);return d&&this.readonly&&!l.length?"":a`
      <div class="head">
        ${c?this.#ae():""}
        <p class="count">
          ${l.map((h,f)=>a`${f?a`<span class="sep">｜</span>`:""}${h}`)}
        </p>
        <div class="head-actions">
          ${this.readonly||this.popup?"":a`
                <!-- 开关式按钮：编辑态要看得出来「正开着」，所以给 pressed 而不是
                     只写 aria-pressed（那个写在宿主上根本传不到里面的 button，屏幕上也没变化） -->
                <effwerk-icon-button
                  icon="app_registration"
                  size="28"
                  icon-size="20"
                  ?pressed=${this.editing}
                  label=${this.editing?o("Stop editing"):this.#p(o("Edit images"),o("Edit videos"),o("Edit items"))}
                  @click=${()=>this.editing=!this.editing}
                ></effwerk-icon-button>
              `}
          ${d||this.popup?"":a`
                <!-- 展开 = 叠一层面板（修订 457），不再就地铺开 -->
                <effwerk-icon-button
                  class="expand"
                  icon="expand_content"
                  size="28"
                  icon-size="20"
                  label=${o("Expand")}
                  @click=${()=>this.#de()}
                ></effwerk-icon-button>
              `}
        </div>
      </div>
    `}#Pe(e){const t=this.editing&&!this.readonly,i=this.#K&&this.#e===e.id,r=!this.#u&&!this.readonly,s=this.#D(e),n=this.#P(e),d=e.status==="uploading"&&!e.removed,l=e.status==="error"&&!e.removed,c=Math.round(Math.min(1,Math.max(0,Number(e.progress)||0))*100);return a`
      <div
        class="tile ${e.removed?"is-removed":""} ${i?"is-dragging":""}"
        data-id=${e.id}
        draggable="false"
        @pointerdown=${h=>this.#Le(e,h)}
        @contextmenu=${this.#Me}
        @dragstart=${h=>this.#Ee(e,h)}
        @dragover=${h=>this.#ze(e,h)}
        @dragend=${()=>this.#x()}
      >
        <div class="pic">
        ${n?a`<img src=${n} alt=${e.name??""} draggable="false" />`:s&&e.url?a`<!-- 没有封面：让浏览器画第一帧（#t 跳过常常是黑的第 0 帧；iOS 不给 #t 不画） -->
                <video muted playsinline preload="metadata" src=${e.url+"#t=0.1"}></video>`:""}
        ${s&&!d&&!l&&!t?a`<span class="play"><effwerk-icon name="play_arrow" .size=${24}></effwerk-icon></span>`:""}
        ${s&&Number.isFinite(e.duration)&&!d?a`<span class="duration">${$(e.duration)}</span>`:""}
        ${!t&&e.url&&!d&&e.status!=="error"?a`<!-- 上传失败的点不开（组件库修订 461）：没传上去的东西不当正常的图看，图块上只给「重试」（标了删除的也一样） -->
            <button
              type="button"
              class="view"
              aria-label=${s?e.name?o("Play @{name}",{name:e.name}):o("Play video"):e.name?o("View @{name}",{name:e.name}):o("View image")}
              @click=${()=>this.#Fe(e)}
            ></button>`:""}
        ${d?a`<div class="veil" aria-live="polite">
              <span>${o("Uploading @{n}%",{n:c})}</span>
              <div class="bar"><i style=${"width:"+c+"%"}></i></div>
            </div>`:l?a`<div class="veil is-failed">
                <span>${o("Upload failed")}</span>
                <!-- 重试（组件库修订 461）：只重传这一项，由外面做（同 effwerk-add，组件不替外面上传） -->
                ${this.readonly?"":a`<button
                      type="button"
                      class="chip retry"
                      title=${o("Retry")}
                      ?disabled=${this.isDisabled}
                      @click=${()=>this.#t("effwerk-reupload",{id:e.id})}
                    ><effwerk-icon name="refresh" .size=${20}></effwerk-icon><span>${o("Retry")}</span></button>`}
              </div>`:""}
        ${e.added&&!e.removed&&!d?a`<span class="dot" title=${o("New")}></span>`:""}
        ${this.firstLabel&&e.id===this.#ce?a`<span class="first-tag ${e.oriented&&!e.removed?"below-tag":t?"beside-badge":""}"><span>${this.firstLabel}</span></span>`:""}
        ${e.oriented&&!e.removed?a`
              <!-- 调整过方向（组件库修订 403）：同「提交后删除」那块白底标签，字是正文色（不是警告），✕ 撤销 = 换回原来那张 -->
              <div class="removed-tag oriented-tag">
                <span>${o("Orientation adjusted")}</span>
                <effwerk-icon-button
                  icon="close"
                  tone="plain"
                  size="24"
                  icon-size="14"
                  label=${o("Undo adjustment")}
                  @click=${()=>this.#t("effwerk-restore",{id:e.id,what:"oriented"})}
                ></effwerk-icon-button>
              </div>
            `:""}
        ${e.removed?r?a`
                <!-- 标了删除：图正中一颗「撤销删除」（组件库修订 461，同 effwerk-image-field 修订 459）；
                     淡红蒙层和头部「删除 N 张」已经说明了状态，不再另写「提交后删除」 -->
                <div class="undo-layer">
                  <button
                    type="button"
                    class="chip undo-remove"
                    title=${o("Undo deletion")}
                    ?disabled=${this.isDisabled}
                    @click=${()=>this.#t("effwerk-restore",{id:e.id,what:"removed"})}
                  ><effwerk-icon name="undo" .size=${20}></effwerk-icon><span>${o("Undo deletion")}</span></button>
                </div>
              `:a`
                <!-- **满了不给撤销**（组件库修订（七十八））：撤回来就超额了；只读时也不给（组件库修订 461）。只写一句状态 -->
                <div class="removed-tag no-undo"><span>${o("Deleted on submit")}</span></div>
              `:""}
        ${t&&!e.removed?a`
              <button
                class="badge"
                aria-label=${s?o("Delete this video"):o("Delete this image")}
                @click=${()=>this.#t("effwerk-remove",{id:e.id})}
              >
                <effwerk-icon name="delete" .size=${20}></effwerk-icon>
              </button>
              <span
                class="handle"
                aria-hidden="true"
                @pointerdown=${h=>this.#Oe(e,h)}
                ><effwerk-icon name="drag_handle" .size=${20}></effwerk-icon
              ></span>
            `:""}
        </div>
        ${this.notes?this.#qe(e):""}
      </div>
    `}#_=!1;get#k(){return this.#_}set#k(e){const t=this.#_;this.#_=e,u(this,"#popupOpen",t,e)}#G=!1;get#n(){return this.#G}set#n(e){const t=this.#G;this.#G=e,u(this,"#popupEditing",t,e)}#T=null;#s=null;#f=null;#le=null;#X(e,t){if(!e==!t)return;const i=this.#le;i?.isConnected&&i.#f===this&&i.requestUpdate()}#qe(e){const t=!this.readonly&&!this.isDisabled&&!e.removed;return this.popup&&t?a`<input
        class="note-input"
        data-note=${e.id}
        maxlength=${this.noteMax||100}
        placeholder=${o("Add description")}
        aria-label=${o("Add description")}
        .value=${e.note??""}
        @pointerdown=${i=>i.stopPropagation()}
        @change=${i=>this.#t("effwerk-note",{id:e.id,note:i.target.value.trim()})}
      />`:e.note?a`<p class="note" title=${e.note}>${e.note}</p>`:t&&!this.popup&&!this.expanded?a`<button type="button" class="note note-empty" @click=${()=>this.#de(e.id)}>${o("Add description")}</button>`:a`<p class="note" aria-hidden="true">&nbsp;</p>`}focusNote(e){return this.updateComplete.then(()=>this.renderRoot.querySelector(`[data-note="${CSS.escape(String(e))}"]`)?.focus())}#de(e=null){this.#T=e,this.#k=!0}#Ue(){this.#k=!1,this.#n=!1,this.#j()}#j(){if(!this.#k||!this.isConnected){this.#s&&(E("",this.#s),this.#s.remove(),this.#s=null);return}this.#s||(this.#s=document.createElement("div"),document.body.append(this.#s));const e=!this.readonly&&!this.isDisabled&&this.images.length>0;if(e||(this.#n=!1),E(a`<effwerk-page
        open
        level=${this.#he()+1}
        width="720"
        icon="article"
        heading=${this.label||this.#p(o("Images"),o("Videos"),o("Images and videos"))}
        .tools=${e?[{value:"edit",icon:"app_registration",label:this.#n?o("Stop editing"):this.#p(o("Edit images"),o("Edit videos"),o("Edit items")),pressed:this.#n}]:[]}
        @effwerk-tool=${t=>{t.detail.value==="edit"&&(this.#n=!this.#n,this.#j())}}
        @effwerk-close=${t=>{t.target===t.currentTarget&&(t.stopPropagation(),this.#Ue())}}
      >
        ${this.#Ve()}
      </effwerk-page>`,this.#s),this.#T!=null){const t=this.#T;this.#T=null,setTimeout(()=>this.#s?.querySelector(".popup-inner")?.focusNote(t),350)}}#he(){if(this.level!=null&&this.level!=="")return Number(this.level)||0;for(let e=this.parentNode||this.host;e;e=e.parentNode||e.host)if(e.localName==="effwerk-page")return Number(e.level)||0;return 0}#Ve(){const e=this.localName,t={label:"",hint:"",max:this.max,maxSize:this.maxSize,compressWidth:this.compressWidth,compressHeight:this.compressHeight,readonly:this.readonly,disabled:this.isDisabled,orient:this.orient,maxSeconds:this.maxSeconds,camera:this.camera,notes:this.notes,noteMax:this.noteMax,firstLabel:this.firstLabel,level:this.#he()+1,accept:this.accept,images:this.images,editing:this.#n},i=this.#f?.localName===e&&this.#f.#q()?this.#f:null;let r=this.#s.querySelector(".popup-inner")??i;if(!r||r.localName!==e){r=document.createElement(e),r.className="popup-inner",r.popup=!0,r.expanded=!0;for(const s of K)r.addEventListener(s,n=>{n.stopPropagation(),this.isConnected&&this.#t(s,n.detail)});r.#le=this,this.#f=r}return Object.assign(r,t),r}#He(){const e=this.#K,t=e?this.#r:-1,i=[];let r=0;for(const s of this.images)e&&s.id===this.#e||(r===t&&i.push({key:"placeholder",placeholder:!0}),r+=1),i.push({key:s.id,image:s});return t===r&&i.push({key:"placeholder",placeholder:!0}),a`
      <effwerk-scroll class="strip" axis="x" bar-space ?off=${this.expanded}>
        <div
          class="tiles"
          @dragover=${this.#je}
          @dragleave=${this.#Ne}
          @drop=${this.#Ie}
        >
          ${L(i,s=>s.key,s=>s.placeholder?a`<div class="placeholder" @dragover=${this.#Te}></div>`:this.#Pe(s.image))}
        </div>
      </effwerk-scroll>
      ${this.#i?.url?a`
            <img
              class="drag-preview"
              src=${this.#i.url}
              alt=""
              style=${"left:"+this.#i.x+"px;top:"+this.#i.y+"px"}
            />
          `:""}
    `}connectedCallback(){super.connectedCallback(),H(this)}disconnectedCallback(){super.disconnectedCallback(),W(this),this.#k=!1,this.#n=!1,this.#j(),this.#J(!0),this.#x()}render(){return a`
      ${this.label?a`<label>${this.required&&!this.readonly?a`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}<span class="label-text">${this.label}</span>${this.hint?a`<span class="hint">${this.hint}</span>`:""}</label>`:""}
      <div
        class="control ${this.#c?"is-dropping":""} ${this.shownError?"is-error":""}"
        ?inert=${this.isDisabled}
        aria-disabled=${this.isDisabled?"true":"false"}
        aria-invalid=${this.shownError?"true":"false"}
        @dragover=${this.#ge}
        @dragleave=${this.#be}
        @drop=${this.#we}
        @paste=${this.#ke}
      >
        ${this.#Be()}
        ${this.images.length?this.#He():""}
      </div>
      ${this.shownError?a`<p class="form-error" role="alert">${U} ${this.shownError}</p>`:""}
      ${this.images.length?a`
            <!-- 只借它的放大层（挂在 body 上），它自己那颗缩略图 display: none。
                 不开 info（左下角那颗 i）—— 图片上传不管备注。
                 给了 orient 且能改时开它的 orient（左上角调整方向，组件库修订 403）：它派的 effwerk-orient 在 #onOrient 里当场截住，
                 生成好新文件后本组件再派自己的 effwerk-orient（detail 不同：{ id, file, … }）。
                 它的 effwerk-open / effwerk-note 是内部事件、本组件不派这两个名字，在边界上截住
                 （同「内层控件的事件会撞名」：composed 的事件冒出去，外面分不清是谁派的） -->
            <effwerk-thumbs
              class="viewer"
              ?notes=${this.notes}
              ?orient=${this.orient&&!this.readonly&&!this.isDisabled}
              @effwerk-orient=${e=>this.#Ce(e)}
              .images=${this.#Re}
              @effwerk-open=${e=>e.stopPropagation()}
              @effwerk-note=${e=>e.stopPropagation()}
            ></effwerk-thumbs>
          `:""}
      <input class="pick-input" type="file" hidden multiple accept=${B(this.#h)} @change=${this.#Q} />
      ${this.camera?a`<!-- 相机（camera，修订 457）：capture 让手机直接打开相机；只收视频的字段是录像 -->
            <input
              class="camera-input"
              type="file"
              hidden
              capture="environment"
              accept=${this.#m==="video"?"video/*":"image/*"}
              @change=${this.#Q}
            />`:""}
    `}}customElements.get("effwerk-media-upload")||customElements.define("effwerk-media-upload",w);export{T as DEFAULT_IMAGE_FORMATS,w as EffwerkMediaUpload,b as VIDEO_FORMATS,$ as formatDuration};
