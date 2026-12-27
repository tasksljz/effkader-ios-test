/*! © 2026 effwerk · build 6aea9e2f3e9b2d8f */
import*as o from"../../service/api.js";const p=e=>o.get("/dashboard",void 0,e),d=(e,t)=>o.put("/dashboard",e,{idempotencyKey:t}),a=({route:e,timeout:t},r)=>o.get(e.replace(/^\/api\/v1(?=\/)/,""),void 0,{...r,...t?{routeTimeout:t}:{}}),n=a;export{n as chart,p as get,d as save,a as tile};
