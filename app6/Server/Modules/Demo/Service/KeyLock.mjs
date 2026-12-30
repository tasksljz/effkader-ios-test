/*! © 2026 effwerk · build 5d8dc6cbb14cc8ce */
var c=Object.defineProperty;var s=(e,n)=>c(e,"name",{value:n,configurable:!0});const t=new Map;function h(e,n){const r=(t.get(e)??Promise.resolve()).then(n,n),o=r.then(()=>{},()=>{});return t.set(e,o),o.then(()=>{t.get(e)===o&&t.delete(e)}),r}s(h,"withKeyLock");const g=s(()=>t.size,"pending");export{g as pending,h as withKeyLock};
