import {o as e, r as t, t as n} from "./rolldown-runtime-CMxvf4Kt.js";
import {f as r, h as i} from "./vendor-react-CUzCXWdl.js";
function a(e, t) {
    return function() {
        return e.apply(t, arguments)
    }
}
var {toString: o} = Object.prototype
  , {getPrototypeOf: s} = Object
  , {iterator: c, toStringTag: l} = Symbol
  , u = (e => t => {
    let n = o.call(t);
    return e[n] || (e[n] = n.slice(8, -1).toLowerCase())
}
)(Object.create(null))
  , d = e => (e = e.toLowerCase(),
t => u(t) === e)
  , f = e => t => typeof t === e
  , {isArray: p} = Array
  , m = f(`undefined`);
function h(e) {
    return e !== null && !m(e) && e.constructor !== null && !m(e.constructor) && v(e.constructor.isBuffer) && e.constructor.isBuffer(e)
}
var g = d(`ArrayBuffer`);
function _(e) {
    let t;
    return t = typeof ArrayBuffer < `u` && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && g(e.buffer),
    t
}
var ee = f(`string`)
  , v = f(`function`)
  , te = f(`number`)
  , y = e => typeof e == `object` && !!e
  , ne = e => e === !0 || e === !1
  , b = e => {
    if (u(e) !== `object`)
        return !1;
    let t = s(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(l in e) && !(c in e)
}
  , x = e => {
    if (!y(e) || h(e))
        return !1;
    try {
        return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype
    } catch {
        return !1
    }
}
  , re = d(`Date`)
  , ie = d(`File`)
  , ae = e => !!(e && e.uri !== void 0)
  , oe = e => e && e.getParts !== void 0
  , se = d(`Blob`)
  , ce = d(`FileList`)
  , le = e => y(e) && v(e.pipe);
function ue() {
    return typeof globalThis < `u` ? globalThis : typeof self < `u` ? self : typeof window < `u` ? window : typeof global < `u` ? global : {}
}
var de = ue()
  , fe = de.FormData === void 0 ? void 0 : de.FormData
  , pe = e => {
    let t;
    return e && (fe && e instanceof fe || v(e.append) && ((t = u(e)) === `formdata` || t === `object` && v(e.toString) && e.toString() === `[object FormData]`))
}
  , me = d(`URLSearchParams`)
  , [he,ge,_e,ve] = [`ReadableStream`, `Request`, `Response`, `Headers`].map(d)
  , ye = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ``);
function be(e, t, {allOwnKeys: n=!1}={}) {
    if (e == null)
        return;
    let r, i;
    if (typeof e != `object` && (e = [e]),
    p(e))
        for (r = 0,
        i = e.length; r < i; r++)
            t.call(null, e[r], r, e);
    else {
        if (h(e))
            return;
        let i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length, o;
        for (r = 0; r < a; r++)
            o = i[r],
            t.call(null, e[o], o, e)
    }
}
function xe(e, t) {
    if (h(e))
        return null;
    t = t.toLowerCase();
    let n = Object.keys(e), r = n.length, i;
    for (; r-- > 0; )
        if (i = n[r],
        t === i.toLowerCase())
            return i;
    return null
}
var Se = typeof globalThis < `u` ? globalThis : typeof self < `u` ? self : typeof window < `u` ? window : global
  , Ce = e => !m(e) && e !== Se;
function we() {
    let {caseless: e, skipUndefined: t} = Ce(this) && this || {}
      , n = {}
      , r = (r, i) => {
        if (i === `__proto__` || i === `constructor` || i === `prototype`)
            return;
        let a = e && xe(n, i) || i;
        b(n[a]) && b(r) ? n[a] = we(n[a], r) : b(r) ? n[a] = we({}, r) : p(r) ? n[a] = r.slice() : (!t || !m(r)) && (n[a] = r)
    }
    ;
    for (let e = 0, t = arguments.length; e < t; e++)
        arguments[e] && be(arguments[e], r);
    return n
}
var Te = (e, t, n, {allOwnKeys: r}={}) => (be(t, (t, r) => {
    n && v(t) ? Object.defineProperty(e, r, {
        value: a(t, n),
        writable: !0,
        enumerable: !0,
        configurable: !0
    }) : Object.defineProperty(e, r, {
        value: t,
        writable: !0,
        enumerable: !0,
        configurable: !0
    })
}
, {
    allOwnKeys: r
}),
e)
  , Ee = e => (e.charCodeAt(0) === 65279 && (e = e.slice(1)),
e)
  , De = (e, t, n, r) => {
    e.prototype = Object.create(t.prototype, r),
    Object.defineProperty(e.prototype, "constructor", {
        value: e,
        writable: !0,
        enumerable: !1,
        configurable: !0
    }),
    Object.defineProperty(e, "super", {
        value: t.prototype
    }),
    n && Object.assign(e.prototype, n)
}
  , Oe = (e, t, n, r) => {
    let i, a, o, c = {};
    if (t ||= {},
    e == null)
        return t;
    do {
        for (i = Object.getOwnPropertyNames(e),
        a = i.length; a-- > 0; )
            o = i[a],
            (!r || r(o, e, t)) && !c[o] && (t[o] = e[o],
            c[o] = !0);
        e = n !== !1 && s(e)
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t
}
  , ke = (e, t, n) => {
    e = String(e),
    (n === void 0 || n > e.length) && (n = e.length),
    n -= t.length;
    let r = e.indexOf(t, n);
    return r !== -1 && r === n
}
  , Ae = e => {
    if (!e)
        return null;
    if (p(e))
        return e;
    let t = e.length;
    if (!te(t))
        return null;
    let n = Array(t);
    for (; t-- > 0; )
        n[t] = e[t];
    return n
}
  , je = (e => t => e && t instanceof e)(typeof Uint8Array < `u` && s(Uint8Array))
  , Me = (e, t) => {
    let n = (e && e[c]).call(e), r;
    for (; (r = n.next()) && !r.done; ) {
        let n = r.value;
        t.call(e, n[0], n[1])
    }
}
  , Ne = (e, t) => {
    let n, r = [];
    for (; (n = e.exec(t)) !== null; )
        r.push(n);
    return r
}
  , Pe = d(`HTMLFormElement`)
  , Fe = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(e, t, n) {
    return t.toUpperCase() + n
})
  , Ie = ( ({hasOwnProperty: e}) => (t, n) => e.call(t, n))(Object.prototype)
  , Le = d(`RegExp`)
  , Re = (e, t) => {
    let n = Object.getOwnPropertyDescriptors(e)
      , r = {};
    be(n, (n, i) => {
        let a;
        (a = t(n, i, e)) !== !1 && (r[i] = a || n)
    }
    ),
    Object.defineProperties(e, r)
}
  , ze = e => {
    Re(e, (t, n) => {
        if (v(e) && [`arguments`, `caller`, `callee`].indexOf(n) !== -1)
            return !1;
        let r = e[n];
        if (v(r)) {
            if (t.enumerable = !1,
            `writable`in t) {
                t.writable = !1;
                return
            }
            t.set ||= () => {
                throw Error(`Can not rewrite read-only method '` + n + `'`)
            }
        }
    }
    )
}
  , Be = (e, t) => {
    let n = {}
      , r = e => {
        e.forEach(e => {
            n[e] = !0
        }
        )
    }
    ;
    return p(e) ? r(e) : r(String(e).split(t)),
    n
}
  , Ve = () => {}
  , He = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Ue(e) {
    return !!(e && v(e.append) && e[l] === `FormData` && e[c])
}
var We = e => {
    let t = Array(10)
      , n = (e, r) => {
        if (y(e)) {
            if (t.indexOf(e) >= 0)
                return;
            if (h(e))
                return e;
            if (!(`toJSON`in e)) {
                t[r] = e;
                let i = p(e) ? [] : {};
                return be(e, (e, t) => {
                    let a = n(e, r + 1);
                    !m(a) && (i[t] = a)
                }
                ),
                t[r] = void 0,
                i
            }
        }
        return e
    }
    ;
    return n(e, 0)
}
  , Ge = d(`AsyncFunction`)
  , Ke = e => e && (y(e) || v(e)) && v(e.then) && v(e.catch)
  , qe = ( (e, t) => e ? setImmediate : t ? ( (e, t) => (Se.addEventListener(`message`, ({source: n, data: r}) => {
    n === Se && r === e && t.length && t.shift()()
}
, !1),
n => {
    t.push(n),
    Se.postMessage(e, `*`)
}
))(`axios@${Math.random()}`, []) : e => setTimeout(e))(typeof setImmediate == `function`, v(Se.postMessage))
  , S = {
    isArray: p,
    isArrayBuffer: g,
    isBuffer: h,
    isFormData: pe,
    isArrayBufferView: _,
    isString: ee,
    isNumber: te,
    isBoolean: ne,
    isObject: y,
    isPlainObject: b,
    isEmptyObject: x,
    isReadableStream: he,
    isRequest: ge,
    isResponse: _e,
    isHeaders: ve,
    isUndefined: m,
    isDate: re,
    isFile: ie,
    isReactNativeBlob: ae,
    isReactNative: oe,
    isBlob: se,
    isRegExp: Le,
    isFunction: v,
    isStream: le,
    isURLSearchParams: me,
    isTypedArray: je,
    isFileList: ce,
    forEach: be,
    merge: we,
    extend: Te,
    trim: ye,
    stripBOM: Ee,
    inherits: De,
    toFlatObject: Oe,
    kindOf: u,
    kindOfTest: d,
    endsWith: ke,
    toArray: Ae,
    forEachEntry: Me,
    matchAll: Ne,
    isHTMLForm: Pe,
    hasOwnProperty: Ie,
    hasOwnProp: Ie,
    reduceDescriptors: Re,
    freezeMethods: ze,
    toObjectSet: Be,
    toCamelCase: Fe,
    noop: Ve,
    toFiniteNumber: He,
    findKey: xe,
    global: Se,
    isContextDefined: Ce,
    isSpecCompliantForm: Ue,
    toJSONObject: We,
    isAsyncFn: Ge,
    isThenable: Ke,
    setImmediate: qe,
    asap: typeof queueMicrotask < `u` ? queueMicrotask.bind(Se) : typeof process < `u` && process.nextTick || qe,
    isIterable: e => e != null && v(e[c])
}
  , C = class e extends Error {
    static from(t, n, r, i, a, o) {
        let s = new e(t.message,n || t.code,r,i,a);
        return s.cause = t,
        s.name = t.name,
        t.status != null && s.status == null && (s.status = t.status),
        o && Object.assign(s, o),
        s
    }
    constructor(e, t, n, r, i) {
        super(e),
        Object.defineProperty(this, "message", {
            value: e,
            enumerable: !0,
            writable: !0,
            configurable: !0
        }),
        this.name = `AxiosError`,
        this.isAxiosError = !0,
        t && (this.code = t),
        n && (this.config = n),
        r && (this.request = r),
        i && (this.response = i,
        this.status = i.status)
    }
    toJSON() {
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: S.toJSONObject(this.config),
            code: this.code,
            status: this.status
        }
    }
}
;
C.ERR_BAD_OPTION_VALUE = `ERR_BAD_OPTION_VALUE`,
C.ERR_BAD_OPTION = `ERR_BAD_OPTION`,
C.ECONNABORTED = `ECONNABORTED`,
C.ETIMEDOUT = `ETIMEDOUT`,
C.ERR_NETWORK = `ERR_NETWORK`,
C.ERR_FR_TOO_MANY_REDIRECTS = `ERR_FR_TOO_MANY_REDIRECTS`,
C.ERR_DEPRECATED = `ERR_DEPRECATED`,
C.ERR_BAD_RESPONSE = `ERR_BAD_RESPONSE`,
C.ERR_BAD_REQUEST = `ERR_BAD_REQUEST`,
C.ERR_CANCELED = `ERR_CANCELED`,
C.ERR_NOT_SUPPORT = `ERR_NOT_SUPPORT`,
C.ERR_INVALID_URL = `ERR_INVALID_URL`;
function Je(e) {
    return S.isPlainObject(e) || S.isArray(e)
}
function Ye(e) {
    return S.endsWith(e, `[]`) ? e.slice(0, -2) : e
}
function Xe(e, t, n) {
    return e ? e.concat(t).map(function(e, t) {
        return e = Ye(e),
        !n && t ? `[` + e + `]` : e
    }).join(n ? `.` : ``) : t
}
function Ze(e) {
    return S.isArray(e) && !e.some(Je)
}
var Qe = S.toFlatObject(S, {}, null, function(e) {
    return /^is[A-Z]/.test(e)
});
function $e(e, t, n) {
    if (!S.isObject(e))
        throw TypeError(`target must be an object`);
    t ||= new FormData,
    n = S.toFlatObject(n, {
        metaTokens: !0,
        dots: !1,
        indexes: !1
    }, !1, function(e, t) {
        return !S.isUndefined(t[e])
    });
    let r = n.metaTokens
      , i = n.visitor || l
      , a = n.dots
      , o = n.indexes
      , s = (n.Blob || typeof Blob < `u` && Blob) && S.isSpecCompliantForm(t);
    if (!S.isFunction(i))
        throw TypeError(`visitor must be a function`);
    function c(e) {
        if (e === null)
            return ``;
        if (S.isDate(e))
            return e.toISOString();
        if (S.isBoolean(e))
            return e.toString();
        if (!s && S.isBlob(e))
            throw new C(`Blob is not supported. Use a Buffer instead.`);
        return S.isArrayBuffer(e) || S.isTypedArray(e) ? s && typeof Blob == `function` ? new Blob([e]) : Buffer.from(e) : e
    }
    function l(e, n, i) {
        let s = e;
        if (S.isReactNative(t) && S.isReactNativeBlob(e))
            return t.append(Xe(i, n, a), c(e)),
            !1;
        if (e && !i && typeof e == `object`) {
            if (S.endsWith(n, `{}`))
                n = r ? n : n.slice(0, -2),
                e = JSON.stringify(e);
            else if (S.isArray(e) && Ze(e) || (S.isFileList(e) || S.endsWith(n, `[]`)) && (s = S.toArray(e)))
                return n = Ye(n),
                s.forEach(function(e, r) {
                    !(S.isUndefined(e) || e === null) && t.append(o === !0 ? Xe([n], r, a) : o === null ? n : n + `[]`, c(e))
                }),
                !1
        }
        return Je(e) ? !0 : (t.append(Xe(i, n, a), c(e)),
        !1)
    }
    let u = []
      , d = Object.assign(Qe, {
        defaultVisitor: l,
        convertValue: c,
        isVisitable: Je
    });
    function f(e, n) {
        if (!S.isUndefined(e)) {
            if (u.indexOf(e) !== -1)
                throw Error(`Circular reference detected in ` + n.join(`.`));
            u.push(e),
            S.forEach(e, function(e, r) {
                (!(S.isUndefined(e) || e === null) && i.call(t, e, S.isString(r) ? r.trim() : r, n, d)) === !0 && f(e, n ? n.concat(r) : [r])
            }),
            u.pop()
        }
    }
    if (!S.isObject(e))
        throw TypeError(`data must be an object`);
    return f(e),
    t
}
function et(e) {
    let t = {
        "!": `%21`,
        "'": `%27`,
        "(": `%28`,
        ")": `%29`,
        "~": `%7E`,
        "%20": `+`,
        "%00": `\0`
    };
    return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(e) {
        return t[e]
    })
}
function tt(e, t) {
    this._pairs = [],
    e && $e(e, this, t)
}
var nt = tt.prototype;
nt.append = function(e, t) {
    this._pairs.push([e, t])
}
,
nt.toString = function(e) {
    let t = e ? function(t) {
        return e.call(this, t, et)
    }
    : et;
    return this._pairs.map(function(e) {
        return t(e[0]) + `=` + t(e[1])
    }, ``).join(`&`)
}
;
function rt(e) {
    return encodeURIComponent(e).replace(/%3A/gi, `:`).replace(/%24/g, `$`).replace(/%2C/gi, `,`).replace(/%20/g, `+`)
}
function it(e, t, n) {
    if (!t)
        return e;
    let r = n && n.encode || rt, i = S.isFunction(n) ? {
        serialize: n
    } : n, a = i && i.serialize, o;
    if (o = a ? a(t, i) : S.isURLSearchParams(t) ? t.toString() : new tt(t,i).toString(r),
    o) {
        let t = e.indexOf(`#`);
        t !== -1 && (e = e.slice(0, t)),
        e += (e.indexOf(`?`) === -1 ? `?` : `&`) + o
    }
    return e
}
var at = class {
    constructor() {
        this.handlers = []
    }
    use(e, t, n) {
        return this.handlers.push({
            fulfilled: e,
            rejected: t,
            synchronous: n ? n.synchronous : !1,
            runWhen: n ? n.runWhen : null
        }),
        this.handlers.length - 1
    }
    eject(e) {
        this.handlers[e] && (this.handlers[e] = null)
    }
    clear() {
        this.handlers &&= []
    }
    forEach(e) {
        S.forEach(this.handlers, function(t) {
            t !== null && e(t)
        })
    }
}
  , ot = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0
}
  , st = {
    isBrowser: !0,
    classes: {
        URLSearchParams: typeof URLSearchParams < `u` ? URLSearchParams : tt,
        FormData: typeof FormData < `u` ? FormData : null,
        Blob: typeof Blob < `u` ? Blob : null
    },
    protocols: [`http`, `https`, `file`, `blob`, `url`, `data`]
}
  , ct = t({
    hasBrowserEnv: () => lt,
    hasStandardBrowserEnv: () => dt,
    hasStandardBrowserWebWorkerEnv: () => ft,
    navigator: () => ut,
    origin: () => pt
})
  , lt = typeof window < `u` && typeof document < `u`
  , ut = typeof navigator == `object` && navigator || void 0
  , dt = lt && (!ut || [`ReactNative`, `NativeScript`, `NS`].indexOf(ut.product) < 0)
  , ft = typeof WorkerGlobalScope < `u` && self instanceof WorkerGlobalScope && typeof self.importScripts == `function`
  , pt = lt && window.location.href || `http://localhost`
  , w = {
    ...ct,
    ...st
};
function mt(e, t) {
    return $e(e, new w.classes.URLSearchParams, {
        visitor: function(e, t, n, r) {
            return w.isNode && S.isBuffer(e) ? (this.append(t, e.toString(`base64`)),
            !1) : r.defaultVisitor.apply(this, arguments)
        },
        ...t
    })
}
function ht(e) {
    return S.matchAll(/\w+|\[(\w*)]/g, e).map(e => e[0] === `[]` ? `` : e[1] || e[0])
}
function gt(e) {
    let t = {}, n = Object.keys(e), r, i = n.length, a;
    for (r = 0; r < i; r++)
        a = n[r],
        t[a] = e[a];
    return t
}
function _t(e) {
    function t(e, n, r, i) {
        let a = e[i++];
        if (a === `__proto__`)
            return !0;
        let o = Number.isFinite(+a)
          , s = i >= e.length;
        return a = !a && S.isArray(r) ? r.length : a,
        s ? (S.hasOwnProp(r, a) ? r[a] = [r[a], n] : r[a] = n,
        !o) : ((!r[a] || !S.isObject(r[a])) && (r[a] = []),
        t(e, n, r[a], i) && S.isArray(r[a]) && (r[a] = gt(r[a])),
        !o)
    }
    if (S.isFormData(e) && S.isFunction(e.entries)) {
        let n = {};
        return S.forEachEntry(e, (e, r) => {
            t(ht(e), r, n, 0)
        }
        ),
        n
    }
    return null
}
function vt(e, t, n) {
    if (S.isString(e))
        try {
            return (t || JSON.parse)(e),
            S.trim(e)
        } catch (e) {
            if (e.name !== `SyntaxError`)
                throw e
        }
    return (n || JSON.stringify)(e)
}
var yt = {
    transitional: ot,
    adapter: [`xhr`, `http`, `fetch`],
    transformRequest: [function(e, t) {
        let n = t.getContentType() || ``
          , r = n.indexOf(`application/json`) > -1
          , i = S.isObject(e);
        if (i && S.isHTMLForm(e) && (e = new FormData(e)),
        S.isFormData(e))
            return r ? JSON.stringify(_t(e)) : e;
        if (S.isArrayBuffer(e) || S.isBuffer(e) || S.isStream(e) || S.isFile(e) || S.isBlob(e) || S.isReadableStream(e))
            return e;
        if (S.isArrayBufferView(e))
            return e.buffer;
        if (S.isURLSearchParams(e))
            return t.setContentType(`application/x-www-form-urlencoded;charset=utf-8`, !1),
            e.toString();
        let a;
        if (i) {
            if (n.indexOf(`application/x-www-form-urlencoded`) > -1)
                return mt(e, this.formSerializer).toString();
            if ((a = S.isFileList(e)) || n.indexOf(`multipart/form-data`) > -1) {
                let t = this.env && this.env.FormData;
                return $e(a ? {
                    "files[]": e
                } : e, t && new t, this.formSerializer)
            }
        }
        return i || r ? (t.setContentType(`application/json`, !1),
        vt(e)) : e
    }
    ],
    transformResponse: [function(e) {
        let t = this.transitional || yt.transitional
          , n = t && t.forcedJSONParsing
          , r = this.responseType === `json`;
        if (S.isResponse(e) || S.isReadableStream(e))
            return e;
        if (e && S.isString(e) && (n && !this.responseType || r)) {
            let n = !(t && t.silentJSONParsing) && r;
            try {
                return JSON.parse(e, this.parseReviver)
            } catch (e) {
                if (n)
                    throw e.name === `SyntaxError` ? C.from(e, C.ERR_BAD_RESPONSE, this, null, this.response) : e
            }
        }
        return e
    }
    ],
    timeout: 0,
    xsrfCookieName: `XSRF-TOKEN`,
    xsrfHeaderName: `X-XSRF-TOKEN`,
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: w.classes.FormData,
        Blob: w.classes.Blob
    },
    validateStatus: function(e) {
        return e >= 200 && e < 300
    },
    headers: {
        common: {
            Accept: `application/json, text/plain, */*`,
            "Content-Type": void 0
        }
    }
};
S.forEach([`delete`, `get`, `head`, `post`, `put`, `patch`], e => {
    yt.headers[e] = {}
}
);
var bt = S.toObjectSet([`age`, `authorization`, `content-length`, `content-type`, `etag`, `expires`, `from`, `host`, `if-modified-since`, `if-unmodified-since`, `last-modified`, `location`, `max-forwards`, `proxy-authorization`, `referer`, `retry-after`, `user-agent`])
  , xt = e => {
    let t = {}, n, r, i;
    return e && e.split(`
`).forEach(function(e) {
        i = e.indexOf(`:`),
        n = e.substring(0, i).trim().toLowerCase(),
        r = e.substring(i + 1).trim(),
        !(!n || t[n] && bt[n]) && (n === `set-cookie` ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + `, ` + r : r)
    }),
    t
}
  , St = Symbol(`internals`);
