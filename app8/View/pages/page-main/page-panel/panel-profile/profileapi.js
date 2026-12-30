/*! © 2026 effwerk · build 81c8706c99dc8604 */
import*as t from"../../../../service/api.js";function p(r,a){return t.patch("/profile",r,{idempotencyKey:a})}function e(r){return t.upload("/files",r,{query:{purpose:"profile.avatar"}})}function o(r){return t.patch("/profile/avatar",r)}export{o as setAvatar,p as update,e as uploadAvatar};
