/*! © 2026 effwerk · build 02df18704e5b2641 */
var c=Object.defineProperty;var t=(e,a)=>c(e,"name",{value:a,configurable:!0});import{CATEGORY_LABEL as d,STATUS_LABEL as g,pickText as p}from"./Domain.mjs";const i=t(e=>String(e??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),"esc"),b=`
  @page { size: A4; margin: 12mm 10mm }
  body { margin: 0; font: 14px/1.5 "PingFang SC", "Helvetica Neue", Arial, "Microsoft YaHei UI", sans-serif; color: #444 }
  .tip { margin: 0 0 12px; padding: 8px 10px; background: #f4f4f4; border: 1px solid #ddd; border-radius: 3px; font-size: 12px; color: #666 }
  h1 { margin: 0 0 4px; font-size: 20px }
  .code { color: #666; font-size: 13px }
  table { width: 100%; border-collapse: collapse; margin-top: 12px }
  th, td { border: 1px solid #ccc; padding: 6px 8px; text-align: left; vertical-align: top }
  th { width: 96px; background: #f4f4f4; font-weight: normal; color: #555 }
  tr { break-inside: avoid }
  thead { display: table-header-group }
  img { max-width: 60mm; max-height: 60mm; margin-top: 12px }
  @media print { .tip { display: none } }
`,s=t((e,a,{printable:l=!1,lang:r="en"}={})=>`<!doctype html>
<html lang="${i(r)}"><head><meta charset="utf-8"><title>${i(e)}</title><style>${b}</style></head>
<body${l?" data-printable":""}>${a}</body></html>
`,"page");function u(e,a){const l=t((o,n)=>o[n]?e.T(o[n]):n,"label"),r=[[e.T("Name"),a.name],...p(a.publicName,e.locale,e.defaultLocale,e.locales)?[[e.T("Public name"),p(a.publicName,e.locale,e.defaultLocale,e.locales)]]:[],[e.T("Category"),l(d,a.category)],[e.T("Quantity"),a.qty],...Object.hasOwn(a,"price")?[[e.T("Unit price"),a.price??""],[e.T("Amount"),a.amount??""]]:[],[e.T("Status"),l(g,a.status)],[e.T("Valid until"),e.formatDay(a.validUntil)],[e.T("Note"),a.note??""]],m=a.imageFileId?`<img src="/api/v1/files/${i(a.imageFileId)}" alt="${i(a.name)}">`:"";return s(`${a.code} ${a.name}`,`
  <p class="tip">${i(e.T("Print on A4 at 100% scale; close this tab to go back."))}</p>
  <h1>${i(a.name)}</h1>
  <div class="code">${i(a.code)}</div>
  <table><tbody>${r.map(([o,n])=>`<tr><th>${i(o)}</th><td>${i(n)}</td></tr>`).join("")}</tbody></table>
  ${m}
`,{printable:!0,lang:e.locale})}t(u,"renderItem");function $(e,a){const l=e.T("Cannot print");return s(l,`
  <h1>${i(l)}</h1>
  <p>${i(a)}</p>
  <p class="code">${i(e.T("Close this tab to go back."))}</p>
`,{lang:e.locale})}t($,"renderRefused");export{u as renderItem,$ as renderRefused};