function Ct(e) {
    return e && String(e).trim().toLowerCase()
}
function wt(e) {
    return e === !1 || e == null ? e : S.isArray(e) ? e.map(wt) : String(e)
}
function Tt(e) {
    let t = Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g, r;
    for (; r = n.exec(e); )
        t[r[1]] = r[2];
    return t
}
var Et = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Dt(e, t, n, r, i) {
    if (S.isFunction(r))
        return r.call(this, t, n);
    if (i && (t = n),
    S.isString(t)) {
        if (S.isString(r))
            return t.indexOf(r) !== -1;
        if (S.isRegExp(r))
            return r.test(t)
    }
}
function Ot(e) {
    return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n)
}
function kt(e, t) {
    let n = S.toCamelCase(` ` + t);
    [`get`, `set`, `has`].forEach(r => {
        Object.defineProperty(e, r + n, {
            value: function(e, n, i) {
                return this[r].call(this, t, e, n, i)
            },
            configurable: !0
        })
    }
    )
}
var T = class {
    constructor(e) {
        e && this.set(e)
    }
    set(e, t, n) {
        let r = this;
        function i(e, t, n) {
            let i = Ct(t);
            if (!i)
                throw Error(`header name must be a non-empty string`);
            let a = S.findKey(r, i);
            (!a || r[a] === void 0 || n === !0 || n === void 0 && r[a] !== !1) && (r[a || t] = wt(e))
        }
        let a = (e, t) => S.forEach(e, (e, n) => i(e, n, t));
        if (S.isPlainObject(e) || e instanceof this.constructor)
            a(e, t);
        else if (S.isString(e) && (e = e.trim()) && !Et(e))
            a(xt(e), t);
        else if (S.isObject(e) && S.isIterable(e)) {
            let n = {}, r, i;
            for (let t of e) {
                if (!S.isArray(t))
                    throw TypeError(`Object iterator must return a key-value pair`);
                n[i = t[0]] = (r = n[i]) ? S.isArray(r) ? [...r, t[1]] : [r, t[1]] : t[1]
            }
            a(n, t)
        } else
            e != null && i(t, e, n);
        return this
    }
    get(e, t) {
        if (e = Ct(e),
        e) {
            let n = S.findKey(this, e);
            if (n) {
                let e = this[n];
                if (!t)
                    return e;
                if (t === !0)
                    return Tt(e);
                if (S.isFunction(t))
                    return t.call(this, e, n);
                if (S.isRegExp(t))
                    return t.exec(e);
                throw TypeError(`parser must be boolean|regexp|function`)
            }
        }
    }
    has(e, t) {
        if (e = Ct(e),
        e) {
            let n = S.findKey(this, e);
            return !!(n && this[n] !== void 0 && (!t || Dt(this, this[n], n, t)))
        }
        return !1
    }
    delete(e, t) {
        let n = this
          , r = !1;
        function i(e) {
            if (e = Ct(e),
            e) {
                let i = S.findKey(n, e);
                i && (!t || Dt(n, n[i], i, t)) && (delete n[i],
                r = !0)
            }
        }
        return S.isArray(e) ? e.forEach(i) : i(e),
        r
    }
    clear(e) {
        let t = Object.keys(this)
          , n = t.length
          , r = !1;
        for (; n--; ) {
            let i = t[n];
            (!e || Dt(this, this[i], i, e, !0)) && (delete this[i],
            r = !0)
        }
        return r
    }
    normalize(e) {
        let t = this
          , n = {};
        return S.forEach(this, (r, i) => {
            let a = S.findKey(n, i);
            if (a) {
                t[a] = wt(r),
                delete t[i];
                return
            }
            let o = e ? Ot(i) : String(i).trim();
            o !== i && delete t[i],
            t[o] = wt(r),
            n[o] = !0
        }
        ),
        this
    }
    concat(...e) {
        return this.constructor.concat(this, ...e)
    }
    toJSON(e) {
        let t = Object.create(null);
        return S.forEach(this, (n, r) => {
            n != null && n !== !1 && (t[r] = e && S.isArray(n) ? n.join(`, `) : n)
        }
        ),
        t
    }
    [Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }
    toString() {
        return Object.entries(this.toJSON()).map( ([e,t]) => e + `: ` + t).join(`
`)
    }
    getSetCookie() {
        return this.get(`set-cookie`) || []
    }
    get[Symbol.toStringTag]() {
        return `AxiosHeaders`
    }
    static from(e) {
        return e instanceof this ? e : new this(e)
    }
    static concat(e, ...t) {
        let n = new this(e);
        return t.forEach(e => n.set(e)),
        n
    }
    static accessor(e) {
        let t = (this[St] = this[St] = {
            accessors: {}
        }).accessors
          , n = this.prototype;
        function r(e) {
            let r = Ct(e);
            t[r] || (kt(n, e),
            t[r] = !0)
        }
        return S.isArray(e) ? e.forEach(r) : r(e),
        this
    }
}
;
T.accessor([`Content-Type`, `Content-Length`, `Accept`, `Accept-Encoding`, `User-Agent`, `Authorization`]),
S.reduceDescriptors(T.prototype, ({value: e}, t) => {
    let n = t[0].toUpperCase() + t.slice(1);
    return {
        get: () => e,
        set(e) {
            this[n] = e
        }
    }
}
),
S.freezeMethods(T);
function At(e, t) {
    let n = this || yt
      , r = t || n
      , i = T.from(r.headers)
      , a = r.data;
    return S.forEach(e, function(e) {
        a = e.call(n, a, i.normalize(), t ? t.status : void 0)
    }),
    i.normalize(),
    a
}
function jt(e) {
    return !!(e && e.__CANCEL__)
}
var Mt = class extends C {
    constructor(e, t, n) {
        super(e ?? `canceled`, C.ERR_CANCELED, t, n),
        this.name = `CanceledError`,
        this.__CANCEL__ = !0
    }
}
;
function Nt(e, t, n) {
    let r = n.config.validateStatus;
    !n.status || !r || r(n.status) ? e(n) : t(new C(`Request failed with status code ` + n.status,[C.ERR_BAD_REQUEST, C.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],n.config,n.request,n))
}
function Pt(e) {
    let t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
    return t && t[1] || ``
}
function Ft(e, t) {
    e ||= 10;
    let n = Array(e), r = Array(e), i = 0, a = 0, o;
    return t = t === void 0 ? 1e3 : t,
    function(s) {
        let c = Date.now()
          , l = r[a];
        o ||= c,
        n[i] = s,
        r[i] = c;
        let u = a
          , d = 0;
        for (; u !== i; )
            d += n[u++],
            u %= e;
        if (i = (i + 1) % e,
        i === a && (a = (a + 1) % e),
        c - o < t)
            return;
        let f = l && c - l;
        return f ? Math.round(d * 1e3 / f) : void 0
    }
}
function It(e, t) {
    let n = 0, r = 1e3 / t, i, a, o = (t, r=Date.now()) => {
        n = r,
        i = null,
        a &&= (clearTimeout(a),
        null),
        e(...t)
    }
    ;
    return [ (...e) => {
        let t = Date.now()
          , s = t - n;
        s >= r ? o(e, t) : (i = e,
        a ||= setTimeout( () => {
            a = null,
            o(i)
        }
        , r - s))
    }
    , () => i && o(i)]
}
var Lt = (e, t, n=3) => {
    let r = 0
      , i = Ft(50, 250);
    return It(n => {
        let a = n.loaded
          , o = n.lengthComputable ? n.total : void 0
          , s = a - r
          , c = i(s)
          , l = a <= o;
        r = a,
        e({
            loaded: a,
            total: o,
            progress: o ? a / o : void 0,
            bytes: s,
            rate: c || void 0,
            estimated: c && o && l ? (o - a) / c : void 0,
            event: n,
            lengthComputable: o != null,
            [t ? `download` : `upload`]: !0
        })
    }
    , n)
}
  , Rt = (e, t) => {
    let n = e != null;
    return [r => t[0]({
        lengthComputable: n,
        total: e,
        loaded: r
    }), t[1]]
}
  , zt = e => (...t) => S.asap( () => e(...t))
  , Bt = w.hasStandardBrowserEnv ? ( (e, t) => n => (n = new URL(n,w.origin),
e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(w.origin), w.navigator && /(msie|trident)/i.test(w.navigator.userAgent)) : () => !0
  , Vt = w.hasStandardBrowserEnv ? {
    write(e, t, n, r, i, a, o) {
        if (typeof document > `u`)
            return;
        let s = [`${e}=${encodeURIComponent(t)}`];
        S.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`),
        S.isString(r) && s.push(`path=${r}`),
        S.isString(i) && s.push(`domain=${i}`),
        a === !0 && s.push(`secure`),
        S.isString(o) && s.push(`SameSite=${o}`),
        document.cookie = s.join(`; `)
    },
    read(e) {
        if (typeof document > `u`)
            return null;
        let t = document.cookie.match(RegExp(`(?:^|; )` + e + `=([^;]*)`));
        return t ? decodeURIComponent(t[1]) : null
    },
    remove(e) {
        this.write(e, ``, Date.now() - 864e5, `/`)
    }
} : {
    write() {},
    read() {
        return null
    },
    remove() {}
};
function Ht(e) {
    return typeof e == `string` ? /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e) : !1
}
function Ut(e, t) {
    return t ? e.replace(/\/?\/$/, ``) + `/` + t.replace(/^\/+/, ``) : e
}
function Wt(e, t, n) {
    let r = !Ht(t);
    return e && (r || n == 0) ? Ut(e, t) : t
}
var Gt = e => e instanceof T ? {
    ...e
} : e;
function Kt(e, t) {
    t ||= {};
    let n = {};
    function r(e, t, n, r) {
        return S.isPlainObject(e) && S.isPlainObject(t) ? S.merge.call({
            caseless: r
        }, e, t) : S.isPlainObject(t) ? S.merge({}, t) : S.isArray(t) ? t.slice() : t
    }
    function i(e, t, n, i) {
        if (!S.isUndefined(t))
            return r(e, t, n, i);
        if (!S.isUndefined(e))
            return r(void 0, e, n, i)
    }
    function a(e, t) {
        if (!S.isUndefined(t))
            return r(void 0, t)
    }
    function o(e, t) {
        if (!S.isUndefined(t))
            return r(void 0, t);
        if (!S.isUndefined(e))
            return r(void 0, e)
    }
    function s(n, i, a) {
        if (a in t)
            return r(n, i);
        if (a in e)
            return r(void 0, n)
    }
    let c = {
        url: a,
        method: a,
        data: a,
        baseURL: o,
        transformRequest: o,
        transformResponse: o,
        paramsSerializer: o,
        timeout: o,
        timeoutMessage: o,
        withCredentials: o,
        withXSRFToken: o,
        adapter: o,
        responseType: o,
        xsrfCookieName: o,
        xsrfHeaderName: o,
        onUploadProgress: o,
        onDownloadProgress: o,
        decompress: o,
        maxContentLength: o,
        maxBodyLength: o,
        beforeRedirect: o,
        transport: o,
        httpAgent: o,
        httpsAgent: o,
        cancelToken: o,
        socketPath: o,
        responseEncoding: o,
        validateStatus: s,
        headers: (e, t, n) => i(Gt(e), Gt(t), n, !0)
    };
    return S.forEach(Object.keys({
        ...e,
        ...t
    }), function(r) {
        if (r === `__proto__` || r === `constructor` || r === `prototype`)
            return;
        let a = S.hasOwnProp(c, r) ? c[r] : i
          , o = a(e[r], t[r], r);
        S.isUndefined(o) && a !== s || (n[r] = o)
    }),
    n
}
var qt = e => {
    let t = Kt({}, e)
      , {data: n, withXSRFToken: r, xsrfHeaderName: i, xsrfCookieName: a, headers: o, auth: s} = t;
    if (t.headers = o = T.from(o),
    t.url = it(Wt(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer),
    s && o.set(`Authorization`, `Basic ` + btoa((s.username || ``) + `:` + (s.password ? unescape(encodeURIComponent(s.password)) : ``))),
    S.isFormData(n)) {
        if (w.hasStandardBrowserEnv || w.hasStandardBrowserWebWorkerEnv)
            o.setContentType(void 0);
        else if (S.isFunction(n.getHeaders)) {
            let e = n.getHeaders()
              , t = [`content-type`, `content-length`];
            Object.entries(e).forEach( ([e,n]) => {
                t.includes(e.toLowerCase()) && o.set(e, n)
            }
            )
        }
    }
    if (w.hasStandardBrowserEnv && (r && S.isFunction(r) && (r = r(t)),
    r || r !== !1 && Bt(t.url))) {
        let e = i && a && Vt.read(a);
        e && o.set(i, e)
    }
    return t
}
  , Jt = typeof XMLHttpRequest < `u` && function(e) {
    return new Promise(function(t, n) {
        let r = qt(e), i = r.data, a = T.from(r.headers).normalize(), {responseType: o, onUploadProgress: s, onDownloadProgress: c} = r, l, u, d, f, p;
        function m() {
            f && f(),
            p && p(),
            r.cancelToken && r.cancelToken.unsubscribe(l),
            r.signal && r.signal.removeEventListener(`abort`, l)
        }
        let h = new XMLHttpRequest;
        h.open(r.method.toUpperCase(), r.url, !0),
        h.timeout = r.timeout;
        function g() {
            if (!h)
                return;
            let r = T.from(`getAllResponseHeaders`in h && h.getAllResponseHeaders());
            Nt(function(e) {
                t(e),
                m()
            }, function(e) {
                n(e),
                m()
            }, {
                data: !o || o === `text` || o === `json` ? h.responseText : h.response,
                status: h.status,
                statusText: h.statusText,
                headers: r,
                config: e,
                request: h
            }),
            h = null
        }
        `onloadend`in h ? h.onloadend = g : h.onreadystatechange = function() {
            !h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.indexOf(`file:`) === 0) || setTimeout(g)
        }
        ,
        h.onabort = function() {
            h &&= (n(new C(`Request aborted`,C.ECONNABORTED,e,h)),
            null)
        }
        ,
        h.onerror = function(t) {
            let r = new C(t && t.message ? t.message : `Network Error`,C.ERR_NETWORK,e,h);
            r.event = t || null,
            n(r),
            h = null
        }
        ,
        h.ontimeout = function() {
            let t = r.timeout ? `timeout of ` + r.timeout + `ms exceeded` : `timeout exceeded`
              , i = r.transitional || ot;
            r.timeoutErrorMessage && (t = r.timeoutErrorMessage),
            n(new C(t,i.clarifyTimeoutError ? C.ETIMEDOUT : C.ECONNABORTED,e,h)),
            h = null
        }
        ,
        i === void 0 && a.setContentType(null),
        `setRequestHeader`in h && S.forEach(a.toJSON(), function(e, t) {
            h.setRequestHeader(t, e)
        }),
        S.isUndefined(r.withCredentials) || (h.withCredentials = !!r.withCredentials),
        o && o !== `json` && (h.responseType = r.responseType),
        c && ([d,p] = Lt(c, !0),
        h.addEventListener(`progress`, d)),
        s && h.upload && ([u,f] = Lt(s),
        h.upload.addEventListener(`progress`, u),
        h.upload.addEventListener(`loadend`, f)),
        (r.cancelToken || r.signal) && (l = t => {
            h &&= (n(!t || t.type ? new Mt(null,e,h) : t),
            h.abort(),
            null)
        }
        ,
        r.cancelToken && r.cancelToken.subscribe(l),
        r.signal && (r.signal.aborted ? l() : r.signal.addEventListener(`abort`, l)));
        let _ = Pt(r.url);
        if (_ && w.protocols.indexOf(_) === -1) {
            n(new C(`Unsupported protocol ` + _ + `:`,C.ERR_BAD_REQUEST,e));
            return
        }
        h.send(i || null)
    }
    )
}
  , Yt = (e, t) => {
    let {length: n} = e = e ? e.filter(Boolean) : [];
    if (t || n) {
        let n = new AbortController, r, i = function(e) {
            if (!r) {
                r = !0,
                o();
                let t = e instanceof Error ? e : this.reason;
                n.abort(t instanceof C ? t : new Mt(t instanceof Error ? t.message : t))
            }
        }, a = t && setTimeout( () => {
            a = null,
            i(new C(`timeout of ${t}ms exceeded`,C.ETIMEDOUT))
        }
        , t), o = () => {
            e &&= (a && clearTimeout(a),
            a = null,
            e.forEach(e => {
                e.unsubscribe ? e.unsubscribe(i) : e.removeEventListener(`abort`, i)
            }
            ),
            null)
        }
        ;
        e.forEach(e => e.addEventListener(`abort`, i));
        let {signal: s} = n;
        return s.unsubscribe = () => S.asap(o),
        s
    }
}
  , Xt = function*(e, t) {
    let n = e.byteLength;
    if (!t || n < t) {
        yield e;
        return
    }
    let r = 0, i;
    for (; r < n; )
        i = r + t,
        yield e.slice(r, i),
        r = i
}
  , Zt = async function*(e, t) {
    for await(let n of Qt(e))
        yield*Xt(n, t)
}
  , Qt = async function*(e) {
    if (e[Symbol.asyncIterator]) {
        yield*e;
        return
    }
    let t = e.getReader();
    try {
        for (; ; ) {
            let {done: e, value: n} = await t.read();
            if (e)
                break;
            yield n
        }
    } finally {
        await t.cancel()
    }
}
  , $t = (e, t, n, r) => {
    let i = Zt(e, t), a = 0, o, s = e => {
        o || (o = !0,
        r && r(e))
    }
    ;
    return new ReadableStream({
        async pull(e) {
            try {
                let {done: t, value: r} = await i.next();
                if (t) {
                    s(),
                    e.close();
                    return
                }
                let o = r.byteLength;
                n && n(a += o),
                e.enqueue(new Uint8Array(r))
            } catch (e) {
                throw s(e),
                e
            }
        },
        cancel(e) {
            return s(e),
            i.return()
        }
    },{
        highWaterMark: 2
    })
}
  , en = 64 * 1024
  , {isFunction: tn} = S
  , nn = ( ({Request: e, Response: t}) => ({
    Request: e,
    Response: t
}))(S.global)
  , {ReadableStream: rn, TextEncoder: an} = S.global
  , on = (e, ...t) => {
    try {
        return !!e(...t)
    } catch {
        return !1
    }
}
  , sn = e => {
    e = S.merge.call({
        skipUndefined: !0
    }, nn, e);
    let {fetch: t, Request: n, Response: r} = e
      , i = t ? tn(t) : typeof fetch == `function`
      , a = tn(n)
      , o = tn(r);
    if (!i)
        return !1;
    let s = i && tn(rn)
      , c = i && (typeof an == `function` ? (e => t => e.encode(t))(new an) : async e => new Uint8Array(await new n(e).arrayBuffer()))
      , l = a && s && on( () => {
        let e = !1
          , t = new n(w.origin,{
            body: new rn,
            method: `POST`,
            get duplex() {
                return e = !0,
                `half`
            }
        }).headers.has(`Content-Type`);
        return e && !t
    }
    )
      , u = o && s && on( () => S.isReadableStream(new r(``).body))
      , d = {
        stream: u && (e => e.body)
    };
    i && [`text`, `arrayBuffer`, `blob`, `formData`, `stream`].forEach(e => {
        !d[e] && (d[e] = (t, n) => {
            let r = t && t[e];
            if (r)
                return r.call(t);
            throw new C(`Response type '${e}' is not supported`,C.ERR_NOT_SUPPORT,n)
        }
        )
    }
    );
    let f = async e => {
        if (e == null)
            return 0;
        if (S.isBlob(e))
            return e.size;
        if (S.isSpecCompliantForm(e))
            return (await new n(w.origin,{
                method: `POST`,
                body: e
            }).arrayBuffer()).byteLength;
        if (S.isArrayBufferView(e) || S.isArrayBuffer(e))
            return e.byteLength;
        if (S.isURLSearchParams(e) && (e += ``),
        S.isString(e))
            return (await c(e)).byteLength
    }
      , p = async (e, t) => S.toFiniteNumber(e.getContentLength()) ?? f(t);
    return async e => {
        let {url: i, method: o, data: s, signal: c, cancelToken: f, timeout: m, onDownloadProgress: h, onUploadProgress: g, responseType: _, headers: ee, withCredentials: v=`same-origin`, fetchOptions: te} = qt(e)
          , y = t || fetch;
        _ = _ ? (_ + ``).toLowerCase() : `text`;
        let ne = Yt([c, f && f.toAbortSignal()], m), b = null, x = ne && ne.unsubscribe && ( () => {
            ne.unsubscribe()
        }
        ), re;
        try {
            if (g && l && o !== `get` && o !== `head` && (re = await p(ee, s)) !== 0) {
                let e = new n(i,{
                    method: `POST`,
                    body: s,
                    duplex: `half`
                }), t;
                if (S.isFormData(s) && (t = e.headers.get(`content-type`)) && ee.setContentType(t),
                e.body) {
                    let[t,n] = Rt(re, Lt(zt(g)));
                    s = $t(e.body, en, t, n)
                }
            }
            S.isString(v) || (v = v ? `include` : `omit`);
            let t = a && `credentials`in n.prototype
              , c = {
                ...te,
                signal: ne,
                method: o.toUpperCase(),
                headers: ee.normalize().toJSON(),
                body: s,
                duplex: `half`,
                credentials: t ? v : void 0
            };
            b = a && new n(i,c);
            let f = await (a ? y(b, te) : y(i, c))
              , m = u && (_ === `stream` || _ === `response`);
            if (u && (h || m && x)) {
                let e = {};
                [`status`, `statusText`, `headers`].forEach(t => {
                    e[t] = f[t]
                }
                );
                let t = S.toFiniteNumber(f.headers.get(`content-length`))
                  , [n,i] = h && Rt(t, Lt(zt(h), !0)) || [];
                f = new r($t(f.body, en, n, () => {
                    i && i(),
                    x && x()
                }
                ),e)
            }
            _ ||= `text`;
            let ie = await d[S.findKey(d, _) || `text`](f, e);
            return !m && x && x(),
            await new Promise( (t, n) => {
                Nt(t, n, {
                    data: ie,
                    headers: T.from(f.headers),
                    status: f.status,
                    statusText: f.statusText,
                    config: e,
                    request: b
                })
            }
            )
        } catch (t) {
            throw x && x(),
            t && t.name === `TypeError` && /Load failed|fetch/i.test(t.message) ? Object.assign(new C(`Network Error`,C.ERR_NETWORK,e,b,t && t.response), {
                cause: t.cause || t
            }) : C.from(t, t && t.code, e, b, t && t.response)
        }
    }
}
  , cn = new Map
  , ln = e => {
    let t = e && e.env || {}, {fetch: n, Request: r, Response: i} = t, a = [r, i, n], o = a.length, s, c, l = cn;
    for (; o--; )
        s = a[o],
        c = l.get(s),
        c === void 0 && l.set(s, c = o ? new Map : sn(t)),
        l = c;
    return c
}
;
ln();
var un = {
    http: null,
    xhr: Jt,
    fetch: {
        get: ln
    }
};
S.forEach(un, (e, t) => {
    if (e) {
        try {
            Object.defineProperty(e, "name", {
                value: t
            })
        } catch {}
        Object.defineProperty(e, "adapterName", {
            value: t
        })
    }
}
);
var dn = e => `- ${e}`
  , fn = e => S.isFunction(e) || e === null || e === !1;
function pn(e, t) {
    e = S.isArray(e) ? e : [e];
    let {length: n} = e, r, i, a = {};
    for (let o = 0; o < n; o++) {
        r = e[o];
        let n;
        if (i = r,
        !fn(r) && (i = un[(n = String(r)).toLowerCase()],
        i === void 0))
            throw new C(`Unknown adapter '${n}'`);
        if (i && (S.isFunction(i) || (i = i.get(t))))
            break;
        a[n || `#` + o] = i
    }
    if (!i) {
        let e = Object.entries(a).map( ([e,t]) => `adapter ${e} ` + (t === !1 ? `is not supported by the environment` : `is not available in the build`));
        throw new C(`There is no suitable adapter to dispatch the request ` + (n ? e.length > 1 ? `since :
` + e.map(dn).join(`
`) : ` ` + dn(e[0]) : `as no adapter specified`),`ERR_NOT_SUPPORT`)
    }
    return i
}
var mn = {
    getAdapter: pn,
    adapters: un
};
function hn(e) {
    if (e.cancelToken && e.cancelToken.throwIfRequested(),
    e.signal && e.signal.aborted)
        throw new Mt(null,e)
}
function gn(e) {
    return hn(e),
    e.headers = T.from(e.headers),
    e.data = At.call(e, e.transformRequest),
    [`post`, `put`, `patch`].indexOf(e.method) !== -1 && e.headers.setContentType(`application/x-www-form-urlencoded`, !1),
    mn.getAdapter(e.adapter || yt.adapter, e)(e).then(function(t) {
        return hn(e),
        t.data = At.call(e, e.transformResponse, t),
        t.headers = T.from(t.headers),
        t
    }, function(t) {
        return jt(t) || (hn(e),
        t && t.response && (t.response.data = At.call(e, e.transformResponse, t.response),
        t.response.headers = T.from(t.response.headers))),
        Promise.reject(t)
    })
}
var _n = `1.13.6`
  , vn = {};
[`object`, `boolean`, `number`, `function`, `string`, `symbol`].forEach( (e, t) => {
    vn[e] = function(n) {
        return typeof n === e || `a` + (t < 1 ? `n ` : ` `) + e
    }
}
);
var yn = {};
vn.transitional = function(e, t, n) {
    function r(e, t) {
        return `[Axios v` + _n + `] Transitional option '` + e + `'` + t + (n ? `. ` + n : ``)
    }
    return (n, i, a) => {
        if (e === !1)
            throw new C(r(i, ` has been removed` + (t ? ` in ` + t : ``)),C.ERR_DEPRECATED);
        return t && !yn[i] && (yn[i] = !0),
        e ? e(n, i, a) : !0
    }
}
,
vn.spelling = function(e) {
    return (e, t) => !0
}
;
function bn(e, t, n) {
    if (typeof e != `object`)
        throw new C(`options must be an object`,C.ERR_BAD_OPTION_VALUE);
    let r = Object.keys(e)
      , i = r.length;
    for (; i-- > 0; ) {
        let a = r[i]
          , o = t[a];
        if (o) {
            let t = e[a]
              , n = t === void 0 || o(t, a, e);
            if (n !== !0)
                throw new C(`option ` + a + ` must be ` + n,C.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (n !== !0)
            throw new C(`Unknown option ` + a,C.ERR_BAD_OPTION)
    }
}
var xn = {
    assertOptions: bn,
    validators: vn
}
  , E = xn.validators
  , Sn = class {
    constructor(e) {
        this.defaults = e || {},
        this.interceptors = {
            request: new at,
            response: new at
        }
    }
    async request(e, t) {
        try {
            return await this._request(e, t)
        } catch (e) {
            if (e instanceof Error) {
                let t = {};
                Error.captureStackTrace ? Error.captureStackTrace(t) : t = Error();
                let n = t.stack ? t.stack.replace(/^.+\n/, ``) : ``;
                try {
                    e.stack ? n && !String(e.stack).endsWith(n.replace(/^.+\n.+\n/, ``)) && (e.stack += `
` + n) : e.stack = n
                } catch {}
            }
            throw e
        }
    }
    _request(e, t) {
        typeof e == `string` ? (t ||= {},
        t.url = e) : t = e || {},
        t = Kt(this.defaults, t);
        let {transitional: n, paramsSerializer: r, headers: i} = t;
        n !== void 0 && xn.assertOptions(n, {
            silentJSONParsing: E.transitional(E.boolean),
            forcedJSONParsing: E.transitional(E.boolean),
            clarifyTimeoutError: E.transitional(E.boolean),
            legacyInterceptorReqResOrdering: E.transitional(E.boolean)
        }, !1),
        r != null && (S.isFunction(r) ? t.paramsSerializer = {
            serialize: r
        } : xn.assertOptions(r, {
            encode: E.function,
            serialize: E.function
        }, !0)),
        t.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls === void 0 ? t.allowAbsoluteUrls = !0 : t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls),
        xn.assertOptions(t, {
            baseUrl: E.spelling(`baseURL`),
            withXsrfToken: E.spelling(`withXSRFToken`)
        }, !0),
        t.method = (t.method || this.defaults.method || `get`).toLowerCase();
        let a = i && S.merge(i.common, i[t.method]);
        i && S.forEach([`delete`, `get`, `head`, `post`, `put`, `patch`, `common`], e => {
            delete i[e]
        }
        ),
        t.headers = T.concat(a, i);
        let o = []
          , s = !0;
        this.interceptors.request.forEach(function(e) {
            if (typeof e.runWhen == `function` && e.runWhen(t) === !1)
                return;
            s &&= e.synchronous;
            let n = t.transitional || ot;
            n && n.legacyInterceptorReqResOrdering ? o.unshift(e.fulfilled, e.rejected) : o.push(e.fulfilled, e.rejected)
        });
        let c = [];
        this.interceptors.response.forEach(function(e) {
            c.push(e.fulfilled, e.rejected)
        });
        let l, u = 0, d;
        if (!s) {
            let e = [gn.bind(this), void 0];
            for (e.unshift(...o),
            e.push(...c),
            d = e.length,
            l = Promise.resolve(t); u < d; )
                l = l.then(e[u++], e[u++]);
            return l
        }
        d = o.length;
        let f = t;
        for (; u < d; ) {
            let e = o[u++]
              , t = o[u++];
            try {
                f = e(f)
            } catch (e) {
                t.call(this, e);
                break
            }
        }
        try {
            l = gn.call(this, f)
        } catch (e) {
            return Promise.reject(e)
        }
        for (u = 0,
        d = c.length; u < d; )
            l = l.then(c[u++], c[u++]);
        return l
    }
    getUri(e) {
        return e = Kt(this.defaults, e),
        it(Wt(e.baseURL, e.url, e.allowAbsoluteUrls), e.params, e.paramsSerializer)
    }
}
;
S.forEach([`delete`, `get`, `head`, `options`], function(e) {
    Sn.prototype[e] = function(t, n) {
        return this.request(Kt(n || {}, {
            method: e,
            url: t,
            data: (n || {}).data
        }))
    }
}),
S.forEach([`post`, `put`, `patch`], function(e) {
    function t(t) {
        return function(n, r, i) {
            return this.request(Kt(i || {}, {
                method: e,
                headers: t ? {
                    "Content-Type": `multipart/form-data`
                } : {},
                url: n,
                data: r
            }))
        }
    }
    Sn.prototype[e] = t(),
    Sn.prototype[e + `Form`] = t(!0)
});
var Cn = class e {
    constructor(e) {
        if (typeof e != `function`)
            throw TypeError(`executor must be a function.`);
        let t;
        this.promise = new Promise(function(e) {
            t = e
        }
        );
        let n = this;
        this.promise.then(e => {
            if (!n._listeners)
                return;
            let t = n._listeners.length;
            for (; t-- > 0; )
                n._listeners[t](e);
            n._listeners = null
        }
        ),
        this.promise.then = e => {
            let t, r = new Promise(e => {
                n.subscribe(e),
                t = e
            }
            ).then(e);
            return r.cancel = function() {
                n.unsubscribe(t)
            }
            ,
            r
        }
        ,
        e(function(e, r, i) {
            n.reason || (n.reason = new Mt(e,r,i),
            t(n.reason))
        })
    }
    throwIfRequested() {
        if (this.reason)
            throw this.reason
    }
    subscribe(e) {
        if (this.reason) {
            e(this.reason);
            return
        }
        this._listeners ? this._listeners.push(e) : this._listeners = [e]
    }
    unsubscribe(e) {
        if (!this._listeners)
            return;
        let t = this._listeners.indexOf(e);
        t !== -1 && this._listeners.splice(t, 1)
    }
    toAbortSignal() {
        let e = new AbortController
          , t = t => {
            e.abort(t)
        }
        ;
        return this.subscribe(t),
        e.signal.unsubscribe = () => this.unsubscribe(t),
        e.signal
    }
    static source() {
        let t;
        return {
            token: new e(function(e) {
                t = e
            }
            ),
            cancel: t
        }
    }
}
;
function wn(e) {
    return function(t) {
        return e.apply(null, t)
    }
}
function Tn(e) {
    return S.isObject(e) && e.isAxiosError === !0
}
var En = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
};
Object.entries(En).forEach( ([e,t]) => {
    En[t] = e
}
);
function Dn(e) {
    let t = new Sn(e)
      , n = a(Sn.prototype.request, t);
    return S.extend(n, Sn.prototype, t, {
        allOwnKeys: !0
    }),
    S.extend(n, t, null, {
        allOwnKeys: !0
    }),
    n.create = function(t) {
        return Dn(Kt(e, t))
    }
    ,
    n
}
var D = Dn(yt);
D.Axios = Sn,
D.CanceledError = Mt,
D.CancelToken = Cn,
D.isCancel = jt,
D.VERSION = _n,
D.toFormData = $e,
D.AxiosError = C,
D.Cancel = D.CanceledError,
D.all = function(e) {
    return Promise.all(e)
}
,
D.spread = wn,
D.isAxiosError = Tn,
D.mergeConfig = Kt,
D.AxiosHeaders = T,
D.formToJSON = e => _t(S.isHTMLForm(e) ? new FormData(e) : e),
D.getAdapter = mn.getAdapter,
D.HttpStatusCode = En,
D.default = D;
var On = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , kn = new class extends On {
    #e;
    #t;
    #n;
    constructor() {
        super(),
        this.#n = e => {
            if (typeof window < `u` && window.addEventListener) {
                let t = () => e();
                return window.addEventListener(`visibilitychange`, t, !1),
                () => {
                    window.removeEventListener(`visibilitychange`, t)
                }
            }
        }
    }
    onSubscribe() {
        this.#t || this.setEventListener(this.#n)
    }
    onUnsubscribe() {
        this.hasListeners() || (this.#t?.(),
        this.#t = void 0)
    }
    setEventListener(e) {
        this.#n = e,
        this.#t?.(),
        this.#t = e(e => {
            typeof e == `boolean` ? this.setFocused(e) : this.onFocus()
        }
        )
    }
    setFocused(e) {
        this.#e !== e && (this.#e = e,
        this.onFocus())
    }
    onFocus() {
        let e = this.isFocused();
        this.listeners.forEach(t => {
            t(e)
        }
        )
    }
    isFocused() {
        return typeof this.#e == `boolean` ? this.#e : globalThis.document?.visibilityState !== `hidden`
    }
}
  , An = {
    setTimeout: (e, t) => setTimeout(e, t),
    clearTimeout: e => clearTimeout(e),
    setInterval: (e, t) => setInterval(e, t),
    clearInterval: e => clearInterval(e)
}
  , O = new class {
    #e = An;
    setTimeoutProvider(e) {
        this.#e = e
    }
    setTimeout(e, t) {
        return this.#e.setTimeout(e, t)
    }
    clearTimeout(e) {
        this.#e.clearTimeout(e)
    }
    setInterval(e, t) {
        return this.#e.setInterval(e, t)
    }
    clearInterval(e) {
        this.#e.clearInterval(e)
    }
}
;
function jn(e) {
    setTimeout(e, 0)
}
var Mn = typeof window > `u` || `Deno`in globalThis;
function k() {}
function Nn(e, t) {
    return typeof e == `function` ? e(t) : e
}
function Pn(e) {
    return typeof e == `number` && e >= 0 && e !== 1 / 0
}
function Fn(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function In(e, t) {
    return typeof e == `function` ? e(t) : e
}
function A(e, t) {
    return typeof e == `function` ? e(t) : e
}
function Ln(e, t) {
    let {type: n=`all`, exact: r, fetchStatus: i, predicate: a, queryKey: o, stale: s} = e;
    if (o) {
        if (r) {
            if (t.queryHash !== zn(o, t.options))
                return !1
        } else if (!Bn(t.queryKey, o))
            return !1
    }
    if (n !== `all`) {
        let e = t.isActive();
        if (n === `active` && !e || n === `inactive` && e)
            return !1
    }
    return !(typeof s == `boolean` && t.isStale() !== s || i && i !== t.state.fetchStatus || a && !a(t))
}
function Rn(e, t) {
    let {exact: n, status: r, predicate: i, mutationKey: a} = e;
    if (a) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (j(t.options.mutationKey) !== j(a))
                return !1
        } else if (!Bn(t.options.mutationKey, a))
            return !1
    }
    return !(r && t.state.status !== r || i && !i(t))
}
function zn(e, t) {
    return (t?.queryKeyHashFn || j)(e)
}
function j(e) {
    return JSON.stringify(e, (e, t) => Gn(t) ? Object.keys(t).sort().reduce( (e, n) => (e[n] = t[n],
    e), {}) : t)
}
function Bn(e, t) {
    return e === t ? !0 : typeof e == typeof t && e && t && typeof e == `object` && typeof t == `object` ? Object.keys(t).every(n => Bn(e[n], t[n])) : !1
}
var Vn = Object.prototype.hasOwnProperty;
function Hn(e, t, n=0) {
    if (e === t)
        return e;
    if (n > 500)
        return t;
    let r = Wn(e) && Wn(t);
    if (!r && !(Gn(e) && Gn(t)))
        return t;
    let i = (r ? e : Object.keys(e)).length
      , a = r ? t : Object.keys(t)
      , o = a.length
      , s = r ? Array(o) : {}
      , c = 0;
    for (let l = 0; l < o; l++) {
        let o = r ? l : a[l]
          , u = e[o]
          , d = t[o];
        if (u === d) {
            s[o] = u,
            (r ? l < i : Vn.call(e, o)) && c++;
            continue
        }
        if (u === null || d === null || typeof u != `object` || typeof d != `object`) {
            s[o] = d;
            continue
        }
        let f = Hn(u, d, n + 1);
        s[o] = f,
        f === u && c++
    }
    return i === o && c === i ? e : s
}
function Un(e, t) {
    if (!t || Object.keys(e).length !== Object.keys(t).length)
        return !1;
    for (let n in e)
        if (e[n] !== t[n])
            return !1;
    return !0
}
function Wn(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function Gn(e) {
    if (!Kn(e))
        return !1;
    let t = e.constructor;
    if (t === void 0)
        return !0;
    let n = t.prototype;
    return !(!Kn(n) || !n.hasOwnProperty(`isPrototypeOf`) || Object.getPrototypeOf(e) !== Object.prototype)
}
function Kn(e) {
    return Object.prototype.toString.call(e) === `[object Object]`
}
function qn(e) {
    return new Promise(t => {
        O.setTimeout(t, e)
    }
    )
}
function Jn(e, t, n) {
    return typeof n.structuralSharing == `function` ? n.structuralSharing(e, t) : n.structuralSharing === !1 ? t : Hn(e, t)
}
function Yn(e) {
    return e
}
function Xn(e, t, n=0) {
    let r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function Zn(e, t, n=0) {
    let r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var Qn = Symbol();
function $n(e, t) {
    return !e.queryFn && t?.initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === Qn ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
function er(e, t) {
    return typeof e == `function` ? e(...t) : !!e
}
function tr(e, t, n) {
    let r = !1, i;
    return Object.defineProperty(e, "signal", {
        enumerable: !0,
        get: () => (i ??= t(),
        r ? i : (r = !0,
        i.aborted ? n() : i.addEventListener(`abort`, n, {
            once: !0
        }),
        i))
    }),
    e
}
var nr = ( () => {
    let e = () => Mn;
    return {
        isServer() {
            return e()
        },
        setIsServer(t) {
            e = t
        }
    }
}
)();
function rr() {
    let e, t, n = new Promise( (n, r) => {
        e = n,
        t = r
    }
    );
    n.status = `pending`,
    n.catch( () => {}
    );
    function r(e) {
        Object.assign(n, e),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = t => {
        r({
            status: `fulfilled`,
            value: t
        }),
        e(t)
    }
    ,
    n.reject = e => {
        r({
            status: `rejected`,
            reason: e
        }),
        t(e)
    }
    ,
    n
}
function ir(e) {
    let t;
    if (e.then(e => (t = e,
    e), k)?.catch(k),
    t !== void 0)
        return {
            data: t
        }
}
function ar(e) {
    return e
}
function or(e) {
    return {
        mutationKey: e.options.mutationKey,
        state: e.state,
        ...e.options.scope && {
            scope: e.options.scope
        },
        ...e.meta && {
            meta: e.meta
        }
    }
}
function sr(e, t, n) {
    let r = () => {
        let r = e.promise?.then(t).catch(e => n(e) ? Promise.reject(Error(`redacted`)) : Promise.reject(e));
        return r?.catch(k),
        r
    }
    ;
    return {
        dehydratedAt: Date.now(),
        state: {
            ...e.state,
            ...e.state.data !== void 0 && {
                data: t(e.state.data)
            }
        },
        queryKey: e.queryKey,
        queryHash: e.queryHash,
        ...e.state.status === `pending` && {
            promise: r()
        },
        ...e.meta && {
            meta: e.meta
        }
    }
}
function cr(e) {
    return e.state.isPaused
}
function lr(e) {
    return e.state.status === `success`
}
function ur(e) {
    return !0
}
function dr(e, t={}) {
    let n = t.shouldDehydrateMutation ?? e.getDefaultOptions().dehydrate?.shouldDehydrateMutation ?? cr
      , r = e.getMutationCache().getAll().flatMap(e => n(e) ? [or(e)] : [])
      , i = t.shouldDehydrateQuery ?? e.getDefaultOptions().dehydrate?.shouldDehydrateQuery ?? lr
      , a = t.shouldRedactErrors ?? e.getDefaultOptions().dehydrate?.shouldRedactErrors ?? ur
      , o = t.serializeData ?? e.getDefaultOptions().dehydrate?.serializeData ?? ar;
    return {
        mutations: r,
        queries: e.getQueryCache().getAll().flatMap(e => i(e) ? [sr(e, o, a)] : [])
    }
}
function fr(e, t, n) {
    if (typeof t != `object` || !t)
        return;
    let r = e.getMutationCache()
      , i = e.getQueryCache()
      , a = n?.defaultOptions?.deserializeData ?? e.getDefaultOptions().hydrate?.deserializeData ?? ar
      , o = t.mutations || []
      , s = t.queries || [];
    o.forEach( ({state: t, ...i}) => {
        r.build(e, {
            ...e.getDefaultOptions().hydrate?.mutations,
            ...n?.defaultOptions?.mutations,
            ...i
        }, t)
    }
    ),
    s.forEach( ({queryKey: t, state: r, queryHash: o, meta: s, promise: c, dehydratedAt: l}) => {
        let u = c ? ir(c) : void 0
          , d = r.data === void 0 ? u?.data : r.data
          , f = d === void 0 ? d : a(d)
          , p = i.get(o)
          , m = p?.state.status === `pending`
          , h = p?.state.fetchStatus === `fetching`;
        if (p) {
            let e = u && l !== void 0 && l > p.state.dataUpdatedAt;
            if (r.dataUpdatedAt > p.state.dataUpdatedAt || e) {
                let {fetchStatus: e, ...t} = r;
                p.setState({
                    ...t,
                    data: f
                })
            }
        } else
            p = i.build(e, {
                ...e.getDefaultOptions().hydrate?.queries,
                ...n?.defaultOptions?.queries,
                queryKey: t,
                queryHash: o,
                meta: s
            }, {
                ...r,
                data: f,
                fetchStatus: `idle`,
                status: f === void 0 ? r.status : `success`
            });
        c && !m && !h && (l === void 0 || l > p.state.dataUpdatedAt) && p.fetch(void 0, {
            initialPromise: Promise.resolve(c).then(a)
        }).catch(k)
    }
    )
}
var pr = jn;
function mr() {
    let e = []
      , t = 0
      , n = e => {
        e()
    }
      , r = e => {
        e()
    }
      , i = pr
      , a = r => {
        t ? e.push(r) : i( () => {
            n(r)
        }
        )
    }
      , o = () => {
        let t = e;
        e = [],
        t.length && i( () => {
            r( () => {
                t.forEach(e => {
                    n(e)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: e => {
            let n;
            t++;
            try {
                n = e()
            } finally {
                t--,
                t || o()
            }
            return n
        }
        ,
        batchCalls: e => (...t) => {
            a( () => {
                e(...t)
            }
            )
        }
        ,
        schedule: a,
        setNotifyFunction: e => {
            n = e
        }
        ,
        setBatchNotifyFunction: e => {
            r = e
        }
        ,
        setScheduler: e => {
            i = e
        }
    }
}
var M = mr()
  , hr = new class extends On {
    #e = !0;
    #t;
    #n;
    constructor() {
        super(),
        this.#n = e => {
            if (typeof window < `u` && window.addEventListener) {
                let t = () => e(!0)
                  , n = () => e(!1);
                return window.addEventListener(`online`, t, !1),
                window.addEventListener(`offline`, n, !1),
                () => {
                    window.removeEventListener(`online`, t),
                    window.removeEventListener(`offline`, n)
                }
            }
        }
    }
    onSubscribe() {
        this.#t || this.setEventListener(this.#n)
    }
    onUnsubscribe() {
        this.hasListeners() || (this.#t?.(),
        this.#t = void 0)
    }
    setEventListener(e) {
        this.#n = e,
        this.#t?.(),
        this.#t = e(this.setOnline.bind(this))
    }
    setOnline(e) {
        this.#e !== e && (this.#e = e,
        this.listeners.forEach(t => {
            t(e)
        }
        ))
    }
    isOnline() {
        return this.#e
    }
}
;
function gr(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function _r(e) {
    return (e ?? `online`) === `online` ? hr.isOnline() : !0
}
var vr = class extends Error {
    constructor(e) {
        super(`CancelledError`),
        this.revert = e?.revert,
        this.silent = e?.silent
    }
}
;
function yr(e) {
    return e instanceof vr
}
function br(e) {
    let t = !1, n = 0, r, i = rr(), a = () => i.status !== `pending`, o = t => {
        if (!a()) {
            let n = new vr(t);
            f(n),
            e.onCancel?.(n)
        }
    }
    , s = () => {
        t = !0
    }
    , c = () => {
        t = !1
    }
    , l = () => kn.isFocused() && (e.networkMode === `always` || hr.isOnline()) && e.canRun(), u = () => _r(e.networkMode) && e.canRun(), d = e => {
        a() || (r?.(),
        i.resolve(e))
    }
    , f = e => {
        a() || (r?.(),
        i.reject(e))
    }
    , p = () => new Promise(t => {
        r = e => {
            (a() || l()) && t(e)
        }
        ,
        e.onPause?.()
    }
    ).then( () => {
        r = void 0,
        a() || e.onContinue?.()
    }
    ), m = () => {
        if (a())
            return;
        let r, i = n === 0 ? e.initialPromise : void 0;
        try {
            r = i ?? e.fn()
        } catch (e) {
            r = Promise.reject(e)
        }
        Promise.resolve(r).then(d).catch(r => {
            if (a())
                return;
            let i = e.retry ?? (nr.isServer() ? 0 : 3)
              , o = e.retryDelay ?? gr
              , s = typeof o == `function` ? o(n, r) : o
              , c = i === !0 || typeof i == `number` && n < i || typeof i == `function` && i(n, r);
            if (t || !c) {
                f(r);
                return
            }
            n++,
            e.onFail?.(n, r),
            qn(s).then( () => l() ? void 0 : p()).then( () => {
                t ? f(r) : m()
            }
            )
        }
        )
    }
    ;
    return {
        promise: i,
        status: () => i.status,
        cancel: o,
        continue: () => (r?.(),
        i),
        cancelRetry: s,
        continueRetry: c,
        canStart: u,
        start: () => (u() ? m() : p().then(m),
        i)
    }
}
var xr = class {
    #e;
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        Pn(this.gcTime) && (this.#e = O.setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (nr.isServer() ? 1 / 0 : 300 * 1e3))
    }
    clearGcTimeout() {
        this.#e &&= (O.clearTimeout(this.#e),
        void 0)
    }
}
  , Sr = class extends xr {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    constructor(e) {
        super(),
        this.#o = !1,
        this.#a = e.defaultOptions,
        this.setOptions(e.options),
        this.observers = [],
        this.#r = e.client,
        this.#n = this.#r.getQueryCache(),
        this.queryKey = e.queryKey,
        this.queryHash = e.queryHash,
        this.#e = Tr(this.options),
        this.state = e.state ?? this.#e,
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        return this.#i?.promise
    }
    setOptions(e) {
        if (this.options = {
            ...this.#a,
            ...e
        },
        this.updateGcTime(this.options.gcTime),
        this.state && this.state.data === void 0) {
            let e = Tr(this.options);
            e.data !== void 0 && (this.setState(wr(e.data, e.dataUpdatedAt)),
            this.#e = e)
        }
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === `idle` && this.#n.remove(this)
    }
    setData(e, t) {
        let n = Jn(this.state.data, e, this.options);
        return this.#c({
            data: n,
            type: `success`,
            dataUpdatedAt: t?.updatedAt,
            manual: t?.manual
        }),
        n
    }
    setState(e, t) {
        this.#c({
            type: `setState`,
            state: e,
            setStateOptions: t
        })
    }
    cancel(e) {
        let t = this.#i?.promise;
        return this.#i?.cancel(e),
        t ? t.then(k).catch(k) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    get resetState() {
        return this.#e
    }
    reset() {
        this.destroy(),
        this.setState(this.resetState)
    }
    isActive() {
        return this.observers.some(e => A(e.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Qn || !this.isFetched()
    }
    isFetched() {
        return this.state.dataUpdateCount + this.state.errorUpdateCount > 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(e => In(e.options.staleTime, this) === `static`) : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(e => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(e=0) {
        return this.state.data === void 0 ? !0 : e === `static` ? !1 : this.state.isInvalidated ? !0 : !Fn(this.state.dataUpdatedAt, e)
    }
    onFocus() {
        this.observers.find(e => e.shouldFetchOnWindowFocus())?.refetch({
            cancelRefetch: !1
        }),
        this.#i?.continue()
    }
    onOnline() {
        this.observers.find(e => e.shouldFetchOnReconnect())?.refetch({
            cancelRefetch: !1
        }),
        this.#i?.continue()
    }
    addObserver(e) {
        this.observers.includes(e) || (this.observers.push(e),
        this.clearGcTimeout(),
        this.#n.notify({
            type: `observerAdded`,
            query: this,
            observer: e
        }))
    }
    removeObserver(e) {
        this.observers.includes(e) && (this.observers = this.observers.filter(t => t !== e),
        this.observers.length || (this.#i && (this.#o || this.#s() ? this.#i.cancel({
            revert: !0
        }) : this.#i.cancelRetry()),
        this.scheduleGc()),
        this.#n.notify({
            type: `observerRemoved`,
            query: this,
            observer: e
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    #s() {
        return this.state.fetchStatus === `paused` && this.state.status === `pending`
    }
    invalidate() {
        this.state.isInvalidated || this.#c({
            type: `invalidate`
        })
    }
    async fetch(e, t) {
        if (this.state.fetchStatus !== `idle` && this.#i?.status() !== `rejected`) {
            if (this.state.data !== void 0 && t?.cancelRefetch)
                this.cancel({
                    silent: !0
                });
            else if (this.#i)
                return this.#i.continueRetry(),
                this.#i.promise
        }
        if (e && this.setOptions(e),
        !this.options.queryFn) {
            let e = this.observers.find(e => e.options.queryFn);
            e && this.setOptions(e.options)
        }
        let n = new AbortController
          , r = e => {
            Object.defineProperty(e, "signal", {
                enumerable: !0,
                get: () => (this.#o = !0,
                n.signal)
            })
        }
          , i = () => {
            let e = $n(this.options, t)
              , n = ( () => {
                let e = {
                    client: this.#r,
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return r(e),
                e
            }
            )();
            return this.#o = !1,
            this.options.persister ? this.options.persister(e, n, this) : e(n)
        }
          , a = ( () => {
            let e = {
                fetchOptions: t,
                options: this.options,
                queryKey: this.queryKey,
                client: this.#r,
                state: this.state,
                fetchFn: i
            };
            return r(e),
            e
        }
        )();
        this.options.behavior?.onFetch(a, this),
        this.#t = this.state,
        (this.state.fetchStatus === `idle` || this.state.fetchMeta !== a.fetchOptions?.meta) && this.#c({
            type: `fetch`,
            meta: a.fetchOptions?.meta
        }),
        this.#i = br({
            initialPromise: t?.initialPromise,
            fn: a.fetchFn,
            onCancel: e => {
                e instanceof vr && e.revert && this.setState({
                    ...this.#t,
                    fetchStatus: `idle`
                }),
                n.abort()
            }
            ,
            onFail: (e, t) => {
                this.#c({
                    type: `failed`,
                    failureCount: e,
                    error: t
                })
            }
            ,
            onPause: () => {
                this.#c({
                    type: `pause`
                })
            }
            ,
            onContinue: () => {
                this.#c({
                    type: `continue`
                })
            }
            ,
            retry: a.options.retry,
            retryDelay: a.options.retryDelay,
            networkMode: a.options.networkMode,
            canRun: () => !0
        });
        try {
            let e = await this.#i.start();
            if (e === void 0)
                throw Error(`${this.queryHash} data is undefined`);
            return this.setData(e),
            this.#n.config.onSuccess?.(e, this),
            this.#n.config.onSettled?.(e, this.state.error, this),
            e
        } catch (e) {
            if (e instanceof vr) {
                if (e.silent)
                    return this.#i.promise;
                if (e.revert) {
                    if (this.state.data === void 0)
                        throw e;
                    return this.state.data
                }
            }
            throw this.#c({
                type: `error`,
                error: e
            }),
            this.#n.config.onError?.(e, this),
            this.#n.config.onSettled?.(this.state.data, e, this),
            e
        } finally {
            this.scheduleGc()
        }
    }
    #c(e) {
        let t = t => {
            switch (e.type) {
            case `failed`:
                return {
                    ...t,
                    fetchFailureCount: e.failureCount,
                    fetchFailureReason: e.error
                };
            case `pause`:
                return {
                    ...t,
                    fetchStatus: `paused`
                };
            case `continue`:
                return {
                    ...t,
                    fetchStatus: `fetching`
                };
            case `fetch`:
                return {
                    ...t,
                    ...Cr(t.data, this.options),
                    fetchMeta: e.meta ?? null
                };
            case `success`:
                let n = {
                    ...t,
                    ...wr(e.data, e.dataUpdatedAt),
                    dataUpdateCount: t.dataUpdateCount + 1,
                    ...!e.manual && {
                        fetchStatus: `idle`,
                        fetchFailureCount: 0,
                        fetchFailureReason: null
                    }
                };
                return this.#t = e.manual ? n : void 0,
                n;
            case `error`:
                let r = e.error;
                return {
                    ...t,
                    error: r,
                    errorUpdateCount: t.errorUpdateCount + 1,
                    errorUpdatedAt: Date.now(),
                    fetchFailureCount: t.fetchFailureCount + 1,
                    fetchFailureReason: r,
                    fetchStatus: `idle`,
                    status: `error`,
                    isInvalidated: !0
                };
            case `invalidate`:
                return {
                    ...t,
                    isInvalidated: !0
                };
            case `setState`:
                return {
                    ...t,
                    ...e.state
                }
            }
        }
        ;
        this.state = t(this.state),
        M.batch( () => {
            this.observers.forEach(e => {
                e.onQueryUpdate()
            }
            ),
            this.#n.notify({
                query: this,
                type: `updated`,
                action: e
            })
        }
        )
    }
}
;
function Cr(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: _r(t.networkMode) ? `fetching` : `paused`,
        ...e === void 0 && {
            error: null,
            status: `pending`
        }
    }
}
function wr(e, t) {
    return {
        data: e,
        dataUpdatedAt: t ?? Date.now(),
        error: null,
        isInvalidated: !1,
        status: `success`
    }
}
function Tr(e) {
    let t = typeof e.initialData == `function` ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == `function` ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? `success` : `pending`,
        fetchStatus: `idle`
    }
}
var Er = class extends On {
    constructor(e, t) {
        super(),
        this.options = t,
        this.#e = e,
        this.#s = null,
        this.#o = rr(),
        this.bindMethods(),
        this.setOptions(t)
    }
    #e;
    #t = void 0;
    #n = void 0;
    #r = void 0;
    #i;
    #a;
    #o;
    #s;
    #c;
    #l;
    #u;
    #d;
    #f;
    #p;
    #m = new Set;
    bindMethods() {
        this.refetch = this.refetch.bind(this)
    }
    onSubscribe() {
        this.listeners.size === 1 && (this.#t.addObserver(this),
        Or(this.#t, this.options) ? this.#h() : this.updateResult(),
        this.#y())
    }
    onUnsubscribe() {
        this.hasListeners() || this.destroy()
    }
    shouldFetchOnReconnect() {
        return kr(this.#t, this.options, this.options.refetchOnReconnect)
    }
    shouldFetchOnWindowFocus() {
        return kr(this.#t, this.options, this.options.refetchOnWindowFocus)
    }
    destroy() {
        this.listeners = new Set,
        this.#b(),
        this.#x(),
        this.#t.removeObserver(this)
    }
    setOptions(e) {
        let t = this.options
          , n = this.#t;
        if (this.options = this.#e.defaultQueryOptions(e),
        this.options.enabled !== void 0 && typeof this.options.enabled != `boolean` && typeof this.options.enabled != `function` && typeof A(this.options.enabled, this.#t) != `boolean`)
            throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);
        this.#S(),
        this.#t.setOptions(this.options),
        t._defaulted && !Un(this.options, t) && this.#e.getQueryCache().notify({
            type: `observerOptionsUpdated`,
            query: this.#t,
            observer: this
        });
        let r = this.hasListeners();
        r && Ar(this.#t, n, this.options, t) && this.#h(),
        this.updateResult(),
        r && (this.#t !== n || A(this.options.enabled, this.#t) !== A(t.enabled, this.#t) || In(this.options.staleTime, this.#t) !== In(t.staleTime, this.#t)) && this.#g();
        let i = this.#_();
        r && (this.#t !== n || A(this.options.enabled, this.#t) !== A(t.enabled, this.#t) || i !== this.#p) && this.#v(i)
    }
    getOptimisticResult(e) {
        let t = this.#e.getQueryCache().build(this.#e, e)
          , n = this.createResult(t, e);
        return Mr(this, n) && (this.#r = n,
        this.#a = this.options,
        this.#i = this.#t.state),
        n
    }
    getCurrentResult() {
        return this.#r
    }
    trackResult(e, t) {
        return new Proxy(e,{
            get: (e, n) => (this.trackProp(n),
            t?.(n),
            n === `promise` && (this.trackProp(`data`),
            !this.options.experimental_prefetchInRender && this.#o.status === `pending` && this.#o.reject(Error(`experimental_prefetchInRender feature flag is not enabled`))),
            Reflect.get(e, n))
        })
    }
    trackProp(e) {
        this.#m.add(e)
    }
    getCurrentQuery() {
        return this.#t
    }
    refetch({...e}={}) {
        return this.fetch({
            ...e
        })
    }
    fetchOptimistic(e) {
        let t = this.#e.defaultQueryOptions(e)
          , n = this.#e.getQueryCache().build(this.#e, t);
        return n.fetch().then( () => this.createResult(n, t))
    }
    fetch(e) {
        return this.#h({
            ...e,
            cancelRefetch: e.cancelRefetch ?? !0
        }).then( () => (this.updateResult(),
        this.#r))
    }
    #h(e) {
        this.#S();
        let t = this.#t.fetch(this.options, e);
        return e?.throwOnError || (t = t.catch(k)),
        t
    }
    #g() {
        this.#b();
        let e = In(this.options.staleTime, this.#t);
        if (nr.isServer() || this.#r.isStale || !Pn(e))
            return;
        let t = Fn(this.#r.dataUpdatedAt, e) + 1;
        this.#d = O.setTimeout( () => {
            this.#r.isStale || this.updateResult()
        }
        , t)
    }
    #_() {
        return (typeof this.options.refetchInterval == `function` ? this.options.refetchInterval(this.#t) : this.options.refetchInterval) ?? !1
    }
    #v(e) {
        this.#x(),
        this.#p = e,
        !(nr.isServer() || A(this.options.enabled, this.#t) === !1 || !Pn(this.#p) || this.#p === 0) && (this.#f = O.setInterval( () => {
            (this.options.refetchIntervalInBackground || kn.isFocused()) && this.#h()
        }
        , this.#p))
    }
    #y() {
        this.#g(),
        this.#v(this.#_())
    }
    #b() {
        this.#d &&= (O.clearTimeout(this.#d),
        void 0)
    }
    #x() {
        this.#f &&= (O.clearInterval(this.#f),
        void 0)
    }
    createResult(e, t) {
        let n = this.#t, r = this.options, i = this.#r, a = this.#i, o = this.#a, s = e === n ? this.#n : e.state, {state: c} = e, l = {
            ...c
        }, u = !1, d;
        if (t._optimisticResults) {
            let i = this.hasListeners()
              , a = !i && Or(e, t)
              , o = i && Ar(e, n, t, r);
            (a || o) && (l = {
                ...l,
                ...Cr(c.data, e.options)
            }),
            t._optimisticResults === `isRestoring` && (l.fetchStatus = `idle`)
        }
        let {error: f, errorUpdatedAt: p, status: m} = l;
        d = l.data;
        let h = !1;
        if (t.placeholderData !== void 0 && d === void 0 && m === `pending`) {
            let e;
            i?.isPlaceholderData && t.placeholderData === o?.placeholderData ? (e = i.data,
            h = !0) : e = typeof t.placeholderData == `function` ? t.placeholderData(this.#u?.state.data, this.#u) : t.placeholderData,
            e !== void 0 && (m = `success`,
            d = Jn(i?.data, e, t),
            u = !0)
        }
        if (t.select && d !== void 0 && !h)
            if (i && d === a?.data && t.select === this.#c)
                d = this.#l;
            else
                try {
                    this.#c = t.select,
                    d = t.select(d),
                    d = Jn(i?.data, d, t),
                    this.#l = d,
                    this.#s = null
                } catch (e) {
                    this.#s = e
                }
        this.#s && (f = this.#s,
        d = this.#l,
        p = Date.now(),
        m = `error`);
        let g = l.fetchStatus === `fetching`
          , _ = m === `pending`
          , ee = m === `error`
          , v = _ && g
          , te = d !== void 0
          , y = {
            status: m,
            fetchStatus: l.fetchStatus,
            isPending: _,
            isSuccess: m === `success`,
            isError: ee,
            isInitialLoading: v,
            isLoading: v,
            data: d,
            dataUpdatedAt: l.dataUpdatedAt,
            error: f,
            errorUpdatedAt: p,
            failureCount: l.fetchFailureCount,
            failureReason: l.fetchFailureReason,
            errorUpdateCount: l.errorUpdateCount,
            isFetched: e.isFetched(),
            isFetchedAfterMount: l.dataUpdateCount > s.dataUpdateCount || l.errorUpdateCount > s.errorUpdateCount,
            isFetching: g,
            isRefetching: g && !_,
            isLoadingError: ee && !te,
            isPaused: l.fetchStatus === `paused`,
            isPlaceholderData: u,
            isRefetchError: ee && te,
            isStale: jr(e, t),
            refetch: this.refetch,
            promise: this.#o,
            isEnabled: A(t.enabled, e) !== !1
        };
        if (this.options.experimental_prefetchInRender) {
            let t = y.data !== void 0
              , r = y.status === `error` && !t
              , i = e => {
                r ? e.reject(y.error) : t && e.resolve(y.data)
            }
              , a = () => {
                i(this.#o = y.promise = rr())
            }
              , o = this.#o;
            switch (o.status) {
            case `pending`:
                e.queryHash === n.queryHash && i(o);
                break;
            case `fulfilled`:
                (r || y.data !== o.value) && a();
                break;
            case `rejected`:
                (!r || y.error !== o.reason) && a();
                break
            }
        }
        return y
    }
    updateResult() {
        let e = this.#r
          , t = this.createResult(this.#t, this.options);
        this.#i = this.#t.state,
        this.#a = this.options,
        this.#i.data !== void 0 && (this.#u = this.#t),
        !Un(t, e) && (this.#r = t,
        this.#C({
            listeners: ( () => {
                if (!e)
                    return !0;
                let {notifyOnChangeProps: t} = this.options
                  , n = typeof t == `function` ? t() : t;
                if (n === `all` || !n && !this.#m.size)
                    return !0;
                let r = new Set(n ?? this.#m);
                return this.options.throwOnError && r.add(`error`),
                Object.keys(this.#r).some(t => {
                    let n = t;
                    return this.#r[n] !== e[n] && r.has(n)
                }
                )
            }
            )()
        }))
    }
    #S() {
        let e = this.#e.getQueryCache().build(this.#e, this.options);
        if (e === this.#t)
            return;
        let t = this.#t;
        this.#t = e,
        this.#n = e.state,
        this.hasListeners() && (t?.removeObserver(this),
        e.addObserver(this))
    }
    onQueryUpdate() {
        this.updateResult(),
        this.hasListeners() && this.#y()
    }
    #C(e) {
        M.batch( () => {
            e.listeners && this.listeners.forEach(e => {
                e(this.#r)
            }
            ),
            this.#e.getQueryCache().notify({
                query: this.#t,
                type: `observerResultsUpdated`
            })
        }
        )
    }
}
;
function Dr(e, t) {
    return A(t.enabled, e) !== !1 && e.state.data === void 0 && !(e.state.status === `error` && t.retryOnMount === !1)
}
function Or(e, t) {
    return Dr(e, t) || e.state.data !== void 0 && kr(e, t, t.refetchOnMount)
}
function kr(e, t, n) {
    if (A(t.enabled, e) !== !1 && In(t.staleTime, e) !== `static`) {
        let r = typeof n == `function` ? n(e) : n;
        return r === `always` || r !== !1 && jr(e, t)
    }
    return !1
}
function Ar(e, t, n, r) {
    return (e !== t || A(r.enabled, e) === !1) && (!n.suspense || e.state.status !== `error`) && jr(e, n)
}
function jr(e, t) {
    return A(t.enabled, e) !== !1 && e.isStaleByTime(In(t.staleTime, e))
}
function Mr(e, t) {
    return !Un(e.getCurrentResult(), t)
}
function Nr(e) {
    return {
        onFetch: (t, n) => {
            let r = t.options
              , i = t.fetchOptions?.meta?.fetchMore?.direction
              , a = t.state.data?.pages || []
              , o = t.state.data?.pageParams || []
              , s = {
                pages: [],
                pageParams: []
            }
              , c = 0
              , l = async () => {
                let n = !1
                  , l = e => {
                    tr(e, () => t.signal, () => n = !0)
                }
                  , u = $n(t.options, t.fetchOptions)
                  , d = async (e, r, i) => {
                    if (n)
                        return Promise.reject();
                    if (r == null && e.pages.length)
                        return Promise.resolve(e);
                    let a = await u(( () => {
                        let e = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: r,
                            direction: i ? `backward` : `forward`,
                            meta: t.options.meta
                        };
                        return l(e),
                        e
                    }
                    )())
                      , {maxPages: o} = t.options
                      , s = i ? Zn : Xn;
                    return {
                        pages: s(e.pages, a, o),
                        pageParams: s(e.pageParams, r, o)
                    }
                }
                ;
                if (i && a.length) {
                    let e = i === `backward`
                      , t = e ? Fr : Pr
                      , n = {
                        pages: a,
                        pageParams: o
                    };
                    s = await d(n, t(r, n), e)
                } else {
                    let t = e ?? a.length;
                    do {
                        let e = c === 0 ? o[0] ?? r.initialPageParam : Pr(r, s);
                        if (c > 0 && e == null)
                            break;
                        s = await d(s, e),
                        c++
                    } while (c < t)
                }
                return s
            }
            ;
            t.options.persister ? t.fetchFn = () => t.options.persister?.(l, {
                client: t.client,
                queryKey: t.queryKey,
                meta: t.options.meta,
                signal: t.signal
            }, n) : t.fetchFn = l
        }
    }
}
function Pr(e, {pages: t, pageParams: n}) {
    let r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function Fr(e, {pages: t, pageParams: n}) {
    return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0
}
function Ir(e, t) {
    return t ? Pr(e, t) != null : !1
}
function Lr(e, t) {
    return !t || !e.getPreviousPageParam ? !1 : Fr(e, t) != null
}
var Rr = class extends Er {
    constructor(e, t) {
        super(e, t)
    }
    bindMethods() {
        super.bindMethods(),
        this.fetchNextPage = this.fetchNextPage.bind(this),
        this.fetchPreviousPage = this.fetchPreviousPage.bind(this)
    }
    setOptions(e) {
        super.setOptions({
            ...e,
            behavior: Nr()
        })
    }
    getOptimisticResult(e) {
        return e.behavior = Nr(),
        super.getOptimisticResult(e)
    }
    fetchNextPage(e) {
        return this.fetch({
            ...e,
            meta: {
                fetchMore: {
                    direction: `forward`
                }
            }
        })
    }
    fetchPreviousPage(e) {
        return this.fetch({
            ...e,
            meta: {
                fetchMore: {
                    direction: `backward`
                }
            }
        })
    }
    createResult(e, t) {
        let {state: n} = e
          , r = super.createResult(e, t)
          , {isFetching: i, isRefetching: a, isError: o, isRefetchError: s} = r
          , c = n.fetchMeta?.fetchMore?.direction
          , l = o && c === `forward`
          , u = i && c === `forward`
          , d = o && c === `backward`
          , f = i && c === `backward`;
        return {
            ...r,
            fetchNextPage: this.fetchNextPage,
            fetchPreviousPage: this.fetchPreviousPage,
            hasNextPage: Ir(t, n.data),
            hasPreviousPage: Lr(t, n.data),
            isFetchNextPageError: l,
            isFetchingNextPage: u,
            isFetchPreviousPageError: d,
            isFetchingPreviousPage: f,
            isRefetchError: s && !l && !d,
            isRefetching: a && !u && !f
        }
    }
}
  , zr = class extends xr {
    #e;
    #t;
    #n;
    #r;
    constructor(e) {
        super(),
        this.#e = e.client,
        this.mutationId = e.mutationId,
        this.#n = e.mutationCache,
        this.#t = [],
        this.state = e.state || Br(),
        this.setOptions(e.options),
        this.scheduleGc()
    }
    setOptions(e) {
        this.options = e,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(e) {
        this.#t.includes(e) || (this.#t.push(e),
        this.clearGcTimeout(),
        this.#n.notify({
            type: `observerAdded`,
            mutation: this,
            observer: e
        }))
    }
    removeObserver(e) {
        this.#t = this.#t.filter(t => t !== e),
        this.scheduleGc(),
        this.#n.notify({
            type: `observerRemoved`,
            mutation: this,
            observer: e
        })
    }
    optionalRemove() {
        this.#t.length || (this.state.status === `pending` ? this.scheduleGc() : this.#n.remove(this))
    }
    continue() {
        return this.#r?.continue() ?? this.execute(this.state.variables)
    }
    async execute(e) {
        let t = () => {
            this.#i({
                type: `continue`
            })
        }
          , n = {
            client: this.#e,
            meta: this.options.meta,
            mutationKey: this.options.mutationKey
        };
        this.#r = br({
            fn: () => this.options.mutationFn ? this.options.mutationFn(e, n) : Promise.reject(Error(`No mutationFn found`)),
            onFail: (e, t) => {
                this.#i({
                    type: `failed`,
                    failureCount: e,
                    error: t
                })
            }
            ,
            onPause: () => {
                this.#i({
                    type: `pause`
                })
            }
            ,
            onContinue: t,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => this.#n.canRun(this)
        });
        let r = this.state.status === `pending`
          , i = !this.#r.canStart();
        try {
            if (r)
                t();
            else {
                this.#i({
                    type: `pending`,
                    variables: e,
                    isPaused: i
                }),
                this.#n.config.onMutate && await this.#n.config.onMutate(e, this, n);
                let t = await this.options.onMutate?.(e, n);
                t !== this.state.context && this.#i({
                    type: `pending`,
                    context: t,
                    variables: e,
                    isPaused: i
                })
            }
            let a = await this.#r.start();
            return await this.#n.config.onSuccess?.(a, e, this.state.context, this, n),
            await this.options.onSuccess?.(a, e, this.state.context, n),
            await this.#n.config.onSettled?.(a, null, this.state.variables, this.state.context, this, n),
            await this.options.onSettled?.(a, null, e, this.state.context, n),
            this.#i({
                type: `success`,
                data: a
            }),
            a
        } catch (t) {
            try {
                await this.#n.config.onError?.(t, e, this.state.context, this, n)
            } catch (e) {
                Promise.reject(e)
            }
            try {
                await this.options.onError?.(t, e, this.state.context, n)
            } catch (e) {
                Promise.reject(e)
            }
            try {
                await this.#n.config.onSettled?.(void 0, t, this.state.variables, this.state.context, this, n)
            } catch (e) {
                Promise.reject(e)
            }
            try {
                await this.options.onSettled?.(void 0, t, e, this.state.context, n)
            } catch (e) {
                Promise.reject(e)
            }
            throw this.#i({
                type: `error`,
                error: t
            }),
            t
        } finally {
            this.#n.runNext(this)
        }
    }
    #i(e) {
        let t = t => {
            switch (e.type) {
            case `failed`:
                return {
                    ...t,
                    failureCount: e.failureCount,
                    failureReason: e.error
                };
            case `pause`:
                return {
                    ...t,
                    isPaused: !0
                };
            case `continue`:
                return {
                    ...t,
                    isPaused: !1
                };
            case `pending`:
                return {
                    ...t,
                    context: e.context,
                    data: void 0,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    isPaused: e.isPaused,
                    status: `pending`,
                    variables: e.variables,
                    submittedAt: Date.now()
                };
            case `success`:
                return {
                    ...t,
                    data: e.data,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    status: `success`,
                    isPaused: !1
                };
            case `error`:
                return {
                    ...t,
                    data: void 0,
                    error: e.error,
                    failureCount: t.failureCount + 1,
                    failureReason: e.error,
                    isPaused: !1,
                    status: `error`
                }
            }
        }
        ;
        this.state = t(this.state),
        M.batch( () => {
            this.#t.forEach(t => {
                t.onMutationUpdate(e)
            }
            ),
            this.#n.notify({
                mutation: this,
                type: `updated`,
                action: e
            })
        }
        )
    }
}
;
function Br() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: `idle`,
        variables: void 0,
        submittedAt: 0
    }
}
var Vr = class extends On {
    constructor(e={}) {
        super(),
        this.config = e,
        this.#e = new Set,
        this.#t = new Map,
        this.#n = 0
    }
    #e;
    #t;
    #n;
    build(e, t, n) {
        let r = new zr({
            client: e,
            mutationCache: this,
            mutationId: ++this.#n,
            options: e.defaultMutationOptions(t),
            state: n
        });
        return this.add(r),
        r
    }
    add(e) {
        this.#e.add(e);
        let t = Hr(e);
        if (typeof t == `string`) {
            let n = this.#t.get(t);
            n ? n.push(e) : this.#t.set(t, [e])
        }
        this.notify({
            type: `added`,
            mutation: e
        })
    }
    remove(e) {
        if (this.#e.delete(e)) {
            let t = Hr(e);
            if (typeof t == `string`) {
                let n = this.#t.get(t);
                if (n)
                    if (n.length > 1) {
                        let t = n.indexOf(e);
                        t !== -1 && n.splice(t, 1)
                    } else
                        n[0] === e && this.#t.delete(t)
            }
        }
        this.notify({
            type: `removed`,
            mutation: e
        })
    }
    canRun(e) {
        let t = Hr(e);
        if (typeof t == `string`) {
            let n = this.#t.get(t)?.find(e => e.state.status === `pending`);
            return !n || n === e
        } else
            return !0
    }
    runNext(e) {
        let t = Hr(e);
        return typeof t == `string` ? (this.#t.get(t)?.find(t => t !== e && t.state.isPaused))?.continue() ?? Promise.resolve() : Promise.resolve()
    }
    clear() {
        M.batch( () => {
            this.#e.forEach(e => {
                this.notify({
                    type: `removed`,
                    mutation: e
                })
            }
            ),
            this.#e.clear(),
            this.#t.clear()
        }
        )
    }
    getAll() {
        return Array.from(this.#e)
    }
    find(e) {
        let t = {
            exact: !0,
            ...e
        };
        return this.getAll().find(e => Rn(t, e))
    }
    findAll(e={}) {
        return this.getAll().filter(t => Rn(e, t))
    }
    notify(e) {
        M.batch( () => {
            this.listeners.forEach(t => {
                t(e)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        let e = this.getAll().filter(e => e.state.isPaused);
        return M.batch( () => Promise.all(e.map(e => e.continue().catch(k))))
    }
}
;
function Hr(e) {
    return e.options.scope?.id
}
var Ur = class extends On {
    #e;
    #t = void 0;
    #n;
    #r;
    constructor(e, t) {
        super(),
        this.#e = e,
        this.setOptions(t),
        this.bindMethods(),
        this.#i()
    }
    bindMethods() {
        this.mutate = this.mutate.bind(this),
        this.reset = this.reset.bind(this)
    }
    setOptions(e) {
        let t = this.options;
        this.options = this.#e.defaultMutationOptions(e),
        Un(this.options, t) || this.#e.getMutationCache().notify({
            type: `observerOptionsUpdated`,
            mutation: this.#n,
            observer: this
        }),
        t?.mutationKey && this.options.mutationKey && j(t.mutationKey) !== j(this.options.mutationKey) ? this.reset() : this.#n?.state.status === `pending` && this.#n.setOptions(this.options)
    }
    onUnsubscribe() {
        this.hasListeners() || this.#n?.removeObserver(this)
    }
    onMutationUpdate(e) {
        this.#i(),
        this.#a(e)
    }
    getCurrentResult() {
        return this.#t
    }
    reset() {
        this.#n?.removeObserver(this),
        this.#n = void 0,
        this.#i(),
        this.#a()
    }
    mutate(e, t) {
        return this.#r = t,
        this.#n?.removeObserver(this),
        this.#n = this.#e.getMutationCache().build(this.#e, this.options),
        this.#n.addObserver(this),
        this.#n.execute(e)
    }
    #i() {
        let e = this.#n?.state ?? Br();
        this.#t = {
            ...e,
            isPending: e.status === `pending`,
            isSuccess: e.status === `success`,
            isError: e.status === `error`,
            isIdle: e.status === `idle`,
            mutate: this.mutate,
            reset: this.reset
        }
    }
    #a(e) {
        M.batch( () => {
            if (this.#r && this.hasListeners()) {
                let t = this.#t.variables
                  , n = this.#t.context
                  , r = {
                    client: this.#e,
                    meta: this.options.meta,
                    mutationKey: this.options.mutationKey
                };
                if (e?.type === `success`) {
                    try {
                        this.#r.onSuccess?.(e.data, t, n, r)
                    } catch (e) {
                        Promise.reject(e)
                    }
                    try {
                        this.#r.onSettled?.(e.data, null, t, n, r)
                    } catch (e) {
                        Promise.reject(e)
                    }
                } else if (e?.type === `error`) {
                    try {
                        this.#r.onError?.(e.error, t, n, r)
                    } catch (e) {
                        Promise.reject(e)
                    }
                    try {
                        this.#r.onSettled?.(void 0, e.error, t, n, r)
                    } catch (e) {
                        Promise.reject(e)
                    }
                }
            }
            this.listeners.forEach(e => {
                e(this.#t)
            }
            )
        }
        )
    }
}
;
function Wr(e, t) {
    let n = new Set(t);
    return e.filter(e => !n.has(e))
}
function Gr(e, t, n) {
    let r = e.slice(0);
    return r[t] = n,
    r
}
var Kr = class extends On {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    #c;
    #l = [];
    constructor(e, t, n) {
        super(),
        this.#e = e,
        this.#r = n,
        this.#n = [],
        this.#i = [],
        this.#t = [],
        this.setQueries(t)
    }
    onSubscribe() {
        this.listeners.size === 1 && this.#i.forEach(e => {
            e.subscribe(t => {
                this.#p(e, t)
            }
            )
        }
        )
    }
    onUnsubscribe() {
        this.listeners.size || this.destroy()
    }
    destroy() {
        this.listeners = new Set,
        this.#i.forEach(e => {
            e.destroy()
        }
        )
    }
    setQueries(e, t) {
        this.#n = e,
        this.#r = t,
        M.batch( () => {
            let e = this.#i
              , t = this.#f(this.#n);
            t.forEach(e => e.observer.setOptions(e.defaultedQueryOptions));
            let n = t.map(e => e.observer)
              , r = n.map(e => e.getCurrentResult())
              , i = e.length !== n.length
              , a = n.some( (t, n) => t !== e[n])
              , o = i || a
              , s = o ? !0 : r.some( (e, t) => {
                let n = this.#t[t];
                return !n || !Un(e, n)
            }
            );
            !o && !s || (o && (this.#l = t,
            this.#i = n),
            this.#t = r,
            this.hasListeners() && (o && (Wr(e, n).forEach(e => {
                e.destroy()
            }
            ),
            Wr(n, e).forEach(e => {
                e.subscribe(t => {
                    this.#p(e, t)
                }
                )
            }
            )),
            this.#m()))
        }
        )
    }
    getCurrentResult() {
        return this.#t
    }
    getQueries() {
        return this.#i.map(e => e.getCurrentQuery())
    }
    getObservers() {
        return this.#i
    }
    getOptimisticResult(e, t) {
        let n = this.#f(e)
          , r = n.map(e => e.observer.getOptimisticResult(e.defaultedQueryOptions))
          , i = n.map(e => e.defaultedQueryOptions.queryHash);
        return [r, e => this.#d(e ?? r, t, i), () => this.#u(r, n)]
    }
    #u(e, t) {
        return t.map( (n, r) => {
            let i = e[r];
            return n.defaultedQueryOptions.notifyOnChangeProps ? i : n.observer.trackResult(i, e => {
                t.forEach(t => {
                    t.observer.trackProp(e)
                }
                )
            }
            )
        }
        )
    }
    #d(e, t, n) {
        if (t) {
            let r = this.#c
              , i = n !== void 0 && r !== void 0 && (r.length !== n.length || n.some( (e, t) => e !== r[t]));
            return (!this.#a || this.#t !== this.#s || i || t !== this.#o) && (this.#o = t,
            this.#s = this.#t,
            n !== void 0 && (this.#c = n),
            this.#a = Hn(this.#a, t(e))),
            this.#a
        }
        return e
    }
    #f(e) {
        let t = new Map;
        this.#i.forEach(e => {
            let n = e.options.queryHash;
            if (!n)
                return;
            let r = t.get(n);
            r ? r.push(e) : t.set(n, [e])
        }
        );
        let n = [];
        return e.forEach(e => {
            let r = this.#e.defaultQueryOptions(e)
              , i = t.get(r.queryHash)?.shift() ?? new Er(this.#e,r);
            n.push({
                defaultedQueryOptions: r,
                observer: i
            })
        }
        ),
        n
    }
    #p(e, t) {
        let n = this.#i.indexOf(e);
        n !== -1 && (this.#t = Gr(this.#t, n, t),
        this.#m())
    }
    #m() {
        if (this.hasListeners()) {
            let e = this.#a
              , t = this.#u(this.#t, this.#l);
            e !== this.#d(t, this.#r?.combine) && M.batch( () => {
                this.listeners.forEach(e => {
                    e(this.#t)
                }
                )
            }
            )
        }
    }
}
  , qr = class extends On {
    constructor(e={}) {
        super(),
        this.config = e,
        this.#e = new Map
    }
    #e;
    build(e, t, n) {
        let r = t.queryKey
          , i = t.queryHash ?? zn(r, t)
          , a = this.get(i);
        return a || (a = new Sr({
            client: e,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r)
        }),
        this.add(a)),
        a
    }
    add(e) {
        this.#e.has(e.queryHash) || (this.#e.set(e.queryHash, e),
        this.notify({
            type: `added`,
            query: e
        }))
    }
    remove(e) {
        let t = this.#e.get(e.queryHash);
        t && (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({
            type: `removed`,
            query: e
        }))
    }
    clear() {
        M.batch( () => {
            this.getAll().forEach(e => {
                this.remove(e)
            }
            )
        }
        )
    }
    get(e) {
        return this.#e.get(e)
    }
    getAll() {
        return [...this.#e.values()]
    }
    find(e) {
        let t = {
            exact: !0,
            ...e
        };
        return this.getAll().find(e => Ln(t, e))
    }
    findAll(e={}) {
        let t = this.getAll();
        return Object.keys(e).length > 0 ? t.filter(t => Ln(e, t)) : t
    }
    notify(e) {
        M.batch( () => {
            this.listeners.forEach(t => {
                t(e)
            }
            )
        }
        )
    }
    onFocus() {
        M.batch( () => {
            this.getAll().forEach(e => {
                e.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        M.batch( () => {
            this.getAll().forEach(e => {
                e.onOnline()
            }
            )
        }
        )
    }
}
  , Jr = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    constructor(e={}) {
        this.#e = e.queryCache || new qr,
        this.#t = e.mutationCache || new Vr,
        this.#n = e.defaultOptions || {},
        this.#r = new Map,
        this.#i = new Map,
        this.#a = 0
    }
    mount() {
        this.#a++,
        this.#a === 1 && (this.#o = kn.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            this.#e.onFocus())
        }
        ),
        this.#s = hr.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            this.#e.onOnline())
        }
        ))
    }
    unmount() {
        this.#a--,
        this.#a === 0 && (this.#o?.(),
        this.#o = void 0,
        this.#s?.(),
        this.#s = void 0)
    }
    isFetching(e) {
        return this.#e.findAll({
            ...e,
            fetchStatus: `fetching`
        }).length
    }
    isMutating(e) {
        return this.#t.findAll({
            ...e,
            status: `pending`
        }).length
    }
    getQueryData(e) {
        let t = this.defaultQueryOptions({
            queryKey: e
        });
        return this.#e.get(t.queryHash)?.state.data
    }
    ensureQueryData(e) {
        let t = this.defaultQueryOptions(e)
          , n = this.#e.build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(In(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return this.#e.findAll(e).map( ({queryKey: e, state: t}) => [e, t.data])
    }
    setQueryData(e, t, n) {
        let r = this.defaultQueryOptions({
            queryKey: e
        })
          , i = this.#e.get(r.queryHash)?.state.data
          , a = Nn(t, i);
        if (a !== void 0)
            return this.#e.build(this, r).setData(a, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return M.batch( () => this.#e.findAll(e).map( ({queryKey: e}) => [e, this.setQueryData(e, t, n)]))
    }
    getQueryState(e) {
        let t = this.defaultQueryOptions({
            queryKey: e
        });
        return this.#e.get(t.queryHash)?.state
    }
    removeQueries(e) {
        let t = this.#e;
        M.batch( () => {
            t.findAll(e).forEach(e => {
                t.remove(e)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        let n = this.#e;
        return M.batch( () => (n.findAll(e).forEach(e => {
            e.reset()
        }
        ),
        this.refetchQueries({
            type: `active`,
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        let n = {
            revert: !0,
            ...t
        }
          , r = M.batch( () => this.#e.findAll(e).map(e => e.cancel(n)));
        return Promise.all(r).then(k).catch(k)
    }
    invalidateQueries(e, t={}) {
        return M.batch( () => (this.#e.findAll(e).forEach(e => {
            e.invalidate()
        }
        ),
        e?.refetchType === `none` ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: e?.refetchType ?? e?.type ?? `active`
        }, t)))
    }
    refetchQueries(e, t={}) {
        let n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = M.batch( () => this.#e.findAll(e).filter(e => !e.isDisabled() && !e.isStatic()).map(e => {
            let t = e.fetch(void 0, n);
            return n.throwOnError || (t = t.catch(k)),
            e.state.fetchStatus === `paused` ? Promise.resolve() : t
        }
        ));
        return Promise.all(r).then(k)
    }
    fetchQuery(e) {
        let t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        let n = this.#e.build(this, t);
        return n.isStaleByTime(In(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(k).catch(k)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = Nr(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(k).catch(k)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = Nr(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return hr.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return this.#e
    }
    getMutationCache() {
        return this.#t
    }
    getDefaultOptions() {
        return this.#n
    }
    setDefaultOptions(e) {
        this.#n = e
    }
    setQueryDefaults(e, t) {
        this.#r.set(j(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        let t = [...this.#r.values()]
          , n = {};
        return t.forEach(t => {
            Bn(e, t.queryKey) && Object.assign(n, t.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        this.#i.set(j(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        let t = [...this.#i.values()]
          , n = {};
        return t.forEach(t => {
            Bn(e, t.mutationKey) && Object.assign(n, t.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        let t = {
            ...this.#n.queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash ||= zn(t.queryKey, t),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== `always`),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
        t.queryFn === Qn && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e?._defaulted ? e : {
            ...this.#n.mutations,
            ...e?.mutationKey && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        this.#e.clear(),
        this.#t.clear()
    }
}
;
function Yr({streamFn: e, refetchMode: t=`reset`, reducer: n= (e, t) => Xn(e, t), initialValue: r=[]}) {
    return async i => {
        let a = i.client.getQueryCache().find({
            queryKey: i.queryKey,
            exact: !0
        })
          , o = !!a && a.isFetched();
        o && t === `reset` && a.setState({
            ...a.resetState,
            fetchStatus: `fetching`
        });
        let s = r
          , c = !1
          , l = await e(tr({
            client: i.client,
            meta: i.meta,
            queryKey: i.queryKey,
            pageParam: i.pageParam,
            direction: i.direction
        }, () => i.signal, () => c = !0))
          , u = o && t === `replace`;
        for await(let e of l) {
            if (c)
                break;
            u ? s = n(s, e) : i.client.setQueryData(i.queryKey, t => n(t === void 0 ? r : t, e))
        }
        return u && !c && i.client.setQueryData(i.queryKey, s),
        i.client.getQueryData(i.queryKey) ?? r
    }
}
var Xr = Symbol(`dataTagSymbol`)
  , Zr = Symbol(`dataTagErrorSymbol`)
  , Qr = Symbol(`unsetMarker`)
  , N = e(i(), 1)
  , $r = r()
  , ei = N.createContext(void 0)
  , P = e => {
    let t = N.useContext(ei);
    if (e)
        return e;
    if (!t)
        throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t
}
  , ti = ({client: e, children: t}) => (N.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
(0,
$r.jsx)(ei.Provider, {
    value: e,
    children: t
}))
  , ni = N.createContext(!1)
  , ri = () => N.useContext(ni)
  , ii = ni.Provider;
function ai() {
    let e = !1;
    return {
        clearReset: () => {
            e = !1
        }
        ,
        reset: () => {
            e = !0
        }
        ,
        isReset: () => e
    }
}
var oi = N.createContext(ai())
  , si = () => N.useContext(oi)
  , ci = ({children: e}) => {
    let[t] = N.useState( () => ai());
    return (0,
    $r.jsx)(oi.Provider, {
        value: t,
        children: typeof e == `function` ? e(t) : e
    })
}
  , li = (e, t, n) => {
    let r = n?.state.error && typeof e.throwOnError == `function` ? er(e.throwOnError, [n.state.error, n]) : e.throwOnError;
    (e.suspense || e.experimental_prefetchInRender || r) && (t.isReset() || (e.retryOnMount = !1))
}
  , ui = e => {
    N.useEffect( () => {
        e.clearReset()
    }
    , [e])
}
  , di = ({result: e, errorResetBoundary: t, throwOnError: n, query: r, suspense: i}) => e.isError && !t.isReset() && !e.isFetching && r && (i && e.data === void 0 || er(n, [e.error, r]))
  , fi = (e, t) => t.state.data === void 0
  , pi = e => {
    if (e.suspense) {
        let t = 1e3
          , n = e => e === `static` ? e : Math.max(e ?? t, t)
          , r = e.staleTime;
        e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r),
        typeof e.gcTime == `number` && (e.gcTime = Math.max(e.gcTime, t))
    }
}
  , mi = (e, t) => e.isLoading && e.isFetching && !t
  , hi = (e, t) => e?.suspense && t.isPending
  , gi = (e, t, n) => t.fetchOptimistic(e).catch( () => {
    n.clearReset()
}
);
function _i({queries: e, ...t}, n) {
    let r = P(n)
      , i = ri()
      , a = si()
      , o = N.useMemo( () => e.map(e => {
        let t = r.defaultQueryOptions(e);
        return t._optimisticResults = i ? `isRestoring` : `optimistic`,
        t
    }
    ), [e, r, i]);
    o.forEach(e => {
        pi(e),
        li(e, a, r.getQueryCache().get(e.queryHash))
    }
    ),
    ui(a);
    let[s] = N.useState( () => new Kr(r,o,t))
      , [c,l,u] = s.getOptimisticResult(o, t.combine)
      , d = !i && t.subscribed !== !1;
    N.useSyncExternalStore(N.useCallback(e => d ? s.subscribe(M.batchCalls(e)) : k, [s, d]), () => s.getCurrentResult(), () => s.getCurrentResult()),
    N.useEffect( () => {
        s.setQueries(o, t)
    }
    , [o, t, s]);
    let f = c.some( (e, t) => hi(o[t], e)) ? c.flatMap( (e, t) => {
        let n = o[t];
        return n && hi(n, e) ? gi(n, new Er(r,n), a) : []
    }
    ) : [];
    if (f.length > 0)
        throw Promise.all(f);
    let p = c.find( (e, t) => {
        let n = o[t];
        return n && di({
            result: e,
            errorResetBoundary: a,
            throwOnError: n.throwOnError,
            query: r.getQueryCache().get(n.queryHash),
            suspense: n.suspense
        })
    }
    );
    if (p?.error)
        throw p.error;
    return l(u())
}
function vi(e, t, n) {
    let r = ri()
      , i = si()
      , a = P(n)
      , o = a.defaultQueryOptions(e);
    a.getDefaultOptions().queries?._experimental_beforeQuery?.(o);
    let s = a.getQueryCache().get(o.queryHash);
    o._optimisticResults = r ? `isRestoring` : `optimistic`,
    pi(o),
    li(o, i, s),
    ui(i);
    let c = !a.getQueryCache().get(o.queryHash)
      , [l] = N.useState( () => new t(a,o))
      , u = l.getOptimisticResult(o)
      , d = !r && e.subscribed !== !1;
    if (N.useSyncExternalStore(N.useCallback(e => {
        let t = d ? l.subscribe(M.batchCalls(e)) : k;
        return l.updateResult(),
        t
    }
    , [l, d]), () => l.getCurrentResult(), () => l.getCurrentResult()),
    N.useEffect( () => {
        l.setOptions(o)
    }
    , [o, l]),
    hi(o, u))
        throw gi(o, l, i);
    if (di({
        result: u,
        errorResetBoundary: i,
        throwOnError: o.throwOnError,
        query: s,
        suspense: o.suspense
    }))
        throw u.error;
    return a.getDefaultOptions().queries?._experimental_afterQuery?.(o, u),
    o.experimental_prefetchInRender && !nr.isServer() && mi(u, r) && (c ? gi(o, l, i) : s?.promise)?.catch(k).finally( () => {
        l.updateResult()
    }
    ),
    o.notifyOnChangeProps ? u : l.trackResult(u)
}
function yi(e, t) {
    return vi(e, Er, t)
}
function bi(e, t) {
    return vi({
        ...e,
        enabled: !0,
        suspense: !0,
        throwOnError: fi,
        placeholderData: void 0
    }, Er, t)
}
function xi(e, t) {
    return vi({
        ...e,
        enabled: !0,
        suspense: !0,
        throwOnError: fi
    }, Rr, t)
}
function Si(e, t) {
    return _i({
        ...e,
        queries: e.queries.map(e => ({
            ...e,
            suspense: !0,
            throwOnError: fi,
            enabled: !0,
            placeholderData: void 0
        }))
    }, t)
}
function Ci(e, t) {
    let n = P(t);
    n.getQueryState(e.queryKey) || n.prefetchQuery(e)
}
function wi(e, t) {
    let n = P(t);
    n.getQueryState(e.queryKey) || n.prefetchInfiniteQuery(e)
}
function Ti(e) {
    return e
}
function Ei(e) {
    return e
}
var Di = ({children: e, options: t={}, state: n, queryClient: r}) => {
    let i = P(r)
      , a = N.useRef(t);
    N.useEffect( () => {
        a.current = t
    }
    );
    let o = N.useMemo( () => {
        if (n) {
            if (typeof n != `object`)
                return;
            let e = i.getQueryCache()
              , t = n.queries || []
              , r = []
              , o = [];
            for (let n of t) {
                let t = e.get(n.queryHash);
                t ? (n.state.dataUpdatedAt > t.state.dataUpdatedAt || n.promise && t.state.status !== `pending` && t.state.fetchStatus !== `fetching` && n.dehydratedAt !== void 0 && n.dehydratedAt > t.state.dataUpdatedAt) && o.push(n) : r.push(n)
            }
            if (r.length > 0 && fr(i, {
                queries: r
            }, a.current),
            o.length > 0)
                return o
        }
    }
    , [i, n]);
    return N.useEffect( () => {
        o && fr(i, {
            queries: o
        }, a.current)
    }
    , [i, o]),
    e
}
;
function Oi(e, t) {
    let n = P(t)
      , r = n.getQueryCache();
    return N.useSyncExternalStore(N.useCallback(e => r.subscribe(M.batchCalls(e)), [r]), () => n.isFetching(e), () => n.isFetching(e))
}
function ki(e, t) {
    let n = P(t);
    return ji({
        filters: {
            ...e,
            status: `pending`
        }
    }, n).length
}
function Ai(e, t) {
    return e.findAll(t.filters).map(e => t.select ? t.select(e) : e.state)
}
function ji(e={}, t) {
    let n = P(t).getMutationCache()
      , r = N.useRef(e)
      , i = N.useRef(null);
    return i.current === null && (i.current = Ai(n, e)),
    N.useEffect( () => {
        r.current = e
    }
    ),
    N.useSyncExternalStore(N.useCallback(e => n.subscribe( () => {
        let t = Hn(i.current, Ai(n, r.current));
        i.current !== t && (i.current = t,
        M.schedule(e))
    }
    ), [n]), () => i.current, () => i.current)
}
function Mi(e, t) {
    let n = P(t)
      , [r] = N.useState( () => new Ur(n,e));
    N.useEffect( () => {
        r.setOptions(e)
    }
    , [r, e]);
    let i = N.useSyncExternalStore(N.useCallback(e => r.subscribe(M.batchCalls(e)), [r]), () => r.getCurrentResult(), () => r.getCurrentResult())
      , a = N.useCallback( (e, t) => {
        r.mutate(e, t).catch(k)
    }
    , [r]);
    if (i.error && er(r.options.throwOnError, [i.error]))
        throw i.error;
    return {
        ...i,
        mutate: a,
        mutateAsync: i.mutate
    }
}
function Ni(e) {
    return e
}
function Pi(e, t) {
    return vi(e, Rr, t)
}
var Fi = t({
    CancelledError: () => vr,
    HydrationBoundary: () => Di,
    InfiniteQueryObserver: () => Rr,
    IsRestoringProvider: () => ii,
    Mutation: () => zr,
    MutationCache: () => Vr,
    MutationObserver: () => Ur,
    QueriesObserver: () => Kr,
    Query: () => Sr,
    QueryCache: () => qr,
    QueryClient: () => Jr,
    QueryClientContext: () => ei,
    QueryClientProvider: () => ti,
    QueryErrorResetBoundary: () => ci,
    QueryObserver: () => Er,
    dataTagErrorSymbol: () => Zr,
    dataTagSymbol: () => Xr,
    defaultScheduler: () => pr,
    defaultShouldDehydrateMutation: () => cr,
    defaultShouldDehydrateQuery: () => lr,
    dehydrate: () => dr,
    environmentManager: () => nr,
    experimental_streamedQuery: () => Yr,
    focusManager: () => kn,
    hashKey: () => j,
    hydrate: () => fr,
    infiniteQueryOptions: () => Ei,
    isCancelledError: () => yr,
    isServer: () => Mn,
    keepPreviousData: () => Yn,
    matchMutation: () => Rn,
    matchQuery: () => Ln,
    mutationOptions: () => Ni,
    noop: () => k,
    notifyManager: () => M,
    onlineManager: () => hr,
    partialMatchKey: () => Bn,
    queryOptions: () => Ti,
    replaceEqualDeep: () => Hn,
    shouldThrowError: () => er,
    skipToken: () => Qn,
    timeoutManager: () => O,
    unsetMarker: () => Qr,
    useInfiniteQuery: () => Pi,
    useIsFetching: () => Oi,
    useIsMutating: () => ki,
    useIsRestoring: () => ri,
    useMutation: () => Mi,
    useMutationState: () => ji,
    usePrefetchInfiniteQuery: () => wi,
    usePrefetchQuery: () => Ci,
    useQueries: () => _i,
    useQuery: () => yi,
    useQueryClient: () => P,
    useQueryErrorResetBoundary: () => si,
    useSuspenseInfiniteQuery: () => xi,
    useSuspenseQueries: () => Si,
    useSuspenseQuery: () => bi
})
  , Ii = n((e => {
    var t = i();
    function n(e, t) {
        return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t
    }
    var r = typeof Object.is == `function` ? Object.is : n
      , a = t.useState
      , o = t.useEffect
      , s = t.useLayoutEffect
      , c = t.useDebugValue;
    function l(e, t) {
        var n = t()
          , r = a({
            inst: {
                value: n,
                getSnapshot: t
            }
        })
          , i = r[0].inst
          , l = r[1];
        return s(function() {
            i.value = n,
            i.getSnapshot = t,
            u(i) && l({
                inst: i
            })
        }, [e, n, t]),
        o(function() {
            return u(i) && l({
                inst: i
            }),
            e(function() {
                u(i) && l({
                    inst: i
                })
            })
        }, [e]),
        c(n),
        n
    }
    function u(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var n = t();
            return !r(e, n)
        } catch {
            return !0
        }
    }
    function d(e, t) {
        return t()
    }
    var f = typeof window > `u` || window.document === void 0 || window.document.createElement === void 0 ? d : l;
    e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore
}
))
  , Li = n(( (e, t) => {
    t.exports = Ii()
}
))
  , Ri = n((e => {
    var t = i()
      , n = Li();
    function r(e, t) {
        return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t
    }
    var a = typeof Object.is == `function` ? Object.is : r
      , o = n.useSyncExternalStore
      , s = t.useRef
      , c = t.useEffect
      , l = t.useMemo
      , u = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function(e, t, n, r, i) {
        var d = s(null);
        if (d.current === null) {
            var f = {
                hasValue: !1,
                value: null
            };
            d.current = f
        } else
            f = d.current;
        d = l(function() {
            function e(e) {
                if (!o) {
                    if (o = !0,
                    s = e,
                    e = r(e),
                    i !== void 0 && f.hasValue) {
                        var t = f.value;
                        if (i(t, e))
                            return c = t
                    }
                    return c = e
                }
                if (t = c,
                a(s, e))
                    return t;
                var n = r(e);
                return i !== void 0 && i(t, n) ? (s = e,
                t) : (s = e,
                c = n)
            }
            var o = !1, s, c, l = n === void 0 ? null : n;
            return [function() {
                return e(t())
            }
            , l === null ? void 0 : function() {
                return e(l())
            }
            ]
        }, [t, n, r, i]);
        var p = o(e, d[0], d[1]);
        return c(function() {
            f.hasValue = !0,
            f.value = p
        }, [p]),
        u(p),
        p
    }
}
))
  , zi = e(n(( (e, t) => {
    t.exports = Ri()
}
))(), 1)
  , Bi = e => {
    let t, n = new Set, r = (e, r) => {
        let i = typeof e == `function` ? e(t) : e;
        if (!Object.is(i, t)) {
            let e = t;
            t = r ?? (typeof i != `object` || !i) ? i : Object.assign({}, t, i),
            n.forEach(n => n(t, e))
        }
    }
    , i = () => t, a = {
        setState: r,
        getState: i,
        getInitialState: () => o,
        subscribe: e => (n.add(e),
        () => n.delete(e))
    }, o = t = e(r, i, a);
    return a
}
  , Vi = (e => e ? Bi(e) : Bi)
  , {useSyncExternalStoreWithSelector: Hi} = zi.default
  , Ui = e => e;
function Wi(e, t=Ui, n) {
    let r = Hi(e.subscribe, e.getState, e.getInitialState, t, n);
    return N.useDebugValue(r),
    r
}
var Gi = (e, t) => {
    let n = Vi(e)
      , r = (e, r=t) => Wi(n, e, r);
    return Object.assign(r, n),
    r
}
  , Ki = ( (e, t) => e ? Gi(e, t) : Gi)
  , qi = e => !!e.dispatchFromDevtools && typeof e.dispatch == `function`
  , Ji = new Map
  , Yi = e => {
    let t = Ji.get(e);
    return t ? Object.fromEntries(Object.entries(t.stores).map( ([e,t]) => [e, t.getState()])) : {}
}
  , Xi = (e, t, n) => {
    if (e === void 0)
        return {
            type: `untracked`,
            connection: t.connect(n)
        };
    let r = Ji.get(n.name);
    if (r)
        return {
            type: `tracked`,
            store: e,
            ...r
        };
    let i = {
        connection: t.connect(n),
        stores: {}
    };
    return Ji.set(n.name, i),
    {
        type: `tracked`,
        store: e,
        ...i
    }
}
  , Zi = (e, t) => {
    if (t === void 0)
        return;
    let n = Ji.get(e);
    n && (delete n.stores[t],
    Object.keys(n.stores).length === 0 && Ji.delete(e))
}
  , Qi = e => {
    if (!e)
        return;
    let t = e.split(`
`)
      , n = t.findIndex(e => e.includes(`api.setState`));
    if (n < 0)
        return;
    let r = t[n + 1]?.trim() || ``;
    return /.+ (.+) .+/.exec(r)?.[1]
}
  , $i = (e, t={}) => (n, r, i) => {
    let {enabled: a, anonymousActionType: o, store: s, ...c} = t, l;
    try {
        l = (a ?? !1) && window.__REDUX_DEVTOOLS_EXTENSION__
    } catch {}
    if (!l)
        return e(n, r, i);
    let {connection: u, ...d} = Xi(s, l, c)
      , f = !0;
    i.setState = ( (e, t, a) => {
        let l = n(e, t);
        if (!f)
            return l;
        let d = a === void 0 ? {
            type: o || Qi(Error().stack) || `anonymous`
        } : typeof a == `string` ? {
            type: a
        } : a;
        return s === void 0 ? (u?.send(d, r()),
        l) : (u?.send({
            ...d,
            type: `${s}/${d.type}`
        }, {
            ...Yi(c.name),
            [s]: i.getState()
        }),
        l)
    }
    ),
    i.devtools = {
        cleanup: () => {
            u && typeof u.unsubscribe == `function` && u.unsubscribe(),
            Zi(c.name, s)
        }
    };
    let p = (...e) => {
        let t = f;
        f = !1,
        n(...e),
        f = t
    }
      , m = e(i.setState, r, i);
    if (d.type === `untracked` ? u?.init(m) : (d.stores[d.store] = i,
    u?.init(Object.fromEntries(Object.entries(d.stores).map( ([e,t]) => [e, e === d.store ? m : t.getState()])))),
    qi(i)) {
        let e = i.dispatch;
        i.dispatch = (...t) => {
            e(...t)
        }
    }
    return u.subscribe(e => {
        switch (e.type) {
        case `ACTION`:
            return typeof e.payload == `string` ? ea(e.payload, e => {
                if (e.type === `__setState`) {
                    if (s === void 0) {
                        p(e.state);
                        return
                    }
                    Object.keys(e.state).length;
                    let t = e.state[s];
                    if (t == null)
                        return;
                    JSON.stringify(i.getState()) !== JSON.stringify(t) && p(t);
                    return
                }
                qi(i) && i.dispatch(e)
            }
            ) : void 0;
        case `DISPATCH`:
            switch (e.payload.type) {
            case `RESET`:
                return p(m),
                s === void 0 ? u?.init(i.getState()) : u?.init(Yi(c.name));
            case `COMMIT`:
                if (s === void 0) {
                    u?.init(i.getState());
                    return
                }
                return u?.init(Yi(c.name));
            case `ROLLBACK`:
                return ea(e.state, e => {
                    if (s === void 0) {
                        p(e),
                        u?.init(i.getState());
                        return
                    }
                    p(e[s]),
                    u?.init(Yi(c.name))
                }
                );
            case `JUMP_TO_STATE`:
            case `JUMP_TO_ACTION`:
                return ea(e.state, e => {
                    if (s === void 0) {
                        p(e);
                        return
                    }
                    JSON.stringify(i.getState()) !== JSON.stringify(e[s]) && p(e[s])
                }
                );
            case `IMPORT_STATE`:
                {
                    let {nextLiftedState: t} = e.payload
                      , n = t.computedStates.slice(-1)[0]?.state;
                    if (!n)
                        return;
                    p(s === void 0 ? n : n[s]),
                    u?.send(null, t);
                    return
                }
            case `PAUSE_RECORDING`:
                return f = !f
            }
            return
        }
    }
    ),
    m
}
  , ea = (e, t) => {
    let n;
    try {
        n = JSON.parse(e)
    } catch {}
    n !== void 0 && t(n)
}
  , ta = e => (t, n, r) => {
    let i = r.subscribe;
    return r.subscribe = ( (e, t, n) => {
        let a = e;
        if (t) {
            let i = n?.equalityFn || Object.is
              , o = e(r.getState());
            a = n => {
                let r = e(n);
                if (!i(o, r)) {
                    let e = o;
                    t(o = r, e)
                }
            }
            ,
            n?.fireImmediately && t(o, o)
        }
        return i(a)
    }
    ),
    e(t, n, r)
}
  , na = Symbol.for(`immer-nothing`)
  , ra = Symbol.for(`immer-draftable`)
  , F = Symbol.for(`immer-state`);
function I(e, ...t) {
    throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)
}
var ia = Object.getPrototypeOf;
function aa(e) {
    return !!e && !!e[F]
}
function oa(e) {
    return e ? la(e) || Array.isArray(e) || !!e[ra] || !!e.constructor?.[ra] || ha(e) || ga(e) : !1
}
var sa = Object.prototype.constructor.toString()
  , ca = new WeakMap;
function la(e) {
    if (!e || typeof e != `object`)
        return !1;
    let t = Object.getPrototypeOf(e);
    if (t === null || t === Object.prototype)
        return !0;
    let n = Object.hasOwnProperty.call(t, `constructor`) && t.constructor;
    if (n === Object)
        return !0;
    if (typeof n != `function`)
        return !1;
    let r = ca.get(n);
    return r === void 0 && (r = Function.toString.call(n),
    ca.set(n, r)),
    r === sa
}
function ua(e, t, n=!0) {
    da(e) === 0 ? (n ? Reflect.ownKeys(e) : Object.keys(e)).forEach(n => {
        t(n, e[n], e)
    }
    ) : e.forEach( (n, r) => t(r, n, e))
}
function da(e) {
    let t = e[F];
    return t ? t.type_ : Array.isArray(e) ? 1 : ha(e) ? 2 : ga(e) ? 3 : 0
}
function fa(e, t) {
    return da(e) === 2 ? e.has(t) : Object.prototype.hasOwnProperty.call(e, t)
}
function pa(e, t, n) {
    let r = da(e);
    r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n
}
function ma(e, t) {
    return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t
}
function ha(e) {
    return e instanceof Map
}
function ga(e) {
    return e instanceof Set
}
function _a(e) {
    return e.copy_ || e.base_
}
function va(e, t) {
    if (ha(e))
        return new Map(e);
    if (ga(e))
        return new Set(e);
    if (Array.isArray(e))
        return Array.prototype.slice.call(e);
    let n = la(e);
    if (t === !0 || t === `class_only` && !n) {
        let t = Object.getOwnPropertyDescriptors(e);
        delete t[F];
        let n = Reflect.ownKeys(t);
        for (let r = 0; r < n.length; r++) {
            let i = n[r]
              , a = t[i];
            a.writable === !1 && (a.writable = !0,
            a.configurable = !0),
            (a.get || a.set) && (t[i] = {
                configurable: !0,
                writable: !0,
                enumerable: a.enumerable,
                value: e[i]
            })
        }
        return Object.create(ia(e), t)
    } else {
        let t = ia(e);
        return t !== null && n ? {
            ...e
        } : Object.assign(Object.create(t), e)
    }
}
function ya(e, t=!1) {
    return Sa(e) || aa(e) || !oa(e) ? e : (da(e) > 1 && Object.defineProperties(e, {
        set: xa,
        add: xa,
        clear: xa,
        delete: xa
    }),
    Object.freeze(e),
    t && Object.values(e).forEach(e => ya(e, !0)),
    e)
}
function ba() {
    I(2)
}
var xa = {
    value: ba
};
function Sa(e) {
    return typeof e != `object` || !e ? !0 : Object.isFrozen(e)
}
var Ca = {};
function wa(e) {
    let t = Ca[e];
    return t || I(0, e),
    t
}
var Ta;
function Ea() {
    return Ta
}
function Da(e, t) {
    return {
        drafts_: [],
        parent_: e,
        immer_: t,
        canAutoFreeze_: !0,
        unfinalizedDrafts_: 0
    }
}
function Oa(e, t) {
    t && (wa(`Patches`),
    e.patches_ = [],
    e.inversePatches_ = [],
    e.patchListener_ = t)
}
function ka(e) {
    Aa(e),
    e.drafts_.forEach(Ma),
    e.drafts_ = null
}
function Aa(e) {
    e === Ta && (Ta = e.parent_)
}
function ja(e) {
    return Ta = Da(Ta, e)
}
function Ma(e) {
    let t = e[F];
    t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0
}
function Na(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    let n = t.drafts_[0];
    return e !== void 0 && e !== n ? (n[F].modified_ && (ka(t),
    I(4)),
    oa(e) && (e = Pa(t, e),
    t.parent_ || Ia(t, e)),
    t.patches_ && wa(`Patches`).generateReplacementPatches_(n[F].base_, e, t.patches_, t.inversePatches_)) : e = Pa(t, n, []),
    ka(t),
    t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
    e === na ? void 0 : e
}
function Pa(e, t, n) {
    if (Sa(t))
        return t;
    let r = e.immer_.shouldUseStrictIteration()
      , i = t[F];
    if (!i)
        return ua(t, (r, a) => Fa(e, i, t, r, a, n), r),
        t;
    if (i.scope_ !== e)
        return t;
    if (!i.modified_)
        return Ia(e, i.base_, !0),
        i.base_;
    if (!i.finalized_) {
        i.finalized_ = !0,
        i.scope_.unfinalizedDrafts_--;
        let t = i.copy_
          , a = t
          , o = !1;
        i.type_ === 3 && (a = new Set(t),
        t.clear(),
        o = !0),
        ua(a, (r, a) => Fa(e, i, t, r, a, n, o), r),
        Ia(e, t, !1),
        n && e.patches_ && wa(`Patches`).generatePatches_(i, n, e.patches_, e.inversePatches_)
    }
    return i.copy_
}
function Fa(e, t, n, r, i, a, o) {
    if (i == null || typeof i != `object` && !o)
        return;
    let s = Sa(i);
    if (!(s && !o)) {
        if (aa(i)) {
            let o = Pa(e, i, a && t && t.type_ !== 3 && !fa(t.assigned_, r) ? a.concat(r) : void 0);
            if (pa(n, r, o),
            aa(o))
                e.canAutoFreeze_ = !1;
            else
                return
        } else
            o && n.add(i);
        if (oa(i) && !s) {
            if (!e.immer_.autoFreeze_ && e.unfinalizedDrafts_ < 1 || t && t.base_ && t.base_[r] === i && s)
                return;
            Pa(e, i),
            (!t || !t.scope_.parent_) && typeof r != `symbol` && (ha(n) ? n.has(r) : Object.prototype.propertyIsEnumerable.call(n, r)) && Ia(e, i)
        }
    }
}
function Ia(e, t, n=!1) {
    !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && ya(t, n)
}
function La(e, t) {
    let n = Array.isArray(e)
      , r = {
        type_: +!!n,
        scope_: t ? t.scope_ : Ea(),
        modified_: !1,
        finalized_: !1,
        assigned_: {},
        parent_: t,
        base_: e,
        draft_: null,
        copy_: null,
        revoke_: null,
        isManual_: !1
    }
      , i = r
      , a = Ra;
    n && (i = [r],
    a = za);
    let {revoke: o, proxy: s} = Proxy.revocable(i, a);
    return r.draft_ = s,
    r.revoke_ = o,
    s
}
var Ra = {
    get(e, t) {
        if (t === F)
            return e;
        let n = _a(e);
        if (!fa(n, t))
            return Va(e, n, t);
        let r = n[t];
        return e.finalized_ || !oa(r) ? r : r === Ba(e.base_, t) ? (Wa(e),
        e.copy_[t] = Ka(r, e)) : r
    },
    has(e, t) {
        return t in _a(e)
    },
    ownKeys(e) {
        return Reflect.ownKeys(_a(e))
    },
    set(e, t, n) {
        let r = Ha(_a(e), t);
        if (r?.set)
            return r.set.call(e.draft_, n),
            !0;
        if (!e.modified_) {
            let r = Ba(_a(e), t)
              , i = r?.[F];
            if (i && i.base_ === n)
                return e.copy_[t] = n,
                e.assigned_[t] = !1,
                !0;
            if (ma(n, r) && (n !== void 0 || fa(e.base_, t)))
                return !0;
            Wa(e),
            Ua(e)
        }
        return e.copy_[t] === n && (n !== void 0 || t in e.copy_) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) ? !0 : (e.copy_[t] = n,
        e.assigned_[t] = !0,
        !0)
    },
    deleteProperty(e, t) {
        return Ba(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_[t] = !1,
        Wa(e),
        Ua(e)) : delete e.assigned_[t],
        e.copy_ && delete e.copy_[t],
        !0
    },
    getOwnPropertyDescriptor(e, t) {
        let n = _a(e)
          , r = Reflect.getOwnPropertyDescriptor(n, t);
        return r && {
            writable: !0,
            configurable: e.type_ !== 1 || t !== `length`,
            enumerable: r.enumerable,
            value: n[t]
        }
    },
    defineProperty() {
        I(11)
    },
    getPrototypeOf(e) {
        return ia(e.base_)
    },
    setPrototypeOf() {
        I(12)
    }
}
  , za = {};
ua(Ra, (e, t) => {
    za[e] = function() {
        return arguments[0] = arguments[0][0],
        t.apply(this, arguments)
    }
}
),
za.deleteProperty = function(e, t) {
    return za.set.call(this, e, t, void 0)
}
,
za.set = function(e, t, n) {
    return Ra.set.call(this, e[0], t, n, e[0])
}
;
function Ba(e, t) {
    let n = e[F];
    return (n ? _a(n) : e)[t]
}
function Va(e, t, n) {
    let r = Ha(t, n);
    return r ? `value`in r ? r.value : r.get?.call(e.draft_) : void 0
}
function Ha(e, t) {
    if (!(t in e))
        return;
    let n = ia(e);
    for (; n; ) {
        let e = Object.getOwnPropertyDescriptor(n, t);
        if (e)
            return e;
        n = ia(n)
    }
}
function Ua(e) {
    e.modified_ || (e.modified_ = !0,
    e.parent_ && Ua(e.parent_))
}
function Wa(e) {
    e.copy_ ||= va(e.base_, e.scope_.immer_.useStrictShallowCopy_)
}
var Ga = class {
    constructor(e) {
        this.autoFreeze_ = !0,
        this.useStrictShallowCopy_ = !1,
        this.useStrictIteration_ = !0,
        this.produce = (e, t, n) => {
            if (typeof e == `function` && typeof t != `function`) {
                let n = t;
                t = e;
                let r = this;
                return function(e=n, ...i) {
                    return r.produce(e, e => t.call(this, e, ...i))
                }
            }
            typeof t != `function` && I(6),
            n !== void 0 && typeof n != `function` && I(7);
            let r;
            if (oa(e)) {
                let i = ja(this)
                  , a = Ka(e, void 0)
                  , o = !0;
                try {
                    r = t(a),
                    o = !1
                } finally {
                    o ? ka(i) : Aa(i)
                }
                return Oa(i, n),
                Na(r, i)
            } else if (!e || typeof e != `object`) {
                if (r = t(e),
                r === void 0 && (r = e),
                r === na && (r = void 0),
                this.autoFreeze_ && ya(r, !0),
                n) {
                    let t = []
                      , i = [];
                    wa(`Patches`).generateReplacementPatches_(e, r, t, i),
                    n(t, i)
                }
                return r
            } else
                I(1, e)
        }
        ,
        this.produceWithPatches = (e, t) => {
            if (typeof e == `function`)
                return (t, ...n) => this.produceWithPatches(t, t => e(t, ...n));
            let n, r;
            return [this.produce(e, t, (e, t) => {
                n = e,
                r = t
            }
            ), n, r]
        }
        ,
        typeof e?.autoFreeze == `boolean` && this.setAutoFreeze(e.autoFreeze),
        typeof e?.useStrictShallowCopy == `boolean` && this.setUseStrictShallowCopy(e.useStrictShallowCopy),
        typeof e?.useStrictIteration == `boolean` && this.setUseStrictIteration(e.useStrictIteration)
    }
    createDraft(e) {
        oa(e) || I(8),
        aa(e) && (e = qa(e));
        let t = ja(this)
          , n = Ka(e, void 0);
        return n[F].isManual_ = !0,
        Aa(t),
        n
    }
    finishDraft(e, t) {
        let n = e && e[F];
        (!n || !n.isManual_) && I(9);
        let {scope_: r} = n;
        return Oa(r, t),
        Na(void 0, r)
    }
    setAutoFreeze(e) {
        this.autoFreeze_ = e
    }
    setUseStrictShallowCopy(e) {
        this.useStrictShallowCopy_ = e
    }
    setUseStrictIteration(e) {
        this.useStrictIteration_ = e
    }
    shouldUseStrictIteration() {
        return this.useStrictIteration_
    }
    applyPatches(e, t) {
        let n;
        for (n = t.length - 1; n >= 0; n--) {
            let r = t[n];
            if (r.path.length === 0 && r.op === `replace`) {
                e = r.value;
                break
            }
        }
        n > -1 && (t = t.slice(n + 1));
        let r = wa(`Patches`).applyPatches_;
        return aa(e) ? r(e, t) : this.produce(e, e => r(e, t))
    }
}
;
function Ka(e, t) {
    let n = ha(e) ? wa(`MapSet`).proxyMap_(e, t) : ga(e) ? wa(`MapSet`).proxySet_(e, t) : La(e, t);
    return (t ? t.scope_ : Ea()).drafts_.push(n),
    n
}
function qa(e) {
    return aa(e) || I(10, e),
    Ja(e)
}
function Ja(e) {
    if (!oa(e) || Sa(e))
        return e;
    let t = e[F], n, r = !0;
    if (t) {
        if (!t.modified_)
            return t.base_;
        t.finalized_ = !0,
        n = va(e, t.scope_.immer_.useStrictShallowCopy_),
        r = t.scope_.immer_.shouldUseStrictIteration()
    } else
        n = va(e, !0);
    return ua(n, (e, t) => {
        pa(n, e, Ja(t))
    }
    , r),
    t && (t.finalized_ = !1),
    n
}
var Ya = new Ga().produce
  , Xa = e => (t, n, r) => (r.setState = (e, n, ...r) => t(typeof e == `function` ? Ya(e) : e, n, ...r),
e(r.setState, n, r))
  , Za = e => Symbol.iterator in e
  , Qa = e => `entries`in e
  , $a = (e, t) => {
    let n = e instanceof Map ? e : new Map(e.entries())
      , r = t instanceof Map ? t : new Map(t.entries());
    if (n.size !== r.size)
        return !1;
    for (let[e,t] of n)
        if (!r.has(e) || !Object.is(t, r.get(e)))
            return !1;
    return !0
}
  , eo = (e, t) => {
    let n = e[Symbol.iterator]()
      , r = t[Symbol.iterator]()
      , i = n.next()
      , a = r.next();
    for (; !i.done && !a.done; ) {
        if (!Object.is(i.value, a.value))
            return !1;
        i = n.next(),
        a = r.next()
    }
    return !!i.done && !!a.done
}
;
function to(e, t) {
    return Object.is(e, t) ? !0 : typeof e != `object` || !e || typeof t != `object` || !t || Object.getPrototypeOf(e) !== Object.getPrototypeOf(t) ? !1 : Za(e) && Za(t) ? Qa(e) && Qa(t) ? $a(e, t) : eo(e, t) : $a({
        entries: () => Object.entries(e)
    }, {
        entries: () => Object.entries(t)
    })
}
var L;
(function(e) {
    e.assertEqual = e => {}
    ;
    function t(e) {}
    e.assertIs = t;
    function n(e) {
        throw Error()
    }
    e.assertNever = n,
    e.arrayToEnum = e => {
        let t = {};
        for (let n of e)
            t[n] = n;
        return t
    }
    ,
    e.getValidEnumValues = t => {
        let n = e.objectKeys(t).filter(e => typeof t[t[e]] != `number`)
          , r = {};
        for (let e of n)
            r[e] = t[e];
        return e.objectValues(r)
    }
    ,
    e.objectValues = t => e.objectKeys(t).map(function(e) {
        return t[e]
    }),
    e.objectKeys = typeof Object.keys == `function` ? e => Object.keys(e) : e => {
        let t = [];
        for (let n in e)
            Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
        return t
    }
    ,
    e.find = (e, t) => {
        for (let n of e)
            if (t(n))
                return n
    }
    ,
    e.isInteger = typeof Number.isInteger == `function` ? e => Number.isInteger(e) : e => typeof e == `number` && Number.isFinite(e) && Math.floor(e) === e;
    function r(e, t=` | `) {
        return e.map(e => typeof e == `string` ? `'${e}'` : e).join(t)
    }
    e.joinValues = r,
    e.jsonStringifyReplacer = (e, t) => typeof t == `bigint` ? t.toString() : t
}
)(L ||= {});
var no;
(function(e) {
    e.mergeShapes = (e, t) => ({
        ...e,
        ...t
    })
}
)(no ||= {});
var R = L.arrayToEnum([`string`, `nan`, `number`, `integer`, `float`, `boolean`, `date`, `bigint`, `symbol`, `function`, `undefined`, `null`, `array`, `object`, `unknown`, `promise`, `void`, `never`, `map`, `set`])
  , z = e => {
    switch (typeof e) {
    case `undefined`:
        return R.undefined;
    case `string`:
        return R.string;
    case `number`:
        return Number.isNaN(e) ? R.nan : R.number;
    case `boolean`:
        return R.boolean;
    case `function`:
        return R.function;
    case `bigint`:
        return R.bigint;
    case `symbol`:
        return R.symbol;
    case `object`:
        return Array.isArray(e) ? R.array : e === null ? R.null : e.then && typeof e.then == `function` && e.catch && typeof e.catch == `function` ? R.promise : typeof Map < `u` && e instanceof Map ? R.map : typeof Set < `u` && e instanceof Set ? R.set : typeof Date < `u` && e instanceof Date ? R.date : R.object;
    default:
        return R.unknown
    }
}
  , B = L.arrayToEnum([`invalid_type`, `invalid_literal`, `custom`, `invalid_union`, `invalid_union_discriminator`, `invalid_enum_value`, `unrecognized_keys`, `invalid_arguments`, `invalid_return_type`, `invalid_date`, `invalid_string`, `too_small`, `too_big`, `invalid_intersection_types`, `not_multiple_of`, `not_finite`])
  , V = class e extends Error {
    get errors() {
        return this.issues
    }
    constructor(e) {
        super(),
        this.issues = [],
        this.addIssue = e => {
            this.issues = [...this.issues, e]
        }
        ,
        this.addIssues = (e=[]) => {
            this.issues = [...this.issues, ...e]
        }
        ;
        let t = new.target.prototype;
        Object.setPrototypeOf ? Object.setPrototypeOf(this, t) : this.__proto__ = t,
        this.name = `ZodError`,
        this.issues = e
    }
    format(e) {
        let t = e || function(e) {
            return e.message
        }
          , n = {
            _errors: []
        }
          , r = e => {
            for (let i of e.issues)
                if (i.code === `invalid_union`)
                    i.unionErrors.map(r);
                else if (i.code === `invalid_return_type`)
                    r(i.returnTypeError);
                else if (i.code === `invalid_arguments`)
                    r(i.argumentsError);
                else if (i.path.length === 0)
                    n._errors.push(t(i));
                else {
                    let e = n
                      , r = 0;
                    for (; r < i.path.length; ) {
                        let n = i.path[r];
                        r === i.path.length - 1 ? (e[n] = e[n] || {
                            _errors: []
                        },
                        e[n]._errors.push(t(i))) : e[n] = e[n] || {
                            _errors: []
                        },
                        e = e[n],
                        r++
                    }
                }
        }
        ;
        return r(this),
        n
    }
    static assert(t) {
        if (!(t instanceof e))
            throw Error(`Not a ZodError: ${t}`)
    }
    toString() {
        return this.message
    }
    get message() {
        return JSON.stringify(this.issues, L.jsonStringifyReplacer, 2)
    }
    get isEmpty() {
        return this.issues.length === 0
    }
    flatten(e=e => e.message) {
        let t = {}
          , n = [];
        for (let r of this.issues)
            if (r.path.length > 0) {
                let n = r.path[0];
                t[n] = t[n] || [],
                t[n].push(e(r))
            } else
                n.push(e(r));
        return {
            formErrors: n,
            fieldErrors: t
        }
    }
    get formErrors() {
        return this.flatten()
    }
}
;
V.create = e => new V(e);
var ro = (e, t) => {
    let n;
    switch (e.code) {
    case B.invalid_type:
        n = e.received === R.undefined ? `Required` : `Expected ${e.expected}, received ${e.received}`;
        break;
    case B.invalid_literal:
        n = `Invalid literal value, expected ${JSON.stringify(e.expected, L.jsonStringifyReplacer)}`;
        break;
    case B.unrecognized_keys:
        n = `Unrecognized key(s) in object: ${L.joinValues(e.keys, `, `)}`;
        break;
    case B.invalid_union:
        n = `Invalid input`;
        break;
    case B.invalid_union_discriminator:
        n = `Invalid discriminator value. Expected ${L.joinValues(e.options)}`;
        break;
    case B.invalid_enum_value:
        n = `Invalid enum value. Expected ${L.joinValues(e.options)}, received '${e.received}'`;
        break;
    case B.invalid_arguments:
        n = `Invalid function arguments`;
        break;
    case B.invalid_return_type:
        n = `Invalid function return type`;
        break;
    case B.invalid_date:
        n = `Invalid date`;
        break;
    case B.invalid_string:
        typeof e.validation == `object` ? `includes`in e.validation ? (n = `Invalid input: must include "${e.validation.includes}"`,
        typeof e.validation.position == `number` && (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`)) : `startsWith`in e.validation ? n = `Invalid input: must start with "${e.validation.startsWith}"` : `endsWith`in e.validation ? n = `Invalid input: must end with "${e.validation.endsWith}"` : L.assertNever(e.validation) : n = e.validation === `regex` ? `Invalid` : `Invalid ${e.validation}`;
        break;
    case B.too_small:
        n = e.type === `array` ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `more than`} ${e.minimum} element(s)` : e.type === `string` ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `over`} ${e.minimum} character(s)` : e.type === `number` || e.type === `bigint` ? `Number must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${e.minimum}` : e.type === `date` ? `Date must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(e.minimum))}` : `Invalid input`;
        break;
    case B.too_big:
        n = e.type === `array` ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `less than`} ${e.maximum} element(s)` : e.type === `string` ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `under`} ${e.maximum} character(s)` : e.type === `number` ? `Number must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}` : e.type === `bigint` ? `BigInt must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}` : e.type === `date` ? `Date must be ${e.exact ? `exactly` : e.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(e.maximum))}` : `Invalid input`;
        break;
    case B.custom:
        n = `Invalid input`;
        break;
    case B.invalid_intersection_types:
        n = `Intersection results could not be merged`;
        break;
    case B.not_multiple_of:
        n = `Number must be a multiple of ${e.multipleOf}`;
        break;
    case B.not_finite:
        n = `Number must be finite`;
        break;
    default:
        n = t.defaultError,
        L.assertNever(e)
    }
    return {
        message: n
    }
}
  , io = ro;
function ao() {
    return io
}
var oo = e => {
    let {data: t, path: n, errorMaps: r, issueData: i} = e
      , a = [...n, ...i.path || []]
      , o = {
        ...i,
        path: a
    };
    if (i.message !== void 0)
        return {
            ...i,
            path: a,
            message: i.message
        };
    let s = ``
      , c = r.filter(e => !!e).slice().reverse();
    for (let e of c)
        s = e(o, {
            data: t,
            defaultError: s
        }).message;
    return {
        ...i,
        path: a,
        message: s
    }
}
;
function H(e, t) {
    let n = ao()
      , r = oo({
        issueData: t,
        data: e.data,
        path: e.path,
        errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, n, n === ro ? void 0 : ro].filter(e => !!e)
    });
    e.common.issues.push(r)
}
var U = class e {
    constructor() {
        this.value = `valid`
    }
    dirty() {
        this.value === `valid` && (this.value = `dirty`)
    }
    abort() {
        this.value !== `aborted` && (this.value = `aborted`)
    }
    static mergeArray(e, t) {
        let n = [];
        for (let r of t) {
            if (r.status === `aborted`)
                return W;
            r.status === `dirty` && e.dirty(),
            n.push(r.value)
        }
        return {
            status: e.value,
            value: n
        }
    }
    static async mergeObjectAsync(t, n) {
        let r = [];
        for (let e of n) {
            let t = await e.key
              , n = await e.value;
            r.push({
                key: t,
                value: n
            })
        }
        return e.mergeObjectSync(t, r)
    }
    static mergeObjectSync(e, t) {
        let n = {};
        for (let r of t) {
            let {key: t, value: i} = r;
            if (t.status === `aborted` || i.status === `aborted`)
                return W;
            t.status === `dirty` && e.dirty(),
            i.status === `dirty` && e.dirty(),
            t.value !== `__proto__` && (i.value !== void 0 || r.alwaysSet) && (n[t.value] = i.value)
        }
        return {
            status: e.value,
            value: n
        }
    }
}
, W = Object.freeze({
    status: `aborted`
}), so = e => ({
    status: `dirty`,
    value: e
}), G = e => ({
    status: `valid`,
    value: e
}), co = e => e.status === `aborted`, lo = e => e.status === `dirty`, uo = e => e.status === `valid`, fo = e => typeof Promise < `u` && e instanceof Promise, K;
(function(e) {
    e.errToObj = e => typeof e == `string` ? {
        message: e
    } : e || {},
    e.toString = e => typeof e == `string` ? e : e?.message
}
)(K ||= {});
var q = class {
    constructor(e, t, n, r) {
        this._cachedPath = [],
        this.parent = e,
        this.data = t,
        this._path = n,
        this._key = r
    }
    get path() {
        return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)),
        this._cachedPath
    }
}
  , po = (e, t) => {
    if (uo(t))
        return {
            success: !0,
            data: t.value
        };
    if (!e.common.issues.length)
        throw Error(`Validation failed but no issues detected.`);
    return {
        success: !1,
        get error() {
            if (this._error)
                return this._error;
            let t = new V(e.common.issues);
            return this._error = t,
            this._error
        }
    }
}
;
function J(e) {
    if (!e)
        return {};
    let {errorMap: t, invalid_type_error: n, required_error: r, description: i} = e;
    if (t && (n || r))
        throw Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
    return t ? {
        errorMap: t,
        description: i
    } : {
        errorMap: (t, i) => {
            let {message: a} = e;
            return t.code === `invalid_enum_value` ? {
                message: a ?? i.defaultError
            } : i.data === void 0 ? {
                message: a ?? r ?? i.defaultError
            } : t.code === `invalid_type` ? {
                message: a ?? n ?? i.defaultError
            } : {
                message: i.defaultError
            }
        }
        ,
        description: i
    }
}
var Y = class {
    get description() {
        return this._def.description
    }
    _getType(e) {
        return z(e.data)
    }
    _getOrReturnCtx(e, t) {
        return t || {
            common: e.parent.common,
            data: e.data,
            parsedType: z(e.data),
            schemaErrorMap: this._def.errorMap,
            path: e.path,
            parent: e.parent
        }
    }
    _processInputParams(e) {
        return {
            status: new U,
            ctx: {
                common: e.parent.common,
                data: e.data,
                parsedType: z(e.data),
                schemaErrorMap: this._def.errorMap,
                path: e.path,
                parent: e.parent
            }
        }
    }
    _parseSync(e) {
        let t = this._parse(e);
        if (fo(t))
            throw Error(`Synchronous parse encountered promise.`);
        return t
    }
    _parseAsync(e) {
        let t = this._parse(e);
        return Promise.resolve(t)
    }
    parse(e, t) {
        let n = this.safeParse(e, t);
        if (n.success)
            return n.data;
        throw n.error
    }
    safeParse(e, t) {
        let n = {
            common: {
                issues: [],
                async: t?.async ?? !1,
                contextualErrorMap: t?.errorMap
            },
            path: t?.path || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: z(e)
        };
        return po(n, this._parseSync({
            data: e,
            path: n.path,
            parent: n
        }))
    }
    "~validate"(e) {
        let t = {
            common: {
                issues: [],
                async: !!this[`~standard`].async
            },
            path: [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: z(e)
        };
        if (!this[`~standard`].async)
            try {
                let n = this._parseSync({
                    data: e,
                    path: [],
                    parent: t
                });
                return uo(n) ? {
                    value: n.value
                } : {
                    issues: t.common.issues
                }
            } catch (e) {
                e?.message?.toLowerCase()?.includes(`encountered`) && (this[`~standard`].async = !0),
                t.common = {
                    issues: [],
                    async: !0
                }
            }
        return this._parseAsync({
            data: e,
            path: [],
            parent: t
        }).then(e => uo(e) ? {
            value: e.value
        } : {
            issues: t.common.issues
        })
    }
    async parseAsync(e, t) {
        let n = await this.safeParseAsync(e, t);
        if (n.success)
            return n.data;
        throw n.error
    }
    async safeParseAsync(e, t) {
        let n = {
            common: {
                issues: [],
                contextualErrorMap: t?.errorMap,
                async: !0
            },
            path: t?.path || [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: z(e)
        }
          , r = this._parse({
            data: e,
            path: n.path,
            parent: n
        });
        return po(n, await (fo(r) ? r : Promise.resolve(r)))
    }
    refine(e, t) {
        let n = e => typeof t == `string` || t === void 0 ? {
            message: t
        } : typeof t == `function` ? t(e) : t;
        return this._refinement( (t, r) => {
            let i = e(t)
              , a = () => r.addIssue({
                code: B.custom,
                ...n(t)
            });
            return typeof Promise < `u` && i instanceof Promise ? i.then(e => e ? !0 : (a(),
            !1)) : i ? !0 : (a(),
            !1)
        }
        )
    }
    refinement(e, t) {
        return this._refinement( (n, r) => e(n) ? !0 : (r.addIssue(typeof t == `function` ? t(n, r) : t),
        !1))
    }
    _refinement(e) {
        return new Z({
            schema: this,
            typeName: $.ZodEffects,
            effect: {
                type: `refinement`,
                refinement: e
            }
        })
    }
    superRefine(e) {
        return this._refinement(e)
    }
    constructor(e) {
        this.spa = this.safeParseAsync,
        this._def = e,
        this.parse = this.parse.bind(this),
        this.safeParse = this.safeParse.bind(this),
        this.parseAsync = this.parseAsync.bind(this),
        this.safeParseAsync = this.safeParseAsync.bind(this),
        this.spa = this.spa.bind(this),
        this.refine = this.refine.bind(this),
        this.refinement = this.refinement.bind(this),
        this.superRefine = this.superRefine.bind(this),
        this.optional = this.optional.bind(this),
        this.nullable = this.nullable.bind(this),
        this.nullish = this.nullish.bind(this),
        this.array = this.array.bind(this),
        this.promise = this.promise.bind(this),
        this.or = this.or.bind(this),
        this.and = this.and.bind(this),
        this.transform = this.transform.bind(this),
        this.brand = this.brand.bind(this),
        this.default = this.default.bind(this),
        this.catch = this.catch.bind(this),
        this.describe = this.describe.bind(this),
        this.pipe = this.pipe.bind(this),
        this.readonly = this.readonly.bind(this),
        this.isNullable = this.isNullable.bind(this),
        this.isOptional = this.isOptional.bind(this),
        this[`~standard`] = {
            version: 1,
            vendor: `zod`,
            validate: e => this[`~validate`](e)
        }
    }
    optional() {
        return Q.create(this, this._def)
    }
    nullable() {
        return hs.create(this, this._def)
    }
    nullish() {
        return this.nullable().optional()
    }
    array() {
        return Zo.create(this)
    }
    promise() {
        return ms.create(this, this._def)
    }
    or(e) {
        return $o.create([this, e], this._def)
    }
    and(e) {
        return rs.create(this, e, this._def)
    }
    transform(e) {
        return new Z({
            ...J(this._def),
            schema: this,
            typeName: $.ZodEffects,
            effect: {
                type: `transform`,
                transform: e
            }
        })
    }
    default(e) {
        let t = typeof e == `function` ? e : () => e;
        return new gs({
            ...J(this._def),
            innerType: this,
            defaultValue: t,
            typeName: $.ZodDefault
        })
    }
    brand() {
        return new ys({
            typeName: $.ZodBranded,
            type: this,
            ...J(this._def)
        })
    }
    catch(e) {
        let t = typeof e == `function` ? e : () => e;
        return new _s({
            ...J(this._def),
            innerType: this,
            catchValue: t,
            typeName: $.ZodCatch
        })
    }
    describe(e) {
        let t = this.constructor;
        return new t({
            ...this._def,
            description: e
        })
    }
    pipe(e) {
        return bs.create(this, e)
    }
    readonly() {
        return xs.create(this)
    }
    isOptional() {
        return this.safeParse(void 0).success
    }
    isNullable() {
        return this.safeParse(null).success
    }
}
, mo = /^c[^\s-]{8,}$/i, ho = /^[0-9a-z]+$/, go = /^[0-9A-HJKMNP-TV-Z]{26}$/i, _o = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, vo = /^[a-z0-9_-]{21}$/i, yo = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, bo = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, xo = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, So = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`, Co, wo = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, To = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Eo = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Do = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Oo = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, ko = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Ao = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`, jo = RegExp(`^${Ao}$`);
function Mo(e) {
    let t = `[0-5]\\d`;
    e.precision ? t = `${t}\\.\\d{${e.precision}}` : e.precision ?? (t = `${t}(\\.\\d+)?`);
    let n = e.precision ? `+` : `?`;
    return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`
}
function No(e) {
    return RegExp(`^${Mo(e)}$`)
}
function Po(e) {
    let t = `${Ao}T${Mo(e)}`
      , n = [];
    return n.push(e.local ? `Z?` : `Z`),
    e.offset && n.push(`([+-]\\d{2}:?\\d{2})`),
    t = `${t}(${n.join(`|`)})`,
    RegExp(`^${t}$`)
}
function Fo(e, t) {
    return !!((t === `v4` || !t) && wo.test(e) || (t === `v6` || !t) && Eo.test(e))
}
function Io(e, t) {
    if (!yo.test(e))
        return !1;
    try {
        let[n] = e.split(`.`);
        if (!n)
            return !1;
        let r = n.replace(/-/g, `+`).replace(/_/g, `/`).padEnd(n.length + (4 - n.length % 4) % 4, `=`)
          , i = JSON.parse(atob(r));
        return !(typeof i != `object` || !i || `typ`in i && i?.typ !== `JWT` || !i.alg || t && i.alg !== t)
    } catch {
        return !1
    }
}
function Lo(e, t) {
    return !!((t === `v4` || !t) && To.test(e) || (t === `v6` || !t) && Do.test(e))
}
var Ro = class e extends Y {
    _parse(e) {
        if (this._def.coerce && (e.data = String(e.data)),
        this._getType(e) !== R.string) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.string,
                received: t.parsedType
            }),
            W
        }
        let t = new U, n;
        for (let r of this._def.checks)
            if (r.kind === `min`)
                e.data.length < r.value && (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.too_small,
                    minimum: r.value,
                    type: `string`,
                    inclusive: !0,
                    exact: !1,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `max`)
                e.data.length > r.value && (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.too_big,
                    maximum: r.value,
                    type: `string`,
                    inclusive: !0,
                    exact: !1,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `length`) {
                let i = e.data.length > r.value
                  , a = e.data.length < r.value;
                (i || a) && (n = this._getOrReturnCtx(e, n),
                i ? H(n, {
                    code: B.too_big,
                    maximum: r.value,
                    type: `string`,
                    inclusive: !0,
                    exact: !0,
                    message: r.message
                }) : a && H(n, {
                    code: B.too_small,
                    minimum: r.value,
                    type: `string`,
                    inclusive: !0,
                    exact: !0,
                    message: r.message
                }),
                t.dirty())
            } else if (r.kind === `email`)
                xo.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `email`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `emoji`)
                Co ||= new RegExp(So,`u`),
                Co.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `emoji`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `uuid`)
                _o.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `uuid`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `nanoid`)
                vo.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `nanoid`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `cuid`)
                mo.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `cuid`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `cuid2`)
                ho.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `cuid2`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `ulid`)
                go.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `ulid`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty());
            else if (r.kind === `url`)
                try {
                    new URL(e.data)
                } catch {
                    n = this._getOrReturnCtx(e, n),
                    H(n, {
                        validation: `url`,
                        code: B.invalid_string,
                        message: r.message
                    }),
                    t.dirty()
                }
            else
                r.kind === `regex` ? (r.regex.lastIndex = 0,
                r.regex.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `regex`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty())) : r.kind === `trim` ? e.data = e.data.trim() : r.kind === `includes` ? e.data.includes(r.value, r.position) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.invalid_string,
                    validation: {
                        includes: r.value,
                        position: r.position
                    },
                    message: r.message
                }),
                t.dirty()) : r.kind === `toLowerCase` ? e.data = e.data.toLowerCase() : r.kind === `toUpperCase` ? e.data = e.data.toUpperCase() : r.kind === `startsWith` ? e.data.startsWith(r.value) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.invalid_string,
                    validation: {
                        startsWith: r.value
                    },
                    message: r.message
                }),
                t.dirty()) : r.kind === `endsWith` ? e.data.endsWith(r.value) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.invalid_string,
                    validation: {
                        endsWith: r.value
                    },
                    message: r.message
                }),
                t.dirty()) : r.kind === `datetime` ? Po(r).test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.invalid_string,
                    validation: `datetime`,
                    message: r.message
                }),
                t.dirty()) : r.kind === `date` ? jo.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.invalid_string,
                    validation: `date`,
                    message: r.message
                }),
                t.dirty()) : r.kind === `time` ? No(r).test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    code: B.invalid_string,
                    validation: `time`,
                    message: r.message
                }),
                t.dirty()) : r.kind === `duration` ? bo.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `duration`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty()) : r.kind === `ip` ? Fo(e.data, r.version) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `ip`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty()) : r.kind === `jwt` ? Io(e.data, r.alg) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `jwt`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty()) : r.kind === `cidr` ? Lo(e.data, r.version) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `cidr`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty()) : r.kind === `base64` ? Oo.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `base64`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty()) : r.kind === `base64url` ? ko.test(e.data) || (n = this._getOrReturnCtx(e, n),
                H(n, {
                    validation: `base64url`,
                    code: B.invalid_string,
                    message: r.message
                }),
                t.dirty()) : L.assertNever(r);
        return {
            status: t.value,
            value: e.data
        }
    }
    _regex(e, t, n) {
        return this.refinement(t => e.test(t), {
            validation: t,
            code: B.invalid_string,
            ...K.errToObj(n)
        })
    }
    _addCheck(t) {
        return new e({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    email(e) {
        return this._addCheck({
            kind: `email`,
            ...K.errToObj(e)
        })
    }
    url(e) {
        return this._addCheck({
            kind: `url`,
            ...K.errToObj(e)
        })
    }
    emoji(e) {
        return this._addCheck({
            kind: `emoji`,
            ...K.errToObj(e)
        })
    }
    uuid(e) {
        return this._addCheck({
            kind: `uuid`,
            ...K.errToObj(e)
        })
    }
    nanoid(e) {
        return this._addCheck({
            kind: `nanoid`,
            ...K.errToObj(e)
        })
    }
    cuid(e) {
        return this._addCheck({
            kind: `cuid`,
            ...K.errToObj(e)
        })
    }
    cuid2(e) {
        return this._addCheck({
            kind: `cuid2`,
            ...K.errToObj(e)
        })
    }
    ulid(e) {
        return this._addCheck({
            kind: `ulid`,
            ...K.errToObj(e)
        })
    }
    base64(e) {
        return this._addCheck({
            kind: `base64`,
            ...K.errToObj(e)
        })
    }
    base64url(e) {
        return this._addCheck({
            kind: `base64url`,
            ...K.errToObj(e)
        })
    }
    jwt(e) {
        return this._addCheck({
            kind: `jwt`,
            ...K.errToObj(e)
        })
    }
    ip(e) {
        return this._addCheck({
            kind: `ip`,
            ...K.errToObj(e)
        })
    }
    cidr(e) {
        return this._addCheck({
            kind: `cidr`,
            ...K.errToObj(e)
        })
    }
    datetime(e) {
        return typeof e == `string` ? this._addCheck({
            kind: `datetime`,
            precision: null,
            offset: !1,
            local: !1,
            message: e
        }) : this._addCheck({
            kind: `datetime`,
            precision: e?.precision === void 0 ? null : e?.precision,
            offset: e?.offset ?? !1,
            local: e?.local ?? !1,
            ...K.errToObj(e?.message)
        })
    }
    date(e) {
        return this._addCheck({
            kind: `date`,
            message: e
        })
    }
    time(e) {
        return typeof e == `string` ? this._addCheck({
            kind: `time`,
            precision: null,
            message: e
        }) : this._addCheck({
            kind: `time`,
            precision: e?.precision === void 0 ? null : e?.precision,
            ...K.errToObj(e?.message)
        })
    }
    duration(e) {
        return this._addCheck({
            kind: `duration`,
            ...K.errToObj(e)
        })
    }
    regex(e, t) {
        return this._addCheck({
            kind: `regex`,
            regex: e,
            ...K.errToObj(t)
        })
    }
    includes(e, t) {
        return this._addCheck({
            kind: `includes`,
            value: e,
            position: t?.position,
            ...K.errToObj(t?.message)
        })
    }
    startsWith(e, t) {
        return this._addCheck({
            kind: `startsWith`,
            value: e,
            ...K.errToObj(t)
        })
    }
    endsWith(e, t) {
        return this._addCheck({
            kind: `endsWith`,
            value: e,
            ...K.errToObj(t)
        })
    }
    min(e, t) {
        return this._addCheck({
            kind: `min`,
            value: e,
            ...K.errToObj(t)
        })
    }
    max(e, t) {
        return this._addCheck({
            kind: `max`,
            value: e,
            ...K.errToObj(t)
        })
    }
    length(e, t) {
        return this._addCheck({
            kind: `length`,
            value: e,
            ...K.errToObj(t)
        })
    }
    nonempty(e) {
        return this.min(1, K.errToObj(e))
    }
    trim() {
        return new e({
            ...this._def,
            checks: [...this._def.checks, {
                kind: `trim`
            }]
        })
    }
    toLowerCase() {
        return new e({
            ...this._def,
            checks: [...this._def.checks, {
                kind: `toLowerCase`
            }]
        })
    }
    toUpperCase() {
        return new e({
            ...this._def,
            checks: [...this._def.checks, {
                kind: `toUpperCase`
            }]
        })
    }
    get isDatetime() {
        return !!this._def.checks.find(e => e.kind === `datetime`)
    }
    get isDate() {
        return !!this._def.checks.find(e => e.kind === `date`)
    }
    get isTime() {
        return !!this._def.checks.find(e => e.kind === `time`)
    }
    get isDuration() {
        return !!this._def.checks.find(e => e.kind === `duration`)
    }
    get isEmail() {
        return !!this._def.checks.find(e => e.kind === `email`)
    }
    get isURL() {
        return !!this._def.checks.find(e => e.kind === `url`)
    }
    get isEmoji() {
        return !!this._def.checks.find(e => e.kind === `emoji`)
    }
    get isUUID() {
        return !!this._def.checks.find(e => e.kind === `uuid`)
    }
    get isNANOID() {
        return !!this._def.checks.find(e => e.kind === `nanoid`)
    }
    get isCUID() {
        return !!this._def.checks.find(e => e.kind === `cuid`)
    }
    get isCUID2() {
        return !!this._def.checks.find(e => e.kind === `cuid2`)
    }
    get isULID() {
        return !!this._def.checks.find(e => e.kind === `ulid`)
    }
    get isIP() {
        return !!this._def.checks.find(e => e.kind === `ip`)
    }
    get isCIDR() {
        return !!this._def.checks.find(e => e.kind === `cidr`)
    }
    get isBase64() {
        return !!this._def.checks.find(e => e.kind === `base64`)
    }
    get isBase64url() {
        return !!this._def.checks.find(e => e.kind === `base64url`)
    }
    get minLength() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
        return e
    }
    get maxLength() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
        return e
    }
}
;
Ro.create = e => new Ro({
    checks: [],
    typeName: $.ZodString,
    coerce: e?.coerce ?? !1,
    ...J(e)
});
function zo(e, t) {
    let n = (e.toString().split(`.`)[1] || ``).length
      , r = (t.toString().split(`.`)[1] || ``).length
      , i = n > r ? n : r;
    return Number.parseInt(e.toFixed(i).replace(`.`, ``)) % Number.parseInt(t.toFixed(i).replace(`.`, ``)) / 10 ** i
}
var Bo = class e extends Y {
    constructor() {
        super(...arguments),
        this.min = this.gte,
        this.max = this.lte,
        this.step = this.multipleOf
    }
    _parse(e) {
        if (this._def.coerce && (e.data = Number(e.data)),
        this._getType(e) !== R.number) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.number,
                received: t.parsedType
            }),
            W
        }
        let t, n = new U;
        for (let r of this._def.checks)
            r.kind === `int` ? L.isInteger(e.data) || (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.invalid_type,
                expected: `integer`,
                received: `float`,
                message: r.message
            }),
            n.dirty()) : r.kind === `min` ? (r.inclusive ? e.data < r.value : e.data <= r.value) && (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.too_small,
                minimum: r.value,
                type: `number`,
                inclusive: r.inclusive,
                exact: !1,
                message: r.message
            }),
            n.dirty()) : r.kind === `max` ? (r.inclusive ? e.data > r.value : e.data >= r.value) && (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.too_big,
                maximum: r.value,
                type: `number`,
                inclusive: r.inclusive,
                exact: !1,
                message: r.message
            }),
            n.dirty()) : r.kind === `multipleOf` ? zo(e.data, r.value) !== 0 && (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.not_multiple_of,
                multipleOf: r.value,
                message: r.message
            }),
            n.dirty()) : r.kind === `finite` ? Number.isFinite(e.data) || (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.not_finite,
                message: r.message
            }),
            n.dirty()) : L.assertNever(r);
        return {
            status: n.value,
            value: e.data
        }
    }
    gte(e, t) {
        return this.setLimit(`min`, e, !0, K.toString(t))
    }
    gt(e, t) {
        return this.setLimit(`min`, e, !1, K.toString(t))
    }
    lte(e, t) {
        return this.setLimit(`max`, e, !0, K.toString(t))
    }
    lt(e, t) {
        return this.setLimit(`max`, e, !1, K.toString(t))
    }
    setLimit(t, n, r, i) {
        return new e({
            ...this._def,
            checks: [...this._def.checks, {
                kind: t,
                value: n,
                inclusive: r,
                message: K.toString(i)
            }]
        })
    }
    _addCheck(t) {
        return new e({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    int(e) {
        return this._addCheck({
            kind: `int`,
            message: K.toString(e)
        })
    }
    positive(e) {
        return this._addCheck({
            kind: `min`,
            value: 0,
            inclusive: !1,
            message: K.toString(e)
        })
    }
    negative(e) {
        return this._addCheck({
            kind: `max`,
            value: 0,
            inclusive: !1,
            message: K.toString(e)
        })
    }
    nonpositive(e) {
        return this._addCheck({
            kind: `max`,
            value: 0,
            inclusive: !0,
            message: K.toString(e)
        })
    }
    nonnegative(e) {
        return this._addCheck({
            kind: `min`,
            value: 0,
            inclusive: !0,
            message: K.toString(e)
        })
    }
    multipleOf(e, t) {
        return this._addCheck({
            kind: `multipleOf`,
            value: e,
            message: K.toString(t)
        })
    }
    finite(e) {
        return this._addCheck({
            kind: `finite`,
            message: K.toString(e)
        })
    }
    safe(e) {
        return this._addCheck({
            kind: `min`,
            inclusive: !0,
            value: -(2 ** 53 - 1),
            message: K.toString(e)
        })._addCheck({
            kind: `max`,
            inclusive: !0,
            value: 2 ** 53 - 1,
            message: K.toString(e)
        })
    }
    get minValue() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
        return e
    }
    get maxValue() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
        return e
    }
    get isInt() {
        return !!this._def.checks.find(e => e.kind === `int` || e.kind === `multipleOf` && L.isInteger(e.value))
    }
    get isFinite() {
        let e = null
          , t = null;
        for (let n of this._def.checks)
            if (n.kind === `finite` || n.kind === `int` || n.kind === `multipleOf`)
                return !0;
            else
                n.kind === `min` ? (t === null || n.value > t) && (t = n.value) : n.kind === `max` && (e === null || n.value < e) && (e = n.value);
        return Number.isFinite(t) && Number.isFinite(e)
    }
}
;
Bo.create = e => new Bo({
    checks: [],
    typeName: $.ZodNumber,
    coerce: e?.coerce || !1,
    ...J(e)
});
var Vo = class e extends Y {
    constructor() {
        super(...arguments),
        this.min = this.gte,
        this.max = this.lte
    }
    _parse(e) {
        if (this._def.coerce)
            try {
                e.data = BigInt(e.data)
            } catch {
                return this._getInvalidInput(e)
            }
        if (this._getType(e) !== R.bigint)
            return this._getInvalidInput(e);
        let t, n = new U;
        for (let r of this._def.checks)
            r.kind === `min` ? (r.inclusive ? e.data < r.value : e.data <= r.value) && (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.too_small,
                type: `bigint`,
                minimum: r.value,
                inclusive: r.inclusive,
                message: r.message
            }),
            n.dirty()) : r.kind === `max` ? (r.inclusive ? e.data > r.value : e.data >= r.value) && (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.too_big,
                type: `bigint`,
                maximum: r.value,
                inclusive: r.inclusive,
                message: r.message
            }),
            n.dirty()) : r.kind === `multipleOf` ? e.data % r.value !== BigInt(0) && (t = this._getOrReturnCtx(e, t),
            H(t, {
                code: B.not_multiple_of,
                multipleOf: r.value,
                message: r.message
            }),
            n.dirty()) : L.assertNever(r);
        return {
            status: n.value,
            value: e.data
        }
    }
    _getInvalidInput(e) {
        let t = this._getOrReturnCtx(e);
        return H(t, {
            code: B.invalid_type,
            expected: R.bigint,
            received: t.parsedType
        }),
        W
    }
    gte(e, t) {
        return this.setLimit(`min`, e, !0, K.toString(t))
    }
    gt(e, t) {
        return this.setLimit(`min`, e, !1, K.toString(t))
    }
    lte(e, t) {
        return this.setLimit(`max`, e, !0, K.toString(t))
    }
    lt(e, t) {
        return this.setLimit(`max`, e, !1, K.toString(t))
    }
    setLimit(t, n, r, i) {
        return new e({
            ...this._def,
            checks: [...this._def.checks, {
                kind: t,
                value: n,
                inclusive: r,
                message: K.toString(i)
            }]
        })
    }
    _addCheck(t) {
        return new e({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    positive(e) {
        return this._addCheck({
            kind: `min`,
            value: BigInt(0),
            inclusive: !1,
            message: K.toString(e)
        })
    }
    negative(e) {
        return this._addCheck({
            kind: `max`,
            value: BigInt(0),
            inclusive: !1,
            message: K.toString(e)
        })
    }
    nonpositive(e) {
        return this._addCheck({
            kind: `max`,
            value: BigInt(0),
            inclusive: !0,
            message: K.toString(e)
        })
    }
    nonnegative(e) {
        return this._addCheck({
            kind: `min`,
            value: BigInt(0),
            inclusive: !0,
            message: K.toString(e)
        })
    }
    multipleOf(e, t) {
        return this._addCheck({
            kind: `multipleOf`,
            value: e,
            message: K.toString(t)
        })
    }
    get minValue() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
        return e
    }
    get maxValue() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
        return e
    }
}
;
Vo.create = e => new Vo({
    checks: [],
    typeName: $.ZodBigInt,
    coerce: e?.coerce ?? !1,
    ...J(e)
});
var Ho = class extends Y {
    _parse(e) {
        if (this._def.coerce && (e.data = !!e.data),
        this._getType(e) !== R.boolean) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.boolean,
                received: t.parsedType
            }),
            W
        }
        return G(e.data)
    }
}
;
Ho.create = e => new Ho({
    typeName: $.ZodBoolean,
    coerce: e?.coerce || !1,
    ...J(e)
});
var Uo = class e extends Y {
    _parse(e) {
        if (this._def.coerce && (e.data = new Date(e.data)),
        this._getType(e) !== R.date) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.date,
                received: t.parsedType
            }),
            W
        }
        if (Number.isNaN(e.data.getTime()))
            return H(this._getOrReturnCtx(e), {
                code: B.invalid_date
            }),
            W;
        let t = new U, n;
        for (let r of this._def.checks)
            r.kind === `min` ? e.data.getTime() < r.value && (n = this._getOrReturnCtx(e, n),
            H(n, {
                code: B.too_small,
                message: r.message,
                inclusive: !0,
                exact: !1,
                minimum: r.value,
                type: `date`
            }),
            t.dirty()) : r.kind === `max` ? e.data.getTime() > r.value && (n = this._getOrReturnCtx(e, n),
            H(n, {
                code: B.too_big,
                message: r.message,
                inclusive: !0,
                exact: !1,
                maximum: r.value,
                type: `date`
            }),
            t.dirty()) : L.assertNever(r);
        return {
            status: t.value,
            value: new Date(e.data.getTime())
        }
    }
    _addCheck(t) {
        return new e({
            ...this._def,
            checks: [...this._def.checks, t]
        })
    }
    min(e, t) {
        return this._addCheck({
            kind: `min`,
            value: e.getTime(),
            message: K.toString(t)
        })
    }
    max(e, t) {
        return this._addCheck({
            kind: `max`,
            value: e.getTime(),
            message: K.toString(t)
        })
    }
    get minDate() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
        return e == null ? null : new Date(e)
    }
    get maxDate() {
        let e = null;
        for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
        return e == null ? null : new Date(e)
    }
}
;
Uo.create = e => new Uo({
    checks: [],
    coerce: e?.coerce || !1,
    typeName: $.ZodDate,
    ...J(e)
});
var Wo = class extends Y {
    _parse(e) {
        if (this._getType(e) !== R.symbol) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.symbol,
                received: t.parsedType
            }),
            W
        }
        return G(e.data)
    }
}
;
Wo.create = e => new Wo({
    typeName: $.ZodSymbol,
    ...J(e)
});
var Go = class extends Y {
    _parse(e) {
        if (this._getType(e) !== R.undefined) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.undefined,
                received: t.parsedType
            }),
            W
        }
        return G(e.data)
    }
}
;
Go.create = e => new Go({
    typeName: $.ZodUndefined,
    ...J(e)
});
var Ko = class extends Y {
    _parse(e) {
        if (this._getType(e) !== R.null) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.null,
                received: t.parsedType
            }),
            W
        }
        return G(e.data)
    }
}
;
Ko.create = e => new Ko({
    typeName: $.ZodNull,
    ...J(e)
});
var qo = class extends Y {
    constructor() {
        super(...arguments),
        this._any = !0
    }
    _parse(e) {
        return G(e.data)
    }
}
;
qo.create = e => new qo({
    typeName: $.ZodAny,
    ...J(e)
});
var Jo = class extends Y {
    constructor() {
        super(...arguments),
        this._unknown = !0
    }
    _parse(e) {
        return G(e.data)
    }
}
;
Jo.create = e => new Jo({
    typeName: $.ZodUnknown,
    ...J(e)
});
var Yo = class extends Y {
    _parse(e) {
        let t = this._getOrReturnCtx(e);
        return H(t, {
            code: B.invalid_type,
            expected: R.never,
            received: t.parsedType
        }),
        W
    }
}
;
Yo.create = e => new Yo({
    typeName: $.ZodNever,
    ...J(e)
});
var Xo = class extends Y {
    _parse(e) {
        if (this._getType(e) !== R.undefined) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.void,
                received: t.parsedType
            }),
            W
        }
        return G(e.data)
    }
}
;
Xo.create = e => new Xo({
    typeName: $.ZodVoid,
    ...J(e)
});
var Zo = class e extends Y {
    _parse(e) {
        let {ctx: t, status: n} = this._processInputParams(e)
          , r = this._def;
        if (t.parsedType !== R.array)
            return H(t, {
                code: B.invalid_type,
                expected: R.array,
                received: t.parsedType
            }),
            W;
        if (r.exactLength !== null) {
            let e = t.data.length > r.exactLength.value
              , i = t.data.length < r.exactLength.value;
            (e || i) && (H(t, {
                code: e ? B.too_big : B.too_small,
                minimum: i ? r.exactLength.value : void 0,
                maximum: e ? r.exactLength.value : void 0,
                type: `array`,
                inclusive: !0,
                exact: !0,
                message: r.exactLength.message
            }),
            n.dirty())
        }
        if (r.minLength !== null && t.data.length < r.minLength.value && (H(t, {
            code: B.too_small,
            minimum: r.minLength.value,
            type: `array`,
            inclusive: !0,
            exact: !1,
            message: r.minLength.message
        }),
        n.dirty()),
        r.maxLength !== null && t.data.length > r.maxLength.value && (H(t, {
            code: B.too_big,
            maximum: r.maxLength.value,
            type: `array`,
            inclusive: !0,
            exact: !1,
            message: r.maxLength.message
        }),
        n.dirty()),
        t.common.async)
            return Promise.all([...t.data].map( (e, n) => r.type._parseAsync(new q(t,e,t.path,n)))).then(e => U.mergeArray(n, e));
        let i = [...t.data].map( (e, n) => r.type._parseSync(new q(t,e,t.path,n)));
        return U.mergeArray(n, i)
    }
    get element() {
        return this._def.type
    }
    min(t, n) {
        return new e({
            ...this._def,
            minLength: {
                value: t,
                message: K.toString(n)
            }
        })
    }
    max(t, n) {
        return new e({
            ...this._def,
            maxLength: {
                value: t,
                message: K.toString(n)
            }
        })
    }
    length(t, n) {
        return new e({
            ...this._def,
            exactLength: {
                value: t,
                message: K.toString(n)
            }
        })
    }
    nonempty(e) {
        return this.min(1, e)
    }
}
;
Zo.create = (e, t) => new Zo({
    type: e,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: $.ZodArray,
    ...J(t)
});
function Qo(e) {
    if (e instanceof X) {
        let t = {};
        for (let n in e.shape) {
            let r = e.shape[n];
            t[n] = Q.create(Qo(r))
        }
        return new X({
            ...e._def,
            shape: () => t
        })
    } else if (e instanceof Zo)
        return new Zo({
            ...e._def,
            type: Qo(e.element)
        });
    else if (e instanceof Q)
        return Q.create(Qo(e.unwrap()));
    else if (e instanceof hs)
        return hs.create(Qo(e.unwrap()));
    else if (e instanceof is)
        return is.create(e.items.map(e => Qo(e)));
    else
        return e
}
var X = class e extends Y {
    constructor() {
        super(...arguments),
        this._cached = null,
        this.nonstrict = this.passthrough,
        this.augment = this.extend
    }
    _getCached() {
        if (this._cached !== null)
            return this._cached;
        let e = this._def.shape()
          , t = L.objectKeys(e);
        return this._cached = {
            shape: e,
            keys: t
        },
        this._cached
    }
    _parse(e) {
        if (this._getType(e) !== R.object) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.object,
                received: t.parsedType
            }),
            W
        }
        let {status: t, ctx: n} = this._processInputParams(e)
          , {shape: r, keys: i} = this._getCached()
          , a = [];
        if (!(this._def.catchall instanceof Yo && this._def.unknownKeys === `strip`))
            for (let e in n.data)
                i.includes(e) || a.push(e);
        let o = [];
        for (let e of i) {
            let t = r[e]
              , i = n.data[e];
            o.push({
                key: {
                    status: `valid`,
                    value: e
                },
                value: t._parse(new q(n,i,n.path,e)),
                alwaysSet: e in n.data
            })
        }
        if (this._def.catchall instanceof Yo) {
            let e = this._def.unknownKeys;
            if (e === `passthrough`)
                for (let e of a)
                    o.push({
                        key: {
                            status: `valid`,
                            value: e
                        },
                        value: {
                            status: `valid`,
                            value: n.data[e]
                        }
                    });
            else if (e === `strict`)
                a.length > 0 && (H(n, {
                    code: B.unrecognized_keys,
                    keys: a
                }),
                t.dirty());
            else if (e !== `strip`)
                throw Error(`Internal ZodObject error: invalid unknownKeys value.`)
        } else {
            let e = this._def.catchall;
            for (let t of a) {
                let r = n.data[t];
                o.push({
                    key: {
                        status: `valid`,
                        value: t
                    },
                    value: e._parse(new q(n,r,n.path,t)),
                    alwaysSet: t in n.data
                })
            }
        }
        return n.common.async ? Promise.resolve().then(async () => {
            let e = [];
            for (let t of o) {
                let n = await t.key
                  , r = await t.value;
                e.push({
                    key: n,
                    value: r,
                    alwaysSet: t.alwaysSet
                })
            }
            return e
        }
        ).then(e => U.mergeObjectSync(t, e)) : U.mergeObjectSync(t, o)
    }
    get shape() {
        return this._def.shape()
    }
    strict(t) {
        return K.errToObj,
        new e({
            ...this._def,
            unknownKeys: `strict`,
            ...t === void 0 ? {} : {
                errorMap: (e, n) => {
                    let r = this._def.errorMap?.(e, n).message ?? n.defaultError;
                    return e.code === `unrecognized_keys` ? {
                        message: K.errToObj(t).message ?? r
                    } : {
                        message: r
                    }
                }
            }
        })
    }
    strip() {
        return new e({
            ...this._def,
            unknownKeys: `strip`
        })
    }
    passthrough() {
        return new e({
            ...this._def,
            unknownKeys: `passthrough`
        })
    }
    extend(t) {
        return new e({
            ...this._def,
            shape: () => ({
                ...this._def.shape(),
                ...t
            })
        })
    }
    merge(t) {
        return new e({
            unknownKeys: t._def.unknownKeys,
            catchall: t._def.catchall,
            shape: () => ({
                ...this._def.shape(),
                ...t._def.shape()
            }),
            typeName: $.ZodObject
        })
    }
    setKey(e, t) {
        return this.augment({
            [e]: t
        })
    }
    catchall(t) {
        return new e({
            ...this._def,
            catchall: t
        })
    }
    pick(t) {
        let n = {};
        for (let e of L.objectKeys(t))
            t[e] && this.shape[e] && (n[e] = this.shape[e]);
        return new e({
            ...this._def,
            shape: () => n
        })
    }
    omit(t) {
        let n = {};
        for (let e of L.objectKeys(this.shape))
            t[e] || (n[e] = this.shape[e]);
        return new e({
            ...this._def,
            shape: () => n
        })
    }
    deepPartial() {
        return Qo(this)
    }
    partial(t) {
        let n = {};
        for (let e of L.objectKeys(this.shape)) {
            let r = this.shape[e];
            t && !t[e] ? n[e] = r : n[e] = r.optional()
        }
        return new e({
            ...this._def,
            shape: () => n
        })
    }
    required(t) {
        let n = {};
        for (let e of L.objectKeys(this.shape))
            if (t && !t[e])
                n[e] = this.shape[e];
            else {
                let t = this.shape[e];
                for (; t instanceof Q; )
                    t = t._def.innerType;
                n[e] = t
            }
        return new e({
            ...this._def,
            shape: () => n
        })
    }
    keyof() {
        return ds(L.objectKeys(this.shape))
    }
}
;
X.create = (e, t) => new X({
    shape: () => e,
    unknownKeys: `strip`,
    catchall: Yo.create(),
    typeName: $.ZodObject,
    ...J(t)
}),
X.strictCreate = (e, t) => new X({
    shape: () => e,
    unknownKeys: `strict`,
    catchall: Yo.create(),
    typeName: $.ZodObject,
    ...J(t)
}),
X.lazycreate = (e, t) => new X({
    shape: e,
    unknownKeys: `strip`,
    catchall: Yo.create(),
    typeName: $.ZodObject,
    ...J(t)
});
var $o = class extends Y {
    _parse(e) {
        let {ctx: t} = this._processInputParams(e)
          , n = this._def.options;
        function r(e) {
            for (let t of e)
                if (t.result.status === `valid`)
                    return t.result;
            for (let n of e)
                if (n.result.status === `dirty`)
                    return t.common.issues.push(...n.ctx.common.issues),
                    n.result;
            let n = e.map(e => new V(e.ctx.common.issues));
            return H(t, {
                code: B.invalid_union,
                unionErrors: n
            }),
            W
        }
        if (t.common.async)
            return Promise.all(n.map(async e => {
                let n = {
                    ...t,
                    common: {
                        ...t.common,
                        issues: []
                    },
                    parent: null
                };
                return {
                    result: await e._parseAsync({
                        data: t.data,
                        path: t.path,
                        parent: n
                    }),
                    ctx: n
                }
            }
            )).then(r);
        {
            let e, r = [];
            for (let i of n) {
                let n = {
                    ...t,
                    common: {
                        ...t.common,
                        issues: []
                    },
                    parent: null
                }
                  , a = i._parseSync({
                    data: t.data,
                    path: t.path,
                    parent: n
                });
                if (a.status === `valid`)
                    return a;
                a.status === `dirty` && !e && (e = {
                    result: a,
                    ctx: n
                }),
                n.common.issues.length && r.push(n.common.issues)
            }
            if (e)
                return t.common.issues.push(...e.ctx.common.issues),
                e.result;
            let i = r.map(e => new V(e));
            return H(t, {
                code: B.invalid_union,
                unionErrors: i
            }),
            W
        }
    }
    get options() {
        return this._def.options
    }
}
;
$o.create = (e, t) => new $o({
    options: e,
    typeName: $.ZodUnion,
    ...J(t)
});
var es = e => e instanceof ls ? es(e.schema) : e instanceof Z ? es(e.innerType()) : e instanceof us ? [e.value] : e instanceof fs ? e.options : e instanceof ps ? L.objectValues(e.enum) : e instanceof gs ? es(e._def.innerType) : e instanceof Go ? [void 0] : e instanceof Ko ? [null] : e instanceof Q ? [void 0, ...es(e.unwrap())] : e instanceof hs ? [null, ...es(e.unwrap())] : e instanceof ys || e instanceof xs ? es(e.unwrap()) : e instanceof _s ? es(e._def.innerType) : []
  , ts = class e extends Y {
    _parse(e) {
        let {ctx: t} = this._processInputParams(e);
        if (t.parsedType !== R.object)
            return H(t, {
                code: B.invalid_type,
                expected: R.object,
                received: t.parsedType
            }),
            W;
        let n = this.discriminator
          , r = t.data[n]
          , i = this.optionsMap.get(r);
        return i ? t.common.async ? i._parseAsync({
            data: t.data,
            path: t.path,
            parent: t
        }) : i._parseSync({
            data: t.data,
            path: t.path,
            parent: t
        }) : (H(t, {
            code: B.invalid_union_discriminator,
            options: Array.from(this.optionsMap.keys()),
            path: [n]
        }),
        W)
    }
    get discriminator() {
        return this._def.discriminator
    }
    get options() {
        return this._def.options
    }
    get optionsMap() {
        return this._def.optionsMap
    }
    static create(t, n, r) {
        let i = new Map;
        for (let e of n) {
            let n = es(e.shape[t]);
            if (!n.length)
                throw Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);
            for (let r of n) {
                if (i.has(r))
                    throw Error(`Discriminator property ${String(t)} has duplicate value ${String(r)}`);
                i.set(r, e)
            }
        }
        return new e({
            typeName: $.ZodDiscriminatedUnion,
            discriminator: t,
            options: n,
            optionsMap: i,
            ...J(r)
        })
    }
}
;
function ns(e, t) {
    let n = z(e)
      , r = z(t);
    if (e === t)
        return {
            valid: !0,
            data: e
        };
    if (n === R.object && r === R.object) {
        let n = L.objectKeys(t)
          , r = L.objectKeys(e).filter(e => n.indexOf(e) !== -1)
          , i = {
            ...e,
            ...t
        };
        for (let n of r) {
            let r = ns(e[n], t[n]);
            if (!r.valid)
                return {
                    valid: !1
                };
            i[n] = r.data
        }
        return {
            valid: !0,
            data: i
        }
    } else if (n === R.array && r === R.array) {
        if (e.length !== t.length)
            return {
                valid: !1
            };
        let n = [];
        for (let r = 0; r < e.length; r++) {
            let i = e[r]
              , a = t[r]
              , o = ns(i, a);
            if (!o.valid)
                return {
                    valid: !1
                };
            n.push(o.data)
        }
        return {
            valid: !0,
            data: n
        }
    } else if (n === R.date && r === R.date && +e == +t)
        return {
            valid: !0,
            data: e
        };
    else
        return {
            valid: !1
        }
}
var rs = class extends Y {
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e)
          , r = (e, r) => {
            if (co(e) || co(r))
                return W;
            let i = ns(e.value, r.value);
            return i.valid ? ((lo(e) || lo(r)) && t.dirty(),
            {
                status: t.value,
                value: i.data
            }) : (H(n, {
                code: B.invalid_intersection_types
            }),
            W)
        }
        ;
        return n.common.async ? Promise.all([this._def.left._parseAsync({
            data: n.data,
            path: n.path,
            parent: n
        }), this._def.right._parseAsync({
            data: n.data,
            path: n.path,
            parent: n
        })]).then( ([e,t]) => r(e, t)) : r(this._def.left._parseSync({
            data: n.data,
            path: n.path,
            parent: n
        }), this._def.right._parseSync({
            data: n.data,
            path: n.path,
            parent: n
        }))
    }
}
;
rs.create = (e, t, n) => new rs({
    left: e,
    right: t,
    typeName: $.ZodIntersection,
    ...J(n)
});
var is = class e extends Y {
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== R.array)
            return H(n, {
                code: B.invalid_type,
                expected: R.array,
                received: n.parsedType
            }),
            W;
        if (n.data.length < this._def.items.length)
            return H(n, {
                code: B.too_small,
                minimum: this._def.items.length,
                inclusive: !0,
                exact: !1,
                type: `array`
            }),
            W;
        !this._def.rest && n.data.length > this._def.items.length && (H(n, {
            code: B.too_big,
            maximum: this._def.items.length,
            inclusive: !0,
            exact: !1,
            type: `array`
        }),
        t.dirty());
        let r = [...n.data].map( (e, t) => {
            let r = this._def.items[t] || this._def.rest;
            return r ? r._parse(new q(n,e,n.path,t)) : null
        }
        ).filter(e => !!e);
        return n.common.async ? Promise.all(r).then(e => U.mergeArray(t, e)) : U.mergeArray(t, r)
    }
    get items() {
        return this._def.items
    }
    rest(t) {
        return new e({
            ...this._def,
            rest: t
        })
    }
}
;
is.create = (e, t) => {
    if (!Array.isArray(e))
        throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);
    return new is({
        items: e,
        typeName: $.ZodTuple,
        rest: null,
        ...J(t)
    })
}
;
var as = class e extends Y {
    get keySchema() {
        return this._def.keyType
    }
    get valueSchema() {
        return this._def.valueType
    }
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== R.object)
            return H(n, {
                code: B.invalid_type,
                expected: R.object,
                received: n.parsedType
            }),
            W;
        let r = []
          , i = this._def.keyType
          , a = this._def.valueType;
        for (let e in n.data)
            r.push({
                key: i._parse(new q(n,e,n.path,e)),
                value: a._parse(new q(n,n.data[e],n.path,e)),
                alwaysSet: e in n.data
            });
        return n.common.async ? U.mergeObjectAsync(t, r) : U.mergeObjectSync(t, r)
    }
    get element() {
        return this._def.valueType
    }
    static create(t, n, r) {
        return n instanceof Y ? new e({
            keyType: t,
            valueType: n,
            typeName: $.ZodRecord,
            ...J(r)
        }) : new e({
            keyType: Ro.create(),
            valueType: t,
            typeName: $.ZodRecord,
            ...J(n)
        })
    }
}
  , os = class extends Y {
    get keySchema() {
        return this._def.keyType
    }
    get valueSchema() {
        return this._def.valueType
    }
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== R.map)
            return H(n, {
                code: B.invalid_type,
                expected: R.map,
                received: n.parsedType
            }),
            W;
        let r = this._def.keyType
          , i = this._def.valueType
          , a = [...n.data.entries()].map( ([e,t], a) => ({
            key: r._parse(new q(n,e,n.path,[a, `key`])),
            value: i._parse(new q(n,t,n.path,[a, `value`]))
        }));
        if (n.common.async) {
            let e = new Map;
            return Promise.resolve().then(async () => {
                for (let n of a) {
                    let r = await n.key
                      , i = await n.value;
                    if (r.status === `aborted` || i.status === `aborted`)
                        return W;
                    (r.status === `dirty` || i.status === `dirty`) && t.dirty(),
                    e.set(r.value, i.value)
                }
                return {
                    status: t.value,
                    value: e
                }
            }
            )
        } else {
            let e = new Map;
            for (let n of a) {
                let r = n.key
                  , i = n.value;
                if (r.status === `aborted` || i.status === `aborted`)
                    return W;
                (r.status === `dirty` || i.status === `dirty`) && t.dirty(),
                e.set(r.value, i.value)
            }
            return {
                status: t.value,
                value: e
            }
        }
    }
}
;
os.create = (e, t, n) => new os({
    valueType: t,
    keyType: e,
    typeName: $.ZodMap,
    ...J(n)
});
var ss = class e extends Y {
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e);
        if (n.parsedType !== R.set)
            return H(n, {
                code: B.invalid_type,
                expected: R.set,
                received: n.parsedType
            }),
            W;
        let r = this._def;
        r.minSize !== null && n.data.size < r.minSize.value && (H(n, {
            code: B.too_small,
            minimum: r.minSize.value,
            type: `set`,
            inclusive: !0,
            exact: !1,
            message: r.minSize.message
        }),
        t.dirty()),
        r.maxSize !== null && n.data.size > r.maxSize.value && (H(n, {
            code: B.too_big,
            maximum: r.maxSize.value,
            type: `set`,
            inclusive: !0,
            exact: !1,
            message: r.maxSize.message
        }),
        t.dirty());
        let i = this._def.valueType;
        function a(e) {
            let n = new Set;
            for (let r of e) {
                if (r.status === `aborted`)
                    return W;
                r.status === `dirty` && t.dirty(),
                n.add(r.value)
            }
            return {
                status: t.value,
                value: n
            }
        }
        let o = [...n.data.values()].map( (e, t) => i._parse(new q(n,e,n.path,t)));
        return n.common.async ? Promise.all(o).then(e => a(e)) : a(o)
    }
    min(t, n) {
        return new e({
            ...this._def,
            minSize: {
                value: t,
                message: K.toString(n)
            }
        })
    }
    max(t, n) {
        return new e({
            ...this._def,
            maxSize: {
                value: t,
                message: K.toString(n)
            }
        })
    }
    size(e, t) {
        return this.min(e, t).max(e, t)
    }
    nonempty(e) {
        return this.min(1, e)
    }
}
;
ss.create = (e, t) => new ss({
    valueType: e,
    minSize: null,
    maxSize: null,
    typeName: $.ZodSet,
    ...J(t)
});
var cs = class e extends Y {
    constructor() {
        super(...arguments),
        this.validate = this.implement
    }
    _parse(e) {
        let {ctx: t} = this._processInputParams(e);
        if (t.parsedType !== R.function)
            return H(t, {
                code: B.invalid_type,
                expected: R.function,
                received: t.parsedType
            }),
            W;
        function n(e, n) {
            return oo({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, ao(), ro].filter(e => !!e),
                issueData: {
                    code: B.invalid_arguments,
                    argumentsError: n
                }
            })
        }
        function r(e, n) {
            return oo({
                data: e,
                path: t.path,
                errorMaps: [t.common.contextualErrorMap, t.schemaErrorMap, ao(), ro].filter(e => !!e),
                issueData: {
                    code: B.invalid_return_type,
                    returnTypeError: n
                }
            })
        }
        let i = {
            errorMap: t.common.contextualErrorMap
        }
          , a = t.data;
        if (this._def.returns instanceof ms) {
            let e = this;
            return G(async function(...t) {
                let o = new V([])
                  , s = await e._def.args.parseAsync(t, i).catch(e => {
                    throw o.addIssue(n(t, e)),
                    o
                }
                )
                  , c = await Reflect.apply(a, this, s);
                return await e._def.returns._def.type.parseAsync(c, i).catch(e => {
                    throw o.addIssue(r(c, e)),
                    o
                }
                )
            })
        } else {
            let e = this;
            return G(function(...t) {
                let o = e._def.args.safeParse(t, i);
                if (!o.success)
                    throw new V([n(t, o.error)]);
                let s = Reflect.apply(a, this, o.data)
                  , c = e._def.returns.safeParse(s, i);
                if (!c.success)
                    throw new V([r(s, c.error)]);
                return c.data
            })
        }
    }
    parameters() {
        return this._def.args
    }
    returnType() {
        return this._def.returns
    }
    args(...t) {
        return new e({
            ...this._def,
            args: is.create(t).rest(Jo.create())
        })
    }
    returns(t) {
        return new e({
            ...this._def,
            returns: t
        })
    }
    implement(e) {
        return this.parse(e)
    }
    strictImplement(e) {
        return this.parse(e)
    }
    static create(t, n, r) {
        return new e({
            args: t || is.create([]).rest(Jo.create()),
            returns: n || Jo.create(),
            typeName: $.ZodFunction,
            ...J(r)
        })
    }
}
  , ls = class extends Y {
    get schema() {
        return this._def.getter()
    }
    _parse(e) {
        let {ctx: t} = this._processInputParams(e);
        return this._def.getter()._parse({
            data: t.data,
            path: t.path,
            parent: t
        })
    }
}
;
ls.create = (e, t) => new ls({
    getter: e,
    typeName: $.ZodLazy,
    ...J(t)
});
var us = class extends Y {
    _parse(e) {
        if (e.data !== this._def.value) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                received: t.data,
                code: B.invalid_literal,
                expected: this._def.value
            }),
            W
        }
        return {
            status: `valid`,
            value: e.data
        }
    }
    get value() {
        return this._def.value
    }
}
;
us.create = (e, t) => new us({
    value: e,
    typeName: $.ZodLiteral,
    ...J(t)
});
function ds(e, t) {
    return new fs({
        values: e,
        typeName: $.ZodEnum,
        ...J(t)
    })
}
var fs = class e extends Y {
    _parse(e) {
        if (typeof e.data != `string`) {
            let t = this._getOrReturnCtx(e)
              , n = this._def.values;
            return H(t, {
                expected: L.joinValues(n),
                received: t.parsedType,
                code: B.invalid_type
            }),
            W
        }
        if (this._cache ||= new Set(this._def.values),
        !this._cache.has(e.data)) {
            let t = this._getOrReturnCtx(e)
              , n = this._def.values;
            return H(t, {
                received: t.data,
                code: B.invalid_enum_value,
                options: n
            }),
            W
        }
        return G(e.data)
    }
    get options() {
        return this._def.values
    }
    get enum() {
        let e = {};
        for (let t of this._def.values)
            e[t] = t;
        return e
    }
    get Values() {
        let e = {};
        for (let t of this._def.values)
            e[t] = t;
        return e
    }
    get Enum() {
        let e = {};
        for (let t of this._def.values)
            e[t] = t;
        return e
    }
    extract(t, n=this._def) {
        return e.create(t, {
            ...this._def,
            ...n
        })
    }
    exclude(t, n=this._def) {
        return e.create(this.options.filter(e => !t.includes(e)), {
            ...this._def,
            ...n
        })
    }
}
;
fs.create = ds;
var ps = class extends Y {
    _parse(e) {
        let t = L.getValidEnumValues(this._def.values)
          , n = this._getOrReturnCtx(e);
        if (n.parsedType !== R.string && n.parsedType !== R.number) {
            let e = L.objectValues(t);
            return H(n, {
                expected: L.joinValues(e),
                received: n.parsedType,
                code: B.invalid_type
            }),
            W
        }
        if (this._cache ||= new Set(L.getValidEnumValues(this._def.values)),
        !this._cache.has(e.data)) {
            let e = L.objectValues(t);
            return H(n, {
                received: n.data,
                code: B.invalid_enum_value,
                options: e
            }),
            W
        }
        return G(e.data)
    }
    get enum() {
        return this._def.values
    }
}
;
ps.create = (e, t) => new ps({
    values: e,
    typeName: $.ZodNativeEnum,
    ...J(t)
});
var ms = class extends Y {
    unwrap() {
        return this._def.type
    }
    _parse(e) {
        let {ctx: t} = this._processInputParams(e);
        return t.parsedType !== R.promise && t.common.async === !1 ? (H(t, {
            code: B.invalid_type,
            expected: R.promise,
            received: t.parsedType
        }),
        W) : G((t.parsedType === R.promise ? t.data : Promise.resolve(t.data)).then(e => this._def.type.parseAsync(e, {
            path: t.path,
            errorMap: t.common.contextualErrorMap
        })))
    }
}
;
ms.create = (e, t) => new ms({
    type: e,
    typeName: $.ZodPromise,
    ...J(t)
});
var Z = class extends Y {
    innerType() {
        return this._def.schema
    }
    sourceType() {
        return this._def.schema._def.typeName === $.ZodEffects ? this._def.schema.sourceType() : this._def.schema
    }
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e)
          , r = this._def.effect || null
          , i = {
            addIssue: e => {
                H(n, e),
                e.fatal ? t.abort() : t.dirty()
            }
            ,
            get path() {
                return n.path
            }
        };
        if (i.addIssue = i.addIssue.bind(i),
        r.type === `preprocess`) {
            let e = r.transform(n.data, i);
            if (n.common.async)
                return Promise.resolve(e).then(async e => {
                    if (t.value === `aborted`)
                        return W;
                    let r = await this._def.schema._parseAsync({
                        data: e,
                        path: n.path,
                        parent: n
                    });
                    return r.status === `aborted` ? W : r.status === `dirty` || t.value === `dirty` ? so(r.value) : r
                }
                );
            {
                if (t.value === `aborted`)
                    return W;
                let r = this._def.schema._parseSync({
                    data: e,
                    path: n.path,
                    parent: n
                });
                return r.status === `aborted` ? W : r.status === `dirty` || t.value === `dirty` ? so(r.value) : r
            }
        }
        if (r.type === `refinement`) {
            let e = e => {
                let t = r.refinement(e, i);
                if (n.common.async)
                    return Promise.resolve(t);
                if (t instanceof Promise)
                    throw Error(`Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`);
                return e
            }
            ;
            if (n.common.async === !1) {
                let r = this._def.schema._parseSync({
                    data: n.data,
                    path: n.path,
                    parent: n
                });
                return r.status === `aborted` ? W : (r.status === `dirty` && t.dirty(),
                e(r.value),
                {
                    status: t.value,
                    value: r.value
                })
            } else
                return this._def.schema._parseAsync({
                    data: n.data,
                    path: n.path,
                    parent: n
                }).then(n => n.status === `aborted` ? W : (n.status === `dirty` && t.dirty(),
                e(n.value).then( () => ({
                    status: t.value,
                    value: n.value
                }))))
        }
        if (r.type === `transform`)
            if (n.common.async === !1) {
                let e = this._def.schema._parseSync({
                    data: n.data,
                    path: n.path,
                    parent: n
                });
                if (!uo(e))
                    return W;
                let a = r.transform(e.value, i);
                if (a instanceof Promise)
                    throw Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
                return {
                    status: t.value,
                    value: a
                }
            } else
                return this._def.schema._parseAsync({
                    data: n.data,
                    path: n.path,
                    parent: n
                }).then(e => uo(e) ? Promise.resolve(r.transform(e.value, i)).then(e => ({
                    status: t.value,
                    value: e
                })) : W);
        L.assertNever(r)
    }
}
;
Z.create = (e, t, n) => new Z({
    schema: e,
    typeName: $.ZodEffects,
    effect: t,
    ...J(n)
}),
Z.createWithPreprocess = (e, t, n) => new Z({
    schema: t,
    effect: {
        type: `preprocess`,
        transform: e
    },
    typeName: $.ZodEffects,
    ...J(n)
});
var Q = class extends Y {
    _parse(e) {
        return this._getType(e) === R.undefined ? G(void 0) : this._def.innerType._parse(e)
    }
    unwrap() {
        return this._def.innerType
    }
}
;
Q.create = (e, t) => new Q({
    innerType: e,
    typeName: $.ZodOptional,
    ...J(t)
});
var hs = class extends Y {
    _parse(e) {
        return this._getType(e) === R.null ? G(null) : this._def.innerType._parse(e)
    }
    unwrap() {
        return this._def.innerType
    }
}
;
hs.create = (e, t) => new hs({
    innerType: e,
    typeName: $.ZodNullable,
    ...J(t)
});
var gs = class extends Y {
    _parse(e) {
        let {ctx: t} = this._processInputParams(e)
          , n = t.data;
        return t.parsedType === R.undefined && (n = this._def.defaultValue()),
        this._def.innerType._parse({
            data: n,
            path: t.path,
            parent: t
        })
    }
    removeDefault() {
        return this._def.innerType
    }
}
;
gs.create = (e, t) => new gs({
    innerType: e,
    typeName: $.ZodDefault,
    defaultValue: typeof t.default == `function` ? t.default : () => t.default,
    ...J(t)
});
var _s = class extends Y {
    _parse(e) {
        let {ctx: t} = this._processInputParams(e)
          , n = {
            ...t,
            common: {
                ...t.common,
                issues: []
            }
        }
          , r = this._def.innerType._parse({
            data: n.data,
            path: n.path,
            parent: {
                ...n
            }
        });
        return fo(r) ? r.then(e => ({
            status: `valid`,
            value: e.status === `valid` ? e.value : this._def.catchValue({
                get error() {
                    return new V(n.common.issues)
                },
                input: n.data
            })
        })) : {
            status: `valid`,
            value: r.status === `valid` ? r.value : this._def.catchValue({
                get error() {
                    return new V(n.common.issues)
                },
                input: n.data
            })
        }
    }
    removeCatch() {
        return this._def.innerType
    }
}
;
_s.create = (e, t) => new _s({
    innerType: e,
    typeName: $.ZodCatch,
    catchValue: typeof t.catch == `function` ? t.catch : () => t.catch,
    ...J(t)
});
var vs = class extends Y {
    _parse(e) {
        if (this._getType(e) !== R.nan) {
            let t = this._getOrReturnCtx(e);
            return H(t, {
                code: B.invalid_type,
                expected: R.nan,
                received: t.parsedType
            }),
            W
        }
        return {
            status: `valid`,
            value: e.data
        }
    }
}
;
vs.create = e => new vs({
    typeName: $.ZodNaN,
    ...J(e)
});
var ys = class extends Y {
    _parse(e) {
        let {ctx: t} = this._processInputParams(e)
          , n = t.data;
        return this._def.type._parse({
            data: n,
            path: t.path,
            parent: t
        })
    }
    unwrap() {
        return this._def.type
    }
}
  , bs = class e extends Y {
    _parse(e) {
        let {status: t, ctx: n} = this._processInputParams(e);
        if (n.common.async)
            return (async () => {
                let e = await this._def.in._parseAsync({
                    data: n.data,
                    path: n.path,
                    parent: n
                });
                return e.status === `aborted` ? W : e.status === `dirty` ? (t.dirty(),
                so(e.value)) : this._def.out._parseAsync({
                    data: e.value,
                    path: n.path,
                    parent: n
                })
            }
            )();
        {
            let e = this._def.in._parseSync({
                data: n.data,
                path: n.path,
                parent: n
            });
            return e.status === `aborted` ? W : e.status === `dirty` ? (t.dirty(),
            {
                status: `dirty`,
                value: e.value
            }) : this._def.out._parseSync({
                data: e.value,
                path: n.path,
                parent: n
            })
        }
    }
    static create(t, n) {
        return new e({
            in: t,
            out: n,
            typeName: $.ZodPipeline
        })
    }
}
  , xs = class extends Y {
    _parse(e) {
        let t = this._def.innerType._parse(e)
          , n = e => (uo(e) && (e.value = Object.freeze(e.value)),
        e);
        return fo(t) ? t.then(e => n(e)) : n(t)
    }
    unwrap() {
        return this._def.innerType
    }
}
;
xs.create = (e, t) => new xs({
    innerType: e,
    typeName: $.ZodReadonly,
    ...J(t)
}),
X.lazycreate;
var $;
(function(e) {
    e.ZodString = `ZodString`,
    e.ZodNumber = `ZodNumber`,
    e.ZodNaN = `ZodNaN`,
    e.ZodBigInt = `ZodBigInt`,
    e.ZodBoolean = `ZodBoolean`,
    e.ZodDate = `ZodDate`,
    e.ZodSymbol = `ZodSymbol`,
    e.ZodUndefined = `ZodUndefined`,
    e.ZodNull = `ZodNull`,
    e.ZodAny = `ZodAny`,
    e.ZodUnknown = `ZodUnknown`,
    e.ZodNever = `ZodNever`,
    e.ZodVoid = `ZodVoid`,
    e.ZodArray = `ZodArray`,
    e.ZodObject = `ZodObject`,
    e.ZodUnion = `ZodUnion`,
    e.ZodDiscriminatedUnion = `ZodDiscriminatedUnion`,
    e.ZodIntersection = `ZodIntersection`,
    e.ZodTuple = `ZodTuple`,
    e.ZodRecord = `ZodRecord`,
    e.ZodMap = `ZodMap`,
    e.ZodSet = `ZodSet`,
    e.ZodFunction = `ZodFunction`,
    e.ZodLazy = `ZodLazy`,
    e.ZodLiteral = `ZodLiteral`,
    e.ZodEnum = `ZodEnum`,
    e.ZodEffects = `ZodEffects`,
    e.ZodNativeEnum = `ZodNativeEnum`,
    e.ZodOptional = `ZodOptional`,
    e.ZodNullable = `ZodNullable`,
    e.ZodDefault = `ZodDefault`,
    e.ZodCatch = `ZodCatch`,
    e.ZodPromise = `ZodPromise`,
    e.ZodBranded = `ZodBranded`,
    e.ZodPipeline = `ZodPipeline`,
    e.ZodReadonly = `ZodReadonly`
}
)($ ||= {});
var Ss = Ro.create;
Bo.create,
vs.create,
Vo.create;
var Cs = Ho.create;
Uo.create,
Wo.create,
Go.create,
Ko.create,
qo.create,
Jo.create,
Yo.create,
Xo.create;
var ws = Zo.create
  , Ts = X.create;
