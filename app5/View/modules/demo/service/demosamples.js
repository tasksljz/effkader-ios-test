/*! © 2026 effwerk · build 2b292e477a21e458 */
import*as r from"../../../service/api.js";import*as t from"../../../service/session.js";let s=null;t.onReset(()=>{s=null});function o(){return t.can("demo.create")?(s??=r.post("/demo/items/samples",{first:!0},{idempotencyKey:r.submission().key}).then(e=>e.inserted>0).catch(e=>(r.reportError(e),!1)),s):Promise.resolve(!1)}export{o as seedFirst};
