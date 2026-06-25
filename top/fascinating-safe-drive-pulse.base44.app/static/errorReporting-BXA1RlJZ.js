const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["static/main-CPQ0i6Kx.js", "static/preload-helper-zJ_50EbN.js", "static/bufferedData-DjbM0YUP.js", "static/esm-BU5n4Prx.js", "static/replayStats-C6TwcZID.js", "static/main-Lq6Fz5kO.js"]))) => i.map(i => d[i]);
import {n as e, r as t} from "./runtime-QtgwY_nV.js";
import {r as n} from "./backend-CKnTvK2Z.js";
import {t as r} from "./preload-helper-zJ_50EbN.js";
var i = {};
function a(e, t) {
    i[e] = t
}
function o(e) {
    delete i[e]
}
function s() {
    return {
        ...i
    }
}
var c = e => {
    let t = e.public_settings === `public_without_login` ? e.preview_screenshot_url : null;
    return e.screenshot_url ?? t ?? ``
}
  , l = e => e?.app_type === `user_agent`
  , u = e => e?.app_type === `user_game`
  , d = (e, t) => !e || !t ? !1 : e.toLowerCase() === t.toLowerCase()
  , f = [`@base44.com`, `@wix.com`]
  , p = e => e ? f.some(t => e.endsWith(t)) : !1
  , m = e => e.filter(e => !p(e.email))
  , h = {
    applicationId: e(`DATADOG_APPLICATION_ID`) || ``,
    clientToken: e(`DATADOG_CLIENT_TOKEN`) || ``,
    site: e(`DATADOG_SITE`) || `datadoghq.com`,
    service: e(`DATADOG_SERVICE`) || `base44-frontend`,
    version: e(`GIT_SHA`) || `unknown`
};
function g() {
    return !!(h.applicationId && h.clientToken)
}
function _() {
    return t()
}
function v(e) {
    let t;
    try {
        t = new URL(e).pathname
    } catch {
        t = e.split(`?`)[0].split(`#`)[0]
    }
    let n = t;
    return n = n.replace(/\/apps\/[^/]+/, `/apps/:appId`),
    n = n.replace(/(\/editor\/preview)\/.*$/, `$1`),
    n = n.replace(/\/entity-[^/?]+/, `/entity`),
    n = n.replace(/\/trash-entity-[^/?]+/, `/trash-entity`),
    n = n.replace(/^\/workspace\/[^/]+/, `/workspace/:workspaceId`),
    n = n.replace(/\/remix-app\/[^/]+/, `/remix-app/:appId`),
    n = n.replace(/\/app-templates\/manage-listing\/[^/]+/, `/app-templates/manage-listing/:appId`),
    n.length > 1 && n.endsWith(`/`) && (n = n.slice(0, -1)),
    n
}
var y = []
  , b = 50;
function x() {
    let e = D();
    if (!e)
        return;
    let t = O();
    for (; y.length > 0; ) {
        let n = y.shift();
        try {
            n.type === `error` ? (e.addError(n.error, n.context),
            n.logLevel && t && t.logger[n.logLevel](n.error.message, n.context, n.error)) : (e.addAction(n.name, n.context),
            n.logLevel && t && t.logger[n.logLevel](n.name, n.context))
        } catch {}
    }
}
function S(e) {
    y.length < b && y.push(e);
    let t = k();
    t && t.then(x).catch( () => {}
    )
}
var C = !1
  , w = null
  , T = null
  , E = null;