X.strictCreate,
$o.create;
var Es = ts.create;
rs.create,
is.create,
as.create,
os.create,
ss.create,
cs.create,
ls.create;
var Ds = us.create
  , Os = fs.create;
ps.create,
ms.create,
Z.create,
Q.create,
hs.create,
Z.createWithPreprocess,
bs.create;
var ks = {
    string: (e => Ro.create({
        ...e,
        coerce: !0
    })),
    number: (e => Bo.create({
        ...e,
        coerce: !0
    })),
    boolean: (e => Ho.create({
        ...e,
        coerce: !0
    })),
    bigint: (e => Vo.create({
        ...e,
        coerce: !0
    })),
    date: (e => Uo.create({
        ...e,
        coerce: !0
    }))
}
  , As = e => {
    let t, n = new Set, r = (e, r) => {
        let i = typeof e == `function` ? e(t) : e;
        if (!Object.is(i, t)) {
            let e = t;
            t = r ?? (typeof i != `object` || !i) ? i : Object.assign({}, t, i),
            n.forEach(n => n(t, e))
        }
    }
    , i = () => t, a = {
        setState: r,
        getState: i,
        getInitialState: () => o,
        subscribe: e => (n.add(e),
        () => n.delete(e)),
        destroy: () => {
            n.clear()
        }
    }, o = t = e(r, i, a);
    return a
}
  , js = e => e ? As(e) : As
  , {useDebugValue: Ms} = N.default
  , {useSyncExternalStoreWithSelector: Ns} = zi.default
  , Ps = e => e;
