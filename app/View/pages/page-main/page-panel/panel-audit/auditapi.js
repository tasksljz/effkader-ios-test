/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import*as s from"../../../../service/api.js";const c=(t,o)=>s.get("/audit",t,o),e=(t,o,a)=>s.get("/audit/counts",{...o,group:t},a);export{e as counts,c as search};