function D() {
    return T
}
function O() {
    return E
}
function k() {
    return w
}
function A(t={}) {
    if (C)
        return Promise.resolve();
    if (w)
        return w;
    if (!g())
        return Promise.resolve();
    let n = _();
    return n === `development` && e(`DATADOG_ENABLE_DEV`) !== `true` ? Promise.resolve() : (w = j(n, t),
    w)
}
async function j(e, t) {
    try {
        let {datadogRum: i} = await r(async () => {
            let {datadogRum: e} = await import(`./main-CPQ0i6Kx.js`);
            return {
                datadogRum: e
            }
        }
        , __vite__mapDeps([0, 1, 2, 3, 4]));
        T = i;
        try {
            let {datadogLogs: t} = await r(async () => {
                let {datadogLogs: e} = await import(`./main-Lq6Fz5kO.js`);
                return {
                    datadogLogs: e
                }
            }
            , __vite__mapDeps([5, 2]));
            t.init({
                clientToken: h.clientToken,
                site: h.site,
                service: h.service,
                env: e,
                version: h.version,
                forwardErrorsToLogs: !1,
                sessionSampleRate: 100
            }),
            E = t
        } catch {
            E = null
        }
        i.init({
            applicationId: h.applicationId,
            clientToken: h.clientToken,
            site: h.site,
            service: h.service,
            env: e,
            version: h.version,
            sessionSampleRate: 100,
            sessionReplaySampleRate: 10,
            defaultPrivacyLevel: `mask-user-input`,
            trackUserInteractions: !0,
            trackResources: !0,
            trackLongTasks: !0,
            allowedTracingUrls: [{
                match: e => e.startsWith(n()),
                propagatorTypes: [`datadog`]
            }],
            traceSampleRate: 100,
            enableExperimentalFeatures: [`feature_operation_vital`],
            beforeSend: e => (e.type === `view` && (e.view.name = v(e.view.url)),
            !(e.type === `error` && e.error.message?.includes(`Script error.`)))
        }),
        C = !0,
        t.appContext && i.setGlobalContextProperty(`app_context`, t.appContext),
        M(t.user ?? null),
        x()
    } catch {
        T = null,
        E = null,
        w = null
    }
}
function M(e) {
    if (!C || !T)
        return;
    let t = !!e && p(e.email);
    if (e) {
        let n = {
            id: e.id,
            marketing_client_id: e.marketing_client_id,
            email: t ? e.email : void 0
        };
        T.setUser(n),
        E?.setUser(n)
    } else
        T.clearUser(),
        E?.clearUser();
    T.startSessionReplayRecording()
}
function N() {
    return C
}
var P = function(e) {
    return e.CREATE_APP_STARTED = `create_app_started`,
    e.CREATE_APP_SUCCESS = `create_app_success`,
    e.APP_DELETED = `app_deleted`,
    e.APP_PUBLISHED = `app_published`,
    e.APP_DUPLICATED = `app_duplicated`,
    e.EDITOR_PROMPT_SENT = `editor_prompt_sent`,
    e.EDITOR_CODE_EDITED = `editor_code_edited`,
    e.EDITOR_PREVIEW_REFRESHED = `editor_preview_refreshed`,
    e.EDITOR_SIDEBAR_SEARCH = `editor_sidebar_search`,
    e.APP_ERROR_RESOLVE_WITH_AI_CLICKED = `app_error_resolve_with_ai_clicked`,
    e.USER_SIGNED_UP = `user_signed_up`,
    e.USER_LOGGED_IN = `user_logged_in`,
    e.USER_LOGGED_OUT = `user_logged_out`,
    e.PLAN_UPGRADE_STARTED = `plan_upgrade_started`,
    e.PLAN_UPGRADE_COMPLETED = `plan_upgrade_completed`,
    e.WORKSPACE_CREATED = `workspace_created`,
    e.WORKSPACE_MEMBER_INVITED = `workspace_member_invited`,
    e.BUILDER_COMMAND_PALETTE_OPENED = `builder_command_palette_opened`,
    e.BUILDER_COMMAND_PALETTE_EXECUTED = `builder_command_palette_executed`,
    e.HOME_COMMAND_PALETTE_OPENED = `home_command_palette_opened`,
    e.HOME_COMMAND_PALETTE_EXECUTED = `home_command_palette_executed`,
    e.IDEA_CARD_CLICKED = `idea_card_clicked`,
    e.AGENT_CREATED_FROM_IDEA = `agent_created_from_idea`,
    e
}({})
  , F = function(e) {
    return e.CREATE_APP = `create_app`,
    e.CREATE_AGENT = `create_agent`,
    e
}({})
  , I = function(e) {
    return e.API = `api`,
    e.BUSINESS = `business`,
    e.ASYNC = `async`,
    e.EVENT_HANDLER = `event_handler`,
    e.REACT = `react`,
    e.CUSTOM = `custom`,
    e
}({});
function L(e, t={}) {
    try {
        let {source: n=I.CUSTOM, context: r={}, component: i, logLevel: a} = t
          , o = z(e)
          , s = {
            error_source: n,
            component: i || `unknown`,
            ...r
        };
        if (!N()) {
            S({
                type: `error`,
                error: o,
                context: s,
                logLevel: a
            });
            return
        }
        if (D()?.addError(o, s),
        a)
            try {
                O()?.logger[a](o.message, s, o)
            } catch {}
    } catch {}
}
function R(e, t) {
    let n = e
      , r = {
        ...t
    };
    n?.config && (r.url = r.url || n.config.url,
    r.method = r.method || n.config.method,
    r.request_id = n.response?.data?.request_id),
    n?.response && (r.statusCode = r.statusCode || n.response.status,
    r.responseData = n.response.data?.message || n.response.data?.error),
    L(e, {
        source: I.API,
        component: `axiosClient`,
        context: r
    })
}
function z(e) {
    if (e instanceof Error)
        return e;
    if (typeof e == `string`)
        return Error(e);
    if (typeof e == `object` && e) {
        let t = e
          , n = t.message || t.error || JSON.stringify(e)
          , r = Error(n);
        return t.stack && (r.stack = t.stack),
        r
    }
    return Error(String(e))
}
function B(e, t, n) {
    if (!N()) {
        S({
            type: `action`,
            name: e,
            context: t,
            logLevel: n?.logLevel
        });
        return
    }
    try {
        D()?.addAction(e, t)
    } catch {}
    if (n?.logLevel)
        try {
            O()?.logger[n.logLevel](e, t)
        } catch {}
}
export {a as _, I as a, A as c, m as d, c as f, d as g, p as h, P as i, N as l, u as m, L as n, F as o, l as p, B as r, D as s, R as t, M as u, s as v, o as y};