function Fs(e, t=Ps, n) {
    let r = Ns(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
    return Ms(r),
    r
}
var Is = (e, t) => {
    let n = js(e)
      , r = (e, r=t) => Fs(n, e, r);
    return Object.assign(r, n),
    r
}
  , Ls = (e, t) => e ? Is(e, t) : Is;
function Rs(e, t) {
    if (Object.is(e, t))
        return !0;
    if (typeof e != `object` || !e || typeof t != `object` || !t)
        return !1;
    if (e instanceof Map && t instanceof Map) {
        if (e.size !== t.size)
            return !1;
        for (let[n,r] of e)
            if (!Object.is(r, t.get(n)))
                return !1;
        return !0
    }
    if (e instanceof Set && t instanceof Set) {
        if (e.size !== t.size)
            return !1;
        for (let n of e)
            if (!t.has(n))
                return !1;
        return !0
    }
    let n = Object.keys(e);
    if (n.length !== Object.keys(t).length)
        return !1;
    for (let r of n)
        if (!Object.prototype.hasOwnProperty.call(t, r) || !Object.is(e[r], t[r]))
            return !1;
    return !0
}
export {yi as C, Yn as D, Jr as E, D as O, ki as S, P as T, Ki as _, Cs as a, Pi as b, Os as c, Ss as d, B as f, ta as g, $i as h, ws as i, Ds as l, Xa as m, Ls as n, ks as o, to as p, Fs as r, Es as s, Rs as t, Ts as u, Li as v, ti as w, Mi as x, Fi as y};
