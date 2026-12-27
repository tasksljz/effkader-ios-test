/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import*as r from"../../../service/api.js";import*as t from"../../../service/session.js";let s=null;t.onReset(()=>{s=null});function o(){return t.can("demo.create")?(s??=r.post("/demo/items/samples",{first:!0},{idempotencyKey:r.submission().key}).then(e=>e.inserted>0).catch(e=>(r.reportError(e),!1)),s):Promise.resolve(!1)}export{o as seedFirst};
