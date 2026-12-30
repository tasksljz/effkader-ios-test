/*! © 2026 effwerk · build 7fe11f1370a4e300 */
import{LitElement as se,html as x,css as K,nothing as q}from"../lit.js";import{tokens as oe,fieldLabel as re,fieldHint as ae,fieldHelp as le,resetButton as ce,fieldRequired as de,fieldError as he,richMarks as fe}from"./theme.js";import{FormControl as ue}from"./utils/formControl.js";import{stateChanged as L}from"./utils/state.js";import{T as d,subscribe as pe,unsubscribe as me,locale as be,region as ge}from"./utils/i18n.js";import{DASH as ve}from"./utils/format.js";import{selectionIn as j}from"./utils/composedSelection.js";import{domToDoc as W,docToFragment as N,docToText as we,normalizeDoc as X,COLOR_KEYS as Y}from"./utils/richText.js";import*as m from"./utils/richTable.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-menu.js";import"./effwerk-input.js";import"./effwerk-confirm.js";import"./effwerk-page.js";import"./effwerk-select.js";import"./effwerk-scroll.js";import"./effwerk-rich-view.js";const S=new Set(["p","h2","h3","quote"]),k=new Set(["ul","ol","todo"]),H=[{t:"p",label:()=>d("Paragraph"),icon:"notes"},{t:"h2",label:()=>d("Heading"),icon:"format_h2"},{t:"h3",label:()=>d("Subheading"),icon:"format_h3"},{t:"ul",label:()=>d("Bulleted list"),icon:"format_list_bulleted"},{t:"ol",label:()=>d("Numbered list"),icon:"format_list_numbered"},{t:"todo",label:()=>d("To-do list"),icon:"checklist"},{t:"quote",label:()=>d("Quote"),icon:"format_quote"},{t:"code",label:()=>d("Code block"),icon:"code_blocks"},{t:"img",label:()=>d("Image"),icon:"image"},{t:"file",label:()=>d("File"),icon:"attach_file"},{t:"table",label:()=>d("Table"),icon:"table"}],ke=new Set(["img","file","table"]),I=new Set(["p","h2","h3","quote"]),ye=[{v:"",label:()=>d("Align left"),icon:"format_align_left"},{v:"center",label:()=>d("Center"),icon:"format_align_center"},{v:"right",label:()=>d("Align right"),icon:"format_align_right"}],xe=[{v:"t",label:()=>d("Align top"),icon:"vertical_align_top"},{v:"m",label:()=>d("Middle"),icon:"vertical_align_center"},{v:"b",label:()=>d("Align bottom"),icon:"vertical_align_bottom"}],T={red:()=>d("Red"),orange:()=>d("Orange"),yellow:()=>d("Yellow"),green:()=>d("Green"),blue:()=>d("Blue"),purple:()=>d("Purple"),grey:()=>d("Grey")},Ee={sm:()=>d("Small"),lg:()=>d("Large"),xl:()=>d("Extra large")},V="image/jpeg,image/png,image/webp",G=()=>{const f=[1,2,3].map(t=>({c:[{s:d("Column @{n}",{n:t})}]})),e=()=>[{c:[]},{c:[]},{c:[]}];return{t:"table",rows:[f,e(),e()]}},R=f=>H.find(e=>e.t===f)?.label()??f,J=f=>{const e=(t,i)=>new Intl.NumberFormat(ge()??be(),{maximumFractionDigits:i}).format(t);return f<1024?e(f,0)+" B":f<1024*1024?e(f/1024,1)+" KB":e(f/1024/1024,1)+" MB"},A=f=>typeof f=="string"&&f.startsWith("local:"),Z=/^(https?:\/\/|mailto:)/i,F=f=>f.map(e=>e.br?`
`:e.x?e.label:e.s).join(""),Q=f=>f.reduce((e,t)=>e+(t.br?1:t.x?0:t.s.length),0),M=f=>f.split(`
`).flatMap((e,t)=>[...t?[{br:1}]:[],...e?[{s:e}]:[]]);function D(f){const e=document.createElement("div");return e.append(f.cloneNode(!0)),W(e.firstChild.tagName==="P"?e.firstChild:e).blocks.flatMap((i,n)=>[...n?[{br:1}]:[],...i.c??i.items?.flatMap((s,r)=>[...r?[{br:1}]:[],...s])??[]])}function Ce(f){const e=document.createElement("p");return e.append(f),D(e)}function P(f,e){if(f.t===e)return f;const t=S.has(f.t)?f.c:k.has(f.t)?f.items.flatMap((i,n)=>[...n?[{br:1}]:[],...i]):f.t==="code"?M(f.s):[];if(S.has(e))return{t:e,c:t,...f.al?{al:f.al}:{}};if(k.has(e)){if(k.has(f.t))return{t:e,items:f.items};const i=F(t).split(`
`);return{t:e,items:i.length>1&&f.t==="code"?i.map(n=>M(n)):[t]}}return e==="code"?{t:e,s:k.has(f.t)?f.items.map(F).join(`
`):F(t)}:f}const _=f=>j(f.getRootNode());function z(f){const e=_(f);if(!e.rangeCount||!e.isCollapsed)return!1;const t=document.createRange();return t.selectNodeContents(f),t.setEnd(e.anchorNode,e.anchorOffset),t.toString()===""&&!t.cloneContents().querySelector?.("img,br")}function ee(f){const e=_(f);if(!e.rangeCount||!e.isCollapsed)return!1;const t=document.createRange();return t.selectNodeContents(f),t.setStart(e.anchorNode,e.anchorOffset),t.toString().replace(/\n$/,"")===""}function te(f){const e=_(f);if(!e.rangeCount)return{first:!0,last:!0};const t=e.getRangeAt(0).getClientRects()[0],i=f.getBoundingClientRect();if(!t)return{first:z(f),last:ee(f)};const n=parseFloat(getComputedStyle(f).lineHeight)||22;return{first:t.top-i.top<n*.8,last:i.bottom-t.bottom<n*.8}}function E(f,e=!0){if(f.focus({preventScroll:!0}),f.tagName==="TEXTAREA"){const t=e?f.value.length:0;f.setSelectionRange(t,t)}else{const t=document.createRange();t.selectNodeContents(f),t.collapse(!e);const i=_(f);i.removeAllRanges(),i.addRange(t)}f.scrollIntoView({block:"nearest"})}function $(f){for(const e of f.querySelectorAll?.("a[href]")??[])e.dataset.href=e.getAttribute("href"),e.removeAttribute("href"),e.removeAttribute("target"),e.removeAttribute("rel")}const ne=f=>f?.getAttribute("href")??f?.dataset.href??"",U=f=>f.assignedSlot??f.parentNode??f.host??null;function B(f){for(let e=U(f);e;e=U(e)){if(!(e instanceof Element))continue;const t=getComputedStyle(e).overflowY;if((t==="auto"||t==="scroll")&&e.scrollHeight>e.clientHeight+1)return e}return document.scrollingElement}function Ae(f,e){for(let t=f;t;t=U(t))if(t.localName===e)return t;return null}const Se=["effwerk-open","effwerk-close","effwerk-select","effwerk-change","effwerk-input","effwerk-confirm","effwerk-cancel","effwerk-action"],ie=K`ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`,Re=K`
  :host {
    display: block;
    min-width: 0;
    font-family: var(--effwerk-font);
  }
  .label {
    ${re}
    margin-bottom: 2px;
  }
  .required {
    ${de}
  }
  .hint {
    ${ae}
  }
  .error {
    ${he}
  }
  .help-text {
    ${le}
  }
  /* 在 effwerk-fieldset 的 columns 排版里：字段名第 1 行、框第 2 行、说明和错误第 3 行（同 effwerk-textarea） */
  .label {
    grid-row: 1;
    align-self: end;
  }
  .be-box {
    grid-row: 2;
  }
  .below {
    grid-row: 3;
  }

  /* 框：可编辑时纯白（同 effwerk-input）；聚焦描边换色，出错红框压过聚焦 */
  .be-box {
    min-width: 0;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
  }
  :host(:focus-within) .be-box {
    border-color: var(--effwerk-border-focus);
  }
  .be-box.is-error,
  :host(:focus-within) .be-box.is-error {
    border-color: var(--effwerk-red);
  }
  :host([readonly]) .be-box {
    border-color: transparent;
    background: var(--effwerk-fill-input);
  }
  :host([disabled]) .be-box,
  :host(:disabled) .be-box {
    background: var(--effwerk-fill-input);
    opacity: 0.55;
  }
  .be-scroll {
    max-height: var(--effwerk-rich-editor-max-height, none);
  }

  /* 工具条：钉在外面滚动区的顶上（框滚出去之前一直看得见） */
  .be-bar {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 2px;
    padding: 4px;
    border-bottom: 1px solid var(--effwerk-border);
    background: inherit;
    border-radius: var(--effwerk-radius) var(--effwerk-radius) 0 0;
  }
  .be-bar .kind {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    padding: 0 6px;
    font-size: 12px;
    line-height: 16px;
    color: var(--effwerk-text-placeholder);
    white-space: nowrap;
  }
  .be-bar .full {
    margin-left: 2px;
  }
  /* 复制全文成功：只有 ✓ 变绿（同 effwerk-copy-button） */
  .be-bar .copied {
    --effwerk-icon-button-color: var(--effwerk-green);
  }

  .be-list {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 8px 8px 4px 2px;
  }
  .be-row {
    position: relative;
    display: grid;
    grid-template-columns: 26px minmax(0, 1fr);
    align-items: start;
    border-radius: var(--effwerk-radius);
  }
  .be-row > effwerk-menu {
    grid-column: 1;
    grid-row: 1;
  }
  .be-handle {
    all: unset;
    box-sizing: border-box;
    display: grid;
    place-items: center;
    width: 24px;
    height: 30px;
    border-radius: var(--effwerk-radius);
    color: var(--effwerk-text-placeholder);
    cursor: grab;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
  }
  .be-handle effwerk-icon {
    --effwerk-icon: currentColor;
    pointer-events: none;
  }
  /* 悬停只给有悬停的指针：触摸屏点过之后 :hover 会粘着（手柄正是手指点的那颗） */
  @media (hover: hover) and (pointer: fine) {
    .be-handle:hover {
      background: var(--effwerk-fill-hover);
      color: var(--effwerk-text);
    }
  }
  .be-handle:focus-visible {
    outline: 2px solid var(--effwerk-border-focus);
    outline-offset: -2px;
    color: var(--effwerk-text);
  }
  .be-row[data-t='h2'] .be-handle {
    height: 36px;
  }
  .be-row[data-t='h3'] .be-handle {
    height: 32px;
  }
  /* 手指：手柄大一圈、能点的范围再往外扩，块之间多留一点 */
  @media (pointer: coarse) {
    .be-row {
      grid-template-columns: 32px minmax(0, 1fr);
    }
    .be-handle {
      position: relative;
      width: 30px;
      height: 36px;
    }
    .be-row[data-t='h2'] .be-handle {
      height: 40px;
    }
    .be-row[data-t='h3'] .be-handle {
      height: 38px;
    }
    .be-handle::after {
      content: '';
      position: absolute;
      inset: -2px -4px -2px -2px;
    }
    .be-body {
      padding-top: 7px;
      padding-bottom: 7px;
    }
    .be-list {
      gap: 4px;
      padding-left: 0;
    }
  }
  /* 鼠标：手柄平时藏着，指到这一行、这一行是当前块、键盘焦点在手柄上、菜单开着时才露出来 */
  @media (hover: hover) and (pointer: fine) {
    .be-handle {
      opacity: 0;
      transition: opacity calc(0.12s * var(--effwerk-motion, 1));
    }
    .be-row:hover .be-handle,
    .be-row.is-active .be-handle,
    .be-handle:focus-visible,
    .be-row effwerk-menu[open] .be-handle {
      opacity: 1;
    }
  }
  :host([data-dragging]),
  :host([data-dragging]) * {
    cursor: grabbing;
    -webkit-user-select: none;
    user-select: none;
  }

  .be-body {
    min-width: 0;
    padding: 4px 6px;
    border-radius: var(--effwerk-radius);
  }
  .be-row.is-active > .be-body {
    background: var(--effwerk-fill);
  }
  .be-edit {
    margin: 0;
    outline: none;
    min-height: 22px;
    color: var(--effwerk-text);
    font-size: 14px;
    line-height: 22px;
    overflow-wrap: anywhere;
    -webkit-user-select: text;
    user-select: text;
  }
  h2.be-edit {
    font-size: 18px;
    line-height: 28px;
    font-weight: 600;
  }
  h3.be-edit {
    font-size: 16px;
    line-height: 24px;
    font-weight: 600;
  }
  blockquote.be-edit {
    padding-left: 12px;
    border-left: 3px solid var(--effwerk-border-strong);
    color: var(--effwerk-text-muted);
  }
  ul.be-edit,
  ol.be-edit {
    padding-left: 22px;
  }
  .be-edit code {
    font: 13px/20px ${ie};
    background: var(--effwerk-fill);
    border: 1px solid var(--effwerk-border);
    border-radius: 3px;
    padding: 0 4px;
  }
  .be-row.is-active .be-edit code {
    background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
  }
  .be-edit a {
    color: var(--effwerk-green);
    text-decoration: underline;
    cursor: pointer;
  }

  ${fe}

  ul.rt-todo.be-edit > li::before { cursor: pointer; }
  .be-edit .rt-token { -webkit-user-select: text; user-select: text; cursor: text; }
  .be-tok {
    position: fixed;
    margin: 0;
    padding: 4px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-surface-raised);
    box-shadow: var(--effwerk-shadow-floating);
    min-width: 220px;
    max-width: min(320px, calc(100vw - 20px));
    max-height: 260px;
    overflow: hidden auto;
    font: 14px/20px var(--effwerk-font);
    color: var(--effwerk-text);
  }
  .be-tok .opt {
    display: flex;
    flex-direction: column;
    padding: 8px 10px;
    border-radius: 4px;
    cursor: pointer;
  }
  .be-tok .opt.on {
    background: var(--effwerk-fill-selected-raised);
  }
  .be-tok .sub {
    font-size: 12px;
    line-height: 16px;
    color: var(--effwerk-text-muted);
  }
  .be-tok .note {
    padding: 8px 10px;
    color: var(--effwerk-text-muted);
  }
  .be-edit.is-empty::before {
    content: attr(data-placeholder);
    color: var(--effwerk-text-placeholder);
    pointer-events: none;
    position: absolute;
  }
  textarea.be-edit {
    display: block;
    box-sizing: border-box;
    width: 100%;
    resize: none;
    overflow: hidden;
    padding: 8px 10px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-fill);
    font: 13px/20px ${ie};
    tab-size: 2;
  }
  .be-img {
    display: block;
    outline: none;
    border-radius: var(--effwerk-radius);
  }
  .be-img img {
    display: block;
    max-width: 100%;
    max-height: 240px;
    height: auto;
    border-radius: var(--effwerk-radius);
    -webkit-user-drag: none;
  }
  .be-img .ph {
    display: grid;
    place-items: center;
    height: 120px;
    border: 1px dashed var(--effwerk-border-strong);
    border-radius: var(--effwerk-radius);
    color: var(--effwerk-text-placeholder);
    --effwerk-icon: currentColor;
  }
  .be-img:focus-visible img,
  .be-row.is-active .be-img img,
  .be-img:focus-visible .ph,
  .be-row.is-active .be-img .ph {
    outline: 2px solid var(--effwerk-green);
    outline-offset: 2px;
  }
  .be-file {
    display: flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    max-width: 100%;
    box-sizing: border-box;
    padding: 8px 12px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
    outline: none;
    font-size: 14px;
    line-height: 22px;
    color: var(--effwerk-text);
  }
  .be-file:focus-visible,
  .be-row.is-active .be-file {
    border-color: var(--effwerk-green);
    box-shadow: 0 0 0 1px var(--effwerk-green);
  }
  .be-file effwerk-icon {
    flex: none;
  }
  .be-file .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .be-file .size {
    flex: none;
    color: var(--effwerk-text-placeholder);
    font-size: 13px;
  }

  /* 表格 */
  .be-tablewrap {
    max-width: 100%;
  }
  .be-table {
    border-collapse: collapse;
    min-width: 100%;
    font-size: 14px;
    line-height: 22px;
  }
  .be-table th,
  .be-table td {
    border: 1px solid var(--effwerk-border);
    padding: 6px 10px;
    min-width: 60px;
    text-align: left;
    vertical-align: top;
    outline: none;
    overflow-wrap: anywhere;
  }
  .be-table th {
    background: var(--effwerk-fill);
    font-weight: 600;
  }
  .be-table .be-cell:focus {
    box-shadow: inset 0 0 0 2px var(--effwerk-green);
  }
  /* 多选的格子：浅绿底；选着的时候不画光标和文字选区（只是选格子，不是选字） */
  .be-table .be-cell.is-sel {
    background: color-mix(in srgb, var(--effwerk-green) 16%, transparent);
  }
  .be-table.has-sel .be-cell {
    caret-color: transparent;
  }
  .be-table.has-sel .be-cell::selection,
  .be-table.has-sel .be-cell *::selection {
    background: transparent;
  }
  .be-table.is-dragsel,
  .be-table.is-dragsel * {
    -webkit-user-select: none;
    user-select: none;
  }
  .be-table .be-cell.is-pick {
    box-shadow: inset 0 0 0 2px var(--effwerk-green);
    background: color-mix(in srgb, var(--effwerk-green) 16%, transparent);
  }
  .be-table [data-valign='middle'] {
    vertical-align: middle;
  }
  .be-table [data-valign='bottom'] {
    vertical-align: bottom;
  }
  .be-tblhint {
    margin: 6px 0 0;
    font-size: 13px;
    line-height: 20px;
    color: var(--effwerk-text-placeholder);
  }

  /* 拖动时的虚线占位 */
  .be-row.is-placeholder {
    outline: 1px dashed var(--effwerk-border-strong);
    outline-offset: -1px;
    background: var(--effwerk-fill);
    overflow: hidden;
  }
  .be-row.is-placeholder > * {
    visibility: hidden;
  }

  .be-add {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 2px 8px 8px 2px;
  }
  .be-add .tail {
    flex: 1;
    min-height: 30px;
    cursor: text;
  }

  /* 大屏：框进浏览器顶层铺满视口；工具条在上、内容区自己滚 */
  .be-box:popover-open {
    position: fixed;
    inset: 0;
    width: auto;
    height: auto;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    color: inherit;
  }
  .be-box:popover-open .be-bar {
    flex: none;
    border-radius: 0;
    padding: calc(4px + env(safe-area-inset-top, 0px)) max(4px, env(safe-area-inset-right, 0px)) 4px max(4px, env(safe-area-inset-left, 0px));
  }
  .be-box:popover-open .be-scroll {
    flex: 1;
    min-height: 0;
    max-height: none;
  }
  .be-box:popover-open .be-page {
    padding: 15px 15px calc(40px + env(safe-area-inset-bottom, 0px));
  }

  /* 浮在外面的几样（都在顶层里，UA 给 popover 的边框、内边距、居中先抹掉） */
  .be-fmt,
  .be-ctx,
  .be-ghost,
  .be-linkpop {
    position: fixed;
    inset: auto;
    margin: 0;
  }
  .be-fmt,
  .be-ctx {
    padding: 0;
    border: 0;
    background: none;
    overflow: visible;
    line-height: 0;
  }
  .be-ctx {
    width: 0;
    height: 0;
  }
  .be-ctx-anchor {
    display: block;
    width: 1px;
    height: 1px;
  }
  .be-fmt-btn {
    display: block;
    box-sizing: border-box;
    padding: 1px 11px;
    border: 1px solid var(--effwerk-border);
    border-radius: 12px;
    background: var(--effwerk-surface-raised);
    box-shadow: var(--effwerk-shadow-raised);
    color: var(--effwerk-text);
    cursor: pointer;
    line-height: 0;
  }
  .be-fmt-btn effwerk-icon {
    display: block;
  }
  @media (hover: hover) and (pointer: fine) {
    .be-fmt-btn:hover {
      background: var(--effwerk-fill);
    }
  }
  .be-fmt-slot {
    display: inline-flex;
    align-items: center;
    margin: 0 4px;
    line-height: 0;
  }
  .be-fmt-slot[hidden] {
    display: none;
  }
  .be-fmt-slot .be-fmt-btn {
    box-shadow: none;
  }
  @media (pointer: coarse) {
    .be-fmt-btn {
      padding: 4px 15px;
      border-radius: 15px;
    }
  }
  .be-linkpop {
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: 5px;
    padding: 8px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-surface-raised);
    box-shadow: var(--effwerk-shadow-raised);
    color: var(--effwerk-text);
    font-family: var(--effwerk-font);
  }
  .be-linkpop effwerk-input {
    flex: 1;
    min-width: 0;
    --effwerk-input-height: 38px;
  }
  .be-ghost {
    pointer-events: none;
    box-sizing: border-box;
    max-height: 140px;
    overflow: hidden;
    padding: 4px 8px 4px 32px;
    border: 0;
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-surface-raised);
    box-shadow: var(--effwerk-shadow-raised);
    outline: 1px solid var(--effwerk-border);
    opacity: 0.96;
    transform: rotate(-0.6deg);
    font-family: var(--effwerk-font);
    color: var(--effwerk-text);
  }
  .be-ghost .grip {
    position: absolute;
    left: 6px;
    top: 8px;
    opacity: 0.5;
  }
  .be-ghost[data-t='h2'] .be-edit {
    font-size: 18px;
    line-height: 28px;
  }
  .be-ghost textarea {
    display: block;
    width: 100%;
    border: 0;
    background: none;
    resize: none;
    color: inherit;
  }
  .be-ghost img {
    max-width: 100%;
    max-height: 120px;
  }

  /* 行内的对齐、颜色、背景、字号（同 effwerk-rich-view） */
  [data-align='center'] {
    text-align: center;
  }
  [data-align='right'] {
    text-align: right;
  }
  [data-color='red'] { color: var(--effwerk-red); }
  [data-color='orange'] { color: var(--effwerk-orange); }
  [data-color='yellow'] { color: var(--effwerk-yellow); }
  [data-color='green'] { color: var(--effwerk-green); }
  [data-color='blue'] { color: var(--effwerk-blue); }
  [data-color='purple'] { color: var(--effwerk-purple); }
  [data-color='grey'] { color: var(--effwerk-grey); }
  [data-bg='red'] { background: color-mix(in srgb, var(--effwerk-red) 24%, transparent); }
  [data-bg='orange'] { background: color-mix(in srgb, var(--effwerk-orange) 24%, transparent); }
  [data-bg='yellow'] { background: color-mix(in srgb, var(--effwerk-yellow) 24%, transparent); }
  [data-bg='green'] { background: color-mix(in srgb, var(--effwerk-green) 24%, transparent); }
  [data-bg='blue'] { background: color-mix(in srgb, var(--effwerk-blue) 24%, transparent); }
  [data-bg='purple'] { background: color-mix(in srgb, var(--effwerk-purple) 24%, transparent); }
  [data-bg='grey'] { background: color-mix(in srgb, var(--effwerk-grey) 24%, transparent); }
  [data-bg] {
    border-radius: 2px;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
  [data-size='sm'] {
    font-size: 0.857em;
  }
  [data-size='lg'] {
    font-size: 1.25em;
    line-height: 1.4;
  }
  [data-size='xl'] {
    font-size: 1.5em;
    line-height: 1.35;
  }
  .be-live {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
`;class Le extends ue(se){static properties={label:{type:String},hint:{type:String},help:{type:String},name:{type:String,reflect:!0},required:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},value:{attribute:!1},error:{type:String},actions:{attribute:!1},imageUrl:{attribute:!1},fileUrl:{attribute:!1},accept:{type:String},tokens:{attribute:!1},todo:{type:Boolean}};static styles=[oe,ce,Re];#re="";get#ae(){return this.#re}set#ae(e){const t=this.#re;this.#re=e,L(this,"#kind",t,e)}#le=!1;get#L(){return this.#le}set#L(e){const t=this.#le;this.#le=e,L(this,"#full",t,e)}#ce=!1;get#de(){return this.#ce}set#de(e){const t=this.#ce;this.#ce=e,L(this,"#canUndo",t,e)}#he=!1;get#fe(){return this.#he}set#fe(e){const t=this.#he;this.#he=e,L(this,"#canRedo",t,e)}#t;#ze;#vt=0;#o=null;#q;#l=null;#ue=-1/0;#G=null;#pe="null";#r=null;#f=[];#v=-1;#x=0;#J=!1;#me="mouse";#T=new Map;#wt=0;constructor(){super(),this.label="",this.hint="",this.help="",this.name="",this.required=!1,this.readonly=!1,this.disabled=!1,this.value=null,this.error="",this.actions=[],this.imageUrl=()=>"",this.fileUrl=()=>"",this.accept=V,this.tokens=[],this.todo=!1;for(const e of Se)this.addEventListener(e,t=>{t.composedPath()[0]!==this&&t.stopImmediatePropagation()})}#e(){return j(this.renderRoot)}get#N(){let e=this.value;if(typeof e=="string")try{e=e?JSON.parse(e):null}catch{e=null}return X(e,this.#$e())}#$e(){return{tokens:(this.tokens??[]).map(e=>e.kind),todo:!!this.todo}}#M(){return Object.fromEntries((this.tokens??[]).map(e=>[e.kind,e.trigger]))}#be(){return H.filter(e=>e.t!=="todo"||this.todo)}async insertToken(e){await this.updateComplete;let t=this.#ge;if(!t||!this.#t?.contains(t.startContainer)){const n=[...this.#t.querySelectorAll('.be-edit[contenteditable="true"]')].at(-1);if(!n)return;t=document.createRange(),t.selectNodeContents(n),t.collapse(!1)}(t.startContainer.nodeType===1?t.startContainer:t.startContainer.parentElement).closest(".be-edit")?.focus({preventScroll:!0}),this.#Oe(t,e)}#Oe(e,t){const i=N({blocks:[{t:"p",c:[t]}]},{prefix:this.#M()}).firstChild.firstChild,n=document.createTextNode(" ");e.deleteContents(),e.insertNode(n),e.insertNode(i);const s=document.createRange();s.setStart(n,1),s.collapse(!0),this.#e().removeAllRanges(),this.#e().addRange(s),this.#ge=s.cloneRange();const r=i.closest(".be-edit");r&&this.#_(r),this.#s()}#ge=null;#a=null;#u=null;#ve(){const e=this.#e();e.rangeCount&&this.#t?.contains(e.anchorNode)&&(this.#ge=e.getRangeAt(0).cloneRange()),this.#a&&this.#B()}#B(){const e=this.tokens??[];if(!e.length)return;const t=this.#e();if(!t.rangeCount||!t.isCollapsed)return this.#k();const i=t.anchorNode;if(i?.nodeType!==Node.TEXT_NODE||i.parentElement?.closest("code, a"))return this.#k();const n=i.nodeValue.slice(0,t.anchorOffset);let s=null;for(const l of e){const a=String.fromCharCode(l.trigger.charCodeAt(0)+65248),c=Math.max(n.lastIndexOf(l.trigger),l.trigger.length===1?n.lastIndexOf(a):-1);if(c<0||s&&c<s.at)continue;const h=c===0?"":n[c-1],u=n.slice(c+1);!/[A-Za-z0-9_.\-]/.test(h)&&u.length<=30&&!/^\s/.test(u)&&!/\s\s/.test(u)&&(s={cfg:l,at:c,q:u})}if(!s)return this.#k();const r=this.#a&&this.#a.cfg===s.cfg&&this.#a.node===i&&this.#a.at===s.at;if(r&&this.#a.q===s.q)return;r||this.#k(),this.#a??={cfg:s.cfg,node:i,at:s.at,items:null,i:0},this.#a.q=s.q,this.#kt(),clearTimeout(this.#a.timer),this.#a.ctl?.abort();const o=this.#a;o.timer=setTimeout(async()=>{const l=new AbortController;o.ctl=l,o.loading=!0,this.#Z();try{const a=await s.cfg.search(o.q,{signal:l.signal});if(l.signal.aborted||this.#a!==o)return;o.items=Array.isArray(a)?a.slice(0,20):[],o.i=0}catch(a){if(a?.name==="AbortError")return;o.items=[]}o.loading=!1,this.#Z()},120)}#kt(){if(!this.#u){const e=document.createElement("div");e.className="be-tok",e.setAttribute("popover","manual"),e.setAttribute("role","listbox"),e.id="be-tok",e.addEventListener("pointerdown",t=>t.preventDefault()),this.renderRoot.append(e),this.#u=e}if(!this.#u.matches(":popover-open")){this.#u.showPopover();const e=()=>{this.#a&&(this.#we(),requestAnimationFrame(e))};requestAnimationFrame(e)}this.#we(),this.#Z()}#we(){const e=this.#e();if(!e.rangeCount||!this.#u)return;const t=e.getRangeAt(0).getClientRects()[0]??e.anchorNode.parentElement.getBoundingClientRect(),i=this.#u.offsetHeight||120,n=t.bottom+6+i<innerHeight;this.#u.style.left=Math.max(10,Math.min(t.left,innerWidth-this.#u.offsetWidth-10))+"px",this.#u.style.top=(n?t.bottom+6:Math.max(10,t.top-6-i))+"px"}#Z(){const e=this.#a,t=this.#u;if(!e||!t)return;t.replaceChildren();const i=s=>{const r=document.createElement("div");r.className="note",r.textContent=s,t.append(r)};e.items==null||e.loading&&!e.items?.length?i(d("Loading…")):e.items.length?e.items.forEach((s,r)=>{const o=document.createElement("div");o.className="opt"+(r===e.i?" on":""),o.id="be-tok-"+r,o.setAttribute("role","option"),o.setAttribute("aria-selected",String(r===e.i));const l=document.createElement("span");if(l.textContent=s.label,o.append(l),s.sub){const a=document.createElement("span");a.className="sub",a.textContent=s.sub,o.append(a)}o.addEventListener("click",()=>this.#Ie(r)),t.append(o)}):i(e.cfg.empty||d("No matches")),e.node.parentElement?.closest(".be-edit")?.setAttribute("aria-activedescendant",e.items?.length?"be-tok-"+e.i:""),t.querySelector(".opt.on")?.scrollIntoView({block:"nearest"}),this.#we()}#k(){this.#a&&(clearTimeout(this.#a.timer),this.#a.ctl?.abort(),this.#a.node.parentElement?.closest(".be-edit")?.removeAttribute("aria-activedescendant"),this.#a=null,this.#u?.matches(":popover-open")&&this.#u.hidePopover())}#Ie(e){const t=this.#a,i=t?.items?.[e];if(!i)return;const n=this.#e(),s=document.createRange();s.setStart(t.node,t.at),s.setEnd(t.node,Math.min(t.node.length,t.at+1+t.q.length)),this.#k(),t.node.parentElement?.closest(".be-edit")?.focus({preventScroll:!0}),n.removeAllRanges(),n.addRange(s),this.#Oe(s,{x:t.cfg.kind,id:String(i.id),label:String(i.label)})}#Fe(e,t){const i=this.#e();if(!i.rangeCount)return!1;const n=i.getRangeAt(0);let s=null;if(n.collapsed){let r=n.startContainer,o=n.startOffset;if(r.nodeType===Node.TEXT_NODE){if(e?o>0:o<r.length)return!1;s=e?r.previousSibling:r.nextSibling}else s=r.childNodes[e?o-1:o]??null;for(;s&&s.nodeType===Node.TEXT_NODE&&!s.length;)s=e?s.previousSibling:s.nextSibling;if(!s?.classList?.contains("rt-token"))return!1;const l=document.createRange();l.setStartBefore(s),l.collapse(!0),s.remove(),i.removeAllRanges(),i.addRange(l)}else{const r=[...t.querySelectorAll(".rt-token")].filter(o=>n.intersectsNode(o));if(!r.length)return!1;n.deleteContents();for(const o of r)o.remove()}return this.#_(t),this.#s(),!0}#Pe(e){const t=this.#a;if(!t)return!1;const i=t.items?.length??0;return e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),this.#k(),!0):i?e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),t.i=(t.i+(e.key==="ArrowDown"?1:-1)+i)%i,this.#Z(),!0):e.key==="Enter"||e.key==="Tab"?(e.preventDefault(),this.#Ie(t.i),!0):!1:!1}localFile(e){return this.#T.get(e)?.file}async resolveLocal(e){const t=structuredClone(this.#N),i=new Map;for(const n of t.blocks)if(!(n.t!=="img"&&n.t!=="file"||!A(n.file))){if(!i.has(n.file)){const s=this.localFile(n.file);if(!s)throw new Error("effwerk-rich-editor: local file missing: "+n.file);i.set(n.file,await e(s,n))}n.file=i.get(n.file)}return t.blocks.length?t:null}get formValue(){const e=this.#N;return e.blocks.length?e:null}set formValue(e){this.value=e}connectedCallback(){super.connectedCallback(),pe(this),document.addEventListener("keydown",this.#dt,!0),document.addEventListener("selectionchange",this.#ut),document.addEventListener("pointerdown",this.#ht,!0),document.addEventListener("pointerdown",this.#Ke,!0),document.addEventListener("touchstart",this.#ft,{capture:!0,passive:!0}),this.#t&&this.#T.size&&this.#Q(this.#ke())}disconnectedCallback(){super.disconnectedCallback(),me(this),document.removeEventListener("keydown",this.#dt,!0),clearTimeout(this.#oe),this.#y=!1,document.removeEventListener("pointerdown",this.#ht,!0),document.removeEventListener("pointerdown",this.#Ke,!0),document.removeEventListener("touchstart",this.#ft,{capture:!0}),document.removeEventListener("selectionchange",this.#ut),document.removeEventListener("pointerdown",this.#Se,!0),clearTimeout(this.#x),cancelAnimationFrame(this.#W),cancelAnimationFrame(this.#U),this.#U=0,this.#l&&this.#Re(!0),this.#k(),this.#P(),this.#c?.remove(),this.#V?.remove(),this.#L&&(this.renderRoot.querySelector(".be-box")?.removeAttribute("popover"),this.#L=!1);for(const e of this.#T.values())e.url&&URL.revokeObjectURL(e.url),e.url=""}#Ue(e){const t=this.#T.get(e);return t?(t.url||=URL.createObjectURL(t.file),t.url):""}#Be(e){const t="local:"+ ++this.#wt;return this.#T.set(t,{file:e,url:""}),t}firstUpdated(){this.#t=this.renderRoot.querySelector(".be-list"),this.#ze=this.renderRoot.querySelector(".be-live"),this.#Q(this.#N);const e=this.renderRoot;e.addEventListener("pointerdown",t=>{this.#me=t.pointerType},!0),e.addEventListener("touchstart",()=>{this.#me="touch"},{capture:!0,passive:!0}),e.addEventListener("contextmenu",t=>{if(t.defaultPrevented||this.#me!=="mouse"||matchMedia("(hover: none)").matches||this.readonly||this.isDisabled)return;const i=t.composedPath()[0],n=i.closest?.(".be-row");!n||!this.#t.contains(n)||(t.preventDefault(),!this.#l&&(i.closest?.(".be-handle")||this.#Ge(n,t.clientX,t.clientY,n.dataset.t==="table"&&!!i.closest?.(".be-cell"))))}),e.addEventListener("beforeinput",t=>{(t.inputType==="historyUndo"||t.inputType==="historyRedo")&&(t.preventDefault(),this.#te(t.inputType==="historyRedo"))},!0)}#Ke=e=>{if(!this.#r)return;const t=e.composedPath()[0];t?.closest?.("effwerk-menu, effwerk-popover")||this.#r.row.querySelector("table")?.contains(t)||this.#g()};willUpdate(e){super.willUpdate?.(e),e.has("value")&&this.#y&&(clearTimeout(this.#oe),this.#y=!1)}updated(e){super.updated?.(e),e.has("value")&&this.#t&&JSON.stringify(this.#N.blocks.length?this.#N:null)!==this.#pe&&this.#Q(this.#N),this.#t&&this.#E()!==this.#je&&this.#Q(this.#ke())}#ke(){return{v:1,blocks:(this.#t?this.#xe():[]).map(t=>t.t==="todo"?{t:"todo",items:t.items.map((i,n)=>({c:i,...t.done?.[n]?{done:1}:{}}))}:t)}}#E(){return!this.readonly&&!this.isDisabled}#je=null;#Q(e){this.#je=this.#E(),this.#g(),this.#t.replaceChildren(...e.blocks.map(t=>this.#C(t))),e.blocks.length||this.#t.append(this.#C({t:"p",c:[]})),this.#pe=JSON.stringify(e.blocks.length?e:null),this.#J||(this.#f=[this.#We()],this.#v=0,this.#ee())}#We(){const e=this.#t.querySelector(".be-row.is-active");return{json:JSON.stringify(this.#xe()),at:e?this.#j(e):-1}}#Xe(){clearTimeout(this.#x),this.#x=0;const e=this.#We();this.#f[this.#v]?.json!==e.json&&(this.#f=this.#f.slice(0,this.#v+1),this.#f.push(e),this.#f.length>100&&this.#f.shift(),this.#v=this.#f.length-1,this.#ee())}#ee(){this.#de=this.#v>0||!!this.#x,this.#fe=this.#v<this.#f.length-1&&!this.#x}#te(e){if(this.readonly||this.isDisabled||this.#l)return;this.#x&&this.#Xe();const t=this.#v+(e?1:-1);if(t<0||t>=this.#f.length)return;const i=(e?this.#f[t]:this.#f[this.#v]).at;this.#v=t,this.#J=!0,this.#g();const n=JSON.parse(this.#f[t].json);this.#t.replaceChildren(...n.map(o=>this.#C(o))),n.length||this.#t.append(this.#C({t:"p",c:[]})),this.#s(),this.#J=!1,this.#ee();const r=this.#t.children[Math.min(Math.max(i,0),this.#t.children.length-1)]?.querySelector(".be-edit, .be-obj");r?.classList.contains("be-obj")?r.focus():r&&E(r,!0),this.#m(e?d("Redone"):d("Undone"))}#C(e){const t=document.createElement("div");t.className="be-row",t.dataset.t=e.t,t.dataset.id=String(++this.#vt);const i=document.createElement("effwerk-menu");i.placement="bottom-start";const n=document.createElement("button");n.type="button",n.className="be-handle",n.slot="anchor",n.setAttribute("aria-label",d("@{type}: drag to reorder, press Up or Down to move, Enter to open the menu",{type:R(e.t)})),n.title=d("Drag to reorder; right-click to open the menu");const s=document.createElement("effwerk-icon");s.setAttribute("name","drag_indicator"),n.append(s),i.append(n),i.addEventListener("effwerk-select",a=>{this.#ie=null,this.#Ve(t,a.detail.value)});let r="",o=!1;n.addEventListener("pointerdown",a=>{r=a.pointerType,o=!1,this.#G={x:a.clientX,y:a.clientY}},!0),n.addEventListener("pointermove",a=>{this.#G&&Math.hypot(a.clientX-this.#G.x,a.clientY-this.#G.y)>=5&&(o=!0)}),n.addEventListener("click",a=>{if(!this.#E()||r==="mouse"&&a.detail>0||o||this.#l||performance.now()-this.#ue<400){a.stopPropagation(),a.preventDefault(),r="",o=!1;return}r="",i.items=this.#Ee(t)},!0),n.addEventListener("contextmenu",a=>{a.preventDefault(),!(this.readonly||this.isDisabled)&&(this.#l||performance.now()-this.#ue<400||r==="touch"||r==="pen"||(i.items=this.#Ee(t),i.open=!0))}),n.addEventListener("pointerdown",a=>this.#Ut(a,t)),n.addEventListener("keydown",a=>{if((a.key==="ArrowUp"||a.key==="ArrowDown")&&!a.altKey&&!i.open){if(!this.#E())return;a.preventDefault(),a.stopPropagation(),this.#K(t,a.key==="ArrowUp"?-1:1,n)}},!0);const l=document.createElement("div");return l.className="be-body",l.append(this.#yt(e)),t.append(i,l),t.addEventListener("focusin",()=>this.#Ye(t)),t.addEventListener("click",a=>{t.dataset.dragged&&(a.stopPropagation(),a.preventDefault(),delete t.dataset.dragged)},!0),t}#yt(e){const t=!this.readonly&&!this.isDisabled;if(e.t==="code"){const o=document.createElement("textarea");return o.className="be-edit",o.value=e.s,o.rows=1,o.spellcheck=!1,o.readOnly=!t,o.setAttribute("aria-label",d("Code block")),o.placeholder=d("Enter code"),o.addEventListener("input",()=>{this.#ye(o),this.#s()}),o.addEventListener("keydown",l=>this.#Rt(l,o)),requestAnimationFrame(()=>this.#ye(o)),o}if(e.t==="img"){const o=document.createElement("div");o.className="be-img be-obj",o.tabIndex=0,o.dataset.file=e.file,o.setAttribute("aria-label",d("Image"));const l=A(e.file)?this.#Ue(e.file):this.imageUrl?.(e)??"";if(l){const a=document.createElement("img");a.alt="",a.src=l,a.draggable=!1,o.append(a)}else{const a=document.createElement("div");a.className="ph";const c=document.createElement("effwerk-icon");c.setAttribute("name","image"),a.append(c),o.append(a)}return o.addEventListener("keydown",a=>{this.readonly||this.isDisabled||(a.key==="Backspace"||a.key==="Delete"?(a.preventDefault(),this.#ne(o.closest(".be-row"),!0)):a.key==="Enter"?(a.preventDefault(),this.#d(o.closest(".be-row"),{t:"p",c:[]})):(a.key==="ArrowUp"||a.key==="ArrowDown")&&(a.preventDefault(),this.#A(o.closest(".be-row"),a.key==="ArrowUp"?-1:1)))}),o}if(e.t==="file")return this.#Dt(e);if(e.t==="table")return this.#qt(e,t);const i=e.t==="todo"&&Array.isArray(e.items?.[0])?{t:"todo",items:e.items.map((o,l)=>({c:o,...e.done?.[l]?{done:1}:{}}))}:e,n=N({blocks:[i]},{prefix:this.#M()}).firstChild;$(n);for(const o of["keyup","pointerup","focus"])n.addEventListener(o,()=>this.#ve());n.addEventListener("blur",()=>setTimeout(()=>this.#k(),150)),n.addEventListener("compositionend",()=>this.#B()),n.addEventListener("pointerup",o=>{const l=o.target.closest?.(".rt-token");if(!l||!t)return;let a=l.nextSibling;a?.nodeType!==Node.TEXT_NODE&&(a=document.createTextNode(""),l.after(a));const c=document.createRange();c.setStart(a,0),c.collapse(!0),n.focus({preventScroll:!0}),this.#e().removeAllRanges(),this.#e().addRange(c)}),e.t==="todo"&&n.addEventListener("pointerdown",o=>{const l=o.target.closest?.("li");!l||!t||o.clientX>l.getBoundingClientRect().left||(o.preventDefault(),l.dataset.done!==void 0?delete l.dataset.done:l.dataset.done="",this.#s())}),n.classList.add("be-edit"),t&&(n.contentEditable="true"),n.dataset.placeholder=e.t==="p"?d("Type text, or type / to choose a block type"):R(e.t),n.setAttribute("role","textbox"),n.setAttribute("aria-multiline","true"),n.setAttribute("aria-label",R(e.t)),n.addEventListener("input",o=>this.#At(o,n)),n.addEventListener("keydown",o=>this.#xt(o,n)),n.addEventListener("paste",o=>this.#St(o,n)),n.addEventListener("drop",o=>o.preventDefault());let s=null;n.addEventListener("pointerdown",o=>{s={x:o.clientX,y:o.clientY}}),n.addEventListener("click",o=>{const l=o.target.closest?.("a");if(!l||!n.contains(l)||(o.preventDefault(),!t)||s&&Math.hypot(o.clientX-s.x,o.clientY-s.y)>4)return;const a=document.createRange();a.selectNodeContents(l),this.#e().removeAllRanges(),this.#e().addRange(a),this.#F()});let r="mouse";return n.addEventListener("pointerdown",o=>{r=o.pointerType},!0),n.addEventListener("touchstart",()=>{r="touch"},{capture:!0,passive:!0}),n.addEventListener("contextmenu",o=>{if(r!=="mouse"||matchMedia("(hover: none)").matches)return;if(t&&this.#Ne()===n){o.preventDefault(),this.#mt(o);return}const l=o.target.closest?.("a");if(!l||!n.contains(l)||!t)return;o.preventDefault();const a=document.createRange();a.selectNodeContents(l),n.focus({preventScroll:!0}),this.#e().removeAllRanges(),this.#e().addRange(a),this.#F()}),this.#_(n),n}#ye(e){e.style.height="auto",e.style.height=e.scrollHeight+2+"px"}#_(e){const t=!e.textContent.trim()&&!e.querySelector("img");e.classList.toggle("is-empty",t&&e.tagName!=="UL"&&e.tagName!=="OL")}#Ye(e){for(const t of this.#t.querySelectorAll(".be-row.is-active"))t!==e&&t.classList.remove("is-active");e.classList.add("is-active"),this.#ae=R(e.dataset.t)}#D(e){const t=e.dataset.t,i=e.querySelector(".be-edit, .be-obj");if(t==="code")return{t,s:i.value};if(t==="img")return{t,file:i.dataset.file};if(t==="file")return{t,file:i.dataset.file,...i.dataset.name?{name:i.dataset.name}:{},...Number(i.dataset.size)>0?{size:Number(i.dataset.size)}:{}};if(t==="table")return this.#h(e);if(k.has(t)){const n=[...i.querySelectorAll(":scope > li")],s=n.map(r=>D(r));return t==="todo"?{t,items:s.length?s:[[]],done:n.map(r=>r.dataset.done!==void 0)}:{t,items:s.length?s:[[]]}}return{t,c:D(i),...i.dataset.align?{al:i.dataset.align}:{}}}#xe(){return[...this.#t.children].filter(e=>e.classList.contains("be-row")&&!e.classList.contains("is-placeholder")).map(e=>this.#D(e))}#s(){this.#t&&$(this.#t);const e=this.#xe().filter(n=>S.has(n.t)?n.c.length:k.has(n.t)?n.items.some(s=>s.length):n.t==="code"?n.s.trim():n.t==="table"?!m.isEmpty(n):!0).map(n=>n.t==="todo"?{t:"todo",items:n.items.map((s,r)=>({c:s,...n.done?.[r]?{done:1}:{}})).filter(s=>s.c.length)}:k.has(n.t)?{...n,items:n.items.filter(s=>s.length)}:n),t=X({v:1,blocks:e},this.#$e()),i=t.blocks.length?t:null;this.#pe=JSON.stringify(i),!this.#J&&this.#v>=0&&(clearTimeout(this.#x),this.#x=setTimeout(()=>this.#Xe(),400),this.#ee()),this.value=i,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:i,error:""},bubbles:!0,composed:!0}))}#p(e,t,{caret:i="end"}={}){const n=this.#C(t);e.replaceWith(n);const s=n.querySelector(".be-edit, .be-obj");return i&&E(s,i==="end"),this.#s(),n}#d(e,t,{focus:i=!0}={}){const n=this.#C(t);return e?e.after(n):this.#t.append(n),i&&(t.t==="img"||t.t==="file"?n.querySelector(".be-obj").focus():E(n.querySelector(".be-edit"),!1)),this.#s(),n}#ne(e,t){const i=e.previousElementSibling,n=e.nextElementSibling;e.remove(),this.#t.querySelector(".be-row")||this.#t.append(this.#C({t:"p",c:[]}));const s=(t?i??n:n??i)??this.#t.querySelector(".be-row");s&&this.#He(s,!!t&&s===i),this.#s()}#A(e,t){const i=t<0?e.previousElementSibling:e.nextElementSibling;return i?(this.#He(i,t<0),!0):(t>0&&e.dataset.t!=="p"&&this.#d(e,{t:"p",c:[]}),!1)}#He(e,t){if(e.dataset.t==="table"){this.#$(e,t?e.querySelectorAll("tr").length-1:0,0);return}const i=e.querySelector(".be-edit, .be-obj");i.classList.contains("be-obj")?i.focus():E(i,t)}#K(e,t,i){const n=t<0?e.previousElementSibling:e.nextElementSibling;if(!n)return;const s=i??this.renderRoot.activeElement,r=this.#e(),o=r.rangeCount&&e.contains(r.anchorNode)?r.getRangeAt(0).cloneRange():null,l=this.#at();t<0?n.before(e):n.after(e),this.#lt(l),s?.focus?.({preventScroll:!0}),o&&(r.removeAllRanges(),r.addRange(o)),e.scrollIntoView({block:"nearest"}),this.#m(d("Moved to block @{n}",{n:this.#j(e)+1})),this.#s()}#j(e){return[...this.#t.children].indexOf(e)}#m(e){this.#ze.textContent=e}#Ee(e){const t=e.dataset.t,i=this.#j(e),n=this.#t.children.length;return[...t==="table"&&this.#r?.row===e?[{value:"tbl:merge-range",label:d("Merge cells"),icon:"cell_merge"},{value:"tbl:clear-range",label:d("Clear cells"),icon:"delete"}]:[],...t==="table"?[{value:"tbl",label:d("Table…"),icon:"table"}]:t==="img"?[{value:"swap",label:d("Replace image"),icon:"image"}]:t==="file"?[{value:"open",label:d("Open file"),icon:"open_in_new"},{value:"swap",label:d("Replace file"),icon:"attach_file"}]:[{value:"convert",label:d("Turn into…"),icon:"swap_horiz"}],...I.has(t)||t==="table"?[{value:"align",label:t==="table"?d("Align column…"):d("Align…"),icon:"format_align_left",...this.#Y(e)?{count:this.#Y(e)}:{}}]:[],{value:"up",label:d("Move up"),icon:"arrow_upward",disabled:i===0},{value:"down",label:d("Move down"),icon:"arrow_downward",disabled:i===n-1},{value:"dup",label:d("Duplicate block"),icon:"content_copy"},{value:"add",label:d("Add paragraph below"),icon:"add_2"},{value:"del",label:d("Delete block"),icon:"delete"}]}#Ve(e,t){if(this.#E())if(t==="convert"){const i=e.dataset.t;this.#z(e,this.#be().filter(n=>n.t!==i&&!ke.has(n.t)).map(n=>({value:"to:"+n.t,label:n.label(),icon:n.icon})))}else if(t==="tbl")this.#z(e,this.#tt(e));else if(t==="align")this.#z(e,this.#it(e));else if(t.startsWith("al:"))this.#st(e,t.slice(3));else if(t==="tblmove")this.#z(e,this.#Ot(e));else if(t==="tbldel"){const{R:i,C:n}=m.dims(this.#h(e));this.#z(e,[{value:"tbl:row-del",label:d("Delete row"),icon:"delete",disabled:i<=1},{value:"tbl:col-del",label:d("Delete column"),icon:"delete",disabled:n<=1}])}else if(t==="tblmerge")this.#z(e,this.#It(e));else if(t.startsWith("tbl:"))this.#O(e,t.slice(4));else if(t.startsWith("to:")){const i=t.slice(3);if(i==="img"){this.#Ae(e,!0);return}if(i==="file"){this.#Ce(e,!0);return}if(i==="table"){this.#$(this.#p(e,G(),{caret:!1}),0,0);return}this.#p(e,P(this.#D(e),i))}else t==="up"||t==="down"?this.#K(e,t==="up"?-1:1,e.querySelector(".be-handle")):t==="swap"?e.dataset.t==="img"?this.#Ae(e,!0):this.#Ce(e,!0):t==="open"?this.#Ze(e.querySelector(".be-file")):t==="dup"?this.#d(e,structuredClone(this.#D(e))):t==="add"?this.#d(e,{t:"p",c:[]}):t==="del"&&this.#ne(e,!0)}#xt(e,t){if(e.isComposing||e.keyCode===229||this.#Pe(e))return;if((e.key==="Backspace"||e.key==="Delete")&&this.#Fe(e.key==="Backspace",t)){e.preventDefault();return}const i=t.closest(".be-row"),n=i.dataset.t;if(n==="todo"&&e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();const s=this.#e().anchorNode,r=(s?.nodeType===1?s:s?.parentElement)?.closest("li");r&&t.contains(r)&&(r.dataset.done!==void 0?delete r.dataset.done:r.dataset.done="",this.#m(r.dataset.done!==void 0?d("Done"):d("Not done")),this.#s());return}if(n==="todo"&&e.key==="Enter"&&!e.shiftKey&&requestAnimationFrame(()=>{const s=this.#e().anchorNode,r=(s?.nodeType===1?s:s?.parentElement)?.closest("li");r&&t.contains(r)&&r.dataset.done!==void 0&&(delete r.dataset.done,this.#s())}),e.altKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")){e.preventDefault(),this.#K(i,e.key==="ArrowUp"?-1:1);return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault(),this.#F();return}if(e.key==="/"&&n==="p"&&!t.textContent){e.preventDefault(),this.#Nt(i);return}if(e.key==="Enter"&&!e.shiftKey){if(k.has(n)){const a=this.#e().anchorNode,c=(a?.nodeType===1?a:a?.parentElement)?.closest("li");if(c&&!c.textContent.trim()&&c===t.lastElementChild){if(e.preventDefault(),c.remove(),!t.children.length){this.#p(i,{t:"p",c:[]});return}this.#d(i,{t:"p",c:[]})}return}if(e.preventDefault(),n==="quote"&&!t.textContent.trim()){this.#p(i,{t:"p",c:[]});return}const r=this.#e().getRangeAt(0);r.deleteContents();const o=document.createRange();o.setStart(r.startContainer,r.startOffset),o.setEnd(t,t.childNodes.length);const l=Ce(o.extractContents());this.#_(t),this.#d(i,{t:n==="quote"?"quote":"p",c:l,...t.dataset.align?{al:t.dataset.align}:{}});return}if(e.key==="Backspace"&&z(t)){if(n!=="p"&&!k.has(n)){e.preventDefault(),this.#p(i,P(this.#D(i),"p"),{caret:"start"});return}if(k.has(n)){const r=t.firstElementChild;if(r&&z(r)){e.preventDefault();const o=this.#D(i),[l,...a]=o.items,c=this.#Et(i,{t:"p",c:l});a.length?this.#p(i,{t:n,items:a,...o.done?{done:o.done.slice(1)}:{}},{caret:null}):i.remove(),E(c.querySelector(".be-edit"),!1),this.#s()}return}const s=i.previousElementSibling;if(e.preventDefault(),!t.textContent&&!t.querySelector("br")){s&&this.#ne(i,!0);return}s&&(S.has(s.dataset.t)||k.has(s.dataset.t))?this.#Ct(s,i):s&&this.#A(i,-1);return}e.key==="ArrowUp"&&!e.shiftKey&&te(t).first?this.#A(i,-1)&&e.preventDefault():e.key==="ArrowDown"&&!e.shiftKey&&te(t).last&&this.#A(i,1)&&e.preventDefault()}#Et(e,t){const i=this.#C(t);return e.before(i),i}#Ct(e,t){const i=this.#D(e),n=this.#D(t);let s,r;k.has(i.t)?(r=Q(i.items.at(-1)),s={...i,items:[...i.items.slice(0,-1),[...i.items.at(-1),...n.c]]}):(r=Q(i.c),s={...i,c:[...i.c,...n.c]}),t.remove();const l=this.#p(e,s,{caret:null}).querySelector(".be-edit"),a=k.has(s.t)?l.lastElementChild:l,c=document.createTreeWalker(a,NodeFilter.SHOW_TEXT,{acceptNode:b=>b.parentElement?.closest(".rt-token")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let h=r,u;const p=document.createRange();for(p.selectNodeContents(a),p.collapse(!1);u=c.nextNode();){if(h<=u.length){p.setStart(u,h),p.collapse(!0);break}h-=u.length}l.focus({preventScroll:!0}),this.#e().removeAllRanges(),this.#e().addRange(p)}#At(e,t){const i=t.closest(".be-row");if(this.#_(t),e.isComposing||this.#B(),this.#ve(),i.dataset.t==="p"&&!e.isComposing){const n=t.textContent,s=[[/^###\s/,"h3"],[/^##\s/,"h2"],[/^[-*]\s/,"ul"],[/^1[.)]\s/,"ol"],[/^>\s/,"quote"],[/^```$/,"code"]];for(const[r,o]of s){const l=n.replace(/ /g," ").match(r);if(l){const a=D(t);a[0]?.s&&(a[0]={...a[0],s:a[0].s.replace(/ /g," ").slice(l[0].length)});const c=P({t:"p",c:a.filter(h=>h.br||h.s)},o);this.#p(i,c,{caret:"start"}),this.#m(d("Turned into @{type}",{type:R(o)}));return}}}this.#s()}#St(e,t){e.preventDefault();const i=e.clipboardData.getData("text/html"),n=e.clipboardData.getData("text/plain"),s=t.closest(".be-row"),o=(i?W(new DOMParser().parseFromString(i,"text/html").body):{blocks:n.split(/\n{2,}/).map(c=>({t:"p",c:M(c)}))}).blocks.filter(c=>c.t!=="img");if(o.length===0||o.length===1&&o[0].t!=="table"){const c=w=>w.flatMap((y,C)=>[...C?[{br:1}]:[],...Array.isArray(y)?y:y?.c??[]]),h=o[0]?o[0].c??(o[0].items?c(o[0].items):M(o[0].s??"")):[],u=this.#e(),p=u.getRangeAt(0);p.deleteContents();const b=N({blocks:[{t:"p",c:h}]},{prefix:this.#M()}).firstChild;$(b);const v=[...b.childNodes],g=v.at(-1);for(const w of v.reverse())p.insertNode(w);if(g){const w=document.createRange();w.setStartAfter(g),w.collapse(!0),u.removeAllRanges(),u.addRange(w)}this.#_(t),this.#s();return}let l=s;const a=!t.textContent.trim();for(const c of o)l=this.#d(l,c,{focus:!1});a&&s.remove(),E(l.querySelector(".be-edit")??l.querySelector(".be-obj"),!0),this.#m(d("Pasted @{n} blocks",{n:o.length})),this.#s()}#Rt(e,t){if(e.isComposing||!this.#E())return;const i=t.closest(".be-row");if(e.altKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")){e.preventDefault(),this.#K(i,e.key==="ArrowUp"?-1:1);return}const n=t.selectionStart===t.value.length&&t.selectionEnd===t.value.length;if(e.key==="Enter"&&!e.shiftKey&&n&&t.value.endsWith(`
`)){e.preventDefault(),t.value=t.value.replace(/\n$/,""),this.#ye(t),this.#d(i,{t:"p",c:[]});return}if(e.key==="Tab"&&!e.shiftKey){e.preventDefault(),t.setRangeText("  ",t.selectionStart,t.selectionEnd,"end"),this.#s();return}if(e.key==="Backspace"&&!t.value){e.preventDefault(),this.#p(i,{t:"p",c:[]});return}e.key==="ArrowUp"&&t.selectionStart===0&&t.selectionEnd===0?this.#A(i,-1)&&e.preventDefault():e.key==="ArrowDown"&&n&&(this.#A(i,1),e.preventDefault())}#z(e,t){const i=this.#ie===e&&this.#c?this.#c.querySelector("effwerk-menu"):e.querySelector("effwerk-menu");requestAnimationFrame(()=>{i.items=t,i.open=!0})}#c=null;#ie=null;#Ge(e,t,i,n=!1){if(!this.#c){const r=document.createElement("div");r.className="be-ctx",r.setAttribute("popover","manual");const o=document.createElement("effwerk-menu");o.placement="bottom-start";const l=document.createElement("span");l.className="be-ctx-anchor",l.slot="anchor",o.append(l),r.append(o),o.addEventListener("effwerk-select",a=>{const c=this.#ie;c?.isConnected&&this.#Ve(c,a.detail.value)}),this.#c=r}this.#c.isConnected||this.renderRoot.append(this.#c),this.#c.style.left=t+"px",this.#c.style.top=i+"px",this.#c.matches(":popover-open")&&this.#c.hidePopover(),this.#c.showPopover(),this.#ie=e;const s=this.#c.querySelector("effwerk-menu");s.open=!1,s.items=n?this.#Lt(e):this.#Ee(e),requestAnimationFrame(()=>{s.open=!0,this.#Je(this.#c,s,e)})}#Je(e,t,i,n=()=>t.open){cancelAnimationFrame(this.#W);const s=i.getBoundingClientRect(),r=parseFloat(e.style.left)-s.left,o=parseFloat(e.style.top)-s.top;let l=0;const a=()=>{if(l=n()?0:l+1,l>6||!i.isConnected||!e.isConnected||!t.isConnected||!e.contains(t)){e.style.visibility="",this.#W=0;return}const c=i.getBoundingClientRect(),h=Math.round(c.left+r),u=Math.round(c.top+o);if(e.style.left!==h+"px"||e.style.top!==u+"px"){e.style.left=h+"px",e.style.top=u+"px";const p=B(this.#t),b=p===document.scrollingElement?{top:0,bottom:innerHeight}:p.getBoundingClientRect();e.style.visibility=u<b.top||u>b.bottom?"hidden":"",t.renderRoot?.querySelector("effwerk-popover")?.reposition()}this.#W=requestAnimationFrame(a)};this.#W=requestAnimationFrame(a)}#W=0;#Lt(e){return[...this.#r?.row===e?[{value:"tbl:merge-range",label:d("Merge cells"),icon:"cell_merge"},{value:"tbl:clear-range",label:d("Clear cells"),icon:"delete"}]:[],...this.#tt(e),{value:"align",label:d("Align column…"),icon:"format_align_left",...this.#Y(e)?{count:this.#Y(e)}:{}}]}#Nt(e){const t=e.querySelector("effwerk-menu");t.items=this.#be().filter(i=>i.t!=="p").map(i=>({value:"to:"+i.t,label:i.label(),icon:i.icon})),t.open=!0}#Dt(e){const t=document.createElement("div");t.className="be-file be-obj",t.tabIndex=0,t.dataset.file=e.file,t.dataset.name=e.name??"",t.dataset.size=String(e.size??0),t.setAttribute("aria-label",d("File: @{name}",{name:e.name||d("Untitled file")}));const i=document.createElement("effwerk-icon");i.setAttribute("name","attach_file");const n=document.createElement("span");n.className="name",n.textContent=e.name||d("Untitled file");const s=document.createElement("span");return s.className="size",s.textContent=e.size?J(e.size):"",t.append(i,n,s),t.addEventListener("dblclick",()=>this.#Ze(t)),t.addEventListener("keydown",r=>{this.readonly||this.isDisabled||(r.key==="Backspace"||r.key==="Delete"?(r.preventDefault(),this.#ne(t.closest(".be-row"),!0)):r.key==="Enter"?(r.preventDefault(),this.#d(t.closest(".be-row"),{t:"p",c:[]})):(r.key==="ArrowUp"||r.key==="ArrowDown")&&(r.preventDefault(),this.#A(t.closest(".be-row"),r.key==="ArrowUp"?-1:1)))}),t}#Ce(e,t){this.#X??=Object.assign(document.createElement("input"),{type:"file"}),this.#X.onchange=()=>{const i=this.#X.files?.[0];if(this.#X.value="",!i)return;const n={t:"file",file:this.#Be(i),name:i.name,size:i.size},s=e&&S.has(e.dataset.t)&&!e.querySelector(".be-edit").textContent.trim();e&&(t||s)?this.#p(e,n,{caret:!1}).querySelector(".be-obj").focus():this.#d(e??this.#se(),n)},this.#X.click()}#X;#Ze(e){if(!e)return;const t=e.dataset.file,i={t:"file",file:t,name:e.dataset.name,size:Number(e.dataset.size)||0},n=A(t)?this.#T.get(t):null,s=n?URL.createObjectURL(n.file):this.fileUrl?.(i)??"";if(!s)return;Object.assign(document.createElement("a"),{href:s,download:e.dataset.name||"",rel:"noopener"}).click(),n&&setTimeout(()=>URL.revokeObjectURL(s),6e4)}#qt(e,t){const i=m.normTable(e),n=document.createElement("effwerk-scroll");n.setAttribute("axis","x"),n.className="be-tablewrap";const s=document.createElement("table");return s.className="be-table",s.dataset.cols=String(m.dims(i).C),i.head===!1&&(s.dataset.head="off"),i.align&&(s.dataset.align=i.align.join("")),i.valign&&(s.dataset.valign=i.valign.join("")),i.rows.forEach((r,o)=>{const l=document.createElement("tr");r.forEach((a,c)=>{if(!a)return;const h=document.createElement(o===0&&i.head!==!1?"th":"td"),u=N({blocks:[{t:"p",c:a.c}]},{prefix:this.#M()}).firstChild;h.append(...u.childNodes),$(h),h.className="be-edit be-cell",h.dataset.r=String(o),h.dataset.c=String(c),a.cs>1&&(h.colSpan=a.cs),a.rs>1&&(h.rowSpan=a.rs);const p=m.alignOf(i,c);p!=="l"&&(h.dataset.align=p==="c"?"center":"right");const b=m.valignOf(i,c);b!=="t"&&(h.dataset.valign=b==="m"?"middle":"bottom"),t&&(h.contentEditable="true"),this.#Tt(h),l.append(h)}),s.append(l)}),n.append(s),n}#h(e){const t=e.querySelector("table"),i=t.rows.length,n=Number(t.dataset.cols)||1,s=Array.from({length:i},()=>Array.from({length:n},()=>null));for(const o of t.querySelectorAll(".be-cell")){const l={c:D(o)};o.colSpan>1&&(l.cs=o.colSpan),o.rowSpan>1&&(l.rs=o.rowSpan),s[Number(o.dataset.r)][Number(o.dataset.c)]=l}const r={t:"table",rows:s};return t.dataset.head==="off"&&(r.head=!1),t.dataset.align&&(r.align=[...t.dataset.align]),t.dataset.valign&&(r.valign=[...t.dataset.valign]),r}#Tt(e){e.addEventListener("input",n=>{n.isComposing||this.#B(),this.#ve(),this.#s()}),e.addEventListener("compositionend",()=>this.#B()),e.addEventListener("blur",()=>setTimeout(()=>this.#k(),150)),e.addEventListener("focus",()=>{const n=e.closest(".be-row");n&&(n.dataset.cell=`${e.dataset.r},${e.dataset.c}`)}),e.addEventListener("paste",n=>{n.preventDefault();const s=(n.clipboardData?.getData("text/plain")??"").replace(/\r\n?/g,`
`).replace(/\n$/,"");if(s.includes("	")){this.#Mt(e,s.split(`
`).map(r=>r.split("	")));return}document.execCommand("insertText",!1,s.replace(/\s*\n\s*/g," "))}),e.addEventListener("drop",n=>n.preventDefault()),e.addEventListener("pointerdown",n=>this.#_t(n,e)),e.addEventListener("input",()=>this.#g());let t=null;e.addEventListener("pointerdown",n=>{t={x:n.clientX,y:n.clientY}}),e.addEventListener("click",n=>{const s=n.target.closest?.("a");if(!s||!e.contains(s)||(n.preventDefault(),this.readonly||this.isDisabled)||t&&Math.hypot(n.clientX-t.x,n.clientY-t.y)>4)return;const r=document.createRange();r.selectNodeContents(s),this.#e().removeAllRanges(),this.#e().addRange(r),this.#F()});let i="mouse";e.addEventListener("pointerdown",n=>{i=n.pointerType},!0),e.addEventListener("touchstart",()=>{i="touch"},{capture:!0,passive:!0}),e.addEventListener("contextmenu",n=>{i!=="mouse"||matchMedia("(hover: none)").matches||this.readonly||this.isDisabled||this.#Ne()===e&&(n.preventDefault(),this.#mt(n))}),e.addEventListener("keydown",n=>{if(n.isComposing||n.keyCode===229||this.readonly||this.isDisabled||this.#Pe(n))return;if((n.key==="Backspace"||n.key==="Delete")&&this.#Fe(n.key==="Backspace",e)){n.preventDefault();return}const s=e.closest(".be-row"),r=Number(e.dataset.r),o=Number(e.dataset.c),l=e.closest("table").rows.length;if(!this.#zt(n,e,s)){if(n.altKey&&(n.key==="ArrowUp"||n.key==="ArrowDown")){n.preventDefault(),this.#K(s,n.key==="ArrowUp"?-1:1);return}if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k"){n.preventDefault(),this.#F();return}if(n.key==="Tab"){n.preventDefault();const a=[...s.querySelectorAll(".be-cell")],c=a.indexOf(e)+(n.shiftKey?-1:1);if(c<0)return;if(c>=a.length){this.#O(s,"row-below",{at:[l-1,0],focus:[l,0]});return}E(a[c],!0)}else if(n.key==="Enter"&&!n.shiftKey){n.preventDefault();const a=r+e.rowSpan;a<l?this.#$(s,a,o):this.#O(s,"row-below",{at:[r,o],focus:[a,o]})}else if((n.key==="ArrowUp"||n.key==="ArrowDown")&&!n.shiftKey&&!n.altKey&&!n.ctrlKey&&!n.metaKey&&!this.#Qe(e)){n.preventDefault();const a=n.key==="ArrowUp"?r-1:r+e.rowSpan;a>=0&&a<l?this.#$(s,a,o):this.#A(s,a<0?-1:1)}else n.key==="Enter"&&n.shiftKey&&(n.preventDefault(),document.execCommand("insertLineBreak"))}})}#Qe(e){return!!e.querySelector("br")&&e.getClientRects().length&&e.getBoundingClientRect().height>40}#Mt(e,t){const i=e.closest(".be-row"),{b:n,end:s}=m.fill(this.#h(i),Number(e.dataset.r),Number(e.dataset.c),t);this.#et(i,n,s)}#b(e){const[t,i]=(e.dataset.cell??"").split(",").map(Number),n=e.querySelectorAll("tr").length;return Number.isInteger(t)&&Number.isInteger(i)&&t<n?{r:t,c:i}:{r:n-1,c:0}}#$(e,t,i){if(!e)return;const n=this.#h(e),[s,r]=m.anchorOf(n,Math.min(t,n.rows.length-1),Math.min(i,m.dims(n).C-1)),o=e.querySelector(`.be-cell[data-r="${s}"][data-c="${r}"]`);o&&(e.dataset.cell=`${s},${r}`,E(o,!0))}#et(e,t,i){const n=this.#p(e,t,{caret:!1});return this.#$(n,i[0],i[1]),n}#O(e,t,{at:i,focus:n}={}){if(t==="pick"){this.#$t(e);return}const s=this.#h(e),{r,c:o}=i?{r:i[0],c:i[1]}:this.#b(e),[l,a]=m.anchorOf(s,r,o),c=s.rows[l][a],h=c?.rs??1,u=c?.cs??1;let p=s,b=[l,a];switch(t){case"row-above":p=m.insertRow(s,l),b=[l,a];break;case"row-below":p=m.insertRow(s,l+h),b=n??[l+h,a];break;case"col-left":p=m.insertCol(s,a),b=[l,a];break;case"col-right":p=m.insertCol(s,a+u),b=[l,a+u];break;case"row-del":p=m.deleteRow(s,r),b=[Math.min(r,s.rows.length-2),a];break;case"col-del":p=m.deleteCol(s,o),b=[l,Math.min(o,m.dims(s).C-2)];break;case"row-up":p=m.moveRow(s,l,-1),b=[l-1,a];break;case"row-down":p=m.moveRow(s,l,1),b=[l+1,a];break;case"col-left-move":p=m.moveCol(s,a,-1),b=[l,a-1];break;case"col-right-move":p=m.moveCol(s,a,1),b=[l,a+1];break;case"merge-right":p=m.merge(s,l,a,"right");break;case"merge-down":p=m.merge(s,l,a,"down");break;case"split":p=m.split(s,l,a);break;case"merge-range":{const g=this.#r?.row===e?this.#r.range:null;if(!g)return;p=m.mergeRange(s,g),b=[g[0],g[1]];break}case"clear-range":{const g=this.#r?.row===e?this.#r.range:null;if(!g)return;p=structuredClone(s);for(const[w,y,C]of m.cells(p))w>=g[0]&&w<=g[2]&&y>=g[1]&&y<=g[3]&&(C.c=[]);b=[g[0],g[1]];break}case"head":p=m.setHead(s,s.head===!1);break;case"align-l":case"align-c":case"align-r":p=m.setColAlign(s,a,t.slice(-1));break;case"valign-t":case"valign-m":case"valign-b":p=m.setColVAlign(s,a,t.slice(-1));break;default:return}if(p===s)return;this.#r=null,this.#et(e,p,b);const v={"row-above":()=>d("Row inserted"),"row-below":()=>d("Row inserted"),"col-left":()=>d("Column inserted"),"col-right":()=>d("Column inserted"),"row-del":()=>d("Row deleted"),"col-del":()=>d("Column deleted"),"merge-right":()=>d("Cells merged"),"merge-down":()=>d("Cells merged"),"merge-range":()=>d("Cells merged"),"clear-range":()=>d("Cells cleared"),split:()=>d("Cell split")}[t];this.#m(v?v():"")}#tt(e){const t=this.#h(e),{r:i,c:n}=this.#b(e),[s,r]=m.anchorOf(t,i,n),{R:o,C:l}=m.dims(t),a={rows:o>=m.MAX_ROWS,cols:l>=m.MAX_COLS};return[{value:"tbl:row-above",label:d("Insert row above"),icon:"add_row_above",disabled:a.rows},{value:"tbl:row-below",label:d("Insert row below"),icon:"add_row_below",disabled:a.rows},{value:"tbl:col-left",label:d("Insert column left"),icon:"add_column_left",disabled:a.cols},{value:"tbl:col-right",label:d("Insert column right"),icon:"add_column_right",disabled:a.cols},{value:"tblmove",label:d("Move row or column…"),icon:"open_with"},{value:"tblmerge",label:d("Merge or split…"),icon:"cell_merge"},{value:"tbl:head",label:d("First row as header"),icon:"table",...t.head!==!1?{on:!0}:{}},{value:"tbldel",label:d("Delete row or column…"),icon:"delete",disabled:o<=1&&l<=1}].map(c=>c.value==="tblmove"?{...c,disabled:![[-1,"r"],[1,"r"],[-1,"c"],[1,"c"]].some(([h,u])=>u==="r"?m.canMoveRow(t,s,h):m.canMoveCol(t,r,h))}:c)}#nt(e){if(e.dataset.t==="table"){const t=this.#h(e),[,i]=m.anchorOf(t,this.#b(e).r,this.#b(e).c);return{l:"",c:"center",r:"right"}[m.alignOf(t,i)]}return e.querySelector(".be-edit")?.dataset.align??""}#Y(e){const t={"":"",center:d("Center"),right:d("Align right")}[this.#nt(e)];if(e.dataset.t!=="table")return t;const i=this.#h(e),[,n]=m.anchorOf(i,this.#b(e).r,this.#b(e).c),s={t:"",m:d("Middle"),b:d("Align bottom")}[m.valignOf(i,n)];return t&&s?d("@{first}, @{second}",{first:t,second:s}):t||s}#it(e){const t=this.#nt(e),i=ye.map(o=>({value:"al:"+o.v,label:o.label(),icon:o.icon,...t===o.v?{on:!0}:{}}));if(e.dataset.t!=="table")return i;const n=this.#h(e),[,s]=m.anchorOf(n,this.#b(e).r,this.#b(e).c),r=m.valignOf(n,s);return[...i,...xe.map(o=>({value:"al:v-"+o.v,label:o.label(),icon:o.icon,...r===o.v?{on:!0}:{}}))]}#st(e,t){if(e.dataset.t==="table"&&t.startsWith("v-")){this.#O(e,"valign-"+t.slice(2));return}if(e.dataset.t==="table"){this.#O(e,"align-"+({"":"l",center:"c",right:"r"}[t]??"l"));return}const i=e.querySelector(".be-edit");!i||!I.has(e.dataset.t)||(t?i.dataset.align=t:delete i.dataset.align,this.#s())}#I(e){return[Number(e.dataset.r),Number(e.dataset.c)]}#_t(e,t){if(this.readonly||this.isDisabled)return;const i=t.closest(".be-row"),n=t.closest("table");if(i.dataset.pick||e.pointerType==="mouse"&&e.button===2&&t.classList.contains("is-sel"))return;if(e.pointerType!=="mouse"||e.button!==0){this.#g();return}if(e.shiftKey&&i.dataset.cell&&n.contains(this.renderRoot.activeElement)){e.preventDefault();const a=this.#r?.row===i?this.#r.a:i.dataset.cell.split(",").map(Number);this.#H(i,a,this.#I(t));return}this.#g();const s=this.#I(t);let r=!1;const o=a=>{const c=this.renderRoot.elementFromPoint(a.clientX,a.clientY)?.closest?.(".be-cell");!c||!n.contains(c)||c===t&&!r||(r||(r=!0,n.classList.add("is-dragsel")),this.#e().removeAllRanges(),this.#H(i,s,this.#I(c)))},l=()=>{document.removeEventListener("pointermove",o,!0),document.removeEventListener("pointerup",l,!0),n.classList.remove("is-dragsel"),r&&t.focus({preventScroll:!0})};document.addEventListener("pointermove",o,!0),document.addEventListener("pointerup",l,!0)}#H(e,t,i){const n=this.#h(e),s=m.rangeOf(n,t,i);if(!m.canMergeRange(n,s)){this.#g();return}this.#r&&this.#r.row!==e&&this.#g();const r=e.querySelector("table");let o=0;for(const a of r.querySelectorAll(".be-cell")){const[c,h]=this.#I(a),u=c<=s[2]&&c+a.rowSpan-1>=s[0]&&h<=s[3]&&h+a.colSpan-1>=s[1];a.classList.toggle("is-sel",u),u&&o++}r.classList.add("has-sel");const l=this.#r?.range?.join()===s.join();this.#r={row:e,a:t,z:i,range:s},l||this.#m(d("@{n} cell selected",{n:o,plural:"@{n} cells selected"}))}#g(){if(!this.#r)return;const e=this.#r.row.querySelector("table");e?.classList.remove("has-sel");for(const t of e?.querySelectorAll(".is-sel")??[])t.classList.remove("is-sel");this.#r=null}#zt(e,t,i){const n={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key],s=this.#r?.row===i;if(s&&e.key==="Escape")return e.preventDefault(),e.stopPropagation(),this.#g(),!0;if(s&&(e.key==="Delete"||e.key==="Backspace"))return e.preventDefault(),this.#O(i,"clear-range"),!0;if(n&&e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey){const{R:r,C:o}=m.dims(this.#h(i)),l=([p,b])=>[Math.min(Math.max(p,0),r-1),Math.min(Math.max(b,0),o-1)];if(s){e.preventDefault();const{a:p,z:b}=this.#r;return this.#H(i,p,l([b[0]+n[0],b[1]+n[1]])),!0}const[a,c]=this.#I(t);if(!(n[1]<0?z(t):n[1]>0?ee(t):!this.#Qe(t)&&this.#e().isCollapsed))return!1;const u=[n[0]>0?a+t.rowSpan:a+Math.min(n[0],0),n[1]>0?c+t.colSpan:c+Math.min(n[1],0)];return u[0]<0||u[1]<0||u[0]>=r||u[1]>=o?!1:(e.preventDefault(),this.#H(i,[a,c],u),!0)}return s&&!["Shift","Control","Meta","Alt"].includes(e.key)&&!e.ctrlKey&&!e.metaKey&&this.#g(),!1}#$t(e){this.#g();const{r:t,c:i}=this.#b(e),[n,s]=m.anchorOf(this.#h(e),t,i);e.dataset.pick=`${n},${s}`;const r=e.querySelector("table");r.querySelector(`.be-cell[data-r="${n}"][data-c="${s}"]`)?.classList.add("is-pick");const o=document.createElement("p");o.className="be-tblhint",o.textContent=d("Click another cell to select the area between the two cells; press Esc or click the same cell to cancel"),e.querySelector(".be-body").append(o),this.#m(o.textContent);const l=h=>{const p=h.composedPath()[0]?.closest?.(".be-cell");if(c(),!p||!r.contains(p))return;h.preventDefault();const b=this.#I(p);b[0]===n&&b[1]===s||(this.#H(e,[n,s],b),this.#Ge(e,h.clientX,h.clientY,!0))},a=h=>{h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),c())},c=()=>{document.removeEventListener("click",l,!0),document.removeEventListener("keydown",a,!0),delete e.dataset.pick,o.remove(),r.querySelector(".is-pick")?.classList.remove("is-pick")};requestAnimationFrame(()=>{document.addEventListener("click",l,!0),document.addEventListener("keydown",a,!0)})}#Ot(e){const t=this.#h(e),{r:i,c:n}=this.#b(e),[s,r]=m.anchorOf(t,i,n);return[{value:"tbl:row-up",label:d("Move row up"),icon:"arrow_upward",disabled:!m.canMoveRow(t,s,-1)},{value:"tbl:row-down",label:d("Move row down"),icon:"arrow_downward",disabled:!m.canMoveRow(t,s,1)},{value:"tbl:col-left-move",label:d("Move column left"),icon:"arrow_back",disabled:!m.canMoveCol(t,r,-1)},{value:"tbl:col-right-move",label:d("Move column right"),icon:"arrow_forward",disabled:!m.canMoveCol(t,r,1)}]}#It(e){const t=this.#h(e),{r:i,c:n}=this.#b(e),[s,r]=m.anchorOf(t,i,n);return[this.#r?.row===e?{value:"tbl:merge-range",label:d("Merge selected cells"),icon:"cell_merge"}:{value:"tbl:pick",label:d("Select cells…"),icon:"select"},{value:"tbl:merge-right",label:d("Merge with cell to the right"),icon:"cell_merge",disabled:!m.canMerge(t,s,r,"right")},{value:"tbl:merge-down",label:d("Merge with cell below"),icon:"cell_merge",disabled:!m.canMerge(t,s,r,"down")},{value:"tbl:split",label:d("Split cell"),icon:"splitscreen",disabled:!m.canSplit(t,s,r)}]}#Ae(e,t){this.#q??=Object.assign(document.createElement("input"),{type:"file"}),this.#q.accept=this.accept||V,this.#q.onchange=()=>{const i=this.#q.files?.[0];if(this.#q.value="",!i)return;const n={t:"img",file:this.#Be(i)},s=e&&S.has(e.dataset.t)&&!e.querySelector(".be-edit").textContent.trim();e&&(t||s)?this.#p(e,n):this.#d(e??this.#se(),n)},this.#q.click()}#se(){return[...this.#t.children].at(-1)??null}#Ft(){return this.#t.querySelector(".be-row.is-active")}#w=null;#S=null;#F(){const e=this.#e();if(!e.rangeCount||!this.#t.contains(e.anchorNode))return;this.#o=e.getRangeAt(0).cloneRange();const t=(e.anchorNode.nodeType===1?e.anchorNode:e.anchorNode.parentElement)?.closest("a");this.#S=t&&this.#t.contains(t)?t:null,this.#P(),this.#i?.matches(":popover-open")&&(this.#n.open=!1,this.#i.hidePopover());const i=document.createElement("div");i.className="be-linkpop",i.setAttribute("popover","manual"),i.setAttribute("role","dialog"),i.setAttribute("aria-label",d("Link"));const n=document.createElement("effwerk-input");n.setAttribute("placeholder","https://"),n.setAttribute("aria-label",d("Link address")),n.value=ne(this.#S);const s=document.createElement("effwerk-icon-button");if(s.setAttribute("tone","plain"),s.setAttribute("size","38"),s.setAttribute("icon","check"),s.setAttribute("label",d("OK")),s.addEventListener("click",()=>this.#rt()),i.append(n,s),this.#S){const o=document.createElement("effwerk-icon-button");o.setAttribute("tone","plain"),o.setAttribute("size","38"),o.setAttribute("icon","open_in_new"),o.setAttribute("label",d("Open link")),o.addEventListener("click",()=>{const c=n.value.trim()||ne(this.#S);c&&Z.test(c)&&window.open(c,"_blank","noopener,noreferrer")}),i.append(o);const l=document.createElement("effwerk-confirm");l.setAttribute("message",d("Remove this link?")),l.setAttribute("placement","bottom-end");const a=document.createElement("effwerk-icon-button");a.slot="anchor",a.setAttribute("tone","plain"),a.setAttribute("size","38"),a.setAttribute("icon","link_off"),a.setAttribute("label",d("Remove link")),l.append(a),l.addEventListener("effwerk-confirm",()=>this.#Pt()),i.append(l)}i.addEventListener("keydown",o=>{if(o.key==="Enter")o.preventDefault(),this.#rt();else if(o.key==="Escape"){o.preventDefault(),o.stopPropagation();const l=i.querySelector("effwerk-confirm");if(l?.open){l.open=!1;return}this.#P(!0)}}),this.renderRoot.append(i),i.showPopover(),this.#w=i,this.#ot(),document.addEventListener("pointerdown",this.#Se,!0);const r=()=>{this.#w===i&&(this.#ot(),requestAnimationFrame(r))};requestAnimationFrame(r),n.updateComplete?.then(()=>n.focus())}#ot(){const e=this.#w;if(!e||!this.#o)return;const t=[...this.#o.getClientRects()],i=t.length?t.reduce((C,O)=>({top:Math.min(C.top,O.top),bottom:Math.max(C.bottom,O.bottom),left:Math.min(C.left,O.left)}),{top:1/0,bottom:-1/0,left:1/0}):this.#o.startContainer.parentElement.getBoundingClientRect(),n=window.visualViewport,s=n?n.offsetLeft:0,r=n?n.offsetTop:0,o=n?n.width:document.documentElement.clientWidth,l=n?n.height:innerHeight,a=this.renderRoot.querySelector(".be-box").getBoundingClientRect(),c=Math.max(s+10,a.left+8),h=Math.min(s+o-10,a.right-8),u=Math.min(340,h-c);e.style.width!==u+"px"&&(e.style.width=u+"px");const p=e.offsetHeight,b=6,v=r+l-i.bottom,g=i.top-r,w=v-b-10>=p||v>=g&&g-b-10<p,y=w?Math.min(i.bottom+b,r+l-p-10):Math.max(i.top-b-p,r+10);e.style.top=y+"px",e.style.left=Math.max(c,Math.min(i.left,h-u))+"px",e.dataset.side=w?"below":"above"}#Se=e=>{e.composedPath().includes(this.#w)||this.#P()};#P(e){this.#w&&(this.#w.remove(),this.#w=null,document.removeEventListener("pointerdown",this.#Se,!0),e&&this.#o&&(this.#o.startContainer.parentElement?.closest(".be-edit")?.focus({preventScroll:!0}),this.#e().removeAllRanges(),this.#e().addRange(this.#o)))}#rt(){const e=String(this.#w?.querySelector("effwerk-input")?.value??"").trim(),t=this.#o;if(e&&!Z.test(e)){const i=this.#w.querySelector("effwerk-input");i.error=d("Only addresses starting with https://, http:// or mailto: are allowed");return}if(this.#P(!0),!(!t||!e)){if(this.#S)this.#S.removeAttribute("href"),this.#S.dataset.href=e;else if(t.collapsed){const i=document.createElement("a");i.dataset.href=e,i.textContent=e,t.insertNode(i),this.#e().collapse(i.nextSibling??i.parentNode,i.nextSibling?0:i.parentNode.childNodes.length)}else document.execCommand("createLink",!1,e);this.#o=null,this.#s()}}#Pt(){const e=this.#S;this.#P(!0),e?.isConnected&&e.replaceWith(...e.childNodes),this.#s()}#at(){const e=new Map;for(const t of this.#t.children)e.set(t,t.getBoundingClientRect().top);return e}#lt(e){for(const[t,i]of e){const n=i-t.getBoundingClientRect().top;n&&t!==this.#l?.row&&t.style.display!=="none"&&t.animate([{transform:`translateY(${n}px)`},{transform:"none"}],{duration:160,easing:"cubic-bezier(.2,.7,.3,1)"})}}#Ut(e,t){if(e.button!==0||this.readonly||this.isDisabled||this.#l)return;const i=e.currentTarget,n={x:e.clientX,y:e.clientY};let s=!1;const r=()=>{document.removeEventListener("pointermove",o),document.removeEventListener("pointerup",l),document.removeEventListener("pointercancel",l)},o=a=>{if(a.pointerId===e.pointerId){if(!s){if(Math.hypot(a.clientX-n.x,a.clientY-n.y)<5)return;if(this.#l){r();return}s=!0,this.#Bt(t,a,i)}if(!this.#l){r();return}this.#l.y=a.clientY,this.#ct(a.clientY)}},l=a=>{a.pointerId===e.pointerId&&(r(),s&&this.#l&&this.#Re(a.type==="pointercancel"))};i.setPointerCapture(e.pointerId),document.addEventListener("pointermove",o),document.addEventListener("pointerup",l),document.addEventListener("pointercancel",l)}#Bt(e,t,i){const n=e.getBoundingClientRect(),s=document.createElement("div");s.className="be-ghost",s.setAttribute("popover","manual"),s.dataset.t=e.dataset.t;const r=document.createElement("effwerk-icon");r.className="grip",r.setAttribute("name","drag_indicator"),s.append(r);const o=e.querySelector(".be-tablewrap, .be-edit, .be-obj").cloneNode(!0);for(const h of o.querySelectorAll("[contenteditable]"))h.removeAttribute("contenteditable");o.removeAttribute("contenteditable"),o.tagName==="TEXTAREA"&&(o.value=e.querySelector("textarea").value),s.append(o),s.style.width=n.width+"px",s.style.left=n.left+"px",this.renderRoot.append(s),s.showPopover();const l=t.clientY-n.top;this.renderRoot.activeElement?.blur?.(),this.#e().removeAllRanges(),this.toggleAttribute("data-dragging",!0);const a=document.createElement("div");a.className="be-row is-placeholder",a.style.height=Math.min(n.height,48)+"px",e.after(a),e.style.display="none",this.#l={row:e,ph:a,ghost:s,grabOffset:l,handle:i,y:t.clientY,scroller:B(this.#t),raf:0},s.style.top=t.clientY-Math.min(l,24)+"px";const c=()=>{const h=this.#l;if(!h)return;const u=h.scroller,p=u===document.scrollingElement?{top:0,bottom:innerHeight}:u.getBoundingClientRect(),b=48;let v=0;h.y<p.top+b?v=-Math.ceil((p.top+b-h.y)/4):h.y>p.bottom-b&&(v=Math.ceil((h.y-(p.bottom-b))/4)),v&&(u.scrollTop+=v,this.#ct(h.y)),h.raf=requestAnimationFrame(c)};this.#l.raf=requestAnimationFrame(c),this.#m(d("Picked up @{type}, block @{n}",{type:R(e.dataset.t),n:this.#j(e)+1}))}#ct(e){const t=this.#l;t.ghost.style.top=e-Math.min(t.grabOffset,24)+"px";const i=[...this.#t.children].filter(o=>o!==t.row&&o!==t.ph);let n=null;for(const o of i){const l=o.getBoundingClientRect();if(e<l.top+l.height/2){n=o;break}}let s=t.ph.nextElementSibling;if(s===t.row&&(s=s.nextElementSibling),(n??null)===(s??null))return;const r=this.#at();n?n.before(t.ph):this.#t.append(t.ph),this.#lt(r)}#Re(e){const t=this.#l;cancelAnimationFrame(t.raf),e?t.ph.remove():t.ph.replaceWith(t.row),t.row.style.display="";const i=t.row.getBoundingClientRect(),n=t.ghost;n.animate([{top:n.style.top,opacity:.96},{top:i.top+"px",opacity:.4}],{duration:120,easing:"ease-out"}).finished.finally(()=>n.remove()),this.removeAttribute("data-dragging"),t.row.dataset.dragged="1",setTimeout(()=>delete t.row.dataset.dragged,400),this.#ue=performance.now();const s=r=>{r.stopPropagation(),r.preventDefault()};document.addEventListener("click",s,{capture:!0,once:!0}),setTimeout(()=>document.removeEventListener("click",s,!0),400),this.#l=null,t.handle.focus({preventScroll:!0}),this.#Ye(t.row),this.#m(d("Dropped, block @{n}",{n:this.#j(t.row)+1})),this.#s()}#dt=e=>{e.key==="Escape"&&this.#l&&(e.preventDefault(),this.#Re(!0))};#Le="mouse";#ht=e=>{e.composedPath().includes(this)&&(this.#Le=e.pointerType||"mouse")};#ft=e=>{e.composedPath().includes(this)&&(this.#Le="touch")};#ut=()=>{const e=this.#e();e.rangeCount&&this.#t?.contains(e.anchorNode)&&(this.#o=e.getRangeAt(0).cloneRange()),this.#De()};#i=null;#n=null;#Ne(){const e=this.#e();if(!e.rangeCount||e.isCollapsed)return null;const t=n=>(n?.nodeType===1?n:n?.parentElement)?.closest?.('.be-edit[contenteditable="true"]'),i=t(e.anchorNode);return i&&i===t(e.focusNode)&&this.#t?.contains(i)?i:null}#Kt(){if(this.#i)return;const e=document.createElement("div");e.className="be-fmt",e.setAttribute("popover","manual"),e.addEventListener("pointerdown",s=>s.preventDefault(),!0),e.addEventListener("mousedown",s=>s.preventDefault(),!0);const t=document.createElement("effwerk-menu");t.placement="bottom-start";const i=document.createElement("button");i.type="button",i.slot="anchor",i.className="be-fmt-btn",i.setAttribute("aria-label",d("Text format")),i.title=d("Text format");const n=document.createElement("effwerk-icon");n.setAttribute("name","more_horiz"),i.append(n),i.addEventListener("click",()=>{t.items=this.#pt();const s=this.#o?.startContainer,r=(s?.nodeType===1?s:s?.parentElement)?.closest?.(".be-row");r&&t.parentElement===e&&requestAnimationFrame(()=>this.#bt(r))},!0),t.append(i),t.addEventListener("effwerk-select",s=>this.#Wt(s.detail.value)),e.append(t),this.renderRoot.append(e),this.#i=e,this.#n=t}#pt(){const e=this.#o?.startContainer,t=p=>!!(e?.nodeType===1?e:e?.parentElement)?.closest?.(p),i=t("b, strong"),n=t("i, em"),s=!!(e?.nodeType===1?e:e?.parentElement)?.closest?.("a"),r=Ee[this.#R("size")]?.(),o=T[this.#R("color")]?.(),l=T[this.#R("bg")]?.(),a=!!(e?.nodeType===1?e:e?.parentElement)?.closest?.("code"),c=(e?.nodeType===1?e:e?.parentElement)?.closest?.(".be-row"),h=(e?.nodeType===1?e:e?.parentElement)?.closest?.(".be-cell");c&&h&&(c.dataset.cell=`${h.dataset.r},${h.dataset.c}`);const u=c&&(I.has(c.dataset.t)||c.dataset.t==="table")?this.#Y(c):null;return[{value:"bold",label:i?d("Remove bold"):d("Bold"),icon:"format_bold",...i?{on:!0}:{}},{value:"italic",label:n?d("Remove italic"):d("Italic"),icon:"format_italic",...n?{on:!0}:{}},{value:"code",label:a?d("Remove code"):d("Inline code"),icon:"code",...a?{on:!0}:{}},{value:"link",label:s?d("Edit link"):d("Link"),icon:"link",...s?{on:!0}:{}},{value:"size",label:d("Font size…"),icon:"format_size",...r?{count:r}:{}},{value:"color",label:d("Text color…"),icon:"format_color_text",...o?{count:o,countColor:this.#R("color")}:{}},{value:"bg",label:d("Background color…"),icon:"format_ink_highlighter",...l?{count:l,countColor:this.#R("bg")}:{}},...u!==null?[{value:"align",label:c.dataset.t==="table"?d("Align column…"):d("Align…"),icon:"format_align_left",...u?{count:u}:{}}]:[],{value:"clear",label:d("Clear formatting"),icon:"format_clear"}]}#R(e){const t=this.#o?.startContainer;return(t?.nodeType===1?t:t?.parentElement)?.closest?.(`span[data-${e}]`)?.dataset[e]??""}#De(e){if(this.#l||this.readonly||this.isDisabled||!e&&this.#n?.open&&this.#n.parentElement===this.#i&&this.#i.matches(":popover-open"))return;if(this.#w){this.#i?.matches(":popover-open")&&this.#i.hidePopover();return}if(!this.#Ne()){if(this.#i&&!this.#n.open&&this.#i.matches(":popover-open")&&this.#i.hidePopover(),this.#n&&!this.#n.open)for(const y of this.renderRoot.querySelectorAll(".be-fmt-slot"))y.hidden=!0;return}this.#Kt();const i=this.renderRoot.querySelector(".be-bar .be-fmt-slot");if(this.#Le!=="mouse"&&!e&&i){this.#i.matches(":popover-open")&&this.#i.hidePopover(),this.#n.parentElement!==i&&i.append(this.#n),this.#n.placement="bottom-end",i.hidden=!1;return}i&&!this.#n.open&&(i.hidden=!0),this.#n.parentElement!==this.#i&&this.#i.append(this.#n);const n=this.#e().getRangeAt(0),s=[...n.getClientRects()],r=s.at(-1)??n.getBoundingClientRect(),o=s[0]??r,l=matchMedia("(pointer: coarse)").matches,a=document.documentElement.clientWidth;let c,h;this.#i.matches(":popover-open")||this.#i.showPopover();const u=this.#i.querySelector(".be-fmt-btn").getBoundingClientRect(),p=u.width||(l?52:44),b=u.height||(l?30:24);e?(c=e.x+4,h=e.y-b/2):(c=Math.max(o.left,r.right-p/2),h=o.top-b-6,h<8&&(h=r.bottom+6));const v=B(this.#t),g=v===document.scrollingElement?{top:0,bottom:innerHeight}:v.getBoundingClientRect();this.#i.style.visibility=!e&&(r.bottom<g.top||o.top>g.bottom)?"hidden":"";const w=this.renderRoot.querySelector(".be-box").getBoundingClientRect();if(this.#i.style.left=Math.max(Math.max(8,w.left+8),Math.min(c,Math.min(a,w.right)-p-8))+"px",this.#i.style.top=Math.max(8,Math.min(h,innerHeight-b-8))+"px",this.#n.placement="bottom-start",!e&&!this.#U){const y=()=>{if(!this.#i?.matches(":popover-open")||this.#n.parentElement!==this.#i){this.#U=0;return}!this.#n.open&&!this.#qe&&this.#De(),this.#U=requestAnimationFrame(y)};this.#U=requestAnimationFrame(y)}this.#qe=!!e}#U=0;#qe=!1;#mt(e){this.#o=this.#e().getRangeAt(0).cloneRange(),this.#De({x:e.clientX,y:e.clientY}),this.#n.items=this.#pt(),this.#n.open=!0;const t=this.#o.startContainer,i=(t?.nodeType===1?t:t?.parentElement)?.closest?.(".be-row");i&&this.#n.parentElement===this.#i&&requestAnimationFrame(()=>this.#bt(i))}#bt(e){const t=this.#i,i=this.#n;this.#Je(t,i,e,()=>t.matches(":popover-open")&&i.parentElement===t&&(i.open||this.#qe))}#jt(){if(!this.#o)return null;const e=(this.#o.startContainer.nodeType===1?this.#o.startContainer:this.#o.startContainer.parentElement).closest(".be-edit");return e?.focus({preventScroll:!0}),this.#e().removeAllRanges(),this.#e().addRange(this.#o),e}#Wt(e){if(e==="size"){requestAnimationFrame(()=>{this.#n.items=[{value:"size:sm",label:d("Small")},{value:"size:",label:d("Normal")},{value:"size:lg",label:d("Large")},{value:"size:xl",label:d("Extra large")}],this.#n.selected="size:"+this.#R("size"),this.#n.open=!0});return}if(e==="color"){requestAnimationFrame(()=>{this.#n.items=[{value:"color:",label:d("Default")},...Y.map(i=>({value:"color:"+i,label:T[i](),color:i}))],this.#n.selected="color:"+this.#R("color"),this.#n.open=!0});return}if(e==="bg"){requestAnimationFrame(()=>{this.#n.items=[{value:"bg:",label:d("No background")},...Y.map(i=>({value:"bg:"+i,label:T[i](),color:i}))],this.#n.selected="bg:"+this.#R("bg"),this.#n.open=!0});return}if(e==="align"){const i=this.#o?.startContainer,n=(i?.nodeType===1?i:i?.parentElement)?.closest?.(".be-row");if(!n)return;requestAnimationFrame(()=>{this.#n.items=this.#it(n).map(s=>({...s,value:"fal:"+s.value.slice(3)})),this.#n.open=!0});return}this.#n.selected=void 0;const t=this.#jt();if(t){if(e==="bold"||e==="italic")document.execCommand(e),this.#s();else if(e==="link")this.#i.matches(":popover-open")&&this.#i.hidePopover(),this.#F();else if(e.startsWith("size:"))this.#Te("size",e.slice(5),t);else if(e.startsWith("color:"))this.#Te("color",e.slice(6),t);else if(e.startsWith("bg:"))this.#Te("bg",e.slice(3),t);else if(e==="clear")this.#Yt(t);else if(e==="code")this.#Xt(t);else if(e.startsWith("fal:")){const i=t.closest(".be-row");this.#st(i,e.slice(4))}}}#Xt(e){const t=this.#e().getRangeAt(0),i=t.commonAncestorContainer,n=(i.nodeType===1?i:i.parentElement)?.closest("code");if(n&&e.contains(n)){const s=n.firstChild,r=n.lastChild;if(!s){n.remove(),this.#s();return}n.replaceWith(...n.childNodes);const o=document.createRange();o.setStartBefore(s),o.setEndAfter(r),this.#e().removeAllRanges(),this.#e().addRange(o),this.#o=o.cloneRange()}else{const s=t.extractContents();for(const l of s.querySelectorAll("code"))l.replaceWith(...l.childNodes);const r=document.createElement("code");r.append(s),t.insertNode(r);const o=document.createRange();o.selectNodeContents(r),this.#e().removeAllRanges(),this.#e().addRange(o),this.#o=o.cloneRange()}this.#s()}#Te(e,t,i){const n=this.#e().getRangeAt(0),s=n.extractContents();for(const u of s.querySelectorAll(`span[data-${e}]`))u.replaceWith(...u.childNodes);let r=s;if(t){const u=document.createElement("span");u.dataset[e]=t,u.append(s),r=u}const o=r.firstChild,l=r.lastChild,a=r===s?null:r;n.insertNode(r);const c=(a??o)?.parentElement?.closest?.(`span[data-${e}]`);if(c&&c!==a&&i.contains(c)){const u=document.createRange();u.setStartBefore(a??o),u.setEndAfter(a??l);const p=u.extractContents(),b=document.createRange();b.selectNodeContents(c),b.setStart(u.startContainer,u.startOffset);const v=b.extractContents();if(c.after(p),v.textContent){const g=c.cloneNode(!1);g.append(v),p.lastChild?c.parentNode.insertBefore(g,(a??l).nextSibling):c.after(g)}c.textContent||c.remove()}const h=document.createRange();a?h.selectNodeContents(a):(h.setStartBefore(o),h.setEndAfter(l)),this.#e().removeAllRanges(),this.#e().addRange(h),this.#o=h.cloneRange(),this.#s()}#Yt(e){const t=this.#e().getRangeAt(0),i=[...e.querySelectorAll("li")].filter(r=>t.intersectsNode(r)),n=[];if(i.length>1)for(const r of i.reverse()){const o=document.createRange();o.selectNodeContents(r),r.contains(t.startContainer)&&o.setStart(t.startContainer,t.startOffset),r.contains(t.endContainer)&&o.setEnd(t.endContainer,t.endOffset);const l=this.#gt(o,r);l&&n.unshift(l)}else{const r=this.#gt(t,i[0]??e);r&&n.push(r)}if(!n.length)return;for(const r of[...e.querySelectorAll("b, strong, i, em, code, a, span")])!r.textContent&&!r.querySelector("br")&&r.remove();const s=document.createRange();s.setStartBefore(n[0][0]),s.setEndAfter(n.at(-1)[1]),this.#e().removeAllRanges(),this.#e().addRange(s),this.#o=s.cloneRange(),this.#s(),this.#m(d("Formatting cleared"))}#gt(e,t){const i=e.extractContents(),n=document.createDocumentFragment(),s=a=>{for(const c of[...a.childNodes])c.nodeType===3?n.append(c.data):c.nodeName==="BR"?n.append(document.createElement("br")):c.nodeType===1&&c.classList.contains("rt-token")?n.append(c):c.nodeType===1&&s(c)};s(i);let r=e.startContainer.nodeType===1?e.startContainer:e.startContainer.parentElement;for(;r&&r!==t&&t.contains(r);){const a=document.createRange();a.setStart(e.startContainer,e.startOffset),a.setEnd(r,r.childNodes.length);const c=a.extractContents();if(c.textContent||c.querySelector?.("br")){const u=r.cloneNode(!1);u.append(c),r.after(u)}e.setStartAfter(r),e.collapse(!0);const h=r.parentElement;!r.textContent&&!r.querySelector("br")&&r.remove(),r=h}const o=n.firstChild,l=n.lastChild;return o?(e.insertNode(n),[o,l]):null}render(){const e=this.#E(),t=this.#be().map(l=>({value:l.t,label:l.label(),icon:l.icon})),i=this.label?x`<div class="label" id="label">
          ${this.required&&!this.readonly?x`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?x`<span class="hint">${this.hint}</span>`:""}
        </div>`:"",n=this.shownError?x`<p class="error" id="error" role="alert">${ve} ${this.shownError}</p>`:"",s=this.help?x`<p class="help-text" id="help-text">${this.help}</p>`:"",r=s||n?x`<div class="below">${s}${n}</div>`:"",o=[this.help?"help-text":"",this.shownError?"error":""].filter(Boolean).join(" ");return x`
      ${i}
      <div
        class="be-box ${this.shownError?"is-error":""}"
        role="group"
        aria-labelledby=${this.label?"label":q}
        aria-describedby=${o||q}
        aria-invalid=${this.shownError?"true":"false"}
        @keydown=${this.#Ht}
      >
        ${e?x`
              <!-- 大屏和平时同一条工具条，只把最右边的「大屏编辑」换成「退出大屏」 -->
              <div class="be-bar" role="toolbar" aria-label=${d("Formatting")} @pointerdown=${l=>{l.target.closest("effwerk-menu")||l.preventDefault()}}>
                <effwerk-icon-button tone="plain" size="34" icon="visibility" label=${d("Preview as published")} @click=${()=>this.#Jt()}></effwerk-icon-button>
                ${this.#Zt()}
                <effwerk-icon-button tone="plain" size="34" icon="undo" label=${d("Undo")} ?disabled=${!this.#de} @click=${()=>this.#te(!1)}></effwerk-icon-button>
                <effwerk-icon-button tone="plain" size="34" icon="redo" label=${d("Redo")} ?disabled=${!this.#fe} @click=${()=>this.#te(!0)}></effwerk-icon-button>
                <span class="kind" aria-hidden="true">${this.#ae}</span>
                <effwerk-icon-button class=${this.#y?"copied":""} tone="plain" size="34" icon=${this.#y?"check":"content_copy"}
                  label=${this.#y?d("Full text copied"):d("Copy full text")} @click=${()=>this.#Gt()}></effwerk-icon-button>
                <!-- 手指选中文字时，格式按钮放在这里（工具条右边、大屏按钮前面） -->
                <span class="be-fmt-slot" hidden @pointerdown=${l=>l.preventDefault()} @mousedown=${l=>l.preventDefault()}></span>
                ${this.#L?x`<effwerk-icon-button class="full" tone="plain" size="34" icon="zoom_in_map" label=${d("Exit full screen")} @click=${()=>this.#_e(!1)}></effwerk-icon-button>`:x`<effwerk-icon-button class="full" tone="plain" size="34" icon="zoom_out_map" label=${d("Full screen")} @click=${()=>this.#_e(!0)}></effwerk-icon-button>`}
              </div>
            `:q}
        <effwerk-scroll class="be-scroll" axis="y" bars="y">
          <div class="be-page">
            <div class="be-list"></div>
            ${e?x`<div class="be-add">
                  <effwerk-menu placement="bottom-start" .items=${t} @effwerk-select=${l=>this.#Vt(l.detail.value)}>
                    <effwerk-icon-button slot="anchor" tone="plain" size="30" icon="add_2" label=${d("Add block")}></effwerk-icon-button>
                  </effwerk-menu>
                  <div class="tail" @click=${()=>this.#Qt()}></div>
                </div>`:q}
          </div>
        </effwerk-scroll>
        <div class="be-live" aria-live="polite"></div>
      </div>
      ${r}
    `}#Ht=e=>{if(e.key==="Escape"&&this.#L&&!this.#l&&!this.#r){e.preventDefault(),e.stopPropagation(),this.#_e(!1);return}if((e.ctrlKey||e.metaKey)&&!e.altKey&&!e.isComposing&&this.#E()){const t=e.key.toLowerCase();(t==="z"||t==="y")&&(e.preventDefault(),this.#te(t==="y"||e.shiftKey))}};#Vt(e){const t=this.#se();e==="img"?this.#Ae(t,!1):e==="file"?this.#Ce(t,!1):e==="table"?this.#$(this.#d(t,G(),{focus:!1}),0,0):this.#d(t,e==="code"?{t:"code",s:""}:k.has(e)?{t:e,items:[[]]}:{t:e,c:[]})}#Me=!1;get#y(){return this.#Me}set#y(e){const t=this.#Me;this.#Me=e,L(this,"#copied",t,e)}#oe=0;async#Gt(){const e=this.#N,t=c=>{try{return c?new URL(c,document.baseURI).href:""}catch{return""}},i=document.implementation.createHTMLDocument(""),n=i.createElement("div"),s=new Map;n.append(i.importNode(N(e,{imageUrl:c=>(s.set(c.file,t(A(c.file)?"":this.imageUrl?.(c))),""),fileUrl:c=>t(A(c.file)?"":this.fileUrl?.(c)),fileSize:J,untitled:d("Untitled file"),prefix:this.#M()}),!0));for(const c of n.querySelectorAll("img")){const h=s.get(c.dataset.file);if(h){c.setAttribute("src",h);continue}const u=i.createElement("p");u.textContent="["+d("Image")+"]",c.replaceWith(u)}for(const c of n.querySelectorAll("[data-todo]"))c.style.listStyle="none",c.style.paddingLeft="0";for(const c of n.querySelectorAll("[data-todo] > li"))c.prepend(c.hasAttribute("data-done")?"☑ ":"☐ ");for(const c of n.querySelectorAll(".rt-file")){const h=c.querySelector(".size");h?.textContent&&h.before(" · ");const u=i.createElement("p");c.replaceWith(u),u.append(c)}for(const c of n.querySelectorAll("[data-align]"))c.style.textAlign=c.dataset.align;for(const c of n.querySelectorAll("[data-valign]"))c.style.verticalAlign=c.dataset.valign;for(const c of n.querySelectorAll("*"))for(const h of c.getAttributeNames())(h==="class"||h==="part"||h==="contenteditable"||h.startsWith("data-"))&&c.removeAttribute(h);const r=n.innerHTML,o=we(e,{image:"["+d("Image")+"]",file:"["+d("File")+"]",prefix:this.#M()});let l=!1,a=null;try{navigator.clipboard?.write&&globalThis.ClipboardItem&&(await navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([r],{type:"text/html"}),"text/plain":new Blob([o],{type:"text/plain"})})]),l=!0)}catch(c){a=c}if(!l){const c=h=>{h.clipboardData.setData("text/html",r),h.clipboardData.setData("text/plain",o),h.preventDefault(),l=!0};document.addEventListener("copy",c,!0);try{l=document.execCommand("copy")&&l}catch(h){a=h,l=!1}document.removeEventListener("copy",c,!0)}if(this.isConnected){if(!l){a??=new Error("execCommand copy failed"),this.dispatchEvent(new CustomEvent("effwerk-copy-failed",{detail:{text:o,error:a},bubbles:!0,composed:!0}));return}this.#m(d("Full text copied")),this.#y=!0,clearTimeout(this.#oe),this.#oe=setTimeout(()=>{this.#y=!1},1e4),this.dispatchEvent(new CustomEvent("effwerk-copy",{detail:{text:o},bubbles:!0,composed:!0}))}}#_e(e){const t=this.renderRoot.querySelector(".be-box"),i=this.#e(),n=i.rangeCount&&t.contains(i.anchorNode)?i.getRangeAt(0).cloneRange():null,s=this.#Ft();this.#i?.matches(":popover-open")&&(this.#n.open=!1,this.#i.hidePopover()),this.#c?.matches(":popover-open")&&this.#c.hidePopover(),e?(t.setAttribute("popover","manual"),t.showPopover()):(t.hidePopover(),t.removeAttribute("popover")),this.#L=e,this.updateComplete.then(()=>{const r=s?.querySelector(".be-edit, .be-obj")??this.#t.querySelector(".be-edit");n&&r&&r.contains(n.startContainer)?(r.focus({preventScroll:!0}),i.removeAllRanges(),i.addRange(n)):r&&r.focus({preventScroll:!0}),(s??r)?.scrollIntoView?.({block:"nearest"})})}#V=null;#Jt(){this.#V?.remove();const e=Ae(this,"effwerk-page"),t=document.createElement("effwerk-page");t.setAttribute("level",String((Number(e?.getAttribute("level"))||0)+1)),t.setAttribute("width","760"),t.setAttribute("icon","article"),t.setAttribute("heading",d("Preview as published"));const i=document.createElement("effwerk-rich-view");i.preview=!0,i.imageUrl=n=>A(n.file)?this.#Ue(n.file):this.imageUrl?.(n)??"",i.fileUrl=n=>A(n.file)?"":this.fileUrl?.(n)??"",i.tokens=this.tokens,i.todo=this.todo,i.value=this.#ke(),i.addEventListener("effwerk-change",n=>{n.stopPropagation(),t.setAttribute("width",n.detail.value?String(Number(n.detail.value)+32):"760")}),t.append(i),t.addEventListener("effwerk-close",n=>{n.stopPropagation(),t.remove(),this.#V===t&&(this.#V=null)}),(this.#L?this.renderRoot.querySelector(".be-box"):document.body).append(t),t.open=!0,this.#V=t}#Zt(){return(this.actions??[]).map(e=>x`<effwerk-icon-button tone="plain" size="34" icon=${e.icon} label=${e.label} ?disabled=${!!e.disabled}
      @click=${()=>this.dispatchEvent(new CustomEvent("effwerk-action",{detail:{value:e.value},bubbles:!0,composed:!0}))}></effwerk-icon-button>`)}#Qt(){const e=this.#se(),t=e?.querySelector(".be-edit");e?.dataset.t==="p"&&t&&!t.textContent.trim()?E(t,!0):this.#d(e,{t:"p",c:[]})}}customElements.get("effwerk-rich-editor")||customElements.define("effwerk-rich-editor",Le);export{Le as EffwerkRichEditor};
