/*! © 2026 effwerk · build d85259df2e530940 */
var t=Object.defineProperty;var s=(e,i)=>t(e,"name",{value:i,configurable:!0});import*as r from"./Queries.mjs";function f(e,i,m){return i==="demo_item"?r.isVisible(e,Number(m)):i==="demo_item_file"?r.isBodyFileVisible(e,Number(m)):i==="demo_item_attachment"?r.isAttachmentVisible(e,Number(m)):!1}s(f,"fileAccess");export{f as fileAccess};
