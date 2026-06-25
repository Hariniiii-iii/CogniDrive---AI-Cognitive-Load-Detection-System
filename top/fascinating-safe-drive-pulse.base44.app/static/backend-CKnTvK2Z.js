import {n as e, t} from "./runtime-QtgwY_nV.js";
function n(t=typeof window < `u` ? window.location.host : ``) {
    let n = e(`PLATFORM_BASE_DOMAIN`);
    if (!n)
        return !1;
    let r = t.split(`:`)[0].toLowerCase()
      , i = n.toLowerCase();
    return r === i || r.endsWith(`.${i}`)
}
var r = {
    SUPERAGENT: `/superagent`,
    CREATE_SUPERAGENT: `/create-superagent`,
    CLONE_SUPERAGENT: `/clone-superagent`,
    CLONE_SUPERAGENT_TEMPLATE: `/clone-superagent-template`,
    COLONY: `/colony`
};
function i() {
    let e = o();
    return new URL(e).host
}
function a() {
    return e(`APPS_BASE_DOMAIN`) || `base44.app`
}
function o() {
    return e(`PLATFORM_URL`) || `app.base44.com`
}
function s() {
    return o().replace(`://backoffice.`, `://app.`)
}
function c(e) {
    return !!(e === i() || n(e))
}
function l(e, t, n) {
    return `${e}/${n === `user_agent` ? r.SUPERAGENT.slice(1) : `apps`}/${t}`
}
function u(e, n) {
    return l(t(), e, n)
}
function d(e, t) {
    return t === `user_agent` ? `${r.SUPERAGENT}/${e}` : `/apps/${e}/editor/preview`
}
function f(e) {
    return g(e.slug)
}
function p(e, t) {
    return g(`checkpoint--${e.id}--${t.id}`)
}
function m(e) {
    return g(`preview--${e.slug}`)
}
function h(e) {
    return g(`share--${e.slug}`)
}
function g(e) {
    let t = a();
    return `${_(t)}://${e}.${t}`
}
function _(e) {
    return e.includes(`localhost`) || e.includes(`127.0.0.1`) ? `http` : `https`
}
var v = () => e(`BACKEND_URL`) || o()
  , y = () => n() ? window.location.origin : e(`WS_BACKEND_URL`);
function b() {
    return `/api`
}
function x() {
    return b()
}
export {u as a, m as c, a as d, o as f, r as h, y as i, f as l, c as m, x as n, p as o, s as p, v as r, d as s, b as t, h as u};
